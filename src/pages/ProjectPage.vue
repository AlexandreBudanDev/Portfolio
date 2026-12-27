<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import Candles from '../components/Candles.vue'
import SplitText from '../components/SplitText.vue'
import { projects, site } from '../content/site'

// Template shared by every project: the content comes from `projects` in
// src/content/site.ts and the `projects.<id>` texts of the locales.
const props = defineProps<{ id: string }>()

const { t } = useI18n()

const index = computed(() => Math.max(0, projects.findIndex((entry) => entry.id === props.id)))
const project = computed(() => projects[index.value])
const next = computed(() => projects[(index.value + 1) % projects.length])

const sections = ['context', 'approach', 'outcome'] as const
const highlights = ['h1', 'h2', 'h3'] as const

const fileUrl = (file: string) => import.meta.env.BASE_URL + encodeURI(file)
</script>

<template>
  <!-- Keyed so that going to the next project replays the entrance animations -->
  <article :key="project.id" class="px-6 pt-28 md:px-10 md:pt-36">
    <RouterLink
      v-reveal="{ y: 12 }"
      :to="{ name: 'home', hash: '#work' }"
      class="eyebrow inline-flex items-center gap-2 transition-colors duration-300 hover:text-paper"
    >
      ← {{ t('project.back') }}
    </RouterLink>

    <header class="mt-10 grid gap-8 md:grid-cols-12">
      <div class="md:col-span-8">
        <p v-reveal class="flex items-center gap-4 font-mono text-xs tracking-wider">
          <span class="text-accent">{{ project.ticker }}</span>
          <span class="eyebrow">{{ t(`projects.${project.id}.category`) }}</span>
        </p>
        <h1 class="mt-5 font-display text-5xl leading-none tracking-tight md:text-7xl">
          <SplitText :text="project.title" by="chars" :stagger="0.025" />
        </h1>
        <p v-reveal="{ delay: 0.15 }" class="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
          {{ t(`projects.${project.id}.description`) }}
        </p>
      </div>

      <dl v-reveal="{ delay: 0.25 }" class="self-end border-t border-line text-sm md:col-span-4">
        <div class="flex items-baseline justify-between gap-6 border-b border-line py-3">
          <dt class="eyebrow">{{ t('project.type') }}</dt>
          <dd class="text-right text-paper/85">{{ t(`project.${project.kind}`) }}</dd>
        </div>
        <div class="flex items-baseline justify-between gap-6 border-b border-line py-3">
          <dt class="eyebrow">{{ t('project.status') }}</dt>
          <dd class="flex items-center justify-end gap-2 text-right text-paper/85">
            <span
              v-if="project.status === 'in_progress'"
              class="size-1.5 animate-pulse-dot rounded-full bg-accent"
            />
            <span :class="project.status === 'in_progress' && 'text-accent'">
              {{ t(`project.statuses.${project.status}`) }}
            </span>
          </dd>
        </div>
        <div class="flex items-baseline justify-between gap-6 border-b border-line py-3">
          <dt class="eyebrow">{{ t('project.stack') }}</dt>
          <dd class="text-right text-paper/85">{{ project.stack.join(' · ') }}</dd>
        </div>
        <div class="flex items-baseline justify-between gap-6 border-b border-line py-3">
          <dt class="eyebrow">{{ t('project.code') }}</dt>
          <dd class="text-right">
            <a
              v-if="project.href"
              :href="project.href"
              target="_blank"
              rel="noreferrer"
              class="text-accent transition-colors duration-300 hover:text-paper"
            >
              {{ t('project.repository') }} ↗
            </a>
            <span v-else class="text-paper/50">{{ t('project.private') }}</span>
          </dd>
        </div>
      </dl>
    </header>

    <!-- Cover: a generated chart, unique to each project -->
    <div
      v-reveal="{ delay: 0.3 }"
      class="mt-14 overflow-hidden rounded-2xl border border-line bg-surface/60 px-6 pt-10 md:px-10 md:pt-14"
    >
      <Candles :seed="project.id" :count="48" class="h-44 w-full opacity-80 md:h-72" />
      <p class="flex justify-between border-t border-line py-3 font-mono text-[0.6875rem] tracking-wider text-mute">
        <span>{{ project.ticker }}</span>
        <span>{{ site.ticker }}</span>
      </p>
    </div>

    <div class="mt-20 grid gap-x-8 gap-y-14 md:mt-28 md:grid-cols-12">
      <div class="space-y-14 md:col-span-7">
        <section v-for="(section, order) in sections" :key="section" v-reveal>
          <p class="eyebrow">0{{ order + 1 }} — {{ t(`project.${section}`) }}</p>
          <p class="mt-4 font-display text-2xl leading-snug md:text-3xl">
            {{ t(`projects.${project.id}.${section}`) }}
          </p>
        </section>
      </div>

      <aside v-reveal class="md:col-span-4 md:col-start-9">
        <p class="eyebrow">{{ t('project.highlights') }}</p>
        <ul class="mt-4 border-t border-line">
          <li
            v-for="highlight in highlights"
            :key="highlight"
            class="flex gap-3 border-b border-line py-4 text-sm leading-relaxed text-paper/80"
          >
            <span class="pt-1 text-[0.5rem] text-accent">▲</span>
            {{ t(`projects.${project.id}.${highlight}`) }}
          </li>
        </ul>
      </aside>
    </div>

    <!-- Screenshots: each one opens full size, terminal text being hard to read at half width -->
    <section v-if="project.visuals.length" class="mt-20 md:mt-28">
      <p v-reveal class="eyebrow">{{ t('project.visuals') }}</p>
      <div class="mt-5 grid gap-x-4 gap-y-8 md:grid-cols-2">
        <figure v-for="(visual, order) in project.visuals" :key="visual.file" v-reveal="{ delay: order * 0.1 }">
          <a
            :href="fileUrl(visual.file)"
            :title="t('project.openVisual')"
            target="_blank"
            class="group block overflow-hidden rounded-2xl border border-line transition-colors duration-500 hover:border-accent/50"
          >
            <img
              :src="fileUrl(visual.file)"
              :alt="t(`projects.${project.id}.${visual.caption}`)"
              width="1920"
              height="1080"
              loading="lazy"
              decoding="async"
              class="aspect-video w-full object-cover object-top transition-transform duration-700 ease-expo group-hover:scale-[1.02]"
            />
          </a>
          <figcaption class="mt-3 text-sm leading-relaxed text-paper/65">
            {{ t(`projects.${project.id}.${visual.caption}`) }}
          </figcaption>
        </figure>
      </div>
    </section>

    <RouterLink
      :to="{ name: 'project', params: { id: next.id } }"
      class="group mt-20 flex items-end justify-between gap-6 border-t border-line py-10 md:mt-28 md:py-14"
    >
      <span>
        <span class="eyebrow">{{ t('project.next') }}</span>
        <span
          class="mt-3 block font-display text-4xl transition-transform duration-500 ease-expo group-hover:translate-x-3 md:text-6xl"
        >
          {{ next.title }}
        </span>
      </span>
      <span class="font-mono text-xs tracking-wider text-accent">{{ next.ticker }} →</span>
    </RouterLink>

    <footer class="flex gap-6 border-t border-line py-6 font-mono text-[0.6875rem] tracking-wider text-mute">
      <span>© {{ new Date().getFullYear() }} {{ site.name }}</span>
      <RouterLink :to="{ name: 'legal' }" class="uppercase transition-colors hover:text-paper">
        {{ t('footer.legal') }}
      </RouterLink>
    </footer>
  </article>
</template>
