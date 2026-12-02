import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { BrainStateId, Track } from '../types'

interface SessionStore {
  activeState: BrainStateId
  volume: number
  favorites: Track[]
  setActiveState: (id: BrainStateId) => void
  setVolume: (v: number) => void
  toggleFavorite: (track: Track) => void
}

export const useSessionStore = create<SessionStore>()(
  persist(
    (set) => ({
      activeState: 'alpha',
      volume: 0.15,
      favorites: [],
      setActiveState: (activeState) => set({ activeState }),
      setVolume: (volume) => set({ volume }),
      toggleFavorite: (track) =>
        set((s) => ({
          favorites: s.favorites.some((t) => t.id === track.id)
            ? s.favorites.filter((t) => t.id !== track.id)
            : [...s.favorites, track]
        }))
    }),
    { name: 'neurotempo-session' }
  )
)
