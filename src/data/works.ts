import type { Messages } from '../i18n/ru'

export interface Work {
  id: keyof Messages['works']['items'] // название и описание — в src/i18n
  duration: number
}

export const works: Work[] = [
  { id: '01-syroe-gotovoe', duration: 12 },
  { id: '02-skolko-stoit', duration: 17 },
  { id: '03-uderzhanie', duration: 29 },
  { id: '04-zakaz-v-direkte', duration: 25 },
  { id: '05-montazhka-iznutri', duration: 18 },
  { id: '06-findy-job', duration: 25 },
]

export const workSrc = (w: Work, sound: boolean) => `/works/${w.id}${sound ? '' : '-muted'}.mp4`
export const workPoster = (w: Work) => `/works/${w.id}.webp`
