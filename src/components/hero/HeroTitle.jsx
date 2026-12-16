import { lazy, Suspense, useEffect, useState } from 'react'

// Desktop with a mouse and motion allowed: load the React Bits SplitText (GSAP) headline.
// Everyone else (phones, tablets, reduced motion, crawlers) gets the same words with a light CSS reveal,
// so mobile never downloads GSAP. Keep this query in sync with .hero-line in index.css.
const RICH_QUERY = '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const HeroSplitTitle = lazy(() => import('./HeroSplitTitle'))

export const HERO_LINES = ['Engineering Intelligence.', 'Building Autonomous Futures.']

function StaticLines() {
  return (
    <>
      <span className="hero-line block text-fg">{HERO_LINES[0]}</span>{' '}
      <span className="hero-line hero-line-2 block pb-[0.1em] text-gradient">{HERO_LINES[1]}</span>
    </>
  )
}

export default function HeroTitle() {
  const [rich, setRich] = useState(false)
  useEffect(() => {
    if (window.matchMedia(RICH_QUERY).matches) setRich(true)
  }, [])

  return (
    <h1
      id="hero-title"
      aria-label={HERO_LINES.join(' ')}
      className="mt-7 text-[2.5rem] leading-[1.03] font-semibold tracking-[-0.04em] sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
    >
      {rich ? (
        <Suspense fallback={<StaticLines />}>
          <HeroSplitTitle />
        </Suspense>
      ) : (
        <StaticLines />
      )}
    </h1>
  )
}
