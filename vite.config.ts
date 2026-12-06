import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

/**
 * Link previews (WhatsApp, Facebook…) need absolute URLs for the page and preview image.
 * Order of preference: SITE_URL (set this once you have a custom domain) →
 * Vercel's production domain (provided automatically during Vercel builds).
 */
function siteUrl(): Plugin {
  const raw =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '')
  const url = raw.replace(/\/+$/, '')
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      if (url) return html.replaceAll('__SITE_URL__', url)
      // Local builds without a domain: keep paths relative and drop tags that must be absolute
      return html
        .replace(/\s*<link rel="canonical"[^>]*>/, '')
        .replace(/\s*<meta property="og:url"[^>]*>/, '')
        .replaceAll('__SITE_URL__', '')
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrl()],
  server: { port: 5370, strictPort: true },
  preview: { port: 5370 },
  build: { chunkSizeWarningLimit: 700 },
})
