import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import ProjectVisual from './ProjectVisual'
import StatusBadge from './StatusBadge'
import TiltReveal from '../motion/TiltReveal'

// headingLevel: 3 under a section h2 (home page), 2 directly under the page h1 (/projects).
export default function ProjectCard({ project, delay = 0, large = false, headingLevel = 3 }) {
  const H = `h${headingLevel}`
  return (
    <TiltReveal max={large ? 3 : 5} as="article" delay={delay} className={`surface group flex flex-col overflow-hidden transition-colors duration-300 hover:border-white/20 ${large ? 'lg:col-span-2' : ''}`}>
      <Link to={`/projects/${project.slug}`} className="flex flex-1 flex-col focus-visible:outline-offset-[-2px]">
        <div className={`relative overflow-hidden border-b border-white/[0.06] ${large ? 'aspect-[5/3] lg:aspect-[16/7]' : 'aspect-[5/3]'}`}>
          <ProjectVisual type={project.visual} image={project.image} title={project.title} className="transition-transform duration-700 group-hover:scale-[1.03]" />
          <StatusBadge status={project.status} className="absolute top-4 left-4 backdrop-blur-md" />
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-fg-subtle">{project.domain}</p>
          <div className="mt-2 flex items-start justify-between gap-4">
            <H className="text-xl font-semibold text-fg">{project.title}</H>
            <ArrowUpRight className="size-5 shrink-0 text-fg-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric-300" aria-hidden="true" />
          </div>
          <p className="mt-1 text-sm font-medium text-electric-300/90">{project.tagline}</p>
          <p className="mt-4 flex-1 text-[0.94rem] leading-relaxed text-fg-muted">{project.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {project.stack.slice(0, large ? 6 : 4).map((t) => (
              <li key={t} className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1 font-mono text-[0.68rem] text-fg-muted">{t}</li>
            ))}
          </ul>
        </div>
      </Link>
    </TiltReveal>
  )
}
