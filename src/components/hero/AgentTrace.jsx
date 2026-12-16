import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bot, CheckCircle2, Database, FileSearch, ShieldCheck, Wrench } from 'lucide-react'

// Illustrative agent run — a visual of how an agentic workflow executes, not a live system.
const steps = [
  { icon: Bot, label: 'Plan', detail: 'Decompose request → 3 sub-tasks' },
  { icon: FileSearch, label: 'Retrieve', detail: 'policy_index · top-k=6 · cited' },
  { icon: Wrench, label: 'Tool call', detail: 'payments.lookup(txn_ref)' },
  { icon: ShieldCheck, label: 'Guardrails', detail: 'PII masked · policy check passed' },
  { icon: Database, label: 'Private LLM', detail: 'on-prem inference · data stays in region' },
  { icon: CheckCircle2, label: 'Respond', detail: 'Answer + sources → human review' },
]

export default function AgentTrace() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(reduce ? steps.length : 0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setActive((a) => (a >= steps.length + 2 ? 0 : a + 1)), 1100)
    return () => clearInterval(id)
  }, [reduce])

  return (
    <div className="surface w-full max-w-md !rounded-2xl p-5 shadow-[0_30px_80px_-30px_rgba(91,140,255,0.45)]" aria-hidden="true">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[0.68rem] tracking-wider text-fg-subtle">agent.run — illustrative</span>
      </div>
      <ol className="space-y-1.5">
        {steps.map((s, i) => {
          const done = i < active
          const current = i === active
          const Icon = s.icon
          return (
            <li
              key={s.label}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-500 ${
                current ? 'bg-electric-500/10 ring-1 ring-electric-400/30' : done ? 'bg-white/[0.025]' : 'opacity-40'
              }`}
            >
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-md border transition-colors duration-500 ${
                  done ? 'border-electric-400/40 bg-electric-500/15 text-electric-300' : 'border-white/10 text-fg-subtle'
                }`}
              >
                <Icon className="size-3.5" strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.82rem] font-medium text-fg">{s.label}</p>
                <p className="truncate font-mono text-[0.7rem] text-fg-subtle">{s.detail}</p>
              </div>
              <AnimatePresence>
                {done && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-mono text-[0.66rem] text-emerald-400/90"
                  >
                    ok
                  </motion.span>
                )}
              </AnimatePresence>
              {current && <span className="size-1.5 animate-pulse-soft rounded-full bg-electric-400" />}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
