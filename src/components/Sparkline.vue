<script setup lang="ts">
// Decorative sparkline: a deterministic random walk derived from the seed text.
const props = defineProps<{ seed: string }>()

const WIDTH = 120
const HEIGHT = 32
const POINTS = 24

let state = [...props.seed].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7)
const random = () => {
  state = (state * 1664525 + 1013904223) >>> 0
  return state / 2 ** 32
}

let value = 0
const values = Array.from({ length: POINTS }, () => (value += random() - 0.4))
const low = Math.min(...values)
const high = Math.max(...values)

const path = values
  .map((v, index) => {
    const x = (index / (POINTS - 1)) * WIDTH
    const y = HEIGHT - 2 - ((v - low) / (high - low)) * (HEIGHT - 4)
    return `${index ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  })
  .join(' ')
</script>

<template>
  <svg :viewBox="`0 0 ${WIDTH} ${HEIGHT}`" :width="WIDTH" :height="HEIGHT" fill="none" aria-hidden="true">
    <path
      :d="path"
      pathLength="1"
      stroke="currentColor"
      stroke-width="1.25"
      stroke-linejoin="round"
      stroke-linecap="round"
      class="sparkline"
    />
  </svg>
</template>
