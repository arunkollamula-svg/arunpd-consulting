import Lenis from 'lenis'

// Single Lenis instance for inertial smooth scrolling.
// Skipped for reduced-motion users and touch-first devices (native scrolling is better there).
let lenis = null

export function initSmoothScroll() {
  if (lenis || typeof window === 'undefined') return lenis
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = window.matchMedia('(pointer: coarse)').matches
  if (reduce || coarse) return null
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.09,
    wheelMultiplier: 0.95,
    prevent: (node) => Boolean(node.closest?.('[data-lenis-prevent]')),
  })
  return lenis
}

export function destroySmoothScroll() {
  lenis?.destroy()
  lenis = null
}

export const getLenis = () => lenis

export function scrollToTarget(target, { immediate = false } = {}) {
  if (lenis) {
    // Page height may have just changed (route transition); refresh Lenis' scroll limit first.
    lenis.resize()
    // Lenis honours the CSS scroll-padding-top already set on <html> for the fixed header.
    lenis.scrollTo(target, { immediate, duration: immediate ? undefined : 1.25, force: true })
    return
  }
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' })
  else target.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth', block: 'start' })
}

export function lockScroll(locked) {
  if (lenis) locked ? lenis.stop() : lenis.start()
  document.body.style.overflow = locked ? 'hidden' : ''
}
