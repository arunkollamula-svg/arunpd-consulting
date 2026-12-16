import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './index.css'
import App from './App'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pages are pre-rendered to HTML at build time (scripts/prerender.mjs): take over that markup
// instead of re-rendering it, so content is visible before any JavaScript runs.
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
