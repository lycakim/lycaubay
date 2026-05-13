import type { Recommendation } from '../../types/portfolio'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import FadeIn from '../ui/FadeIn'

interface RecommendationsProps {
  recommendations: Recommendation[]
}

function Stars({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <svg key={i} viewBox="0 0 12 12" className={`w-3 h-3 ${i < rating ? 'text-amber-400' : 'text-slate-200 dark:text-slate-700'}`} fill="currentColor">
          <path d="M6 1l1.2 2.5 2.8.4-2 2 .5 2.8L6 7.5 3.5 8.7 4 5.9 2 3.9l2.8-.4z" />
        </svg>
      ))}
    </div>
  )
}

function Avatar({ name, index }: { name: string; index: number }) {
  const colors = [
    'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
    'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300',
    'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300',
    'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
  ]
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
  return (
    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${colors[index % colors.length]}`}>
      {initials}
    </div>
  )
}

export default function Recommendations({ recommendations }: RecommendationsProps) {
  return (
    <FadeIn delay={160}>
      <Card className="p-6">
        <SectionTitle title="Recommendations" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {recommendations.map((rec, i) => (
            <FadeIn key={rec.author} delay={i * 60}>
              <div className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-4 flex flex-col gap-3 h-full">
                <div className="flex items-center gap-3">
                  <Avatar name={rec.author} index={i} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{rec.author}</p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate">{rec.role}</p>
                  </div>
                  <Stars rating={rec.rating} />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic flex-1">
                  "{rec.text}"
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Card>
    </FadeIn>
  )
}
