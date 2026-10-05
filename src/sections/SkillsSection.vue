<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SplitText from '../components/SplitText.vue'
import { skills, stack } from '../content/site'
import { gsap, prefersReducedMotion } from '../lib/motion'

const { t } = useI18n()
const bars = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  if (prefersReducedMotion()) return
  ctx = gsap.context(() => {
    gsap.from('[data-bar]', {
      scaleX: 0,
      duration: 1.4,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: bars.value, start: 'top 85%', once: true },
    })
  }, bars.value!)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="skills" class="px-6 py-20 md:px-10 md:py-28">
    <p v-reveal class="eyebrow">04 — {{ t('skills.label') }}</p>
    <SplitText tag="h2" class="mt-3 block font-display text-4xl md:text-5xl" :text="t('skills.title')" />

    <div class="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
      <ul ref="bars" class="space-y-5">
        <li v-for="skill in skills" :key="skill.id">
          <p class="text-sm text-paper/85">{{ t(`skills.${skill.id}`) }}</p>
          <div class="mt-2.5 h-px bg-line">
            <div
              data-bar
              class="relative h-full origin-left bg-accent after:absolute after:top-1/2 after:right-0 after:size-1.5 after:-translate-y-1/2 after:rounded-full after:bg-accent"
              :style="{ width: `${skill.level * 100}%` }"
            />
          </div>
        </li>
      </ul>

      <dl class="border-t border-line">
        <div
          v-for="(group, index) in stack"
          :key="group.id"
          v-reveal="{ delay: index * 0.06, y: 20 }"
          class="grid gap-3 border-b border-line py-5 sm:grid-cols-4"
        >
          <dt class="eyebrow sm:pt-1.5">{{ t(`skills.groups.${group.id}`) }}</dt>
          <dd class="flex flex-wrap gap-1.5 sm:col-span-3">
            <span
              v-for="item in group.items"
              :key="item"
              class="rounded-full border border-line px-3 py-1 text-[0.8125rem] transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              {{ item }}
            </span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
