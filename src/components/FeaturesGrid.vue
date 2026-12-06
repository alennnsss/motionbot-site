<script setup lang="ts">
import { TabsContent, TabsIndicator, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'
import { featureGroups } from '../data/features'
</script>

<template>
  <section id="features" class="section band">
    <div class="wrap">
      <div class="section-head">
        <h2>Что бот делает с видео</h2>
        <p>То, что обычно делают в монтажке руками, — за один заход.</p>
      </div>

      <div class="layout">
        <TabsRoot :default-value="featureGroups[0].id" class="tabs">
          <TabsList class="list" aria-label="Возможности по темам">
            <TabsIndicator class="indicator" />
            <TabsTrigger v-for="g in featureGroups" :key="g.id" :value="g.id" class="trigger">
              {{ g.label }}
            </TabsTrigger>
          </TabsList>
          <TabsContent v-for="g in featureGroups" :key="g.id" :value="g.id" class="panel">
            <ul class="items">
              <li v-for="(f, i) in g.items" :key="f.title" :style="{ '--i': i }">
                <component :is="f.icon" :size="22" :stroke-width="1.75" class="icon" aria-hidden="true" />
                <div><h3>{{ f.title }}</h3><p>{{ f.text }}</p></div>
              </li>
            </ul>
          </TabsContent>
        </TabsRoot>

        <div class="showcase">
          <figure>
            <video src="/previews/animations.mp4" poster="/previews/animations.webp" autoplay muted loop playsinline preload="metadata" width="720" height="1000" aria-label="Пример анимаций субтитров: 10 вариантов на фразе «Привет, я Магжан»" />
            <figcaption>10 анимаций субтитров</figcaption>
          </figure>
          <figure>
            <img src="/previews/styles.webp" width="720" height="780" loading="lazy" alt="15 готовых стилей субтитров" />
            <figcaption>Стили — одной кнопкой</figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2.5rem; align-items: start; }

/* сегментированный переключатель, как в системных настройках */
.list { position: relative; display: flex; padding: 3px; border-radius: 999px; background: #E3E3E8; width: fit-content; max-width: 100%; overflow-x: auto; scrollbar-width: none; }
.indicator {
  position: absolute; left: 0; top: 3px; bottom: 3px; border-radius: 999px; background: var(--bg);
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.12), 0 1px 1px rgb(0 0 0 / 0.04);
  width: var(--reka-tabs-indicator-size); transform: translateX(var(--reka-tabs-indicator-position));
  transition: width .3s var(--ease-out), transform .3s var(--ease-out);
}
.trigger {
  position: relative; z-index: 1; white-space: nowrap;
  min-height: 40px; padding: 0 1.1rem; border: 0; border-radius: 999px; background: none; cursor: pointer;
  color: var(--muted); font-weight: 500; font-size: 0.9375rem; transition: color .2s;
}
.trigger:hover, .trigger[data-state='active'] { color: var(--text); }

.items { list-style: none; margin: 2rem 0 0; padding: 0; display: grid; gap: 1.5rem; }
.items li { display: flex; gap: 0.9rem; align-items: flex-start; }
.icon { flex: none; margin-top: 0.1rem; color: var(--text); }
h3 { font-size: var(--step-0); margin-bottom: 0.15rem; }
.items p { color: var(--muted); }

.showcase { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; align-items: start; padding: 0.75rem; background: var(--bg); border-radius: 28px; }
figure { margin: 0; }
.showcase video, .showcase img { width: 100%; height: auto; border-radius: 18px; background: #000; }
figcaption { margin: 0.6rem 0.25rem 0.25rem; font-size: var(--step--1); color: var(--muted); }

@media (max-width: 479px) { .trigger { padding: 0 0.75rem; font-size: var(--step--1); } }
@media (min-width: 700px) {
  .items { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .showcase { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
}
@media (min-width: 1000px) {
  .items { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (prefers-reduced-motion: reduce) {
  .indicator { transition: none; }
}
</style>
