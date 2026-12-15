import { test, expect } from './fixtures'

const REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJr_pgaql8GTkRT5uXYHPrw4Q'

/**
 * The review helper never posts anything itself: it starts a draft only from what the
 * customer ticks, copies it, and opens Google's own review form for them to post.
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

  test('drafts only from what the customer ticked, then copies it and opens Google', async ({ page }) => {
    const h = helper(page)
    const start = h.getByRole('button', { name: 'Start my review' })
    await expect(start).toBeDisabled()

    await h.getByRole('button', { name: 'Phulkari Suits & Dupattas' }).click()
    await h.getByRole('button', { name: 'Dupattas', exact: true }).click()
    await h.getByRole('button', { name: 'Fair prices' }).click()
    await h.getByRole('button', { name: 'Helpful staff' }).click()
    await expect(h.getByRole('button', { name: 'Fair prices' })).toHaveAttribute('aria-pressed', 'true')
    await start.click()

    const box = h.getByLabel('Your review')
    await expect(box).toHaveValue(
      'I bought phulkari suits & dupattas and dupattas from S K Jain & Sons. The prices are fair and the staff were helpful.',
    )

    // the customer stays in control of the words
    await box.fill('Bought a red phulkari for my sister. Fair prices and helpful staff.')
    await h.getByRole('button', { name: /Copy and open Google reviews/ }).click()

    expect(await opened(page)).toEqual([REVIEW_URL])
    await expect(h.getByRole('status')).toContainText('Copied')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('Bought a red phulkari for my sister. Fair prices and helpful staff.')
  })

  test('with nothing written it just opens Google, and never picks stars for the customer', async ({ page }) => {
    const h = helper(page)
    await h.getByRole('button', { name: 'Open Google reviews' }).click()
    expect(await opened(page)).toEqual([REVIEW_URL])
    await expect(h.getByRole('status')).toContainText('Google is open in a new tab')
    await expect(h).toContainText('you choose the stars there')
    // no star picker on our side, so there is no way to send only happy customers to Google
    await expect(h.getByRole('radio')).toHaveCount(0)
  })

  test('unticking a choice removes it from the next draft', async ({ page }) => {
    const h = helper(page)
    await h.getByRole('button', { name: 'Kurtis' }).click()
    await h.getByRole('button', { name: 'Quick service' }).click()
    await h.getByRole('button', { name: 'Quick service' }).click()
    await h.getByRole('button', { name: 'Start my review' }).click()
    await expect(h.getByLabel('Your review')).toHaveValue('I bought kurtis from S K Jain & Sons.')
  })
})
