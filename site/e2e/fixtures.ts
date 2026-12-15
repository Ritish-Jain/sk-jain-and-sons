import { test as base, expect } from '@playwright/test'

/**
 * Shared fixture: blocks third-party requests (Google Maps embed) so tests are fast and
 * deterministic, and collects console errors / uncaught exceptions — which is how React
 * hydration mismatches show up in a production build.
 */
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: async ({ page }, use) => {
    const errors: string[] = []
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    page.on('pageerror', (e) => errors.push(e.message))
    const own = new URL(process.env.BASE_URL ?? 'http://localhost').host
    await page.route((url) => url.host !== own && !url.host.startsWith('localhost'), (route) => route.abort())
    await use(errors)
  },
})

export { expect }

export const CALL = '919888355910'
export const CALL_2 = '919888485910'
export const WHATSAPP = '919815088002'
