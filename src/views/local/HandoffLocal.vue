<script setup>
import { computed } from 'vue'
import { useGameStore } from '../../stores/game.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const game = useGameStore()

// Before the question exists, the author is being handed the phone to write
// it. After that, everybody else is being handed it to answer.
const writing = computed(() => game.isAuthorTurn && !game.question)
</script>

<template>
  <div class="flex flex-1 flex-col items-center justify-center">
    <div class="card w-full p-8 text-center">
      <p class="font-display text-sm font-bold uppercase tracking-wide text-ink-faint">
        Pass the phone to
      </p>

      <PlayerAvatar
        :seed="`local-${game.seat}`"
        :size="96"
        ring="turn"
        class="mx-auto mt-4 animate-pop-in"
      />

      <h1 class="mt-3 font-display text-4xl font-bold leading-none text-ink">
        {{ game.holderName }}
      </h1>

      <p class="mt-3 text-sm leading-snug text-ink-soft">
        <template v-if="writing">
          You're writing this round's question — and your own answer to it.
        </template>
        <template v-else>
          There's a question waiting. Nobody can see what you type.
        </template>
      </p>

      <div class="mt-5 rounded-3xl bg-surface px-4 py-3">
        <p class="flex items-center justify-center gap-2 font-display text-sm font-bold text-ink-soft">
          <Icon name="eye-off" :size="17" />
          Everyone else, look away
        </p>
      </div>

      <PopButton tone="grass" size="lg" block class="mt-5" @click="game.takeDevice()">
        I'm {{ game.holderName }} <Icon name="chevron" :size="20" class="-rotate-90" />
      </PopButton>
    </div>

    <p class="mt-4 font-display text-sm font-bold text-white/70">
      Round {{ game.roundNo }} of {{ game.rounds }}
    </p>
  </div>
</template>
