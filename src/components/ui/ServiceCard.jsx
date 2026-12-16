import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { getIcon } from '../icons/registry'
import Reveal from './Reveal'

// Card listing a service category with its full set of offerings.
export default function ServiceCard({ service, delay = 0, columns = 1, className = '' }) {
  const Icon = getIcon(service.icon)
  return (
    <Reveal
      as="article"
      delay={delay}
      className={`surface group overflow-hidden p-7 sm:p-8 ${className}`}
    >
      <div className="relative">
        <div className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-electric-500/20 to-violet-500/10 text-electric-300">
          <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <h3 className="mt-6 text-xl font-semibold text-fg">{service.title}</h3>
        <p className="mt-3 leading-relaxed text-fg-muted">{service.summary}</p>
        <div className="hairline my-6" />
        <motion.ul
          className={`grid gap-x-6 gap-y-2.5 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: delay + 0.2 } } }}
        >
          {service.items.map((item) => (
            <motion.li
              key={item}
              variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } }}
              className="flex items-start gap-2.5 text-[0.92rem] text-fg/85"
            >
              <Check className="mt-[3px] size-3.5 shrink-0 text-electric-400" strokeWidth={2.5} aria-hidden="true" />
              <span>{item}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </Reveal>
  )
}
