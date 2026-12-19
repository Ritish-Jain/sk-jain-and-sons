import { test, expect } from './fixtures'
import type { Locator } from '@playwright/test'

/** The hero cloth embroiders itself on a canvas; these compare the actual pixels. */
const picture = (cloth: Locator) => cloth.evaluate((c: HTMLCanvasElement) => c.toDataURL())

/** Waits until the cloth stops changing, i.e. the last stitch is in. */
async function sewn(cloth: Locator) {
  let last = ''
  await expect.poll(async () => {
    const now = await picture(cloth)
    const still = now === last
    last = now
    return still
  }, { intervals: [400], timeout: 12_000 }).toBe(true)
  return last
}

test.describe('phulkari that sews itself', () => {
  test('the hero cloth is sewn, and the button sews a different pattern', async ({ page }) => {
    await page.goto('/')
    const cloth = page.locator('#top canvas')
    await cloth.scrollIntoViewIfNeeded()
    const first = await sewn(cloth)
    await page.getByRole('button', { name: 'Sew a new pattern' }).click()
    await expect.poll(() => picture(cloth)).not.toBe(first)
    expect(await sewn(cloth)).not.toBe(first)
  })

  test('with reduced motion the finished pattern shows at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const cloth = page.locator('#top canvas')
    await cloth.scrollIntoViewIfNeeded()
    // finished cloth: many colours, not one plain colour
    const colours = () => cloth.evaluate((c: HTMLCanvasElement) => {
      const d = c.getContext('2d')!.getImageData(0, 0, c.width, 60).data, seen = new Set<number>()
      for (let i = 0; i < d.length; i += 4) seen.add((d[i] >> 5) * 64 + (d[i + 1] >> 5) * 8 + (d[i + 2] >> 5))
      return seen.size
    })
    await expect.poll(colours).toBeGreaterThan(12)
    const before = await picture(cloth)
    await page.waitForTimeout(300)
    expect(await picture(cloth)).toBe(before)
  })

  test('every product card has its own embroidered cloth and sewn heading lines', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#collections article canvas')).toHaveCount(12)
    const line = page.locator('#collections .sewn-line')
    await line.scrollIntoViewIfNeeded()
    await expect(line).toHaveAttribute('data-sewn', 'seen')
  })
})
