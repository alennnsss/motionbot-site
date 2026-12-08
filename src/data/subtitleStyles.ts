import type { Messages } from '../i18n/ru'

// Те же 15 готовых стилей, что в боте (PRESETS в motionbot-bot/subs.py): шрифт, цвета, размер, оформление.
export type SubLook = 'shadow' | 'caps' | 'box' | 'neon'
export type SubLayout = 'line' | 'duo' | 'word' | 'boxword'

export interface SubStyle {
  id: keyof Messages['features']['styleNames'] // название — в src/i18n
  font: string // имя из @font-face в SubtitleStyles.vue
  color: string
  hl: string
  size: number // доля ширины кадра, cqw
  look: SubLook
  layout: SubLayout
  pos: 'bottom' | 'center'
}

export const subStyles: SubStyle[] = [
  { id: 'reels', font: 'MB Montserrat Medium', color: '#FFFFFF', hl: '#6E8BFF', size: 6.5, look: 'shadow', layout: 'line', pos: 'bottom' },
  { id: 'headline', font: 'MB Montserrat Medium', color: '#FFFFFF', hl: '#6E8BFF', size: 6, look: 'shadow', layout: 'duo', pos: 'bottom' },
  { id: 'thin', font: 'MB Montserrat Light', color: '#FFFFFF', hl: '#FFFFFF', size: 6, look: 'caps', layout: 'line', pos: 'bottom' },
  { id: 'bold', font: 'MB Montserrat', color: '#FFFFFF', hl: '#FFE000', size: 8, look: 'caps', layout: 'line', pos: 'center' },
  { id: 'hormozi', font: 'MB Exo 2', color: '#FFFFFF', hl: '#34D058', size: 12, look: 'caps', layout: 'word', pos: 'center' },
  { id: 'clean', font: 'MB Montserrat', color: '#FFFFFF', hl: '#C8643C', size: 5, look: 'shadow', layout: 'line', pos: 'bottom' },
  { id: 'minimal', font: 'MB Golos', color: '#FFFFFF', hl: '#FFFFFF', size: 6.5, look: 'shadow', layout: 'line', pos: 'bottom' },
  { id: 'neon', font: 'MB Rubik', color: '#33C9FF', hl: '#FF5FB0', size: 8, look: 'neon', layout: 'line', pos: 'center' },
  { id: 'box', font: 'MB Roboto', color: '#FFFFFF', hl: '#FFE000', size: 6.5, look: 'box', layout: 'line', pos: 'bottom' },
  { id: 'story', font: 'MB Caveat', color: '#FFFFFF', hl: '#FF8A00', size: 10, look: 'shadow', layout: 'line', pos: 'bottom' },
  { id: 'news', font: 'MB Oswald', color: '#FFE000', hl: '#FFFFFF', size: 7.5, look: 'box', layout: 'line', pos: 'bottom' },
  { id: 'itblog', font: 'MB Montserrat', color: '#FFFFFF', hl: '#2F6BFF', size: 6.5, look: 'shadow', layout: 'boxword', pos: 'bottom' },
  { id: 'accent', font: 'MB Montserrat', color: '#FFFFFF', hl: '#2F6BFF', size: 7, look: 'caps', layout: 'duo', pos: 'center' },
  { id: 'premium', font: 'MB Golos', color: '#FFFFFF', hl: '#FF8A00', size: 5, look: 'shadow', layout: 'line', pos: 'bottom' },
  { id: 'fun', font: 'MB Comfortaa', color: '#FFFFFF', hl: '#FF5FB0', size: 10, look: 'caps', layout: 'word', pos: 'center' },
]
