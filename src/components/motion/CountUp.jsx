import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

// Counts from 0 to `to` when scrolled into view.
export default function CountUp({ to, suffix = '', duration = 1.6, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, reduce, to, duration])

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{to}{suffix}</span>
      <span aria-hidden="true" className="tabular-nums">{v}{suffix}</span>
    </span>
  )
}
