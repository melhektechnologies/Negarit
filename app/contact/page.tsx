import type { Metadata } from 'next'

import { ContactView } from '@/components/contact/contact-view'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact NEGARIT Legal Service by phone, WhatsApp or email, or prepare a general inquiry using the form.',
}

export default function ContactPage() {
  return <ContactView />
}
