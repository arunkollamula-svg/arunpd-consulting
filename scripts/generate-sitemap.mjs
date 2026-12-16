// Generates public/sitemap.xml from scripts/site-routes.mjs. Runs before every build.
import { writeFileSync } from 'node:fs'
import { siteRoutes } from './site-routes.mjs'

const base = 'https://arunpd.com'
const today = new Date().toISOString().slice(0, 10)
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${siteRoutes.map((r) => `  <url><loc>${base}${r.path}</loc><lastmod>${today}</lastmod><changefreq>${r.freq}</changefreq><priority>${r.priority}</priority></url>`).join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log(`sitemap.xml: ${siteRoutes.length} URLs`)
