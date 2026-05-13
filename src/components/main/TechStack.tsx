import type { TechCategory } from '../../types/portfolio'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import Badge from '../ui/Badge'
import FadeIn from '../ui/FadeIn'

interface TechStackProps {
  techStack: TechCategory[]
}

export default function TechStack({ techStack }: TechStackProps) {
  return (
    <FadeIn delay={40}>
      <Card className="p-6">
        <SectionTitle title="Tech Stack" />
        <div className="space-y-5">
          {techStack.map(category => (
            <div key={category.label}>
              <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2.5">
                {category.label}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map(skill => (
                  <Badge key={skill.name} label={skill.name} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </FadeIn>
  )
}
