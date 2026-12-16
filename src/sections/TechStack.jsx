import { techStack } from '../data/stack'
import { getIcon } from '../components/icons/registry'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

export default function TechStack() {
  const all = techStack.flatMap((g) => g.items)
  return (
    <Section id="stack" labelledBy="stack-title" className="overflow-hidden">
      <SectionHeading id="stack-title" eyebrow="Technology Stack" title="The tools behind the work." align="center" />

      <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...all, ...all].map((t, i) => (
            <span key={i} className="rounded-full border border-white/[0.07] px-4 py-2 font-mono text-xs whitespace-nowrap text-fg-subtle">{t}</span>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {techStack.map((g, i) => {
          const Icon = getIcon(g.icon)
          return (
            <Reveal key={g.group} delay={i * 0.06} className="surface p-6">
              <div className="flex items-center gap-2.5">
                <Icon className="size-4 text-electric-400" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="text-sm font-semibold text-fg">{g.group}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li key={t} className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[0.8rem] text-fg-muted">{t}</li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
