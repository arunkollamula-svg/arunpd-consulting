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


/* Isometric cloud-platform stack (cloud page). Original illustration. */
// Parallax: shift a layer by its depth using --px/--py (-1..1) set by the Tilt3D wrapper.
const par = (d) => ({ transform: `translate(calc(var(--px, 0) * ${d}px), calc(var(--py, 0) * ${(d * 0.6).toFixed(1)}px))` })
const rh = (x, y, A, B) => `M${x} ${y - B} L${x + A} ${y} L${x} ${y + B} L${x - A} ${y}Z`

const CX = 220, A = 104, B = 54, Y0 = 122
// Face transforms: draw details in local coords (u across 0..A, v down 0..th); the matrix skews them onto the face.
const leftM = (y) => `matrix(1 ${(B / A).toFixed(4)} 0 1 ${CX - A} ${y})`
const rightM = (y) => `matrix(1 ${(-B / A).toFixed(4)} 0 1 ${CX} ${y + B})`
const topM = (y) => `matrix(${A / 100} ${B / 100} ${-A / 100} ${B / 100} ${CX} ${y - B})`

const waveBars = (th, seed) => {
  let d = ''
  for (let u = 1; u < A; u += 1.6) {
    const peak = Math.pow(Math.sin(u * 0.19 + seed) * 0.5 + 0.5, 3)
    const env = 0.55 + 0.45 * Math.sin(u * 0.055 + seed * 2)
    const h = 2 + peak * env * (th - 7) + ((Math.round(u * 7) * 31 + seed * 17) % 5) * 0.5
    d += `M${u.toFixed(1)} ${th - 2}V${(th - 2 - h).toFixed(1)}`
  }
  return d
}

function Face({ y, th, side, kind, children }) {
  const dark = kind !== 'glass' && kind !== 'wave'
  const fill = dark ? `url(#dc-${side})` : kind === 'wave' ? 'rgba(76,29,149,0.28)' : 'rgba(96,165,250,0.16)'
  return (
    <g transform={side === 'l' ? leftM(y) : rightM(y)}>
      <rect width={A} height={th} fill={fill} stroke={dark ? 'rgba(125,211,252,0.55)' : '#93c5fd'} strokeOpacity={dark ? 1 : 0.85} strokeWidth="1" />
      {children}
    </g>
  )
}

function TierDetails({ kind, th, side }) {
  if (kind === 'nodes') {
    return (
      <g>
        <line x1="0" y1={th / 2} x2={A} y2={th / 2} stroke="#38bdf8" strokeOpacity="0.75" />
        {[22, 66].map((u) => (
          <g key={u}>
            <rect x={u - 8} y={th / 2 - 7} width="16" height="14" rx="3" fill="#1e3a8a" stroke="#7dd3fc" />
            <circle cx={u} cy={th / 2} r="1.6" fill="#bae6fd" className="sv-blink" style={{ animationDelay: `${u / 40}s` }} />
          </g>
        ))}
        <circle r="2.2" fill="#e0f2fe" filter="url(#sv-glow)">
          <animateMotion path={`M0 ${th / 2} L${A} ${th / 2}`} dur="2.4s" begin={side === 'l' ? '0s' : '-1.2s'} repeatCount="indefinite" />
        </circle>
      </g>
    )
  }
  if (kind === 'wave') {
    const c = side === 'l' ? 'url(#dc-wave-l)' : 'url(#dc-wave-r)'
    return (
      <g>
        {[0, 1, 2].map((k) => <line key={k} x1="0" x2={A} y1={7 + k * 8} y2={7 + k * 8} stroke="rgba(167,139,250,0.18)" />)}
        <path d={waveBars(th, side === 'l' ? 1 : 4)} stroke={c} strokeWidth="1.1" className="dc-wave" filter="url(#sv-glow)" />
        <path d={waveBars(th, side === 'l' ? 2.6 : 5.3)} stroke={c} strokeWidth="0.9" opacity="0.6" className="dc-wave dc-wave2" />
      </g>
    )
  }
  if (kind === 'boxes') {
    return (
      <g>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={4 + i * 20} y="4" width="16" height={th - 8} rx="3" fill="#16306e" stroke="#60a5fa" />
            <rect x={4 + i * 20} y="4" width="16" height={th - 8} rx="3" fill="#38bdf8" className="sv-cell" style={{ animationDelay: `${(i * 0.45 + (side === 'r' ? 1.1 : 0)).toFixed(2)}s` }} />
            <rect x={9 + i * 20} y={th / 2 - 3} width="6" height="6" rx="1" fill="none" stroke="#bfdbfe" strokeWidth="0.8" />
          </g>
        ))}
      </g>
    )
  }
  if (kind === 'rack') {
    return (
      <g>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={3 + i * 34} y="3" width="30" height={th - 6} rx="2" fill="#070d22" stroke="rgba(96,165,250,0.5)" />
            {[0, 1, 2].map((r) => <line key={r} x1={7 + i * 34} x2={29 + i * 34} y1={9 + r * 6} y2={9 + r * 6} stroke="rgba(148,163,184,0.25)" />)}
            {[0, 1].map((l) => (
              <rect key={l} x={8 + i * 34 + l * 6} y={th - 10} width="3.5" height="2" fill={(i + l) % 3 === 0 ? '#fbbf24' : '#22d3ee'} className="sv-blink" style={{ animationDelay: `${((i * 2 + l) * 0.33 + (side === 'r' ? 0.5 : 0)).toFixed(2)}s` }} />
            ))}
          </g>
        ))}
      </g>
    )
  }
  return null
}

function EdgeCube({ x, y, w = 30, delay = 0 }) {
  const h = w * 0.55, d = w * 1.05
  return (
    <g className="iso-bob" style={{ animationDelay: `${delay}s`, animationDuration: '4.6s' }}>
      <rect x={x - 6} y={y - 48} width="12" height="46" fill="url(#dc-beam)" className="iso-glow-fill" />
      <path d={`M${x - w} ${y} L${x} ${y + h} L${x} ${y + h + d} L${x - w} ${y + d}Z`} fill="url(#dc-l)" stroke="rgba(125,211,252,0.5)" />
      <path d={`M${x} ${y + h} L${x + w} ${y} L${x + w} ${y + d} L${x} ${y + h + d}Z`} fill="url(#dc-r)" stroke="rgba(125,211,252,0.5)" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <path d={`M${x - w + 5} ${y + 8 + r * 8} L${x - 5} ${y + h + 8 + r * 8 - (5 * h) / w}`} stroke="rgba(148,163,184,0.3)" />
          <circle cx={x + 8 + r * 6} cy={y + h + 10 - ((8 + r * 6) * h) / w + r * 7} r="1.3" fill="#22d3ee" className="sv-blink" style={{ animationDelay: `${(r * 0.4 + delay).toFixed(2)}s` }} />
        </g>
      ))}
      <path d={rh(x, y, w, h)} fill="#0c1a40" stroke="#7dd3fc" strokeOpacity="0.7" />
      <path d={rh(x, y, w * 0.4, h * 0.4)} fill="#7dd3fc" className="iso-glow-fill" filter="url(#sv-glow)" />
    </g>
  )
}

const ICON_STROKE = { fill: 'none', stroke: '#7dd3fc', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' }

function IsoCloud() {
  const tiers = [
    { kind: 'glass', th: 16, off: 0 },
    { kind: 'nodes', th: 22, off: 20 },
    { kind: 'wave', th: 30, off: 46 },
    { kind: 'boxes', th: 22, off: 80 },
    { kind: 'rack', th: 28, off: 106 },
  ]
  const YB = Y0 + 134 + 6
  const leftIcons = [150, 200, 250]
  const shields = [150, 200, 250]
  const shield = (x, y) => `M${x} ${y - 13} L${x + 11} ${y - 8} V${y} C${x + 11} ${y + 8} ${x + 5} ${y + 12} ${x} ${y + 14} C${x - 5} ${y + 12} ${x - 11} ${y + 8} ${x - 11} ${y} V${y - 8}Z`
  const cloud = 'M186 62 h68 a15 15 0 0 0 1 -30 a22 22 0 0 0 -39 -9 a18 18 0 0 0 -31 7 a15 15 0 0 0 1 32z'
  const link = 'M96 334 Q220 366 344 334'
  return (
    <g>
      <rect width="440" height="360" fill="url(#dc-bg)" />
      {/* background frame */}
      <g style={par(-6)}>
        <rect x="58" y="70" width="324" height="200" rx="42" fill="none" stroke="#38bdf8" strokeOpacity="0.4" strokeDasharray="7 6" className="pv-flow" />
        <rect x="80" y="88" width="280" height="190" rx="32" fill="rgba(30,64,175,0.06)" stroke="#60a5fa" strokeOpacity="0.18" />
        <ellipse cx={CX} cy={YB + 14} rx="182" ry="60" fill="none" stroke="#38bdf8" strokeOpacity="0.28" strokeDasharray="3 6" />
      </g>
      {/* side links (drawn under the stack) */}
      <g style={par(5)}>
        {leftIcons.map((y, i) => {
          const d = `M54 ${y} L132 ${y}`
          return (
            <g key={`l${y}`}>
              <path d={d} stroke="#38bdf8" strokeOpacity="0.8" strokeWidth="1.3" filter="url(#sv-glow)" />
              <circle cx="54" cy={y} r="2.5" fill="#7dd3fc" />
              <Packet d={d} dur={1.8} at={i * 0.6} color="#e0f2fe" r={2.4} />
            </g>
          )
        })}
        {shields.map((y, i) => {
          const d = `M308 ${y} L388 ${y}`
          return (
            <g key={`r${y}`}>
              <path d={d} stroke="#38bdf8" strokeOpacity="0.8" strokeWidth="1.3" filter="url(#sv-glow)" />
              <circle cx="388" cy={y} r="2.5" fill="#7dd3fc" />
              <Packet d={d} dur={1.8} at={0.3 + i * 0.6} color="#e0f2fe" r={2.4} />
            </g>
          )
        })}
      </g>
      {/* base platform */}
      <g style={par(2)}>
        <path d={`M${CX - 126} ${YB} L${CX} ${YB + 66} L${CX} ${YB + 75} L${CX - 126} ${YB + 9}Z`} fill="#081128" />
        <path d={`M${CX} ${YB + 66} L${CX + 126} ${YB} L${CX + 126} ${YB + 9} L${CX} ${YB + 75}Z`} fill="#060d20" />
        <path d={rh(CX, YB, 126, 66)} fill="#0b1638" stroke="#38bdf8" strokeWidth="1.4" className="iso-glow" filter="url(#sv-glow)" />
        <path d={rh(CX, YB, 112, 58)} fill="none" stroke="#60a5fa" strokeOpacity="0.35" strokeDasharray="4 5" className="pv-flow" />
        {/* tiers, bottom to top */}
        {[...tiers].reverse().map((t) => {
          const y = Y0 + t.off
          return (
            <g key={t.kind}>
              <Face y={y} th={t.th} side="l" kind={t.kind}><TierDetails kind={t.kind} th={t.th} side="l" /></Face>
              <Face y={y} th={t.th} side="r" kind={t.kind}><TierDetails kind={t.kind} th={t.th} side="r" /></Face>
              <line x1={CX} y1={y + B} x2={CX} y2={y + B + t.th} stroke="#bae6fd" strokeOpacity="0.9" />
            </g>
          )
        })}
        {/* status check on the node tier's front corner */}
        <g className="sv-pulse">
          <circle cx={CX} cy={Y0 + 20 + B + 11} r="10" fill="#0b1638" stroke="#7dd3fc" strokeWidth="1.4" filter="url(#sv-glow)" />
          <path d={`M${CX - 4.5} ${Y0 + 20 + B + 11} l3 3 l6 -6.5`} fill="none" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* glass top with circuit chip */}
        <g transform={topM(Y0)}>
          <rect width="100" height="100" fill="rgba(125,180,255,0.16)" stroke="#bfdbfe" strokeOpacity="0.9" />
          <rect x="10" y="10" width="80" height="80" fill="rgba(30,64,175,0.25)" stroke="#93c5fd" strokeOpacity="0.5" />
          {[30, 50, 70].map((g) => (
            <g key={g} stroke="rgba(147,197,253,0.18)">
              <line x1={g} y1="10" x2={g} y2="90" />
              <line x1="10" y1={g} x2="90" y2={g} />
            </g>
          ))}
          {[[24, 24], [76, 24], [24, 76], [76, 76]].map(([x, y]) => (
            <g key={`${x}${y}`}>
              <path d={`M${x} ${y} L${x} 50 L50 50`} fill="none" stroke="#60a5fa" strokeOpacity="0.7" />
              <rect x={x - 6} y={y - 6} width="12" height="12" rx="2" fill="#1e3a8a" stroke="#93c5fd" />
            </g>
          ))}
          <rect x="40" y="40" width="20" height="20" rx="3" fill="#0b1638" stroke="#bae6fd" />
          <rect x="44" y="44" width="12" height="12" rx="2" fill="#7dd3fc" className="iso-glow-fill" filter="url(#sv-glow)" />
        </g>
      </g>
      {/* icons */}
      <g style={par(7)}>
        {leftIcons.map((y, i) => (
          <g key={`ic${y}`}>
            <circle cx="38" cy={y} r="16" fill="#0a1433" stroke="#38bdf8" strokeOpacity="0.85" filter="url(#sv-glow)" />
            {i === 0 && (<g {...ICON_STROKE}><circle cx="38" cy={y} r="7" /><ellipse cx="38" cy={y} rx="3" ry="7" /><path d={`M31 ${y}h14`} /></g>)}
            {i === 1 && (<g {...ICON_STROKE}><rect x="31" y={y - 6} width="14" height="10" rx="1.5" /><path d={`M35 ${y - 1}l2 2 l4 -4 M35 ${y + 7}h6`} /></g>)}
            {i === 2 && (<g {...ICON_STROKE}><circle cx="38" cy={y - 3} r="3.5" /><path d={`M31.5 ${y + 7}a6.5 6 0 0 1 13 0`} /></g>)}
          </g>
        ))}
        {shields.map((y, i) => (
          <g key={`sh${y}`}>
            <path d={shield(402, y)} fill="#0a1433" stroke="#5eead4" strokeWidth="1.5" filter="url(#sv-glow)" />
            <path d={shield(402, y)} fill="rgba(94,234,212,0.35)" className="sv-step" style={{ animationDelay: `${i * 2}s` }} />
            <path d={`M397 ${y} l3.5 3.5 l6 -6.5`} fill="none" stroke="#99f6e4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </g>
      {/* cloud, rings and beam */}
      <g style={par(4)}>
        {[[34, 9], [52, 14]].map(([rx, ry], i) => (
          <ellipse key={rx} cx={CX} cy={Y0 - 44} rx={rx} ry={ry} fill="none" stroke="#7dd3fc" strokeOpacity={0.7 - i * 0.25} strokeDasharray="3 4" className="iso-orbit" />
        ))}
        <line x1={CX} y1="62" x2={CX} y2={Y0} stroke="url(#dc-beam-v)" strokeWidth="2" filter="url(#sv-glow)" />
        <circle cx={CX} cy={Y0} r="3" fill="#e0f2fe" filter="url(#sv-glow)" className="sv-pulse" />
        {[0, 0.8].map((at) => <Packet key={at} d={`M${CX} 62 L${CX} ${Y0}`} dur={1.6} at={at} color="#e0f2fe" r={2.4} />)}
        <g className="iso-float">
          <path d={cloud} fill="#60a5fa" opacity="0.35" filter="url(#iso-blur)" />
          <path d={cloud} fill="url(#dc-cloud)" stroke="#bfdbfe" strokeOpacity="0.8" />
        </g>
      </g>
      {/* edge nodes and links */}
      <g style={par(11)}>
        <path d={link} fill="none" stroke="#38bdf8" strokeOpacity="0.7" strokeDasharray="5 5" className="pv-flow" />
        <Packet d={link} dur={3} color="#7dd3fc" />
        <Packet d={link} dur={3} at={1.5} color="#c4b5fd" back />
        <EdgeCube x={66} y={290} />
        <EdgeCube x={374} y={290} delay={1.3} />
      </g>
      {/* out-of-focus foreground bokeh */}
      <g style={par(24)}>
        {[[18, 340, 13, '#38bdf8'], [426, 70, 10, '#818cf8'], [300, 352, 8, '#22d3ee']].map(([x, y, r, c], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={c} opacity="0.25" filter="url(#iso-bokeh)" className="iso-orb" style={{ animationDuration: `${9 + i * 2}s` }} />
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
        <radialGradient id="dc-bg" cx="50%" cy="42%" r="75%">
          <stop offset="0" stopColor="#0d2154" />
          <stop offset="0.6" stopColor="#071233" />
          <stop offset="1" stopColor="#030817" />
        </radialGradient>
        <linearGradient id="dc-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15306e" /><stop offset="1" stopColor="#0b1a42" /></linearGradient>
        <linearGradient id="dc-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f2458" /><stop offset="1" stopColor="#081332" /></linearGradient>
        <linearGradient id="dc-wave-l" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#6d28d9" /><stop offset="1" stopColor="#c4b5fd" /></linearGradient>
        <linearGradient id="dc-wave-r" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#c2410c" /><stop offset="1" stopColor="#fdba74" /></linearGradient>
        <linearGradient id="dc-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#7dd3fc" stopOpacity="0.55" /><stop offset="1" stopColor="#7dd3fc" stopOpacity="0" /></linearGradient>
        <linearGradient id="dc-beam-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfdbfe" /><stop offset="1" stopColor="#38bdf8" /></linearGradient>
        <linearGradient id="dc-cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfdbfe" /><stop offset="1" stopColor="#3b82f6" /></linearGradient>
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
