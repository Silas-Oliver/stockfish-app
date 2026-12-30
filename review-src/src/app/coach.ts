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
const pick = <T>(list: T[], seed: number) => list[((seed * 7919) >>> 3) % list.length]
const cpOf = (e: EvalResult) => (e.cp ?? (e.mate ? Math.sign(e.mate) * 10000 : 0))

function withTurn(fen: string, c: Color) { const p = fen.split(' '); p[1] = c; p[3] = '-'; return p.join(' ') }
const board = (fen: string) => { try { return new Chess(fen) } catch { return null } }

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

  if (after.isCheckmate()) { add('mate', 'mate', 100, 'deliver checkmate', {}, ["Checkmate! That's the cleanest way to finish."], ['And that is checkmate. Beautifully done!'], ['Checkmate! The king has nowhere left to go.']); return out }
  if (after.isStalemate()) { add('stale', 'endgame', 99, 'force stalemate', {}, ['Stalemate. There are no legal moves left, so the game is drawn.']); return out }

  // targets of the moved piece
  const hits = after.board().flat().filter(p => p && p.color === op && after.attackers(p.square, me).includes(to)) as { square: Square; type: PieceSymbol }[]
  const safe = seeGain(m.after, to) <= 0
  const targets = hits.filter(h => h.type === 'k' || val(h.type) > val(pc) || (!after.attackers(h.square, op).length && h.type !== 'p'))
  if (safe && targets.length >= 2) {
    const names = [...targets].sort((a, b) => val(b.type) - val(a.type)).slice(0, 2).map(t => NAME[t.type]), what = names[0] === names[1] ? `both ${names[0]}s` : `the ${names[0]} and ${names[1]}`
    const ars = targets.map(t => arr(to, t.square)); add('fork', 'fork', 90, `fork ${what}`, { arrows: ars },
      ['A ', hl('fork', ars, [to]), `! The ${name} attacks ${what} at the same time.`], [`This ${name} `, hl('forks', ars, [to]), ` ${what}. They can't both be saved.`])
  }
  if (m.promotion) add('promote', 'endgame', 88, 'promote the pawn', {}, [`The pawn makes it all the way and becomes a ${NAME[m.promotion]}!`], [`Promotion! A brand new ${NAME[m.promotion]} joins the board.`])
  if (m.captured) {
    const back = prev && prev.captured && prev.to === to, gain = val(m.captured) - Math.max(0, seeGain(m.after, to)), cap = NAME[m.captured]
    if (back) add('recapture', 'capture', 62, 'recapture', {}, [`Taking back the ${cap} and keeping the material level.`], [`Recapturing on ${to} is the natural reply.`], [`The ${name} recaptures, so nothing is lost.`])
    else if (gain >= 1) add('wins', 'material', 84, `win ${gain === 1 ? 'a pawn' : `the ${cap}`}`, {}, [`Winning ${gain === 1 ? 'a pawn' : `a ${cap}`}! That was up for grabs.`], [`That ${cap} was `, hl('undefended', [], [to]), ', and it gets picked up.'], [`Free material: the ${cap} on ${to} comes off the board.`])
    else if (gain === 0) add('trade', 'capture', 48, m.captured === m.piece ? `trade ${cap}s` : `trade the ${name} for the ${cap}`, {}, [m.captured === m.piece ? `Offering a trade of ${cap}s.` : `Trading the ${name} for the ${cap}.`], ['An even exchange that simplifies the position.'])
    else add('sac', 'material', 70, `give up the ${name} for an attack`, {}, [`Giving up the ${name} to open things up.`], [`A bold capture: the ${name} is offered for more than material.`])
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
      if ((p.type === 'k' || (p.type === 'q' && val(first.t) < 9)) && safe) { const a = [arr(to, s)]; add('pin', 'pin', 66, `pin the ${NAME[first.t]}`, { arrows: a }, [`This `, hl('pins', a, [first.sq]), ` the ${NAME[first.t]} to the ${NAME[p.type]}.`], [`The ${NAME[first.t]} is `, hl('pinned', a, [first.sq]), `: moving it would expose the ${NAME[p.type]}.`]) }
      break
    }
  }
  // discovered attack
  for (const p of before.board().flat()) if (p && p.color === me && 'brq'.includes(p.type) && p.square !== from) for (const t of after.board().flat()) if (t && t.color === op && (t.type === 'k' || val(t.type) > val(p.type)) && after.attackers(t.square, me).includes(p.square) && !before.attackers(t.square, me).includes(p.square)) {
    const a = [arr(p.square, t.square)]; add('discover', 'fork', 72, `uncover an attack on the ${NAME[t.type]}`, { arrows: a }, [`Moving the ${name} `, hl('uncovers an attack', a, [p.square]), ` on the ${NAME[t.type]}.`]); break
  }
  if (after.isCheck() && !out.some(f => f.weight > 65)) add('check', 'king', 50, 'give check', {}, ['Check! The king has to respond right away.'], ['Giving check keeps the initiative.'], ["A check that forces the opponent's hand."])
  const big = targets.filter(t => t.type !== 'k').sort((a, b) => val(b.type) - val(a.type))[0]
  if (safe && targets.length === 1 && big) { const a = [arr(to, big.square)]; add('attack', 'position', 58, `attack the ${NAME[big.type]}`, { arrows: a }, [`This attacks the `, hl(NAME[big.type], a, [big.square]), ', which now has to move or be defended.'], [`Going after the `, hl(NAME[big.type], a, [big.square]), ` on ${big.square}.`]) }
  // rescuing or defending
  if (!m.captured && seeGain(withTurn(m.before, op), from) >= 2 && safe) add('escape', 'position', 60, `move the ${name} to safety`, {}, [`The ${name} was under attack, so it steps to safety.`], [`Getting the ${name} out of danger.`])
  else for (const p of after.board().flat()) if (p && p.color === me && p.square !== to && p.type !== 'k' && seeGain(withTurn(m.before, op), p.square) >= 1 && seeGain(m.after, p.square) <= 0) { const a = after.attackers(p.square, me).includes(to) ? [arr(to, p.square)] : []; add('defend', 'position', 55, `protect the ${NAME[p.type]}`, { arrows: a }, [`This `, hl('protects', a, [p.square]), ` the ${NAME[p.type]} on ${p.square}.`], [`Good awareness! The ${NAME[p.type]} on ${p.square} needed `, hl('defending', a, [p.square]), '.']); break }

  if (/^O-O/.test(m.san)) add('castle', 'king', 65, 'castle and get the king safe', { squares: [{ sq: to, tone: 'orange' }] }, ['Castling tucks the king away and brings the rook into the game.'], ['The king is safe, and the rook is ready to join in.'], ['King safety first. Now the rook can help too.'])
  if ((m.piece === 'n' || m.piece === 'b') && from[1] === home && 'bcfg'.includes(from[0]) && to[1] !== home && !m.captured) {
    const ce = CENTER.filter(s => after.attackers(s as Square, me).includes(to)), a = ce.slice(0, 2).map(s => arr(to, s))
    const fia = m.piece === 'b' && /^[bg][27]$/.test(to)
    if (fia) { const l = at(to[0] === 'b' ? 4 : 3, me === 'w' ? 4 : 3)!; add('fianchetto', 'opening', 47, 'fianchetto the bishop', { arrows: [arr(to, l)] }, ['A ', hl('fianchetto', [arr(to, l)], [to]), '! The bishop looks down the long diagonal.']) }
    else add('develop', 'opening', 45, `develop the ${name}`, { arrows: a }, ce.length ? [`Developing the ${name} and adding pressure on the `, hl('center', a, ce), '.'] : [`Developing the ${name} to a useful square.`], [`Another piece joins the game. The ${name} is well placed here.`], [`Getting the ${name} out ${ce.length ? 'to fight for the ' : 'early'}`, ...(ce.length ? [hl('center', a, ce)] : []), '. Solid development!'])
  }
  if (m.piece === 'p') {
    const f = F(to), r = R(to), fwd = me === 'w' ? 1 : -1; let passed = true
    for (let y = r + fwd; y >= 0 && y < 8; y += fwd) for (const x of [f - 1, f, f + 1]) { const s = at(x, y), p = s && after.get(s); if (p && p.type === 'p' && (p.color === op || x === f)) passed = false }
    if (passed && ply > 30) add('passed', 'endgame', 57, 'push the passed pawn', { arrows: [arr(to, at(f, me === 'w' ? 7 : 0)!)] }, ['The ', hl('passed pawn', [arr(to, at(f, me === 'w' ? 7 : 0)!)], [to]), ' marches forward. No enemy pawn can stop it.'], ['Pushing the passed pawn makes the opponent keep an eye on it.'])
    if (CENTER.includes(to) && ply < 30 && !m.captured) add('center', 'opening', 46, 'claim space in the center', { squares: [{ sq: to, tone: 'orange' }] }, ['Claiming space in the ', hl('center', [], [to]), ' and opening lines for the pieces.'], ['A pawn in the ', hl('center', [], [to]), ' gives the pieces room to work.'])
    const opened = ([['b', 2, 5], ['q', 3, 3]] as const).some(([, a, b]) => F(from) >= a && F(from) <= b) && ply < 24
    const rk = me === 'w' ? 0 : 7; let bis: Square | null = null
    for (const bf of [2, 5]) { const s = at(bf, rk)!; const p = after.get(s); if (p?.type === 'b' && p.color === me && Math.abs(F(from) - bf) === 1 && R(from) === (me === 'w' ? 1 : 6)) bis = s }
    if (opened && bis) add('openb', 'opening', 38, 'prepare a bishop for development', {}, [`Opening the `, hl('diagonal', [arr(bis, at(F(bis) + (F(from) - F(bis)) * 3, me === 'w' ? 3 : 4)!)], [bis]), ' so the bishop can be developed.'], ['The bishop can now get to an active square.'])
    if (/^[ah][36]$/.test(to) || /^[gh][36]$/.test(to)) add('luft', 'position', 30, 'make a useful pawn move', {}, [`A small pawn move that takes away ${/^[ah]/.test(to) ? (to[0] === 'a' ? 'b' : 'g') : 'h'}${me === 'w' ? 4 : 5} from the opponent's pieces.`])
  }
  if (m.piece === 'r') {
    const own = [...Array(8).keys()].some(r => { const p = after.get(at(F(to), r)!); return p?.type === 'p' && p.color === me }), any = [...Array(8).keys()].some(r => after.get(at(F(to), r)!)?.type === 'p')
    if (R(to) === (me === 'w' ? 6 : 1)) add('seventh', 'position', 52, 'bring the rook to the seventh rank', {}, ['A rook on the ', hl('seventh rank', [], [to]), ' ties the opponent down.'])
    else if (!own && F(from) !== F(to)) add('file', 'position', 44, `put the rook on the ${any ? 'half-open' : 'open'} file`, { arrows: [arr(to, at(F(to), me === 'w' ? 6 : 1)!)] }, [`The rook takes over the `, hl(any ? 'half-open file' : 'open file', [arr(to, at(F(to), me === 'w' ? 6 : 1)!)]), '. Rooks love open lines.'])
  }
  if (m.piece === 'k' && endgame) { const d = (s: string) => Math.max(Math.abs(F(s) - 3.5), Math.abs(R(s) - 3.5)); if (d(to) < d(from)) add('king', 'endgame', 42, 'activate the king', {}, ['In the endgame the king is a fighting piece. Bring it to the center!'], ['The king heads toward the action.']) }
  if (m.piece === 'n' && !m.captured && from[1] !== home && 'cdef'.includes(to[0]) && '3456'.includes(to[1]) && safe) add('outpost', 'position', 34, 'centralize the knight', {}, ['The knight is at its best near the center, where it reaches the most squares.'])
  add('improve', 'position', 10, `bring the ${name} to ${to}`, {}, [`Finding a better square for the ${name}.`], [`The ${name} gets a little more active.`], ['A steady move that keeps everything under control.'])
  return out.sort((a, b) => b.weight - a.weight)
}

export interface Ctx {
  m: Move; prev?: Move; cls: Cls; before: EvalResult | null; after: EvalResult | null; best: Move | null
  ply: number; seed: number; you: Color | null; opening?: string | null; lastBook?: boolean; last?: { result: string } | null; tried?: boolean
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
    if (you && w === you) return res([pick(['A win is a win! What a way to bring it home.', 'Victory! You saw this one through to the end.', 'Nicely finished. Enjoy that one!'], seed)])
    if (you && w) return res([pick(['Tough one, but every loss teaches something. You know what to work on now.', 'Not your day, but there is plenty here to learn from.', 'That one got away. Next time you will be ready for it.'], seed)])
    if (r === '1/2-1/2') return res(['A draw! Both sides held their ground.'])
    if (w) return res([`${w === 'w' ? 'White' : 'Black'} takes the game.`])
  }
  if (cls === 'Book') {
    const fam = c.opening?.split(':')[0]
    if (c.lastBook && c.opening) return res([pick([`This is the ${c.opening}. From here on, you're on your own.`, `That's the last book move: the ${c.opening}.`], seed)], top?.hint)
    if (fam && c.ply > 1) return res([pick([`The ${fam} can branch in many directions from here.`, `A well-known move in the ${fam}.`, `Still in theory: this is the ${fam}.`], seed)], top?.hint)
    return words(top)
  }
  if (cls === 'Forced') return res([after && after.mate && Math.sign(after.mate) !== sg ? 'The only legal move, and it won\'t be enough.' : 'There was no choice here: this is the only legal move.'])

  const good = best && best.san !== m.san ? facts(best, c.prev)[0] : null
  const better: Tok[] = good && best ? [pick([' The better move was to ', ' It was stronger to ', ' Instead, the idea was to '], seed + 1), { t: good.to, h: { arrows: [{ from: best.from, to: best.to, tone: 'green' }], squares: [] } }, '.'] : []
  const wB = before ? winPct(sg * cpOf(before)) : 50, wA = after ? winPct(sg * cpOf(after)) : 50
  const reply = after ? tryMove(m.after, after.bestMoveSan) : null, rArrow: Arrow[] = reply ? [{ from: reply.from, to: reply.to, tone: 'red' }] : []

  if (cls === 'Blunder' || cls === 'Mistake' || cls === 'Miss' || cls === 'Inaccuracy') {
    if (before?.mate && Math.sign(before.mate) === sg && !(after?.mate && Math.sign(after.mate) === sg)) {
      const n = Math.abs(before.mate), h: Hint = { arrows: best ? [{ from: best.from, to: best.to, tone: 'green' }] : [], squares: [] }
      return res([mine ? 'You missed ' : 'This misses ', { t: n === 1 ? 'checkmate in one' : `a forced checkmate in ${n}`, h }, n === 1 ? '! It was right there.' : '. The king had no way out.'], h, 'Show Checkmate', 'mate')
    }
    if (after?.mate && Math.sign(after.mate) !== sg && !(before?.mate && Math.sign(before.mate) !== sg)) return res([`Careful! This lets ${foe} `, { t: `force checkmate in ${Math.max(1, Math.abs(after.mate))}`, h: { arrows: rArrow, squares: [] } }, '.', ...better], { arrows: rArrow, squares: [] }, 'Show Checkmate', 'mate')
    const won = before ? lineGain(m.before, line(before)) : 0
    if ((cls === 'Miss' || wB > 62) && won >= 1.5 && good && best) {
      const h: Hint = { arrows: [{ from: best.from, to: best.to, tone: 'green' }], squares: [] }
      if (cls === 'Miss') return res([mine ? 'You missed a chance to ' : 'This misses a chance to ', { t: ['fork', 'pin', 'discover', 'wins', 'mate'].includes(good.kind) ? good.to : `win ${worth(won)}`, h }, '.'], h, good.kind === 'fork' ? 'Show Fork' : 'Show Miss', good.kind === 'fork' ? 'fork' : 'material')
    }
    if (reply) {
      const rf = facts(reply, m)[0], lost = lineGain(m.after, line(after)), h: Hint = { arrows: rArrow, squares: [] }
      if (rf?.kind === 'fork') return res([`This allows a `, { t: 'fork', h: { arrows: [...rArrow, ...rf.hint.arrows.map(a => ({ ...a, tone: 'red' as const }))], squares: [] } }, `. ${Foe} can attack two pieces at once.`, ...better], h, 'Show Fork', 'fork')
      if (reply.captured && reply.to === m.to && !m.captured && seeGain(m.after, m.to) >= 2) return res([`This puts ${own} `, { t: NAME[m.promotion ?? m.piece], h: { arrows: rArrow, squares: [{ sq: m.to, tone: 'red' }] } }, ' on a square where it can simply be taken.', ...better], h, 'Show Lost Piece', 'hanging')
      if (reply.captured && seeGain(m.after, reply.to) >= 2) return res([`This leaves ${own} `, { t: `${NAME[reply.captured]} on ${reply.to}`, h: { arrows: rArrow, squares: [{ sq: reply.to, tone: 'red' }] } }, seeGain(withTurn(m.before, other(me)), reply.to) >= 2 ? ' hanging. It was already under attack.' : ' without enough protection.', ...better], h, 'Show Lost Piece', 'hanging')
      if (lost >= 1.5) return res([`After this, ${foe} can `, { t: `win ${worth(lost)}`, h }, '.', ...better], h, 'Show Lost Piece', 'material')
      if (rf?.kind === 'pin') return res(['This walks into a ', { t: 'pin', h: { arrows: rf.hint.arrows.map(a => ({ ...a, tone: 'red' as const })), squares: [] } }, '.', ...better], h, 'Show Idea', 'pin')
    }
    if (won >= 1.5 && best) { const h: Hint = { arrows: [{ from: best.from, to: best.to, tone: 'green' }], squares: [] }; return res(['There was a chance to ', { t: `win ${worth(won)}`, h }, ' here.'], h, 'Show Miss', 'material') }
    if (m.piece === 'q' && c.ply < 16 && !m.captured) return res(['The queen comes out early here, and she can be chased around while the other pieces wait.', ...better], none(), 'Show Moves', 'opening')
    if (m.piece === 'k' && c.ply < 30 && !/^O-O/.test(m.san) && /[kq]/i.test(m.before.split(' ')[2])) return res(['Moving the king gives up castling, so it stays in the middle where it is easier to attack.', ...better], none(), 'Show Moves', 'king')
    const lead: string = wB > 66 && wA <= 60 ? pick([`This lets ${mine ? 'your' : 'the'} advantage slip.`, 'Most of the advantage is gone after this.'], seed)
      : wA < 34 && wB >= 40 ? pick([`This hands ${foe} the better position.`, `Now ${foe} can take over.`], seed)
        : cls === 'Inaccuracy' ? pick(['Not a disaster, but there was something better.', 'This is a little slow.', 'Playable, though it misses the point of the position.', `The ${NAME[m.piece]} could do more elsewhere.`], seed) : pick(['This lets the other side get comfortable.', 'The position needed something more active here.', 'This move spends time without solving the main problem.', `The ${NAME[m.piece]} has less to do on ${m.to}.`], seed)
    return res([lead, ...better], good && best ? { arrows: [{ from: best.from, to: best.to, tone: 'green' }], squares: [] } : none(), 'Show Moves', c.ply < 20 ? 'opening' : 'position')
  }

  if (after?.mate && Math.sign(after.mate) === sg && !m.san.endsWith('#')) return res([before?.mate && Math.sign(before.mate) === sg ? 'Closing in: ' : 'This sets up a ', { t: `forced checkmate in ${Math.abs(after.mate)}`, h: { arrows: [{ from: m.from, to: m.to, tone: 'orange' }], squares: [] } }, '. There is no escape.'], top?.hint, 'Show Checkmate', 'mate')
  const tail = after?.mate && Math.sign(after.mate) !== sg ? [` ${Foe} still ${foe === 'you' ? 'have' : 'has'} a forced checkmate, though.`] : []
  if (cls === 'Brilliant') return res([pick([`Wow! Giving up material like this takes real vision. `, 'What a find! ', 'Outstanding! Few players would even consider this. '], seed), ...(top && top.kind !== 'improve' ? say(top) : ['The sacrifice works because the attack is worth more.'])], top?.hint, 'Show Follow-Up', top?.theme ?? 'material')
  if (cls === 'Great') return res([pick(['The only move that works here! ', 'Great find! Everything else was worse. ', 'Sharp eye! '], seed), ...(top && top.kind !== 'improve' ? say(top) : [])], top?.hint, 'Show Follow-Up', top?.theme ?? null)
  if (cls === 'Tricky') return res([`Sneaky! ${Foe} now ${foe === 'you' ? 'have' : 'has'} only one good answer, and it isn't easy to spot. `, ...(top && top.weight > 45 ? say(top) : [])], top?.hint, 'Show Idea', top?.theme ?? null)
  if (cls === 'Good' && good && top?.kind === 'improve') return res(['A reasonable move.', ...better], none(), 'Show Moves', 'position')
  const w = words(top); return { ...w, toks: [...w.toks, ...tail] }
}

export function headline(cls: Cls, best: boolean): string {
  return { Brilliant: 'is brilliant!!', Great: 'is a great move', Tricky: 'is a tricky move', Book: 'is a book move', Best: 'is best', Excellent: best ? 'is best' : 'is excellent', Good: best ? 'is best' : 'is good', Inaccuracy: 'is an inaccuracy', Mistake: 'is a mistake', Miss: 'is a miss', Blunder: 'is a blunder', Forced: 'is forced' }[cls]
}
