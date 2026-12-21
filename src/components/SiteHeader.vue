<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { site } from '../content/site'
import { locales, setLocale } from '../i18n'
import { lockScroll, scrollToTarget, ScrollTrigger } from '../lib/motion'

const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()

const links = ['about', 'experience', 'work', 'skills', 'contact'] as const
const hidden = ref(false)
const menuOpen = ref(false)
let trigger: ScrollTrigger | undefined

const homeHref = (section: string) => router.resolve({ name: 'home', hash: `#${section}` }).href

/** Scrolls to a section of the home page, going back to it first if needed. */
async function navigate(section: string) {
  menuOpen.value = false
  // Let the menu release the scroll lock before scrolling.
  await nextTick()
  if (route.name === 'home') scrollToTarget(`#${section}`)
  else router.push({ name: 'home', hash: `#${section}` })
}

onMounted(() => {
  // Slide the bar away when scrolling down, bring it back when scrolling up.
  trigger = ScrollTrigger.create({
    start: 120,
    end: 'max',
    onUpdate: (self) => (hidden.value = self.direction === 1 && self.scroll() > 120),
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
    <div class="relative flex items-center justify-between px-6 py-4 md:px-10">
      <a v-magnetic :href="homeHref('top')" class="font-display text-2xl italic" :aria-label="site.name" @click.prevent="navigate('top')">
        {{ site.initials }}<span class="text-accent">.</span>
      </a>

      <nav class="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-line bg-ink/60 p-1 backdrop-blur-xl lg:flex">
        <a
          v-for="link in links"
          :key="link"
          :href="homeHref(link)"
          @click.prevent="navigate(link)"
          class="rounded-full px-3.5 py-1.5 text-[0.8125rem] text-paper/70 transition-colors duration-300 hover:bg-paper hover:text-ink"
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
          class="rounded-full border border-line bg-ink/50 px-4 py-2 font-mono text-xs uppercase backdrop-blur-xl lg:hidden"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? t('nav.close') : t('nav.menu') }}
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile menu: kept outside the header, whose transform would otherwise confine a fixed element -->
  <nav
    class="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-ink px-6 transition-[clip-path] duration-700 ease-expo lg:hidden"
    :class="menuOpen ? '[clip-path:inset(0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'"
    :inert="!menuOpen"
  >
    <a
      v-for="(link, index) in links"
      :key="link"
      :href="`/#${link}`"
      @click.prevent="navigate(link)"
      class="flex items-baseline gap-4 font-display text-4xl"
    >
      <span class="eyebrow">0{{ index + 1 }}</span>
      {{ t(`nav.${link}`) }}
    </a>
  </nav>
</template>
