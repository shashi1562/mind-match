<script setup>
import { useGameStore } from '../../stores/game.js'
import PopButton from '../../components/PopButton.vue'
import Icon from '../../components/Icon.vue'

const game = useGameStore()
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div class="card p-5">
      <p class="font-display text-sm font-bold text-ink-soft">
        {{ game.authorName }} asks
      </p>
      <h1 class="mt-1 font-display text-2xl font-bold leading-tight text-ink">
        {{ game.question }}
      </h1>

      <label class="mt-5 block">
        <span class="font-display text-sm font-semibold text-ink-soft">
          {{ game.holderName }}'s answer
        </span>
        <input
          v-model="game.answerDraft"
          type="text"
          :maxlength="game.maxAnswer"
          spellcheck="false"
          autofocus
          placeholder="First thing that comes to mind"
          class="mt-1.5 h-14 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 text-center font-display text-xl font-bold text-ink placeholder:font-body placeholder:text-base placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
          @keyup.enter="game.submitAnswer()"
        />
      </label>

      <PopButton tone="grass" size="lg" block class="mt-4" @click="game.submitAnswer()">
        <Icon name="check" :size="20" :stroke="3" /> Lock it in
      </PopButton>

      <p class="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-ink-faint">
        <Icon name="eye-off" :size="14" />
        {{ game.answeredCount }} of {{ game.players.length }} in — nobody sees these until the end
      </p>
    </div>
  </div>
</template>
