import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'K-Infotech Business Website Development',
  description:
    'Case study: Business website development for K-K InfoTech. See how we architected a professional company website design focused on performance.',
  keywords: [
    'business website development',
    'company website design',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/work/k-infotech',
  },
  openGraph: {
    title: 'K-Infotech | Business Website Development Case Study',
    description:
      'Case study: Corporate website design and business website development for K-K InfoTech.',
    type: 'article',
    url: 'https://opsquill.qzz.io/work/k-infotech',
    images: [{ url: '/images/img7.png', width: 1200, height: 630, alt: 'K-Infotech Project' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'K-Infotech | Business Website Development Case Study',
    description: 'Case study: Business website development for K-K InfoTech.',
    images: ['/images/img7.png'],
  },
}

export default function KInfotechCaseStudy() {
  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24">
      {/* HERO SECTION */}
      <section className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label justify-center mb-6">Website Case Study</p>
          <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            K-K InfoTech
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            Web development work focused on building robust client websites, reusable UI systems, and highly performant frontend implementations.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10 text-sm text-white/40">
            <span className="px-3 py-1 rounded-full border border-white/10">Next.js</span>
            <span className="px-3 py-1 rounded-full border border-white/10">React</span>
            <span className="px-3 py-1 rounded-full border border-white/10">Tailwind CSS</span>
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
            src="/images/img7.png" 
            alt="K-Infotech Website"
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
                  As a technology and information firm, K-K InfoTech needed a frontend architecture that effectively mirrored their professional capabilities. 
                  Their existing web presence lacked the modern polish and speed necessary to communicate technical expertise.
                </p>
                <p>
                  They required a scalable approach to build client websites and internal company pages without constantly reinventing the layout.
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
                  We led the <Link href="/services/web-development" className="text-[#c8a97e] hover:underline">business website development</Link>, establishing a reusable UI component architecture using React and Tailwind CSS.
                </p>
                <p>
                  By creating a standardized design system, we were able to rapidly translate UI designs into highly performant, production-ready interfaces that maintained strict quality and accessibility standards.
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
                    <p className="text-white/50 text-sm">Audited existing codebases and identified areas for component reuse.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">2.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Planning</h3>
                    <p className="text-white/50 text-sm">Designed a scalable component library architecture.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">3.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Development</h3>
                    <p className="text-white/50 text-sm">Implemented the UI systems utilizing modern Next.js methodologies.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">4.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Launch</h3>
                    <p className="text-white/50 text-sm">Integrated the frontend into production pipelines with ongoing maintenance.</p>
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
                  'Responsive website',
                  'Component architecture',
                  'Mobile optimization',
                  'SEO optimization'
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
                {['Next.js', 'React', 'Tailwind CSS'].map((tech, i) => (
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
                  'Stronger online presence',
                  'Improved mobile usability',
                  'Streamlined operations',
                  'Better project presentation'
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
            We build scalable, professional business websites designed to represent your technical or corporate brand perfectly. 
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
