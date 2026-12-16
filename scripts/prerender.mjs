// Build-time pre-rendering: renders every route to static HTML with its own <head> metadata.
// Search engines, AI crawlers and link previews (LinkedIn, WhatsApp, X) get full content without
// running JavaScript; the browser then hydrates the same markup.
// Output: dist/index.html, dist/<route>.html (served as clean URLs by Vercel) and dist/404.html.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { siteRoutes } from './site-routes.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist/`
const ssrDir = `${root}dist-ssr/`
const template = readFileSync(`${dist}index.html`, 'utf8')
const { render } = await import(pathToFileURL(`${ssrDir}entry-server.js`).href)

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const text = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

function applyHead(html, h) {
  const swap = (re, value) => {
    if (!re.test(html)) throw new Error(`prerender: template tag not found: ${re}`)
    html = html.replace(re, value)
  }
  const meta = (kind, key, value) =>
    swap(new RegExp(`<meta ${kind}="${key}" content="[^"]*"`), `<meta ${kind}="${key}" content="${attr(value)}"`)

  swap(/<title>[\s\S]*?<\/title>/, `<title>${text(h.title)}</title>`)
  meta('name', 'description', h.description)
  meta('name', 'robots', h.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1')
  meta('property', 'og:title', h.title)
  meta('property', 'og:description', h.description)
  meta('property', 'og:url', h.url)
  meta('property', 'og:type', h.type)
  meta('property', 'og:image', h.image)
  meta('name', 'twitter:title', h.title)
  meta('name', 'twitter:description', h.description)
  meta('name', 'twitter:image', h.image)
  if (h.noindex) html = html.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '')
  else swap(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${attr(h.url)}"`)
  return html
}

async function page(url, file) {
  const { html, head } = await render(url)
  if (!head) throw new Error(`prerender: ${url} rendered no <Seo> metadata`)
  if (!html.includes('<h1')) throw new Error(`prerender: ${url} has no <h1>`)
  const out = applyHead(template, head).replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  mkdirSync(dirname(`${dist}${file}`), { recursive: true })
  writeFileSync(`${dist}${file}`, out)
  console.log(`  ${url.padEnd(44)} → ${file}  (${Math.round(out.length / 1024)} KB)`)
}

console.log('prerender:')
for (const { path } of siteRoutes) await page(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
await page('/404', '404.html')
rmSync(ssrDir, { recursive: true, force: true })
