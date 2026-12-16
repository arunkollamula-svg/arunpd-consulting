import { useMotionValue, useSpring } from 'framer-motion'
import useFinePointer from './useFinePointer'

/**
 * 3D perspective tilt that follows the cursor. Spread the result onto a motion element:
 *   const tilt = useTilt(); <motion.div {...tilt} />
 * Returns {} when disabled (touch devices / reduced motion).
 */
export default function useTilt({ max = 6, perspective = 1000 } = {}) {
  const enabled = useFinePointer()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 220, damping: 20 })
  const rotateY = useSpring(ry, { stiffness: 220, damping: 20 })
  if (!enabled) return {}

  return {
    style: { rotateX, rotateY, transformPerspective: perspective },
    onPointerMove: (e) => {
      const r = e.currentTarget.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      rx.set(-py * max * 2)
      ry.set(px * max * 2)
    },
    onPointerLeave: () => { rx.set(0); ry.set(0) },
  }
}
