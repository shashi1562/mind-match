<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  groups: { type: Array, required: true },
  authorName: { type: String, default: '' },
  // Highlights the row this player landed in.
  mine: { type: String, default: '' },
})

// The biggest group gets the loudest colour; a group of one gets none.
const tones = ['bg-grass', 'bg-sky', 'bg-tangerine', 'bg-bubblegum', 'bg-magenta']
const rows = computed(() =>
  props.groups.map((g, i) => ({
    ...g,
    tone: g.size > 1 ? tones[i % tones.length] : 'bg-ink-faint',
    isMine: props.mine ? g.names.includes(props.mine) : false,
  })),
)
</script>

<template>
  <ul class="space-y-2.5">
    <li
      v-for="(g, i) in rows"
      :key="g.label + i"
      class="overflow-hidden rounded-3xl bg-surface"
      :class="g.isMine ? 'ring-[3px] ring-sunny' : ''"
    >
      <div class="flex items-center gap-3 px-4 py-3">
        <span
          class="grid h-10 min-w-10 place-items-center rounded-2xl px-2 font-display text-lg font-bold text-white shadow-inset"
          :class="g.tone"
        >
          {{ g.size }}
        </span>

        <div class="min-w-0 flex-1">
          <p class="truncate font-display text-lg font-bold leading-tight text-ink">
            {{ g.label }}
            <Icon
              v-if="g.withCreator"
              name="star"
              :size="15"
              class="inline-block text-sunny"
              aria-label="the author's answer"
            />
          </p>
          <p class="truncate text-xs font-semibold text-ink-soft">{{ g.names.join(' · ') }}</p>
        </div>

        <span
          class="shrink-0 rounded-full px-2.5 py-1 font-display text-sm font-bold"
          :class="g.points > 0 ? 'bg-grass/15 text-grass-deep' : 'bg-ink-faint/15 text-ink-faint'"
        >
          {{ g.points > 0 ? `+${g.points}` : '0' }}
        </span>
      </div>
    </li>

    <li v-if="!rows.length" class="rounded-3xl bg-surface px-4 py-6 text-center">
      <p class="font-display text-base font-bold text-ink-soft">Nobody answered in time.</p>
    </li>
  </ul>
</template>
