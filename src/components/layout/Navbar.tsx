import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: 'mailto:lycaubay28@gmail.com' },
]

export default function Navbar() {
  const { theme, toggle } = useTheme()

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-[#0d0d14]/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 h-11 flex items-center justify-between gap-6">
        <span className="font-semibold text-slate-900 dark:text-slate-100 tracking-tight text-sm shrink-0">
          Lyca Ubay
        </span>

        <div className="hidden sm:flex items-center gap-6">
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={toggle}
          className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </nav>
  )
}
