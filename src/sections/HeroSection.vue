<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import MarketChart from '../components/MarketChart.vue'
import MarketStatus from '../components/MarketStatus.vue'
import SplitText from '../components/SplitText.vue'
import StatusTiles from '../components/StatusTiles.vue'
import { site } from '../content/site'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { appReady } from '../lib/state'

const { t } = useI18n()
const section = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

function enter() {
  ctx?.add(() => {
    gsap.to('[data-hero-fade]', {
      autoAlpha: 1,
      y: 0,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.09,
      delay: 0.5,
    })
  })
}

onMounted(() => {
  if (prefersReducedMotion()) return
  ctx = gsap.context(() => {
    gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 20 })
  }, section.value!)
  // Coming back from another page, the preloader is long gone.
  if (appReady.value) enter()
})

watch(appReady, (ready) => ready && enter())

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="top" ref="section" class="relative flex min-h-svh flex-col px-6 pt-20 pb-8 md:px-10">
    <MarketChart :play="appReady" />

    <StatusTiles data-hero-fade :play="appReady" />

    <div class="flex flex-1 flex-col justify-center py-10 max-md:justify-start">
      <p data-hero-fade class="eyebrow flex items-center gap-3">
        <span class="size-1.5 animate-pulse-dot rounded-full bg-accent" />
        {{ t('hero.eyebrow') }}
      </p>
      <h1 class="mt-6 font-display text-5xl leading-none tracking-tight md:text-7xl lg:text-[5.5rem]">
        <SplitText :text="site.name" by="chars" mode="manual" :play="appReady" :stagger="0.025" />
      </h1>
      <p data-hero-fade class="mt-4 font-display text-2xl text-accent italic md:text-3xl">{{ t('hero.role') }}</p>
      <p data-hero-fade class="mt-6 max-w-lg leading-relaxed text-paper/70">{{ t('hero.intro') }}</p>
      <div data-hero-fade class="mt-9 flex flex-wrap items-center gap-3">
        <a
          v-magnetic
          href="#experience"
          class="rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent"
        >
          {{ t('hero.primary') }}
        </a>
        <a
          v-magnetic
          href="#contact"
          class="rounded-full border border-line px-5 py-2.5 text-sm transition-colors duration-300 hover:border-paper"
        >
          {{ t('hero.secondary') }}
        </a>
      </div>
    </div>

    <div data-hero-fade class="flex flex-col gap-4 border-t border-line pt-5 lg:flex-row lg:items-center lg:justify-between">
      <MarketStatus />
      <p class="font-mono text-[0.6875rem] tracking-wider text-mute">{{ site.ticker }} — {{ t('hero.chart') }}</p>
    </div>
  </section>
</template>
