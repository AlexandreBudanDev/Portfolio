<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { statuses } from '../content/site'

// "Currently working on" tiles: each has its own tint and a watermark icon.
defineProps<{ play: boolean }>()

const { t } = useI18n()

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
  <ul class="mx-auto grid w-full grid-cols-3 gap-3 sm:flex sm:justify-center sm:gap-10 lg:gap-20">
    <li
      v-for="(status, index) in statuses"
      :key="status.id"
      class="tile relative flex flex-col justify-between gap-3 overflow-hidden rounded-xl border p-2.5 sm:aspect-square sm:w-[9.375rem] sm:shrink-0 sm:p-3"
      :style="{ '--tint': themes[status.id].tint }"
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

      <p class="relative flex items-center justify-between font-mono text-[0.625rem] tracking-wider uppercase">
        <span class="tint">{{ t(`hero.status.${status.id}.label`) }}</span>
        <span class="flex items-center gap-1.5 text-mute">
          <span class="dot size-1.5 rounded-full" />
          <span class="max-sm:sr-only">{{ t('hero.status.live') }}</span>
        </span>
      </p>

      <div class="relative">
        <p class="font-display text-base leading-tight sm:text-lg">{{ t(`hero.status.${status.id}.title`) }}</p>
        <p class="mt-0.5 truncate text-[0.625rem] leading-snug text-paper/60 max-sm:hidden">{{ t(`hero.status.${status.id}.detail`) }}</p>

        <div
          class="mt-2"
          role="progressbar"
          :aria-label="t('hero.status.progress')"
          :aria-valuenow="Math.round(status.progress * 100)"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div class="flex items-baseline justify-between font-mono text-[0.625rem] tracking-wider">
            <span class="text-mute uppercase max-sm:hidden">{{ t('hero.status.progress') }}</span>
            <span class="tint tabular-nums">{{ Math.round(status.progress * 100) }}%</span>
          </div>
          <div class="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
            <div
              class="bar h-full origin-left rounded-full transition-transform duration-[1.6s] ease-expo motion-reduce:transition-none"
              :style="{
                transform: `scaleX(${play ? status.progress : 0})`,
                transitionDelay: `${1 + index * 0.12}s`,
              }"
            />
          </div>
        </div>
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
