<script setup lang="ts">
import { BOT_URL, INSTAGRAM } from '../config'
import { useI18n } from '../i18n'

const { t, privacyUrl } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <section class="cta">
    <div class="wrap">
      <h2>{{ t.footer.title }}</h2>
      <p>{{ t.footer.lead }}</p>
      <a :href="BOT_URL" class="btn btn-primary" target="_blank" rel="noopener">{{ t.openBot }}</a>
    </div>
  </section>
  <footer class="footer">
    <div class="wrap row">
      <span class="logo">MotionBot</span>
      <a :href="BOT_URL" target="_blank" rel="noopener">Telegram @motiononline_bot</a>
      <a :href="INSTAGRAM" target="_blank" rel="noopener">Instagram @motionbot.online</a>
      <a :href="privacyUrl">{{ t.footer.privacy }}</a>
      <span>© {{ year }}</span>
    </div>
  </footer>
</template>

<style scoped>
.cta { padding-block: var(--section); text-align: center; }
.cta p { margin: 0.9rem auto 1.75rem; color: var(--muted); font-size: var(--step-1); }
.footer { background: var(--band); padding-block: 1.5rem 2rem; font-size: 0.9375rem; color: var(--muted); }
.row { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; align-items: center; }
.row a { color: var(--muted); text-decoration: none; padding-block: 0.4rem; }
.row a:hover { color: var(--text); text-decoration: underline; }
.logo { font-weight: 600; color: var(--text); margin-right: auto; }
</style>
