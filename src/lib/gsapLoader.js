// GSAP is loaded on demand (desktop-only effects), so phones never download or run it.
let mod = null

export const loadGsap = () => (mod ??= import('./gsap'))

// Re-measure ScrollTrigger positions (pins, scrubs) — a no-op if GSAP was never loaded.
export function refreshScrollTriggers() {
  mod?.then(({ ScrollTrigger }) => ScrollTrigger.refresh())
}
