<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import Candles from '../components/Candles.vue'
import { gsap, prefersReducedMotion } from '../lib/motion'

const { t } = useI18n()
const paragraph = ref<HTMLElement | null>(null)
const words = computed(() => t('about.text').split(/\s+/))
const facts = ['location', 'role', 'education', 'languages', 'focus', 'offMarket'] as const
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
      <div class="md:col-span-3">
        <p v-reveal class="eyebrow">01 — {{ t('about.label') }}</p>
        <Candles seed="profile" :count="16" class="mt-12 hidden h-40 w-full max-w-56 opacity-40 md:block" />
      </div>
      <div class="md:col-span-9 lg:col-span-8">
        <p ref="paragraph" class="font-display text-2xl leading-snug md:text-4xl">
          <span class="sr-only">{{ t('about.text') }}</span>
          <template v-for="(word, index) in words" :key="`${index}-${word}`">
            <span data-word aria-hidden="true">{{ word }}</span>
            {{ ' ' }}
          </template>
        </p>

        <!-- Fund-factsheet style key facts -->
        <dl class="mt-14 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
          <div
            v-for="(fact, index) in facts"
            :key="fact"
            v-reveal="{ delay: (index % 2) * 0.08, y: 20 }"
            class="flex flex-col gap-1.5 border-b border-line py-4"
          >
            <dt class="eyebrow">{{ t(`about.facts.${fact}.label`) }}</dt>
            <dd class="text-sm text-paper/85">{{ t(`about.facts.${fact}.value`) }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
