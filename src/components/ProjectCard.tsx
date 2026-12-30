'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ExternalLink, ChevronRight } from 'lucide-react'
import type { Project } from '@/data/projects'
import { GitHubIcon } from './BrandIcons'

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const preview = project.dashboards?.[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative rounded-2xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[12px_12px_0_rgba(191,219,254,0.55)]"
    >
      {preview && (
        <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-blue-100">
          <Image
            src={preview.src}
            alt={`${preview.title} dashboard from ${project.title}`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-left-top"
          />
        </div>
      )}

      <div className="p-6">
        <span className="mb-4 inline-block rounded-lg border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-blue-700">
          {project.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
        </span>

        <h3 className="mb-3 text-2xl font-bold leading-tight text-blue-950 transition-colors group-hover:text-blue-700">
          {project.title}
        </h3>

        <p className="mb-5 text-sm leading-6 text-slate-600">
          {project.description}
        </p>

        <ul className="mb-5 space-y-2">
          {project.highlights.slice(0, 2).map((highlight, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-500">
              <ChevronRight size={14} className="mt-1 flex-shrink-0 text-blue-500" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-blue-100 bg-white px-2 py-1 text-xs text-slate-600"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-2 py-1 text-xs text-slate-500">
              +{project.techStack.length - 4} more
            </span>
          )}
        </div>

        {project.dashboards && (
          <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-blue-100 pt-4">
            <span className="text-sm text-slate-500">View dashboards:</span>
            {project.dashboards.map((dashboard) => (
              <a
                key={dashboard.src}
                href={dashboard.src}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-slate-600 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-700"
              >
                {dashboard.title}
              </a>
            ))}
          </div>
        )}

        {(project.githubUrl || project.liveUrl) && (
          <div className="flex items-center gap-4 border-t border-blue-100 pt-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700"
              >
                <GitHubIcon size={16} />
                Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-700"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}
