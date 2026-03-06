import { Phone, ArrowRight, CheckCircle, Clock, Shield, DollarSign } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { LeadForm } from '@/components/ui/LeadForm'
import { trackEvent } from '@/components/seo/GTMPlaceholder'

const benefits = [
  'No repairs or cleaning required',
  'No realtor fees or commissions',
  'Close in as few as 7 days',
  'We pay typical closing costs',
  'No showings or open houses',
  'Choose your own closing date',
]

const comparison = [
  {
    label: 'Commissions / Fees',
    traditional: '6% ($12,000 on a $200K home)',
    us: 'None — $0',
  },
  { label: 'Repairs Needed', traditional: 'Yes — often $5K–$30K+', us: 'None — sell as-is' },
  {
    label: 'Time to Close',
    traditional: '3–6 months (if it sells)',
    us: 'As few as 7–14 days',
  },
  { label: 'Showings', traditional: 'Dozens of strangers', us: 'One private walkthrough' },
  { label: 'Certainty', traditional: 'Buyers can back out', us: 'Cash offer — no financing' },
  {
    label: 'Closing Costs',
    traditional: 'Seller typically pays a share',
    us: 'We cover standard costs',
  },
]

export function SellYourHouse() {
  const handleCallClick = () => {
    trackEvent('call_click', { location: 'sell_page_hero' })
  }

  return (
    <>
      {/* Hero - stays dark */}
      <section className="bg-brand-900 bg-grid-pattern py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-700/30 bg-gold-500/10 px-4 py-1.5 text-sm text-gold-400">
                <Clock className="h-3.5 w-3.5" />
                Fast &amp; Confidential
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Sell Your House Fast
                <span className="block text-gold-gradient">For Cash</span>
              </h1>
              <p className="mt-4 text-lg text-white/70">
                No agents. No repairs. No waiting. Get a fair cash offer on your Lehigh Valley home
                and close on your schedule. We buy houses in any condition.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-white/70">
                    <CheckCircle className="h-4 w-4 shrink-0 text-gold-500" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={siteConfig.phoneHref}
                  onClick={handleCallClick}
                  className="flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-3.5 text-base font-bold text-brand-900 transition-colors hover:bg-gold-400"
                >
                  <Phone className="h-5 w-5" />
                  Call Now: {siteConfig.phone}
                </a>
                <a
                  href="#lead-form"
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Get My Offer
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>

            <LeadForm variant="compact" heading="Get Your Free Cash Offer Today" />
          </div>
        </div>
      </section>

      {/* Speed / Certainty / Confidentiality */}
      <section className="bg-brand-800 py-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: Clock,
                title: 'Speed',
                text: 'We move fast because we use our own cash. No bank approvals, no financing contingencies, no delays.',
              },
              {
                icon: Shield,
                title: 'Certainty',
                text: 'When we make an offer, we close. No buyers backing out at the last minute. No deals falling through.',
              },
              {
                icon: DollarSign,
                title: 'Confidentiality',
                text: 'No public listing, no MLS, no sign in your yard. Your neighbors and your business stay private.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-border bg-surface p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10">
                  <Icon className="h-6 w-6 text-gold-500" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-brand-900 bg-grid-pattern py-section">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-3xl font-bold text-text-primary">
            Traditional Sale vs. Selling to Us
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border bg-surface">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-brand-700">
                  <th className="px-4 py-3 font-semibold text-text-muted sm:px-6" />
                  <th className="px-4 py-3 font-semibold text-text-muted sm:px-6">
                    Traditional Listing
                  </th>
                  <th className="px-4 py-3 font-semibold text-gold-400 sm:px-6">
                    Sell to Us
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr
                    key={row.label}
                    className={i < comparison.length - 1 ? 'border-b border-border' : ''}
                  >
                    <td className="px-4 py-3 font-medium text-text-primary sm:px-6">
                      {row.label}
                    </td>
                    <td className="px-4 py-3 text-text-secondary sm:px-6">{row.traditional}</td>
                    <td className="px-4 py-3 font-medium text-gold-400 sm:px-6">{row.us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Bottom spacing for sticky mobile bar */}
      <div className="h-14 lg:hidden" />
    </>
  )
}
