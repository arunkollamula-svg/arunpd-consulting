import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { experience } from '../data/experience'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

// A timeline node that lights up once the scroll-drawn line reaches it.
function Node({ progress, at, first }) {
  const on = useTransform(progress, [at - 0.04, at + 0.02], [0, 1])
  const scale = useTransform(on, [0, 1], [0.8, 1])
  return (
    <span aria-hidden="true" className="absolute top-6 left-1 size-[15px]">
      <span className="absolute inset-0 rounded-full border-2 border-white/20 bg-ink-950" />
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-electric-400 bg-electric-500/40 shadow-[0_0_14px_rgba(91,140,255,0.9)]"
        style={first ? undefined : { opacity: on, scale }}
      />
    </span>
  )
}

export default function Experience() {
  const listRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 })
  const n = experience.length

  return (
    <Section id="experience" labelledBy="experience-title" className="border-t border-white/[0.05]">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="experience-title"
            eyebrow="Professional Experience"
            title="15+ years, one continuous thread."
            intro="Each chapter built on the last: engineering discipline, then the rigour of financial systems, then enterprise architecture and cloud — and now applied AI that brings them together."
          />
        </div>
        <div ref={listRef} className="relative">
          {/* static track + line drawn by scroll */}
          <span aria-hidden="true" className="absolute top-3 bottom-3 left-[11px] w-px bg-white/[0.08]" />
          <motion.span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[11px] w-[2px] origin-top -translate-x-[0.5px] rounded-full bg-gradient-to-b from-cyan-400 via-electric-500 to-fuchsia-500 shadow-[0_0_12px_rgba(91,140,255,0.7)]"
            style={reduce ? undefined : { scaleY: progress }}
          />
          <ol className="relative space-y-4">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.title} delay={i * 0.05} className="relative pl-10">
              {reduce ? (
                <span aria-hidden="true" className="absolute top-6 left-1 size-[15px] rounded-full border-2 border-electric-400 bg-electric-500/30" />
              ) : (
                <Node progress={progress} at={n > 1 ? i / (n - 1) : 0} first={i === 0} />
              )}
              <article className="surface p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold text-fg">{e.title}</h3>
                  {e.period && <span className="font-mono text-xs text-fg-subtle">{e.period}</span>}
                </div>
                {e.organization && <p className="mt-1 text-sm text-electric-300">{e.organization}</p>}
                <p className="mt-3 leading-relaxed text-fg-muted">{e.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {e.highlights.map((h) => (
                    <li key={h} className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs text-fg-muted">{h}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
