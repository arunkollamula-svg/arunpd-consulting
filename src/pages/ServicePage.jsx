import { Link, useParams } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { getServicePage, servicePages } from '../data/servicePages'
import { projects } from '../data/projects'
import { regions } from '../data/regions'
import { engagementProcess } from '../data/process'
import { site } from '../config/site'
import { getIcon } from '../components/icons/registry'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import TextReveal from '../components/ui/TextReveal'
import ProjectCard from '../components/projects/ProjectCard'
import ServiceVisual from '../components/services/ServiceVisual'
import Tilt3D from '../components/motion/Tilt3D'
import NotFound from './NotFound'

// Contact-form "Service Required" option to pre-select for each page.
const contactService = { 'ai-agents': 'AI Agents', rag: 'RAG Applications', 'generative-ai': 'AI Development', 'sovereign-ai': 'Sovereign AI', 'ai-development': 'AI Development', cloud: 'Cloud Consulting', fintech: 'FinTech Solutions' }

// Service landing page: /services/<slug>
export default function ServicePage() {
  const { slug } = useParams()
  const page = getServicePage(slug)
  if (!page) return <NotFound />

  const url = `${site.url}/services/${page.slug}`
  const Icon = getIcon(page.icon)
  const related = page.projects.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
  const contactHref = `/contact?service=${encodeURIComponent(contactService[page.slug] ?? 'Other')}`
  const others = servicePages.filter((s) => s.slug !== page.slug)

  return (
    <>
      <Seo
        title={page.seoTitle}
        description={page.description}
        path={`/services/${page.slug}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              '@id': `${url}#service`,
              name: page.label,
              description: page.description,
              url,
              serviceType: page.label,
              provider: { '@id': `${site.url}/#person` },
              areaServed: ['United States', 'United Kingdom', 'Europe', 'Middle East'],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: page.label,
                itemListElement: page.deliverables.map((d) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: d } })),
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services` },
                { '@type': 'ListItem', position: 3, name: page.label, item: url },
              ],
            },
          ],
        }}
      />

      <section aria-labelledby="service-title" className="relative overflow-hidden pt-36 pb-16">
        <div aria-hidden="true" className="grid-bg absolute inset-x-0 top-0 h-[520px]" />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] xl:gap-16">
          <div>
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-fg-subtle">
            <Link to="/" className="hover:text-fg">Home</Link> <span aria-hidden="true">/</span>{' '}
            <Link to="/services" className="hover:text-fg">Services</Link> <span aria-hidden="true">/</span> {page.label}
          </nav>
          <div className="mt-8 flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500/40 to-violet-500/15 text-electric-200 ring-1 ring-white/10">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <p className="eyebrow">{page.eyebrow}</p>
          </div>
          <TextReveal
            as="h1"
            id="service-title"
            onMount
            className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.05] sm:text-5xl xl:text-[3.6rem]"
            segments={page.title}
          />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">{page.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to={contactHref} size="lg">
              Discuss your project <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
            <Button to="/projects" size="lg" variant="secondary">See projects</Button>
          </div>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-electric-500/20 via-violet-500/15 to-cyan-400/10 blur-3xl" />
            <Tilt3D>
              <div className="surface ai-panel relative overflow-hidden p-0">
                <ServiceVisual variant={page.slug} label={`Illustrative animated diagram: ${page.label}`} />
              </div>
            </Tilt3D>
          </div>
        </Container>
      </section>

      <section aria-labelledby="service-uses" className="py-16">
        <Container>
          <h2 id="service-uses" className="text-3xl font-semibold sm:text-4xl">What I build</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {page.useCases.map((u, i) => (
              <Reveal as="li" key={u.title} delay={i * 0.06} className="surface p-6 sm:p-7">
                <h3 className="text-lg font-semibold text-fg">{u.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-fg-muted">{u.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="service-scope" className="py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="service-scope" className="text-3xl font-semibold sm:text-4xl">Services included</h2>
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {page.deliverables.map((d) => (
                <li key={d} className="flex gap-2.5 text-[0.98rem] leading-snug text-fg/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-electric-400" aria-hidden="true" /> {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">How I approach it</h2>
            <ul className="mt-8 space-y-4">
              {page.approach.map((a) => (
                <li key={a} className="flex gap-3 text-[1.02rem] leading-relaxed text-fg/90">
                  <Check className="mt-1 size-4 shrink-0 text-violet-400" aria-hidden="true" /> {a}
                </li>
              ))}
            </ul>
            <h3 className="eyebrow mt-10">Technology</h3>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
              {page.stack.map((t) => (
                <li key={t} className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[0.72rem] text-fg-muted">{t}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="service-process" className="py-16">
        <Container>
          <h2 id="service-process" className="text-3xl font-semibold sm:text-4xl">How an engagement works</h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engagementProcess.map((s, i) => (
              <Reveal as="li" key={s.step} delay={i * 0.06} className="surface p-6">
                <p className="font-mono text-xs text-electric-400">{s.step} · {s.duration}</p>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-fg-muted">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="service-projects" className="py-16">
          <Container>
            <h2 id="service-projects" className="text-3xl font-semibold sm:text-4xl">Related projects</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {related.map((p, i) => <ProjectCard key={p.slug} project={p} delay={i * 0.08} />)}
            </div>
          </Container>
        </section>
      )}

      <section aria-labelledby="service-faq" className="py-16">
        <Container className="max-w-3xl">
          <h2 id="service-faq" className="text-3xl font-semibold sm:text-4xl">Frequently asked questions</h2>
          <dl className="mt-8 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {page.faqs.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="text-lg font-medium text-fg">{f.q}</dt>
                <dd className="mt-2 leading-relaxed text-fg-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <Button to={contactHref} size="lg">
              Start a conversation <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>

      <section aria-labelledby="service-more" className="pt-8 pb-28">
        <Container className="space-y-8">
          <div>
            <h2 id="service-more" className="eyebrow">Other services</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-fg-muted transition-colors hover:border-white/25 hover:text-fg">
                    {s.label} <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">Working with teams in</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {regions.map((r) => (
                <li key={r.slug}>
                  <Link to={`/locations/${r.slug}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-fg-muted transition-colors hover:border-white/25 hover:text-fg">
                    {r.name} <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  )
}
