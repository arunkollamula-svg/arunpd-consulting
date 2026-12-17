import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { servicePages } from '../data/servicePages'
import { site } from '../config/site'
import { getIcon } from '../components/icons/registry'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import TextReveal from '../components/ui/TextReveal'

// Services hub: /services
export default function Services() {
  const description =
    'AI and cloud consulting services: AI agent development, RAG, generative AI and LLM applications, sovereign AI and private LLMs, cloud architecture and migration, and FinTech and payments engineering.'
  return (
    <>
      <Seo
        title="AI & Cloud Consulting Services — AI Agents, RAG, Sovereign AI"
        description={description}
        path="/services"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ItemList',
              name: 'Services',
              itemListElement: servicePages.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.label, url: `${site.url}/services/${s.slug}` })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services` },
              ],
            },
          ],
        }}
      />

      <section aria-labelledby="services-title" className="relative overflow-hidden pt-36 pb-12">
        <div aria-hidden="true" className="grid-bg absolute inset-x-0 top-0 h-[520px]" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-fg-subtle">
            <Link to="/" className="hover:text-fg">Home</Link> <span aria-hidden="true">/</span> Services
          </nav>
          <p className="eyebrow mt-8">Services</p>
          <TextReveal
            as="h1"
            id="services-title"
            onMount
            className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl"
            segments={[{ text: 'Applied AI and cloud engineering,' }, { text: 'from strategy to production.', className: 'text-gradient' }]}
          />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg-muted">
            I help enterprises, banks, FinTechs and public-sector teams build AI that works in production: agents, retrieval systems and
            private LLMs, on cloud and sovereign infrastructure designed for security and control.
          </p>
        </Container>
      </section>

      <section aria-label="All services" className="pb-28">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((s, i) => {
              const Icon = getIcon(s.icon)
              return (
                <Reveal as="li" key={s.slug} delay={(i % 3) * 0.06} className="surface group transition-colors hover:border-white/20">
                  <Link to={`/services/${s.slug}`} className="flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500/40 to-violet-500/15 text-electric-200 ring-1 ring-white/10">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <ArrowUpRight className="size-5 text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric-300" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 text-xl font-semibold text-fg">{s.label}</h2>
                    <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-fg-muted">{s.description}</p>
                  </Link>
                </Reveal>
              )
            })}
          </ul>
          <div className="mt-12">
            <Button to="/contact" size="lg">
              Discuss your project <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
