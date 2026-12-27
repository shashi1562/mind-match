<script setup>
import { computed } from 'vue'
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const room = useRoomStore()

const fan = ['fan-a', 'fan-b', 'fan-c', 'fan-d', 'fan-e']

const features = [
  { icon: 'bulb', tone: 'bg-tangerine', t: 'One asks', d: 'a question, and answers it' },
  { icon: 'chat', tone: 'bg-sky', t: 'All answer', d: 'blind, in one or two words' },
  { icon: 'users', tone: 'bg-grass', t: 'Dodge it', d: 'match them and score nothing' },
]

const canStart = computed(() => room.myName.trim().length >= 2)
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div class="relative px-2 pt-1 text-center">
      <div
        class="pointer-events-none absolute left-1/2 top-[-20vh] -z-10 h-[64vh] w-[64vh] -translate-x-1/2 rays animate-ray-spin"
        aria-hidden="true"
      />
      <h1
        class="font-display text-[3.5rem] font-bold leading-[0.85] text-white drop-shadow-[0_4px_0_rgba(74,43,166,0.55)]"
      >
        MIND<br /><span class="text-sunny">MATCH</span>
      </h1>

      <div
        class="mt-3 inline-block rounded-full bg-coral px-5 py-1.5 shadow-[0_4px_0_theme(colors.coral.deep)]"
      >
        <span class="font-display text-sm font-semibold uppercase tracking-wide text-white">
          Don't say what they said
        </span>
      </div>

      <div class="mt-6 flex items-end justify-center">
        <div
          v-for="(seed, i) in fan"
          :key="seed"
          class="relative -mx-2 rounded-3xl bg-white p-1.5 shadow-float"
          :class="i === 2 ? 'z-10 scale-[1.2] ring-4 ring-sunny animate-bob' : 'scale-90 opacity-90'"
        >
          <span
            class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-lg px-2 py-0.5 font-display text-xs font-bold shadow-[0_2px_0_rgba(0,0,0,0.18)]"
            :class="i === 2 ? 'bg-sunny text-ink' : 'bg-white text-ink-faint'"
            >{{ i === 2 ? '★' : '?' }}</span
          >
          <PlayerAvatar :seed="seed" :size="i === 2 ? 48 : 42" />
        </div>
      </div>
    </div>

    <div class="card mt-7 p-5">
      <div class="grid grid-cols-3 gap-2 text-center">
        <div v-for="f in features" :key="f.t">
          <span
            class="mx-auto grid h-11 w-11 place-items-center rounded-2xl text-white shadow-inset"
            :class="f.tone"
            ><Icon :name="f.icon" :size="22"
          /></span>
          <p class="mt-2 font-display text-sm font-semibold leading-tight text-ink">{{ f.t }}</p>
          <p class="mt-0.5 text-xs leading-snug text-ink-soft">{{ f.d }}</p>
        </div>
      </div>

      <label class="mt-5 block">
        <span class="font-display text-sm font-semibold text-ink-soft">Your name</span>
        <input
          v-model="room.myName"
          type="text"
          maxlength="14"
          autocomplete="nickname"
          spellcheck="false"
          placeholder="What should we call you?"
          class="mt-1.5 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
        />
      </label>

      <PopButton
        tone="grass"
        size="lg"
        block
        class="mt-4"
        :disabled="!canStart || room.busy"
        @click="room.host()"
      >
        <Icon name="play" :size="22" /> {{ room.busy ? 'Opening…' : 'Create a room' }}
      </PopButton>

      <div class="mt-3 flex items-center gap-3">
        <span class="h-px flex-1 bg-surface-sink" />
        <span class="font-display text-xs font-bold uppercase tracking-wide text-ink-faint">
          or join one
        </span>
        <span class="h-px flex-1 bg-surface-sink" />
      </div>

      <div class="mt-3 grid grid-cols-[1fr_auto] gap-2">
        <input
          :value="room.joinCode"
          type="text"
          inputmode="latin"
          autocapitalize="characters"
          autocomplete="off"
          spellcheck="false"
          maxlength="6"
          placeholder="ROOM CODE"
          class="h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 text-center font-display text-xl font-bold uppercase tracking-[0.25em] text-ink placeholder:tracking-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
          @input="room.joinCode = $event.target.value.toUpperCase()"
          @keyup.enter="room.joinRoom()"
        />
        <PopButton
          tone="sky"
          size="md"
          :disabled="!canStart || room.joinCode.length < 6 || room.busy"
          @click="room.joinRoom()"
        >
          Join
        </PopButton>
      </div>

      <!-- Shown only when the database turns us away. -->
      <div
        v-if="room.needsRules"
        class="mt-4 rounded-3xl border-2 border-tangerine/40 bg-tangerine/10 p-4"
      >
        <h3 class="flex items-center gap-2 font-display text-base font-bold text-ink">
          <Icon name="help" :size="18" class="text-tangerine" />
          Online play isn't switched on yet
        </h3>
        <p class="mt-1.5 text-sm leading-snug text-ink-soft">
          The database is refusing new rooms because the security rules for this game haven't been
          published. Everything else is ready and waiting.
        </p>
        <PopButton tone="tangerine" size="md" block class="mt-3" @click="room.playDemo()">
          Play the demo instead
        </PopButton>
        <p class="mt-2 text-center text-xs text-ink-faint">
          The demo fills the room with bots on this device.
        </p>
      </div>

      <PopButton tone="lilac" size="md" block class="mt-3" @click="room.go('howto')">
        <Icon name="book" :size="20" /> How to play
      </PopButton>

      <button
        type="button"
        class="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl py-2 font-display text-sm font-bold text-ink-soft transition hover:text-violet-700"
        @click="room.goLocal()"
      >
        <Icon name="users" :size="17" />
        No signal? Pass &amp; play on one phone
      </button>
      <p v-if="!canStart" class="mt-2 text-center text-xs text-ink-faint">
        Add your name first, then open or join a room.
      </p>
    </div>

    <div class="card mt-5 overflow-hidden">
      <div class="bg-ink-deep px-5 py-3">
        <p class="font-display text-sm font-bold uppercase tracking-wide text-white/60">
          One round, scored
        </p>
        <p class="mt-1 font-display text-lg font-bold text-white">
          Shashi asks “Name something you drink from”
        </p>
        <p class="mt-0.5 font-display text-sm font-bold text-sunny">and writes: Bottle</p>
      </div>
      <ul class="divide-y divide-surface-sink">
        <li class="flex items-center gap-3 px-5 py-3">
          <span class="pill bg-coral text-white">4</span>
          <span class="flex-1 font-display font-bold text-ink">also said Bottle</span>
          <span class="font-display font-bold text-ink-faint">0</span>
        </li>
        <li class="flex items-center gap-3 px-5 py-3">
          <span class="pill bg-grass text-white">3</span>
          <span class="flex-1 font-display font-bold text-ink">said anything else</span>
          <span class="font-display font-bold text-grass-deep">+1</span>
        </li>
        <li class="flex items-center gap-3 bg-sunny/20 px-5 py-3">
          <span class="pill bg-sunny text-ink">★</span>
          <span class="flex-1 font-display font-bold text-ink">Shashi, for catching 4</span>
          <span class="font-display font-bold text-ink">+5</span>
        </li>
      </ul>
      <p class="bg-surface px-5 py-2.5 text-center text-xs font-semibold text-ink-soft">
        The asker wants to be guessed. Everybody else wants to dodge.
      </p>
    </div>
  </div>
</template>
