<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Candles from '../components/Candles.vue'
import SplitText from '../components/SplitText.vue'
import { experiences } from '../content/site'

const { t } = useI18n()
const bullets = ['b1', 'b2', 'b3'] as const
</script>

<template>
  <section id="experience" class="px-6 py-20 md:px-10 md:py-28">
    <div class="grid gap-8 md:grid-cols-12">
      <div class="md:col-span-3">
        <p v-reveal class="eyebrow">02 — {{ t('experience.label') }}</p>
        <SplitText tag="h2" class="mt-3 block font-display text-4xl md:text-5xl" :text="t('experience.title')" />
        <Candles seed="experience" :count="16" class="mt-12 hidden h-40 w-full max-w-56 opacity-40 md:block" />
      </div>

      <ol class="md:col-span-9 lg:col-span-8">
        <li
          v-for="experience in experiences"
          :key="experience.id"
          v-reveal
          class="grid gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 lg:grid-cols-4"
        >
          <div class="font-mono text-[0.6875rem] tracking-wider text-mute uppercase">
            <p class="text-accent">{{ t(`experience.${experience.id}.period`) }}</p>
            <p class="mt-1.5">{{ t(`experience.${experience.id}.place`) }}</p>
          </div>

          <div class="lg:col-span-3">
            <h3 class="font-display text-2xl leading-tight md:text-3xl">
              {{ t(`experience.${experience.id}.role`) }}
            </h3>
            <p class="mt-1.5 text-sm text-accent">{{ experience.company }}</p>

            <ul class="mt-6 space-y-4">
              <li v-for="bullet in bullets" :key="bullet" class="text-sm leading-relaxed text-paper/65">
                <span class="text-paper">{{ t(`experience.${experience.id}.${bullet}.label`) }}.</span>
                {{ t(`experience.${experience.id}.${bullet}.text`) }}
              </li>
            </ul>

            <ul class="mt-6 flex flex-wrap gap-1.5">
              <li
                v-for="tech in experience.stack"
                :key="tech"
                class="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6875rem] text-paper/70"
              >
                {{ tech }}
              </li>
            </ul>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
