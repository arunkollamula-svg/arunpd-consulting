import { useEffect, useRef } from 'react'

// 3D tilt + glare for a panel. Publishes the pointer position as --px / --py (-1..1) so children
// (e.g. SVG layers in ServiceVisual) can add parallax depth. Pointer-driven on desktop; on touch
// devices a slow CSS sway animates the same variables. Static for reduced-motion visitors.
export default function Tilt3D({ children, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!mq.matches) return
    const host = el.closest('section') ?? el
    const clamp = (v) => Math.max(-1, Math.min(1, v))
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0

    const tick = () => {
      cx += (tx - cx) * 0.1
      cy += (ty - cy) * 0.1
      el.style.setProperty('--px', cx.toFixed(3))
      el.style.setProperty('--py', cy.toFixed(3))
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(tick) : 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      tx = clamp(((e.clientX - r.left) / r.width - 0.5) * 2)
      ty = clamp(((e.clientY - r.top) / r.height - 0.5) * 2)
      kick()
    }
    const onLeave = () => { tx = 0; ty = 0; kick() }

    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    return () => {
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className={`tilt3d ${className}`}>
      <div className="tilt3d-inner">
        {children}
        <div aria-hidden="true" className="tilt3d-glare" />
      </div>
    </div>
  )
}
