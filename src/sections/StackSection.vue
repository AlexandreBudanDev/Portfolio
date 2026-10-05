<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SplitText from '../components/SplitText.vue'
import { stack } from '../content/site'
import { trackPointer } from '../lib/pointer'

const { t } = useI18n()

// Alternating wide / narrow cells give the grid its bento rhythm.
const spans = ['md:col-span-4', 'md:col-span-2', 'md:col-span-2', 'md:col-span-4']
</script>

<template>
  <section id="stack" class="px-6 py-28 md:px-10 md:py-44">
    <p v-reveal class="eyebrow">03 — {{ t('stack.label') }}</p>
    <SplitText
      tag="h2"
      class="mt-4 block font-display text-4xl font-extrabold tracking-tighter uppercase md:text-7xl"
      :text="t('stack.title')"
    />

    <ul class="mt-14 grid gap-4 md:grid-cols-6">
      <li
        v-for="(group, index) in stack"
        :key="group.id"
        v-reveal="{ delay: (index % 2) * 0.1 }"
        class="spotlight flex min-h-64 flex-col justify-between rounded-3xl border border-line bg-surface/60 p-8"
        :class="spans[index]"
        @pointermove="trackPointer"
      >
        <div class="flex items-start justify-between gap-6">
          <h3 class="font-display text-3xl font-bold">{{ t(`stack.${group.id}.title`) }}</h3>
          <span class="eyebrow text-accent">0{{ index + 1 }}</span>
        </div>
        <div>
          <p class="text-paper/60">{{ t(`stack.${group.id}.note`) }}</p>
          <ul class="mt-5 flex flex-wrap gap-2">
            <li
              v-for="item in group.items"
              :key="item"
              class="rounded-full border border-line px-4 py-1.5 text-sm transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-ink"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </section>
</template>
