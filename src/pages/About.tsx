import { MapPin, Heart, Zap, Eye, Shield } from 'lucide-react'
import { CTASection } from '@/components/ui/CTASection'

const values = [
  {
    icon: Eye,
    title: 'Transparency',
    description:
      "We show you the numbers. Our offers are based on real market data and repair estimates — not arbitrary lowball figures. If we can't make the numbers work, we'll tell you upfront.",
  },
  {
    icon: Zap,
    title: 'Speed',
    description:
      "We know that when you need to sell, you need to sell now — not three months from now. We've structured our entire process to move as fast as possible.",
  },
  {
    icon: Heart,
    title: 'Respect',
    description:
      "Selling a home under difficult circumstances is stressful. We treat every homeowner with dignity, patience, and understanding. We're here to help, not to pressure.",
  },
  {
    icon: Shield,
    title: 'Integrity',
    description:
      "We don't play games, spring hidden fees, or switch terms at closing. What we agree on is what happens. Period.",
  },
]

export function About() {
  return (
    <>
      {/* Hero - stays dark */}
      <section className="bg-brand-900 bg-grid-pattern py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-700/30 bg-gold-500/10 px-4 py-1.5 text-sm text-gold-400">
            <MapPin className="h-3.5 w-3.5" />
            Lehigh Valley, PA
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Local Investors.
            <span className="block text-gold-gradient">Real Solutions.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            3 Days Later Properties is a Lehigh Valley-based real estate investment company. We buy
            distressed and pre-foreclosure homes directly from homeowners — no middlemen, no
            wholesalers, no games.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-brand-800 py-section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-text-primary">Who We Are</h2>
          <div className="mt-6 space-y-4 text-text-secondary leading-relaxed">
            <p>
              We&apos;re local real estate investors based right here in the Lehigh Valley. We buy,
              renovate, and either sell or hold properties in our community. We&apos;re not a
              national chain, a franchise, or a call center. When you call us, you&apos;re talking
              to the people who actually buy and fix the homes.
            </p>
            <p>
              Our sister company,{' '}
              <span className="font-medium text-text-primary">
                3 Days Later Roofing + Renovations
              </span>
              , has been serving the Lehigh Valley with quality craftsmanship. That same commitment to
              doing things right carries over to how we buy properties — fairly, honestly, and with
              respect for the people we work with.
            </p>
            <p>
              We understand that selling a home — especially under pressure — is one of the most
              stressful things a person can go through. That&apos;s why we focus on making the
              process as simple, transparent, and human as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-900 bg-grid-pattern py-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-text-primary">What We Stand For</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-500/10">
                  <Icon className="h-5 w-5 text-gold-500" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Not a Wholesaler */}
      <section className="bg-brand-800 py-section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-text-primary">
              We Are Direct Buyers — Not Wholesalers
            </h2>
            <div className="mt-4 space-y-3 text-sm text-text-secondary leading-relaxed">
              <p>
                You may have encountered &ldquo;we buy houses&rdquo; companies that don&apos;t
                actually buy your house. Instead, they put it under contract and sell that contract
                to someone else — often at a significant markup. That&apos;s called wholesaling.
              </p>
              <p>
                <span className="font-semibold text-text-primary">We don&apos;t do that.</span>{' '}
                When we make you an offer, we&apos;re the ones buying. We use our own capital. We
                close with our own funds. There&apos;s no mystery buyer, no assignment, and no
                surprises.
              </p>
              <p>
                If you&apos;ve been burned by a wholesaler before, we understand the frustration —
                and we&apos;re happy to prove we&apos;re different.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Have Questions? Let's Talk."
        subheadline="No pressure, no obligation. Just a straightforward conversation about your situation."
      />

      <div className="h-14 lg:hidden" />
    </>
  )
}
