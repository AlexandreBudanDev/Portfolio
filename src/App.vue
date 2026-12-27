<script setup lang="ts">
import { nextTick, onMounted, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import CustomCursor from './components/CustomCursor.vue'
import PageTransition from './components/PageTransition.vue'
import Preloader from './components/Preloader.vue'
import QuickActions from './components/QuickActions.vue'
import ScrollProgress from './components/ScrollProgress.vue'
import SiteBackdrop from './components/SiteBackdrop.vue'
import SiteHeader from './components/SiteHeader.vue'
import { projects, site } from './content/site'
import { initSmoothScroll, lockScroll, ScrollTrigger } from './lib/motion'
import { appReady } from './lib/state'

const { t, locale } = useI18n()
const route = useRoute()

initSmoothScroll()
lockScroll(true)

function updateHeadMeta() {
  const project = route.name === 'project' ? projects.find((entry) => entry.id === route.params.id) : undefined
  const pageTitle = project?.title ?? (route.name === 'legal' ? t('legal.title') : undefined)
  const title = pageTitle ? `${pageTitle} — ${site.name}` : t('meta.title')
  const description = project ? t(`projects.${project.id}.description`) : t('meta.description')

  document.title = title
  const selectors: [string, string][] = [
    ['meta[name="description"]', description],
    ['meta[property="og:title"]', title],
    ['meta[property="og:description"]', description],
    ['meta[name="twitter:title"]', title],
    ['meta[name="twitter:description"]', description],
    ['meta[property="og:url"]', site.url + route.path],
    ['meta[property="og:locale"]', locale.value === 'fr' ? 'fr_FR' : 'en_US'],
  ]
  for (const [selector, content] of selectors) {
    document.querySelector(selector)?.setAttribute('content', content)
  }
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', site.url + route.path)
}

function onLoaded() {
  appReady.value = true
  lockScroll(false)
}

onMounted(() => {
  // Web fonts change text metrics, so trigger positions are measured again.
  document.fonts.ready.then(() => ScrollTrigger.refresh())
})

watch([() => route.name, () => route.params.id, locale], updateHeadMeta, { immediate: true })

// Translated copy has different lengths: re-measure after a language switch.
watch(locale, async () => {
  await nextTick()
  ScrollTrigger.refresh()
})
</script>

<template>
  <div class="grain">
    <SiteBackdrop />
    <Preloader @done="onLoaded" />
    <CustomCursor />
    <ScrollProgress />
    <SiteHeader />
    <main>
      <RouterView />
    </main>
    <QuickActions />
    <PageTransition />
  </div>
</template>
