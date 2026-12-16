import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Mail, Menu } from 'lucide-react'
import { navLinks, site } from '../../config/site'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Logo from './Logo'
import Magnetic from '../motion/Magnetic'
import { LinkedInIcon, WhatsAppIcon } from '../icons/Brand'
import { pauseSmoothScroll } from '@/lib/smoothScroll'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/shadcn/sheet'

const spring = { type: 'spring', stiffness: 380, damping: 32 }
const sectionIds = navLinks.filter((l) => l.href.startsWith('/#')).map((l) => l.href.slice(2))

// Scroll-spy: on the home page, the id of the section currently in the middle of the viewport.
function useActiveSection(enabled) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    if (!enabled) { setActive(null); return }
    const seen = new Map()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting)
        setActive(sectionIds.find((id) => seen.get(id)) ?? null)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [enabled])
  return active
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(null)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname, hash])

  // Radix Dialog (Sheet) handles focus trap, Escape and body scroll lock; we only pause Lenis.
  useEffect(() => {
    pauseSmoothScroll(open)
    return () => pauseSmoothScroll(false)
  }, [open])

  // Hash/scroll-based highlighting starts after hydration (pre-rendered HTML has no hash or scroll position).
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const section = useActiveSection(mounted && pathname === '/')
  const isActive = (href) =>
    href.startsWith('/#') ? mounted && pathname === '/' && (section ?? hash.slice(1)) === href.slice(2) : pathname.startsWith(href)

  const mobileLinks = [...navLinks, { label: 'Contact', href: '/contact' }]

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'surface-glass !border-x-0 !border-t-0 border-b' : 'border-b border-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>
      <Container as="nav" aria-label="Primary" className="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Logo />

        {/* Desktop: glass pill, gliding hover highlight, glowing gradient pill on the active link */}
        <ul
          onMouseLeave={() => setHovered(null)}
          className="relative hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_10px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl lg:flex"
        >
          {navLinks.map((l) => {
            const active = isActive(l.href)
            return (
              <li key={l.href} className="relative">
                <Link
                  to={l.href}
                  aria-current={active ? 'page' : undefined}
                  onMouseEnter={() => setHovered(l.href)}
                  onFocus={() => setHovered(l.href)}
                  onBlur={() => setHovered(null)}
                  className={`relative block whitespace-nowrap rounded-full px-3 py-2 text-[0.9rem] font-semibold tracking-tight transition-colors duration-200 xl:px-4 ${active ? 'text-white' : 'text-fg/75 hover:text-white'}`}
                >
                  {hovered === l.href && !active && (
                    <motion.span layoutId="nav-hover" transition={spring} className="absolute inset-0 rounded-full bg-white/[0.08]" />
                  )}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      transition={spring}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-electric-500/35 via-violet-500/30 to-cyan-400/25 shadow-[0_0_22px_-4px_rgba(91,140,255,0.7)] ring-1 ring-electric-400/50"
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Magnetic>
            <Button to="/contact" size="sm" className="font-semibold">
              Start a project <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
          </Magnetic>

          {/* Mobile: full-height sheet with large bold links */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-fg backdrop-blur-md transition-colors hover:border-white/30 lg:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm gap-0 overflow-hidden px-5 pt-20 pb-8 lg:hidden">
              <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-electric-500/25 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute bottom-0 -left-24 size-64 rounded-full bg-violet-500/20 blur-3xl" />
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>

              <nav aria-label="Mobile" className="relative">
                <ul className="space-y-1">
                  {mobileLinks.map((l, i) => {
                    const active = isActive(l.href)
                    return (
                      <motion.li
                        key={l.href}
                        initial={{ opacity: 0, x: 28 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.06 + i * 0.045, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Link
                          to={l.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className={`group relative flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors ${active ? 'bg-white/[0.06]' : 'hover:bg-white/[0.04]'}`}
                        >
                          {active && <span aria-hidden="true" className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-gradient-to-b from-electric-400 to-violet-400" />}
                          <span className="font-mono text-xs text-electric-400/80">{String(i + 1).padStart(2, '0')}</span>
                          <span className={`text-[1.65rem] font-bold leading-tight tracking-tight ${active ? 'text-gradient' : 'text-fg'}`}>{l.label}</span>
                          <ArrowUpRight className="ml-auto size-5 text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric-300" aria-hidden="true" />
                        </Link>
                      </motion.li>
                    )
                  })}
                </ul>
              </nav>

              <motion.div
                className="relative mt-6"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
              >
                <Button to="/contact" className="w-full font-semibold" onClick={() => setOpen(false)}>
                  Let&apos;s build your AI solution <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </motion.div>

              <div className="relative mt-auto flex items-center justify-between pt-6">
                <p className="font-mono text-xs text-fg-subtle">{site.contact.email}</p>
                <div className="flex gap-2">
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
