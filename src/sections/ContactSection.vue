<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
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
  <section id="contact" class="relative overflow-hidden px-6 pt-28 md:px-10 md:pt-44">
    <div
      aria-hidden="true"
      class="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(60%_100%_at_50%_100%,rgb(123_92_255/0.35),transparent)]"
    />

    <p v-reveal class="eyebrow">04 — {{ t('contact.label') }}</p>
    <SplitText
      tag="h2"
      class="mt-6 block font-display text-[7.6vw] leading-[0.95] font-extrabold tracking-tighter uppercase"
      :text="t('contact.title')"
      :stagger="0.08"
    />

    <div class="mt-14 flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
      <p v-reveal class="max-w-md text-lg text-paper/70">{{ t('contact.note') }}</p>
      <a
        v-magnetic="0.4"
        v-reveal
        :href="`mailto:${site.email}`"
        class="group flex size-44 shrink-0 items-center justify-center rounded-full bg-accent text-center font-display text-lg font-bold text-ink transition-colors duration-500 hover:bg-paper md:size-56"
      >
        <span class="transition-transform duration-500 ease-expo group-hover:scale-110">
          {{ t('contact.cta') }} ↗
        </span>
      </a>
    </div>

    <footer class="mt-28 grid gap-6 border-t border-line py-8 text-sm text-paper/60 md:grid-cols-3 md:items-center">
      <p>
        <span class="eyebrow mr-3">{{ t('footer.localTime') }}</span>
        <span class="tabular-nums">{{ localTime }}</span>
      </p>
      <ul class="flex gap-6 md:justify-center">
        <li v-for="social in site.socials" :key="social.label">
          <a
            :href="social.href"
            target="_blank"
            rel="noreferrer"
            class="relative text-paper after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 after:ease-expo hover:after:origin-left hover:after:scale-x-100"
          >
            {{ social.label }}
          </a>
        </li>
      </ul>
      <p class="flex items-center gap-6 md:justify-end">
        <span>© {{ now.getFullYear() }} {{ site.name }}</span>
        <a href="#top" class="eyebrow transition-colors hover:text-paper">{{ t('footer.backToTop') }} ↑</a>
      </p>
      <p class="text-paper/40 md:col-span-3">{{ t('footer.builtWith') }}</p>
    </footer>
  </section>
</template>
