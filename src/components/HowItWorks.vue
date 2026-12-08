<script setup lang="ts">
import { useI18n } from '../i18n'

const { t } = useI18n()
</script>

<template>
  <section id="how" class="section">
    <div class="wrap">
      <div class="section-head"><h2>{{ t.how.title }}</h2></div>
      <ol class="steps">
        <li v-for="(s, i) in t.how.steps" :key="s.title">
          <span class="num" aria-hidden="true">{{ i + 1 }}</span>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 2rem; text-align: center; }
.num { display: inline-grid; place-items: center; width: 32px; height: 32px; margin-bottom: 0.9rem; border-radius: 50%; background: var(--text); color: var(--bg); font-size: 1rem; font-weight: 600; }
h3 { font-size: var(--step-1); margin-bottom: 0.35rem; }
p { color: var(--muted); max-width: 18rem; margin-inline: auto; }
@media (min-width: 768px) { .steps { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
