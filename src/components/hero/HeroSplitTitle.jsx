import SplitText from '@/components/reactbits/SplitText'
import { HERO_LINES } from './HeroTitle'

// React Bits SplitText (GSAP SplitText): characters blur in, then the gradient line rises.
// The <h1> carries the accessible name, so the split pieces are hidden from screen readers.
export default function HeroSplitTitle() {
  return (
    <span aria-hidden="true">
      <SplitText
        tag="span"
        text={HERO_LINES[0]}
        splitType="chars"
        effect="blur"
        delay={22}
        duration={0.9}
        trigger="load"
        textAlign="left"
        aria="none"
        className="block text-fg"
      />{' '}
      <SplitText
        tag="span"
        text={HERO_LINES[1]}
        splitType="lines"
        from={{ opacity: 0, yPercent: 60, filter: 'blur(10px)' }}
        to={{ opacity: 1, yPercent: 0, filter: 'blur(0px)', delay: 0.55 }}
        duration={1.1}
        trigger="load"
        textAlign="left"
        aria="none"
        className="split-gradient block pb-[0.1em]"
      />
    </span>
  )
}
