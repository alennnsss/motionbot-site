<script setup lang="ts">
import { PopoverArrow, PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'reka-ui'
import { CircleHelp, Star } from 'lucide-vue-next'
import { plans } from '../data/plans'
import { BOT_URL } from '../config'
</script>

<template>
  <section id="pricing" class="section band">
    <div class="wrap">
      <div class="section-head">
        <h2>Тарифы</h2>
        <p>Первое видео бесплатно. Правки к готовому ролику не списывают попытку.</p>
      </div>
      <ul class="plans">
        <li v-for="p in plans" :key="p.id" class="plan">
          <h3>{{ p.title }}</h3>
          <p class="price">
            <template v-if="p.stars">{{ p.stars }} <Star class="star" :size="26" fill="currentColor" :stroke-width="0" aria-label="Telegram Stars" role="img" /></template>
            <template v-else>0</template>
          </p>
          <p class="best">{{ p.best ? 'Выгоднее всего' : '' }}</p>
          <ul class="feat">
            <li v-for="f in p.features" :key="f">{{ f }}</li>
          </ul>
          <a :href="BOT_URL" class="btn btn-sm" :class="p.best ? 'btn-primary' : 'btn-ghost'" target="_blank" rel="noopener">
            {{ p.stars ? 'Купить в боте' : 'Попробовать' }}
          </a>
        </li>
      </ul>
      <div class="note">
        <PopoverRoot>
          <PopoverTrigger class="what"><CircleHelp :size="16" aria-hidden="true" />Что такое Telegram Stars?</PopoverTrigger>
          <PopoverPortal>
            <PopoverContent class="pop" side="top" :side-offset="8" align="center">
              <p><Star class="star-sm" :size="14" fill="currentColor" :stroke-width="0" aria-hidden="true" /> Stars — внутренняя валюта Telegram. Покупаются прямо в приложении через App Store или Google Play, карту на сторонних сайтах вводить не нужно.</p>
              <p>В боте тарифы открываются командой <b>/plans</b>.</p>
              <PopoverArrow class="pop-arrow" :width="14" :height="7" />
            </PopoverContent>
          </PopoverPortal>
        </PopoverRoot>
      </div>
    </div>
  </section>
</template>

<style scoped>
.plans { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
.plan { display: flex; flex-direction: column; align-items: flex-start; padding: 1.75rem 1.5rem; background: var(--bg); border-radius: 20px; }
h3 { font-size: var(--step-0); color: var(--muted); font-weight: 500; }
.price { font-size: 2.875rem; font-weight: 600; letter-spacing: -0.03em; line-height: 1; margin-top: 0.6rem; font-variant-numeric: tabular-nums; }
.price { display: flex; align-items: center; gap: 0.3rem; }
.star, .star-sm { color: #F5A400; }
.star-sm { display: inline; vertical-align: -2px; }
.plan .btn-ghost { background: var(--band); }
.plan .btn-ghost:hover { background: #E8E8ED; }
.best { min-height: 1.3em; margin-top: 0.5rem; font-size: var(--step--1); color: var(--accent-text); font-weight: 500; }
.feat { list-style: none; margin: 1.25rem 0 1.5rem; padding: 0; display: grid; gap: 0.35rem; flex: 1; }
.note { margin-top: 1.5rem; color: var(--muted); font-size: var(--step--1); text-align: center; }
@media (max-width: 479px) { .plan { padding: 1.25rem 1rem; } .price { font-size: 2.25rem; } }
@media (min-width: 1000px) { .plans { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.what { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.4rem 0.6rem; border: 0; border-radius: 8px; background: none; color: var(--accent-text); font-size: var(--step--1); cursor: pointer; }
.what:hover { text-decoration: underline; }
</style>

<style>
/* поповер рендерится в body через портал, поэтому стили не scoped */
.pop {
  z-index: 40; max-width: min(320px, calc(100vw - 2rem)); padding: 0.9rem 1rem; display: grid; gap: 0.5rem;
  background: var(--bg); color: var(--text); border-radius: 14px; font-size: var(--step--1); line-height: 1.45;
  box-shadow: 0 12px 32px -8px rgb(0 0 0 / 0.22), 0 2px 6px rgb(0 0 0 / 0.08);
  transform-origin: var(--reka-popover-content-transform-origin);
  animation: pop-in .2s var(--ease-out);
}
.pop .star-sm { display: inline; vertical-align: -2px; color: #F5A400; }
.pop-arrow { fill: var(--bg); }
@keyframes pop-in { from { opacity: 0; transform: scale(0.96); } }
@media (prefers-reduced-motion: reduce) { .pop { animation: none; } }
</style>
