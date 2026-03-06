import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { FAQItem } from '@/types'
import { SchemaMarkup } from '@/components/seo/SchemaMarkup'

const faqItems: FAQItem[] = [
  {
    question: 'How fast can you actually close?',
    answer:
      'In many cases, we can close in as few as 7–14 days. The exact timeline depends on your situation, the title search, and your preferred closing date. We work on YOUR schedule.',
  },
  {
    question: 'Do I need to make any repairs before selling?',
    answer:
      'Absolutely not. We buy homes in any condition — whether it needs a new roof, has foundation problems, mold, fire damage, or just hasn\'t been updated in decades. We handle all repairs after closing.',
  },
  {
    question: 'Are there any fees or commissions?',
    answer:
      'No. There are zero fees, zero commissions, and we typically cover all standard closing costs. The cash offer we present is what you walk away with.',
  },
  {
    question: 'My house is in pre-foreclosure. Can you still help?',
    answer:
      'Yes — and the sooner you call, the better. We may be able to work with your lender to pay off the outstanding balance. Depending on the property\'s value and condition, we may also be able to provide you with additional cash at closing. Every situation is different, so call us to discuss yours.',
  },
  {
    question: 'How is your offer calculated?',
    answer:
      'We evaluate your home\'s current condition, location, comparable sales in the area, and the cost of any necessary repairs. Our goal is to make a fair, transparent offer — not a lowball. We\'ll walk you through the numbers.',
  },
  {
    question: 'Are you wholesalers?',
    answer:
      'No. We are direct buyers. We use our own funds to purchase properties and do not assign contracts to third parties. When you work with us, you\'re working with the actual buyer.',
  },
  {
    question: 'What if I owe more than the house is worth?',
    answer:
      'We can still explore options. In some cases, we may be able to negotiate with your lender through a short sale or other arrangement. We encourage you to contact us early so we can evaluate your specific situation.',
  },
  {
    question: 'Is this process confidential?',
    answer:
      'Completely. There are no public listings, no yard signs, no open houses, and no nosy neighbors. Your situation stays between us.',
  },
]

function FAQAccordion({ question, answer }: FAQItem) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="pr-4 text-base font-medium text-text-primary">{question}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-text-muted transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="pb-5 pr-8">
          <p className="text-sm text-text-secondary leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  )
}

export function FAQ() {
  return (
    <section className="bg-brand-800 py-section">
      <SchemaMarkup type="FAQPage" faqItems={faqItems} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">FAQ</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Common Questions
          </h2>
        </div>
        <div className="mt-10">
          {faqItems.map((item) => (
            <FAQAccordion key={item.question} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
