'use client'

import { useLanguage } from '@/components/language-provider'
import { cn } from '@/lib/utils'

export function EducationSection() {
  const { t, lang } = useLanguage()
  const { education } = t.about

  return (
    <section aria-labelledby="education-heading" className="bg-background">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-4">
          <p className="eyebrow flex items-center gap-2.5 text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
            {education.eyebrow}
          </p>
          <h2
            id="education-heading"
            className="display-title mt-5 text-[clamp(1.9rem,3.2vw,2.75rem)]"
          >
            {education.heading}
          </h2>
        </div>

        <ul className="lg:col-span-7 lg:col-start-6">
          {education.items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-1 border-t border-ink/10 py-6 first:border-t-0 first:pt-0 last:pb-0 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-8 sm:gap-y-1 sm:py-7"
            >
              <h3
                className={cn(
                  'display-title text-[clamp(1.35rem,2.3vw,1.8rem)]',
                  lang === 'am' ? 'leading-[1.32]' : 'leading-[1.16]',
                )}
              >
                {item.degree}
              </h3>
              <p className="text-[1rem] text-muted-foreground sm:ml-auto sm:text-right">
                {item.institution}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
