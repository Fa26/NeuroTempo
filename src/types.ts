export type BrainStateId = 'delta' | 'theta' | 'alpha' | 'beta'

export interface BrainState {
  id: BrainStateId
  name: string
  band: [number, number] // Hz, rango típico de la banda EEG
  beatHz: number // frecuencia del pulso binaural
  description: string
  searchTerm: string // término para buscar música afín
  color: string
}

export interface Track {
  id: number
  title: string
  artist: string
  artwork: string
  previewUrl: string
}
