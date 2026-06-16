import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'ScopeOS Restaurant Management System & Operations',
  description:
    'Case study: Custom restaurant management system and operations software built to streamline workflows and centralize business data.',
  keywords: [
    'restaurant management system',
    'custom restaurant software',
    'restaurant operations software',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/work/scopeos',
  },
  openGraph: {
    title: 'ScopeOS | Restaurant Management System Case Study',
    description:
      'Case study: Custom restaurant management system built to streamline internal operations and unify data workflows.',
    type: 'article',
    url: 'https://opsquill.qzz.io/work/scopeos',
    images: [{ url: '/images/img4.png', width: 1200, height: 630, alt: 'ScopeOS Dashboard' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ScopeOS | Restaurant Management System Case Study',
    description: 'Case study: Custom restaurant management system built to streamline internal operations.',
    images: ['/images/img4.png'],
  },
}

export default function ScopeOSCaseStudy() {
  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24">
      {/* HERO SECTION */}
      <section className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label justify-center mb-6">Software Case Study</p>
          <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            ScopeOS
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            A comprehensive operations system designed to streamline workflows, manage core business data, and centralize internal restaurant tools into a single custom platform.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10 text-sm text-white/40">
            <span className="px-3 py-1 rounded-full border border-white/10">Next.js</span>
            <span className="px-3 py-1 rounded-full border border-white/10">React</span>
            <span className="px-3 py-1 rounded-full border border-white/10">Node.js</span>
            <span className="px-3 py-1 rounded-full border border-white/10">PostgreSQL</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="glass-button px-8 py-3.5 text-[#c8a97e] font-semibold text-sm hover:text-white inline-flex items-center gap-2"
            >
              Start a Similar Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/work"
              className="border border-white/20 text-white/80 px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/5 transition-all duration-300"
            >
              View More Work
            </Link>
          </div>
        </div>
      </section>

      {/* GALLERY SHOWCASE */}
      <section className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 mb-24">
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-white/10 relative aspect-video bg-[#0a0a0a]">
          <Image 
            src="/images/img4.png" 
            alt="ScopeOS Dashboard Interface"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_300px] gap-16">
          
          {/* MAIN CONTENT */}
          <div className="space-y-16">
            {/* The Challenge */}
            <section>
              <h2 className="heading-serif text-3xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                The Challenge
              </h2>
              <div className="text-white/60 leading-relaxed space-y-4">
                <p>
                  As operations scaled, management suffered from fragmented internal tools and manual data handling. Relying on spreadsheets and disconnected SaaS platforms caused critical bottlenecks in day-to-day restaurant management.
                </p>
                <p>
                  They needed a unified command center-a single source of truth capable of handling unique operational workflows without the bloated features found in generic, off-the-shelf software.
                </p>
              </div>
            </section>

            {/* The Solution */}
            <section>
              <h2 className="heading-serif text-3xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                The Solution
              </h2>
              <div className="text-white/60 leading-relaxed space-y-4">
                <p>
                  We architected ScopeOS as a tailored <Link href="/services" className="text-[#c8a97e] hover:underline">custom software solution</Link>, specifically built to act as a robust restaurant management system.
                </p>
                <p>
                  By centralizing operational data into a single, highly intuitive dashboard with role-based access, we eliminated duplicate data entry and gave management real-time visibility into their workflows.
                </p>
              </div>
            </section>

            {/* Process */}
            <section className="glass-card p-8">
              <h2 className="heading-serif text-2xl text-white mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
                Our Process
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">1.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Discovery</h3>
                    <p className="text-white/50 text-sm">Audited existing manual workflows and identified bottlenecks in daily operations.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">2.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Planning</h3>
                    <p className="text-white/50 text-sm">Designed a secure database architecture and defined user access roles.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">3.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Development</h3>
                    <p className="text-white/50 text-sm">Built a full-stack Next.js and Node.js application backed by PostgreSQL.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">4.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Launch</h3>
                    <p className="text-white/50 text-sm">Migrated core operational data and onboarded the management team.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* SIDEBAR */}
          <div className="space-y-12">
            {/* What We Built */}
            <section>
              <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">What We Built</h3>
              <ul className="space-y-3">
                {[
                  'Dashboard',
                  'Role-based access',
                  'Inventory management',
                  'Data workflows',
                  'Mobile optimization'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#c8a97e] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Tech Stack */}
            <section>
              <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Technology Stack</h3>
              <ul className="space-y-3">
                {['Next.js', 'React', 'Node.js', 'PostgreSQL'].map((tech, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/60 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#c8a97e]" />
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            {/* Results */}
            <section>
              <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Results</h3>
              <ul className="space-y-3">
                {[
                  'Streamlined operations',
                  'Better project presentation',
                  'Easier customer access',
                  'Improved mobile usability'
                ].map((res, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#c8a97e] flex-shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

        </div>
      </div>

      {/* FINAL CTA */}
      <section className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 mt-32">
        <div className="max-w-4xl mx-auto text-center border-t border-white/10 pt-20">
          <h2 className="heading-serif text-4xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            Need Something Similar?
          </h2>
          <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
            Stop forcing your business workflows into generic SaaS tools. We build custom software and dashboards that fit your operations perfectly.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="glass-button px-8 py-3.5 text-[#c8a97e] font-semibold text-sm hover:text-white inline-flex items-center gap-2"
            >
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="border border-white/20 text-white/80 px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/5 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
