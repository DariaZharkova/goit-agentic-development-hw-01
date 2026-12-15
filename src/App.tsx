import { useState } from 'react'
import { EmptyState } from './components/EmptyState'
import { ErrorMessage } from './components/ErrorMessage'
import { Loader } from './components/Loader'
import { SearchBar } from './components/SearchBar'
import { ShowGrid } from './components/ShowGrid'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import { useShows } from './hooks/useShows'

function App() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, 400)
  const { state, retry } = useShows(debouncedQuery)

  return (
    <div className="flex min-h-svh flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">TV Shows Catalog</h1>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <SearchBar value={query} onChange={setQuery} />
        {state.status === 'loading' && <Loader />}
        {state.status === 'error' && <ErrorMessage details={state.error} onRetry={retry} />}
        {state.status === 'success' &&
          (state.shows.length === 0 ? (
            <EmptyState query={debouncedQuery.trim()} />
          ) : (
            <ShowGrid shows={state.shows} />
          ))}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <p className="mx-auto max-w-7xl px-4 py-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          Data from{' '}
          <a
            href="https://www.tvmaze.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-indigo-600 hover:underline"
          >
            TVmaze
          </a>
          , licensed under{' '}
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-indigo-600 hover:underline"
          >
            CC BY-SA
          </a>
          .
        </p>
      </footer>
    </div>
  )
}

export default App
