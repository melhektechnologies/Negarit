'use client'

import { Plus } from 'lucide-react'

import { useLanguage } from '@/components/language-provider'

export function FaqSection() {
  const { t } = useLanguage()
  const { faq } = t.pages.insights

  return (
    <section aria-labelledby="insights-faq-heading" className="bg-paper-deep">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-4">
          <p className="eyebrow flex items-center gap-2.5 text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
            {faq.eyebrow}
          </p>
          <h2
            id="insights-faq-heading"
            className="display-title mt-5 text-[clamp(1.9rem,3.2vw,2.75rem)]"
          >
            {faq.heading}
          </h2>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="border-t border-ink/15">
            {faq.items.map((item) => (
              <details key={item.id} className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-6 outline-offset-4 [&::-webkit-details-marker]:hidden">
                  <span className="display-title text-[clamp(1.15rem,1.9vw,1.4rem)] text-ink">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-ink/20 bg-card text-ink transition-colors duration-200 group-hover:border-ink/45 group-open:border-orange group-open:bg-orange"
                  >
                    <Plus
                      className="size-4 transition-transform duration-200 group-open:rotate-45"
                      strokeWidth={2.25}
                    />
                  </span>
                </summary>
                <p className="max-w-[56ch] pr-10 pb-7 text-[1.02rem] leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
