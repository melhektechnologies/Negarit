'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { LanguageSwitch } from '@/components/language-switch'
import { useLanguage } from '@/components/language-provider'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const links = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: '/insights', label: t.nav.insights },
    { href: '/contact', label: t.nav.contact },
  ]
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  useEffect(() => { setIsOpen(false) }, [pathname])
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-ink/15 bg-paper text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-orange focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink">
        {t.skipToContent}
      </a>
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:h-20">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 focus-visible:outline-offset-4 sm:gap-3">
          <Logo size={38} preload />
          <span className="flex flex-col">
            <span className="text-[0.98rem] leading-none font-semibold tracking-[0.17em]">{t.brand.name}</span>
            <span className="label-caps mt-1.5 hidden text-muted-foreground min-[380px]:block">{t.brand.sub}</span>
          </span>
        </Link>
        <nav aria-label={t.menu.primaryLabel} className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-8">
            {links.map((link) => {
              const active = isActive(link.href)
              const contact = link.href === '/contact'
              return (
                <li key={link.href}>
                  <Link href={link.href} aria-current={active ? 'page' : undefined} className={cn(
                    'relative text-[0.9rem] font-medium whitespace-nowrap transition-colors focus-visible:outline-offset-4',
                    contact
                      ? 'inline-flex min-h-10 items-center bg-ink px-4 text-paper hover:bg-ink-raised'
                      : active ? 'text-ink' : 'text-muted-foreground hover:text-ink',
                    active && !contact && 'after:absolute after:inset-x-0 after:-bottom-2 after:h-0.5 after:bg-orange after:content-[""]',
                  )}>{link.label}</Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitch />
          <button ref={toggleRef} type="button" aria-expanded={isOpen} aria-controls="mobile-menu"
            aria-label={isOpen ? t.menu.close : t.menu.open} onClick={() => setIsOpen((open) => !open)}
            className="inline-flex size-10 cursor-pointer items-center justify-center border border-ink/20 text-ink transition-colors hover:bg-paper-deep lg:hidden">
            {isOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-ink/15 bg-paper shadow-lg lg:hidden">
        <nav aria-label={t.menu.mobileLabel} className="mx-auto w-full max-w-6xl px-5 pt-1 pb-5 sm:px-8">
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b border-ink/15">
                <Link href={link.href} aria-current={isActive(link.href) ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between py-3.5 text-[1.05rem] text-ink">
                  {link.label}
                  {isActive(link.href) && <span aria-hidden="true" className="size-2 bg-orange" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

