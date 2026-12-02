import BinauralControl from './components/BinauralControl'
import StateSelector from './components/StateSelector'
import TrackList from './components/TrackList'
import { BRAIN_STATES } from './data/brainStates'
import { useTracks } from './hooks/useTracks'
import { useSessionStore } from './store/useSessionStore'

export default function App() {
  const activeState = useSessionStore((s) => s.activeState)
  const favoritesCount = useSessionStore((s) => s.favorites.length)
  const state = BRAIN_STATES.find((s) => s.id === activeState)!
  const { tracks, loading, error } = useTracks(state.searchTerm)

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <header>
        <h1 className="text-4xl font-extrabold sm:text-5xl">NeuroTempo</h1>
        <p className="mt-2 max-w-prose text-slate-300">
          Elige un estado cerebral, activa un pulso binaural y descubre música afín a esa banda de ondas.
          Llevas {favoritesCount} {favoritesCount === 1 ? 'canción guardada' : 'canciones guardadas'}.
        </p>
      </header>
      <StateSelector />
      <BinauralControl state={state} />
      <section aria-labelledby="music">
        <h2 id="music" className="mb-4 text-2xl font-extrabold">Música para {state.name}</h2>
        <TrackList tracks={tracks} loading={loading} error={error} />
      </section>
    </main>
  )
}
