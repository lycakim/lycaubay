export default function Footer() {
  return (
    <footer className="mt-16 py-8 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()} Lyca Ubay. All rights reserved.
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          Panabo City, Davao del Norte, Philippines 🇵🇭
        </p>
      </div>
    </footer>
  )
}
