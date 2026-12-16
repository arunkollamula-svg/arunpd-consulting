import { Link, useParams } from 'react-router'
import { ArrowRight, Check, Clock } from 'lucide-react'
import { getRegion, regions } from '../data/regions'
import { site } from '../config/site'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import TextReveal from '../components/ui/TextReveal'
import NotFound from './NotFound'

// Region landing page: /locations/usa, /locations/europe, /locations/middle-east
export default function Region() {
  const { region: slug } = useParams()
  const region = getRegion(slug)
  if (!region) return <NotFound />

  const url = `${site.url}/locations/${region.slug}`
  const others = regions.filter((r) => r.slug !== region.slug)

  return (
    <>
      <Seo
        title={region.seoTitle}
        description={region.description}
        path={`/locations/${region.slug}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              '@id': `${url}#service`,
              name: region.seoTitle,
              description: region.description,
              url,
              serviceType: region.focus.map((f) => f.title),
              areaServed: region.name,
              provider: { '@id': `${site.url}/#person` },
            },
            {
              '@type': 'FAQPage',
              mainEntity: region.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
                { '@type': 'ListItem', position: 2, name: region.name, item: url },
              ],
            },
          ],
        }}
      />

      <section aria-labelledby="region-title" className="relative overflow-hidden pt-36 pb-16">
        <div aria-hidden="true" className="grid-bg absolute inset-x-0 top-0 h-[520px]" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-fg-subtle">
            <Link to="/" className="hover:text-fg">Home</Link> <span aria-hidden="true">/</span> {region.name}
          </nav>
          <p className="eyebrow mt-8">{region.eyebrow}</p>
          <TextReveal
            as="h1"
            id="region-title"
            onMount
            className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl"
            segments={region.title}
          />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg-muted">{region.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/contact" size="lg">
              Discuss your project <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
            <Button to="/projects" size="lg" variant="secondary">See projects</Button>
          </div>
        </Container>
      </section>

      <section aria-labelledby="region-services" className="py-16">
        <Container>
          <h2 id="region-services" className="text-3xl font-semibold sm:text-4xl">What I build for teams in {region.short}</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {region.focus.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.06} className="surface p-6 sm:p-7">
                <h3 className="text-lg font-semibold text-fg">{f.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-fg-muted">{f.body}</p>
                <Link to={f.href} className="mt-4 inline-flex items-center gap-1.5 text-sm text-electric-300 hover:text-electric-400">
                  Learn more<span className="sr-only"> about {f.title}</span> <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="region-approach" className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="region-approach" className="text-3xl font-semibold sm:text-4xl">How I approach it</h2>
            <ul className="mt-8 space-y-4">
              {region.considerations.map((c) => (
                <li key={c} className="flex gap-3 text-[1.02rem] leading-relaxed text-fg/90">
                  <Check className="mt-1 size-4 shrink-0 text-electric-400" aria-hidden="true" /> {c}
                </li>
              ))}
            </ul>
          </div>
          <Reveal className="surface self-start p-6 sm:p-7">
            <Clock className="size-5 text-electric-300" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-semibold">Working together</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-fg-muted">{region.working}</p>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="region-faq" className="py-16">
        <Container className="max-w-3xl">
          <h2 id="region-faq" className="text-3xl font-semibold sm:text-4xl">Frequently asked questions</h2>
          <dl className="mt-8 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {region.faqs.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="text-lg font-medium text-fg">{f.q}</dt>
                <dd className="mt-2 leading-relaxed text-fg-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="region-other" className="pt-8 pb-28">
        <Container>
          <h2 id="region-other" className="eyebrow">Also working with</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {others.map((r) => (
              <li key={r.slug}>
                <Link to={`/locations/${r.slug}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-fg-muted transition-colors hover:border-white/25 hover:text-fg">
                  {r.name} <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
