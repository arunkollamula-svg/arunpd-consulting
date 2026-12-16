// Generated architecture preview for a project — a schematic, not a screenshot.
const layouts = {
  rag: {
    nodes: [
      { x: 50, y: 70, l: 'Policies' }, { x: 50, y: 120, l: 'Resolutions' }, { x: 50, y: 170, l: 'Circulars' },
      { x: 165, y: 120, l: 'Embed', a: 1 }, { x: 260, y: 75, l: 'Vector idx' }, { x: 260, y: 165, l: 'Guardrails' },
      { x: 350, y: 120, l: 'Copilot', a: 2 },
    ],
    edges: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 6], [5, 6], [4, 5]],
  },
  ops: {
    nodes: [
      { x: 50, y: 60, l: 'Gateway' }, { x: 50, y: 120, l: 'Card scheme' }, { x: 50, y: 180, l: 'Wallet' },
      { x: 170, y: 120, l: 'Txn context', a: 1 }, { x: 270, y: 70, l: 'Runbooks' }, { x: 270, y: 170, l: 'Tools' },
      { x: 355, y: 120, l: 'Ops AI', a: 2 },
    ],
    edges: [[0, 3], [1, 3], [2, 3], [3, 6], [4, 6], [5, 6], [3, 4]],
  },
  agents: {
    nodes: [
      { x: 200, y: 66, l: 'Orchestrator', a: 2 },
      { x: 90, y: 136, l: 'Research', a: 1 }, { x: 200, y: 136, l: 'Action', a: 1 }, { x: 310, y: 136, l: 'Review', a: 1 },
      { x: 60, y: 204, l: 'Search' }, { x: 160, y: 204, l: 'ERP API' }, { x: 250, y: 204, l: 'CRM API' }, { x: 340, y: 204, l: 'Human' },
    ],
    edges: [[0, 1], [0, 2], [0, 3], [1, 4], [2, 5], [2, 6], [3, 7], [1, 2], [2, 3]],
  },
  knowledge: {
    nodes: [
      { x: 45, y: 120, l: 'Docs' }, { x: 130, y: 120, l: 'Chunk' }, { x: 215, y: 70, l: 'Semantic' },
      { x: 215, y: 170, l: 'Keyword' }, { x: 290, y: 120, l: 'Re-rank', a: 1 }, { x: 362, y: 120, l: 'Answer', a: 2 },
    ],
    edges: [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]],
  },
  sovereign: {
    boundary: true,
    nodes: [
      { x: 95, y: 85, l: 'Open LLM', a: 2 }, { x: 200, y: 85, l: 'Vector DB' }, { x: 305, y: 85, l: 'RAG API' },
      { x: 95, y: 165, l: 'K8s', a: 1 }, { x: 200, y: 165, l: 'IAM / Audit' }, { x: 305, y: 165, l: 'Monitoring' },
    ],
    edges: [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5]],
  },
}

const fills = ['rgba(255,255,255,0.04)', 'rgba(91,140,255,0.14)', 'rgba(155,107,255,0.18)']
const strokes = ['rgba(255,255,255,0.14)', 'rgba(122,162,255,0.55)', 'rgba(171,138,255,0.65)']

export default function ProjectVisual({ type = 'rag', image, title, className = '' }) {
  if (image) {
    return <img src={image} alt={`${title} preview`} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} />
  }
  const L = layouts[type] ?? layouts.rag
  const gid = `pv-${type}`
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label={`${title} architecture schematic`} className={`h-full w-full overflow-hidden ${className}`}>
      <defs>
        <radialGradient id={`${gid}-bg`} gradientUnits="userSpaceOnUse" cx="280" cy="40" r="520">
          <stop offset="0" stopColor="#1a2240" />
          <stop offset="1" stopColor="#0a0c12" />
        </radialGradient>
        <pattern id={`${gid}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.035)" />
        </pattern>
        <linearGradient id={`${gid}-edge`} x1="0" x2="1">
          <stop offset="0" stopColor="#5b8cff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#9b6bff" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {/* Background extends past the viewBox so wide containers have no empty bands */}
      <rect x="-600" y="-300" width="1600" height="840" fill={`url(#${gid}-bg)`} />
      <rect x="-600" y="-300" width="1600" height="840" fill={`url(#${gid}-grid)`} />
      {L.boundary && (
        <g>
          <rect x="30" y="40" width="340" height="170" rx="14" fill="none" stroke="rgba(171,138,255,0.5)" strokeDasharray="5 5" />
          <text x="356" y="226" textAnchor="end" fill="rgba(203,181,255,0.8)" fontSize="9" fontFamily="Geist Mono Variable, monospace" letterSpacing="1.5">SOVEREIGN BOUNDARY</text>
        </g>
      )}
      {L.edges.map(([a, b], i) => {
        const A = L.nodes[a], B = L.nodes[b]
        return (
          <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={`url(#${gid}-edge)`} strokeWidth="1.2" strokeDasharray="3 4" className="pv-flow" />
        )
      })}
      {L.nodes.map((n) => {
        const w = Math.max(54, n.l.length * 6.2 + 18)
        const a = n.a ?? 0
        return (
          <g key={n.l}>
            <rect x={n.x - w / 2} y={n.y - 13} width={w} height="26" rx="7" fill="#0c1020" />
            <rect x={n.x - w / 2} y={n.y - 13} width={w} height="26" rx="7" fill={fills[a]} stroke={strokes[a]} />
            <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.5" fill={a ? '#e3e9ff' : '#a3a9ba'} fontFamily="Geist Mono Variable, monospace">
              {n.l}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
