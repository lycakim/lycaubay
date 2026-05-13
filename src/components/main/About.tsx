import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'
import FadeIn from '../ui/FadeIn'

interface AboutProps {
  bio: string[]
}

export default function About({ bio }: AboutProps) {
  return (
    <FadeIn>
      <Card className="p-6">
        <SectionTitle title="About" />
        <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {bio.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </Card>
    </FadeIn>
  )
}
