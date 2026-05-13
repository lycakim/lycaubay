import { GraduationCap } from 'lucide-react'
import type { Experience } from '../../types/portfolio'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import FadeIn from '../ui/FadeIn'

interface ExperienceTimelineProps {
  experience: Experience[]
}

function parseDate(s: string): Date {
  const [month, year] = s.split(' ')
  return new Date(`${month} 1, ${year}`)
}

function duration(start: string, end: string): string {
  const from = parseDate(start)
  const to = end === 'Present' ? new Date() : parseDate(end)
  const months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth())
  const yrs = Math.floor(months / 12)
  const mos = months % 12
  if (yrs === 0) return `${mos}mo`
  if (mos === 0) return `${yrs}yr`
  return `${yrs}yr ${mos}mo`
}

const palette = [
  'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300',
  'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300',
  'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
  'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300',
  'bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300',
]

function colorFor(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) & 0xffff
  return palette[h % palette.length]
}

function initials(company: string) {
  return company.split(/[\s,.-]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

export default function ExperienceTimeline({ experience }: ExperienceTimelineProps) {
  return (
    <FadeIn>
      <Card className="p-7">
        <SectionTitle title="Experience" />
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-5 top-4 bottom-4 w-px bg-slate-100 dark:bg-slate-800" />

          <ol className="space-y-8">
            {experience.map((job, i) => {
              const isPresent = job.endDate === 'Present'
              const isEducation = job.type === 'education'

              return (
                <FadeIn key={i} as="li" delay={i * 65}>
                  <div className="relative flex gap-4 group">
                    {/* Node */}
                    <div className="relative z-10 shrink-0">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white dark:border-[#0d0d14] shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 transition-transform duration-300 group-hover:scale-110 ${isEducation ? 'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300' : colorFor(job.company)}`}>
                        {isEducation ? <GraduationCap size={15} /> : initials(job.company)}
                      </div>
                      {isPresent && (
                        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 ring-2 ring-white dark:ring-[#0d0d14]" />
                        </span>
                      )}
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0 pt-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                          {job.role}
                        </p>
                        {isPresent && (
                          <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                            Now
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-1">{job.company}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                        {job.startDate} – {job.endDate}
                        <span className="mx-1.5 opacity-40">·</span>
                        {duration(job.startDate, job.endDate)}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                        {job.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              )
            })}
          </ol>
        </div>
      </Card>
    </FadeIn>
  )
}
