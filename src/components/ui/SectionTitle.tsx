interface SectionTitleProps {
  title: string
  action?: string
  onAction?: () => void
  actionHref?: string
}

export default function SectionTitle({ title, action, onAction, actionHref }: SectionTitleProps) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-tight uppercase">
        {title}
      </h2>
      {action && (
        actionHref ? (
          <a
            href={actionHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            {action}
          </a>
        ) : (
          <button
            type="button"
            onClick={onAction}
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer"
          >
            {action}
          </button>
        )
      )}
    </div>
  )
}
