<script setup lang="ts">
import { onMounted, ref } from 'vue'
import emblaCarouselVue from 'embla-carousel-vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import WorkCard from './WorkCard.vue'
import VideoModal from './VideoModal.vue'
import { works, type Work } from '../data/works'
import { useI18n } from '../i18n'

const { t } = useI18n()

const active = ref<Work | null>(null)
const [viewport, embla] = emblaCarouselVue({ align: 'start', containScroll: 'trimSnaps' })
const canPrev = ref(false)
const canNext = ref(true)
onMounted(() => {
  const api = embla.value
  if (!api) return
  const sync = () => { canPrev.value = api.canScrollPrev(); canNext.value = api.canScrollNext() }
  api.on('select', sync).on('reInit', sync)
  sync()
})
</script>

<template>
  <section id="works" class="section">
    <div class="wrap">
      <div class="head">
        <div class="section-head">
          <h2>{{ t.works.title }}</h2>
          <p>{{ t.works.lead }} <a href="#lead" class="link-more">{{ t.works.order }}</a></p>
        </div>
        <div class="nav">
          <button type="button" class="arrow" :disabled="!canPrev" :aria-label="t.works.prev" @click="embla?.scrollPrev()"><ArrowLeft :size="20" aria-hidden="true" /></button>
          <button type="button" class="arrow" :disabled="!canNext" :aria-label="t.works.next" @click="embla?.scrollNext()"><ArrowRight :size="20" aria-hidden="true" /></button>
        </div>
      </div>
      <div ref="viewport" class="viewport">
        <ul class="track">
          <WorkCard v-for="w in works" :key="w.id" :work="w" class="slide" @open="active = $event" />
        </ul>
      </div>
    </div>
    <VideoModal :work="active" @close="active = null" />
  </section>
</template>

<style scoped>
.head { display: flex; align-items: flex-end; justify-content: space-between; gap: 1.5rem; }
.head .section-head { text-align: left; margin-inline: 0; }
.nav { display: none; gap: 0.5rem; margin-bottom: clamp(2.5rem, 5vw, 4rem); }
.arrow {
  display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%;
  border: 0; background: var(--band); color: var(--text); cursor: pointer;
  transition: background-color .2s, opacity .2s;
}
.arrow:hover:not(:disabled) { background: var(--pressed); }
.arrow:disabled { opacity: 0.35; cursor: default; }
.viewport { overflow: hidden; cursor: grab; }
.viewport:active { cursor: grabbing; }
.track { list-style: none; margin: 0; padding: 0; display: flex; gap: 1rem; touch-action: pan-y pinch-zoom; }
.slide { flex: 0 0 72%; min-width: 0; }
@media (min-width: 640px) { .slide { flex-basis: calc((100% - 1.5rem) / 2); } .track { gap: 1.5rem; } }
@media (min-width: 1000px) { .slide { flex-basis: calc((100% - 3rem) / 3); } .nav { display: flex; } }
</style>
