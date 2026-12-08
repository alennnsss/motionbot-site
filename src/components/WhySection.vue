<script setup lang="ts">
import { useI18n } from '../i18n'

const { t } = useI18n()
</script>

<template>
  <section id="why" class="section">
    <div class="wrap">
      <div class="section-head"><h2>{{ t.why.title }}</h2></div>
      <ul class="points">
        <li v-for="p in t.why.points" :key="p.title">
          <h3>{{ p.title }}</h3>
          <p>{{ p.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.points { list-style: none; margin: 0; padding: 0; display: grid; gap: 2rem 3rem; }
h3 { font-size: var(--step-1); margin-bottom: 0.35rem; }
p { color: var(--muted); max-width: 22rem; }
@media (min-width: 768px) { .points { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
