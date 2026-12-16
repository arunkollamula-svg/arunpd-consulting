import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// True only for mouse/trackpad users who haven't asked for reduced motion.
export default function useFinePointer() {
  const reduce = useReducedMotion()
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setFine(mq.matches)
    const on = (e) => setFine(e.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return fine && !reduce
}
