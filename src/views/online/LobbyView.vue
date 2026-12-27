<script setup>
import { ref } from 'vue'
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import Icon from '../../components/Icon.vue'

const room = useRoomStore()
const copied = ref(false)

async function copyCode() {
  try {
    await navigator.clipboard.writeText(room.code)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    /* no clipboard permission; the code is on screen anyway */
  }
}

const secondsLabel = (n) => (n === 0 ? 'Off' : `${n}s`)
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div class="card p-5 text-center">
      <p class="font-display text-sm font-bold uppercase tracking-wide text-ink-faint">
        Room code
      </p>
      <button
        type="button"
        class="mt-1 font-display text-5xl font-bold tracking-[0.2em] text-violet-700 transition active:scale-95"
        @click="copyCode()"
      >
        {{ room.code }}
      </button>
      <p class="mt-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-ink-soft">
        <Icon name="copy" :size="14" />
        {{ copied ? 'Copied' : 'Tap to copy — everyone joins with this' }}
      </p>
    </div>

    <div class="card mt-3 p-4">
      <div class="flex items-baseline justify-between">
        <h2 class="font-display text-lg font-bold text-ink">
          Players
          <span class="text-ink-faint">{{ room.order.length }}/{{ room.maxPlayers }}</span>
        </h2>
        <span v-if="room.order.length < room.minPlayers" class="text-xs font-semibold text-coral">
          {{ room.minPlayers - room.order.length }} more needed
        </span>
      </div>

      <ul class="mt-3 grid grid-cols-4 gap-2">
        <li v-for="uid in room.order" :key="uid" class="text-center">
          <div class="relative mx-auto w-fit">
            <PlayerAvatar :seed="uid" :size="52" />
            <span
              v-if="uid === room.room?.hostId"
              class="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-sunny text-ink ring-2 ring-white"
            >
              <Icon name="star" :size="11" />
            </span>
          </div>
          <p class="mt-1 truncate font-display text-xs font-bold text-ink">
            {{ room.players[uid]?.name }}
          </p>
          <button
            v-if="room.isHost && uid !== room.me"
            type="button"
            class="text-[0.65rem] font-bold text-coral"
            @click="room.kick(uid)"
          >
            remove
          </button>
        </li>
        <li
          v-for="n in Math.max(0, room.minPlayers - room.order.length)"
          :key="`gap-${n}`"
          class="grid place-items-center"
        >
          <span
            class="grid h-[52px] w-[52px] place-items-center rounded-full border-2 border-dashed border-surface-sink text-ink-faint"
          >
            <Icon name="users" :size="20" />
          </span>
        </li>
      </ul>
    </div>

    <!-- Settings, host only; everybody else sees what was chosen. -->
    <div class="card mt-3 p-4">
      <h2 class="font-display text-lg font-bold text-ink">Game</h2>

      <p class="mt-3 font-display text-sm font-semibold text-ink-soft">Rounds</p>
      <div class="mt-1.5 grid grid-cols-4 gap-2">
        <button
          v-for="n in room.roundChoices"
          :key="n"
          type="button"
          :disabled="!room.isHost"
          class="rounded-2xl py-2.5 font-display text-lg font-bold transition disabled:opacity-60"
          :class="
            room.roundsTotal === n ? 'bg-violet-600 text-white shadow-inset' : 'bg-surface text-ink'
          "
          @click="room.setRounds(n)"
        >
          {{ n }}
        </button>
      </div>

      <p class="mt-4 font-display text-sm font-semibold text-ink-soft">Time to answer</p>
      <div class="mt-1.5 grid grid-cols-5 gap-2">
        <button
          v-for="n in room.secondsChoices"
          :key="n"
          type="button"
          :disabled="!room.isHost"
          class="rounded-2xl py-2.5 font-display text-sm font-bold transition disabled:opacity-60"
          :class="
            (room.room?.settings?.answerSeconds ?? 0) === n
              ? 'bg-sky text-white shadow-inset'
              : 'bg-surface text-ink'
          "
          @click="room.setAnswerSeconds(n)"
        >
          {{ secondsLabel(n) }}
        </button>
      </div>

      <p class="mt-3 text-xs leading-snug text-ink-soft">
        Everyone gets a turn to write the question, in the order you joined.
        {{ room.roundsTotal }} rounds with {{ room.order.length }} players means
        <strong class="text-ink">
          {{
            room.roundsTotal >= room.order.length
              ? 'everyone asks at least once'
              : `the first ${room.roundsTotal} of you ask`
          }}</strong
        >.
      </p>
    </div>

    <div class="mt-4">
      <PopButton
        v-if="room.isHost"
        tone="grass"
        size="lg"
        block
        :disabled="!room.canStart || room.busy"
        @click="room.startGame()"
      >
        <Icon name="play" :size="22" />
        {{ room.order.length < room.minPlayers ? `Need ${room.minPlayers} players` : 'Start the game' }}
      </PopButton>
      <p v-else class="text-center text-sm font-semibold text-white/75">
        Waiting for {{ room.players[room.room?.hostId]?.name ?? 'the host' }} to start…
      </p>

      <PopButton tone="lilac" size="md" block class="mt-3" @click="room.go('howto')">
        <Icon name="book" :size="18" /> How to play
      </PopButton>
    </div>
  </div>
</template>
