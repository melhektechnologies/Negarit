'use client'

import { ContactMethods } from '@/components/contact/contact-methods'
import { InquiryForm } from '@/components/contact/inquiry-form'
import { SocialLinks } from '@/components/contact/social-links'
import { useLanguage } from '@/components/language-provider'
import { PageHeader } from '@/components/page-header'

export function ContactView() {
  const { t } = useLanguage()
  const { contact } = t.pages
  const { form } = contact

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader eyebrow={contact.eyebrow} title={contact.title} lead={contact.lead} />
      <ContactMethods />
      <SocialLinks />

      <section aria-labelledby="contact-form-heading" className="bg-background">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2
              id="contact-form-heading"
              className="display-title text-[clamp(1.9rem,3.2vw,2.75rem)]"
            >
              {form.title}
            </h2>
            <p className="mt-6 flex max-w-xs items-start gap-3 border-t border-ink/10 pt-6 text-[0.98rem] text-muted-foreground">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orange" />
              {form.notice}
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <InquiryForm />
          </div>
        </div>
      </section>
    </main>
  )
}
