'use client'

import { useLanguage } from '@/components/language-provider'
import { cn } from '@/lib/utils'

export function ExperienceSection() {
  const { t, lang } = useLanguage()
  const { experience } = t.about

  return (
    <section aria-labelledby="experience-heading" className="bg-paper-deep">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-4">
          <p className="eyebrow flex items-center gap-2.5 text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
            {experience.eyebrow}
          </p>
          <h2
            id="experience-heading"
            className="display-title mt-5 text-[clamp(1.9rem,3.2vw,2.75rem)]"
          >
            {experience.heading}
          </h2>
        </div>

        <ul className="border-t border-ink/10 lg:col-span-7 lg:col-start-6">
          {experience.items.map((item) => (
            <li
              key={item.id}
              className="flex gap-4 border-b border-ink/10 py-6 text-[clamp(1.25rem,2.1vw,1.65rem)] sm:gap-5 sm:py-7"
            >
              <span
                aria-hidden="true"
                className="mt-[0.45em] size-2 shrink-0 rounded-full bg-orange"
              />
              <h3
                className={cn(
                  'display-title',
                  lang === 'am' ? 'leading-[1.32]' : 'leading-[1.16]',
                )}
              >
                {item.title}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
