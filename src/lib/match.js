/**
 * The heart of Mind Match: deciding which typed answers are the same answer,
 * and what that is worth.
 *
 * One rule covers everybody, the question's author included:
 *
 *   you score 2 points for every OTHER player who gave the same answer as you
 *
 * Which is why the author of a popular question does well — their answer is
 * in the big group — and why a table that splits two-and-two still pays
 * everybody a little. Nobody is scored against the author; they are scored
 * against the room.
 */

export const POINTS_PER_MATCH = 2

/** The longest an answer may be. Long enough for a film title, short enough to read. */
export const MAX_ANSWER = 40
export const MAX_QUESTION = 120

/**
 * Two answers are the same when they survive normalising to the same string.
 *
 * Case, spacing and punctuation are noise — "Spider-Man", "spiderman" and
 * "SPIDER MAN" are one answer and players should never lose points to a
 * hyphen. Spelling itself is left alone: "spidey" is a different answer from
 * "spiderman", because guessing what somebody meant is how you end up merging
 * two answers the table meant to keep apart.
 */
export function normalise(text) {
  return String(text ?? '')
    .trim()
    .toLowerCase()
    .replace(/^(?:the|a|an)\s+/, '')
    .replace(/[^a-z0-9]+/g, '')
}

/** Is there anything here to score? A blank answer joins no group. */
export function isAnswered(text) {
  return normalise(text).length > 0
}

/** Trim a typed answer to what we are willing to store. */
export function cleanAnswer(text) {
  return String(text ?? '').trim().replace(/\s+/g, ' ').slice(0, MAX_ANSWER)
}

export function cleanQuestion(text) {
  return String(text ?? '').trim().replace(/\s+/g, ' ').slice(0, MAX_QUESTION)
}

/**
 * Gather the answers into groups that mean the same thing.
 *
 * `answers` is the room's map of uid to { text }. Returns the biggest group
 * first, so the reveal can read top-down. The label shown for a group is the
 * spelling the question's author used when they are in it, and otherwise the
 * first one typed — so the table sees "Spider-Man", not "spiderman".
 */
export function groupAnswers(answers = {}, { order = [], creatorUid = null } = {}) {
  const seats = new Map(order.map((uid, i) => [uid, i]))
  const seatOf = (uid) => (seats.has(uid) ? seats.get(uid) : Number.MAX_SAFE_INTEGER)

  const groups = new Map()
  for (const [uid, a] of Object.entries(answers)) {
    const text = cleanAnswer(a?.text)
    if (!isAnswered(text)) continue
    const key = normalise(text)
    const g = groups.get(key) ?? { key, uids: [], texts: {} }
    g.uids.push(uid)
    g.texts[uid] = text
    groups.set(key, g)
  }

  return [...groups.values()]
    .map((g) => {
      const uids = [...g.uids].sort((a, b) => seatOf(a) - seatOf(b))
      // The author's spelling labels the group when they are in it, so the
      // table reads "Spider-Man" rather than whichever variant came first.
      const labelUid = uids.includes(creatorUid) ? creatorUid : uids[0]
      return {
        key: g.key,
        label: g.texts[labelUid],
        uids,
        size: uids.length,
        withCreator: creatorUid ? uids.includes(creatorUid) : false,
      }
    })
    .sort(
      (a, b) =>
        b.size - a.size ||
        Number(b.withCreator) - Number(a.withCreator) ||
        seatOf(a.uids[0]) - seatOf(b.uids[0]),
    )
}

/**
 * What each player earned this round: 2 points per other player who landed on
 * the same answer. Everyone in `order` gets an entry, so a player who never
 * answered is recorded as a real zero rather than going missing.
 */
export function scoreRound(answers = {}, { order = [], creatorUid = null } = {}) {
  const scores = {}
  for (const uid of order) scores[uid] = 0
  for (const g of groupAnswers(answers, { order, creatorUid })) {
    for (const uid of g.uids) scores[uid] = (g.size - 1) * POINTS_PER_MATCH
  }
  return scores
}

/** Who writes the question in this round. Rotates, so everybody gets a go. */
export function creatorFor(order = [], roundNo = 1) {
  if (!order.length) return null
  return order[(Math.max(1, roundNo) - 1) % order.length]
}

/** Everyone still in the room who owes an answer. */
export function missingAnswers(room) {
  const answers = room?.round?.answers ?? {}
  return (room?.order ?? []).filter((uid) => !isAnswered(answers[uid]?.text))
}

export function answeredCount(room) {
  const answers = room?.round?.answers ?? {}
  return (room?.order ?? []).filter((uid) => isAnswered(answers[uid]?.text)).length
}

export function everyoneAnswered(room) {
  return (room?.order ?? []).length > 0 && missingAnswers(room).length === 0
}
