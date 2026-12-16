# arunpd.com

Portfolio and consulting site for Arun P Divakaran: Applied AI, Agentic AI, Sovereign AI, Cloud and FinTech.

**Stack:** React 19 · Vite 8 · Tailwind CSS 4 · shadcn/ui · Motion (framer-motion) · GSAP · React Bits · React Router · Lenis · Lucide

- `src/components/shadcn/` — shadcn/ui components (Button, Input, Textarea, Label, Select, Tabs, Sheet), themed to the site palette via the tokens at the top of `src/index.css`. Add more with `npx shadcn@latest add <name>`.
- `src/components/reactbits/` — React Bits components (SplitText, ShinyText, ClickSpark). Add more with `npx shadcn@latest add https://reactbits.dev/r/<Name>-JS-TW`, then move the file into this folder.
- `src/lib/gsap.js` — GSAP + ScrollTrigger/SplitText registration. Lenis is driven by the GSAP ticker (`src/lib/smoothScroll.js`) so smooth scroll and ScrollTrigger stay in sync.
- **Pre-rendering:** `npm run build` renders every route to static HTML (`scripts/prerender.mjs`), so search engines, AI crawlers and link previews see full content and per-page metadata; the browser then hydrates it. Routes come from `scripts/site-routes.mjs` (also used for the sitemap). Code must not touch `window`/`document` during render — only inside effects.
- **Region pages:** `/locations/usa`, `/locations/europe`, `/locations/middle-east`, defined in `src/data/regions.js`. Add a region there and it gets a page, sitemap entry and footer link.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/ (regenerates sitemap.xml first)
npm run preview    # serve the production build
npm run og         # regenerate public/og-image.png
```

## Contact form setup (required for direct delivery)

The form sends inquiries through [Web3Forms](https://web3forms.com). The service is free and works on any static host.

1. Go to web3forms.com and create an access key for `arunkollamula@gmail.com`.
2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_ACCESS_KEY=<your key>`.
   On Vercel or Netlify, add the same variable in the project settings.
3. Rebuild.

Without a key, the form still works: it validates the input, then opens the visitor's email app with the inquiry pre-filled.
The form also has a honeypot field and a minimum fill time to filter spam.

## Editing content

All copy lives in plain data files. You don't need to touch any components.

| What | File |
|---|---|
| Name, email, phone, WhatsApp, LinkedIn, location | `src/config/site.js` |
| AI services | `src/data/services.js` |
| Cloud services and platforms | `src/data/cloud.js` |
| FinTech capabilities and payment rails | `src/data/fintech.js` |
| **Projects** | `src/data/projects.js` |
| Experience timeline | `src/data/experience.js` |
| Technology stack | `src/data/stack.js` |
| Engagement process | `src/data/process.js` |

### Adding a project
Copy an entry in `src/data/projects.js` and give it a unique `slug`. You get all of these automatically:
- a homepage card (if `featured: true`)
- a listing on `/projects`
- a detail page at `/projects/<slug>`
- a sitemap entry on the next build

Set `status` honestly. The options are `working`, `prototype`, `architecture` or `concept`.
Add `image: '/projects/x.webp'` (stored in `public/projects/`) to show a screenshot instead of the generated diagram.
Add `links: { demo, repo, caseStudy }` only with real URLs.

## Deploy

This is a static single-page app. Unknown paths must fall back to `index.html`; the configs for that are already included:
- **Vercel:** `vercel.json`
- **Netlify / Cloudflare Pages:** `public/_redirects`

## SEO
- Per-route titles, descriptions, canonical URLs and Open Graph/Twitter tags (`src/components/seo/Seo.jsx`)
- JSON-LD for Person, ProfessionalService and WebSite (`index.html`), plus per-page ContactPage and CreativeWork data
- `robots.txt`, an auto-generated `sitemap.xml`, and a 1200×630 `og-image.png`
