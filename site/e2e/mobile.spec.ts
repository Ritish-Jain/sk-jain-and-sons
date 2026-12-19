import { test, expect, CALL, WHATSAPP } from './fixtures'

test.describe('phone layout', () => {
  test.beforeEach(({ isMobile }) => test.skip(!isMobile, 'phone-only checks'))

  test('nothing scrolls sideways', async ({ page }) => {
    await page.goto('/')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('still nothing scrolls sideways after every sewing animation has played', async ({ page }) => {
    await page.goto('/')
    const lines = page.locator('.sewn-line:visible')
    for (let i = 0; i < (await lines.count()); i++) {
      await lines.nth(i).scrollIntoViewIfNeeded()
      await expect(lines.nth(i)).toHaveAttribute('data-sewn', 'seen')
    }
    // wait for the needles themselves, not a fixed time
    await page.evaluate(() => Promise.all(
      document.getAnimations().filter((a) => a instanceof CSSAnimation && a.animationName === 'sew-needle').map((a) => a.finished),
    ))
    const width = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(width).toBeLessThanOrEqual(page.viewportSize()!.width)
  })

  test('bottom contact bar has Call, WhatsApp and Directions', async ({ page }) => {
    await page.goto('/')
    const bar = page.getByRole('navigation', { name: 'Quick contact' })
    await expect(bar).toBeVisible()
    await expect(bar.getByRole('link', { name: 'Call' })).toHaveAttribute('href', `tel:+${CALL}`)
    await expect(bar.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', new RegExp(`wa\\.me/${WHATSAPP}`))
    await expect(bar.getByRole('link', { name: 'Directions' })).toHaveAttribute('href', /google\.com\/maps\/dir/)
  })

  test('menu opens, navigates, and closes', async ({ page }) => {
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'Open menu' })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await toggle.click()
    const menu = page.getByRole('navigation', { name: 'Mobile' })
    await expect(menu).toBeVisible()
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
    await menu.getByRole('link', { name: 'FAQ' }).click()
    await expect(menu).toBeHidden()
    await expect(page.getByRole('heading', { name: 'Good to know before you visit' })).toBeInViewport()
    // page must be scrollable again after the menu closes
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('')
  })

  test('menu closes with the Escape key', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeHidden()
  })

  test('tap targets in the contact areas are at least 44px tall', async ({ page }) => {
    await page.goto('/')
    const small = await page.locator('a[href^="tel:"], a[href*="wa.me"], button').evaluateAll((els) =>
      els
        .filter((e) => (e as HTMLElement).offsetParent !== null && !e.closest('footer, address, li, figure'))
        .map((e) => ({ h: e.getBoundingClientRect().height, t: (e.textContent ?? '').trim().slice(0, 30) }))
        .filter((x) => x.h > 0 && x.h < 44),
    )
    expect(small).toEqual([])
  })

  test('footer links are easy to tap', async ({ page }) => {
    await page.goto('/')
    const heights = await page.locator('footer li a').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height))
    expect(heights.length).toBeGreaterThan(0)
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44)
  })

  test('the Punjabi greeting and phone numbers stay on one line', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await page.goto('/')
    for (const el of [page.getByText('ਜੀ ਆਇਆਂ ਨੂੰ'), ...(await page.locator('address a[href^="tel:"]').all())]) {
      const lines = await el.evaluate((e) => {
        const range = document.createRange()
        range.selectNodeContents(e)
        return new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size
      })
      expect(lines).toBe(1)
    }
  })

  test('on a phone held sideways the contact bar does not cover the headline', async ({ page }) => {
    await page.setViewportSize({ width: 812, height: 375 })
    await page.goto('/')
    const headline = (await page.getByRole('heading', { level: 1 }).boundingBox())!
    const bar = (await page.getByRole('navigation', { name: 'Quick contact' }).boundingBox())!
    expect(headline.y + headline.height).toBeLessThanOrEqual(bar.y)
  })
})
