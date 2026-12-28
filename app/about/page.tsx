import type { Metadata } from 'next'

import { AboutView } from '@/components/about/about-view'

export const metadata: Metadata = {
  title: 'About Mohammed Mebrat Endris',
  description:
    'Learn about Mohammed Mebrat Endris, the professional behind NEGARIT Legal Service, including his education and professional experience.',
}

export default function AboutPage() {
  return <AboutView />
}
