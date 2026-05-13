import { Award, ArrowUpRight } from 'lucide-react'
import type { Certification } from '../../types/portfolio'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import FadeIn from '../ui/FadeIn'

interface CertificationsProps {
  certifications: Certification[]
}

const issuerConfig: Record<string, { bg: string; text: string; dot: string }> = {
  Meta:              { bg: 'bg-blue-50 dark:bg-blue-900/20',     text: 'text-blue-600 dark:text-blue-400',   dot: 'bg-blue-500' },
  Google:            { bg: 'bg-green-50 dark:bg-green-900/20',   text: 'text-green-700 dark:text-green-400', dot: 'bg-green-500' },
  IBM:               { bg: 'bg-sky-50 dark:bg-sky-900/20',       text: 'text-sky-700 dark:text-sky-400',     dot: 'bg-sky-500' },
  'DeepLearning.AI': { bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-600 dark:text-orange-400', dot: 'bg-orange-500' },
  AWS:               { bg: 'bg-amber-50 dark:bg-amber-900/20',   text: 'text-amber-700 dark:text-amber-400', dot: 'bg-amber-500' },
  Microsoft:         { bg: 'bg-indigo-50 dark:bg-indigo-900/20', text: 'text-indigo-700 dark:text-indigo-400', dot: 'bg-indigo-500' },
}

const fallbackConfig = { bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-600 dark:text-slate-400', dot: 'bg-slate-400' }

export default function Certifications({ certifications }: CertificationsProps) {
  return (
    <FadeIn delay={120}>
      <Card className="p-6">
        <SectionTitle title="Certifications" />
        <div className="grid sm:grid-cols-2 gap-3">
          {certifications.map((cert, i) => {
            const cfg = issuerConfig[cert.issuer] ?? fallbackConfig
            return (
              <FadeIn key={cert.title} delay={i * 60}>
                <a
                  href={cert.url ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:border-blue-200 dark:hover:border-blue-800 hover:bg-blue-50/40 dark:hover:bg-blue-900/10 transition-all duration-200"
                >
                  {/* Icon badge */}
                  <div className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${cfg.bg}`}>
                    <Award size={18} className={cfg.text} />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 leading-snug">
                      {cert.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${cfg.bg} ${cfg.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                        {cert.issuer}
                      </span>
                      <span className="text-[11px] text-slate-400 dark:text-slate-500">{cert.date}</span>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={14}
                    className="shrink-0 mt-0.5 text-slate-300 dark:text-slate-600 group-hover:text-blue-500 transition-colors duration-200"
                  />
                </a>
              </FadeIn>
            )
          })}
        </div>
      </Card>
    </FadeIn>
  )
}
