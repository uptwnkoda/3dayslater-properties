import {
  AlertTriangle,
  Home,
  Wrench,
  Users,
  HeartHandshake,
  Clock,
  Building2,
  KeyRound,
} from 'lucide-react'

const situations = [
  {
    icon: AlertTriangle,
    title: 'Foreclosure / Pre-Foreclosure',
    description:
      'Facing foreclosure? Time is critical. We may be able to pay off your loan balance and help you avoid the damage to your credit.',
  },
  {
    icon: Clock,
    title: 'Behind on Payments',
    description:
      "Falling behind doesn't have to mean losing your home to the bank. Call us early — the sooner you act, the more options you have.",
  },
  {
    icon: Home,
    title: 'Inherited Property',
    description:
      "Inherited a home you can't maintain or don't want? We make the process simple so you can move forward without the burden.",
  },
  {
    icon: Building2,
    title: 'Vacant or Abandoned',
    description:
      'Sitting on a vacant property? Avoid the liability, taxes, and deterioration. We buy vacant homes as-is.',
  },
  {
    icon: Wrench,
    title: 'Needs Major Repairs',
    description:
      'Roof falling apart? Foundation issues? Mold? We buy homes in any condition — no repairs needed on your end.',
  },
  {
    icon: Users,
    title: 'Tenant Issues',
    description:
      'Problem tenants, non-paying renters, or just tired of being a landlord? We can buy the property even with tenants in place.',
  },
  {
    icon: HeartHandshake,
    title: 'Divorce / Separation',
    description:
      'Going through a divorce? Selling quickly and splitting the proceeds can help both parties move on cleanly.',
  },
  {
    icon: KeyRound,
    title: 'Relocating',
    description:
      "Need to sell fast because of a job transfer or life change? We'll work around your timeline so you can focus on what's next.",
  },
]

export function Situations() {
  return (
    <section className="bg-brand-800 py-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">
            We Can Help
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Situations We Specialize In
          </h2>
          <p className="mt-4 text-text-secondary">
            Whatever your reason for selling, we&apos;ve helped homeowners in similar situations
            find a way forward.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {situations.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-xl border border-border bg-surface p-5 transition-all hover:border-gold-600/30"
            >
              <Icon className="mb-3 h-6 w-6 text-gold-500" />
              <h3 className="text-base font-semibold text-text-primary">{title}</h3>
              <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
