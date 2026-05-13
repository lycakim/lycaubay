import type { SkillGroup } from '../../types/portfolio'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import FadeIn from '../ui/FadeIn'

interface SkillsProps {
  skillGroups: SkillGroup[]
}

function levelLabel(level: number) {
  if (level >= 90) return 'Expert'
  if (level >= 75) return 'Advanced'
  if (level >= 60) return 'Intermediate'
  return 'Beginner'
}

function levelColor(level: number) {
  if (level >= 90) return 'bg-blue-500'
  if (level >= 75) return 'bg-blue-400'
  if (level >= 60) return 'bg-slate-400'
  return 'bg-slate-300'
}

export default function Skills({ skillGroups }: SkillsProps) {
  return (
    <FadeIn delay={40}>
      <Card className="p-6">
        <SectionTitle title="Skills" />
        <div className="grid sm:grid-cols-3 gap-6">
          {skillGroups.map(group => (
            <div key={group.label}>
              <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
                {group.label}
              </p>
              <div className="space-y-3">
                {group.skills.map(skill => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {skill.name}
                      </span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500">
                        {levelLabel(skill.level)}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${levelColor(skill.level)} transition-all duration-700`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </FadeIn>
  )
}
