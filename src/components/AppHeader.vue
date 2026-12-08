<script setup lang="ts">
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { BOT_URL } from '../config'
import { useI18n } from '../i18n'
import SiteControls from './SiteControls.vue'

const { t } = useI18n()
const links = [
  { href: '#how', label: t.nav.how },
  { href: '#features', label: t.nav.features },
  { href: '#pricing', label: t.nav.pricing },
  { href: '#works', label: t.nav.works },
  { href: '#faq', label: t.nav.faq },
]
const open = ref(false)
</script>

<template>
  <header class="header">
    <div class="wrap bar">
      <a href="#top" class="logo" @click="open = false">MotionBot</a>
      <nav class="nav" :aria-label="t.nav.label">
        <a v-for="l in links" :key="l.href" :href="l.href">{{ l.label }}</a>
      </nav>
      <SiteControls class="bar-controls" />
      <a :href="BOT_URL" class="btn btn-primary btn-sm" target="_blank" rel="noopener">{{ t.openBot }}</a>
      <button class="burger" type="button" :aria-expanded="open" aria-controls="mobile-nav" @click="open = !open">
        <component :is="open ? X : Menu" :size="22" aria-hidden="true" />
        <span class="sr-only">{{ open ? t.nav.closeMenu : t.nav.openMenu }}</span>
      </button>
    </div>
    <div v-show="open" id="mobile-nav" class="mobile-nav">
      <nav :aria-label="t.nav.label">
        <a v-for="l in links" :key="l.href" :href="l.href" @click="open = false">{{ l.label }}</a>
      </nav>
      <SiteControls class="mobile-controls" />
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky; top: 0; z-index: 20;
  background: color-mix(in srgb, var(--bg) 80%, transparent);
  backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid var(--hairline);
}
.bar { height: var(--header-h); display: flex; align-items: center; gap: 1rem; }
.logo { font-weight: 600; font-size: 1.25rem; letter-spacing: -0.02em; color: var(--text); text-decoration: none; margin-right: auto; }
.nav { display: none; gap: 1.5rem; white-space: nowrap; }
.btn { flex: none; white-space: nowrap; }
.nav a { text-decoration: none; color: var(--text); opacity: 0.8; font-size: 0.9375rem; transition: opacity .15s; }
.nav a:hover { opacity: 1; }
.burger { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -10px; background: none; border: 0; cursor: pointer; }
.bar-controls { display: none; }
.mobile-controls { justify-content: space-between; margin: 0.5rem 0 0 -0.4rem; }
.mobile-nav { padding: 0.25rem var(--gutter) 1rem; }
.mobile-nav > nav:first-child a { display: block; padding: 0.85rem 0; font-size: var(--step-1); font-weight: 500; color: var(--text); text-decoration: none; border-bottom: 1px solid var(--hairline); }
@media (min-width: 640px) {
  .bar-controls { display: flex; }
  .mobile-controls { display: none; }
}
@media (min-width: 1080px) {
  .nav { display: flex; }
  .burger, .mobile-nav { display: none !important; }
}
</style>
