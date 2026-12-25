// Runs after `vite build`: injects the pre-rendered HTML, structured data,
// canonical URL, sitemap.xml and robots.txt, all driven by src/business.ts.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)
const { business, structuredData, servicePageData, servicePages, render } = ssr
const site = (process.env.SITE_URL || business.siteUrl).replace(/\/$/, '')

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
let html = template
const toJsonLd = (data) => data
  .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replaceAll(business.siteUrl, site).replace(/</g, '\\u003c')}</script>`)
  .join('\n    ')
const jsonLd = toJsonLd(structuredData())
const attr = (t) => t.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
html = html
  .replace('<!--app-->', render())
  .replace('<!--structured-data-->', jsonLd)
  .replaceAll('%SITE_URL%', site)
fs.writeFileSync(path.join(dist, 'index.html'), html)

// /auto-review: the review link the shop sends to customers. Kept out of search results.
const autoReview = template
  .replace('<!--app-->', render('auto-review'))
  .replace('<!--structured-data-->', '')
  .replace(/<title>[^<]*<\/title>/, `<title>Review ${business.name.replace('&', '&amp;')} on Google</title>`)
  .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="Thank you for shopping with us! Share your experience on Google in your own words."`)
  .replace(/<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex, follow"')
  .replaceAll('"%SITE_URL%/"', `"${site}/auto-review"`)
  .replaceAll('%SITE_URL%', site)
// served at /auto-review (vercel.json cleanUrls; vite preview does the same)
fs.writeFileSync(path.join(dist, 'auto-review.html'), autoReview)

// Service pages: /phulkari, /wholesale, /laces-and-zari, each with its own title,
// description, canonical URL, social preview and structured data.
for (const page of servicePages) {
  const url = `${site}/${page.slug}`
  const out = template
    .replace('<!--app-->', render(page.slug))
    .replace('<!--structured-data-->', toJsonLd(servicePageData(page)))
    .replace(/<title>[^<]*<\/title>/, `<title>${attr(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${attr(page.description)}"`)
    .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${attr(page.title)}"`)
    .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${attr(page.description)}"`)
    .replaceAll('"%SITE_URL%/"', `"${url}"`)
    .replaceAll('%SITE_URL%', site)
  fs.writeFileSync(path.join(dist, `${page.slug}.html`), out)
}

const today = new Date().toISOString().slice(0, 10)
const urls = [
  `  <url><loc>${site}/</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
  ...servicePages.map((p) => `  <url><loc>${site}/${p.slug}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`),
]
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerendered for ${site}`)
