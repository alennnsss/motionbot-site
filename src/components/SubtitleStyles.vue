<script setup lang="ts">
import { computed, ref } from 'vue'
import { subStyles } from '../data/subtitleStyles'
import { useI18n } from '../i18n'

const { t } = useI18n()

const current = ref(subStyles[0].id)
const s = computed(() => subStyles.find(x => x.id === current.value)!)
</script>

<template>
  <div class="sub-styles">
    <div
      class="screen"
      :class="`pos-${s.pos}`"
      :data-id="s.id"
      :style="{ '--c': s.color, '--hl': s.hl, '--size': `${s.size}cqw`, fontFamily: `'${s.font}', sans-serif` }"
    >
      <Transition name="swap" mode="out-in">
        <p :key="s.id" class="sub" :class="[`look-${s.look}`, `layout-${s.layout}`]" aria-live="polite" lang="ru">
          <span v-if="s.layout === 'duo'" class="line"><span class="small">Привет, я</span><span class="big hl">Магжан</span></span>
          <span v-else-if="s.layout === 'word'" class="line"><span class="hl">Магжан</span></span>
          <span v-else-if="s.layout === 'boxword'" class="line">Привет, я <span class="hl plate">Магжан</span></span>
          <span v-else class="line">Привет, я <span class="hl">Магжан</span></span>
        </p>
      </Transition>
    </div>

    <div class="chips" role="group" :aria-label="t.features.stylesLabel">
      <button
        v-for="x in subStyles" :key="x.id" type="button" class="chip"
        :aria-pressed="x.id === current" @click="current = x.id"
      >{{ t.features.styleNames[x.id] }}</button>
    </div>
  </div>
</template>

<style>
/* шрифты бота, урезанные до фразы превью: браузер грузит только тот, что сейчас на экране.
   shortcut: только символы «Привет, я Магжан»; сменишь фразу — пересобери public/fonts/subs */
@font-face { font-family: 'MB Montserrat'; src: url('/fonts/subs/Montserrat.woff') format('woff'); font-display: swap; }
@font-face { font-family: 'MB Montserrat Medium'; src: url('/fonts/subs/MontserratMedium.woff') format('woff'); font-display: swap; }
@font-face { font-family: 'MB Montserrat Light'; src: url('/fonts/subs/MontserratLight.woff') format('woff'); font-display: swap; }
@font-face { font-family: 'MB Exo 2'; src: url('/fonts/subs/Exo2.woff') format('woff'); font-display: swap; }
@font-face { font-family: 'MB Golos'; src: url('/fonts/subs/Golos.woff') format('woff'); font-display: swap; }
@font-face { font-family: 'MB Rubik'; src: url('/fonts/subs/Rubik.woff') format('woff'); font-display: swap; }
@font-face { font-family: 'MB Roboto'; src: url('/fonts/subs/Roboto.woff') format('woff'); font-display: swap; }
@font-face { font-family: 'MB Caveat'; src: url('/fonts/subs/Caveat.woff') format('woff'); font-display: swap; }
@font-face { font-family: 'MB Oswald'; src: url('/fonts/subs/Oswald.woff') format('woff'); font-display: swap; }
@font-face { font-family: 'MB Comfortaa'; src: url('/fonts/subs/Comfortaa.woff') format('woff'); font-display: swap; }
</style>

<style scoped>
/* кадр как у ролика рядом: тёплый свет из окна, холодная тень — читается как видео, а не как плашка */
.screen {
  container-type: inline-size;
  position: relative; display: flex; justify-content: center;
  aspect-ratio: 720 / 1000; padding: 0 7%; border-radius: 18px; overflow: hidden;
  background:
    radial-gradient(90% 60% at 25% 20%, rgb(214 168 128 / 0.55), transparent 75%),
    radial-gradient(80% 60% at 85% 80%, rgb(58 92 140 / 0.75), transparent 75%),
    radial-gradient(120% 90% at 50% 50%, #4A4F5C, #1E222B);
}
.screen::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 55%, rgb(0 0 0 / 0.35)); pointer-events: none; }
.pos-bottom { align-items: flex-end; padding-bottom: 18%; }
.pos-center { align-items: center; }

.sub {
  position: relative; z-index: 1; margin: 0; text-align: center;
  font-size: var(--size); line-height: 1.2; letter-spacing: 0; color: var(--c);
  text-wrap: balance;
}
.hl { color: var(--hl); }

.look-shadow { text-shadow: 0 0.06em 0.3em rgb(0 0 0 / 0.55); }
.look-caps { text-transform: uppercase; text-shadow: 0 0.05em 0 rgb(0 0 0 / 0.3), 0 0.08em 0.35em rgb(0 0 0 / 0.5); }
[data-id='thin'] .sub { letter-spacing: 0.14em; }
.look-neon { text-shadow: 0 0 0.25em currentColor, 0 0 0.8em currentColor; }
.look-neon .hl { text-shadow: 0 0 0.25em var(--hl), 0 0 0.8em var(--hl); }
.look-box .line {
  padding: 0.12em 0.45em; border-radius: 0.18em; background: rgb(12 12 14 / 0.78);
  -webkit-box-decoration-break: clone; box-decoration-break: clone;
}

.layout-duo .line { display: flex; flex-direction: column; align-items: center; }
.layout-duo .small { font-size: 0.6em; }
.layout-duo .big { font-size: 2em; line-height: 1; text-transform: uppercase; }
.plate { display: inline-block; padding: 0.05em 0.3em; border-radius: 0.2em; background: var(--hl); color: #fff; text-shadow: none; }

.swap-enter-active, .swap-leave-active { transition: opacity .18s var(--ease-out), transform .18s var(--ease-out); }
.swap-enter-from { opacity: 0; transform: translateY(0.25em); }
.swap-leave-to { opacity: 0; }

.chips { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.9rem; }
.chip {
  min-height: 36px; padding: 0 0.85rem; border: 0; border-radius: 999px; cursor: pointer;
  background: var(--band); color: var(--text); font-size: var(--step--1); font-weight: 500;
  transition: background-color .15s, color .15s;
}
.chip:hover { background: var(--pressed); }
.chip[aria-pressed='true'] { background: var(--text); color: var(--bg); }

@media (prefers-reduced-motion: reduce) {
  .swap-enter-active, .swap-leave-active { transition: none; }
}
</style>
