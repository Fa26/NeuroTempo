import BinauralControl from './components/BinauralControl'
import NeuronCanvas from './components/NeuroCanvas'
import StateSelector from './components/StateSelector'
import TrackList from './components/TrackList'
import { BRAIN_STATES } from './data/brainStates'
import { useTracks } from './hooks/useTracks'
import { useSessionStore } from './store/useSessionStore'

export default function App() {
  const activeState = useSessionStore((s) => s.activeState)
  const favoritesCount = useSessionStore((s) => s.favorites.length)
  const active = useSessionStore((s) => s.musicOn || s.pulseOn)
  const state = BRAIN_STATES.find((s) => s.id === activeState)!
  const { tracks, loading, error } = useTracks(state.searchTerm)

  return (
    <main className="flex min-h-screen flex-col gap-6 px-6 py-8 md:px-12">
      <header className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <h1 className="font-display text-6xl font-semibold sm:text-7xl">NeuroTempo</h1>
          <p className="mt-2 text-slate-300">
            Elige un estado cerebral, activa un pulso binaural y descubre música afín a esa banda de ondas.
            Llevas {favoritesCount} {favoritesCount === 1 ? 'canción guardada' : 'canciones guardadas'}.
          </p>
        </div>
        <StateSelector />
      </header>

      <div className="relative min-h-64 flex-1">
        <NeuronCanvas color={state.color} active={active} />
      </div>

      <BinauralControl state={state} />

      <section aria-labelledby="music">
        <h2 id="music" className="mb-3 font-display text-3xl font-semibold">Música para {state.name}</h2>
        <div className="max-h-72 overflow-y-auto pr-2">
          <TrackList tracks={tracks} loading={loading} error={error} />
        </div>
      </section>
    </main>
  )
}