import { Phone, ClipboardCheck, BadgeDollarSign } from 'lucide-react'

const steps = [
  {
    number: 1,
    icon: Phone,
    title: 'Call Us or Submit a Form',
    description:
      'Reach out by phone or fill out our quick form. Tell us about your property and situation — no judgment, completely confidential.',
  },
  {
    number: 2,
    icon: ClipboardCheck,
    title: 'We Inspect & Analyze',
    description:
      'We schedule a quick walkthrough at your convenience. We evaluate the property and run a market analysis to determine a fair offer.',
  },
  {
    number: 3,
    icon: BadgeDollarSign,
    title: 'Get Your Offer & Close',
    description:
      'You receive a no-obligation cash offer. If you accept, we handle the paperwork and you choose your closing date. It can be that simple.',
  },
]

export function HowItWorks() {
  return (
    <section className="bg-brand-900 bg-grid-pattern py-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">
            Simple Process
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-text-secondary">
            Selling your home doesn&apos;t have to be complicated. Here&apos;s our straightforward
            3-step process.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {steps.map(({ number, icon: Icon, title, description }) => (
            <div key={number} className="relative text-center">
              {/* Connector line (desktop) */}
              {number < 3 && (
                <div className="absolute left-1/2 top-10 hidden h-0.5 w-full bg-gradient-to-r from-gold-500/40 to-transparent lg:block" />
              )}
              <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-surface">
                <Icon className="h-8 w-8 text-gold-500" />
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-brand-900">
                  {number}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
