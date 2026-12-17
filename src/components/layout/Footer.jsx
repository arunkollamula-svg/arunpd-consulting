import { Link } from 'react-router'
import { Mail, Phone } from 'lucide-react'
import { site } from '../../config/site'
import { regions } from '../../data/regions'
import Container from '../ui/Container'
import Logo from './Logo'
import { LinkedInIcon, WhatsAppIcon } from '../icons/Brand'

const columns = [
  {
    title: 'AI Services',
    links: [
      ['AI Development & Consulting', '/services/ai-development'],
      ['AI Agent Development', '/services/ai-agents'],
      ['RAG Development', '/services/rag'],
      ['Generative AI & LLMs', '/services/generative-ai'],
      ['Sovereign AI & Private LLMs', '/services/sovereign-ai'],
    ],
  },
  {
    title: 'Cloud & FinTech',
    links: [
      ['Cloud Architecture & Migration', '/services/cloud'],
      ['FinTech & Payments', '/services/fintech'],
      ['All services', '/services'],
    ],
  },
  {
    title: 'Regions',
    links: regions.map((r) => [r.name, `/locations/${r.slug}`]),
  },
  {
    title: 'Explore',
    links: [
      ['Projects', '/projects'],
      ['Experience', '/#experience'],
      ['Engagement Process', '/#process'],
      ['Contact', '/contact'],
    ],
  },
]

export default function Footer() {
  const { contact, person } = site
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-[0.94rem] leading-relaxed text-fg-muted">
              Designing, building and deploying intelligent AI systems and secure cloud infrastructure for enterprises,
              financial institutions and governments.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { href: contact.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
                { href: contact.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon },
                { href: `mailto:${contact.email}`, label: 'Email', Icon: Mail },
                { href: contact.phoneHref, label: 'Phone', Icon: Phone },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex size-10 items-center justify-center rounded-full border border-white/10 text-fg-muted transition-colors hover:border-white/25 hover:text-fg"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-fg-subtle">{c.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map(([label, to]) => (
                    <li key={label}>
                      <Link to={to} className="text-sm text-fg-muted transition-colors hover:text-fg">{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="hairline mt-14" />
        <div className="mt-8 flex flex-col gap-3 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {person.name}. All rights reserved.</p>
          <p className="font-mono">{person.positioning.join(' · ')}</p>
        </div>
      </Container>
    </footer>
  )
}
