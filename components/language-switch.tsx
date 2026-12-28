'use client'

import { useLanguage } from '@/components/language-provider'
import { LANGUAGES } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function LanguageSwitch({ className }: { className?: string }) {
  const { t, lang, setLanguage } = useLanguage()
  return (
    <div role="group" aria-label={t.language.label}
      className={cn('inline-flex items-center border border-ink/20 p-0.5', className)}>
      {LANGUAGES.map((code) => (
        <button key={code} type="button" lang={code} aria-pressed={lang === code}
          aria-label={t.language.options[code].switch} onClick={() => setLanguage(code)}
          className={cn('h-8 cursor-pointer px-2.5 text-xs font-semibold transition-colors sm:px-3',
            lang === code ? 'bg-orange text-ink' : 'text-muted-foreground hover:bg-paper-deep hover:text-ink')}>
          {t.language.options[code].short}
        </button>
      ))}
    </div>
  )
}

