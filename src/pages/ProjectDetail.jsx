import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { getProject, projects, projectStatus } from '../data/projects'
import { site } from '../config/site'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import ProjectVisual from '../components/projects/ProjectVisual'
import StatusBadge from '../components/projects/StatusBadge'
import NotFound from './NotFound'
import TextReveal from '../components/ui/TextReveal'

const statusNote = {
  working: 'This is a working implementation that runs end-to-end.',
  prototype: 'This is a prototype: the core works, but it is not production-hardened.',
  architecture: 'This is an architecture demonstration: a reference design, partially built to prove the approach.',
  concept: 'This is a concept: architecture and thinking, not yet a built system.',
}

const linkLabels = { demo: 'Live demo', repo: 'Source code', caseStudy: 'Case study' }

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFound />

  const idx = projects.indexOf(project)
  const next = projects[(idx + 1) % projects.length]
  const links = Object.entries(project.links ?? {}).filter(([, v]) => v)

  return (
    <>
      <Seo
        title={`${project.title} — ${project.tagline}`}
        description={project.summary}
        path={`/projects/${project.slug}`}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          headline: project.tagline,
          description: project.summary,
          url: `${site.url}/projects/${project.slug}`,
          creativeWorkStatus: projectStatus[project.status]?.label,
          keywords: project.stack.join(', '),
          author: { '@type': 'Person', name: site.person.name, url: site.url },
        }}
      />
      <article className="pt-32 pb-24">
        <Container>
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden="true" /> All projects
          </Link>

          <header className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={project.status} />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">{project.domain}</span>
            </div>
            <TextReveal as="h1" onMount className="mt-5 text-4xl font-semibold sm:text-5xl lg:text-6xl" segments={project.title} />
            <p className="mt-4 text-xl text-electric-300">{project.tagline}</p>
            <p className="mt-6 text-lg leading-relaxed text-fg-muted">{project.summary}</p>
          </header>

          <Reveal className="surface mt-12 aspect-[16/8] overflow-hidden">
            <ProjectVisual type={project.visual} image={project.image} title={project.title} />
          </Reveal>

          <div className="mt-16 grid gap-14 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <h2 className="text-2xl font-semibold">Overview</h2>
              <div className="mt-5 space-y-5 text-[1.05rem] leading-relaxed text-fg-muted">
                {project.description.map((p, i) => <p key={i}>{p}</p>)}
              </div>

              <h2 className="mt-14 text-2xl font-semibold">Capabilities</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {project.capabilities.map((c) => (
                  <li key={c} className="surface flex gap-3 p-4 text-[0.95rem] text-fg/90">
                    <Check className="mt-0.5 size-4 shrink-0 text-electric-400" aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>

              <h2 className="mt-14 text-2xl font-semibold">Architecture</h2>
              <ol className="mt-6 space-y-2">
                {project.architecture.map((a, i) => (
                  <li key={a} className="flex items-center gap-4 rounded-xl border border-white/[0.07] px-4 py-3.5">
                    <span className="font-mono text-xs text-electric-400">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-fg/90">{a}</span>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <div className="surface p-6">
                <h2 className="eyebrow">Maturity</h2>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{statusNote[project.status]}</p>
              </div>
              <div className="surface p-6">
                <h2 className="eyebrow">Technology</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <li key={t} className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-xs text-fg-muted">{t}</li>
                  ))}
                </ul>
              </div>
              {links.length > 0 && (
                <div className="surface space-y-2 p-6">
                  <h2 className="eyebrow mb-3">Links</h2>
                  {links.map(([k, href]) => (
                    <a key={k} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-lg px-1 py-1.5 text-sm text-fg hover:text-electric-300">
                      {linkLabels[k] ?? k} <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
              <div className="surface p-6">
                <p className="text-sm text-fg-muted">Interested in something similar for your organisation?</p>
                <Button to={`/contact?project=${project.slug}`} className="mt-4 w-full">Discuss a project</Button>
              </div>
            </aside>
          </div>

          <div className="hairline mt-20" />
          <Link to={`/projects/${next.slug}`} className="group mt-10 flex items-center justify-between gap-6">
            <div>
              <p className="eyebrow">Next project</p>
              <p className="mt-2 text-2xl font-semibold text-fg transition-colors group-hover:text-electric-300">{next.title}</p>
            </div>
            <ArrowRight className="size-6 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-electric-300" aria-hidden="true" />
          </Link>
        </Container>
      </article>
    </>
  )
}
