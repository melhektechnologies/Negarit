'use client'

import { EducationSection } from '@/components/about/education-section'
import { ExperienceSection } from '@/components/about/experience-section'
import { ContactBand } from '@/components/contact-band'
import { useLanguage } from '@/components/language-provider'
import { PageHeader } from '@/components/page-header'
import { ProfilePortrait } from '@/components/profile-portrait'

export function AboutView() {
  const { t } = useLanguage()
  const { hero } = t.about

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader
        eyebrow={hero.eyebrow}
        title={hero.title}
        altTitle={hero.altTitle}
        lead={hero.lead}
        aside={<ProfilePortrait name={hero.title} eager />}
      />
      <EducationSection />
      <ExperienceSection />
      <ContactBand secondaryLink={{ href: '/services', label: t.about.secondaryAction }} />
    </main>
  )
}
