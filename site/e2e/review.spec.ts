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

  test('writes a review from what the customer ticked, then copies it and opens Google', async ({ page }) => {
    const h = helper(page)
    const write = h.getByRole('button', { name: 'Write my review' })
    await expect(write).toBeDisabled()

    await h.getByRole('button', { name: 'Phulkari Suits & Dupattas' }).click()
    await h.getByRole('button', { name: 'Fair prices' }).click()
    await expect(h.getByRole('button', { name: 'Fair prices' })).toHaveAttribute('aria-pressed', 'true')
    await write.click()

    const box = h.getByLabel(/Your review/)
    const draft = await box.inputValue()
    expect(draft).toContain('phulkari suits & dupattas')
    expect(draft).toContain('S K Jain & Sons')
    expect(draft).toMatch(/prices are fair|rates are very reasonable|good value for money/)
    // nothing the customer didn't pick
    expect(draft).not.toMatch(/staff|wholesale|variety|quick|Golden Temple|11:30/i)

    // the button now offers another wording, and the customer can still edit freely
    await expect(h.getByRole('button', { name: 'Write it differently' })).toBeVisible()
    await box.fill('Bought a red phulkari for my sister. Fair prices.')
    await h.getByRole('button', { name: /Copy and open Google reviews/ }).click()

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

  test('unticking a choice removes it from the next draft', async ({ page }) => {
    const h = helper(page)
    await h.getByRole('button', { name: 'Kurtis' }).click()
    await h.getByRole('button', { name: 'Quick service' }).click()
    await h.getByRole('button', { name: 'Quick service' }).click()
    await h.getByRole('button', { name: 'Write my review' }).click()
    const draft = await h.getByLabel(/Your review/).inputValue()
    expect(draft).toMatch(/kurtis/)
    expect(draft).not.toMatch(/quick|fast|packed/)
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
