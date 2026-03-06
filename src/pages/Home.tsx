import { Hero } from '@/components/sections/Hero'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Situations } from '@/components/sections/Situations'
import { Testimonials } from '@/components/sections/Testimonials'
import { FAQ } from '@/components/sections/FAQ'
import { CTASection } from '@/components/ui/CTASection'
import { LeadForm } from '@/components/ui/LeadForm'

export function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <HowItWorks />
      <Situations />

      {/* Lead Form Section */}
      <section className="bg-brand-900 bg-grid-pattern py-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">
                No Obligation
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                Get Your Free Cash Offer
              </h2>
              <p className="mt-4 text-lg text-text-secondary">
                Fill out the form and we&apos;ll get back to you within 24 hours with a fair,
                no-obligation offer on your property. Or call us right now for an even faster
                response.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-text-secondary">
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-500/10 text-xs text-gold-500">
                    &#10003;
                  </span>
                  No obligation — ever
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-500/10 text-xs text-gold-500">
                    &#10003;
                  </span>
                  100% confidential
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-500/10 text-xs text-gold-500">
                    &#10003;
                  </span>
                  Response within 24 hours
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-500/10 text-xs text-gold-500">
                    &#10003;
                  </span>
                  No repairs needed
                </li>
              </ul>
            </div>
            <LeadForm />
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQ />
      <CTASection
        headline="Don't Wait Until It's Too Late"
        subheadline="The sooner you call, the more options you have. Let's talk about your situation — no pressure, no obligation."
      />

      {/* Bottom spacing for sticky mobile bar */}
      <div className="h-14 lg:hidden" />
    </>
  )
}
