import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services | Opsquill — Product-Focused Software Studio',
  description: 'MVP builds, monthly product iteration, and internal systems & dashboards. Opsquill focuses on web products where speed, clarity, and iteration matter.',
  openGraph: {
    title: 'Services | Opsquill',
    description: 'MVP builds, monthly product iteration, and internal tools for startups.',
    type: 'website',
  },
}

const services = [
  {
    id: 'mvp',
    title: 'MVP Build (4 weeks)',
    description: 'Launch a production-ready MVP with strong foundations. Sprint 0 scope lock required.',
    features: [
      'Sprint 0 scope lock (required)',
      'UI/UX design in Figma',
      'React frontend + Node backend',
      'Auth, roles, dashboards (as needed)',
      'QA, staging, and production deployment',
      'Basic documentation + handover'
    ]
  },
  {
    id: 'iteration',
    title: 'Managed Monthly Product Iteration',
    description: 'Continuous development for startups with an active roadmap and evolving product.',
    features: [
      'Sprint planning + weekly delivery rhythm',
      'Feature development and improvements',
      'Bug fixes, maintenance, and performance work',
      'Weekly demos + structured updates'
    ]
  },
  {
    id: 'internal',
    title: 'Internal Tools & Dashboards',
    description: 'Admin panels, workflow tools, and business systems that replace spreadsheets and manual operations.',
    features: [
      'Admin portals and ops dashboards',
      'Workflow tools replacing spreadsheets',
      'Workforce/staff systems and reporting views'
    ]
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
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[150px] animate-pulse-glow pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl">
            <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
              Services
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-[1.1]">
              Services built for execution
            </h1>
            <p className="text-white/50 text-lg max-w-prose">
              We focus on web products and internal systems where speed, clarity, and iteration matter. If your project needs predictable delivery, you&apos;ll fit well with Opsquill.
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
                className="p-6 lg:p-8 bg-[#131c2e] rounded-2xl border border-white/[0.05] hover:border-blue-500/20 transition-all duration-300 card-hover"
              >
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/50 text-sm mb-6 max-w-prose">{service.description}</p>
                
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span className="text-white/60 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Not a Fit card */}
            <div className="p-6 lg:p-8 bg-[#131c2e] rounded-2xl border border-dashed border-white/[0.08]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to build?</h2>
          <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto">
            Start with Sprint 0 to lock scope, define your UI direction, and create a clear delivery plan.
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
