<div align="center">

<img src="site/public/logo.png" width="84" alt="S K Jain & Sons logo" />

# S K Jain &amp; Sons — Website

**Amritsari ethnic wear &amp; embroidery material, straight from the maker.**
A fast, mobile-first, SEO-ready website for a family-run clothing manufacturer and wholesaler
in Katra Ahluwalia, about 300 m from the Golden Temple, Amritsar.

[**Live site →**](https://sk-jain-and-sons.vercel.app) &nbsp;·&nbsp;
[Google Maps listing](https://maps.google.com/?cid=9566748914239380303) &nbsp;·&nbsp;
[Instagram](https://www.instagram.com/swag_nal_style/)

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Vercel-deployed-000?logo=vercel&logoColor=white)
[![End-to-end tests](https://github.com/Ritish-Jain/sk-jain-and-sons/actions/workflows/e2e.yml/badge.svg)](https://github.com/Ritish-Jain/sk-jain-and-sons/actions/workflows/e2e.yml)

<img src="docs/screenshots/desktop-hero.png" alt="Desktop home page: 'Amritsari ethnic wear, straight from the maker' with WhatsApp, call and directions buttons" width="100%" />

</div>

---

## The brief

S K Jain &amp; Sons had a well-reviewed Google Business Profile (★ 5.0) but no website — its Google
"Website" link pointed at an Instagram page. The goal was a site that:

- turns local searches ("suit shop near Golden Temple", "phulkari dupatta Amritsar") into **calls, WhatsApp chats and walk-ins**;
- works well on **cheap phones and mobile data**, which is how most customers browse;
- reflects the shop's two ranges — **ethnic wear** and **laces &amp; embroidery material** — and serves both shoppers and wholesale buyers;
- costs **nothing to host** and is easy for the family to update.

## Results

Lighthouse scores for the live site (Google Lighthouse, December 2026):

| | Performance | Accessibility | Best Practices | SEO |
|---|:-:|:-:|:-:|:-:|
| **Mobile** | 100 | 100 | 100 | 100 |
| **Desktop** | 100 | 100 | 100 | 100 |

Measured on the live site: the main content appears in **1.3 s** on a phone and **0.3 s** on desktop, with **0 ms** blocking time and no layout shift.
All of Google's structured data on the page is valid.

## Screenshots

<table>
  <tr>
    <td width="33%"><img src="docs/screenshots/mobile-hero.png" alt="Phone view of the home page with the bottom Call / WhatsApp / Directions bar" /></td>
    <td width="33%"><img src="docs/screenshots/mobile-collections.png" alt="Phone view of the collections section" /></td>
    <td width="33%"><img src="docs/screenshots/mobile-visit.png" alt="Phone view of the visit section with hours and contact buttons" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Phone home page with a contact bar within thumb reach</sub></td>
    <td align="center"><sub>Collections: 12 product ranges</sub></td>
    <td align="center"><sub>Opening hours with a live "Open now" badge</sub></td>
  </tr>
</table>

| Collections | Wholesale |
|---|---|
| ![Collections grid with Punjabi names on each card](docs/screenshots/desktop-collections.png) | ![Wholesale section with stats and a four-step ordering process](docs/screenshots/desktop-wholesale.png) |
| **Google reviews** | **Visit us** |
| ![Three real Google reviews with a 5.0 rating](docs/screenshots/desktop-reviews.png) | ![Address, hours, attributes and an embedded Google Map pinned to the shop](docs/screenshots/desktop-visit.png) |

## Features

**Built to get enquiries**
- Click-to-call, WhatsApp and directions buttons in the header, the hero, every product card and a sticky bottom bar on phones.
- An enquiry form that opens WhatsApp with the customer's name, product and quantity already written. It needs no backend or inbox.
- Each product card has an "Ask on WhatsApp" link that names that range in the message.
- A wholesale section with a clear four-step ordering process for shopkeepers and boutiques.
- A **Google review helper** for customers who want to leave a review but don't know what to write. They tap what they bought and what stood out, and it suggests a few questions to think about ("How did the fabric feel?"). It never writes the review, never picks stars and never asks how happy they were first, so it stays within Google's rules on fake engagement and review gating. One tap copies what they wrote and opens the shop's Google review form, where they choose the stars and post from their own account.
- **[/auto-review](https://sk-jain-and-sons.vercel.app/auto-review)**: a link the shop sends customers on WhatsApp after a sale. It opens the same helper with an empty review box. The page is kept out of search results.

**Local SEO**
- **Pre-rendered HTML**: the React app is rendered to static HTML at build time and then hydrated, so Google and WhatsApp/Facebook link previews see all the content without running JavaScript.
- **Google structured data** (schema.org): `ClothingStore` with address, coordinates, opening hours, phone numbers, product catalogue and links to the Maps and Instagram profiles; `FAQPage` with nine questions; `WebSite` with the name variants people search for.
- Title, description, Open Graph and Twitter tags, a canonical URL, location meta tags, and a 1200×630 share image.
- About 60 target search phrases in English, Hindi and Punjabi, kept in one list in the code.
- **Service pages** for the main ranges: [/phulkari](https://sk-jain-and-sons.vercel.app/phulkari), [/wholesale](https://sk-jain-and-sons.vercel.app/wholesale) and [/laces-and-zari](https://sk-jain-and-sons.vercel.app/laces-and-zari). Each is pre-rendered with its own title, description, canonical URL, `Service` + `BreadcrumbList` + `FAQPage` structured data, and is linked from the home page. The content lives in [`servicePages.ts`](site/src/servicePages.ts).
- An auto-generated `sitemap.xml` (home page plus service pages) and `robots.txt`.
- Name, address and phone are identical to the Google Business Profile, as local ranking needs.

**Design**
- **The site embroiders itself.** A needle sews a phulkari pattern across the hero, stitch by stitch, and the silk glints as the pointer (or the scroll, on a phone) moves. "Sew a new pattern" starts another design, every product card has its own cloth, and a running stitch is sewn under each heading. It is drawn on canvas in [`Phulkari.tsx`](site/src/components/Phulkari.tsx) with no images, does nothing while idle, and shows the finished cloth straight away for visitors who ask for reduced motion.
- A brand palette taken from phulkari embroidery: maroon, marigold gold and rani pink on a warm cream background. The diamond motif is drawn with pure CSS and SVG, with no image downloads.
- Fraunces (display serif) and Geist (body) fonts are self-hosted, with no Google Fonts requests. Noto Sans Gurmukhi is used for the Punjabi text (ਜੀ ਆਇਆਂ ਨੂੰ, ਫੁਲਕਾਰੀ…).
- Animations use [React Bits](https://reactbits.dev): BlurText, ShinyText, CircularText, ScrollVelocity, SpotlightCard, CountUp and FadeContent. All of them respect the system "reduce motion" setting.

**Accessibility and mobile**
- WCAG AA colour contrast, a skip link, labelled landmarks, keyboard-friendly FAQ accordions (`<details>`), and tap targets of at least 44 px.
- Uses `100dvh` and safe-area insets so it fits notched phones.

**Live business data**
- A live "Open now / Closed now" badge calculated in Indian time.
- Reviews scroll sideways (swipe or arrows) and appear in a new order on every visit.
- The real Google rating, real Google reviews and a "Read all reviews" link.
- An announcement banner that mirrors the newest Google Business post.

## Testing

**61 end-to-end tests** written with [Playwright](https://playwright.dev) run against the real production build (pre-rendered HTML plus hydration) in Chrome, at **desktop and phone (Pixel 7) sizes**. GitHub Actions runs them on every push.

| Area | What's checked |
|---|---|
| Enquiries | Every Call link rings the shop and every WhatsApp link opens the right chat with a pre-filled message. The enquiry form builds the complete message, needs a real name, and rejects blank names. |
| Live data | The "Open now" badge at 3:00, 5:30, 14:00, 23:29 and 23:30 IST, including for a visitor whose phone is in another time zone (using a simulated clock). |
| Rendering | No console errors or hydration mismatches, including on a simulated visit a year after the build. The content is present with JavaScript turned off. |
| Accessibility | [axe-core](https://github.com/dequelabs/axe-core) finds no WCAG 2.2 AA violations, the skip link comes first in keyboard order, and the phone menu closes with Escape. |
| Phone layout | Nothing scrolls sideways, the contact bar has Call, WhatsApp and Directions, the menu opens, navigates and closes, and tap targets are at least 44 px. |
| SEO | Meta tags, canonical URL, location tags, valid structured data that matches the Google listing (and every FAQ is visible), robots.txt, sitemap, share image and icons. |
| Review helper | Taps only suggest questions and never fill in the review box (on the page or on /auto-review, even after hydration), unticking removes a suggestion, quick taps are all kept, the customer's own text is what gets copied, there is no star picker, and Google's review form opens. /auto-review is hidden from search. |
| Service pages | Each page is pre-rendered with its own title, description and canonical URL, works without JavaScript, has valid Service, breadcrumb and FAQ data (every FAQ visible), correct Call and WhatsApp links, links back to the home page sections, and no WCAG 2.2 AA violations. The home page links to all of them and they are all in the sitemap. |
| Embroidery | The cloth is sewn, the button sews a different pattern, reduced motion shows the finished cloth at once, and the needles never make a phone page scroll sideways. |
| Links | Every in-page link has a matching section, ids are unique, and new-tab links use `rel="noopener"`. |

```bash
cd site
npm run test:e2e   # builds, then runs all tests (uses your installed Google Chrome)
BASE_URL=https://sk-jain-and-sons.vercel.app npx playwright test   # same tests against the live site
```

**Bugs the tests caught (all fixed):** the enquiry form accepted a name made only of spaces; the phone menu ignored the Escape key; the "Ask on WhatsApp" links were 40 px tall, under the 44 px tap size; the logo links' screen-reader label didn't match their visible text (WCAG 2.5.3); and the footer's year would have caused a React hydration error on every visit from 1 January 2027.

## Claude Code skills

[`.claude/skills/`](.claude/skills) contains seven reviewed, third-party skills (frontend, UI/UX, accessibility, SEO, local SEO and Playwright testing), each with its original license. They help future AI-assisted work on this project follow the same standards. See [`.claude/skills/README.md`](.claude/skills/README.md).

## How it works

```
site/
├── src/
│   ├── business.ts        ← every business fact: name, phones, hours, ranges, FAQs, reviews,
│   │                        plus the schema.org generator
│   ├── sections/          ← Header, Hero, Marquee, Collections, Wholesale, About, Gallery,
│   │                        Reviews, Faq, Visit (map + enquiry form), Footer, MobileBar
│   ├── components/        ← React Bits animation components (copied in, editable)
│   ├── entry-server.tsx   ← server render entry used at build time
│   └── main.tsx           ← hydrates the pre-rendered HTML
├── scripts/prerender.mjs  ← injects HTML, JSON-LD, canonical URL; writes sitemap/robots
├── e2e/                   ← Playwright end-to-end tests (desktop + phone)
└── public/                ← favicon, app icons, share image, web manifest
```

**One source of truth.** Every fact on the site comes from [`site/src/business.ts`](site/src/business.ts). That covers the page text, the meta tags, the structured data and the sitemap. Changing the hours or a phone number there updates every place it appears.

**Build pipeline:** `tsc` → `vite build` (client) → `vite build --ssr` (server bundle) → `prerender.mjs` renders `<App />` to HTML and injects it with the structured data into `dist/index.html`.

## Tech stack

| | |
|---|---|
| Framework | React 19, TypeScript, Vite 8 |
| Styling | Tailwind CSS 4, shadcn/ui setup |
| Animation | React Bits components (Motion, GSAP) |
| Icons | Lucide |
| Rendering | Build-time pre-rendering with `react-dom/server`, then client hydration |
| Testing | Playwright, axe-core, GitHub Actions |
| Hosting | Vercel (free tier), with automatic HTTPS and a CDN |

## Run it locally

```bash
cd site
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/, pre-rendered, with sitemap and robots
npm run preview  # serve the production build
```

To deploy: `npx vercel deploy --prod` from `site/`, or connect the repository in Vercel with **Root Directory** set to `site`.

## Updating the site

See [`site/README.md`](site/README.md) for instructions written for the shop: changing hours, phone numbers, products and photos, plus the post-launch SEO checklist.

---

<div align="center">
<sub>S K Jain &amp; Sons · Outside Jain Street, Jalebi Wala Chowk, Katra Ahluwalia, Bazar Bikaneria, Amritsar 143001 · Open every day 5:30 AM – 11:30 PM · Call 098883 55910 · WhatsApp 098150 88002</sub>
</div>
