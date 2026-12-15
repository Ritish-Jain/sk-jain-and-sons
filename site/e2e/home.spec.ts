import AxeBuilder from '@axe-core/playwright'
import { test, expect, CALL, CALL_2, WHATSAPP } from './fixtures'

test.describe('home page', () => {
  test('renders, hydrates and logs no errors', async ({ page, consoleErrors }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/S K Jain & Sons Amritsar/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Amritsari ethnic wear')
    // hydration is complete once the live open/closed badge has rendered
    await expect(page.getByText(/● (Open|Closed) now/)).toBeVisible()
    expect(consoleErrors).toEqual([])
  })

  test('pre-rendered HTML contains the content without JavaScript', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false })
    const page = await ctx.newPage()
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByText('Rated 5.0 by our customers')).toBeVisible()
    await expect(page.locator(`a[href="tel:+${CALL}"]`).first()).toBeAttached()
    await ctx.close()
  })

  test('every Call link rings the shop and every WhatsApp link opens the right chat', async ({ page }) => {
    await page.goto('/')
    const tel = await page.locator('a[href^="tel:"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href')))])
    expect(tel.sort()).toEqual([`tel:+${CALL}`, `tel:+${CALL_2}`].sort())

    const wa = page.locator('a[href*="wa.me/"]')
    expect(await wa.count()).toBeGreaterThan(10)
    for (const href of await wa.evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) {
      const url = new URL(href)
      expect(url.pathname).toBe(`/${WHATSAPP}`)
      expect(url.searchParams.get('text')).toContain('S K Jain & Sons')
    }
  })

  test('external links open safely in a new tab', async ({ page }) => {
    await page.goto('/')
    const bad = await page.locator('a[target="_blank"]').evaluateAll((as) =>
      as.filter((a) => !/noopener|noreferrer/.test(a.getAttribute('rel') ?? '')).map((a) => a.outerHTML.slice(0, 120)),
    )
    expect(bad).toEqual([])
  })

  test('all in-page links point at a section that exists, and ids are unique', async ({ page }) => {
    await page.goto('/')
    const { missing, dupes } = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
      const dupes = ids.filter((id, i) => ids.indexOf(id) !== i)
      const targets = [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')!.slice(1))
      return { missing: [...new Set(targets.filter((t) => !document.getElementById(t)))], dupes }
    })
    expect(missing).toEqual([])
    expect(dupes).toEqual([])
  })

  test('FAQ answers open and close', async ({ page }) => {
    await page.goto('/')
    const q = page.getByText('Do you have winter woollen suits?')
    const a = page.getByText(/Readymade and unstitched woollen Punjabi suits are in stock/)
    await expect(a).toBeHidden()
    await q.click()
    await expect(a).toBeVisible()
    await q.click()
    await expect(a).toBeHidden()
  })

  test('map embed is labelled and pinned to the Google listing', async ({ page }) => {
    await page.goto('/')
    const map = page.locator('iframe[title*="Map showing S K Jain"]')
    await expect(map).toHaveAttribute('src', /cid=9566748914239380303/)
    await expect(map).toHaveAttribute('loading', 'lazy')
  })

  test('has no automatically detectable accessibility violations (WCAG 2.2 AA)', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.getByText(/● (Open|Closed) now/)).toBeVisible()
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .exclude('iframe')
      .analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} node(s) — ${v.help}`)).toEqual([])
  })

  test('skip link is the first thing keyboard users reach', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard navigation is a desktop concern')
    await page.goto('/')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  })
})

test.describe('open-now badge (Indian time)', () => {
  for (const [time, expected] of [
    ['2026-12-16T03:00:00+05:30', 'Closed now'],
    ['2026-12-16T05:30:00+05:30', 'Open now'],
    ['2026-12-16T14:00:00+05:30', 'Open now'],
    ['2026-12-16T23:29:00+05:30', 'Open now'],
    ['2026-12-16T23:30:00+05:30', 'Closed now'],
  ] as const) {
    test(`${time.slice(11, 16)} IST → ${expected}`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(time))
      await page.goto('/')
      await expect(page.getByText(`● ${expected}`)).toBeVisible()
    })
  }

  test('shows correctly for a visitor whose phone is set to another time zone', async ({ browser }) => {
    const ctx = await browser.newContext({ timezoneId: 'America/New_York' })
    const page = await ctx.newPage()
    await page.clock.setFixedTime(new Date('2026-12-16T14:00:00+05:30')) // 3:30 AM in New York
    await page.goto('/')
    await expect(page.getByText('● Open now')).toBeVisible()
    await ctx.close()
  })
})

test.describe('after the build year', () => {
  test('a visit in a later year shows the current year with no hydration errors', async ({ page, consoleErrors }) => {
    await page.clock.setFixedTime(new Date('2027-01-05T12:00:00+05:30'))
    await page.goto('/')
    await expect(page.getByText(/● (Open|Closed) now/)).toBeVisible()
    await expect(page.locator('footer')).toContainText('© 2027')
    expect(consoleErrors).toEqual([])
  })
})

test.describe('Google reviews row', () => {
  test('shows every review, scrolls with the arrows, and wraps around', async ({ page }) => {
    await page.goto('/#reviews')
    const row = page.getByRole('region', { name: 'Customer reviews from Google' })
    await expect(row.locator('figure')).toHaveCount(3)
    for (const name of ['Gurav Aditi', 'Deep Mowade', 'Lovkush Gour']) await expect(row).toContainText(name)

    const left = () => row.evaluate((el) => el.scrollLeft)
    await page.getByRole('button', { name: 'Next review' }).click()
    await expect.poll(left).toBeGreaterThan(0)
    await page.getByRole('button', { name: 'Previous review' }).click()
    await expect.poll(left).toBe(0)
    await page.getByRole('button', { name: 'Previous review' }).click() // from the start, wraps to the end
    await expect.poll(left).toBeGreaterThan(0)
  })

  test('order changes between visits', async ({ page }) => {
    const orders = new Set<string>()
    for (let i = 0; i < 8 && orders.size < 2; i++) {
      await page.goto(`/?visit=${i}#reviews`)
      await page.waitForLoadState('networkidle')
      orders.add((await page.getByRole('region', { name: 'Customer reviews from Google' }).locator('figcaption strong').allTextContents()).join('|'))
    }
    expect(orders.size).toBeGreaterThan(1)
  })

  test('new Google reviews and the live rating appear without a site update', async ({ page }) => {
    await mockPlace(page, {
      rating: 4.9,
      count: 15,
      reviews: [
        { author: 'Harpreet Kaur', text: 'Bought a phulkari dupatta, lovely work.', rating: 5, when: '2 days ago', authorUrl: 'https://www.google.com/maps/contrib/1' },
        { author: 'Gurav Aditi', text: 'This store exceeded my expectations!', rating: 5, when: 'a year ago' },
      ],
    })
    await page.goto('/#reviews')
    const row = page.getByRole('region', { name: 'Customer reviews from Google' })
    await expect(row).toContainText('Harpreet Kaur')
    await expect(row).toContainText('2 days ago on Google')
    await expect(page.getByRole('heading', { name: 'Rated 4.9 by our customers' })).toBeVisible()
    await expect(page.getByText('15 reviews on Google.', { exact: false })).toBeVisible()
    // live reviews are merged with the saved ones, without duplicates
    await expect(row.locator('figure')).toHaveCount(4)
  })
})

type PlaceMock = Partial<{ rating: number; count: number; status: string; hours: unknown; currentHours: unknown; reviews: unknown[]; photos: unknown[] }>
/** Stand-in for /api/place (the live Google data), so tests don't depend on Google. */
async function mockPlace(page: import('@playwright/test').Page, data: PlaceMock) {
  await page.route('**/api/place', (route) =>
    route.fulfill({ json: { live: true, rating: 5, count: 14, status: 'OPERATIONAL', hours: null, currentHours: null, specialDays: [], reviews: [], photos: [], ...data } }),
  )
}

test.describe('live Google details', () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  test('hours changed on Google show on the site and drive the open/closed badge', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-16T14:00:00+05:30')) // Wednesday 2 PM
    await mockPlace(page, { hours: days.map((day) => ({ day, open: '09:00', close: day === 'Wednesday' ? '13:00' : '21:00' })) })
    await page.goto('/#visit')
    const table = page.locator('#visit table')
    await expect(table.getByRole('row', { name: /Wednesday/ })).toContainText('9:00 AM – 1:00 PM')
    await expect(page.getByText('● Closed now')).toBeVisible()
  })

  test('a temporarily closed listing on Google shows a warning', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-16T14:00:00+05:30'))
    await mockPlace(page, { status: 'CLOSED_TEMPORARILY' })
    await page.goto('/#visit')
    await expect(page.getByText('Google shows the shop as temporarily closed')).toBeVisible()
    await expect(page.getByText('● Closed now')).toBeVisible()
  })

  test('photos from the Google listing fill the gallery, with credit', async ({ page }) => {
    await mockPlace(page, {
      photos: [
        { src: '/og-image.png', width: 1200, height: 630, author: 'S K Jain And Sons', authorUrl: 'https://www.google.com/maps/contrib/2' },
        { src: '/og-image.png?2', width: 1200, height: 630, author: 'A customer', authorUrl: '' },
      ],
    })
    await page.goto('/')
    const gallery = page.locator('#gallery')
    await expect(gallery.getByRole('img')).toHaveCount(2)
    await expect(gallery).toContainText('Photo: A customer')
    await expect(gallery).toContainText('Photos from Google Maps')
  })

  test('without live data the saved details stay', async ({ page }) => {
    await page.route('**/api/place', (route) => route.fulfill({ json: { live: false, error: 'GOOGLE_PLACES_API_KEY is not set' } }))
    await page.goto('/')
    await expect(page.locator('#gallery')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Rated 5.0 by our customers' })).toBeVisible()
    await expect(page.locator('#visit table')).toContainText('5:30 AM – 11:30 PM')
  })
})

