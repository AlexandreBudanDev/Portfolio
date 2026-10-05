<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap, prefersReducedMotion } from '../lib/motion'

const root = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  if (prefersReducedMotion()) return
  // The glows and the grid drift at different speeds as the page scrolls.
  ctx = gsap.context(() => {
    const scrub = { start: 0, end: 'max', scrub: 0.8 }
    gsap.to('[data-glow="a"]', { yPercent: 70, xPercent: -30, ease: 'none', scrollTrigger: scrub })
    gsap.to('[data-glow="b"]', { yPercent: -80, xPercent: 40, ease: 'none', scrollTrigger: scrub })
    gsap.to('[data-grid]', { backgroundPositionY: '-256px', ease: 'none', scrollTrigger: scrub })
  }, root.value!)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <div ref="root" aria-hidden="true" class="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
    <!-- Chart-paper grid: fine lines with a stronger line every fourth cell -->
    <div
      data-grid
      class="absolute inset-0 [background-image:linear-gradient(rgb(255_255_255/0.028)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.028)_1px,transparent_1px),linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] [background-size:64px_64px,64px_64px,256px_256px,256px_256px] [mask-image:radial-gradient(120%_90%_at_50%_40%,black_30%,transparent_100%)]"
    />
    <div
      data-glow="a"
      class="absolute -top-[20vh] right-[-15vw] size-[60vw] rounded-full bg-[radial-gradient(closest-side,rgb(70_214_160/0.11),transparent)]"
    />
    <div
      data-glow="b"
      class="absolute bottom-[-30vh] left-[-20vw] size-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(64_120_220/0.1),transparent)]"
    />
  </div>
</template>
