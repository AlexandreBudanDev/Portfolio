<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { trackPointer } from '../lib/pointer'

const { t } = useI18n()
const paragraph = ref<HTMLElement | null>(null)
const words = computed(() => t('about.text').split(/\s+/))
const principles = ['p1', 'p2', 'p3'] as const
let ctx: gsap.Context | undefined

// Words light up one after the other as the paragraph crosses the viewport.
function build() {
  ctx?.revert()
  if (prefersReducedMotion()) return
  ctx = gsap.context(() => {
    gsap.fromTo(
      '[data-word]',
      { opacity: 0.15 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: paragraph.value, start: 'top 80%', end: 'bottom 50%', scrub: true },
      },
    )
  }, paragraph.value!)
}

onMounted(build)
// A locale switch re-renders the words, so the tween needs fresh targets.
watch(words, () => nextTick(build))
onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="about" class="px-6 py-28 md:px-10 md:py-44">
    <div class="grid gap-10 md:grid-cols-12">
      <p v-reveal class="eyebrow md:col-span-3">01 — {{ t('about.label') }}</p>
      <p
        ref="paragraph"
        class="font-display text-3xl leading-[1.15] font-semibold tracking-tight md:col-span-9 md:text-5xl lg:text-6xl"
      >
        <span class="sr-only">{{ t('about.text') }}</span>
        <template v-for="(word, index) in words" :key="`${index}-${word}`">
          <span data-word aria-hidden="true">{{ word }}</span>
          {{ ' ' }}
        </template>
      </p>
    </div>

    <ul class="mt-20 grid gap-4 md:mt-32 md:grid-cols-3">
      <li
        v-for="(key, index) in principles"
        :key="key"
        v-reveal="{ delay: index * 0.1 }"
        class="spotlight rounded-3xl border border-line bg-surface/60 p-8"
        @pointermove="trackPointer"
      >
        <span class="eyebrow text-accent">0{{ index + 1 }}</span>
        <h3 class="mt-10 font-display text-2xl font-bold">{{ t(`about.${key}.title`) }}</h3>
        <p class="mt-3 text-paper/60">{{ t(`about.${key}.body`) }}</p>
      </li>
    </ul>
  </section>
</template>
