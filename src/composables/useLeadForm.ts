import { reactive, ref } from 'vue'
import { validateField, validateLead, type LeadErrors, type LeadField, type LeadInput } from '../lib/lead'
import { useI18n } from '../i18n'

const COOLDOWN_MS = 30_000

export function useLeadForm() {
  const { t } = useI18n()
  const form = reactive<LeadInput>({ name: '', contact: '', topic: '', link: '', comment: '', consent: false, website: '' })
  const errors = reactive<LeadErrors>({})
  const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const serverError = ref('')
  let lastSent = 0

  function touch(field: LeadField) {
    errors[field] = validateField(field, form)
  }

  async function submit(): Promise<LeadField | undefined> {
    const found = validateLead(form)
    for (const k of Object.keys(errors) as LeadField[]) delete errors[k]
    Object.assign(errors, found)
    const first = (Object.keys(found) as LeadField[])[0]
    if (first) return first
    if (status.value === 'sending') return

    const wait = Math.ceil((lastSent + COOLDOWN_MS - Date.now()) / 1000)
    if (wait > 0) {
      status.value = 'error'
      serverError.value = t.form.wait(wait)
      return
    }

    status.value = 'sending'
    serverError.value = ''
    lastSent = Date.now()
    try {
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) })
      const data = await r.json().catch(() => ({}))
      if (r.ok && data.ok) status.value = 'sent'
      else { status.value = 'error'; serverError.value = r.status === 429 ? t.form.tooMany : '' }
    } catch {
      status.value = 'error'
    }
  }

  return { form, errors, status, serverError, touch, submit }
}
