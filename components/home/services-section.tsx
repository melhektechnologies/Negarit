'use client'

import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ArrowLink } from '@/components/action-link'
import { useLanguage } from '@/components/language-provider'
import { featuredServiceIds } from '@/lib/content'
import { cn } from '@/lib/utils'

const wideScreen = '(min-width: 1024px)'
function subscribeToWidth(callback: () => void) {
  const query = window.matchMedia(wideScreen)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}
function getWideScreen() { return window.matchMedia(wideScreen).matches }
function getServerWidth() { return false }

export function ServicesSection() {
  const { t } = useLanguage()
  const isWide = useSyncExternalStore(subscribeToWidth, getWideScreen, getServerWidth)
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const services = featuredServiceIds.flatMap((id) => {
    const service = t.services.items.find((item) => item.id === id)
    return service ? [service] : []
  })

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    if (event.key === (isWide ? 'ArrowDown' : 'ArrowRight')) next = (index + 1) % services.length
    else if (event.key === (isWide ? 'ArrowUp' : 'ArrowLeft')) next = (index - 1 + services.length) % services.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = services.length - 1
    else return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="home-services" className="scroll-mt-20 bg-ink text-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-5 border-t border-paper/25 pt-6">
          <div>
            <p className="eyebrow text-orange">{t.services.eyebrow}</p>
            <h2 className="display-title mt-3 text-[clamp(2.4rem,4.8vw,4.5rem)]">{t.services.heading}</h2>
          </div>
          <ArrowLink href="/services" className="text-paper">{t.services.all}</ArrowLink>
        </div>
        <div className="mt-9 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div role="tablist" aria-label={t.services.heading} aria-orientation={isWide ? 'vertical' : 'horizontal'}
            className="flex overflow-x-auto border-b border-paper/25 lg:block lg:overflow-visible lg:border-t lg:border-b-0">
            {services.map((service, index) => (
              <button
                key={service.id}
                ref={(element) => { tabs.current[index] = element }}
                id={`service-tab-${service.id}`}
                role="tab"
                type="button"
                aria-selected={active === index}
                aria-controls={`service-panel-${service.id}`}
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  'service-tab group grid min-w-[10.5rem] cursor-pointer gap-2 border-r border-paper/25 px-3 py-3 text-left transition-colors lg:w-full lg:min-w-0 lg:grid-cols-[2.25rem_minmax(0,1fr)_1.25rem] lg:items-center lg:gap-3 lg:border-r-0 lg:border-b lg:px-0 lg:py-6',
                  active === index ? 'text-paper' : 'text-paper/65 hover:text-paper',
                )}
              >
                <span aria-hidden="true" className={cn('font-mono text-xs', active === index ? 'text-orange' : 'text-paper/50')}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="service-tab-title text-sm lg:text-[clamp(1.5rem,2.5vw,2.2rem)]">{service.title}</span>
                <span aria-hidden="true" className={cn('h-0.5 w-5 transition-colors', active === index ? 'bg-orange' : 'bg-transparent group-hover:bg-paper/40')} />
              </button>
            ))}
          </div>
          <div className="min-w-0">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={`service-panel-${service.id}`}
                role="tabpanel"
                aria-labelledby={`service-tab-${service.id}`}
                hidden={active !== index}
                tabIndex={0}
                className="service-panel border border-paper/25 bg-ink-raised p-6 sm:p-9 lg:min-h-[19rem] lg:p-10"
              >
                <span aria-hidden="true" className="font-mono text-sm text-orange">{String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
                <h3 className="display-title mt-5 text-[clamp(1.9rem,3.5vw,3.3rem)]">{service.title}</h3>
                <p className="mt-3 max-w-[50ch] text-[1.05rem] leading-relaxed text-paper/75">{service.description}</p>
                <Link href={`/services#${service.id}`} className="group mt-6 inline-flex items-center gap-2 border-b border-orange pb-1 font-semibold text-paper">
                  {t.services.learnMore}
                  <ArrowUpRight aria-hidden="true" className="size-4 text-orange transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

