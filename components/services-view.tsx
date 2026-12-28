'use client'

import { useEffect, useState } from 'react'
import { ContactBand } from '@/components/contact-band'
import { useLanguage } from '@/components/language-provider'
import { PageHeader } from '@/components/page-header'
import { cn } from '@/lib/utils'

export function ServicesView() {
  const { t } = useLanguage()
  const copy = t.pages.services
  const [active, setActive] = useState(t.services.items[0]?.id)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const sections = t.services.items.map((item) => document.getElementById(item.id))
      const threshold = window.innerWidth >= 1024 ? 128 : 100
      let current = t.services.items[0]?.id
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= threshold) current = t.services.items[index].id
      })
      setActive(current)
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [t.services.items])

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      <section className="bg-background">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-20 lg:py-24">
          <nav aria-label={copy.eyebrow} className="self-start lg:sticky lg:top-28">
            <p className="eyebrow mb-4 text-muted-foreground">{copy.eyebrow}</p>
            <ul className="grid grid-cols-2 border-t border-ink/20 lg:block">
              {t.services.items.map((service, index) => (
                <li key={service.id} className="border-b border-ink/20">
                  <a href={`#${service.id}`} aria-current={active === service.id ? 'location' : undefined}
                    className={cn('flex h-full items-baseline gap-3 px-2 py-3 text-[0.9rem] leading-snug transition-colors lg:px-0 lg:py-4',
                      active === service.id ? 'text-ink' : 'text-muted-foreground hover:text-ink')}>
                    <span aria-hidden="true" className={cn('font-mono text-xs', active === service.id && 'text-orange')}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{service.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0 border-t border-ink/20">
            {t.services.items.map((service, index) => (
              <article key={service.id} id={service.id} className="scroll-mt-24 border-b border-ink/20 py-8 sm:py-10 lg:scroll-mt-28">
                <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
                <h2 className="display-title mt-3 text-[clamp(1.9rem,3.5vw,3.2rem)]">{service.title}</h2>
                <p className="mt-3 max-w-[55ch] text-[1.05rem] leading-relaxed text-muted-foreground">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </main>
  )
}

