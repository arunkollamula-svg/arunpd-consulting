import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import IllustrativeTag from './IllustrativeTag'

// Illustrative multi-agent run: messages travel between orchestrator, agents, tools and a human approver.
const N = {
  user: { x: 55, y: 160, label: 'User', kind: 'io' },
  orch: { x: 215, y: 160, label: 'Orchestrator', kind: 'core' },
  human: { x: 215, y: 282, label: 'Human approval', kind: 'human' },
  research: { x: 385, y: 45, label: 'Research agent', kind: 'agent' },
  payments: { x: 385, y: 122, label: 'Payments agent', kind: 'agent' },
  compliance: { x: 385, y: 198, label: 'Compliance agent', kind: 'agent' },
  report: { x: 385, y: 275, label: 'Report agent', kind: 'agent' },
  kb: { x: 560, y: 45, label: 'Knowledge base', kind: 'tool' },
  payapi: { x: 560, y: 122, label: 'Payment API', kind: 'tool' },
  policy: { x: 560, y: 198, label: 'Policy engine', kind: 'tool' },
  docs: { x: 560, y: 275, label: 'Docs service', kind: 'tool' },
}
const EDGES = [
  ['user', 'orch'], ['orch', 'human'],
  ['orch', 'research'], ['orch', 'payments'], ['orch', 'compliance'], ['orch', 'report'],
  ['research', 'kb'], ['payments', 'payapi'], ['compliance', 'policy'], ['report', 'docs'],
]
const SCRIPT = [
  { from: 'user', to: 'orch', log: 'task: reconcile yesterday’s settlement mismatch' },
  { from: 'orch', to: 'research', log: 'plan → 4 sub-tasks dispatched' },
  { from: 'research', to: 'kb', log: 'search(settlement_reports, date=-1d)', tool: true },
  { from: 'orch', to: 'payments', log: 'delegate: compare ledger vs gateway' },
  { from: 'payments', to: 'payapi', log: 'payments.list(status="unsettled")', tool: true },
  { from: 'payments', to: 'orch', log: 'result: mismatches isolated' },
  { from: 'orch', to: 'compliance', log: 'delegate: validate refund eligibility' },
  { from: 'compliance', to: 'policy', log: 'policy.check("refunds")', tool: true },
  { from: 'orch', to: 'human', log: 'approval requested: refunds', approval: true },
  { from: 'human', to: 'orch', log: 'approved ✓', approval: true },
  { from: 'orch', to: 'report', log: 'delegate: compile reconciliation report' },
  { from: 'report', to: 'docs', log: 'docs.create(report + audit trail)', tool: true },
  { from: 'orch', to: 'user', log: 'done · report delivered with audit trail' },
]

const STYLE = {
  core: { fill: 'rgba(155,107,255,0.18)', stroke: 'rgba(171,138,255,0.75)', text: '#ede6ff' },
  agent: { fill: 'rgba(91,140,255,0.14)', stroke: 'rgba(122,162,255,0.55)', text: '#dfe7ff' },
  tool: { fill: 'rgba(255,255,255,0.04)', stroke: 'rgba(255,255,255,0.16)', text: '#a3a9ba' },
  human: { fill: 'rgba(52,211,153,0.10)', stroke: 'rgba(52,211,153,0.5)', text: '#c9f5e3' },
  io: { fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.25)', text: '#eef0f6' },
}
const STEP_MS = 1150

export default function AgentOrchestra() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? SCRIPT.length - 1 : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const id = setInterval(() => setStep((s) => (s + 1) % (SCRIPT.length + 2)), STEP_MS)
    return () => clearInterval(id)
  }, [inView, reduce])

  const cur = SCRIPT[Math.min(step, SCRIPT.length - 1)]
  const running = step < SCRIPT.length
  const active = running ? [cur.from, cur.to] : []
  const log = SCRIPT.slice(0, Math.min(step + 1, SCRIPT.length)).slice(-7)
  const offset = Math.max(0, Math.min(step + 1, SCRIPT.length) - 7)
  const isActiveEdge = (a, b) => running && ((cur.from === a && cur.to === b) || (cur.from === b && cur.to === a))

  return (
    <div ref={ref} className="surface grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <IllustrativeTag label="agents.run() · multi-agent orchestration" />
        <div className="-mx-1 mt-4 overflow-x-auto pb-1 [scrollbar-width:thin]">
        <svg viewBox="0 0 640 320" className="w-full min-w-[560px]" role="img" aria-label="An orchestrator agent delegates to research, payments, compliance and report agents, each calling its own tool, with a human approval step before action">
          {EDGES.map(([a, b]) => {
            const on = isActiveEdge(a, b)
            return (
              <line
                key={`${a}-${b}`}
                x1={N[a].x} y1={N[a].y} x2={N[b].x} y2={N[b].y}
                stroke={on ? '#7aa2ff' : 'rgba(255,255,255,0.09)'}
                strokeWidth={on ? 1.6 : 1}
                strokeDasharray={b === 'human' ? '4 4' : undefined}
                style={{ transition: 'stroke 0.3s' }}
              />
            )
          })}
          {Object.entries(N).map(([key, n]) => {
            const st = STYLE[n.kind]
            const w = n.label.length * 6.4 + 24
            const on = active.includes(key)
            return (
              <g key={key}>
                {on && <rect x={n.x - w / 2 - 5} y={n.y - 19} width={w + 10} height="38" rx="12" fill="none" stroke={st.stroke} strokeOpacity="0.35" />}
                <rect x={n.x - w / 2} y={n.y - 14} width={w} height="28" rx="8" fill="#0c1020" />
                <rect x={n.x - w / 2} y={n.y - 14} width={w} height="28" rx="8" fill={st.fill} stroke={st.stroke} strokeOpacity={on ? 1 : 0.6} style={{ transition: 'stroke-opacity 0.3s' }} />
                <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="10.5" fontFamily="Geist Mono Variable, monospace" fill={st.text}>{n.label}</text>
              </g>
            )
          })}
          <AnimatePresence>
            {running && !reduce && (
              <motion.circle
                key={step}
                r="5"
                fill={cur.approval ? '#34d399' : cur.tool ? '#e3e9ff' : '#ab8aff'}
                initial={{ cx: N[cur.from].x, cy: N[cur.from].y, opacity: 0 }}
                animate={{ cx: N[cur.to].x, cy: N[cur.to].y, opacity: [0, 1, 1, 0.9] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: 'easeInOut' }}
                style={{ filter: 'drop-shadow(0 0 6px rgba(171,138,255,0.9))' }}
              />
            )}
          </AnimatePresence>
        </svg>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.66rem] text-fg-subtle" aria-hidden="true">
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-violet-400" /> message</span>
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#e3e9ff]" /> tool call</span>
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-emerald-400" /> human-in-the-loop</span>
        </div>
      </div>

      <div className="flex flex-col rounded-xl border border-white/[0.07] bg-ink-950/60">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5 font-mono text-[0.66rem] text-fg-subtle">
          <span>execution trace</span>
          <span className={running ? 'text-electric-300' : 'text-emerald-400'}>{running ? '● running' : '✓ complete'}</span>
        </div>
        <ol className="flex-1 space-y-1 p-3 font-mono text-[0.7rem] leading-relaxed" aria-live="off">
          <AnimatePresence initial={false}>
            {log.map((l, i) => (
              <motion.li
                key={offset + i}
                layout
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex gap-2"
              >
                <span className="shrink-0 text-fg-subtle">{String(offset + i + 1).padStart(2, '0')}</span>
                <span className="shrink-0 text-electric-300/80">{N[l.from].label.split(' ')[0].toLowerCase()}</span>
                <span className={l.approval ? 'text-emerald-300' : l.tool ? 'text-fg' : 'text-fg-muted'}>{l.log}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </div>
    </div>
  )
}
