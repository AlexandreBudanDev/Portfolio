<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap, prefersReducedMotion } from '../lib/motion'

// Decorative candlestick chart: a deterministic random walk derived from the seed.
const props = withDefaults(defineProps<{ seed: string; count?: number }>(), { count: 28 })

const STEP = 16
const HEIGHT = 200
const WIDTH = props.count * STEP

let state = [...props.seed].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 11)
const random = () => {
  state = (state * 1664525 + 1013904223) >>> 0
  return state / 2 ** 32
}

let price = 0
const raw = Array.from({ length: props.count }, () => {
  const open = price
  const close = (price += (random() - 0.42) * 2)
  return {
    open,
    close,
    high: Math.max(open, close) + random() * 0.9,
    low: Math.min(open, close) - random() * 0.9,
  }
})
const floor = Math.min(...raw.map((candle) => candle.low))
const ceiling = Math.max(...raw.map((candle) => candle.high))
const y = (value: number) => HEIGHT - ((value - floor) / (ceiling - floor)) * HEIGHT

const candles = raw.map((candle, index) => ({
  x: index * STEP + STEP / 2,
  up: candle.close >= candle.open,
  wickTop: y(candle.high),
  wickBottom: y(candle.low),
  bodyTop: y(Math.max(candle.open, candle.close)),
  bodyHeight: Math.max(1.5, Math.abs(y(candle.open) - y(candle.close))),
}))

const root = ref<SVGSVGElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  if (prefersReducedMotion()) return
  // Candles print one after the other when the chart scrolls into view.
  ctx = gsap.context(() => {
    gsap.from('g', {
      opacity: 0,
      scaleY: 0,
      transformOrigin: '50% 100%',
      duration: 0.9,
      ease: 'expo.out',
      stagger: 0.035,
      scrollTrigger: { trigger: root.value, start: 'top 90%', once: true },
    })
  }, root.value!)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <svg
    ref="root"
    :viewBox="`0 0 ${WIDTH} ${HEIGHT}`"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
    class="pointer-events-none"
  >
    <g v-for="candle in candles" :key="candle.x" :class="candle.up ? 'text-accent' : 'text-down'">
      <line :x1="candle.x" :x2="candle.x" :y1="candle.wickTop" :y2="candle.wickBottom" stroke="currentColor" />
      <rect :x="candle.x - 4" :y="candle.bodyTop" width="8" :height="candle.bodyHeight" fill="currentColor" />
    </g>
  </svg>
</template>
