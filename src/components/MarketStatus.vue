<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { markets } from '../content/site'

const { t } = useI18n()
const now = ref(new Date())
let timer: number | undefined

const sessions = computed(() =>
  markets.map((market) => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: market.timeZone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now.value)
    const part = (type: string) => parts.find((entry) => entry.type === type)?.value ?? ''
    const minutes = Number(part('hour')) * 60 + Number(part('minute'))
    const weekend = ['Sat', 'Sun'].includes(part('weekday'))
    return {
      code: market.code,
      time: `${part('hour')}:${part('minute')}`,
      open: !weekend && minutes >= market.open && minutes < market.close,
    }
  }),
)

onMounted(() => {
  timer = window.setInterval(() => (now.value = new Date()), 20_000)
})

onBeforeUnmount(() => window.clearInterval(timer))
</script>

<template>
  <ul class="grid grid-cols-2 gap-x-8 gap-y-3 font-mono text-[0.6875rem] tracking-wider sm:grid-cols-4">
    <li v-for="session in sessions" :key="session.code" class="flex items-center gap-2.5">
      <span
        class="size-1.5 rounded-full"
        :class="session.open ? 'animate-pulse-dot bg-accent' : 'bg-down/70'"
      />
      <span class="text-paper">{{ session.code }}</span>
      <span class="text-mute tabular-nums">{{ session.time }}</span>
      <span class="uppercase" :class="session.open ? 'text-accent' : 'text-mute'">
        {{ session.open ? t('hero.open') : t('hero.closed') }}
      </span>
    </li>
  </ul>
</template>
