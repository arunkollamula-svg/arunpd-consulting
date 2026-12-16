export default function IllustrativeTag({ label }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 font-mono text-[0.7rem] text-fg-muted">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-electric-400/70" />
          <span className="relative inline-flex size-1.5 rounded-full bg-electric-400" />
        </span>
        {label}
      </span>
      <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-fg-subtle">Illustrative</span>
    </div>
  )
}
