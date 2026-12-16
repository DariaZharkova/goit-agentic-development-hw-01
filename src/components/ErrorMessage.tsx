interface ErrorMessageProps {
  message?: string
  details: string
  onRetry: () => void
}

export function ErrorMessage({
  message = 'Could not load shows. Check your connection and try again.',
  details,
  onRetry,
}: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/40"
    >
      <p className="font-medium text-red-800 dark:text-red-200">
        {message}
      </p>
      <p className="text-xs text-red-600 dark:text-red-300">{details}</p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
      >
        Try again
      </button>
    </div>
  )
}
