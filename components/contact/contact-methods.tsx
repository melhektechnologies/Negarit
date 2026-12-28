'use client'

import { useLanguage } from '@/components/language-provider'
import { contactMethods } from '@/lib/contact'
import { cn } from '@/lib/utils'

const valueClass =
  'font-latin mt-4 block text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.25] font-medium tracking-tight [overflow-wrap:anywhere]'

export function ContactMethods() {
  const { t } = useLanguage()

  return (
    <section aria-labelledby="contact-methods-heading" className="bg-background">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <h2
          id="contact-methods-heading"
          className="display-title text-[clamp(1.9rem,3.2vw,2.75rem)]"
        >
          {t.channels.methodsHeading}
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-x-12 lg:grid-cols-2 lg:gap-x-20">
          {contactMethods.map((method) => {
            const label = (
              <span className="eyebrow flex items-center gap-2.5 text-muted-foreground">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
                {t.channels.labels[method.id]}
              </span>
            )

            return (
              <li key={method.id} className="min-w-0 border-t border-ink/10 py-8">
                {method.href ? (
                  <a href={method.href} className="group block rounded-sm focus-visible:outline-offset-4">
                    {label}
                    <span
                      className={cn(
                        valueClass,
                        'underline decoration-ink/20 decoration-[1.5px] underline-offset-[7px] transition-colors group-hover:decoration-orange',
                      )}
                    >
                      {method.value}
                    </span>
                  </a>
                ) : (
                  <div>
                    {label}
                    <span className={valueClass}>{method.value}</span>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
