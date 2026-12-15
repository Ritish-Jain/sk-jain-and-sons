import { test, expect, WHATSAPP } from './fixtures'

/** The enquiry form has no backend: it opens WhatsApp with the message pre-filled. */
test.describe('WhatsApp enquiry form', () => {
  test.beforeEach(async ({ page }) => {
    // capture window.open instead of leaving the site
    await page.addInitScript(() => {
      ;(window as unknown as { __opened: string[] }).__opened = []
      window.open = ((url: string) => {
        ;(window as unknown as { __opened: string[] }).__opened.push(String(url))
        return null
      }) as typeof window.open
    })
    await page.goto('/#visit')
  })

  const opened = (page: import('@playwright/test').Page) =>
    page.evaluate(() => (window as unknown as { __opened: string[] }).__opened)

  test('builds a complete WhatsApp message', async ({ page }) => {
    const form = page.locator('form', { has: page.getByRole('heading', { name: 'Quick enquiry' }) })
    await form.getByLabel('Your name').fill('Simran Kaur')
    await form.getByLabel('I am looking for').selectOption('Phulkari Suits & Dupattas')
    await form.getByLabel('Enquiry type').selectOption('Personal shopping')
    await form.getByLabel(/Details/).fill('2 suits, red & mustard')
    await form.getByRole('button', { name: 'Send on WhatsApp' }).click()

    const urls = await opened(page)
    expect(urls).toHaveLength(1)
    const url = new URL(urls[0])
    expect(url.host).toBe('wa.me')
    expect(url.pathname).toBe(`/${WHATSAPP}`)
    const text = url.searchParams.get('text')!
    expect(text).toContain('Name: Simran Kaur')
    expect(text).toContain('Enquiry: Personal shopping')
    expect(text).toContain('Interested in: Phulkari Suits & Dupattas')
    expect(text).toContain('Details: 2 suits, red & mustard')
  })

  test('requires a name before opening WhatsApp', async ({ page }) => {
    const form = page.locator('form', { has: page.getByRole('heading', { name: 'Quick enquiry' }) })
    await form.getByRole('button', { name: 'Send on WhatsApp' }).click()
    expect(await opened(page)).toHaveLength(0)
    await expect(form.getByLabel('Your name')).toHaveJSProperty('validity.valueMissing', true)
  })

  test('a name made only of spaces is not accepted', async ({ page }) => {
    const form = page.locator('form', { has: page.getByRole('heading', { name: 'Quick enquiry' }) })
    await form.getByLabel('Your name').fill('   ')
    await form.getByRole('button', { name: 'Send on WhatsApp' }).click()
    expect(await opened(page)).toHaveLength(0)
  })
})
