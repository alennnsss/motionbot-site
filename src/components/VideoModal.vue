<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { X } from 'lucide-vue-next'
import { WORKS_SOUND } from '../config'
import { workPoster, workSrc, type Work } from '../data/works'

const props = defineProps<{ work: Work | null }>()
const emit = defineEmits<{ close: [] }>()
const dialog = ref<HTMLDialogElement>()
const video = ref<HTMLVideoElement>()

watch(() => props.work, async (w) => {
  if (!w) return
  await nextTick()
  dialog.value?.showModal() // нативный <dialog>: Esc, фокус внутри, inert-фон
  video.value?.play().catch(() => {})
})

function onClose() {
  video.value?.pause()
  emit('close')
}
// клик по подложке закрывает
function onClick(e: MouseEvent) { if (e.target === dialog.value) dialog.value?.close() }
</script>

<template>
  <dialog ref="dialog" class="modal" :aria-label="work?.title" @close="onClose" @click="onClick">
    <div v-if="work" class="body">
      <video ref="video" :src="workSrc(work, WORKS_SOUND)" :poster="workPoster(work)" controls playsinline :muted="!WORKS_SOUND" loop />
      <div class="info">
        <p class="tag">{{ work.tag }} · {{ work.duration }} с</p>
        <h3>{{ work.title }}</h3>
        <p class="desc">{{ work.description }}</p>
      </div>
      <button type="button" class="close" autofocus @click="dialog?.close()"><X :size="22" aria-hidden="true" /><span class="sr-only">Закрыть</span></button>
    </div>
  </dialog>
</template>

<style scoped>
.modal { padding: 0; border: 0; background: transparent; color: var(--text); max-width: min(880px, calc(100vw - 2rem)); max-height: calc(100dvh - 2rem); }
.modal::backdrop { background: rgb(0 0 0 / 0.82); backdrop-filter: blur(6px); }
.modal[open] { animation: pop .22s cubic-bezier(.2,.7,.2,1); }
@keyframes pop { from { opacity: 0; transform: scale(.96); } }
.body { position: relative; display: grid; gap: 1.25rem; background: var(--bg); border-radius: 24px; padding: 1rem; }
video { width: 100%; max-height: calc(100dvh - 12rem); aspect-ratio: 9 / 16; object-fit: contain; background: #000; border-radius: 16px; }
.info { padding: 0 0.5rem 0.5rem; }
.tag { color: var(--muted); font-size: var(--step--1); }
h3 { font-size: var(--step-2); margin: 0.35rem 0 0.75rem; }
.desc { color: var(--muted); max-width: 30rem; }
.close { position: absolute; top: 1.5rem; right: 1.5rem; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; border: 0; background: rgb(255 255 255 / 0.85); color: var(--text); cursor: pointer; }
@media (min-width: 768px) {
  .body { grid-template-columns: auto 1fr; align-items: end; padding: 1.25rem; }
  video { width: auto; height: min(78dvh, 720px); }
  .close { top: 1rem; right: 1rem; }
}
@media (prefers-reduced-motion: reduce) { .modal[open] { animation: none; } }
</style>
