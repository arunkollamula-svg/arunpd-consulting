import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import NeuralNetViz from './NeuralNetViz'
import TransformerViz from './TransformerViz'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn/tabs'

const TABS = [
  { id: 'nn', label: 'Neural network', tag: 'model.forward() · intent classifier' },
  { id: 'tf', label: 'Transformer', tag: 'encoder · multi-head self-attention' },
]
const ROTATE_MS = 16000

// Vivid, tabbed showcase of two model architectures. Auto-rotates until the visitor picks a tab.
export default function ModelLab() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.25 })
  const reduce = useReducedMotion()
  const [tab, setTab] = useState('nn')
  const [manual, setManual] = useState(false)

  useEffect(() => {
    if (!inView || manual || reduce) return
    const id = setTimeout(() => setTab((t) => (t === 'nn' ? 'tf' : 'nn')), ROTATE_MS)
    return () => clearTimeout(id)
  }, [tab, inView, manual, reduce])

  const current = TABS.find((t) => t.id === tab)

  return (
    <Tabs ref={ref} value={tab} onValueChange={(v) => { setTab(v); setManual(true) }} className="surface ai-panel block p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan-400/70" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan-300" />
          </span>
          <span className="font-mono text-[0.75rem] text-slate-200">{current.tag}</span>
          <span className="hidden rounded-full border border-white/15 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-slate-400 sm:inline">Illustrative</span>
        </div>

        <TabsList aria-label="Model architecture" className="relative h-auto rounded-full border border-white/10 bg-black/50 p-1">
          {TABS.map((t) => {
            const on = t.id === tab
            return (
              <TabsTrigger
                key={t.id}
                value={t.id}
                className="h-auto rounded-full border-0 px-4 py-1.5 font-normal text-slate-400 hover:text-slate-200 data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none dark:data-[state=active]:border-transparent dark:data-[state=active]:bg-transparent dark:data-[state=active]:text-white dark:text-slate-400 dark:hover:text-slate-200"
              >
                {on && (
                  <motion.span
                    layoutId="lab-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/35 via-blue-500/35 to-fuchsia-500/35 ring-1 ring-cyan-300/50"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{t.label}</span>
                {on && !manual && !reduce && inView && (
                  <motion.span
                    key={`${t.id}-progress`}
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0.5 h-px origin-left bg-cyan-300/80"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: ROTATE_MS / 1000, ease: 'linear' }}
                  />
                )}
              </TabsTrigger>
            )
          })}
        </TabsList>
      </div>

      {/* Both views share one grid cell so switching never changes the panel height. */}
      <div className="mt-5 grid">
        {TABS.map((t) => {
          const on = t.id === tab
          return (
            <TabsContent key={t.id} value={t.id} forceMount asChild>
            <motion.div
              aria-hidden={!on}
              inert={!on}
              className={`col-start-1 row-start-1 ${on ? '' : 'pointer-events-none'}`}
              initial={false}
              animate={{ opacity: on ? 1 : 0, y: on ? 0 : 8 }}
              transition={{ duration: 0.45 }}
            >
              {t.id === 'nn' ? <NeuralNetViz running={inView && on} reduce={reduce} /> : <TransformerViz running={inView && on} reduce={reduce} />}
            </motion.div>
            </TabsContent>
          )
        })}
      </div>
    </Tabs>
  )
}
