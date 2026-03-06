import { Star } from 'lucide-react'
import type { Testimonial } from '@/types'

const testimonials: Testimonial[] = [
  {
    name: 'Maria G.',
    location: 'Allentown, PA',
    quote:
      'I was two months behind on my mortgage and didn\'t know what to do. 3 Days Later Properties walked me through everything and closed in under two weeks. They even covered my moving costs.',
    isPlaceholder: true,
  },
  {
    name: 'James T.',
    location: 'Bethlehem, PA',
    quote:
      'My mother passed and left us a house that needed a lot of work. We didn\'t want to deal with contractors. They bought it as-is and made the whole process painless.',
    isPlaceholder: true,
  },
  {
    name: 'Sandra & Robert K.',
    location: 'Easton, PA',
    quote:
      'During our divorce, selling the house fast was the best thing for both of us. They gave us a fair offer and closed on our schedule. No drama, no hassle.',
    isPlaceholder: true,
  },
]

export function Testimonials() {
  return (
    <section className="bg-brand-900 py-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">
            Testimonials
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            What Homeowners Are Saying
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-xl border border-border bg-surface p-6">
              {/* Stars */}
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                ))}
              </div>
              <blockquote className="text-sm text-text-secondary leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-4 border-t border-border pt-4">
                <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                <p className="text-xs text-text-muted">{t.location}</p>
                {t.isPlaceholder && (
                  <p className="mt-1 text-xs italic text-text-muted">
                    * Placeholder testimonial
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
