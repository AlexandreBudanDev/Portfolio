<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import Candles from '../components/Candles.vue'
import SplitText from '../components/SplitText.vue'
import { site } from '../content/site'

const { t, locale } = useI18n()

const now = ref(new Date())
let timer: number | undefined

const localTime = computed(() =>
  new Intl.DateTimeFormat(locale.value, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: site.timeZone,
    timeZoneName: 'short',
  }).format(now.value),
)

onMounted(() => {
  timer = window.setInterval(() => (now.value = new Date()), 10_000)
})

onBeforeUnmount(() => window.clearInterval(timer))
</script>

<template>
  <section id="contact" class="relative overflow-hidden px-6 pt-20 md:px-10 md:pt-28">
    <div
      aria-hidden="true"
      class="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(60%_100%_at_50%_100%,rgb(70_214_160/0.1),transparent)]"
    />

    <Candles
      seed="contact"
      :count="34"
      class="absolute right-0 bottom-24 -z-10 hidden h-64 w-[46vw] opacity-25 [mask-image:linear-gradient(to_right,transparent,black_40%)] lg:block"
    />

    <p v-reveal class="eyebrow">05 — {{ t('contact.label') }}</p>
    <SplitText
      tag="h2"
      class="mt-4 block max-w-3xl font-display text-4xl leading-[1.05] md:text-6xl"
      :text="t('contact.title')"
    />
    <p v-reveal class="mt-6 max-w-md text-paper/65">{{ t('contact.note') }}</p>

    <div v-reveal class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
      <a
        v-magnetic
        :href="`mailto:${site.email}`"
        class="rounded-full bg-accent px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper"
      >
        {{ t('contact.cta') }} ↗
      </a>
      <a
        :href="`mailto:${site.email}`"
        class="relative font-mono text-sm after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 after:ease-expo hover:after:origin-left hover:after:scale-x-100"
      >
        {{ site.email }}
      </a>
    </div>

    <!-- Right padding keeps the links clear of the fixed quick-actions button -->
    <footer
      class="mt-24 flex flex-col gap-4 border-t border-line py-6 font-mono text-[0.6875rem] tracking-wider text-mute sm:flex-row sm:items-center sm:justify-between sm:pr-14"
    >
      <p>© {{ now.getFullYear() }} {{ site.name }}</p>
      <p>
        <span class="uppercase">{{ t('footer.localTime') }}</span>
        <span class="ml-2 text-paper/80 tabular-nums">{{ localTime }}</span>
      </p>
      <ul class="flex flex-wrap gap-x-6 gap-y-3">
        <li v-for="social in site.socials" :key="social.label">
          <a :href="social.href" target="_blank" rel="noreferrer" class="uppercase transition-colors hover:text-paper">
            {{ social.label }} ↗
          </a>
        </li>
        <li>
          <RouterLink :to="{ name: 'legal' }" class="uppercase transition-colors hover:text-paper">
            {{ t('footer.legal') }}
          </RouterLink>
        </li>
        <li>
          <a href="#top" class="uppercase transition-colors hover:text-paper">{{ t('footer.backToTop') }} ↑</a>
        </li>
      </ul>
    </footer>
  </section>
</template>
