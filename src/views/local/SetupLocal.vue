<script setup>
import { useGameStore } from '../../stores/game.js'
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import Icon from '../../components/Icon.vue'

const game = useGameStore()
const room = useRoomStore()
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div class="px-1 text-center">
      <h1 class="font-display text-4xl font-bold leading-none text-white">Pass &amp; play</h1>
      <p class="mt-2 text-sm font-semibold text-white/75">
        One phone, passed around. Everyone types their answer in private.
      </p>
    </div>

    <div class="card mt-5 p-5">
      <div class="flex items-baseline justify-between">
        <h2 class="font-display text-lg font-bold text-ink">Who's playing?</h2>
        <span class="text-xs font-semibold text-ink-faint">
          {{ game.names.length }}/{{ game.maxPlayers }}
        </span>
      </div>

      <ul class="mt-3 space-y-2">
        <li v-for="(n, i) in game.names" :key="i" class="grid grid-cols-[auto_1fr_auto] gap-2">
          <span
            class="grid h-11 w-11 place-items-center rounded-2xl bg-surface font-display text-base font-bold text-ink-faint"
          >
            {{ i + 1 }}
          </span>
          <input
            :value="n"
            type="text"
            maxlength="14"
            spellcheck="false"
            :placeholder="`Player ${i + 1}`"
            class="h-11 w-full rounded-2xl border-2 border-surface-sink bg-surface px-3 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
            @input="game.names[i] = $event.target.value"
          />
          <button
            type="button"
            class="grid h-11 w-11 place-items-center rounded-2xl text-ink-faint transition hover:bg-coral/10 hover:text-coral disabled:opacity-30"
            :disabled="game.names.length <= game.minPlayers"
            aria-label="Remove this player"
            @click="game.removeName(i)"
          >
            <Icon name="close" :size="18" />
          </button>
        </li>
      </ul>

      <PopButton
        tone="lilac"
        size="sm"
        block
        class="mt-3"
        :disabled="game.names.length >= game.maxPlayers"
        @click="game.addName()"
      >
        <Icon name="users" :size="17" /> Add a player
      </PopButton>

      <p class="mt-5 font-display text-sm font-semibold text-ink-soft">Rounds</p>
      <div class="mt-1.5 grid grid-cols-4 gap-2">
        <button
          v-for="n in game.roundChoices"
          :key="n"
          type="button"
          class="rounded-2xl py-2.5 font-display text-lg font-bold transition"
          :class="game.rounds === n ? 'bg-violet-600 text-white shadow-inset' : 'bg-surface text-ink'"
          @click="game.setRounds(n)"
        >
          {{ n }}
        </button>
      </div>

      <PopButton
        tone="grass"
        size="lg"
        block
        class="mt-5"
        :disabled="!game.canStart"
        @click="game.start()"
      >
        <Icon name="play" :size="22" /> Start playing
      </PopButton>

      <PopButton tone="lilac" size="md" block class="mt-3" @click="game.go('howto')">
        <Icon name="book" :size="18" /> How to play
      </PopButton>

      <button
        type="button"
        class="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl py-2 font-display text-sm font-bold text-ink-soft transition hover:text-violet-700"
        @click="room.backToOnline()"
      >
        <Icon name="globe" :size="17" /> Play online instead
      </button>
    </div>
  </div>
</template>
