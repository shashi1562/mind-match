<script setup>
import { onMounted } from 'vue'
import confetti from 'canvas-confetti'
import { useGameStore } from '../../stores/game.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const game = useGameStore()

onMounted(() => {
  if (!game.winners.length) return
  try {
    confetti({ particleCount: 110, spread: 74, origin: { y: 0.3 }, disableForReducedMotion: true })
  } catch {
    /* no canvas in this environment */
  }
})

const PLACE = ['bg-sunny text-ink', 'bg-surface-sink text-ink', 'bg-tangerine/30 text-ink']
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div class="px-1 text-center">
      <Icon
        name="trophy"
        :size="56"
        class="mx-auto text-sunny drop-shadow-[0_4px_0_rgba(74,43,166,0.45)]"
      />
      <h1 class="mt-1 font-display text-4xl font-bold leading-none text-white">
        {{ game.winners.length > 1 ? 'A tie!' : 'Game over' }}
      </h1>
      <p class="mt-2 font-display text-base font-semibold text-white/80">
        <template v-if="!game.winners.length">Nobody matched anybody. Brutal.</template>
        <template v-else>
          {{ game.winners.map((w) => w.name).join(' & ') }} read the room best.
        </template>
      </p>
    </div>

    <div class="card mt-5 p-4">
      <ul class="divide-y divide-surface-sink">
        <li v-for="(p, i) in game.table" :key="p.name" class="flex items-center gap-3 py-3">
          <span
            class="grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-base font-bold"
            :class="p.score > 0 ? (PLACE[i] ?? 'bg-surface text-ink-faint') : 'bg-surface text-ink-faint'"
          >
            {{ i + 1 }}
          </span>
          <PlayerAvatar :seed="`local-${p.seat}`" :size="44" :ring="i === 0 && p.score > 0 ? 'done' : ''" />
          <p class="min-w-0 flex-1 truncate font-display text-lg font-bold text-ink">
            {{ p.name }}
          </p>
          <strong class="font-display text-2xl font-bold text-violet-700">{{ p.score }}</strong>
        </li>
      </ul>
    </div>

    <PopButton tone="grass" size="lg" block class="mt-4" @click="game.playAgain()">
      <Icon name="play" :size="20" /> Play again
    </PopButton>
    <PopButton tone="white" size="md" block class="mt-3" @click="game.quitToHome()">
      <Icon name="exit" :size="18" /> Change the players
    </PopButton>
  </div>
</template>
