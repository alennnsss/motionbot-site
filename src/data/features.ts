import type { Component } from 'vue'
import {
  Scissors, Captions, Languages, ImagePlus, Sparkles, Crop, Music, AudioLines,
  Clapperboard, Images, ZoomIn, Link, Hash, MessageSquareText,
} from 'lucide-vue-next'

export interface Feature { icon: Component; title: string; text: string }
export interface FeatureGroup { id: string; label: string; items: Feature[] }

// 14 возможностей, разбитых на вкладки, чтобы не вываливать всё разом
export const featureGroups: FeatureGroup[] = [
  {
    id: 'edit', label: 'Монтаж', items: [
      { icon: Scissors, title: 'Убирает паузы', text: 'Тишину и «э-э», «ну», «короче».' },
      { icon: ZoomIn, title: 'Автозум', text: 'Лёгкий наезд камеры на фразах.' },
      { icon: Crop, title: 'Формат', text: '9:16, 1:1, 4:5 с размытым фоном. Обрезка до 60, 30 или 15 с.' },
      { icon: Clapperboard, title: 'Заголовок и финал', text: 'Цепляющая фраза в начале и слайд с призывом в конце.' },
      { icon: MessageSquareText, title: 'Правки текстом', text: 'Пишешь, что поменять, — бот быстро перемонтирует.' },
    ],
  },
  {
    id: 'subs', label: 'Субтитры', items: [
      { icon: Captions, title: 'Анимации и стили', text: '10 анимаций, 15 стилей, 14 шрифтов, 16 цветов и свой HEX.' },
      { icon: Languages, title: 'Русский и казахский', text: 'Распознаёт обе речи, шрифты с ә, ғ, қ, ң, ө, ұ, ү, һ, і.' },
      { icon: Sparkles, title: 'Акценты и эмодзи', text: 'Важные слова выделены цветом, рядом эмодзи.' },
      { icon: Hash, title: 'Описание и хэштеги', text: 'Одна кнопка под готовым роликом.' },
    ],
  },
  {
    id: 'sound', label: 'Звук', items: [
      { icon: Music, title: 'Музыка', text: 'Встроенные треки или свой звук по ссылке. Тише, когда говорят.' },
      { icon: AudioLines, title: 'Чистый звук', text: 'Шумоподавление и громкость под стандарт соцсетей.' },
    ],
  },
  {
    id: 'visual', label: 'Картинки', items: [
      { icon: ImagePlus, title: 'Картинки к словам', text: 'Сказал «Алматы» или «iPhone» — появилось фото или логотип.' },
      { icon: Images, title: 'Фото поверх и фоном', text: 'Свои или найденные. Фон за человеком — бот вырежет сам.' },
      { icon: Link, title: 'Ролик по ссылке', text: 'Пришли сайт — бот возьмёт название, цены и контакты.' },
    ],
  },
]
