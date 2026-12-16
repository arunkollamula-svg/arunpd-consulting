import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { site } from '../config/site'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import NeuralCanvas from '../components/hero/NeuralCanvas'
import AgentTrace from '../components/hero/AgentTrace'
import Aurora from '../components/ui/Aurora'
import HeroTitle from '@/components/hero/HeroTitle'
import ShinyText from '@/components/reactbits/ShinyText'
import Magnetic from '../components/motion/Magnetic'
import CountUp from '../components/motion/CountUp'
import useTilt from '../components/motion/useTilt'

const facts = [
  { value: '15+', label: 'Years of software engineering' },
  { value: 'FinTech', label: 'Digital payments & banking' },
  { value: 'AI × Cloud', label: 'Agents, RAG, sovereign infra' },
]

export default function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const tilt = useTilt({ max: 5 })
  // Scroll parallax: three depths move at different speeds as the hero leaves the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const traceY = useTransform(scrollYProgress, [0, 1], [0, -190])
  const traceRotate = useTransform(scrollYProgress, [0, 1], [0, 8])
  // Entrance stagger is pure CSS (.hero-rise), so the hero is visible before any JavaScript runs.
  const rise = (i) => `${0.1 + i * 0.09}s`

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-32 pb-20">
      <motion.div
        className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_42%,transparent_76%)]"
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
      >
        <div className="grid-bg absolute inset-0" />
        <NeuralCanvas className="absolute inset-0 opacity-80" />
        <Aurora variant="hero" />
      </motion.div>

      <Container>
        <motion.div style={reduce ? undefined : { y: textY, opacity: fade }}>
        <motion.p className="hero-rise surface-glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs text-fg-muted" style={{ animationDelay: rise(0) }}>
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          <ShinyText text="Open to consulting engagements & senior Applied AI roles" color="#a3a9ba" shineColor="#ffffff" speed={2.6} delay={2.5} />
        </motion.p>

        <HeroTitle />
        </motion.div>

        <motion.div style={reduce ? undefined : { opacity: fade }} className="mt-10 grid items-start gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <motion.p className="hero-rise font-mono text-[0.78rem] tracking-wide text-electric-300/90 sm:text-sm" style={{ animationDelay: rise(3) }}>
              {site.person.positioning.join('  |  ')}
            </motion.p>

            <motion.p className="hero-rise mt-5 max-w-xl text-lg leading-relaxed text-fg-muted" style={{ animationDelay: rise(4) }}>
              I design and develop intelligent AI systems, autonomous agents, enterprise RAG applications, and sovereign cloud
              solutions that solve real-world business challenges.
            </motion.p>

            <motion.div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: rise(5) }}>
              <Magnetic>
                <Button to="/contact" size="lg" className="w-full sm:w-auto">
                  Let&apos;s Build Your AI Solution
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Button>
              </Magnetic>
              <Magnetic>
                <Button to="/#projects" size="lg" variant="secondary" className="w-full sm:w-auto">Explore My Projects</Button>
              </Magnetic>
            </motion.div>

            <motion.dl className="hero-rise mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/[0.07] pt-8" style={{ animationDelay: rise(6) }}>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="text-xl font-semibold text-fg sm:text-2xl">
                    {/^\d+\+?$/.test(f.value) ? <CountUp to={parseInt(f.value, 10)} suffix={f.value.endsWith('+') ? '+' : ''} /> : f.value}
                  </dd>
                  <dd className="mt-1 text-xs leading-snug text-fg-subtle sm:text-sm">{f.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="hidden justify-end lg:flex"
          >
            <motion.div style={reduce ? undefined : { y: traceY, rotateX: traceRotate, transformPerspective: 1200 }} className="w-full max-w-md">
              <motion.div {...tilt}>
                <AgentTrace />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
