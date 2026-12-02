import { useCallback, useEffect, useRef, useState } from 'react'

const CARRIER_HZ = 200

/** Genera un pulso binaural: cada oído recibe una frecuencia distinta y el cerebro percibe la diferencia. */
export function useBinaural(beatHz: number, volume: number) {
  const ctxRef = useRef<AudioContext | null>(null)
  const rightRef = useRef<OscillatorNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const [playing, setPlaying] = useState(false)

  const stop = useCallback(() => {
    ctxRef.current?.close()
    ctxRef.current = rightRef.current = gainRef.current = null
    setPlaying(false)
  }, [])

  const start = useCallback(() => {
    const ctx = new AudioContext()
    const merger = ctx.createChannelMerger(2)
    const gain = ctx.createGain()
    gain.gain.value = volume

    const left = ctx.createOscillator()
    const right = ctx.createOscillator()
    left.frequency.value = CARRIER_HZ
    right.frequency.value = CARRIER_HZ + beatHz
    left.connect(merger, 0, 0)
    right.connect(merger, 0, 1)
    merger.connect(gain).connect(ctx.destination)
    left.start()
    right.start()

    ctxRef.current = ctx
    rightRef.current = right
    gainRef.current = gain
    setPlaying(true)
  }, [beatHz, volume])

  // Actualiza en vivo sin reiniciar el audio
  useEffect(() => {
    if (rightRef.current) rightRef.current.frequency.value = CARRIER_HZ + beatHz
  }, [beatHz])
  useEffect(() => {
    if (gainRef.current) gainRef.current.gain.value = volume
  }, [volume])
  useEffect(() => stop, [stop])

  return { playing, toggle: () => (playing ? stop() : start()) }
}
