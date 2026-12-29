'use client'

import { ArrowLink } from '@/components/action-link'
import { useLanguage } from '@/components/language-provider'
import { ProfilePortrait } from '@/components/profile-portrait'

export function ProfileSection() {
  const { t } = useLanguage()
  return (
    <section id="home-profile" className="scroll-mt-20 border-b border-ink/15 bg-paper-deep">
      <div className="mx-auto grid w-full max-w-6xl gap-9 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-20 lg:py-24">
        <div>
          <p className="eyebrow text-muted-foreground">{t.profile.eyebrow}</p>
          <h2 className="display-title mt-4 max-w-[15ch] text-[clamp(2.4rem,4.8vw,4.5rem)]">{t.profile.heading}</h2>
          <p className="mt-6 max-w-[52ch] text-[1.1rem] leading-relaxed text-muted-foreground">{t.profile.text}</p>
          <ArrowLink href="/about" className="mt-7">{t.profile.action}</ArrowLink>
        </div>
        <ProfilePortrait name={t.about.hero.title} />
      </div>
    </section>
  )
}

