import { defineStore } from 'pinia'
import { MAX_PLAYERS, MIN_PLAYERS, makePlayer, shuffle, standings, winners } from '../lib/game.js'
import { DEFAULT_ROUNDS, ROUND_CHOICES } from '../lib/online.js'
import {
  MAX_ANSWER,
  MAX_QUESTION,
  MAX_WORDS,
  answerProblem,
  caughtCount,
  creatorFor,
  isAnswered,
  roundBreakdown,
  scoreRound,
  wordCount,
} from '../lib/match.js'
import { PROMPTS } from '../data/prompts.js'
import { sfx, setMuted } from '../lib/feedback.js'

const PREFS = 'mind-match:local:v1'

/**
 * Mind Match on one device.
 *
 * The whole game is the same as online — one author, everybody answers, 2
 * points a head for every match — but with one screen between all of you,
 * the hiding has to be physical. So every answer is preceded by a handoff
 * card that covers the screen until the right person says they are holding
 * it. Nobody's answer is ever on screen while somebody else is typing.
 *
 * A seat index stands in for a uid, which lets the pure scoring in match.js
 * do exactly the same work it does online.
 */
export const useGameStore = defineStore('game', {
  state: () => ({
    phase: 'setup', // setup | howto | handoff | write | answer | reveal | results
    names: ['', '', ''],
    players: [],
    rounds: DEFAULT_ROUNDS,
    roundNo: 1,
    seat: 0, // whose turn it is to hold the device
    question: '',
    answers: {}, // seat index (as a string) to { text }
    scores: {},
    questionDraft: '',
    authorAnswerDraft: '',
    answerDraft: '',
    muted: false,
    error: '',
    roundChoices: ROUND_CHOICES,
    maxQuestion: MAX_QUESTION,
    maxAnswer: MAX_ANSWER,
    maxWords: MAX_WORDS,
    minPlayers: MIN_PLAYERS,
    maxPlayers: MAX_PLAYERS,
  }),

  getters: {
    order: (s) => s.players.map((_, i) => String(i)),
    authorSeat(s) {
      return Number(creatorFor(this.order, s.roundNo) ?? 0)
    },
    authorName(s) {
      return s.players[this.authorSeat]?.name ?? ''
    },
    /** Whose hands the device should be in right now. */
    holderName(s) {
      return s.players[s.seat]?.name ?? ''
    },
    isAuthorTurn(s) {
      return s.seat === this.authorSeat
    },
    answeredCount: (s) => Object.values(s.answers).filter((a) => isAnswered(a?.text)).length,
    /** Seats still to answer, in order, skipping the author who already has. */
    pending(s) {
      return this.order.map(Number).filter((i) => !isAnswered(s.answers[String(i)]?.text))
    },
    /** A row per player for the reveal, same shape as the online game's. */
    breakdown(s) {
      return roundBreakdown(s.answers, {
        order: this.order,
        creatorUid: String(this.authorSeat),
        players: Object.fromEntries(s.players.map((p, i) => [String(i), p])),
      })
    },
    authorAnswer(s) {
      return s.answers[String(this.authorSeat)]?.text ?? ''
    },
    caughtCount(s) {
      return caughtCount(s.answers, { order: this.order, creatorUid: String(this.authorSeat) })
    },
    answerDraftWords: (s) => wordCount(s.answerDraft),
    authorAnswerWords: (s) => wordCount(s.authorAnswerDraft),
    answerDraftProblem: (s) => (s.answerDraft.trim() ? answerProblem(s.answerDraft) : null),
    authorAnswerProblem: (s) =>
      s.authorAnswerDraft.trim() ? answerProblem(s.authorAnswerDraft) : null,
    table(s) {
      return standings(s.players)
    },
    winners: (s) => winners(s.players),
    isLastRound(s) {
      return s.roundNo >= s.rounds
    },
    canStart(s) {
      const filled = s.names.map((n) => n.trim()).filter(Boolean)
      return filled.length >= MIN_PLAYERS && new Set(filled).size === filled.length
    },
  },

  actions: {
    init() {
      try {
        const p = JSON.parse(localStorage.getItem(PREFS) ?? 'null')
        if (Array.isArray(p?.names) && p.names.length >= MIN_PLAYERS) this.names = p.names
        if (ROUND_CHOICES.includes(p?.rounds)) this.rounds = p.rounds
        if (typeof p?.muted === 'boolean') this.setMute(p.muted)
      } catch {
        /* nothing saved */
      }
    },

    save() {
      try {
        localStorage.setItem(
          PREFS,
          JSON.stringify({ names: this.names, rounds: this.rounds, muted: this.muted }),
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

    addName() {
      if (this.names.length >= MAX_PLAYERS) return
      this.names = [...this.names, '']
      sfx.tap()
    },

    removeName(i) {
      if (this.names.length <= MIN_PLAYERS) return
      this.names = this.names.filter((_, n) => n !== i)
      sfx.tap()
    },

    setRounds(n) {
      this.rounds = n
      this.save()
      sfx.tap()
    },

    suggestPrompt() {
      this.questionDraft = shuffle(PROMPTS).find((p) => p !== this.questionDraft) ?? PROMPTS[0]
      sfx.tap()
    },

    flash(message) {
      this.error = message
      sfx.failed()
      setTimeout(() => (this.error = ''), 4000)
    },

    start() {
      const names = this.names.map((n) => n.trim()).filter(Boolean)
      if (names.length < MIN_PLAYERS) {
        this.flash(`You need at least ${MIN_PLAYERS} players.`)
        return
      }
      if (new Set(names).size !== names.length) {
        this.flash('Two players have the same name.')
        return
      }
      this.save()
      this.players = names.map(makePlayer)
      this.roundNo = 1
      this.openRound()
    },

    /** Open a round: the author is handed the device first. */
    openRound() {
      this.question = ''
      this.answers = {}
      this.scores = {}
      this.questionDraft = ''
      this.authorAnswerDraft = ''
      this.answerDraft = ''
      this.seat = this.authorSeat
      this.phase = 'handoff'
    },

    /** The person named on the handoff card says they are holding the device. */
    takeDevice() {
      this.phase = this.isAuthorTurn && !this.question ? 'write' : 'answer'
      this.answerDraft = ''
      sfx.tap()
    },

    submitQuestion() {
      const q = this.questionDraft.trim()
      const a = this.authorAnswerDraft.trim()
      if (!q) return this.flash('Type a question for the room.')
      const problem = answerProblem(a)
      if (problem) return this.flash(a ? problem : 'Type your own answer to it.')

      this.question = q.slice(0, MAX_QUESTION)
      // The author's answer is an answer like any other, and scores the same.
      this.answers = { [String(this.authorSeat)]: { text: a.slice(0, MAX_ANSWER), at: Date.now() } }
      this.questionDraft = ''
      this.authorAnswerDraft = ''
      sfx.reveal()
      this.passOn()
    },

    submitAnswer() {
      const a = this.answerDraft.trim()
      const problem = answerProblem(a)
      if (problem) return this.flash(problem)
      this.answers = {
        ...this.answers,
        [String(this.seat)]: { text: a.slice(0, MAX_ANSWER), at: Date.now() },
      }
      this.answerDraft = ''
      sfx.yes()
      this.passOn()
    },

    /** Hand on to the next person who owes an answer, or settle the round. */
    passOn() {
      const next = this.pending[0]
      if (next === undefined) return this.settle()
      this.seat = next
      this.phase = 'handoff'
    },

    settle() {
      this.scores = scoreRound(this.answers, {
        order: this.order,
        creatorUid: String(this.authorSeat),
      })
      this.players = this.players.map((p, i) => ({ ...p, score: p.score + (this.scores[String(i)] ?? 0) }))
      this.phase = 'reveal'
      sfx.solved()
    },

    next() {
      if (this.isLastRound) {
        this.phase = 'results'
        sfx.solved()
        return
      }
      this.roundNo += 1
      this.openRound()
    },

    playAgain() {
      this.players = this.players.map((p) => ({ ...p, score: 0 }))
      this.roundNo = 1
      this.openRound()
    },

    quitToHome() {
      this.phase = 'setup'
      this.players = []
      this.answers = {}
      this.scores = {}
      this.question = ''
      this.roundNo = 1
    },
  },
})
