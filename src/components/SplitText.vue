<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/motion'

const props = withDefaults(
  defineProps<{
    text: string
    tag?: string
    by?: 'words' | 'chars'
    /** 'scroll' plays when entering the viewport, 'manual' waits for `play` */
    mode?: 'scroll' | 'manual'
    play?: boolean
    delay?: number
    stagger?: number
  }>(),
  { tag: 'span', by: 'words', mode: 'scroll', play: false, delay: 0, stagger: 0.05 },
)

const root = ref<HTMLElement | null>(null)
const played = ref(false)
let trigger: ScrollTrigger | undefined

const words = computed(() =>
  props.text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (props.by === 'chars' ? [...word] : [word])),
)

function run() {
  if (played.value || !root.value) return
  played.value = true
  gsap.fromTo(
    root.value.querySelectorAll('.split-piece'),
    { yPercent: 110 },
    {
      yPercent: 0,
      duration: 1.2,
      ease: 'expo.out',
      stagger: props.stagger,
      delay: props.delay,
      clearProps: 'transform',
    },
  )
}

onMounted(() => {
  if (prefersReducedMotion()) {
    played.value = true
  } else if (props.mode === 'scroll') {
    trigger = ScrollTrigger.create({ trigger: root.value, start: 'top 90%', once: true, onEnter: run })
  } else if (props.play) {
    run()
  }
})

watch(
  () => props.play,
  (value) => {
    if (value && props.mode === 'manual') run()
  },
)

onBeforeUnmount(() => trigger?.kill())
</script>

<template>
  <component :is="tag" ref="root" data-split :data-played="played">
    <span class="sr-only">{{ text }}</span>
    <template v-for="(word, wordIndex) in words" :key="`${wordIndex}-${word.join('')}`">
      <span
        aria-hidden="true"
        class="-my-[0.1em] inline-block overflow-hidden py-[0.1em] align-bottom whitespace-nowrap"
      >
        <span
          v-for="(piece, pieceIndex) in word"
          :key="pieceIndex"
          class="split-piece inline-block will-change-transform"
          >{{ piece }}</span
        >
      </span>
      {{ ' ' }}
    </template>
  </component>
</template>
