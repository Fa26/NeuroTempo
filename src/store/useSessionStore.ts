import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { BrainStateId, Track } from '../types'

interface SessionStore {
  activeState: BrainStateId
  volume: number
  favorites: Track[]
  musicOn: boolean
  pulseOn: boolean
  setActiveState: (id: BrainStateId) => void
  setVolume: (v: number) => void
  setMusicOn: (v: boolean) => void
  setPulseOn: (v: boolean) => void
  toggleFavorite: (track: Track) => void
}

export const useSessionStore = create<SessionStore>()(
  persist(
    (set) => ({
      activeState: 'alpha',
      volume: 0.15,
      favorites: [],
      musicOn: false,
      pulseOn: false,
      setActiveState: (activeState) => set({ activeState }),
      setVolume: (volume) => set({ volume }),
      setMusicOn: (musicOn) => set({ musicOn }),
      setPulseOn: (pulseOn) => set({ pulseOn }),
      toggleFavorite: (track) =>
        set((s) => ({
          favorites: s.favorites.some((t) => t.id === track.id)
            ? s.favorites.filter((t) => t.id !== track.id)
            : [...s.favorites, track]
        }))
    }),
    {
      name: 'neurotempo-session',
      partialize: (s) => ({ activeState: s.activeState, volume: s.volume, favorites: s.favorites })
    }
  )
)