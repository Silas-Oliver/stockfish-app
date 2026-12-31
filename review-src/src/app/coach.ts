// What the coach says. Each move is read for what it does on the board; the words follow from that.
import { Chess, type Color, type Move, type PieceSymbol, type Square } from 'chess.js'
import type { EvalResult } from '../lib/engine/uci'
import { winPct } from '../lib/analysis/classify'
import { seeGain, PIECE_VAL } from '../lib/analysis/see'
import type { Cls } from './art'
import type { Arrow } from './board'

export interface Hint { arrows: Arrow[]; squares: { sq: string; tone: Arrow['tone'] }[] }
export type Tok = string | { t: string; h: Hint }
export interface Talk { toks: Tok[]; hint: Hint; show: string; theme: Theme | null }
export type Theme = 'mate' | 'fork' | 'pin' | 'hanging' | 'capture' | 'material' | 'opening' | 'king' | 'endgame' | 'position'
export const NAME: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }

const F = (s: string) => s.charCodeAt(0) - 97, R = (s: string) => +s[1] - 1
const at = (f: number, r: number) => (f < 0 || f > 7 || r < 0 || r > 7 ? null : (('abcdefgh'[f] + (r + 1)) as Square))
const other = (c: Color): Color => (c === 'w' ? 'b' : 'w')
const val = (p: string) => (p === 'k' ? 100 : PIECE_VAL[p] ?? 0)
const CENTER = ['d4', 'e4', 'd5', 'e5']
const none = (): Hint => ({ arrows: [], squares: [] })
const cpOf = (e: EvalResult) => (e.cp ?? (e.mate ? Math.sign(e.mate) * 10000 : 0))

function withTurn(fen: string, c: Color) { const p = fen.split(' '); p[1] = c; p[3] = '-'; return p.join(' ') }
const board = (fen: string) => { try { return new Chess(fen) } catch { return null } }

const Side = (c: Color) => (c === 'w' ? 'White' : 'Black')
const DIRS: Record<string, number[][]> = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] }
DIRS.q = [...DIRS.b, ...DIRS.r]
const list = (l: string[]) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`)
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
// How many squares a piece can reach.
function reach(c: Chess, sq: string, t: string, me: Color) { let n = 0; for (let f = 0; f < 8; f++) for (let r = 0; r < 8; r++) { const x = at(f, r)!; if (x !== sq && c.get(x)?.color !== me && c.attackers(x, me).includes(sq as Square)) n++ } return t === 'p' ? 0 : n }
// The first piece on a line from a square.
function ray(c: Chess, sq: string, df: number, dr: number) { for (let i = 1; i < 8; i++) { const x = at(F(sq) + df * i, R(sq) + dr * i); if (!x) return null; const p = c.get(x); if (p) return { sq: x, ...p } } return null }
// Who is ahead on the board, in words.
function count(c: Chess) {
  const d = c.board().flat().reduce((a, p) => a + (p && p.type !== 'k' ? (p.color === 'w' ? 1 : -1) * val(p.type) : 0), 0), n = Math.abs(d)
  return n < 1 ? 'material is level' : `${Side(d > 0 ? 'w' : 'b')} is ${n < 1.5 ? 'a pawn' : n < 2.5 ? 'two pawns' : n < 4 ? 'about a piece' : n < 6.5 ? 'about a rook' : 'far'} ahead`
}

export interface Fact { kind: string; theme: Theme; ing: (Tok[])[]; to: string; hint: Hint; weight: number }
// Everything worth saying about a move, strongest first. `ing` are full sentences; `to` completes "was to …".
export function facts(m: Move, prev?: Move): Fact[] {
  const out: Fact[] = [], me = m.color, op = other(me), pc = (m.promotion ?? m.piece) as PieceSymbol, name = NAME[m.piece], to = m.to, from = m.from
  const after = board(m.after), before = board(m.before); if (!after || !before) return out
  const add = (kind: string, theme: Theme, weight: number, toWord: string, hint: Partial<Hint>, ...ing: Tok[][]) => out.push({ kind, theme, weight, to: toWord, hint: { ...none(), ...hint }, ing })
  const arr = (a: string, b: string, tone: Arrow['tone'] = 'orange'): Arrow => ({ from: a, to: b, tone })
  const hl = (t: string, arrows: Arrow[], squares: string[] = [], tone: Arrow['tone'] = 'orange'): Tok => ({ t, h: { arrows, squares: squares.map(sq => ({ sq, tone })) } })
  const heavy = after.board().flat().filter(p => p && 'nbrq'.includes(p.type)).length, endgame = heavy <= 5
  const home = me === 'w' ? '1' : '8', ply = after.moveNumber() * 2

  const on = (sq: string, c = after) => `${NAME[c.get(sq as Square)!.type]} on ${sq}`
  const mateWhy = (): Tok[] => {
    const k = after.findPiece({ type: 'k', color: op })[0], ch = after.attackers(k, me), guard = ch[0] && after.attackers(ch[0], me)[0]
    if (ch.length > 1) return [`Checkmate, with check from the ${on(ch[0])} and the ${on(ch[1])} together. Only a king move could answer both, and it has none.`]
    const near = Math.max(Math.abs(F(k) - F(ch[0])), Math.abs(R(k) - R(ch[0]))) === 1
    return [near && guard ? `Checkmate. The king can't take the ${on(ch[0])} because the ${on(guard)} guards it, and every other square is covered.` : `Checkmate. The ${on(ch[0])} gives the check, and the king on ${k} has no free square.`]
  }
  if (after.isCheckmate()) { add('mate', 'mate', 100, 'deliver checkmate', {}, mateWhy()); return out }
  // A quiet move: what the piece looks at now, what it guards, or how much more room it has.
  const quiet = (): Tok[] => {
    const now = hits.filter(h => h.type !== 'k' && !before.attackers(h.square, me).includes(from)).sort((a, b) => val(b.type) - val(a.type))[0]
    if (now && safe && now.type === pc && after.attackers(now.square, op).length) return [`The ${name} goes to ${to} and `, hl(`offers a trade with the ${on(now.square)}`, [arr(to, now.square)], [now.square]), '.']
    if (now) return [`From ${to} the ${name} `, hl(`looks at the ${on(now.square)}`, [arr(to, now.square)], [now.square]), '.']
    const help = after.board().flat().find(p => p && p.color === me && p.square !== to && p.type !== 'k' && after.attackers(p.square, me).includes(to) && !before.attackers(p.square, me).includes(from) && after.attackers(p.square, op).length)
    if (help) return [`The ${name} adds `, hl(`cover to the ${on(help.square)}`, [arr(to, help.square)], [help.square]), `, which ${Side(op)} is attacking.`]
    if (m.piece === 'p') { const up = me === 'w' ? 1 : -1, l = [at(F(to) - 1, R(to) + up), at(F(to) + 1, R(to) + up)].filter(Boolean) as string[]; return [`The pawn steps to ${to}${l.length ? ' and takes ' : ''}`, ...(l.length ? [hl(list(l), [], l), ` away from ${Side(op)}`] : []), '.'] }
    if (m.piece === 'k' && before.isCheck()) return [`The king steps out of check from the ${on(before.attackers(from, op)[0], before)}.`]
    if (m.piece === 'k') return [`The king moves from ${from} to ${to}.`]
    const rk = [...'abcdefgh'].map(x => x + home).filter(x => { const p = after.get(x as Square); return p?.type === 'r' && p.color === me })
    if (from[1] === home && to[1] !== home && rk.length === 2 && after.attackers(rk[1] as Square, me).includes(rk[0] as Square)) return [`With the ${name} on ${to}, `, hl('the rooks are connected', [arr(rk[0], rk[1])], rk), '.']
    const a = reach(before, from, m.piece, me), b = reach(after, to, pc, me)
    return [b > a ? `The ${name} reaches ${b} squares from ${to}. On ${from} it had ${a}.` : `The ${name} moves from ${from} to ${to}.`]
  }
  if (after.isStalemate()) { add('stale', 'endgame', 99, 'force stalemate', {}, [`Stalemate. ${Side(op)} isn't in check but has no legal move, so it's a draw.`]); return out }

  // targets of the moved piece
  const hits = after.board().flat().filter(p => p && p.color === op && after.attackers(p.square, me).includes(to)) as { square: Square; type: PieceSymbol }[]
  const safe = seeGain(m.after, to) <= 0
  const targets = hits.filter(h => h.type === 'k' || val(h.type) > val(pc) || (!after.attackers(h.square, op).length && h.type !== 'p'))
  if (safe && targets.length >= 2) {
    const names = [...targets].sort((a, b) => val(b.type) - val(a.type)).slice(0, 2).map(t => NAME[t.type]), what = names[0] === names[1] ? `both ${names[0]}s` : `the ${names[0]} and ${names[1]}`
    const ars = targets.map(t => arr(to, t.square)); add('fork', 'fork', 90, `fork ${what}`, { arrows: ars },
      targets.some(t => t.type === 'k') ? [`The ${name} on ${to} gives check and `, hl(`hits the ${on(targets.filter(t => t.type !== 'k').sort((a, b) => val(b.type) - val(a.type))[0].square)}`, ars, [to]), ` too. The king has to be dealt with first.`]
        : [`From ${to} the ${name} `, hl('forks', ars, [to]), ` the ${list(targets.slice(0, 3).map(t => on(t.square)))}.`])
  }
  if (m.promotion) add('promote', 'endgame', 88, 'promote the pawn', {}, [`The pawn reaches ${to} and becomes a ${NAME[m.promotion]}. Now ${count(after)}.`])
  if (m.captured) {
    const back = prev && prev.captured && prev.to === to, gain = val(m.captured) - Math.max(0, seeGain(m.after, to)), cap = NAME[m.captured]
    const takers = after.attackers(to, op).map(x => after.get(x)!.type), by = takers.sort((a, b) => val(a) - val(b))[0], K = after.findPiece({ type: 'k', color: op })[0]
    if (back) add('recapture', 'capture', 62, 'recapture', {}, [`Takes back the ${cap} on ${to}, so ${count(after)}.`])
    else if (gain >= 1) add('wins', 'material', 84, `win ${gain === 1 ? 'a pawn' : `the ${cap}`}`, {}, !takers.length ? [`The ${cap} on ${to} `, hl('had no defender', [], [to]), `, so the ${name} takes it for free. Now ${count(after)}.`] : [`Takes the ${cap} on ${to}. ${val(m.captured) > val(m.piece) ? `If the ${NAME[by]} takes back, ${Side(me)} has given a ${name} for a ${cap}.` : `Taking back doesn't pay for ${Side(op)}.`}`])
    else if (gain === 0) add('trade', 'capture', 48, m.captured === m.piece ? `trade ${cap}s` : `trade the ${name} for the ${cap}`, {}, [`${m.captured === m.piece ? `Trades ${cap}s` : `Gives the ${name} for the ${cap}`} on ${to}. ${by ? `${Side(op)} can take back with ${takers.length > 1 && takers.filter(t => t === by).length > 1 ? 'either' : 'the'} ${NAME[by]}.` : ''}`.trim()])
    else add('sac', 'material', 70, `give up the ${name} for an attack`, {}, [`The ${name} takes on ${to} knowing the ${by ? NAME[by] : 'king'} can take it${Math.max(Math.abs(F(K) - F(to)), Math.abs(R(K) - R(to))) <= 1 ? `. That pulls apart the cover around the king on ${K}` : ''}.`])
  }
  // pins
  if ('brq'.includes(pc)) for (const [df, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    if ((pc === 'b' && df * dr === 0) || (pc === 'r' && df * dr !== 0)) continue
    let first: { sq: Square; t: PieceSymbol } | null = null
    for (let i = 1; i < 8; i++) {
      const s = at(F(to) + df * i, R(to) + dr * i); if (!s) break
      const p = after.get(s); if (!p) continue
      if (p.color === me) break
      if (!first) { first = { sq: s, t: p.type }; if (p.type === 'p' || p.type === 'k') break; continue }
      if ((p.type === 'k' || (p.type === 'q' && val(first.t) < 9)) && safe) { const a = [arr(to, s)]; add('pin', 'pin', 66, `pin the ${NAME[first.t]}`, { arrows: a }, [`The ${NAME[first.t]} on ${first.sq} is `, hl('pinned', a, [first.sq]), p.type === 'k' ? `: the king on ${s} is right behind it, so it can't leave the line.` : `: if it moves, the queen on ${s} is lost.`]) }
      break
    }
  }
  // discovered attack
  for (const p of before.board().flat()) if (p && p.color === me && 'brq'.includes(p.type) && p.square !== from) for (const t of after.board().flat()) if (t && t.color === op && (t.type === 'k' || val(t.type) > val(p.type)) && after.attackers(t.square, me).includes(p.square) && !before.attackers(t.square, me).includes(p.square)) {
    const a = [arr(p.square, t.square)]; add('discover', 'fork', 72, `uncover an attack on the ${NAME[t.type]}`, { arrows: a }, [`The ${name} steps aside and the ${on(p.square)} `, hl(`hits the ${on(t.square)}`, a, [p.square]), '.']); break
  }
  if (after.isCheck() && !out.some(f => f.weight > 65)) add('check', 'king', 50, 'give check', {}, (n => [`Check from ${to}. ${Side(op)} has ${n === 1 ? 'only one legal answer' : `${WORDS[n] ?? n} legal answers`}.`])(after.moves().length))
  const big = targets.filter(t => t.type !== 'k').sort((a, b) => val(b.type) - val(a.type))[0]
  if (safe && targets.length === 1 && big) { const a = [arr(to, big.square)]; add('attack', 'position', 58, `attack the ${NAME[big.type]}`, { arrows: a }, [`The ${name} on ${to} attacks the `, hl(on(big.square), a, [big.square]), val(big.type) > val(pc) ? `, which is worth more than a ${name}.` : ', and nothing defends it.']) }
  // rescuing or defending
  if (!m.captured && seeGain(withTurn(m.before, op), from) >= 2 && safe) add('escape', 'position', 60, `move the ${name} to safety`, {}, (x => [x ? `The ${on(x, before)} was attacking the ${name}, so it goes from ${from} to ${to}.` : `The ${name} was in danger on ${from}. On ${to} it's safe.`])([...before.attackers(from, op)].sort((a, b) => val(before.get(a)!.type) - val(before.get(b)!.type))[0]))
  else if (!m.captured && !after.isCheck() && !before.isCheck()) for (const p of after.board().flat()) if (p && p.color === me && p.square !== to && p.square !== from && p.type !== 'k' && seeGain(withTurn(m.before, op), p.square) >= 1 && seeGain(m.after, p.square) <= 0) { const a = after.attackers(p.square, me).includes(to) ? [arr(to, p.square)] : []; if (!a.length && before.attackers(p.square, op).some(x => after.attackers(p.square, op).includes(x))) continue; add('defend', 'position', 55, `protect the ${NAME[p.type]}`, { arrows: a }, (x => [x ? `The ${on(x, before)} was attacking the ` : 'Looks after the ', hl(on(p.square), a, [p.square]), a.length ? `. Now the ${name} covers it.` : `. ${m.san} deals with that.`])(before.attackers(p.square, op)[0])); break }

  const castled = (): Tok[] => {
    const rk = m.san.startsWith('O-O-O') ? `d${home}` : `f${home}`, up = me === 'w' ? 1 : -1, wall = [-1, 0, 1].filter(d => { const x = at(F(to) + d, R(to) + up), p = x && after.get(x); return p && p.type === 'p' && p.color === me }).length
    const open = ![...Array(8).keys()].some(y => after.get(at(4, y)!)?.type === 'p'), t = ray(after, rk, 0, up)
    return [`The king ${open ? 'leaves the open e-file' : 'leaves the middle'} for ${to}${wall ? `, behind ${WORDS[wall]} pawn${wall > 1 ? 's' : ''}` : ''}. ${t && t.color === me ? `The rook lands on ${rk}.` : `The rook lands on ${rk} with an open line in front of it.`}`]
  }
  if (/^O-O/.test(m.san)) add('castle', 'king', 65, 'castle and get the king safe', { squares: [{ sq: to, tone: 'orange' }] }, castled())
  if ((m.piece === 'n' || m.piece === 'b') && from[1] === home && 'bcfg'.includes(from[0]) && to[1] !== home && !m.captured) {
    const ce = CENTER.filter(s => after.attackers(s as Square, me).includes(to)), a = ce.slice(0, 2).map(s => arr(to, s))
    const fia = m.piece === 'b' && /^[bg][27]$/.test(to)
    if (fia) { const l = at(to[0] === 'b' ? 4 : 3, me === 'w' ? 4 : 3)!; add('fianchetto', 'opening', 47, 'fianchetto the bishop', { arrows: [arr(to, l)] }, (t => [`The bishop takes `, hl('the long diagonal', [arr(to, l)], [to]), t ? (t.color === op ? `, looking at the ${NAME[t.type]} on ${t.sq}.` : `. For now the ${NAME[t.type]} on ${t.sq} is in its way.`) : ', open from corner to corner.'])(ray(after, to, to[0] === 'b' ? 1 : -1, me === 'w' ? 1 : -1))) }
    else {
      const hit = hits.filter(h => h.type !== 'k')[0], wait = after.getCastlingRights(me).k ? (['f', 'g'] as const).map(x => (x + home) as Square).filter(x => after.get(x)) : null
      const tail = wait && wait.length === 0 && 'fg'.includes(from[0]) ? ` ${Side(me)} can castle now.` : wait && wait.length === 1 && 'fg'.includes(from[0]) ? ` Only the ${on(wait[0])} stands between ${Side(me)} and castling.` : ''
      add('develop', 'opening', 45, `develop the ${name}`, { arrows: hit ? [arr(to, hit.square)] : a }, [`The ${name} comes out to ${to}`, ...(hit ? [', ', hl(`hitting the ${on(hit.square)}`, [arr(to, hit.square)], [hit.square])] : ce.length ? [' and covers ', hl(list(ce), a, ce)] : []), `.${tail}`])
    }
  }
  if (m.piece === 'p') {
    const f = F(to), r = R(to), fwd = me === 'w' ? 1 : -1; let passed = true
    for (let y = r + fwd; y >= 0 && y < 8; y += fwd) for (const x of [f - 1, f, f + 1]) { const s = at(x, y), p = s && after.get(s); if (p && p.type === 'p' && (p.color === op || x === f)) passed = false }
    if (passed && ply > 30) add('passed', 'endgame', 57, 'push the passed pawn', { arrows: [arr(to, at(f, me === 'w' ? 7 : 0)!)] }, (n => ['The ', hl('passed pawn', [arr(to, at(f, me === 'w' ? 7 : 0)!)], [to]), ` is ${n === 1 ? 'one step' : `${WORDS[n]} steps`} from becoming a queen, and no pawn can stop it.`])(me === 'w' ? 7 - r : r))
    if (CENTER.includes(to) && ply < 30 && !m.captured) add('center', 'opening', 46, 'claim space in the center', { squares: [{ sq: to, tone: 'orange' }] }, [`The pawn on ${to} `, hl(`controls ${list([at(f - 1, r + fwd), at(f + 1, r + fwd)].filter(Boolean) as string[])}`, [], [at(f - 1, r + fwd), at(f + 1, r + fwd)].filter(Boolean) as string[]), from[1] !== (me === 'w' ? '2' : '7') ? '.' : from[0] === 'e' ? ` and lets out the bishop on f${home} and the queen.` : from[0] === 'd' ? ` and lets out the bishop on c${home}.` : ` and backs up the middle from the side.`])
    const opened = ([['b', 2, 5], ['q', 3, 3]] as const).some(([, a, b]) => F(from) >= a && F(from) <= b) && ply < 24
    const rk = me === 'w' ? 0 : 7; let bis: Square | null = null
    for (const bf of [2, 5]) { const s = at(bf, rk)!; const p = after.get(s); if (p?.type === 'b' && p.color === me && Math.abs(F(from) - bf) === 1 && R(from) === (me === 'w' ? 1 : 6)) bis = s }
    if (opened && bis) add('openb', 'opening', 38, 'prepare a bishop for development', {}, [`Opens the `, hl('diagonal', [arr(bis, at(F(bis) + (F(from) - F(bis)) * 3, me === 'w' ? 3 : 4)!)], [bis]), ` for the bishop on ${bis}.`])
    if (/^[ah][36]$/.test(to) || /^[gh][36]$/.test(to)) add('luft', 'position', 30, 'make a useful pawn move', {}, (k => [`Keeps ${Side(op)}'s pieces off ${/^[ah]/.test(to) ? (to[0] === 'a' ? 'b' : 'g') : 'h'}${me === 'w' ? 4 : 5}${from[0] === 'h' && k === `g${home}` ? `, and gives the king a way out on h${me === 'w' ? 2 : 7}` : ''}.`])(after.findPiece({ type: 'k', color: me })[0]))
  }
  if (m.piece === 'r') {
    const own = [...Array(8).keys()].some(r => { const p = after.get(at(F(to), r)!); return p?.type === 'p' && p.color === me }), any = [...Array(8).keys()].some(r => after.get(at(F(to), r)!)?.type === 'p')
    if (R(to) === (me === 'w' ? 6 : 1)) add('seventh', 'position', 52, 'bring the rook to the seventh rank', {}, (l => ['The rook reaches the ', hl(me === 'w' ? 'seventh rank' : 'second rank', [], [to]), l.length ? `, where the ${l.length > 1 ? 'pawns' : 'pawn'} on ${list(l)} ${l.length > 1 ? 'have' : 'has'} never moved.` : ' and shuts the king in behind it.'])([...'abcdefgh'].map(x => x + to[1]).filter(x => { const p = after.get(x as Square); return p?.type === 'p' && p.color === op })))
    else if (!own && F(from) !== F(to)) add('file', 'position', 44, `put the rook on the ${any ? 'half-open' : 'open'} file`, { arrows: [arr(to, at(F(to), me === 'w' ? 6 : 1)!)] }, (t => [`The rook moves to the `, hl(`${any ? 'half-open' : 'open'} ${to[0]}-file`, [arr(to, at(F(to), me === 'w' ? 6 : 1)!)]), t && t.color === op ? `, facing the ${NAME[t.type]} on ${t.sq}.` : t ? `, behind the ${NAME[t.type]} on ${t.sq}.` : ' and controls all of it.'])(ray(after, to, 0, me === 'w' ? 1 : -1)))
  }
  if (m.piece === 'k' && endgame) { const d = (s: string) => Math.max(Math.abs(F(s) - 3.5), Math.abs(R(s) - 3.5)); if (d(to) < d(from)) add('king', 'endgame', 42, 'activate the king', {}, [`${after.board().flat().some(p => p?.type === 'q') ? 'Few pieces are left' : 'The queens are gone'}, so the king can walk toward the middle: ${from} to ${to}.`]) }
  if (m.piece === 'n' && !m.captured && from[1] !== home && 'cdef'.includes(to[0]) && '3456'.includes(to[1]) && safe) add('outpost', 'position', 34, 'centralize the knight', {}, (ch => [ch ? `The knight settles on ${to}, where no pawn can chase it away.` : `On ${to} the knight reaches ${WORDS[reach(after, to, 'n', me)]} squares.`])(![-1, 1].some(d => { for (let y = R(to) + (me === 'w' ? 1 : -1); y >= 0 && y < 8; y += me === 'w' ? 1 : -1) { const x = at(F(to) + d, y), p = x && after.get(x); if (p && p.type === 'p' && p.color === op) return true } return false })))
  add('improve', 'position', 10, `bring the ${name} to ${to}`, {}, quiet())
  return out.sort((a, b) => b.weight - a.weight)
}

export interface Ctx {
  m: Move; prev?: Move; cls: Cls; before: EvalResult | null; after: EvalResult | null; best: Move | null
  ply: number; seed: number; you: Color | null; opening?: string | null; lastBook?: boolean; named?: boolean; last?: { result: string; turn?: string; moves?: number } | null; tried?: boolean
}
const tryMove = (fen: string, san?: string | null) => { if (!san) return null; try { return new Chess(fen).move(san) } catch { return null } }
export const moveOf = tryMove
const line = (e: EvalResult | null) => e?.pv?.split(' ').filter(Boolean) ?? []

// Material the side to move wins along the engine's line, in pawns.
function lineGain(fen: string, sans: string[]) {
  const c = board(fen); if (!c) return 0
  const me = c.turn(), bal = () => c.board().flat().reduce((s, p) => s + (p && p.type !== 'k' ? (p.color === me ? 1 : -1) * val(p.type) : 0), 0)
  const start = bal(); let g = 0
  for (let i = 0; i < Math.min(sans.length, 8); i++) { try { c.move(sans[i]) } catch { break } if (i % 2) g = bal() - start }
  return g
}
const worth = (g: number) => (g >= 8 ? 'the queen' : g >= 5 ? 'a rook' : g >= 3 ? 'a piece' : g >= 2 ? 'two pawns' : 'a pawn')

export function talk(c: Ctx): Talk {
  const { m, cls, before, after, best, seed, you } = c, me = m.color, sg = me === 'w' ? 1 : -1
  const mine = you === me, own = mine ? 'your' : 'the', foe = you ? (mine ? 'your opponent' : 'you') : me === 'w' ? 'Black' : 'White', Foe = foe[0].toUpperCase() + foe.slice(1)
  const f = facts(m, c.prev), top = f[0], res = (toks: Tok[], hint: Hint = none(), show = 'Show Moves', theme: Theme | null = null): Talk => ({ toks, hint, show, theme })
  const say = (x: Fact, k = 0) => x.ing[(seed + k) % x.ing.length]
  const words = (x?: Fact): Talk => (x ? res(say(x), x.hint, x.kind === 'fork' ? 'Show Fork' : x.kind === 'mate' ? 'Show Checkmate' : 'Show Idea', x.theme) : res([]))

  if (c.last && !c.tried) {
    const r = c.last.result, w = r === '1-0' ? 'w' : r === '0-1' ? 'b' : null
    const n = c.last.moves ?? 0, end = m.san.endsWith('#') ? 'Checkmate' : 'The game ends here', t = c.last.turn
    if (r === '1/2-1/2') return res([`A draw after ${n} moves. ${t ? `The closest it came to a winner was around ${t}.` : 'Neither side ever got far ahead.'}`])
    if (w) return res([`${end} after ${n} moves. ${you ? (w === you ? 'You win' : 'You lose this one') : `${Side(w)} wins`}${t ? `, and ${t} is where it turned.` : '.'}`])
  }
  if (cls === 'Book') {
    const why = top ? say(top) : []
    if (c.lastBook && c.opening) return res([...why, ` That's the last book move in the ${c.opening}.`], top?.hint)
    if (c.named && c.opening) return res([`The ${c.opening}. `, ...why], top?.hint)
    return words(top)
  }
  if (cls === 'Forced') return res([after && after.mate && Math.sign(after.mate) !== sg ? `The only legal move, and it still loses to a forced checkmate.` : `${before && board(m.before)?.isCheck() ? `The check leaves ${mine ? 'you' : Side(me)} no other move` : `Every other move is against the rules here`}.`])

  const good = best && best.san !== m.san ? facts(best, c.prev)[0] : null
  const better: Tok[] = good && best ? [' Better was to ', { t: good.to, h: { arrows: [{ from: best.from, to: best.to, tone: 'green' }], squares: [] } }, '.'] : []
  const wB = before ? winPct(sg * cpOf(before)) : 50, wA = after ? winPct(sg * cpOf(after)) : 50
  const reply = after ? tryMove(m.after, after.bestMoveSan) : null, rArrow: Arrow[] = reply ? [{ from: reply.from, to: reply.to, tone: 'red' }] : []

  if (cls === 'Blunder' || cls === 'Mistake' || cls === 'Miss' || cls === 'Inaccuracy') {
    if (before?.mate && Math.sign(before.mate) === sg && !(after?.mate && Math.sign(after.mate) === sg)) {
      const n = Math.abs(before.mate), h: Hint = { arrows: best ? [{ from: best.from, to: best.to, tone: 'green' }] : [], squares: [] }
      return res([mine ? 'You missed ' : 'This misses ', { t: n === 1 ? 'checkmate in one' : `a forced checkmate in ${n}`, h }, !best ? '.' : n === 1 ? `, with the ${NAME[best!.piece]}.` : `, starting with a ${NAME[best!.piece]} move.`], h, 'Show Checkmate', 'mate')
    }
    if (after?.mate && Math.sign(after.mate) !== sg && !(before?.mate && Math.sign(before.mate) !== sg)) return res([`Careful! This lets ${foe} `, { t: `force checkmate in ${Math.max(1, Math.abs(after.mate))}`, h: { arrows: rArrow, squares: [] } }, '.', ...better], { arrows: rArrow, squares: [] }, 'Show Checkmate', 'mate')
    const won = before ? lineGain(m.before, line(before)) : 0
    if ((cls === 'Miss' || wB > 62) && won >= 1.5 && good && best) {
      const h: Hint = { arrows: [{ from: best.from, to: best.to, tone: 'green' }], squares: [] }
      if (cls === 'Miss') return res([mine ? 'You missed a chance to ' : 'This misses a chance to ', { t: ['fork', 'pin', 'discover', 'wins', 'mate'].includes(good.kind) ? good.to : `win ${worth(won)}`, h }, '.'], h, good.kind === 'fork' ? 'Show Fork' : 'Show Miss', good.kind === 'fork' ? 'fork' : 'material')
    }
    if (reply) {
      const rf = facts(reply, m)[0], lost = lineGain(m.after, line(after)), h: Hint = { arrows: rArrow, squares: [] }
      if (rf?.kind === 'fork') return res([`This allows a `, { t: 'fork', h: { arrows: [...rArrow, ...rf.hint.arrows.map(a => ({ ...a, tone: 'red' as const }))], squares: [] } }, `: ${reply.san} would ${rf.to}.`, ...better], h, 'Show Fork', 'fork')
      if (reply.captured && reply.to === m.to && !m.captured && seeGain(m.after, m.to) >= 2) return res([`This puts ${own} `, { t: NAME[m.promotion ?? m.piece], h: { arrows: rArrow, squares: [{ sq: m.to, tone: 'red' }] } }, ` where ${foe} can take it with ${reply.san}.`, ...better], h, 'Show Lost Piece', 'hanging')
      if (reply.captured && seeGain(m.after, reply.to) >= 2) return res([`This leaves ${own} `, { t: `${NAME[reply.captured]} on ${reply.to}`, h: { arrows: rArrow, squares: [{ sq: reply.to, tone: 'red' }] } }, seeGain(withTurn(m.before, other(me)), reply.to) >= 2 ? ` hanging. It was attacked before this move too, and ${reply.san} takes it.` : ` short of protection, and ${reply.san} takes it.`, ...better], h, 'Show Lost Piece', 'hanging')
      if (lost >= 1.5) return res([`${reply.san} starts a line that `, { t: `wins ${worth(lost)}`, h }, ` for ${foe}.`, ...better], h, 'Show Lost Piece', 'material')
      if (rf?.kind === 'pin') return res([`After ${reply.san} ${own} ${rf.to.replace('pin the ', '')} is `, { t: 'pinned', h: { arrows: rf.hint.arrows.map(a => ({ ...a, tone: 'red' as const })), squares: [] } }, '.', ...better], h, 'Show Idea', 'pin')
    }
    if (won >= 1.5 && best) { const h: Hint = { arrows: [{ from: best.from, to: best.to, tone: 'green' }], squares: [] }; return res(['There was a chance to ', { t: `win ${worth(won)}`, h }, ' here.'], h, 'Show Miss', 'material') }
    if (m.piece === 'q' && c.ply < 16 && !m.captured) return res([`The queen is out on move ${Math.ceil(c.ply / 2)}, before the other pieces, so every attack on it costs ${mine ? 'you' : Side(me)} a move.`, ...better], none(), 'Show Moves', 'opening')
    if (m.piece === 'k' && c.ply < 30 && !/^O-O/.test(m.san) && /[kq]/i.test(m.before.split(' ')[2])) return res([`The king on ${m.to} can no longer castle.`, ...better], none(), 'Show Moves', 'king')
    const rt = reply && facts(reply, m)[0], what = reply ? (rt?.kind === 'sac' ? `${reply.san} is strong, even though it gives up the ${NAME[reply.piece]}.` : rt && !['improve', 'recapture', 'trade'].includes(rt.kind) ? `${reply.san} now lets ${foe} ${rt.to}.` : `${reply.san} is a good answer for ${foe}.`) : ''
    const lead: string = `${wB > 66 && wA <= 60 ? `${mine ? 'Your' : `${Side(me)}'s`} winning chances drop from ${Math.round(wB)}% to ${Math.round(wA)}%. ` : wA < 34 && wB >= 40 ? `An even game becomes ${Math.round(100 - wA)}% for ${foe}. ` : ''}${what}`.trim() || `${m.san} costs ${Math.max(1, Math.round(wB - wA))}% in winning chances.`
    return res([lead, ...better], good && best ? { arrows: [{ from: best.from, to: best.to, tone: 'green' }], squares: [] } : none(), 'Show Moves', c.ply < 20 ? 'opening' : 'position')
  }

  if (after?.mate && Math.sign(after.mate) === sg && !m.san.endsWith('#')) return res([before?.mate && Math.sign(before.mate) === sg ? 'Still a ' : 'This sets up a ', { t: `forced checkmate in ${Math.abs(after.mate)}`, h: { arrows: [{ from: m.from, to: m.to, tone: 'orange' }], squares: [] } }, reply ? `, even after ${reply.san}.` : '.'], top?.hint, 'Show Checkmate', 'mate')
  const tail = after?.mate && Math.sign(after.mate) !== sg ? [` ${Foe} still ${foe === 'you' ? 'have' : 'has'} checkmate in ${Math.abs(after.mate)}.`] : []
  // What the engine expects next, and what this move makes possible after that.
  const pv = line(after), nxt = reply && pv[1] ? tryMove(reply.after, pv[1]) : null, nf = nxt && facts(nxt, reply!)[0]
  const next: Tok[] = nxt && nf && ['mate', 'fork', 'pin', 'discover', 'wins', 'attack', 'promote', 'passed'].includes(nf.kind) ? [` If ${foe} ${foe === 'you' ? 'play' : 'plays'} ${reply!.san}, ${nxt.san} can ${nf.to}.`] : []
  const why: Tok[] = top ? say(top) : [], sb = before?.secondBestMoveSan && before.secondBestCp != null && before.cp != null && before.secondBestMoveSan !== m.san ? [before.secondBestMoveSan, Math.abs(before.cp - before.secondBestCp) / 100] as const : null
  if (cls === 'Brilliant') { const taken = reply?.captured && reply.to === m.to; return res([...why, ...(taken && nxt ? [` If ${reply!.san}, then ${nxt.san}${nf && nf.kind !== 'improve' ? ` to ${nf.to}` : ''}.`] : taken ? [] : [` ${Foe} ${foe === 'you' ? 'do' : 'does'} better to leave it alone${reply ? ` and play ${reply.san}` : ''}.`])], top?.hint, 'Show Follow-Up', top?.theme ?? 'material') }
  if (cls === 'Great') return res([...why, sb ? (sb[1] < 20 ? ` The next best move, ${sb[0]}, was ${sb[1].toFixed(1)} pawns worse.` : ` Nothing else came close: ${sb[0]} was next.`) : ' No other move holds up.'], top?.hint, 'Show Follow-Up', top?.theme ?? null)
  if (cls === 'Tricky') return res([...why, ` ${Foe} ${foe === 'you' ? 'have' : 'has'} one good answer${reply ? `, ${reply.san}` : ''}. The rest lose ground.`], top?.hint, 'Show Idea', top?.theme ?? null)
  if (cls === 'Good' && good && top?.kind === 'improve') return res([...why, ...better], none(), 'Show Moves', 'position')
  const w = words(top); return { ...w, toks: [...w.toks, ...(tail.length ? tail : (top?.weight ?? 0) < 60 ? next : [])] }
}

export function headline(cls: Cls, best: boolean): string {
  return { Brilliant: 'is brilliant!!', Great: 'is a great move', Tricky: 'is a tricky move', Book: 'is a book move', Best: 'is best', Excellent: best ? 'is best' : 'is excellent', Good: best ? 'is best' : 'is good', Inaccuracy: 'is an inaccuracy', Mistake: 'is a mistake', Miss: 'is a miss', Blunder: 'is a blunder', Forced: 'is forced' }[cls]
}
