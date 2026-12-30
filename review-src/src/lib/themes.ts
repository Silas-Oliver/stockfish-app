// Board and piece themes, bundled locally under public/. Board theme and piece theme are two
// independent axes, exactly like chess.com's appearance settings.

export interface BoardTheme {
  id: string
  label: string
  /** Background image URL for the board (public path). */
  url: string
}

export interface PieceTheme {
  id: string
  label: string
  /** Directory (public path) holding the 12 piece PNGs, e.g. `${basePath}/wp.png`. */
  basePath: string
}

// The 12 react-chessboard piece keys. Files on disk are lowercase (wP -> wp.png).
export const PIECE_KEYS = ['wP', 'wN', 'wB', 'wR', 'wQ', 'wK', 'bP', 'bN', 'bB', 'bR', 'bQ', 'bK'] as const
export type PieceKey = (typeof PIECE_KEYS)[number]

// Turn a folder id into a display label: '3d_wood' -> '3D Wood', '8_bit' -> '8 Bit',
// 'icy_sea' -> 'Icy Sea'.
export function prettify(id: string): string {
  return id
    .split('_')
    .map((part) => {
      const dim = part.match(/^(\d+)d$/i)
      if (dim) return `${dim[1]}D`
      return part.charAt(0).toUpperCase() + part.slice(1)
    })
    .join(' ')
}

// Map each react-chessboard piece key to its PNG url under `basePath`.
export function pieceImageMap(basePath: string): Record<PieceKey, string> {
  const out = {} as Record<PieceKey, string>
  for (const key of PIECE_KEYS) {
    out[key] = `${basePath}/${key.toLowerCase()}.svg`
  }
  return out
}

export const DEFAULT_BOARD_ID = 'standard'
export const DEFAULT_PIECE_ID = 'standard'

// File names under public/boards and folder names under public/pieces.
const BOARD_IDS = ['standard', 'walnut', 'blue', 'plum', 'sand', 'stone', 'rose', 'teal', 'night']
const PIECE_IDS = ['standard', 'ivory', 'slate', 'forest']

export const BOARD_THEMES: BoardTheme[] = BOARD_IDS.map(id => ({ id, label: prettify(id), url: `boards/${id}.svg` }))
export const PIECE_THEMES: PieceTheme[] = PIECE_IDS.map(id => ({ id, label: prettify(id), basePath: `pieces/${id}` }))

export function boardThemeById(id: string): BoardTheme {
  return BOARD_THEMES.find((t) => t.id === id) ?? BOARD_THEMES[0]
}

export function pieceThemeById(id: string): PieceTheme {
  return PIECE_THEMES.find((t) => t.id === id) ?? PIECE_THEMES[0]
}
