<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import ShaderBackdrop from '../components/ShaderBackdrop.vue'
import SplitText from '../components/SplitText.vue'
import { site } from '../content/site'
import { gsap, prefersReducedMotion } from '../lib/motion'

const props = defineProps<{ ready: boolean }>()

const { t } = useI18n()
const section = ref<HTMLElement | null>(null)
const content = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  if (prefersReducedMotion()) return
  ctx = gsap.context(() => {
    gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 24 })
    // The headline drifts up and fades as the hero leaves the viewport.
    gsap.to(content.value, {
      yPercent: -18,
      autoAlpha: 0,
      ease: 'none',
      scrollTrigger: { trigger: section.value, start: 'top top', end: 'bottom top', scrub: true },
    })
  }, section.value!)
})

watch(
  () => props.ready,
  (ready) => {
    if (!ready || !ctx) return
    ctx.add(() => {
      gsap.to('[data-hero-fade]', {
        autoAlpha: 1,
        y: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.1,
        delay: 0.7,
      })
    })
  },
)

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="top" ref="section" class="relative flex min-h-svh flex-col justify-end px-6 pt-32 pb-10 md:px-10">
    <ShaderBackdrop />

    <div ref="content">
      <div data-hero-fade class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <span class="eyebrow">{{ t('hero.eyebrow') }}</span>
        <span class="flex items-center gap-3 rounded-full border border-line bg-ink/40 px-4 py-2 text-sm backdrop-blur-md">
          <span class="size-2 animate-pulse-dot rounded-full bg-accent" />
          {{ t('hero.available') }}
        </span>
      </div>

      <h1 class="font-display text-[9.4vw] leading-[0.9] font-extrabold tracking-tighter uppercase md:text-[9vw]">
        <SplitText class="block" :text="site.firstName" by="chars" mode="manual" :play="ready" :stagger="0.035" />
        <SplitText
          class="text-outline block md:pl-[14vw]"
          :text="site.lastName"
          by="chars"
          mode="manual"
          :play="ready"
          :delay="0.2"
          :stagger="0.035"
        />
      </h1>

      <div class="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
        <p data-hero-fade class="font-display text-xl font-semibold text-accent md:col-span-4 md:text-2xl">
          {{ t('hero.role') }}
        </p>
        <p data-hero-fade class="max-w-xl text-lg text-paper/70 md:col-span-6">{{ t('hero.intro') }}</p>
        <a
          data-hero-fade
          href="#about"
          class="eyebrow flex items-center gap-3 self-end transition-colors hover:text-paper md:col-span-2 md:justify-self-end"
        >
          {{ t('hero.scroll') }}
          <span class="relative block h-10 w-px overflow-hidden bg-line">
            <span class="absolute inset-x-0 top-0 h-1/2 animate-scroll-hint bg-accent" />
          </span>
        </a>
      </div>
    </div>
  </section>
</template>
