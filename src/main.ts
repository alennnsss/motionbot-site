import { ViteSSG } from 'vite-ssg/single-page'
import './styles/tokens.css'
import './styles/base.css'
import App from './App.vue'

export const createApp = ViteSSG(App)
