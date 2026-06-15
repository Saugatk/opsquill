'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Target, Cpu, TrendingUp, CheckCircle } from 'lucide-react'
import { ProjectModal } from '@/components/project-modal'
import { WorkCard } from '@/components/work-card'
import { TeamCard } from '@/components/team-card'
import { liveProjects, type Project } from '@/lib/projects'

const teamMembers = [
  {
    name: 'Yanki Ghising',
    role: 'Founder (Operations & Client Success)',
    bio: 'Drives client relationships, project timelines, and operational efficiency across all engagements.',
    imageUrl: 'https://placehold.co/200x200/0B1220/FFFFFF?text=YG',
    socials: { linkedin: '#', instagram: '#', whatsapp: '#', phone: '#' },
  },
  {
    name: 'Saugat Karki',
    role: 'Technical Founder',
    bio: 'Technical Founder | Expertise in Immersive Web Technologies, 3D Architecture, and Technical Direction.',
    imageUrl: 'https://placehold.co/200x200/0B1220/FFFFFF?text=SK',
    socials: { linkedin: '#', instagram: '#', whatsapp: '#', phone: '#' },
  },
  {
    name: 'Anish Basnet',
    role: 'Content & Social (Video/Brand)',
    bio: 'Crafts brand narratives and video content that communicate product value clearly.',
    imageUrl: 'https://placehold.co/200x200/0B1220/FFFFFF?text=AB',
    socials: { linkedin: '#', instagram: '#', whatsapp: '#', phone: '#' },
  },
  {
    name: 'Biswash Pandey',
    role: 'Business & Growth',
    bio: 'Executes growth strategies and drives business development.',
    imageUrl: 'https://placehold.co/200x200/0B1220/FFFFFF?text=BP',
    socials: { linkedin: '#', instagram: '#', whatsapp: '#', phone: '#' },
  },
]

const whyUsItems = [
  {
    icon: Target,
    title: 'Focused Expertise',
    text: 'Specialized in the intersection of high end web design and 3D immersive technology.',
  },
  {
    icon: Cpu,
    title: 'Modern 3D Tech',
    text: 'Utilizing Gaussian Splatting, SuperSplat, and AR to create cutting edge digital experiences.',
  },
  {
    icon: TrendingUp,
    title: 'Real Business Impact',
    text: 'Designed to increase bookings, sales, and customer engagement through superior visualization.',
  },
  {
    icon: CheckCircle,
    title: 'Clean Execution',
    text: 'Premium delivery with a focus on performance, responsiveness, and clear communication.',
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
      {/* ==================== HERO SECTION — Train Window Frame ==================== */}
      <section className="train-window-hero">
        {/* Background Video — the "landscape outside the window" */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="video-bg"
        >
          <source src="/images/peace.mp4" type="video/mp4" />
        </video>
        {/* Subtle tint so text is readable */}
        <div className="video-tint" />
        {/* Train Window Frame Elements */}
        <div className="train-window-frame">
          <div className="train-frame-top" />
          <div className="train-frame-bottom" />
          <div className="train-frame-left" />
          <div className="train-frame-right" />
          <div className="train-window-border" />
          <div className="train-seat-left" />
          <div className="train-seat-right" />
        </div>
        {/* Hero Content — Centered on top of the window view */}
        <div className="hero-content">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            {/* Badge */}
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
              <div className="glass-nav-pill px-5 py-2 mb-8 inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#c8a97e] animate-warm-pulse" />
                <span className="text-white/70 text-xs font-medium tracking-wide">Immersive Web & 3D Studio</span>
              </div>
            </div>
            {/* Main Heading */}
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
              <h1
                className="heading-serif text-5xl md:text-6xl lg:text-[5.5rem] text-white mb-8"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Immersive Web &<br />
                3D Experiences
              </h1>
            </div>
            {/* Subtitle */}
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
              <p className="text-white/60 max-w-xl mb-10 text-sm md:text-base leading-relaxed text-center">
                We create engaging websites, interactive 3D walkthroughs, and AR product views that help customers explore spaces and products before they visit or buy.
              </p>
            </div>
            {/* CTA Buttons */}
            <div className="animate-fade-in-up opacity-0 flex flex-wrap justify-center gap-4" style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}>
              <Link
                href="/contact"
                className="hero-email-button px-8 py-3.5 text-sm no-underline inline-flex items-center gap-2"
                style={{ margin: 0 }}
              >
                Start a Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/work"
                className="border border-white/20 text-white/80 px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/5 hover:text-white transition-all duration-300 flex items-center gap-3"
              >
                View Work <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== STATS BAR SECTION ==================== */}
      <section className="py-10 relative">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="glass-card px-8 py-6">
            <div className="flex flex-wrap items-center justify-between gap-8">
              {/* Stats */}
              <div className="flex flex-wrap items-center gap-8 md:gap-14">
                {[
                  { label: 'Projects', value: '15+' },
                  { label: 'Clients', value: '5+' },
                  { label: 'Team', value: '5' },
                ].map((stat, idx) => (
                  <div key={stat.label} className="flex items-center gap-3">
                    {idx > 0 && <div className="w-px h-12 bg-white/10 hidden md:block" />}
                    <div>
                      <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                      <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Right - Info Card */}
              <div className="flex items-center gap-4 glass-card px-5 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#c8a97e]/15 flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-[#c8a97e]" />
                  </div>
                  <span className="text-sm font-semibold text-white">Web/ 3D/ AR</span>
                </div>
                <div className="flex -space-x-2">
                  {teamMembers.slice(0, 4).map((m, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] overflow-hidden">
                      <img src={m.imageUrl} alt={m.name} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Warm gradient divider ===== */}
      <div className="section-divider max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16" />

      {/* ==================== WHAT WE DO SECTION ==================== */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left - Content */}
            <div>
              <p className="section-label mb-4">
                What We Do
              </p>
              <h2 className="heading-serif text-4xl md:text-[3.2rem] text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                Websites. 3D Walkthroughs.<br />
                AR Views.
              </h2>
              <p className="text-white/40 text-[13px] leading-relaxed max-w-prose mb-8">
                We blend high impact aesthetics with immersive technology to create digital spaces that captivate and convert. From premium brand sites to interactive 3D walkthroughs.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-[#c8a97e] text-sm font-semibold group"
              >
                Explore Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            {/* Right - Service Cards */}
            <div className="space-y-4">
              {[
                {
                  title: 'Engaging Websites',
                  text: 'Modern, responsive, visually strong websites for hotels, resorts, restaurants, and experience based brands.',
                },
                {
                  title: '3D Walkthroughs',
                  text: 'Interactive walkthroughs and room views using Gaussian Splatting, SuperSplat, and mesh based experiences.',
                },
                {
                  title: 'AR Food & Product Views',
                  text: 'AR ready models allowing customers to visualize products or menu items in their own real world space.',
                },
              ].map((item) => (
                <div key={item.title} className="glass-card-hover p-5">
                  <h3 className="font-bold text-white text-sm mb-1.5">{item.title}</h3>
                  <p className="text-white/40 text-[13px] leading-relaxed max-w-prose">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Warm gradient divider ===== */}
      <div className="section-divider max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16" />

      {/* ==================== WHY OPSQUILL SECTION ==================== */}
      <section className="py-16 md:py-24 relative section-warm-bg">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16 items-start">
            {/* Left - Content */}
            <div>
              <p className="section-label mb-4">
                Why Us
              </p>
              <h2 className="heading-serif text-4xl md:text-[3.2rem] text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                Why brands<br />
                trust<br />
                Opsquill.
              </h2>
              <p className="text-white/40 text-[13px] leading-relaxed max-w-prose">
                We combine artistic vision with technical precision to deliver immersive experiences that drive real business growth.
              </p>
            </div>
            {/* Right - Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {whyUsItems.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="glass-card-hover p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#c8a97e] to-[#d4b896] mx-auto mb-4 flex items-center justify-center ring-2 ring-[#c8a97e]/20">
                      <Icon className="w-7 h-7 text-[#0a0a0a]" />
                    </div>
                    <h3 className="font-bold text-white text-sm mb-2">{item.title}</h3>
                    <p className="text-white/40 text-[12px] leading-relaxed">{item.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Warm gradient divider ===== */}
      <div className="section-divider max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16" />

      {/* ==================== FEATURED WORK SECTION ==================== */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="section-label mb-4">
            Featured Work
          </p>
          <h2 className="heading-serif text-4xl md:text-[3.2rem] text-white mb-12" style={{ fontFamily: 'var(--font-playfair)' }}>
            Selected experiences.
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
            className="inline-flex items-center gap-3 text-[#c8a97e] text-sm font-semibold group"
          >
            View all work{' '}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ===== Warm gradient divider ===== */}
      <div className="section-divider max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16" />

      {/* ==================== PROCESS BAR SECTION ==================== */}
      <section className="py-14">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 lg:gap-20">
            {[
              { step: '01', icon: '◆', name: 'Discovery', sub: 'Understand the business, space, product, and user goal.' },
              { step: '02', icon: '⬡', name: 'Capture / Modeling', sub: 'Scan the space or create optimized 3D/AR-ready models.' },
              { step: '03', icon: '◈', name: 'Build & Optimize', sub: 'Build the website or interactive 3D experience with performance optimization.' },
              { step: '04', icon: '◎', name: 'Launch', sub: 'Test across devices and deploy the final experience.' },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 text-white/50 hover:text-white/80 transition-colors group"
              >
                <span className="text-xl text-[#c8a97e] group-hover:scale-110 transition-transform">{item.icon}</span>
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] uppercase tracking-wider text-white/30">{item.step}</span>
                  <span className="text-xs font-bold tracking-wider text-white/70">{item.name}</span>
                  <span className="text-[11px] text-white/30 mt-0.5">{item.sub}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/process-pricing"
              className="inline-flex items-center gap-3 text-[#c8a97e] text-sm font-semibold group"
            >
              See Our Process{' '}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Warm gradient divider ===== */}
      <div className="section-divider max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16" />

      {/* ==================== TEAM SECTION ==================== */}
      <section className="py-16 md:py-20 relative section-warm-bg">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <p className="section-label mb-4 justify-center text-center">
            Team
          </p>
          <h2 className="heading-serif text-4xl md:text-[3.2rem] text-white mb-12 text-center" style={{ fontFamily: 'var(--font-playfair)' }}>
            The Opsquill team
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {teamMembers.map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>
          <p className="text-white/30 text-xs text-center">Small team. Senior execution. Immersive vision.</p>
        </div>
      </section>

      {/* ==================== FINAL CTA SECTION ==================== */}
      <section className="py-20 md:py-28 relative overflow-hidden cta-cinematic-bg">
        {/* Subtle warm glow */}
        <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/5 blur-[180px] pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-serif text-4xl md:text-5xl lg:text-[3.5rem] text-white mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
              Ready to make your space<br />
              or product interactive?
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-10 max-w-prose mx-auto">
              Let’s build a modern website, 3D walkthrough, or AR experience for your business that captivates your audience and drives conversions.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 glass-button px-10 py-4 text-[#c8a97e] font-semibold text-sm hover:text-white"
            >
              Start a Project <ArrowRight className="w-4 h-4" />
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