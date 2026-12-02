import type { BrainState } from '../types'

export const BRAIN_STATES: BrainState[] = [
  { id: 'delta', name: 'Delta', band: [0.5, 4], beatHz: 2, color: '#818cf8', searchTerm: 'sleep ambient',
    description: 'Sueño profundo y recuperación. Música lenta y sin melodías marcadas.' },
  { id: 'theta', name: 'Theta', band: [4, 8], beatHz: 6, color: '#c084fc', searchTerm: 'meditation drone',
    description: 'Relajación profunda, creatividad e imaginación. Texturas ambientales.' },
  { id: 'alpha', name: 'Alpha', band: [8, 13], beatHz: 10, color: '#2dd4bf', searchTerm: 'lofi piano',
    description: 'Calma despierta. Ideal para leer o estudiar sin tensión.' },
  { id: 'beta', name: 'Beta', band: [13, 30], beatHz: 18, color: '#fbbf24', searchTerm: 'focus electronic',
    description: 'Concentración activa y resolución de problemas. Ritmos constantes.' }
]
