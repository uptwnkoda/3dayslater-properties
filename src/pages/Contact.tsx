import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { LeadForm } from '@/components/ui/LeadForm'
import { trackEvent } from '@/components/seo/GTMPlaceholder'

export function Contact() {
  const handleCallClick = () => {
    trackEvent('call_click', { location: 'contact_page' })
  }

  return (
    <>
      {/* Hero header - stays dark */}
      <section className="bg-brand-900 bg-grid-pattern py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-4 text-lg text-white/70">
            Ready to get a cash offer on your property? Have questions about the process? We&apos;re
            here to help — no obligation, no pressure.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="bg-brand-900 bg-grid-pattern py-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            {/* Contact Info */}
            <div className="space-y-6">
              {/* Phone */}
              <a
                href={siteConfig.phoneHref}
                onClick={handleCallClick}
                className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-gold-600/30"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold-500/10">
                  <Phone className="h-6 w-6 text-gold-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Call Us</h3>
                  <p className="text-gold-400 font-medium">{siteConfig.phone}</p>
                  <p className="mt-1 text-sm text-text-secondary">
                    Fastest way to get a response. We answer or call back within hours.
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-gold-600/30"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold-500/10">
                  <Mail className="h-6 w-6 text-gold-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Email Us</h3>
                  <p className="text-gold-400 font-medium">{siteConfig.email}</p>
                  <p className="mt-1 text-sm text-text-secondary">
                    Prefer to write? We&apos;ll respond within 24 hours.
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold-500/10">
                  <MapPin className="h-6 w-6 text-gold-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Service Area</h3>
                  <p className="text-sm text-text-secondary">
                    Lehigh Valley, PA and surrounding areas including Lehigh County, Northampton
                    County, Bucks County, Berks County, Monroe County, and Carbon County.
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold-500/10">
                  <Clock className="h-6 w-6 text-gold-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Business Hours</h3>
                  <div className="mt-1 space-y-1 text-sm text-text-secondary">
                    <p>Monday – Friday: {siteConfig.businessHours.weekdays}</p>
                    <p>Saturday: {siteConfig.businessHours.saturday}</p>
                    <p>Sunday: {siteConfig.businessHours.sunday}</p>
                  </div>
                  <p className="mt-2 text-xs text-text-muted">
                    * We return all calls and messages within 24 hours.
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <LeadForm heading="Send Us a Message" />
          </div>
        </div>
      </section>

      <div className="h-14 lg:hidden" />
    </>
  )
}
