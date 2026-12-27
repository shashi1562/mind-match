import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  advanceRound,
  closeRound,
  matchStandings,
  startRoom,
  submitAnswer,
  submitQuestion,
  winners,
} from '../src/lib/online.js'
import { createMockTransport } from '../src/lib/mockTransport.js'

const NAMES = ['Rahul', 'Priya', 'Meera', 'Arjun']

function table() {
  const players = {}
  NAMES.forEach((name, i) => (players[`u${i}`] = { name, joinedAt: i + 1, online: true }))
  return {
    code: 'ABC123',
    status: 'lobby',
    hostId: 'u0',
    settings: { rounds: 4, answerSeconds: 0 },
    roundNo: 1,
    totals: {},
    scores: {},
    players,
    order: ['u0', 'u1', 'u2', 'u3'],
    round: { creatorUid: null, question: '', answers: {}, openedAt: 0, deadline: null },
    history: [],
  }
}

/** Play one round: the author asks, then each answer in turn. */
function playRound(room, question, answers) {
  const author = room.round.creatorUid
  let next = submitQuestion(room, { by: author, question, answer: answers[author], at: 1 })
  for (const [uid, text] of Object.entries(answers)) {
    if (uid === author) continue
    next = submitAnswer(next, { by: uid, text, at: 2 })
  }
  return next
}

describe('a whole game', () => {
  it('rotates the author, carries the score and finishes on the last round', () => {
    // Round 1 — u0 asks Spider-Man. Two walk into it, one dodges.
    let r = startRoom(table())
    expect(r.round.creatorUid).toBe('u0')
    r = playRound(r, 'Name a superhero.', {
      u0: 'Spider-Man',
      u1: 'spiderman',
      u2: 'SPIDER MAN',
      u3: 'Hulk',
    })
    expect(r.status).toBe('reveal')
    // u0: 1 for asking + 2 caught. The caught get nothing, the dodger gets 1.
    expect(r.scores).toEqual({ u0: 3, u1: 0, u2: 0, u3: 1 })

    // Round 2 — the question passes to u1, who catches only u0.
    r = advanceRound(r)
    expect(r.round.creatorUid).toBe('u1')
    r = playRound(r, 'Name a colour.', { u1: 'Blue', u0: 'blue', u2: 'Red', u3: 'red' })
    expect(r.scores).toEqual({ u0: 0, u1: 2, u2: 1, u3: 1 })
    expect(r.totals).toEqual({ u0: 3, u1: 2, u2: 1, u3: 2 })

    // Round 3 — u2 asks and catches nobody, so everybody scores 1.
    r = advanceRound(r)
    expect(r.round.creatorUid).toBe('u2')
    r = playRound(r, 'Name a number.', { u2: 'one', u0: 'two', u1: 'three', u3: 'four' })
    expect(r.scores).toEqual({ u0: 1, u1: 1, u2: 1, u3: 1 })

    // Round 4 — the last. u3 asks and catches the whole table.
    r = advanceRound(r)
    expect(r.round.creatorUid).toBe('u3')
    r = playRound(r, 'Name a pet.', { u3: 'Dog', u0: 'dog', u1: 'a dog', u2: 'DOG' })
    expect(r.scores).toEqual({ u0: 0, u1: 0, u2: 0, u3: 4 })
    expect(r.status).toBe('done')
    expect(r.totals).toEqual({ u0: 4, u1: 3, u2: 2, u3: 7 })

    expect(r.history).toHaveLength(4)
    expect(matchStandings(r).map((p) => p.name)).toEqual(['Arjun', 'Rahul', 'Priya', 'Meera'])
    expect(winners(r).map((w) => w.uid)).toEqual(['u3'])
  })

  it('comes back round to the first player when there are more rounds than seats', () => {
    let r = startRoom({ ...table(), settings: { rounds: 6, answerSeconds: 0 } })
    const authors = []
    for (let i = 0; i < 6; i++) {
      authors.push(r.round.creatorUid)
      r = playRound(r, `Q${i}`, Object.fromEntries(r.order.map((u) => [u, `a${u}`])))
      if (r.status === 'reveal') r = advanceRound(r)
    }
    expect(authors).toEqual(['u0', 'u1', 'u2', 'u3', 'u0', 'u1'])
    expect(r.status).toBe('done')
  })

  it('pays only the asking point when nobody answers', () => {
    const asked = submitQuestion(startRoom(table()), {
      by: 'u0',
      question: 'Q?',
      answer: 'only me',
      at: 1,
    })
    const r = closeRound(asked, { at: 9 })
    expect(r.scores).toEqual({ u0: 1, u1: 0, u2: 0, u3: 0 })
    expect(r.history[0].missed).toBe(3)
    expect(r.history[0].caught).toBe(0)
  })
})

describe('the demo table', () => {
  afterEach(() => vi.useRealTimers())

  it('plays itself from the lobby to a scored round', async () => {
    vi.useFakeTimers()
    const t = createMockTransport({ myName: 'You', botCount: 3, think: 10 })

    let room = null
    t.subscribe((r) => (room = r))
    expect(room.order).toHaveLength(4)

    await t.start()
    expect(room.status).toBe('writing')
    // Seat one is ours, so we write the first question.
    expect(t.authorUid).toBe('me')

    await t.submitQuestion('Name a superhero.', 'Spider-Man')
    expect(room.status).toBe('answering')
    expect(t.answeredCount()).toBe(1)

    // The bots answer on their own, and the round settles itself.
    await vi.advanceTimersByTimeAsync(4000)
    expect(room.status).toBe('reveal')
    expect(t.everyoneAnswered()).toBe(true)

    // However the bots fell, the author always has at least the asking point
    // and nobody can go negative.
    expect(Object.keys(room.totals)).toHaveLength(4)
    expect(room.totals.me).toBeGreaterThanOrEqual(1)
    expect(Object.values(room.totals).every((n) => n >= 0)).toBe(true)
    expect(room.history).toHaveLength(1)
    expect(room.history[0].question).toBe('Name a superhero.')

    t.destroy()
  })

  it('hands the next round to a bot, which writes its own question', async () => {
    vi.useFakeTimers()
    const t = createMockTransport({ myName: 'You', botCount: 3, think: 10 })
    let room = null
    t.subscribe((r) => (room = r))

    await t.start()
    await t.submitQuestion('Q one?', 'alpha')
    await vi.advanceTimersByTimeAsync(4000)

    await t.nextRound()
    expect(room.status).toBe('writing')
    expect(t.authorUid).not.toBe('me')

    await vi.advanceTimersByTimeAsync(200)
    expect(room.status).toBe('answering')
    expect(room.round.question).toBeTruthy()

    // We are the only one left to answer.
    await t.submitAnswer('whatever')
    await vi.advanceTimersByTimeAsync(4000)
    expect(room.status).toBe('reveal')
    expect(room.roundNo).toBe(2)

    t.destroy()
  })
})
