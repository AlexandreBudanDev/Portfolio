<script setup lang="ts">
import { nextTick, onMounted, watch } from 'vue'
import { RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'
import CustomCursor from './components/CustomCursor.vue'
import PageTransition from './components/PageTransition.vue'
import Preloader from './components/Preloader.vue'
import QuickActions from './components/QuickActions.vue'
import ScrollProgress from './components/ScrollProgress.vue'
import SiteBackdrop from './components/SiteBackdrop.vue'
import SiteHeader from './components/SiteHeader.vue'
import { initSmoothScroll, lockScroll, ScrollTrigger } from './lib/motion'
import { appReady } from './lib/state'

const { locale } = useI18n()

initSmoothScroll()
lockScroll(true)

function onLoaded() {
  appReady.value = true
  lockScroll(false)
}

onMounted(() => {
  // Web fonts change text metrics, so trigger positions are measured again.
  document.fonts.ready.then(() => ScrollTrigger.refresh())
})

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
