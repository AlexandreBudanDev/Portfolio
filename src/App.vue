<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import CustomCursor from './components/CustomCursor.vue'
import Preloader from './components/Preloader.vue'
import ScrollProgress from './components/ScrollProgress.vue'
import SiteBackdrop from './components/SiteBackdrop.vue'
import SiteHeader from './components/SiteHeader.vue'
import { initSmoothScroll, lockScroll, ScrollTrigger } from './lib/motion'
import AboutSection from './sections/AboutSection.vue'
import ContactSection from './sections/ContactSection.vue'
import ExperienceSection from './sections/ExperienceSection.vue'
import HeroSection from './sections/HeroSection.vue'
import SkillsSection from './sections/SkillsSection.vue'
import TickerTape from './sections/TickerTape.vue'
import WorkSection from './sections/WorkSection.vue'

const { locale } = useI18n()
const ready = ref(false)

initSmoothScroll()
lockScroll(true)

function onLoaded() {
  ready.value = true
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
      <HeroSection :ready="ready" />
      <TickerTape />
      <AboutSection />
      <ExperienceSection />
      <WorkSection />
      <SkillsSection />
      <ContactSection />
    </main>
  </div>
</template>
