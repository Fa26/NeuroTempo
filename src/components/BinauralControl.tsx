import { useBinaural } from '../hooks/useBinaural'
import { useSessionStore } from '../store/useSessionStore'
import type { BrainState } from '../types'
import { useEffect } from 'react'

export default function BinauralControl({ state }: { state: BrainState }) {
  const { volume, setVolume } = useSessionStore()
  const { playing, toggle } = useBinaural(state.beatHz, volume)
  const setPulseOn = useSessionStore((s) => s.setPulseOn)
useEffect(() => { setPulseOn(playing) }, [playing, setPulseOn])

  return (
    <section className="rounded-lg bg-panel p-6">
      <h2 className="font-display text-3xl font-semibold" style={{ color: state.color }}>Pulso binaural a {state.beatHz} Hz</h2>
      <p className="mt-2 max-w-prose text-slate-300">{state.description} Usa audífonos: cada oído recibe una frecuencia distinta.</p>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <button onClick={toggle} style={{ backgroundColor: state.color }}
          className="rounded-md px-5 py-2 font-semibold text-ink">
          {playing ? 'Detener pulso' : 'Iniciar pulso'}
        </button>
        <label className="flex items-center gap-3 text-sm text-slate-300">
          Volumen
          <input type="range" min={0} max={0.5} step={0.01} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
        </label>
      </div>
    </section>
  )
}
