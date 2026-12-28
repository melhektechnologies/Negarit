'use client'

import { ContactBand } from '@/components/contact-band'
import { FaqSection } from '@/components/insights/faq-section'
import { InsightArticles } from '@/components/insights/insight-articles'
import { useLanguage } from '@/components/language-provider'
import { PageHeader } from '@/components/page-header'

export function InsightsView() {
  const { t } = useLanguage()
  const { insights } = t.pages

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader eyebrow={insights.eyebrow} title={insights.title} lead={insights.lead} />
      <InsightArticles />
      <FaqSection />
      <ContactBand />
    </main>
  )
}
