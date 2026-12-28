'use client'

import { ContactBand } from '@/components/contact-band'
import { Hero } from '@/components/home/hero'
import { InsightsSection } from '@/components/home/insights-section'
import { ProfileSection } from '@/components/home/profile-section'
import { ServicesSection } from '@/components/home/services-section'

export function HomeView() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <ServicesSection />
      <ProfileSection />
      <InsightsSection />
      <ContactBand />
    </main>
  )
}

