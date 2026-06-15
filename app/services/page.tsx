import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services | Opsquill | Product-Focused Software Studio',
  description: 'Sprint 0 discovery, MVP builds, monthly product iteration, and internal systems & dashboards. Opsquill helps startups build and evolve web products with clarity, speed, and predictable progress.',
  openGraph: {
    title: 'Services | Opsquill',
    description: 'Sprint 0 discovery, MVP builds, monthly product iteration, and internal tools for startups.',
    type: 'website',
  },
}

interface ServiceSection {
  label: string
  items: string[]
}

interface Service {
  id: string
  title: string
  description: string
  sections: ServiceSection[]
}

const services: Service[] = [
  {
    id: 'sprint0',
    title: 'Sprint 0 (Discovery & Scope Lock) — 3\u20135 days',
    description: 'A short paid sprint to remove ambiguity before development starts. We turn ideas and conversations into a clear plan your product can be built from.',
    sections: [
      {
        label: 'Deliverables',
        items: [
          'Feature priorities + scope boundaries (what\u2019s in / what\u2019s out)',
          'User flows + key screens direction (Figma wireframes or early UI)',
          'Technical approach + milestone plan',
          'Delivery timeline and a clean backlog to execute',
        ],
      },
      {
        label: 'Best for',
        items: [
          'Founders who want a fixed scope before committing to the full build',
          'Teams who\u2019ve had delays due to unclear requirements',
        ],
      },
    ],
  },
  {
    id: 'mvp',
    title: 'MVP Build (4 weeks)',
    description: 'Launch a high-quality web MVP with strong foundations. Sprint 0 scope lock is required so the build stays focused and fast.',
    sections: [
      {
        label: 'Included',
        items: [
          'UI/UX design in Figma',
          'React frontend + Node backend',
          'Authentication, roles, dashboards (as needed)',
          'QA, staging, and production deployment',
          'Basic documentation + handover',
        ],
      },
    ],
  },
  {
    id: 'iteration',
    title: 'Managed Monthly Product Iteration',
    description: 'Ongoing development for startups with an active roadmap. We plan, ship, and maintain consistently\u2014without you needing to hire an in-house team.',
    sections: [
      {
        label: 'Included',
        items: [
          'Sprint planning + weekly delivery rhythm',
          'Feature development and improvements',
          'Bug fixes, maintenance, and performance work',
          'Weekly demos + structured updates',
        ],
      },
    ],
  },
  {
    id: 'internal',
    title: 'Internal Tools & Dashboards',
    description: 'Admin panels, workflow tools, and internal systems that replace spreadsheets and manual operations.',
    sections: [
      {
        label: 'Examples',
        items: [
          'Admin portals and operations dashboards',
          'Workflow tools (approvals, tracking, reporting)',
          'Workforce/staff systems and internal reporting views',
        ],
      },
    ],
  },
]

const notAFit = [
  'You want the cheapest option',
  'You want a one-day quick website with no process',
  'You need heavy compliance work (SOC2/HIPAA) immediately',
  'You want unlimited work for a fixed low monthly fee',
]

export default function ServicesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/8 blur-[150px] animate-warm-pulse pointer-events-none" />
        <div className="absolute bottom-[10%] left-[10%] w-[300px] h-[300px] rounded-full bg-[#d4b896]/5 blur-[120px] pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label justify-center mb-6">
              Services
            </p>
            <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Services built for execution
            </h1>
            <p className="text-white/50 text-lg max-w-prose mx-auto">
              We help startups build and evolve web products with a structured delivery process. If you value clarity, speed, and predictable progress, you&apos;ll fit well with Opsquill.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className="glass-card-hover p-6 lg:p-8"
              >
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/50 text-sm mb-6 max-w-prose">{service.description}</p>

                {service.sections.map((section, sIdx) => (
                  <div key={sIdx} className={sIdx > 0 ? 'mt-5' : ''}>
                    <p className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-3">{section.label}</p>
                    <ul className="space-y-3">
                      {section.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className="h-4 w-4 text-[#c8a97e] flex-shrink-0 mt-0.5" />
                          <span className="text-white/60 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}

            {/* Not a Fit card */}
            <div className="glass-card p-6 lg:p-8 !border-dashed !border-[#c8a97e]/15">
              <h3 className="text-xl font-bold text-white mb-2">Not a fit</h3>
              <p className="text-white/50 text-sm mb-6 max-w-prose">We&apos;re transparent about when we&apos;re not the right match.</p>

              <ul className="space-y-3">
                {notAFit.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <X className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-white/60 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Ready to build?</h2>
          <p className="text-white/50 text-lg mb-4 max-w-2xl mx-auto">
            Start with Sprint 0 to lock scope, confirm UI direction, and create a clear delivery plan.
          </p>
          <p className="text-white/30 text-sm mb-10 max-w-2xl mx-auto">
            We typically reply within 24 hours after you submit the Sprint 0 request.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 glass-button px-8 py-3.5 text-[#c8a97e] font-semibold text-sm hover:text-white"
          >
            Start Sprint 0 <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
