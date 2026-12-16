import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

// Illustrative forward pass of a small intent classifier over payment-support messages.
const LAYERS = [4, 6, 6, 3]
const LAYER_NAMES = ['Input', 'Hidden 1', 'Hidden 2', 'Softmax']
const W = 560
const H = 300
const X = [44, 170, 296, 410]
const nodes = LAYERS.map((n, l) => Array.from({ length: n }, (_, i) => ({ x: X[l], y: H / 2 + (i - (n - 1) / 2) * 46 })))
const CLASSES = ['Payment failure', 'Fraud risk', 'General query']

const SAMPLES = [
  { text: 'Card payment declined twice at checkout', probs: [0.86, 0.09, 0.05] },
  { text: 'Unrecognised transaction on my statement', probs: [0.12, 0.81, 0.07] },
  { text: 'How do I add my card to Apple Pay?', probs: [0.08, 0.04, 0.88] },
]

function act(s, l, i) {
  const x = Math.sin((s + 1) * 12.9898 + (l + 1) * 78.233 + (i + 1) * 37.719) * 43758.5453
  return 0.15 + 0.85 * (x - Math.floor(x))
}
const activation = (s, l, i) => (l === LAYERS.length - 1 ? SAMPLES[s].probs[i] : act(s, l, i))

const edges = []
for (let l = 0; l < LAYERS.length - 1; l++)
  for (let i = 0; i < LAYERS[l]; i++)
    for (let j = 0; j < LAYERS[l + 1]; j++) edges.push({ l, i, j })

const STEP_MS = 520
const STEPS_PER_SAMPLE = 10

export default function NeuralNetViz({ running, reduce }) {
  const [{ s, step }, setState] = useState({ s: 0, step: reduce ? STEPS_PER_SAMPLE - 1 : 0 })

  useEffect(() => {
    if (!running || reduce) return
    const id = setInterval(() => {
      setState(({ s, step }) =>
        step + 1 >= STEPS_PER_SAMPLE ? { s: (s + 1) % SAMPLES.length, step: 0 } : { s, step: step + 1 },
      )
    }, STEP_MS)
    return () => clearInterval(id)
  }, [running, reduce])

  const sample = SAMPLES[s]
  const outputReady = step >= LAYERS.length
  const top = sample.probs.indexOf(Math.max(...sample.probs))
  // The strongest connections of the layer currently propagating get travelling light pulses.
  const propagating = step >= 1 && step <= LAYERS.length - 1 ? step - 1 : -1
  const pulses =
    propagating < 0 || reduce
      ? []
      : edges
          .filter((e) => e.l === propagating)
          .map((e) => ({ ...e, w: activation(s, e.l, e.i) * activation(s, e.l + 1, e.j) }))
          .sort((a, b) => b.w - a.w)
          .slice(0, 7)

  return (
    <div className="grid h-full gap-6 lg:grid-cols-[1.55fr_1fr]">
      <div className="ai-stage flex flex-col justify-center p-3 sm:p-5">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Neural network forward pass: activations propagate from input tokens through two hidden layers to a softmax output">
          <defs>
            <linearGradient id="nn-edge" x1="0" x2="1">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset="0.5" stopColor="#3b82f6" />
              <stop offset="1" stopColor="#c084fc" />
            </linearGradient>
            <radialGradient id="nn-node" cx="35%" cy="35%" r="70%">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.35" stopColor="#7dd3fc" />
              <stop offset="1" stopColor="#2563eb" />
            </radialGradient>
            <radialGradient id="nn-out" cx="35%" cy="35%" r="70%">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.35" stopColor="#f0abfc" />
              <stop offset="1" stopColor="#9333ea" />
            </radialGradient>
            <radialGradient id="nn-halo">
              <stop offset="0" stopColor="#e879f9" stopOpacity="0.75" />
              <stop offset="1" stopColor="#e879f9" stopOpacity="0" />
            </radialGradient>
            <filter id="nn-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3.2" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          <g stroke="rgba(129,140,248,0.16)" strokeWidth="1">
            {edges.map(({ l, i, j }) => {
              const a = nodes[l][i], b = nodes[l + 1][j]
              return <line key={`b${l}-${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
            })}
          </g>
          <g stroke="url(#nn-edge)">
            {edges.map(({ l, i, j }) => {
              const a = nodes[l][i], b = nodes[l + 1][j]
              const w = activation(s, l, i) * activation(s, l + 1, j)
              const lit = step >= l + 1
              return (
                <line
                  key={`a${l}-${i}-${j}`}
                  x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                  strokeWidth={0.8 + w * 2}
                  strokeOpacity={lit ? 0.18 + w * 0.82 : 0}
                  style={{ transition: 'stroke-opacity 0.45s ease' }}
                />
              )
            })}
          </g>

          {pulses.map((e, k) => {
            const a = nodes[e.l][e.i], b = nodes[e.l + 1][e.j]
            return (
              <motion.circle
                key={`${s}-${step}-${k}`}
                r="3.4"
                fill="#ecfeff"
                filter="url(#nn-glow)"
                initial={{ cx: a.x, cy: a.y, opacity: 0 }}
                animate={{ cx: b.x, cy: b.y, opacity: [0, 1, 1, 0] }}
                transition={{ duration: (STEP_MS / 1000) * 0.95, ease: 'easeInOut' }}
              />
            )
          })}

          {nodes.map((layer, l) =>
            layer.map((n, i) => {
              const a = activation(s, l, i)
              const lit = step >= l
              const isOut = l === LAYERS.length - 1
              const isTop = isOut && i === top && outputReady
              return (
                <g key={`n${l}-${i}`}>
                  {isTop && <circle cx={n.x} cy={n.y} r="28" fill="url(#nn-halo)" />}
                  <circle cx={n.x} cy={n.y} r="12" fill="#0a1124" stroke={isTop ? '#f0abfc' : 'rgba(165,180,252,0.55)'} strokeWidth={isTop ? 1.8 : 1.2} />
                  <circle
                    cx={n.x} cy={n.y} r="12"
                    fill={isOut ? 'url(#nn-out)' : 'url(#nn-node)'}
                    fillOpacity={lit ? 0.25 + a * 0.75 : 0}
                    filter={lit && a > 0.55 ? 'url(#nn-glow)' : undefined}
                    style={{ transition: 'fill-opacity 0.45s ease' }}
                  />
                  {isOut && (
                    <text x={n.x + 20} y={n.y + 4} fontSize="11.5" fontWeight={isTop ? 600 : 400} fontFamily="Geist Mono Variable, monospace" fill={isTop ? '#ffffff' : '#a5b4fc'}>
                      {CLASSES[i]}
                    </text>
                  )}
                </g>
              )
            }),
          )}
        </svg>
        <ol className="mt-3 grid grid-cols-4 gap-2 font-mono text-[0.62rem] sm:text-[0.7rem]" aria-hidden="true">
          {LAYER_NAMES.map((name, l) => (
            <li
              key={name}
              className={`rounded-md border px-2 py-1.5 text-center transition-all duration-300 ${
                step === l
                  ? 'border-cyan-300/60 bg-gradient-to-r from-cyan-500/30 to-violet-500/30 text-white shadow-[0_0_18px_-4px_rgba(34,211,238,0.7)]'
                  : step > l
                    ? 'border-indigo-400/30 bg-indigo-500/10 text-indigo-200'
                    : 'border-white/10 text-slate-500'
              }`}
            >
              {name}
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col justify-center gap-6">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-cyan-300">Input</p>
          <p className="mt-3 rounded-xl border border-cyan-400/25 bg-[#0a1024] px-4 py-3 text-[0.98rem] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            “{sample.text}”
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tokens">
            {sample.text.replace(/[?“”]/g, '').split(' ').map((t, i) => (
              <li key={`${s}-${i}`} className="rounded-md border border-cyan-400/40 bg-cyan-400/10 px-2 py-0.5 font-mono text-[0.7rem] text-cyan-100">
                {t.toLowerCase()}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-fuchsia-300">Prediction</p>
          <ul className="mt-3 space-y-3">
            {CLASSES.map((c, i) => {
              const isTop = outputReady && i === top
              return (
                <li key={c}>
                  <div className="flex justify-between font-mono text-[0.8rem]">
                    <span className={isTop ? 'font-semibold text-white' : 'text-slate-300'}>{c}</span>
                    <span className={isTop ? 'text-fuchsia-200' : 'text-slate-400'}>{outputReady ? sample.probs[i].toFixed(2) : '—'}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className={`h-full rounded-full ${i === top ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 shadow-[0_0_14px_rgba(217,70,239,0.6)]' : 'bg-indigo-400/60'}`}
                      initial={false}
                      animate={{ width: outputReady ? `${sample.probs[i] * 100}%` : '0%' }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}
