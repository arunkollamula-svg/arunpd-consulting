import { cloudPlatforms, cloudServices } from '../data/cloud'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import ServiceCard from '../components/ui/ServiceCard'
import Reveal from '../components/ui/Reveal'

export default function Cloud() {
  return (
    <Section id="cloud" labelledBy="cloud-title" className="border-t border-white/[0.05]">
      <SectionHeading
        id="cloud-title"
        eyebrow="Cloud Engineering & Sovereign Cloud"
        title="Infrastructure that is secure, resilient — and yours."
        intro="Cloud architecture, migration and modernisation for organisations that need reliability at scale, with data residency and regulatory requirements designed in from the start."
      />
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {cloudServices.map((s, i) => (
          <ServiceCard key={s.id} service={s} delay={i * 0.08} />
        ))}
      </div>

      <Reveal delay={0.1} className="mt-16">
        <h3 className="eyebrow mb-6">Cloud platforms &amp; technologies</h3>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {cloudPlatforms.map((p) => (
            <li key={p.name} className="spotlight group flex items-center justify-between rounded-xl border border-white/[0.07] bg-ink-950/40 px-4 py-3.5 transition-colors hover:border-white/15 hover:bg-white/[0.035]">
              <span className="text-sm font-medium text-fg/90">{p.name}</span>
              <span className="font-mono text-[0.64rem] text-fg-subtle transition-colors group-hover:text-electric-300">{p.short}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
