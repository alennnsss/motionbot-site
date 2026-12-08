<script setup lang="ts">
import { nextTick } from 'vue'
import { useDark, useToggle } from '@vueuse/core'
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuPortal, DropdownMenuRoot, DropdownMenuTrigger } from 'reka-ui'
import { Check, Menu, Moon, Sun } from 'lucide-vue-next'
import { locales, useI18n } from '../i18n'

const { locale, t } = useI18n()
const current = locales.find((l) => l.code === locale)!
const toggleDark = useToggle(useDark())

// новая тема раскрывается кругом от кнопки; без View Transitions или при reduced motion меняется сразу
function switchTheme(e: MouseEvent) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return toggleDark()
  const button = e.currentTarget as HTMLElement
  const { left, top, width, height } = button.getBoundingClientRect()
  const x = left + width / 2
  const y = top + height / 2
  const root = document.documentElement.style
  root.setProperty('--reveal-at', `${x}px ${y}px`)
  root.setProperty('--reveal-r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`)
  document.startViewTransition(async () => {
    toggleDark()
    await nextTick()
    button.firstElementChild!.animate(
      { transform: ['rotate(-120deg) scale(0.6)', 'none'] },
      { duration: 600, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    )
  })
}
</script>

<template>
  <div class="controls">
    <DropdownMenuRoot :modal="false">
      <DropdownMenuTrigger class="lang" :aria-label="`${t.nav.language}: ${current.name}`">
        <Menu :size="18" aria-hidden="true" />{{ current.short }}
      </DropdownMenuTrigger>
      <DropdownMenuPortal>
        <DropdownMenuContent class="lang-list" :side-offset="4" align="start" :collision-padding="12">
          <DropdownMenuItem v-for="l in locales" :key="l.code" as="a" :href="l.path" :hreflang="l.code" :lang="l.code"
            :aria-current="l.code === locale ? 'page' : undefined">
            {{ l.name }}<Check v-if="l.code === locale" :size="18" aria-hidden="true" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenuPortal>
    </DropdownMenuRoot>
    <button type="button" class="theme" :aria-label="t.nav.theme" :title="t.nav.theme" @click="switchTheme">
      <span><Moon :size="20" class="moon" aria-hidden="true" /><Sun :size="20" class="sun" aria-hidden="true" /></span>
    </button>
  </div>
</template>

<style scoped>
.controls { display: flex; align-items: center; gap: 0.25rem; }
.lang { display: flex; align-items: center; gap: 0.4rem; min-height: 44px; padding: 0 0.4rem; border: 0; background: none; font-size: 0.9375rem; cursor: pointer; }
.theme { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; background: none; cursor: pointer; }
.sun, :global(.dark .moon) { display: none; }
:global(.dark .sun) { display: block; }
</style>

<style>
/* список рендерится в body через портал, а смена темы рисуется поверх страницы, поэтому стили не scoped */
.lang-list {
  z-index: 40; min-width: 180px; padding: 0.375rem;
  background: var(--raised); color: var(--text); border-radius: 14px; font-size: var(--step--1);
  box-shadow: 0 12px 32px -8px rgb(0 0 0 / 0.22), 0 2px 6px rgb(0 0 0 / 0.08);
  transform-origin: var(--reka-dropdown-menu-content-transform-origin);
  animation: lang-in .2s var(--ease-out);
}
.lang-list[data-state='closed'] { animation: lang-out .15s var(--ease-out) forwards; }
.lang-list a { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 44px; padding: 0 0.75rem; border-radius: 10px; color: inherit; text-decoration: none; }
.lang-list a[aria-current] { font-weight: 600; }
.lang-list a[data-highlighted] { background: var(--pressed); outline: none; }
@keyframes lang-in { from { opacity: 0; transform: scale(0.96); } }
@keyframes lang-out { to { opacity: 0; transform: scale(0.96); } }
@media (prefers-reduced-motion: reduce) { .lang-list, .lang-list[data-state='closed'] { animation: none; } }

::view-transition { pointer-events: none; }
::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
::view-transition-new(root) { animation: theme-reveal .6s cubic-bezier(0.77, 0, 0.175, 1) both; }
@keyframes theme-reveal {
  from { clip-path: circle(0 at var(--reveal-at)); }
  to { clip-path: circle(var(--reveal-r) at var(--reveal-at)); }
}
</style>
