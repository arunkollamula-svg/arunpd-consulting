import { HardDrive, KeyRound, MapPin, WifiOff } from 'lucide-react'
import { servicesBySection } from '../data/services'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import ServiceCard from '../components/ui/ServiceCard'
import Reveal from '../components/ui/Reveal'

const pillars = [
  { icon: MapPin, title: 'Data stays in jurisdiction', body: 'Inference, embeddings and storage within your residency boundary.' },
  { icon: KeyRound, title: 'Models you control', body: 'Open-source and self-hosted models — no third-party API dependency.' },
  { icon: WifiOff, title: 'Air-gap ready', body: 'Architectures that operate without any external connectivity.' },
  { icon: HardDrive, title: 'Your infrastructure', body: 'On-premises, private cloud or hybrid sovereign cloud.' },
]

export default function SovereignAI() {
  const [sovereign] = servicesBySection('sovereign')
  return (
    <Section id="sovereign-ai" labelledBy="sovereign-title" className="overflow-hidden">
      <div className="relative grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <ServiceCard service={sovereign} columns={2} className="order-2 self-start lg:order-1" />
        <div className="order-1 lg:order-2">
          <SectionHeading
            id="sovereign-title"
            eyebrow="Sovereign AI & Private AI"
            title="Modern AI, without giving up control."
            intro="Banks, governments and energy companies often cannot send sensitive data to public AI services. Sovereign AI brings large-language-model capability inside your own boundary."
          />
          <Reveal delay={0.1} className="relative mt-10 rounded-2xl border border-dashed border-violet-400/35 p-5 pt-7">
            <span className="absolute -top-2.5 left-5 bg-ink-950 px-2 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-violet-300">Your sovereign boundary</span>
            <dl className="grid gap-5 sm:grid-cols-2">
              {pillars.map((p) => (
                <div key={p.title}>
                  <dt className="flex items-center gap-2 text-sm font-medium text-fg">
                    <p.icon className="size-4 text-violet-400" strokeWidth={1.8} aria-hidden="true" /> {p.title}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-fg-muted">{p.body}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
