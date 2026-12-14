# Twitch Cafe Monstarx · Cloud

A fresh MonstarX Cloud version of Twitch Cafe Monstarx.

Generated with [MonstarX](https://github.com/) — a full-stack **TanStack Start** app (React 19, TanStack Router, server functions, Tailwind CSS v4).

## Approved design and photos

Nocturne is the single approved design across the homepage, story, menu, gatherings, visit, and account pages. There is no appearance switch or design collection bar. Old `/atelier` and `/nocturne` URLs redirect to `/`; old design preferences cannot change the appearance. Menu categories remain shareable in the URL.

English and Tamil are available. Malay and Chinese are temporarily hidden while their translations are corrected; their existing translation catalogs are retained. Previously saved unsupported language selections fall back to English.

All 113 images are included in `public/assets/`: 65 supplied slide crops, 37 larger company-profile photographs, and 11 new client-supplied coffee photographs. `src/data/assets.json` records provenance, dimensions, and size. The homepage highlights the client's coffee with a dedicated photography section and three featured coffee drinks. Existing menu items are unchanged; ingredient notes and the separate Tuesday note are not published as menu items or specials.

MonstarX's GitHub sync skips binary files ([platform documentation](https://docs.monstarx.com/integrations/github/)). The 11 new client photographs therefore use self-contained, UTF-8 SVG files that embed the optimized WebP photo bytes. Every SVG is under 400,000 bytes, has no external image dependency, and preserves the photo's quality and dimensions. `src/data/assets.json` points to these text SVGs so they can sync with the code. The companion `.webp` files remain in GitHub as originals; the new photos do not depend on those binary files being available in MonstarX. Existing company-profile images are unchanged.

To re-import the supplied photographs and regenerate the SVGs locally (requires Python and Pillow):

```bash
python3 scripts/import-coffee-photos.py --source-dir /path/to/twitch-cafe-logo
```

Cormorant Garamond and DM Sans load through the existing Google Fonts links used by the MonstarX build. Native viewport reveals, hero animation, and image hover effects respect reduced motion.

MonstarX's accounts, private saved drafts, database schema, migrations, service helpers, and owner-managed SEO/GEO configuration are retained. The gathering flow prepares an Instagram message; saving a private draft does not send an enquiry or confirm a booking.

To continue in MonstarX, sync the latest `main` from this repository, inspect the preview, then publish through MonstarX. No remote database migration or deployment is performed by the source update itself.

## Run locally

Local development runs the app in Cloudflare's Workers runtime with a local D1 database.

```bash
npm ci
cp .dev.vars.example .dev.vars   # set BETTER_AUTH_SECRET
npm run db:migrate:local         # creates the tables in the local D1 database
npm run dev                      # http://localhost:3000
```

Use an available port when the original local website is also running, for example `npm run dev -- --port 3002`.

## Validate changes

```bash
npm run check:assets             # checks all images and the 11 self-contained text SVGs
npm run typecheck
npm run build                    # the native Cloudflare Worker build
```

Application copy and menu items live in `src/data/cafe.ts`. The main design system is `src/styles.css`; `src/cloud-features.css` styles the retained account features. Current hours, menu prices, public contact details, and delivery URLs remain owner-supplied values. SEO/GEO settings continue to be managed from MonstarX's SEO/GEO tab.

Verified on 28 November 2026: asset integrity, TypeScript, the native Worker build, and a Wrangler deployment dry run passed. HTTP checks covered all 113 bundled images, public and account-access pages, and permanent redirects for the old design URLs. Browser checks covered 320, 390, 768, and 1440 pixel layouts, English/Tamil switching, menu filters, enquiry edits, mobile navigation, and the coffee photography. A fresh browser session reported no console warnings or errors. The retained account and private-draft flows were previously verified with synthetic accounts in a local database. No remote account or database was used for those tests.

Verified on 29 November 2026: all 11 client SVGs returned HTTP 200 as `image/svg+xml`, embedded the original WebP bytes exactly, and appeared unchanged in the Worker build. The asset check also passed in a copy of the source with all 11 companion binary WebPs removed, matching the reported sync failure. TypeScript and the Worker build passed. MonstarX Preview must still be checked after syncing the new SVG files.

## Search, AI discovery and sharing

The canonical site address is `https://twitchcafepj.com`. Titles, descriptions, canonical links, Open Graph, X/Twitter cards, crawler policy, sitemap, business identity and `/llms.txt` are maintained in MonstarX’s SEO/GEO settings. Those settings write `src/seo.config.ts`; do not edit that generated file or replace the managed discovery routes. Settings saved in Preview require republishing before visitors receive them.

The sharing card is a real 1200 × 630 JPEG at `/og/twitch-cafe.jpg`. Its bytes are stored in the text module `src/data/social-image.ts` and served by a server route, so MonstarX can sync the image without importing a binary file. The original JPEG is in `public/social/twitch-cafe.jpg`; `design/og-card.html` contains its layout. After re-rendering the JPEG, run `python3 scripts/package-social-image.py` to update the served source. The square business logo is a self-contained text SVG at `/assets/twitch-cafe-logo.svg`.

The six public café pages should be indexable. Account, sign-in, password, API, old design aliases and discovery/image endpoints are excluded from the page sitemap. Private account routes remain protected by their existing server guards. Verify the managed private-route classification as well as the owner’s indexability switch before publication: an incorrectly derived private route will stay noindex even when global indexing is enabled. Search Console verification tokens must come from the owner’s actual Google/Bing properties.

On 14 December 2026, the owner explicitly approved correcting the generated `privatePaths` list after MonstarX incorrectly classified every public route as private. MonstarX does not import the generated SEO config correction through GitHub, so `src/data/public-seo.ts` applies that correction to the shared config at router startup. It removes only the six verified public café paths from automatic private classification; explicit owner noindex settings and account guards remain unchanged. This keeps managed metadata, sitemap and llms.txt consistent even when MonstarX regenerates its list. New routes are not automatically made public.

Run `python3 scripts/check-seo.py --base-url http://localhost:3004` against a built Worker to check the real server output: distinct page metadata, public-page indexing, private-page noindex, canonical menu URLs, social image GET/HEAD, business JSON-LD, exactly six sitemap URLs, robots.txt and llms.txt. The normal dev preview intentionally returns noindex and is not suitable for this production crawl-policy check.

Run `node scripts/check-seo-policy.mjs` to reproduce MonstarX classifying every path as private and verify that the startup correction preserves owner exclusions, the global indexing switch, account privacy and future private routes.

## Deploy to Cloudflare Workers

```bash
npx wrangler login
npx wrangler d1 create twitch-cafe-monstarx-cloud-db   # copy the database_id into wrangler.jsonc
npm run db:migrate                                 # applies migrations/ to the remote database
npx wrangler secret put BETTER_AUTH_SECRET
npm run deploy
```

Data lives in the D1 database bound as `DB` (see `src/lib/db.ts`); user accounts use Better Auth
(`src/lib/auth.ts`) with tables created by `migrations/0000_monstarx_auth.sql`.

## Project layout

- `src/routes/` – file-based routes (`index.tsx` → `/`, `about.tsx` → `/about`, `blog.$slug.tsx` → `/blog/:slug`)
- `src/routes/__root.tsx` – document shell and global layout
- `src/server/` – server functions (`createServerFn`)
- `src/components/` – UI components
- `src/db/schema.ts` – Drizzle schema; `migrations/` – SQL migrations applied with wrangler
- `MONSTARX.md` – how the built-in services work (accounts, database, email, storage, AI), kept up to date by MonstarX
- `src/lib/db.ts`, `src/lib/auth.ts`, `src/lib/session.ts`, `src/lib/session.server.ts` – database and accounts plumbing
- `src/lib/email.ts` – sendEmail(); works inside MonstarX (previews and published apps). Self-hosted, set `MONSTARX_MAIL_URL` + `MONSTARX_DATA_TOKEN` from your MonstarX host or replace the file with your own provider
- `src/lib/monstarx/country-data.ts` – countryData.call(); live public country data (weather, transport, registries…) for the countries switched on in Backend → Country data. Self-hosted, set `MONSTARX_COUNTRY_DATA_URL` + `MONSTARX_DATA_TOKEN` from your MonstarX host
- `src/styles.css` – Tailwind v4 entry point and design tokens
- `src/routeTree.gen.ts` – generated by TanStack Router (do not edit)

The public `/work-from-cafe-pj` page covers laptop visits and informal coffee meetings in Section 19, with visible FAQs mirrored in the owner’s page SEO settings. The homepage and shared navigation link to it; `/gather` covers meeting enquiries. Wi-Fi, charging, seating, stay policies and group arrangements must be confirmed with the café. Public titles are kept within 60 characters, including the title template; descriptions within 125. The social image includes an “Explore the menu” call to action and uses `?v=2` to refresh cached sharing cards.
