'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { useLanguage } from '@/components/language-provider'
import { Logo } from '@/components/logo'
import { socialLinks } from '@/lib/contact'

const footerLinkClass =
  'text-[0.95rem] text-paper/75 transition-colors hover:text-paper focus-visible:outline-offset-4'

export function SiteFooter() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()
  const exploreLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: '/insights', label: t.nav.insights },
    { href: '/contact', label: t.nav.contact },
  ]

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-10 md:grid-cols-[1.5fr_0.8fr_0.9fr] lg:gap-16">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 rounded-full focus-visible:outline-offset-4">
              <Logo size={44} />
              <span className="flex flex-col">
                <span className="text-[0.95rem] leading-none font-semibold tracking-[0.18em]">{t.brand.name}</span>
                <span className="label-caps mt-1.5 text-paper/65">{t.brand.sub}</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[0.95rem] text-paper/65">{t.brand.tagline}</p>
          </div>

          <nav aria-label={t.footer.explore}>
            <p className="label-caps text-paper/55">{t.footer.explore}</p>
            <ul className="mt-5 flex flex-col items-start gap-3">
              {exploreLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className={footerLinkClass}>{link.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.follow}>
            <p className="label-caps text-paper/55">{t.footer.follow}</p>
            <ul className="mt-5 flex flex-col items-start gap-3">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${footerLinkClass} inline-flex items-center gap-1.5`}
                    >
                      {t.channels.labels[social.id]}
                      <ArrowUpRight aria-hidden="true" className="size-3.5 text-orange" />
                      <span className="sr-only">({t.channels.newTab})</span>
                    </a>
                  ) : (
                    <span className="inline-flex flex-wrap items-baseline gap-2 text-[0.95rem] text-paper/75">
                      {t.channels.labels[social.id]} <span className="text-paper/55">{social.value}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.8rem] text-paper/55">{'©'} {year} {t.brand.legalName}</p>
          <p className="text-[0.8rem] text-paper/55" lang="am">ነጋሪት የህግ አገልግሎት</p>
        </div>
      </div>
    </footer>
  )
}
