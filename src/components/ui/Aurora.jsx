// Soft aurora light: CSS-only gradient blobs animated with transforms (GPU-composited).
// variant="page" is the fixed, dim backdrop for the whole site; "hero" is stronger with a light curtain.
export default function Aurora({ variant = 'page', className = '' }) {
  return (
    <div aria-hidden="true" className={`aurora aurora-${variant} ${className}`}>
      <span />
      <span />
      <span />
    </div>
  )
}
