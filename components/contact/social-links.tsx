'use client'

import { ArrowUpRight } from 'lucide-react'

import { useLanguage } from '@/components/language-provider'
import { socialLinks } from '@/lib/contact'

export function SocialLinks() {
  const { t } = useLanguage()

  return (
    <section aria-labelledby="contact-social-heading" className="bg-paper-deep">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-12 sm:px-8 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
        <h2
          id="contact-social-heading"
          className="display-title text-[clamp(1.5rem,2.4vw,2rem)]"
        >
          {t.channels.socialHeading}
        </h2>

        <ul className="flex flex-wrap gap-3">
          {socialLinks.map((social) => {
            const name = t.channels.labels[social.id]

            return (
              <li key={social.id}>
                {social.href ? (
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 border border-ink/15 bg-card px-5 py-2.5 text-[0.95rem] font-semibold text-ink transition-colors hover:border-ink/45 focus-visible:outline-offset-[3px]"
                  >
                    {name}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-colors group-hover:text-orange"
                    />
                    <span className="sr-only">({t.channels.newTab})</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 border border-dashed border-ink/20 px-5 py-2.5 text-[0.95rem] text-muted-foreground">
                    <span className="font-semibold text-ink">{name}</span>
                    {social.value}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
