import { defineConfig, type Plugin } from 'vite'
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

export default defineConfig({
  plugins: [react(), tailwindcss(), chatApi(), securityMeta()],
  base: process.env.VITE_BASE ?? '/',
  server: { port: 5173, host: true },
})
