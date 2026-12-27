export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 8

/** Fisher-Yates. Pure: returns a new array, never touches the input. */
export function shuffle(items, rng = Math.random) {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** A player in the pass-and-play game, where a seat index stands in for a uid. */
export function makePlayer(name) {
  return { name: String(name ?? '').slice(0, 14), score: 0 }
}

/** Leaderboard for the local game: points first, then seat. */
export function standings(players = []) {
  return players
    .map((p, seat) => ({ ...p, seat }))
    .sort((a, b) => b.score - a.score || a.seat - b.seat)
}

/** Everyone tied at the top. A game where nobody matched has no winner. */
export function winners(players = []) {
  if (!players.length) return []
  const top = Math.max(...players.map((p) => p.score))
  if (top <= 0) return []
  return players.filter((p) => p.score === top)
}
