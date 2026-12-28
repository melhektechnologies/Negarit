import type { Metadata } from 'next'

import { InsightsView } from '@/components/insights/insights-view'

export const metadata: Metadata = {
  title: 'Legal Insights & FAQ',
  description:
    'General information to help you prepare for a legal inquiry, including preparing for an initial inquiry, reviewing a contract and answers to common questions.',
}

export default function InsightsPage() {
  return <InsightsView />
}
