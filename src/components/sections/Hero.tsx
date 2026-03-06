import { Phone, ArrowRight, Shield, Clock, DollarSign } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { trackEvent } from '@/components/seo/GTMPlaceholder'

const trustBadges = [
  { icon: Clock, label: 'Close in Days' },
  { icon: DollarSign, label: 'Cash Offers' },
  { icon: Shield, label: 'No Fees or Commissions' },
]

export function Hero() {
  const handleCallClick = () => {
    trackEvent('call_click', { location: 'hero' })
  }

  return (
    <section className="relative overflow-hidden bg-brand-900 bg-grid-pattern">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900/80 via-transparent to-brand-900" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-700/30 bg-gold-500/10 px-4 py-1.5 text-sm text-gold-400">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            Lehigh Valley&apos;s Trusted Home Buyers
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Sell Your House Fast
            <span className="block text-gold-gradient">In Any Condition</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70 sm:text-xl">
            Facing foreclosure? Inherited a property? Need to sell fast? We buy homes as-is — no
            repairs, no showings, no hassle. Get a fair cash offer and close on your timeline.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={siteConfig.phoneHref}
              onClick={handleCallClick}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold-500 px-8 py-4 text-base font-bold text-brand-900 transition-all hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/20 sm:w-auto"
            >
              <Phone className="h-5 w-5" />
              Call Now: {siteConfig.phone}
            </a>
            <a
              href="#lead-form"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white/20 sm:w-auto"
            >
              Get a Cash Offer
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-white/70">
                <Icon className="h-4 w-4 text-gold-500" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
