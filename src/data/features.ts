import type { Component } from 'vue'
import {
  Scissors, Captions, Languages, ImagePlus, Sparkles, Crop, Music, AudioLines,
  Clapperboard, Images, ZoomIn, Link, Hash, MessageSquareText,
} from 'lucide-vue-next'
import type { Messages } from '../i18n/ru'

export interface Feature { id: keyof Messages['features']['items']; icon: Component }
export interface FeatureGroup { id: keyof Messages['features']['groups']; items: Feature[] }

// 14 возможностей, разбитых на вкладки, чтобы не вываливать всё разом; тексты — в src/i18n
export const featureGroups: FeatureGroup[] = [
  {
    id: 'edit', items: [
      { id: 'pauses', icon: Scissors },
      { id: 'zoom', icon: ZoomIn },
      { id: 'format', icon: Crop },
      { id: 'hook', icon: Clapperboard },
      { id: 'textEdits', icon: MessageSquareText },
    ],
  },
  {
    id: 'subs', items: [
      { id: 'animations', icon: Captions },
      { id: 'languages', icon: Languages },
      { id: 'accents', icon: Sparkles },
      { id: 'hashtags', icon: Hash },
    ],
  },
  {
    id: 'sound', items: [
      { id: 'music', icon: Music },
      { id: 'cleanAudio', icon: AudioLines },
    ],
  },
  {
    id: 'visual', items: [
      { id: 'wordImages', icon: ImagePlus },
      { id: 'photos', icon: Images },
      { id: 'fromLink', icon: Link },
    ],
  },
]
