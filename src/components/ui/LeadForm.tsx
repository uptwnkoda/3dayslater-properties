import { useState } from 'react'
import type { FormData } from '@/types'
import { trackEvent } from '@/components/seo/GTMPlaceholder'

interface LeadFormProps {
  variant?: 'full' | 'compact'
  heading?: string
}

const situationOptions = [
  'Pre-Foreclosure / Behind on Payments',
  'Inherited Property',
  'Vacant / Abandoned Property',
  'Needs Major Repairs',
  'Divorce / Separation',
  'Tenant Issues',
  'Relocating',
  'Other',
]

export function LeadForm({
  variant = 'full',
  heading = 'Get Your Free Cash Offer',
}: LeadFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    address: '',
    situation: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(false)
    trackEvent('form_submit', { form: 'lead_form', situation: formData.situation })

    try {
      const body = new URLSearchParams({
        'form-name': 'lead-form',
        ...formData,
      })
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/10">
          <span className="text-3xl">&#10003;</span>
        </div>
        <h3 className="text-xl font-bold text-text-primary">Thank You!</h3>
        <p className="mt-2 text-text-secondary">
          We received your information and will reach out within 24 hours. If you need immediate
          help, please call us directly.
        </p>
      </div>
    )
  }

  const inputClasses =
    'w-full rounded-lg border border-border bg-brand-700 px-4 py-3 text-sm text-text-primary placeholder-text-muted transition-colors focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500'

  return (
    <div className="rounded-xl border border-border bg-surface p-6 sm:p-8" id="lead-form">
      <h3 className="mb-6 text-xl font-bold text-text-primary sm:text-2xl">{heading}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="hidden" name="form-name" value="lead-form" />
        <p className="hidden">
          <label>
            Don't fill this out: <input name="bot-field" />
          </label>
        </p>
        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            Something went wrong. Please try again or call us directly.
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            name="name"
            placeholder="Your Name *"
            required
            value={formData.name}
            onChange={handleChange}
            className={inputClasses}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number *"
            required
            value={formData.phone}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className={inputClasses}
        />
        <input
          type="text"
          name="address"
          placeholder="Property Address *"
          required
          value={formData.address}
          onChange={handleChange}
          className={inputClasses}
        />
        <select
          name="situation"
          value={formData.situation}
          onChange={handleChange}
          className={inputClasses}
        >
          <option value="">Select Your Situation</option>
          {situationOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {variant === 'full' && (
          <textarea
            name="message"
            placeholder="Tell us more about your situation (optional)"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            className={inputClasses}
          />
        )}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-gold-500 py-3.5 text-base font-bold text-brand-900 transition-colors hover:bg-gold-400 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? 'Sending...' : 'Get My Cash Offer'}
        </button>
        <p className="text-center text-xs text-text-muted">
          No obligation. No fees. 100% confidential.
        </p>
      </form>
    </div>
  )
}
