import { fintechCapabilities, paymentRails } from '../data/fintech'
import { getIcon } from '../components/icons/registry'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import TiltReveal from '../components/motion/TiltReveal'

export default function FinTech() {
  return (
    <Section id="fintech" labelledBy="fintech-title" className="overflow-hidden">
      <div className="relative grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <SectionHeading
            id="fintech-title"
            eyebrow="FinTech & Enterprise Solutions"
            title="Where payments expertise meets modern AI."
            intro="Most AI engineers have never shipped a payment integration. I spent years doing exactly that — wallets, gateways, card schemes and reconciliation. It is the difference between an AI demo and AI that can be trusted with financial operations."
          />
          <Reveal delay={0.1} className="surface mt-10 p-6">
            <p className="eyebrow">Payment rails integrated</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {paymentRails.map((r) => (
                <li key={r} className="rounded-lg border border-electric-400/20 bg-electric-500/[0.07] px-3 py-1.5 text-sm text-electric-300">{r}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ul className="grid grid-cols-2 gap-3 self-center lg:grid-cols-3">
          {fintechCapabilities.map((c, i) => {
            const Icon = getIcon(c.icon)
            return (
              <TiltReveal max={9} as="li" key={c.title} delay={0.04 * i} className="surface flex flex-col gap-3 p-4 transition-colors hover:border-white/15 sm:gap-4 sm:p-5">
                <Icon className="size-5 text-electric-400" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-sm font-medium leading-snug text-fg sm:text-[0.95rem]">{c.title}</span>
              </TiltReveal>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
