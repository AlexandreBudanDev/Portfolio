<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from '../lib/motion'

const bar = ref<HTMLElement | null>(null)
let tween: gsap.core.Tween | undefined

onMounted(() => {
  tween = gsap.fromTo(
    bar.value,
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    },
  )
})

onBeforeUnmount(() => {
  tween?.scrollTrigger?.kill()
  tween?.kill()
})
</script>

<template>
  <div ref="bar" aria-hidden="true" class="fixed inset-x-0 top-0 z-[55] h-0.5 origin-left scale-x-0 bg-accent" />
</template>
