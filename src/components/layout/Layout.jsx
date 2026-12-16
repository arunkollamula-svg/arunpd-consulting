import { Suspense, useEffect, useRef } from 'react'
import { useLocation, useOutlet } from 'react-router'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import Aurora from '../ui/Aurora'
import ScrollProgress from '../motion/ScrollProgress'
import { destroySmoothScroll, initSmoothScroll, scrollToTarget } from '../../lib/smoothScroll'
import { refreshScrollTriggers } from '@/lib/gsapLoader'
import ClickSpark from '@/components/reactbits/ClickSpark'
import { Analytics } from '@vercel/analytics/react'

// Scrolls to #hash targets (waiting for lazily-rendered / transitioning pages) or to top on route change.
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const prevPath = useRef(pathname)
  useEffect(() => {
    const changedPage = prevPath.current !== pathname
    prevPath.current = pathname
    if (!hash) { scrollToTarget(0, { immediate: true }); return }
    const id = decodeURIComponent(hash.slice(1))
    let tries = 0
    let t = 0
    // After a route change, wait for the page transition to settle so positions are measured correctly.
    const start = setTimeout(() => {
      t = setInterval(() => {
        const el = document.getElementById(id)
        if (el || ++tries > 40) {
          clearInterval(t)
          if (el) scrollToTarget(el)
        }
      }, 50)
    }, changedPage ? 800 : 0)
    return () => { clearTimeout(start); clearInterval(t) }
  }, [pathname, hash, key])
  return null
}

// Route transition: outgoing page blurs/fades up, incoming page settles in.
function AnimatedOutlet() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const reduce = useReducedMotion()
  if (reduce) return outlet
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
        exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        // The new page has settled: re-measure GSAP ScrollTrigger start/end positions (pins, scrubs).
        onAnimationComplete={refreshScrollTriggers}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  )
}

function SmoothScroll() {
  useEffect(() => {
    initSmoothScroll()
    return destroySmoothScroll
  }, [])
  return null
}

// One delegated listener feeds cursor position to whichever .surface/.spotlight card is under the pointer.
function SpotlightTracker() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    let raf = 0
    let last = null
    const onMove = (e) => {
      last = e
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const el = last.target instanceof Element ? last.target.closest('.surface, .spotlight') : null
        if (!el) return
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${last.clientX - r.left}px`)
        el.style.setProperty('--my', `${last.clientY - r.top}px`)
      })
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => { document.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) }
  }, [])
  return null
}

export default function Layout() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <ScrollProgress />
      <Aurora variant="page" />
      <SpotlightTracker />
      <ScrollManager />
      <Navbar />
      {/* React Bits ClickSpark: a small electric burst wherever the visitor clicks. */}
      <ClickSpark sparkColor={['#7aa2ff', '#ab8aff', '#67e8f9']} sparkSize={9} sparkRadius={22} sparkCount={9} duration={450} className="h-auto">
        <main id="main" className="min-h-[70vh]">
          <Suspense fallback={<div className="h-screen" aria-busy="true" />}>
            <AnimatedOutlet />
          </Suspense>
        </main>
      </ClickSpark>
      <Footer />
      {/* Vercel Web Analytics: cookie-free visitor and page-view counts, visible only in the Vercel dashboard. */}
      <Analytics />
    </MotionConfig>
  )
}
