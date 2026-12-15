interface EmptyStateProps {
  query: string
}

export function EmptyState({ query }: EmptyStateProps) {
  return (
    <p role="status" className="py-20 text-center text-slate-600">
      {query === '' ? 'No shows found.' : `No shows found for “${query}”.`}
    </p>
  )
}
