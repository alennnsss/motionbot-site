<script setup lang="ts">
import { useDark, useToggle } from '@vueuse/core'
import { Moon, Sun } from 'lucide-vue-next'
import { locales, useI18n } from '../i18n'

const { locale, t } = useI18n()
const toggleDark = useToggle(useDark())
</script>

<template>
  <div class="controls">
    <nav class="langs" :aria-label="t.nav.language">
      <a v-for="l in locales" :key="l.code" :href="l.path" :hreflang="l.code" :lang="l.code" :aria-label="l.name"
        :aria-current="l.code === locale ? 'page' : undefined">{{ l.short }}</a>
    </nav>
    <button type="button" class="theme" :aria-label="t.nav.theme" :title="t.nav.theme" @click="toggleDark()">
      <Moon :size="20" class="moon" aria-hidden="true" /><Sun :size="20" class="sun" aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.controls { display: flex; align-items: center; gap: 0.25rem; }
.langs { display: flex; }
.langs a { display: grid; place-items: center; min-height: 44px; padding: 0 0.4rem; color: var(--muted); font-size: 0.9375rem; text-decoration: none; }
.langs a:hover, .langs a[aria-current] { color: var(--text); }
.langs a[aria-current] { font-weight: 600; }
.theme { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; background: none; cursor: pointer; }
.sun, :global(.dark .moon) { display: none; }
:global(.dark .sun) { display: block; }
</style>
