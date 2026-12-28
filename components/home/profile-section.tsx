'use client'

import { ArrowLink } from '@/components/action-link'
import { useLanguage } from '@/components/language-provider'
import { cn } from '@/lib/utils'

export function ProfileSection() {
  const { t, lang } = useLanguage()
  return (
    <section className="border-b border-ink/15 bg-paper-deep">
      <div className="mx-auto grid w-full max-w-6xl gap-9 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-20 lg:py-24">
        <div>
          <p className="eyebrow text-muted-foreground">{t.profile.eyebrow}</p>
          <h2 className="display-title mt-4 max-w-[15ch] text-[clamp(2.4rem,4.8vw,4.5rem)]">{t.profile.heading}</h2>
          <p className="mt-6 max-w-[52ch] text-[1.1rem] leading-relaxed text-muted-foreground">{t.profile.text}</p>
          <ArrowLink href="/about" className="mt-7">{t.profile.action}</ArrowLink>
        </div>
        <div className="profile-print" aria-hidden="true">
          <div className="profile-print-inner">
            <span className="label-caps">NEGARIT</span>
            <p lang={lang === 'en' ? 'am' : 'en'} className={cn(
              'profile-print-name',
              lang === 'en' ? 'font-ethiopic' : 'display-title',
            )}>{t.about.hero.altTitle}</p>
            <span className="label-caps">{t.brand.sub}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

