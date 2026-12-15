export function Loader() {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-3 py-20">
      <span
        className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-indigo-600 dark:border-slate-700 dark:border-t-indigo-400"
        aria-hidden="true"
      />
      <p className="text-slate-600 dark:text-slate-400">Loading shows…</p>
    </div>
  )
}
