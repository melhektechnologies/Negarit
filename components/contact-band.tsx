'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { ActionLink } from '@/components/action-link'
import { useLanguage } from '@/components/language-provider'

type ContactBandProps = {
  secondaryLink?: { href: string; label: string }
}

export function ContactBand({ secondaryLink }: ContactBandProps) {
  const { t } = useLanguage()

  return (
    <section className="bg-background">
      <div className="mx-auto w-full max-w-6xl px-5 pt-8 pb-16 sm:px-8 sm:pt-10 sm:pb-20">
        <div className="grid gap-8 border border-orange/25 bg-ink p-7 text-paper sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-14">
          <div className="lg:col-span-8">
            <p className="eyebrow flex items-center gap-3 text-orange">
              <span aria-hidden="true" className="h-px w-8 bg-orange" />
              {t.contact.eyebrow}
            </p>
            <h2 className="display-title mt-4 text-[clamp(2.4rem,4.8vw,4.5rem)]">
              {t.contact.heading}
            </h2>
            <p className="mt-4 max-w-xl text-[1.05rem] text-paper/75">{t.contact.text}</p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:justify-self-end">
            <ActionLink href="/contact" variant="primary">{t.contact.action}</ActionLink>
            {secondaryLink ? (
              <Link
                href={secondaryLink.href}
                className="group inline-flex items-center gap-2 rounded-full text-[0.95rem] font-semibold text-paper underline decoration-orange decoration-2 underline-offset-[6px] transition-colors hover:decoration-paper focus-visible:outline-offset-4"
              >
                {secondaryLink.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
