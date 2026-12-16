import { Cloud, Cpu, Network } from 'lucide-react'
import { site } from '../config/site'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

const strengths = [
  {
    icon: Cpu,
    title: 'AI Engineering',
    body: 'Practical, production-oriented AI: agents, RAG and LLM applications built to work on real data inside real constraints.',
  },
  {
    icon: Network,
    title: 'Enterprise Architecture',
    body: 'Scalable, secure, integrated business systems — the APIs, data flows and controls that AI has to live within.',
  },
  {
    icon: Cloud,
    title: 'Cloud & Sovereign Infrastructure',
    body: 'Secure cloud environments, migrations and private infrastructure where data residency and control matter.',
  },
]

const journey = ['Software Engineering', 'FinTech & Payments', 'Enterprise Architecture', 'Cloud Engineering', 'Applied AI']

export default function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            id="about-title"
            eyebrow="About"
            title={[{ text: 'Fifteen years of engineering.' }, { text: 'Now applied to intelligence.', className: 'text-fg-muted' }]}
          />
          <Reveal delay={0.1} className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-fg-muted">
            <p>
              I’m <strong className="font-medium text-fg">{site.person.name}</strong> — an applied AI engineer and enterprise
              solutions architect. For more than fifteen years I have built production software, much of it in financial
              technology, where systems handle real money, real regulation and no tolerance for downtime.
            </p>
            <p>
              That background shapes how I approach AI. I focus on what actually reaches production: agents that integrate
              safely with enterprise systems, RAG applications that cite their sources, and private or sovereign deployments
              for organisations that cannot send their data elsewhere.
            </p>
            <p>
              I work with enterprises, banks, FinTechs, government bodies and technology companies — from strategy and
              architecture through to hands-on delivery.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <p className="eyebrow mb-4">The path</p>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-3 text-sm">
              {journey.map((j, i) => (
                <li key={j} className="flex items-center gap-2">
                  <span className={`rounded-full border px-3 py-1.5 ${i === journey.length - 1 ? 'border-electric-400/40 bg-electric-500/10 text-electric-300' : 'border-white/10 text-fg-muted'}`}>
                    {j}
                  </span>
                  {i < journey.length - 1 && <span className="text-fg-subtle" aria-hidden="true">→</span>}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="space-y-4">
          {strengths.map((s, i) => (
            <Reveal key={s.title} delay={0.08 * i} className="surface flex gap-5 p-6 sm:p-7">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-ink-800 text-electric-300">
                <s.icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[0.68rem] text-fg-subtle">0{i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-fg">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-fg-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.3} className="flex flex-wrap gap-2 pt-2">
            {site.person.roles.map((r) => (
              <span key={r} className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs text-fg-muted">{r}</span>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
