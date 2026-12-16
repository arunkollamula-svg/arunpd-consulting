import { useState } from 'react'
import { projects, projectStatus } from '../data/projects'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import ProjectCard from '../components/projects/ProjectCard'
import ContactCTA from '../sections/ContactCTA'

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const present = Object.keys(projectStatus).filter((k) => projects.some((p) => p.status === k))
  const list = filter === 'all' ? projects : projects.filter((p) => p.status === filter)

  return (
    <>
      <Seo
        title="Projects — AI Agents, RAG & Sovereign AI"
        path="/projects"
        description="AI projects by Arun P Divakaran: Islamic banking RAG copilot, payment operations AI, enterprise AI agents, RAG knowledge assistant and sovereign AI infrastructure."
      />
      <section className="relative overflow-hidden pt-36 pb-24" aria-labelledby="projects-page-title">
        <div aria-hidden="true" className="grid-bg absolute inset-x-0 top-0 h-[480px]" />
        <Container className="relative">
          <SectionHeading
            level={1}
            id="projects-page-title"
            eyebrow="Projects"
            title="AI systems, prototypes and architectures."
            intro="A body of work across agentic AI, retrieval-augmented generation, payments intelligence and sovereign infrastructure. Every project is labelled by its real maturity."
          />
          <div role="group" aria-label="Filter by status" className="mt-10 flex flex-wrap gap-2">
            {['all', ...present].map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={filter === k}
                onClick={() => setFilter(k)}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-fg-muted transition-colors hover:text-fg aria-pressed:border-electric-400/50 aria-pressed:bg-electric-500/10 aria-pressed:text-fg"
              >
                {k === 'all' ? `All (${projects.length})` : projectStatus[k].label}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => <ProjectCard headingLevel={2} key={p.slug} project={p} delay={(i % 3) * 0.06} />)}
          </div>
        </Container>
      </section>
      <ContactCTA />
    </>
  )
}
