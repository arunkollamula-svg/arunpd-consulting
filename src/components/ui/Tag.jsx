export default function Tag({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[0.72rem] tracking-wide text-fg-muted ${className}`}
    >
      {children}
    </span>
  )
}
