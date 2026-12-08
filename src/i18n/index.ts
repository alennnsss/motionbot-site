import { inject, type InjectionKey } from 'vue'
import { ru, type Messages } from './ru'
import { kk } from './kk'
import { en } from './en'

export type Locale = 'ru' | 'kk' | 'en'
const messages: Record<Locale, Messages> = { ru, kk, en }

// у каждого языка свой адрес и своя готовая HTML-страница: переключение — обычная ссылка
export const locales: { code: Locale; path: string; short: string; name: string }[] = [
  { code: 'kk', path: '/kk', short: 'Қаз', name: 'Қазақша' },
  { code: 'ru', path: '/', short: 'Рус', name: 'Русский' },
  { code: 'en', path: '/en', short: 'Eng', name: 'English' },
]

export const localeFromPath = (path: string): Locale =>
  locales.find((l) => l.code === path.split(/[/.]/)[1])?.code ?? 'ru'

export const localeKey: InjectionKey<Locale> = Symbol('locale')

export function useI18n() {
  const locale = inject(localeKey, 'ru')
  return { locale, t: messages[locale], privacyUrl: locale === 'ru' ? '/privacy' : `/${locale}/privacy` }
}
