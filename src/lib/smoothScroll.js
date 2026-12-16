import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

// Single Lenis instance for inertial smooth scrolling.
// Skipped for reduced-motion users and touch-first devices (native scrolling is better there).
let lenis = null
// GSAP's ticker drives Lenis so smooth scrolling and ScrollTrigger share one clock.
const tick = (time) => lenis?.raf(time * 1000)

export function initSmoothScroll() {
  if (lenis || typeof window === 'undefined') return lenis
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = window.matchMedia('(pointer: coarse)').matches
  if (reduce || coarse) return null
  lenis = new Lenis({
    autoRaf: false,
    lerp: 0.09,
    wheelMultiplier: 0.95,
    prevent: (node) => Boolean(node.closest?.('[data-lenis-prevent]')),
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function destroySmoothScroll() {
  gsap.ticker.remove(tick)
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


// Pause inertial scrolling while a Radix overlay (Sheet, Select) is open.
// Radix applies its own body scroll lock, so this only stops/starts Lenis.
export function pauseSmoothScroll(paused) {
  if (!lenis) return
  paused ? lenis.stop() : lenis.start()
}
