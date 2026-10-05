<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap, prefersReducedMotion } from '../lib/motion'

const { t } = useI18n()
const paragraph = ref<HTMLElement | null>(null)
const words = computed(() => t('about.text').split(/\s+/))
let ctx: gsap.Context | undefined

// Words light up one after the other as the paragraph crosses the viewport.
function build() {
  ctx?.revert()
  if (prefersReducedMotion()) return
  ctx = gsap.context(() => {
    gsap.fromTo(
      '[data-word]',
      { opacity: 0.2 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: paragraph.value, start: 'top 80%', end: 'bottom 55%', scrub: true },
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
  <section id="about" class="px-6 py-20 md:px-10 md:py-28">
    <div class="grid gap-8 md:grid-cols-12">
      <p v-reveal class="eyebrow md:col-span-3">01 — {{ t('about.label') }}</p>
      <div class="md:col-span-9 lg:col-span-8">
        <p ref="paragraph" class="font-display text-2xl leading-snug md:text-4xl">
          <span class="sr-only">{{ t('about.text') }}</span>
          <template v-for="(word, index) in words" :key="`${index}-${word}`">
            <span data-word aria-hidden="true">{{ word }}</span>
            {{ ' ' }}
          </template>
        </p>
      </div>
    </div>
  </section>
</template>
