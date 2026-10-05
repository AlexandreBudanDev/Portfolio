<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Sparkline from '../components/Sparkline.vue'
import SplitText from '../components/SplitText.vue'
import { projects } from '../content/site'
import { trackPointer } from '../lib/pointer'

const { t } = useI18n()
</script>

<template>
  <section id="work" class="px-6 py-20 md:px-10 md:py-28">
    <p v-reveal class="eyebrow">03 — {{ t('work.label') }}</p>
    <SplitText tag="h2" class="mt-3 block font-display text-4xl md:text-5xl" :text="t('work.title')" />

    <!-- Laid out like a holdings table: one row per project -->
    <div class="mt-12 border-t border-line">
      <div class="eyebrow hidden grid-cols-12 gap-6 border-b border-line py-3 lg:grid">
        <span class="col-span-1">{{ t('work.symbol') }}</span>
        <span class="col-span-6">{{ t('work.name') }}</span>
        <span class="col-span-3">{{ t('work.stack') }}</span>
      </div>

      <component
        :is="project.href ? 'a' : 'div'"
        v-for="(project, index) in projects"
        :key="project.id"
        v-reveal="{ delay: index * 0.08, y: 24 }"
        :href="project.href"
        :target="project.href ? '_blank' : undefined"
        :rel="project.href ? 'noreferrer' : undefined"
        :data-cursor="project.href ? t('work.view') : undefined"
        class="group spotlight grid gap-4 border-b border-line py-8 lg:grid-cols-12 lg:items-start lg:gap-6"
        @pointermove="trackPointer"
      >
        <span class="font-mono text-xs tracking-wider text-accent lg:col-span-1 lg:pt-2">{{ project.ticker }}</span>

        <div class="lg:col-span-6">
          <p class="eyebrow">{{ t(`projects.${project.id}.category`) }}</p>
          <h3
            class="mt-2 font-display text-3xl transition-transform duration-500 ease-expo group-hover:translate-x-2 md:text-4xl"
          >
            {{ project.title }}
          </h3>
          <p class="mt-3 max-w-xl text-sm leading-relaxed text-paper/65">
            {{ t(`projects.${project.id}.description`) }}
          </p>
        </div>

        <ul class="flex flex-wrap content-start gap-1.5 lg:col-span-3 lg:pt-2">
          <li
            v-for="tech in project.stack"
            :key="tech"
            class="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6875rem] text-paper/70"
          >
            {{ tech }}
          </li>
        </ul>

        <div class="hidden items-center justify-end gap-4 text-mute transition-colors duration-500 group-hover:text-accent lg:col-span-2 lg:flex lg:pt-1">
          <Sparkline :seed="project.id" />
          <span v-if="project.href" class="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
        </div>
      </component>
    </div>
  </section>
</template>

<style scoped>
/* The sparkline redraws itself when its row is hovered */
:deep(.sparkline) {
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .group:hover :deep(.sparkline) {
    animation: draw 1.1s var(--ease-expo);
  }
}

@keyframes draw {
  from {
    stroke-dashoffset: 1;
  }
}
</style>
