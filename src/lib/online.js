/**
 * The Mind Match room reducer.
 *
 * A round has three beats:
 *
 *   writing    one player — the author, rotating by seat — types a question
 *              and their own answer to it. Nobody else sees either yet.
 *   answering  the question goes up on every panel. Everyone else types an
 *              answer, blind, trying NOT to land on what the author wrote.
 *   reveal     answers are shown, points are paid, totals move.
 *
 * Every function here is pure: it takes a room snapshot and returns the next
 * one, so the Firebase adapter can run it inside a transaction and two
 * players submitting at the same instant cannot corrupt a round.
 */
import {
  answerProblem,
  caughtCount,
  cleanAnswer,
  cleanQuestion,
  creatorFor,
  everyoneAnswered,
  isAnswered,
  groupAnswers,
  roundBreakdown,
  scoreRound,
} from './match.js'

export const DEFAULT_ROUNDS = 5
export const ROUND_CHOICES = [3, 5, 8, 10]
export const ANSWER_SECONDS = [0, 30, 45, 60, 90]
export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 8
export class RoomError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}
/** When answers are due, or null when the host has the timer switched off. */
export function deadlineFrom(room, now = Date.now()) {
  const secs = room?.settings?.answerSeconds ?? 0
  return secs > 0 ? (now || Date.now()) + secs * 1000 : null
}
/** Have the answers run out of time? */
export function isRoundExpired(room, now = Date.now()) {
  const d = room?.round?.deadline
  return Boolean(d) && now > d && room?.status === 'answering'
}
export function blankRound(creatorUid) {
  return { creatorUid: creatorUid ?? null, question: '', answers: {}, openedAt: 0, deadline: null }
}
/** Who is writing right now. */
export function authorUid(room) {
  return room?.round?.creatorUid ?? creatorFor(room?.order ?? [], room?.roundNo ?? 1)
}
export function isAuthor(room, uid) {
  return Boolean(uid) && authorUid(room) === uid
}
/** My answer this round, if I have given one. */
export function myAnswer(room, uid) {
  return room?.round?.answers?.[uid]?.text ?? ''
}
export function hasAnswered(room, uid) {
  return isAnswered(myAnswer(room, uid))
}
/**
 * Open a round. The author is worked out from the seat rotation, so round 1
 * is the first player, round 2 the second, and a table of 8 playing 10 rounds
 * simply comes back round to the start.
 */
export function openRound(room, { roundNo = 1, at = 0 } = {}) {
  const order = room?.order ?? []
  if (order.length < MIN_PLAYERS) {
    throw new RoomError('too-few', `You need at least ${MIN_PLAYERS} players.`)
  }
  return {
    ...room,
    status: 'writing',
    roundNo,
    totals: room?.totals ?? {},
    scores: {},
    round: { ...blankRound(creatorFor(order, roundNo)), openedAt: at },
  }
}
/** Opening the game is just opening round one with the totals cleared. */
export function startRoom(room, { at = 0 } = {}) {
  return openRound({ ...room, totals: {}, history: [] }, { roundNo: 1, at })
}
/**
 * The author commits a question and their answer together, in one write. They
 * are committed together on purpose: an author who could see the room's
 * answers before fixing their own would win every round.
 */
export function submitQuestion(room, { by, question, answer, at = 0 }) {
  if (room?.status !== 'writing') throw new RoomError('not-writing', 'The question is already out.')
  if (!isAuthor(room, by)) throw new RoomError('not-author', 'Someone else is writing this round.')
  const q = cleanQuestion(question)
  const a = cleanAnswer(answer)
  if (!q) throw new RoomError('empty-question', 'Type a question for the room.')
  // The author's answer is held to exactly the same shape as everybody
  // else's, or they could hide behind a sentence nobody could ever match.
  const problem = answerProblem(a)
  if (problem) {
    throw new RoomError(
      isAnswered(a) ? 'long-answer' : 'empty-answer',
      isAnswered(a) ? problem : 'Type your own answer to it.',
    )
  }
  return {
    ...room,
    status: 'answering',
    round: {
      ...room.round,
      creatorUid: by,
      question: q,
      // The author's answer is an answer like any other, and is scored the
      // same way. It simply arrives before the question goes up.
      answers: { [by]: { text: a, at } },
      openedAt: at,
      deadline: deadlineFrom(room, at),
    },
  }
}
/**
 * One player's answer. The round closes itself the moment the last one lands,
 * so nobody has to press anything to move the game on.
 */
export function submitAnswer(room, { by, text, at = 0 }, { autoClose = true } = {}) {
  if (room?.status !== 'answering') throw new RoomError('not-answering', 'No question is open.')
  if (!(room.order ?? []).includes(by)) throw new RoomError('not-playing', 'You are not in this room.')
  if (hasAnswered(room, by)) throw new RoomError('already-answered', 'You have already answered.')
  const a = cleanAnswer(text)
  const problem = answerProblem(a)
  if (problem) throw new RoomError(isAnswered(a) ? 'long-answer' : 'empty-answer', problem)
  const next = {
    ...room,
    round: { ...room.round, answers: { ...(room.round?.answers ?? {}), [by]: { text: a, at } } },
  }
  return autoClose && everyoneAnswered(next) ? closeRound(next, { at }) : next
}
/**
 * Work out the groups, pay everybody, and move the totals on.
 *
 * Called when the last answer lands, when the clock runs out, or when the
 * host calls time on a straggler. A player who never answered scores zero.
 */
export function closeRound(room, { at = 0 } = {}) {
  const order = room?.order ?? []
  const creatorUid = authorUid(room)
  const answers = room?.round?.answers ?? {}
  const scores = scoreRound(answers, { order, creatorUid })
  const totals = { ...(room?.totals ?? {}) }
  for (const uid of order) totals[uid] = (totals[uid] ?? 0) + (scores[uid] ?? 0)
  // Points are per player now, not per group, so the reveal is a list of
  // people. The groups ride along because seeing three players land on "cup"
  // together is most of the fun, even though it is not what pays them.
  const rows = roundBreakdown(answers, { order, creatorUid, players: room?.players ?? {} })
  const groups = groupAnswers(answers, { order, creatorUid }).map((g) => ({
    label: g.label,
    size: g.size,
    withCreator: g.withCreator,
    names: g.uids.map((uid) => room?.players?.[uid]?.name ?? ''),
  }))
  const entry = {
    roundNo: room?.roundNo ?? 1,
    creatorUid,
    creatorName: room?.players?.[creatorUid]?.name ?? '',
    question: room?.round?.question ?? '',
    answer: answers[creatorUid]?.text ?? '',
    caught: caughtCount(answers, { order, creatorUid }),
    rows,
    groups,
    missed: order.filter((uid) => !isAnswered(answers[uid]?.text)).length,
    at,
  }
  const lastRound = (room?.roundNo ?? 1) >= (room?.settings?.rounds ?? DEFAULT_ROUNDS)
  return {
    ...room,
    status: lastRound ? 'done' : 'reveal',
    scores,
    totals,
    history: [...(room?.history ?? []), entry],
    round: { ...room.round, deadline: null },
  }
}
/** Host moves the table on from the reveal to the next round. */
export function advanceRound(room, { at = 0 } = {}) {
  if (room?.status !== 'reveal') throw new RoomError('not-reveal', 'The round is still running.')
  return openRound(room, { roundNo: (room.roundNo ?? 1) + 1, at })
}
/** Running totals across every round, best first; seat breaks a tie. */
export function matchStandings(room) {
  const totals = room?.totals ?? {}
  const scores = room?.scores ?? {}
  return (room?.order ?? [])
    .map((uid, seat) => ({
      uid,
      seat,
      name: room?.players?.[uid]?.name ?? '',
      total: totals[uid] ?? 0,
      round: scores[uid] ?? 0,
      answer: room?.round?.answers?.[uid]?.text ?? '',
    }))
    .sort((a, b) => b.total - a.total || a.seat - b.seat)
}
/** Everyone tied at the top of a finished game. A goalless game has no winner. */
export function winners(room) {
  const table = matchStandings(room)
  if (!table.length) return []
  const top = table[0].total
  if (top <= 0) return []
  return table.filter((p) => p.total === top)
}
/**
 * The host removes somebody. Their answer and their points go with them, and
 * the round is nudged along so nobody waits on a player who is not there.
 */
export function kickPlayer(room, { by, uid, at = 0 }) {
  if (by !== room?.hostId) throw new RoomError('not-host', 'Only the host can remove a player.')
  if (uid === room?.hostId) throw new RoomError('not-self', 'You cannot remove yourself.')
  if (!room?.players?.[uid]) throw new RoomError('no-player', 'They have already left.')
  const players = { ...room.players }
  delete players[uid]
  const order = (room.order ?? []).filter((u) => u !== uid)
  const totals = { ...(room.totals ?? {}) }
  delete totals[uid]
  const answers = { ...(room.round?.answers ?? {}) }
  delete answers[uid]
  const next = {
    ...room,
    players,
    order,
    totals,
    round: { ...(room.round ?? blankRound(null)), answers },
  }
  if (!['writing', 'answering'].includes(room.status)) return next
  if (order.length < MIN_PLAYERS) return { ...next, status: 'done' }
  // The author walking out mid-question leaves nothing to answer, so the
  // round is re-opened for whoever the rotation lands on now.
  if (room.status === 'writing' || authorUid(room) === uid) {
    return openRound(next, { roundNo: next.roundNo ?? 1, at })
  }
  return everyoneAnswered(next) ? closeRound(next, { at }) : next
}
/** A chat line, trimmed and capped. Null when there is nothing to say. */
export function chatMessage({ uid, name, text, at = 0 }) {
  const body = String(text ?? '').trim()
  if (!body) return null
  return { uid, name: String(name ?? '').slice(0, 14), text: body.slice(0, 200), at }
}
