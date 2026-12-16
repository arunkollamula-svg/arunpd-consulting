import { useEffect } from 'react'
import { site } from '../../config/site'
import { ssrHead } from '../../lib/ssrHead'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

// Updates the static tags shipped in index.html so each route has unique, non-duplicated metadata.
export default function Seo({ title, description = site.description, path = '/', image = site.ogImage, type = 'website', jsonLd, noindex = false }) {
  const fullTitle = title ? `${title} | Arun P Divakaran` : site.title
  const url = `${site.url}${path}`
  const img = image.startsWith('http') ? image : `${site.url}${image}`

  // Build-time pre-render: hand the metadata to scripts/prerender.mjs.
  if (import.meta.env.SSR) ssrHead.current = { title: fullTitle, description, url, image: img, type, noindex }

  useEffect(() => {
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:image', img)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', img)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', url)
  }, [fullTitle, description, url, type, img, noindex])

  return jsonLd ? <script type="application/ld+json">{JSON.stringify(jsonLd)}</script> : null
}
