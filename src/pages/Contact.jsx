import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ArrowUpRight, Globe, Mail, Phone } from 'lucide-react'
import { site } from '../config/site'
import { getProject } from '../data/projects'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import TextReveal from '../components/ui/TextReveal'
import ContactForm from '../components/contact/ContactForm'
import { LinkedInIcon, WhatsAppIcon } from '../components/icons/Brand'

export default function Contact() {
  const [params] = useSearchParams()
  const { contact, person } = site
  // The page is pre-rendered without a query string, so read ?project / ?service only after hydration.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const project = mounted ? getProject(params.get('project') ?? '') : null
  const service = mounted ? params.get('service') ?? '' : ''

  const channels = [
    { Icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}`, cta: 'Send an email' },
    { Icon: WhatsAppIcon, label: 'WhatsApp', value: contact.phone, href: contact.whatsapp, cta: 'Chat on WhatsApp' },
    { Icon: Phone, label: 'Phone', value: contact.phone, href: contact.phoneHref, cta: 'Call' },
    { Icon: LinkedInIcon, label: 'LinkedIn', value: 'in/arunmca1', href: contact.linkedin, cta: 'View profile' },
    { Icon: Globe, label: 'Website', value: 'arunpd.com', href: contact.website, cta: 'arunpd.com' },
  ]

  return (
    <>
      <Seo
        title="Contact — Start Your AI or Cloud Project"
        path="/contact"
        description="Contact Arun P Divakaran about AI agent development, RAG applications, sovereign AI, private LLM deployment, cloud migration, cloud consulting or FinTech solutions."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          url: `${site.url}/contact`,
          mainEntity: { '@type': 'Person', name: person.name, email: contact.email, telephone: contact.phone },
        }}
      />
      <section className="relative overflow-hidden pt-36 pb-28" aria-labelledby="contact-title">
        <div aria-hidden="true" className="grid-bg absolute inset-x-0 top-0 h-[520px]" />
        <Container className="relative grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <p className="eyebrow">Contact</p>
            <TextReveal
              as="h1"
              id="contact-title"
              onMount
              className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-5xl"
              segments={[{ text: 'Let\u2019s build something' }, { text: 'intelligent.', className: 'text-gradient' }]}
            />
            <p className="mt-6 text-lg leading-relaxed text-fg-muted">
              Tell me about the problem you&apos;re solving. I&apos;ll reply personally with initial thoughts and, if it&apos;s a
              fit, suggest a short call to explore it further.
            </p>

            <ul className="mt-10 space-y-2">
              {channels.map(({ Icon, label, value, href, cta }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="spotlight group flex items-center gap-4 rounded-2xl border border-white/[0.07] p-4 transition-colors hover:border-white/20 hover:bg-white/[0.02]"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-ink-850 text-electric-300">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[0.66rem] uppercase tracking-[0.14em] text-fg-subtle">{label}</span>
                      <span className="block truncate text-fg">{value}</span>
                    </span>
                    <span className="hidden text-xs text-fg-subtle transition-colors group-hover:text-electric-300 sm:block">{cta}</span>
                    <ArrowUpRight className="size-4 text-fg-subtle transition-colors group-hover:text-electric-300" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            {person.location && <p className="mt-8 font-mono text-xs text-fg-subtle">{person.location}</p>}
          </div>

          <Reveal className="surface !rounded-3xl p-6 sm:p-10">
            <h2 className="text-xl font-semibold text-fg">Project inquiry</h2>
            {project && (
              <p className="mt-2 text-sm text-fg-muted">Regarding: <span className="text-electric-300">{project.title}</span></p>
            )}
            <div className="mt-8">
              <ContactForm defaultService={service} />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
