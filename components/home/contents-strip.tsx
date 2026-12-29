'use client'

import { useLanguage } from '@/components/language-provider'
import { ArrowDownRight } from 'lucide-react'

export function ContentsStrip() {
  const { t } = useLanguage()
  const entries = [
    { id: 'home-services', label: t.nav.services },
    { id: 'home-profile', label: t.nav.about },
    { id: 'home-insights', label: t.nav.insights },
  ]

  return (
    <nav aria-label={t.hero.contents} className="border-y border-ink/20 bg-paper-deep text-ink">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:gap-8">
        <span className="eyebrow shrink-0 text-muted-foreground">{t.hero.contents}</span>
        <ul className="grid flex-1 grid-cols-1 gap-x-6 sm:grid-cols-3">
          {entries.map((entry, index) => (
            <li key={entry.id}>
              <a href={`#${entry.id}`} className="group flex min-h-11 items-center gap-3 border-t border-ink/15 py-2 text-[0.95rem] font-medium focus-visible:outline-offset-2 sm:border-t-0">
                <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
                <span className="flex-1">{entry.label}</span>
                <ArrowDownRight aria-hidden="true" className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-ink" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
