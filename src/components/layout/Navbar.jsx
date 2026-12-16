import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ArrowRight, Menu } from 'lucide-react'
import { navLinks, site } from '../../config/site'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Logo from './Logo'
import Magnetic from '../motion/Magnetic'
import { pauseSmoothScroll } from '@/lib/smoothScroll'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/shadcn/sheet'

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

  // Radix Dialog (Sheet) handles focus trap, Escape and body scroll lock; we only pause Lenis.
  useEffect(() => {
    pauseSmoothScroll(open)
    return () => pauseSmoothScroll(false)
  }, [open])

  // The #hash isn't known when pages are pre-rendered, so hash-based highlighting starts after hydration.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const isActive = (href) =>
    href.startsWith('/#') ? mounted && pathname === '/' && hash === href.slice(1) : pathname.startsWith(href)

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'surface-glass !border-x-0 !border-t-0 border-b' : 'border-b border-transparent'}`}>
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
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="flex size-10 items-center justify-center rounded-full border border-white/10 text-fg lg:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm gap-0 px-6 pt-20 pb-8 lg:hidden">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile">
                <ul className="space-y-1">
                  {[...navLinks, { label: 'Contact', href: '/contact' }].map((l) => (
                    <li key={l.href}>
                      <Link to={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-lg text-fg/90 hover:bg-white/5">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <Button to="/contact" className="mt-6 w-full" onClick={() => setOpen(false)}>Let&apos;s build your AI solution</Button>
              <p className="mt-auto pt-6 text-center font-mono text-xs text-fg-subtle">{site.contact.email}</p>
            </SheetContent>
          </Sheet>
        </div>
      </Container>

    </header>
  )
}
