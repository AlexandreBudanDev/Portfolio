<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import CarouselChart from '../components/CarouselChart.vue'
import SplitText from '../components/SplitText.vue'
import { projects } from '../content/site'
import { gsap, prefersReducedMotion } from '../lib/motion'

const DRAG_THRESHOLD = 6
const GAP = 32

const { t } = useI18n()
const viewport = ref<HTMLElement | null>(null)

const last = projects.length - 1
/** Fractional index of the card sitting at the centre */
const progress = ref(0)
/** Distance in px between two neighbouring cards */
const slide = ref(0)
const dragging = ref(false)
const active = computed(() => Math.min(last, Math.max(0, Math.round(progress.value))))

const state = { value: 0 }
let resizeObserver: ResizeObserver | undefined
let drag: { startX: number; startValue: number; lastX: number; lastTime: number; velocity: number } | null = null

function goTo(index: number) {
  gsap.to(state, {
    value: Math.min(last, Math.max(0, index)),
    duration: prefersReducedMotion() ? 0 : 0.9,
    ease: 'expo.out',
    overwrite: true,
    onUpdate: () => (progress.value = state.value),
  })
}

function cardStyle(index: number) {
  const distance = index - progress.value
  const away = Math.min(Math.abs(distance), 1)
  return {
    transform: `translate3d(${distance * slide.value}px, 0, 0) scale(${1 - away * 0.1})`,
    opacity: 1 - away * 0.6,
  }
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return
  gsap.killTweensOf(state)
  drag = {
    startX: event.clientX,
    startValue: state.value,
    lastX: event.clientX,
    lastTime: event.timeStamp,
    velocity: 0,
  }
}

function onPointerMove(event: PointerEvent) {
  if (!drag || !slide.value) return
  const delta = event.clientX - drag.startX
  if (!dragging.value) {
    if (Math.abs(delta) < DRAG_THRESHOLD) return
    dragging.value = true
    viewport.value?.setPointerCapture(event.pointerId)
  }
  const elapsed = event.timeStamp - drag.lastTime
  if (elapsed > 0) drag.velocity = (event.clientX - drag.lastX) / elapsed
  drag.lastX = event.clientX
  drag.lastTime = event.timeStamp

  // Past the first or last card the track resists instead of stopping dead.
  let value = drag.startValue - delta / slide.value
  if (value < 0) value *= 0.3
  if (value > last) value = last + (value - last) * 0.3
  state.value = value
  progress.value = value
}

function onPointerUp() {
  if (!drag) return
  const { velocity } = drag
  const wasDragging = dragging.value
  drag = null
  if (!wasDragging) return
  // Let the click that ends a drag be swallowed before re-enabling clicks.
  requestAnimationFrame(() => (dragging.value = false))
  // A flick carries the carousel one card further than where it was released.
  const flick = Math.abs(velocity) > 0.4 ? -Math.sign(velocity) * 0.5 : 0
  goTo(Math.round(state.value + flick))
}

function onClickCapture(event: MouseEvent) {
  if (!dragging.value) return
  event.preventDefault()
  event.stopPropagation()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') goTo(active.value + 1)
  else if (event.key === 'ArrowLeft') goTo(active.value - 1)
}

onMounted(() => {
  const card = viewport.value!.querySelector<HTMLElement>('[data-card]')!
  resizeObserver = new ResizeObserver(() => (slide.value = card.offsetWidth + GAP))
  resizeObserver.observe(card)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  gsap.killTweensOf(state)
})
</script>

<template>
  <section id="work" class="py-20 md:py-28">
    <div class="flex items-end justify-between gap-6 px-6 md:px-10">
      <div>
        <p v-reveal class="eyebrow">03 — {{ t('work.label') }}</p>
        <SplitText tag="h2" class="mt-3 block font-display text-4xl md:text-5xl" :text="t('work.title')" />
      </div>
      <p class="eyebrow pb-2 tabular-nums">
        <span class="text-paper">0{{ active + 1 }}</span> / 0{{ projects.length }}
      </p>
    </div>

    <div v-reveal class="relative mt-10 py-16 md:py-24">
      <div class="absolute inset-0 -z-10 opacity-70">
        <CarouselChart :progress="progress" :steps="last" />
      </div>

      <div
        ref="viewport"
        role="group"
        aria-roledescription="carousel"
        :aria-label="t('work.title')"
        tabindex="0"
        :data-cursor="t('work.drag')"
        class="grid touch-pan-y justify-items-center overflow-hidden select-none"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @click.capture="onClickCapture"
        @keydown="onKeydown"
        @dragstart.prevent
      >
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          data-card
          :aria-hidden="index !== active"
          class="flex w-[min(34rem,82vw)] flex-col rounded-2xl border bg-surface/75 p-7 backdrop-blur-md transition-colors duration-500 [grid-area:1/1] md:p-9"
          :class="index === active ? 'border-accent/40' : 'border-line'"
          :style="cardStyle(index)"
          @click="index !== active && goTo(index)"
        >
          <div class="flex items-center justify-between font-mono text-xs tracking-wider">
            <span class="text-accent">{{ project.ticker }}</span>
            <span class="eyebrow">{{ t(`projects.${project.id}.category`) }}</span>
          </div>

          <h3 class="mt-8 font-display text-4xl md:text-5xl">{{ project.title }}</h3>
          <p class="mt-4 text-sm leading-relaxed text-paper/65">{{ t(`projects.${project.id}.description`) }}</p>

          <ul class="mt-6 flex flex-wrap gap-1.5">
            <li
              v-for="tech in project.stack"
              :key="tech"
              class="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6875rem] text-paper/70"
            >
              {{ tech }}
            </li>
          </ul>

          <div class="mt-8 flex min-h-5 items-center border-t border-line pt-5">
            <a
              v-if="project.href"
              :href="project.href"
              target="_blank"
              rel="noreferrer"
              data-cursor=""
              :tabindex="index === active ? 0 : -1"
              class="text-sm text-paper transition-colors duration-300 hover:text-accent"
            >
              {{ t('work.open') }} ↗
            </a>
            <span v-else class="font-mono text-[0.6875rem] tracking-wider text-mute uppercase">
              {{ t('work.professional') }}
            </span>
          </div>
        </article>
      </div>
    </div>

    <div class="mt-8 flex items-center justify-center gap-5 px-6">
      <button
        type="button"
        class="flex size-10 items-center justify-center rounded-full border border-line transition-colors duration-300 enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30"
        :aria-label="t('work.previous')"
        :disabled="active === 0"
        @click="goTo(active - 1)"
      >
        ←
      </button>
      <div class="h-px w-32 bg-line md:w-48">
        <div
          class="h-full origin-left bg-accent"
          :style="{ transform: `scaleX(${Math.min(1, Math.max(0, progress / last))})` }"
        />
      </div>
      <button
        type="button"
        class="flex size-10 items-center justify-center rounded-full border border-line transition-colors duration-300 enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30"
        :aria-label="t('work.next')"
        :disabled="active === last"
        @click="goTo(active + 1)"
      >
        →
      </button>
    </div>
  </section>
</template>
