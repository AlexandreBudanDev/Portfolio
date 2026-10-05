<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

// Decorative trading-style chart (candlesticks, moving average, volume) that
// pans with the carousel: going right moves forward in time, going left rewinds.
const props = defineProps<{ progress: number; steps: number }>()

/** Number of candles visible at once */
const WINDOW = 56
const CANDLES_PER_STEP = 16
const AVERAGE_PERIOD = 9
const GRID_LINES = 5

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
  const mute = css.getPropertyValue('--color-mute').trim()
  const font = `11px ${css.getPropertyValue('--font-mono')}`

  // Fixed seed so the chart is the same on every visit
  let seed = 20261005
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 2 ** 32
  }
  let price = 100
  const candles = Array.from({ length: WINDOW + CANDLES_PER_STEP * props.steps + 2 }, () => {
    const open = price
    const close = (price *= 1 + (random() - 0.49) * 0.07)
    return {
      open,
      close,
      high: Math.max(open, close) * (1 + random() * 0.016),
      low: Math.min(open, close) * (1 - random() * 0.016),
      volume: 0.25 + random() * 0.75,
    }
  })
  const average = candles.map((_, index) => {
    const slice = candles.slice(Math.max(0, index - AVERAGE_PERIOD + 1), index + 1)
    return slice.reduce((sum, candle) => sum + candle.close, 0) / slice.length
  })
  const low = Math.min(...candles.map((candle) => candle.low))
  const high = Math.max(...candles.map((candle) => candle.high))

  let width = 0
  let height = 0

  draw = () => {
    const offset = Math.min(props.steps, Math.max(0, props.progress)) * CANDLES_PER_STEP
    const first = Math.floor(offset)
    const shift = offset - first
    const axisWidth = width < 768 ? 0 : 60
    const plotWidth = width - axisWidth
    const step = plotWidth / WINDOW
    const bodyWidth = Math.max(3, Math.round(step * 0.6))
    const top = height * 0.3
    const bottom = height * 0.7
    const volumeBase = height * 0.84
    const volumeHeight = height * 0.09
    const y = (value: number) => bottom - ((value - low) / (high - low)) * (bottom - top)
    const x = (k: number) => (k - shift + 0.5) * step
    const centre = width / 2

    ctx.clearRect(0, 0, width, height)
    ctx.font = font
    ctx.textBaseline = 'middle'
    ctx.lineWidth = 1

    // Price grid with its scale on the right, as on a trading screen
    for (let line = 0; line < GRID_LINES; line++) {
      const ratio = line / (GRID_LINES - 1)
      const lineY = Math.round(top + ratio * (bottom - top)) + 0.5
      ctx.strokeStyle = 'rgb(255 255 255 / 0.06)'
      ctx.beginPath()
      ctx.moveTo(0, lineY)
      ctx.lineTo(plotWidth, lineY)
      ctx.stroke()
      if (axisWidth) {
        ctx.fillStyle = mute
        ctx.fillText((high - ratio * (high - low)).toFixed(2), plotWidth + 10, lineY)
      }
    }

    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, plotWidth, height)
    ctx.clip()

    let current = candles[first]
    let closest = Infinity
    for (let k = 0; k <= WINDOW; k++) {
      const candle = candles[first + k]
      const candleX = x(k)
      // Candles brighten as they approach the centre of the carousel.
      const proximity = Math.max(0, 1 - Math.abs(candleX - centre) / (width * 0.5))
      const rising = candle.close >= candle.open
      const colour = rising ? '70 214 160' : '240 97 109'
      const alpha = 0.3 + proximity * 0.6

      // Wick, then body
      ctx.strokeStyle = `rgb(${colour} / ${alpha})`
      ctx.beginPath()
      ctx.moveTo(Math.round(candleX) + 0.5, y(candle.high))
      ctx.lineTo(Math.round(candleX) + 0.5, y(candle.low))
      ctx.stroke()
      const bodyTop = y(Math.max(candle.open, candle.close))
      const bodyHeight = Math.max(1.5, Math.abs(y(candle.open) - y(candle.close)))
      ctx.fillStyle = `rgb(${colour} / ${alpha})`
      ctx.fillRect(Math.round(candleX - bodyWidth / 2), bodyTop, bodyWidth, bodyHeight)

      // Volume histogram under the price pane
      ctx.fillStyle = `rgb(${colour} / ${alpha * 0.4})`
      const barHeight = candle.volume * volumeHeight
      ctx.fillRect(Math.round(candleX - bodyWidth / 2), volumeBase - barHeight, bodyWidth, barHeight)

      if (Math.abs(candleX - centre) < closest) {
        closest = Math.abs(candleX - centre)
        current = candle
      }
    }

    // Moving average
    ctx.strokeStyle = 'rgb(110 168 255 / 0.55)'
    ctx.lineWidth = 1.25
    ctx.lineJoin = 'round'
    ctx.beginPath()
    for (let k = 0; k <= WINDOW; k++) {
      if (k) ctx.lineTo(x(k), y(average[first + k]))
      else ctx.moveTo(x(k), y(average[first + k]))
    }
    ctx.stroke()
    ctx.restore()

    // Crosshair on the centre candle: vertical line, last-price line and its tag
    const centreX = Math.round(centre) + 0.5
    const priceY = Math.round(y(current.close)) + 0.5
    ctx.strokeStyle = 'rgb(255 255 255 / 0.2)'
    ctx.lineWidth = 1
    ctx.setLineDash([3, 4])
    ctx.beginPath()
    ctx.moveTo(centreX, 0)
    ctx.lineTo(centreX, height)
    ctx.moveTo(0, priceY)
    ctx.lineTo(plotWidth, priceY)
    ctx.stroke()
    ctx.setLineDash([])

    const text = current.close.toFixed(2)
    ctx.fillStyle = accent
    if (axisWidth) {
      ctx.fillRect(plotWidth + 4, priceY - 9, axisWidth - 8, 18)
      ctx.fillStyle = ink
      ctx.fillText(text, plotWidth + 10, priceY)
    } else {
      // No axis on small screens: the quote sits above the centred card.
      const tagWidth = ctx.measureText(text).width + 12
      const tagY = height * 0.25
      ctx.fillRect(centre + 10, tagY - 9, tagWidth, 18)
      ctx.fillStyle = ink
      ctx.fillText(text, centre + 16, tagY + 0.5)
    }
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
