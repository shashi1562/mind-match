<script setup>
import { onMounted } from 'vue'
import confetti from 'canvas-confetti'
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const room = useRoomStore()

onMounted(() => {
  if (!room.iWon) return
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
      <Icon name="trophy" :size="56" class="mx-auto text-sunny drop-shadow-[0_4px_0_rgba(74,43,166,0.45)]" />
      <h1 class="mt-1 font-display text-4xl font-bold leading-none text-white">
        {{ room.winners.length > 1 ? 'A tie!' : 'Game over' }}
      </h1>
      <p class="mt-2 font-display text-base font-semibold text-white/80">
        <template v-if="!room.winners.length">Nobody matched anybody. Brutal.</template>
        <template v-else-if="room.iWon && room.winners.length === 1">
          You read the room best.
        </template>
        <template v-else>
          {{ room.winners.map((w) => w.name).join(' & ') }} read the room best.
        </template>
      </p>
    </div>

    <div class="card mt-5 p-4">
      <ul class="divide-y divide-surface-sink">
        <li v-for="(p, i) in room.matchTable" :key="p.uid" class="flex items-center gap-3 py-3">
          <span
            class="grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-base font-bold"
            :class="p.total > 0 ? (PLACE[i] ?? 'bg-surface text-ink-faint') : 'bg-surface text-ink-faint'"
          >
            {{ i + 1 }}
          </span>
          <PlayerAvatar :seed="p.uid" :size="44" :ring="i === 0 && p.total > 0 ? 'done' : ''" />
          <p class="min-w-0 flex-1 truncate font-display text-lg font-bold text-ink">
            {{ p.name }}<span v-if="p.uid === room.me" class="text-ink-faint"> (you)</span>
          </p>
          <strong class="font-display text-2xl font-bold text-violet-700">{{ p.total }}</strong>
        </li>
      </ul>
    </div>

    <!-- Every question that was asked, and how the room split on it. -->
    <div v-if="room.history.length" class="card mt-3 p-4">
      <h2 class="font-display text-lg font-bold text-ink">The questions</h2>
      <ul class="mt-2 space-y-3">
        <li v-for="h in room.history" :key="h.roundNo" class="rounded-3xl bg-surface p-3">
          <p class="font-display text-sm font-bold leading-snug text-ink">{{ h.question }}</p>
          <p class="mt-0.5 text-xs font-semibold text-ink-faint">
            {{ h.creatorName }} said <strong class="text-ink-soft">{{ h.answer }}</strong>
            · caught {{ h.caught ?? 0 }}
          </p>
          <div class="mt-2 flex flex-wrap gap-1.5">
            <span
              v-for="(r, i) in (h.rows ?? []).filter((x) => !x.isAuthor && x.answered)"
              :key="i"
              class="rounded-full px-2.5 py-0.5 text-xs font-bold"
              :class="r.caught ? 'bg-coral/15 text-coral-deep' : 'bg-grass/15 text-grass-deep'"
            >
              {{ r.answer }}
            </span>
          </div>
        </li>
      </ul>
    </div>

    <PopButton tone="white" size="lg" block class="mt-4" @click="room.leave()">
      <Icon name="exit" :size="20" /> Back to the start
    </PopButton>
  </div>
</template>
