import type { Review } from './sections/Reviews'

export type Hours = { day: string; open: string | null; close: string | null }[]
export type LivePhoto = { src: string; width?: number; height?: number; author: string; authorUrl: string }
export type LivePlace = {
  live: true
  rating: number | null
  count: number | null
  status: 'OPERATIONAL' | 'CLOSED_TEMPORARILY' | 'CLOSED_PERMANENTLY' | string
  hours: Hours | null
  /** This week's hours including holiday changes made on Google, when there are any. */
  currentHours: Hours | null
  specialDays: string[]
  reviews: Review[]
  photos: LivePhoto[]
}

let request: Promise<LivePlace | null> | null = null

/**
 * Live shop details from Google via /api/place (one request per page view, shared by every section).
 * Resolves to null when live data isn't available; sections then keep the details from business.ts.
 */
export function getLivePlace() {
  request ??= fetch('/api/place')
    .then((r) => (r.ok && r.headers.get('content-type')?.includes('json') ? r.json() : null))
    .then((d) => (d?.live ? (d as LivePlace) : null))
    .catch(() => null)
  return request
}
