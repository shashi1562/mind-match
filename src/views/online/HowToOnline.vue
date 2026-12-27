<script setup>
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import Icon from '../../components/Icon.vue'

const room = useRoomStore()

const steps = [
  {
    icon: 'bulb',
    tone: 'bg-tangerine',
    t: 'One of you writes',
    d: 'Each round a different player writes a question and their own answer to it. Nobody else sees either one yet.',
  },
  {
    icon: 'chat',
    tone: 'bg-sky',
    t: 'Everyone else answers',
    d: 'The question goes up on every phone, one or two words only. You are trying NOT to say what the author said.',
  },
  {
    icon: 'users',
    tone: 'bg-grass',
    t: 'Dodge, or be caught',
    d: 'Say something different and you score 1. Say what the author said and you score nothing — and you hand them a point.',
  },
  {
    icon: 'trophy',
    tone: 'bg-bubblegum',
    t: 'Most points wins',
    d: 'The author gets 1 for asking, plus 1 for everyone they caught. Scores carry across every round, and the question passes on each time.',
  },
]
</script>

<template>
  <div class="flex flex-1 flex-col">
    <h1 class="px-1 font-display text-3xl font-bold text-white">How to play</h1>
    <p class="mt-1 px-1 text-sm font-semibold text-white/70">
      One of you sets the trap. Everybody else walks around it.
    </p>

    <div class="card mt-4 p-5">
      <ol class="space-y-4">
        <li v-for="(s, i) in steps" :key="s.t" class="flex gap-3">
          <span
            class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white shadow-inset"
            :class="s.tone"
          >
            <Icon :name="s.icon" :size="22" />
          </span>
          <div class="min-w-0">
            <p class="font-display text-base font-bold leading-tight text-ink">
              {{ i + 1 }}. {{ s.t }}
            </p>
            <p class="mt-1 text-sm leading-snug text-ink-soft">{{ s.d }}</p>
          </div>
        </li>
      </ol>
    </div>

    <div class="card mt-4 p-5">
      <h2 class="font-display text-lg font-bold text-ink">A worked round</h2>
      <p class="mt-1.5 text-sm leading-snug text-ink-soft">
        Shashi writes <strong class="text-ink">“Name something you drink from”</strong> and
        answers <strong class="text-ink">Bottle</strong>. Eight are playing, so seven answer.
      </p>

      <ul class="mt-3 space-y-2 text-sm">
        <li class="flex items-center gap-2 rounded-2xl bg-coral/10 px-3 py-2">
          <span class="pill bg-coral text-white">4</span>
          <span class="flex-1 text-ink-soft">also said <strong class="text-ink">Bottle</strong></span>
          <strong class="font-display text-ink-faint">0 each</strong>
        </li>
        <li class="flex items-center gap-2 rounded-2xl bg-grass/10 px-3 py-2">
          <span class="pill bg-grass text-white">3</span>
          <span class="flex-1 text-ink-soft">said anything else</span>
          <strong class="font-display text-grass-deep">+1 each</strong>
        </li>
        <li class="flex items-center gap-2 rounded-2xl bg-sunny/25 px-3 py-2">
          <span class="pill bg-sunny text-ink">★</span>
          <span class="flex-1 text-ink-soft">
            Shashi: <strong class="text-ink">1</strong> for asking +
            <strong class="text-ink">4</strong> caught
          </span>
          <strong class="font-display text-ink">+5</strong>
        </li>
      </ul>

      <p class="mt-3 rounded-2xl bg-surface px-3 py-2 text-xs leading-snug text-ink-soft">
        Answers are <strong class="text-ink">one or two words</strong>, and spelling is forgiven:
        <em>Spider-Man</em>, <em>spiderman</em> and <em>SPIDER MAN</em> all count as the same
        answer. <em>Spidey</em> does not — it is a different word.
      </p>
    </div>

    <PopButton tone="white" size="lg" block class="mt-4" @click="room.go('home')">
      <Icon name="check" :size="20" /> Got it
    </PopButton>
  </div>
</template>
