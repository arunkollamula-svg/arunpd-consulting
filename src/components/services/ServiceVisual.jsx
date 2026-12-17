import { useEffect, useRef, useState } from 'react'

// Animated, illustrative schematic for each service page (pure SVG: SMIL packets + CSS pulses).
// Animations pause when off-screen and for visitors who prefer reduced motion.

const MONO = "'Geist Mono Variable', ui-monospace, monospace"
const SANS = "'Geist Variable', ui-sans-serif, system-ui, sans-serif"

const TONES = [
  { f: 'rgba(255,255,255,0.045)', s: 'rgba(255,255,255,0.16)', t: '#c9cfdd' },
  { f: 'rgba(91,140,255,0.16)', s: 'rgba(122,162,255,0.62)', t: '#dbe5ff' },
  { f: 'rgba(155,107,255,0.2)', s: 'rgba(171,138,255,0.72)', t: '#ece4ff' },
  { f: 'rgba(34,211,238,0.14)', s: 'rgba(103,232,249,0.58)', t: '#d8f8ff' },
  { f: 'rgba(52,211,153,0.14)', s: 'rgba(110,231,183,0.58)', t: '#d9fbe9' },
]
const PACKET = ['#9db8ff', '#c4b1ff', '#7de9f7', '#86efc0', '#fbbf77']

function Box({ x, y, w = 96, h = 34, label, sub, tone = 0, glow }) {
  const c = TONES[tone]
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="10" fill="#0b0e1a" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="10" fill={c.f} stroke={c.s} filter={glow ? 'url(#sv-glow)' : undefined} />
      <text x={x} y={sub ? y - 3 : y + 4} textAnchor="middle" fill={c.t} fontSize="11" fontWeight="600" fontFamily={SANS}>{label}</text>
      {sub && <text x={x} y={y + 10} textAnchor="middle" fill="rgba(201,207,221,0.6)" fontSize="7.5" fontFamily={MONO}>{sub}</text>}
    </g>
  )
}

const Wire = ({ d, color = 'url(#sv-edge)', opacity = 0.85 }) => (
  <path d={d} fill="none" stroke={color} strokeWidth="1.3" strokeDasharray="3 4" className="pv-flow" opacity={opacity} />
)

// A glowing data packet travelling along a path. Negative `begin` offsets start it mid-flight (no idle state).
function Packet({ d, dur = 2.6, at = 0, color = PACKET[0], r = 3.2, back, stopAt }) {
  const bounce = stopAt != null ? { keyPoints: `0;${stopAt};0`, keyTimes: '0;0.5;1', calcMode: 'linear' } : back ? { keyPoints: '0;1;0', keyTimes: '0;0.5;1', calcMode: 'linear' } : {}
  return (
    <circle r={r} fill={color} filter="url(#sv-glow)">
      <animateMotion path={d} dur={`${dur}s`} begin={`${-at}s`} repeatCount="indefinite" {...bounce} />
    </circle>
  )
}

const Label = ({ x, y, children, anchor = 'start', fill = 'rgba(201,207,221,0.55)', size = 8 }) => (
  <text x={x} y={y} textAnchor={anchor} fill={fill} fontSize={size} fontFamily={MONO} letterSpacing="0.6">{children}</text>
)

/* ── Scenes ─────────────────────────────────────────────────────────────── */

function Agents() {
  const A = [220, 150]
  const tools = [
    { x: 78, y: 62, l: 'CRM API', t: 1 },
    { x: 362, y: 62, l: 'Knowledge', t: 3 },
    { x: 78, y: 232, l: 'ERP · DB', t: 1 },
    { x: 362, y: 232, l: 'Human ✓', t: 4 },
  ]
  const paths = tools.map((t) => `M${A[0]} ${A[1]} C${t.x < A[0] ? 160 : 280} ${A[1]} ${t.x < A[0] ? 130 : 310} ${t.y} ${t.x} ${t.y}`)
  const steps = ['01 Plan', '02 Call tools', '03 Verify', '04 Act']
  return (
    <g>
      {paths.map((d) => <Wire key={d} d={d} />)}
      <circle cx={A[0]} cy={A[1]} r="44" fill="none" stroke="rgba(171,138,255,0.5)" className="sv-ring" />
      <circle cx={A[0]} cy={A[1]} r="44" fill="none" stroke="rgba(122,162,255,0.45)" className="sv-ring" style={{ animationDelay: '1.4s' }} />
      <Box x={A[0]} y={A[1]} w={124} h={50} label="AI Agent" sub="reason · tools · act" tone={2} glow />
      {tools.map((t) => <Box key={t.l} x={t.x} y={t.y} w={100} label={t.l} tone={t.t} />)}
      {paths.map((d, i) => <Packet key={d} d={d} dur={3.2} at={i * 0.8} color={PACKET[i]} back />)}
      <line x1="40" y1="300" x2="400" y2="300" stroke="rgba(255,255,255,0.08)" />
      {steps.map((s, i) => (
        <g key={s}>
          <rect x={26 + i * 100} y="286" width="88" height="28" rx="14" fill="#0c0f1a" stroke="rgba(255,255,255,0.12)" />
          <rect x={26 + i * 100} y="286" width="88" height="28" rx="14" fill="rgba(155,107,255,0.28)" stroke="rgba(171,138,255,0.8)" className="sv-step" style={{ animationDelay: `${i * 1.5}s` }} />
          <text x={70 + i * 100} y="304" textAnchor="middle" fill="#dfe3ee" fontSize="9" fontFamily={MONO}>{s}</text>
        </g>
      ))}
    </g>
  )
}

function Rag() {
  const docs = [{ y: 58, l: 'policy.pdf' }, { y: 146, l: 'contract.docx' }, { y: 234, l: 'wiki' }]
  const dots = [[142, 108], [168, 96], [252, 104], [270, 132], [150, 150], [262, 236], [140, 214], [176, 248], [238, 116], [154, 182], [268, 196], [222, 244], [196, 124]]
  const topK = [[188, 160], [234, 188], [206, 210]]
  const Q = [210, 176]
  const docPaths = docs.map((d) => `M80 ${d.y + 31} C102 ${d.y + 31} 104 ${Q[1]} 128 ${Q[1] - 20 + (d.y - 146) / 6}`)
  const toAnswer = `M${topK[1][0]} ${topK[1][1]} C272 188 286 178 312 178`
  const lines = [[56, 30], [40, 28, 16], [50, 36], [34, 52], [46, 24]]
  let n = 0
  return (
    <g>
      {docs.map((d) => (
        <g key={d.l}>
          <path d={`M30 ${d.y}h36l14 14v48H30z`} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.22)" />
          <path d={`M66 ${d.y}v14h14`} fill="none" stroke="rgba(255,255,255,0.22)" />
          {[22, 32, 42].map((o) => <line key={o} x1="38" x2={o === 42 ? 60 : 70} y1={d.y + o} y2={d.y + o} stroke="rgba(201,207,221,0.35)" strokeWidth="2" strokeLinecap="round" />)}
          <Label x={55} y={d.y + 74} anchor="middle">{d.l}</Label>
        </g>
      ))}
      {docPaths.map((d) => <Wire key={d} d={d} opacity={0.6} />)}
      <rect x="122" y="76" width="166" height="190" rx="16" fill="rgba(91,140,255,0.05)" stroke="rgba(122,162,255,0.3)" />
      <Label x={134} y={92}>vector index</Label>
      <rect x="140" y="28" width="140" height="26" rx="13" fill="rgba(155,107,255,0.18)" stroke="rgba(171,138,255,0.7)" />
      <text x="210" y="45" textAnchor="middle" fill="#ece4ff" fontSize="9" fontFamily={MONO}>query: refund policy?</text>
      <Wire d={`M210 54 L${Q[0]} ${Q[1]}`} color="rgba(171,138,255,0.7)" />
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="rgba(157,184,255,0.45)" />)}
      {topK.map(([x, y]) => <line key={x} x1={Q[0]} y1={Q[1]} x2={x} y2={y} stroke="rgba(171,138,255,0.75)" strokeDasharray="3 3" className="pv-flow" />)}
      {topK.map(([x, y], i) => <circle key={x} cx={x} cy={y} r="5" fill="#7aa2ff" className="sv-pulse" style={{ animationDelay: `${i * 0.3}s` }} filter="url(#sv-glow)" />)}
      <circle cx={Q[0]} cy={Q[1]} r="6" fill="#c4b1ff" filter="url(#sv-glow)" />
      <Wire d={toAnswer} />
      <rect x="312" y="92" width="114" height="190" rx="14" fill="rgba(255,255,255,0.045)" stroke="rgba(110,231,183,0.45)" />
      <circle cx="328" cy="110" r="3.5" fill="#6ee7b7" className="sv-pulse" />
      <text x="338" y="114" fill="#d9fbe9" fontSize="11" fontWeight="600" fontFamily={SANS}>Answer</text>
      {lines.map((row, r) => {
        let x = 324
        return row.map((w, j) => {
          const el = <rect key={`${r}-${j}`} x={x} y={130 + r * 18} width={w} height="8" rx="3" fill="rgba(219,229,255,0.72)" className="sv-token" style={{ animationDelay: `${n++ * 0.14}s` }} />
          x += w + 5
          return el
        })
      })}
      {[['[1]', 230], ['[2]', 248]].map(([t, y], i) => (
        <g key={t} className="sv-token" style={{ animationDelay: `${1.6 + i * 0.3}s` }}>
          <rect x="324" y={y} width="30" height="14" rx="7" fill="rgba(91,140,255,0.22)" stroke="rgba(122,162,255,0.7)" />
          <text x="339" y={y + 10} textAnchor="middle" fill="#dbe5ff" fontSize="8" fontFamily={MONO}>{t}</text>
        </g>
      ))}
      <Label x={360} y={241}>source cited</Label>
      {docPaths.map((d, i) => <Packet key={d} d={d} dur={2.4} at={i * 0.8} color={PACKET[i % 3]} />)}
      <Packet d={`M210 54 L${Q[0]} ${Q[1]}`} dur={1.8} color={PACKET[1]} />
      <Packet d={toAnswer} dur={2} at={0.7} color={PACKET[3]} />
    </g>
  )
}

function GenAI() {
  const rows = 5
  const cols = 20
  const tokens = [[34, 22, 40, 18, 30, 26], [26, 44, 20, 36, 28], [40, 24, 32, 18, 46, 22], [30, 20, 38]]
  let n = 0
  return (
    <g>
      <rect x="24" y="36" width="392" height="36" rx="12" fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.16)" />
      <text x="40" y="58" fill="#dfe3ee" fontSize="9.5" fontFamily={MONO}>
        <tspan fill="#ab8aff">prompt ›</tspan> Summarise this contract
      </text>
      <rect x="223" y="49" width="6" height="12" fill="#c4b1ff" className="sv-caret" />
      <Wire d="M220 72 L220 96" />
      <rect x="44" y="96" width="352" height="104" rx="14" fill="rgba(155,107,255,0.07)" stroke="rgba(171,138,255,0.4)" />
      <Label x={58} y={192} fill="rgba(203,181,255,0.75)">transformer layers</Label>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <rect
            key={`${r}-${c}`}
            x={60 + c * 16.4}
            y={106 + r * 15}
            width="12"
            height="9"
            rx="2.5"
            fill={c % 3 === 0 ? '#ab8aff' : '#7aa2ff'}
            className="sv-cell"
            style={{ animationDelay: `${((r * 7 + c * 3) % 11) * 0.2}s` }}
          />
        )),
      )}
      <Wire d="M220 200 L220 220" />
      <rect x="24" y="220" width="392" height="116" rx="12" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.14)" />
      <Label x={40} y={238}>output · streaming tokens</Label>
      {tokens.map((row, r) => {
        let x = 40
        return row.map((w, j) => {
          const el = <rect key={`${r}-${j}`} x={x} y={250 + r * 18} width={w} height="9" rx="3" fill="rgba(219,229,255,0.75)" className="sv-token" style={{ animationDelay: `${n++ * 0.13}s` }} />
          x += w + 6
          return el
        })
      })}
      <Packet d="M220 72 L220 96" dur={1.2} color={PACKET[1]} />
      <Packet d="M220 200 L220 220" dur={1.2} at={0.6} color={PACKET[0]} />
    </g>
  )
}

function Sovereign() {
  const loop = 'M126 128 C150 128 150 105 172 105 L228 105 L228 265 L172 265 C150 265 150 232 126 232'
  const blocked = 'M284 185 L372 185'
  return (
    <g>
      <rect x="24" y="44" width="294" height="290" rx="18" fill="rgba(155,107,255,0.05)" stroke="rgba(171,138,255,0.6)" strokeDasharray="6 5" />
      <Label x={40} y={322} fill="rgba(203,181,255,0.8)">your network · your data</Label>
      <circle cx="171" cy="44" r="14" fill="#0b0d16" stroke="rgba(171,138,255,0.8)" />
      <rect x="164" y="43" width="14" height="10" rx="2" fill="#ab8aff" />
      <path d="M166.5 43v-3.5a4.5 4.5 0 0 1 9 0V43" fill="none" stroke="#ab8aff" strokeWidth="1.6" />
      <rect x="46" y="80" width="80" height="206" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
      {[0, 1, 2, 3, 4].map((u) => (
        <g key={u}>
          <rect x="54" y={90 + u * 38} width="64" height="30" rx="5" fill="rgba(91,140,255,0.1)" stroke="rgba(122,162,255,0.35)" />
          <circle cx="63" cy={105 + u * 38} r="2.6" fill="#6ee7b7" className="sv-blink" style={{ animationDelay: `${u * 0.37}s` }} />
          <circle cx="71" cy={105 + u * 38} r="2.6" fill="#7aa2ff" className="sv-blink" style={{ animationDelay: `${u * 0.53 + 0.2}s` }} />
          {[84, 92, 100, 108].map((x) => <line key={x} x1={x} x2={x} y1={98 + u * 38} y2={112 + u * 38} stroke="rgba(255,255,255,0.18)" />)}
        </g>
      ))}
      <Label x={86} y={302} anchor="middle">GPU servers</Label>
      <Wire d="M126 128 C150 128 150 105 172 105" />
      <Wire d="M228 122 L228 168" />
      <Wire d="M228 202 L228 248" />
      <Wire d="M172 265 C150 265 150 232 126 232" />
      <Box x={228} y={105} w={112} label="Open-source LLM" tone={2} glow />
      <Box x={228} y={185} w={112} label="Vector DB" tone={1} />
      <Box x={228} y={265} w={112} label="Audit & IAM" tone={4} />
      <path d={blocked} fill="none" stroke="rgba(251,113,133,0.35)" strokeDasharray="3 4" />
      <g opacity="0.55">
        <path d="M366 196a14 14 0 0 1 4-27 18 18 0 0 1 34 4 12 12 0 0 1-2 23z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.35)" />
        <Label x={386} y={214} anchor="middle">public AI API</Label>
      </g>
      <g className="sv-pulse">
        <circle cx="318" cy="185" r="9" fill="#120a10" stroke="rgba(251,113,133,0.8)" />
        <path d="M314 181l8 8M322 181l-8 8" stroke="#fb7185" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {[0, 1.7, 3.4].map((at, i) => <Packet key={at} d={loop} dur={5} at={at} color={PACKET[i]} />)}
      <Packet d={blocked} dur={2.2} color="#fb7185" stopAt={0.36} />
    </g>
  )
}

function Neural() {
  const xs = [70, 165, 260, 355]
  const counts = [3, 4, 4, 2]
  const pos = xs.map((x, l) => Array.from({ length: counts[l] }, (_, i) => [x, 150 + (i - (counts[l] - 1) / 2) * 48]))
  const chains = [[0, 1, 2, 0], [1, 0, 3, 1], [2, 3, 1, 0], [1, 2, 2, 1]]
  const chainPath = (c) => 'M' + c.map((n, l) => pos[l][n].join(' ')).join(' L')
  return (
    <g>
      {pos.slice(0, -1).map((layer, l) =>
        layer.map(([x1, y1]) => pos[l + 1].map(([x2, y2]) => <line key={`${l}${x1}${y1}${x2}${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(122,162,255,0.16)" />)),
      )}
      {chains.map((c) => <path key={c.join()} d={chainPath(c)} fill="none" stroke="url(#sv-edge)" strokeWidth="1.3" opacity="0.55" />)}
      {pos.map((layer, l) =>
        layer.map(([x, y], i) => (
          <g key={`${l}-${i}`}>
            <circle cx={x} cy={y} r="11" fill="#0d1222" stroke={l === 3 ? 'rgba(110,231,183,0.7)' : l === 0 ? 'rgba(103,232,249,0.6)' : 'rgba(171,138,255,0.65)'} />
            <circle cx={x} cy={y} r="4.5" fill={l === 3 ? '#6ee7b7' : l === 0 ? '#67e8f9' : '#ab8aff'} className="sv-pulse" style={{ animationDelay: `${(l * 0.35 + i * 0.2).toFixed(2)}s` }} />
          </g>
        )),
      )}
      {['input', 'hidden', 'hidden', 'output'].map((t, l) => <Label key={l} x={xs[l]} y={252} anchor="middle">{t}</Label>)}
      {chains.map((c, i) => <Packet key={c.join()} d={chainPath(c)} dur={2.6} at={i * 0.65} color={PACKET[i]} />)}
      <line x1="40" y1="340" x2="400" y2="340" stroke="rgba(255,255,255,0.14)" />
      <line x1="40" y1="276" x2="40" y2="340" stroke="rgba(255,255,255,0.14)" />
      <path d="M44 282 C90 296 112 318 160 326 S260 334 396 336" fill="none" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" className="sv-draw" />
      <Label x={396} y={290} anchor="end">evaluation loss ↓</Label>
    </g>
  )
}

function FinTech() {
  const main = 'M62 120 L384 120'
  const exc = 'M170 137 C170 200 150 214 150 251'
  const appr = 'M212 268 L272 268'
  const rails = [['KNET', 92], ['MPGS', 160], ['Apple Pay', 240], ['Google Pay', 334]]
  const status = [['✓ Authorised', 100, 96], ['✓ Settled', 220, 80], ['✓ Reconciled', 340, 100]]
  return (
    <g>
      {rails.map(([t, x]) => (
        <g key={t}>
          <rect x={x - (t.length * 5.4 + 18) / 2} y="38" width={t.length * 5.4 + 18} height="20" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" />
          <text x={x} y="51.5" textAnchor="middle" fill="#c9cfdd" fontSize="8.5" fontFamily={MONO}>{t}</text>
        </g>
      ))}
      <Wire d={main} />
      <Box x={62} y={120} w={84} label="Card · Wallet" />
      <Box x={170} y={120} w={84} label="Gateway" tone={1} />
      <Box x={278} y={120} w={92} label="Bank · Scheme" tone={1} />
      <Box x={384} y={120} w={80} label="Ledger" tone={3} />
      {status.map(([t, x, w], i) => (
        <g key={t}>
          <rect x={x - w / 2} y="166" width={w} height="26" rx="13" fill="#0c0f1a" stroke="rgba(255,255,255,0.12)" />
          <rect x={x - w / 2} y="166" width={w} height="26" rx="13" fill="rgba(52,211,153,0.22)" stroke="rgba(110,231,183,0.8)" className="sv-step" style={{ animationDelay: `${i * 2}s` }} />
          <text x={x} y="183" textAnchor="middle" fill="#d9fbe9" fontSize="9" fontFamily={MONO}>{t}</text>
        </g>
      ))}
      <Wire d={exc} color="rgba(251,191,119,0.7)" />
      <Label x={178} y={226} fill="rgba(251,191,119,0.85)">exceptions</Label>
      <Wire d={appr} />
      <Box x={150} y={268} w={124} h={42} label="AI ops agent" sub="investigates · drafts" tone={2} glow />
      <Box x={330} y={268} w={116} label="Human approval" tone={4} />
      {[0, 1, 2].map((at, i) => <Packet key={at} d={main} dur={3} at={at} color={PACKET[i === 2 ? 2 : 0]} />)}
      <Packet d={exc} dur={3.4} color={PACKET[4]} />
      <Packet d={appr} dur={1.8} at={0.6} color={PACKET[3]} />
    </g>
  )
}


/* Isometric neon server stack + cloud (cloud page). Original illustration. */
// Parallax: shift a layer by its depth using --px/--py (-1..1) set by the Tilt3D wrapper.
const par = (d) => ({ transform: `translate(calc(var(--px, 0) * ${d}px), calc(var(--py, 0) * ${(d * 0.6).toFixed(1)}px))` })
const rh = (x, y, A, B) => `M${x} ${y - B} L${x + A} ${y} L${x} ${y + B} L${x - A} ${y}Z`

function IsoCube({ x, y, w = 13, d = 15, tone = 'c', delay = 0 }) {
  const h = w * 0.57
  const [l, r, t] = tone === 'c' ? ['#22c7ee', '#2f6bff', '#a5f3fc'] : ['#7c3aed', '#c026d3', '#e9d5ff']
  return (
    <g className="iso-bob" style={{ animationDelay: `${delay}s`, animationDuration: '4.2s' }}>
      <path d={`M${x - w} ${y} L${x} ${y + h} L${x} ${y + h + d} L${x - w} ${y + d}Z`} fill={l} />
      <path d={`M${x} ${y + h} L${x + w} ${y} L${x + w} ${y + d} L${x} ${y + h + d}Z`} fill={r} />
      <path d={rh(x, y, w, h)} fill={t} />
      <path d={rh(x, y, w, h)} fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="0.8" />
    </g>
  )
}

function IsoCloud() {
  const cx = 160, a = 64, b = 36, t = 13
  const layers = Array.from({ length: 8 }, (_, i) => 104 + i * 21)
  const top = layers[0]
  const n = 7
  const cells = []
  for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) cells.push([cx + ((u - v) * a) / n, top - b + ((u + v + 1) * b) / n, u, v])
  const particles = Array.from({ length: 18 }, (_, i) => [cx - 40 + ((i * 37) % 80), top - 22 + ((i * 13) % 24), (i * 0.41) % 3.2, 2.4 + (i % 4) * 0.5])
  const orbs = [[44, 110, 7], [96, 330, 9], [402, 52, 8], [420, 300, 6], [290, 24, 10], [250, 340, 7]]
  const cloud = 'M276 312 h118 a28 28 0 0 0 2 -56 a38 38 0 0 0 -66 -22 a32 32 0 0 0 -56 17 a28 28 0 0 0 2 61z'
  const term = Array.from({ length: 22 }, (_, i) => [6 + ((i * 7) % 10), 16 + i * 8, 26 + ((i * 29) % 46)])
  const stream = `M${cx + 20} ${top - 30} C 250 0, 360 120, 336 232`
  const circuits = ['M60 300 L100 320 L150 320 L176 333', 'M240 296 L262 307 L300 307 L330 322', 'M20 262 L70 287']
  return (
    <g>
      <rect width="440" height="360" fill="url(#iso-bg)" />
      {/* isometric floor grid, faded at the edges */}
      <g style={par(-6)}>
      <g mask="url(#iso-fade)" stroke="#5eead4" strokeOpacity="0.16" strokeWidth="0.8">
        {Array.from({ length: 24 }, (_, k) => k * 34 - 300).map((o) => (
          <g key={o}>
            <line x1={o} y1={180} x2={o + 460} y2={410} />
            <line x1={o + 460} y1={180} x2={o} y2={410} />
          </g>
        ))}
      </g>
      </g>
      {/* halo behind the stack */}
      <g style={par(-3)}><circle cx={cx} cy="190" r="150" fill="url(#iso-halo)" className="iso-glow-fill" /></g>
      {/* floor circuits with travelling pulses */}
      {circuits.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="#67e8f9" strokeOpacity="0.7" strokeWidth="1.6" filter="url(#sv-glow)" />
          <Packet d={d} dur={2.6 + i * 0.5} at={i * 0.7} color="#e0fbff" r={2.2} />
        </g>
      ))}
      {/* platforms */}
      <path d={rh(cx, 300, 98, 56)} fill="rgba(34,211,238,0.07)" stroke="#67e8f9" strokeWidth="1.6" strokeLinejoin="round" className="iso-glow" filter="url(#sv-glow)" />
      <path d={rh(cx, 300, 80, 46)} fill="none" stroke="#a78bfa" strokeOpacity="0.5" strokeDasharray="4 6" className="pv-flow" />
      <path d={rh(334, 318, 92, 36)} fill="rgba(168,85,247,0.07)" stroke="#c084fc" strokeWidth="1.4" strokeLinejoin="round" className="iso-glow" style={{ animationDelay: '1.2s' }} filter="url(#sv-glow)" />
      {/* terminal panel behind the stack */}
      <g style={par(-4)}>
      <g transform="matrix(1 0.5 0 1 206 28)">
        <defs><clipPath id="iso-term"><rect y="11" width="100" height="160" /></clipPath></defs>
        <rect width="100" height="172" rx="4" fill="rgba(6,24,56,0.85)" stroke="#5eead4" strokeOpacity="0.85" />
        <rect width="100" height="11" rx="4" fill="rgba(94,234,212,0.22)" />
        {[8, 15, 22].map((x, i) => <circle key={x} cx={x} cy="5.5" r="2" fill={['#fb7185', '#fbbf24', '#34d399'][i]} />)}
        <g clipPath="url(#iso-term)">
          <g>
            <animateTransform attributeName="transform" type="translate" from="0 0" to="0 -88" dur="6s" repeatCount="indefinite" />
            {[0, 176].map((off) => term.map(([x, y, w], i) => <rect key={`${off}-${i}`} x={x} y={y + off / 2} width={w} height="2.6" rx="1" fill={i % 5 === 0 ? '#c4b5fd' : '#7dd3fc'} opacity={0.4 + (i % 3) * 0.2} />))}
          </g>
        </g>
        <rect x="8" y="160" width="6" height="7" fill="#a5f3fc" className="sv-caret" />
      </g>
      </g>
      <g style={par(3)}>
      {/* contact shadow under the stack */}
      <ellipse cx={cx} cy="292" rx="78" ry="30" fill="#020617" opacity="0.55" filter="url(#iso-blur)" />
      {/* light beam rising from the stack */}
      <path d={`M${cx - 30} ${top - 10} L${cx - 14} 0 L${cx + 14} 0 L${cx + 30} ${top - 10}Z`} fill="url(#iso-beam)" className="iso-glow-fill" />
      {/* orbit ring (back half) */}
      <ellipse cx={cx} cy={top + 70} rx="104" ry="58" fill="none" stroke="#67e8f9" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="2 7" className="iso-orbit" />
      {/* server stack: slabs bob in a wave */}
      {[...layers].reverse().map((cy, ri) => {
        const i = layers.length - 1 - ri
        return (
          <g key={cy} className="iso-bob" style={{ animationDelay: `${(i * 0.16).toFixed(2)}s` }}>
            <path d={rh(cx, cy + t + 3, a, b)} fill="rgba(4,10,30,0.55)" />
            <path d={`M${cx - a} ${cy} L${cx} ${cy + b} L${cx} ${cy + b + t} L${cx - a} ${cy + t}Z`} fill="url(#iso-left)" stroke="url(#iso-left)" strokeWidth="5" strokeLinejoin="round" />
            <path d={`M${cx} ${cy + b} L${cx + a} ${cy} L${cx + a} ${cy + t} L${cx} ${cy + b + t}Z`} fill="url(#iso-right)" stroke="url(#iso-right)" strokeWidth="5" strokeLinejoin="round" />
            <path d={rh(cx, cy, a, b)} fill="url(#iso-top)" stroke="#c7f6ff" strokeWidth="5" strokeLinejoin="round" />
            <path d={`M${cx} ${cy + b + 2} L${cx} ${cy + b + t + 1}`} stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.4" />
            <path d={rh(cx, cy, a - 9, b - 5)} fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.1" strokeLinejoin="round" />
            {[0.7, 0.8, 0.9].map((sx) => <circle key={sx} cx={cx - a + sx * a} cy={cy + sx * b + t / 2 + 1} r="1.6" fill="#ecfeff" className="sv-blink" style={{ animationDelay: `${(i * 0.3 + sx).toFixed(2)}s` }} />)}
            <path d={`M${cx + a * 0.14} ${cy + b * 0.86 + t / 2} L${cx + a * 0.7} ${cy + b * 0.3 + t / 2}`} stroke="#fdf4ff" strokeOpacity="0.75" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        )
      })}
      {/* glowing pixel grid on the top slab */}
      <g className="iso-bob">
        {cells.map(([x, y, u, v]) => (
          <path key={`${u}-${v}`} d={rh(x, y, a / n - 1.2, b / n - 0.7)} fill={(u + v) % 3 ? '#38bdf8' : '#a78bfa'} className="sv-cell" style={{ animationDelay: `${(((u * 5 + v * 3) % 9) * 0.22).toFixed(2)}s` }} />
        ))}
      </g>
      {/* orbit ring (front half) with a satellite */}
      <path d={`M${cx - 104} ${top + 70} A104 58 0 0 0 ${cx + 104} ${top + 70}`} fill="none" stroke="#a78bfa" strokeOpacity="0.75" strokeWidth="1.5" filter="url(#sv-glow)" />
      <Packet d={`M${cx - 104} ${top + 70} A104 58 0 0 0 ${cx + 104} ${top + 70} A104 58 0 0 0 ${cx - 104} ${top + 70}`} dur={7} color="#f0abfc" r={3.4} />
      {/* particles rising from the stack */}
      {particles.map(([x, y, d, dur], i) => <rect key={i} x={x} y={y} width="2.4" height="2.4" fill={i % 4 ? '#a5f3fc' : '#f0abfc'} className="iso-rise" style={{ animationDelay: `${d.toFixed(2)}s`, animationDuration: `${dur}s` }} />)}
      </g>
      {/* data stream from the stack into the cloud */}
      <g style={par(5)}>
      <path d={stream} fill="none" stroke="url(#iso-stream)" strokeWidth="2" strokeDasharray="5 6" className="pv-flow" filter="url(#sv-glow)" />
      {[0, 0.9, 1.8].map((at) => <Packet key={at} d={stream} dur={2.7} at={at} color="#f5d0fe" r={3} />)}
      </g>
      {/* floating containers */}
      <g style={par(13)}>
      <IsoCube x={402} y={150} tone="v" delay={0.4} />
      <IsoCube x={372} y={186} delay={1.1} />
      <IsoCube x={414} y={210} w={10} d={11} delay={1.8} />
      </g>
      {/* extruded cloud with a shadow that breathes with it */}
      <g style={par(9)}>
      <ellipse cx="330" cy="326" rx="74" ry="15" fill="#020617" opacity="0.6" filter="url(#iso-blur)" className="iso-shadow" />
      <g className="iso-float">
        {[5, 4, 3, 2, 1].map((k) => <path key={k} d={cloud} transform={`translate(${-k * 3.4} ${-k * 2.6})`} fill={k > 3 ? '#5b21b6' : k > 1 ? '#7e22ce' : '#a21caf'} />)}
        <path d={cloud} transform="translate(-1.6 -1.2)" fill="#67e8f9" />
        <path d={cloud} fill="url(#iso-cloud)" />
        <path d={cloud} fill="url(#iso-cloud-shine)" />
        <path d={cloud} fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.2" />
        {/* upload arrow */}
        <g className="iso-up">
          <path d="M335 298 v-26 M325 282 l10 -10 l10 10" fill="none" stroke="#6d28d9" strokeOpacity="0.85" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      </g>
      {/* drifting light orbs (mid depth) */}
      <g style={par(16)}>
        {orbs.map(([x, y, dur], i) => <circle key={i} cx={x} cy={y} r="2.8" fill="#cffafe" filter="url(#sv-glow)" className="iso-orb" style={{ animationDuration: `${dur}s`, animationDelay: `${-i * 1.3}s` }} />)}
      </g>
      {/* out-of-focus foreground bokeh: depth-of-field cue */}
      <g style={par(26)}>
        {[[26, 336, 14, "#67e8f9"], [420, 96, 11, "#e879f9"], [236, 352, 9, "#a78bfa"]].map(([x, y, r, c], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={c} opacity="0.28" filter="url(#iso-bokeh)" className="iso-orb" style={{ animationDuration: `${9 + i * 2}s` }} />
        ))}
      </g>
    </g>
  )
}

const SCENES = {
  'ai-agents': { C: Agents, title: 'AGENTIC WORKFLOW' },
  rag: { C: Rag, title: 'RETRIEVAL-AUGMENTED GENERATION' },
  'generative-ai': { C: GenAI, title: 'LLM INFERENCE' },
  'sovereign-ai': { C: Sovereign, title: 'SOVEREIGN AI' },
  'ai-development': { C: Neural, title: 'MODEL DEVELOPMENT' },
  cloud: { C: IsoCloud, title: 'CLOUD PLATFORM' },
  fintech: { C: FinTech, title: 'PAYMENT FLOW' },
}

export default function ServiceVisual({ variant, label, className = '' }) {
  const ref = useRef(null)
  const [paused, setPaused] = useState(false)
  const scene = SCENES[variant] ?? SCENES['ai-agents']
  const Scene = scene.C

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = true
    const apply = () => {
      const stop = mq.matches || !visible
      if (stop) svg.pauseAnimations()
      else svg.unpauseAnimations()
      setPaused(stop)
    }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; apply() })
    io.observe(svg)
    mq.addEventListener('change', apply)
    apply()
    return () => { io.disconnect(); mq.removeEventListener('change', apply) }
  }, [])

  return (
    <svg ref={ref} viewBox="0 0 440 360" role="img" aria-label={label} className={`block h-auto w-full ${paused ? 'sv-paused' : ''} ${className}`}>
      <defs>
        <radialGradient id="sv-bg" cx="72%" cy="8%" r="95%">
          <stop offset="0" stopColor="#1a2250" />
          <stop offset="0.55" stopColor="#0c1020" />
          <stop offset="1" stopColor="#07090f" />
        </radialGradient>
        <pattern id="sv-grid" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M22 0H0V22" fill="none" stroke="rgba(255,255,255,0.04)" />
        </pattern>
        <linearGradient id="sv-edge" x1="0" x2="1">
          <stop offset="0" stopColor="#5b8cff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#a78bfa" stopOpacity="0.75" />
        </linearGradient>
        <radialGradient id="iso-bg" cx="55%" cy="35%" r="80%">
          <stop offset="0" stopColor="#13246b" />
          <stop offset="0.6" stopColor="#0a1440" />
          <stop offset="1" stopColor="#050a22" />
        </radialGradient>
        <linearGradient id="iso-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3ee3ff" />
          <stop offset="1" stopColor="#4f6bff" />
        </linearGradient>
        <linearGradient id="iso-right" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#d946ef" />
        </linearGradient>
        <linearGradient id="iso-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a5f3fc" />
          <stop offset="1" stopColor="#c4b5fd" />
        </linearGradient>
        <linearGradient id="iso-cloud" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a5f3fc" />
          <stop offset="0.55" stopColor="#bae6fd" />
          <stop offset="1" stopColor="#e879f9" />
        </linearGradient>
        <radialGradient id="iso-halo">
          <stop offset="0" stopColor="#38bdf8" stopOpacity="0.32" />
          <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.12" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="iso-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#a5f3fc" stopOpacity="0.45" />
          <stop offset="1" stopColor="#a5f3fc" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="iso-stream" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#e879f9" />
        </linearGradient>
        <radialGradient id="iso-cloud-shine" cx="30%" cy="20%" r="60%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="iso-fade-g" cx="50%" cy="80%" r="60%">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="iso-fade"><rect width="440" height="360" fill="url(#iso-fade-g)" /></mask>
        <filter id="iso-blur" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="iso-bokeh" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3.5" /></filter>
        <filter id="sv-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="440" height="360" fill="url(#sv-bg)" />
      <rect width="440" height="360" fill="url(#sv-grid)" />
      <Scene />
      <text x="22" y="22" fill="rgba(171,138,255,0.9)" fontSize="8.5" fontFamily={MONO} letterSpacing="1.6">{scene.title}</text>
      <text x="418" y="22" textAnchor="end" fill="rgba(201,207,221,0.45)" fontSize="8" fontFamily={MONO} letterSpacing="0.8">illustrative</text>
    </svg>
  )
}
