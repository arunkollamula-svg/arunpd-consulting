import { projectStatus } from '../../data/projects'

const tones = {
  emerald: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  electric: 'border-electric-400/30 bg-electric-500/10 text-electric-300',
  violet: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
  slate: 'border-white/15 bg-white/[0.05] text-fg-muted',
}

export default function StatusBadge({ status, className = '' }) {
  const s = projectStatus[status] ?? projectStatus.concept
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.68rem] tracking-wide ${tones[s.tone]} ${className}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {s.label}
    </span>
  )
}
