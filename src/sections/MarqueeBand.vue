<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { marquee } from '../content/site'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/motion'

const track = ref<HTMLElement | null>(null)
let tween: gsap.core.Tween | undefined
let trigger: ScrollTrigger | undefined

onMounted(() => {
  if (prefersReducedMotion()) return
  // The list is rendered twice, so sliding by half the track loops seamlessly.
  tween = gsap.to(track.value, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 })
  // Scrolling speeds the band up and sets its direction.
  trigger = ScrollTrigger.create({
    onUpdate: (self) => {
      const direction = self.direction || 1
      const boost = gsap.utils.clamp(0, 6, Math.abs(self.getVelocity()) / 250)
      gsap.to(tween!, {
        timeScale: direction * (1 + boost),
        duration: 0.3,
        overwrite: true,
        // Ease back to cruising speed once the scroll settles.
        onComplete: () => gsap.to(tween!, { timeScale: direction, duration: 1.2 }),
      })
    },
  })
})

onBeforeUnmount(() => {
  trigger?.kill()
  tween?.kill()
})
</script>

<template>
  <div aria-hidden="true" class="overflow-hidden border-y border-line py-6 md:py-8">
    <div ref="track" class="flex w-max will-change-transform">
      <ul v-for="copy in 2" :key="copy" class="flex shrink-0 items-center">
        <li
          v-for="(item, index) in marquee"
          :key="item"
          class="flex items-center font-display text-4xl font-extrabold tracking-tight whitespace-nowrap uppercase md:text-6xl"
        >
          <span :class="index % 2 ? 'text-outline' : ''">{{ item }}</span>
          <span class="mx-8 text-2xl text-accent md:mx-12">✦</span>
        </li>
      </ul>
    </div>
  </div>
</template>
