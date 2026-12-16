import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/**
 * Accessible text reveal. Screen readers get the full sentence once (sr-only);
 * the animated copy is aria-hidden.
 *
 * segments: string | Array<{ text, className?, newLine? }>
 * mode:     'words' — each word rises out of a blur (section headings)
 *           'lines' — each segment slides up from behind a mask (hero)
 * onMount:  animate immediately instead of when scrolled into view
 */
export default function TextReveal({ as: Tag = 'span', segments, mode = 'words', onMount = false, delay = 0, stagger, className = '', id }) {
  const reduce = useReducedMotion()
  const segs = typeof segments === 'string' ? [{ text: segments }] : segments
  const full = segs.map((s) => s.text).join(' ')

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

  const trigger = onMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-80px' } }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger ?? (mode === 'lines' ? 0.12 : 0.04), delayChildren: delay } },
  }

  if (mode === 'lines') {
    const line = {
      hidden: { y: '110%', opacity: 0, filter: 'blur(6px)' },
      show: { y: '0%', opacity: 1, filter: 'blur(0px)', transition: { duration: 1, ease } },
    }
    return (
      <Tag id={id} className={className}>
        <span className="sr-only">{full}</span>
        <motion.span aria-hidden="true" className="block" variants={container} {...trigger}>
          {segs.map((s, i) => (
            <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <motion.span variants={line} className={`block ${s.className ?? ''}`}>{s.text}</motion.span>
            </span>
          ))}
        </motion.span>
      </Tag>
    )
  }

  const word = {
    hidden: { opacity: 0, y: '0.4em', filter: 'blur(10px)' },
    show: { opacity: 1, y: '0em', filter: 'blur(0px)', transition: { duration: 0.75, ease } },
  }
  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{full}</span>
      <motion.span aria-hidden="true" variants={container} {...trigger}>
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
