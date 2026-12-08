import type { Messages } from '../i18n/ru'

// Цены и лимиты (тексты в src/i18n) синхронизировать с ~/motionbot-bot/plans.py
export interface Plan {
  id: keyof Messages['pricing']['plans']
  stars: number
  best?: boolean
}

export const plans: Plan[] = [
  { id: 'free', stars: 0 },
  { id: 'one', stars: 25 },
  { id: 'week', stars: 150 },
  { id: 'month', stars: 450, best: true },
]
