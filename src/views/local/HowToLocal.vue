<script setup>
import { useGameStore } from '../../stores/game.js'
import PopButton from '../../components/PopButton.vue'
import Icon from '../../components/Icon.vue'

const game = useGameStore()

const steps = [
  {
    icon: 'bulb',
    tone: 'bg-tangerine',
    t: 'Hand the phone over',
    d: 'A card covers the screen between every player. Only tap through when the named person is holding it.',
  },
  {
    icon: 'chat',
    tone: 'bg-sky',
    t: 'One writes, all answer',
    d: 'Each round one player writes a question and their own answer. Everyone else answers it in turn, one or two words, without seeing the others.',
  },
  {
    icon: 'users',
    tone: 'bg-grass',
    t: 'Dodge, or be caught',
    d: 'Say something different from the author and you score 1. Say the same and you score nothing, and the author scores 1 off you. The author also gets 1 just for asking.',
  },
]
</script>

<template>
  <div class="flex flex-1 flex-col">
    <h1 class="px-1 font-display text-3xl font-bold text-white">How to play</h1>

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

      <p class="mt-4 rounded-2xl bg-surface px-3 py-2 text-xs leading-snug text-ink-soft">
        Answers are <strong class="text-ink">one or two words</strong>, and spelling is
        forgiven: <em>Spider-Man</em>, <em>spiderman</em> and <em>SPIDER MAN</em> all count as
        the same answer.
      </p>
    </div>

    <PopButton tone="white" size="lg" block class="mt-4" @click="game.go('setup')">
      <Icon name="check" :size="20" /> Got it
    </PopButton>
  </div>
</template>
