'use client'

import { useLanguage } from '@/components/language-provider'
import { cn } from '@/lib/utils'

export function InsightArticles() {
  const { t, lang } = useLanguage()
  const { insights } = t.pages

  return (
    <section aria-labelledby="insights-articles-heading" className="bg-background">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <h2 id="insights-articles-heading" className="sr-only">
          {insights.eyebrow}
        </h2>

        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-x-20">
          {insights.articles.map((article) => (
            <article key={article.id} id={article.id} className="scroll-mt-24 border-t border-ink/10 pt-8 lg:scroll-mt-28">
              <span aria-hidden="true" className="block size-2 rounded-full bg-orange" />
              <h3
                className={cn(
                  'display-title mt-6 text-[clamp(1.6rem,2.8vw,2.2rem)]',
                  lang === 'am' && 'leading-[1.32]',
                )}
              >
                {article.heading}
              </h3>
              <p className="mt-4 max-w-[52ch] text-[1.05rem] leading-relaxed text-muted-foreground">
                {article.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
