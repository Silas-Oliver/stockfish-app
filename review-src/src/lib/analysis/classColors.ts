import type { MoveClass } from './classify'

// Per-classification colors as bare "r, g, b" triples so callers can compose their own alpha
// (square-highlight tints, graph dots, legend swatches). Verified 2026-07-04 against a live
// chess.com Game Review (DevTools computed styles). Book is a neutral last-move tint, not a
// real classification color; Forced is our own proprietary class with no chess.com equivalent.
export const CLASS_COLOR: Record<MoveClass, string> = {
  Brilliant:  '38, 181, 162',
  Great:      '91, 141, 184',
  Best:       '127, 176, 74',   // var(--color-cc-green)
  Excellent:  '151, 187, 77',
  Good:       '143, 171, 134',
  Book:       '168, 136, 101',
  Inaccuracy: '238, 188, 69',
  Mistake:    '232, 138, 46',
  Blunder:    '201, 51, 48',
  Miss:       '233, 103, 90',
  Forced:     '128, 128, 128',
}

// Convenience wrapper: `classColor('Blunder')` → "rgb(250, 65, 45)",
// `classColor('Blunder', 0.55)` → "rgba(250, 65, 45, 0.55)".
export function classColor(cls: MoveClass, alpha = 1): string {
  return alpha === 1 ? `rgb(${CLASS_COLOR[cls]})` : `rgba(${CLASS_COLOR[cls]}, ${alpha})`
}

// Text color for a classification label/SAN (move list, tally counts). Identical to classColor
// except Book: CLASS_COLOR.Book is the yellow last-move square tint, while chess.com prints book
// moves and the Book count in the tan of the book icon (measured rgb(168, 136, 101)).
export function classTextColor(cls: MoveClass): string {
  return cls === 'Book' ? 'rgb(168, 136, 101)' : classColor(cls)
}
