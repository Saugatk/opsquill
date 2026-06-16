'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { WorkCard } from '@/components/work-card'
import { ProjectModal } from '@/components/project-modal'
import { ModelViewerCard } from '@/components/ModelViewerCard'
import { liveProjects, internalProjects, type Project } from '@/lib/projects'

export default function WorkPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const openProject = (project: Project) => {
    setSelectedProject(project)
    setModalOpen(true)
  }

  // Combine all projects into one pool
  const allProjects = [...liveProjects, ...internalProjects]

  // STRICT FILTERING: Only projects with these exact categories will enter these sections
  const websiteProjects = allProjects.filter(p => p.category === 'Website')
  const threeDProjects = allProjects.filter(p => p.category === '3D Walkthrough')
  const arProjects = allProjects.filter(p => p.category === 'AR')
  
  // EVERYTHING ELSE (including 'Software') goes here
  const otherProjects = allProjects.filter(p => 
    p.category !== 'Website' && 
    p.category !== '3D Walkthrough' && 
    p.category !== 'AR'
  )

  return (
    <div>
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/8 blur-[150px] animate-warm-pulse pointer-events-none" />
        
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label justify-center mb-6">
              Portfolio
            </p>
            <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Selected work & case studies
            </h1>
            <p className="text-white/50 text-lg max-w-prose mx-auto mb-6">
              Custom websites, MVPs, restaurant QR menus, 3D walkthroughs, and AR experiences built for real businesses.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[#c8a97e] text-sm font-semibold group"
            >
              Explore our services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== CATEGORY: WEBSITES ==================== */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="section-label mb-4">
            Digital Presence
          </p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
            Engaging Websites
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {websiteProjects.map((project) => (
              <WorkCard
                key={project.id}
                project={project}
                onClick={() => openProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CATEGORY: 3D WALKTHROUGHS ==================== */}
      <section className="py-12 md:py-16 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="section-label mb-4">
            Immersive Spaces
          </p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
            3D Walkthroughs
          </h2>
          <p className="text-white/40 text-[15px] mb-10 max-w-2xl">
            Explore our immersive 3D environments drag to rotate, pinch to zoom, and experience every detail of the space in real time.
          </p>

          {/* ── Live 3D model viewers ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <ModelViewerCard
              title="Newa Lahana"
              modelSrc="/models/model1.glb"
              subtitle="Full interior walkthrough"
              badge="3D Live"
            />
            <ModelViewerCard
              title="The Doors Family"
              modelSrc="/models/model2.glb"
              subtitle="Full interior walkthrough"
              badge="3D Live"
            />
          </div>

          {/* ── Project cards from data (if any) ── */}
          {threeDProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
              {threeDProjects.map((project) => (
                <WorkCard
                  key={project.id}
                  project={project}
                  onClick={() => openProject(project)}
                />
              ))}
            </div>
          )}

          {threeDProjects.length === 0 && <div className="mb-8" />}
        </div>
      </section>

      {/* ==================== CATEGORY: AR EXPERIENCES ==================== */}
      <section className="py-12 md:py-16 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="section-label mb-4">
            Augmented Reality
          </p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
            AR Product Views
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {arProjects.map((project) => (
              <WorkCard
                key={project.id}
                project={project}
                onClick={() => openProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CATEGORY: MORE WORK (SOFTWARE GOES HERE) ==================== */}
      <section className="py-12 md:py-16 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="section-label mb-4">
            More Work
          </p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
            Selected Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {otherProjects.map((project) => (
              <WorkCard
                key={project.id}
                project={project}
                onClick={() => openProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA SECTION ==================== */}
      <section className="py-16 md:py-20 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            Ready to start your next project?
          </h2>
          <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto">
            Whether it&apos;s a custom website, a startup MVP, a restaurant QR menu, or a 3D walkthrough let&apos;s build something that drives real results.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 glass-button px-8 py-3.5 text-[#c8a97e] font-semibold text-sm hover:text-white"
            >
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="border border-white/20 text-white/80 px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/5 transition-all duration-300"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== MODAL ==================== */}
      <ProjectModal
        project={selectedProject}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  )
}