import type { MoveClass } from './classify'

// Display order for the SummaryCard classification table, matching a live chess.com Game
// Review (2026-07-08 checkpoint, game 171190174548). Forced is our own proprietary class
// (no chess.com equivalent): it comes last and only shows in the expanded table, so that the rows
// add up to all moves.
export const CLASS_DISPLAY_ORDER: MoveClass[] = [
  'Brilliant', 'Great', 'Book', 'Best', 'Excellent', 'Good', 'Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Forced',
]

export const CLASS_ICON: Record<MoveClass, string> = {
  Book:        'marks/book_128x.svg',
  Brilliant:   'marks/brilliant_128x.svg',
  Great:       'marks/great_find_128x.svg',
  Best:        'marks/best_128x.svg',
  Excellent:   'marks/excellent_128x.svg',
  Good:        'marks/good_128x.svg',
  Inaccuracy:  'marks/inaccuracy_128x.svg',
  Mistake:     'marks/mistake_128x.svg',
  Blunder:     'marks/blunder_128x.svg',
  Miss:        'marks/miss.svg',
  Forced:      'marks/forced_128x.svg',
}
