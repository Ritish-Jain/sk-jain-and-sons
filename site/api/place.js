// Vercel Function: GET /api/place
// Live details of the shop from Google's official Places API (New):
// rating, review count, latest reviews, opening hours (incl. holiday changes),
// business status and listing photos.
//
// Cost: Vercel's CDN caches the answer for 12 hours, so Google is asked about twice a day
// (~60 detail calls + ~360 photo calls a month) — inside Google's free monthly allowance.
//
// Needs the env var GOOGLE_PLACES_API_KEY (Vercel → Project → Settings → Environment Variables).
// Without it, or if Google fails, it answers 200 with `live: false` and the site keeps
// showing the details saved in src/business.ts. (Always 200, so browsers log no errors.)

const PLACE_ID = 'ChIJr_pgaql8GTkRT5uXYHPrw4Q' // keep in step with business.placeId
const PHOTOS = 6
const FIELDS = 'rating,userRatingCount,reviews,regularOpeningHours,currentOpeningHours,businessStatus,photos'
const cache = (s) => ({ 'Cache-Control': `public, s-maxage=${s}, stale-while-revalidate=86400` })
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const hhmm = (t) => (t ? `${String(t.hour ?? 0).padStart(2, '0')}:${String(t.minute ?? 0).padStart(2, '0')}` : null)

/** Google periods → [{ day, open, close }] for all 7 days (null = closed). */
function toHours(oh) {
  if (!oh?.periods?.length) return null
  const out = DAYS.map((day) => ({ day, open: null, close: null }))
  for (const p of oh.periods) {
    if (!p.open) continue
    // open 24 hours: a single period with no close
    const close = p.close ? hhmm(p.close) : '23:59'
    out[p.open.day] = { day: DAYS[p.open.day], open: hhmm(p.open), close: close === '00:00' ? '23:59' : close }
  }
  return [...out.slice(1), out[0]] // Monday first, like the site
}

export async function GET() {
  const key = process.env.GOOGLE_PLACES_API_KEY
  if (!key) return Response.json({ live: false, error: 'GOOGLE_PLACES_API_KEY is not set' }, { headers: cache(300) })

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=en`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': FIELDS },
    })
    if (!res.ok) return Response.json({ live: false, error: `Google answered ${res.status}` }, { headers: cache(300) })
    const place = await res.json()

    const reviews = (place.reviews ?? [])
      .map((r) => ({
        author: r.authorAttribution?.displayName ?? 'Google user',
        authorUrl: r.authorAttribution?.uri ?? '',
        text: (r.originalText?.text ?? r.text?.text ?? '').trim(),
        rating: r.rating ?? 5,
        when: r.relativePublishTimeDescription ?? '',
      }))
      .filter((r) => r.text)

    // Turn photo references into plain image URLs (no API key in them), with credit to the uploader.
    const photos = (
      await Promise.all(
        (place.photos ?? []).slice(0, PHOTOS).map(async (p) => {
          const m = await fetch(`https://places.googleapis.com/v1/${p.name}/media?maxWidthPx=900&skipHttpRedirect=true`, { headers: { 'X-Goog-Api-Key': key } })
          if (!m.ok) return null
          const { photoUri } = await m.json()
          const by = p.authorAttributions?.[0]
          return photoUri ? { src: photoUri, width: p.widthPx, height: p.heightPx, author: by?.displayName ?? '', authorUrl: by?.uri ?? '' } : null
        }),
      )
    ).filter(Boolean)

    return Response.json(
      {
        live: true,
        rating: place.rating ?? null,
        count: place.userRatingCount ?? null,
        status: place.businessStatus ?? 'OPERATIONAL',
        hours: toHours(place.regularOpeningHours),
        // today's hours if Google has a holiday/special change for this week
        specialDays: (place.currentOpeningHours?.specialDays ?? []).map((d) => d.date && `${d.date.year}-${String(d.date.month).padStart(2, '0')}-${String(d.date.day).padStart(2, '0')}`).filter(Boolean),
        currentHours: toHours(place.currentOpeningHours),
        reviews,
        photos,
      },
      { headers: cache(43200) },
    )
  } catch (e) {
    return Response.json({ live: false, error: String(e) }, { headers: cache(300) })
  }
}
