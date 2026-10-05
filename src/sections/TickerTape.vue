<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { tape } from '../content/site'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/motion'

const track = ref<HTMLElement | null>(null)
let tween: gsap.core.Tween | undefined
let trigger: ScrollTrigger | undefined

onMounted(() => {
  if (prefersReducedMotion()) return
  // The list is rendered twice, so sliding by half the track loops seamlessly.
  tween = gsap.to(track.value, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 })
  // Scrolling speeds the band up and sets its direction.
  trigger = ScrollTrigger.create({
    onUpdate: (self) => {
      const direction = self.direction || 1
      const boost = gsap.utils.clamp(0, 4, Math.abs(self.getVelocity()) / 250)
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
  <div aria-hidden="true" class="overflow-hidden border-y border-line py-3.5">
    <div ref="track" class="flex w-max will-change-transform">
      <ul v-for="copy in 2" :key="copy" class="flex shrink-0 items-center">
        <li
          v-for="item in tape"
          :key="item"
          class="flex items-center gap-2.5 px-7 font-mono text-xs tracking-wider whitespace-nowrap uppercase"
        >
          <span class="text-[0.5rem] text-accent">▲</span>
          <span class="text-paper/80">{{ item }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
