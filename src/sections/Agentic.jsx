import { Eye, GitBranch, UserCheck, Wrench } from 'lucide-react'
import { servicesBySection } from '../data/services'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import ServiceCard from '../components/ui/ServiceCard'
import Reveal from '../components/ui/Reveal'
import TiltReveal from '../components/motion/TiltReveal'
import AgentOrchestra from '../components/ai/AgentOrchestra'

const principles = [
  { icon: Wrench, title: 'Scoped tools', body: 'Each agent gets only the permissions and APIs its task requires.' },
  { icon: UserCheck, title: 'Human in the loop', body: 'Approval checkpoints wherever an action has financial or customer impact.' },
  { icon: Eye, title: 'Observable', body: 'Every plan, tool call and decision traced and auditable.' },
  { icon: GitBranch, title: 'Integrated', body: 'Built into your ERP, CRM, payment and internal systems — not beside them.' },
]

export default function Agentic() {
  const [agentic] = servicesBySection('agentic')
  return (
    <Section id="agentic" labelledBy="agentic-title" className="overflow-hidden">
      <div className="relative grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <SectionHeading
            id="agentic-title"
            eyebrow="Agentic AI & Autonomous Systems"
            title="Agents that act — safely, inside your business."
            intro="Autonomous agents become valuable when they can reason over a task, call the right tools and complete work across systems. They become trustworthy when that autonomy is engineered with boundaries."
          />
          <dl className="mt-10 grid gap-4 sm:grid-cols-2">
            {principles.map((p, i) => (
              <TiltReveal max={7} key={p.title} delay={0.06 * i} className="spotlight rounded-2xl border border-white/[0.07] bg-ink-950/40 p-5">
                <dt className="flex items-center gap-2.5 font-medium text-fg">
                  <p.icon className="size-4 text-violet-400" strokeWidth={1.8} aria-hidden="true" /> {p.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-fg-muted">{p.body}</dd>
              </TiltReveal>
            ))}
          </dl>
        </div>
        <ServiceCard service={agentic} columns={2} className="self-start" />
      </div>
      <Reveal delay={0.1} className="relative mt-14">
        <AgentOrchestra />
      </Reveal>
    </Section>
  )
}
