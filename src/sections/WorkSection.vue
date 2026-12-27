<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRouter } from 'vue-router'
import CarouselChart from '../components/CarouselChart.vue'
import SplitText from '../components/SplitText.vue'
import { projects } from '../content/site'
import { gsap, scrollToTarget, ScrollTrigger } from '../lib/motion'

const GAP = 32
/** Scroll distance spent on each card, as a fraction of the viewport height */
const SCROLL_PER_CARD = 0.5

const { t } = useI18n()
const router = useRouter()
const section = ref<HTMLElement | null>(null)
const firstCard = ref<HTMLElement | null>(null)

const last = projects.length - 1
/** Fractional index of the card sitting at the centre */
const progress = ref(0)
/** Distance in px between two neighbouring cards */
const slide = ref(0)
/** Card selected by the scroll; `progress` glides towards it */
const active = ref(0)
/** Raw scroll progress (0–1), so the bar responds between two cards */
const scrolled = ref(0)

let media: gsap.MatchMedia | undefined
let trigger: ScrollTrigger | undefined
let resizeObserver: ResizeObserver | undefined

/** Scroll only picks the card: the glide has its own timing and always ends centred. */
function onScroll(raw: number) {
  scrolled.value = raw
  const index = Math.round(raw * last)
  if (index === active.value) return
  active.value = index
  gsap.to(progress, { value: index, duration: 0.8, ease: 'power3.out', overwrite: true })
}

function goTo(index: number) {
  const target = Math.min(last, Math.max(0, index))
  // While pinned, navigating means scrolling the page to that card's position.
  if (trigger) scrollToTarget(trigger.start + (target / last) * (trigger.end - trigger.start))
  else {
    active.value = progress.value = target
    scrolled.value = target / last
  }
}

/** The centred card opens its project page; a side card comes to the centre. */
function onCardClick(index: number) {
  if (index === active.value) router.push({ name: 'project', params: { id: projects[index].id } })
  else goTo(index)
}

function cardStyle(index: number) {
  const distance = index - progress.value
  const away = Math.min(Math.abs(distance), 1)
  return {
    transform: `translate3d(${distance * slide.value}px, 0, 0) scale(${1 - away * 0.1})`,
    opacity: 1 - away * 0.65,
  }
}

onMounted(() => {
  const card = firstCard.value!
  resizeObserver = new ResizeObserver(() => (slide.value = card.offsetWidth + GAP))
  resizeObserver.observe(card)

  // The section stays pinned while the page scroll moves through the cards.
  media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    trigger = ScrollTrigger.create({
      trigger: section.value,
      start: 'top top',
      end: () => `+=${last * window.innerHeight * SCROLL_PER_CARD}`,
      pin: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => onScroll(self.progress),
    })
    return () => (trigger = undefined)
  })
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  media?.revert()
  gsap.killTweensOf(progress)
})
</script>

<template>
  <section id="work" ref="section" class="relative flex h-svh min-h-[38rem] flex-col overflow-hidden pt-20 pb-8">
    <div class="absolute inset-0 -z-10 opacity-60">
      <CarouselChart :progress="progress" :steps="last" />
    </div>

    <div class="flex items-end justify-between gap-6 px-6 md:px-10">
      <div>
        <p v-reveal class="eyebrow">03 — {{ t('work.label') }}</p>
        <SplitText tag="h2" class="mt-3 block font-display text-4xl md:text-5xl" :text="t('work.title')" />
      </div>
      <p class="eyebrow pb-2 tabular-nums">
        <span class="text-paper">0{{ active + 1 }}</span> / 0{{ projects.length }}
      </p>
    </div>

    <div class="grid flex-1 place-items-center" aria-roledescription="carousel" role="group" :aria-label="t('work.title')">
      <article
        v-for="(project, index) in projects"
        :key="project.id"
        :ref="(el) => index === 0 && (firstCard = el as HTMLElement)"
        :aria-hidden="index !== active"
        class="group flex w-[min(34rem,84vw)] flex-col rounded-2xl border bg-surface p-6 transition-[border-color,box-shadow] duration-500 [grid-area:1/1] md:p-9"
        :class="
          index === active
            ? 'border-accent/40 hover:border-accent hover:shadow-[0_0_0_1px_rgb(70_214_160/0.35),0_0_2.5rem_rgb(70_214_160/0.25)]'
            : 'cursor-pointer border-line hover:border-accent/50 hover:shadow-[0_0_2rem_rgb(70_214_160/0.2)]'
        "
        :style="cardStyle(index)"
        @click="onCardClick(index)"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs tracking-wider">
          <div class="flex items-center gap-3">
            <span class="text-accent">{{ project.ticker }}</span>
            <span
              v-if="project.status === 'in_progress'"
              class="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-2 py-0.5 text-[0.625rem] tracking-wider text-accent uppercase"
            >
              <span class="size-1.5 animate-pulse-dot rounded-full bg-accent" />
              {{ t('project.statuses.in_progress') }}
            </span>
          </div>
          <span class="eyebrow">{{ t(`projects.${project.id}.category`) }}</span>
        </div>

        <h3 class="mt-6 font-display text-4xl md:mt-8 md:text-5xl">{{ project.title }}</h3>
        <p class="mt-4 text-sm leading-relaxed text-paper/65">{{ t(`projects.${project.id}.description`) }}</p>

        <ul class="mt-6 flex flex-wrap gap-1.5">
          <li
            v-for="tech in project.stack"
            :key="tech"
            class="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6875rem] text-paper/70"
          >
            {{ tech }}
          </li>
        </ul>

        <div class="mt-auto flex items-center border-t border-line pt-5 max-md:mt-6 md:mt-8">
          <RouterLink
            :to="{ name: 'project', params: { id: project.id } }"
            :tabindex="index === active ? 0 : -1"
            class="flex w-full items-center justify-between text-sm text-paper transition-colors duration-300 group-hover:text-accent"
            @click.stop
          >
            {{ t('work.open') }}
            <span class="transition-transform duration-500 ease-expo group-hover:translate-x-1">→</span>
          </RouterLink>
        </div>
      </article>
    </div>

    <div class="flex items-center justify-center gap-5 px-6">
      <button
        type="button"
        class="flex size-10 items-center justify-center rounded-full border border-line bg-ink/60 transition-colors duration-300 enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30"
        :aria-label="t('work.previous')"
        :disabled="active === 0"
        @click="goTo(active - 1)"
      >
        ←
      </button>
      <div class="h-px w-32 bg-line md:w-48">
        <div
          class="h-full origin-left bg-accent"
          :style="{ transform: `scaleX(${scrolled})` }"
        />
      </div>
      <button
        type="button"
        class="flex size-10 items-center justify-center rounded-full border border-line bg-ink/60 transition-colors duration-300 enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30"
        :aria-label="t('work.next')"
        :disabled="active === last"
        @click="goTo(active + 1)"
      >
        →
      </button>
    </div>
  </section>
</template>
