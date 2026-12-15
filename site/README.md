# S K Jain & Sons — website

Fast, mobile-first, SEO-ready site for S K Jain & Sons, Katra Ahluwalia, Amritsar.
React + Vite + Tailwind, animated with React Bits components (BlurText, ShinyText,
CircularText, ScrollVelocity, SpotlightCard, CountUp, FadeContent).

## Change business details
Everything (phone, WhatsApp, hours, address, map link, photos, collections, FAQs)
is in **`src/business.ts`**. Edit it, then rebuild/redeploy. Fill in the `TODO`s —
especially `phone`/`whatsapp`: the Call and WhatsApp buttons and the enquiry form
appear automatically once a number is set.

Add product photos to `public/gallery/` and list them in `business.gallery` —
a gallery section appears on its own.

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs dist/ (pre-rendered HTML, sitemap.xml, robots.txt)

## Free hosting (Vercel)
    npx vercel login
    npx vercel deploy --prod
Then put the URL you get into `business.siteUrl` and deploy once more
(this fixes the canonical link, sitemap and Google structured data).

## After it is live — SEO checklist
1. Google Business Profile → Edit profile → Website: paste the site URL.
2. Google Search Console → add the URL → submit `/sitemap.xml`.
3. Test structured data at https://search.google.com/test/rich-results
4. Keep name, address and phone identical on the site, Google profile and directories.
