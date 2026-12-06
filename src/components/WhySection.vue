<script setup lang="ts">
const points = [
  { title: 'Понимает казахский', text: 'Распознаёт казахскую речь и пишет ә, ғ, қ, ң, ө, ұ, ү, һ, і.' },
  { title: 'Помнит твои слова', text: 'Исправил «Маша» на «Магжан» один раз — дальше бот пишет правильно сам.' },
  { title: 'Без карты и подписки', text: 'Оплата Telegram Stars прямо в чате. Карту на сторонних сайтах вводить не нужно.' },
]
</script>

<template>
  <section id="why" class="section">
    <div class="wrap">
      <div class="section-head"><h2>Почему MotionBot</h2></div>
      <ul class="points">
        <li v-for="p in points" :key="p.title">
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
