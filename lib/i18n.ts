export const LANGUAGES = ['en', 'am'] as const

export type Language = (typeof LANGUAGES)[number]

export const DEFAULT_LANGUAGE: Language = 'en'
export const LANGUAGE_COOKIE = 'negarit-lang'

export function isLanguage(value: string | undefined): value is Language {
  return value === 'en' || value === 'am'
}
