// Every public URL of the site. Used by the sitemap generator and the build-time pre-renderer.
import { projects } from '../src/data/projects.js'
import { regions } from '../src/data/regions.js'
import { servicePages } from '../src/data/servicePages.js'

export const siteRoutes = [
  { path: '/', priority: '1.0', freq: 'monthly' },
  { path: '/services', priority: '0.9', freq: 'monthly' },
  ...servicePages.map((s) => ({ path: `/services/${s.slug}`, priority: '0.9', freq: 'monthly' })),
  { path: '/projects', priority: '0.8', freq: 'monthly' },
  { path: '/contact', priority: '0.8', freq: 'yearly' },
  ...regions.map((r) => ({ path: `/locations/${r.slug}`, priority: '0.9', freq: 'monthly' })),
  ...projects.map((p) => ({ path: `/projects/${p.slug}`, priority: '0.7', freq: 'monthly' })),
]
