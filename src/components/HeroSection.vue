<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { Play } from 'lucide-vue-next'
import { BOT_URL } from '../config'

const phone = ref<HTMLElement>()
let mm: gsap.MatchMedia | undefined
onMounted(() => {
  mm = gsap.matchMedia()
  // единственная анимация страницы: чат разыгрывает работу бота — видео ушло → «печатает…» → ответ → готовый ролик
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const q = gsap.utils.selector(phone.value!)
    const pop = { opacity: 0, y: 12, duration: 0.5, ease: 'expo.out' }
    gsap.timeline({ delay: 0.3 })
      .from(q('.out'), { ...pop, transformOrigin: '100% 100%' })
      .set(q('.typing'), { display: 'flex' }, 0.35)
      .from(q('.typing'), { ...pop, transformOrigin: '0% 100%' }, 0.35)
      .to(q('.typing'), { opacity: 0, duration: 0.15, ease: 'power2.in' }, 0.85)
      .set(q('.typing'), { display: 'none' }, 1.0)
      .from(q('.in:not(.video)'), pop, 1.0)
      .from(q('.video'), { ...pop, clipPath: 'inset(0% 0% 100% 0% round 16px)', duration: 0.7 }, 1.2)
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section id="top" class="hero">
    <div class="wrap copy">
      <h1>Монтаж Reels прямо в&nbsp;Telegram</h1>
      <p class="lead">Отправь видео боту и через пару минут получи готовый ролик: субтитры, музыка, без пауз. На русском и казахском.</p>
      <div class="actions">
        <a :href="BOT_URL" class="btn btn-primary" target="_blank" rel="noopener">Попробовать бесплатно</a>
        <a href="#how" class="link-more">Как это работает ›</a>
      </div>
      <p class="fine">Первое видео бесплатно · Без регистрации · Оплата Telegram Stars</p>
    </div>

    <div class="stage">
      <div ref="phone" class="phone" aria-label="Пример чата с ботом: пользователь отправляет видео, бот присылает готовый ролик" role="img">
        <div class="screen">
          <div class="chat-head">
            <span class="avatar" aria-hidden="true">M</span>
            <span><b>MotionBot</b><small>бот</small></span>
          </div>
          <div class="chat">
            <div class="msg out file">
              <span class="file-icon"><Play :size="15" fill="currentColor" /></span>
              <span><b>IMG_2481.MOV</b><small>0:48 · 17 МБ</small></span>
            </div>
            <div class="msg in typing" aria-hidden="true"><i /><i /><i /></div>
            <div class="msg in">Убрал паузы и «э-э», добавил субтитры и музыку. Держи 👇</div>
            <div class="msg in video">
              <video src="/works/03-uderzhanie-muted.mp4" poster="/works/03-uderzhanie.webp" autoplay muted loop playsinline preload="metadata" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { padding-top: clamp(2.25rem, 5vw, 3.75rem); }
.copy { text-align: center; max-width: 52rem; }
.lead { margin: 1.25rem auto 0; max-width: 37rem; font-size: var(--step-1); line-height: 1.4; color: var(--muted); }
.actions { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.75rem 1.75rem; margin-top: 1.75rem; }
.fine { margin-top: 1.1rem; font-size: var(--step--1); color: var(--muted); }

.stage {
  margin: clamp(1.75rem, 4vw, 2.5rem) auto 0; max-width: calc(var(--wrap) - 2 * var(--gutter));
  padding-top: clamp(1.25rem, 3vw, 2rem);
  background: var(--band); border-radius: 28px 28px 0 0;
  display: flex; justify-content: center; overflow: hidden;
}
/* телефон «врастает» в нижний край сцены, как продуктовый кадр */
.phone {
  width: min(300px, 76vw); aspect-ratio: 9 / 15;
  padding: 9px 9px 0; border-radius: 46px 46px 0 0;
  background: #1D1D1F;
  box-shadow: 0 30px 60px -20px rgb(0 0 0 / 0.35);
}
.screen { height: 100%; border-radius: 38px 38px 0 0; background: #FFFFFF; overflow: hidden; display: flex; flex-direction: column; color: var(--text); }
.chat-head { display: flex; gap: 0.6rem; align-items: center; padding: 1.4rem 1rem 0.7rem; border-bottom: 1px solid rgb(0 0 0 / 0.08); font-size: 0.9375rem; }
.chat-head b, .file b { display: block; line-height: 1.2; font-weight: 600; }
.chat-head small, .file small { color: var(--muted); font-size: 0.8125rem; }
.avatar { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--accent); color: var(--on-accent); font-weight: 600; }
.chat { flex: 1; display: flex; flex-direction: column; gap: 0.45rem; padding: 0.75rem; min-height: 0; overflow: hidden; background: #EEF1F5; }
.msg { max-width: 82%; padding: 0.5rem 0.75rem; border-radius: 16px; font-size: 0.9375rem; line-height: 1.4; }
.out { align-self: flex-end; background: #DCEBFF; border-bottom-right-radius: 4px; }
.in { align-self: flex-start; background: #FFFFFF; border-bottom-left-radius: 4px; }
.file { display: flex; gap: 0.6rem; align-items: center; }
.file-icon { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--accent); color: var(--on-accent); flex: none; }
.video { padding: 4px; width: 58%; flex: none; }
.video video { width: 100%; aspect-ratio: 9 / 16; object-fit: cover; border-radius: 12px; background: #000; }
.typing { display: none; gap: 4px; padding: 0.7rem 0.85rem; }
.typing i { width: 6px; height: 6px; border-radius: 50%; background: var(--muted); animation: dot 1s infinite var(--ease-out); }
.typing i:nth-child(2) { animation-delay: .15s; }
.typing i:nth-child(3) { animation-delay: .3s; }
@keyframes dot { 0%, 60%, 100% { opacity: .35; transform: none; } 30% { opacity: 1; transform: translateY(-3px); } }
@media (min-width: 900px) { .phone { width: 330px; } }
@media (max-width: 599px) {
  .lead { font-size: var(--step-0); margin-top: 1rem; }
  .actions { margin-top: 1.4rem; }
  .fine { margin-top: 0.8rem; }
  .stage { margin-inline: var(--gutter); margin-top: 1.5rem; padding-top: 1rem; }
  .chat-head { padding-top: 1rem; }
}
</style>
