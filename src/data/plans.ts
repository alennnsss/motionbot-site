// Цены синхронизировать с ~/motionbot-bot/plans.py
export interface Plan {
  id: string
  title: string
  features: string[]
  stars: number
  best?: boolean
}

export const plans: Plan[] = [
  { id: 'free', title: 'Бесплатно', features: ['1 видео до 60 секунд', 'Все функции'], stars: 0 },
  { id: 'one', title: '1 видео', features: ['Одно видео до 5 минут', 'Все функции'], stars: 25 },
  { id: 'week', title: 'Pro 7 дней', features: ['До 30 видео в день', 'Ролики до 5 минут'], stars: 150 },
  { id: 'month', title: 'Pro 30 дней', features: ['До 30 видео в день', 'Ролики до 5 минут'], stars: 450, best: true },
]
