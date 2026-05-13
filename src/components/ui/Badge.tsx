interface BadgeProps {
  label: string
  variant?: 'default' | 'accent'
}

export default function Badge({ label, variant = 'default' }: BadgeProps) {
  const base = 'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium transition-colors duration-150'
  const variants = {
    default: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700',
    accent:  'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50',
  }
  return <span className={`${base} ${variants[variant]}`}>{label}</span>
}
