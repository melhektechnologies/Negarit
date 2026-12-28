'use client'

import { ActionLink, ArrowLink } from '@/components/action-link'
import { BrandArtwork } from '@/components/home/brand-artwork'
import { useLanguage } from '@/components/language-provider'
import { cn } from '@/lib/utils'

export function Hero() {
  const { t, lang } = useLanguage()
  const editorialTitle = lang === 'en' && t.hero.title === 'Legal support with clarity and purpose'

  return (
    <section className="hero-section overflow-hidden bg-paper text-ink">
      <div className="hero-grid mx-auto grid w-full max-w-6xl gap-8 px-5 pt-9 pb-10 sm:px-8 sm:pt-12 sm:pb-14 md:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] md:items-center md:gap-6 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)] lg:gap-10 lg:pt-16 lg:pb-16 xl:gap-16">
        <div className="min-w-0">
          <p className="reveal eyebrow flex items-center gap-3 text-muted-foreground">
            <span aria-hidden="true" className="h-0.5 w-9 bg-orange" />
            {t.hero.eyebrow}
          </p>
          <h1
            className={cn(
              'reveal display-title hero-title mt-6',
              lang === 'am' ? 'hero-title-am' : 'hero-title-en',
            )}
            style={{ animationDelay: '70ms' }}
          >
            {editorialTitle ? (
              <>
                <span className="hero-line">Legal support</span>{' '}
                <span className="hero-line">with <em>clarity</em></span>{' '}
                <span className="hero-line">and purpose</span>
              </>
            ) : t.hero.title}
          </h1>
          <p className="reveal mt-6 max-w-[48ch] text-[1.05rem] leading-relaxed text-muted-foreground sm:mt-7 sm:text-[1.15rem]" style={{ animationDelay: '110ms' }}>
            {t.hero.intro}
          </p>
          <div className="reveal mt-8 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ animationDelay: '150ms' }}>
            <ActionLink href="/contact" variant="ink">{t.hero.primary}</ActionLink>
            <ArrowLink href="/services">{t.hero.secondary}</ArrowLink>
          </div>
        </div>
        <BrandArtwork name={t.brand.name} sub={t.brand.sub} language={lang} />
      </div>
    </section>
  )
}

