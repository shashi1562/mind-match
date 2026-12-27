<script setup>
import { useGameStore } from '../../stores/game.js'
import PopButton from '../../components/PopButton.vue'
import Icon from '../../components/Icon.vue'

const game = useGameStore()
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div class="card p-5">
      <span class="pill bg-tangerine text-white">
        <Icon name="bulb" :size="15" /> {{ game.holderName }}'s round
      </span>
      <h1 class="mt-2 font-display text-2xl font-bold leading-tight text-ink">
        Write a question
      </h1>
      <p class="mt-1 text-sm leading-snug text-ink-soft">
        Then answer it yourself. You score 2 points for every player who lands on the same answer
        as you — so pick the one most of the room will think of.
      </p>

      <label class="mt-4 block">
        <span class="font-display text-sm font-semibold text-ink-soft">The question</span>
        <textarea
          v-model="game.questionDraft"
          rows="2"
          :maxlength="game.maxQuestion"
          placeholder="Name a popular superhero."
          class="mt-1.5 w-full resize-none rounded-2xl border-2 border-surface-sink bg-surface px-4 py-3 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
        />
      </label>

      <button
        type="button"
        class="flex items-center gap-1.5 font-display text-sm font-bold text-violet-600 transition hover:text-violet-800"
        @click="game.suggestPrompt()"
      >
        <Icon name="sparkle" :size="16" /> Give me one
      </button>

      <label class="mt-4 block">
        <span class="font-display text-sm font-semibold text-ink-soft">
          Your answer <span class="text-ink-faint">— secret until the reveal</span>
        </span>
        <input
          v-model="game.authorAnswerDraft"
          type="text"
          :maxlength="game.maxAnswer"
          spellcheck="false"
          placeholder="Spider-Man"
          class="mt-1.5 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
          @keyup.enter="game.submitQuestion()"
        />
      </label>

      <PopButton tone="grass" size="lg" block class="mt-4" @click="game.submitQuestion()">
        <Icon name="play" :size="20" /> Pass it on
      </PopButton>
    </div>
  </div>
</template>
