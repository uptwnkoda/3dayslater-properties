import { Phone, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '@/config/site'
import { trackEvent } from '@/components/seo/GTMPlaceholder'

interface CTASectionProps {
  headline?: string
  subheadline?: string
  variant?: 'default' | 'compact'
}

export function CTASection({
  headline = 'Ready to Sell Your House?',
  subheadline = "Get a no-obligation cash offer today. We'll work on your timeline — not the bank's.",
  variant = 'default',
}: CTASectionProps) {
  const handleCallClick = () => {
    trackEvent('call_click', { location: 'cta_section' })
  }

  if (variant === 'compact') {
    return (
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <a
          href={siteConfig.phoneHref}
          onClick={handleCallClick}
          className="flex items-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-brand-900 transition-colors hover:bg-gold-400"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <Link
          to="/contact"
          className="flex items-center gap-2 rounded-lg border border-border bg-surface px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-hover"
        >
          Get a Cash Offer
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  return (
    <section className="bg-brand-800 bg-grid-pattern py-section">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          {headline}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-text-secondary">{subheadline}</p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={siteConfig.phoneHref}
            onClick={handleCallClick}
            className="flex items-center gap-2 rounded-lg bg-gold-500 px-8 py-3.5 text-base font-semibold text-brand-900 transition-colors hover:bg-gold-400"
          >
            <Phone className="h-5 w-5" />
            Call Now: {siteConfig.phone}
          </a>
          <Link
            to="/contact"
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-8 py-3.5 text-base font-semibold text-text-primary transition-colors hover:bg-surface-hover"
          >
            Get a Cash Offer
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
