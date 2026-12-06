export interface Work {
  id: string
  title: string
  tag: string
  duration: number
  description: string
}

export const works: Work[] = [
  { id: '01-syroe-gotovoe', title: 'Сырое → готовое', tag: 'Реклама приложения', duration: 12, description: 'Из обычной записи экрана сайта — реклама, которую досматривают: заголовок в первую секунду, анимация интерфейса вместо прокрутки, склейки в бит.' },
  { id: '02-skolko-stoit', title: 'Сколько стоит монтаж', tag: 'Reels', duration: 17, description: 'Прайс-ролик: цены на монтаж понятно и без скрытых доплат, с кинетической типографикой.' },
  { id: '03-uderzhanie', title: 'Удержание', tag: 'Reels', duration: 29, description: 'Обучающий ролик о том, почему рилс листают на 3-й секунде и как это исправить монтажом.' },
  { id: '04-zakaz-v-direkte', title: 'Заказ в директе', tag: 'Reels', duration: 25, description: 'Монтаж за 3 сообщения: как заказать ролик — анимированная переписка.' },
  { id: '05-montazhka-iznutri', title: 'Монтажка изнутри', tag: 'Reels', duration: 18, description: 'Что стоит за 15 секундами рилса: нарезка, бит, субтитры, эффекты и цвет — прямо из монтажки.' },
  { id: '06-findy-job', title: 'Findy Job', tag: 'Реклама сервиса', duration: 25, description: 'Вертикальная реклама сервиса поиска работы findy-job.com: анимированный интерфейс сайта, каждая сцена в бит музыки, свой саунд-дизайн.' },
]

export const workSrc = (w: Work, sound: boolean) => `/works/${w.id}${sound ? '' : '-muted'}.mp4`
export const workPoster = (w: Work) => `/works/${w.id}.webp`
