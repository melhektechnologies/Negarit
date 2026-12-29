'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ArrowLink } from '@/components/action-link'
import { useLanguage } from '@/components/language-provider'

export function InsightsSection() {
  const { t } = useLanguage()
  const { articles } = t.pages.insights

  return (
    <section id="home-insights" className="scroll-mt-20 bg-background">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-5">
          <p className="eyebrow text-muted-foreground">{t.insights.eyebrow}</p>
          <h2 className="display-title mt-4 max-w-[13ch] text-[clamp(2.4rem,4.8vw,4.5rem)]">
            {t.insights.heading}
          </h2>
          <p className="mt-5 max-w-[44ch] text-[1.05rem] leading-relaxed text-muted-foreground">{t.insights.text}</p>
          <ArrowLink href="/insights" className="mt-6">{t.insights.action}</ArrowLink>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/insights#${article.id}`}
              className="group flex items-start justify-between gap-5 border-t border-ink/20 py-6 focus-visible:outline-offset-4 sm:py-8"
            >
              <span>
                <span className="display-title block text-[clamp(1.6rem,2.5vw,2.25rem)]">{article.heading}</span>
                <span className="mt-3 block text-[1rem] leading-relaxed text-muted-foreground">{article.body}</span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-5 shrink-0 text-ink/55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
