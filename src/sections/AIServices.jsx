import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { servicesBySection } from '../data/services'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import ServiceCard from '../components/ui/ServiceCard'
import Reveal from '../components/ui/Reveal'
import ModelLab from '../components/ai/ModelLab'

const jump = [
  { label: 'Agentic AI & Autonomous Systems', href: '/#agentic' },
  { label: 'Generative AI & RAG', href: '/#genai' },
  { label: 'Sovereign & Private AI', href: '/#sovereign-ai' },
]

export default function AIServices() {
  return (
    <Section id="ai-services" labelledBy="ai-services-title" className="border-t border-white/[0.05]">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          id="ai-services-title"
          eyebrow="AI & Machine Learning Services"
          title="AI that earns its place in production."
          intro="From a focused proof of concept to an enterprise-wide AI architecture — engineered around your data, your systems and a measurable outcome."
        />
        <Reveal delay={0.1} as="nav" aria-label="AI service areas" className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
          {jump.map((j) => (
            <Link key={j.href} to={j.href} className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-xs text-fg-muted transition-colors hover:border-white/25 hover:text-fg">
              {j.label} <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          ))}
        </Reveal>
      </div>
      <Reveal delay={0.1} className="mt-14">
        <ModelLab />
      </Reveal>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {servicesBySection('ai').map((s, i) => (
          <ServiceCard key={s.id} service={s} delay={i * 0.08} columns={2} />
        ))}
      </div>
    </Section>
  )
}
