import { test, expect } from './fixtures'

const REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJr_pgaql8GTkRT5uXYHPrw4Q'

/**
 * The review helper never writes a review and never posts anything itself. Taps only
 * suggest things to think about; the customer writes the words, and Google's own form
 * is where they pick stars and post. Pre-written reviews break Google's fake-engagement
 * policy, so these tests make sure no review text is ever filled in for the customer.
 */
test.describe('Google review helper', () => {
  test.beforeEach(async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.addInitScript(() => {
      ;(window as unknown as { __opened: string[] }).__opened = []
      window.open = ((url: string) => {
        ;(window as unknown as { __opened: string[] }).__opened.push(String(url))
        return null
      }) as typeof window.open
    })
    await page.goto('/#reviews')
  })

  const helper = (page: import('@playwright/test').Page) =>
    page.locator('div', { has: page.getByRole('heading', { name: 'Shopped with us? Write a review' }) }).last()
  const opened = (page: import('@playwright/test').Page) =>
    page.evaluate(() => (window as unknown as { __opened: string[] }).__opened)

  test('taps suggest things to mention but never write the review', async ({ page }) => {
    const h = helper(page)
    const box = h.getByLabel('Your review')
    await expect(h.getByRole('list', { name: 'Things you could mention' })).toHaveCount(0)

    await h.getByRole('button', { name: 'Phulkari Suits & Dupattas' }).click()
    await h.getByRole('button', { name: 'Fair prices' }).click()
    await expect(h.getByRole('button', { name: 'Fair prices' })).toHaveAttribute('aria-pressed', 'true')

    const ideas = h.getByRole('list', { name: 'Things you could mention' })
    await expect(ideas).toContainText('phulkari suits & dupattas')
    await expect(ideas).toContainText('price')
    // every suggestion is a question, not a sentence to copy
    for (const li of await ideas.getByRole('listitem').allTextContents()) expect(li.trim()).toMatch(/\?$/)
    await expect(box).toHaveValue('')
    await expect(h.getByRole('button', { name: /Write my review|Write it differently/ })).toHaveCount(0)
  })

  test('copies what the customer wrote and opens Google', async ({ page }) => {
    const h = helper(page)
    await h.getByLabel('Your review').fill('Bought a red phulkari for my sister. Fair prices.')
    await h.getByRole('button', { name: /Copy & post on Google/ }).click()
    expect(await opened(page)).toEqual([REVIEW_URL])
    await expect(h.getByRole('status')).toContainText('Copied')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('Bought a red phulkari for my sister. Fair prices.')
  })

  test('with nothing written it just opens Google, and never picks stars for the customer', async ({ page }) => {
    const h = helper(page)
    await h.getByRole('button', { name: 'Open Google reviews' }).click()
    expect(await opened(page)).toEqual([REVIEW_URL])
    await expect(h.getByRole('status')).toContainText('Google is open in a new tab')
    await expect(h).toContainText('choose the stars there')
    // no star picker on our side, so there is no way to send only happy customers to Google
    await expect(h.getByRole('radio')).toHaveCount(0)
  })

  test('unticking a choice removes its suggestion', async ({ page }) => {
    const h = helper(page)
    await h.getByRole('button', { name: 'Quick service' }).click()
    await expect(h.getByRole('list', { name: 'Things you could mention' })).toContainText('How long')
    await h.getByRole('button', { name: 'Quick service' }).click()
    await expect(h.getByRole('list', { name: 'Things you could mention' })).toHaveCount(0)
  })

  test('quick taps in a row are all kept', async ({ page }) => {
    const h = helper(page)
    // tap three choices in the same moment, faster than React re-renders
    await h.evaluate((el) => {
      for (const t of ['Kurtis', 'Dupattas', 'Fair prices']) [...el.querySelectorAll('button')].find((b) => b.textContent?.trim() === t)!.click()
    })
    for (const t of ['Kurtis', 'Dupattas', 'Fair prices'])
      await expect(h.getByRole('button', { name: t, exact: true })).toHaveAttribute('aria-pressed', 'true')
  })
})

test.describe('/auto-review link', () => {
  test.beforeEach(async ({ context, page }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.addInitScript(() => {
      ;(window as unknown as { __opened: string[] }).__opened = []
      window.open = ((url: string) => {
        ;(window as unknown as { __opened: string[] }).__opened.push(String(url))
        return null
      }) as typeof window.open
    })
  })

  test('opens with an empty review box, and copies what the customer writes', async ({ page }) => {
    await page.goto('/auto-review')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Thank you for shopping with S K Jain & Sons!')
    const box = page.getByLabel('Your review')
    await expect(box).toHaveValue('')
    await page.waitForTimeout(300) // after hydration it must still be empty
    await expect(box).toHaveValue('')

    await box.fill('Got two kurtis, very helpful staff.')
    await page.getByRole('button', { name: /Copy & post on Google/ }).click()
    expect(await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened)).toEqual([REVIEW_URL])
    await expect(page.getByRole('status')).toContainText('Copied')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('Got two kurtis, very helpful staff.')
  })

  test('is kept out of search results and links back to the main site', async ({ page }) => {
    const res = await page.goto('/auto-review')
    expect(res?.status()).toBe(200)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /own words/)
    await expect(page).toHaveTitle('Review S K Jain & Sons on Google')
    await page.getByRole('link', { name: 'Visit our website' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Amritsari ethnic wear')
  })
})
