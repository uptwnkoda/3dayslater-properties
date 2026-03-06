import { Clock, DollarSign, Shield, Home, MapPin, Handshake } from 'lucide-react'

const benefits = [
  {
    icon: Clock,
    title: 'Close in Days',
    description: 'No waiting months for a buyer. We can close in as few as 7 days.',
  },
  {
    icon: DollarSign,
    title: 'Fair Cash Offer',
    description: 'No lowball tricks. We provide transparent offers based on market analysis.',
  },
  {
    icon: Home,
    title: 'Sell As-Is',
    description: 'No repairs, cleaning, or staging. We buy your home in its current condition.',
  },
  {
    icon: Shield,
    title: 'No Fees or Commissions',
    description: 'No realtor fees, no closing costs. The offer you get is what you keep.',
  },
  {
    icon: MapPin,
    title: 'Local Buyers',
    description: 'We live and invest in the Lehigh Valley. We know the market.',
  },
  {
    icon: Handshake,
    title: 'Confidential Process',
    description: 'Your situation is private. No public listings, no open houses.',
  },
]

export function TrustStrip() {
  return (
    <section className="bg-brand-800 py-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">
            Why Homeowners Choose Us
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            A Better Way to Sell Your Home
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-gold-600/30"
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
  )
}
