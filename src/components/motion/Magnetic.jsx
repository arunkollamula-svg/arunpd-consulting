import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import useFinePointer from './useFinePointer'

// Pulls its child gently toward the cursor, then springs back.
export default function Magnetic({ children, strength = 0.28, max = 12, className = '' }) {
  const enabled = useFinePointer()
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.4 })
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.4 })

  if (!enabled) return <span className={`inline-flex ${className}`}>{children}</span>

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    mx.set(Math.max(-max, Math.min(max, dx * strength)))
    my.set(Math.max(-max, Math.min(max, dy * strength)))
  }
  const reset = () => { mx.set(0); my.set(0) }

  return (
    <motion.span ref={ref} className={`inline-flex ${className}`} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.span>
  )
}
