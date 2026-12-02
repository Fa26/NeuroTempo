import { useRef, useState } from 'react'
import { useSessionStore } from '../store/useSessionStore'
import type { Track } from '../types'

interface Props { tracks: Track[]; loading: boolean; error: string | null }

export default function TrackList({ tracks, loading, error }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playingId, setPlayingId] = useState<number | null>(null)
  const { favorites, toggleFavorite } = useSessionStore()
const setMusicOn = useSessionStore((s) => s.setMusicOn)

  const play = (t: Track) => {
    const audio = audioRef.current
    if (!audio) return
 if (playingId === t.id) { audio.pause(); setPlayingId(null); setMusicOn(false); return }
audio.src = t.previewUrl
audio.play()
setPlayingId(t.id)
setMusicOn(true)
  }

  if (loading) return <p className="text-slate-400">Buscando música…</p>
  if (error) return <p role="alert" className="text-red-300">{error}</p>
  if (!tracks.length) return <p className="text-slate-400">No encontramos canciones para este estado.</p>

  return (
    <>
<audio ref={audioRef} onEnded={() => { setPlayingId(null); setMusicOn(false) }} />
      <ul className="grid gap-3 sm:grid-cols-2">
        {tracks.map((t) => {
          const fav = favorites.some((f) => f.id === t.id)
          return (
            <li key={t.id} className="flex items-center gap-3 rounded-lg bg-panel p-3">
              <img src={t.artwork} alt="" className="h-14 w-14 rounded" loading="lazy" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{t.title}</p>
                <p className="truncate text-sm text-slate-400">{t.artist}</p>
              </div>
              <button onClick={() => play(t)} className="rounded px-2 py-1 text-sm hover:bg-slate-700">
                {playingId === t.id ? 'Pausar' : 'Escuchar'}
              </button>
              <button onClick={() => toggleFavorite(t)} aria-pressed={fav} className="rounded px-2 py-1 text-sm hover:bg-slate-700">
                {fav ? 'Quitar' : 'Guardar'}
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}
