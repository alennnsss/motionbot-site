// Те же 15 готовых стилей, что в боте (PRESETS в motionbot-bot/subs.py): шрифт, цвета, размер, оформление.
export type SubLook = 'shadow' | 'caps' | 'box' | 'neon'
export type SubLayout = 'line' | 'duo' | 'word' | 'boxword'

export interface SubStyle {
  id: string
  name: string
  font: string // имя из @font-face в SubtitleStyles.vue
  color: string
  hl: string
  size: number // доля ширины кадра, cqw
  look: SubLook
  layout: SubLayout
  pos: 'bottom' | 'center'
}

export const subStyles: SubStyle[] = [
  { id: 'reels', name: 'Как в Reels', font: 'MB Montserrat Medium', color: '#FFFFFF', hl: '#6E8BFF', size: 6.5, look: 'shadow', layout: 'line', pos: 'bottom' },
  { id: 'headline', name: 'Крупный акцент', font: 'MB Montserrat Medium', color: '#FFFFFF', hl: '#6E8BFF', size: 6, look: 'shadow', layout: 'duo', pos: 'bottom' },
  { id: 'thin', name: 'Тонкий', font: 'MB Montserrat Light', color: '#FFFFFF', hl: '#FFFFFF', size: 6, look: 'caps', layout: 'line', pos: 'bottom' },
  { id: 'bold', name: 'Жирный жёлтый', font: 'MB Montserrat', color: '#FFFFFF', hl: '#FFE000', size: 8, look: 'caps', layout: 'line', pos: 'center' },
  { id: 'hormozi', name: 'Блогер', font: 'MB Exo 2', color: '#FFFFFF', hl: '#34D058', size: 12, look: 'caps', layout: 'word', pos: 'center' },
  { id: 'clean', name: 'Чистый', font: 'MB Montserrat', color: '#FFFFFF', hl: '#C8643C', size: 5, look: 'shadow', layout: 'line', pos: 'bottom' },
  { id: 'minimal', name: 'Минимал', font: 'MB Golos', color: '#FFFFFF', hl: '#FFFFFF', size: 6.5, look: 'shadow', layout: 'line', pos: 'bottom' },
  { id: 'neon', name: 'Неон', font: 'MB Rubik', color: '#33C9FF', hl: '#FF5FB0', size: 8, look: 'neon', layout: 'line', pos: 'center' },
  { id: 'box', name: 'На плашке', font: 'MB Roboto', color: '#FFFFFF', hl: '#FFE000', size: 6.5, look: 'box', layout: 'line', pos: 'bottom' },
  { id: 'story', name: 'Рукописный', font: 'MB Caveat', color: '#FFFFFF', hl: '#FF8A00', size: 10, look: 'shadow', layout: 'line', pos: 'bottom' },
  { id: 'news', name: 'Новости', font: 'MB Oswald', color: '#FFE000', hl: '#FFFFFF', size: 7.5, look: 'box', layout: 'line', pos: 'bottom' },
  { id: 'itblog', name: 'ИТ-блог', font: 'MB Montserrat', color: '#FFFFFF', hl: '#2F6BFF', size: 6.5, look: 'shadow', layout: 'boxword', pos: 'bottom' },
  { id: 'accent', name: 'Акцент', font: 'MB Montserrat', color: '#FFFFFF', hl: '#2F6BFF', size: 7, look: 'caps', layout: 'duo', pos: 'center' },
  { id: 'premium', name: 'Премиум', font: 'MB Golos', color: '#FFFFFF', hl: '#FF8A00', size: 5, look: 'shadow', layout: 'line', pos: 'bottom' },
  { id: 'fun', name: 'Весёлый', font: 'MB Comfortaa', color: '#FFFFFF', hl: '#FF5FB0', size: 10, look: 'caps', layout: 'word', pos: 'center' },
]
