<script setup>
import { useGameStore } from '../../stores/game.js'
import PopButton from '../../components/PopButton.vue'
import RoundBreakdown from '../../components/RoundBreakdown.vue'
import Icon from '../../components/Icon.vue'

const game = useGameStore()
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div class="px-1 text-center">
      <h1 class="font-display text-3xl font-bold leading-none text-white">
        Round {{ game.roundNo }}
      </h1>
      <p class="mt-1.5 text-sm font-semibold text-white/75">Everybody can look now.</p>
    </div>

    <div class="card mt-4 p-5">
      <p class="font-display text-sm font-bold text-ink-soft">{{ game.authorName }} asked</p>
      <h2 class="mt-1 font-display text-xl font-bold leading-tight text-ink">
        {{ game.question }}
      </h2>

      <RoundBreakdown
        class="mt-5"
        :rows="game.breakdown"
        :author-name="game.authorName"
        :author-answer="game.authorAnswer"
        :caught="game.caughtCount"
      />
    </div>

    <div class="card mt-3 p-4">
      <h2 class="font-display text-lg font-bold text-ink">Standings</h2>
      <ul class="mt-2 divide-y divide-surface-sink">
        <li v-for="(p, i) in game.table" :key="p.name" class="flex items-center gap-3 py-2.5">
          <span
            class="grid h-8 w-8 shrink-0 place-items-center rounded-xl font-display text-sm font-bold"
            :class="i === 0 && p.score > 0 ? 'bg-sunny text-ink' : 'bg-surface text-ink-faint'"
          >
            {{ i + 1 }}
          </span>
          <p class="min-w-0 flex-1 truncate font-display text-base font-bold text-ink">
            {{ p.name }}
          </p>
          <span v-if="game.scores[String(p.seat)] > 0" class="pill bg-grass/15 text-grass-deep">
            +{{ game.scores[String(p.seat)] }}
          </span>
          <strong class="w-10 text-right font-display text-xl font-bold text-ink">
            {{ p.score }}
          </strong>
        </li>
      </ul>
    </div>

    <PopButton tone="grass" size="lg" block class="mt-4" @click="game.next()">
      <Icon name="play" :size="20" />
      {{ game.isLastRound ? 'See the final score' : `Round ${game.roundNo + 1}` }}
    </PopButton>
  </div>
</template>
