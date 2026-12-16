// Renders public/og-image.png (1200×630) for social sharing previews. Run: npm run og
import sharp from 'sharp'

let nodes = ''
let seed = 7
const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
const pts = Array.from({ length: 46 }, () => [700 + rnd() * 520, rnd() * 630])
for (let i = 0; i < pts.length; i++)
  for (let j = i + 1; j < pts.length; j++) {
    const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1])
    if (d < 140) nodes += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="#7aa2ff" stroke-opacity="${((1 - d / 140) * 0.35).toFixed(2)}"/>`
  }
pts.forEach(([x, y], i) => (nodes += `<circle cx="${x}" cy="${y}" r="${i % 7 === 0 ? 4 : 2}" fill="${i % 7 === 0 ? '#ab8aff' : '#c8d6ff'}" fill-opacity="0.8"/>`))

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs>
  <radialGradient id="a" cx="20%" cy="0%" r="80%"><stop offset="0" stop-color="#3d6df2" stop-opacity=".35"/><stop offset="1" stop-color="#07080c" stop-opacity="0"/></radialGradient>
  <radialGradient id="b" cx="95%" cy="90%" r="60%"><stop offset="0" stop-color="#9b6bff" stop-opacity=".28"/><stop offset="1" stop-color="#07080c" stop-opacity="0"/></radialGradient>
  <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#a9c2ff"/><stop offset="1" stop-color="#cbb5ff"/></linearGradient>
</defs>
<rect width="1200" height="630" fill="#07080c"/><rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/>
${nodes}
<text x="80" y="120" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="22" letter-spacing="4" fill="#7aa2ff">ARUNPD.COM</text>
<text x="80" y="250" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="64" font-weight="600" fill="#eef0f6">Engineering Intelligence.</text>
<text x="80" y="330" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="64" font-weight="600" fill="url(#t)">Building Autonomous Futures.</text>
<text x="80" y="420" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" fill="#eef0f6">Arun P Divakaran</text>
<text x="80" y="465" font-family="Consolas, Menlo, monospace" font-size="21" fill="#a3a9ba">Applied AI Engineer | Agentic AI | Enterprise AI | Sovereign Cloud</text>
<rect x="80" y="520" width="120" height="3" rx="1.5" fill="#5b8cff"/>
</svg>`

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(new URL('../public/og-image.png', import.meta.url).pathname.replace(/^\/(\w:)/, '$1'))
console.log('og-image.png written')
