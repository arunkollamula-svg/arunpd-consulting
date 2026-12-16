import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/**
 * Text reveal. The animated words are the real text (no hidden duplicate), so search engines
 * and screen readers read the heading exactly once.
 *
 * segments: string | Array<{ text, className?, newLine? }>
 * Each word rises out of a blur.
 * onMount:  animate immediately (page titles). Uses a pure CSS animation, so the title is visible in the
 *           pre-rendered HTML without waiting for JavaScript (it is usually the page's LCP element).
 *           Otherwise the words animate with Motion when scrolled into view (section headings).
 */
export default function TextReveal({ as: Tag = 'span', segments, onMount = false, delay = 0, stagger, className = '', id }) {
  const reduce = useReducedMotion()
  const segs = typeof segments === 'string' ? [{ text: segments }] : segments

  if (reduce) {
    return (
      <Tag id={id} className={className}>
        {segs.map((s, i) => (
          <Fragment key={i}>
            {s.newLine && <br />}
            <span className={s.className}>{s.text}</span>{' '}
          </Fragment>
        ))}
      </Tag>
    )
  }

  const each = stagger ?? 0.04

  if (onMount) {
    let n = 0
    return (
      <Tag id={id} className={className}>
        {segs.map((s, si) => (
          <Fragment key={si}>
            {s.newLine && <br />}
            {s.text.split(' ').map((w, wi) => (
              <Fragment key={wi}>
                <span className={`tr-word inline-block ${s.className ?? ''}`} style={{ animationDelay: `${(delay + n++ * each).toFixed(2)}s` }}>{w}</span>{' '}
              </Fragment>
            ))}
          </Fragment>
        ))}
      </Tag>
    )
  }

  const trigger = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-80px' } }
  const container = { hidden: {}, show: { transition: { staggerChildren: each, delayChildren: delay } } }

  const word = {
    hidden: { opacity: 0, y: '0.4em', filter: 'blur(10px)' },
    show: { opacity: 1, y: '0em', filter: 'blur(0px)', transition: { duration: 0.75, ease } },
  }
  return (
    <Tag id={id} className={className}>
      <motion.span variants={container} {...trigger}>
        {segs.map((s, si) => (
          <Fragment key={si}>
            {s.newLine && <br />}
            {s.text.split(' ').map((w, wi) => (
              <Fragment key={wi}>
                <motion.span variants={word} className={`inline-block ${s.className ?? ''}`}>{w}</motion.span>{' '}
              </Fragment>
            ))}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  )
}
