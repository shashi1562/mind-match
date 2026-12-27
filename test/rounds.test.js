import { describe, it, expect } from 'vitest'
import {
  RoomError,
  advanceRound,
  authorUid,
  closeRound,
  isRoundExpired,
  kickPlayer,
  matchStandings,
  openRound,
  startRoom,
  submitAnswer,
  submitQuestion,
  winners,
} from '../src/lib/online.js'

const players = {
  a: { name: 'Rahul', joinedAt: 1 },
  b: { name: 'Priya', joinedAt: 2 },
  c: { name: 'Meera', joinedAt: 3 },
}

function room(over = {}) {
  return {
    code: 'ABC123',
    status: 'lobby',
    hostId: 'a',
    settings: { rounds: 3, answerSeconds: 0 },
    roundNo: 1,
    totals: {},
    scores: {},
    players,
    order: ['a', 'b', 'c'],
    round: { creatorUid: null, question: '', answers: {}, openedAt: 0, deadline: null },
    history: [],
    ...over,
  }
}

const ask = (r, by = 'a') =>
  submitQuestion(r, { by, question: 'Name a superhero.', answer: 'Spider-Man', at: 10 })

describe('starting', () => {
  it('opens round one with the first seat writing', () => {
    const r = startRoom(room())
    expect(r.status).toBe('writing')
    expect(r.roundNo).toBe(1)
    expect(authorUid(r)).toBe('a')
  })

  it('refuses a table of two', () => {
    expect(() => startRoom(room({ order: ['a', 'b'] }))).toThrow(RoomError)
  })

  it('clears totals from a previous game', () => {
    expect(startRoom(room({ totals: { a: 99 } })).totals).toEqual({})
  })
})

describe('writing the question', () => {
  const writing = startRoom(room())

  it('puts the question up and banks the author answer', () => {
    const r = ask(writing)
    expect(r.status).toBe('answering')
    expect(r.round.question).toBe('Name a superhero.')
    expect(r.round.answers.a.text).toBe('Spider-Man')
  })

  it('lets nobody else write it', () => {
    expect(() => ask(writing, 'b')).toThrow(/Someone else is writing/)
  })

  it('needs both a question and an answer', () => {
    expect(() => submitQuestion(writing, { by: 'a', question: '', answer: 'x' })).toThrow(
      /Type a question/,
    )
    expect(() => submitQuestion(writing, { by: 'a', question: 'Q?', answer: '  ' })).toThrow(
      /Type your own answer/,
    )
  })

  it('holds the author to the same one-or-two-word rule', () => {
    expect(() =>
      submitQuestion(writing, { by: 'a', question: 'Q?', answer: 'a very long answer' }),
    ).toThrow(/One or two words only/)
    expect(submitQuestion(writing, { by: 'a', question: 'Q?', answer: 'water bottle' }).status).toBe(
      'answering',
    )
  })

  it('cannot be submitted twice', () => {
    expect(() => ask(ask(writing))).toThrow(/already out/)
  })

  it('sets a deadline only when the timer is on', () => {
    expect(ask(writing).round.deadline).toBe(null)
    const timed = startRoom(room({ settings: { rounds: 3, answerSeconds: 45 } }))
    expect(ask(timed).round.deadline).toBe(10 + 45000)
  })
})

describe('answering', () => {
  const open = ask(startRoom(room()))

  it('records an answer', () => {
    const r = submitAnswer(open, { by: 'b', text: 'Hulk', at: 20 })
    expect(r.round.answers.b.text).toBe('Hulk')
    expect(r.status).toBe('answering')
  })

  it('refuses a second answer from the same player', () => {
    const r = submitAnswer(open, { by: 'b', text: 'Hulk' })
    expect(() => submitAnswer(r, { by: 'b', text: 'Batman' })).toThrow(/already answered/)
  })

  it('refuses the author a second answer', () => {
    expect(() => submitAnswer(open, { by: 'a', text: 'Batman' })).toThrow(/already answered/)
  })

  it('refuses a blank', () => {
    expect(() => submitAnswer(open, { by: 'b', text: '   ' })).toThrow(/Type an answer/)
  })

  it('refuses more than two words', () => {
    expect(() => submitAnswer(open, { by: 'b', text: 'a big red bus' })).toThrow(
      /One or two words only/,
    )
    expect(submitAnswer(open, { by: 'b', text: 'red bus' }).round.answers.b.text).toBe('red bus')
  })

  it('refuses somebody who is not in the room', () => {
    expect(() => submitAnswer(open, { by: 'z', text: 'x' })).toThrow(/not in this room/)
  })

  it('closes itself when the last answer lands', () => {
    const r = submitAnswer(submitAnswer(open, { by: 'b', text: 'Hulk' }), {
      by: 'c',
      text: 'Spiderman',
    })
    expect(r.status).toBe('reveal')
  })
})

describe('closing a round', () => {
  // u0 asks and answers Spider-Man. b walks into it, c dodges.
  const played = submitAnswer(
    submitAnswer(ask(startRoom(room())), { by: 'b', text: 'spiderman' }),
    { by: 'c', text: 'Hulk' },
  )

  it('pays the author for asking and for the one they caught', () => {
    expect(played.scores.a).toBe(2)
  })

  it('pays nothing to the player who said the same thing', () => {
    expect(played.scores.b).toBe(0)
  })

  it('pays 1 to the player who said something else', () => {
    expect(played.scores.c).toBe(1)
  })

  it('moves the totals on', () => {
    expect(played.totals).toEqual({ a: 2, b: 0, c: 1 })
  })

  it('adds the totals up across rounds', () => {
    const second = closeRound({ ...played, status: 'answering', totals: played.totals })
    expect(second.totals.a).toBe(4)
  })

  it('writes the round into the history with a row per player', () => {
    const [entry] = played.history
    expect(entry.question).toBe('Name a superhero.')
    expect(entry.creatorName).toBe('Rahul')
    expect(entry.answer).toBe('Spider-Man')
    expect(entry.caught).toBe(1)
    expect(entry.rows.map((r) => [r.name, r.points])).toEqual([
      ['Rahul', 2],
      ['Priya', 0],
      ['Meera', 1],
    ])
    expect(entry.rows[1].caught).toBe(true)
    expect(entry.rows[2].caught).toBe(false)
  })

  it('still records the groups, for the fun of seeing them', () => {
    const [entry] = played.history
    expect(entry.groups[0]).toMatchObject({ label: 'Spider-Man', size: 2, withCreator: true })
  })

  it('pays the author the asking point even when nobody answers', () => {
    const r = closeRound(ask(startRoom(room())))
    expect(r.history[0].missed).toBe(2)
    expect(r.history[0].caught).toBe(0)
    expect(r.scores).toEqual({ a: 1, b: 0, c: 0 })
  })

  it('finishes the game on the last round rather than revealing', () => {
    const last = closeRound({ ...ask(startRoom(room())), roundNo: 3 })
    expect(last.status).toBe('done')
  })
})

describe('moving on', () => {
  const revealed = submitAnswer(
    submitAnswer(ask(startRoom(room())), { by: 'b', text: 'x' }),
    { by: 'c', text: 'y' },
  )

  it('hands the question to the next seat', () => {
    const next = advanceRound(revealed)
    expect(next.status).toBe('writing')
    expect(next.roundNo).toBe(2)
    expect(authorUid(next)).toBe('b')
  })

  it('carries the totals and wipes the round', () => {
    const next = advanceRound(revealed)
    expect(next.totals).toEqual(revealed.totals)
    expect(next.round.answers).toEqual({})
    expect(next.scores).toEqual({})
  })

  it('will not skip ahead mid-round', () => {
    expect(() => advanceRound(ask(startRoom(room())))).toThrow(/still running/)
  })
})

describe('the clock', () => {
  it('expires only while answers are open', () => {
    const r = ask(startRoom(room({ settings: { rounds: 3, answerSeconds: 30 } })))
    expect(isRoundExpired(r, 10 + 29000)).toBe(false)
    expect(isRoundExpired(r, 10 + 31000)).toBe(true)
    expect(isRoundExpired({ ...r, status: 'reveal' }, 10 + 31000)).toBe(false)
  })

  it('never expires with the timer off', () => {
    expect(isRoundExpired(ask(startRoom(room())), 1e15)).toBe(false)
  })
})

describe('a player leaving', () => {
  // Four seats, so removing one still leaves a playable table.
  const four = () =>
    room({
      players: { ...players, d: { name: 'Arjun', joinedAt: 4 } },
      order: ['a', 'b', 'c', 'd'],
    })
  const open = () => ask(startRoom(four()))

  it('re-opens the round when the author goes, with the next seat writing', () => {
    // Host 'd' so the author is somebody the host is allowed to remove.
    const hosted = { ...open(), hostId: 'd' }
    const r = kickPlayer(hosted, { by: 'd', uid: 'a', at: 5 })
    expect(r.status).toBe('writing')
    expect(r.order).toEqual(['b', 'c', 'd'])
    expect(authorUid(r)).toBe('b')
    expect(r.round.answers).toEqual({})
  })

  it('leaves the round running when a non-author goes mid-answer', () => {
    const r = kickPlayer(submitAnswer(open(), { by: 'b', text: 'x' }), { by: 'a', uid: 'd' })
    expect(r.status).toBe('answering')
  })

  it('takes their answer and their points with them', () => {
    const r = kickPlayer(submitAnswer(open(), { by: 'b', text: 'x' }), {
      by: 'a',
      uid: 'b',
    })
    expect(r.round.answers.b).toBeUndefined()
    expect(r.totals.b).toBeUndefined()
    expect(r.players.b).toBeUndefined()
  })

  it('closes the round when the last outstanding answer leaves', () => {
    const waiting = submitAnswer(submitAnswer(open(), { by: 'b', text: 'x' }), {
      by: 'c',
      text: 'y',
    })
    expect(waiting.status).toBe('answering')
    expect(kickPlayer(waiting, { by: 'a', uid: 'd' }).status).toBe('reveal')
  })

  it('ends the game when too few are left', () => {
    const r = kickPlayer(ask(startRoom(room())), { by: 'a', uid: 'c' })
    expect(r.order).toHaveLength(2)
    expect(r.status).toBe('done')
  })

  it('lets only the host remove somebody', () => {
    expect(() => kickPlayer(startRoom(four()), { by: 'b', uid: 'c' })).toThrow(/Only the host/)
  })

  it('will not let the host remove themselves', () => {
    expect(() => kickPlayer(startRoom(four()), { by: 'a', uid: 'a' })).toThrow(/cannot remove yourself/)
  })
})

describe('the table', () => {
  it('sorts by total, best first', () => {
    const r = room({ totals: { a: 4, b: 10, c: 6 }, status: 'done' })
    expect(matchStandings(r).map((p) => p.name)).toEqual(['Priya', 'Meera', 'Rahul'])
  })

  it('gives every tied leader the win', () => {
    expect(winners(room({ totals: { a: 8, b: 8, c: 2 } })).map((p) => p.uid)).toEqual(['a', 'b'])
  })

  it('has no winner when nobody ever matched', () => {
    expect(winners(room({ totals: { a: 0, b: 0, c: 0 } }))).toEqual([])
  })
})
