import type { Metadata } from 'next'

import { ServicesView } from '@/components/services-view'

export const metadata: Metadata = {
  title: 'Legal Services',
  description:
    'Litigation and representation, legal advisory and consultancy, contracts and legal documentation, business and corporate legal support, legal due diligence and alternative dispute resolution from NEGARIT Legal Service.',
}

export default function ServicesPage() {
  return <ServicesView />
}
