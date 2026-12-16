// During build-time pre-rendering, <Seo> records the page's metadata here so the pre-renderer can
// write it into the static HTML <head> (crawlers and link previews read it without running JS).
export const ssrHead = { current: null }
