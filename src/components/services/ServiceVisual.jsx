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

const hex = (cx, cy, r) => 'M' + Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i + Math.PI / 6
  return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
}).join(' L') + 'Z'

function CloudScene() {
  const clusters = [{ x0: 28, cx: 117, l: 'cluster a' }, { x0: 234, cx: 323, l: 'cluster b' }]
  const toA = 'M200 69 C200 90 117 88 117 132'
  const toB = 'M240 69 C240 90 323 88 323 132'
  const migrate = 'M100 295 C100 272 117 272 117 226'
  const iac = 'M330 295 C330 272 323 272 323 226'
  return (
    <g>
      {clusters.map((c) => (
        <g key={c.l}>
          <rect x={c.x0} y="100" width="178" height="150" rx="16" fill="rgba(34,211,238,0.04)" stroke="rgba(103,232,249,0.3)" />
          <Label x={c.x0 + 12} y={116}>{c.l}</Label>
          {[-47, 0, 47].map((dx) => [154, 204].map((y) => (
            <g key={`${dx}${y}`}>
              <path d={hex(c.cx + dx, y, 19)} fill="rgba(91,140,255,0.08)" stroke="rgba(122,162,255,0.55)" />
              <path d={hex(c.cx + dx, y, 19)} fill="rgba(103,232,249,0.35)" className="sv-cell" style={{ animationDelay: `${((dx + 47) / 47 + (y - 154) / 25 + c.cx / 100) % 2.2}s` }} />
            </g>
          )))}
        </g>
      ))}
      <Wire d={toA} />
      <Wire d={toB} />
      <Wire d={migrate} color="rgba(110,231,183,0.7)" />
      <Wire d={iac} color="rgba(171,138,255,0.7)" />
      <Box x={220} y={52} w={124} label="Load balancer" tone={3} glow />
      <Box x={100} y={312} w={130} label="On-prem / legacy" />
      <Box x={330} y={312} w={130} label="Terraform · CI/CD" tone={2} />
      <Label x={126} y={280} fill="rgba(110,231,183,0.85)">migrate</Label>
      <Label x={338} y={280} fill="rgba(203,181,255,0.85)">deploy</Label>
      {[0, 1.1].map((at) => <Packet key={`a${at}`} d={toA} dur={2.2} at={at} color={PACKET[2]} />)}
      {[0.5, 1.6].map((at) => <Packet key={`b${at}`} d={toB} dur={2.2} at={at} color={PACKET[0]} />)}
      <Packet d={migrate} dur={2.8} color={PACKET[3]} />
      <Packet d={iac} dur={2.8} at={1.4} color={PACKET[1]} />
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

const SCENES = {
  'ai-agents': { C: Agents, title: 'AGENTIC WORKFLOW' },
  rag: { C: Rag, title: 'RETRIEVAL-AUGMENTED GENERATION' },
  'generative-ai': { C: GenAI, title: 'LLM INFERENCE' },
  'sovereign-ai': { C: Sovereign, title: 'SOVEREIGN AI' },
  'ai-development': { C: Neural, title: 'MODEL DEVELOPMENT' },
  cloud: { C: CloudScene, title: 'CLOUD PLATFORM' },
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
      <text x="22" y="22" fill="rgba(171,138,255,0.9)" fontSize="8.5" fontFamily={MONO} letterSpacing="1.6">{scene.title}</text>
      <text x="418" y="22" textAnchor="end" fill="rgba(201,207,221,0.45)" fontSize="8" fontFamily={MONO} letterSpacing="0.8">illustrative</text>
      <Scene />
    </svg>
  )
}
