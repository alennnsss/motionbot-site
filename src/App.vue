<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { useDark } from '@vueuse/core'
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import HowItWorks from './components/HowItWorks.vue'
import FeaturesGrid from './components/FeaturesGrid.vue'
import WhySection from './components/WhySection.vue'
import PricingSection from './components/PricingSection.vue'
import WorksGallery from './components/WorksGallery.vue'
import LeadForm from './components/LeadForm.vue'
import FaqSection from './components/FaqSection.vue'
import AppFooter from './components/AppFooter.vue'
import { Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'
import { SITE_URL } from './config'
import { locales, useI18n } from './i18n'

const { locale, t } = useI18n()
const isDark = useDark()
const url = SITE_URL + locales.find((l) => l.code === locale)!.path
useHead({
  htmlAttrs: { lang: locale },
  title: t.meta.title,
  meta: [
    { name: 'description', content: t.meta.description },
    { name: 'theme-color', content: () => (isDark.value ? '#000000' : '#FFFFFF') },
    { property: 'og:title', content: t.meta.ogTitle },
    { property: 'og:description', content: t.meta.description },
    { property: 'og:url', content: url },
  ],
  link: [
    { rel: 'canonical', href: url },
    ...locales.map((l) => ({ rel: 'alternate' as const, hreflang: l.code, href: SITE_URL + l.path })),
  ],
})
</script>

<template>
  <a href="#main" class="skip">{{ t.skip }}</a>
  <AppHeader />
  <main id="main">
    <HeroSection />
    <HowItWorks />
    <FeaturesGrid />
    <WhySection />
    <PricingSection />
    <WorksGallery />
    <LeadForm />
    <FaqSection />
  </main>
  <AppFooter />
  <Toaster :theme="isDark ? 'dark' : 'light'" position="bottom-center" :toast-options="{ style: { fontFamily: 'var(--font)', borderRadius: '14px' } }" />
</template>

<style>
.skip { position: absolute; left: 1rem; top: -4rem; z-index: 50; padding: 0.75rem 1rem; background: var(--accent); color: var(--on-accent); border-radius: 8px; font-weight: 500; text-decoration: none; }
.skip:focus { top: 1rem; }
</style>
