// Brilliancy opens the review in a frame over itself (?embed=1) and hands the game over in
// sessionStorage. On its own (a shared link) the page works like the original.
export const EMBEDDED =
  typeof window !== 'undefined' && window.parent !== window && new URLSearchParams(window.location.search).has('embed')

export function handedOverPgn(): string | null {
  if (!EMBEDDED) return null
  try {
    return sessionStorage.getItem('review.pgn')
  } catch {
    return null
  }
}

export function closeEmbedded(): void {
  window.parent.postMessage('review-close', window.location.origin)
}
