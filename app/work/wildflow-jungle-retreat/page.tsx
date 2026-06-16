import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Wildflow Jungle Retreat Hospitality Website Development',
  description:
    'Case study: Hospitality website development for Wildflow Jungle Retreat. See how we built a conversion-focused hotel website design that drives direct bookings.',
  keywords: [
    'hospitality website development',
    'hotel website design',
    'resort website development',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/work/wildflow-jungle-retreat',
  },
  openGraph: {
    title: 'Wildflow Jungle Retreat | Hospitality Website Development',
    description:
      'Case study: Hospitality website development for Wildflow Jungle Retreat. Custom resort website development built for conversion.',
    type: 'article',
    url: 'https://opsquill.qzz.io/work/wildflow-jungle-retreat',
    images: [{ url: '/images/img1.png', width: 1200, height: 630, alt: 'Wildflow Jungle Retreat Website' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wildflow Jungle Retreat | Hospitality Website Development',
    description: 'Case study: Hospitality website development for Wildflow Jungle Retreat.',
    images: ['/images/img1.png'],
  },
}

export default function WildflowCaseStudy() {
  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24">
      {/* HERO SECTION */}
      <section className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label justify-center mb-6">Website Case Study</p>
          <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            Wildflow Jungle Retreat
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            A premium hospitality website with clean UI, responsive design, and a conversion-focused layout built to drive direct bookings.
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
            src="/images/img1.png" 
            alt="Wildflow Jungle Retreat Interface"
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
                  Wildflow Jungle Retreat needed a digital presence that matched their premium, real-world hospitality experience. 
                  An outdated website meant they suffered from low online visibility and prospective guests struggled to understand the true value of the resort.
                </p>
                <p>
                  Furthermore, a lack of a clear booking flow caused friction, forcing guests into a manual operations loop rather than a seamless digital reservation.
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
                  We designed and developed a high-end, immersive <Link href="/services/web-development" className="text-[#c8a97e] hover:underline">hospitality website</Link> focused on visual storytelling and immediate conversion. 
                </p>
                <p>
                  By prioritizing a mobile-first user experience, we ensured that guests browsing on their phones could explore rooms, view amenities, and enter the booking flow without hesitation.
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
                    <p className="text-white/50 text-sm">Understood the resort's brand positioning and guest demographics.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">2.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Planning</h3>
                    <p className="text-white/50 text-sm">Mapped out the user journey from landing page to booking confirmation.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">3.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Development</h3>
                    <p className="text-white/50 text-sm">Built a fast, SEO-ready architecture using Next.js.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c8a97e] font-bold mt-1">4.</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Launch</h3>
                    <p className="text-white/50 text-sm">Deployed to Vercel with comprehensive mobile testing.</p>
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
                  'Conversion-focused layout',
                  'Booking flow integration',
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
                  'Stronger online presence',
                  'Easier customer access',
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
            We build high-performance websites for hospitality brands that want to increase direct bookings and elevate their brand. Let's discuss your goals.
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
