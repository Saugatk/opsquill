'use client'

import type { Project } from '@/lib/projects'

interface WorkCardProps {
  project: Project
  onClick: () => void
}

export function WorkCard({ project, onClick }: WorkCardProps) {
  return (
    <button
      onClick={onClick}
      className="glass-card-hover overflow-hidden block w-full text-left focus:outline-none focus:ring-2 focus:ring-[#c8a97e]/40 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
      aria-label={`View details for ${project.title}`}
    >
      {/* Image */}
      <div className="w-full aspect-[16/10] relative overflow-hidden">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : project.image ? (
          <div className={`w-full h-full ${project.image}`} />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#c8a97e]/60 to-[#d4b896]/40 flex items-center justify-center">
            <span className="text-4xl font-bold text-white/30">{project.initials}</span>
          </div>
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#c8a97e]/0 group-hover:bg-[#c8a97e]/10 transition-colors duration-300 flex items-center justify-center">
          <span className="text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            View Details
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
            project.category === 'Live'
              ? 'bg-[#c8a97e]/10 text-[#c8a97e]'
              : 'bg-[#d4b896]/10 text-[#d4b896]'
          }`}>
            {project.category}
          </span>
        </div>
        <h3 className="font-bold text-white text-lg mb-1.5 group-hover:text-[#c8a97e] transition-colors">
          {project.title}
        </h3>
        <p className="text-white/40 text-[13px] leading-relaxed line-clamp-2">
          {project.summary}
        </p>
        {project.tech && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.tech.slice(0, 3).map((t, i) => (
              <span key={i} className="text-[10px] text-white/30 bg-white/[0.04] px-2 py-0.5 rounded">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  )
}
