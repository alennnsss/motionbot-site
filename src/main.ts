import { ViteSSG } from 'vite-ssg/single-page'
import './styles/tokens.css'
import './styles/base.css'
import App from './App.vue'
import { localeFromPath, localeKey, locales } from './i18n'

const start = (path: string) => ViteSSG(App, ({ app }) => { app.provide(localeKey, localeFromPath(path)) })

// сборка вызывает createApp(route) для каждой страницы, браузер берёт язык из адреса
export const createApp = import.meta.env.SSR ? (route = '/') => start(route)() : start(location.pathname)
export const includedRoutes = () => locales.map((l) => l.path)
