<script setup lang="ts">
import { watch } from 'vue'
import { CheckboxIndicator, CheckboxRoot, RadioGroupItem, RadioGroupRoot } from 'reka-ui'
import { toast } from 'vue-sonner'
import { Check, LoaderCircle } from 'lucide-vue-next'
import { useLeadForm } from '../composables/useLeadForm'
import { LEAD_TOPICS, type LeadField } from '../lib/lead'
import { BOT_URL, CONTACT_TG } from '../config'
import { useI18n } from '../i18n'

const { t, privacyUrl } = useI18n()
const { form, errors, status, serverError, touch, submit } = useLeadForm()

async function onSubmit() {
  const bad = await submit()
  if (bad) document.getElementById(`lead-${bad}`)?.focus()
}
const err = (f: LeadField) => (errors[f] ? `lead-${f}-err` : undefined)
watch(status, (s) => { if (s === 'sent') toast.success(t.form.toast, { description: t.form.toastText }) })
</script>

<template>
  <section id="lead" class="section">
    <div class="wrap grid">
      <div class="section-head">
        <h2>{{ t.form.title }}</h2>
        <p>{{ t.form.lead }}</p>
      </div>

      <div v-if="status === 'sent'" class="done" role="status">
        <h3>{{ t.form.sentTitle }}</h3>
        <a :href="BOT_URL" class="btn btn-primary" target="_blank" rel="noopener">{{ t.form.sentTry }}</a>
      </div>

      <form v-else class="form" novalidate @submit.prevent="onSubmit">
        <div class="field">
          <label for="lead-name">{{ t.form.name }}</label>
          <input id="lead-name" v-model="form.name" type="text" autocomplete="name" maxlength="50" required
            :aria-invalid="!!errors.name" :aria-describedby="err('name')" @blur="touch('name')" />
          <p v-if="errors.name" :id="err('name')" class="error">{{ t.form.errors[errors.name] }}</p>
        </div>
        <div class="field">
          <label for="lead-contact">{{ t.form.contact }}</label>
          <input id="lead-contact" v-model="form.contact" type="text" :placeholder="t.form.contactPlaceholder" required
            :aria-invalid="!!errors.contact" :aria-describedby="err('contact')" @blur="touch('contact')" />
          <p v-if="errors.contact" :id="err('contact')" class="error">{{ t.form.errors[errors.contact] }}</p>
        </div>
        <div class="field">
          <span id="lead-topic-label" class="label">{{ t.form.topic }}</span>
          <!-- пять вариантов видны сразу: один тап вместо выпадающего списка -->
          <RadioGroupRoot v-model="form.topic" class="chips" aria-labelledby="lead-topic-label"
            :aria-invalid="!!errors.topic" :aria-describedby="err('topic')" @update:model-value="touch('topic')">
            <RadioGroupItem v-for="(topic, i) in LEAD_TOPICS" :id="i === 0 ? 'lead-topic' : undefined" :key="topic" :value="topic" class="chip">
              <Check :size="15" :stroke-width="2.5" class="chip-check" aria-hidden="true" />{{ t.form.topics[topic] }}
            </RadioGroupItem>
          </RadioGroupRoot>
          <p v-if="errors.topic" :id="err('topic')" class="error">{{ t.form.errors[errors.topic] }}</p>
        </div>
        <div class="field">
          <label for="lead-link">{{ t.form.link }} <span class="opt">{{ t.form.optional }}</span></label>
          <input id="lead-link" v-model="form.link" type="url" inputmode="url" placeholder="https://"
            :aria-invalid="!!errors.link" :aria-describedby="err('link')" @blur="touch('link')" />
          <p v-if="errors.link" :id="err('link')" class="error">{{ t.form.errors[errors.link] }}</p>
        </div>
        <div class="field">
          <label for="lead-comment">{{ t.form.comment }} <span class="opt">{{ t.form.optional }}</span></label>
          <textarea id="lead-comment" v-model="form.comment" rows="4" maxlength="1000"
            :aria-invalid="!!errors.comment" :aria-describedby="err('comment')" @blur="touch('comment')" />
          <p v-if="errors.comment" :id="err('comment')" class="error">{{ t.form.errors[errors.comment] }}</p>
        </div>
        <!-- honeypot: людям не виден -->
        <div class="hp" aria-hidden="true">
          <label for="lead-website">Сайт</label>
          <input id="lead-website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
        </div>
        <div class="field">
          <div class="check">
            <CheckboxRoot id="lead-consent" v-model="form.consent" class="box"
              :aria-invalid="!!errors.consent" :aria-describedby="err('consent')" @update:model-value="touch('consent')">
              <CheckboxIndicator class="tick"><Check :size="15" :stroke-width="3" aria-hidden="true" /></CheckboxIndicator>
            </CheckboxRoot>
            <label for="lead-consent">{{ t.form.consent[0] }}<a :href="privacyUrl" target="_blank">{{ t.form.consent[1] }}</a>{{ t.form.consent[2] }}</label>
          </div>
          <p v-if="errors.consent" :id="err('consent')" class="error">{{ t.form.errors[errors.consent] }}</p>
        </div>

        <button type="submit" class="btn btn-primary submit" :disabled="status === 'sending'">
          <LoaderCircle v-if="status === 'sending'" :size="20" class="spin" aria-hidden="true" />
          {{ status === 'sending' ? t.form.sending : t.form.submit }}
        </button>
        <p v-if="status === 'error'" class="error server" role="alert">
          <template v-if="serverError">{{ serverError }}</template>
          <template v-else>{{ t.form.failed }} <a :href="CONTACT_TG" target="_blank" rel="noopener">{{ CONTACT_TG.replace('https://t.me/', '@') }}</a></template>
        </p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; gap: 1rem; }
.grid .section-head { text-align: left; margin: 0; }
.form, .done { display: grid; gap: 1.25rem; max-width: 36rem; }
.done { padding: 2rem; background: var(--band); border-radius: 20px; justify-items: start; }
.done h3 { font-size: var(--step-1); }
.field { display: grid; gap: 0.4rem; }
label, .label { font-weight: 500; font-size: 1.0625rem; }
.opt { font-weight: 400; color: var(--muted); }
input[type='text'], input[type='url'], textarea {
  width: 100%; min-height: 48px; padding: 0.75rem 1rem;
  background: var(--bg); border: 1px solid var(--line); border-radius: 12px;
  transition: border-color .15s, box-shadow .15s;
}
textarea { resize: vertical; }
input:hover, textarea:hover { border-color: var(--line-hover); }
input:focus-visible, textarea:focus-visible { outline: none; border-color: var(--accent); box-shadow: 0 0 0 4px rgb(47 107 255 / 0.18); }
[aria-invalid='true'] { border-color: var(--danger) !important; }
::placeholder { color: #8E8E93; }
.chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.chip {
  display: inline-flex; align-items: center; gap: 0.35rem; min-height: 40px; padding: 0 1rem;
  border: 1px solid var(--line); border-radius: 999px; background: var(--bg); cursor: pointer;
  font-size: 1.0625rem; transition: border-color .15s, background-color .15s, color .15s;
}
.chip:hover { border-color: var(--line-hover); }
.chip[data-state='checked'] { border-color: var(--accent); background: rgb(47 107 255 / 0.08); color: var(--accent-text); }
.chip-check { display: none; }
.chip[data-state='checked'] .chip-check { display: block; }
.chips[aria-invalid='true'] .chip { border-color: var(--danger); }

.check { display: flex; gap: 0.75rem; align-items: flex-start; }
.check label { font-weight: 400; color: var(--muted); cursor: pointer; }
.box {
  display: grid; place-items: center; flex: none; width: 22px; height: 22px; margin-top: 0.05rem; padding: 0;
  border: 1.5px solid var(--line-hover); border-radius: 7px; background: var(--bg); color: var(--on-accent); cursor: pointer;
  transition: background-color .15s, border-color .15s;
}
.box:hover { border-color: var(--muted); }
.box[data-state='checked'] { background: var(--accent); border-color: var(--accent); }
.box[aria-invalid='true'] { border-color: var(--danger); }
.tick { display: grid; animation: tick .25s var(--ease-out); }
@keyframes tick { from { transform: scale(0.4); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .tick { animation: none; } }
.error { color: var(--danger); font-size: var(--step--1); }
.server { font-size: 1.0625rem; }
.hp { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
.submit { justify-self: start; min-width: 14rem; }
.submit:disabled { opacity: 0.7; cursor: progress; }
.spin { animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@media (min-width: 1000px) { .grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); gap: 4rem; align-items: start; } }
</style>
