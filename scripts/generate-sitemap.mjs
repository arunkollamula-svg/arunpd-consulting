// Generates public/sitemap.xml from the route list and src/data/projects.js. Runs before every build.
import { writeFileSync } from 'node:fs'
import { projects } from '../src/data/projects.js'

const base = 'https://arunpd.com'
const today = new Date().toISOString().slice(0, 10)
const routes = [
  { path: '/', priority: '1.0', freq: 'monthly' },
  { path: '/projects', priority: '0.8', freq: 'monthly' },
  { path: '/contact', priority: '0.8', freq: 'yearly' },
  ...projects.map((p) => ({ path: `/projects/${p.slug}`, priority: '0.7', freq: 'monthly' })),
]
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${base}${r.path}</loc><lastmod>${today}</lastmod><changefreq>${r.freq}</changefreq><priority>${r.priority}</priority></url>`).join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log(`sitemap.xml: ${routes.length} URLs`)
