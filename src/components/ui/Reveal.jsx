import { motion, useReducedMotion } from 'framer-motion'

// Fade-and-rise on first scroll into view. Disabled for reduced-motion users.
export default function Reveal({ as = 'div', delay = 0, y = 18, className = '', children, ...props }) {
  const reduce = useReducedMotion()
  const Tag = motion[as] ?? motion.div
  if (reduce) return <Tag className={className} {...props}>{children}</Tag>
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Tag>
  )
}
