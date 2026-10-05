<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

// Decorative bar chart that pans with the carousel: going right moves
// forward in time, going left rewinds.
const props = defineProps<{ progress: number; steps: number }>()

/** Number of bars visible at once */
const WINDOW = 46
const BARS_PER_STEP = 14

const canvas = ref<HTMLCanvasElement | null>(null)
let draw = () => {}
let resizeObserver: ResizeObserver | undefined

onMounted(() => {
  const el = canvas.value!
  const ctx = el.getContext('2d')
  if (!ctx) return

  const css = getComputedStyle(document.documentElement)
  const accent = css.getPropertyValue('--color-accent').trim()
  const ink = css.getPropertyValue('--color-ink').trim()
  const font = `11px ${css.getPropertyValue('--font-mono')}`

  // Fixed seed so the curve is the same on every visit
  let seed = 20261005
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 2 ** 32
  }
  let value = 100
  const series = Array.from(
    { length: WINDOW + BARS_PER_STEP * props.steps + 2 },
    () => (value *= 1 + (random() - 0.45) * 0.09),
  )
  const low = Math.min(...series)
  const high = Math.max(...series)
  let width = 0
  let height = 0

  draw = () => {
    const offset = Math.min(props.steps, Math.max(0, props.progress)) * BARS_PER_STEP
    const first = Math.floor(offset)
    const shift = offset - first
    const step = width / WINDOW
    const barWidth = Math.max(2, step * 0.56)
    const top = height * 0.32
    const bottom = height * 0.84
    const barHeight = (v: number) => 12 + ((v - low) / (high - low)) * (bottom - top - 12)
    const centre = width / 2

    ctx.clearRect(0, 0, width, height)

    // Baseline the bars stand on
    ctx.fillStyle = 'rgb(255 255 255 / 0.12)'
    ctx.fillRect(0, Math.round(bottom), width, 1)

    let current = series[first]
    let closest = Infinity
    for (let k = 0; k <= WINDOW; k++) {
      const index = first + k
      const barX = (k - shift + 0.5) * step
      const barTop = bottom - barHeight(series[index])
      // Bars brighten as they approach the centre of the carousel.
      const proximity = Math.max(0, 1 - Math.abs(barX - centre) / (width * 0.5))
      const rising = index === 0 || series[index] >= series[index - 1]
      ctx.fillStyle = rising
        ? `rgb(70 214 160 / ${0.12 + proximity * 0.5})`
        : `rgb(240 97 109 / ${0.1 + proximity * 0.4})`
      ctx.fillRect(barX - barWidth / 2, barTop, barWidth, bottom - barTop)

      if (Math.abs(barX - centre) < closest) {
        closest = Math.abs(barX - centre)
        current = series[index]
      }
    }

    // Marker on the centre of the carousel, with the value of the bar under it
    const centreX = Math.round(centre) + 0.5
    ctx.strokeStyle = 'rgb(255 255 255 / 0.18)'
    ctx.lineWidth = 1
    ctx.setLineDash([3, 4])
    ctx.beginPath()
    ctx.moveTo(centreX, 0)
    ctx.lineTo(centreX, height)
    ctx.stroke()
    ctx.setLineDash([])

    ctx.font = font
    ctx.textBaseline = 'middle'
    const text = current.toFixed(2)
    const tagWidth = ctx.measureText(text).width + 12
    // The centre bar sits behind the centred card, so the value is shown above it.
    const tagY = height * 0.25
    ctx.fillStyle = accent
    ctx.fillRect(centre + 10, tagY - 9, tagWidth, 18)
    ctx.fillStyle = ink
    ctx.fillText(text, centre + 16, tagY + 0.5)
  }

  resizeObserver = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio, 2)
    width = el.clientWidth
    height = el.clientHeight
    el.width = Math.round(width * ratio)
    el.height = Math.round(height * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    draw()
  })
  resizeObserver.observe(el)
})

watch(
  () => props.progress,
  () => draw(),
)

onBeforeUnmount(() => resizeObserver?.disconnect())
</script>

<template>
  <canvas
    ref="canvas"
    aria-hidden="true"
    class="size-full"
  />
</template>
