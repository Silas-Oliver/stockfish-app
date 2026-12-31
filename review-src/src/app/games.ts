// The openings from the person's own Chess.com games: which ones they play, where they leave the book,
// how it goes, and which moves went wrong. Everything stays on the device.
import { Chess, type Move } from 'chess.js'
import { fetchMonth, RecentGamesError, type ChessComGame } from '../lib/chesscom'
import { winPct } from '../lib/analysis/classify'
import { readStorage, writeStorage, USERNAME_KEY } from '../lib/storage'
import type { EvalResult } from '../lib/engine/uci'
import { live, toEval } from './core'
import { facts, talk, type Theme } from './coach'

// position -> [code, name, { move: number of lines }, { move: score } | null]
export type Book = Record<string, [string, string, Record<string, number>, Record<string, number> | null]>
export interface Bad { p: number; m: string; b: string; alt: string[]; w: [number, number]; say: string; th: Theme | null }
export interface Rec {
  i: string; t: number; s: 'w' | 'b'; r: 'w' | 'd' | 'l'; o: string; m: string // m: the first moves of the game
  f: string; fp: number // the opening's name, and the move that first gives it that name
  x: number; w: 'u' | 't' | 'e' // moves played by the book, and who left it: you, them, or it simply ended
  c?: number // winning chances lost by leaving the book, once Stockfish has looked at that move
  bad?: Bad[] // the moves that went wrong, once Stockfish has been through the game
}
interface Store { v: 1; u: string; months: string[]; at: number; g: Rec[] }

const KEY = 'brilliancy.games', PLIES = 24, KEEP = 600, MONTHS = 6
const blank = (u: string): Store => ({ v: 1, u, months: [], at: 0, g: [] })
export const username = () => (readStorage(USERNAME_KEY) ?? '').trim().toLowerCase()
let S: Store | null = null
export let version = 0
export function store(): Store {
  const u = username(); if (S && S.u === u) return S
  try { const j = JSON.parse(readStorage(KEY) ?? 'null') as Store | null; if (j?.v === 1 && j.u === u && Array.isArray(j.g)) S = j } catch { /* unreadable: start again */ }
  if (!S || S.u !== u) S = blank(u); version++; return S
}
const keep = () => { version++; if (S) writeStorage(KEY, JSON.stringify(S)) }
const rest = (ms = 0) => new Promise<void>(r => setTimeout(r, ms))

// The book's name for the position after a move.
export const bookKey = (m: Move) => `${m.after.split(' ').slice(0, 3).join(' ')} ${m.isBigPawn() ? m.from[0] + (m.color === 'w' ? 3 : 6) : '-'}`
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -'
export function replay(sans: string[]) { const c = new Chess(), out: Move[] = []; for (const s of sans) { try { out.push(c.move(s)) } catch { break } } return out }
export const keyAt = (mv: Move[], p: number) => (p ? bookKey(mv[p - 1]) : START)

const sansOf = (pgn: string) => pgn.replace(/^\s*\[[^\n]*\]\s*$/gm, '').replace(/\{[^}]*\}/g, ' ').split(/\s+/).map(x => x.replace(/^\d+\.+/, '').replace(/[?!]+$/, '')).filter(x => /^[a-hKQRBNO]/.test(x)).slice(0, PLIES)

// Openings that keep their name even when the pieces end up where another one also gets to.
const OWN = /^(Sicilian|French|Caro-Kann|Scandinavian|Alekhine|Pirc|Modern|Dutch)/
function read(g: ChessComGame, u: string, book: Book): Rec | null {
  if (g.rules && g.rules !== 'chess' || /\[(SetUp|FEN) "/.test(g.pgn)) return null
  const w = g.white.username.toLowerCase() === u, b = g.black.username.toLowerCase() === u; if (!w && !b) return null
  const mv = replay(sansOf(g.pgn)); if (mv.length < 4) return null
  let x = 0, f = '', fp = 1
  for (let p = 1; p <= mv.length; p++) {
    const e = book[bookKey(mv[p - 1])]; if (!e) continue; x = p; const n = e[1]?.split(/[:,]/)[0]
    if (n && n !== f && !OWN.test(f)) { f = n; fp = p }
  }
  const s = w ? 'w' : 'b', e = book[keyAt(mv, x)], open = x < mv.length && e && Object.keys(e[2]).length > 0
  const mine = (w ? g.white : g.black).result, r = mine === 'win' ? 'w' : /agreed|repetition|stalemate|insufficient|50move/.test(mine) ? 'd' : 'l'
  return { i: g.url.split('/').pop() || String(g.end_time), t: g.end_time, s, r, o: (w ? g.black : g.white).username, m: mv.map(m => m.san).join(' '), f: f || 'Uncommon Opening', fp, x, w: !open ? 'e' : mv[x].color === s ? 'u' : 't' }
}

// Takes in games that were just loaded, a few at a time so the screen never waits for it.
let adding: Promise<void> = Promise.resolve()
export function add(list: ChessComGame[], book: Book | null | undefined): Promise<void> {
  if (!book || !book[START]) return Promise.resolve()
  return (adding = adding.then(async () => {
    const st = store(), have = new Set(st.g.map(g => g.i)), fresh = list.filter(g => g.pgn && !have.has(g.url.split('/').pop() || String(g.end_time))).sort((a, b) => b.end_time - a.end_time).slice(0, KEEP)
    if (!fresh.length) return; let n = 0
    for (const g of fresh) { try { const r = read(g, st.u, book); if (r && !have.has(r.i)) { st.g.push(r); have.add(r.i) } } catch { /* a game that can't be read is left out */ } if (++n % 6 === 0) await rest() }
    if (S !== st) return; st.g.sort((a, b) => b.t - a.t); st.g.length = Math.min(st.g.length, KEEP); keep()
  }).catch(() => {}))
}

// Brings the list up to date: the current month, and once each the months before it.
export async function refresh(book: Book, tick: () => void): Promise<void> {
  const st = store(); if (!st.u) return
  const now = new Date(), old = st.at < Date.now() - 6e5
  for (let k = 0; k < MONTHS; k++) {
    const d = new Date(now.getFullYear(), now.getMonth() - k, 1), id = `${d.getFullYear()}-${d.getMonth() + 1}`
    if (k ? st.months.includes(id) || st.g.length >= KEEP * .7 : !old) continue
    let l: ChessComGame[] | null
    try { l = await fetchMonth(st.u, d.getFullYear(), d.getMonth() + 1, !k) } catch { if (st.g.length) return; throw new RecentGamesError('Your games could not load. Check your connection and try again.') }
    await add(l ?? [], book); if (S !== st) return
    if (k) st.months.push(id); else st.at = Date.now(); keep(); tick()
  }
}

// ---------- mistakes ----------
// One processor core, short looks, and only while the opening list is on screen.
const STRAY = 3 // a move outside the book that costs less than this is fine, the book just doesn't list it
export const strayed = (g: Rec) => g.w === 'u' && (g.c ?? 0) >= STRAY
const CHECK = 40 // games looked at in one visit
const cp = (e: EvalResult) => e.cp ?? (e.mate ? Math.sign(e.mate) * 10000 : 0)
export const chances = (e: EvalResult, s: 'w' | 'b') => winPct((s === 'w' ? 1 : -1) * cp(e))
const seenEv = new Map<string, EvalResult>()
export async function look(fen: string, depth: number, ms: number, pv = 1): Promise<EvalResult | null> {
  const k = `${depth}/${pv}/${fen}`, h = seenEv.get(k); if (h) return h
  const c = new Chess(fen); let e: EvalResult | null
  if (c.isGameOver()) e = { cp: c.isCheckmate() ? (c.turn() === 'w' ? -10000 : 10000) : 0, mate: null, bestMoveSan: null, pv: '' } as unknown as EvalResult
  else e = toEval(await live.ask(fen, { depth, ms, pv }))
  if (e) { if (seenEv.size > 1500) seenEv.clear(); seenEv.set(k, e) } return e
}
export const unread = () => store().g.some(g => g.w === 'u' && g.c == null)
let job = 0, left = 0, first = 0
export const sifting = () => first // moves outside the book still to be judged
export const checking = () => left
export function pause() { if (left || first) { job++; left = first = 0; live.stop() } }
export async function check(best: () => string, tick: () => void) {
  const me = ++job, st = store(), off = () => me !== job || S !== st || document.hidden, end = () => { if (me === job) left = first = 0 }
  // First, whether the moves outside the book were actually worse. The same one often comes up in many games.
  const spots = new Map<string, Rec[]>(); for (const g of st.g) if (g.w === 'u' && g.c == null) { const k = g.m.split(' ').slice(0, g.x + 1).join(' '); spots.set(k, [...(spots.get(k) ?? []), g]) }
  const todo = [...spots].sort((a, b) => b[1].length - a[1].length).slice(0, 90); first = todo.length
  for (const [k, gs] of todo) {
    const m = replay(k.split(' ')).pop()!, a = await look(m.before, 13, 350), z = a && !off() ? await look(m.after, 13, 350) : null; if (!a || !z || off()) { end(); return }
    const c = Math.max(0, Math.round(chances(a, m.color) - chances(z, m.color))); for (const g of gs) g.c = c
    first--; if (first % 6 === 0) keep(); tick()
  }
  const fav = best()
  const list = st.g.slice(0, 200).filter(g => !g.bad).sort((a, b) => +(b.s + b.f === fav) - +(a.s + a.f === fav) || +(b.r === 'l') - +(a.r === 'l') || b.t - a.t).slice(0, CHECK); left = list.length
  for (const g of list) {
    const r = await through(g, off); if (off()) { end(); return }
    if (r) { g.bad = r; keep() } left--; tick()
  }
  if (me === job) { left = 0; tick() }
}
// Leaves out the reply when there is nothing to learn from it.
const plain = (s: string, a: number, z: number) => s.replace(/(^| )\S+ (now lets your opponent (give check|develop|castle|centralize|move)[^.]*|is a good answer for your opponent)\./, '').trim() || `It gives away ${Math.round(a - z)}% of your winning chances.`
async function through(g: Rec, off: () => boolean) {
  const mv = replay(g.m.split(' ')), from = Math.max(2, g.x), sg = g.s, w: number[] = [], found: Bad[] = []
  const at = (p: number) => (p ? mv[p - 1].after : mv[0].before)
  for (let p = from; p <= mv.length; p++) { const e = await look(at(p), 10, 150); if (!e || off()) return null; w[p] = chances(e, sg) }
  const drops = mv.map((m, p) => ({ m, p, l: p >= from && m.color === sg ? w[p] - w[p + 1] : 0 })).filter(d => d.l >= 9 && w[d.p] >= 25).sort((a, b) => b.l - a.l).slice(0, 2)
  for (const { m, p } of drops) { // a second, deeper look before calling anything a mistake
    const a = await look(m.before, 14, 900, 3); if (!a || off()) return null; const z = await look(m.after, 14, 700); if (!z || off()) return null
    const wa = chances(a, sg), wz = chances(z, sg); if (wa - wz < 8 || !a.bestMoveSan || a.bestMoveSan === m.san) continue
    const near = (x: number | null | undefined) => x != null && wa - winPct((sg === 'w' ? 1 : -1) * x) < 3, alt: string[] = []
    if (near(a.secondBestCp) && a.secondBestMoveSan) alt.push(a.secondBestMoveSan); if (near(a.thirdBestCp) && a.thirdBestMoveSan) alt.push(a.thirdBestMoveSan)
    if (alt.includes(m.san)) continue
    const t = talk({ m, prev: mv[p - 1], cls: 'Mistake', before: a, after: z, best: null, ply: p + 1, seed: p, you: sg })
    found.push({ p, m: m.san, b: a.bestMoveSan, alt, w: [Math.round(wa), Math.round(wz)], say: plain(t.toks.map(x => (typeof x === 'string' ? x : x.t)).join(''), wa, wz), th: t.theme })
  }
  return found.sort((a, b) => a.p - b.p)
}

// ---------- openings ----------
export interface Spot { sans: string[]; m: string; n: number; g: Rec[] } // a position reached, the move played there, how often
export interface Group {
  key: string; f: string; s: 'w' | 'b'; g: Rec[]; n: number; w: number; d: number; l: number; score: number
  left: number; stray: number; cost: number; path: string[]; trouble: number
}
export type Sort = 'stray' | 'score' | 'n'
let cache: { v: number; g: Group[] } | null = null
export function groups(): Group[] {
  const st = store(); if (cache?.v === version) return cache.g
  const by = new Map<string, Rec[]>(); for (const g of st.g) { const k = g.s + g.f; by.set(k, [...(by.get(k) ?? []), g]) }
  const out = [...by].map(([key, g]): Group => {
    const n = g.length, c = (r: string) => g.filter(x => x.r === r).length, w = c('w'), d = c('d'), l = c('l'), score = (w + d / 2) / n, left = g.filter(strayed).length
    const paths = new Map<string, number>(); for (const x of g) { const p = x.m.split(' ').slice(0, x.fp).join(' '); paths.set(p, (paths.get(p) ?? 0) + 1) }
    const done = g.filter(x => x.bad), cost = done.length ? done.reduce((a, x) => a + x.bad!.reduce((q, y) => q + y.w[0] - y.w[1], 0), 0) / done.length : 0
    const sure = n / (n + 3)
    return { key, f: g[0].f, s: g[0].s, g, n, w, d, l, score, left, stray: left / n, cost, path: [...paths].sort((a, b) => b[1] - a[1])[0][0].split(' '), trouble: ((.55 - score) * 1.3 + .35 * left / n + Math.min(cost, 40) / 100) * sure }
  })
  cache = { v: version, g: out }; return out
}
// A rate from two games says less than the same rate from twenty, so small numbers are pulled to the middle.
const soft = (x: number, n: number, mid: number) => (x * n + mid * 3) / (n + 3)
export const sorted = (l: Group[], by: Sort) => [...l].sort((a, b) => (by === 'n' ? b.n - a.n : by === 'score' ? soft(a.score, a.n, .5) - soft(b.score, b.n, .5) : soft(b.stray, b.n, .4) - soft(a.stray, a.n, .4)) || b.n - a.n)
// The places where the person left the book, most frequent first.
export function strays(q: Group): Spot[] {
  const by = new Map<string, Spot>()
  for (const g of q.g) if (strayed(g)) { const m = g.m.split(' '), sans = m.slice(0, g.x), k = sans.join(' ') + '|' + m[g.x], o = by.get(k); if (o) { o.n++; o.g.push(g) } else by.set(k, { sans, m: m[g.x], n: 1, g: [g] }) }
  return [...by.values()].sort((a, b) => b.n - a.n || b.g.reduce((s, x) => s + (x.c ?? 0), 0) / b.n - a.g.reduce((s, x) => s + (x.c ?? 0), 0) / a.n)
}
// What the book plays in a position: the usual moves that also hold up.
export function bookMoves(book: Book, key: string) {
  const e = book[key]; if (!e) return []; const sc = e[3], top = sc && Object.keys(sc).length ? Math.max(...Object.values(sc)) : null
  return Object.entries(e[2]).map(([m, n]) => ({ m, n, s: sc?.[m] ?? null })).filter(x => top == null || x.s != null && x.s >= top - 40).sort((a, b) => b.n - a.n)
}
// The book's main road onward from a position.
export function bookLine(book: Book, sans: string[], more = 8) {
  const mv = replay(sans), c = new Chess(mv.length ? mv[mv.length - 1].after : undefined), out = [...mv]
  for (let k = 0; k < more; k++) { const b = bookMoves(book, keyAt(out, out.length))[0]; if (!b) break; try { out.push(c.move(b.m)) } catch { break } }
  return out
}
export const why = (m: Move, prev?: Move) => { const f = facts(m, prev)[0]; return f ? f.ing[0].map(x => (typeof x === 'string' ? x : x.t)).join('') : '' }
