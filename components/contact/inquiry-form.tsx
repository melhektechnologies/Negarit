'use client'

import { ChevronDown, Mail } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'

import { useLanguage } from '@/components/language-provider'
import { inquiryEmail } from '@/lib/contact'
import { cn } from '@/lib/utils'

const labelClass = 'block text-[0.95rem] font-semibold text-ink'

const fieldClass =
  'w-full scroll-mt-28 border border-ink/20 bg-card px-4 py-3 text-[1rem] leading-6 text-ink transition-colors placeholder:text-muted-foreground/70 focus-visible:border-orange aria-[invalid=true]:border-destructive'

const errorClass = 'mt-2 text-[0.9rem] font-medium text-destructive'

type FieldName = 'name' | 'contact' | 'message'
type HandoffStatus = 'ready' | 'error' | null

export function InquiryForm() {
  const { t } = useLanguage()
  const form = t.pages.contact.form

  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [service, setService] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [status, setStatus] = useState<HandoffStatus>(null)
  const [mailtoHref, setMailtoHref] = useState<string>()

  const nameRef = useRef<HTMLInputElement>(null)
  const contactRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  function clearError(field: FieldName) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: Partial<Record<FieldName, string>> = {}
    if (!name.trim()) nextErrors.name = form.errors.name
    if (!contact.trim()) nextErrors.contact = form.errors.contact
    if (!message.trim()) nextErrors.message = form.errors.message

    setErrors(nextErrors)

    if (nextErrors.name || nextErrors.contact || nextErrors.message) {
      setStatus(null)
      const firstInvalid = nextErrors.name ? nameRef : nextErrors.contact ? contactRef : messageRef
      firstInvalid.current?.focus()
      return
    }

    const serviceLabel = form.serviceOptions.find((option) => option.id === service)?.label
    const lines = [
      `${form.fields.name}: ${name.trim()}`,
      `${form.fields.contact}: ${contact.trim()}`,
      ...(serviceLabel ? [`${form.fields.service}: ${serviceLabel}`] : []),
      '',
      message.trim(),
    ]
    const subject = `${form.title} — ${name.trim()}`
    const href = `mailto:${inquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`

    setMailtoHref(href)

    try {
      window.location.href = href
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="w-full">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className={labelClass}>
            {form.fields.name}
          </label>
          <input
            ref={nameRef}
            id="inquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={100}
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              clearError('name')
            }}
            className={cn(fieldClass, 'mt-2.5')}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
          />
          {errors.name ? (
            <p id="inquiry-name-error" className={errorClass}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="inquiry-contact" className={labelClass}>
            {form.fields.contact}
          </label>
          <input
            ref={contactRef}
            id="inquiry-contact"
            name="contact"
            type="text"
            required
            inputMode="email"
            autoComplete="email"
            maxLength={120}
            value={contact}
            onChange={(event) => {
              setContact(event.target.value)
              clearError('contact')
            }}
            className={cn(fieldClass, 'mt-2.5')}
            aria-invalid={errors.contact ? true : undefined}
            aria-describedby={errors.contact ? 'inquiry-contact-error' : undefined}
          />
          {errors.contact ? (
            <p id="inquiry-contact-error" className={errorClass}>
              {errors.contact}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="inquiry-service" className={labelClass}>
          {form.fields.service}
        </label>
        <div className="relative mt-2.5">
          <select
            id="inquiry-service"
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            className={cn(fieldClass, 'appearance-none pr-11')}
          >
            <option value="">{form.servicePlaceholder}</option>
            {form.serviceOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="inquiry-message" className={labelClass}>
          {form.fields.message}
        </label>
        <p id="inquiry-message-hint" className="mt-1.5 max-w-xl text-[0.9rem] text-muted-foreground">
          {form.messageHint}
        </p>
        <textarea
          ref={messageRef}
          id="inquiry-message"
          name="message"
          required
          rows={5}
          maxLength={2000}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value)
            clearError('message')
          }}
          className={cn(fieldClass, 'mt-2.5 resize-y')}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message
              ? 'inquiry-message-hint inquiry-message-error'
              : 'inquiry-message-hint'
          }
        />
        {errors.message ? (
          <p id="inquiry-message-error" className={errorClass}>
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="mt-8 flex flex-col items-start gap-4">
        <button
          type="submit"
          aria-describedby="inquiry-handoff-hint"
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 bg-ink px-6 text-[0.95rem] font-semibold text-paper transition-colors duration-200 hover:bg-ink-raised focus-visible:outline-ink focus-visible:outline-offset-[3px]"
        >
          <Mail aria-hidden="true" className="size-4" />
          {form.submit}
        </button>
        <p id="inquiry-handoff-hint" className="max-w-md text-[0.9rem] text-muted-foreground">
          {form.handoffHint}
        </p>
      </div>

      <div aria-live="polite" className="mt-6 empty:hidden">
        {status === 'ready' ? (
          <p className="flex max-w-xl items-start gap-3 border border-ink/10 bg-card p-4 text-[0.95rem] text-ink">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" />
            {form.handoff.status}
          </p>
        ) : null}
        {status === 'error' ? (
          <div className="max-w-xl border border-destructive/30 bg-card p-4 text-[0.95rem] text-ink">
            <p>{form.handoff.error}</p>
            {mailtoHref ? (
              <a
                href={mailtoHref}
                className="mt-2 inline-flex font-semibold underline decoration-orange decoration-2 underline-offset-[5px] hover:decoration-[3px] focus-visible:outline-offset-4"
              >
                {inquiryEmail}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </form>
  )
}
