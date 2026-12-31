// Openings: the coach teaches lines, ideas, tactics and traps, then brings lines back for practice.
// The lessons are in ../../../review/lessons.json, compiled from ../../lessons.
import { Chess, type Move } from 'chess.js'
import css from './review.css?inline'
import own from './train.css?inline'
import { Board, type Arrow, type Tone, type View } from './board'
import { IC, Look, Sounds, fig, mark, pieceImg, type Mark } from './art'
import { readStorage, writeStorage } from '../lib/storage'

type Kind = 'main' | 'side' | 'off' | 'tactic' | 'set' | 'avoid'
type Sec = 'main' | 'side' | 'ideas' | 'tactic' | 'trap'
interface Line { k: Kind; name: string; m: string[]; n: string[]; ask?: number; from?: number; q?: string; bad?: number[]; right?: { m: string; n: string } }
interface Idea { name: string; mv: string; ar: string[]; text: string }
interface Opening { id: string; side: 'w' | 'b'; name: string; pic: string; mv: string; big: string; ideas: Idea[]; lines: Line[] }
interface Item { key: string; o: Opening; sec: Sec; name: string; line?: Line; idea?: Idea }
interface Mem { n: number; due: number } // n: how many times in a row it was remembered
interface Save { l: Record<string, Mem>; side: 'w' | 'b'; last?: string }
type Phase = 'learn' | 'ask' | 'done' | 'trap'

const SECS: { k: Sec; name: string; of: Kind[]; sub: (o: Opening) => string }[] = [
  { k: 'main', name: 'Main Line', of: ['main'], sub: o => `${Math.ceil(o.lines.find(l => l.k === 'main')!.m.length / 2)} moves, each one explained` },
  { k: 'side', name: 'Sidelines', of: ['side'], sub: o => `What else ${o.side === 'w' ? 'Black' : 'White'} can try` },
  { k: 'ideas', name: 'Ideas', of: ['off'], sub: () => 'Plans, even when they go off script' },
  { k: 'tactic', name: 'Tactics', of: ['tactic'], sub: () => 'Shots that win material' },
  { k: 'trap', name: 'Traps', of: ['set', 'avoid'], sub: () => 'Ones to set and ones to avoid' },
]
const GROUPS: [string, string[]][] = [
  ['After 1. e4 e5', ['italian', 'evans', 'ruy', 'scotch', 'scotchg', 'vienna', 'kg', 'four', 'danish', 'ponziani']],
  ['Against the Sicilian', ['alapin', 'morra']], ['With 1. d4', ['qg', 'london', 'jobava', 'catalan', 'colle', 'tromp']], ['With 1. c4 or 1. Nf3', ['english', 'kia']],
  ['Against 1. e4', ['twok', 'petrov', 'philidor', 'najdorf', 'dragon', 'french', 'caro', 'scandi', 'pirc', 'alekhine']],
  ['Against 1. d4', ['qgd', 'qga', 'slav', 'nimzo', 'kid', 'grunfeld', 'benoni', 'benko', 'dutch', 'budapest']],
]
const WAIT = [1, 1, 3, 7, 16, 35, 90] // days until a line comes back
const SKEY = 'brilliancy.openings'
const save: Save = { l: {}, side: 'w' }
try { const j = JSON.parse(readStorage(SKEY) ?? '{}'); if (j.l && typeof j.l === 'object') Object.assign(save, j) } catch { /* first use */ }
const keep = () => writeStorage(SKEY, JSON.stringify(save))
const today = (add = 0) => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + add).getTime() }

let data: Opening[] | null = null, root: HTMLElement | null = null, holder: HTMLElement, bd: Board, onClose: (() => void) | undefined
let openId = '', top = 0, it: Item | null = null, phase: Phase = 'learn', ply = 0, fens: string[] = [], mvs: Move[] = [], start = 0
let misses = 0, helped = false, hint = 0, wrong = '', peek: number | null = null, reply = 0, queue: Item[] | null = null, qn = 0, qi = 0, solved = false, shown = '', seen = ''
const shaky = new Set<string>() // lines that needed help in this practice
const $ = <T extends HTMLElement>(s: string) => root!.querySelector<T>(s)!
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`

// ---------- lessons and progress ----------
const itemsOf = (o: Opening, s: Sec): Item[] => {
  const of = SECS.find(x => x.k === s)!.of, a: Item[] = s === 'ideas' ? o.ideas.map(i => ({ key: `${o.id}/idea/${i.name}`, o, sec: s, name: i.name, idea: i })) : []
  return a.concat(o.lines.filter(l => of.includes(l.k)).map(l => ({ key: `${o.id}/${l.k}/${l.name}`, o, sec: s, name: l.name, line: l })))
}
const allOf = (o: Opening) => SECS.flatMap(s => itemsOf(o, s.k))
const did = (i: Item) => !!save.l[i.key]
const due = () => data!.flatMap(allOf).filter(i => i.line && did(i) && save.l[i.key].due <= Date.now()).sort((a, b) => save.l[a.key].due - save.l[b.key].due)
const find = (key?: string) => key ? data!.flatMap(allOf).find(i => i.key === key) ?? null : null
function remember(i: Item) {
  const was = save.l[i.key], n = !i.line ? 1 : misses ? 0 : helped ? was?.n ?? 0 : Math.min((was?.n ?? 0) + 1, WAIT.length - 1)
  save.l[i.key] = { n, due: i.line ? today(misses || helped ? 1 : WAIT[n]) : Infinity }; keep()
}
const following = (i: Item): Item | null => { const a = allOf(i.o); return a[a.findIndex(x => x.key === i.key) + 1] ?? null }

// ---------- picking (no board) ----------
const face = () => `<button class="face" data-a="coach" aria-label="Choose your coach">${Look.coach()}</button>`
function pick() {
  if (!data) return
  const d = due(), last = find(save.last), any = Object.keys(save.l).length > 0
  const say = d.length ? `${plural(d.length, 'line')} ${d.length === 1 ? 'is' : 'are'} ready to go over again. A few minutes now will make ${d.length === 1 ? 'it' : 'them'} stick.` : any ? 'Pick up where you left off, or try something new.' : "Pick an opening and I'll show you why every move is played."
  const now = (d.length ? `<div class="now"><div><b>Today's Practice</b><small>${plural(d.length, 'line')} from memory</small></div><button class="go" data-a="practice">Practice</button></div>` : '') +
    (last ? `<div class="now"><div><b>${esc(last.o.name)}</b><small>${SECS.find(s => s.k === last.sec)!.name}${last.sec === 'main' ? '' : `: ${esc(last.name)}`}</small></div><button class="${d.length ? 'sec' : 'go'}" data-a="resume">Continue</button></div>` : '')
  const row = (o: Opening) => {
    const all = allOf(o), p = Math.round(all.filter(did).length / all.length * 100), up = o.id === openId
    return `<div class="op ${up ? 'up' : ''}" data-op="${o.id}"><button class="on" data-o="${o.id}" aria-expanded="${up}"><i style="${pieceImg(o.pic)}"></i><span><b>${esc(o.name)}</b><small>${esc(o.mv)}</small></span><span class="ring" style="--p:${p}%" aria-label="${p}% learned">${p}%</span></button>${up ? `<p class="big">${esc(o.big)}</p>` + SECS.map(s => {
      const a = itemsOf(o, s.k), n = a.filter(did).length
      return `<button class="sr" data-s="${s.k}">${icon(s.k)}<span><b>${s.name}</b><small>${s.sub(o)}</small></span><em class="${n === a.length ? 'all' : ''}">${s.k === 'main' ? (n ? 'Learned' : '') : `${n} of ${a.length}`}</em>${IC.right}</button>`
    }).join('') : ''}</div>`
  }
  const groups = GROUPS.map(([t, ids]) => [t, ids.map(i => data!.find(o => o.id === i)!).filter(o => o.side === save.side)] as const).filter(g => g[1].length)
  $('.pane').innerHTML = `<div class="cr">${face()}<div class="bub"><div class="bt">${say}</div></div></div>${now ? `<div class="card">${now}</div>` : ''}
<div class="seg2" role="group" aria-label="Your color"><button data-side="w" aria-pressed="${save.side === 'w'}">Play as White</button><button data-side="b" aria-pressed="${save.side === 'b'}">Play as Black</button></div>
${groups.map(([t, os]) => `<h2 class="gh">${t}</h2><div class="card">${os.map(row).join('')}</div>`).join('')}
<p class="src">Explanations drawn from Wikipedia and Wikibooks' Chess Opening Theory. Every line was checked with Stockfish.</p>`
}
const icon = (s: Sec) => s === 'main' ? mark('Book') : s === 'tactic' ? mark('Brilliant') : `<svg viewBox="0 0 24 24" ${s === 'side' ? 'style="color:#6fa3dc"' : s === 'ideas' ? 'style="color:#e9c64d"' : 'style="color:#e0a24c"'}>${(s === 'side' ? IC.compass : s === 'ideas' ? IC.hint : IC.target).replace(/^<svg/, '<svg x="0" y="0" width="24" height="24"')}</svg>`
function toPick() {
  stop(); const from = it?.o; it = null; queue = null; if (from) { openId = from.id; if (from.side !== save.side) { save.side = from.side; top = -1 } }
  render(); const p = $('.pane'), op = root!.querySelector<HTMLElement>('.op.up')
  p.scrollTop = Math.max(0, top); if (op) { const a = op.getBoundingClientRect(), b = p.getBoundingClientRect(); if (a.bottom > b.bottom || a.top < b.top) p.scrollTop += Math.min(a.top - b.top - 12, a.bottom - b.bottom + 24 > a.top - b.top ? a.top - b.top - 12 : a.bottom - b.bottom + 24) }
}

// ---------- learning (on the board) ----------
const stop = () => { clearTimeout(reply); reply = 0; try { speechSynthesis.cancel() } catch { /* no voice */ } }
function load(i: Item, practice = false) {
  stop(); if (!it) top = $('.pane').scrollTop
  it = i; if (!practice) { save.last = i.key; keep() }
  const c = new Chess(); fens = [c.fen()]; mvs = []
  for (const s of i.idea ? i.idea.mv.split(' ') : i.line!.m) { mvs.push(c.move(s)); fens.push(c.fen()) }
  misses = 0; helped = false; hint = 0; wrong = ''; peek = null; shown = ''; solved = false
  const l = i.line; start = l ? l.ask ?? l.from ?? 0 : mvs.length
  if (!l) { phase = 'learn'; ply = mvs.length } else if (l.ask != null) { phase = 'ask'; ply = Math.max(0, l.ask - 1) } else if (practice) { phase = 'ask'; ply = start } else { phase = 'learn'; ply = start }
  bd.flip(i.o.side === 'b'); render(); if (phase === 'ask') turn(l!.ask != null ? 550 : 500)
}
const mine = (p = ply) => fens[p].split(' ')[1] === it!.o.side
const isAvoid = () => it?.line?.k === 'avoid'
// While practising, the other side answers by itself.
function turn(ms = 700) {
  clearTimeout(reply); if (phase !== 'ask') return
  if (ply >= mvs.length) { finish(); return }
  if (!mine() || ply < (it!.line!.ask ?? 0)) reply = window.setTimeout(() => { reply = 0; if (!root || phase !== 'ask') return; ply++; Sounds.move(mvs[ply - 1]); render(); turn() }, ms)
}
function finish() { phase = 'done'; remember(it!); if (queue && (misses || helped) && !shaky.has(it!.key)) { shaky.add(it!.key); if (misses) queue.push(it!) } Sounds.play('right'); render() }
function played(a: string, b: string, promo?: string) {
  if (!it) return; let m: Move; try { m = new Chess(fens[ply]).move({ from: a, to: b, promotion: promo ?? 'q' }) } catch { return }
  const l = it.line!, want = mvs[ply]?.san
  if (phase === 'learn') { if (m.san === want) step(1); else { wrong = 'learn'; Sounds.play('wrong'); render() } return }
  if (phase !== 'ask') return
  if (isAvoid()) {
    if (m.san === l.right!.m) { ran(m); solved = true; finish(); return }
    misses++; if (m.san === want) { phase = 'trap'; ply++; wrong = ''; Sounds.move(m, true); render(); return }
  } else if (m.san === want) { wrong = ''; hint = 0; ply++; shown = l.n[ply - 1]; Sounds.move(m, true); render(); turn(shown.length > 60 ? 1000 : 800); if (ply >= mvs.length) return; return } else misses++
  wrong = m.san; Sounds.play('wrong'); render()
}
// The right answer to a trap isn't part of the trap's own moves, so it is shown as its own position.
let after: { fen: string; m: Move } | null = null
const ran = (m: Move) => { after = { fen: m.after, m }; Sounds.move(m, true) }
function step(d: number) {
  const to = ply + d; if (to < 0 || to > mvs.length) return; ply = to; wrong = ''; if (d > 0) Sounds.move(mvs[ply - 1], !mine()); render()
}
function next() {
  if (queue) { qi++; const n = queue[qi]; if (n) load(n, true); else { const t = qn - shaky.size, of = qn; toPick(); toast(`Practice done. ${t} of ${of} without help.`) } return }
  const n = following(it!); if (n) load(n); else toPick()
}
const num = (p: number) => `${Math.ceil(p / 2)}${p % 2 ? '.' : '...'} `
const san = (m: Move) => (m.piece === 'p' ? '' : m.san.startsWith('O') ? '' : fig(m.piece, m.color === 'b')) + (m.piece === 'p' || m.san.startsWith('O') ? m.san : m.san.slice(1))
const NAMES: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }
const target = () => isAvoid() ? new Chess(fens[ply]).move(it!.line!.right!.m) : mvs[ply]
const who = (c: string) => c === 'w' ? 'White' : 'Black'

function render() {
  if (!root) return; const pickig = !it; root.dataset.v = pickig ? 'pick' : 'learn'; root.classList.toggle('flip', false)
  $('.hd').innerHTML = `<button data-a="back" aria-label="Back">${IC.back}</button><h1><span>${pickig ? 'Openings' : esc(it!.o.name)}</span></h1><div>${pickig ? '' : `<button data-a="menu" aria-label="All lessons in this opening">${IC.menu}</button>`}</div>`
  if (pickig) pick(); else lesson()
}
function lesson() {
  const i = it!, l = i.line, sibs = queue ? [] : itemsOf(i.o, i.sec), at = peek ?? ply, len = mvs.length, more = queue ? qi + 1 < queue.length || phase === 'done' && !!misses && queue.length > qi + 1 : !!following(i)
  $('.segs').innerHTML = queue ? queue.map((_, k) => `<i class="${k < qi ? 'd' : k === qi ? 'n' : ''}"></i>`).join('') : i.sec === 'main' ? mvs.map((_, k) => `<i class="${k < ply ? 'd' : k === ply ? 'n' : ''}"></i>`).join('') : sibs.map(s => `<i class="${s.key === i.key ? 'n' : did(s) ? 'd' : ''}"></i>`).join('')
  let head = '', mk: Mark | null = null, body = '', key = `${i.key}${phase}${at}${hint}${wrong}${misses}`, left = '', right = '', la = '', ra = '', off = false, v: View = { fen: fens[at], last: mvs[at - 1] ?? null }
  const p = (s: string, q = false) => s ? `<p class="${q ? 'q' : ''}">${esc(s)}</p>` : '', nx = following(i), secn = (s: Sec) => SECS.find(x => x.k === s)!.name
  const nextWord = () => queue ? (more ? 'Next Line' : 'Finish') : !nx ? 'Finish' : nx.sec !== i.sec ? secn(nx.sec) : 'Next'
  const mv = (k: number) => num(k) + san(mvs[k - 1])
  if (peek != null) { head = peek ? mv(peek) : 'The start'; body = p(peek ? l!.n[peek - 1] : i.o.big); right = 'Back to the Move'; ra = 'unpeek' }
  else if (i.idea) {
    head = esc(i.name); body = p(i.idea.text); v = { ...v, last: null, arrows: i.idea.ar.map(a => ({ from: a.slice(0, 2), to: a.slice(2, 4), tone: ({ g: 'green', o: 'orange', r: 'red', b: 'blue' } as Record<string, Tone>)[a[4] ?? 'g'] })) }
    const k = sibs.findIndex(s => s.key === i.key); left = 'Back'; la = 'prev'; off = k <= 0; right = nextWord(); ra = 'next'
  } else if (phase === 'learn') {
    const end = ply >= len
    if (wrong) { head = 'Not in this line'; body = p(`The move here is ${mvs[ply].san}. ${l!.n[ply]}`); v.arrows = [arrow(mvs[ply])] }
    else if (ply === start) { head = i.sec === 'main' ? 'The big idea' : esc(i.name); body = i.sec === 'main' ? p(i.o.big) + p('Tap Next and I will explain each move.') : p('The first moves are the same.') + p(`Now ${who(fens[ply].split(' ')[1])} goes another way. Tap Next to see it.`) }
    else { head = mv(ply); body = p(l!.n[ply - 1]) + (end ? p('That is the whole line. Now play it from memory.', true) : '') }
    v.movable = mine() && !end ? i.o.side : null
    left = 'Back'; la = 'less'; off = ply === 0; right = end ? 'Practice It' : 'Next'; ra = end ? 'drill' : 'more'
  } else if (phase === 'trap') {
    const end = ply >= len; head = mv(ply); mk = l!.bad?.includes(ply - 1) ? 'Mistake' : null; body = p(l!.n[ply - 1]); left = 'Back'; la = 'less'; off = ply <= start + 1; right = !end ? 'Next' : solved ? nextWord() : 'Try Again'; ra = !end ? 'more' : solved ? 'next' : 'again'
  } else if (phase === 'done') {
    if (isAvoid()) { head = san(after!.m); mk = 'Right'; body = p(l!.right!.n); v = { fen: after!.fen, last: after!.m, mark: 'Right' }; left = 'See the Trap'; la = 'trap' }
    else {
      const pz = l!.ask != null; head = misses ? 'Good, you got there' : helped ? 'Done with a hint' : pz ? 'Well played' : 'Remembered'; mk = 'Right'
      const d = save.l[i.key], days = Math.round((d.due - today()) / 864e5); body = p(l!.n[len - 1]) + p(misses || helped ? 'It will come back tomorrow.' : `It will come back ${days === 1 ? 'tomorrow' : `in ${days} days`}.`)
      left = 'Again'; la = 'again'
    }
    right = nextWord(); ra = 'next'
  } else {
    const wait = !mine() || ply < (l!.ask ?? 0), prev = ply ? mvs[ply - 1] : null, first = ply === start && !shown, t = wait ? null : target()
    if (wait && shown) { head = mv(ply); mk = 'Right'; body = p(shown) }
    else if (wait) { head = esc(i.name); body = ply ? p(l!.n[ply - 1]) : p('Watch the first move.') }
    else {
      const ask = first && l!.q ? l!.q : 'What do you play?'
      if (wrong) { head = 'Not that one'; mk = 'Wrong'; body = p(isAvoid() ? 'There is something safer.' : 'It may be playable, but there is a better idea here.') }
      else if (first) { head = prev ? mv(ply) : esc(i.name); body = prev ? p(l!.n[ply - 1]) : '' }
      else { head = mv(ply); body = p(l!.n[ply - 1]) }
      body += hint ? p(hint > 1 ? `Play ${t!.san}.` : `Look at your ${NAMES[t!.piece]} on ${t!.from}.`, true) : p(ask, true)
      if (hint) v.tints = [{ sq: t!.from, color: '#e9c64d' }]; if (hint > 1) v.arrows = [arrow(t!)]
    }
    v.movable = wait ? null : i.o.side; left = hint ? 'Show Me' : 'Hint'; la = hint ? 'show' : 'hint'; off = wait; right = ''; if (hint > 1) left = ''
  }
  bd.set(v); bubble(head, mk, body, key)
  const w = $('.two'); w.className = `two ${left && right ? '' : 'one'}`
  w.innerHTML = (left ? `<button class="sec" data-a="${la}" ${off ? 'disabled' : ''}>${left}</button>` : '') + (right ? `<button class="go" data-a="${ra}">${right}</button>` : '') + (!left && !right ? '<button class="sec" disabled>Your Move</button>' : '')
  moves(at)
}
const arrow = (m: Move): Arrow => ({ from: m.from, to: m.to, tone: 'green' })
// Moves already on the board can be tapped to look back. Moves still to be remembered stay hidden.
function moves(at: number) {
  const n = phase === 'ask' || phase === 'done' && isAvoid() ? ply : phase === 'trap' ? ply : mvs.length, tap = !!it!.line
  let h = ''; for (let k = 1; k <= n; k++) { if (k % 2) h += `<span>${(k + 1) / 2}.</span>`; h += tap ? `<button data-p="${k}" class="${k === at ? 'cur' : ''}">${mvs[k - 1].san}</button>` : `<b class="${k === at ? 'cur' : ''}">${mvs[k - 1].san}</b>` }
  const e = $('.mvs'); e.innerHTML = h || '<span>The moves show up here.</span>'
  const c = e.querySelector<HTMLElement>('.cur'); e.scrollLeft = c ? c.offsetLeft - e.clientWidth / 2 + c.offsetWidth / 2 : phase === 'ask' ? e.scrollWidth : 0
}
function look(k: number) { if (phase === 'learn' || phase === 'trap') { ply = k; wrong = ''; render(); return } if (reply) return; peek = k === ply && phase === 'ask' ? null : k; render() }
const opts = () => { try { return JSON.parse(readStorage('brilliancy.review') ?? '{}') as { voice?: boolean; face?: boolean } } catch { return {} } }
function bubble(head: string, mk: Mark | null, body: string, key: string) {
  const c = $('.coach'), o = opts(), on = o.face !== false; c.classList.toggle('noface', !on)
  c.innerHTML = `${on ? face() : ''}<div class="bub"><div class="bh">${mk ? mark(mk) : ''}<span>${head}</span></div><div class="bt">${body}</div></div>`
  const b = $('.coach .bub'); if (seen !== key) { b.classList.add('pop'); seen = key; if (o.voice) speak(b) }
  if (matchMedia('(min-width:900px)').matches) return
  const room = c.getBoundingClientRect().height - 24; for (const t of ['t1', 't2', 't4', 't5']) { if (b.offsetHeight <= room) break; b.classList.add(t) } b.style.maxHeight = `${Math.max(56, room)}px`
}
function speak(b: HTMLElement) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(b.querySelector('.bt')!.textContent!); u.rate = 1.05; u.lang = 'en-US'; speechSynthesis.speak(u) } catch { /* no voice */ } }
function toast(t: string) { root!.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.style.bottom = 'calc(env(safe-area-inset-bottom) + 24px)'; d.textContent = t; root!.append(d); setTimeout(() => d.remove(), 3200) }
function menu() {
  const o = it!.o, d = document.createElement('div'); d.className = 'shade'
  d.innerHTML = `<div class="sheet" role="dialog" aria-label="${esc(o.name)}"><h2 class="big">${esc(o.name)}<button data-a="x" aria-label="Close">${IC.close}</button></h2>${SECS.map(s => `<div class="sh">${s.name}</div>${itemsOf(o, s.k).map(i => `<button class="it ${i.key === it!.key ? 'at' : ''}" data-i="${esc(i.key)}">${esc(i.name)}${did(i) ? mark('Right') : ''}</button>`).join('')}`).join('')}</div>`
  root!.append(d); const at = d.querySelector<HTMLElement>('.at'); if (at) d.firstElementChild!.scrollTop = at.offsetTop - 180
}
const unmenu = () => root!.querySelector('.shade')?.remove()

const ACT: Record<string, () => void> = {
  back: () => it ? toPick() : close(), coach: () => Look.open('coach'), menu, x: unmenu,
  practice: () => { const d = due().slice(0, 12); if (!d.length) return; queue = d; qn = d.length; qi = 0; shaky.clear(); load(d[0], true) },
  resume: () => { const i = find(save.last); if (i) { openId = i.o.id; load(i) } },
  more: () => step(1), less: () => step(-1), next: () => { if (it!.idea) remember(it!); next() },
  prev: () => { const a = itemsOf(it!.o, it!.sec), k = a.findIndex(x => x.key === it!.key); if (k > 0) load(a[k - 1]) },
  drill: () => { phase = 'ask'; ply = start; misses = 0; helped = false; hint = 0; wrong = ''; shown = ''; render(); turn(500) },
  again: () => { if (it!.line!.ask != null) load(it!, !!queue); else ACT.drill() },
  hint: () => { hint = 1; wrong = ''; helped = true; render() }, show: () => { hint = 2; wrong = ''; misses++; render() },
  trap: () => { phase = 'trap'; ply = start + 1; Sounds.move(mvs[ply - 1]); render() }, unpeek: () => { peek = null; render() },
}
function click(e: Event) {
  const t = e.target as HTMLElement; if (t.classList.contains('shade')) { unmenu(); return }
  const b = t.closest<HTMLElement>('button'); if (!b || !data && b.dataset.a !== 'back') return; const d = b.dataset
  if (b.closest('.bd')) return; if (d.a) ACT[d.a]?.()
  else if (d.side) { save.side = d.side as 'w' | 'b'; openId = ''; keep(); render() }
  else if (d.o) { const y = b.getBoundingClientRect().top; openId = openId === d.o ? '' : d.o; pick(); const n = root!.querySelector(`[data-o="${d.o}"]`)!, p = $('.pane'); p.scrollTop += n.getBoundingClientRect().top - y; const op = n.parentElement!.getBoundingClientRect(), r = p.getBoundingClientRect(); if (openId && op.bottom > r.bottom) p.scrollBy({ top: Math.min(op.bottom - r.bottom + 40, op.top - r.top - 12), behavior: 'smooth' }) }
  else if (d.s && !it) { const a = itemsOf(data!.find(o => o.id === openId)!, d.s as Sec); load(a.find(i => !did(i)) ?? a[0]) }
  else if (d.i) { const i = find(d.i); unmenu(); if (i) { queue = null; load(i) } }
  else if (d.p) look(+d.p)
}
function keys(e: KeyboardEvent) {
  if (!root || Look.isOpen()) return; if (e.key === 'Escape') { e.stopPropagation(); if (root.querySelector('.shade')) unmenu(); else ACT.back() }
  else if (it && (phase === 'learn' || phase === 'trap') && !it.idea && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1) }
}
const relook = () => { if (root) { bd.redraw(); render() } }

// ---------- open and close ----------
export interface TrainOptions { dots?: boolean; coords?: boolean; onClose?: () => void }
export async function openTrainer(o: TrainOptions = {}) {
  if (root) return; if (!data) { const r = await fetch('review/lessons.json'); if (!r.ok) throw new Error('lessons'); data = await r.json() as Opening[] }
  onClose = o.onClose; it = null; queue = null; openId = ''; top = 0; seen = ''
  root = document.createElement('div'); root.className = 'gr tr'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Openings')
  root.innerHTML = '<header class="hd"></header><div class="segs" aria-hidden="true"></div><div class="coach" aria-live="polite"></div><div class="bdw"><div class="bd"></div></div><div class="mvs"></div><div class="two"></div><div class="pane"></div>'
  holder = document.createElement('div'); holder.id = 'trainer'; const sh = holder.attachShadow({ mode: 'open' }), st = document.createElement('style'); st.textContent = css + own; sh.append(st, root); document.body.append(holder)
  bd = new Board($('.bd')); bd.onMove = played; bd.dots = o.dots ?? true; bd.coords = o.coords ?? true
  root.addEventListener('click', click); addEventListener('keydown', keys, true); addEventListener('look', relook); addEventListener('resize', relook)
  document.documentElement.dataset.rv = 'train'; render(); root.tabIndex = -1; root.focus({ preventScroll: true })
}
export function closeTrainer() {
  if (!root) return; stop(); const r = root, h = holder; root = null; it = null; delete document.documentElement.dataset.rv
  removeEventListener('keydown', keys, true); removeEventListener('look', relook); removeEventListener('resize', relook); r.classList.add('bye'); setTimeout(() => h.remove(), 240); onClose?.()
}
const close = closeTrainer
