# Mosaics website

The Mosaics D2C site: a scroll-driven journey from the globe to each drop's destination, editorial drop pages, and a Shopify-powered checkout.

**Stack:** Next.js (App Router, TypeScript) for the site and experience · Shopify (Storefront API) for products, checkout, payments, order emails and tracking · d3-geo + Natural Earth for the map.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Test it with Playwright

```bash
npx playwright install chromium   # first time only
npm test                          # builds the site, serves it, runs the tests on desktop and mobile
npm run test:ui                   # same, in Playwright's visual runner
npx playwright show-report        # open the last HTML report
```

To record the landing journey as a video, start the site (`npm run build && npx next start -p 3100`) and run `npm run record` (add `-- --mobile` for a phone-sized one). Videos land in `recordings/`.

Without Shopify credentials everything works except the final checkout handoff, which shows "Checkout isn't connected yet."

## Pages

| Route | What it is |
| --- | --- |
| `/` | Landing journey: globe → zoom to the destination → island and landmarks → bottle reveal |
| `/drops/[slug]` | Drop/product page template (hero, the scent, the story, the experience, details) |
| `/the-journey` | Brand story and how drops work |
| `/the-experience` | Prize/competition for the current drop |
| `/atlas` | Archive of every destination |
| `/cart` | Bag; hands off to Shopify's hosted checkout |
| `/faq`, `/contact`, `/track-order` | Support |
| `/legal/[slug]` | Terms, privacy, shipping and returns, competition rules, cookies (outlines only) |

## Adding a new drop

1. Copy `src/content/drops/bahrain.ts` to e.g. `src/content/drops/kyoto.ts` and fill it in: coordinates, zoom, colours, fragrance, story, landmarks, experience.
2. Add it to the list in `src/content/drops/index.ts` and set its `status` to `live` (set the previous drop to `archived`).
3. If the destination isn't in the Gulf, add its country to the region list in `scripts/build-geo.mjs` and run `npm run geo`.

The landing journey, product page, The Atlas and The Experience all pick it up from the data.

## Connecting Shopify

1. In Shopify, create the product and note its variant ID (`gid://shopify/ProductVariant/...`). Put it in the drop's `shopifyVariantId`.
2. Create a Storefront API token (Settings → Apps and sales channels → Develop apps) with cart permissions.
3. Copy `.env.example` to `.env.local` and fill in `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_TOKEN`.
4. Payments: Shopify Payments isn't offered in Bahrain, so install a local gateway such as Tap Payments (BenefitPay, Benefit debit, cards, Apple Pay). Confirm availability for your store before launch.
5. Brand the checkout and order emails in Shopify's checkout editor and notification settings.

## Placeholders to replace before launch

- Logo (`src/components/Wordmark.tsx`) and bottle illustration (`src/components/Bottle.tsx`)
- Photography (every `Placeholder` block)
- Fragrance name, notes, price, story and prize copy (`src/content/drops/bahrain.ts`, marked `draft: true`)
- Support email and social links (`src/content/site.ts`)
- FAQ answers (`src/content/faq.ts`) and shipping times on the product page
- Legal pages (`src/content/legal.ts`): outlines for a lawyer; competition mechanics need review under Bahrain law and each target market's law

Map data: Natural Earth via `world-atlas` (public domain).
