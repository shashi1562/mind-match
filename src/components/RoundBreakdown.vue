<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'

/**
 * The reveal. Points are per player — the author scores off everybody they
 * caught, the caught score nothing, everybody else scores one — so this is a
 * list of people, not a list of answers.
 */
const props = defineProps({
  rows: { type: Array, required: true },
  authorName: { type: String, default: '' },
  authorAnswer: { type: String, default: '' },
  caught: { type: Number, default: 0 },
  mine: { type: String, default: '' }, // uid, to highlight my own row
})

const author = computed(() => props.rows.find((r) => r.isAuthor) ?? null)
const caughtRows = computed(() => props.rows.filter((r) => r.caught))
const freeRows = computed(() => props.rows.filter((r) => !r.caught && !r.isAuthor && r.answered))
const silent = computed(() => props.rows.filter((r) => !r.answered && !r.isAuthor))
const others = computed(() => props.rows.filter((r) => !r.isAuthor).length)
</script>

<template>
  <div>
    <!-- What the author was hiding, and how many walked into it. -->
    <div class="overflow-hidden rounded-3xl bg-ink-deep">
      <div class="px-4 py-3 text-center">
        <p class="font-display text-xs font-bold uppercase tracking-wide text-white/55">
          {{ authorName }} was thinking
        </p>
        <p class="mt-0.5 font-display text-3xl font-bold leading-tight text-sunny">
          {{ authorAnswer || '—' }}
        </p>
      </div>
      <div
        class="flex items-center justify-between px-4 py-2.5"
        :class="caught > 0 ? 'bg-coral' : 'bg-grass'"
      >
        <p class="font-display text-sm font-bold text-white">
          <template v-if="caught > 0">Caught {{ caught }} of {{ others }}</template>
          <template v-else>Caught nobody</template>
        </p>
        <span class="pill bg-white/25 text-white">
          {{ authorName }} +{{ author?.points ?? 0 }}
        </span>
      </div>
    </div>

    <!-- Walked right into it. -->
    <template v-if="caughtRows.length">
      <p class="mt-4 font-display text-sm font-bold text-ink-soft">
        Said the same thing — 0 points
      </p>
      <ul class="mt-1.5 space-y-1.5">
        <li
          v-for="r in caughtRows"
          :key="r.uid"
          class="flex items-center gap-3 rounded-2xl bg-coral/10 px-3 py-2"
          :class="r.uid === mine ? 'ring-[3px] ring-sunny' : ''"
        >
          <Icon name="close" :size="16" class="shrink-0 text-coral" :stroke="3" />
          <span class="min-w-0 flex-1 truncate font-display text-base font-bold text-ink">
            {{ r.name }}
          </span>
          <span class="min-w-0 truncate text-sm font-semibold text-ink-soft">{{ r.answer }}</span>
          <strong class="w-6 text-right font-display text-base text-ink-faint">0</strong>
        </li>
      </ul>
    </template>

    <!-- Got away with something else. -->
    <template v-if="freeRows.length">
      <p class="mt-4 font-display text-sm font-bold text-ink-soft">
        Got away — 1 point each
      </p>
      <ul class="mt-1.5 space-y-1.5">
        <li
          v-for="r in freeRows"
          :key="r.uid"
          class="flex items-center gap-3 rounded-2xl bg-grass/10 px-3 py-2"
          :class="r.uid === mine ? 'ring-[3px] ring-sunny' : ''"
        >
          <Icon name="check" :size="16" class="shrink-0 text-grass-deep" :stroke="3" />
          <span class="min-w-0 flex-1 truncate font-display text-base font-bold text-ink">
            {{ r.name }}
          </span>
          <span class="min-w-0 truncate text-sm font-semibold text-ink-soft">{{ r.answer }}</span>
          <strong class="w-6 text-right font-display text-base text-grass-deep">+1</strong>
        </li>
      </ul>
    </template>

    <!-- Never answered at all. -->
    <template v-if="silent.length">
      <p class="mt-4 font-display text-sm font-bold text-ink-faint">
        Didn't answer — 0 points
      </p>
      <ul class="mt-1.5 space-y-1.5">
        <li
          v-for="r in silent"
          :key="r.uid"
          class="flex items-center gap-3 rounded-2xl bg-surface px-3 py-2"
          :class="r.uid === mine ? 'ring-[3px] ring-sunny' : ''"
        >
          <Icon name="clock" :size="16" class="shrink-0 text-ink-faint" />
          <span class="min-w-0 flex-1 truncate font-display text-base font-bold text-ink-faint">
            {{ r.name }}
          </span>
          <strong class="w-6 text-right font-display text-base text-ink-faint">0</strong>
        </li>
      </ul>
    </template>
  </div>
</template>
