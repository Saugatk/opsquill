import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { FAQAccordion } from '@/components/faq-accordion'

export const metadata: Metadata = {
  title: 'Process & Pricing | Opsquill',
  description: 'Our structured development process and transparent pricing. Sprint 0 scope lock, MVP builds from $12k, and monthly product iteration starting at $2k/month.',
  openGraph: {
    title: 'Process & Pricing | Opsquill',
    description: 'Transparent pricing and structured process for startup product development.',
    type: 'website',
  },
}

const processSteps = [
  {
    step: 1,
    title: 'Sprint 0 / Discovery & Scope Lock (3–5 days)',
    description: 'We start every engagement with Sprint 0 to lock scope and prevent drift throughout the build.',
    details: [
      'Clarified requirements + priority list',
      'UX flow direction',
      'Technical plan + milestones',
      'Scope lock to prevent drift',
    ]
  },
  {
    step: 2,
    title: 'UI/UX Design (Figma)',
    description: 'Fast, practical design work in Figma covering all core screens and user flows.',
    details: [
      'Core screen designs',
      'User flow mapping',
      'Responsive layouts',
      'Design handoff for development',
    ]
  },
  {
    step: 3,
    title: 'Build (4 weeks)',
    description: 'React/Node development with weekly demos, staged delivery, and QA discipline.',
    details: [
      'Weekly demos',
      'Staged delivery',
      'QA discipline',
      'Continuous feedback integration',
    ]
  },
  {
    step: 4,
    title: 'Launch + Monthly Iteration',
    description: 'Production deployment followed by continuous support, fixes, and roadmap execution.',
    details: [
      'Production deployment',
      'Ongoing support',
      'Bug fixes and improvements',
      'Roadmap execution',
    ]
  },
]

const pricingTiers = [
  {
    name: 'Sprint 0 (3–5 days)',
    price: '$500 – $1,500',
    note: 'Waived if you move forward with the MVP build.',
    features: [
      'Clarified requirements + priority list',
      'UX flow direction',
      'Technical plan + milestones',
      'Scope lock to prevent drift',
    ]
  },
  {
    name: 'MVP Build (4 weeks)',
    price: '$12,000 – $25,000',
    note: 'Payment: 40% / 40% / 20%',
    features: [
      'Sprint 0 scope lock (required)',
      'UI/UX design in Figma',
      'React frontend + Node backend',
      'Auth, roles, dashboards (as needed)',
      'QA, staging, and production deployment',
      'Basic documentation + handover',
    ],
    highlighted: true
  },
  {
    name: 'Launch Support & Iteration',
    price: '$2,000 – $5,000 / month',
    note: 'Minimum: 3 months',
    features: [
      'Sprint planning + weekly delivery rhythm',
      'Feature development and improvements',
      'Bug fixes, maintenance, and performance work',
      'Weekly demos + structured updates',
    ]
  },
  {
    name: 'Managed Product Team (Monthly)',
    price: 'Starts at $5,000 / month',
    note: 'Minimum: 3 months',
    features: [
      'Dedicated product team',
      'Full-cycle development',
      'Ongoing roadmap execution',
      'Priority support and communication',
    ]
  },
]

const faqItems = [
  {
    id: 'ship-4-weeks',
    question: 'Can you really ship in 4 weeks?',
    answer: 'Yes—if scope is locked in Sprint 0 and the MVP focuses on core flows.'
  },
  {
    id: 'design',
    question: 'Do you do design as well?',
    answer: 'Yes. UI/UX is included in MVP builds.'
  },
  {
    id: 'updates',
    question: 'How do updates work?',
    answer: 'Weekly demos + structured progress updates. Async communication supported.'
  },
  {
    id: 'retainer',
    question: 'Can we start without a monthly retainer?',
    answer: 'Yes. MVP build is fixed. Monthly iteration is optional but recommended.'
  }
]

export default function ProcessPricingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute top-[10%] left-[30%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[150px] animate-pulse-glow pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl">
            <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
              How We Work
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-[1.1]">
              Process &amp; Pricing
            </h1>
            <p className="text-white/50 text-lg max-w-prose">
              Transparent engagement models and a structured process designed for predictable, high-quality delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 text-center">Our Process</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div key={step.step} className="relative">
                <div className="flex flex-col items-center lg:items-start">
                  <div className="h-12 w-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-lg mb-4">
                    {step.step}
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-white/50 text-sm mb-4 max-w-prose">{step.description}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, didx) => (
                        <li key={didx} className="text-sm text-white/40 flex items-start gap-2">
                          <span className="text-blue-400 font-bold">•</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-12 md:py-16 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Pricing</h2>
            <p className="text-white/50 text-lg">Transparent ranges and minimums</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 card-hover ${
                  tier.highlighted
                    ? 'border-blue-500/40 bg-blue-500/5 shadow-lg shadow-blue-500/5'
                    : 'border-white/[0.05] bg-[#131c2e]'
                }`}
              >
                <div className="p-6 lg:p-8">
                  {tier.highlighted && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full mb-4 inline-block">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                  
                  <div className="mb-4">
                    <div className="text-2xl lg:text-3xl font-bold text-white mb-1">{tier.price}</div>
                    <div className="text-sm text-white/40 italic">{tier.note}</div>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-3">
                        <Check className="h-4 w-4 text-blue-400 flex-shrink-0 mt-0.5" />
                        <span className="text-white/60 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-white/40 text-sm mb-2">Payments: Payoneer / Bank Transfer</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16 border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
          
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to start?</h2>
          <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto">
            Tell us what you&apos;re building. We&apos;ll reply within 24 hours with next steps.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-blue-500 text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-blue-600 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
          >
            Start Sprint 0 <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
