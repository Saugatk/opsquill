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
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[150px] animate-pulse-glow pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl">
            <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
              Portfolio
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-[1.1]">
              Selected work
            </h1>
            <p className="text-white/50 text-lg max-w-prose">
              A few public examples of what we&apos;ve built. Click any card to see project details.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Live Projects */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
            Live Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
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

      {/* Internal Systems — now using WorkCard for visual consistency */}
      <section className="py-12 md:py-16 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
            Internal Systems
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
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
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Building something similar?
          </h2>
          <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto">
            Let&apos;s discuss your project. Start with Sprint 0 to lock scope and get moving fast.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-blue-500 text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-blue-600 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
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
