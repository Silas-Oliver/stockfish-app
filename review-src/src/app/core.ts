// Loading a game, analysing all of it, and the live engine for moves tried on the board.
import type { Move } from 'chess.js'
import { readPgn, playerName } from '../lib/pgn'
import { parseClocks, parseTimeControl, moveTimes } from '../lib/analysis/clocks'
import { buildMoveAnalyses, type MoveAnalysis } from '../lib/analysis/classify'
import { secondLineCandidates } from '../lib/analysis/candidates'
import { buildGameSummary, type GameSummary } from '../lib/analysis/summary'
import { analyzeBatch, abortBatch, warmPool } from '../lib/engine/enginePool'
import { loadCached, storeCached } from '../lib/engine/analysisCache'
import { analyzeTwoPass } from '../lib/engine/twoPass'
import { parseInfoScore, uciPvToSan, type EvalResult } from '../lib/engine/uci'
import type { Cls } from './art'

export interface Game {
  pgn: string; moves: Move[]; fens: string[]; white: string; black: string; wElo?: number; bElo?: number
  result: string; clocks: (number | null)[]; times: (number | null)[]; you: 'w' | 'b' | null; id: string
}
export interface Row { cls: Cls; a: MoveAnalysis | null }
export interface Report {
  evals: (EvalResult | null)[]; rows: Row[]; bookPly: number; opening: string | null
  names: (string | null)[]; w: GameSummary; b: GameSummary
}
type Openings = typeof import('../lib/analysis/openings')
let book: Promise<Openings> | null = null
export const openings = () => (book ??= import('../lib/analysis/openings'))

const elo = (v?: string | null) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : undefined }
export function loadGame(pgn: string, you: 'w' | 'b' | null, userName?: string | null): Game {
  const c = readPgn(pgn), moves = c.history({ verbose: true }) as Move[]
  if (!moves.length) throw new Error('This game has no moves yet.')
  const h = c.getHeaders(), white = playerName(h.White) ?? 'White', black = playerName(h.Black) ?? 'Black'
  const u = userName?.trim().toLowerCase()
  if (!you && u) you = white.toLowerCase() === u ? 'w' : black.toLowerCase() === u ? 'b' : null
  const clocks = parseClocks(pgn)
  return {
    pgn, moves, fens: [moves[0].before, ...moves.map(m => m.after)], white, black, wElo: elo(h.WhiteElo), bElo: elo(h.BlackElo),
    result: h.Result ?? '*', clocks, times: moveTimes(clocks, parseTimeControl(h.TimeControl)), you,
    id: (h.Link ?? '') + (h.Date ?? '') + moves.map(m => m.lan).join(''),
  }
}

let run = 0
export async function analyse(g: Game, depth: number, onProgress: (f: number) => void): Promise<Report | null> {
  const me = ++run, off = () => me !== run
  const O = await openings(), found = O.detectOpening(g.fens), bookPly = found?.fenPly ?? 0
  const known = await loadCached(g.fens, depth); if (off()) return null
  const hit = known.filter(Boolean).length / g.fens.length; onProgress(hit)
  const out = await analyzeTwoPass({
    fens: g.fens, known, selectCandidates: r => secondLineCandidates(g.moves, r, g.wElo, g.bElo),
    runBatch: (jobs, done) => analyzeBatch(jobs, depth, done), isCancelled: off, onProgress: f => onProgress(hit + f * (1 - hit)),
  })
  if (!out || off()) return null
  void storeCached(out.changed.map(i => g.fens[i]), depth, out.changed.map(i => out.results[i]))
  return report(g, out.results, bookPly, found?.opening.name ?? null, g.fens.map(f => O.detectOpening([f])?.opening.name ?? null))
}
export function stopAnalysis() { run++; abortBatch() }
export { warmPool }

// Good moves and small slips that leave the opponent exactly one way out, and not an obvious one.
function tricky(g: Game, e: (EvalResult | null)[], i: number) {
  const after = e[i + 1], m = g.moves[i]; if (!after || after.cp == null || after.secondBestCp == null || after.mate) return false
  const s = m.color === 'w' ? 1 : -1, best = after.bestMoveSan ?? ''
  if (/[+#]/.test(m.san) || new RegExp('x' + m.to).test(best)) return false
  return s * (after.secondBestCp - after.cp) >= 160 && s * after.cp > -120 && s * after.secondBestCp >= 80
}
export function report(g: Game, evals: (EvalResult | null)[], bookPly: number, opening: string | null, names: (string | null)[]): Report {
  const list = buildMoveAnalyses(g.moves, evals, bookPly, g.wElo, g.bElo), by = new Map(list.map(a => [a.moveIndex, a]))
  const rows = g.moves.map((_, i): Row => {
    const a = by.get(i) ?? null; let cls: Cls = a?.classification ?? 'Good'
    if ((cls === 'Excellent' || cls === 'Good' || cls === 'Inaccuracy') && tricky(g, evals, i)) cls = 'Tricky'
    return { cls, a }
  })
  const sum = (p: 'white' | 'black') => buildGameSummary(list, p, p === 'white' ? { playerElo: g.wElo, opponentElo: g.bElo } : { playerElo: g.bElo, opponentElo: g.wElo })
  return { evals, rows, bookPly, opening, names, w: sum('white'), b: sum('black') }
}

// ---------- live engine ----------
export interface Line { cp: number; mate: number | null; san: string[]; uci: string[] }
interface Job { fen: string; depth: number; pv: number; ms: number; skill: number; info?: (l: Line[], d: number) => void; done: (l: Line[]) => void; dead?: boolean }
class Live {
  private w: Worker | null = null; private ready = false; private cur: Job | null = null; private next: Job | null = null; private lines: Line[] = []; private last = 0
  private start() {
    if (this.w) return
    const w = (this.w = new Worker('stockfish-19-lite-single.js'))
    w.onmessage = e => this.line(String(e.data).trim())
    w.onerror = () => { const j = this.cur ?? this.next; this.kill(); j?.done([]) }
    w.postMessage('uci')
  }
  kill() { this.w?.terminate(); this.w = null; this.ready = false; const a = this.cur, b = this.next; this.cur = this.next = null; a?.done([]); b?.done([]) }
  stop() { this.next?.done([]); this.next = null; if (this.cur && !this.cur.dead) { this.cur.dead = true; this.w?.postMessage('stop') } }
  ask(fen: string, o: { depth?: number; pv?: number; ms?: number; skill?: number; info?: Job['info'] } = {}) {
    return new Promise<Line[]>(done => {
      this.start(); this.stop(); this.next = { fen, depth: o.depth ?? 18, pv: o.pv ?? 1, ms: o.ms ?? 1500, skill: o.skill ?? 20, info: o.info, done }; this.pump()
    })
  }
  private pump() {
    if (!this.ready || this.cur || !this.next || !this.w) return
    const j = (this.cur = this.next); this.next = null; this.lines = []; this.last = 0
    for (const c of [`setoption name MultiPV value ${j.pv}`, `setoption name Skill Level value ${j.skill}`, `position fen ${j.fen}`, `go depth ${j.depth} movetime ${j.ms}`]) this.w.postMessage(c)
  }
  private line(t: string) {
    if (t === 'uciok') { this.w?.postMessage('setoption name Hash value 16'); this.w?.postMessage('isready'); return }
    if (t === 'readyok') { this.ready = true; this.pump(); return }
    const j = this.cur; if (!j) return
    if (t.startsWith('info')) {
      if (/ (upper|lower)bound /.test(t)) return
      const s = parseInfoScore(t, j.fen.split(' ')[1] === 'b'); if (!s || !s.pvUci.length || s.cp == null) return
      this.lines[s.multipvIdx - 1] = { cp: s.cp, mate: s.mate, uci: s.pvUci.slice(0, 12), san: [] }
      const d = +(t.match(/ depth (\d+)/)?.[1] ?? 0), now = performance.now()
      if (j.info && !j.dead && s.multipvIdx === 1 && d >= 8 && now - this.last > 180) { this.last = now; j.info(this.named(j), d) }
    } else if (t.startsWith('bestmove')) { this.cur = null; j.done(j.dead ? [] : this.named(j, t.split(' ')[1])); this.pump() }
  }
  private named(j: Job, best?: string) {
    const l = this.lines.filter(Boolean).map(x => ({ ...x, san: uciPvToSan(j.fen, x.uci).split(' ').filter(Boolean) }))
    // a limited-strength reply can differ from the first line
    if (best && j.skill < 20 && best !== '(none)' && l[0]?.uci[0] !== best) return [{ cp: l[0]?.cp ?? 0, mate: null, uci: [best], san: uciPvToSan(j.fen, [best]).split(' ') }]
    return l
  }
}
export const live = new Live()
export const toEval = (l: Line[]): EvalResult | null => l[0] ? {
  cp: l[0].cp, mate: l[0].mate, bestMoveSan: l[0].san[0] ?? null, pv: l[0].san.join(' '), secondBestCp: l[1]?.cp ?? null, secondBestMoveSan: l[1]?.san[0] ?? null,
  thirdBestCp: l[2]?.cp ?? null, thirdBestMoveSan: l[2]?.san[0] ?? null,
} : null
