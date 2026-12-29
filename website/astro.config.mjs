import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  // Your real address. Search engines, the sitemap and shared links use it.
  site: 'https://example.com',
  integrations: [sitemap()],
  // Keeps styles in files, so the strict security headers in public/_headers work.
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()] },
})
