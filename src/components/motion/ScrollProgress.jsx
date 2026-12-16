import { motion, useScroll, useSpring } from 'framer-motion'

// Thin gradient bar along the top edge showing reading progress.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-electric-500 to-fuchsia-500 shadow-[0_0_12px_rgba(91,140,255,0.8)]"
      style={{ scaleX }}
    />
  )
}
