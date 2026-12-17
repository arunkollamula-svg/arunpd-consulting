import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { motion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, Bot, Brain, Briefcase, Cloud, FolderKanban, Globe2, Landmark, Mail, MapPin, Menu,
  ShieldCheck, Sparkles, UserRound,
} from 'lucide-react'
import { site } from '../../config/site'
import { regions } from '../../data/regions'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Logo from './Logo'
import Magnetic from '../motion/Magnetic'
import { LinkedInIcon, WhatsAppIcon } from '../icons/Brand'
import { pauseSmoothScroll } from '@/lib/smoothScroll'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/shadcn/sheet'
import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger,
} from '@/components/shadcn/navigation-menu'

const spring = { type: 'spring', stiffness: 380, damping: 32 }
const ease = [0.22, 1, 0.36, 1]

// Services mega menu: each entry opens its /services/<page> landing page; `id` is the homepage section used by scroll-spy.
const services = [
  { id: 'ai-services', page: 'ai-development', label: 'Applied AI & ML', short: 'Applied AI', desc: 'Custom models built around a measurable problem.', Icon: Brain, tint: 'from-electric-500/40 to-electric-400/10 text-electric-300' },
  { id: 'agentic', page: 'ai-agents', label: 'Agentic AI', short: 'Agentic AI', desc: 'Agents that plan, use tools and act, safely.', Icon: Bot, tint: 'from-violet-500/40 to-violet-400/10 text-violet-300' },
  { id: 'genai', page: 'rag', label: 'Generative AI & RAG', short: 'GenAI & RAG', desc: 'LLM applications grounded in your knowledge.', Icon: Sparkles, tint: 'from-fuchsia-500/40 to-fuchsia-400/10 text-fuchsia-300' },
  { id: 'sovereign-ai', page: 'sovereign-ai', label: 'Sovereign AI', short: 'Sovereign AI', desc: 'Private AI that stays under your control.', Icon: ShieldCheck, tint: 'from-emerald-500/40 to-emerald-400/10 text-emerald-300' },
  { id: 'cloud', page: 'cloud', label: 'Cloud Engineering', short: 'Cloud', desc: 'Secure, resilient infrastructure and migration.', Icon: Cloud, tint: 'from-cyan-500/40 to-cyan-400/10 text-cyan-300' },
  { id: 'fintech', page: 'fintech', label: 'FinTech & Payments', short: 'FinTech', desc: 'Payments expertise meets modern AI.', Icon: Landmark, tint: 'from-amber-500/40 to-amber-400/10 text-amber-300' },
]
const serviceIds = services.map((s) => s.id)
const regionBlurb = {
  usa: 'AI & cloud consulting for US teams',
  europe: 'AI & cloud consulting across Europe',
  'middle-east': 'Based in Kuwait · GMT+3',
}
const spyIds = ['about', ...serviceIds, 'projects', 'experience']

// Scroll-spy: on the home page, the id of the section currently in the middle of the viewport.
function useActiveSection(enabled) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    if (!enabled) { setActive(null); return }
    const seen = new Map()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting)
        setActive(spyIds.find((id) => seen.get(id)) ?? null)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    spyIds.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [enabled])
  return active
}

// Gliding hover highlight + glowing gradient pill for the active item.
function PillBg({ hover, active }) {
  return (
    <>
      {hover && !active && <motion.span layoutId="nav-hover" transition={spring} className="absolute inset-0 rounded-full bg-white/[0.09]" />}
      {active && (
        <motion.span
          layoutId="nav-active"
          transition={spring}
          className="absolute inset-0 rounded-full bg-gradient-to-r from-electric-500/45 via-violet-500/35 to-cyan-400/30 shadow-[0_0_26px_-4px_rgba(91,140,255,0.8)] ring-1 ring-electric-300/50"
        />
      )}
    </>
  )
}

const pillItem = (active) =>
  `relative flex items-center whitespace-nowrap rounded-full px-3 py-2 text-[0.93rem] font-bold tracking-tight transition-colors duration-200 xl:px-4 ${active ? 'text-white' : 'text-fg/80 hover:text-white data-[state=open]:text-white'}`

function IconTile({ Icon, tint, className = 'size-10' }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ring-white/10 ${tint} ${className}`}>
      <Icon className="size-[1.15rem]" aria-hidden="true" />
    </span>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(null)
  const [menu, setMenu] = useState('')
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false); setMenu('') }, [pathname, hash])

  // Radix Dialog (Sheet) handles focus trap, Escape and body scroll lock; we only pause Lenis.
  useEffect(() => {
    pauseSmoothScroll(open)
    return () => pauseSmoothScroll(false)
  }, [open])

  // Hash/scroll-based highlighting starts after hydration (pre-rendered HTML has no hash or scroll position).
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const section = useActiveSection(mounted && pathname === '/')
  const current = mounted && pathname === '/' ? (section ?? (hash.slice(1) || null)) : null

  const top = [
    { id: 'about', label: 'About', href: '/#about', Icon: UserRound, active: current === 'about' },
    { id: 'services', label: 'Services', Icon: Sparkles, active: serviceIds.includes(current) || pathname.startsWith('/services') },
    { id: 'projects', label: 'Projects', href: '/projects', Icon: FolderKanban, active: pathname.startsWith('/projects') || current === 'projects' },
    { id: 'experience', label: 'Experience', href: '/#experience', Icon: Briefcase, active: current === 'experience' },
    { id: 'regions', label: 'Regions', Icon: Globe2, active: pathname.startsWith('/locations') },
  ]
  const mobileLinks = [
    { label: 'About', href: '/#about', active: current === 'about' },
    { label: 'Projects', href: '/projects', active: pathname.startsWith('/projects') || current === 'projects' },
    { label: 'Experience', href: '/#experience', active: current === 'experience' },
    { label: 'Contact', href: '/contact', active: pathname.startsWith('/contact') },
  ]
  const close = () => setOpen(false)

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'surface-glass !border-x-0 !border-t-0 border-b' : 'border-b border-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Logo />

        {/* Desktop: glass pill with a rotating gradient border, mega menu for services, regions dropdown */}
        <NavigationMenu viewport={false} value={menu} onValueChange={setMenu} delayDuration={80} aria-label="Primary" className="hidden lg:flex">
          <NavigationMenuList
            onMouseLeave={() => setHovered(null)}
            className="nav-pill gap-0.5 rounded-full bg-white/[0.045] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_10px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            {top.map(({ id, label, href, Icon, active }) => {
              const inner = (
                <>
                  <PillBg hover={hovered === id || menu === id} active={active} />
                  <span className="relative flex items-center gap-1.5">
                    <Icon className={`hidden size-4 xl:block ${active ? 'text-white' : 'text-electric-300/80'}`} aria-hidden="true" />
                    {label}
                  </span>
                </>
              )
              const hoverProps = { onMouseEnter: () => setHovered(id), onFocus: () => setHovered(id), onBlur: () => setHovered(null) }

              if (href) {
                return (
                  <NavigationMenuItem key={id}>
                    <NavigationMenuLink asChild active={active} className={pillItem(active)}>
                      <Link to={href} aria-current={active ? 'page' : undefined} {...hoverProps}>{inner}</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                )
              }

              return (
                <NavigationMenuItem key={id} value={id}>
                  <NavigationMenuTrigger className={pillItem(active)} {...hoverProps}>{inner}</NavigationMenuTrigger>
                  <NavigationMenuContent className={id === 'services' ? 'md:w-[min(44rem,calc(100vw-2rem))] p-3' : 'left-1/2 md:w-[22rem] -translate-x-1/2 p-2'}>
                    {id === 'services' ? (
                      <div className="grid grid-cols-[1fr_14rem] gap-3">
                        <ul className="grid grid-cols-2 gap-1">
                          {services.map((s, i) => {
                            const on = current === s.id || pathname === `/services/${s.page}`
                            return (
                              <motion.li key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i, duration: 0.35, ease }}>
                                <NavigationMenuLink asChild active={on} className={`group/s gap-3 p-3 hover:bg-white/[0.06] focus-visible:bg-white/[0.06] ${on ? 'bg-white/[0.07]' : ''}`}>
                                  <Link to={`/services/${s.page}`}>
                                    <IconTile Icon={s.Icon} tint={s.tint} className="size-10 transition-transform duration-300 group-hover/s:scale-110 group-hover/s:-rotate-6" />
                                    <span className="min-w-0">
                                      <span className="flex items-center gap-1 font-bold text-fg">
                                        {s.label}
                                        <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover/s:translate-x-0 group-hover/s:opacity-100" aria-hidden="true" />
                                      </span>
                                      <span className="mt-0.5 block text-[0.8rem] leading-snug text-fg-muted">{s.desc}</span>
                                    </span>
                                  </Link>
                                </NavigationMenuLink>
                              </motion.li>
                            )
                          })}
                        </ul>
                        <motion.div
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.12, duration: 0.4, ease }}
                          className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-electric-600/35 via-violet-600/25 to-ink-950 p-5"
                        >
                          <div aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-cyan-400/25 blur-2xl" />
                          <p className="eyebrow relative">Start here</p>
                          <p className="relative mt-2 text-lg font-bold leading-snug text-white">Not sure which service fits?</p>
                          <p className="relative mt-2 text-[0.82rem] leading-relaxed text-fg-muted">
                            Share the problem and your data landscape. You get a clear recommendation and a path to a working proof of concept.
                          </p>
                          <NavigationMenuLink asChild className="relative mt-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink-950 transition-transform hover:scale-[1.03]">
                            <Link to="/contact">Start a project <ArrowRight className="size-3.5" aria-hidden="true" /></Link>
                          </NavigationMenuLink>
                          <NavigationMenuLink asChild className="relative mt-2 inline-flex items-center justify-center gap-1 rounded-full px-4 py-1.5 text-[0.82rem] font-semibold text-fg-muted transition-colors hover:text-white">
                            <Link to="/services">All services <ArrowRight className="size-3.5" aria-hidden="true" /></Link>
                          </NavigationMenuLink>
                        </motion.div>
                      </div>
                    ) : (
                      <ul className="grid gap-1">
                        {regions.map((r, i) => {
                          const on = pathname === `/locations/${r.slug}`
                          return (
                            <motion.li key={r.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.35, ease }}>
                              <NavigationMenuLink asChild active={on} className={`group/r items-center gap-3 p-3 hover:bg-white/[0.06] focus-visible:bg-white/[0.06] ${on ? 'bg-white/[0.07]' : ''}`}>
                                <Link to={`/locations/${r.slug}`} aria-current={on ? 'page' : undefined}>
                                  <IconTile Icon={MapPin} tint="from-electric-500/35 to-violet-500/15 text-electric-200" className="size-9" />
                                  <span className="min-w-0 flex-1">
                                    <span className="block font-bold text-fg">{r.name}</span>
                                    <span className="block text-[0.8rem] text-fg-muted">{regionBlurb[r.slug]}</span>
                                  </span>
                                  <ArrowUpRight className="size-4 text-fg-subtle transition-all group-hover/r:-translate-y-0.5 group-hover/r:translate-x-0.5 group-hover/r:text-electric-300" aria-hidden="true" />
                                </Link>
                              </NavigationMenuLink>
                            </motion.li>
                          )
                        })}
                      </ul>
                    )}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              )
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Magnetic>
            <Button to="/contact" size="sm" className="font-bold">
              Start a project <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
          </Magnetic>

          {/* Mobile: full-height sheet with large bold links, service tiles and region chips */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-fg backdrop-blur-md transition-colors hover:border-white/30 lg:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" data-lenis-prevent className="w-[90vw] max-w-sm gap-0 overflow-x-hidden overflow-y-auto px-5 pt-16 pb-6 lg:hidden">
              <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-electric-500/25 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute top-1/2 -left-24 size-64 rounded-full bg-violet-500/20 blur-3xl" />
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>

              <nav aria-label="Mobile" className="relative">
                <ul className="space-y-0.5">
                  {mobileLinks.map((l, i) => (
                    <motion.li key={l.href} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 + i * 0.045, duration: 0.45, ease }}>
                      <Link
                        to={l.href}
                        onClick={close}
                        aria-current={l.active ? 'page' : undefined}
                        className={`group relative flex items-center gap-4 rounded-2xl px-3 py-2.5 transition-colors ${l.active ? 'bg-white/[0.06]' : 'hover:bg-white/[0.04]'}`}
                      >
                        {l.active && <span aria-hidden="true" className="absolute top-2.5 bottom-2.5 left-0 w-[3px] rounded-full bg-gradient-to-b from-electric-400 to-violet-400" />}
                        <span className="font-mono text-xs text-electric-400/80">{String(i + 1).padStart(2, '0')}</span>
                        <span className={`text-[1.6rem] font-bold leading-tight tracking-tight ${l.active ? 'text-gradient' : 'text-fg'}`}>{l.label}</span>
                        <ArrowUpRight className="ml-auto size-5 text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric-300" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.45, ease }}>
                  <div className="mt-6 mb-2 flex items-center justify-between px-1">
                    <p className="eyebrow">Services</p>
                    <Link to="/services" onClick={close} className="inline-flex items-center gap-1 text-xs font-semibold text-electric-300">All services <ArrowRight className="size-3" aria-hidden="true" /></Link>
                  </div>
                  <ul className="grid grid-cols-2 gap-2">
                    {services.map((s) => {
                      const on = current === s.id || pathname === `/services/${s.page}`
                      return (
                        <li key={s.id}>
                          <Link
                            to={`/services/${s.page}`}
                            onClick={close}
                            aria-current={on ? 'page' : undefined}
                            className={`flex items-center gap-2.5 rounded-2xl border p-2.5 transition-colors ${on ? 'border-electric-400/50 bg-white/[0.07]' : 'border-white/[0.07] bg-white/[0.03] hover:border-white/20'}`}
                          >
                            <IconTile Icon={s.Icon} tint={s.tint} className="size-8 rounded-lg" />
                            <span className="text-[0.85rem] font-bold leading-tight text-fg">{s.short}</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>

                  <p className="eyebrow mt-6 mb-2 px-1">Regions</p>
                  <ul className="flex flex-wrap gap-2">
                    {regions.map((r) => {
                      const on = pathname === `/locations/${r.slug}`
                      return (
                        <li key={r.slug}>
                          <Link
                            to={`/locations/${r.slug}`}
                            onClick={close}
                            aria-current={on ? 'page' : undefined}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.82rem] font-semibold transition-colors ${on ? 'border-electric-400/60 bg-electric-500/20 text-white' : 'border-white/10 bg-white/[0.03] text-fg-muted hover:text-fg'}`}
                          >
                            <MapPin className="size-3.5 text-electric-300" aria-hidden="true" />
                            {r.name}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </motion.div>
              </nav>

              <motion.div className="relative mt-6" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.4 }}>
                <Button to="/contact" className="w-full font-bold" onClick={close}>
                  Let&apos;s build your AI solution <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </motion.div>

              <div className="relative mt-auto flex items-center justify-between gap-3 pt-6">
                <p className="truncate font-mono text-xs text-fg-subtle">{site.contact.email}</p>
                <div className="flex shrink-0 gap-2">
                  {[
                    { href: site.contact.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
                    { href: site.contact.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon },
                    { href: `mailto:${site.contact.email}`, label: 'Email', Icon: Mail },
                  ].map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex size-9 items-center justify-center rounded-full border border-white/10 text-fg-muted transition-colors hover:border-white/25 hover:text-fg"
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  )
}
