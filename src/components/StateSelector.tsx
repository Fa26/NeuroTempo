import { BRAIN_STATES } from '../data/brainStates'
import { useSessionStore } from '../store/useSessionStore'

export default function StateSelector() {
  const { activeState, setActiveState } = useSessionStore()
  return (
    <div role="radiogroup" aria-label="Estado cerebral" className="grid grid-cols-2 gap-2 md:w-60 md:shrink-0">
      {BRAIN_STATES.map((s) => {
        const active = s.id === activeState
        return (
          <button key={s.id} role="radio" aria-checked={active} onClick={() => setActiveState(s.id)}
            style={{ borderColor: active ? s.color : 'transparent', color: s.color }}
            className="rounded-lg border-2 bg-panel p-4 text-left transition hover:bg-slate-800">
            <span className="block text-xl font-extrabold">{s.name}</span>
            <span className="text-sm text-slate-400">{s.band[0]}–{s.band[1]} Hz</span>
          </button>
        )
      })}
    </div>
  )
}
