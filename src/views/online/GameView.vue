<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import RoundBreakdown from '../../components/RoundBreakdown.vue'
import Icon from '../../components/Icon.vue'

const room = useRoomStore()

const chatBox = ref(null)

const TABS = [
  { id: 'round', icon: 'bulb', label: 'Round' },
  { id: 'players', icon: 'users', label: 'Players' },
  { id: 'board', icon: 'trophy', label: 'Board' },
  { id: 'chat', icon: 'chat', label: 'Chat' },
]

// The clock turns red for the last ten seconds, which is the only cue most
// people need to stop deliberating and type something.
const urgent = computed(() => room.secondsLeft !== null && room.secondsLeft <= 10)

watch(
  () => room.chat.length,
  async () => {
    if (room.tab !== 'chat') return
    await nextTick()
    chatBox.value?.scrollTo({ top: chatBox.value.scrollHeight })
  },
)
</script>

<template>
  <div class="flex flex-1 flex-col">
    <!-- Round header -->
    <div class="flex items-center justify-between gap-2 px-1">
      <span class="pill bg-white/20 text-white">
        Round <strong class="text-sunny">{{ room.roundNo }}</strong> / {{ room.roundsTotal }}
      </span>
      <span
        v-if="room.secondsLeft !== null"
        class="pill"
        :class="urgent ? 'bg-coral text-white animate-ring-pulse' : 'bg-white/20 text-white'"
      >
        <Icon name="clock" :size="15" /> {{ room.secondsLeft }}s
      </span>
      <span v-else-if="room.phase === 'answer'" class="pill bg-white/20 text-white">
        {{ room.answeredCount }} / {{ room.order.length }} in
      </span>
    </div>

    <!-- ───────────────── Round panel ───────────────── -->
    <div v-if="room.tab === 'round'" class="mt-3 flex flex-1 flex-col">
      <!-- Writing: the author composes; everybody else waits. -->
      <template v-if="room.phase === 'write'">
        <div v-if="room.iAmAuthor" class="card p-5">
          <span class="pill bg-tangerine text-white">
            <Icon name="bulb" :size="15" /> Your round
          </span>
          <h2 class="mt-2 font-display text-2xl font-bold leading-tight text-ink">
            Write a question
          </h2>
          <p class="mt-1 text-sm leading-snug text-ink-soft">
            Then answer it yourself. You get 1 point for asking, and 1 more for every player
            who lands on the same answer as you — so pick the one most of the room will
            think of.
          </p>

          <label class="mt-4 block">
            <span class="font-display text-sm font-semibold text-ink-soft">The question</span>
            <textarea
              v-model="room.questionDraft"
              rows="2"
              :maxlength="room.maxQuestion"
              placeholder="Name a popular superhero."
              class="mt-1.5 w-full resize-none rounded-2xl border-2 border-surface-sink bg-surface px-4 py-3 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
            />
          </label>

          <button
            type="button"
            class="flex items-center gap-1.5 font-display text-sm font-bold text-violet-600 transition hover:text-violet-800"
            @click="room.suggestPrompt()"
          >
            <Icon name="sparkle" :size="16" /> Give me one
          </button>

          <label class="mt-4 block">
            <span class="flex items-baseline justify-between gap-2">
              <span class="font-display text-sm font-semibold text-ink-soft">
                Your answer <span class="text-ink-faint">— secret until the reveal</span>
              </span>
              <span
                class="font-display text-xs font-bold"
                :class="room.authorAnswerProblem ? 'text-coral' : 'text-ink-faint'"
              >
                {{ room.authorAnswerWords }}/{{ room.maxWords }} words
              </span>
            </span>
            <input
              v-model="room.authorAnswerDraft"
              type="text"
              :maxlength="room.maxAnswer"
              spellcheck="false"
              placeholder="Bottle"
              class="mt-1.5 h-12 w-full rounded-2xl border-2 bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:outline-none"
              :class="
                room.authorAnswerProblem
                  ? 'border-coral focus:border-coral'
                  : 'border-surface-sink focus:border-violet-500'
              "
              @keyup.enter="room.sendQuestion()"
            />
            <span
              class="mt-1 block font-display text-xs font-bold"
              :class="room.authorAnswerProblem ? 'text-coral' : 'text-ink-faint'"
            >
              {{ room.authorAnswerProblem ?? 'One or two words only.' }}
            </span>
          </label>

          <PopButton
            tone="grass"
            size="lg"
            block
            class="mt-4"
            :disabled="room.busy"
            @click="room.sendQuestion()"
          >
            <Icon name="play" :size="20" /> Put it to the room
          </PopButton>
        </div>

        <div v-else class="card flex flex-1 flex-col items-center justify-center p-8 text-center">
          <PlayerAvatar :seed="room.authorUid ?? 'x'" :size="78" ring="turn" class="animate-bob" />
          <h2 class="mt-4 font-display text-2xl font-bold leading-tight text-ink">
            {{ room.authorName }} is writing
          </h2>
          <p class="mt-1.5 text-sm leading-snug text-ink-soft">
            They're thinking of a question — and the answer they hope you'll give.
          </p>
          <div class="mt-5 flex gap-1.5" aria-hidden="true">
            <span
              v-for="i in 3"
              :key="i"
              class="h-2.5 w-2.5 rounded-full bg-violet-400 animate-bob"
              :style="{ animationDelay: `${i * 140}ms` }"
            />
          </div>
        </div>
      </template>

      <!-- Answering: the question is up. -->
      <template v-else-if="room.phase === 'answer'">
        <div class="card p-5">
          <div class="flex items-center gap-2">
            <PlayerAvatar :seed="room.authorUid ?? 'x'" :size="32" />
            <span class="font-display text-sm font-bold text-ink-soft">
              {{ room.authorName }} asks
            </span>
          </div>
          <h2 class="mt-2 font-display text-2xl font-bold leading-tight text-ink">
            {{ room.question }}
          </h2>

          <template v-if="!room.hasAnswered">
            <p class="mt-4 rounded-2xl bg-sunny/20 px-3 py-2 text-center text-xs font-bold text-ink">
              Try NOT to say what {{ room.authorName }} said. Anything else scores you a point.
            </p>

            <label class="mt-3 block">
              <span class="flex items-baseline justify-between gap-2">
                <span class="font-display text-sm font-semibold text-ink-soft">Your answer</span>
                <span
                  class="font-display text-xs font-bold"
                  :class="room.answerDraftProblem ? 'text-coral' : 'text-ink-faint'"
                >
                  {{ room.answerDraftWords }}/{{ room.maxWords }} words
                </span>
              </span>
              <input
                v-model="room.answerDraft"
                type="text"
                :maxlength="room.maxAnswer"
                spellcheck="false"
                autofocus
                placeholder="One or two words"
                class="mt-1.5 h-14 w-full rounded-2xl border-2 bg-surface px-4 text-center font-display text-xl font-bold text-ink placeholder:font-body placeholder:text-base placeholder:font-normal placeholder:text-ink-faint focus:outline-none"
                :class="
                  room.answerDraftProblem
                    ? 'border-coral focus:border-coral'
                    : 'border-surface-sink focus:border-violet-500'
                "
                @keyup.enter="room.sendAnswer()"
              />
              <span
                class="mt-1 block text-center font-display text-xs font-bold"
                :class="room.answerDraftProblem ? 'text-coral' : 'text-ink-faint'"
              >
                {{ room.answerDraftProblem ?? 'One or two words only.' }}
              </span>
            </label>
            <PopButton
              tone="grass"
              size="lg"
              block
              class="mt-3"
              :disabled="room.busy || Boolean(room.answerDraftProblem)"
              @click="room.sendAnswer()"
            >
              <Icon name="check" :size="20" :stroke="3" /> Lock it in
            </PopButton>
            <p class="mt-2 text-center text-xs text-ink-faint">
              You can't change it once it's in.
            </p>
          </template>

          <template v-else>
            <div class="mt-5 rounded-3xl bg-grass/10 p-4 text-center">
              <span class="pill bg-grass text-white"><Icon name="check" :size="14" /> Locked in</span>
              <p class="mt-2 font-display text-2xl font-bold text-ink">{{ room.myAnswer }}</p>
            </div>
          </template>
        </div>

        <!-- Who we are still waiting on. -->
        <div class="card mt-3 p-4">
          <div class="flex items-center justify-between">
            <p class="font-display text-sm font-bold text-ink-soft">
              {{ room.answeredCount }} of {{ room.order.length }} answered
            </p>
            <span v-if="room.waitingOn.length" class="text-xs font-semibold text-ink-faint">
              waiting for {{ room.waitingOn.join(', ') }}
            </span>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            <div v-for="uid in room.order" :key="uid" class="relative">
              <PlayerAvatar
                :seed="uid"
                :size="42"
                :ring="room.answeredFlags[uid] ? 'done' : 'dim'"
              />
              <span
                v-if="room.answeredFlags[uid]"
                class="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-grass text-white ring-2 ring-white"
              >
                <Icon name="check" :size="11" :stroke="3" />
              </span>
            </div>
          </div>
          <PopButton
            v-if="room.isHost && room.waitingOn.length"
            tone="lilac"
            size="sm"
            block
            class="mt-3"
            @click="room.closeNow()"
          >
            Call time and score it
          </PopButton>
        </div>
      </template>

      <!-- Reveal -->
      <template v-else-if="room.phase === 'reveal'">
        <div v-if="room.scoring" class="card flex flex-1 items-center justify-center p-8">
          <p class="font-display text-lg font-bold text-ink-soft">Working out the score…</p>
        </div>

        <template v-else>
          <div class="card p-5">
            <p class="font-display text-sm font-bold text-ink-soft">
              {{ room.lastRound?.creatorName || room.authorName }} asked
            </p>
            <h2 class="mt-1 font-display text-xl font-bold leading-tight text-ink">
              {{ room.lastRound?.question || room.question }}
            </h2>

            <div
              class="mt-4 rounded-3xl p-4 text-center"
              :class="room.myRoundScore > 0 ? 'bg-grass/10' : 'bg-surface'"
            >
              <p class="font-display text-sm font-bold text-ink-soft">You scored</p>
              <p
                class="font-display text-4xl font-bold"
                :class="room.myRoundScore > 0 ? 'text-grass-deep' : 'text-ink-faint'"
              >
                +{{ room.myRoundScore }}
              </p>
            </div>

            <RoundBreakdown
              class="mt-5"
              :rows="room.breakdown"
              :mine="room.me"
              :author-name="room.lastRound?.creatorName ?? room.authorName"
              :author-answer="room.authorAnswer"
              :caught="room.caughtCount"
            />
          </div>

          <PopButton
            v-if="room.isHost"
            tone="grass"
            size="lg"
            block
            class="mt-3"
            :disabled="room.busy"
            @click="room.nextRound()"
          >
            <Icon name="play" :size="20" />
            Round {{ room.roundNo + 1 }} — {{ room.players[room.order[room.roundNo % room.order.length]]?.name }} asks
          </PopButton>
          <p v-else class="mt-3 text-center text-sm font-semibold text-white/70">
            Waiting for the host to start the next round…
          </p>
        </template>
      </template>
    </div>

    <!-- ───────────────── Players ───────────────── -->
    <div v-else-if="room.tab === 'players'" class="card mt-3 p-4">
      <ul class="divide-y divide-surface-sink">
        <li v-for="(uid, i) in room.order" :key="uid" class="flex items-center gap-3 py-2.5">
          <PlayerAvatar :seed="uid" :size="40" :ring="uid === room.authorUid ? 'turn' : ''" />
          <div class="min-w-0 flex-1">
            <p class="truncate font-display text-base font-bold text-ink">
              {{ room.players[uid]?.name }}
              <span v-if="uid === room.me" class="text-ink-faint">(you)</span>
            </p>
            <p class="text-xs font-semibold text-ink-soft">
              <span v-if="uid === room.authorUid" class="text-tangerine">asking this round</span>
              <span v-else-if="uid === room.room?.hostId">host</span>
              <span v-else>seat {{ i + 1 }}</span>
              <span v-if="room.players[uid]?.online === false" class="text-coral"> · offline</span>
            </p>
          </div>
          <button
            v-if="room.isHost && uid !== room.me"
            type="button"
            class="rounded-xl px-2 py-1 font-display text-xs font-bold text-coral transition hover:bg-coral/10"
            @click="room.kick(uid)"
          >
            Remove
          </button>
        </li>
      </ul>
    </div>

    <!-- ───────────────── Board ───────────────── -->
    <div v-else-if="room.tab === 'board'" class="card mt-3 p-4">
      <h2 class="font-display text-lg font-bold text-ink">Standings</h2>
      <ul class="mt-2 divide-y divide-surface-sink">
        <li v-for="(p, i) in room.matchTable" :key="p.uid" class="flex items-center gap-3 py-2.5">
          <span
            class="grid h-8 w-8 shrink-0 place-items-center rounded-xl font-display text-sm font-bold"
            :class="i === 0 && p.total > 0 ? 'bg-sunny text-ink' : 'bg-surface text-ink-faint'"
          >
            {{ i + 1 }}
          </span>
          <PlayerAvatar :seed="p.uid" :size="36" />
          <p class="min-w-0 flex-1 truncate font-display text-base font-bold text-ink">
            {{ p.name }}<span v-if="p.uid === room.me" class="text-ink-faint"> (you)</span>
          </p>
          <span v-if="p.round > 0" class="pill bg-grass/15 text-grass-deep">+{{ p.round }}</span>
          <strong class="w-10 text-right font-display text-xl font-bold text-ink">
            {{ p.total }}
          </strong>
        </li>
      </ul>
    </div>

    <!-- ───────────────── Chat ───────────────── -->
    <div v-else-if="room.tab === 'chat'" class="card mt-3 flex flex-1 flex-col p-4">
      <div ref="chatBox" class="no-bar min-h-[12rem] flex-1 space-y-2 overflow-y-auto">
        <p v-if="!room.chat.length" class="py-8 text-center text-sm text-ink-faint">
          Nothing said yet.
        </p>
        <div
          v-for="(m, i) in room.chat"
          :key="i"
          class="flex gap-2"
          :class="m.uid === room.me ? 'flex-row-reverse' : ''"
        >
          <PlayerAvatar :seed="m.uid" :size="28" class="mt-0.5 shrink-0" />
          <div
            class="max-w-[76%] rounded-2xl px-3 py-1.5"
            :class="m.uid === room.me ? 'bg-violet-600 text-white' : 'bg-surface text-ink'"
          >
            <p
              class="font-display text-[0.7rem] font-bold"
              :class="m.uid === room.me ? 'text-white/70' : 'text-ink-faint'"
            >
              {{ m.name }}
            </p>
            <p class="break-words text-sm font-semibold">{{ m.text }}</p>
          </div>
        </div>
      </div>
      <div class="mt-3 grid grid-cols-[1fr_auto] gap-2">
        <input
          v-model="room.chatDraft"
          type="text"
          maxlength="200"
          placeholder="Say something"
          class="h-11 w-full rounded-2xl border-2 border-surface-sink bg-surface px-3 font-body text-sm font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
          @keyup.enter="room.sendChat()"
        />
        <PopButton tone="violet" size="sm" :disabled="!room.chatDraft.trim()" @click="room.sendChat()">
          Send
        </PopButton>
      </div>
    </div>

    <!-- ───────────────── Tab bar ───────────────── -->
    <nav class="safe-b sticky bottom-0 mt-3 grid grid-cols-4 gap-1 pt-2">
      <button
        v-for="t in TABS"
        :key="t.id"
        type="button"
        class="relative flex flex-col items-center gap-0.5 rounded-2xl py-2 font-display text-[0.7rem] font-bold transition"
        :class="room.tab === t.id ? 'bg-white text-violet-700 shadow-card' : 'text-white/70'"
        :aria-pressed="room.tab === t.id"
        @click="room.openTab(t.id)"
      >
        <Icon :name="t.icon" :size="19" />
        {{ t.label }}
        <span
          v-if="t.id === 'chat' && room.unreadChat"
          class="absolute right-2 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-coral px-1 text-[0.6rem] text-white"
        >
          {{ room.unreadChat }}
        </span>
      </button>
    </nav>
  </div>
</template>
