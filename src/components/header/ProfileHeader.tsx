import { MapPin, Mail, CalendarDays, FolderOpen, Users } from 'lucide-react'
import type { Profile } from '../../types/portfolio'
import Avatar from './Avatar'

interface ProfileHeaderProps {
  profile: Profile
  stats?: { icon: React.ReactNode; value: string; label: string }[]
}

const defaultStats = [
  { icon: <CalendarDays size={15} />, value: '5+',  label: 'Years Experience' },
  { icon: <FolderOpen   size={15} />, value: '20+', label: 'Projects Built' },
  { icon: <Users        size={15} />, value: '10+', label: 'Happy Clients' },
]

export default function ProfileHeader({ profile, stats = defaultStats }: ProfileHeaderProps) {
  return (
    <div
      id="about"
      className="relative bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 overflow-hidden scroll-mt-14"
    >
      {/* Dot-grid */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 pt-8 pb-7">

        {/* Avatar + info row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">

          <div className="animate-scale-in shrink-0" style={{ animationDelay: '60ms' }}>
            <Avatar avatarUrl={profile.avatarUrl} countryFlag={profile.countryFlag} name={profile.name} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="animate-fade-up" style={{ animationDelay: '110ms' }}>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
                  {profile.name}
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-[11px] font-semibold">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
                  </span>
                  Available
                </span>
              </div>
              <p className="text-base text-slate-500 dark:text-slate-400 mt-1.5 font-medium">{profile.title}</p>
            </div>

            <div className="animate-fade-up flex flex-wrap items-center gap-x-4 gap-y-1 mt-3" style={{ animationDelay: '160ms' }}>
              <span className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                <MapPin size={12} />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Mail size={12} />
                {profile.email}
              </a>
            </div>

            <div className="animate-fade-up flex flex-wrap gap-2.5 mt-5" style={{ animationDelay: '210ms' }}>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold transition-colors shadow-sm shadow-blue-500/20"
              >
                <Mail size={14} />
                Get in touch
              </a>
              <a
                href={profile.meetingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors"
              >
                <CalendarDays size={14} />
                Schedule a call
              </a>
            </div>
          </div>

          {/* Stats — horizontal row on the right */}
          <div className="animate-fade-in hidden lg:flex items-center gap-3 shrink-0" style={{ animationDelay: '280ms' }}>
            {stats.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50"
              >
                <div className="text-blue-500 shrink-0">{s.icon}</div>
                <div>
                  <p className="text-xl font-bold text-slate-900 dark:text-slate-100 leading-none">{s.value}</p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
