# Mind Match

A party game for 3–8 players, built with Vue 3, Pinia, Tailwind and Firebase
Realtime Database.

Each round one player writes a question **and their own answer to it**.
Everyone else answers it blind, in one or two words, trying **not** to land on
what the author wrote.

| | |
| --- | --- |
| The author | **1** for asking, plus **1** per player they caught |
| Caught — said what the author said | **0** |
| Got away — said anything else | **1** |

> Shashi asks *"Name something you drink from"* and answers **Bottle**. Four
> of the seven others say Bottle too and score nothing, handing Shashi 4
> points on top of his 1 for asking. The three who said Cup or Glass score 1
> each.

Matching another *player* pays nothing — only the author's answer matters. The
author wants to be guessed; everybody else wants to dodge, and the question
passes on every round so you play both sides.

The full rules, including what counts as the same answer, are in
**[RULES.md](RULES.md)**.

## Two ways to play

- **Online** — everyone on their own phone, joined by a six-character room
  code. Scores, the question and the reveal stay in step across every device.
- **Pass & play** — one phone handed round the table, with a handoff card
  between every player so nobody sees anybody else's answer. Works offline
  once the page has loaded.

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # 113 tests
npm run build
```

`?demo=1` fills a room with bots on this device, so you can see a whole round
without finding seven other people. `?bots=2` shrinks the table.

## How it is put together

The game logic is pure and lives apart from both the network and the UI, which
is what makes the same code run a live room, a pass-and-play game and a test.

| | |
| --- | --- |
| `src/lib/match.js` | Normalising answers, validating them, scoring them. The heart of the game. |
| `src/lib/online.js` | The round reducer: snapshot in, next snapshot out. |
| `src/lib/firebaseTransport.js` | The live room, over Realtime Database. |
| `src/lib/mockTransport.js` | The same surface, backed by bots on this device. |
| `src/stores/room.js` | The online game as the UI sees it. |
| `src/stores/game.js` | The pass-and-play game, same scoring core. |
| `src/views/` | Screens, split into `online/` and `local/`. |

### Keeping answers hidden

The one thing that would ruin the game is reading somebody else's answer
before you have given yours, so the database rules — not the client — are what
prevent it.

`answers/$uid` is readable **by its owner** at any time. The `answers` node
itself is readable **only once the round has been called** — and that is a
second, separate rule, because Realtime Database read rules cascade *down* but
do not aggregate *up*: granting a read on every child does not grant a read of
the parent, and scoring is one read of the parent. Getting this wrong fails
silently until a round tries to settle, which is why
`scripts/check-db.mjs` asserts both halves.

That leaves a chicken and egg: scoring needs the answers, but the answers only
open at the reveal. It is solved with `round/answered/$uid`, a public flag that
carries no content — just the fact that somebody has submitted. That is enough
to know when the round is complete, and to draw *"5 of 8 in"* while it runs.
The host flips the room to `reveal`, which opens the answers, and only then
works out the score.

## Firebase

The app shares the `guessmynum` project with CineGuess and Who Am I, and owns
two top-level paths of its own: `mindmatchRooms` and `mindmatchIndex`. The web
config in `src/lib/firebaseConfig.js` is a public identifier, not a secret —
access is controlled by `database.rules.json`.

**Online play does not work until those rules are published.** Until then the
app says so on the home screen and offers the bot demo instead.

```bash
npm run rules:publish          # deploy the rules, then verify them
DRY_RUN=1 npm run rules:publish  # show what would go up, change nothing
node scripts/check-db.mjs      # verify only
npm run rooms:sweep -- --dry   # list abandoned rooms
```

A rules deploy replaces the **whole** project ruleset, so
`database.rules.json` carries CineGuess's `rooms`/`groupRooms` and Who Am I's
`whoamiRooms` forward unchanged. Do not delete them.

Rooms are swept after 12 hours of being untouched, opportunistically whenever
somebody opens a new one, so there is no scheduled job to run.
