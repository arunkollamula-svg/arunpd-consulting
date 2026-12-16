import Reveal from './Reveal'
import TextReveal from './TextReveal'
import ScrambleText from '../ai/ScrambleText'

// title: string | Array<{ text, className?, newLine? }> (animated word reveal) | ReactNode (static)
// level: heading level — 1 when the heading is the page's main title, otherwise 2.
export default function SectionHeading({ eyebrow, title, intro, align = 'left', id, className = '', level = 2 }) {
  const H = `h${level}`
  const centered = align === 'center'
  const animated = typeof title === 'string' || Array.isArray(title)
  const titleCls = 'text-3xl font-semibold leading-[1.1] text-fg sm:text-4xl lg:text-[2.75rem]'
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <Reveal as="p" className={`eyebrow mb-4 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
          <span className="h-px w-6 bg-electric-400/60" aria-hidden="true" />
          <ScrambleText text={eyebrow} />
        </Reveal>
      )}
      {animated ? (
        <TextReveal as={H} id={id} segments={title} className={titleCls} delay={0.05} onMount={level === 1} />
      ) : (
        <Reveal as={H} id={id} className={titleCls}>{title}</Reveal>
      )}
      {intro && (
        <Reveal as="p" delay={0.2} className="mt-5 text-base leading-relaxed text-fg-muted sm:text-lg">{intro}</Reveal>
      )}
    </div>
  )
}
