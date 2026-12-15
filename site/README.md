# Updating the S K Jain & Sons website

Everything the website says comes from one file: **`src/business.ts`**.
Change it, then publish (see below). The page, the Google search information and the sitemap all update together.

## Common changes

| To change… | Edit in `src/business.ts` |
|---|---|
| Opening hours | `hours` (24-hour times, e.g. `'05:30'`, `'23:30'`; use `null` for a closed day) |
| Phone / WhatsApp | `phone`, `phone2`, `whatsapp` (digits only with 91 in front, e.g. `'919888485910'`) |
| The banner at the top | `announcement` (use `''` to hide it) |
| Google rating and reviews | `rating`, `reviews` (copy the review text exactly as it appears on Google) |
| Products | `collections` (ethnic wear) and `materials` (laces & embroidery) |
| Questions and answers | `faqs` |
| Search keywords | `seoKeywords` |
| Instagram / Facebook | `social` |

**Keep the name, address and phone exactly the same as on your Google Business Profile.** Google trusts the shop more when they match everywhere.

## Adding photos

1. Put the photos in `public/gallery/`, for example `public/gallery/phulkari-red.jpg`. Keep each one under 300 KB if you can.
2. List them in `business.gallery`:
   ```ts
   gallery: [
     { src: '/gallery/phulkari-red.jpg', alt: 'Red phulkari dupatta with gold thread work' },
   ],
   ```
   The gallery section appears on the page by itself once there are photos.

## Publishing changes

If the GitHub repository is connected in Vercel, pushing to `main` publishes automatically:

```bash
git add -A && git commit -m "Update hours" && git push
```

Or publish directly from this folder:

```bash
npm run build            # check it builds
npx vercel deploy --prod
```

## Running it on your computer

```bash
npm install
npm run dev      # opens at http://localhost:5173
```

## SEO checklist after launch

1. Google Business Profile → Edit profile → **Website**: `https://sk-jain-and-sons.vercel.app`
2. [Google Search Console](https://search.google.com/search-console) → add the site → submit `/sitemap.xml`.
3. Check the structured data at https://search.google.com/test/rich-results
4. Keep posting on Google Business (new stock, offers) and update `announcement` to match.
5. Ask happy customers for reviews. The "Write a review" button on the site links straight to the Google review form.
6. List the shop on **Bing Places** (https://www.bingplaces.com — Bing's map listings, also used by ChatGPT and Copilot) and **Apple Business Connect** (https://businessconnect.apple.com — for iPhone Maps), with exactly the same name, address and phone as on Google.

## Checking everything still works

After any change, run the automatic tests (they open the site in Chrome on a desktop and a phone size and check the buttons, the form, the hours badge, SEO and accessibility):

```bash
npm run test:e2e
```

## Live Google details (reviews, rating, hours, photos)

`api/place.js` fetches the shop's rating, review count, latest reviews, opening hours
(including holiday changes made on Google), open/closed status and listing photos from
Google's official Places API. The answer is cached for 12 hours, so usage stays inside
Google's free monthly allowance. Until a key is set, the site shows the details saved in
`src/business.ts`.

One-time setup:

1. Go to https://console.cloud.google.com, create a project (e.g. "sk-jain-website").
2. Add a billing account. Google requires a card even though this usage is free.
   Then, under **Billing → Budgets & alerts**, create a ₹100 budget so you're emailed if anything is ever charged.
3. **APIs & Services → Library**: enable **Places API (New)**.
4. **APIs & Services → Credentials → Create credentials → API key**. Click the key and
   under **API restrictions** choose **Restrict key → Places API (New)**. Save.
5. Add the key to Vercel (from the `site/` folder):
   ```bash
   npx vercel env add GOOGLE_PLACES_API_KEY production   # paste the key when asked
   npx vercel deploy --prod
   ```
6. Check https://sk-jain-and-sons.vercel.app/api/place shows `"live":true`.

Optional extra safety: in **APIs & Services → Places API (New) → Quotas**, cap requests per day at 100.
