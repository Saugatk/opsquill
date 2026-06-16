import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Sparkle Nature Guide Tourism Website Development',
  description:
    'Case study: Tourism website development for Sparkle Nature Guide. Discover how we built a trust-focused travel website design to drive service inquiries.',
  keywords: [
    'tourism website development',
    'travel website design',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/work/sparkle-nature-guide',
  },
  openGraph: {
    title: 'Sparkle Nature Guide | Tourism Website Development',
    description:
      'Case study: Tourism website development for Sparkle Nature Guide. Premium travel website design built to convert.',
    type: 'article',
    url: 'https://opsquill.qzz.io/work/sparkle-nature-guide',
    images: [{ url: '/images/img3.png', width: 1200, height: 630, alt: 'Sparkle Nature Guide Website' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sparkle Nature Guide | Tourism Website Development',
    description: 'Case study: Tourism website development for Sparkle Nature Guide.',
    images: ['/images/img3.png'],
  },
}

export default function SparkleCaseStudy() {
  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24">
      {/* HERO SECTION */}
      <section className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label justify-center mb-6">Website Case Study</p>
          <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            Sparkle Nature Guide
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            High-end travel and tour experience site designed for trust, clarity, and seamless inquiry conversion.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10 text-sm text-white/40">
            <span className="px-3 py-1 rounded-full border border-white/10">Next.js</span>
            <span className="px-3 py-1 rounded-full border border-white/10">React</span>
            <span className="px-3 py-1 rounded-full border border-white/10">Tailwind CSS</span>
            <span className="px-3 py-1 rounded-full border border-white/10">Vercel</span>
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
            src="/images/img3.png" 
            alt="Sparkle Nature Guide Interface"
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
                  Sparkle Nature Guide Service required a high-end digital presence to build trust with international clients searching for premium guided nature experiences.
                </p>
                <p>
                  A poor online presence and confusing navigation left prospective travelers uncertain of the service quality, directly resulting in low online visibility and lost inquiries.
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
                  We executed a comprehensive <Link href="/services/web-development" className="text-[#c8a97e] hover:underline">tourism website development</Link> strategy, building a visually striking UI that showcases their core services through professional photography and trust-building testimonials.
                </p>
                <p>
                  The user experience was heavily optimized to guide international clients naturally toward a streamlined inquiry form, reducing friction and increasing conversion rates.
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
                    <p className="text-white/50 text-sm">Analyzed the target international demographic and their decision-making criteria.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">2.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Planning</h3>
                    <p className="text-white/50 text-sm">Designed an architecture that prioritized testimonials and stunning visual galleries.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">3.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Development</h3>
                    <p className="text-white/50 text-sm">Engineered responsive service listings and seamless form flows.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">4.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Launch</h3>
                    <p className="text-white/50 text-sm">Executed performance optimization to ensure fast loading worldwide.</p>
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
                  'Inquiry tracking flow',
                  'Service showcase',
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
                {['Next.js', 'React', 'Tailwind CSS', 'Vercel'].map((tech, i) => (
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
                  'Better project presentation',
                  'Stronger online presence',
                  'Improved mobile usability',
                  'Streamlined operations'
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
            We design travel and tourism websites that build trust and capture inquiries from high-value clients. Reach out to start planning.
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
