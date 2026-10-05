<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { site } from '../content/site'
import { gsap, prefersReducedMotion } from '../lib/motion'

const emit = defineEmits<{ done: [] }>()

const root = ref<HTMLElement | null>(null)
const visible = ref(true)
const progress = ref(0)

onMounted(() => {
  if (prefersReducedMotion()) {
    visible.value = false
    emit('done')
    return
  }
  const counter = { value: 0 }
  gsap
    .timeline()
    .to(counter, {
      value: 100,
      duration: 1.3,
      ease: 'power2.inOut',
      onUpdate: () => (progress.value = counter.value),
    })
    .add(() => emit('done'), '+=0.15')
    .to(root.value, {
      yPercent: -100,
      duration: 0.9,
      ease: 'expo.inOut',
      onComplete: () => (visible.value = false),
    })
})
</script>

<template>
  <div
    v-if="visible"
    ref="root"
    class="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
    aria-hidden="true"
  >
    <div class="w-48">
      <div class="flex items-baseline justify-between font-mono text-xs">
        <span class="text-mute">{{ site.ticker }}</span>
        <span class="text-accent tabular-nums">{{ progress.toFixed(2) }}</span>
      </div>
      <div class="mt-3 h-px bg-line">
        <div class="h-full origin-left bg-accent" :style="{ transform: `scaleX(${progress / 100})` }" />
      </div>
    </div>
  </div>
</template>
