import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

const CHARSET = '01<>/#*+=_[]{}'

// "Decoding" effect: characters resolve left-to-right, like tokens sampled by a model.
// Best on monospace text (no layout shift). Screen readers always get the real text.
export default function ScrambleText({ text, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [out, setOut] = useState(text)

  useEffect(() => {
    if (!inView || reduce) return
    let raf = 0
    let last = 0
    let frame = 0
    const tick = (t) => {
      if (t - last > 32) {
        last = t
        frame++
        const revealed = Math.floor(frame * 0.7)
        setOut(text.split('').map((c, i) => (c === ' ' || i < revealed ? c : CHARSET[(Math.random() * CHARSET.length) | 0])).join(''))
        if (revealed >= text.length) { setOut(text); return }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, text])

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{out}</span>
    </span>
  )
}
