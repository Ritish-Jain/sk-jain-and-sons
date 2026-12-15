// Runs after `vite build`: injects the pre-rendered HTML, structured data,
// canonical URL, sitemap.xml and robots.txt, all driven by src/business.ts.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)
const { business, structuredData, render, seoKeywords, collections, materials, faqs, fullAddress, hoursSummary, formatPhone } = ssr
const site = (process.env.SITE_URL || business.siteUrl).replace(/\/$/, '')

let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const jsonLd = structuredData()
  .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replaceAll(business.siteUrl, site).replace(/</g, '\\u003c')}</script>`)
  .join('\n    ')
html = html
  .replace('<!--app-->', render())
  .replace('<!--structured-data-->', jsonLd)
  .replaceAll('%SITE_URL%', site)
  .replace('%KEYWORDS%', seoKeywords.join(', ').replace(/&/g, '&amp;').replace(/"/g, '&quot;'))
fs.writeFileSync(path.join(dist, 'index.html'), html)

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
// llms.txt: a plain summary for AI assistants that answer questions about local shops
const range = (c) => `- ${c.name}: ${c.blurb}`
fs.writeFileSync(
  path.join(dist, 'llms.txt'),
  [
    `# ${business.name}`,
    '',
    `> ${business.description}`,
    '',
    `- Address: ${fullAddress} (${business.landmarks})`,
    `- Hours: ${hoursSummary()}`,
    `- Call: ${formatPhone(business.phone)}${business.phone2 ? `, ${formatPhone(business.phone2)}` : ''}`,
    `- WhatsApp: ${formatPhone(business.whatsapp)}`,
    `- Google rating: ${business.rating.value.toFixed(1)} from ${business.rating.count} reviews`,
    `- Website: ${site}/`,
    `- Google Maps: ${business.mapsUrl}`,
    '',
    '## Ethnic wear',
    ...collections.map(range),
    '',
    '## Laces and embroidery material',
    ...materials.map(range),
    '',
    '## Questions',
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ].join('\n'),
)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerendered for ${site}`)
