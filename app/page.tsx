'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Crosshair, Shield, Zap, Wrench } from 'lucide-react'
import { ProjectModal } from '@/components/project-modal'
import { WorkCard } from '@/components/work-card'
import { TeamCard } from '@/components/team-card'
import { liveProjects, internalProjects, type Project } from '@/lib/projects'

const teamMembers = [
  {
    name: 'Yanki Ghising',
    role: 'CEO (Operations & Client Success)',
    bio: 'Drives client relationships, project timelines, and operational efficiency across all engagements.',
    imageUrl: 'https://placehold.co/200x200/0B1220/FFFFFF?text=YG',
    socials: { linkedin: '#', instagram: '#', whatsapp: '#', phone: '#' }, // Update with real links
  },
  {
    name: 'Saugat Karki',
    role: 'Technical Founder (Head of Engineering)',
    bio: 'Technical Founder | Expertise in React/Node Architecture, Product Strategy, and Engineering Leadership.',
    imageUrl: 'https://placehold.co/200x200/0B1220/FFFFFF?text=SK',
    socials: { linkedin: '#', instagram: '#', whatsapp: '#', phone: '#' }, // Update with real links
  },
  {
    name: 'Manish Phuyal',
    role: 'Content & Social (Video/Brand)',
    bio: 'Crafts brand narratives and video content that communicate product value clearly.',
    imageUrl: 'https://placehold.co/200x200/0B1220/FFFFFF?text=MP',
    socials: { linkedin: '#', instagram: '#', whatsapp: '#', phone: '#' }, // Update with real links
  },
  {
    name: 'Biswash Pandey',
    role: 'Marketing & Growth',
    bio: 'Executes growth strategies and market positioning for client and studio projects.',
    imageUrl: 'https://placehold.co/200x200/0B1220/FFFFFF?text=BP',
    socials: { linkedin: '#', instagram: '#', whatsapp: '#', phone: '#' }, // Update with real links
  },
]

const whyUsItems = [
  {
    icon: Crosshair,
    title: 'Clarity First',
    text: 'Sprint 0 locks scope to prevent delivery drift. No ambiguity, no surprises.',
    gradient: 'from-blue-500 to-indigo-600',
    ring: 'ring-blue-500/20',
  },
  {
    icon: Shield,
    title: 'Founder-Led Engineering',
    text: 'Architecture, quality, and technical direction are never delegated to juniors.',
    gradient: 'from-blue-400 to-blue-600',
    ring: 'ring-blue-500/20',
  },
  {
    icon: Zap,
    title: 'Fast Delivery Rhythm',
    text: 'Weekly demos and structured updates ensure continuous, visible progress.',
    gradient: 'from-cyan-400 to-blue-600',
    ring: 'ring-cyan-500/20',
  },
  {
    icon: Wrench,
    title: 'Built for Startups',
    text: 'Practical UX, rapid iteration, and real-world trade-offs optimized for speed.',
    gradient: 'from-sky-400 to-blue-600',
    ring: 'ring-sky-500/20',
  },
]

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const openProject = (project: Project) => {
    setSelectedProject(project)
    setModalOpen(true)
  }

  return (
    <div className="overflow-hidden">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16">
        {/* Bokeh / Glow Effects */}
        <div className="absolute top-[5%] left-[10%] w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[150px] animate-pulse-glow pointer-events-none" />
        <div className="absolute top-[25%] right-[5%] w-[400px] h-[400px] rounded-full bg-blue-500/15 blur-[130px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-[15%] left-[45%] w-[300px] h-[300px] rounded-full bg-cyan-400/8 blur-[100px] pointer-events-none" />

        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl lg:text-[5.2rem] font-bold leading-[1.06] mb-8 tracking-tight">
                Ship your MVP<br />
                in 4 weeks—<br />
                without chaos.
              </h1>
              <p className="text-white/40 max-w-prose mb-10 text-[13px] leading-relaxed">
                Opsquill is a product-focused software studio building React/Node
                web apps for startups. We run a structured process from scope lock →
                design → build → launch, then support continuous iteration on a
                monthly engagement.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="bg-blue-500 text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-blue-600 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
                >
                  Start Sprint 0
                </Link>
                <Link
                  href="/work"
                  className="border border-white/20 text-white px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/5 transition-all duration-300 flex items-center gap-3"
                >
                  View our work <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right - Hero Visual */}
            <div className="relative flex justify-center lg:justify-end">
              {/* Rotating circular text badge */}
              <div className="absolute -top-2 right-4 lg:right-8 w-[110px] h-[110px] z-20">
                <div className="animate-spin-slow w-full h-full">
                  <svg viewBox="0 0 120 120" className="w-full h-full">
                    <defs>
                      <path id="circlePath" d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" fill="none" />
                    </defs>
                    <text fill="white" fontSize="9" fontWeight="500" letterSpacing="3">
                      <textPath href="#circlePath">
                        BUILD • SHIP • OPERATE • ITERATE •{' '}
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 text-[#0B1220]" />
                  </div>
                </div>
              </div>

              {/* Decorative blue dots */}
              <div className="absolute top-20 right-10 w-5 h-5 rounded-full bg-blue-400 animate-float z-10" />
              <div className="absolute bottom-36 -left-4 w-8 h-8 rounded-full bg-blue-500/60 animate-float-delayed z-10" />
              <div className="absolute top-[55%] -left-12 w-3 h-3 rounded-full bg-cyan-400/50 animate-float z-10" style={{ animationDelay: '3s' }} />

              {/* Hero Image */}
              <div className="relative w-full max-w-[460px]">
                <div className="w-full aspect-[4/5] rounded-3xl img-hero" />
                <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B1220] to-transparent rounded-b-3xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TRUST LINE SECTION ==================== */}
      <section className="py-5 border-t border-b border-white/[0.07]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-center">
            <p className="text-[13px] text-white/40">
              <span className="text-white/60 font-medium">Markets:</span> North America, Europe, UAE &amp; Kuwait
            </p>
            <div className="w-px h-6 bg-white/10 hidden md:block" />
            <p className="text-[13px] text-white/40">
              <span className="text-white/60 font-medium">Payments:</span> Payoneer / Bank Transfer
            </p>
          </div>
        </div>
      </section>

      {/* ==================== WHAT WE DO SECTION ==================== */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image Gallery */}
            <div className="grid grid-cols-3 gap-3">
              <div className="pt-6">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] img-art-1" />
              </div>
              <div>
                <div className="rounded-2xl overflow-hidden aspect-[3/4] img-art-2" />
              </div>
              <div className="pt-3">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] img-art-3" />
              </div>
            </div>

            {/* Right - Content */}
            <div>
              <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
                What We Do
              </p>
              <h2 className="text-4xl md:text-[3.2rem] font-bold leading-[1.1] mb-8">
                Full-stack<br />
                product<br />
                execution.
              </h2>

              <div className="space-y-4">
                {[
                  {
                    title: 'MVP Builds (4 weeks)',
                    text: 'Launch a clean, usable MVP with strong foundations—designed, built, tested, and deployed.',
                  },
                  {
                    title: 'Monthly Product Iteration',
                    text: 'Continuous feature delivery, improvements, and maintenance for startups with an active roadmap.',
                  },
                  {
                    title: 'Internal Systems & Dashboards',
                    text: 'Admin panels, workflow tools, and business systems that replace spreadsheets and manual operations.',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-[#131c2e] rounded-2xl p-5 border border-white/[0.05] hover:border-blue-500/20 transition-all duration-300 card-hover">
                    <h3 className="font-bold text-white text-sm mb-1.5">{item.title}</h3>
                    <p className="text-white/40 text-[13px] leading-relaxed max-w-prose">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHY OPSQUILL SECTION ==================== */}
      <section className="py-16 md:py-20 relative">
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-[#0B1220] via-[#091018] to-[#0B1220] pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left - Content */}
            <div>
              <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
                Why Us
              </p>
              <h2 className="text-4xl md:text-[3.2rem] font-bold leading-[1.1] mb-6">
                Why teams<br />
                choose<br />
                Opsquill.
              </h2>
              <p className="text-white/40 text-[13px] leading-relaxed max-w-prose">
                We combine speed with structure so your product ships on time and keeps improving.
              </p>
            </div>

            {/* Right - Bullet Cards (Icons replacing emojis) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {whyUsItems.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="bg-[#131c2e] rounded-2xl p-5 border border-white/[0.06] hover:border-blue-500/20 transition-all duration-300 group card-hover">
                    <div className="flex flex-col items-center text-center mb-4">
                      <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${item.gradient} mb-2.5 flex items-center justify-center ring-2 ${item.ring}`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-bold text-white text-sm">{item.title}</h3>
                    </div>
                    <p className="text-white/40 text-[12px] leading-relaxed text-center">{item.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS SECTION ==================== */}
      <section className="py-12 border-t border-b border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4 text-center">
            Process
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { step: '01', icon: '◆', name: 'Sprint 0 (3–5 days)', sub: 'Scope lock + UX flow + delivery plan' },
              { step: '02', icon: '⬡', name: 'Design', sub: 'UI screens in Figma (fast, practical)' },
              { step: '03', icon: '◈', name: 'Build (4 weeks)', sub: 'React/Node development with weekly demos' },
              { step: '04', icon: '◎', name: 'Launch + Iterate', sub: 'Monthly support & roadmap execution' },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-start gap-3 text-white/40 hover:text-white/70 transition-colors p-4 rounded-xl hover:bg-white/[0.02]"
              >
                <span className="text-lg text-blue-400 mt-0.5">{item.icon}</span>
                <div className="flex flex-col leading-tight">
                  <span className="text-[9px] uppercase tracking-wider text-white/30">{item.step}</span>
                  <span className="text-xs font-bold tracking-wider text-white/70">{item.name}</span>
                  <span className="text-[11px] text-white/30 mt-0.5">{item.sub}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/process-pricing"
              className="inline-flex items-center gap-3 text-white text-sm font-semibold group"
            >
              See Process &amp; Pricing{' '}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== FEATURED WORK SECTION ==================== */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
            Featured Work
          </p>
          <h2 className="text-4xl md:text-[3.2rem] font-bold leading-[1.1] mb-12">
            Selected projects.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {liveProjects.map((project) => (
              <WorkCard
                key={project.id}
                project={project}
                onClick={() => openProject(project)}
              />
            ))}
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-3 text-white text-sm font-semibold group"
          >
            View all work{' '}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ==================== MORE SYSTEMS SECTION ==================== */}
      <section className="py-14 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">More systems we&apos;ve built</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internalProjects.map((project) => (
              <WorkCard
                key={project.id}
                project={project}
                onClick={() => openProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TEAM SECTION ==================== */}
      <section className="py-16 md:py-20 relative">
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-[#0B1220] via-[#091018] to-[#0B1220] pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4 text-center">
            Team
          </p>
          <h2 className="text-4xl md:text-[3.2rem] font-bold leading-[1.1] mb-12 text-center">
            The Opsquill team
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {teamMembers.map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>
          <p className="text-white/30 text-xs text-center">Small team. Senior execution. Clear communication.</p>
        </div>
      </section>

      {/* ==================== FINAL CTA SECTION ==================== */}
      <section className="py-20 md:py-24">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.12] mb-6">
              Want speed without<br />
              sacrificing structure?
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-10 max-w-prose mx-auto">
              Start with Sprint 0. In 3–5 days you&apos;ll have a locked scope, clear plan, and UI direction—then we execute fast.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-blue-500 text-white px-10 py-4 rounded-full font-semibold text-sm hover:bg-blue-600 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
            >
              Start Sprint 0 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  )
}
