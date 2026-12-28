import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Newsreader, Noto_Serif_Ethiopic } from 'next/font/google'

import { LanguageProvider } from '@/components/language-provider'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getLanguage } from '@/lib/i18n-server'
import { siteUrl } from '@/lib/site'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans',
  display: 'swap',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
})

const notoSerifEthiopic = Noto_Serif_Ethiopic({
  subsets: ['ethiopic', 'latin'],
  variable: '--font-noto-ethiopic',
  display: 'swap',
})

const title = 'NEGARIT Legal Service — Legal support with clarity and purpose'
const description =
  'NEGARIT Legal Service provides a starting point for individuals and businesses seeking professional legal support. Explore the service areas, learn about the professional behind NEGARIT, or get in touch to discuss an initial inquiry.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s · NEGARIT Legal Service',
  },
  description,
  applicationName: 'NEGARIT Legal Service',
  icons: {
    icon: [{ url: '/images/negarit-logo.png', type: 'image/png', sizes: '512x512' }],
    apple: '/images/negarit-apple-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'NEGARIT Legal Service',
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6f3ee',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const language = await getLanguage()

  return (
    <html
      lang={language}
      data-scroll-behavior="smooth"
      className={`${instrumentSans.variable} ${newsreader.variable} ${notoSerifEthiopic.variable} bg-background`}
    >
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <LanguageProvider initialLanguage={language}>
          <SiteHeader />
          {children}
          <SiteFooter />
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
