<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Project } from '../content/site'
import { canHover, gsap, prefersReducedMotion } from '../lib/motion'
import { trackPointer } from '../lib/pointer'

const props = defineProps<{ project: Project; index: number }>()

const { t } = useI18n()
const cover = ref<HTMLElement | null>(null)

const TILT = 7
let rotateX: gsap.QuickToFunc | undefined
let rotateY: gsap.QuickToFunc | undefined

onMounted(() => {
  if (!canHover() || prefersReducedMotion()) return
  rotateX = gsap.quickTo(cover.value, 'rotationX', { duration: 0.6, ease: 'power3.out' })
  rotateY = gsap.quickTo(cover.value, 'rotationY', { duration: 0.6, ease: 'power3.out' })
})

function onMove(event: PointerEvent) {
  trackPointer(event)
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  rotateY?.(((event.clientX - rect.left) / rect.width - 0.5) * TILT * 2)
  rotateX?.(-((event.clientY - rect.top) / rect.height - 0.5) * TILT * 2)
}

function onLeave() {
  rotateX?.(0)
  rotateY?.(0)
}

onBeforeUnmount(() => gsap.killTweensOf(cover.value))

const art = {
  background: [
    `radial-gradient(60% 70% at 25% 20%, hsl(${props.project.hue} 90% 62% / 0.85), transparent 70%)`,
    `radial-gradient(55% 60% at 85% 85%, hsl(${props.project.hue + 70} 90% 58% / 0.6), transparent 70%)`,
    `radial-gradient(40% 40% at 70% 15%, hsl(${props.project.hue - 50} 90% 60% / 0.35), transparent 70%)`,
    'var(--color-surface)',
  ].join(', '),
}
</script>

<template>
  <article class="group w-full shrink-0 lg:w-[44vw] xl:w-[36vw]">
    <a
      :href="project.href"
      :data-cursor="t('work.view')"
      class="block [perspective:1200px]"
      @pointermove="onMove"
      @pointerleave="onLeave"
    >
      <div
        ref="cover"
        class="spotlight relative aspect-[4/3] overflow-hidden rounded-3xl border border-line lg:aspect-auto lg:h-[48vh]"
      >
        <div class="absolute inset-0 transition-transform duration-[1.2s] ease-expo group-hover:scale-110" :style="art" />
        <!-- Blueprint grid -->
        <div
          class="absolute inset-0 opacity-25 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:3rem_3rem] [mask-image:radial-gradient(circle_at_center,black,transparent_80%)]"
        />
        <span
          class="text-outline absolute -right-2 -bottom-8 font-display text-[11rem] leading-none font-extrabold select-none"
        >
          0{{ index + 1 }}
        </span>
        <div class="absolute top-5 left-5 flex flex-wrap gap-2">
          <span
            v-for="tech in project.stack"
            :key="tech"
            class="rounded-full border border-paper/20 bg-ink/40 px-3 py-1 font-mono text-[0.7rem] backdrop-blur-md"
          >
            {{ tech }}
          </span>
        </div>
      </div>

      <div class="mt-6 flex items-start justify-between gap-6">
        <div>
          <p class="eyebrow">{{ t(`projects.${project.id}.category`) }}</p>
          <h3 class="mt-2 font-display text-4xl font-bold tracking-tight md:text-5xl">{{ project.title }}</h3>
          <p class="mt-3 max-w-md text-paper/60">{{ t(`projects.${project.id}.description`) }}</p>
        </div>
        <span class="eyebrow pt-1">{{ project.year }}</span>
      </div>
    </a>
  </article>
</template>
