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
      duration: 1.6,
      ease: 'power2.inOut',
      onUpdate: () => (progress.value = Math.round(counter.value)),
    })
    .add(() => emit('done'), '+=0.15')
    .to(root.value, {
      yPercent: -100,
      duration: 1.1,
      ease: 'expo.inOut',
      onComplete: () => (visible.value = false),
    })
})
</script>

<template>
  <div
    v-if="visible"
    ref="root"
    class="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 md:p-10"
    aria-hidden="true"
  >
    <span class="eyebrow">{{ site.name }}</span>
    <div class="flex items-end justify-between">
      <span class="font-display text-[22vw] leading-[0.8] font-extrabold tabular-nums md:text-[14vw]">
        {{ progress }}
      </span>
      <span class="eyebrow pb-3">%</span>
    </div>
    <div class="absolute inset-x-0 bottom-0 h-1 origin-left bg-accent" :style="{ transform: `scaleX(${progress / 100})` }" />
  </div>
</template>
