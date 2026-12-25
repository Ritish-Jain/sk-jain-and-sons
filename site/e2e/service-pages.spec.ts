import AxeBuilder from '@axe-core/playwright'
import { test, expect, CALL, WHATSAPP } from './fixtures'

const SITE = 'https://sk-jain-and-sons.vercel.app'

const pages = [
  { path: '/phulkari', h1: 'Phulkari dupattas and suits in Amritsar', title: /^Phulkari Dupattas & Suits in Amritsar/ },
  { path: '/wholesale', h1: 'Punjabi suits wholesale in Amritsar, direct from the manufacturer', title: /^Punjabi Suits Wholesale in Amritsar/ },
  { path: '/laces-and-zari', h1: 'Laces, zari and embroidery material in Amritsar', title: /^Laces, Zari & Embroidery Threads in Amritsar/ },
]

test.describe('service pages', () => {
  for (const p of pages) {
    test.describe(p.path, () => {
      test('is pre-rendered with its own title, description and canonical URL', async ({ page, consoleErrors }) => {
        const res = await page.goto(p.path)
        expect(res?.status()).toBe(200)
        await expect(page).toHaveTitle(p.title)
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(p.h1)
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${p.path}`)
        await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${SITE}${p.path}`)
        const desc = await page.locator('meta[name="description"]').getAttribute('content')
        expect(desc!.length).toBeGreaterThan(100)
        expect(desc!.length).toBeLessThanOrEqual(160)
        expect(await page.locator('meta[name="robots"]').getAttribute('content')).toContain('index')
        await page.waitForLoadState('networkidle')
        expect(consoleErrors).toEqual([])
      })

      test('works without JavaScript', async ({ browser }) => {
        const ctx = await browser.newContext({ javaScriptEnabled: false })
        const page = await ctx.newPage()
        await page.goto(p.path)
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(p.h1)
        await expect(page.locator(`a[href="tel:+${CALL}"]`).first()).toBeAttached()
        await ctx.close()
      })

      test('structured data has the service, a breadcrumb and FAQs that are all on the page', async ({ page }) => {
        await page.goto(p.path)
        const data = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((b) => JSON.parse(b))
        const by = (t: string) => data.find((d) => d['@type'] === t)
        expect(by('Service').url).toBe(`${SITE}${p.path}`)
        expect(by('Service').provider).toMatchObject({ '@id': `${SITE}/#store`, name: 'S K Jain & Sons' })
        expect(by('Service').provider.address.postalCode).toBe('143001')
        expect(by('BreadcrumbList').itemListElement.map((i: { item: string }) => i.item)).toEqual([`${SITE}/`, `${SITE}${p.path}`])
        for (const q of by('FAQPage').mainEntity) await expect(page.getByText(q.name, { exact: true })).toBeAttached()
        // the home page's store and FAQ blocks are not repeated here
        expect(data.filter((d) => d['@type'] === 'FAQPage')).toHaveLength(1)
        expect(by('WebSite')).toBeUndefined()
      })

      test('call, WhatsApp and the links back to the home page all work', async ({ page }) => {
        await page.goto(p.path)
        for (const href of await page.locator('a[href*="wa.me/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!)))
          expect(new URL(href).pathname).toBe(`/${WHATSAPP}`)
        // section links in the header and footer go back to the home page's sections
        const hashLinks = await page.locator('a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
        expect(hashLinks).toEqual(['#content'])
        await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Home' }).click()
        await expect(page).toHaveURL(/\/$/)
      })

      test('has no automatically detectable accessibility violations (WCAG 2.2 AA)', async ({ page }) => {
        await page.goto(p.path)
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).exclude('iframe').analyze()
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([])
      })
    })
  }

  test('the home page links to every service page, and every page is in the sitemap', async ({ page, request }) => {
    await page.goto('/')
    const sitemap = await (await request.get('/sitemap.xml')).text()
    for (const p of pages) {
      await expect(page.locator(`a[href="${p.path}"]`).first()).toBeAttached()
      expect(sitemap).toContain(`<loc>${SITE}${p.path}</loc>`)
    }
  })

  test('section links from a service page land on the right home page section', async ({ page, isMobile }) => {
    test.skip(isMobile, 'the desktop header has the section links')
    await page.goto('/phulkari')
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'FAQ' }).click()
    await expect(page).toHaveURL(/\/#faq$/)
    await expect(page.locator('#faq')).toBeInViewport()
  })
})
