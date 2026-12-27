/**
 * Checks that a browser-style client can actually run a room.
 *
 * Run it after changing the Realtime Database rules:
 *   node scripts/check-db.mjs
 *
 * It signs in anonymously exactly like the game does, then exercises every
 * path the game writes, including the one rule the whole design rests on:
 * you must NOT be able to read somebody else's answer while the round is
 * open, and you MUST be able to once the round has been called.
 */
import { initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously } from 'firebase/auth'
import { getDatabase, ref as dbRef, set, get, remove } from 'firebase/database'
import { firebaseConfig, ROOMS } from '../src/lib/firebaseConfig.js'

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getDatabase(app)

const code = Array.from(
  { length: 6 },
  () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)],
).join('')

let failed = false
const ok = (m) => console.log(`\u2713 ${m}`)
const bad = (m, e) => {
  failed = true
  console.error(`\u2717 ${m}${e ? `: ${e.code || e.message}` : ''}`)
}

let uid
try {
  const cred = await signInAnonymously(auth)
  uid = cred.user.uid
  ok(`anonymous sign-in  uid=${uid}`)
} catch (e) {
  bad('anonymous sign-in', e)
  console.error('  Enable it: Firebase console -> Authentication -> Sign-in method -> Anonymous')
  process.exit(1)
}

const room = `${ROOMS}/${code}`
const at = (p) => dbRef(db, `${room}/${p}`)
const OTHER = 'someone-else'

try {
  await set(at('meta'), {
    status: 'answering',
    hostId: uid,
    settings: { rounds: 5, answerSeconds: 0 },
    roundNo: 1,
    createdAt: Date.now(),
  })
  await set(at(`players/${uid}`), { name: 'check', joinedAt: Date.now(), online: true })
  await set(at('round'), {
    creatorUid: uid,
    question: 'Name a check.',
    openedAt: Date.now(),
    deadline: null,
    answered: { [uid]: true, [OTHER]: true },
  })
  await set(at(`answers/${uid}`), { text: 'mine', at: Date.now() })
  await set(at(`answers/${OTHER}`), { text: 'theirs', at: Date.now() })
  ok(`write ${room}/{meta,players,round,answers}`)
} catch (e) {
  bad(`write ${room}`, e)
  console.error('\n  The mindmatchRooms rules are probably not published yet. From this repo:')
  console.error('    npm run rules:publish')
  console.error('  or by hand:')
  console.error('    npx firebase-tools login')
  console.error('    npx firebase-tools deploy --only database --project guessmynum\n')
  process.exit(1)
}

for (const path of ['meta', 'players', 'round', 'history', 'chat']) {
  try {
    await get(at(path))
    ok(`read ${path}`)
  } catch (e) {
    bad(`read ${path}`, e)
  }
}

// The public flags must be readable: they are how the room knows everybody
// is in without anyone seeing what was typed.
try {
  const snap = await get(at('round/answered'))
  snap.exists() ? ok('read the answered flags') : bad('answered flags came back empty')
} catch (e) {
  bad('read the answered flags', e)
}

// Your own answer is always yours to read.
try {
  const snap = await get(at(`answers/${uid}`))
  snap.exists() ? ok('read own answer while the round is open') : bad('own answer came back empty')
} catch (e) {
  bad('read own answer while the round is open', e)
}

// And the answers node as a whole must NOT be, or one read takes the lot.
try {
  await get(at('answers'))
  bad('read the WHOLE answers node mid-round - the privacy rule is NOT in force')
} catch {
  ok('the answers node as a whole is denied while the round is open')
}

// Somebody else's must NOT be, while the round is open. This is the game.
try {
  await get(at(`answers/${OTHER}`))
  bad("read ANOTHER player's answer mid-round - the privacy rule is NOT in force")
} catch {
  ok("another player's answer is denied while the round is open")
}

// ...and must be once the round has been called, or nothing can be scored.
try {
  await set(at('meta/status'), 'reveal')
  const snap = await get(at(`answers/${OTHER}`))
  snap.exists()
    ? ok("another player's answer is released at the reveal")
    : bad("another player's answer still hidden at the reveal")
} catch (e) {
  bad("another player's answer at the reveal", e)
}

// And the whole answers node in ONE read, which is what the host does to
// score the round. Read rules cascade down but do not aggregate up: a grant
// on every answers/$uid child does NOT grant a read of the answers parent,
// so this needs its own rule and is the check that caught its absence.
try {
  const snap = await get(at('answers'))
  Object.keys(snap.val() ?? {}).length === 2
    ? ok('read every answer in one go at the reveal')
    : bad('could not read the full answer set at the reveal')
} catch (e) {
  bad('read every answer in one go at the reveal', e)
}

try {
  await remove(dbRef(db, room))
  ok('cleaned up')
} catch (e) {
  bad('cleanup', e)
}

console.log(failed ? '\nFAILED' : '\nAll good.')
process.exit(failed ? 1 : 0)
