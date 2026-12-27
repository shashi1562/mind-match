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
    t: 'Everyone answers',
    d: 'The question goes up on every phone. Type the first thing that comes to mind — you are trying to land on what other people will say.',
  },
  {
    icon: 'users',
    tone: 'bg-grass',
    t: 'Matches pay',
    d: 'You score 2 points for every other player who gave the same answer as you. That includes the person who wrote the question.',
  },
  {
    icon: 'trophy',
    tone: 'bg-bubblegum',
    t: 'Most points wins',
    d: 'Scores carry across every round. The question passes to the next player each time.',
  },
]
</script>

<template>
  <div class="flex flex-1 flex-col">
    <h1 class="px-1 font-display text-3xl font-bold text-white">How to play</h1>
    <p class="mt-1 px-1 text-sm font-semibold text-white/70">
      Think like the room, not like yourself.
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
        Rahul writes <strong class="text-ink">“Name a popular superhero”</strong> and answers
        <strong class="text-ink">Spider-Man</strong>. Eight are playing.
      </p>

      <ul class="mt-3 space-y-2 text-sm">
        <li class="flex items-center gap-2 rounded-2xl bg-grass/10 px-3 py-2">
          <span class="pill bg-grass text-white">6</span>
          <span class="flex-1 text-ink-soft"
            >said <strong class="text-ink">Spider-Man</strong>, Rahul included</span
          >
          <strong class="font-display text-grass-deep">+10 each</strong>
        </li>
        <li class="flex items-center gap-2 rounded-2xl bg-sky/10 px-3 py-2">
          <span class="pill bg-sky text-white">2</span>
          <span class="flex-1 text-ink-soft">said <strong class="text-ink">Hulk</strong></span>
          <strong class="font-display text-sky-deep">+2 each</strong>
        </li>
        <li class="flex items-center gap-2 rounded-2xl bg-surface px-3 py-2">
          <span class="pill bg-ink-faint text-white">1</span>
          <span class="flex-1 text-ink-soft">went it alone</span>
          <strong class="font-display text-ink-faint">0</strong>
        </li>
      </ul>

      <p class="mt-3 rounded-2xl bg-surface px-3 py-2 text-xs leading-snug text-ink-soft">
        Spelling is forgiven: <em>Spider-Man</em>, <em>spiderman</em> and <em>SPIDER MAN</em> are
        one answer. <em>Spidey</em> is not — it is a different word, and a different group.
      </p>
    </div>

    <PopButton tone="white" size="lg" block class="mt-4" @click="room.go('home')">
      <Icon name="check" :size="20" /> Got it
    </PopButton>
  </div>
</template>
