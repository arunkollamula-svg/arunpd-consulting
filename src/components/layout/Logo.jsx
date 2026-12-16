import { Link } from 'react-router'

export default function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="ArunPD — home">
      <span className="relative flex size-8 items-center justify-center rounded-lg border border-white/10 bg-ink-850">
        <svg viewBox="0 0 64 64" className="size-5" aria-hidden="true">
          <defs>
            <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7aa2ff" />
              <stop offset="1" stopColor="#ab8aff" />
            </linearGradient>
          </defs>
          <path d="M14 52 30 12h4l16 40h-6.8l-3.4-8.6H24.2L20.8 52H14Zm12.6-14.6h10.8L32 23.4l-5.4 14Z" fill="url(#logo-g)" />
        </svg>
        <span className="absolute -top-0.5 -right-0.5 size-1.5 animate-pulse-soft rounded-full bg-electric-400" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-semibold tracking-tight text-fg">Arun PD</span>
        <span className="mt-1 hidden font-mono text-[0.6rem] uppercase tracking-[0.16em] text-fg-subtle sm:block">Applied AI · Sovereign Cloud</span>
      </span>
    </Link>
  )
}
