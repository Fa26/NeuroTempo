import { useEffect, useState } from 'react'
import type { Track } from '../types'

interface ITunesResult { trackId: number; trackName: string; artistName: string; artworkUrl100: string; previewUrl?: string }

/** Consume la API pública de iTunes Search (sin API key) para buscar música afín al estado cerebral. */
export function useTracks(term: string) {
  const [tracks, setTracks] = useState<Track[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&entity=song&limit=12`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status}`)
        return res.json() as Promise<{ results: ITunesResult[] }>
      })
      .then(({ results }) =>
        setTracks(
          results
            .filter((r) => r.previewUrl)
            .map((r) => ({ id: r.trackId, title: r.trackName, artist: r.artistName, artwork: r.artworkUrl100, previewUrl: r.previewUrl! }))
        )
      )
      .catch((e: Error) => e.name !== 'AbortError' && setError('No se pudo cargar la música. Revisa tu conexión e intenta de nuevo.'))
      .finally(() => !controller.signal.aborted && setLoading(false))

    return () => controller.abort()
  }, [term])

  return { tracks, loading, error }
}
