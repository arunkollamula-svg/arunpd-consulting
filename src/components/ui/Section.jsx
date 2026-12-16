import Container from './Container'

export default function Section({ id, labelledBy, className = '', containerClassName = '', children }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative py-24 sm:py-32 ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
