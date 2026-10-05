<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

// Decorative price curve that pans with the carousel: going right moves
// forward in time, going left rewinds.
const props = defineProps<{ progress: number; steps: number }>()

const WINDOW = 90
const POINTS_PER_STEP = 28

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
    { length: WINDOW + POINTS_PER_STEP * props.steps + 2 },
    () => (value *= 1 + (random() - 0.44) * 0.035),
  )
  const low = Math.min(...series)
  const high = Math.max(...series)
  const at = (position: number) => {
    const index = Math.min(series.length - 2, Math.max(0, Math.floor(position)))
    return series[index] + (series[index + 1] - series[index]) * (position - index)
  }

  let width = 0
  let height = 0

  draw = () => {
    const offset = Math.min(props.steps, Math.max(0, props.progress)) * POINTS_PER_STEP
    const first = Math.floor(offset)
    const shift = offset - first
    const step = width / (WINDOW - 1)
    const top = height * 0.3
    const bottom = height * 0.8
    const y = (v: number) => bottom - ((v - low) / (high - low)) * (bottom - top)

    ctx.clearRect(0, 0, width, height)

    const trace = () => {
      ctx.beginPath()
      for (let k = 0; k <= WINDOW; k++) {
        const pointX = (k - shift) * step
        const pointY = y(series[first + k])
        if (k) ctx.lineTo(pointX, pointY)
        else ctx.moveTo(pointX, pointY)
      }
    }

    trace()
    ctx.lineTo(width + step, height)
    ctx.lineTo(-step, height)
    ctx.closePath()
    const fill = ctx.createLinearGradient(0, top, 0, height)
    fill.addColorStop(0, 'rgb(70 214 160 / 0.14)')
    fill.addColorStop(1, 'rgb(70 214 160 / 0)')
    ctx.fillStyle = fill
    ctx.fill()

    trace()
    ctx.strokeStyle = accent
    ctx.lineWidth = 1.5
    ctx.lineJoin = 'round'
    ctx.stroke()

    // Marker where the curve crosses the centre of the carousel
    const centre = width / 2
    const current = at(offset + (WINDOW - 1) / 2)
    const centreX = Math.round(centre) + 0.5
    ctx.strokeStyle = 'rgb(255 255 255 / 0.18)'
    ctx.lineWidth = 1
    ctx.setLineDash([3, 4])
    ctx.beginPath()
    ctx.moveTo(centreX, 0)
    ctx.lineTo(centreX, height)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = accent
    ctx.beginPath()
    ctx.arc(centre, y(current), 3.5, 0, Math.PI * 2)
    ctx.fill()

    ctx.font = font
    ctx.textBaseline = 'middle'
    const text = current.toFixed(2)
    const tagWidth = ctx.measureText(text).width + 12
    ctx.fillStyle = accent
    // The dot sits behind the centred card, so the quote is shown above it.
    const tagY = height * 0.25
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
