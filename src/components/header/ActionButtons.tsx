import { useState } from 'react'
import { Mail, CalendarDays, ChevronUp } from 'lucide-react'

interface ActionButtonsProps {
  email: string
  meetingUrl: string
  followerCount: string
}

export default function ActionButtons({ email, meetingUrl, followerCount }: ActionButtonsProps) {
  const [following, setFollowing] = useState(false)

  return (
    <div className="flex flex-wrap gap-2 mt-3">
      <button
        onClick={() => setFollowing(f => !f)}
        className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
          following
            ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700'
        }`}
      >
        <ChevronUp size={14} />
        <span>{following ? 'Following' : 'Follow'}</span>
        <span className="text-xs opacity-75">{followerCount}</span>
      </button>

      <a
        href={`mailto:${email}`}
        className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
      >
        <Mail size={14} />
        Send Email
      </a>

      <a
        href={meetingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
      >
        <CalendarDays size={14} />
        Meet My Way
      </a>
    </div>
  )
}
