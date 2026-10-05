<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap, lockScroll, prefersReducedMotion } from '../lib/motion'
import { registerTransition } from '../lib/transition'

// Page change: bars rise like a histogram until they cover the screen, the
// page is swapped behind them, then they lift off.
const BARS = 7

const root = ref<HTMLElement | null>(null)
const label = ref('')

onMounted(() => {
  if (prefersReducedMotion()) return
  const el = root.value!
  const bars = el.querySelectorAll('[data-bar]')
  const caption = el.querySelector('[data-caption]')

  registerTransition({
    cover: (text) =>
      new Promise((resolve) => {
        label.value = text
        lockScroll(true)
        gsap
          .timeline({ onComplete: resolve })
          .set(el, { visibility: 'visible' })
          .fromTo(
            bars,
            { scaleY: 0, transformOrigin: '50% 100%' },
            { scaleY: 1, duration: 0.6, ease: 'expo.inOut', stagger: { each: 0.045, from: 'start' } },
          )
          .fromTo(caption, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.3 }, '-=0.25')
      }),
    reveal: () =>
      new Promise((resolve) => {
        gsap
          .timeline({
            delay: 0.15,
            onComplete: () => {
              gsap.set(el, { visibility: 'hidden' })
              lockScroll(false)
              resolve()
            },
          })
          .to(caption, { autoAlpha: 0, y: -12, duration: 0.25 })
          .set(bars, { transformOrigin: '50% 0%' })
          .to(bars, { scaleY: 0, duration: 0.7, ease: 'expo.inOut', stagger: { each: 0.045, from: 'start' } }, '<')
      }),
  })
})

onBeforeUnmount(() => registerTransition(null))
</script>

<template>
  <div ref="root" aria-hidden="true" class="pointer-events-none invisible fixed inset-0 z-[90]">
    <div class="flex size-full">
      <div
        v-for="bar in BARS"
        :key="bar"
        data-bar
        class="h-full flex-1 border-t-2 border-accent bg-surface"
        :class="bar % 2 ? '' : 'bg-[#0d1014]'"
      />
    </div>
    <p data-caption class="absolute inset-0 flex items-center justify-center gap-3 font-mono text-sm tracking-[0.3em]">
      <span class="size-1.5 animate-pulse-dot rounded-full bg-accent" />
      {{ label }}
    </p>
  </div>
</template>
