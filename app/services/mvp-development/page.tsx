import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Rocket, Clock, Database, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'MVP Development Services Startup Software & Prototypes',
  description:
    'MVP development services for startups. We build SaaS MVPs, prototypes, and startup software in weeks using scalable technology.',
  keywords: [
    'MVP development services',
    'startup MVP development',
    'SaaS MVP development',
    'prototype development',
    'startup software development',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/services/mvp-development',
  },
  openGraph: {
    title: 'MVP Development Services | Opsquill',
    description:
      'Startup MVP development and prototype development services. Ship your SaaS MVP in weeks with Opsquill.',
    type: 'website',
    url: 'https://opsquill.qzz.io/services/mvp-development',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Opsquill MVP Development for Startups' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MVP Development Services | Opsquill',
    description: 'Startup MVP and prototype development services.',
    images: ['/images/og-image.png'],
  },
}

const features = [
  {
    icon: Rocket,
    title: 'Ship in Weeks',
    text: 'We skip unnecessary complexity. Every sprint is focused on getting you to a working, testable product as fast as possible.',
  },
  {
    icon: Clock,
    title: 'Lean & Focused',
    text: 'We help you prioritize the core features that matter for validation, so you don\'t waste budget on premature features.',
  },
  {
    icon: Database,
    title: 'Production-Ready Stack',
    text: 'Next.js, Node.js, and PostgreSQL a stack that scales from MVP to 100k users without a full rewrite.',
  },
  {
    icon: Shield,
    title: 'Auth & Security Built-in',
    text: 'User authentication, role-based access control, and secure API design included from the start.',
  },
]

const deliverables = [
  'Full-stack web application (Next.js + Node.js + PostgreSQL)',
  'User authentication with role-based access control',
  'Responsive, mobile-ready front-end UI',
  'REST API or tRPC backend architecture',
  'Admin dashboard for data management',
  'Database schema design and migrations',
  'Vercel + Railway/Supabase production deployment',
  'Codebase handover with documentation',
]

const process = [
  { step: '01', title: 'Scope & Priorities', desc: 'We map out your core user flows and define what\'s essential for your MVP vs. what comes later.' },
  { step: '02', title: 'Architecture Design', desc: 'Database schema, API structure, and component design planned before development starts.' },
  { step: '03', title: 'Sprint-Based Build', desc: 'Weekly sprints with working demos. You test, give feedback, and we iterate no black-box development.' },
  { step: '04', title: 'Deploy & Launch', desc: 'Production deployment with monitoring, logging, and full handover. Ready for real users.' },
]

const caseStudies = [
  {
    title: 'ScopeOS Business Platform',
    category: 'Business Operations MVP',
    result: 'Centralized dashboard with modular architecture, role-based permissions, and operational data management.',
    href: 'https://scopeos.vercel.app/',
  },
  {
    title: 'Workforce Management System',
    category: 'HR & Payroll MVP',
    result: 'Employee management, attendance tracking, task assignment, and payroll reporting in one platform.',
    href: 'https://pms-i63cb20c4-aaryan-karkis-projects.vercel.app/auth/login',
  },
  {
    title: 'Education & Mentor Platform',
    category: 'EdTech MVP',
    result: 'Mentor-led learning platform with course management, progress tracking, and assignment workflows.',
    href: 'https://frysta.vercel.app/',
  },
]

export default function MVPDevelopmentPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/8 blur-[150px] animate-warm-pulse pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label justify-center mb-6">MVP Development</p>
            <h1
              className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              From idea to working product in weeks
            </h1>
            <p className="text-white/50 text-lg max-w-prose mx-auto mb-10">
              We build lean, production-ready MVPs for early-stage startups and founders. Full-stack, scalable, and engineered to attract users and investors fast.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="hero-email-button px-8 py-3.5 text-sm no-underline inline-flex items-center gap-2"
                style={{ margin: 0 }}
              >
                Start Your MVP <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/work"
                className="border border-white/20 text-white/80 px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/5 hover:text-white transition-all duration-300 flex items-center gap-3"
              >
                See MVP Examples <ArrowRight className="w-4 h-4" />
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
                Most startups spend 6 months building the wrong thing
              </h2>
              <p className="text-white/50 text-sm leading-relaxed mb-4 max-w-prose">
                Over-engineered MVPs with too many features, agencies that disappear after kick-off, and codebases you can&apos;t maintain these are the silent killers of early-stage startups.
              </p>
              <p className="text-white/50 text-sm leading-relaxed max-w-prose">
                We take a different approach: identify the single core loop of your product, build it to production quality, and get it in front of real users fast. Then iterate based on actual feedback, not assumptions.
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
              Everything included in every MVP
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
          <p className="section-label mb-4">Our Process</p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-12" style={{ fontFamily: 'var(--font-playfair)' }}>
            How we build your MVP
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
          <p className="section-label mb-4">Real MVPs We&apos;ve Built</p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
            Startup MVPs in production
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
                    View live project <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                )}
              </div>
            ))}
          </div>
          <Link href="/work" className="inline-flex items-center gap-2 text-[#c8a97e] text-sm font-semibold group">
            See full portfolio <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden cta-cinematic-bg">
        <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/5 blur-[180px] pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-serif text-4xl md:text-5xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Ready to build your MVP?
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-10 max-w-prose mx-auto">
              Tell us about your idea. We&apos;ll scope the MVP, give you a timeline and quote within 24 hours, and start building within the week.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 glass-button px-10 py-4 text-[#c8a97e] font-semibold text-sm hover:text-white"
              >
                Start Your MVP <ArrowRight className="w-4 h-4" />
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
