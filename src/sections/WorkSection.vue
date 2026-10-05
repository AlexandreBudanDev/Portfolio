<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ProjectCard from '../components/ProjectCard.vue'
import SplitText from '../components/SplitText.vue'
import { projects } from '../content/site'
import { gsap } from '../lib/motion'

const { t } = useI18n()
const section = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)
const bar = ref<HTMLElement | null>(null)
let media: gsap.MatchMedia | undefined

onMounted(() => {
  media = gsap.matchMedia()
  // Desktop only: pin the section and turn vertical scroll into a horizontal pan.
  media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const distance = () => track.value!.scrollWidth - window.innerWidth
    gsap.to(track.value, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section.value,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => gsap.set(bar.value, { scaleX: self.progress }),
      },
    })
  })
})

onBeforeUnmount(() => media?.revert())
</script>

<template>
  <section id="work" ref="section" class="overflow-hidden py-28 lg:flex lg:h-svh lg:flex-col lg:py-0">
    <header class="flex items-end justify-between gap-6 px-6 md:px-10 lg:pt-24">
      <div>
        <p v-reveal class="eyebrow">02 — {{ t('work.label') }}</p>
        <SplitText
          tag="h2"
          class="mt-4 block font-display text-4xl font-extrabold tracking-tighter uppercase md:text-7xl"
          :text="t('work.title')"
        />
      </div>
      <div class="hidden items-center gap-4 pb-3 lg:flex">
        <span class="eyebrow">{{ t('work.hint') }}</span>
        <span class="block h-px w-32 bg-line">
          <span ref="bar" class="block h-full origin-left scale-x-0 bg-accent" />
        </span>
      </div>
    </header>

    <div
      ref="track"
      class="mt-14 flex flex-col gap-16 px-6 md:px-10 lg:mt-0 lg:w-max lg:flex-1 lg:flex-row lg:items-center lg:gap-10 lg:pr-[12vw] lg:will-change-transform"
    >
      <ProjectCard v-for="(project, index) in projects" :key="project.id" :project="project" :index="index" />
    </div>
  </section>
</template>
