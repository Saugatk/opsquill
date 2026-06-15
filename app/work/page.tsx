'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { WorkCard } from '@/components/work-card'
import { ProjectModal } from '@/components/project-modal'
import { liveProjects, internalProjects, type Project } from '@/lib/projects'

export default function WorkPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const openProject = (project: Project) => {
    setSelectedProject(project)
    setModalOpen(true)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/8 blur-[150px] animate-warm-pulse pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label justify-center mb-6">
              Portfolio
            </p>
            <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Selected work
            </h1>
            <p className="text-white/50 text-lg max-w-prose mx-auto">
              A few public examples of what we&apos;ve built. Click any card to see project details.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Live Projects */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="section-label mb-4">
            Live Projects
          </p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
            Shipped &amp; running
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
        </div>
      </section>

      {/* Internal Systems */}
      <section className="py-12 md:py-16 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="section-label mb-4">
            Internal Systems
          </p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
            More systems we&apos;ve built
          </h2>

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

      {/* CTA Section */}
      <section className="py-16 md:py-20 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            Building something similar?
          </h2>
          <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto">
            Let&apos;s discuss your project. Start with Sprint 0 to lock scope and get moving fast.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 glass-button px-8 py-3.5 text-[#c8a97e] font-semibold text-sm hover:text-white"
          >
            Start Sprint 0 <ArrowRight className="w-4 h-4" />
          </Link>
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
