'use client'

import { CheckCircle2, Send } from 'lucide-react'
import Link from 'next/link'
import { type FormEvent, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { serviceOptions, site } from '@/lib/site'
import { cn } from '@/lib/utils'

type Fields = { name: string; email: string; company: string; service: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid work email.'
  if (f.company.trim().length < 2) e.company = 'Please enter your company name.'
  if (!f.service) e.service = 'Please choose the service you need.'
  if (f.message.trim().length < 20) e.message = 'Please share a little more detail (at least 20 characters).'
  if (f.message.length > 2000) e.message = 'Please keep your message under 2,000 characters.'
  return e
}

const fieldClass =
  'h-12 rounded-lg border-ink-border bg-ink text-ink-foreground placeholder:text-ink-muted/70 focus-visible:border-primary aria-invalid:border-destructive'

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const fields: Fields = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      company: String(data.get('company') ?? ''),
      service: String(data.get('service') ?? ''),
      message: String(data.get('message') ?? ''),
    }
    const found = validate(fields)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    const subject = `Enquiry: ${fields.service} — ${fields.company}`
    const body = [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Company: ${fields.company}`,
      `Service: ${fields.service}`,
      '',
      fields.message,
    ].join('\n')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-2xl border border-ink-border bg-ink-surface p-8">
        <CheckCircle2 className="size-8 text-success" aria-hidden="true" />
        <p className="font-heading text-2xl font-semibold tracking-tight">Your enquiry is ready to send.</p>
        <p className="leading-relaxed text-ink-muted">
          {"We've opened your email app with your details filled in. If nothing opened, email us directly at "}
          <a className="text-glow underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="text-sm text-ink-muted underline underline-offset-4 hover:text-ink-foreground"
        >
          Edit enquiry
        </button>
      </div>
    )
  }

  const errorText = (key: keyof Fields) =>
    errors[key] ? (
      <p id={`${key}-error`} className="text-sm text-[#fca5a5]">
        {errors[key]}
      </p>
    ) : null

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label="Enquiry form"
      className="flex flex-col gap-5 rounded-2xl border border-ink-border bg-ink-surface p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className="text-ink-foreground">Full name</Label>
          <Input id="name" name="name" autoComplete="name" maxLength={100} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={fieldClass} />
          {errorText('name')}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-ink-foreground">Work email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" maxLength={160} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={fieldClass} />
          {errorText('email')}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="company" className="text-ink-foreground">Company</Label>
          <Input id="company" name="company" autoComplete="organization" maxLength={120} aria-invalid={!!errors.company} aria-describedby={errors.company ? 'company-error' : undefined} className={fieldClass} />
          {errorText('company')}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="service" className="text-ink-foreground">Service needed</Label>
          <select
            id="service"
            name="service"
            defaultValue=""
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? 'service-error' : undefined}
            className={cn(fieldClass, 'w-full border px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50')}
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errorText('service')}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="message" className="text-ink-foreground">Tell us about your business requirement</Label>
        <Textarea id="message" name="message" rows={5} maxLength={2000} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={cn(fieldClass, 'h-auto min-h-32 py-3')} />
        {errorText('message')}
      </div>

      <button
        type="submit"
        className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
      >
        {"Let's Talk About Your Business"}
        <Send className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
      <p className="text-xs leading-relaxed text-ink-muted">
        We use your details only to respond to this enquiry. We never sell or share your information.
        Read our{' '}
        <Link href="/privacy" className="underline underline-offset-4 hover:text-ink-foreground">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  )
}
