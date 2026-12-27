/**
 * The heart of Mind Match: deciding which typed answers are the same answer,
 * and what that is worth.
 *
 * The author of the question is playing a different game from everybody else.
 * They are trying to be guessed; the room is trying not to guess them.
 *
 *   the author      1 point for asking, plus 1 for every player they caught
 *   caught by them  0 — they said what the author said
 *   got away        1 point for saying anything else
 *
 * So a question everybody sees coming is a windfall for the author and worth
 * nothing to the room, and a question nobody can read pays the room instead.
 * A good question sits between the two.
 */

export const POINTS = { ASK: 1, CAUGHT: 1, GOT_AWAY: 1 }

/** The longest an answer may be, and the most words it may have. */
export const MAX_ANSWER = 40
export const MAX_WORDS = 2
export const MAX_QUESTION = 120

/**
 * Two answers are the same when they survive normalising to the same string.
 *
 * Case, spacing and punctuation are noise — "Spider-Man", "spiderman" and
 * "SPIDER MAN" are one answer and nobody should be caught, or get away, on a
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

/** Is there anything here to score? A blank answer is not an answer. */
export function isAnswered(text) {
  return normalise(text).length > 0
}

/** Trim a typed answer to what we are willing to store. */
export function cleanAnswer(text) {
  return String(text ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, MAX_ANSWER)
}

export function cleanQuestion(text) {
  return String(text ?? '').trim().replace(/\s+/g, ' ').slice(0, MAX_QUESTION)
}

/** Words in a typed answer. "Spider-Man" is one; "spider man" is two. */
export function wordCount(text) {
  return cleanAnswer(text).split(' ').filter(Boolean).length
}

/**
 * Why this answer cannot be accepted, or null if it can. One message, used by
 * the reducer, both stores and both transports, so the player is told the
 * same thing wherever the answer was typed.
 */
export function answerProblem(text) {
  if (!isAnswered(text)) return 'Type an answer first.'
  if (wordCount(text) > MAX_WORDS) return `One or two words only — that's ${wordCount(text)}.`
  return null
}

export function isValidAnswer(text) {
  return answerProblem(text) === null
}

/**
 * Gather the answers into groups that mean the same thing, biggest first.
 * Used for the reveal, where seeing three people land on "cup" together is
 * most of the fun even though it is not what pays them.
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
        Number(b.withCreator) - Number(a.withCreator) ||
        b.size - a.size ||
        seatOf(a.uids[0]) - seatOf(b.uids[0]),
    )
}

/** What the author put down, normalised, or '' if they somehow never did. */
export function authorKey(answers = {}, creatorUid = null) {
  return creatorUid ? normalise(answers[creatorUid]?.text) : ''
}

/** Did this player land on the author's answer? */
export function caughtBy(answers = {}, uid, creatorUid) {
  const key = authorKey(answers, creatorUid)
  if (!key || uid === creatorUid) return false
  return normalise(answers[uid]?.text) === key
}

/**
 * What each player earned this round. Everyone in `order` gets an entry, so a
 * player who never answered is recorded as a real zero rather than going
 * missing — they did not get away with anything, they just were not there.
 */
export function scoreRound(answers = {}, { order = [], creatorUid = null } = {}) {
  const scores = {}
  for (const uid of order) scores[uid] = 0
  const key = authorKey(answers, creatorUid)

  for (const uid of order) {
    if (uid === creatorUid) continue
    if (!isAnswered(answers[uid]?.text)) continue
    if (key && normalise(answers[uid].text) === key) {
      // Caught. They score nothing, and the author scores off them.
      scores[creatorUid] = (scores[creatorUid] ?? 0) + POINTS.CAUGHT
    } else {
      scores[uid] = POINTS.GOT_AWAY
    }
  }

  // The point for asking stands whether or not anybody was caught.
  if (creatorUid && order.includes(creatorUid)) {
    scores[creatorUid] = (scores[creatorUid] ?? 0) + POINTS.ASK
  }
  return scores
}

/**
 * Row per player for the reveal: what they said and what it paid them.
 * Points are per player now, not per group, so the reveal has to be a list of
 * people rather than a list of answers.
 */
export function roundBreakdown(answers = {}, { order = [], creatorUid = null, players = {} } = {}) {
  const scores = scoreRound(answers, { order, creatorUid })
  return order.map((uid) => ({
    uid,
    name: players[uid]?.name ?? '',
    answer: cleanAnswer(answers[uid]?.text),
    answered: isAnswered(answers[uid]?.text),
    isAuthor: uid === creatorUid,
    caught: caughtBy(answers, uid, creatorUid),
    points: scores[uid] ?? 0,
  }))
}

/** How many of the room the author caught. */
export function caughtCount(answers = {}, { order = [], creatorUid = null } = {}) {
  return order.filter((uid) => caughtBy(answers, uid, creatorUid)).length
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
