<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { statuses } from '../content/site'

// "Currently working on" tiles: each has its own tint and a watermark icon.
// Clicking a tile opens a short note about the topic underneath it.
defineProps<{ play: boolean }>()

const { t } = useI18n()
const root = ref<HTMLElement | null>(null)
const openId = ref<(typeof statuses)[number]['id'] | null>(null)

function onPointerDown(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) openId.value = null
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') openId.value = null
}

onMounted(() => {
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
})

const themes = {
  dev: {
    tint: 'var(--color-dev)',
    // Monitor with code chevrons
    icon: ['M3 4h18v12H3z', 'M8 20h8', 'M12 16v4', 'm10 8-2 2 2 2', 'm14 8 2 2-2 2'],
  },
  finance: {
    tint: 'var(--color-accent)',
    // Dollar sign
    icon: ['M12 2v20', 'M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'],
  },
  other: {
    tint: 'var(--color-other)',
    // Open book
    icon: ['M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z', 'M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z'],
  },
} as const
</script>

<template>
  <ul
    ref="root"
    class="relative z-10 mx-auto grid w-full grid-cols-3 gap-3 sm:flex sm:justify-center sm:gap-10 lg:gap-20"
  >
    <li
      v-for="(status, index) in statuses"
      :key="status.id"
      class="sm:relative sm:w-[9.375rem] sm:shrink-0"
      :style="{ '--tint': themes[status.id].tint }"
    >
      <button
        type="button"
        class="tile relative flex h-full w-full cursor-pointer flex-col justify-between gap-3 overflow-hidden rounded-xl border p-2.5 text-left sm:aspect-square sm:p-3"
        :class="{ 'is-open': openId === status.id }"
        :aria-expanded="openId === status.id"
        :aria-controls="`status-note-${status.id}`"
        @click="openId = openId === status.id ? null : status.id"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.25"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          class="watermark absolute top-7 right-1.5 size-10 sm:top-8 sm:right-2.5 sm:size-12"
        >
          <path v-for="path in themes[status.id].icon" :key="path" :d="path" />
        </svg>

        <span class="relative flex items-center justify-between font-mono text-[0.625rem] tracking-wider uppercase">
          <span class="tint">{{ t(`hero.status.${status.id}.label`) }}</span>
          <span class="flex items-center gap-1.5 text-mute">
            <span class="dot size-1.5 rounded-full" />
            <span class="max-sm:sr-only">{{ t('hero.status.live') }}</span>
          </span>
        </span>

        <span class="relative block">
          <span class="block font-display text-base leading-tight sm:text-lg">
            {{ t(`hero.status.${status.id}.title`) }}
          </span>
          <span class="mt-0.5 block truncate text-[0.625rem] leading-snug text-paper/60 max-sm:hidden">
            {{ t(`hero.status.${status.id}.detail`) }}
          </span>

          <span
            class="mt-2 block"
            role="progressbar"
            :aria-label="t('hero.status.progress')"
            :aria-valuenow="Math.round(status.progress * 100)"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <span class="flex items-baseline justify-between font-mono text-[0.625rem] tracking-wider">
              <span class="text-mute uppercase max-sm:hidden">{{ t('hero.status.progress') }}</span>
              <span class="tint tabular-nums">{{ Math.round(status.progress * 100) }}%</span>
            </span>
            <span class="mt-1.5 block h-1 overflow-hidden rounded-full bg-line">
              <span
                class="bar block h-full origin-left rounded-full transition-transform duration-[1.6s] ease-expo motion-reduce:transition-none"
                :style="{
                  transform: `scaleX(${play ? status.progress : 0})`,
                  transitionDelay: `${1 + index * 0.12}s`,
                }"
              />
            </span>
          </span>
        </span>
      </button>

      <!-- Spans the whole row on mobile, sits centred under its tile from sm up -->
      <div
        :id="`status-note-${status.id}`"
        class="note absolute inset-x-0 top-full z-20 mt-2 origin-top rounded-xl border bg-surface/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-md transition-[opacity,scale] duration-300 ease-expo sm:inset-x-auto sm:left-1/2 sm:w-64 sm:-translate-x-1/2"
        :class="openId === status.id ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'"
        :inert="openId !== status.id"
      >
        <p class="tint font-mono text-[0.625rem] tracking-wider uppercase">
          {{ t(`hero.status.${status.id}.label`) }} · {{ t(`hero.status.${status.id}.title`) }}
        </p>
        <p class="mt-1.5 text-[0.8125rem] leading-relaxed text-paper/80">{{ t(`hero.status.${status.id}.note`) }}</p>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.tile {
  border-color: color-mix(in srgb, var(--tint) 28%, transparent);
  background:
    radial-gradient(120% 90% at 100% 100%, color-mix(in srgb, var(--tint) 16%, transparent), transparent 70%),
    color-mix(in srgb, var(--color-surface) 85%, transparent);
  transition:
    border-color 0.3s var(--ease-expo),
    box-shadow 0.3s var(--ease-expo);
}

.tile:hover,
.tile:focus-visible,
.tile.is-open {
  border-color: color-mix(in srgb, var(--tint) 75%, transparent);
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--tint) 35%, transparent),
    0 0 1.5rem color-mix(in srgb, var(--tint) 30%, transparent);
}

.note {
  border-color: color-mix(in srgb, var(--tint) 28%, transparent);
}

.tint {
  color: var(--tint);
}

.watermark {
  color: var(--tint);
  opacity: 0.22;
}

.dot,
.bar {
  background: var(--tint);
}
</style>
