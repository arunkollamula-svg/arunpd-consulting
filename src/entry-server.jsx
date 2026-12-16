import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { routes } from './routes'
import { ssrHead } from './lib/ssrHead'

// Renders one URL to HTML at build time, waiting for lazy pages, and returns its <head> metadata.
export async function render(url) {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(`https://arunpd.com${url}`))
  const router = createStaticRouter(handler.dataRoutes, context)
  ssrHead.current = null
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
  const html = await new Response(prelude).text()
  return { html, head: ssrHead.current }
}
