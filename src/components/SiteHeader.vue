<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { site } from '../content/site'
import { locales, setLocale } from '../i18n'
import { lockScroll, ScrollTrigger } from '../lib/motion'

const { t, locale } = useI18n()

const links = ['about', 'work', 'stack', 'contact'] as const
const hidden = ref(false)
const menuOpen = ref(false)
let trigger: ScrollTrigger | undefined

onMounted(() => {
  // Slide the bar away when scrolling down, bring it back when scrolling up.
  trigger = ScrollTrigger.create({
    start: 120,
    end: 'max',
    onUpdate: (self) => (hidden.value = self.direction === 1),
    onLeaveBack: () => (hidden.value = false),
  })
})

watch(menuOpen, (open) => lockScroll(open))

onBeforeUnmount(() => trigger?.kill())
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-expo"
    :class="hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'"
  >
    <div class="flex items-center justify-between px-6 py-5 md:px-10">
      <a v-magnetic href="#top" class="font-display text-xl font-extrabold tracking-tight" :aria-label="site.name">
        {{ site.initials }}<span class="text-accent">.</span>
      </a>

      <nav class="hidden items-center gap-1 rounded-full border border-line bg-ink/50 p-1 backdrop-blur-xl md:flex">
        <a
          v-for="link in links"
          :key="link"
          :href="`#${link}`"
          class="rounded-full px-4 py-2 text-sm text-paper/70 transition-colors duration-300 hover:bg-paper hover:text-ink"
        >
          {{ t(`nav.${link}`) }}
        </a>
      </nav>

      <div class="flex items-center gap-3">
        <div class="flex rounded-full border border-line bg-ink/50 p-1 font-mono text-xs backdrop-blur-xl">
          <button
            v-for="code in locales"
            :key="code"
            type="button"
            class="rounded-full px-3 py-1.5 uppercase transition-colors duration-300"
            :class="locale === code ? 'bg-paper text-ink' : 'text-paper/60 hover:text-paper'"
            :aria-pressed="locale === code"
            :lang="code"
            @click="setLocale(code)"
          >
            {{ code }}
          </button>
        </div>
        <button
          type="button"
          class="rounded-full border border-line bg-ink/50 px-4 py-2 font-mono text-xs uppercase backdrop-blur-xl md:hidden"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? t('nav.close') : t('nav.menu') }}
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <nav
      class="fixed inset-0 -z-10 flex flex-col justify-center gap-2 bg-ink px-6 transition-[clip-path] duration-700 ease-expo md:hidden"
      :class="menuOpen ? '[clip-path:inset(0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'"
      :inert="!menuOpen"
    >
      <a
        v-for="(link, index) in links"
        :key="link"
        :href="`#${link}`"
        class="flex items-baseline gap-4 font-display text-5xl font-extrabold uppercase"
        @click="menuOpen = false"
      >
        <span class="eyebrow">0{{ index + 1 }}</span>
        {{ t(`nav.${link}`) }}
      </a>
    </nav>
  </header>
</template>
