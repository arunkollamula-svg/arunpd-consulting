import { Link } from 'react-router'
import { ArrowRight, Mail } from 'lucide-react'
import { regions } from '../data/regions'
import { site } from '../config/site'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import TextReveal from '../components/ui/TextReveal'
import Magnetic from '../components/motion/Magnetic'
import { WhatsAppIcon } from '../components/icons/Brand'

export default function ContactCTA() {
  return (
    <section id="contact" aria-labelledby="cta-title" className="relative py-24 sm:py-32">
      <Container>
        <Reveal className="surface relative isolate overflow-hidden !rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(61,109,242,0.28),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(155,107,255,0.2),transparent_55%)]" />
          <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10 opacity-60" />
          <p className="eyebrow">Contact</p>
          <TextReveal
            as="h2"
            id="cta-title"
            className="mx-auto mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl"
            segments={[{ text: 'Let\u2019s build something' }, { text: 'intelligent.', className: 'text-gradient' }]}
          />
          <p className="mx-auto mt-6 max-w-2xl text-lg text-fg-muted">
            Whether you are exploring your first AI use case, planning a sovereign deployment or modernising cloud
            infrastructure, I&apos;d be glad to talk it through.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Magnetic>
              <Button to="/contact" size="lg" className="w-full sm:w-auto">
                Start a project <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button href={site.contact.whatsapp} size="lg" variant="secondary" className="w-full sm:w-auto">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </Button>
            </Magnetic>
            <Magnetic>
              <Button href={`mailto:${site.contact.email}`} size="lg" variant="secondary" className="w-full sm:w-auto">
                <Mail className="size-4" aria-hidden="true" /> Email
              </Button>
            </Magnetic>
          </div>
          <p className="mt-10 text-sm text-fg-subtle">
            Working remotely with teams in{' '}
            {regions.map((r, i) => (
              <span key={r.slug}>
                {i > 0 && (i === regions.length - 1 ? ' and ' : ', ')}
                <Link to={`/locations/${r.slug}`} className="text-fg-muted underline decoration-white/20 underline-offset-4 transition-colors hover:text-fg">{r.name}</Link>
              </span>
            ))}
            .
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
