import { servicesBySection } from '../data/services'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import ServiceCard from '../components/ui/ServiceCard'
import Reveal from '../components/ui/Reveal'
import RagDemo from '../components/ai/RagDemo'

export default function GenAI() {
  return (
    <Section id="genai" labelledBy="genai-title" className="border-t border-white/[0.05]">
      <SectionHeading
        id="genai-title"
        eyebrow="Generative AI & RAG Solutions"
        title="LLMs grounded in your knowledge."
        intro="Generative AI is only as reliable as the context it reasons over. I build LLM applications and retrieval pipelines that answer from your own documents — and show their sources."
        align="center"
      />

      <Reveal delay={0.1} className="mt-12">
        <RagDemo />
      </Reveal>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {servicesBySection('genai').map((s, i) => (
          <ServiceCard key={s.id} service={s} delay={i * 0.08} columns={2} />
        ))}
      </div>
    </Section>
  )
}
