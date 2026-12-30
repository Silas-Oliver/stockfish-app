// The review's pictures and colors all come from the app's shared ../../../look.js.
import type { MoveClass } from '../lib/analysis/classify'

export type Cls = MoveClass | 'Tricky'
export type Mark = Cls | 'Right' | 'Wrong'
interface LookState { coach: string; arrow: string; sound: boolean; mhide: string[] }
interface LookApi {
  url: (slot: string) => string | null; L: LookState; COLOR: Record<Cls, string>; IC: Record<string, string>
  mark: (m: Mark, cls?: string) => string; shows: (m: Mark) => boolean; fig: (piece: string, solid: boolean) => string
  coach: () => string; set: (o: Partial<LookState>) => void; ms: () => number; open: (tab?: string) => void; isOpen: () => boolean
}
interface SoundsApi { play: (n: string) => void; move: (m: { san: string; captured?: string; promotion?: string }, mine?: boolean) => void }
declare global { interface Window { Look: LookApi; Sounds: SoundsApi } }
export const Look = window.Look
export const Sounds = window.Sounds
export const { COLOR, IC, mark, fig } = Look
// A piece picture, in the set and colors the person chose.
export const pieceImg = (t: string) => `background-image:var(--${t})`
