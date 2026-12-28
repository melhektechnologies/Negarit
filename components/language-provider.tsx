'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

import { dictionaries, type Dictionary } from '@/lib/content'
import { LANGUAGE_COOKIE, type Language } from '@/lib/i18n'

type LanguageContextValue = {
  lang: Language
  setLanguage: (language: Language) => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365

export function LanguageProvider({
  initialLanguage,
  children,
}: {
  initialLanguage: Language
  children: ReactNode
}) {
  const [lang, setLang] = useState<Language>(initialLanguage)

  const setLanguage = useCallback((next: Language) => {
    setLang(next)
    document.documentElement.lang = next
    document.cookie = `${LANGUAGE_COOKIE}=${next}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`
  }, [])

  const value = useMemo(
    () => ({ lang, setLanguage, t: dictionaries[lang] }),
    [lang, setLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error('useLanguage must be used inside a LanguageProvider')
  }

  return context
}
