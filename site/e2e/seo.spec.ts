import { test, expect, CALL_2 } from './fixtures'

const SITE = 'https://sk-jain-and-sons.vercel.app'

test.describe('SEO', () => {
  test('meta tags, canonical and social preview', async ({ page }) => {
    await page.goto('/')
    const meta = (sel: string) => page.locator(sel).getAttribute('content')
    expect((await meta('meta[name="description"]'))!.length).toBeGreaterThan(120)
    expect(await meta('meta[name="robots"]')).toContain('index')
    expect(await meta('meta[property="og:image"]')).toBe(`${SITE}/og-image.png`)
    expect(await meta('meta[name="geo.position"]')).toBe('31.6219758;74.878382')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/`)
    expect(await page.locator('html').getAttribute('lang')).toBe('en-IN')
  })

  test('structured data is valid JSON and matches the Google listing', async ({ page }) => {
    await page.goto('/')
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents()
    const data = blocks.map((b) => JSON.parse(b))
    const types = data.map((d) => d['@type'])
    expect(types).toEqual(expect.arrayContaining(['ClothingStore', 'FAQPage', 'WebSite']))

    const store = data.find((d) => d['@type'] === 'ClothingStore')
    expect(store.name).toBe('S K Jain & Sons')
    expect(store.telephone).toBe(`+${CALL_2}`) // phone on the Google Business Profile
    expect(store.address.postalCode).toBe('143006')
    expect(store.geo).toMatchObject({ latitude: 31.6219758, longitude: 74.878382 })
    expect(store.openingHoursSpecification[0].dayOfWeek).toHaveLength(7)
    expect(store.openingHoursSpecification[0]).toMatchObject({ opens: '05:30', closes: '23:30' })

    // every FAQ in the data is also visible on the page (Google requires this)
    const faq = data.find((d) => d['@type'] === 'FAQPage')
    for (const q of faq.mainEntity) await expect(page.getByText(q.name, { exact: true })).toBeAttached()
  })

  test('robots.txt and sitemap.xml are served', async ({ request }) => {
    const robots = await (await request.get('/robots.txt')).text()
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`)
    const sitemap = await request.get('/sitemap.xml')
    expect(sitemap.ok()).toBe(true)
    expect(await sitemap.text()).toContain(`<loc>${SITE}/</loc>`)
  })

  test('share image and icons exist', async ({ request }) => {
    for (const p of ['/og-image.png', '/favicon.svg', '/apple-touch-icon.png', '/logo.png', '/site.webmanifest']) {
      expect((await request.get(p)).ok(), p).toBe(true)
    }
  })

  test('llms.txt summarises the shop for AI assistants', async ({ request }) => {
    const res = await request.get('/llms.txt')
    expect(res.ok()).toBe(true)
    const text = await res.text()
    expect(text.startsWith('# S K Jain & Sons')).toBe(true)
    expect(text).toContain('Open every day, 5:30 AM – 11:30 PM')
    expect(text).toContain('WhatsApp: +91 98150 88002')
  })
})
