<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { gsap, prefersReducedMotion } from '../lib/motion'

// Decorative price chart: a random walk that ticks like a live quote.
const props = defineProps<{ play: boolean }>()

const POINTS = 120
const TICK_MS = 1200
const AXIS_WIDTH = 64
const GRID_LINES = 5

const canvas = ref<HTMLCanvasElement | null>(null)
const state = { reveal: 0 }
let cleanup: (() => void) | undefined

watch(
  () => props.play,
  (play) => {
    if (play) gsap.to(state, { reveal: 1, duration: 2.4, delay: 0.4, ease: 'power2.inOut' })
  },
  { immediate: true },
)

onMounted(() => {
  const el = canvas.value!
  const ctx = el.getContext('2d')
  if (!ctx) return

  const css = getComputedStyle(document.documentElement)
  const accent = css.getPropertyValue('--color-accent').trim()
  const ink = css.getPropertyValue('--color-ink').trim()
  const mute = css.getPropertyValue('--color-mute').trim()
  const font = `11px ${css.getPropertyValue('--font-mono')}`
  const still = prefersReducedMotion()
  if (still) state.reveal = 1

  let value = 100
  const next = () => (value = Math.max(60, value * (1 + (Math.random() - 0.46) * 0.02)))
  const series = Array.from({ length: POINTS }, next)
  let pending = next()

  let low = Math.min(...series)
  let high = Math.max(...series)
  let width = 0
  let height = 0
  let lastTick = performance.now()
  let frame = 0
  let visible = true
  let pointer: { x: number; y: number } | null = null

  const draw = (now: number) => {
    let progress = still ? 0 : (now - lastTick) / TICK_MS
    if (progress >= 1) {
      series.push(pending)
      series.shift()
      pending = next()
      lastTick = now
      progress = 0
    }
    const tip = series[POINTS - 1] + (pending - series[POINTS - 1]) * progress

    // Ease the visible range toward the data so the scale never jumps.
    const span = Math.max(...series, tip) - Math.min(...series, tip)
    low += (Math.min(...series, tip) - span * 0.15 - low) * 0.05
    high += (Math.max(...series, tip) + span * 0.15 - high) * 0.05

    const top = height * (width < 768 ? 0.58 : 0.34)
    const bottom = height - (width < 1024 ? 170 : 72)
    const plotWidth = width - AXIS_WIDTH
    const step = plotWidth / (POINTS - 1)
    const x = (index: number) => (index - progress) * step
    const y = (v: number) => top + (1 - (v - low) / (high - low)) * (bottom - top)

    ctx.clearRect(0, 0, width, height)
    ctx.font = font
    ctx.textBaseline = 'middle'

    // Horizontal grid with price labels on the right axis
    ctx.lineWidth = 1
    for (let line = 0; line < GRID_LINES; line++) {
      const ratio = line / (GRID_LINES - 1)
      const lineY = Math.round(top + ratio * (bottom - top)) + 0.5
      ctx.strokeStyle = 'rgb(255 255 255 / 0.05)'
      ctx.beginPath()
      ctx.moveTo(0, lineY)
      ctx.lineTo(plotWidth, lineY)
      ctx.stroke()
      ctx.fillStyle = mute
      ctx.fillText((high - ratio * (high - low)).toFixed(2), plotWidth + 10, lineY)
    }

    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, plotWidth * state.reveal, height)
    ctx.clip()

    const trace = () => {
      ctx.beginPath()
      series.forEach((v, index) => (index ? ctx.lineTo(x(index), y(v)) : ctx.moveTo(x(index), y(v))))
      ctx.lineTo(plotWidth, y(tip))
    }

    trace()
    ctx.lineTo(plotWidth, bottom)
    ctx.lineTo(x(0), bottom)
    ctx.closePath()
    const fill = ctx.createLinearGradient(0, top, 0, bottom)
    fill.addColorStop(0, 'rgb(70 214 160 / 0.16)')
    fill.addColorStop(1, 'rgb(70 214 160 / 0)')
    ctx.fillStyle = fill
    ctx.fill()

    trace()
    ctx.strokeStyle = accent
    ctx.lineWidth = 1.5
    ctx.lineJoin = 'round'
    ctx.stroke()
    ctx.restore()

    const tag = (text: string, tagY: number, background: string, color: string) => {
      ctx.fillStyle = background
      ctx.fillRect(plotWidth + 4, tagY - 9, AXIS_WIDTH - 8, 18)
      ctx.fillStyle = color
      ctx.fillText(text, plotWidth + 10, tagY)
    }

    if (state.reveal >= 1) {
      // Last quote: pulsing dot and its tag on the axis
      const pulse = still ? 0.5 : (now % 1800) / 1800
      ctx.fillStyle = `rgb(70 214 160 / ${0.35 * (1 - pulse)})`
      ctx.beginPath()
      ctx.arc(plotWidth, y(tip), 3 + pulse * 10, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = accent
      ctx.beginPath()
      ctx.arc(plotWidth, y(tip), 3, 0, Math.PI * 2)
      ctx.fill()
      tag(tip.toFixed(2), y(tip), accent, ink)
    }

    // Crosshair snapping to the curve under the pointer
    if (pointer && pointer.x < plotWidth && state.reveal >= 1) {
      const position = pointer.x / step + progress
      const index = Math.min(POINTS - 2, Math.max(0, Math.floor(position)))
      const hovered = series[index] + (series[index + 1] - series[index]) * (position - index)
      const hoverY = Math.round(y(hovered)) + 0.5
      const hoverX = Math.round(pointer.x) + 0.5
      ctx.strokeStyle = 'rgb(255 255 255 / 0.25)'
      ctx.setLineDash([3, 4])
      ctx.beginPath()
      ctx.moveTo(hoverX, top - 24)
      ctx.lineTo(hoverX, bottom)
      ctx.moveTo(0, hoverY)
      ctx.lineTo(plotWidth, hoverY)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.arc(pointer.x, y(hovered), 2.5, 0, Math.PI * 2)
      ctx.fill()
      tag(hovered.toFixed(2), hoverY, 'rgb(255 255 255 / 0.9)', ink)
    }
  }

  const loop = (now: number) => {
    draw(now)
    frame = requestAnimationFrame(loop)
  }

  const start = () => {
    cancelAnimationFrame(frame)
    if (still) draw(0)
    else if (visible) {
      lastTick = performance.now()
      frame = requestAnimationFrame(loop)
    }
  }

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio, 2)
    width = el.clientWidth
    height = el.clientHeight
    el.width = Math.round(width * ratio)
    el.height = Math.round(height * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    if (still) draw(0)
  }

  const onMove = (event: PointerEvent) => {
    const rect = el.getBoundingClientRect()
    const inside = event.clientY >= rect.top && event.clientY <= rect.bottom
    pointer = inside ? { x: event.clientX - rect.left, y: event.clientY - rect.top } : null
  }

  // Stop drawing once the hero has scrolled out of view.
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    start()
  })
  const resizeObserver = new ResizeObserver(resize)

  resize()
  observer.observe(el)
  resizeObserver.observe(el)
  window.addEventListener('pointermove', onMove, { passive: true })

  cleanup = () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    resizeObserver.disconnect()
    window.removeEventListener('pointermove', onMove)
  }
})

onBeforeUnmount(() => {
  gsap.killTweensOf(state)
  cleanup?.()
})
</script>

<template>
  <canvas
    ref="canvas"
    aria-hidden="true"
    class="absolute inset-0 -z-10 size-full opacity-40 md:opacity-100 md:[mask-image:linear-gradient(to_right,transparent_5%,black_60%)]"
  />
</template>
