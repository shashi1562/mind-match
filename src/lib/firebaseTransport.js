/**
 * The real transport: Firebase Realtime Database, one device per player.
 *
 * It exposes the same surface as mockTransport, so the UI does not know or
 * care which one it is talking to.
 *
 * The shape of this file is set by one problem: nobody may read anybody
 * else's answer while the round is open, or the game is pointless. So
 *
 * 1. There is no read permission on the room node itself — read rules cascade
 *    downward, and a read on the room would expose every answer inside it.
 *    Each child path is subscribed to separately and reassembled locally.
 *
 * 2. `answers/$uid` is readable by its owner at any time. The `answers` node
 *    ITSELF is readable only once the room reaches `reveal` — a separate rule,
 *    because read rules cascade down but do not aggregate up: granting a read
 *    on every child does not grant a read of the parent, and scoring is one
 *    read of the parent.
 *
 *    Which leaves a chicken and egg: scoring needs the answers, but the
 *    answers only open at the reveal. It is solved with `round/answered/$uid`
 *    — a public flag carrying no content, just the fact that somebody has
 *    submitted. That is enough to know when the round is complete, and to draw
 *    "5 of 8 in" while it runs. The host flips the room to `reveal`, which
 *    opens the answers, and only then works out the score.
 */
import { initializeApp, getApps } from 'firebase/app'
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth'
import {
  getDatabase,
  ref as dbRef,
  get,
  remove,
  set,
  update,
  push,
  onValue,
  onDisconnect,
  runTransaction,
} from 'firebase/database'
import { firebaseConfig, INDEX, ROOMS, ROOM_TTL_MS } from './firebaseConfig.js'
import { staleCodes } from './sweep.js'
import { makeRoomCode, seatOrder, successorHost } from './room.js'
import {
  DEFAULT_ROUNDS,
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
import { cleanAnswer, cleanQuestion, isAnswered } from './match.js'

const DEFAULT_SETTINGS = { rounds: DEFAULT_ROUNDS, answerSeconds: 0 }

let app = null
let authReady = null

function boot() {
  if (!app) app = getApps()[0] ?? initializeApp(firebaseConfig)
  const auth = getAuth(app)
  if (!authReady) {
    authReady = new Promise((resolve, reject) => {
      const stop = onAuthStateChanged(auth, (user) => {
        if (user) {
          stop()
          resolve(user.uid)
        }
      })
      signInAnonymously(auth).catch(() => {
        stop()
        reject(
          new RoomError(
            'no-auth',
            'Could not sign in. Anonymous sign-in may be off for this Firebase project.',
          ),
        )
      })
    })
  }
  return { db: getDatabase(app), authReady }
}

/** History and chat are push-keyed in the database; the UI wants an array. */
function toArray(obj) {
  if (!obj) return []
  return Object.entries(obj)
    .sort(([ka, a], [kb, b]) => (a.at ?? 0) - (b.at ?? 0) || (ka < kb ? -1 : 1))
    .map(([, v]) => v)
}

function blankRound() {
  return { creatorUid: null, question: '', openedAt: 0, deadline: null, answered: {}, answers: {} }
}

export function createFirebaseTransport() {
  const { db, authReady: ready } = boot()

  let me = null
  let code = ''
  let unsubs = []
  const answerUnsubs = new Map()
  const listeners = new Set()

  // Local mirror, assembled from the child paths we are allowed to read.
  let mirror = {
    code: '',
    status: 'lobby',
    hostId: null,
    settings: { ...DEFAULT_SETTINGS },
    roundNo: 1,
    totals: {},
    scores: {},
    players: {},
    order: [],
    round: blankRound(),
    history: [],
    chat: [],
  }

  const at = (p) => dbRef(db, `${ROOMS}/${code}${p ? `/${p}` : ''}`)
  const emit = () => {
    mirror.order = seatOrder(mirror.players)
    const snap = { ...mirror, round: { ...mirror.round } }
    listeners.forEach((cb) => cb(snap))
  }

  /**
   * Subscribe to the answers we are allowed to see: always our own, and
   * everybody's once the round has been called. A denied read is the rule
   * doing its job, so it must never take the game down.
   */
  function watchAnswers() {
    const open = ['reveal', 'done'].includes(mirror.status)
    const wanted = new Set(open ? Object.keys(mirror.players) : me ? [me] : [])

    for (const [uid, off] of answerUnsubs) {
      if (!wanted.has(uid)) {
        off()
        answerUnsubs.delete(uid)
        delete mirror.round.answers[uid]
      }
    }
    for (const uid of wanted) {
      if (answerUnsubs.has(uid)) continue
      const off = onValue(
        at(`answers/${uid}`),
        (s) => {
          if (s.exists()) mirror.round.answers[uid] = s.val()
          else delete mirror.round.answers[uid]
          emit()
        },
        () => {},
      )
      answerUnsubs.set(uid, off)
    }
  }

  function attach() {
    const child = (path, apply) =>
      onValue(at(path), (s) => {
        apply(s.val())
        if (['players', 'meta', 'round'].includes(path)) watchAnswers()
        emit()
      })

    unsubs = [
      child('meta', (v) => {
        mirror.status = v?.status ?? 'lobby'
        mirror.hostId = v?.hostId ?? null
        mirror.settings = { ...DEFAULT_SETTINGS, ...(v?.settings ?? {}) }
        mirror.roundNo = v?.roundNo ?? 1
        mirror.totals = v?.totals ?? {}
        mirror.scores = v?.scores ?? {}
        mirror.code = code
      }),
      child('players', (v) => {
        mirror.players = v ?? {}
      }),
      child('round', (v) => {
        // `answers` is stitched in by watchAnswers, so it survives this write.
        mirror.round = { ...blankRound(), ...(v ?? {}), answers: mirror.round.answers }
      }),
      child('history', (v) => {
        mirror.history = toArray(v)
      }),
      child('chat', (v) => {
        mirror.chat = toArray(v)
      }),
    ]
  }

  async function join(roomCode, name) {
    me = await ready
    code = roomCode
    const meta = await get(at('meta'))
    if (!meta.exists()) throw new RoomError('no-room', `No room with the code ${roomCode}.`)

    const players = (await get(at('players'))).val() ?? {}
    const alreadyIn = Boolean(players[me])

    // Somebody already in the room is reconnecting, not joining: a refreshed
    // phone must be able to get back to the game it is in.
    if (meta.val().status !== 'lobby' && !alreadyIn) {
      throw new RoomError('in-progress', 'That game has already started.')
    }
    if (!alreadyIn && Object.keys(players).length >= 8) {
      throw new RoomError('full', 'That room is full.')
    }

    await set(at(`players/${me}`), {
      name: alreadyIn ? players[me].name : String(name || 'Player').slice(0, 14),
      joinedAt: players[me]?.joinedAt ?? Date.now(),
      online: true,
    })
    onDisconnect(at(`players/${me}/online`)).set(false)
    attach()
    return code
  }

  /**
 * Read every answer in one go, now that the reveal has opened them. This is
 * the read the `answers` node's own rule exists for.
 */
  async function readAnswers() {
    const snap = await get(at('answers'))
    return snap.val() ?? {}
  }

  /** The room as the reducer wants it, with whatever answers we can see. */
  const snapshot = (answers = mirror.round.answers) => ({
    ...mirror,
    order: seatOrder(mirror.players),
    round: { ...mirror.round, answers },
  })

  return {
    get me() {
      return me
    },
    get code() {
      return code
    },

    subscribe(cb) {
      listeners.add(cb)
      cb(snapshot())
      return () => listeners.delete(cb)
    },

    async create(name, settings) {
      me = await ready
      // Claim the code with a transaction rather than check-then-write: two
      // phones opening a room at the same instant could otherwise both see a
      // free code and both take it. It is also one round trip instead of two.
      for (let tries = 0; tries < 5; tries++) {
        const candidate = makeRoomCode()
        const claim = await runTransaction(dbRef(db, `${ROOMS}/${candidate}/meta`), (cur) =>
          cur
            ? undefined // somebody is already in there; back off and reroll
            : {
                status: 'lobby',
                hostId: me,
                settings: { ...DEFAULT_SETTINGS, ...(settings ?? {}) },
                roundNo: 1,
                createdAt: Date.now(),
              },
        )
        if (!claim.committed) continue

        code = candidate
        await update(at(''), {
          round: blankRound(),
          [`players/${me}`]: {
            name: String(name || 'Player').slice(0, 14),
            joinedAt: Date.now(),
            online: true,
          },
        })
        onDisconnect(at(`players/${me}/online`)).set(false)
        attach()

        // Index entry and sweep are both best-effort and deliberately not
        // awaited: cleanup must never slow down or fail opening a room.
        set(dbRef(db, `${INDEX}/${code}`), { at: Date.now() }).catch(() => {})
        sweepAbandoned(code).catch(() => {})
        return code
      }
      throw new RoomError('no-code', 'Could not open a room. Try again.')
    },

    join,

    /** Host: open round one. */
    async start() {
      const next = startRoom(snapshot({}), { at: Date.now() })
      set(dbRef(db, `${INDEX}/${code}`), { at: Date.now() }).catch(() => {})
      await update(at(''), {
        'meta/status': next.status,
        'meta/roundNo': next.roundNo,
        'meta/totals': {},
        'meta/scores': {},
        round: { ...blankRound(), creatorUid: next.round.creatorUid, openedAt: next.round.openedAt },
        answers: null,
        history: null,
      })
    },

    /**
     * The author commits question and answer together. The answer goes to
     * `answers/<me>`, which nobody else can read yet; the question and the
     * flag are public, because the room needs both to get going.
     */
    async submitQuestion(question, answer) {
      const now = Date.now()
      const next = submitQuestion(snapshot(), { by: me, question, answer, at: now })
      await update(at(''), {
        'meta/status': 'answering',
        round: {
          creatorUid: me,
          question: cleanQuestion(question),
          openedAt: now,
          deadline: next.round.deadline,
          answered: { [me]: true },
        },
        [`answers/${me}`]: { text: cleanAnswer(answer), at: now },
      })
    },

    /**
     * One player's answer, written straight to their own private path. The
     * transaction on the flag is what stops a double submission from a phone
     * that tapped twice on a slow connection.
     */
    async submitAnswer(text) {
      const now = Date.now()
      // Validated against the reducer first, so the UI gets the same message
      // whichever transport it is on.
      submitAnswer(snapshot(), { by: me, text, at: now }, { autoClose: false })

      const claimed = await runTransaction(at(`round/answered/${me}`), (cur) =>
        cur ? undefined : true,
      )
      if (!claimed.committed) throw new RoomError('already-answered', 'You have already answered.')
      await set(at(`answers/${me}`), { text: cleanAnswer(text), at: now })
    },

    /** Is everybody in? Read from the public flags, which carry no content. */
    everyoneAnswered() {
      const flags = mirror.round?.answered ?? {}
      const order = seatOrder(mirror.players)
      return order.length > 0 && order.every((uid) => flags[uid])
    },

    answeredCount() {
      const flags = mirror.round?.answered ?? {}
      return seatOrder(mirror.players).filter((uid) => flags[uid]).length
    },

    /**
     * Host: call the round. Two steps, and they must be in this order —
     * flipping the status is what opens the answers for reading, and the
     * score cannot be worked out until they are open.
     */
    async closeNow() {
      if (!['answering', 'reveal'].includes(mirror.status)) return
      if (mirror.status === 'answering') await set(at('meta/status'), 'reveal')

      const answers = await readAnswers()
      const next = closeRound(snapshot(answers), { at: Date.now() })

      const patch = {
        'meta/status': next.status,
        'meta/scores': next.scores,
        'meta/totals': next.totals,
        'round/deadline': null,
      }
      const entry = next.history[next.history.length - 1]
      if (entry) patch[`history/${push(at('history')).key}`] = entry
      await update(at(''), patch)
    },

    /** Host: on to the next round, with a clean slate of answers. */
    async nextRound() {
      const next = advanceRound(snapshot(), { at: Date.now() })
      await update(at(''), {
        'meta/status': next.status,
        'meta/roundNo': next.roundNo,
        'meta/scores': {},
        round: { ...blankRound(), creatorUid: next.round.creatorUid, openedAt: next.round.openedAt },
        answers: null,
      })
    },

    /** Host only. The rule allows the write; the reducer decides if it is legal. */
    async kick(uid) {
      const next = kickPlayer(snapshot(), { by: me, uid, at: Date.now() })
      const patch = {
        [`players/${uid}`]: null,
        [`answers/${uid}`]: null,
        [`round/answered/${uid}`]: null,
        [`meta/totals/${uid}`]: null,
        'meta/status': next.status,
      }
      // A round that had to be re-opened needs its author and answers reset.
      if (next.status === 'writing') {
        patch.round = {
          ...blankRound(),
          creatorUid: next.round.creatorUid,
          openedAt: next.round.openedAt,
        }
        patch.answers = null
      }
      await update(at(''), patch)
      // Losing the last outstanding answer ends the round; we are the host,
      // so it falls to us to settle it.
      if (next.status === 'reveal') await this.closeNow()
    },

    async setSettings(next) {
      await update(at('meta'), { settings: { ...mirror.settings, ...next } })
    },

    async sendChat(text) {
      const msg = chatMessage({
        uid: me,
        name: mirror.players?.[me]?.name ?? '',
        text,
        at: Date.now(),
      })
      if (msg) await set(dbRef(db, `${ROOMS}/${code}/chat/${push(at('chat')).key}`), msg)
    },

    async leave() {
      if (!me || !code) return
      try {
        // Hand the room on before going, so nobody is left in a lobby that
        // can never be started.
        if (mirror.hostId === me) {
          const heir = successorHost(mirror.players, seatOrder(mirror.players), me)
          if (heir) await set(at('meta/hostId'), heir)
        }
        await set(at(`players/${me}/online`), false)
      } catch {
        /* already gone */
      }
    },

    /**
     * Take over from a host who vanished without saying goodbye. The
     * transaction is what stops two devices claiming it at once: the second
     * sees the host id already changed and backs off.
     */
    async claimHost(fromUid) {
      const res = await runTransaction(at('meta/hostId'), (cur) =>
        cur === fromUid ? me : undefined,
      )
      return res.committed
    },

    destroy() {
      unsubs.forEach((off) => off())
      answerUnsubs.forEach((off) => off())
      answerUnsubs.clear()
      unsubs = []
      listeners.clear()
    },

    get authorUid() {
      return authorUid(snapshot())
    },
  }
}

/**
 * Remove rooms nobody has touched in a long time, plus their index entries.
 *
 * Runs opportunistically whenever somebody opens a room, which means the
 * database tidies itself in proportion to how much it is used, with no
 * scheduled job and no paid plan. Every step is allowed to fail quietly: a
 * failed sweep must never be visible to somebody trying to play.
 */
export async function sweepAbandoned(keepCode = null, { now = Date.now() } = {}) {
  const { db, authReady: ready } = boot()
  await ready
  const snap = await get(dbRef(db, INDEX))
  const codes = staleCodes(snap.val(), {
    now,
    ttlMs: ROOM_TTL_MS,
    keep: keepCode ? [keepCode] : [],
  })
  const removed = []
  for (const code of codes) {
    try {
      await remove(dbRef(db, `${ROOMS}/${code}`))
      await remove(dbRef(db, `${INDEX}/${code}`))
      removed.push(code)
    } catch {
      // Most likely the rules have not been republished yet. Stop rather than
      // hammer the database with writes that will all be refused.
      break
    }
  }
  return removed
}
