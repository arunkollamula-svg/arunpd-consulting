import { engagementModels, engagementProcess } from '../data/process'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import TiltReveal from '../components/motion/TiltReveal'

export default function Process() {
  return (
    <Section id="process" labelledBy="process-title">
      <SectionHeading
        id="process-title"
        eyebrow="Consulting & Engagement Process"
        title="From first conversation to production."
        intro="A clear, low-risk path that proves value early and keeps you in control of scope and budget."
        align="center"
      />
      <div className="relative mt-16">
      <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {engagementProcess.map((s, i) => (
          <TiltReveal max={7} as="li" key={s.step} delay={i * 0.08} className="surface relative p-6">
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-full border border-electric-400/30 bg-ink-900 font-mono text-sm text-electric-300">{s.step}</span>
              <span className="font-mono text-[0.68rem] text-fg-subtle">{s.duration}</span>
            </div>
            <h3 className="mt-6 text-lg font-semibold text-fg">{s.title}</h3>
            <p className="mt-2 text-[0.94rem] leading-relaxed text-fg-muted">{s.body}</p>
          </TiltReveal>
        ))}
      </ol>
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
