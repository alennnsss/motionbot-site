<script setup lang="ts">
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { BOT_URL } from '../config'

const links = [
  { href: '#how', label: 'Как работает' },
  { href: '#features', label: 'Возможности' },
  { href: '#pricing', label: 'Тарифы' },
  { href: '#works', label: 'Ручной монтаж' },
  { href: '#faq', label: 'Вопросы' },
]
const open = ref(false)
</script>

<template>
  <header class="header">
    <div class="wrap bar">
      <a href="#top" class="logo" @click="open = false">MotionBot</a>
      <nav class="nav" aria-label="Разделы">
        <a v-for="l in links" :key="l.href" :href="l.href">{{ l.label }}</a>
      </nav>
      <a :href="BOT_URL" class="btn btn-primary btn-sm" target="_blank" rel="noopener">Открыть бота</a>
      <button class="burger" type="button" :aria-expanded="open" aria-controls="mobile-nav" @click="open = !open">
        <component :is="open ? X : Menu" :size="22" aria-hidden="true" />
        <span class="sr-only">{{ open ? 'Закрыть меню' : 'Открыть меню' }}</span>
      </button>
    </div>
    <nav v-show="open" id="mobile-nav" class="mobile-nav" aria-label="Разделы">
      <a v-for="l in links" :key="l.href" :href="l.href" @click="open = false">{{ l.label }}</a>
    </nav>
  </header>
</template>

<style scoped>
.header {
  position: sticky; top: 0; z-index: 20;
  background: rgb(255 255 255 / 0.8);
  backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid rgb(0 0 0 / 0.08);
}
.bar { height: var(--header-h); display: flex; align-items: center; gap: 1rem; }
.logo { font-weight: 600; font-size: 1.125rem; letter-spacing: -0.02em; color: var(--text); text-decoration: none; margin-right: auto; }
.nav { display: none; gap: 1.75rem; margin-right: 1rem; }
.nav a { text-decoration: none; color: var(--text); opacity: 0.8; font-size: 0.8125rem; transition: opacity .15s; }
.nav a:hover { opacity: 1; }
.burger { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -10px; background: none; border: 0; cursor: pointer; }
.mobile-nav { display: flex; flex-direction: column; padding: 0.25rem var(--gutter) 1rem; }
.mobile-nav a { padding: 0.85rem 0; font-size: var(--step-1); font-weight: 500; color: var(--text); text-decoration: none; border-bottom: 1px solid rgb(0 0 0 / 0.08); }
@media (min-width: 900px) {
  .nav { display: flex; }
  .burger, .mobile-nav { display: none !important; }
}
</style>
