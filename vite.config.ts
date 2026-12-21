import { defineConfig, loadEnv, type Plugin } from 'vite'
import { R, programmePath, trainingPath } from './src/lib/routes'
import { programmeAreas, trainingSlugs } from './src/data/programmeAreas'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { chatApi } from './server/vitePlugin'

/**
 * Static hosts such as GitHub Pages cannot send security headers, so production builds carry the
 * Content-Security-Policy and referrer policy as <meta> tags. Not applied to the dev server (its hot reload uses inline code).
 * connect-src allows https: so the enquiry form can post to whichever VITE_FORM_ENDPOINT is configured.
 */
function securityMeta(): Plugin {
  const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self' https:; object-src 'none'; base-uri 'self'; form-action 'self'"
  return {
    name: 'cme-security-meta',
    apply: 'build',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: csp }, injectTo: 'head-prepend' },
      { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' },
    ],
  }
}

/**
 * Search engines. VITE_SITE_URL is set only for the company's own domain (e.g. https://www.cme-qatar.com):
 * then the build is indexable and gets robots.txt + sitemap.xml (English and Arabic pages).
 * Without it (GitHub Pages portfolio copy, previews) every page says noindex, so the copy never competes with the real site.
 */
function searchEngines(siteUrl: string): Plugin {
  const site = siteUrl.replace(/\/$/, '')
  return {
    name: 'cme-search-engines',
    apply: 'build',
    transformIndexHtml: () => (site ? [] : [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' }, injectTo: 'head-prepend' }]),
    generateBundle() {
      if (!site) return
      const paths = [
        ...Object.values(R).filter((p) => p !== R.confirmation),
        ...programmeAreas.map((a) => programmePath(a.level, a.slug)),
        ...trainingSlugs.map((s) => trainingPath(s)),
      ]
      const url = (p: string, ar: boolean) => site + (ar ? (p === '/' ? '/ar' : '/ar' + p) : p)
      const entries = paths.map((p) => `  <url><loc>${url(p, false)}</loc><xhtml:link rel="alternate" hreflang="en" href="${url(p, false)}"/><xhtml:link rel="alternate" hreflang="ar" href="${url(p, true)}"/></url>\n  <url><loc>${url(p, true)}</loc><xhtml:link rel="alternate" hreflang="en" href="${url(p, false)}"/><xhtml:link rel="alternate" hreflang="ar" href="${url(p, true)}"/></url>`)
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nDisallow: /confirmation\nDisallow: /ar/confirmation\n\nSitemap: ${site}/sitemap.xml\n` })
    },
  }
}

// Settings come from the shell or from .env.production (see .env.production.example), so a build for the company's
// domain is just `npm run build` once that file is filled in.
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), 'VITE_'), ...process.env }
  return {
    plugins: [react(), tailwindcss(), chatApi(), securityMeta(), searchEngines(env.VITE_SITE_URL ?? '')],
    base: env.VITE_BASE || '/',
    server: { port: 5173, host: true },
  }
})
