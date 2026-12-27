<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import SplitText from '../components/SplitText.vue'
import { site } from '../content/site'

const { t } = useI18n()

const sections = ['publisher', 'host', 'privacy', 'content'] as const
</script>

<template>
  <article class="px-6 pt-28 pb-20 md:px-10 md:pt-36">
    <RouterLink
      :to="{ name: 'home' }"
      class="eyebrow inline-flex items-center gap-2 transition-colors duration-300 hover:text-paper"
    >
      ← {{ t('legal.back') }}
    </RouterLink>

    <h1 class="mt-10 font-display text-4xl leading-none tracking-tight md:text-6xl">
      <SplitText :text="t('legal.title')" />
    </h1>

    <div class="mt-12 max-w-2xl border-t border-line">
      <section v-for="section in sections" :key="section" class="border-b border-line py-6">
        <h2 class="eyebrow">{{ t(`legal.${section}.title`) }}</h2>
        <p class="mt-3 leading-relaxed text-paper/80">{{ t(`legal.${section}.text`) }}</p>
        <a
          v-if="section === 'publisher'"
          :href="`mailto:${site.email}`"
          class="mt-2 inline-block font-mono text-sm text-accent transition-colors hover:text-paper"
        >
          {{ site.email }}
        </a>
      </section>
    </div>
  </article>
</template>
