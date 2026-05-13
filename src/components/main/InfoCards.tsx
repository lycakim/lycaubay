import { Mic, Link as LinkIcon } from 'lucide-react'
import type { MemberGroup, SpeakingEvent, Profile } from '../../types/portfolio'
import Card from '../ui/Card'
import FadeIn from '../ui/FadeIn'

interface InfoCardsProps {
  memberGroups: MemberGroup[]
  speakingEvents: SpeakingEvent[]
  socialLinks: Profile['socialLinks']
}

function SubTitle({ label }: { label: string }) {
  return (
    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
      {label}
    </p>
  )
}

export default function InfoCards({ memberGroups, speakingEvents, socialLinks }: InfoCardsProps) {
  return (
    <div className="flex flex-col gap-4">
      <FadeIn>
        <Card className="p-5 h-full" hover>
          <SubTitle label="A member of" />
          <div className="space-y-3">
            {memberGroups.map(group => (
              <a key={group.name} href={group.url ?? '#'} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 group">
                <img src={group.logoUrl} alt={group.name} className="w-7 h-7 rounded-full shrink-0 bg-slate-100 dark:bg-slate-800" />
                <span className="text-xs text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight line-clamp-2">
                  {group.name}
                </span>
              </a>
            ))}
          </div>
        </Card>
      </FadeIn>

      <FadeIn delay={70}>
        <Card className="p-5 h-full" hover>
          <SubTitle label="Social Links" />
          <div className="space-y-3">
            {socialLinks.map(link => (
              <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 group">
                <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                  <LinkIcon size={13} className="text-slate-400 dark:text-slate-500 group-hover:text-blue-500 transition-colors" />
                </div>
                <span className="text-xs text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {link.label}
                </span>
              </a>
            ))}
          </div>
        </Card>
      </FadeIn>

      <FadeIn delay={140}>
        <Card className="p-5 h-full" hover>
          <SubTitle label="Speaking" />
          <div className="space-y-3">
            {speakingEvents.map(ev => (
              <div key={ev.event} className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Mic size={13} className="text-slate-400 dark:text-slate-500" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-snug">{ev.event}</p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{ev.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </FadeIn>
    </div>
  )
}
