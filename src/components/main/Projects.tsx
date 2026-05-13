import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../types/portfolio'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import Badge from '../ui/Badge'
import FadeIn from '../ui/FadeIn'

interface ProjectsProps {
  projects: Project[]
}

const PREVIEW = 4

export default function Projects({ projects }: ProjectsProps) {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? projects : projects.slice(0, PREVIEW)
  const hasMore = projects.length > PREVIEW

  return (
    <FadeIn delay={80}>
      <Card className="p-6">
        <SectionTitle
          title="Recent Projects"
          action={hasMore ? (expanded ? 'Show Less' : `View All (${projects.length})`) : undefined}
          onAction={() => setExpanded(e => !e)}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visible.map((project, i) => (
            <FadeIn key={project.title} delay={i * 60}>
              <div className="group rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-4 flex flex-col gap-3 transition-all duration-200 hover:border-blue-200 dark:hover:border-blue-800/60 hover:bg-white dark:hover:bg-slate-800/70 hover:shadow-sm h-full">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                    {project.title}
                  </h3>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 mt-0.5 text-slate-300 dark:text-slate-600 hover:text-blue-500 dark:hover:text-blue-400 transition-colors opacity-0 group-hover:opacity-100"
                      onClick={e => e.stopPropagation()}
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map(tag => (
                    <Badge key={tag} label={tag} />
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 dark:text-slate-500">{project.dateRange}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded(e => !e)}
            className="mt-4 w-full py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
          >
            {expanded ? 'Show fewer projects' : `Show all ${projects.length} projects`}
          </button>
        )}
      </Card>
    </FadeIn>
  )
}
