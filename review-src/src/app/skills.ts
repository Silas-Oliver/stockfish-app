// Skill points: good moves in your own games fill these bars.
import type { Move } from 'chess.js'
import { Chess } from 'chess.js'
import type { Fact } from './coach'
import type { Cls } from './art'
import type { Game, Report } from './core'
import { facts } from './coach'

export type Cat = 'Fundamentals' | 'Openings' | 'Tactics' | 'Strategy' | 'Endgame'
export interface Skill { id: string; cat: Cat; name: string; need: number; pc: string; text: string; ok: (x: { m: Move; f: Fact[]; cls: Cls; ply: number; end: boolean; won: boolean; c: Chess; last: boolean }) => boolean }
const has = (f: Fact[], ...k: string[]) => f.some(x => k.includes(x.kind))
const S = (cat: Cat, id: string, name: string, need: number, pc: string, text: string, ok: Skill['ok']): Skill => ({ cat, id, name, need, pc, text, ok })
export const CATS: Cat[] = ['Fundamentals', 'Openings', 'Tactics', 'Strategy', 'Endgame']
export const SKILLS: Skill[] = [
  S('Fundamentals', 'recap', 'Recaptures', 10, 'wp', 'Take back when a piece of yours is captured.', x => has(x.f, 'recapture')),
  S('Fundamentals', 'free', 'Takes Free Pieces', 10, 'wn', 'Capture material that is not protected.', x => has(x.f, 'wins')),
  S('Fundamentals', 'castle', 'Castles', 5, 'wk', 'Bring the king to safety by castling.', x => has(x.f, 'castle')),
  S('Fundamentals', 'escape', 'Escapes Attacks', 10, 'wr', 'Move an attacked piece out of danger.', x => has(x.f, 'escape')),
  S('Fundamentals', 'defend', 'Defends Pieces', 10, 'wb', 'Protect a piece that is under attack.', x => has(x.f, 'defend')),
  S('Fundamentals', 'mate', 'Checkmates', 5, 'wq', 'End the game with checkmate.', x => has(x.f, 'mate')),
  S('Openings', 'develop', 'Develops Pieces', 10, 'wb', 'Bring knights and bishops off the back rank.', x => has(x.f, 'develop', 'fianchetto') && x.ply < 24),
  S('Openings', 'center', 'Controls the Center', 8, 'wp', 'Place a pawn on one of the four center squares.', x => has(x.f, 'center')),
  S('Openings', 'fian', 'Fianchettos', 3, 'bb', 'Develop a bishop to the long diagonal.', x => has(x.f, 'fianchetto')),
  S('Openings', 'strike', 'Strikes at Center', 5, 'bp', "Challenge a pawn in the center with one of yours.", x => x.m.piece === 'p' && !!x.m.captured && /[de][45]/.test(x.m.to) && x.ply < 30),
  S('Openings', 'early', 'Castles Early', 5, 'bk', 'Castle within the first ten moves.', x => has(x.f, 'castle') && x.ply <= 20),
  S('Openings', 'book', 'Follows Theory', 10, 'bn', 'Play a known opening move after move five.', x => x.cls === 'Book' && x.ply > 10),
  S('Tactics', 'fork', 'Forks', 5, 'wn', 'Attack two pieces with one move.', x => has(x.f, 'fork')),
  S('Tactics', 'pin', 'Pins', 5, 'wb', 'Attack a piece that shields a bigger one.', x => has(x.f, 'pin')),
  S('Tactics', 'disc', 'Discovered Attacks', 3, 'wr', 'Move one piece to open an attack from another.', x => has(x.f, 'discover')),
  S('Tactics', 'only', 'Finds the Only Move', 5, 'wq', 'Play a Great move.', x => x.cls === 'Great'),
  S('Tactics', 'sac', 'Brilliant Sacrifice', 3, 'bq', 'Give up material in a Brilliant move.', x => x.cls === 'Brilliant'),
  S('Tactics', 'qsac', 'Queen Sacrifice', 1, 'wq', 'Give up the queen in a Brilliant move.', x => x.cls === 'Brilliant' && x.m.piece === 'q'),
  S('Strategy', 'attack', 'Attacks Bigger Pieces', 8, 'wp', 'Threaten a piece worth more than yours.', x => has(x.f, 'attack')),
  S('Strategy', 'file', 'Uses Open Files', 5, 'wr', 'Place a rook on an open or half-open file.', x => has(x.f, 'file')),
  S('Strategy', 'out', 'Centralizes Knights', 5, 'bn', 'Post a knight near the center.', x => has(x.f, 'outpost')),
  S('Strategy', 'seventh', 'Seventh Rank', 3, 'br', "Bring a rook to the opponent's second row.", x => has(x.f, 'seventh')),
  S('Strategy', 'trade', 'Trades When Ahead', 5, 'wq', 'Exchange pieces while you are winning.', x => has(x.f, 'trade') && x.won),
  S('Endgame', 'king', 'Activates the King', 5, 'wk', 'Bring the king toward the center in the endgame.', x => has(x.f, 'king')),
  S('Endgame', 'passed', 'Pushes Passed Pawns', 8, 'wp', 'Advance a pawn that no pawn can stop.', x => has(x.f, 'passed')),
  S('Endgame', 'promo', 'Promotes Pawns', 5, 'wq', 'Turn a pawn into a new piece.', x => !!x.m.promotion),
  S('Endgame', 'win', 'Wins Endgames', 3, 'bk', 'Win a game that reached the endgame.', x => x.end && x.last && x.won),
]
interface Store { pts: Record<string, number>; got: Record<string, 1> }
const KEY = 'brilliancy.skills'
let st: Store = { pts: {}, got: {} }
try { const j = JSON.parse(localStorage.getItem(KEY) ?? ''); if (j?.pts && j?.got) st = j } catch { /* first use */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch { /* private mode */ } }
export const points = (id: string) => st.pts[id] ?? 0
export const mastered = (s: Skill) => points(s.id) >= s.need
const hash = (s: string) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) }
// Three skills are open in each group; mastering one opens the next.
export function open(s: Skill) { const l = SKILLS.filter(x => x.cat === s.cat); return l.indexOf(s) < 3 + l.filter(mastered).length }

export interface Award { skill: Skill; key: string }
export function awards(g: Game, r: Report): Map<number, Award> {
  const out = new Map<number, Award>(); if (!g.you) return out
  const extra: Record<string, number> = {}, id = hash(g.id), GOOD: Cls[] = ['Brilliant', 'Great', 'Tricky', 'Book', 'Best', 'Excellent', 'Good']
  g.moves.forEach((m, i) => {
    if (m.color !== g.you || !GOOD.includes(r.rows[i].cls)) return
    const key = id + '.' + i; if (st.got[key]) return
    const c = new Chess(m.after), n = c.board().flat().filter(p => p && 'nbrq'.includes(p.type)).length, e = r.evals[i + 1], cp = e?.cp ?? 0
    const res = g.result === '1-0' ? 'w' : g.result === '0-1' ? 'b' : null, last = i >= g.moves.length - 2
    const x = { m, f: facts(m, g.moves[i - 1]), cls: r.rows[i].cls, ply: i + 1, end: n <= 5, won: last ? res === g.you : (g.you === 'w' ? cp : -cp) > 200, c, last }
    const s = SKILLS.find(k => !extra[k.id] && open(k) && points(k.id) < k.need && k.ok(x))
    if (s) { extra[s.id] = (extra[s.id] ?? 0) + 1; out.set(i, { skill: s, key }) }
  })
  return out
}
// Returns true when this point mastered the skill.
export function claim(a: Award) { if (st.got[a.key]) return false; st.got[a.key] = 1; st.pts[a.skill.id] = points(a.skill.id) + 1; save(); return points(a.skill.id) === a.skill.need }
