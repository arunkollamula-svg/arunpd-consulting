import { ArrowRight } from 'lucide-react'
import { featuredProjects, projectStatus } from '../data/projects'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import ProjectCard from '../components/projects/ProjectCard'
import StatusBadge from '../components/projects/StatusBadge'
import Reveal from '../components/ui/Reveal'

export default function FeaturedProjects() {
  return (
    <Section id="projects" labelledBy="projects-title" className="border-t border-white/[0.05]">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          id="projects-title"
          eyebrow="Featured Projects"
          title="Built, prototyped and architected."
          intro="Each project is labelled honestly by maturity — from working implementations to architecture concepts."
        />
        <Button to="/projects" variant="secondary" className="self-start lg:self-auto">
          All projects <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Button>
      </div>
      <Reveal delay={0.05} className="mt-8 flex flex-wrap gap-2" aria-label="Project status legend">
        {Object.keys(projectStatus).map((k) => <StatusBadge key={k} status={k} />)}
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} delay={(i % 3) * 0.07} large={i === 0} />
        ))}
      </div>
    </Section>
  )
}
