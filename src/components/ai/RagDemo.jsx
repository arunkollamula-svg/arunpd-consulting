import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { CornerDownLeft, FileText } from 'lucide-react'
import IllustrativeTag from './IllustrativeTag'

// Illustrative RAG run: query → embedding → nearest-neighbour retrieval → streamed, cited answer.
const PIPELINE = ['Ingest', 'Chunk', 'Embed', 'Retrieve', 'Re-rank', 'Generate', 'Cite']
const ACTIVE = {
  typing: [],
  embed: ['Embed'],
  retrieve: ['Retrieve', 'Re-rank'],
  generate: ['Generate'],
  done: ['Cite'],
}

const CLUSTERS = [
  { name: 'Policies', cx: 100, cy: 85 },
  { name: 'Payments', cx: 300, cy: 80 },
  { name: 'Contracts', cx: 295, cy: 215 },
  { name: 'Operations', cx: 105, cy: 220 },
]

const QUERIES = [
  {
    q: 'Who approves financing above the branch limit?',
    cluster: 0, dx: 50, dy: 18,
    docs: ['Credit Authority Matrix', 'Financing Policy §4', 'Board Resolution Index'],
    a: 'Financing above the branch limit is escalated to the Credit Committee under the Credit Authority Matrix [1]. The Financing Policy sets the documentation each approval requires [2].',
  },
  {
    q: 'Why did a KNET payment fail with a timeout?',
    cluster: 1, dx: -50, dy: 22,
    docs: ['KNET Integration Runbook', 'Gateway Response Codes', 'Incident Notes'],
    a: 'A timeout means the bank response arrived after the gateway window [2]. Query the transaction status before retrying, so the customer is never debited twice [1].',
  },
  {
    q: 'Which contracts include a data residency clause?',
    cluster: 2, dx: -52, dy: -14,
    docs: ['Cloud Services Agreement', 'Vendor DPA Schedule', 'Hosting Addendum'],
    a: 'Three agreements require data to stay in-region: the Cloud Services Agreement [1], the vendor DPA schedule [2] and the hosting addendum [3].',
  },
]

// Seeded RNG so the embedding cloud is stable between renders.
function rng(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
}
const POINTS = (() => {
  const r = rng(42)
  const pts = []
  CLUSTERS.forEach((c, ci) => {
    for (let k = 0; k < 18; k++) {
      const u = Math.max(r(), 1e-6), v = r()
      const m = Math.sqrt(-2 * Math.log(u)) * 21
      pts.push({ x: c.cx + m * Math.cos(2 * Math.PI * v), y: c.cy + m * Math.sin(2 * Math.PI * v) * 0.8, c: ci })
    }
  })
  return pts
})()

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

export default function RagDemo() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduce = useReducedMotion()
  const [qi, setQi] = useState(0)
  const [phase, setPhase] = useState(reduce ? 'done' : 'typing')
  const [typed, setTyped] = useState(reduce ? QUERIES[0].q.length : 0)
  const [words, setWords] = useState(reduce ? 999 : 0)
  const qiRef = useRef(0)

  useEffect(() => {
    if (!inView || reduce) return
    let alive = true
    ;(async () => {
      while (alive) {
        const i = qiRef.current
        const item = QUERIES[i]
        setQi(i); setPhase('typing'); setTyped(0); setWords(0)
        await sleep(500)
        for (let c = 1; c <= item.q.length && alive; c++) { setTyped(c); await sleep(30) }
        if (!alive) break
        await sleep(350); setPhase('embed')
        await sleep(1000); if (!alive) break
        setPhase('retrieve')
        await sleep(1500); if (!alive) break
        setPhase('generate')
        const n = item.a.split(' ').length
        for (let w = 1; w <= n && alive; w++) { setWords(w); await sleep(60) }
        if (!alive) break
        setPhase('done')
        await sleep(3400)
        qiRef.current = (i + 1) % QUERIES.length
      }
    })()
    return () => { alive = false }
  }, [inView, reduce])

  const item = QUERIES[qi]
  const query = { x: CLUSTERS[item.cluster].cx + item.dx, y: CLUSTERS[item.cluster].cy + item.dy }
  const nearest = useMemo(
    () =>
      POINTS.map((p, idx) => ({ idx, d: Math.hypot(p.x - query.x, p.y - query.y) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 3)
        .map((n) => ({ ...n, sim: Math.min(0.97, 0.96 - n.d / 260) })),
    [query.x, query.y],
  )
  const showQuery = phase !== 'typing'
  const showRetrieval = ['retrieve', 'generate', 'done'].includes(phase)
  const answerWords = item.a.split(' ')

  return (
    <div ref={ref} className="surface p-5 sm:p-7">
      <IllustrativeTag label="rag.query() · retrieval-augmented generation" />

      <ol className="mt-5 flex flex-wrap items-center gap-y-2" aria-label="RAG pipeline">
        {PIPELINE.map((p, i) => {
          const on = ACTIVE[phase].includes(p)
          return (
            <li key={p} className="flex items-center">
              <span className={`rounded-lg px-2.5 py-1 font-mono text-[0.7rem] transition-all duration-300 sm:text-xs ${on ? 'bg-electric-500/20 text-electric-300 shadow-[0_0_20px_-4px_rgba(91,140,255,0.7)] ring-1 ring-electric-400/50' : 'text-fg-subtle'}`}>
                {p}
              </span>
              {i < PIPELINE.length - 1 && <span className="mx-1 h-px w-3 bg-gradient-to-r from-electric-500/50 to-violet-500/50 sm:w-5" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Embedding space */}
        <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-ink-950/60">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5 font-mono text-[0.66rem] text-fg-subtle">
            <span>embedding space · 2D projection</span>
            <span>k = 3</span>
          </div>
          <svg viewBox="0 0 400 300" className="w-full" role="img" aria-label="Document chunks plotted in embedding space; the query point retrieves its three nearest neighbours">
            {CLUSTERS.map((c) => (
              <text key={c.name} x={c.cx} y={c.cy - 52} textAnchor="middle" fontSize="9" letterSpacing="1.2" fontFamily="Geist Mono Variable, monospace" fill="rgba(163,169,186,0.55)">
                {c.name.toUpperCase()}
              </text>
            ))}
            {POINTS.map((p, idx) => {
              const hit = showRetrieval && nearest.some((n) => n.idx === idx)
              return (
                <circle key={idx} cx={p.x} cy={p.y} r={hit ? 4.2 : 2.4} fill={hit ? '#7aa2ff' : p.c === item.cluster && showQuery ? 'rgba(200,214,255,0.65)' : 'rgba(200,214,255,0.3)'} style={{ transition: 'r 0.3s, fill 0.4s' }} />
              )
            })}
            {showRetrieval &&
              nearest.map((n, k) => {
                const p = POINTS[n.idx]
                const len = Math.max(1, Math.hypot(p.x - query.x, p.y - query.y))
                const lx = p.x + ((p.x - query.x) / len) * 13
                const ly = p.y + ((p.y - query.y) / len) * 13
                return (
                  <g key={`${qi}-${n.idx}`}>
                    <motion.line
                      x1={query.x} y1={query.y} x2={p.x} y2={p.y}
                      stroke="#7aa2ff" strokeWidth="1.2" strokeDasharray="3 3"
                      initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.85 }}
                      transition={{ duration: 0.5, delay: k * 0.15 }}
                    />
                    <motion.text
                      x={lx} y={ly + 3} textAnchor="middle" fontSize="9" fontFamily="Geist Mono Variable, monospace" fill="#a9c2ff"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + k * 0.15 }}
                    >
                      [{k + 1}]
                    </motion.text>
                  </g>
                )
              })}
            <AnimatePresence>
              {showQuery && (
                <motion.g key={`q${qi}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                  <circle cx={query.x} cy={query.y} r="14" fill="none" stroke="#ab8aff" strokeOpacity="0.5">
                    {!reduce && <animate attributeName="r" values="6;20;6" dur="2s" repeatCount="indefinite" />}
                    {!reduce && <animate attributeName="stroke-opacity" values="0.7;0;0.7" dur="2s" repeatCount="indefinite" />}
                  </circle>
                  <circle cx={query.x} cy={query.y} r="5.5" fill="#ab8aff" />
                  <text x={query.x} y={query.y + 24} textAnchor="middle" fontSize="9" fontFamily="Geist Mono Variable, monospace" fill="#cbb5ff">query</text>
                </motion.g>
              )}
            </AnimatePresence>
          </svg>
        </div>

        {/* Chat / answer */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3">
            <p className="min-w-0 flex-1 text-[0.92rem] text-fg">
              {item.q.slice(0, typed)}
              {phase === 'typing' && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse-soft bg-electric-400" aria-hidden="true" />}
            </p>
            <CornerDownLeft className="size-4 shrink-0 text-fg-subtle" aria-hidden="true" />
          </div>

          <div className="min-h-[7.5rem]">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-fg-subtle">Retrieved context</p>
            <ul className="mt-2.5 space-y-1.5">
              {showRetrieval &&
                nearest.map((n, k) => (
                  <motion.li
                    key={`${qi}-${k}`}
                    initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + k * 0.15 }}
                    className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] px-3 py-2"
                  >
                    <span className="font-mono text-[0.68rem] text-electric-300">[{k + 1}]</span>
                    <FileText className="size-3.5 text-fg-subtle" aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate text-[0.82rem] text-fg/90">{item.docs[k]}</span>
                    <span className="font-mono text-[0.68rem] text-fg-subtle">{n.sim.toFixed(2)}</span>
                  </motion.li>
                ))}
            </ul>
          </div>

          <div className="min-h-[6.5rem] rounded-xl border border-violet-400/15 bg-violet-500/[0.04] p-4">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-violet-300/80">Grounded answer</p>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-fg/90">
              {(phase === 'generate' || phase === 'done') &&
                answerWords.slice(0, words).map((w, i) => {
                  const cite = w.match(/^\[(\d)\]([.,]?)$/)
                  return cite ? (
                    <span key={i}>
                      <span className="mx-0.5 rounded bg-electric-500/15 px-1 font-mono text-[0.7rem] text-electric-300">{cite[1]}</span>
                      {cite[2]}{' '}
                    </span>
                  ) : (
                    <span key={i}>{w} </span>
                  )
                })}
              {phase === 'generate' && <span className="inline-block h-4 w-[2px] translate-y-0.5 animate-pulse-soft bg-violet-400" aria-hidden="true" />}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
