import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'

// happy-dom has no canvas 2d context, so the real confetti throws from inside
// an animation frame, outside any try/catch the views could put round it.
vi.mock('canvas-confetti', () => ({ default: () => {} }))
import { createPinia, setActivePinia } from 'pinia'
import App from '../src/App.vue'
import { useRoomStore } from '../src/stores/room.js'
import { useGameStore } from '../src/stores/game.js'

/**
 * Every screen, mounted for real. The build only proves the templates parse;
 * this proves they run — that no view reaches for a getter that is gone.
 */
function room(over = {}) {
  return {
    code: 'ABC123',
    status: 'writing',
    hostId: 'u0',
    settings: { rounds: 4, answerSeconds: 45 },
    roundNo: 2,
    totals: { u0: 6, u1: 2, u2: 0 },
    scores: { u0: 4, u1: 4, u2: 0 },
    players: {
      u0: { name: 'Rahul', joinedAt: 1, online: true },
      u1: { name: 'Priya', joinedAt: 2, online: true },
      u2: { name: 'Meera', joinedAt: 3, online: true },
    },
    order: ['u0', 'u1', 'u2'],
    round: {
      creatorUid: 'u1',
      question: 'Name a popular superhero.',
      answered: { u1: true },
      answers: { u1: { text: 'Spider-Man' } },
      openedAt: 0,
      deadline: null,
    },
    history: [
      {
        roundNo: 1,
        creatorUid: 'u0',
        creatorName: 'Rahul',
        question: 'Name a colour.',
        answer: 'Blue',
        caught: 1,
        rows: [
          { uid: 'u0', name: 'Rahul', answer: 'Blue', answered: true, isAuthor: true, caught: false, points: 2 },
          { uid: 'u1', name: 'Priya', answer: 'blue', answered: true, isAuthor: false, caught: true, points: 0 },
          { uid: 'u2', name: 'Meera', answer: 'Red', answered: true, isAuthor: false, caught: false, points: 1 },
        ],
        groups: [
          { label: 'Blue', size: 2, withCreator: true, names: ['Rahul', 'Priya'] },
          { label: 'Red', size: 1, withCreator: false, names: ['Meera'] },
        ],
        missed: 0,
        at: 1,
      },
    ],
    chat: [{ uid: 'u0', name: 'Rahul', text: 'good luck', at: 1 }],
    ...over,
  }
}

describe('every online screen mounts', () => {
  let store

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useRoomStore()
    vi.spyOn(store, 'init').mockImplementation(() => {})
    vi.spyOn(store, 'resume').mockImplementation(() => {})
    store.me = 'u1'
    store.myName = 'Priya'
  })
  afterEach(() => vi.restoreAllMocks())

  const render = async (phase, snap) => {
    const w = mount(App)
    if (snap) store.room = snap
    store.phase = phase
    await w.vm.$nextTick()
    return w
  }

  it('home', async () => {
    const w = await render('home')
    expect(w.text()).toContain('MIND')
    expect(w.text()).toContain('Create a room')
  })

  it('how to play', async () => {
    const w = await render('howto')
    expect(w.text()).toContain('How to play')
    expect(w.text()).toContain('Spider-Man')
  })

  it('lobby', async () => {
    const w = await render('lobby', room({ status: 'lobby' }))
    expect(w.text()).toContain('ABC123')
    expect(w.text()).toContain('Rounds')
  })

  it('writing, as the author', async () => {
    const w = await render('write', room())
    expect(w.text()).toContain('Write a question')
    expect(w.text()).toContain('Put it to the room')
  })

  it('writing, as everybody else', async () => {
    store.me = 'u2'
    const w = await render('write', room())
    expect(w.text()).toContain('Priya is writing')
  })

  it('answering, before I have answered', async () => {
    store.me = 'u2'
    const w = await render('answer', room({ status: 'answering' }))
    expect(w.text()).toContain('Name a popular superhero.')
    expect(w.text()).toContain('Lock it in')
    expect(w.text()).toContain('One or two words only.')
  })

  it('answering, once I am in', async () => {
    const w = await render('answer', room({ status: 'answering' }))
    expect(w.text()).toContain('Locked in')
    expect(w.text()).toContain('Spider-Man')
    expect(w.text()).toContain('waiting for Rahul, Meera')
  })

  it('the reveal', async () => {
    const w = await render('reveal', room({ status: 'reveal' }))
    expect(w.text()).toContain('Rahul was thinking')
    expect(w.text()).toContain('Blue')
    expect(w.text()).toContain('Caught 1 of 2')
    expect(w.text()).toContain('Said the same thing')
    expect(w.text()).toContain('Got away')
  })

  it('game over', async () => {
    const w = await render('over', room({ status: 'done' }))
    expect(w.text()).toContain('Game over')
    expect(w.text()).toContain('Rahul')
  })

  it('the players, board and chat tabs', async () => {
    const w = await render('answer', room({ status: 'answering' }))
    for (const tab of ['players', 'board', 'chat']) {
      store.tab = tab
      await w.vm.$nextTick()
      expect(w.html()).toBeTruthy()
    }
    store.tab = 'board'
    await w.vm.$nextTick()
    expect(w.text()).toContain('Standings')
    store.tab = 'chat'
    await w.vm.$nextTick()
    expect(w.text()).toContain('good luck')
  })
})

describe('every pass-and-play screen mounts', () => {
  let store
  let game

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useRoomStore()
    game = useGameStore()
    vi.spyOn(store, 'init').mockImplementation(() => {})
    vi.spyOn(store, 'resume').mockImplementation(() => {})
    vi.spyOn(game, 'init').mockImplementation(() => {})
    store.mode = 'local'
    game.names = ['Rahul', 'Priya', 'Meera']
  })
  afterEach(() => vi.restoreAllMocks())

  it('setup', () => {
    const w = mount(App)
    expect(w.text()).toContain('Pass & play')
    expect(w.text()).toContain('Start playing')
  })

  it('handoff, write, answer, reveal and results', async () => {
    const w = mount(App)
    game.start()
    await w.vm.$nextTick()
    expect(w.text()).toContain('Pass the phone to')
    expect(w.text()).toContain('Rahul')

    game.takeDevice()
    await w.vm.$nextTick()
    expect(w.text()).toContain('Write a question')

    game.questionDraft = 'Name a superhero.'
    game.authorAnswerDraft = 'Spider-Man'
    game.submitQuestion()
    game.takeDevice()
    await w.vm.$nextTick()
    expect(w.text()).toContain('Name a superhero.')
    expect(w.text()).toContain("Priya's answer")

    game.answerDraft = 'spiderman'
    game.submitAnswer()
    game.takeDevice()
    game.answerDraft = 'Hulk'
    game.submitAnswer()
    await w.vm.$nextTick()
    expect(w.text()).toContain('Rahul was thinking')
    expect(w.text()).toContain('Caught 1 of 2')

    game.roundNo = game.rounds
    game.next()
    await w.vm.$nextTick()
    // Rahul caught Priya and outscores the table, so he wins outright.
    expect(w.text()).toContain('Game over')
    expect(w.text()).toContain('Play again')
  })

  it('how to play', async () => {
    const w = mount(App)
    game.go('howto')
    await w.vm.$nextTick()
    expect(w.text()).toContain('Hand the phone over')
  })
})
