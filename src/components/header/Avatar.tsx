interface AvatarProps {
  avatarUrl: string
  countryFlag: string
  name: string
}

export default function Avatar({ avatarUrl, countryFlag, name }: AvatarProps) {
  return (
    <div className="relative inline-block shrink-0">
      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full ring-4 ring-blue-100 dark:ring-blue-900/40 p-0.5 bg-white dark:bg-slate-900">
        <img
          src={avatarUrl}
          alt={name}
          className="w-full h-full rounded-full object-cover bg-blue-50 dark:bg-slate-800"
        />
      </div>
      <span
        className="absolute bottom-1 right-1 text-lg leading-none select-none bg-white dark:bg-slate-900 rounded-full p-0.5 shadow-sm"
        title="Philippines"
      >
        {countryFlag}
      </span>
    </div>
  )
}
