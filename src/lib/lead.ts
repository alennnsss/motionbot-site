// Общая проверка заявки: клиент (LeadForm) и сервер (api/lead.ts) используют одни правила.
export const LEAD_TOPICS = [
  'Монтаж Reels',
  'Монтаж под ключ',
  'Рекламный ролик / моушн',
  'Помощь с ботом',
  'Другое',
] as const

export interface LeadInput {
  name: string
  contact: string
  topic: string
  link: string
  comment: string
  consent: boolean
  website: string // honeypot
}

export type LeadField = 'name' | 'contact' | 'topic' | 'link' | 'comment' | 'consent'
export type LeadErrors = Partial<Record<LeadField, string>>

const USERNAME = /^@[A-Za-z0-9_]{5,32}$/
const PHONE = /^\+7\d{10}$/

export function validateField(field: LeadField, v: LeadInput): string | undefined {
  switch (field) {
    case 'name': {
      const n = v.name.trim().length
      if (!n) return 'Напиши, как к тебе обращаться'
      if (n < 2 || n > 50) return 'Имя: от 2 до 50 символов'
      return
    }
    case 'contact': {
      const c = v.contact.trim().replace(/[\s()-]/g, '')
      if (!c) return 'Укажи Telegram или телефон, чтобы мы могли ответить'
      if (!USERNAME.test(c) && !PHONE.test(c)) return 'Формат: @username (5–32 символа) или +7XXXXXXXXXX'
      return
    }
    case 'topic':
      return (LEAD_TOPICS as readonly string[]).includes(v.topic) ? undefined : 'Выбери, что нужно'
    case 'link': {
      const l = v.link.trim()
      if (!l) return
      try {
        const u = new URL(l)
        return u.protocol === 'http:' || u.protocol === 'https:' ? undefined : 'Ссылка должна начинаться с http:// или https://'
      } catch {
        return 'Ссылка должна начинаться с http:// или https://'
      }
    }
    case 'comment':
      return v.comment.length > 1000 ? 'Комментарий: до 1000 символов' : undefined
    case 'consent':
      return v.consent === true ? undefined : 'Нужно согласие на обработку данных'
  }
}

export const LEAD_FIELDS: LeadField[] = ['name', 'contact', 'topic', 'link', 'comment', 'consent']

export function validateLead(v: LeadInput): LeadErrors {
  const errors: LeadErrors = {}
  for (const f of LEAD_FIELDS) {
    const e = validateField(f, v)
    if (e) errors[f] = e
  }
  return errors
}

/** Приводит произвольный JSON к LeadInput (для сервера, который не доверяет клиенту). */
export function toLeadInput(body: unknown): LeadInput {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>
  const s = (k: string) => (typeof b[k] === 'string' ? (b[k] as string) : '')
  return {
    name: s('name'),
    contact: s('contact'),
    topic: s('topic'),
    link: s('link'),
    comment: s('comment'),
    consent: b.consent === true,
    website: s('website'),
  }
}
