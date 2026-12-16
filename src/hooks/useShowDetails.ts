import { fetchShowDetails } from '../api/tvmaze'
import { useAsync } from './useAsync'

export function useShowDetails(id: number) {
  return useAsync(`show:${id}`, (signal) => fetchShowDetails(id, signal))
}
