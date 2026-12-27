/**
 * A whole table of players on one device, for ?demo=1 and for tests.
 *
 * It exposes the same surface as the Firebase transport, so neither the store
 * nor the views know which one they are talking to. The reducer underneath is
 * the real one — only the network is pretend.
 *
 * The bots cannot read, so they cannot answer a question honestly. What they
 * can do is behave like a table: most of them reach for the obvious answer
 * and a couple go their own way, which is what makes the groups, and the
 * scoring, look like a real round.
 */
import {
  RoomError,
  advanceRound,
  authorUid,
  chatMessage,
  closeRound,
  kickPlayer,
  startRoom,
  submitAnswer,
  submitQuestion,
} from './online.js'
import { PROMPTS } from '../data/prompts.js'
import { shuffle } from './game.js'

const BOT_NAMES = ['Priya', 'Arjun', 'Meera', 'Rohit', 'Divya', 'Karthik', 'Anjali']

/**
 * What a bot might type. The first of each list is the answer most people
 * would give, and the bots pick it most of the time — so the table usually
 * produces one big group and a couple of outliers, as a real one does.
 */
const BOT_ANSWERS = [
  ['Spider-Man', 'Batman', 'Hulk', 'Iron Man', 'Superman'],
  ['Pizza', 'Pasta', 'Biryani', 'Burger', 'Dosa'],
  ['Blue', 'Red', 'Green', 'Yellow', 'Purple'],
  ['Dog', 'Cat', 'Elephant', 'Tiger', 'Horse'],
  ['Monday', 'Sunday', 'Friday', 'Saturday'],
  ['Coffee', 'Tea', 'Water', 'Juice'],
]

const MOCK_ANSWER = 'Spider-Man'

export function createMockTransport({
  myName = 'You',
  settings = {},
  botCount = 5,
  think = 900,
} = {}) {
  const me = 'me'
  const listeners = new Set()
  const timers = new Set()
  let destroyed = false

  const bots = shuffle(BOT_NAMES).slice(0, Math.max(2, Math.min(7, botCount)))
  const players = { [me]: { name: myName.slice(0, 14), joinedAt: 1, online: true } }
  bots.forEach((name, i) => {
    players[`bot${i}`] = { name, joinedAt: 2 + i, online: true }
  })

  let room = {
    code: 'DEMO42',
    status: 'lobby',
    hostId: me,
    settings: { rounds: 5, answerSeconds: 0, ...settings },
    roundNo: 1,
    totals: {},
    scores: {},
    players,
    order: Object.keys(players),
    round: { creatorUid: null, question: '', openedAt: 0, deadline: null, answered: {}, answers: {} },
    history: [],
    chat: [],
  }

  const botUids = () => room.order.filter((uid) => uid !== me)
  const emit = () => {
    if (destroyed) return
    const snap = { ...room, round: { ...room.round } }
    listeners.forEach((cb) => cb(snap))
  }

  /** Keep `answered` in step with the answers the reducer has recorded. */
  function syncFlags() {
    const answered = {}
    for (const uid of Object.keys(room.round.answers ?? {})) answered[uid] = true
    room.round = { ...room.round, answered }
  }

  const later = (fn, ms) => {
    const t = setTimeout(() => {
      timers.delete(t)
      if (!destroyed) fn()
    }, ms)
    timers.add(t)
    return t
  }

  const pick = (list) => list[Math.floor(Math.random() * list.length)]

  /** Most bots say the obvious thing; roughly one in three does not. */
  function botAnswer(pool) {
    return Math.random() < 0.62 ? pool[0] : pick(pool.slice(1))
  }

  /** The bots take their turn: write a question, or answer the one that is up. */
  function botsPlay() {
    if (destroyed) return

    if (room.status === 'writing') {
      const author = authorUid(room)
      if (author === me || !author) return
      const pool = pick(BOT_ANSWERS)
      later(() => {
        if (destroyed || room.status !== 'writing') return
        room = submitQuestion(room, {
          by: author,
          question: pick(PROMPTS),
          answer: pool[0],
          at: Date.now(),
        })
        room.pool = pool
        syncFlags()
        emit()
        botsPlay()
      }, think)
      return
    }

    if (room.status !== 'answering') return
    const pool = room.pool ?? BOT_ANSWERS[0]
    const waiting = botUids().filter((uid) => !room.round.answers?.[uid])
    waiting.forEach((uid, i) => {
      later(() => {
        if (destroyed || room.status !== 'answering') return
        if (room.round.answers?.[uid]) return
        room = submitAnswer(room, { by: uid, text: botAnswer(pool), at: Date.now() })
        syncFlags()
        emit()
      }, think + i * 420 + Math.random() * 500)
    })
  }

  return {
    get me() {
      return me
    },
    get code() {
      return room.code
    },

    subscribe(cb) {
      listeners.add(cb)
      cb({ ...room })
      return () => listeners.delete(cb)
    },

    async create(name) {
      room.players[me].name = String(name || 'You').slice(0, 14)
      emit()
      return room.code
    },

    async join() {
      emit()
      return room.code
    },

    async start() {
      room = startRoom(room, { at: Date.now() })
      syncFlags()
      emit()
      botsPlay()
    },

    async submitQuestion(question, answer) {
      room = submitQuestion(room, { by: me, question, answer, at: Date.now() })
      // The bots are answering a question they cannot read, so they need a
      // pool to draw from. Theirs starts with what the author said, which is
      // what gives the author a group to match.
      room.pool = [answer, ...pick(BOT_ANSWERS).slice(1)]
      syncFlags()
      emit()
      botsPlay()
    },

    async submitAnswer(text) {
      room = submitAnswer(room, { by: me, text, at: Date.now() })
      syncFlags()
      emit()
    },

    everyoneAnswered() {
      return room.order.every((uid) => Boolean(room.round.answers?.[uid]))
    },

    answeredCount() {
      return room.order.filter((uid) => room.round.answers?.[uid]).length
    },

    async closeNow() {
      if (!['answering', 'reveal'].includes(room.status)) return
      room = closeRound(room, { at: Date.now() })
      emit()
    },

    async nextRound() {
      room = advanceRound(room, { at: Date.now() })
      delete room.pool
      syncFlags()
      emit()
      botsPlay()
    },

    async kick(uid) {
      room = kickPlayer(room, { by: me, uid, at: Date.now() })
      syncFlags()
      emit()
      botsPlay()
    },

    async setSettings(next) {
      room = { ...room, settings: { ...room.settings, ...next } }
      emit()
    },

    async sendChat(text) {
      const msg = chatMessage({ uid: me, name: room.players[me].name, text, at: Date.now() })
      if (!msg) return
      room = { ...room, chat: [...room.chat, msg] }
      emit()
      // Somebody always says something back.
      later(() => {
        const uid = pick(botUids())
        if (!uid) return
        room = {
          ...room,
          chat: [
            ...room.chat,
            chatMessage({
              uid,
              name: room.players[uid].name,
              text: pick(['Good one', 'Hmm', 'No chance', 'Easy', 'Who wrote that?']),
              at: Date.now(),
            }),
          ],
        }
        emit()
      }, 1400)
    },

    async claimHost() {
      return false
    },

    async leave() {},

    destroy() {
      destroyed = true
      timers.forEach((t) => clearTimeout(t))
      timers.clear()
      listeners.clear()
    },

    get authorUid() {
      return authorUid(room)
    },
  }
}

export { MOCK_ANSWER, RoomError }
