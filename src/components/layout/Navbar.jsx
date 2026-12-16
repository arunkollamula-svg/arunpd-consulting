import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { navLinks, site } from '../../config/site'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Logo from './Logo'
import Magnetic from '../motion/Magnetic'
import { lockScroll } from '../../lib/smoothScroll'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    lockScroll(true)
    return () => { document.removeEventListener('keydown', onKey); lockScroll(false) }
  }, [open])

  const isActive = (href) => (href.startsWith('/#') ? pathname === '/' && hash === href.slice(1) : pathname.startsWith(href))

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'surface-glass !border-x-0 !border-t-0 border-b' : 'border-b border-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>
      <Container as="nav" aria-label="Primary" className="flex h-16 items-center justify-between gap-6 sm:h-[4.5rem]">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                to={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className="rounded-full px-3.5 py-2 text-sm text-fg-muted transition-colors hover:text-fg aria-[current=page]:text-fg"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Magnetic>
            <Button to="/contact" size="sm">
              Start a project <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex size-10 items-center justify-center rounded-full border border-white/10 text-fg lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <Container className="pt-2 pb-8">
              <ul className="space-y-1">
                {[...navLinks, { label: 'Contact', href: '/contact' }].map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="block rounded-xl px-3 py-3 text-lg text-fg/90 hover:bg-white/5">{l.label}</Link>
                  </li>
                ))}
              </ul>
              <Button to="/contact" className="mt-6 w-full">Let&apos;s build your AI solution</Button>
              <p className="mt-6 text-center font-mono text-xs text-fg-subtle">{site.contact.email}</p>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
