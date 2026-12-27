import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import site from './src/config.js'

const LANGS = ['es', 'en', 'de', 'ru']

// Fills SEO tags in index.html from src/config.js and writes
// robots.txt + sitemap.xml at build time, so they never go stale.
function seoFromConfig() {
  const url = site.url.replace(/\/$/, '')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoWash',
    name: site.brand.fullName,
    url,
    image: `${url}/og-image.png`,
    areaServed: 'Tenerife',
  }
  // Only include details that are filled in src/config.js
  if (site.phone) jsonLd.telephone = site.phone
  if (site.openingHours) jsonLd.openingHours = site.openingHours
  if (site.instagram) jsonLd.sameAs = [site.instagram]
  const address = {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    postalCode: site.address.postalCode,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  }
  for (const k of Object.keys(address)) if (!address[k]) delete address[k]
  jsonLd.address = address

  const hreflang = [
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${url}/?lang=${l}" />`),
    `<link rel="alternate" hreflang="x-default" href="${url}/" />`,
  ].join('\n    ')

  return {
    name: 'seo-from-config',
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_URL%', url)
        .replaceAll('%SITE_NAME%', site.brand.fullName)
        .replace('<!--HREFLANG-->', hreflang)
        .replace(
          '<!--JSONLD-->',
          `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
        )
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`,
      })
      const urls = [`${url}/`, ...LANGS.map((l) => `${url}/?lang=${l}`)]
        .map((u) => `  <url><loc>${u.replace('&', '&amp;')}</loc></url>`)
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFromConfig()],
})
