# Gujarat Travel Assistant (Next.js)

Bilingual travel website for Gujarat (English default, Gujarati available).
This is the Next.js version of the published single-file site. Design, text and features are the same;
the difference is that every page now has its own real URL (good for Google and for sharing links).

## Run it

You need Node.js 20.9 or newer (required by Next.js 16).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (needs internet once: Google Fonts are downloaded at build time)
npm start          # run the production build
```

Deploy: push the folder to GitHub and import it in Vercel (free plan is enough), or run `npm run build && npm start` on any Node host.
There is **no backend, database or login**.

## Pages

| URL | What it is |
|---|---|
| `/` | Home: hero + search (destination, date, travellers), category tiles, trust strip, popular destinations, tools |
| `/destinations`, `/destinations/[slug]` | All destinations, and one detail page each (54 destination records) |
| `/category/[id]` | Beaches, heritage, wildlife, spiritual, weekend trips |
| `/trip-plans` | Trip Plans page: link to the city guides and suggested multi-stop routes (`/trip-plans/[slug]` pages appear only when plans exist in `src/data/trip-plans.js`) |
| `/cities` | Explore by City: list of ready City Explorer pages |
| `/surat`, `/ahmedabad`, `/vadodara` | City Explorer pages: day-wise itinerary, food and markets, budget estimator, official sources. Shared code is in `src/components/city/`; one data file per city (`src/data/suratData.js`, `src/data/ahmedabadData.js`, `src/data/vadodaraData.js`) |
| `/rajkot` | Rajkot Explorer (early version, most fields pending): shows Verification Pending wherever an official page has no value; last checked 2026-12-21 |
| `/jamnagar` | Jamnagar Explorer (early version): Lakhota Museum from jamnagar.nic.in, other stops mostly Verification Pending; last checked 2026-12-22 |
| `/bhavnagar` | Bhavnagar Explorer (early version): most fields Verification Pending; has a Day 4 section for Palitana; last checked 2026-12-22 |
| `/gandhinagar` | Gandhinagar Explorer (early version): hours/fees verified from Gujarat Tourism, Incredible India and the BAPS operator site (not government) for 6 places; rest Verification Pending; last checked 2026-12-22 |
| `/somnath` | Somnath Explorer (early version): temple hours and rules from the Shree Somnath Trust FAQ, museum hours from Gujarat Tourism / Incredible India; rest Verification Pending; last checked 2026-12-22 |
| `/junagadh` | Junagadh Explorer (early version): Uparkot hours/contents from Gujarat Tourism, ropeway hours from the operator site (not government); rest Verification Pending; last checked 2026-12-23 |
| `/anand` | Anand Explorer (early version): Amul dairy museum/factory walk from Gujarat Tourism, Karamsad from Anand District site; hours and fees Verification Pending; last checked 2026-12-23 |
| `/dwarka` | Dwarka Explorer (early version): temple and Nageshwar timings from Incredible India, Sudarshan Setu facts from PM India; rest Verification Pending; last checked 2026-12-23 |
| `/morbi` | Morbi Explorer (early version): Green Chowk, Nehru Gate, Suspension Bridge notice, Jadeshwar and Matel from the Morbi District site; rest Verification Pending; last checked 2026-12-23 |
| `/navsari` | Navsari Explorer (early version): J.N. Tata Birthplace hours and free entry from Tata Central Archives, Dandi memorial and Vansda from Gujarat Tourism; rest Verification Pending; last checked 2026-12-23 |
| `/nadiad` | Nadiad Explorer (early version): Santram Mandir and Kheda district places from the Kheda District site; rest Verification Pending; last checked 2026-12-23 |
| `/bhuj` | Bhuj Explorer (early version): palace hours, Smritivan and Science Centre hours and fees, Kutch Museum closed days from Gujarat Tourism / Incredible India; rest Verification Pending; last checked 2026-12-23 |
| `/gandhidham` | Gandhidham Explorer (early version): Gandhi Samadhi, Purneshwar and Bhadreshwar from the Kutch District site; rest Verification Pending; last checked 2026-12-23 |
| `/my-trip` | Pick destinations, set date and travellers, Google Maps route, copy / WhatsApp share |
| `/budget-calculator` | Budget calculator (formulas from the business report) |
| `/food-finder`, `/travel-facilities`, `/travel-safety` | Live Google Maps searches, emergency numbers, safety tips |
| `/blog`, `/about`, `/contact`, `/ai-assistant` | Simple pages ("coming soon" where nothing is ready) |

"My trip" and the search date/travellers are saved in the visitor’s browser (localStorage). The language choice lasts only for the tab session, so a new visit opens in English.

## Where to change things

| To change | Edit |
|---|---|
| Destination facts, sources, "last verified" dates | `src/data/destinations.js` and `src/data/rich.js` |
| Trip plans | `src/data/trip-plans.js` |
| A new city guide | new `src/data/<city>Data.js` + `src/components/<City>Explorer.jsx` + `src/app/<city>/page.jsx` + `src/app/gu/<city>/page.js`, then one entry in `src/components/cities.js` |
| Any interface text (Gujarati + English) | `src/data/ui.js` |
| Home tiles, popular cards, trust items | `src/data/home.js` |
| Food categories, facility types, emergency numbers | `src/data/food-facilities.js` |
| Photos, gallery, focal points | files in `public/images/` and `src/lib/images.js` (`IMG`, `GALLERY`, `IMG_POS`, `HERO_POS`, `CARD_IMG`, `CARD_STYLE`) |
| Colours, spacing, fonts | `src/app/globals.css` (colours are variables at the top) |
| Header / footer | `src/components/layout.js` |
| Destination page layout | `src/components/destination.js` |

## The verification system (important)

The site is designed not to present unverified facts as confirmed. Every fact carries a status badge:

- **official** – stated on a government / tourism-board / temple-trust / forest-department page
- **checked** – the same in several independent online sources
- **draft** – not yet checked against any source
- **estimate** – our suggestion, not a fact (for example visit duration)
- **pending** – nothing reliable found, or sources disagree

When you verify something: change its `status`, add the source to `sources`, and update `lastChecked` (YYYY-MM-DD).
Ticket prices, opening hours and safari timings are shown only where a primary source supports them; re-check changeable details on the official site before travel. Unverified prices and schedules remain marked pending.

## Still to do (not built)

- Destination galleries: not every destination has a photo yet; destinations without an owned photo use a neutral fallback (no photo is used just to fill a slot). The gallery supports multiple photos per destination, clickable thumbnails, a full-screen viewer, Escape to close, and left/right arrow navigation. Only photos actually present in `public/images/` are shown; remaining gallery slots say “Photo coming soon”. Statue of Unity currently has two mapped images; add further licensed/owned photos to `public/images/` and list their keys in `GALLERY` in `src/lib/images.js.
- Contact details (phone / WhatsApp / email) – the Contact page says "coming soon". Add them in `src/components/simple.js`.
- Reviews and the AI assistant need a backend; both pages say "coming soon" and show no fake ratings.
- Have a Gujarati reader proofread all Gujarati text before you publish.


## Deployment configuration

Copy `.env.example` to `.env.local` for local configuration. Set:

- `NEXT_PUBLIC_SITE_URL`: your real production origin, for example `https://your-real-domain.com`. This enables the generated `/sitemap.xml` and the sitemap reference in `/robots.txt`. Do not leave a sample domain in production.
- `NEXT_PUBLIC_CONTACT_EMAIL` (optional): an inbox you control. When configured, the Contact page opens the visitor's email application with a prefilled message. It does not send mail through a server.

The AI Assistant page is an integration-ready placeholder only. To enable it, implement a server-side API route, add provider credentials as server-only environment variables (never `NEXT_PUBLIC_*`), and add rate limiting and input validation. Reviews are not fabricated and remain unavailable without a genuine review source.

## Audit notes

- Older destination detail pages have bilingual rich content for overview, attractions, things to do, best time, road/rail/air access, visit duration, food, safety tips, fees/timings, FAQs, nearby places, verification notes and source links. Every listed main attraction has its own Google Maps search link.
- Changeable details such as access, permits, ticket prices, opening hours, boat services and safari schedules remain marked for day-of verification where an authoritative current source was not available.

- The project contains 54 destination records and 21 suggested circuits (`src/data/circuits.js`). Destination/category/plan references should be checked when editing the data.
- Image paths referenced by `src/lib/images.js` should match files in `public/images/`. Destination gallery entries should contain only relevant, non-duplicated photos for each place; do not fill missing slots with duplicated or unrelated images.
- Trip selections, dates, traveller count and origin are stored in the visitor's browser only. They are not synced between devices and can be cleared by the visitor's browser settings.
- Ticket prices, opening hours, safari timings and contact details are not invented. Keep unverified destination facts marked `pending` or `draft` until supported by a reliable source.

## Build verification

Run `npm install` and `npm run build` using a network connection that can reach the npm registry. The source audit environment used for this revision could not complete dependency installation because registry access timed out, so a successful production build and browser-level QA are **not claimed**. After installation, also test all routes and interactions at 320, 375, 425, 768, 1024 and 1440 CSS pixels.


## Owner settings (not shown to visitors)
- `NEXT_PUBLIC_SITE_URL`: your real domain, for example `https://yourdomain.com`.
- `NEXT_PUBLIC_CONTACT_EMAIL`: an email address you control. Until it is set, the Contact page shows that contact is not switched on and displays no email.
- AI Assistant: it is a disabled placeholder. To activate it you need a secure server-side API route, provider credentials and rate limiting. Never put an API key in browser code.

## Putting the project on GitHub
Use git or GitHub Desktop instead of dragging folders into the GitHub web page (the web uploader can fail on large folders or on folder names like `[slug]`).

    git init
    git add .
    git commit -m "Gujarat Travel Assistant"
    git branch -M main
    git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
    git push -u origin main

`.gitignore` keeps `node_modules`, `.next` and `.env` files out of the repository.
