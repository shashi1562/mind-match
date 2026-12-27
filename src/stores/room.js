import { defineStore } from 'pinia'
import { createMockTransport } from '../lib/mockTransport.js'
import { createFirebaseTransport } from '../lib/firebaseTransport.js'
import { normaliseRoomCode, isValidRoomCode } from '../lib/room.js'
import { HOST_GRACE_MS, hostIsAbsent, successorHost } from '../lib/room.js'
import {
  ANSWER_SECONDS,
  DEFAULT_ROUNDS,
  MAX_PLAYERS,
  MIN_PLAYERS,
  ROUND_CHOICES,
  authorUid,
  isRoundExpired,
  matchStandings,
  winners,
} from '../lib/online.js'
import {
  MAX_ANSWER,
  MAX_QUESTION,
  MAX_WORDS,
  answerProblem,
  roundBreakdown,
  wordCount,
} from '../lib/match.js'
import { PROMPTS } from '../data/prompts.js'
import { shuffle } from '../lib/game.js'
import { sfx, setMuted } from '../lib/feedback.js'

const PREFS = 'mind-match:online:v1'
const LAST_ROOM = 'mind-match:room:v1'

let transport = null
let clock = null

// ?demo=1 keeps the bot-driven mock, for showing the game off without a room
// full of people. Everything else talks to Firebase.
function demoInUrl() {
  try {
    return new URLSearchParams(location.search).has('demo')
  } catch {
    return false
  }
}

/** ?bots=2 shrinks the demo table. Handy for a quick look, and for tests. */
function demoBots() {
  try {
    const n = Number(new URLSearchParams(location.search).get('bots'))
    return Number.isFinite(n) && n >= 2 && n <= 7 ? n : 5
  } catch {
    return 5
  }
}

/** A denied write means the mindmatchRooms rules have not been published yet. */
function isPermissionError(e) {
  const s = `${e?.code ?? ''} ${e?.message ?? ''}`.toLowerCase()
  return s.includes('permission') || s.includes('permission_denied')
}

export const useRoomStore = defineStore('room', {
  state: () => ({
    mode: 'online', // online | local
    phase: 'home', // home | howto | lobby | write | answer | reveal | over
    myName: '',
    room: null,
    me: null,
    error: '',
    tab: 'round', // round | players | board | chat
    chatDraft: '',
    chatSeen: 0,
    questionDraft: '',
    authorAnswerDraft: '',
    answerDraft: '',
    muted: false,
    busy: false,
    joinCode: '',
    demo: false,
    demoForced: false,
    settings: { rounds: DEFAULT_ROUNDS, answerSeconds: 0 },
    now: Date.now(), // ticks once a second so the countdown re-renders
    hostGoneSince: 0,
    notice: '',
    // Set when the database turns us away, so the UI can explain why rather
    // than leaving a dead error toast on screen.
    needsRules: false,
    maxQuestion: MAX_QUESTION,
    maxAnswer: MAX_ANSWER,
    maxWords: MAX_WORDS,
    roundChoices: ROUND_CHOICES,
    secondsChoices: ANSWER_SECONDS,
    minPlayers: MIN_PLAYERS,
    maxPlayers: MAX_PLAYERS,
  }),

  getters: {
    connected: (s) => Boolean(s.room),
    code: (s) => s.room?.code ?? '',
    order: (s) => s.room?.order ?? [],
    players: (s) => s.room?.players ?? {},
    history: (s) => s.room?.history ?? [],
    chat: (s) => s.room?.chat ?? [],
    isHost: (s) => Boolean(s.room) && (!s.room.hostId || s.room.hostId === s.me),
    roundNo: (s) => s.room?.roundNo ?? 1,
    roundsTotal: (s) => s.room?.settings?.rounds ?? s.settings.rounds,
    isLastRound() {
      return this.roundNo >= this.roundsTotal
    },

    /** Who is writing this round, and is it me. */
    authorUid: (s) => (s.room ? authorUid(s.room) : null),
    authorName() {
      return this.players[this.authorUid]?.name ?? ''
    },
    iAmAuthor() {
      return Boolean(this.me) && this.authorUid === this.me
    },

    question: (s) => s.room?.round?.question ?? '',

    /** Has this player submitted? Read from the public flags, not the answers. */
    answeredFlags: (s) => s.room?.round?.answered ?? {},
    hasAnswered() {
      return Boolean(this.answeredFlags[this.me])
    },
    myAnswer: (s) => s.room?.round?.answers?.[s.me]?.text ?? '',
    answeredCount() {
      return this.order.filter((uid) => this.answeredFlags[uid]).length
    },
    everyoneAnswered() {
      return this.order.length > 0 && this.order.every((uid) => this.answeredFlags[uid])
    },
    /** Names we are still waiting on, for the "waiting for…" line. */
    waitingOn() {
      return this.order
        .filter((uid) => !this.answeredFlags[uid])
        .map((uid) => this.players[uid]?.name ?? '')
        .filter(Boolean)
    },

    /** The round just settled, drawn from the history the host wrote. */
    lastRound: (s) => s.room?.history?.[s.room.history.length - 1] ?? null,
    roundScores: (s) => s.room?.scores ?? {},
    myRoundScore() {
      return this.roundScores[this.me] ?? 0
    },
    /**
     * A row per player for the reveal. The host writes it into the history;
     * until that lands we work it out from the answers, which are readable
     * by then anyway.
     */
    breakdown() {
      const entry = this.lastRound
      if (entry?.rows?.length) return entry.rows
      return roundBreakdown(this.room?.round?.answers ?? {}, {
        order: this.order,
        creatorUid: this.authorUid,
        players: this.players,
      })
    },
    authorAnswer() {
      return this.lastRound?.answer ?? this.room?.round?.answers?.[this.authorUid]?.text ?? ''
    },
    caughtCount() {
      const entry = this.lastRound
      if (entry) return entry.caught ?? 0
      return this.breakdown.filter((r) => r.caught).length
    },
    /** True between the status flipping to reveal and the host writing scores. */
    scoring() {
      return this.phase === 'reveal' && !this.lastRound
    },

    /** Live validation, so the player is told before they tap, not after. */
    answerDraftWords: (s) => wordCount(s.answerDraft),
    authorAnswerWords: (s) => wordCount(s.authorAnswerDraft),
    answerDraftProblem: (s) => (s.answerDraft.trim() ? answerProblem(s.answerDraft) : null),
    authorAnswerProblem: (s) =>
      s.authorAnswerDraft.trim() ? answerProblem(s.authorAnswerDraft) : null,

    matchTable: (s) => (s.room ? matchStandings(s.room) : []),
    winners: (s) => (s.room ? winners(s.room) : []),
    iWon() {
      return this.winners.some((w) => w.uid === this.me)
    },

    unreadChat(s) {
      if (s.tab === 'chat') return 0
      return Math.max(0, (s.room?.chat?.length ?? 0) - s.chatSeen)
    },

    /** Whole seconds left to answer, or null when the timer is off. */
    secondsLeft(s) {
      const d = s.room?.round?.deadline
      if (!d || s.room?.status !== 'answering') return null
      return Math.max(0, Math.ceil((d - s.now) / 1000))
    },

    canStart() {
      return this.isHost && this.order.length >= MIN_PLAYERS
    },
  },

  actions: {
    init() {
      try {
        const p = JSON.parse(localStorage.getItem(PREFS) ?? 'null')
        if (p?.myName) this.myName = String(p.myName).slice(0, 14)
        if (typeof p?.muted === 'boolean') this.setMute(p.muted)
        if (p?.settings) this.settings = { ...this.settings, ...p.settings }
      } catch {
        /* nothing saved, or storage unavailable */
      }
      this.startClock()
      this.resume()
    },

    save() {
      try {
        localStorage.setItem(
          PREFS,
          JSON.stringify({ myName: this.myName, muted: this.muted, settings: this.settings }),
        )
      } catch {
        /* private mode */
      }
    },

    setMute(v) {
      this.muted = v
      setMuted(v)
      this.save()
    },

    go(phase) {
      this.phase = phase
    },

    goLocal() {
      this.teardown()
      this.mode = 'local'
      sfx.tap()
    },

    backToOnline() {
      this.mode = 'online'
      this.phase = 'home'
      sfx.tap()
    },

    /** A prompt for an author who cannot think of one. */
    suggestPrompt() {
      const next = shuffle(PROMPTS).find((p) => p !== this.questionDraft) ?? PROMPTS[0]
      this.questionDraft = next
      sfx.tap()
    },

    newTransport() {
      this.demo = demoInUrl() || this.demoForced
      return this.demo
        ? createMockTransport({
            myName: this.myName.trim() || 'You',
            settings: this.settings,
            botCount: demoBots(),
          })
        : createFirebaseTransport()
    },

    rememberRoom(code) {
      try {
        code ? localStorage.setItem(LAST_ROOM, code) : localStorage.removeItem(LAST_ROOM)
      } catch {
        /* private mode */
      }
    },

    /**
     * A refreshed phone should land back in the game it was in, not on the
     * home screen. Anonymous sign-in keeps the same uid across a reload, so
     * the room still knows who we are.
     */
    async resume() {
      if (demoInUrl()) return
      let code = null
      try {
        code = localStorage.getItem(LAST_ROOM)
      } catch {
        return
      }
      if (!isValidRoomCode(code ?? '')) return
      this.busy = true
      try {
        transport = this.newTransport()
        transport.subscribe((r) => this.onRoom(r))
        await transport.join(code, this.myName.trim() || 'Player')
        this.me = transport.me
      } catch {
        // The room is gone, or we were removed from it. Start fresh, quietly:
        // this runs on load, so an error toast here would be baffling.
        this.rememberRoom(null)
        this.teardown()
        this.phase = 'home'
      } finally {
        this.busy = false
      }
    },

    async host() {
      this.save()
      this.teardown()
      await this.guard(async () => {
        transport = this.newTransport()
        transport.subscribe((room) => this.onRoom(room))
        this.startClock()
        await transport.create(this.myName.trim() || 'Player', this.settings)
        this.me = transport.me
        this.rememberRoom(transport.code)
        this.phase = 'lobby'
      })
    },

    /** Fall back to the bot game on this device, deliberately and visibly. */
    async playDemo() {
      this.demoForced = true
      this.needsRules = false
      await this.host()
    },

    async joinRoom() {
      const code = normaliseRoomCode(this.joinCode)
      if (!isValidRoomCode(code)) {
        this.error = 'A room code is six letters and numbers.'
        setTimeout(() => (this.error = ''), 2600)
        return
      }
      this.save()
      this.teardown()
      await this.guard(async () => {
        transport = this.newTransport()
        transport.subscribe((room) => this.onRoom(room))
        this.startClock()
        await transport.join(code, this.myName.trim() || 'Player')
        this.me = transport.me
        this.rememberRoom(code)
      })
    },

    /** The screen follows the room's state, not what it was a moment ago. */
    onRoom(room) {
      this.room = room
      if (!room) return
      if (this.tab === 'chat') this.chatSeen = room.chat?.length ?? 0
      if (!hostIsAbsent(room.players, room.hostId)) this.hostGoneSince = 0

      const want = {
        lobby: 'lobby',
        writing: 'write',
        answering: 'answer',
        reveal: 'reveal',
        done: 'over',
      }[room.status]
      if (!want || this.phase === want) return

      if (want === 'write') {
        this.questionDraft = ''
        this.authorAnswerDraft = ''
        this.answerDraft = ''
        this.tab = 'round'
      }
      if (want === 'reveal' || want === 'over') sfx.solved()
      if (want === 'answer') sfx.reveal()
      this.phase = want
    },

    startGame() {
      return this.guard(() => transport.start())
    },

    /** The author commits the question and their own answer in one go. */
    sendQuestion() {
      const q = this.questionDraft.trim()
      const a = this.authorAnswerDraft.trim()
      if (!q) {
        this.flash('Type a question for the room.')
        return
      }
      const problem = answerProblem(a)
      if (problem) {
        this.flash(a ? problem : 'Type your own answer to it.')
        return
      }
      return this.guard(async () => {
        await transport.submitQuestion(q, a)
        this.questionDraft = ''
        this.authorAnswerDraft = ''
        sfx.reveal()
      })
    },

    sendAnswer() {
      const text = this.answerDraft.trim()
      const problem = answerProblem(text)
      if (problem) {
        this.flash(problem)
        return
      }
      return this.guard(async () => {
        await transport.submitAnswer(text)
        this.answerDraft = ''
        sfx.yes()
      })
    },

    /** Host: call time on the round, by choice or because the clock ran out. */
    closeNow() {
      if (!this.isHost) return
      return this.guard(() => transport.closeNow())
    },

    nextRound() {
      return this.guard(async () => {
        await transport.nextRound()
        sfx.tap()
      })
    },

    setRounds(n) {
      this.settings = { ...this.settings, rounds: n }
      this.save()
      sfx.tap()
      if (this.room?.status === 'lobby' && this.isHost) {
        this.guard(() => transport.setSettings({ rounds: n }))
      }
    },

    setAnswerSeconds(n) {
      this.settings = { ...this.settings, answerSeconds: n }
      this.save()
      sfx.tap()
      if (this.room?.status === 'lobby' && this.isHost) {
        this.guard(() => transport.setSettings({ answerSeconds: n }))
      }
    },

    kick(uid) {
      return this.guard(() => transport.kick(uid))
    },

    sendChat() {
      const text = this.chatDraft.trim()
      if (!text) return
      this.chatDraft = ''
      return this.guard(() => transport.sendChat(text))
    },

    openTab(id) {
      this.tab = id
      if (id === 'chat') this.chatSeen = this.chat.length
      sfx.tap()
    },

    /**
     * One clock for the room. It is the host's job to call a round, so only
     * the host's clock acts on it — two phones cannot both settle a round.
     */
    startClock() {
      if (clock) return
      clock = setInterval(() => {
        this.now = Date.now()
        this.checkHost()
        if (!this.room || !this.isHost) return
        if (this.room.status !== 'answering') return
        if (this.everyoneAnswered || isRoundExpired(this.room, this.now)) this.closeNow()
      }, 1000)
    },

    /**
     * If the host has gone, the earliest-joined player still connected takes
     * over. A grace period keeps a brief blip from shuffling the host around.
     */
    checkHost() {
      if (this.demo || !this.room || this.room.status === 'done') return
      const { players, order, hostId } = this.room
      if (!hostIsAbsent(players, hostId)) {
        this.hostGoneSince = 0
        return
      }
      if (!this.hostGoneSince) {
        this.hostGoneSince = this.now
        return
      }
      if (this.now - this.hostGoneSince < HOST_GRACE_MS) return
      if (successorHost(players, order ?? [], hostId) !== this.me) return

      this.hostGoneSince = 0
      this.guard(async () => {
        if (await transport.claimHost(hostId)) {
          this.notice = "The host left — you're running the room now."
          setTimeout(() => (this.notice = ''), 7000)
          sfx.reveal()
        }
      })
    },

    flash(message) {
      this.error = message
      sfx.failed()
      setTimeout(() => (this.error = ''), 4000)
    },

    async guard(fn) {
      try {
        this.error = ''
        this.busy = true
        await fn()
      } catch (e) {
        if (isPermissionError(e)) {
          this.needsRules = true
          this.error = ''
        } else {
          this.error = e?.message ?? 'Something went wrong.'
          // Long enough to read and act on: a mistyped room code is the most
          // common one, and three seconds is easy to miss.
          setTimeout(() => (this.error = ''), 6500)
        }
        sfx.failed()
      } finally {
        this.busy = false
      }
    },

    teardown() {
      if (clock) clearInterval(clock)
      clock = null
      transport?.leave?.()
      transport?.destroy()
      transport = null
      this.room = null
      this.me = null
    },

    leave() {
      this.rememberRoom(null)
      this.teardown()
      this.phase = 'home'
    },
  },
})
