import { useEffect, useRef } from 'react'

interface Props { color: string; active: boolean }
interface Node { x: number; y: number; vx: number; vy: number }

export default function NeuronCanvas({ color, active }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const activeRef = useRef(active)
  activeRef.current = active

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes: Node[] = Array.from({ length: 40 }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0004, vy: (Math.random() - 0.5) * 0.0004
    }))
    let w = 0, h = 0, reach = 0.08, raf = 0

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = (t: number) => {
      const on = activeRef.current
      reach += ((on ? 0.22 : 0.08) - reach) * 0.03 // las conexiones crecen al sonar música
      const speed = on ? 2.5 : 1
      ctx.clearRect(0, 0, w, h)
      nodes.forEach((n) => {
        if (!reduceMotion) { n.x += n.vx * speed * 16; n.y += n.vy * speed * 16 }
        if (n.x < 0 || n.x > 1) n.vx *= -1
        if (n.y < 0 || n.y > 1) n.vy *= -1
      })
      ctx.strokeStyle = color; ctx.fillStyle = color
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot((nodes[i].x - nodes[j].x) * w, (nodes[i].y - nodes[j].y) * h) / w
          if (d < reach) {
            ctx.globalAlpha = (1 - d / reach) * 0.7
            ctx.beginPath()
            ctx.moveTo(nodes[i].x * w, nodes[i].y * h)
            ctx.lineTo(nodes[j].x * w, nodes[j].y * h)
            ctx.stroke()
          }
        }
      nodes.forEach((n, i) => {
        ctx.globalAlpha = 0.9
        ctx.beginPath()
        ctx.arc(n.x * w, n.y * h, 2 + (on ? Math.sin(t / 300 + i) * 1.2 : 0), 0, Math.PI * 2)
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [color])

  return <canvas ref={ref} aria-hidden="true" className="h-56 w-full" />
}