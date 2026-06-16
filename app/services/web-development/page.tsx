import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Code2, Layers, Zap, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Website Development Services Custom Business Websites',
  description:
    'Professional website development services. We build custom business websites with Next.js that are fast, responsive, and designed for conversion.',
  keywords: [
    'website development services',
    'custom website development',
    'business website development',
    'responsive website design',
    'Next.js development',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/services/web-development',
  },
  openGraph: {
    title: 'Website Development Services | Opsquill',
    description:
      'Custom website development for businesses. Responsive, fast, and SEO-ready websites built with Next.js.',
    type: 'website',
    url: 'https://opsquill.qzz.io/services/web-development',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Opsquill Web Development' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Development Services | Opsquill',
    description: 'Custom business website development with Next.js.',
    images: ['/images/og-image.png'],
  },
}

const features = [
  {
    icon: Code2,
    title: 'Next.js & React',
    text: 'Built on modern, production-grade frameworks with server-side rendering for maximum speed and SEO.',
  },
  {
    icon: Zap,
    title: 'Performance-First',
    text: 'Core Web Vitals optimized. Lazy loading, image optimization, and code splitting built-in from day one.',
  },
  {
    icon: Globe,
    title: 'SEO-Ready Architecture',
    text: 'Structured data, canonical URLs, sitemap, and Open Graph tags configured at the code level.',
  },
  {
    icon: Layers,
    title: 'Scalable & Maintainable',
    text: 'Clean component architecture that your team can extend without rewriting from scratch.',
  },
]

const deliverables = [
  'Custom UI/UX design aligned to your brand identity',
  'Mobile-first, fully responsive across all devices',
  'Conversion-optimized layouts with clear calls-to-action',
  'On-page SEO: meta tags, structured data, and canonical URLs',
  'Performance optimization: images, fonts, code splitting',
  'Contact forms, booking flows, or inquiry systems',
  'Vercel deployment with CI/CD pipeline',
  'Post-launch support and handover documentation',
]

const process = [
  { step: '01', title: 'Discovery Call', desc: 'We learn your business goals, target audience, and technical requirements.' },
  { step: '02', title: 'Design & Wireframes', desc: 'High-fidelity mockups aligned with your brand before a single line of code is written.' },
  { step: '03', title: 'Development', desc: 'Clean, production-ready Next.js code. Reviewed, tested, and performance-tuned.' },
  { step: '04', title: 'Launch & Handover', desc: 'Deployed to Vercel with full QA. You get the codebase, credentials, and documentation.' },
]

const caseStudies = [
  {
    title: 'Wildflow Jungle Retreat',
    category: 'Hospitality Website',
    result: 'Conversion-focused layout driving direct booking inquiries.',
    href: 'https://wildflowhomestay.com',
  },
  {
    title: 'Sparkle Nature Guide',
    category: 'Tourism & Travel Website',
    result: 'Trust-building UI with service showcases and inquiry flow.',
    href: 'https://sparklenatureguide.com',
  },
  {
    title: 'ScopeOS Business Platform',
    category: 'Business Operations Web App',
    result: 'Centralized operations dashboard with role-based access.',
    href: 'https://scopeos.vercel.app/',
  },
]

export default function WebDevelopmentPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/8 blur-[150px] animate-warm-pulse pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label justify-center mb-6">Web Development</p>
            <h1
              className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Custom websites that rank, convert, and scale
            </h1>
            <p className="text-white/50 text-lg max-w-prose mx-auto mb-10">
              We build production-grade websites with Next.js and React fast-loading, SEO-optimized, and designed to turn visitors into paying customers.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="hero-email-button px-8 py-3.5 text-sm no-underline inline-flex items-center gap-2"
                style={{ margin: 0 }}
              >
                Start Your Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/work"
                className="border border-white/20 text-white/80 px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/5 hover:text-white transition-all duration-300 flex items-center gap-3"
              >
                View Web Projects <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem → Solution */}
      <section className="py-16 md:py-20 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">The Problem</p>
              <h2 className="heading-serif text-3xl md:text-4xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                Most websites look fine but fail to generate leads
              </h2>
              <p className="text-white/50 text-sm leading-relaxed mb-4 max-w-prose">
                Template-built sites load slowly, rank poorly on Google, and fail to guide visitors toward a purchase or inquiry. You end up with a digital brochure instead of a lead-generation machine.
              </p>
              <p className="text-white/50 text-sm leading-relaxed max-w-prose">
                We fix this by designing every page around a single goal: converting your visitors into customers while building on Next.js so Google can crawl, index, and rank every page effectively.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((f) => {
                const Icon = f.icon
                return (
                  <div key={f.title} className="glass-card-hover p-5">
                    <div className="w-10 h-10 rounded-xl bg-[#c8a97e]/10 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-[#c8a97e]" />
                    </div>
                    <h3 className="font-bold text-white text-sm mb-1.5">{f.title}</h3>
                    <p className="text-white/40 text-[13px] leading-relaxed">{f.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16 md:py-20 border-t border-white/[0.06] section-warm-bg">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto">
            <p className="section-label mb-4">What You Get</p>
            <h2 className="heading-serif text-3xl md:text-4xl text-white mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
              Every web project includes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {deliverables.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="h-4 w-4 text-[#c8a97e] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-20 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="section-label mb-4">How It Works</p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-12" style={{ fontFamily: 'var(--font-playfair)' }}>
            From brief to live in weeks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p) => (
              <div key={p.step} className="glass-card-hover p-6">
                <span className="text-[#c8a97e] text-xs font-bold tracking-widest uppercase">{p.step}</span>
                <h3 className="text-white font-bold text-base mt-2 mb-2">{p.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-20 border-t border-white/[0.06] section-warm-bg">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <p className="section-label mb-4">Real Projects</p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
            Web development case studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {caseStudies.map((cs) => (
              <div key={cs.title} className="glass-card-hover p-6">
                <span className="text-[#c8a97e] text-[10px] font-bold uppercase tracking-widest">{cs.category}</span>
                <h3 className="text-white font-bold text-base mt-2 mb-2">{cs.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{cs.result}</p>
                {cs.href && (
                  <a
                    href={cs.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#c8a97e] text-xs font-semibold group"
                  >
                    View live site <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                )}
              </div>
            ))}
          </div>
          <Link href="/work" className="inline-flex items-center gap-2 text-[#c8a97e] text-sm font-semibold group">
            See all portfolio projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden cta-cinematic-bg">
        <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/5 blur-[180px] pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-serif text-4xl md:text-5xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Ready to build your website?
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-10 max-w-prose mx-auto">
              Tell us about your project and we&apos;ll reply within 24 hours with a custom plan and timeline. No commitment required.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 glass-button px-10 py-4 text-[#c8a97e] font-semibold text-sm hover:text-white"
              >
                Start a Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="border border-white/20 text-white/80 px-8 py-4 rounded-full font-medium text-sm hover:bg-white/5 transition-all duration-300"
              >
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
