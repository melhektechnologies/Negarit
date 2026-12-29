'use client'

import Image from 'next/image'
import type { ReactNode } from 'react'
import { useLanguage } from '@/components/language-provider'
import { cn } from '@/lib/utils'

type PageHeaderProps = {
  eyebrow: string
  title: string
  altTitle?: string
  lead?: string
  aside?: ReactNode
}

export function PageHeader({ eyebrow, title, altTitle, lead, aside }: PageHeaderProps) {
  const { lang } = useLanguage()
  return (
    <section className="relative overflow-hidden border-b border-ink/15 bg-paper-deep text-ink">
      {!aside && <Image src="/images/negarit-engraving.svg" alt="" aria-hidden="true" width={520} height={520} unoptimized
        className="pointer-events-none absolute -top-24 -right-32 hidden w-[30rem] opacity-20 lg:block" />}
      <div className={cn('relative mx-auto w-full max-w-6xl px-5 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-20',
        aside && 'grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16')}>
        <div>
        <p className="reveal eyebrow flex items-center gap-3 text-muted-foreground">
          <span aria-hidden="true" className="h-0.5 w-9 bg-orange" />{eyebrow}
        </p>
        <h1 className={cn('reveal display-title mt-5 max-w-3xl',
          lang === 'am' ? 'text-[clamp(2rem,4.6vw,3.4rem)]' : 'text-[clamp(2.6rem,5.4vw,4.6rem)]')}
          style={{ animationDelay: '70ms' }}>{title}</h1>
        {altTitle && <p lang={lang === 'am' ? 'en' : 'am'}
          className={cn('reveal mt-4 font-semibold text-muted-foreground',
            lang === 'am' ? 'font-latin text-[0.95rem] tracking-[0.18em] uppercase' : 'font-ethiopic text-[clamp(1.4rem,2.6vw,1.95rem)]')}
          style={{ animationDelay: '110ms' }}>{altTitle}</p>}
        {lead && <p className="reveal mt-6 max-w-2xl text-[1.08rem] text-muted-foreground"
          style={{ animationDelay: '140ms' }}>{lead}</p>}
        </div>
        {aside}
      </div>
    </section>
  )
}

