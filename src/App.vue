<script setup lang="ts">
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
</script>

<template>
  <a href="#main" class="skip">Перейти к содержимому</a>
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
  <Toaster position="bottom-center" :toast-options="{ style: { fontFamily: 'var(--font)', borderRadius: '14px' } }" />
</template>

<style>
.skip { position: absolute; left: 1rem; top: -4rem; z-index: 50; padding: 0.75rem 1rem; background: var(--accent); color: var(--on-accent); border-radius: 8px; font-weight: 500; text-decoration: none; }
.skip:focus { top: 1rem; }
</style>
