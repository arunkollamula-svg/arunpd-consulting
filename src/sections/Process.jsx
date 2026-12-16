import { useEffect, useRef } from 'react'
import { engagementModels, engagementProcess } from '../data/process'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import TiltReveal from '../components/motion/TiltReveal'
import { loadGsap } from '@/lib/gsapLoader'

// Desktop + motion-OK + tall enough to hold the pinned block on screen.
const PIN_QUERY = '(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)'

export default function Process() {
  const pinRef = useRef(null)

  // GSAP ScrollTrigger: pin the steps and scrub a timeline — the rail fills and each step lights up in turn.
  // GSAP is only downloaded when this desktop effect can actually run.
  useEffect(() => {
    if (!window.matchMedia(PIN_QUERY).matches) return
    let ctx = null
    let alive = true
    loadGsap().then(({ gsap }) => {
      if (!alive || !pinRef.current) return
      ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add(PIN_QUERY, () => {
        const steps = gsap.utils.toArray('.process-step')
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'center center',
            end: '+=120%',
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        })
        tl.fromTo('.process-rail-fill', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: steps.length }, 0)
        steps.forEach((step, i) => {
          tl.fromTo(step, { opacity: 0.22, y: 28 }, { opacity: 1, y: 0, duration: 0.8 }, i)
          tl.fromTo(
            step.querySelector('.process-dot'),
            { borderColor: 'rgba(122,162,255,0.25)', boxShadow: '0 0 0 0 rgba(91,140,255,0)' },
            { borderColor: 'rgba(122,162,255,0.9)', boxShadow: '0 0 28px 2px rgba(91,140,255,0.55)', duration: 0.5 },
            i + 0.15,
          )
        })
        tl.to({}, { duration: 0.6 }) // brief hold on the completed state before unpinning
      })
      }, pinRef)
    })
    return () => { alive = false; ctx?.revert() }
  }, [])

  return (
    <Section id="process" labelledBy="process-title">
      <div ref={pinRef}>
        <SectionHeading
          id="process-title"
          eyebrow="Consulting & Engagement Process"
          title="From first conversation to production."
          intro="A clear, low-risk path that proves value early and keeps you in control of scope and budget."
          align="center"
        />
        <div className="relative mt-14">
          {/* Progress rail (desktop) — filled by the scroll-scrubbed timeline */}
          <div aria-hidden="true" className="relative mb-8 hidden h-px bg-white/10 lg:block">
            <div className="process-rail-fill absolute inset-0 origin-left bg-gradient-to-r from-electric-400 via-violet-400 to-cyan-300 shadow-[0_0_12px_rgba(91,140,255,0.8)]" />
          </div>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {engagementProcess.map((s, i) => (
              <TiltReveal max={7} as="li" key={s.step} delay={i * 0.08} className="surface relative p-6">
                <div className="process-step">
                  <div className="flex items-center justify-between">
                    <span className="process-dot flex size-11 items-center justify-center rounded-full border border-electric-400/30 bg-ink-900 font-mono text-sm text-electric-300">{s.step}</span>
                    <span className="font-mono text-[0.68rem] text-fg-subtle">{s.duration}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-fg">{s.title}</h3>
                  <p className="mt-2 text-[0.94rem] leading-relaxed text-fg-muted">{s.body}</p>
                </div>
              </TiltReveal>
            ))}
          </ol>
        </div>
      </div>
      <Reveal delay={0.1} className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-3">
        {engagementModels.map((m) => (
          <div key={m.title} className="bg-ink-950 p-6">
            <h3 className="text-sm font-semibold text-fg">{m.title}</h3>
            <p className="mt-1.5 text-sm text-fg-muted">{m.body}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
