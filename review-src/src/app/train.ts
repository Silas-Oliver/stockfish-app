// Openings: the coach teaches lines, ideas, tactics and traps, then brings lines back for practice.
// The lessons are in ../../../review/lessons.json, compiled from ../../lessons.
import { Chess, type Move } from 'chess.js'
import css from './review.css?inline'
import own from './train.css?inline'
import { Board, type Arrow, type Tone, type View } from './board'
import { IC, Look, Sounds, fig, mark, pieceImg, type Mark } from './art'
import { NAME, facts } from './coach'
import { seeGain } from '../lib/analysis/see'
import { readStorage, writeStorage, USERNAME_KEY } from '../lib/storage'
import * as My from './games'
import { live } from './core'

type Kind = 'main' | 'side' | 'off' | 'tactic' | 'set' | 'avoid' | 'mine'
type Sec = 'main' | 'side' | 'ideas' | 'tactic' | 'trap' | 'mine'
interface Line { k: Kind; name: string; m: string[]; n: string[]; ask?: number; from?: number; q?: string; bad?: number[]; right?: { m: string; n: string }
  t?: 'fix' | 'stray' | 'book'; alt?: string[]; you?: string; say?: string; best?: number; write?: () => string[] } // the last five: made from the person's own games
interface Idea { name: string; mv: string; ar: string[]; text: string }
interface Opening { id: string; side: 'w' | 'b'; name: string; pic: string; mv: string; big: string; ideas: Idea[]; lines: Line[] }
interface Item { key: string; o: Opening; sec: Sec; name: string; line?: Line; idea?: Idea }
interface Mem { n: number; due: number; x?: number } // n: how many times in a row it was remembered, x: the move that was missed last time
interface Save { l: Record<string, Mem>; side: 'w' | 'b'; last?: string; tab?: 'mine'; sort?: My.Sort }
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
let slips: number[] = [], misses = 0, helped = false, hint = 0, wrong = '', peek: number | null = null, reply = 0, queue: Item[] | null = null, qn = 0, qi = 0, solved = false, shown = '', seen = ''
const shaky = new Set<string>() // lines that needed help in this practice
const $ = <T extends HTMLElement>(s: string) => root!.querySelector<T>(s)!
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`
const the = (n: string) => (n.startsWith('Alekhine') ? n : `the ${n}`)

// ---------- lessons and progress ----------
const itemsOf = (o: Opening, s: Sec): Item[] => {
  if (s === 'mine') return o.lines.map(l => ({ key: `mine/${o.id}/${l.name}`, o, sec: s, name: l.name, line: l }))
  const of = SECS.find(x => x.k === s)!.of, a: Item[] = s === 'ideas' ? o.ideas.map(i => ({ key: `${o.id}/idea/${i.name}`, o, sec: s, name: i.name, idea: i })) : []
  return a.concat(o.lines.filter(l => of.includes(l.k)).map(l => ({ key: `${o.id}/${l.k}/${l.name}`, o, sec: s, name: l.name, line: l })))
}
const isMine = (o: Opening) => o.id.startsWith('my:')
const allOf = (o: Opening) => isMine(o) ? itemsOf(o, 'mine') : SECS.flatMap(s => itemsOf(o, s.k))
const every = () => data!.concat(myOpenings())
const did = (i: Item) => !!save.l[i.key]
const due = () => every().flatMap(allOf).filter(i => i.line && did(i) && save.l[i.key].due <= Date.now()).sort((a, b) => save.l[a.key].due - save.l[b.key].due)
const find = (key?: string) => key ? every().flatMap(allOf).find(i => i.key === key) ?? null : null
function remember(i: Item) {
  const was = save.l[i.key], n = !i.line ? 1 : misses ? 0 : helped ? was?.n ?? 0 : Math.min((was?.n ?? 0) + 1, WAIT.length - 1)
  save.l[i.key] = { n, due: i.line ? today(misses || helped ? 1 : WAIT[n]) : Infinity, ...(slips.length && !isAvoid() ? { x: slips[0] } : {}) }; keep()
}
const following = (i: Item): Item | null => { const a = allOf(i.o); return a[a.findIndex(x => x.key === i.key) + 1] ?? null }

// ---------- the person's own games ----------
let book: My.Book | null = null, busy = false, trouble = '', notes: Map<string, string> | null = null, upId = '', drawn = 0, rare = false
const built = new Map<string, { sig: string; o: Opening }>()
// What a move is for: the lessons' own words where they cover the position, otherwise read off the board.
function noteFor(mv: Move[], k: number) {
  if (!notes) { notes = new Map(); for (const o of data!) for (const l of o.lines) { let path = ''; l.m.forEach((m, i) => { path += m + ' '; if (l.n[i] && !notes!.has(path)) notes!.set(path, l.n[i]) }) } }
  const key = mv.slice(0, k + 1).map(m => m.san).join(' ') + ' ', had = notes.get(key); if (had != null) return had
  const n = My.why(mv[k], mv[k - 1]); notes.set(key, n); return n
}
const when = (g: My.Rec) => new Date(g.t * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
const RES = { w: 'win over', d: 'draw with', l: 'loss to' }
// One opening's practice: the moves that went wrong, the places where the book was left, and how the book goes on.
function myOpening(q: My.Group): Opening {
  const sig = `${q.n}/${q.g[0].i}/${q.g.filter(g => g.bad).length}/${q.left}`, had = built.get(q.key); if (had?.sig === sig) return had.o
  const lines: Line[] = [], used = new Set<string>(), o: Opening = { id: `my:${q.key}`, side: q.s, name: q.f, pic: q.s + 'p', mv: '', big: 'How the game began.', ideas: [], lines }
  built.set(q.key, { sig, o }); if (!book) return o
  const explain = (mv: Move[], upto: number) => mv.map((_, k) => (k < upto ? noteFor(mv, k) : ''))
  const wrongs = q.g.flatMap(g => (g.bad ?? []).map(b => ({ g, b }))).sort((x, y) => (y.b.w[0] - y.b.w[1]) - (x.b.w[0] - x.b.w[1]))
  for (const { g, b } of wrongs) {
    const pre = g.m.split(' ').slice(0, b.p), key = pre.join(' '); if (used.has(key) || lines.length >= 8) continue; used.add(key)
    const m = [...pre, b.b], at = `${num(b.p + 1)}${b.m}`
    const write = () => { const mv = My.replay(m), n = explain(mv, b.p - 1), deed = My.why(mv[b.p], mv[b.p - 1]); n[b.p] = `${deed ? `${deed} ` : ''}${b.m} took your winning chances from ${b.w[0]}% to ${b.w[1]}%.`
    n[b.p - 1] = `From your ${RES[g.r]} ${g.o} on ${when(g)}. You played ${b.m}. ${b.say}`; return n }
    lines.push({ k: 'mine', t: 'fix', name: `Instead of ${at}`, m, n: [], write, ask: b.p, q: 'What is better here?', alt: b.alt, you: b.m, say: b.say, best: b.w[0] })
  }
  for (const x of My.strays(q).slice(0, 6)) {
    const key = x.sans.join(' '); if (used.has(key) || x.sans.length < 2 || lines.filter(l => l.t === 'stray').length >= 3) continue
    const pre = My.replay(x.sans), all = My.bookMoves(book, My.keyAt(pre, pre.length)); if (!all.length) continue; used.add(key)
    const m = [...x.sans, all[0].m], p = x.sans.length
    const write = () => { const mv = My.replay(m), n = explain(mv, p - 1); n[p] = noteFor(mv, p); const name = book![My.bookKey(mv[p])]?.[1]; n[p] = `${n[p]}${name && name !== q.f ? ` That makes it the ${name}.` : ''}`.trim()
    const cost = Math.round(x.g.reduce((a, g) => a + (g.c ?? 0), 0) / x.n)
    n[p - 1] = `${x.n > 1 ? `You've played ${x.m} here ${x.n} times` : `Against ${x.g[0].o} you played ${x.m} here`}. It isn't in the book, and it gives away about ${cost}% of your winning chances.`; return n }
    lines.push({ k: 'mine', t: 'stray', name: `Book move after ${num(p)}${x.sans[p - 1]}`, m, n: [], write, ask: p, q: 'What does the book play?', alt: all.slice(1).map(y => y.m), you: x.m })
  }
  const far = My.strays(q)[0]?.sans ?? q.path, go = My.bookLine(book, far), from = far.length
  if (go.length >= from + 2) lines.push({ k: 'mine', t: 'book', name: 'The book line', m: go.map(m => m.san), n: [], write: () => go.map((_, k) => noteFor(go, k)), from, q: far === q.path ? `Here is how the book goes on from ${num(from)}${far[from - 1]}.` : `This is where you ${My.strays(q)[0].n > 1 ? 'usually leave' : 'left'} the book. Here is how it goes on.` })
  return o
}
// Only the openings that have been practiced already: building all of them takes a while.
const myOpenings = () => { const k = new Set(Object.keys(save.l).concat(save.last ?? '').filter(x => x.startsWith('mine/')).map(x => x.split('/')[1])); return book && data && k.size ? My.groups().filter(q => k.has(`my:${q.key}`)).map(myOpening) : [] }
const fixes = (o: Opening) => itemsOf(o, 'mine').filter(i => i.line!.ask != null)
const as = (s: 'w' | 'b') => (s === 'w' ? 'White' : 'Black')
// The opening that costs the most and still has something to practice.
function worst(): { q: My.Group; todo: Item[] } | null {
  for (const q of [...My.groups()].filter(g => g.n > 1).sort((a, b) => b.trouble - a.trouble).slice(0, 12)) { const todo = fixes(myOpening(q)).filter(i => !did(i)); if (todo.length) return { q, todo: todo.slice(0, 6) } } return null
}
// What keeps going wrong in an opening: the moves it happened with, and something to do about it.
const HABIT: Partial<Record<My.Bad['th'] & string, [(l: string) => string, string]>> = {
  hanging: [l => `${l} left something where it could be taken.`, 'Before you let go of a piece, count what attacks its square and what protects it.'],
  fork: [l => `${l} walked into a fork.`, 'Before you move, look for the square where one enemy piece could hit two of yours.'],
  material: [l => `${l} started exchanges that cost you material.`, 'Play the captures out to the end in your head before you start them.'],
  pin: [l => `${l} ran into a pin.`, 'Keep your king and queen off the line of a loose piece.'],
  mate: [l => `${l} overlooked a checkmate.`, 'Look at every check first, yours and theirs.'],
}
const times = (n: number) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`)
function habit(q: My.Group) {
  const c = new Map<string, Set<string>>(); for (const g of q.g) for (const b of g.bad ?? []) if (b.th && HABIT[b.th]) c.set(b.th, (c.get(b.th) ?? new Set()).add(b.m))
  const t = [...c].sort((a, b) => b[1].size - a[1].size)[0]; if (!t || t[1].size < 2) return null
  const l = [...t[1]].slice(0, 3), h = HABIT[t[0] as keyof typeof HABIT]!; return { fact: h[0](`${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`), tip: h[1] }
}
const pts = (q: My.Group) => { const p = q.w + q.d / 2; return `${Math.floor(p) || (p % 1 ? '' : '0')}${p % 1 ? '½' : ''}` }
function advice(q: My.Group, short = false) {
  const x = My.strays(q)[0], where = x ? `${num(x.sans.length + 1)}${x.m}` : ''
  const lead = q.score >= .6 && q.n > 2 ? `${pts(q)} out of ${q.n} as ${as(q.s)} in ${the(q.f)} is a good score, but there are moves to clean up.` : `You've scored ${pts(q)} out of ${q.n} as ${as(q.s)} in ${the(q.f)}.`
  const h = habit(q); return `${lead} ${x && x.n > 1 ? `${x.n} of those games left the book with ${where}.` : q.left > 1 ? `You left the book first in ${q.left} of them.` : ''}${h && !short ? ` ${h.fact} ${h.tip}` : ''}`.replace(/ +/g, ' ').trim()
}
// Lessons that fit: the same opening from the person's side, a prepared answer to it, and the other side's view.
function lessonsFor(q: My.Group) {
  const def = (o: Opening) => o.mv.split(/\s+/).filter(x => !/^\d+\./.test(x)), games = q.g.map(g => g.m), hit = (o: Opening) => { const d = def(o).join(' '); return games.filter(m => m === d || m.startsWith(d + ' ')).length }
  const best = (side: string) => data!.filter(o => o.side === side).map(o => ({ o, n: hit(o), d: def(o).length })).filter(x => x.n && x.d >= q.path.length).sort((a, b) => b.n - a.n || b.d - a.d)[0]?.o
  const own = best(q.s), foe = best(q.s === 'w' ? 'b' : 'w'), path = q.path.join(' ')
  const plan = data!.find(o => o.side === q.s && def(o).join(' ').startsWith(path + ' ')), yours = (q.path.length % 2 ? 'w' : 'b') === q.s // whose move gave the opening its name
  return { own: own ?? (yours ? plan : undefined), foe, plan: own || yours ? undefined : plan }
}
let going = false
async function study() { // brings the games up to date, then looks for mistakes in them
  if (going || !book || !My.username()) return; going = true; const r0 = root, tick = () => { if (root === r0 && !it && root && performance.now() - drawn > 2500 && !root.querySelector('.pane :active')) pick() }
  try { busy = !My.store().g.length; trouble = ''; if (busy) pick(); await My.refresh(book, tick) } catch (e) { trouble = e instanceof Error ? e.message : '' }
  busy = false; going = false; if (root === r0 && !it && root) { pick(); look4() }
}
const look4 = () => { if (!it && root && My.username()) void My.check(() => worst()?.q.key ?? '', () => { if (root && !it && (performance.now() - drawn > 2500 || !My.checking() && !My.sifting()) && !root.querySelector('.pane :active')) pick() }) }
document.addEventListener('visibilitychange', () => { if (!document.hidden && root && !it && !going) look4() })

function mineSay(any: boolean) {
  if (!My.username()) return 'Tell me your Chess.com username and I can look for the openings that cost you games.'
  if (busy) return 'Reading your games from the last six months.'
  if (trouble && !any) return esc(trouble); if (!any) return 'No standard games in the last six months. Once you play some, their openings show up here.'
  const t = worst(), n = My.checking(), f = My.sifting()
  if (t) return esc(advice(t.q))
  if (n) return `Going through your moves with Stockfish. ${plural(n, 'game')} left.`
  if (f || going || My.unread()) return `Your openings are in. Now I'm checking which of your own ideas hold up${f ? `, ${f} to go` : ''}.`
  return Object.keys(save.l).some(k => k.startsWith('mine/')) ? 'You have worked through every position I found. New ones come from your next games.' : "I went through your openings and nothing in them has cost you yet. The book lines below show what comes next."
}
function myList() {
  const all = My.groups(), by = save.sort ?? 'stray', often = all.filter(q => q.n > 2), main = My.sorted(often.length ? often : all, by), few = often.length ? all.filter(q => q.n < 3).sort((a, b) => b.g[0].t - a.g[0].t) : [], n = My.sifting() || My.checking(), what = My.sifting() ? 'move' : 'game'
  if (!My.username()) return '<form class="uf"><input class="fld" name="u" aria-label="Chess.com username" placeholder="Username" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"><button class="go">Find</button></form>'
  if (!all.length) return trouble && !busy ? '<div class="two one in"><button class="sec" data-a="retry">Try Again</button></div>' : ''
  const row = (q: My.Group) => {
    const up = q.key === upId, v = by === 'n' ? q.n / all.reduce((a, x) => Math.max(a, x.n), 1) : by === 'score' ? q.score : q.stray, p = Math.round(v * 100)
    const sub = by === 'n' ? `As ${as(q.s)}, ${plural(q.n, 'game')}` : by === 'score' ? `As ${as(q.s)}: ${q.w} won, ${q.d} drawn, ${q.l} lost` : `As ${as(q.s)}, left first in ${q.left} of ${q.n}`
    return `<div class="op ${up ? 'up' : ''}"><button class="on" data-q="${esc(q.key)}" aria-expanded="${up}"><i style="${pieceImg(q.s + 'p')}"></i><span><b>${esc(q.f)}</b><small>${sub}</small></span><span class="ring ${by}" style="--p:${p}%" aria-label="${by === 'n' ? plural(q.n, 'game') : by === 'score' ? `${p}% scored` : `${p}% left the book first`}">${by === 'n' ? q.n : p + '%'}</span></button>${up ? inside(q) : ''}</div>`
  }
  return `<div class="seg2 s3" role="group" aria-label="Sort by">${([['stray', 'Off Book'], ['score', 'Results'], ['n', 'Most Played']] as const).map(([k, t]) => `<button data-sort="${k}" aria-pressed="${by === k}">${t}</button>`).join('')}</div>
<div class="card">${main.map(row).join('')}</div>${few.length ? `<h2 class="gh">New to You</h2><div class="card">${(rare ? few : few.slice(0, 6)).map(row).join('')}${few.length > 6 && !rare ? `<button class="more" data-a="rare">Show ${few.length - 6} More</button>` : ''}</div>` : ''}
<p class="src">${n ? `Checking your moves with Stockfish, ${plural(n, what)} left. ` : ''}From ${plural(My.store().g.length, 'game')} on Chess.com. Everything is worked out on this device.</p>`
}
function inside(q: My.Group) {
  const o = myOpening(q), I = itemsOf(o, 'mine'), of = (t: Line['t']) => I.filter(i => i.line!.t === t), fix = of('fix'), st = of('stray'), bk = of('book')[0], x = My.strays(q)[0], L = lessonsFor(q), h = habit(q)
  const row = (attr: string, ic: string, b: string, sub: string, em = '', all = false) => `<button class="sr" ${attr}>${ic}<span><b>${b}</b><small>${esc(sub)}</small></span><em class="${all ? 'all' : ''}">${em}</em>${IC.right}</button>`
  const cnt = (a: Item[]) => { const n = a.filter(did).length; return [`${n} of ${a.length}`, n === a.length] as const }
  const text = [q.n === 1 ? `One game so far, ${q.w ? 'won' : q.d ? 'drawn' : 'lost'}.` : `${q.w} won, ${q.d} drawn, ${q.l} lost.`, x ? `You left the book with ${num(x.sans.length + 1)}${x.m}${x.n > 1 ? ` ${times(x.n)}` : ''}.` : My.sifting() ? '' : 'Your moves hold up for as long as the book lasts.', h?.fact].filter(Boolean).join(' ')
  const waiting = !fix.length && q.g.some(g => !g.bad) && My.checking()
  return `<p class="big">${esc(text)}${waiting ? ' Your moves here are still being checked.' : ''}</p>` +
    (fix.length ? row(`data-m="fix"`, mark('Mistake'), 'Puzzles From Your Games', 'Find the move you missed', ...cnt(fix)) : '') +
    (st.length ? row(`data-m="stray"`, mark('Book'), 'Where You Leave the Book', st[0].name, ...cnt(st)) : '') +
    (bk ? row(`data-m="book"`, icon('side'), 'The Book Line', `${plural(Math.ceil((bk.line!.m.length - bk.line!.from!) / 2), 'more move')}, each one explained`, did(bk) ? 'Learned' : '', did(bk)) : '') +
    (L.own ? row(`data-go="${L.own.id}/main"`, icon('ideas'), esc(L.own.name), 'The full lesson for your side') + row(`data-go="${L.own.id}/tactic"`, icon('tactic'), 'Tactics to Know', `Shots that come up in ${the(L.own.name)}`) : '') +
    (L.plan ? row(`data-go="${L.plan.id}/main"`, icon('ideas'), esc(L.plan.name), `A ready plan against ${the(q.f)}`) : '') +
    (L.foe ? row(`data-go="${L.foe.id}/main"`, icon('trap'), `${as(q.s === 'w' ? 'b' : 'w')}'s Side`, `What they want in ${the(L.foe.name)}`) : '')
}
const toMine = (fn: () => void) => { const p = $('.pane'), y = p.scrollTop; fn(); pick(); p.scrollTop = y }

// ---------- picking (no board) ----------
const face = () => `<button class="face" data-a="coach" aria-label="Choose your coach">${Look.coach()}</button>`
function pick() {
  if (!data || !root) return; drawn = performance.now();
  const d = due(), last = find(save.last), any = Object.keys(save.l).length > 0
  const label = (i: Item) => i.sec === 'main' ? `${the(i.o.name)} main line` : `“${i.name}” in ${the(i.o.name)}`
  const slip = d.find(i => save.l[i.key].x != null), later = every().flatMap(allOf).filter(i => i.line && did(i)).sort((a, b) => save.l[a.key].due - save.l[b.key].due)
  const day = (t: number) => { const n = Math.round((t - today()) / 864e5); return n <= 1 ? 'Tomorrow' : n < 7 ? new Date(t).toLocaleDateString('en-US', { weekday: 'long' }) : `In ${n} days` }
  const left = last ? allOf(last.o).filter(i => !did(i)).length : 0
  const w0 = book && My.username() ? worst() : null
  const say = !d.length && w0 ? esc(advice(w0.q, true)) : slip ? `Last time ${num(save.l[slip.key].x! + 1)}${slip.line!.m[save.l[slip.key].x!]} gave you trouble in ${the(slip.o.name)}. Let's see if it stuck.` : d.length ? `Today it's ${label(d[0])}${d.length > 1 ? ` and ${plural(d.length - 1, 'other line')}` : ''}, from memory.` : later.length ? `${day(save.l[later[0].key].due)} I'll ask you about ${label(later[0])}. ${left ? `${(n => n[0].toUpperCase() + n.slice(1))(the(last!.o.name))} still has ${plural(left, 'lesson')} you haven't done.` : ''}` : any ? `You were looking at ${last ? the(last.o.name) : 'the ideas'}. The main line is next.` : "Tell me what you play and I'll show you why each move is there."
  const own = book && My.username() ? worst() : null, tab = save.tab === 'mine'
  const now = (own ? `<div class="now"><div><b>From Your Games</b><small>${plural(own.todo.length, 'position')} to solve</small></div><button class="go" data-a="fix">Practice</button></div>` : '') + (d.length ? `<div class="now"><div><b>Today's Practice</b><small>${plural(d.length, 'line')} from memory</small></div><button class="${own ? 'sec' : 'go'}" data-a="practice">Practice</button></div>` : '') +
    (last && !(tab && !isMine(last.o)) ? `<div class="now"><div><b>${esc(last.o.name)}</b><small>${last.sec === 'mine' ? esc(last.name) : `${SECS.find(s => s.k === last.sec)!.name}${last.sec === 'main' ? '' : `: ${esc(last.name)}`}`}</small></div><button class="${d.length || own ? 'sec' : 'go'}" data-a="resume">Continue</button></div>` : '')
  const row = (o: Opening) => {
    const all = allOf(o), p = Math.round(all.filter(did).length / all.length * 100), up = o.id === openId
    return `<div class="op ${up ? 'up' : ''}" data-op="${o.id}"><button class="on" data-o="${o.id}" aria-expanded="${up}"><i style="${pieceImg(o.pic)}"></i><span><b>${esc(o.name)}</b><small>${esc(o.mv)}</small></span><span class="ring" style="--p:${p}%" aria-label="${p}% learned">${p}%</span></button>${up ? `<p class="big">${esc(o.big)}</p>` + SECS.map(s => {
      const a = itemsOf(o, s.k), n = a.filter(did).length
      return `<button class="sr" data-s="${s.k}">${icon(s.k)}<span><b>${s.name}</b><small>${s.sub(o)}</small></span><em class="${n === a.length ? 'all' : ''}">${s.k === 'main' ? (n ? 'Learned' : '') : `${n} of ${a.length}`}</em>${IC.right}</button>`
    }).join('') : ''}</div>`
  }
  const groups = GROUPS.map(([t, ids]) => [t, ids.map(i => data!.find(o => o.id === i)!).filter(o => o.side === save.side)] as const).filter(g => g[1].length)
  $('.pane').innerHTML = `<div class="cr">${face()}<div class="bub"><div class="bt">${tab ? mineSay(My.groups().length > 0) : say}</div></div></div>${now ? `<div class="card">${now}</div>` : ''}
<div class="tabs" role="tablist"><button role="tab" data-tab="" aria-selected="${!tab}">Lessons</button><button role="tab" data-tab="mine" aria-selected="${tab}">Your Games</button></div>
${tab ? myList() : `<div class="seg2" role="group" aria-label="Your color"><button data-side="w" aria-pressed="${save.side === 'w'}">Play as White</button><button data-side="b" aria-pressed="${save.side === 'b'}">Play as Black</button></div>
${groups.map(([t, os]) => `<h2 class="gh">${t}</h2><div class="card">${os.map(row).join('')}</div>`).join('')}
<p class="src">Explanations drawn from Wikipedia and Wikibooks' Chess Opening Theory. Every line was checked with Stockfish.</p>`}`
}
const icon = (s: Sec) => s === 'main' ? mark('Book') : s === 'tactic' ? mark('Brilliant') : `<svg viewBox="0 0 24 24" ${s === 'side' ? 'style="color:#6fa3dc"' : s === 'ideas' ? 'style="color:#e9c64d"' : 'style="color:#e0a24c"'}>${(s === 'side' ? IC.compass : s === 'ideas' ? IC.hint : IC.target).replace(/^<svg/, '<svg x="0" y="0" width="24" height="24"')}</svg>`
function toPick() {
  stop(); const from = it?.o; it = null; queue = null; if (from && isMine(from)) { upId = from.id.slice(3); top = Math.max(0, top) } else if (from) { openId = from.id; if (from.side !== save.side) { save.side = from.side; top = -1 } }
  render(); look4(); const p = $('.pane'), op = root!.querySelector<HTMLElement>('.op.up')
  p.scrollTop = Math.max(0, top); if (op) { const a = op.getBoundingClientRect(), b = p.getBoundingClientRect(); if (a.bottom > b.bottom || a.top < b.top) p.scrollTop += Math.min(a.top - b.top - 12, a.bottom - b.bottom + 24 > a.top - b.top ? a.top - b.top - 12 : a.bottom - b.bottom + 24) }
}

// ---------- learning (on the board) ----------
const stop = () => { clearTimeout(reply); reply = 0; try { speechSynthesis.cancel() } catch { /* no voice */ } }
function load(i: Item, practice = false) {
  stop(); My.pause(); judge++; if (!it) top = $('.pane').scrollTop
  it = i; if (!practice) { save.last = i.key; keep() }
  if (i.line?.write && !i.line.n.length) i.line.n = i.line.write()
  const c = new Chess(); fens = [c.fen()]; mvs = []
  for (const s of i.idea ? i.idea.mv.split(' ') : i.line!.m) { mvs.push(c.move(s)); fens.push(c.fen()) }
  misses = 0; slips = []; helped = false; hint = 0; wrong = ''; peek = null; shown = ''; solved = false; testing = null; pre = null; wrongAt = null; bd.pre = null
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
  if (!mine() || ply < (it!.line!.ask ?? 0)) reply = window.setTimeout(() => { reply = 0; if (!root || phase !== 'ask') return; ply++; Sounds.move(mvs[ply - 1]); render(); if (!firePre()) turn() }, ms)
}
// A premove plays itself once the other side has moved, if it still works there.
function firePre(): boolean {
  const m = pre; if (!m) return false; pre = null; bd.pre = null
  let ok = false; try { ok = mine() && new Chess(fens[ply]).moves({ verbose: true }).some(x => x.from === m.from && x.to === m.to && (x.promotion ?? '') === (m.promotion ?? '')) } catch { /* no legal position */ }
  if (!ok) { toast(`Premove ${san(m)} no longer works here.`); render(); return false }
  played(m.from, m.to, m.promotion); return true
}
function finish() { phase = 'done'; remember(it!); if (queue && (misses || helped) && !shaky.has(it!.key)) { shaky.add(it!.key); if (misses) queue.push(it!) } Sounds.play('right'); render() }
const miss = () => { misses++; if (!slips.includes(ply)) slips.push(ply) }
function played(a: string, b: string, promo?: string) {
  if (!it) return; let m: Move; try { m = new Chess(fens[ply]).move({ from: a, to: b, promotion: promo ?? 'q' }) } catch { return }
  const l = it.line!, want = mvs[ply]?.san
  if (phase === 'learn') { if (m.san === want) step(1); else nope(m); return }
  if (phase !== 'ask') return
  if (isAvoid()) {
    if (m.san === l.right!.m) { ran(m); solved = true; finish(); return }
    miss(); if (m.san === want) { phase = 'trap'; ply++; wrong = ''; Sounds.move(m, true); render(); return }
  } else if (l.k === 'mine' && l.ask != null && m.san !== want) { if (l.alt?.includes(m.san)) also(m); else if (l.t === 'fix' && m.san !== l.you) void weigh(m); else { miss(); nope(m) } return
  } else if (m.san === want) { wrong = ''; hint = 0; ply++; shown = l.n[ply - 1]; Sounds.move(m, true); render(); turn(); return } else miss()
  nope(m)
}
// A different move that is just as good counts too.
let testing: Move | null = null, judge = 0
// A move set up while the other side is still to answer, and the last wrong move's squares.
let pre: Move | null = null, wrongAt: { from: string; to: string } | null = null
const PRE = 'rgba(77,143,214,.45)'
// A wrong move is shown on the board and in the coach's bubble, and the board shakes.
function nope(m: Move | null, word = 'learn') { wrong = m ? m.san : word; wrongAt = m ? { from: m.from, to: m.to } : null; Sounds.play('wrong'); render(); bd.shake() }
function also(m: Move) { const l = it!.line!, w = My.why(m, mvs[ply - 1]); it = { ...it!, line: { ...l, n: l.n.with(ply, `${w ? `${w} ` : ''}${l.t === 'stray' ? `The book also knows ${mvs[ply].san}.` : `${mvs[ply].san} was just as good.`}`) } }; mvs[ply] = m; fens[ply + 1] = m.after; wrong = ''; hint = 0; ply++; Sounds.move(m, true); finish() }
async function weigh(m: Move) {
  const me = ++judge, l = it!.line!; testing = m; Sounds.move(m, true); render()
  const e = await My.look(m.after, 14, 700); if (me !== judge || !root || !it) return; testing = null
  if (e && My.chances(e, it.o.side) >= l.best! - 3) also(m); else { miss(); nope(m) }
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
const num = (p: number) => `${Math.ceil(p / 2)}${p % 2 ? '.' : '...'}\u00a0`
const san = (m: Move) => (m.piece === 'p' ? '' : m.san.startsWith('O') ? '' : fig(m.piece, m.color === 'b')) + (m.piece === 'p' || m.san.startsWith('O') ? m.san : m.san.slice(1))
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
  let head = '', mk: Mark | null = null, body = '', key = `${i.key}${phase}${at}${hint}${wrong}${misses}${testing?.san ?? ''}${pre?.san ?? ''}${wrongAt ? wrongAt.from + wrongAt.to : ''}`, left = '', right = '', la = '', ra = '', off = false, v: View = { fen: fens[at], last: mvs[at - 1] ?? null }
  const p = (s: string, q = false) => s ? `<p class="${q ? 'q' : ''}">${esc(s)}</p>` : '', nx = following(i), secn = (s: Sec) => SECS.find(x => x.k === s)!.name
  const nextWord = () => queue ? (more ? 'Next Line' : 'Finish') : !nx ? 'Finish' : nx.sec !== i.sec ? secn(nx.sec) : 'Next'
  const mv = (k: number) => num(k) + san(mvs[k - 1])
  if (peek != null) { head = peek ? mv(peek) : 'The start'; body = p(peek ? l!.n[peek - 1] : i.o.big); right = 'Back to the Move'; ra = 'unpeek' }
  else if (i.idea) {
    head = esc(i.name); body = p(i.idea.text); v = { ...v, last: null, arrows: i.idea.ar.map(a => ({ from: a.slice(0, 2), to: a.slice(2, 4), tone: ({ g: 'green', o: 'orange', r: 'red', b: 'blue' } as Record<string, Tone>)[a[4] ?? 'g'] })) }
    const k = sibs.findIndex(s => s.key === i.key); left = 'Back'; la = 'prev'; off = k <= 0; right = nextWord(); ra = 'next'
  } else if (phase === 'learn') {
    const end = ply >= len
    if (wrong) { head = 'Not in this line'; body = p(`The move here is ${mvs[ply].san}. ${l!.n[ply]}`); v.arrows = [arrow(mvs[ply])]; if (wrongAt) { v.last = wrongAt; v.mark = 'Wrong'; v.arrows = [arrow(mvs[ply]), { ...wrongAt, tone: 'red' }] } }
    else if (ply === start) { head = i.sec === 'main' ? 'The big idea' : esc(i.name); body = l!.k === 'mine' ? p(l!.q!) : i.sec === 'main' ? p(i.o.big) + p(`It takes ${Math.ceil(len / 2)} moves to set up.`) : p(branch()) }
    else { head = mv(ply); body = p(l!.n[ply - 1]) + '' }
    v.movable = mine() && !end ? i.o.side : null
    left = 'Back'; la = 'less'; off = ply === 0; right = end ? 'Practice It' : 'Next'; ra = end ? 'drill' : 'more'
  } else if (phase === 'trap') {
    const end = ply >= len; head = mv(ply); mk = l!.bad?.includes(ply - 1) ? 'Mistake' : null; body = p(l!.n[ply - 1]); left = 'Back'; la = 'less'; off = ply <= start + 1; right = !end ? 'Next' : solved ? nextWord() : 'Try Again'; ra = !end ? 'more' : solved ? 'next' : 'again'
  } else if (phase === 'done') {
    if (isAvoid()) { head = san(after!.m); mk = 'Right'; body = p(l!.right!.n); v = { fen: after!.fen, last: after!.m, mark: 'Right' }; left = 'See the Trap'; la = 'trap' }
    else {
      const mineAll = mvs.map((_, k) => k).filter(k => k >= start && mine(k)), ok = mineAll.filter(k => !slips.includes(k)).length, one = mineAll.length < 2, s0 = slips[0]
      head = !slips.length ? (one ? `${mvs[mineAll[0]].san}, first try` : `All ${mineAll.length} moves, no help`) : one ? `${mvs[mineAll[0]].san} is the one` : `${ok} of ${mineAll.length} without help`; mk = slips.length ? 'Book' : 'Right'
      const ideas = i.o.ideas.filter(x => !/script/i.test(x.name)), idea = ideas[Math.max(0, i.o.lines.indexOf(l!)) % ideas.length]
      body = s0 != null ? slips.slice(0, 2).map(k => p(`${one ? '' : `${num(k + 1)}${mvs[k].san}: `}${l!.n[k]}`)).join('') : l!.ask != null ? p(l!.n[len - 1]) : idea ? p(`From here: ${idea.text}`) : p(`That's ${plural(mineAll.length, 'move')} further than your games usually follow the book.`)
      left = 'Again'; la = 'again'
    }
    right = nextWord(); ra = 'next'
  } else {
    const wait = !!testing || !mine() || ply < (l!.ask ?? 0), prev = ply ? mvs[ply - 1] : null, first = ply === start && !shown, t = wait ? null : target()
    if (wait && shown) { head = mv(ply); mk = 'Right'; body = p(shown) }
    else if (testing) { head = san(testing); body = p('Checking that one.'); v = { fen: testing.after, last: testing } }
    else if (wait) { head = esc(i.name); body = ply ? p(l!.k === 'mine' && ply === l!.ask ? '' : l!.n[ply - 1]) : p('Watch the first move.') }
    else {
      const ask = first && l!.q && l!.t !== 'book' ? l!.q   : prev ? (first ? `What do you play against ${prev.san}?` : '') : `How does ${the(i.o.name)} start?`
      if (wrong) { head = `Wrong move: ${esc(wrong)}`; mk = 'Wrong'; body = p(wrong === l!.you ? `That's what you played in the game. ${l!.say ?? 'The book goes another way.'}` : notThat(t!)) }
      else if (first) { head = prev ? mv(ply) : esc(i.name); body = prev ? p(l!.n[ply - 1]) : '' }
      else { head = mv(ply); body = p(l!.n[ply - 1]) }
      body += hint ? p(hint > 1 ? `Play ${t!.san}.` : `Look at your ${NAME[t!.piece]} on ${t!.from}.`, true) : p(ask, true)
      if (hint) v.tints = [{ sq: t!.from, color: '#e9c64d' }]; if (hint > 1) v.arrows = [arrow(t!)]
    }
    if (pre && !mine() && !testing) body += p(`Premove: ${san(pre)}. It plays as soon as they move, if it still works.`, true)
    if (wrong && wrongAt) { v.last = wrongAt; v.mark = 'Wrong'; v.arrows = [{ ...wrongAt, tone: 'red' }] }
    v.movable = wait && mine() ? null : i.o.side; left = hint ? 'Show Me' : 'Hint'; la = hint ? 'show' : 'hint'; off = wait; right = ''; if (hint > 1) left = ''
  }
  bd.pre = pre; if (pre && !mine()) v.tints = [...(v.tints ?? []), { sq: pre.from, color: PRE }, { sq: pre.to, color: PRE }]
  bd.set(v); bubble(head, mk, body, key)
  const w = $('.two'); w.className = `two ${left && right ? '' : 'one'}`
  w.innerHTML = (left ? `<button class="sec" data-a="${la}" ${off ? 'disabled' : ''}>${left}</button>` : '') + (right ? `<button class="go" data-a="${ra}">${right}</button>` : '') + (!left && !right ? '<button class="sec" disabled>Your Move</button>' : '')
  moves(at)
}
// Where a sideline leaves the main line.
function branch() {
  const l = it!.line!, main = it!.o.lines.find(x => x.k === 'main')!, side = who(fens[start].split(' ')[1]), same = l.m.slice(0, start).every((m, k) => m === main.m[k])
  return `${start ? `Everything is the same up to ${num(start)}${mvs[start - 1].san}. ` : ''}Then ${side} plays ${mvs[start].san}${same && main.m[start] ? ` instead of ${main.m[start]}` : ''}.`
}
// Why the move that was tried isn't the one, without giving the answer away.
function notThat(want: Move) {
  let m: Move; try { m = new Chess(fens[ply]).move(wrong) } catch { return '' }
  const prev = ply ? mvs[ply - 1] : undefined, a = facts(m, prev)[0], b = facts(want, prev)[0]
  if (isAvoid()) return `It would ${a.to}, but look again at what ${prev ? `${prev.san} ` : 'the last move '}is aiming at.`
  const says = seeGain(m.after, m.to) >= 1 ? `On ${m.to} the ${NAME[m.piece]} can simply be taken.` : a.ing[0].map(x => (typeof x === 'string' ? x : x.t)).join('')
  if (a.to === b.to) return `Right idea, but this line does it with ${want.piece === m.piece ? `a different ${NAME[want.piece]} move` : `the ${NAME[want.piece]}`}.`
  const pc = NAME[want.piece], x = b.to.replace(/^\S+ (the )?/, ''), cap = want.captured ? NAME[want.captured] : ''
  const clue: Record<string, string> = {
    mate: 'There is a checkmate on the board.', fork: 'One move hits two things at once.', pin: `The ${x} can be pinned.`, discover: 'One of your pieces is standing in front of an attack.', wins: `Is every ${cap} on the other side protected?`,
    recapture: `There is still a ${cap} to take back on ${want.to}.`, trade: `The ${cap} on ${want.to} can be traded off first.`, sac: 'Think about giving something up.', promote: 'A pawn is nearly there.', check: 'A check comes first.', attack: `The ${x} is a target.`,
    escape: `Your ${pc} on ${want.from} can't stay where it is.`, defend: `Your ${x}${b.hint.arrows[0] ? ` on ${b.hint.arrows[0].to}` : ''} needs cover first.`, castle: 'Your king is still in the middle.', develop: `The ${pc} on ${want.from} hasn't moved yet.`, fianchetto: 'A bishop is ready for the long diagonal.', center: 'A pawn belongs in the center first.', openb: 'One of your bishops has no way out yet.',
  }
  return `${says} ${clue[b.kind] ?? `The move here is with ${want.piece === 'p' ? `the ${want.from[0]}-pawn` : `the ${pc}`}.`}`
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
  d.innerHTML = `<div class="sheet" role="dialog" aria-label="${esc(o.name)}"><h2 class="big">${esc(o.name)}<button data-a="x" aria-label="Close">${IC.close}</button></h2>${(isMine(o) ? [{ k: 'mine' as Sec, name: 'From Your Games' }] : SECS).map(s => `<div class="sh">${s.name}</div>${itemsOf(o, s.k).map(i => `<button class="it ${i.key === it!.key ? 'at' : ''}" data-i="${esc(i.key)}">${esc(i.name)}${did(i) ? mark('Right') : ''}</button>`).join('')}`).join('')}</div>`
  root!.append(d); const at = d.querySelector<HTMLElement>('.at'); if (at) d.firstElementChild!.scrollTop = at.offsetTop - 180
}
const unmenu = () => root!.querySelector('.shade')?.remove()

const ACT: Record<string, () => void> = {
  back: () => it ? toPick() : close(), coach: () => Look.open('coach'), menu, x: unmenu,
  practice: () => { const d = due().slice(0, 12); if (!d.length) return; queue = d; qn = d.length; qi = 0; shaky.clear(); load(d[0], true) },
  resume: () => { const i = find(save.last); if (i) { queue = null; if (!isMine(i.o)) openId = i.o.id; load(i) } },
  fix: () => { const t = worst(); if (!t) return; queue = t.todo; qn = t.todo.length; qi = 0; shaky.clear(); upId = t.q.key; load(t.todo[0], true) },
  retry: () => void study(), rare: () => toMine(() => { rare = true }),
  more: () => step(1), less: () => step(-1), next: () => { if (it!.idea) remember(it!); next() },
  prev: () => { const a = itemsOf(it!.o, it!.sec), k = a.findIndex(x => x.key === it!.key); if (k > 0) load(a[k - 1]) },
  drill: () => { phase = 'ask'; ply = start; misses = 0; slips = []; helped = false; hint = 0; wrong = ''; shown = ''; render(); turn(500) },
  again: () => { if (it!.line!.ask != null) load(it!, !!queue); else ACT.drill() },
  hint: () => { hint = 1; wrong = ''; helped = true; if (!slips.includes(ply)) slips.push(ply); render() }, show: () => { hint = 2; wrong = ''; miss(); render() },
  trap: () => { phase = 'trap'; ply = start + 1; Sounds.move(mvs[ply - 1]); render() }, unpeek: () => { peek = null; render() },
}
function click(e: Event) {
  const t = e.target as HTMLElement; if (t.classList.contains('shade')) { unmenu(); return }
  const b = t.closest<HTMLElement>('button'); if (!b || !data && b.dataset.a !== 'back') return; const d = b.dataset
  if (b.closest('.bd')) return; if (d.a) ACT[d.a]?.()
  else if (d.tab != null) { save.tab = d.tab === 'mine' ? 'mine' : undefined; keep(); $('.pane').scrollTop = 0; pick(); if (d.tab) void study() }
  else if (d.sort) toMine(() => { save.sort = d.sort as My.Sort; keep() })
  else if (d.q) { const y = b.getBoundingClientRect().top; upId = upId === d.q ? '' : d.q; pick(); const n = [...root!.querySelectorAll<HTMLElement>('[data-q]')].find(e => e.dataset.q === d.q)!, p = $('.pane'); p.scrollTop += n.getBoundingClientRect().top - y; const op = n.parentElement!.getBoundingClientRect(), r = p.getBoundingClientRect(); if (upId && op.bottom > r.bottom) p.scrollBy({ top: Math.min(op.bottom - r.bottom + 40, op.top - r.top - 12), behavior: 'smooth' }) }
  else if (d.m) { const q = My.groups().find(g => g.key === upId); if (q) { const a = itemsOf(myOpening(q), 'mine').filter(i => i.line!.t === d.m); queue = null; load(a.find(i => !did(i)) ?? a[0]) } }
  else if (d.go) { const [id, sec] = d.go.split('/'), a = itemsOf(data!.find(o => o.id === id)!, sec as Sec); queue = null; load(a.find(i => !did(i)) ?? a[0]) }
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
export interface TrainOptions { dots?: boolean; coords?: boolean; book?: My.Book | null; onClose?: () => void }
export async function openTrainer(o: TrainOptions = {}) {
  if (root) return; if (!data) { const r = await fetch('review/lessons.json'); if (!r.ok) throw new Error('lessons'); data = await r.json() as Opening[] }
  onClose = o.onClose; it = null; queue = null; openId = ''; upId = ''; rare = false; top = 0; seen = ''; book = o.book && Object.keys(o.book).length ? o.book : null; notes = null
  root = document.createElement('div'); root.className = 'gr tr'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Openings')
  root.innerHTML = '<header class="hd"></header><div class="segs" aria-hidden="true"></div><div class="coach" aria-live="polite"></div><div class="bdw"><div class="bd"></div></div><div class="mvs"></div><div class="two"></div><div class="pane"></div>'
  holder = document.createElement('div'); holder.id = 'trainer'; const sh = holder.attachShadow({ mode: 'open' }), st = document.createElement('style'); st.textContent = css + own; sh.append(st, root); document.body.append(holder)
  bd = new Board($('.bd')); bd.onMove = played; bd.canPre = () => !!it && phase === 'ask' && !!reply && !mine(); bd.onPre = m => { pre = m; render() }; bd.dots = o.dots ?? true; bd.coords = o.coords ?? true
  root.addEventListener('submit', e => { e.preventDefault(); const u = root!.querySelector<HTMLInputElement>('.uf input')!.value.trim(); if (!u) return; root!.querySelector<HTMLInputElement>('.uf input')!.blur(); writeStorage(USERNAME_KEY, u); void study() })
  root.addEventListener('click', click); addEventListener('keydown', keys, true); addEventListener('look', relook); addEventListener('resize', relook)
  document.documentElement.dataset.rv = 'train'; render(); root.tabIndex = -1; root.focus({ preventScroll: true }); void study()
}
export function closeTrainer() {
  if (!root) return; stop(); My.pause(); judge++; live.kill(); built.clear(); const r = root, h = holder; root = null; it = null; delete document.documentElement.dataset.rv
  removeEventListener('keydown', keys, true); removeEventListener('look', relook); removeEventListener('resize', relook); r.classList.add('bye'); setTimeout(() => h.remove(), 240); onClose?.()
}
const close = closeTrainer
