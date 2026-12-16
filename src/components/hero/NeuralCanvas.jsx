import { useEffect, useRef } from 'react'

// Lightweight neural-network field: drifting nodes, proximity links and signal pulses.
// Pauses when off-screen or the tab is hidden; renders one static frame for reduced-motion users.
export default function NeuralCanvas({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0, nodes = [], pulses = [], raf = 0, visible = true
    const mouse = { x: -9999, y: -9999 }
    const LINK = 150

    function init() {
      const rect = canvas.getBoundingClientRect()
      w = rect.width; h = rect.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(90, Math.max(28, Math.floor((w * h) / 16000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.4 + 0.6,
        hub: Math.random() < 0.08,
      }))
      pulses = []
    }

    function spawnPulse() {
      const a = nodes[(Math.random() * nodes.length) | 0]
      let best = null, bd = Infinity
      for (const b of nodes) {
        if (b === a) continue
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < LINK && d > 40 && d < bd) { bd = d; best = b }
      }
      if (best) pulses.push({ a, b: best, t: 0, speed: 0.008 + Math.random() * 0.01 })
    }

    function frame() {
      ctx.clearRect(0, 0, w, h)
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy
        if (n.x < -20) n.x = w + 20; else if (n.x > w + 20) n.x = -20
        if (n.y < -20) n.y = h + 20; else if (n.y > h + 20) n.y = -20
        const dx = n.x - mouse.x, dy = n.y - mouse.y, md = Math.hypot(dx, dy)
        if (md < 120 && md > 0) { n.x += (dx / md) * 0.4; n.y += (dy / md) * 0.4 }
      }
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < LINK) {
            ctx.strokeStyle = `rgba(122,162,255,${(1 - d / LINK) * 0.16})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }
      for (const n of nodes) {
        ctx.beginPath()
        ctx.fillStyle = n.hub ? 'rgba(171,138,255,0.9)' : 'rgba(200,214,255,0.55)'
        ctx.arc(n.x, n.y, n.hub ? n.r + 1.2 : n.r, 0, Math.PI * 2)
        ctx.fill()
        if (n.hub) {
          ctx.beginPath(); ctx.fillStyle = 'rgba(155,107,255,0.12)'
          ctx.arc(n.x, n.y, 9, 0, Math.PI * 2); ctx.fill()
        }
      }
      if (!reduce && pulses.length < 7 && Math.random() < 0.05) spawnPulse()
      pulses = pulses.filter((p) => {
        p.t += p.speed
        if (p.t >= 1) return false
        const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t
        const g = ctx.createRadialGradient(x, y, 0, x, y, 8)
        g.addColorStop(0, 'rgba(169,194,255,0.95)'); g.addColorStop(1, 'rgba(91,140,255,0)')
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill()
        return true
      })
    }

    function loop() {
      frame()
      if (visible && !document.hidden) raf = requestAnimationFrame(loop)
    }
    function start() { cancelAnimationFrame(raf); if (!reduce) raf = requestAnimationFrame(loop) }

    init(); frame(); start()

    const ro = new ResizeObserver(() => { init(); frame() })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start() })
    io.observe(canvas)
    const onVis = () => { if (!document.hidden) start() }
    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const onLeave = () => { mouse.x = mouse.y = -9999 }
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={`h-full w-full ${className}`} />
}
