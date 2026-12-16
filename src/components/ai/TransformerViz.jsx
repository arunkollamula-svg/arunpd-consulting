import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

// Illustrative transformer encoder: block-by-block signal flow + multi-head self-attention.
const TOKENS = ['card', 'payment', 'declined', 'twice', 'at', 'checkout']
const HEADS = [
  { name: 'Head 1', role: 'local context', color: '#22d3ee' },
  { name: 'Head 2', role: 'semantic links', color: '#c084fc' },
  { name: 'Head 3', role: 'long-range', color: '#f472b6' },
]

// Hand-shaped attention patterns so each head "means" something, then row-wise softmax.
const SEM = { 0: [1], 1: [0, 2, 5], 2: [1, 3], 3: [2], 4: [5], 5: [1, 4] }
const LOGIT = [
  (i, j) => (i === j ? 1.4 : 0) + (Math.abs(i - j) === 1 ? 1.9 : 0),
  (i, j) => (SEM[i].includes(j) ? 2.8 : 0) + (i === j ? 0.5 : 0),
  (i, j) => (j === 2 ? 2.0 : 0) + (j === 5 ? 1.4 : 0) + (j === 0 ? 0.7 : 0),
]
const noise = (h, i, j) => {
  const x = Math.sin(h * 91.7 + i * 12.3 + j * 7.1) * 43758.5
  return (x - Math.floor(x)) * 0.5
}
const ATT = HEADS.map((_, h) =>
  TOKENS.map((_, i) => {
    const r = TOKENS.map((_, j) => LOGIT[h](i, j) + noise(h, i, j))
    const m = Math.max(...r)
    const e = r.map((v) => Math.exp(v - m))
    const sum = e.reduce((a, b) => a + b, 0)
    return e.map((v) => v / sum)
  }),
)

const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`
}

// Encoder stack, bottom → top
const BLOCKS = [
  { label: 'Token embedding', y: 372, color: '#22d3ee' },
  { label: '+ Positional encoding', y: 322, color: '#38bdf8' },
  { label: 'Multi-head attention', y: 258, color: '#c084fc', h: 44 },
  { label: 'Add & Norm', y: 200, color: '#818cf8' },
  { label: 'Feed-forward', y: 150, color: '#3b82f6' },
  { label: 'Add & Norm', y: 100, color: '#818cf8' },
  { label: 'Softmax → intent', y: 42, color: '#f472b6' },
]
const BX = 44
const BW = 176
const CX = BX + BW / 2
const RAIL = 16

export default function TransformerViz({ running, reduce }) {
  const [t, setT] = useState(reduce ? 2 : 0)

  useEffect(() => {
    if (!running || reduce) return
    const id = setInterval(() => setT((x) => x + 1), 600)
    return () => clearInterval(id)
  }, [running, reduce])

  const block = reduce ? 2 : t % BLOCKS.length
  const q = Math.floor(t / 3) % TOKENS.length
  const h = Math.floor(t / (3 * TOKENS.length)) % HEADS.length
  const head = HEADS[h]
  const att = ATT[h]

  const L = 60, R = 266, ty = (i) => 30 + i * 46

  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.75fr]">
      {/* Architecture */}
      <div className="ai-stage p-3 sm:p-4">
        <p className="mb-1 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-cyan-300">Encoder</p>
        <svg viewBox="0 0 264 430" className="mx-auto w-full max-w-[300px]" role="img" aria-label="Transformer encoder: token embeddings plus positional encoding flow through multi-head attention, add and norm, feed-forward, add and norm, to a softmax output">
          <defs>
            <filter id="tf-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <linearGradient id="tf-spine" gradientUnits="userSpaceOnUse" x1="0" y1="392" x2="0" y2="40">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset="0.5" stopColor="#a855f7" />
              <stop offset="1" stopColor="#f472b6" />
            </linearGradient>
          </defs>

          {/* encoder layer frame (× N) */}
          <rect x="30" y="72" width="204" height="216" rx="14" fill="rgba(129,140,248,0.05)" stroke="rgba(165,180,252,0.35)" strokeDasharray="5 4" />
          <text x="234" y="67" textAnchor="end" fontSize="10" fontFamily="Geist Mono Variable, monospace" fill="#a5b4fc">× N</text>

          {/* spine between blocks + signal rail on the left */}
          <line x1={CX} y1="392" x2={CX} y2="40" stroke="url(#tf-spine)" strokeWidth="2" strokeOpacity="0.55" />
          <line x1={RAIL} y1="392" x2={RAIL} y2="40" stroke="url(#tf-spine)" strokeWidth="2.5" strokeLinecap="round" />
          {/* residual connections */}
          <path d={`M${CX} 296 H 246 V 200 H ${BX + BW}`} fill="none" stroke="rgba(244,114,182,0.55)" strokeWidth="1.4" strokeDasharray="3 3" className="pv-flow" />
          <path d={`M${CX} 178 H 246 V 100 H ${BX + BW}`} fill="none" stroke="rgba(244,114,182,0.55)" strokeWidth="1.4" strokeDasharray="3 3" className="pv-flow" />

          {BLOCKS.map((b, i) => {
            const on = i === block
            const bh = b.h ?? 32
            return (
              <g key={i} filter={on ? 'url(#tf-glow)' : undefined}>
                {on && <line x1={RAIL} y1={b.y} x2={BX} y2={b.y} stroke={b.color} strokeWidth="2" />}
                <rect x={BX} y={b.y - bh / 2} width={BW} height={bh} rx="9" fill="#070b18" />
                <rect
                  x={BX} y={b.y - bh / 2} width={BW} height={bh} rx="9"
                  fill={rgba(b.color, on ? 0.38 : 0.13)} stroke={b.color} strokeOpacity={on ? 1 : 0.55} strokeWidth={on ? 1.6 : 1}
                  style={{ transition: 'fill 0.35s, stroke-opacity 0.35s' }}
                />
                <text x={CX} y={b.y + (b.h ? -4 : 4)} textAnchor="middle" fontSize="11" fontWeight={on ? 600 : 500} fontFamily="Geist Mono Variable, monospace" fill={on ? '#ffffff' : '#dbe4ff'}>
                  {b.label}
                </text>
                {b.h &&
                  HEADS.map((hd, k) => (
                    <rect key={k} x={CX - 39 + k * 28} y={b.y + 6} width="22" height="8" rx="2" fill={hd.color} fillOpacity={k === h ? 1 : 0.35} />
                  ))}
              </g>
            )
          })}

          {/* token vectors */}
          {TOKENS.map((tok, k) => (
            <g key={tok}>
              <rect x={BX + 4 + k * 29} y="398" width="22" height="12" rx="3" fill="#22d3ee" fillOpacity={0.35 + (k % 3) * 0.2} />
              <text x={BX + 15 + k * 29} y="424" textAnchor="middle" fontSize="7.5" fontFamily="Geist Mono Variable, monospace" fill="#94a3b8">{tok.slice(0, 4)}</text>
            </g>
          ))}

          {!reduce && (
            <motion.circle
              r="6"
              cx={RAIL}
              fill="#ffffff"
              filter="url(#tf-glow)"
              initial={false}
              animate={{ cy: BLOCKS[block].y }}
              transition={{ duration: block === 0 ? 0 : 0.5, ease: 'easeInOut' }}
              style={{ opacity: 0.95 }}
            />
          )}
        </svg>
      </div>

      {/* Self-attention */}
      <div className="ai-stage flex flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-fuchsia-300">Multi-head self-attention</p>
          <ul className="flex gap-1.5" aria-label="Attention heads">
            {HEADS.map((hd, k) => (
              <li
                key={hd.name}
                className="rounded-full border px-2.5 py-0.5 font-mono text-[0.66rem] transition-all duration-300"
                style={{
                  borderColor: rgba(hd.color, k === h ? 0.8 : 0.25),
                  background: rgba(hd.color, k === h ? 0.22 : 0.04),
                  color: k === h ? '#fff' : rgba(hd.color, 0.8),
                  boxShadow: k === h ? `0 0 16px -2px ${rgba(hd.color, 0.7)}` : 'none',
                }}
              >
                {hd.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid flex-1 items-center gap-5 sm:grid-cols-[1.35fr_1fr]">
          <svg viewBox="0 0 340 290" className="w-full" role="img" aria-label={`${head.name} (${head.role}): attention weights from the token "${TOKENS[q]}" to every other token`}>
            <text x={L} y="12" textAnchor="middle" fontSize="9" fontFamily="Geist Mono Variable, monospace" fill="#64748b">query</text>
            <text x={R} y="12" textAnchor="middle" fontSize="9" fontFamily="Geist Mono Variable, monospace" fill="#64748b">keys</text>
            {/* faint full pattern */}
            {TOKENS.map((_, i) =>
              i === q
                ? null
                : TOKENS.map((_, j) => (
                    <path key={`f${i}-${j}`} d={`M${L + 38} ${ty(i)} C 170 ${ty(i)}, 170 ${ty(j)}, ${R - 38} ${ty(j)}`} fill="none" stroke={head.color} strokeOpacity={att[i][j] * 0.16} strokeWidth="1" />
                  )),
            )}
            {/* focused query row */}
            {TOKENS.map((_, j) => (
              <motion.path
                key={`a${h}-${q}-${j}`}
                d={`M${L + 38} ${ty(q)} C 170 ${ty(q)}, 170 ${ty(j)}, ${R - 38} ${ty(j)}`}
                fill="none"
                stroke={head.color}
                strokeLinecap="round"
                strokeWidth={1 + att[q][j] * 11}
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.25 + att[q][j] * 0.75 }}
                transition={{ duration: 0.35, delay: j * 0.025 }}
                style={{ filter: `drop-shadow(0 0 ${2 + att[q][j] * 8}px ${rgba(head.color, 0.8)})` }}
              />
            ))}
            {TOKENS.map((tok, i) => {
              const focus = i === q
              const w = att[q][i]
              return (
                <g key={tok}>
                  <rect x={L - 38} y={ty(i) - 13} width="76" height="26" rx="7" fill={focus ? rgba(head.color, 0.35) : '#0a1124'} stroke={focus ? head.color : 'rgba(165,180,252,0.35)'} strokeWidth={focus ? 1.6 : 1} />
                  <text x={L} y={ty(i) + 4} textAnchor="middle" fontSize="11" fontFamily="Geist Mono Variable, monospace" fill={focus ? '#fff' : '#cbd5e1'}>{tok}</text>
                  <rect x={R - 38} y={ty(i) - 13} width="76" height="26" rx="7" fill="#0a1124" />
                  <rect x={R - 38} y={ty(i) - 13} width="76" height="26" rx="7" fill={head.color} fillOpacity={w * 0.85} stroke={rgba(head.color, 0.3 + w * 0.7)} style={{ transition: 'fill-opacity 0.35s' }} />
                  <text x={R} y={ty(i) + 4} textAnchor="middle" fontSize="11" fontFamily="Geist Mono Variable, monospace" fill="#fff">{tok}</text>
                  <text x={R + 44} y={ty(i) + 4} fontSize="9" fontFamily="Geist Mono Variable, monospace" fill={rgba(head.color, 0.95)}>{w.toFixed(2)}</text>
                </g>
              )
            })}
          </svg>

          {/* Heatmap */}
          <div>
            <p className="mb-2 font-mono text-[0.62rem] text-slate-400">attention matrix · {head.role}</p>
            <div className="grid grid-cols-[auto_repeat(6,minmax(0,1fr))] gap-[3px]" role="img" aria-label={`Attention matrix for ${head.name}`}>
              <span />
              {TOKENS.map((tok) => (
                <span key={tok} className="truncate text-center font-mono text-[0.55rem] text-slate-500">{tok.slice(0, 3)}</span>
              ))}
              {TOKENS.map((rowTok, i) => {
                const rowMax = Math.max(...att[i])
                return [
                  <span key={`l${i}`} className={`pr-1 text-right font-mono text-[0.55rem] ${i === q ? 'text-white' : 'text-slate-500'}`}>{rowTok.slice(0, 4)}</span>,
                  ...TOKENS.map((_, j) => (
                    <span
                      key={`${i}-${j}`}
                      className="aspect-square rounded-[3px] transition-all duration-300"
                      style={{
                        background: rgba(head.color, 0.08 + (att[i][j] / rowMax) * 0.92),
                        outline: i === q ? `1px solid ${rgba(head.color, 0.9)}` : 'none',
                        boxShadow: i === q && att[i][j] === rowMax ? `0 0 12px ${rgba(head.color, 0.9)}` : 'none',
                      }}
                    />
                  )),
                ]
              })}
            </div>
            <p className="mt-4 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-center font-mono text-[0.68rem] text-indigo-100">
              softmax(QKᵀ / √d<sub>k</sub>) · V
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
