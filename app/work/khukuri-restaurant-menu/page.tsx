import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Khukuri Restaurant QR Menu System & Web Development',
  description:
    'Case study: Restaurant QR menu system and website development for Khukuri Restaurant. Learn how we built a fast, mobile-first digital menu platform.',
  keywords: [
    'restaurant QR menu system',
    'restaurant website development',
    'digital menu platform',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/work/khukuri-restaurant-menu',
  },
  openGraph: {
    title: 'Khukuri Restaurant | QR Menu System Case Study',
    description:
      'Case study: Restaurant QR menu system development for Khukuri. Modern digital menu platform built for speed.',
    type: 'article',
    url: 'https://opsquill.qzz.io/work/khukuri-restaurant-menu',
    images: [{ url: '/images/img2.png', width: 1200, height: 630, alt: 'Khukuri Digital Menu' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Khukuri Restaurant | QR Menu System Case Study',
    description: 'Case study: Restaurant QR menu system development for Khukuri.',
    images: ['/images/img2.png'],
  },
}

export default function KhukuriCaseStudy() {
  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24">
      {/* HERO SECTION */}
      <section className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label justify-center mb-6">QR Menu Case Study</p>
          <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            Khukuri Restaurant & Bar
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            A QR-based digital menu experience designed for fast access, clean readability, and mobile-first usability for diners by the pool.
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
            src="/images/img2.png" 
            alt="Khukuri Restaurant QR Menu"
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
                  Khukuri Restaurant & Bar featured a beautiful swimming pool venue, but relied entirely on physical menus. 
                  This led to manual operations, slow ordering experiences, and difficulty updating seasonal items or prices without costly reprints.
                </p>
                <p>
                  Guests at the pool needed a fast, frictionless way to view offerings without tracking down a server or dealing with water-damaged paper menus.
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
                  We deployed a high-speed <Link href="/services/restaurant-website-development" className="text-[#c8a97e] hover:underline">QR menu system</Link> that requires no app download. 
                  Diners simply scan a table code and are instantly presented with a branded, mobile-optimized digital menu.
                </p>
                <p>
                  The system was designed for maximum readability under sunlight, organized categorically, and deployed on serverless architecture for instant access.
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
                    <p className="text-white/50 text-sm">Reviewed existing menus and observed how guests interacted at the pool venue.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">2.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Planning</h3>
                    <p className="text-white/50 text-sm">Categorized items for quick scanning on small mobile screens.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">3.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Development</h3>
                    <p className="text-white/50 text-sm">Built a highly responsive Next.js frontend ensuring sub-second load times.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">4.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Launch</h3>
                    <p className="text-white/50 text-sm">Generated and placed physical QR codes, linking directly to the live platform.</p>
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
                  'QR menu system',
                  'Mobile optimization',
                  'Responsive website',
                  'Inventory management hooks',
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
                  'Easier customer access',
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
            Stop relying on paper menus or expensive 3rd-party delivery apps. Let's build a custom digital menu system that you own completely.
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
