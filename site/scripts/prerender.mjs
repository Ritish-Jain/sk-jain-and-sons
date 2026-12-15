// Runs after `vite build`: injects the pre-rendered HTML, structured data,
// canonical URL, sitemap.xml and robots.txt, all driven by src/business.ts.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)
const { business, structuredData, render, seoKeywords } = ssr
const site = (process.env.SITE_URL || business.siteUrl).replace(/\/$/, '')

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
let html = template
const jsonLd = structuredData()
  .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replaceAll(business.siteUrl, site).replace(/</g, '\\u003c')}</script>`)
  .join('\n    ')
html = html
  .replace('<!--app-->', render())
  .replace('<!--structured-data-->', jsonLd)
  .replaceAll('%SITE_URL%', site)
  .replace('%KEYWORDS%', seoKeywords.join(', ').replace(/&/g, '&amp;').replace(/"/g, '&quot;'))
fs.writeFileSync(path.join(dist, 'index.html'), html)

// /auto-review: the review link the shop sends to customers. Kept out of search results.
const autoReview = template
  .replace('<!--app-->', render('auto-review'))
  .replace('<!--structured-data-->', '')
  .replace(/<title>[^<]*<\/title>/, `<title>Review ${business.name.replace('&', '&amp;')} on Google</title>`)
  .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="Thank you for shopping with us! Your review is ready: edit it if you like, then post it on Google."`)
  .replace(/<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex, follow"')
  .replaceAll('"%SITE_URL%/"', `"${site}/auto-review"`)
  .replaceAll('%SITE_URL%', site)
  .replace('%KEYWORDS%', '')
// served at /auto-review (vercel.json cleanUrls; vite preview does the same)
fs.writeFileSync(path.join(dist, 'auto-review.html'), autoReview)

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerendered for ${site}`)
