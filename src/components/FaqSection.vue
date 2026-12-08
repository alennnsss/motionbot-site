<script setup lang="ts">
import { AccordionContent, AccordionHeader, AccordionItem, AccordionRoot, AccordionTrigger } from 'reka-ui'
import { Plus } from 'lucide-vue-next'
import { useI18n } from '../i18n'

const { t } = useI18n()
</script>

<template>
  <section id="faq" class="section band">
    <div class="wrap">
      <div class="section-head"><h2>{{ t.faq.title }}</h2></div>
      <AccordionRoot type="single" collapsible class="list">
        <AccordionItem v-for="(item, i) in t.faq.items" :key="item.q" :value="String(i)" class="item">
          <AccordionHeader as="h3" class="q">
            <AccordionTrigger class="trigger"><span>{{ item.q }}</span><Plus :size="22" class="icon" aria-hidden="true" /></AccordionTrigger>
          </AccordionHeader>
          <AccordionContent class="content"><p>{{ item.a }}</p></AccordionContent>
        </AccordionItem>
      </AccordionRoot>
    </div>
  </section>
</template>

<style scoped>
.list { max-width: 46rem; margin-inline: auto; border-top: 1px solid var(--line); }
.item { border-bottom: 1px solid var(--line); }
.q { font: inherit; letter-spacing: normal; }
.trigger {
  display: flex; width: 100%; justify-content: space-between; align-items: center; gap: 1rem;
  padding: 1.35rem 0; border: 0; background: none; cursor: pointer; text-align: left;
  font-weight: 500; font-size: var(--step-1); letter-spacing: -0.015em; transition: color .2s;
}
.trigger:hover { color: var(--accent-text); }
.icon { flex: none; color: var(--muted); transition: transform .3s var(--ease-out); }
.trigger[data-state='open'] .icon { transform: rotate(45deg); }
.content { overflow: hidden; }
.content[data-state='open'] { animation: open .35s var(--ease-out); }
.content[data-state='closed'] { animation: close .25s ease-in; }
.content p { padding: 0 2.5rem 1.5rem 0; color: var(--muted); max-width: 42rem; }
@keyframes open { from { height: 0; opacity: 0; } to { height: var(--reka-accordion-content-height); opacity: 1; } }
@keyframes close { from { height: var(--reka-accordion-content-height); opacity: 1; } to { height: 0; opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .icon { transition: none; }
  .content[data-state] { animation: none; }
}
</style>
