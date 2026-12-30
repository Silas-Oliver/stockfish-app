// Brilliancy's Game Review: a screen of the app itself, opened over the board.
import { Chess, type Color, type Move } from 'chess.js'
import css from './review.css?inline'
import { Board, type Arrow, type Tint, type View } from './board'
import { COACHES, COLOR, IC, PIECE, fig, mark, type Cls, type Mark } from './art'
import { NAME, facts, headline, moveOf, talk, type Hint, type Talk, type Tok } from './coach'
import { analyse, live, loadGame, openings, stopAnalysis, toEval, warmPool, type Game, type Line, type Report } from './core'
import { CATS, SKILLS, awards, claim, mastered, open as unlocked, points, type Award, type Cat, type Skill } from './skills'
import { buildMoveAnalyses, winPct } from '../lib/analysis/classify'
import { formatClock, formatMoveTime } from '../lib/analysis/clocks'
import { fetchRecentGames, fetchSharedGamePgn, parseSharedGame, type ChessComGame } from '../lib/chesscom'
import { describeLoadError } from '../lib/pgn'
import { readStorage, USERNAME_KEY, writeStorage } from '../lib/storage'
import type { EvalResult } from '../lib/engine/uci'

type Screen = 'load' | 'busy' | 'sum' | 'rev' | 'ana' | 'take' | 'drill'
interface Node { m: Move; before: EvalResult | null; after: EvalResult | null; cls: Cls | null }
interface Step { m: Move; fen: string }
interface TNode { id: number; m: Move | null; fen: string; up: TNode | null; kids: TNode[]; ev: EvalResult | null; ply: number }
interface Puz { fen: string; best: string; played?: string; ply: number; cls: Cls }
interface Drill { kind: 'tactics' | 'strategy' | 'opening' | 'endgame'; list: Puz[]; i: number; fen: string; prev: Move | null; state: 'ask' | 'right' | 'wrong' | 'wait' | 'done' | 'shown'; say: Tok[]; head: string; mk: Mark | null; hint: number; you: Color; ev: EvalResult | null; line: Move[]; solved: number; start: string; arrows?: Arrow[] }
export interface OpenOptions { pgn?: string | null; you?: Color | null; onClose?: () => void }

// ---------- settings ----------
const DEF = { voice: false, skills: true, face: true, arrows: 'both', as: 'both', bar: 'top', depth: 15, badges: true, autoShow: true, delay: 1, time: false, sound: true, auto: false, coach: 'theo', stops: ['Book', 'Brilliant', 'Great', 'Tricky', 'Mistake', 'Miss', 'Blunder'] as string[] }
type Settings = typeof DEF
const SKEY = 'brilliancy.review'
const set: Settings = { ...DEF }
try { const j = JSON.parse(localStorage.getItem(SKEY) ?? '{}'); for (const k of Object.keys(DEF) as (keyof Settings)[]) if (typeof j[k] === typeof DEF[k]) (set as Record<string, unknown>)[k] = j[k] } catch { /* first use */ }
const keep = () => writeStorage(SKEY, JSON.stringify(set))

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
const ev100 = (e: EvalResult | null) => (e ? (e.cp ?? (e.mate ? Math.sign(e.mate) * 10000 : 0)) : 0)
// 12.5% of the bar per pawn, measured on the real thing
const share = (e: EvalResult | null) => { if (!e) return 0.5; if (e.mate) return e.mate > 0 ? 1 : 0; const c = ev100(e); if (Math.abs(c) >= 9999) return c > 0 ? 1 : 0; return Math.min(0.95, Math.max(0.05, 0.5 + c / 800)) }
const evText = (e: EvalResult | null, over?: string | null) => { if (over) return over; if (!e) return '…'; if (e.mate) return `${e.mate > 0 ? '+' : '-'}M${Math.abs(e.mate)}`; const c = ev100(e) / 100; return Math.abs(c) >= 99 ? (c > 0 ? '1-0' : '0-1') : (c >= 0 ? '+' : '') + c.toFixed(2) }
const isBlk = (e: EvalResult | null) => share(e) < 0.5
// A move as text with its piece figure. Figures of the reader's own background stay hollow, the way printed notation shows them.
const san = (m: { san: string; color?: Color; piece?: string }, light = false) => { const s = m.san, p = s[0], col = m.color; return 'KQRBN'.includes(p) ? fig(p.toLowerCase(), light ? col === 'b' : col === 'w') + esc(s.slice(1)) : esc(s) }
const KEYS: Cls[] = ['Brilliant', 'Great', 'Tricky', 'Mistake', 'Miss', 'Blunder']
const BAD: Cls[] = ['Inaccuracy', 'Mistake', 'Miss', 'Blunder']
const gameOver = (fen: string) => { const c = new Chess(fen); return c.isCheckmate() ? (c.turn() === 'w' ? '0-1' : '1-0') : c.isDraw() || c.isStalemate() ? '½-½' : null }
const overEval = (fen: string): EvalResult | null => { const o = gameOver(fen); if (!o) return null; return { cp: o === '1-0' ? 10000 : o === '0-1' ? -10000 : 0, mate: null, bestMoveSan: null, pv: null, secondBestCp: null, secondBestMoveSan: null, thirdBestCp: null, thirdBestMoveSan: null } }

// ---------- sounds ----------
const clips: Record<string, HTMLAudioElement> = {}
const sound = (n: 'move' | 'capture') => { if (!set.sound) return; const a = (clips[n] ??= new Audio(`review/sounds/${n}.wav`)); a.currentTime = 0; a.play().catch(() => {}) }
let ac: AudioContext | null = null
const chime = (notes: number[]) => { if (!set.sound) return; try { ac ??= new AudioContext(); const t = ac.currentTime; notes.forEach((f, i) => { const o = ac!.createOscillator(), g = ac!.createGain(); o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(0, t + i * 0.09); g.gain.linearRampToValueAtTime(0.13, t + i * 0.09 + 0.015); g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.09 + 0.3); o.connect(g).connect(ac!.destination); o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.32) }) } catch { /* no sound */ } }
const GOOD = [660, 880], WRONG = [240, 190], WIN = [523, 659, 784, 1047]

// ---------- state ----------
let holder: HTMLElement, root: HTMLElement | null = null, bd: Board, G: Game | null = null, R: Report | null = null, onClose: (() => void) | undefined
let view: Screen = 'load', ply = 0, mode: 'idle' | 'retry' | 'explore' = 'idle', sub: null | 'show' | 'best' = null
let nodes: Node[] = [], ni = -1, base = 0, from = 0, steps: Step[] = [], si = 0, pinned: Hint | null = null, hintLv = 0
let timer = 0, playing = false, token = 0, expanded = false, AW = new Map<number, Award>(), earned: Award | null = null, seen = '', collapsed = false
let wiped = false, progress = 0, side: Color = 'w', recent: ChessComGame[] | null = null, loadErr = '', loadBusy = false
let D: Drill | null = null, tree: TNode, cur: TNode, ids = 0, lines: Line[] = [], exploring = false, anaBack: Screen = 'rev', bot: Color | null = null
let book: Record<string, [string, string, Record<string, number>, ...unknown[]]> | null = null, O: Awaited<ReturnType<typeof openings>> | null = null
const $ = <T extends HTMLElement = HTMLElement>(s: string) => root!.querySelector<T>(s)!
const youC = () => G?.you ?? null
const btn = (act: string, icon: string, label: string, dis = false, cls = '') => `<button class="ab ${cls}" data-a="${act}" ${dis ? 'disabled' : ''}>${icon}<span>${label}</span></button>`

// ---------- the move being talked about ----------
interface Subject { m: Move; prev?: Move; before: EvalResult | null; after: EvalResult | null; cls: Cls | null; ply: number; main: boolean }
function subject(): Subject | null {
  if (!G || !R) return null
  if (mode === 'explore' && ni >= 0) { const n = nodes[ni]; return { m: n.m, prev: ni ? nodes[ni - 1].m : G.moves[base - 1], before: n.before, after: n.after, cls: n.cls, ply: base + ni + 1, main: false } }
  const p = mode === 'explore' ? base : ply; if (!p) return null
  return { m: G.moves[p - 1], prev: G.moves[p - 2], before: R.evals[p - 1], after: R.evals[p], cls: R.rows[p - 1].cls, ply: p, main: true }
}
const bestOf = (s: Subject) => moveOf(s.m.before, s.before?.bestMoveSan)
function talkOf(s: Subject): Talk {
  const n = G!.moves.length
  return talk({ m: s.m, prev: s.prev, cls: s.cls ?? 'Good', before: s.before, after: s.after, best: bestOf(s), ply: s.ply, seed: s.ply + (G!.id.length % 13), you: youC(), opening: s.main ? R!.names.slice(0, s.ply + 1).filter(Boolean).pop() ?? R!.opening : R!.opening, lastBook: s.main && s.ply === R!.bookPly, last: s.main && s.ply === n && G!.result !== '*' ? { result: G!.result } : null, tried: !s.main })
}
function talkBest(s: Subject): Talk { const b = bestOf(s)!; const t = talk({ m: b, prev: s.prev, cls: 'Best', before: s.before, after: null, best: b, ply: s.ply, seed: s.ply, you: youC() }); return t }
const fenNow = () => { if (view === 'ana') return cur.fen; if (view === 'drill') return D!.fen; if (!G) return new Chess().fen(); const s = subject(); if (sub === 'show' && steps[si]) return steps[si].fen; if (sub === 'best' && s) return bestOf(s)!.after; if (mode === 'explore') return ni >= 0 ? nodes[ni].m.after : G.fens[base]; return G.fens[ply] }

// ---------- drawing ----------
function shell() {
  root = document.createElement('div'); root.className = 'gr'; root.id = 'gr'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Game Review')
  root.innerHTML = `<header class="hd"></header><div class="ev"><i></i><b></b></div><div class="coach" aria-live="polite"></div><div class="lines"></div>
<div class="bdw"><div class="pb" data-p="t"></div><div class="evv"><i></i><b></b></div><div class="bd"></div><div class="pb" data-p="b"></div></div>
<div class="strip"></div><div class="oname"></div><div class="list"></div><div class="deskg"></div><div class="acts"></div><div class="nav"></div><div class="tabs5"></div><div class="pane"></div><div class="foot"></div>`
  holder = document.createElement('div'); holder.id = 'review'; const sh = holder.attachShadow({ mode: 'open' }), st = document.createElement('style'); st.textContent = css; sh.append(st, root); document.body.append(holder)
  bd = new Board($('.bd')); bd.onMove = userMove
  root.addEventListener('click', click); addEventListener('keydown', keys, true)
  swipe($('.strip')); dragCoach($('.coach'))
}
const TITLES: Record<Screen, string> = { load: 'Game Review', busy: 'Game Review', sum: 'Game Review', rev: 'Game Review', ana: 'Analysis', take: 'Takeaways', drill: 'Practice' }
function render() {
  if (!root) return
  root.dataset.v = view === 'busy' || view === 'load' || view === 'take' ? 'sum' : view
  root.classList.toggle('flip', bd.flipped)
  const lens = view === 'ana' || view === 'load' || view === 'busy', title = view === 'drill' && D ? { tactics: 'Puzzles', strategy: 'Strategy', opening: 'Opening', endgame: 'Endgame' }[D.kind] : TITLES[view]
  const hd = `<button data-a="back" aria-label="${view === 'sum' || view === 'load' || view === 'busy' ? 'Close' : 'Back'}">${view === 'sum' || view === 'load' || view === 'busy' ? IC.close : IC.back}</button><h1>${view === 'ana' ? IC.lens : ''}${title}</h1><div>${lens ? '' : `<button data-a="lens" aria-label="Analysis">${IC.lens}</button>`}<button data-a="gear" aria-label="Settings">${IC.gear}</button></div>`
  put('.hd', hd)
  if (view === 'rev') review(); else if (view === 'ana') analysis(); else if (view === 'drill') drill(); else pane()
}
const last = new Map<string, string>()
function put(sel: string, h: string) { if (last.get(sel) === h && $(sel).firstChild) return false; last.set(sel, h); $(sel).innerHTML = h; return true }
function evalBar(e: EvalResult | null, over?: string | null) {
  if (!e && !over) return
  const f = over === '½-½' ? 0.5 : over ? (over === '1-0' ? 1 : 0) : share(e), t = evText(e, over), short = over ?? (e?.mate ? 'M' + Math.abs(e.mate) : Math.abs(ev100(e) / 100).toFixed(1))
  for (const [s, ax, x] of [['.ev', 'X', t], ['.evv', 'Y', short]] as const) { const el = $(s); el.classList.toggle('blk', f < 0.5); (el.children[0] as HTMLElement).style.transform = `scale${ax}(${f})`; el.children[1].textContent = x }
}
const tok = (t: Tok[], chips: boolean) => t.map((x, i) => (typeof x === 'string' ? sanText(x) : chips ? `<span role="button" tabindex="0" class="hi ${pinned === x.h ? 'on' : ''}" data-hi="${i}">${esc(x.t)}</span>` : esc(x.t))).join('')
const sanText = (s: string) => esc(s)
function bubble(o: { head?: string; mk?: Mark | null; ev?: string; blk?: boolean; body: string; key: string; dots?: boolean }) {
  const face = set.face ? `<button class="face" data-a="coaches" aria-label="Choose your coach">${(COACHES.find(c => c.id === set.coach) ?? COACHES[0]).svg}</button>` : ''
  const h = `${face}<div class="bub">${o.head ? `<div class="bh ${o.mk === 'Skill' ? 'sm' : ''}">${o.mk ? mark(o.mk) : ''}<span>${o.head}</span>${o.ev ? `<em class="${o.blk ? 'blk' : ''}">${o.ev}</em>` : ''}</div>` : ''}${o.body}</div>`
  const c = $('.coach'); c.classList.toggle('noface', !set.face); const fit = () => { $('.bub').style.maxHeight = `${Math.max(90, c.getBoundingClientRect().bottom - root!.getBoundingClientRect().top - 22)}px`; const x = root!.querySelector('.bub .bt'); x?.classList.toggle('more', x.scrollHeight > x.clientHeight + 4) }
  if (put('.coach', h) && seen !== o.key) { $('.bub').classList.add('pop'); collapsed = false; c.style.transform = ''; seen = o.key; if (set.voice && !o.dots) speak($('.bub')) }
  if (!matchMedia('(min-width:900px)').matches) fit()
}
function speak(el: HTMLElement) { try { speechSynthesis.cancel(); const c = el.cloneNode(true) as HTMLElement; c.querySelectorAll('em,.bl,.bopen,.time').forEach(x => x.remove()); const s = subject(); let t = c.textContent ?? ''; if (s && c.querySelector('.bh span')) t = `${spoken(sub === 'best' ? bestOf(s)! : s.m)} ${t.replace(/^\S+\s/, '')}`; const u = new SpeechSynthesisUtterance(t); u.rate = 1.05; u.lang = 'en-US'; speechSynthesis.speak(u) } catch { /* no voice */ } }
const spoken = (m: Move) => m.san.startsWith('O-O-O') ? 'Castling queenside' : m.san.startsWith('O-O') ? 'Castling' : `${m.piece === 'p' && !m.captured ? '' : NAME[m.piece] + ' '}${m.captured ? 'takes ' : m.piece === 'p' ? '' : 'to '}${m.to}`

function review() {
  if (!G || !R) return
  const s = subject(), best = s ? bestOf(s) : null, isBest = !!(s && best && best.san === s.m.san), retry = mode === 'retry', exp = mode === 'explore'
  const wantTime = set.time && s?.main && G.times[s.ply - 1] != null ? ` <span class="time">${formatMoveTime(G.times[s.ply - 1]!)}</span>` : ''
  let shown: EvalResult | null = s ? s.after : R.evals[0], hint: Hint = { arrows: [], squares: [] }, mk: Mark | null = null, lm: { from: string; to: string } | null = s ? s.m : null
  const over = gameOver(fenNow()) ?? (s?.main && s.ply === G.moves.length && !sub && G.result !== '*' ? G.result.replace('1/2-1/2', '½-½') : null)
  if (!s) bubble({ body: `<div class="bt">${retry ? 'What would you have played instead?' : exp ? 'Your move! Try anything and I\'ll tell you what I think.' : 'Here we go! Use Next to visit the key moments, or move a piece to try your own ideas.'}</div>`, key: 'start' + mode })
  else if (s.cls == null) bubble({ head: `${san(s.m, true)}`, body: '<div class="bt"><span class="dots"><i></i><i></i><i></i></span></div>', key: 'wait' + s.ply + s.m.san, dots: true })
  else {
    const showBest = sub === 'best' || (sub === 'show' && showFrom === 'best'), t = showBest ? talkBest(s) : talkOf(s), m = showBest ? best! : s.m, e = showBest ? s.before : s.after
    const aw = !showBest && s.main && !sub ? earned : null
    curTalk = t; mk = showBest ? 'Best' : (isBest && (s.cls === 'Excellent' || s.cls === 'Good') ? 'Best' : s.cls)
    const head = `${san(m, true)} ${aw ? 'earns a Skill Point' : showBest ? 'is best' : headline(s.cls, isBest)}${wantTime}`
    let body = `<div class="bt ${t.toks.some(x => typeof x !== 'string') ? 'ch' : ''}">${tok(t.toks, true)}</div>`
    if (s.main && s.ply === R.bookPly && R.opening && !sub && !retry) body = body.slice(0, -6) + `<button class="bopen" data-a="opening"><u>${esc(R.opening)}</u>${bookNote()}</button></div>`
    if (sub === 'show') body += `<div class="bl">${steps.map((x, i) => `${x.m.color === 'w' || i === 0 ? `<span>${new Chess(x.m.before).moveNumber()}${x.m.color === 'w' ? '.' : '...'}</span>` : ''}<button data-step="${i}" class="${i === si ? 'on' : ''}">${san(x.m, true)}</button>`).join('')}</div>`
    else if (exp && !sub && s.after?.pv && !over) body += `<div class="bl"><span>Best line:</span>${pvMoves(s.m.after, s.after.pv, 4).map((x, i) => `<button data-pv="${i}">${san(x, true)}</button>`).join('')}</div>`
    bubble({ head, mk: aw ? 'Skill' : mk, ev: evText(e, showBest ? null : over && !sub ? over : null), blk: over === '0-1' || isBlk(e), body, key: [s.ply, m.san, sub, mode, ni].join() })
    if (aw) mk = 'Skill'
    if (sub === 'show') { shown = si === steps.length - 1 ? s.after ?? s.before : si === 0 && showFrom !== 'best' ? s.after : showFrom === 'best' ? s.before : s.after; lm = steps[si].m; mk = null }
    else { shown = e; if (sub === 'best') lm = best; hint = pinned ?? (/coach|both/.test(set.arrows) ? t.hint : hint) }
    if (!sub && /best|both/.test(set.arrows) && !pinned) {
      if (exp && s.after) { const n = moveOf(s.m.after, s.after.bestMoveSan); if (n) hint = { ...hint, arrows: [{ from: n.from, to: n.to, tone: 'blue' }] } }
      else if (!retry && !isBest && best && s.cls !== 'Book' && s.cls !== 'Forced') hint = { ...hint, arrows: [...hint.arrows, { from: best.from, to: best.to, tone: 'green' }] }
    }
  }
  if (retry && hintLv && nextBest()) { const b = nextBest()!; hint = { arrows: hintLv > 1 ? [{ from: b.from, to: b.to, tone: 'green' }] : [], squares: [{ sq: b.from, tone: 'green' }] } }
  const v: View = { fen: fenNow(), last: lm, mark: set.badges && !retry ? mk : null, arrows: hint.arrows, tints: hint.squares.map(toTint), movable: over && !R ? null : 'both' }
  bd.set(v); evalBar(shown, over)
  strip(s); list(); skillCard(); players()
  const sp = s ? s.main ? ply : 0 : 0, canBest = !!best && !isBest && !!s && s.cls != null && s.cls !== 'Book' && s.cls !== 'Forced', canShow = !!s && s.cls != null && s.cls !== 'Book' && !gameOver(s.m.after) && !!(s.after?.pv || s.before?.pv)
  const showB = btn('show', IC.hand, sub === 'show' ? 'Hide' : 'Show', !canShow), bestB = btn('best', IC.best, 'Best', !canBest || sub === 'best')
  const third = retry ? btn('hint', IC.hint, 'Hint', !nextBest()) : exp && from !== base + 1 ? btn('undo', IC.undo, 'Undo', ni < 0) : btn('retry', IC.retry, 'Retry', exp ? false : !canBest)
  const aw = earned && !exp && !retry && !sub && set.skills
  const go = sub === 'best' || sub === 'show' ? 'Resume' : exp && from !== base + 1 ? 'Resume' : sp >= G.moves.length && !retry && !exp ? 'Finish' : 'Next'
  put('.acts', (aw ? btn('skills', IC.star, 'Skills', false, 'gold') + showB + bestB : showB + bestB + third) + `<button class="go" data-a="next">${go}</button>`)
  put('.nav', `<button data-a="first" aria-label="First move" ${ply ? '' : 'disabled'}>${IC.first}</button><button data-a="prev" aria-label="Previous move">${IC.left}</button><button data-a="auto" aria-label="${playing ? 'Pause' : 'Play'}">${playing ? IC.pause : IC.play}</button><button data-a="fwd" aria-label="Next move">${IC.right}</button><button data-a="last" aria-label="Last move" ${ply < G.moves.length ? '' : 'disabled'}>${IC.last}</button>`)
  graph('.deskg')
}
let curTalk: Talk | null = null, showFrom: 'move' | 'best' = 'move'
const toTint = (h: { sq: string; tone: Arrow['tone'] }): Tint => ({ sq: h.sq, color: { green: '#96be46', red: '#eb6150', orange: '#f5a623', blue: '#48c1f9' }[h.tone] })
const nextBest = () => moveOf(G!.fens[ply], R!.evals[ply]?.bestMoveSan)
const pvMoves = (fen: string, pv: string, n: number) => { const c = new Chess(fen), o: Move[] = []; for (const s of pv.split(' ').slice(0, n)) { try { o.push(c.move(s)) } catch { break } } return o }
function bookNote() { const n = Math.ceil(R!.bookPly / 2), left = G!.moves[R!.bookPly]; return left ? `Book until move ${n}. ${left.color === youC() ? 'You' : youC() ? 'Your opponent' : left.color === 'w' ? 'White' : 'Black'} left theory with ${left.san}.` : `Book until move ${n}.` }

function strip(s: Subject | null) {
  const at = mode === 'explore' ? base : ply; let h = ''
  const cell = (m: Move, i: number, on: boolean, cls: Cls | null, attr: string, extra = '') => {
    const key = cls && (KEYS.includes(cls) || (cls === 'Book' && i === R!.bookPly - 1)), sk = AW.get(i) && set.skills && !extra, col = sk ? '#e8b031' : key || cls === 'Inaccuracy' ? COLOR[cls!] : ''
    return `<button class="mv ${on ? 'on' : ''} ${extra}" ${attr} ${col ? `style="color:${col}"` : ''}>${sk ? mark('Skill') : key ? mark(cls!) : ''}<b>${san(m)}</b></button>`
  }
  const num = (n: number, t = '.') => `<span>${n}${t}</span>`
  if (mode === 'explore' && nodes.length) nodes.forEach((n, i) => { h += (n.m.color === 'w' || !i ? num(new Chess(n.m.before).moveNumber(), n.m.color === 'w' ? '.' : '...') : '') + cell(n.m, -1, i === ni, n.cls, `data-n="${i}"`, 'var') })
  else G!.moves.forEach((m, i) => { h += (m.color === 'w' || !i ? num(new Chess(m.before).moveNumber(), m.color === 'w' ? '.' : '...') : '') + cell(m, i, i === at - 1, R!.rows[i].cls, `data-ply="${i + 1}"`) })
  const x = `<button data-a="prev" aria-label="Previous move" ${at || mode === 'explore' ? '' : 'disabled'}>${IC.left}</button><div class="st"><div>${h}</div></div><button data-a="fwd" aria-label="Next move" ${at < G!.moves.length || mode === 'explore' ? '' : 'disabled'}>${IC.right}</button>`
  const old = root!.querySelector<HTMLElement>('.st>div')?.style.transform; const fresh = put('.strip', x)
  const inner = $('.st>div'); if (fresh && old) inner.style.transform = old
  const on = inner.querySelector<HTMLElement>('.on'), w = $('.st').clientWidth, first = inner.querySelector<HTMLElement>('.mv')
  if (w) { const c = on ?? first; if (fresh && old) void inner.offsetWidth; if (c) inner.style.transform = `translateX(${(on ? w / 2 : w / 4) - c.offsetLeft - c.offsetWidth / 2}px)` }
  void s
}
function mvCell(m: Move, cls: Cls | null, on: boolean, attr: string, i = -1) {
  const key = cls && (KEYS.includes(cls) || (cls === 'Book' && i === R!.bookPly - 1)), sk = i >= 0 && AW.get(i) && set.skills, col = sk ? '#e8b031' : key || cls === 'Inaccuracy' ? COLOR[cls!] : ''
  return `<div><button class="mv ${on ? 'on' : ''}" ${attr} ${col ? `style="color:${col}"` : ''}>${sk ? mark('Skill') : key ? mark(cls!) : ''}<b>${san(m)}</b></button></div>`
}
function list() {
  if (view !== 'rev' || getComputedStyle($('.list')).display === 'none') return
  const at = mode === 'explore' ? base : ply; let h = '', n = 0
  const vari = () => (mode === 'explore' && nodes.length ? `<div class="vr">${nodes.map((x, i) => `${x.m.color === 'w' || !i ? `<span>${new Chess(x.m.before).moveNumber()}${x.m.color === 'w' ? '.' : '...'}</span>` : ''}<button class="mv ${i === ni ? 'on' : ''}" data-n="${i}"><b>${san(x.m)}</b></button>`).join('')}</div>` : sub === 'show' ? `<div class="vr">${steps.map((x, i) => `${x.m.color === 'w' || !i ? `<span>${new Chess(x.m.before).moveNumber()}${x.m.color === 'w' ? '.' : '...'}</span>` : ''}<button class="mv ${i === si ? 'on' : ''}" data-step="${i}"><b>${san(x.m)}</b></button>`).join('')}</div>` : '')
  for (let i = 0; i < G!.moves.length;) {
    const w = G!.moves[i], num = new Chess(w.before).moveNumber(); let row = `<div class="lr ${n++ % 2 ? '' : 'alt'}"><span>${num}.</span>`; const r0 = i
    if (w.color === 'w') { row += mvCell(w, R!.rows[i].cls, i === at - 1 && mode !== 'explore', `data-ply="${i + 1}"`, i); i++ } else row += '<div></div>'
    if (G!.moves[i]?.color === 'b') { row += mvCell(G!.moves[i], R!.rows[i].cls, i === at - 1 && mode !== 'explore', `data-ply="${i + 1}"`, i); i++ }
    h += row + '</div>'; if (at - 1 >= r0 && at - 1 < i) h += vari()
  }
  if (put('.list', h)) toView('.list .on')
}
function toView(sel: string) { const o = root!.querySelector<HTMLElement>(sel), l = $('.list'); if (!o) return; const a = o.getBoundingClientRect(), b = l.getBoundingClientRect(); if (a.top < b.top + 30 || a.bottom > b.bottom - 30) l.scrollTop += a.top - b.top - b.height / 2 }
function players() {
  if (!G || getComputedStyle($('.pb')).display === 'none') return
  const fen = fenNow(), cnt: Record<string, number> = {}; for (const c of fen.split(' ')[0]) if (/[a-z]/i.test(c)) cnt[c] = (cnt[c] ?? 0) + 1
  const full: Record<string, number> = { p: 8, n: 2, b: 2, r: 2, q: 1 }, V: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9 }, miss = (c: Color) => Object.keys(full).flatMap(p => Array(Math.max(0, full[p] - (cnt[c === 'w' ? p.toUpperCase() : p] ?? 0))).fill(p) as string[])
  const pts = (c: Color) => Object.keys(full).reduce((s, p) => s + V[p] * (cnt[c === 'w' ? p.toUpperCase() : p] ?? 0), 0), diff = pts('w') - pts('b')
  const one = (c: Color) => { const o: Color = c === 'w' ? 'b' : 'w', d = c === 'w' ? diff : -diff, last = [...Array(ply).keys()].reverse().find(i => G!.moves[i].color === c), ck = last != null ? G!.clocks[last] : null, el = c === 'w' ? G!.wElo : G!.bElo; return `<div class="av"><i style='background-image:${PIECE[c + 'p']}'></i></div><div>${esc(c === 'w' ? G!.white : G!.black)} ${el ? `<small>(${el})</small>` : ''}<div class="cap">${miss(o).map(p => fig(p, o === 'w')).join('')}${d > 0 ? `<small>+${d}</small>` : ''}</div></div>${ck != null ? `<div class="ck ${fen.split(' ')[1] === c ? 'on' : ''}">${formatClock(ck)}</div>` : ''}` }
  put('.pb[data-p=t]', one(bd.flipped ? 'w' : 'b')); put('.pb[data-p=b]', one(bd.flipped ? 'b' : 'w'))
}
function skillCard() {
  const a = earned; root!.querySelector('.skc')?.remove()
  if (!a || !set.skills || sub || mode !== 'idle' || (!fresh && matchMedia('(max-width:899px)').matches)) return
  const d = document.createElement('div'); d.className = 'skc'; const p = points(a.skill.id), n = a.skill.need
  d.innerHTML = `<i style='background-image:${PIECE[a.skill.pc]}'></i><div><h4><span>${a.skill.name}</span><span>${Math.min(p, n)}/${n}</span></h4><div class="mt"><i style="width:${(fresh ? (p - 1) / n : p / n) * 100}%"></i></div></div>`
  if (!fresh) d.style.animation = 'none'
  root!.append(d); clearTimeout(skT); if (matchMedia('(max-width:899px)').matches) skT = window.setTimeout(() => { d.style.animation = ''; d.classList.add('gone'); setTimeout(() => d.remove(), 300) }, fresh ? 2600 : 0); if (fresh) { requestAnimationFrame(() => requestAnimationFrame(() => { const i = d.querySelector<HTMLElement>('.mt i'); if (i) i.style.width = `${Math.min(1, p / n) * 100}%` })); fresh = false }
}
let fresh = false, skT = 0

// ---------- graph ----------
function graph(sel: string) {
  const el = $(sel); if (!G || !R || getComputedStyle(el).display === 'none' && sel === '.deskg') return
  const n = G.moves.length, W = 1000, H = 100, P = R.evals.map((e, i) => { const o = i === n ? gameOver(G!.fens[n]) : null; return [n ? (i / n) * W : 0, H - (o === '1-0' ? 1 : o === '0-1' ? 0 : share(e)) * H] })
  let d = `M0 ${H}L${P[0].join(' ')}`; for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], x = (a[0] + b[0]) / 2; d += `C${x.toFixed(1)} ${a[1].toFixed(1)} ${x.toFixed(1)} ${b[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}` }
  const dots = R.rows.map((r, i) => (KEYS.includes(r.cls) || i === R!.bookPly - 1 ? `<div class="gd" style="left:${((i + 1) / n) * 100}%;top:${Math.min(94, Math.max(6, P[i + 1][1]))}%;background:${COLOR[r.cls]}"></div>` : '')).join('')
  const c = ply && R.rows[ply - 1] ? COLOR[R.rows[ply - 1].cls] : '#fff'
  const h = `<div class="graph ${sel === '.pane' ? 'wipe' : ''}" data-graph><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}L${W} ${H}Z" fill="#fff"/><path d="M0 50H${W}" stroke="#8e8e93" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>${dots}${view === 'rev' ? `<div class="gl" style="left:${(ply / n) * 100}%;background:${c}"></div>` : ''}</div>`
  if (sel === '.deskg') put(sel, h)
  return h
}

// ---------- summary, loading and takeaways ----------
const coachRow = (body: string) => `<div class="cr ${set.face ? '' : 'noface'}">${set.face ? `<button class="face" data-a="coaches" aria-label="Choose your coach">${(COACHES.find(c => c.id === set.coach) ?? COACHES[0]).svg}</button>` : ''}<div class="bub pop">${body}</div></div>`
function pane() {
  const f = $('.foot'); f.hidden = false
  if (view === 'busy') { f.hidden = true; put('.pane', coachRow(`<div class="bt">${['Let me take a look at your game…', 'Checking every move with Stockfish…', 'Almost there. Looking for the key moments…'][Math.min(2, Math.floor(progress * 3))]}</div><div class="pg" role="progressbar" aria-valuenow="${Math.round(progress * 100)}"><i style="transform:scaleX(${progress})"></i></div>`)); sideBoard(); return }
  if (view === 'load') { loader(); sideBoard(); return }
  if (view === 'take') { takeaways(); return }
  if (!G || !R) return
  const w = R.w, b = R.b, n1 = AW.size
  const A = (c: Color) => `<div><span>${esc(c === 'w' ? G!.white : G!.black)}</span><div class="av ${youC() === c ? 'me' : ''}"><i style='background-image:${PIECE[c + 'p']}'></i></div></div>`
  const pill = (v: string, c: string) => `<div class="pill ${c}">${v}</div>`, two = (l: string, x: string, y: string) => `<div class="row"><span>${l}</span>${x}<i></i>${y}</div>`
  const cnt = (c: Color, k: Cls) => R!.rows.filter((r, i) => r.cls === k && G!.moves[i].color === c).length
  const row = (k: Cls) => `<div class="row cl"><span>${k}</span><span class="n" style="color:${COLOR[k]}">${cnt('w', k)}</span>${mark(k)}<span class="n" style="color:${COLOR[k]}">${cnt('b', k)}</span></div>`
  const show: Cls[] = ['Brilliant', 'Great', 'Best', 'Mistake', 'Miss', 'Blunder'], all: Cls[] = ['Brilliant', 'Great', 'Tricky', 'Book', 'Best', 'Excellent', 'Good', 'Inaccuracy', 'Mistake', 'Miss', 'Blunder']
  const acc = (v: number | null) => (v == null ? '–' : v.toFixed(1)), ph = (k: 'opening' | 'middlegame' | 'endgame', l: string) => two(l, w.phaseGrades[k] ? mark(w.phaseGrades[k]!) : '<span>–</span>', b.phaseGrades[k] ? mark(b.phaseGrades[k]!) : '<span>–</span>')
  const h = coachRow(`<div class="bt">${esc(opener())}</div>`) + graph('.pane') +
    `<div class="row who" style="margin-top:16px"><span>Players</span>${A('w')}<i></i>${A('b')}</div><div class="row" style="margin-top:14px"><span>Accuracy</span>${pill(acc(w.accuracy), 'w')}<i></i>${pill(acc(b.accuracy), 'b')}</div><div class="hr"></div>` +
    all.map(k => (show.includes(k) ? row(k) : `<div class="fold ${expanded ? 'op' : ''}"><div>${row(k)}</div></div>`)).join('') +
    `<button class="chev ${expanded ? 'up' : ''}" data-a="chev" aria-label="${expanded ? 'Show fewer' : 'Show all'} move types">${IC.down}</button><div class="hr" style="margin-top:4px"></div><div class="row" style="margin:14px 0 8px"><span>Game Rating</span>${pill(String(w.gameRating ?? '–'), 'w')}<i></i>${pill(String(b.gameRating ?? '–'), 'b')}</div>` +
    ph('opening', 'Opening') + ph('middlegame', 'Middlegame') + ph('endgame', 'Endgame') +
    (n1 && set.skills ? `<div class="hr"></div><button class="row" data-a="skills" style="width:100%;grid-template-columns:1fr auto"><span>Skills</span><span class="skpt">${mark('Skill')}+${n1}</span></button>` : '') + '<div class="hr"></div><button class="sec" data-a="take">' + IC.target + 'Takeaways and practice</button>'
  const y = $('.pane').scrollTop
  if (put('.pane', h)) { $('.pane').scrollTop = y; if (wiped) $('.graph').classList.remove('wipe'); else { wiped = true; count() } }
  put('.foot', '<button class="go" data-a="start">Start Review</button>'); sideBoard()
}
function count() { root!.querySelectorAll<HTMLElement>('.pane .pill').forEach(el => { const v = parseFloat(el.textContent!); if (!isFinite(v)) return; const dec = el.textContent!.includes('.'), t0 = performance.now(); const f = (t: number) => { if (!el.isConnected) return; const k = Math.min(1, (t - t0) / 700), e = 1 - (1 - k) ** 3; el.textContent = dec ? (v * e).toFixed(1) : String(Math.round((v * e) / 50) * 50); if (k < 1) requestAnimationFrame(f); else el.textContent = dec ? v.toFixed(1) : String(v) }; requestAnimationFrame(f) }) }
function sideBoard() { if (!G) { bd.set({ fen: new Chess().fen() }); return } bd.set({ fen: G.fens[view === 'busy' ? 0 : ply], last: ply ? G.moves[ply - 1] : null }); evalBar(R?.evals[ply] ?? null); players() }
function opener(): string {
  const y = youC(), me = y === 'b' ? R!.b : R!.w, res = G!.result === '1-0' ? 'w' : G!.result === '0-1' ? 'b' : null, c = me.classificationCounts, p = (l: string[]) => l[G!.id.length % l.length]
  if (!y) { const top = (R!.w.accuracy ?? 0) >= (R!.b.accuracy ?? 0) ? 'White' : 'Black'; return R!.rows.some(r => r.cls === 'Brilliant') ? 'There is a brilliant move hiding in this one. Let\'s find it!' : p([`${top} played the cleaner game here. Let's see why.`, 'Plenty to look at in this game. Shall we?']) }
  if (c.Brilliant) return 'You found a brilliant move in this game! I can\'t wait to show you.'
  if (res === y && (me.accuracy ?? 0) >= 88) return p(['That was a really clean win. Let\'s enjoy it together!', 'Superb game! You barely gave anything away.'])
  if (c.Great) return p(['You had a sharp find in there. Let\'s take a look!', 'One of your moves really stood out. Let\'s go through it.'])
  if (res === y) return p(['Well played! Let\'s see what made the difference.', 'A win to be proud of. A few moments are worth a second look.'])
  if (res) return p(['That one slipped away, but there\'s a lot to learn from it.', 'Tough game. Let\'s find the turning point.', 'Every strong player studies their losses. Ready?'])
  return p(['Let\'s dig into this one together.', 'An interesting fight. Let\'s look closer.'])
}

interface Topic { id: 'opening' | 'tactics' | 'strategy' | 'endgame'; name: string; grade: Mark | null; score: string; text: string; list: number[]; practice: string | null; n: number }
function topics(): Topic[] {
  const g = G!, r = R!, me = side === 'w' ? r.w : r.b, who = youC() === side ? 'You' : side === 'w' ? 'White' : 'Black', mine = r.rows.map((_, i) => i).filter(i => g.moves[i].color === side)
  const T = (i: number) => talkOfMain(i).theme, TAC = ['mate', 'fork', 'pin', 'hanging', 'material'], gr = (a: number | null): Mark | null => (a == null ? null : a >= 95 ? 'Great' : a >= 90 ? 'Excellent' : a >= 75 ? 'Good' : a >= 60 ? 'Inaccuracy' : a >= 45 ? 'Mistake' : 'Blunder')
  const pct = (a: number | null) => (a == null ? '' : a.toFixed(0) + '%'), bad = (i: number) => BAD.includes(r.rows[i].cls), ph = (i: number) => r.rows[i].a?.phase
  const tac = mine.filter(i => (bad(i) && TAC.includes(T(i) ?? '')) || ['Brilliant', 'Great'].includes(r.rows[i].cls)), found = tac.filter(i => !bad(i)).length, missed = tac.length - found, pz = puzzles('tactics').length
  const str = mine.filter(i => bad(i) && !tac.includes(i) && ph(i) !== 'opening'), op = mine.filter(i => ph(i) === 'opening' && (bad(i) || i === r.bookPly - 1 || i === r.bookPly - 2)), en = mine.filter(i => ph(i) === 'endgame' && (bad(i) || KEYS.includes(r.rows[i].cls)))
  const left = g.moves[r.bookPly], eStart = r.rows.findIndex(x => x.a?.phase === 'endgame'), sPz = puzzles('strategy').length
  const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`
  return [
    { id: 'opening', name: 'Opening', grade: gr(me.phaseAccuracy.opening), score: pct(me.phaseAccuracy.opening), text: `${r.opening ? `${r.opening}. ` : ''}${left && r.bookPly ? `${left.color === side ? who : who === 'You' ? 'Your opponent' : 'The other side'} left theory on move ${Math.ceil((r.bookPly + 1) / 2)} with ${left.san}.` : ''} ${op.some(bad) ? `${plural(op.filter(bad).length, 'move')} here could be better.` : 'No slips in this phase.'}`, list: op, practice: r.bookPly ? 'Practice opening' : null, n: 1 },
    { id: 'tactics', name: 'Tactics', grade: !tac.length ? null : missed === 0 ? 'Great' : missed <= found ? 'Good' : missed <= 2 ? 'Inaccuracy' : 'Mistake', score: tac.length ? `${found}/${tac.length}` : '', text: !tac.length ? 'No big tactical moments came up in this game.' : `${who} found ${found} of ${plural(tac.length, 'tactical chance')}.${missed ? ` The missed ones make good practice.` : ' Nothing was missed!'}`, list: tac, practice: pz ? `Practice ${plural(pz, 'puzzle')}` : null, n: pz },
    { id: 'strategy', name: 'Strategy', grade: gr(me.phaseAccuracy.middlegame), score: pct(me.phaseAccuracy.middlegame), text: str.length ? `${plural(str.length, 'quiet move')} let the position drift. Look at what each piece was doing.` : me.phaseAccuracy.middlegame == null ? 'The game ended before a real middlegame.' : 'Solid plans all the way through the middlegame.', list: str, practice: sPz ? `Practice ${plural(sPz, 'position')}` : null, n: sPz },
    { id: 'endgame', name: 'Endgame', grade: gr(me.phaseAccuracy.endgame), score: pct(me.phaseAccuracy.endgame), text: eStart < 0 ? 'This game was decided before the endgame. You can still play its final position out.' : en.some(bad) ? `The endgame began on move ${Math.floor(eStart / 2) + 1}. ${plural(en.filter(bad).length, 'move')} could be better.` : `The endgame began on move ${Math.floor(eStart / 2) + 1} and was handled well.`, list: en, practice: endStart() != null ? (eStart < 0 ? 'Play it out' : 'Practice endgame') : null, n: 1 },
  ]
}
const talkOfMain = (i: number) => { const n = G!.moves.length; return talk({ m: G!.moves[i], prev: G!.moves[i - 1], cls: R!.rows[i].cls, before: R!.evals[i], after: R!.evals[i + 1], best: moveOf(G!.fens[i], R!.evals[i]?.bestMoveSan), ply: i + 1, seed: i + 1, you: youC(), last: i + 1 === n ? null : null }) }
// Your own mistakes become puzzles. Any move Stockfish rates as good counts as solved.
function puzzles(kind: 'tactics' | 'strategy'): Puz[] {
  const tac = (i: number) => ['mate', 'fork', 'pin', 'hanging', 'material'].includes(talkOfMain(i).theme ?? '')
  return R!.rows.flatMap((r, i) => (G!.moves[i].color === side && BAD.includes(r.cls) && i >= R!.bookPly && R!.evals[i]?.bestMoveSan && tac(i) === (kind === 'tactics') ? [{ fen: G!.fens[i], best: R!.evals[i]!.bestMoveSan!, played: G!.moves[i].san, ply: i, cls: r.cls }] : [])).slice(0, 10)
}
function endStart(): number | null { const i = R!.rows.findIndex(x => x.a?.phase === 'endgame'); let p = i < 0 ? G!.moves.length : i; while (p > 0 && gameOver(G!.fens[p])) p -= 2; return p > 0 ? p : null }
let topicOpen: string | null = null
function takeaways() {
  const T = topics(), weak = T.filter(t => t.grade && ['Inaccuracy', 'Mistake', 'Blunder'].includes(t.grade)).map(t => t.name.toLowerCase()), best = [...T].filter(t => t.grade && ['Great', 'Excellent', 'Good'].includes(t.grade))[0]
  const who = youC() === side ? 'Your' : side === 'w' ? "White's" : "Black's"
  const h = coachRow(`<div class="bt">${weak.length ? `${best ? `${who} ${best.name.toLowerCase()} was a strength. ` : ''}The ${weak.slice(0, 2).join(' and ')} ${weak.length > 1 ? 'are' : 'is'} worth some practice.` : 'Great job overall! Here is how each part of the game went.'}</div>`) +
    (youC() ? '' : `<div class="seg"><button data-side="w" class="${side === 'w' ? 'on' : ''}">${esc(G!.white)}</button><button data-side="b" class="${side === 'b' ? 'on' : ''}">${esc(G!.black)}</button></div>`) +
    `<div class="tk">${T.map(t => `<div class="tc"><h3>${t.grade ? mark(t.grade) : ''}${t.name}<em>${t.score}</em></h3><p>${esc(t.text)}</p>${topicOpen === t.id && t.list.length ? `<div class="ml">${t.list.map(i => { const k = talkOfMain(i); return `<button data-go="${i + 1}">${mark(R!.rows[i].cls)}<b>${new Chess(G!.fens[i]).moveNumber()}${side === 'w' ? '.' : '...'} ${san(G!.moves[i])}</b><span>${tok(k.toks, false).split('. ')[0].replace(/\.$/, '')}</span>${IC.right}</button>` }).join('')}</div>` : ''}<div class="tb">${t.list.length ? `<button class="sm" data-topic="${t.id}">${topicOpen === t.id ? 'Hide moves' : `Review ${t.name.toLowerCase()}`}</button>` : ''}${t.practice ? `<button class="sm p" data-drill="${t.id}">${t.practice}</button>` : ''}</div></div>`).join('')}</div>`
  put('.pane', h); $('.foot').hidden = false; put('.foot', '<button class="go" data-a="done">Done</button><button class="sec" data-a="new">' + IC.plus + 'Review another game</button>'); sideBoard()
}

// ---------- load another game ----------
function loader() {
  const u = readStorage(USERNAME_KEY) ?? '', y = $('.pane').scrollTop, cu = root!.querySelector<HTMLInputElement>('#gru')?.value ?? u, cp = root!.querySelector<HTMLTextAreaElement>('#grp')?.value ?? ''
  const res = (g: ChessComGame) => { const w = g.white.username.toLowerCase() === u.toLowerCase(), r = (w ? g.white : g.black).result; return r === 'win' ? 'w' : /agreed|repetition|stalemate|insufficient|50move|timevsinsufficient/.test(r) ? 'd' : 'l' }
  put('.pane', coachRow('<div class="bt">Which game should we look at?</div>') + `<label class="lb" for="gru">Chess.com username</label><div style="display:grid;grid-template-columns:1fr 92px;gap:8px"><input class="fld" id="gru" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Username"><button class="sec" data-a="recent" ${loadBusy ? 'disabled' : ''}>${loadBusy ? '…' : 'Find'}</button></div>${loadErr ? `<div class="err" role="alert">${esc(loadErr)}</div>` : ''}${recent ? recent.map((g, i) => `<button class="gm" data-gm="${i}"><i class="${res(g)}">${{ w: '+', d: '=', l: '–' }[res(g)]}</i><span>${esc(g.white.username)} vs ${esc(g.black.username)}<small>${g.time_class[0].toUpperCase() + g.time_class.slice(1)} · ${new Date(g.end_time * 1000).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</small></span></button>`).join('') || '<div class="err" style="color:#989795">No games in the last two months.</div>' : ''}<label class="lb" for="grp">Or paste a PGN or Chess.com link</label><textarea class="fld" id="grp" placeholder="1. e4 e5 2. Nf3 …"></textarea>`)
  $<HTMLInputElement>('#gru').value = cu; $<HTMLTextAreaElement>('#grp').value = cp; $('.pane').scrollTop = y
  put('.foot', '<button class="go" data-a="load">Review Game</button>')
}
async function findRecent() {
  const u = $<HTMLInputElement>('#gru').value.trim(); if (!u) return; writeStorage(USERNAME_KEY, u); loadBusy = true; loadErr = ''; recent = null; render()
  try { recent = await fetchRecentGames(u, { fresh: true }) } catch (e) { loadErr = e instanceof Error ? e.message : 'Could not load games.' } loadBusy = false; if (view === 'load') render()
}
async function loadText() {
  const t = $<HTMLTextAreaElement>('#grp').value.trim(); if (!t) { loadErr = 'Pick a game above or paste one.'; render(); return }
  const sh = parseSharedGame(t); let pgn: string | null = t; loadErr = ''
  if (sh && !/\d\.\s*\S/.test(t.replace(/https?:\S+/g, ''))) { loadBusy = true; render(); pgn = await fetchSharedGamePgn(sh, readStorage(USERNAME_KEY)).catch(() => null); loadBusy = false; if (!pgn) { loadErr = 'Could not find that game. Enter your username first, then try the link again.'; render(); return } }
  begin(pgn, null)
}
async function begin(pgn: string, you: Color | null) {
  let g: Game; try { g = loadGame(pgn, you, readStorage(USERNAME_KEY)) } catch (e) { loadErr = describeLoadError(pgn, e); view = 'load'; render(); return }
  halt(); live.stop(); G = g; R = null; ply = 0; mode = 'idle'; sub = null; nodes = []; pinned = null; AW = new Map(); earned = null; expanded = false; wiped = false; topicOpen = null; seen = ''; D = null; last.clear(); progress = 0; view = 'busy'; side = g.you ?? 'w'
  bd.flip(g.you === 'b'); render()
  const me = ++token
  O = await openings(); fetch('book.json').then(r => r.json()).then(j => (book = j), () => {})
  let r: Report | null = null
  try { r = await analyse(g, set.depth, f => { if (me === token && view === 'busy') { progress = Math.max(progress, f); const i = root?.querySelector<HTMLElement>('.pg i'); if (i) i.style.transform = `scaleX(${progress})`; const t = Math.floor(progress * 3); if (t !== pTxt) { pTxt = t; render() } } }) } catch { if (me === token) { loadErr = 'Stockfish could not start. Close other tabs or apps, then try again.'; view = 'load'; G = null; render() } return }
  if (!r || me !== token || !root) return
  R = r; const n = g.fens.length - 1; if (!R.evals[n]) R.evals[n] = overEval(g.fens[n]); AW = awards(g, r); view = 'sum'; render()
}
let pTxt = 0

// ---------- moving through the game ----------
const halt = () => { clearTimeout(timer); playing = false }
function clear() { mode = 'idle'; sub = null; nodes = []; ni = -1; pinned = null; hintLv = 0; bot = null; live.stop() }
function go(p: number, quiet = false) {
  p = Math.max(0, Math.min(G!.moves.length, p)); const fwd = p > ply; clear(); const was = ply; ply = p; earned = null
  if (p && p !== was && !quiet) sound(G!.moves[p - 1].captured ? 'capture' : 'move')
  const a = AW.get(p - 1); if (a && set.skills && fwd) award(a, p - 1); else if (a && set.skills) earned = a
  if (view !== 'rev') view = 'rev'; render()
}
const claimed = new Set<string>()
function award(a: Award, i: number) {
  earned = a; if (claimed.has(a.key)) return; claimed.add(a.key); fresh = true; const done = claim(a)
  setTimeout(() => { if (root && view === 'rev' && ply === i + 1) { star(G!.moves[i].to); chime(done ? WIN : GOOD); if (done) { confetti(); toast(`${a.skill.name} mastered!`) } } }, 260)
}
function star(sq: string) {
  const b = $('.bd').getBoundingClientRect(), r = root!.getBoundingClientRect(), q = b.width / 8, x = bd.flipped ? 104 - sq.charCodeAt(0) : sq.charCodeAt(0) - 97, y = bd.flipped ? +sq[1] - 1 : 8 - +sq[1], t = root!.querySelector('.skc')?.getBoundingClientRect(); if (!t) return
  const d = document.createElement('div'); d.className = 'fly'; d.innerHTML = mark('Skill'); const x0 = b.left - r.left + (x + 0.5) * q - 15, y0 = b.top - r.top + (y + 0.5) * q - 15; root!.append(d)
  d.animate([{ transform: `translate(${x0}px,${y0}px) scale(.2)` }, { transform: `translate(${x0}px,${y0 - 24}px) scale(1.5) rotate(40deg)`, offset: 0.35 }, { transform: `translate(${t.left - r.left + 20}px,${t.top - r.top + 14}px) scale(.7) rotate(360deg)` }], { duration: 850, easing: 'ease-in-out' }).onfinish = () => d.remove()
}
function confetti() { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const w = root!.clientWidth, h = root!.clientHeight; for (let i = 0; i < 46; i++) { const d = document.createElement('div'); d.className = 'conf'; d.style.background = Object.values(COLOR)[i % 9]; root!.append(d); const x = w / 2 + (Math.random() - 0.5) * 80, a = (Math.random() - 0.5) * w * 1.1; d.animate([{ transform: `translate(${x}px,${h * 0.45}px)` }, { transform: `translate(${x + a * 0.7}px,${h * (0.05 + Math.random() * 0.25)}px) rotate(300deg)`, offset: 0.35, easing: 'ease-in' }, { transform: `translate(${x + a}px,${h + 20}px) rotate(900deg)` }], { duration: 1500 + Math.random() * 900, easing: 'ease-out' }).onfinish = () => d.remove() } }
function toast(t: string) { root!.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; root!.append(d); setTimeout(() => d.remove(), 2200) }
const wanted = (i: number) => { const r = R!.rows[i], c = G!.moves[i].color; if (i === G!.moves.length - 1) return true; if (i === R!.bookPly - 1) return set.stops.includes('Book'); if (AW.has(i) && set.skills && !claimed.has(AW.get(i)!.key)) return true; if (set.as !== 'both' && c !== (set.as === 'me' ? youC() ?? 'w' : set.as)) return false; return r.cls !== 'Book' && set.stops.includes(r.cls) }
// Next plays the moves in between quickly and stops at the next key move.
function next() {
  halt(); let t = ply + 1; while (t < G!.moves.length && !wanted(t - 1)) t++
  if (ply >= G!.moves.length) { view = 'take'; topicOpen = null; clear(); render(); return }
  const gap = Math.max(45, Math.min(170, 900 / (t - ply)))
  const step = () => { if (!root || view !== 'rev') return; if (ply + 1 >= t) { go(t); return } ply++; bd.set({ fen: G!.fens[ply], last: G!.moves[ply - 1] }); evalBar(R!.evals[ply]); sound(G!.moves[ply - 1].captured ? 'capture' : 'move'); timer = window.setTimeout(step, gap) }
  clear(); step()
}
function auto() { if (playing) { halt(); render(); return } playing = true; const f = () => { if (!playing || !root) return; if (ply >= G!.moves.length || view !== 'rev') { halt(); render(); return } go(ply + 1); playing = true; render(); timer = window.setTimeout(f, 1500) }; f() }
function step(d: number) {
  halt()
  if (sub === 'show') { const t = si + d; if (t < 0) { sub = showFrom === 'best' ? 'best' : null; render(); return } if (t < steps.length) { si = t; tick(steps[si].m); render() } return }
  if (sub === 'best') { sub = null; render(); return }
  if (mode === 'explore') { const t = ni + d; if (t < -1) { go(base) } else if (t < nodes.length) { ni = t; if (t >= 0) tick(nodes[t].m); if (t < 0) { const b = base; go(b, true) } else render() } return }
  if (mode === 'retry') { go(from + (d > 0 ? 0 : -1)); return }
  go(ply + d)
}
const tick = (m: Move) => sound(m.captured ? 'capture' : 'move')
function show() {
  halt(); if (sub === 'show') { sub = showFrom === 'best' ? 'best' : null; render(); return }
  const s = subject(); if (!s) return; showFrom = sub === 'best' ? 'best' : 'move'; const first = showFrom === 'best' ? bestOf(s)! : s.m
  const rest = showFrom === 'best' ? (s.before?.pv ?? '').split(' ').slice(1).join(' ') : s.after?.pv ?? ''
  // a missed chance is shown from the move that would have taken it
  const missed = showFrom === 'move' && s.cls === 'Miss' && bestOf(s); const f = missed || first, pv = missed ? (s.before?.pv ?? '').split(' ').slice(1).join(' ') : rest
  steps = [{ m: f, fen: f.after }, ...pvMoves(f.after, pv, 8).map(m => ({ m, fen: m.after }))]; si = 0; sub = 'show'; pinned = null; render()
  if (set.autoShow) { const run = () => { if (sub !== 'show' || !root || si >= steps.length - 1) return; si++; tick(steps[si].m); render(); timer = window.setTimeout(run, set.delay * 1000) }; timer = window.setTimeout(run, set.delay * 800) }
}
function retry() {
  halt(); if (mode === 'explore' && from === base + 1) { ply = base; mode = 'retry'; sub = null; nodes = []; ni = -1; pinned = null; hintLv = 0; render(); return }
  const f = ply; clear(); from = f; ply = f - 1; mode = 'retry'; earned = null; sound('move'); render()
}

// ---------- your own moves on the board ----------
function userMove(a: string, b: string, promo?: string) {
  halt()
  if (view === 'ana') { anaMove(a, b, promo); return }
  if (view === 'drill') { drillMove(a, b, promo); return }
  const fen = fenNow(); let m: Move; try { m = new Chess(fen).move({ from: a, to: b, promotion: promo ?? 'q' }) } catch { return }
  tick(m)
  if (mode === 'idle' && !sub && G!.moves[ply]?.san === m.san) { go(ply + 1, true); return }
  const s = subject()
  if (mode === 'retry') { base = ply; nodes = []; ni = -1; mode = 'explore' }
  else if (mode === 'idle') { base = sub ? ply - 1 : ply; from = ply; if (sub) from = -1; const keepPly = ply; nodes = []; ni = -1
    if (sub === 'best' && s) nodes = [{ m: bestOf(s)!, before: s.before, after: null, cls: 'Best' }]
    if (sub === 'show') nodes = steps.slice(0, si + 1).map(x => ({ m: x.m, before: null, after: null, cls: 'Good' as Cls }))
    ni = nodes.length - 1; mode = 'explore'; backTo = keepPly }
  else { if (sub === 'best' && s) { nodes = nodes.slice(0, ni); nodes.push({ m: bestOf(s)!, before: s.before, after: null, cls: 'Best' }); ni = nodes.length - 1 } else if (sub === 'show') { nodes = nodes.slice(0, ni); steps.slice(0, si + 1).forEach(x => nodes.push({ m: x.m, before: null, after: null, cls: 'Good' })); ni = nodes.length - 1 } else nodes = nodes.slice(0, ni + 1) }
  sub = null; pinned = null; earned = null
  nodes.push({ m, before: null, after: null, cls: null }); ni = nodes.length - 1; render(); void judge(ni)
}
let backTo = 0
async function look(fen: string, info?: (e: EvalResult) => void): Promise<EvalResult | null> { const o = overEval(fen); if (o) return o; const l = await live.ask(fen, { depth: 17, pv: 3, ms: 1100, info: info ? x => { const e = toEval(x); if (e) info(e) } : undefined }); return toEval(l) }
async function judge(i: number) {
  const n = nodes[i], me = n, prevFen = n.m.before
  const known = i ? nodes[i - 1].after : base <= G!.moves.length ? R!.evals[base] : null
  n.before = known ?? (await look(prevFen)); if (nodes[i] !== me) return
  if (i && !nodes[i - 1].after) nodes[i - 1].after = n.before
  const after = await look(n.m.after, e => { if (nodes[i] === me && ni === i && !me.cls) evalBar(e) }); if (nodes[i] !== me) return
  if (!after) { if (!me.cls) { me.cls = 'Good'; render() } return }
  n.after = after; n.cls = grade(n.m, n.before, after, base + i < R!.bookPly + 1); if (nodes[i] === me && view === 'rev') { if (ni === i) chime(BAD.includes(n.cls) ? WRONG : n.cls === 'Best' || n.cls === 'Great' || n.cls === 'Brilliant' ? GOOD : []); render() }
}
function grade(m: Move, before: EvalResult | null, after: EvalResult, inBook: boolean): Cls {
  if (inBook && O?.detectOpening([m.after])) return 'Book'
  if (m.san.endsWith('#')) return 'Best'
  const a = before ? buildMoveAnalyses([m], [before, after], 0)[0] : null, c = (a?.classification ?? 'Good') as Cls
  return before?.bestMoveSan === m.san && !['Brilliant', 'Great', 'Forced'].includes(c) ? 'Best' : c
}
function resume() { const t = from > 0 && from === base + 1 ? from : mode === 'explore' ? Math.max(backTo, base) : ply; go(t, true) }

// ---------- self analysis ----------
function analysisFrom() {
  anaBack = view === 'ana' ? anaBack : view; ids = 0; const mk = (m: Move | null, up: TNode | null, fen: string): TNode => { const n: TNode = { id: ids++, m, fen, up, kids: [], ev: null, ply: up ? up.ply + 1 : 0 }; up?.kids.push(n); return n }
  tree = mk(null, null, G?.fens[0] ?? new Chess().fen()); cur = tree; let n = tree; const at = mode === 'explore' ? base : ply
  if (R) tree.ev = R.evals[0]
  G?.moves.forEach((m, i) => { n = mk(m, n, m.after); n.ev = R?.evals[i + 1] ?? null; if (i + 1 === at) cur = n })
  if (mode === 'explore' && nodes.length) { let k = cur; nodes.forEach((x, i) => { k = k.kids.find(q => q.m?.san === x.m.san) ?? mk(x.m, k, x.m.after); if (i === ni) cur = k }) }
  halt(); live.stop(); exploring = false; bot = null; view = 'ana'; lines = []; think(); render()
}
function anaMove(a: string, b: string, p?: string) { let m: Move; try { m = new Chess(cur.fen).move({ from: a, to: b, promotion: p ?? 'q' }) } catch { return } tick(m); addNode(m); if (bot && new Chess(cur.fen).turn() === bot) void botMove() }
function addNode(m: Move) { const k = cur.kids.find(x => x.m!.san === m.san); if (k) cur = k; else { const n: TNode = { id: ids++, m, fen: m.after, up: cur, kids: [], ev: null, ply: cur.ply + 1 }; cur.kids.push(n); cur = n } lines = []; think(); render() }
async function botMove() { const at = cur; await new Promise(r => setTimeout(r, 450)); if (cur !== at || view !== 'ana' || gameOver(at.fen)) return; const l = await live.ask(at.fen, { depth: 12, ms: 500 }); if (cur !== at || !l[0]?.san[0]) return; const m = new Chess(at.fen).move(l[0].san[0]); tick(m); addNode(m) }
function think() { const n = cur; const o = overEval(n.fen); if (o) { n.ev = o; lines = []; live.stop(); return } void live.ask(n.fen, { depth: 22, pv: 3, ms: 4000, info: l => { if (cur === n && view === 'ana') { lines = l; n.ev = toEval(l); anaLive() } } }).then(l => { if (l.length && cur === n && view === 'ana') { lines = l; n.ev = toEval(l); anaLive() } }) }
const jump = (n: TNode | undefined | null) => { if (!n) return; if (n.m && n !== cur) tick(n.m); cur = n; lines = []; think(); render() }
function anaLive() {
  const over = gameOver(cur.fen), n0 = new Chess(cur.fen).moveNumber(), w = cur.fen.split(' ')[1] === 'w'
  evalBar(cur.ev, over)
  put('.lines', over ? `<div class="ln"><em>${over}</em><div>${over === '½-½' ? 'Draw' : 'Checkmate'}</div></div>` : [0, 1].map(k => { const l = lines[k]; if (!l) return `<div class="ln"><em>…</em><div></div></div>`; const e = toEval([l]); return `<div class="ln"><em class="${isBlk(e) ? 'blk' : ''}">${evText(e)}</em><div>${l.san.map((s, i) => `${(i + (w ? 0 : 1)) % 2 === 0 || !i ? `<span>${n0 + Math.floor((i + (w ? 0 : 1)) / 2)}${(i + (w ? 0 : 1)) % 2 ? '...' : '.'}</span>` : ''}<button data-line="${k},${i}">${san({ san: s, color: (i % 2 === 0) === w ? 'w' : 'b' })}</button>`).join('')}</div></div>` }).join(''))
  const b = lines[0]?.uci[0], arrows: Arrow[] = b && set.arrows !== 'off' && !bot ? [{ from: b.slice(0, 2), to: b.slice(2, 4), tone: 'blue' }] : []
  bd.set({ fen: cur.fen, last: cur.m, arrows, movable: bot ? (bot === 'w' ? 'b' : 'w') : 'both' })
}
function analysis() {
  root!.querySelector('.skc')?.remove()
  anaLive(); players(); let nm = ''; for (let n: TNode | null = cur; n && !nm; n = n.up) nm = O?.detectOpening([n.fen])?.opening.name ?? ''
  put('.oname', esc(nm || 'Starting Position'))
  if (exploring) explorer(); else {
    const cls = (n: TNode): Cls | null => (R && n.ply <= G!.moves.length && G!.moves[n.ply - 1] === n.m ? R.rows[n.ply - 1].cls : null)
    const mv = (n: TNode) => { const c = cls(n), i = c ? n.ply - 1 : -1; return mvCell(n.m!, c, n === cur, `data-t="${n.id}"`, set.skills ? i : -1) }
    const vtext = (n: TNode): string => { let h = '', x: TNode | undefined = n, first = true; while (x) { const m = x.m!; h += `${m.color === 'w' || first ? `<span>${new Chess(m.before).moveNumber()}${m.color === 'w' ? '.' : '...'}</span>` : ''}<button class="mv ${x === cur ? 'on' : ''}" data-t="${x.id}"><b>${san(m)}</b></button>`; first = false; const [k, ...alt]: TNode[] = x.kids; alt.forEach(q => { h += `(${vtext(q)})` }); x = k } return h }
    let h = '', n = tree.kids[0] as TNode | undefined, z = 0; const side1 = (p: TNode) => p.kids.slice(1).map(k => `<div class="vr">${vtext(k)}</div>`).join('')
    while (n) { const m = n.m!; let row = `<div class="lr ${z++ % 2 ? '' : 'alt'}"><span>${new Chess(m.before).moveNumber()}.</span>`, ex = side1(n.up!); if (m.color === 'w') { row += mv(n); const k: TNode | undefined = n.kids[0]; if (k) { row += mv(k); ex += side1(n); n = k.kids[0] } else n = undefined } else { row += '<div></div>' + mv(n); n = n.kids[0] } h += row + '</div>' + ex }
    if (put('.list', h || '<div class="oname" style="padding-top:18px;height:auto">Move a piece to begin.</div>')) toView('.list .on')
  }
  put('.tabs5', btn('options', IC.menu, 'Options') + btn('explore', IC.compass, 'Explore', false, exploring ? 'gold' : '') + `<button class="go" data-a="toreview" aria-label="Back to review">${IC.best}</button>` + btn('tback', IC.left, 'Back', !cur.up) + btn('tfwd', IC.right, 'Forward', !cur.kids.length))
}
function explorer() {
  const c = new Chess(cur.fen), key = cur.fen.split(' ').slice(0, 4).join(' '), alt = cur.fen.split(' ').slice(0, 3).join(' ') + ' -', cnt = book?.[key]?.[2] ?? book?.[alt]?.[2] ?? {}, tot = Object.values(cnt).reduce((a, b) => a + b, 0)
  const rows = c.moves({ verbose: true }).map(m => ({ m, n: cnt[m.san] ?? 0, nm: O?.detectOpening([m.after])?.opening.name ?? '' })).filter(x => x.n || x.nm).sort((a, b) => b.n - a.n)
  put('.list', rows.length ? rows.map(r => `<button class="ex" data-ex="${esc(r.m.san)}"><b>${san(r.m)}</b><span>${esc(r.nm)}</span><em>${tot && r.n ? Math.max(1, Math.round((r.n / tot) * 100)) + '%' : ''}</em></button>`).join('') : '<div class="oname" style="padding-top:18px;height:auto">No known openings from this position.</div>')
}

// ---------- practice ----------
function startDrill(kind: Drill['kind']) {
  halt(); live.stop(); const me = side; bd.flip(me === 'b')
  const mk = (o: Partial<Drill>): Drill => ({ kind, list: [], i: 0, fen: '', prev: null, state: 'ask', say: [], head: '', mk: null, hint: 0, you: me, ev: null, line: [], solved: 0, start: '', ...o })
  if (kind === 'opening') D = mk({ fen: G!.fens[0], start: G!.fens[0], say: [`Let's replay the ${R!.opening ?? 'opening'}. Play a book move for ${me === 'w' ? 'White' : 'Black'}, and I'll answer for the other side.`] })
  else if (kind === 'endgame') { const p = endStart()!; D = mk({ fen: G!.fens[p], start: G!.fens[p], ev: R!.evals[p], prev: G!.moves[p - 1] ?? null, say: [goalText(R!.evals[p], me)] }) }
  else { D = mk({ list: puzzles(kind) }); loadPuz(0) }
  view = 'drill'; seen = ''; render(); if (D.kind === 'opening' || D.kind === 'endgame') reply()
}
const goalText = (e: EvalResult | null, me: Color) => { const c = ev100(e) * (me === 'w' ? 1 : -1); return c > 150 ? 'You\'re winning here. Play it out against me and bring it home!' : c < -150 ? 'This one is hard to hold. See how long you can make me work for it.' : 'This is balanced. Try to outplay me from here!' }
function loadPuz(i: number) { const d = D!, p = d.list[i]; Object.assign(d, { i, fen: p.fen, prev: G!.moves[p.ply - 1] ?? null, state: 'ask', head: '', mk: null, hint: 0, ev: R!.evals[p.ply], arrows: [], say: [`${d.kind === 'tactics' ? pickText(['There was something good here. Can you find it?', 'What\'s the strongest move?', 'Look for checks, captures and threats.'], i) : pickText(['What would improve the position most?', 'Find the better plan here.'], i)} ${p.played ? `In the game, ${p.played} was played.` : ''}`] }) }
const pickText = (l: string[], i: number) => l[i % l.length]
function drill() {
  const d = D!, puz = d.kind === 'tactics' || d.kind === 'strategy', over = gameOver(d.fen), n = d.list.length
  bubble({ head: d.head || undefined, mk: d.mk, body: `<div class="bt">${tok(d.say, false)}</div>`, key: `d${d.i}${d.state}${d.head}${d.line.length}` })
  const b = puz ? moveOf(d.fen, d.list[d.i].best) : null, ar: Arrow[] = d.arrows ?? [], tints: Tint[] = d.hint && b ? [toTint({ sq: b.from, tone: 'green' })] : []
  bd.set({ fen: d.fen, last: d.prev, mark: d.state === 'right' ? 'Right' : d.state === 'wrong' ? 'Wrong' : null, arrows: d.hint > 1 && b ? [{ from: b.from, to: b.to, tone: 'green' }] : ar, tints, movable: d.state === 'ask' && !over ? d.you : null })
  evalBar(d.ev, over); players(); root!.querySelector('.skc')?.remove()
  put('.strip', `<span></span><div style="text-align:center;color:#c3c2c1;font-weight:600">${puz ? `${d.i + 1} of ${n}<div style="display:flex;gap:6px;justify-content:center;margin-top:9px">${d.list.map((_, i) => `<i style="width:${i === d.i ? 20 : 8}px;height:8px;border-radius:4px;background:${i < d.i || (i === d.i && d.state === 'right') ? '#81b64c' : i === d.i ? '#fff' : '#4b4847'};transition:.25s"></i>`).join('')}</div>` : `${d.you === 'w' ? 'You are White' : 'You are Black'}${d.line.length ? ` · ${Math.ceil(d.line.length / 2)} move${d.line.length > 2 ? 's' : ''}` : ''}`}</div><span></span>`)
  const lastP = d.i === n - 1
  put('.acts', puz ? btn('dhint', IC.hint, 'Hint', d.state !== 'ask' || d.hint > 1) + btn('dsolve', IC.hand, 'Solution', d.state === 'right' || d.state === 'shown') + btn('dagain', IC.retry, 'Retry', d.state === 'ask') + `<button class="go" data-a="dnext">${lastP ? 'Finish' : 'Next'}</button>`
    : btn('dhint2', IC.hint, 'Hint', d.state !== 'ask') + btn('dundo', IC.undo, 'Undo', d.line.length < 2 || d.state === 'wait') + btn('drestart', IC.retry, 'Restart') + '<button class="go" data-a="dend">Finish</button>')
}
function drillMove(a: string, b: string, p?: string) {
  const d = D!; let m: Move; try { m = new Chess(d.fen).move({ from: a, to: b, promotion: p ?? 'q' }) } catch { return } tick(m); d.arrows = []
  if (d.kind === 'opening') {
    const o = O?.detectOpening([m.after])?.opening.name, had = O && new Chess(d.fen).moves({ verbose: true }).filter(x => O!.detectOpening([x.after]))
    if (!o) { d.state = 'wrong'; const h = had?.[0]; d.prev = m; d.fen = m.after; d.head = `${san(m, true)} leaves the book`; d.mk = 'Wrong'; d.say = [h ? `Theory continues with ${had!.slice(0, 3).map(x => x.san).join(' or ')}. Try again!` : 'That\'s the end of the line here. Well done!']; chime(WRONG); render(); setTimeout(() => { if (D === d && d.state === 'wrong') { d.fen = m.before; d.prev = d.line[d.line.length - 1] ?? null; d.state = 'ask'; d.head = ''; d.mk = null; render() } }, 1900); return }
    d.fen = m.after; d.prev = m; d.line.push(m); d.head = `${san(m, true)} is a book move`; d.mk = 'Book'; d.say = [`${o}.`]; d.state = 'wait'; render(); reply(); return
  }
  if (d.kind === 'endgame') { d.fen = m.after; d.prev = m; d.line.push(m); d.state = 'wait'; d.head = ''; d.mk = null; const before = d.ev; d.say = ['Let me think…']; render(); void endReply(m, before); return }
  const z = d.list[d.i], ok = m.san === z.best || m.san.endsWith('#'); d.fen = m.after; d.prev = m
  const right = (t: Tok[], best: boolean) => { d.state = 'right'; if (d.hint < 2) d.solved++; d.head = `${san(m, true)} is ${best ? 'correct!' : 'good too!'}`; d.mk = 'Right'; d.say = t; chime(GOOD); render() }
  if (ok) { const f = facts(m, G!.moves[z.ply - 1])[0]; right(f && f.kind !== 'improve' ? f.ing[0] : ['That\'s the move Stockfish likes most. Nicely spotted!'], true); return }
  d.state = 'wait'; d.head = `${san(m, true)}`; d.say = ['Let me check that…']; render()
  void look(m.after).then(e => {
    if (D !== d || d.state !== 'wait') return; d.ev = e ?? d.ev; const s = d.you === 'w' ? 1 : -1, loss = winPct(s * ev100(R!.evals[z.ply])) - winPct(s * ev100(e))
    if (e && loss <= 2) { right([`Stockfish slightly prefers ${z.best}, but this works just as well.`], false); return }
    d.state = 'wrong'; d.head = `${san(m, true)} isn't it`; d.mk = 'Wrong'; const r = e && moveOf(m.after, e.bestMoveSan); d.arrows = r ? [{ from: r.from, to: r.to, tone: 'red' }] : []; d.say = [m.san === z.played ? 'That\'s what happened in the game. Look for something stronger!' : r ? `The reply ${r.san} is a problem. Give it another try!` : 'Give it another try!']; chime(WRONG); render()
  })
}
function reply() { const d = D!; if (new Chess(d.fen).turn() === d.you) return; if (d.kind === 'endgame') { d.state = 'wait'; render(); void endReply(null, d.ev); return }
  d.state = 'wait'; const at = d.fen; setTimeout(() => {
    if (D !== d || d.fen !== at || !O) return; const g = G!.moves[d.line.length], c = new Chess(at), l = c.moves({ verbose: true }).filter(x => O!.detectOpening([x.after]))
    const same = d.line.every((x, i) => x.san === G!.moves[i]?.san), m = same && g && l.some(x => x.san === g.san) ? l.find(x => x.san === g.san)! : l[Math.floor(Math.random() * l.length)]
    if (!m) { d.state = 'done'; d.head = 'Well done!'; d.mk = 'Right'; d.say = [`You know ${Math.ceil(d.line.length / 2)} moves of theory here. That's where the book ends.`]; chime(WIN); render(); return }
    tick(m); d.fen = m.after; d.prev = m; d.line.push(m); const more = new Chess(d.fen).moves({ verbose: true }).some(x => O!.detectOpening([x.after]))
    if (more) { d.state = 'ask'; d.head = `${san(m, true)} is a book move`; d.mk = 'Book'; d.say = [`${O.detectOpening([m.after])!.opening.name}. Your turn!`] } else { d.state = 'done'; d.head = 'Well done!'; d.mk = 'Right'; d.say = [`That's all of the known theory in the ${O.detectOpening([m.after])!.opening.name}.`]; chime(WIN) }
    render() }, 650) }
async function endReply(mine: Move | null, before: EvalResult | null) {
  const d = D!, at = d.fen, fin = () => { const o = gameOver(d.fen); if (!o) return false; d.state = 'done'; const won = o === (d.you === 'w' ? '1-0' : '0-1'); d.head = o === '½-½' ? 'Draw' : won ? 'You won!' : 'Checkmate'; d.mk = won ? 'Right' : null; d.say = [won ? 'Excellent technique. You turned it into a full point!' : o === '½-½' ? 'A draw. Sometimes that\'s a great result!' : 'I got you this time. Press Restart to try again.']; if (won) { chime(WIN); confetti() } render(); return true }
  if (fin()) return
  const l = await live.ask(at, { depth: 16, pv: 1, ms: 900 }); if (D !== d || d.fen !== at || !l[0]?.san[0]) return
  const e = toEval(l); let txt: Tok[] = ['Your turn.'], cls: Cls | null = null
  if (mine && before && e) { cls = grade(mine, before, e, false); const t = talk({ m: mine, cls, before, after: e, best: moveOf(mine.before, before.bestMoveSan), ply: 60 + d.line.length, seed: d.line.length, you: d.you, tried: true }); txt = t.toks }
  const m = new Chess(at).move(l[0].san[0]); tick(m); d.fen = m.after; d.prev = m; d.line.push(m); d.ev = e; if (fin()) return
  d.head = mine && cls ? `${san(mine, true)} ${headline(cls, cls === 'Best')}` : ''; d.mk = cls; d.say = txt; d.state = 'ask'; render()
  void look(d.fen).then(x => { if (x && D === d && d.fen === m.after) { d.ev = x; evalBar(x) } })
}

// ---------- sheets ----------
function sheet(title: string, html: string, o: { big?: boolean; full?: boolean; id?: string } = {}) {
  let s = root!.querySelector<HTMLElement>('.shade'); const y = s && s.dataset.id === o.id ? s.querySelector('.sheet')!.scrollTop : 0, again = s?.dataset.id === o.id && !!s
  if (!s) { s = document.createElement('div'); s.className = 'shade'; root!.append(s) }
  s.dataset.id = o.id ?? ''; s.innerHTML = `<div class="sheet ${o.full ? 'full' : ''}" role="dialog" aria-modal="true" aria-label="${title}"><h2 class="${o.big ? 'big' : ''}"><span>${title}</span><button data-a="x" aria-label="Close">${IC.close}</button></h2>${html}</div>`
  if (again) { const e = s.querySelector<HTMLElement>('.sheet')!; e.style.animation = 'none'; e.scrollTop = y } else { const e = s.querySelector<HTMLElement>('.sheet')!; e.tabIndex = -1; e.focus({ preventScroll: true }) }
}
const unsheet = () => root!.querySelector('.shade')?.remove()
function settings() {
  const tg = (k: keyof Settings, l: string) => `<button class="set" role="switch" aria-checked="${set[k]}" data-tg="${k}">${l}<span class="tg"></span></button>`
  const sel = (k: keyof Settings, l: string, o: [string | number, string][]) => `<label class="set">${l}<em>${o.find(x => String(x[0]) === String(set[k]))?.[1] ?? ''}${IC.sort}</em><select data-sel="${k}">${o.map(x => `<option value="${x[0]}" ${String(x[0]) === String(set[k]) ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>`
  sheet('Settings', tg('voice', 'Voice') + tg('skills', 'Skills') + tg('face', 'Show Coach Avatar') + sel('arrows', 'Arrows', [['coach', "Coach's Arrows"], ['best', 'Best Move'], ['both', "Coach's Arrows + Best Move"], ['off', 'Off']]) + sel('as', 'Reviewing as', [['both', 'Both'], ['me', 'Myself'], ['w', 'White'], ['b', 'Black']]) + sel('bar', 'Eval Bar Location', [['top', 'Top'], ['off', 'Off']]) +
    `<div class="set">Chess Engine<em>Stockfish 19</em></div>` + sel('depth', 'Strength', [[12, 'Fast'], [15, 'Standard'], [18, 'Deep']]) + tg('badges', 'Show Move Classification On Board') + tg('autoShow', 'Autoplay Show Moves') + sel('delay', 'Delay Between Moves', [[0.5, '0.5 seconds'], [1, '1 second'], [2, '2 seconds'], [3, '3 seconds']]) + tg('time', 'Show Time Spent On Move') + tg('sound', 'Sound') +
    `<button class="set" data-a="stops">Pause On<em>${set.stops.length} types${IC.right}</em></button><button class="set" data-a="coaches">Coach<em>${COACHES.find(c => c.id === set.coach)?.name}${IC.right}</em></button>`, { full: true, id: 'set' })
}
const ALL: Cls[] = ['Book', 'Brilliant', 'Great', 'Tricky', 'Best', 'Excellent', 'Good', 'Inaccuracy', 'Mistake', 'Miss', 'Blunder']
const stops = () => sheet('Pause On', ALL.map(k => `<button class="set" role="switch" aria-checked="${set.stops.includes(k)}" data-stop="${k}"><span style="display:flex;gap:12px;align-items:center;flex:1">${mark(k)}${k === 'Book' ? 'Last Book Move' : k}</span><span class="tg"></span></button>`).join(''), { full: true, id: 'stops' })
const coaches = () => sheet('Choose Your Coach', `<div class="coaches">${COACHES.map(c => `<button class="cc ${c.id === set.coach ? 'on' : ''}" data-coach="${c.id}">${c.svg}${c.name}<span>${c.note}</span></button>`).join('')}</div>`, { id: 'coach' })
let cat: Cat = 'Fundamentals'
function skills() {
  const l = SKILLS.filter(s => s.cat === cat).sort((a, b) => rank(a) - rank(b))
  sheet('Skills', `<div class="stabs">${CATS.map(c => `<button data-cat="${c}" class="${c === cat ? 'on' : ''}">${c}</button>`).join('')}</div>${l.map(s => `<button class="sk ${unlocked(s) ? '' : 'lock'}" data-skill="${s.id}"><i style='background-image:${PIECE[s.pc]}'></i><div><h4>${s.name}${mastered(s) ? '<b>Mastered</b>' : `<span>${points(s.id)}/${s.need}</span>`}</h4><div class="mt"><i style="width:${Math.min(100, (points(s.id) / s.need) * 100)}%"></i></div></div></button>`).join('')}`, { big: true, full: true, id: 'sk' + cat })
}
const rank = (s: Skill) => (mastered(s) ? 1 : unlocked(s) ? 0 : 2)
const skillInfo = (s: Skill) => sheet(s.name, `<div style="display:grid;justify-items:center;gap:16px;padding-bottom:18px;text-align:center"><i style='width:110px;height:110px;background:${PIECE[s.pc]} center/contain no-repeat'></i><p style="line-height:21px;color:#c3c2c1">${s.text}</p><b>${mastered(s) ? 'Mastered' : unlocked(s) ? `${points(s.id)} of ${s.need} points` : 'Master another skill in this group to unlock it.'}</b></div><button class="go" data-a="skills">Got it!</button>`, { big: true, id: 'ski' })
const options = () => sheet('Options', `<button class="opt" data-a="flip">${IC.flip}Flip board</button><button class="opt" data-a="reset">${IC.retry}Reset analysis</button><button class="opt" data-a="bot">${IC.bot}${bot ? 'Stop playing Stockfish' : 'Finish vs Stockfish'}</button><button class="opt" data-a="share">${IC.share}Share game</button><button class="opt" data-a="new">${IC.plus}Load another game</button>`, { id: 'opt' })
async function shareGame() { const t = G!.pgn; unsheet(); try { if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ title: `${G!.white} vs ${G!.black}`, text: t }); else { await navigator.clipboard.writeText(t); toast('Game copied') } } catch { /* cancelled */ } }

// ---------- input ----------
const ACT: Record<string, () => void> = {
  back: () => { if (view === 'sum' || view === 'load' || view === 'busy') { if (view === 'load' && G && R) { view = 'sum'; render() } else close() } else if (view === 'rev') { if (mode !== 'idle' || sub) resume(); else { halt(); clear(); view = 'sum'; render() } } else if (view === 'ana') { live.stop(); clear(); view = anaBack === 'drill' ? 'take' : anaBack; render() } else if (view === 'drill') { live.stop(); D = null; bd.flip(youC() === 'b'); view = 'take'; render() } else { view = 'sum'; render() } },
  lens: analysisFrom, gear: settings, start: () => { clear(); ply = 0; view = 'rev'; render(); if (set.auto) auto(); else timer = window.setTimeout(() => { if (view === 'rev' && ply === 0 && mode === 'idle') next() }, 350) },
  chev: () => { expanded = !expanded; const y = $('.pane').scrollTop; root!.querySelectorAll('.fold').forEach(f => f.classList.toggle('op', expanded)); $('.chev').classList.toggle('up', expanded); $('.chev').setAttribute('aria-label', expanded ? 'Show fewer move types' : 'Show all move types'); $('.pane').scrollTop = y; last.delete('.pane') },
  take: () => { view = 'take'; render(); $('.pane').scrollTop = 0 }, done: () => close(), new: () => { unsheet(); halt(); live.stop(); view = 'load'; loadErr = ''; render() },
  next: () => { if (sub || (mode === 'explore' && from !== base + 1)) { if (mode === 'explore' && sub) { sub = null; render() } else resume() } else if (mode === 'retry' || mode === 'explore') { const f = from; clear(); ply = f; next() } else next() },
  show, best: () => { halt(); sub = 'best'; pinned = null; const s = subject(); if (s) tick(bestOf(s)!); render() }, retry, hint: () => { hintLv = Math.min(2, hintLv + 1); render() },
  undo: () => { nodes = nodes.slice(0, ni); ni--; live.stop(); sound('move'); if (ni < 0) go(backTo, true); else render() },
  prev: () => step(-1), fwd: () => step(1), first: () => { halt(); go(0) }, last: () => { halt(); go(G!.moves.length) }, auto,
  opening: () => { analysisFrom(); exploring = true; render() }, skills, coaches, stops, x: () => { unsheet(); render() },
  options, flip: () => { bd.flip(); unsheet(); last.delete('.pb[data-p=t]'); render() }, reset: () => { unsheet(); mode = 'idle'; nodes = []; const p = cur.ply; analysisFrom(); let n: TNode = tree; while (n.kids[0] && n.ply < p) n = n.kids[0]; jump(n) }, share: () => void shareGame(),
  bot: () => { unsheet(); bot = bot ? null : new Chess(cur.fen).turn() === 'w' ? 'b' : 'w'; toast(bot ? `You play ${bot === 'w' ? 'Black' : 'White'} from here` : 'Free analysis'); render() },
  explore: () => { exploring = !exploring; render() }, toreview: () => { const p = Math.min(cur.ply, G?.moves.length ?? 0); let n: TNode = cur; while (n.up && G?.moves[n.ply - 1] !== n.m) n = n.up; live.stop(); if (!R) return; clear(); go(n.up || !p ? n.ply : 0, true) },
  tback: () => jump(cur.up), tfwd: () => jump(cur.kids[0]),
  recent: () => void findRecent(), load: () => void loadText(),
  dhint: () => { D!.hint++; render() }, dsolve: () => { const d = D!, z = d.list[d.i], m = moveOf(z.fen, z.best)!; Object.assign(d, { fen: m.after, prev: m, state: 'shown', head: `${san(m, true)} is best`, mk: 'Best', say: facts(m, G!.moves[z.ply - 1])[0].ing[0], hint: 0, arrows: [] }); tick(m); render() },
  dagain: () => { loadPuz(D!.i); render() }, dnext: () => { const d = D!; if (d.i < d.list.length - 1) { loadPuz(d.i + 1); render() } else { const n = d.solved; if (n === d.list.length) { confetti(); chime(WIN) } toast(`${n} of ${d.list.length} solved`); ACT.back() } },
  dhint2: () => { const d = D!; if (d.kind === 'opening') { const l = new Chess(d.fen).moves({ verbose: true }).filter(x => O!.detectOpening([x.after])).slice(0, 3); d.arrows = l.map(m => ({ from: m.from, to: m.to, tone: 'green' })); render(); return } const at = d.fen; void look(at).then(e => { const m = e && moveOf(at, e.bestMoveSan); if (m && D === d && d.fen === at) { d.arrows = [{ from: m.from, to: m.to, tone: 'green' }]; render() } }) },
  dundo: () => { const d = D!, k = new Chess(d.fen).turn() === d.you ? 2 : 1; d.line.splice(-k); const l = d.line[d.line.length - 1]; d.fen = l?.after ?? d.start; d.prev = l ?? null; Object.assign(d, { state: 'ask', head: '', mk: null, say: ['Take another try from here.'], arrows: [] }); live.stop(); render(); if (new Chess(d.fen).turn() !== d.you) reply() },
  drestart: () => { live.stop(); startDrill(D!.kind) }, dend: () => ACT.back(),
}
function click(e: Event) {
  const t = e.target as HTMLElement
  if (t.classList.contains('shade')) { unsheet(); render(); return }
  const g = t.closest<HTMLElement>('[data-graph]'); if (g && G && R) { const r = g.getBoundingClientRect(); halt(); go(Math.round(Math.min(1, Math.max(0, ((e as MouseEvent).clientX - r.left) / r.width)) * G.moves.length)); return }
  const b = t.closest<HTMLElement>('button,[data-hi]'); if (!b || (b as HTMLButtonElement).disabled) return
  const d = b.dataset
  if (d.a) { if (/^(gear|skills|coaches|options)$/.test(d.a)) halt(); ACT[d.a]?.() }
  else if (d.ply) { halt(); go(+d.ply) } else if (d.n) { ni = +d.n; tick(nodes[ni].m); sub = null; render() } else if (d.step) { halt(); si = +d.step; tick(steps[si].m); render() }
  else if (d.pv) { const s = subject()!; const ms = pvMoves(s.m.after, s.after!.pv!, +d.pv + 1); nodes = nodes.slice(0, ni + 1); ms.forEach(m => nodes.push({ m, before: null, after: null, cls: null })); const a = ni + 1; ni = nodes.length - 1; tick(ms[ms.length - 1]); for (let k = a; k < ni; k++) nodes[k].cls = 'Best'; render(); void judge(ni) }
  else if (d.hi) { const x = curTalk?.toks[+d.hi]; if (x && typeof x !== 'string') { pinned = pinned === x.h ? null : x.h; render() } }
  else if (d.side) { side = d.side as Color; topicOpen = null; render() } else if (d.topic) { topicOpen = topicOpen === d.topic ? null : d.topic; render() } else if (d.go) go(+d.go); else if (d.drill) startDrill(d.drill as Drill['kind']);
  else if (d.t) { const f = (n: TNode): TNode | null => { if (n.id === +d.t!) return n; for (const k of n.kids) { const r = f(k); if (r) return r } return null }; jump(f(tree)) }
  else if (d.line) { const [k, i] = d.line.split(',').map(Number), l = lines[k].san.slice(0, i + 1); for (const s of l) { const m = new Chess(cur.fen).move(s), x = cur.kids.find(q => q.m!.san === m.san); if (x) cur = x; else { const n: TNode = { id: ids++, m, fen: m.after, up: cur, kids: [], ev: null, ply: cur.ply + 1 }; cur.kids.push(n); cur = n } } tick(cur.m!); lines = []; think(); render() }
  else if (d.ex) { const m = new Chess(cur.fen).move(d.ex); tick(m); addNode(m) } else if (d.gm) { const g = recent![+d.gm], u = (readStorage(USERNAME_KEY) ?? '').toLowerCase(); void begin(g.pgn, g.white.username.toLowerCase() === u ? 'w' : 'b') }
  else if (d.tg) { const k = d.tg as 'voice'; set[k] = !set[k]; keep(); if (k === 'voice' && !set.voice) try { speechSynthesis.cancel() } catch { /* none */ } settings(); apply() }
  else if (d.stop) { set.stops = set.stops.includes(d.stop) ? set.stops.filter(x => x !== d.stop) : [...set.stops, d.stop]; keep(); stops() }
  else if (d.coach) { set.coach = d.coach; keep(); last.delete('.coach'); last.delete('.pane'); unsheet(); render() } else if (d.cat) { cat = d.cat as Cat; skills() } else if (d.skill) skillInfo(SKILLS.find(s => s.id === d.skill)!)
}
function apply() { $('.ev').style.visibility = set.bar === 'off' ? 'hidden' : ''; if (G && R) render() }
function change(e: Event) { const s = e.target as HTMLSelectElement; const k = s.dataset?.sel as keyof Settings | undefined; if (!k) return; (set as Record<string, unknown>)[k] = typeof DEF[k] === 'number' ? +s.value : s.value; keep(); if (k === 'depth' && G) { unsheet(); void begin(G.pgn, G.you); return } settings(); apply() }
function keys(e: KeyboardEvent) {
  if (!root || e.metaKey || e.ctrlKey || e.altKey) return; const t = e.composedPath()[0] as HTMLElement; if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) && e.key !== 'Escape') return
  const sh = root.querySelector('.shade'); if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (sh) { unsheet(); render() } else ACT.back(); return } if (sh) return
  const k = e.key; e.stopPropagation(); if (view === 'rev') { if (k === 'ArrowLeft') step(-1); else if (k === 'ArrowRight') step(1); else if (k === 'ArrowUp') ACT.first(); else if (k === 'ArrowDown') ACT.last(); else if (k === ' ' && t.tagName !== 'BUTTON') ACT.next(); else return; e.preventDefault() } else if (view === 'ana') { if (k === 'ArrowLeft') jump(cur.up); else if (k === 'ArrowRight') jump(cur.kids[0]); else return; e.preventDefault() }
}
function swipe(el: HTMLElement) {
  let x = 0, acc = 0, on = false, moved = false
  el.addEventListener('pointerdown', e => { if (view !== 'rev') return; on = true; moved = false; x = e.clientX; acc = 0 })
  addEventListener('pointermove', e => { if (!on || !root) return; acc += e.clientX - x; x = e.clientX; while (Math.abs(acc) > 46) { moved = true; step(acc > 0 ? -1 : 1); acc -= Math.sign(acc) * 46 } })
  addEventListener('pointerup', () => { on = false }); addEventListener('pointercancel', () => { on = false })
  el.addEventListener('click', e => { if (moved) { e.stopPropagation(); moved = false } }, true)
}
// Pull the coach down to uncover the evaluation bar and buttons; tap or pull up to bring the coach back.
function dragCoach(el: HTMLElement) {
  let y = 0, on = false, d = 0; el.addEventListener('pointerdown', e => { if (!(e.target as HTMLElement).closest('.bub') || matchMedia('(min-width:900px)').matches) return; on = true; y = e.clientY; d = 0; el.style.transition = 'none' })
  addEventListener('pointermove', e => { if (!on || !root) return; d = e.clientY - y; const h = $('.bub').offsetHeight - 24; el.style.transform = `translateY(${Math.max(0, Math.min(h, (collapsed ? h : 0) + d))}px)` })
  const end = () => { if (!on || !root) return; on = false; el.style.transition = ''; if (Math.abs(d) > 24) collapsed = d > 0; else if (collapsed && Math.abs(d) < 5) collapsed = false; el.style.transform = collapsed ? `translateY(${$('.bub').offsetHeight - 24}px)` : '' }
  addEventListener('pointerup', end); addEventListener('pointercancel', end)
}

// ---------- open and close ----------
export function open(o: OpenOptions = {}) {
  if (root) return; onClose = o.onClose; last.clear(); seen = ''; shell(); root!.addEventListener('change', change); addEventListener('resize', resized)
  $('.ev').style.visibility = set.bar === 'off' ? 'hidden' : ''; warmPool()
  if (o.pgn) void begin(o.pgn, o.you ?? null); else { G = null; R = null; view = 'load'; loadErr = ''; render() }
  root!.tabIndex = -1; root!.focus({ preventScroll: true })
}
const resized = () => { if (root) { last.delete('.strip'); render() } }
export function close() {
  if (!root) return; halt(); token++; stopAnalysis(); live.kill(); try { speechSynthesis.cancel() } catch { /* none */ }
  const r = root, h = holder; root = null; removeEventListener('keydown', keys, true); removeEventListener('resize', resized); r.classList.add('bye'); setTimeout(() => h.remove(), 240); onClose?.()
}
export const isOpen = () => !!root
