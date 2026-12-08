<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useInView } from '../composables/useInView'
import { Play } from 'lucide-vue-next'
import { workPoster, workSrc, type Work } from '../data/works'
import { useI18n } from '../i18n'

const { t } = useI18n()

const props = defineProps<{ work: Work }>()
const text = t.works.items[props.work.id]
defineEmits<{ open: [work: Work] }>()

const root = ref<HTMLElement>()
const video = ref<HTMLVideoElement>()
const near = useInView(root, { rootMargin: '400px' }) // ленивая подгрузка
const centered = useInView(root, { threshold: 0.75 }) // мобильный: играет карточка, которая почти целиком на экране
const src = ref<string>()
const canHover = ref(false)
const hovered = ref(false)

onMounted(() => { canHover.value = matchMedia('(hover: hover)').matches })
watch(near, (v) => { if (v && !src.value) src.value = workSrc(props.work, false) })

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
watch([hovered, centered, src], () => {
  const v = video.value
  if (!v || !src.value) return
  const play = !reduced() && (canHover.value ? hovered.value : centered.value)
  if (play) v.play().catch(() => {})
  else v.pause()
})
</script>

<template>
  <li ref="root" class="card">
    <button type="button" class="media" :aria-label="`${t.works.watch}: ${text.title}`" @click="$emit('open', work)"
      @mouseenter="hovered = true" @mouseleave="hovered = false">
      <video ref="video" :src="src" :poster="workPoster(work)" muted loop playsinline preload="none" aria-hidden="true" />
      <span class="play" aria-hidden="true"><Play :size="18" fill="currentColor" /></span>
    </button>
    <h3>{{ text.title }}</h3>
    <p class="meta">{{ text.tag }} · {{ work.duration }} {{ t.sec }}</p>
  </li>
</template>

<style scoped>
.media { position: relative; display: block; width: 100%; padding: 0; border: 0; border-radius: 20px; overflow: hidden; background: #000; cursor: pointer; outline-offset: 4px; }
.media video { width: 100%; aspect-ratio: 9 / 16; object-fit: cover; transition: transform .5s var(--ease-out); }
.play {
  position: absolute; right: 0.75rem; bottom: 0.75rem; display: grid; place-items: center;
  width: 44px; height: 44px; border-radius: 50%;
  background: rgb(255 255 255 / 0.9); color: #1D1D1F;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.2);
}
.play svg { margin-left: 2px; }
@media (hover: hover) { .media:hover video { transform: scale(1.03); } }
h3 { margin-top: 0.9rem; font-size: var(--step-0); }
.meta { margin-top: 0.15rem; color: var(--muted); font-size: var(--step--1); }
</style>
