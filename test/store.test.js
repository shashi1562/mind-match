import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useRoomStore } from '../src/stores/room.js'
import { useGameStore } from '../src/stores/game.js'

describe('the online store', () => {
  let room

  beforeEach(() => {
    setActivePinia(createPinia())
    room = useRoomStore()
    room.me = 'u1'
  })

  const snap = (over = {}) => ({
    code: 'ABC123',
    status: 'answering',
    hostId: 'u0',
    settings: { rounds: 4, answerSeconds: 0 },
    roundNo: 2,
    totals: { u0: 6, u1: 2, u2: 0 },
    scores: {},
    players: {
      u0: { name: 'Rahul', joinedAt: 1 },
      u1: { name: 'Priya', joinedAt: 2 },
      u2: { name: 'Meera', joinedAt: 3 },
    },
    order: ['u0', 'u1', 'u2'],
    round: {
      creatorUid: 'u1',
      question: 'Name a superhero.',
      answered: { u1: true },
      answers: { u1: { text: 'Spider-Man' } },
      deadline: null,
    },
    history: [],
    chat: [],
    ...over,
  })

  it('follows the room from one phase to the next', () => {
    room.onRoom(snap({ status: 'lobby' }))
    expect(room.phase).toBe('lobby')
    room.onRoom(snap({ status: 'writing' }))
    expect(room.phase).toBe('write')
    room.onRoom(snap({ status: 'answering' }))
    expect(room.phase).toBe('answer')
    room.onRoom(snap({ status: 'reveal' }))
    expect(room.phase).toBe('reveal')
    room.onRoom(snap({ status: 'done' }))
    expect(room.phase).toBe('over')
  })

  it('clears the drafts when a new round opens', () => {
    room.questionDraft = 'old'
    room.answerDraft = 'old'
    room.onRoom(snap({ status: 'writing' }))
    expect(room.questionDraft).toBe('')
    expect(room.answerDraft).toBe('')
  })

  it('knows whose round it is', () => {
    room.onRoom(snap())
    expect(room.authorUid).toBe('u1')
    expect(room.authorName).toBe('Priya')
    expect(room.iAmAuthor).toBe(true)
  })

  it('counts answers from the public flags, not the hidden answers', () => {
    room.onRoom(snap({ round: { ...snap().round, answered: { u0: true, u1: true } } }))
    expect(room.answeredCount).toBe(2)
    expect(room.everyoneAnswered).toBe(false)
    expect(room.waitingOn).toEqual(['Meera'])
  })

  it('knows when the room is complete', () => {
    room.onRoom(snap({ round: { ...snap().round, answered: { u0: 1, u1: 1, u2: 1 } } }))
    expect(room.everyoneAnswered).toBe(true)
    expect(room.waitingOn).toEqual([])
  })

  it('reports my own answer back to me', () => {
    room.onRoom(snap())
    expect(room.hasAnswered).toBe(true)
    expect(room.myAnswer).toBe('Spider-Man')
  })

  it('sorts the standings by total', () => {
    room.onRoom(snap())
    expect(room.matchTable.map((p) => p.name)).toEqual(['Rahul', 'Priya', 'Meera'])
  })

  it('counts down only while answers are open', () => {
    vi.useFakeTimers()
    vi.setSystemTime(1000)
    room.now = 1000
    room.onRoom(snap({ round: { ...snap().round, deadline: 31000 } }))
    expect(room.secondsLeft).toBe(30)
    room.onRoom(snap({ status: 'reveal', round: { ...snap().round, deadline: 31000 } }))
    expect(room.secondsLeft).toBe(null)
    vi.useRealTimers()
  })

  it('will not start without enough players', () => {
    room.me = 'u0'
    room.onRoom(snap({ status: 'lobby', order: ['u0', 'u1'] }))
    expect(room.canStart).toBe(false)
    room.onRoom(snap({ status: 'lobby' }))
    expect(room.canStart).toBe(true)
  })

  it('builds the reveal from the history the host wrote', () => {
    const entry = {
      roundNo: 2,
      question: 'Name a superhero.',
      creatorName: 'Priya',
      answer: 'Spider-Man',
      caught: 1,
      rows: [
        { uid: 'u0', name: 'Rahul', answer: 'spiderman', answered: true, isAuthor: false, caught: true, points: 0 },
        { uid: 'u1', name: 'Priya', answer: 'Spider-Man', answered: true, isAuthor: true, caught: false, points: 2 },
        { uid: 'u2', name: 'Meera', answer: 'Hulk', answered: true, isAuthor: false, caught: false, points: 1 },
      ],
      missed: 0,
    }
    room.onRoom(snap({ status: 'reveal', history: [entry], scores: { u1: 2 } }))
    expect(room.breakdown).toHaveLength(3)
    expect(room.authorAnswer).toBe('Spider-Man')
    expect(room.caughtCount).toBe(1)
    expect(room.myRoundScore).toBe(2)
    expect(room.scoring).toBe(false)
  })

  it('warns about a too-long answer as it is typed, not after', () => {
    room.onRoom(snap())
    expect(room.answerDraftProblem).toBe(null) // nothing typed yet
    room.answerDraft = 'bottle'
    expect(room.answerDraftProblem).toBe(null)
    expect(room.answerDraftWords).toBe(1)
    room.answerDraft = 'a big red bus'
    expect(room.answerDraftWords).toBe(4)
    expect(room.answerDraftProblem).toMatch(/One or two words only/)
  })

  it('says it is still scoring until the host writes the round up', () => {
    room.onRoom(snap({ status: 'reveal', history: [] }))
    expect(room.scoring).toBe(true)
  })
})

describe('the pass-and-play store', () => {
  let game

  beforeEach(() => {
    setActivePinia(createPinia())
    game = useGameStore()
    game.names = ['Rahul', 'Priya', 'Meera']
    game.rounds = 3
  })
  afterEach(() => vi.useRealTimers())

  it('will not start with a repeated or missing name', () => {
    game.names = ['Rahul', 'Rahul', 'Meera']
    expect(game.canStart).toBe(false)
    game.names = ['Rahul', '', 'Meera']
    expect(game.canStart).toBe(false)
    game.names = ['Rahul', 'Priya', 'Meera']
    expect(game.canStart).toBe(true)
  })

  it('hands the device to the author first', () => {
    game.start()
    expect(game.phase).toBe('handoff')
    expect(game.holderName).toBe('Rahul')
    expect(game.authorSeat).toBe(0)
  })

  it('walks the phone around the table and settles the round', () => {
    game.start()
    game.takeDevice()
    expect(game.phase).toBe('write')

    game.questionDraft = 'Name a superhero.'
    game.authorAnswerDraft = 'Spider-Man'
    game.submitQuestion()
    // Straight to the next player's handoff card.
    expect(game.phase).toBe('handoff')
    expect(game.holderName).toBe('Priya')

    game.takeDevice()
    expect(game.phase).toBe('answer')
    game.answerDraft = 'spiderman'
    game.submitAnswer()
    expect(game.holderName).toBe('Meera')

    game.takeDevice()
    game.answerDraft = 'Hulk'
    game.submitAnswer()

    expect(game.phase).toBe('reveal')
    // Rahul asked and caught Priya; Meera dodged.
    expect(game.scores).toEqual({ 0: 2, 1: 0, 2: 1 })
    expect(game.players.map((p) => p.score)).toEqual([2, 0, 1])
    expect(game.caughtCount).toBe(1)
    expect(game.authorAnswer).toBe('Spider-Man')
    expect(game.breakdown.map((r) => r.points)).toEqual([2, 0, 1])
  })

  it('refuses an answer of more than two words', () => {
    game.start()
    game.takeDevice()
    game.questionDraft = 'Q?'
    game.authorAnswerDraft = 'a big red bus'
    game.submitQuestion()
    expect(game.phase).toBe('write')
    expect(game.error).toMatch(/One or two words only/)
  })

  it('passes the question to the next player each round', () => {
    game.start()
    expect(game.authorName).toBe('Rahul')
    game.roundNo = 2
    expect(game.authorName).toBe('Priya')
    game.roundNo = 3
    expect(game.authorName).toBe('Meera')
  })

  it('ends after the chosen number of rounds', () => {
    game.start()
    game.roundNo = 3
    expect(game.isLastRound).toBe(true)
    game.next()
    expect(game.phase).toBe('results')
  })

  it('refuses a blank answer rather than recording one', () => {
    game.start()
    game.takeDevice()
    game.questionDraft = 'Q?'
    game.authorAnswerDraft = '  '
    game.submitQuestion()
    expect(game.phase).toBe('write')
    expect(game.error).toMatch(/your own answer/i)
  })
})
