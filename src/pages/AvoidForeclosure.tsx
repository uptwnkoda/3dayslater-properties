import { Phone, AlertTriangle, Clock, CheckCircle, ArrowRight } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { CTASection } from '@/components/ui/CTASection'
import { LeadForm } from '@/components/ui/LeadForm'
import { trackEvent } from '@/components/seo/GTMPlaceholder'

const timeline = [
  {
    stage: 'Day 1 – Missed Payment',
    description:
      'After one missed mortgage payment, your lender will typically reach out. At this point, you have the most options available.',
  },
  {
    stage: '30–90 Days Late',
    description:
      'Late fees accumulate. Your credit score takes a hit. The lender begins sending formal notices. This is a critical window to act.',
  },
  {
    stage: 'Notice of Default (NOD)',
    description:
      'Your lender files a public notice that you are in default. The foreclosure clock is now officially ticking. You may have 30–90 days to cure.',
  },
  {
    stage: 'Notice of Sale',
    description:
      'If the default is not resolved, a sale date is scheduled. Your home may be auctioned. Time is extremely limited at this point.',
  },
  {
    stage: 'Auction / Sheriff Sale',
    description:
      'Your property is sold at public auction. You lose ownership and may be forced to vacate. This is the outcome we help you avoid.',
  },
]

const checklist = [
  'Open and read ALL mail from your lender — do not ignore it',
  'Call your lender and ask about loss mitigation or forbearance options',
  'Contact a HUD-approved housing counselor (free resource)',
  'Consult with a real estate attorney about your rights',
  'Call us to discuss whether a quick sale could help your situation',
  'Do NOT sign anything from third parties without legal review',
  'Do NOT pay upfront fees to anyone promising foreclosure help',
]

export function AvoidForeclosure() {
  const handleCallClick = () => {
    trackEvent('call_click', { location: 'foreclosure_page' })
  }

  return (
    <>
      {/* Hero - stays dark */}
      <section className="bg-brand-900 bg-grid-pattern py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-sm text-red-400">
              <AlertTriangle className="h-3.5 w-3.5" />
              Time-Sensitive Information
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Facing Foreclosure?
              <span className="block text-gold-gradient">You Still Have Options</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              If you&apos;re behind on payments or have received a notice from your lender, don&apos;t
              panic — but don&apos;t wait either. The sooner you act, the more options you have.
              We may be able to help.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={siteConfig.phoneHref}
                onClick={handleCallClick}
                className="flex items-center gap-2 rounded-lg bg-gold-500 px-8 py-3.5 text-base font-bold text-brand-900 transition-colors hover:bg-gold-400"
              >
                <Phone className="h-5 w-5" />
                Call Us Now — Free Consultation
              </a>
              <a
                href="#lead-form"
                className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/20"
              >
                Request a Callback
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Foreclosure Timeline */}
      <section className="bg-brand-800 py-section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-text-primary sm:text-4xl">
            Understanding the Foreclosure Timeline
          </h2>
          <p className="mt-4 text-center text-text-secondary">
            Every situation is different, but here&apos;s a general overview of how the process
            works in Pennsylvania. Act early to maximize your options.
          </p>
          <div className="mt-10 space-y-0">
            {timeline.map((step, i) => (
              <div key={step.stage} className="relative flex gap-4 pb-8 last:pb-0">
                {/* Vertical line */}
                {i < timeline.length - 1 && (
                  <div className="absolute left-[15px] top-8 h-full w-px bg-border" />
                )}
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface">
                  <Clock className="h-4 w-4 text-gold-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{step.stage}</h3>
                  <p className="mt-1 text-sm text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We May Help */}
      <section className="bg-brand-900 bg-grid-pattern py-section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-text-primary sm:text-4xl">
            How We May Be Able to Help
          </h2>
          <div className="mt-8 rounded-xl border border-border bg-surface p-6 sm:p-8">
            <p className="text-text-secondary leading-relaxed">
              If your home has equity, we may be able to purchase it quickly — potentially paying
              off your outstanding loan balance and, depending on the results of our inspection and
              market analysis, providing you with additional cash at closing.
            </p>
            <p className="mt-4 text-text-secondary leading-relaxed">
              Even if you&apos;re unsure whether you have equity or what your options are, it costs
              nothing to call us and find out. We&apos;ll be straightforward about whether we can
              help or not.
            </p>
            <div className="mt-6 rounded-lg border border-gold-600/20 bg-gold-500/5 p-4">
              <p className="text-sm font-medium text-gold-400">
                Important: We are not a law firm and cannot provide legal advice. We strongly
                encourage you to consult with a licensed attorney and contact your lender directly.
                We are private real estate investors who may be able to offer a solution through a
                quick sale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="bg-brand-800 py-section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-text-primary sm:text-4xl">
            What to Do Next — Your Checklist
          </h2>
          <p className="mt-4 text-center text-text-secondary">
            Whether you work with us or not, here are steps you should take right now.
          </p>
          <div className="mt-8 space-y-3">
            {checklist.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4"
              >
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" />
                <p className="text-sm text-text-secondary">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-brand-900 bg-grid-pattern py-section">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
          <LeadForm heading="Request a Confidential Consultation" />
        </div>
      </section>

      <CTASection
        headline="Time Is Not on Your Side"
        subheadline="The earlier you call, the more we can do to help. Don't wait for the notice of sale."
      />

      <div className="h-14 lg:hidden" />
    </>
  )
}
