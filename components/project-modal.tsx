'use client'

import Link from 'next/link'

import { ExternalLink, FileText } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import type { Project } from '@/lib/projects'

interface ProjectModalProps {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProjectModal({ project, open, onOpenChange }: ProjectModalProps) {
  if (!project) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto bg-[#131c2e] border-white/10">
        {/* Project Image */}
        {project.imageUrl && (
          <div className="w-full aspect-[16/10] rounded-lg overflow-hidden mb-2">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <DialogHeader>
          <div className="flex items-center gap-3 mb-1">
            <span className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
              project.category === 'Live'
                ? 'bg-blue-500/10 text-blue-400'
                : 'bg-cyan-500/10 text-cyan-400'
            }`}>
              {project.category === 'Live' ? '● Live Project' : '● Internal System'}
            </span>
          </div>
          <DialogTitle className="text-xl font-bold text-white">
            {project.title}
          </DialogTitle>
          <DialogDescription className="text-white/50 text-sm leading-relaxed">
            {project.summary}
          </DialogDescription>
        </DialogHeader>

        {/* What we delivered */}
        <div className="mt-2">
          <h4 className="text-sm font-semibold text-white mb-3">What we delivered</h4>
          <ul className="space-y-2">
            {project.whatWeDid.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-white/60">
                <span className="text-blue-400 mt-0.5 flex-shrink-0">▸</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        {project.tech && project.tech.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-white mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="text-xs bg-blue-500/10 text-blue-300 px-3 py-1.5 rounded-full border border-blue-500/20"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Coming Soon notice for Internal */}
        {project.category === 'Internal' && (
          <div className="mt-4 px-4 py-3 bg-white/[0.03] rounded-lg border border-dashed border-white/10 flex items-center justify-center gap-2">
            <FileText className="w-4 h-4 text-white/40" />
            <p className="text-white/40 text-sm">Case Study Coming Soon</p>
          </div>
        )}

        <DialogFooter className="mt-6 gap-3">
          <DialogClose asChild>
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/5"
            >
              Close
            </Button>
          </DialogClose>
          {project.caseStudyUrl && (
            <Link href={project.caseStudyUrl}>
              <Button className="bg-[#c8a97e] hover:bg-[#b0946d] text-white gap-2">
                Read Case Study <FileText className="w-4 h-4" />
              </Button>
            </Link>
          )}

          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-blue-500 hover:bg-blue-600 text-white gap-2">
                View Live Site <ExternalLink className="w-4 h-4" />
              </Button>
            </a>
          ) : (
            <Button
              disabled
              className="bg-white/[0.06] text-white/30 cursor-not-allowed gap-2"
            >
              Live Demo <ExternalLink className="w-4 h-4" />
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
