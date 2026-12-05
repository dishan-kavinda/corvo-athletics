# Cerebrum

> OpenWolf's learning memory. Updated automatically as the AI learns from interactions.
> Do not edit manually unless correcting an error.
> Last updated: 2026-05-13

## User Preferences

- Terse, direct responses. No filler, no trailing "here's what I did" summaries — the diff/result speaks for itself.
- Options-style decisions when there's a real tradeoff: present A/B/C with concrete pros/cons, give a recommendation, let the user pick.
- Honest upfront flagging of platform/tool limits BEFORE starting work. Don't pretend something is possible if it isn't — scope down explicitly.
- OK skipping work that doesn't yet make sense rather than doing it half-heartedly (e.g. product rewrites skipped because the catalog will be swapped wholesale later).
- Short, sometimes one-line answers from user. Don't over-elaborate.
- User is non-developer — relies on AI to drive code; only handles dashboard clicks (Vercel, Wix, GitHub).

## Key Learnings

### Brand & business
- **Project:** Corvo Athletics — luxury sports brand (gym apparel, athleisure, supplements). Vibe: Gymshark × Myprotein but more elite.
- **Brand names accepted as equivalent:** "Corvo Athletics" (primary) and "Corvo Athletic" (alt).
- **Site-wide SEO keywords (per user):** gym, athleisure, luxury, sports, plus brand names.
- **Locale:** en-NZ, NZD, Pacific/Auckland.

### Stack (locked decisions)
- **Frontend:** Next.js 16.2.6 (App Router, TypeScript), Tailwind v4 (CSS-based theme via `@theme` block in `src/app/globals.css`), Framer Motion 12.
- **Fonts:** Anton (display, weight 400) + Inter (body) via `next/font/google`.
- **Package manager:** pnpm 11.1.0 (installed via `npm install -g pnpm` — corepack not bundled with Homebrew Node).
- **Wix SDK packages:** `@wix/sdk`, `@wix/stores`, `@wix/ecom`, `@wix/members`, `@wix/redirects`.
- **Hosting:** Vercel (free tier). Production preview URL: `corvo-athletics.vercel.app`.
- **GitHub:** dishan-kavinda/corvo-athletics (private repo).

### Wix backend
- **Wix site ID:** `7f2bc2ac-a03f-4f5c-8c37-7835ab0b0a29`
- **Wix account ID:** `c1f412bf-d189-4ee1-a351-65c107c679b6`
- **Wix Stores catalog version:** V1 — use `/stores-reader/v1/products/query` ONLY. NEVER `/stores/v3/...` endpoints.
- **Wix Stores app ID** (for `catalogReference.appId` in cart adds): `1380b703-ce81-ff05-f115-39571d94dfcd` (global Stores app definition ID, not the per-site install ID).
- **Headless OAuth Client ID:** `6da9c712-d040-43af-bddb-bce0178bbdc8` (public, stored in `.env.local` as `NEXT_PUBLIC_WIX_CLIENT_ID` — also set in Vercel env vars).
- **Velo:** Enabled on the Wix site (unused now — Velo bypassed by headless setup).
- **Existing 15 products:** All dropship-imported off-brand items (ballet slippers, horse spurs, glass decor balls, etc.). User will swap catalog later — no point rewriting copy.

### Brand design tokens (Tailwind v4 `@theme` in `src/app/globals.css`)
```
--color-ink: #0A0A0A         page background, deepest layer
--color-onyx: #141414        surface/card backgrounds
--color-graphite: #262626    borders, subtle dividers
--color-ash: #737373         muted/secondary text
--color-bone: #FAFAFA        primary text, off-white
--color-gold: #C9A961        accent (matte champagne gold)
--color-gold-deep: #B89653   accent hover state
--font-display: var(--font-anton)
--font-sans: var(--font-inter)
```
Utilities: `bg-ink`, `text-bone`, `border-graphite`, `text-gold`, etc.

### Animation conventions (per user brief)
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` for premium decel feel.
- Durations: 300–900ms (most sit 400–600ms).
- No bouncing, spinning, or scale > 1.05.
- All scroll-triggered animations use `viewport={{ once: true }}` — animate once per scroll, not on every re-entry.
- Motion primitives at `src/components/motion/`: `FadeIn` (whileInView), `HeroReveal` (animate on mount, for sequential reveals), `Stagger` + `StaggerItem`, `RevealText` (clip-mask slide-up), `RevealImage` (scale 1.1→1 on scroll), `ParallaxImage` (full-section parallax + scale + dark overlay + children slot at z:2).
- Page transitions in `src/app/template.tsx` — 350ms fade.

### Architecture patterns
- **Server components by default** for read-only product/page rendering. Cart and interactivity live in client components under `src/components/cart/`.
- **Cart state:** browser-side `CartProvider` (client) uses its own `createClient({ auth: OAuthStrategy({clientId}) })` instance. OAuth visitor tokens are persisted by the SDK in localStorage — cart survives page navigations but not across browsers.
- **Checkout flow:** `currentCart.createCheckoutFromCurrentCart({ channelType: ChannelType.WEB })` → `redirects.createRedirectSession({ ecomCheckout: { checkoutId } })` → `window.location.href = redirectSession.fullUrl`. User completes purchase on Wix-hosted checkout (different visual style than the Next.js site — accepted v1 tradeoff).
- **Server Wix client** at `src/lib/wix.ts` — used by server components for product reads. Visitor session is ephemeral on server (fine for read-only).
- **Path alias:** `@/*` → `src/*`.
- **cn helper** at `src/lib/cn.ts` — wraps `clsx` (no tailwind-merge yet; add if class conflicts become an issue).

### SEO (Phase 8 prep)
- **Wix Editor SEO settings are NOT exposed via any public REST API.** Confirmed via direct testing — Resolve Item SEO Tags endpoint returns 400/428 even with various `itemType` values. User had to share keywords manually.
- **Wix Catalog V1 products have NO `seoData` or `seo` fields** populated in query response. Product SEO would need to come from elsewhere if added in future.
- Site metadata centralized in `src/app/layout.tsx`:
  - `metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://corvoathletic.com')`
  - `title.template: '%s — Corvo Athletics'`
  - Organization JSON-LD schema in `<head>`
- Per-page: title, description, canonical, keywords, OG, Twitter card.
- Product pages: dynamic `generateMetadata` with OG image from mainMedia; Product JSON-LD schema (brand, sku, price, currency, availability) injected at top of page.
- `src/app/robots.ts` — bots allowed everywhere except `/account`, `/thank-you`, `/api/`.
- `src/app/sitemap.ts` — static pages (/, /shop, /about) + every visible Wix product with `lastModified` from Wix's `lastUpdated`. Falls back to static-only if Wix is unreachable at build time.
- `/account` and `/thank-you` marked `robots: { index: false }`.

## Do-Not-Repeat

- [2026-05-12] **Don't query Wix products with default fields via `CallWixSiteAPI`.** Embedded media array (multiple full-res image URLs + thumbnails per product, repeated per variant) blows past tool output limits even for 15 products. Use `ExecuteWixAPI` with a code-side projection (id/name/price/sku only) instead.
- [2026-05-12] **Don't try to update or read per-page SEO via Wix REST API.** No public endpoint exists. The SEO Tags Resolve API is a runtime resolver only and returns 400/428 for non-Wix-Editor flows; SEO User Config only handles URL flattening / 404 behavior. User's Wix Editor SEO settings must be migrated manually.
- [2026-05-12] **Don't promise visual/design edits via the Wix MCP for Editor-based sites.** The Wix REST API can't drive canvas, theme, fonts, animations, or page layout. Scope those out explicitly at the start of any Wix design task.
- [2026-05-12] **Don't use `cart.subtotal.formattedAmount` on the raw `getCurrentCart()` response.** That property exists on the `@wix/headless-ecom` Cart abstraction, NOT the bare `@wix/ecom` cart we use. Compute subtotal client-side from line items: `parseFloat(item.price.amount) * item.quantity`, format with `Intl.NumberFormat('en-NZ', { style: 'currency', currency: cart.currency })`. This is what unblocked the first Vercel build.
- [2026-05-13] **Wait for Vercel auto-deploys before verifying changes live.** A push doesn't mean the URL serves new code — Vercel typically takes 60–120s. If `corvo-athletics.vercel.app` still shows old metadata, the deploy is propagating, not broken.
- [2026-05-12] **Don't call `/stores/v3/...` on this site.** It's Catalog V1. Use `/stores-reader/v1/products/query` and `wixClient.products.queryProducts()` from `@wix/stores`.
- [2026-05-12] **Don't try `corepack enable pnpm` if Node was installed via Homebrew.** Homebrew's Node formula doesn't ship corepack — `command not found`. Use `npm install -g pnpm` instead.
- [2026-05-13] **Don't recommend `cname.vercel-dns.com` as the universal Vercel CNAME target.** Vercel's modern UI generates a **unique per-project** CNAME target (e.g. `1e5a4feb7773385c.vercel-dns-017.com`). The legacy shared `cname.vercel-dns.com` may still resolve but is not what Vercel recommends now. For each new domain, get the exact CNAME value from Vercel's Domains panel (remove+re-add the domain if the instructions panel doesn't show — it only displays for invalid/pending configs). Note: Wix's DNS form rejects CNAME values that start with a digit — fallback to `cname.vercel-dns.com` (legacy, still works) if Wix's validator rejects the unique target.
- [2026-05-13] **Vercel Hobby plan blocks deploys when commit author ≠ project-owner GitHub account, even on public repos.** Symptom: deploys show "Blocked" status with message "commit author does not have contributing access". Making the repo public alone is NOT enough. The commits must be authored by the GitHub user who owns the Vercel project — best done with the user's noreply email `<userId>+<username>@users.noreply.github.com`. Get the userId via `gh api users/<username> --jq .id`. Rewrite all existing commits with `git filter-branch --env-filter` setting GIT_AUTHOR_* and GIT_COMMITTER_*, then `git push --force`.
- [2026-05-13] **Fixed-position panels nested inside a sticky/transformed parent get visually trapped in the parent's stacking context.** Symptom: panel renders but appears "transparent" — items inside are visible but the panel background isn't, because page content paints over the panel even at high z-index. The header has `position: sticky` + `z-index`, creating a stacking context that confines descendants. Fix: use `createPortal(panel, document.body)` to mount the panel outside any parent stacking context. Already affected MobileNav (slide-from-left) and CartDrawer (slide-from-right) — both now portal-rendered.
- [2026-05-13] **Wix Catalog V1 cart adds for products with `manageVariants: true` silently succeed (return 200 OK, lineItems=0) when variant options are not provided.** Per Wix's eCommerce Integration docs for V1, the correct shape is `catalogReference.options.variantId: '<variant._id>'` (NOT an options name/value map like `{ Color: 'White' }` — that's something else entirely). Auto-pick first in-stock variant from `product.variants` on product detail page.
- [2026-05-13] **WIX_STORES_APP_ID for catalogReference is `215238eb-22a5-4c36-9e7b-e7c08025e04e`, NOT `1380b703-ce81-ff05-f115-39571d94dfcd`.** Confirmed from the `@wix/auto_sdk_ecom_current-cart` `CatalogReference` JSDoc — official current value. The 1380b703 ID is outdated/wrong (came from older Wix Headless docs / memory). Wix silently swallows requests with unknown appIds — returns 200 OK with empty cart, no error thrown. This was the actual cart-add bug, NOT missing variants. Hours of debugging the variant-options theory wasted. ALWAYS verify constants like appId from the live SDK type definitions (`grep -nA 20 "interface CatalogReference" node_modules/.pnpm/@wix+auto_sdk_ecom_current-cart*/.../index.typings.d.ts`) before trusting memory.
- [2026-05-13] **Fixed-position panels nested inside sticky/transformed parent get visually trapped in the parent's stacking context.** Symptom: panel renders but appears transparent (items visible, panel bg invisible). Fix: `createPortal(panel, document.body)` to escape parent stacking contexts. Affects both `MobileNav` and `CartDrawer`. Inline styles for background (not Tailwind classes) further bullet-proofs against CSS load timing issues.
- [2026-05-13] **Vercel Hobby plan blocks deploys whose commit author email doesn't match the project owner's verified GitHub account email — even on public repos.** "Hobby teams do not support collaboration." Symptom: deploy status "Blocked". Fix: rewrite commits with the GitHub no-reply email `<userId>+<username>@users.noreply.github.com` using `git filter-branch --env-filter '...'` + force push. Get user ID via `gh api users/<username> --jq .id`. Making repo public alone is NOT enough — author must match.
- [2026-05-14] **Wix Headless does NOT support fully embedded card-capture checkout — the architecture forces a redirect to a Wix-hosted page for the payment step.** There's no Wix Payments embedded SDK. To truly own the checkout flow on your domain, use Stripe (or another processor) directly + the Wix Orders Admin API to sync paid orders into Wix for analytics/fulfillment. This is the official Option B approach: Stripe captures payment on the Vercel page, server action creates a paid Wix order via `POST /ecom/v1/orders` with WIX_ADMIN_API_KEY.
- [2026-05-14] **Wix's auto 301 redirect from root domain → www (or vice versa) cannot be disabled via UI or REST API.** This breaks any architecture where root domain points to Wix but www points to a different host. The Wix Dashboard's "Manage Domain" menu only exposes: Unassign, Edit contact, Manage DNS, Transfer away, Transfer to another account, Edit MX records — no redirect toggle. The Connected Domains API doesn't expose it either. If you need separate hosts on root vs www, you must accept the Wix-default redirect direction OR use a fully custom checkout (Option B).
- [2026-05-14] **Stripe Node SDK pins to a specific apiVersion that changes frequently — TypeScript will fail the build if you specify an outdated version.** Current at install time of `stripe@22.x` is `'2026-04-22.dahlia'`. If `pnpm build` fails with `Type '"YYYY-MM-DD.codename"' is not assignable to type ...`, update the `apiVersion` field in `src/lib/stripe.ts` to the version TS expects (shown in the error message).
- [2026-05-14] **Vercel env vars only take effect on NEW builds.** Adding/editing env vars in Vercel Settings does NOT auto-redeploy. After changes, manually trigger a redeploy (Deployments → ··· → Redeploy → uncheck "Use existing Build Cache"). For NEXT_PUBLIC_* vars this is critical because they're inlined into the client bundle at build time.
- [2026-05-16] **Vercel "Redeploy" button reuses the cached build artifact even for server env vars** — confirmed by `meta.action: "redeploy"` + `originalDeploymentId` in the deployment record. Cached redeploys don't re-bundle the function, so new env vars never reach `process.env` at runtime. Only a FRESH BUILD picks up env-var changes. Fastest way: `git commit --allow-empty -m "chore: force clean rebuild" && git push`. Alternative: in dashboard, hover the redeploy button and uncheck "Use existing Build Cache" — but the empty-commit method is auditable and faster.
- [2026-05-16] **Stripe `StripeConnectionError` on Vercel often means malformed Authorization header, NOT genuine network failure.** Confirmed via diagnostic: from the SAME Vercel function, raw `fetch('https://api.stripe.com/v1/charges')` returned 401 (network fine), while `stripe.paymentIntents.create(...)` threw `StripeConnectionError`. Root cause: `process.env.STRIPE_SECRET_KEY` contained an invisible character (zero-width space, NBSP, soft hyphen) from a copy-paste that `.trim()` doesn't strip. undici rejects headers with such chars; Stripe SDK wraps the TypeError as ConnectionError without an HTTP response. Recipe to confirm vs. true network failure: log `kLen=${env.length} kTrLen=${env.trim().length}` and parallel-fetch api.stripe.com for sanity. A clean `sk_test_*` is **exactly 107 chars**; `sk_live_*` is also 107.
- [2026-05-16] **Vercel runtime_logs MCP truncates each log entry's message preview to ~28 chars.** Diagnostic logs MUST put the critical info at the START of each line, AND multiple console.error calls per request collapse into one entry — only the first error-level line is shown in the preview. Workaround: split critical info across multiple short prefixed lines (`STRIPE_ERR_T <type>`, `STRIPE_ERR_M <msg-slice>`, `STRIPE_ERR_CM <cause-msg-slice>`) so each can be queried via the `query` param to confirm presence/value individually. The full message is NOT exposed via the MCP — only via the Vercel dashboard inspector URL.
- [2026-05-16] **Stripe SDK on Vercel serverless (Node 24, Turbopack): always configure `httpClient: Stripe.createFetchHttpClient()`.** Stripe's official recommendation for serverless. Routes requests through globalThis.fetch (undici) instead of the legacy Node `http` module. Not a fix for the corrupted-env-var case, but a known-good default.
- [2026-05-16] **Wix `POST /ecom/v1/orders` requires `taxInfo` (or `taxDetails`) on EVERY line item, even when tax is zero.** Without it: HTTP 400 `Validation failed: order.lineItem.taxInfo | order.lineItem.taxDetails — Either ... must be defined.` Zero-tax shape that works: `taxInfo: { taxableAmount: <lineTotal>, taxAmount: '0.00', taxRate: '0', taxIncludedInPrice: false }`. Both `amount` and `formattedAmount` must be strings. Full known-good payload schema documented in `src/app/checkout/actions.ts` (createWixOrder); fields confirmed required: `order.currency` (top-level uppercase ISO), per line: `productName.original`, `price`, `lineItemPrice`, `itemType.preset: 'PHYSICAL'`, `paymentOption: 'FULL_PAYMENT_ONLINE'`, `taxInfo`; top-level: `priceSummary` with all 5 sub-fields (subtotal/shipping/tax/discount/total), `buyerInfo.email`, `shippingInfo.shipmentDetails`, `paymentStatus: 'PAID'`, `status: 'APPROVED'`, `channelInfo.type: 'WEB'`. Verified by replaying production payload via direct API probe — created order #10001 in Wix Sales.
- [2026-05-16] **Wix Admin API key paste in Vercel UI ALSO susceptible to invisible-char corruption** — same root cause that broke Stripe earlier. Symptom on Wix-side: `TypeError: Headers.append: Invalid header value` (undici rejects malformed Authorization header). Same defensive trim+dequote in code (`rawKey.trim().replace(/^["']|["']$/g, '')`) is now applied for both `STRIPE_SECRET_KEY` and `WIX_ADMIN_API_KEY` in their respective files (src/lib/stripe.ts, src/app/checkout/actions.ts createWixOrder). Best ultimate fix: have user generate a fresh API key from the source dashboard (Stripe or Wix) and paste using the source's copy-button rather than manual select+copy.
- [2026-05-16] **Iteration tip — probe third-party APIs directly from terminal with the exact production payload shape before pushing a "let's see what error we get" deploy.** Saved multiple deploy/test cycles on the Wix order sync issue. Pattern: read the production code's request shape, replay it via `curl -X POST` with the user's real API key (ephemeral, don't store), get the FULL error response immediately. Iterate locally. Push only when the probe returns 200.
- [2026-05-16] **Wix eCom Orders v1 uses `id` for the order identifier, NOT `_id`** — different convention from Wix Stores Products (which uses `_id`). When parsing the order CREATE response or GET response, read `data.order?.id` (with `_id` as defensive fallback). Confused us into thinking order creation was failing for fallback IDs when it was actually succeeding — symptom was `WIX_OK id=undefined num=10005` in logs while the order DID exist in Wix Sales. Both `id` and `_id` accepted defensively now in src/app/checkout/actions.ts createWixOrder.
- [2026-05-16] **Wix eCom Orders v1 has a WRITE-vs-READ schema mismatch for shipping address.** The `shippingInfo.shipmentDetails.address` field appears in some response shapes BUT is silently dropped by the CREATE endpoint. The correct write paths (both accepted, both persist):
  - `recipientInfo: { address, contactDetails }` (top-level, preferred)
  - `shippingInfo.logistics.shippingDestination: { address, contactDetails }`
  Address fields: `addressLine`, `addressLine2`, `city`, `postalCode`, `country`, `subdivision`. Contact fields: `firstName`, `lastName`, `phone`. When READING, check `recipientInfo` first, fall back to `shippingInfo.logistics.shippingDestination`. Discovered when /thank-you?orderId=... rendered without a SHIPPING TO block — direct API probe of order showed `shippingInfo: {"title": ""}` despite our payload including shipmentDetails. Verified the correct schema by probing creation with the new shape (orders #10004, #10005, #10006 all show addresses saved on both paths).

- [2026-05-26] **CartDrawer was the most inconsistently styled component** — it mixed hardcoded hex colors (`#000000`, `#262626`, `#1B2038`, `#838DAA`) and legacy Tailwind classes (`text-ash`, `bg-ink`, `border-graphite`) that completely bypassed the CSS variable system. Fully rewritten to use CSS vars. Pattern: always use `var(--surface)`, `var(--border)`, `var(--muted)`, `var(--page-fg)` inline styles, NEVER hardcoded hex or old palette classes.
- [2026-05-26] **`ParallaxImage` overlay is now a prop** — accepts `overlay` string defaulting to the dark scrim. Pass a custom gradient per aesthetic when the page background is light (luxury mode uses `rgba(245,240,235,...)` at the bottom to blend into `--page-bg: #FAF7F0`).
- [2026-05-26] **`FadeIn.tsx` ease array requires the tuple cast** — `ease: [0.16, 1, 0.3, 1] as [number, number, number, number]`. Without the cast, TypeScript infers `number[]` which is incompatible with Framer Motion v12's `Easing` type.
- [2026-05-26] **After removing packages, clean up `tsconfig.json` `"types"` array.** Stale entries like `"@react-three/fiber"` or `"@types/three"` after `pnpm remove` cause `tsc` error TS2688. Set `"types": []` to clear, or remove the array entirely.
- [2026-05-18] **In Next.js 16, `middleware.ts` is deprecated — use `proxy.ts` with a `proxy` (not `middleware`) export function.** Using the old name produces a build warning; the proxy file needs `export function proxy(req)` or `export default function(req)`. The `config.matcher` export is unchanged.
- [2026-05-18] **`Cormorant_Garant` is not recognized by Next.js 16/Turbopack's `next/font/google` registry.** Use `Playfair_Display` instead for a luxury serif — it supports weights 400–900, styles normal+italic, and works reliably. Mapped to CSS var `--font-cormorant` so all luxury component references remain unchanged.
- [2026-05-18] **Dual-aesthetic system architecture:** Cookie `corvo_aesthetic` (`'savage'|'luxury'`) is set by `/api/set-aesthetic` (POST), read server-side in `layout.tsx` (`cookies()`) to inject `html.dark` or `html.luxury` class. Proxy injects `x-pathname` header; layout reads it (`headers()`) to skip Header/Footer on `/` (chooser page). Homepage content lives at `/home`; `/` is the full-screen split chooser.
- [2026-05-18] **Dual-aesthetic CSS variable strategy:** All page-level color tokens use `var(--accent)`, `var(--page-bg)`, `var(--muted)`, `var(--border)` etc — these cascade correctly from `html.dark` or `html.luxury`. Dark-section-specific tokens use `var(--section-dark)`, `var(--footer-*)` (bg, border, accent, muted, fg) — defined in both `html.dark` and `html.luxury` for warm vs cold dark variants. `var(--color-pulse)` = teal in savage, warm gold in luxury.
- [2026-05-18] **Luxury 3D: NO glow, NO bloom, NO sparkles, NO point lights.** `LuxuryHeroScene` uses only `ambientLight` + `directionalLight`, `LineBasicMaterial` (matte by design), `IcosahedronGeometry` with `EdgesGeometry` — gentle slow rotation (lerp 0.022, z=t*0.018). Dynamic import in `LuxuryHeroSceneClient.tsx` (ssr:false). Home page reads `corvo_aesthetic` cookie server-side to choose between `HeroSceneClient` and `LuxuryHeroSceneClient`.
- [2026-05-26] **Homepage hero is photography-driven, NOT 3D.** All `@react-three/*` and `three` packages removed. Hero uses `ParallaxImage` (`src/components/motion/ParallaxImage.tsx`) with `/hero_savage.png` or `/hero_luxury.png`. Standards section uses `/fabric_savage.png` or `/fabric_luxury.png` as 7%-opacity CSS `background-image` texture. Category section uses `CategoryGrid` client component with `motion.create(Link)` and Framer Motion variant cascading for hover effects (2×2 grid on sm+).
- [2026-05-26] **`motion.create(Link)` variant propagation pattern** — parent has `initial="rest" whileHover="hover" animate="rest"`, child `motion.div`s declare `variants={{ rest: {...}, hover: {...} }}` without their own `animate` prop. Transition definitions go inside each variant state. CSS-only properties (transformOrigin, willChange) go in the `style` prop, not in variants.
- [2026-05-19] **Luxury copy is old-money understated — no ALL CAPS headlines, no italics, title-case, no gimmicks.** SplitChooser luxury panel: eyebrow "The House of Corvo", headline "Quality Needs No Introduction.", tagline "The standard worth keeping.", CTA "Enter the House →".

## Decision Log

- [2026-05-12] **Headless rebuild chosen (option c) over Editor+Velo or Wix CLI.** User confirmed Corvo Athletics is a long-term brand commitment, so the Editor's design ceiling was unacceptable. Path: Next.js 16 + Tailwind v4 + Framer Motion + Wix Headless SDK, hosted on Vercel. Domain `corvoathletic.com` stays at Wix as registrar; DNS A/CNAME records will repoint to Vercel at cutover. Staging at `new.corvoathletic.com` subdomain planned before final cutover.
- [2026-05-12] **Product rewrites deferred.** 15 existing products are dropship items unrelated to the Corvo brand. User will swap catalog wholesale later — rewriting names/descriptions now would be throwaway work. Accepted: storefront looks off-brand until catalog swap.
- [2026-05-12] **v1 checkout = Wix-hosted redirect.** Custom on-domain checkout deferred to v2. Tradeoff accepted: brand visual breaks at checkout step (Wix-default UI), saves 1+ day of work, lets us ship.
- [2026-05-12] **v1 blog = stays on Wix.** Not migrating Wix Blog posts to MDX. Blog data accessible later if we change our mind.
- [2026-05-12] **Members auth deferred to v2.** `/account` is a placeholder. Cart is browser-session only (localStorage-backed visitor token) until we wire Wix Members auth properly.
- [2026-05-13] **Premium SEO setup chosen over minimal SEO migration.** Even though Wix Editor SEO can't be auto-migrated, we added structured data (Organization + Product JSON-LD), auto-sitemap with products, robots.txt, per-page canonical + OG + Twitter — net SEO is *better* than the Wix Editor version.
- [2026-05-13] **Matte gold (`#C9A961`) confirmed as accent.** Premium feel, hardest to make look cheap, classic on dark.
- [2026-05-16] **User rejected iterative polish in favor of full ground-up redesign.** When a user says "redesign from scratch", do it completely — new sections, new layout paradigm, new visual hierarchy. Don't just restyle existing sections.
- [2026-05-16] **"Phantom Blade" redesign (v2): crimson `#D81829` is now primary accent, teal `#00BDAC` secondary, gold retained as tertiary.** Violet `#7B5FFF` completely removed. New dark palette: `#07090F` page-bg, `#0C0F1B` surface, `#131825` elevated, `#1B2038` border. New font: Rajdhani (`--font-rajdhani`) added alongside Anton for subheadings/labels. Button `primary` = crimson bg (was white). Footer always dark (hardcoded hex, not CSS vars). Header is client component for scroll-based transparency. ProductCard uses state hover + crimson left border (no TiltCard). MarqueeStrip accepts `light` prop for white text on colored backgrounds. All 9 homepage sections completely different structure from v1. RavenMark SVG (rings+spokes+diagonal blade) used as inline background element. Final CTA section uses full crimson background — only page section with colored bg.
- [2026-05-16] **Raven redesign: violet (`#7B5FFF`) is now primary brand accent, gold is secondary.** [SUPERSEDED by Phantom Blade above] "EDGE." and "POTENTIAL." shimmers use violet→gold→violet gradient. Stats numbers use violet→gold gradient. Marquee alternates violet/gold/muted. Dark mode: `#07080F` page-bg, `#0D0F1A` surface, `#141828` elevated, `#1C2035` border.
- [2026-05-14] **Pivoted from B2 (Wix-hosted checkout via subdomain) to B1 (Stripe custom checkout).** After hitting Wix's hard architectural walls (no UI/API for disabling root→www redirect, no UI for subdomain-as-primary), the only path that gives premium URL + working checkout + Wix analytics is: Stripe captures payment on Vercel, server action creates paid order in Wix via Admin API. Wix becomes pure backend.
- [2026-05-14] **Custom checkout architecture:** `/checkout` page (client) ← `CartProvider` cart state → server action `createCheckoutPaymentIntent` (prices cart server-side from Wix queryProducts, creates Stripe PI w/ automatic_payment_methods) → Stripe `PaymentElement` renders → user submits → `stripe.confirmPayment({elements, redirect: 'if_required'})` → on succeeded, server action `completeCheckoutOrder` retrieves PI, verifies status=succeeded, creates Wix Order via `POST https://www.wixapis.com/ecom/v1/orders` with `Authorization: <WIX_ADMIN_API_KEY>` header + `paymentStatus: 'PAID'`, `status: 'APPROVED'`, channelInfo.type='WEB'. Then `router.push('/thank-you?orderId=...')`. Free shipping for v1 (calculate later via Wix shipping API).
- [2026-05-14] **Env vars required for Stripe checkout:** `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (pk_test_*), `STRIPE_SECRET_KEY` (sk_test_*), `WIX_ADMIN_API_KEY` (IST.* JWT from Wix Headless Admin API Keys), `WIX_SITE_ID` (`7f2bc2ac-a03f-4f5c-8c37-7835ab0b0a29`). Already in `.env.local` locally. Must be added to Vercel + redeploy with fresh cache.

- [2026-05-16] **Three.js MeshPhongMaterial without env maps looks like a muddy brown ball, not gold.** MeshPhysical needs HDR env maps to look metallic. For hero visuals that must look premium, use CSS radial-gradient spheres (full control over lighting look) with a WebGL canvas on top for particle animation only. The CSS orb looks as good as a real product render.
- [2026-05-16] **User wants "expensive as hell" design** — this means: no cage/wireframe gimmicks, bold typography with generous spacing, premium material appearance (CSS gradient orbs > cheap 3D meshes), film grain texture for editorial depth, warm ivory (#FAF7F2) light mode not plain white.
- [2026-05-16] **"Corvo" means Raven — this identity must be reflected in the design.** Raven aesthetic = dark, iridescent, mysterious + athletic/premium. The correct accent color for raven iridescence is violet `#7B5FFF` (raven feather sheen) + gold `#C9A961` retained as secondary premium signal. Dark mode background updated to cooler midnight blue-black `#07080F` (ravens appear blue-black in light). Abstract feather SVG lines (radiating curves) are the right luxury-brand approach — suggestion over illustration.
- [2026-05-16] **Mobile 3D component was invisible because `opacity-25` (6%) was applied to the particle canvas.** Fix: remove opacity-25, place raven eye orb at `opacity: 0.42` top-right as mobile background element + particles at `opacity: 0.55`. The orb must be present (not just particles) for the raven atmosphere to read on mobile.
- [2026-05-16] **Full-bleed 3D canvas with `var(--hero-gradient)` overlay is the reliable cross-device approach.** Placing the 3D canvas as `absolute inset-0` (full viewport), then applying a directional gradient that fades left-to-right (dark left 40%, transparent right 80%), ensures text is readable on both mobile and desktop without separate mobile/desktop conditional rendering. No `md:hidden` tricks needed.
- [2026-05-16] **Windows build workers can crash with code 3221226505 (STATUS_STACK_BUFFER_OVERRUN) spuriously.** This is a transient OS-level crash in pnpm multi-worker mode, not a code bug. Second build attempt always succeeds. Do not investigate code when this code appears — just rebuild.
- [2026-05-20] **Luxury font: Bodoni Moda (not Playfair Display).** User chose Bodoni Moda for the luxury aesthetic — high-contrast Didone, editorial/fashion-house feel. CSS var `--font-cormorant` kept as the variable name so all luxury components pick it up automatically. Playfair Display felt too generic.
- [2026-05-20] **SplitChooser copy: structural parity between both sides.** User wants matching headline structure — same word count, same layout. Luxury: "GRACE / UNDER / PRESSURE." (Bodoni Moda). Savage: "HUNT / WITHOUT / MERCY." (Anton). One word per line, accent colour on final word.
- [2026-05-20] **SplitChooser mobile: tap-to-expand pattern.** Touch devices use `mobileFocused` state — first tap expands panel + triggers animation, button tap confirms pick. Detect touch with `window.matchMedia('(hover: none) and (pointer: coarse)')`. `minHeight` reduced to `20svh` so panels can shrink during expand. Desktop hover behaviour unchanged.
- [2026-05-20] **Shared formatters live at `src/lib/format.ts`.** `fmtMoney(amount, currency)` and `fmtDate(d, options?)` — both `en-NZ` locale. All checkout, cart, and account files import from here. Do not inline `new Intl.NumberFormat` or `new Intl.DateTimeFormat` again.

## Key Learnings

- [2026-05-25] **Logo system:** `src/components/layout/Logo.tsx` — CSS mask-image approach (background: currentColor, mask: url(/logo-savage-clean.svg)), viewBox "700 240 2400 1200", aspect ratio exactly 2:1. Use `<img src="/logo-savage-clean.svg">` when fill must always be white (footer, watermarks). Use Logo component when color must adapt to theme (header, nav, eyebrows, chooser marks).
- [2026-05-25] **Logo placement pattern across site:** Header (38px), MobileNav (34px), Footer (img, clamp 72-128px + "Athletic" text), SplitChooser (Logo 34px, luxury gold #B8962C op0.5 / savage white op0.38), about hero watermark (img, clamp 260-520px op0.045), home/about eyebrows (Logo 18-20px in accent color), home CTA (Logo 40px white op0.38).

## Do-Not-Repeat

- [2026-05-20] **Don't implement a torn/jagged SVG divider on the SplitChooser without explicit user approval.** User rejected the SVG crack approach — too gimmicky. The straight gradient line (gold→crimson) is the current divider and the user is fine with it.
- [2026-05-26] **Logo.tsx is now an inline SVG component, not a CSS mask-image approach.** Path 1 uses `fill="currentColor"` (raven body adapts to theme), Path 2 uses `fill="#FF0000"` (eye always red). The old mask approach stripped all colors. Don't revert to mask-image.
- [2026-05-26] **Framer Motion Variants with cubic-bezier ease require the array to be typed as `[number, number, number, number]` in v12+.** TypeScript infers `number[]` which doesn't match `Easing`. Fix: `ease: [0.16, 1, 0.3, 1] as [number, number, number, number]`. Applies to all Variants objects with ease arrays.
- [2026-05-26] **PresentationControls `snap` prop in @react-three/drei — only accepts `boolean` in TypeScript.** The object form `{ mass, tension }` is documented but the TS types may not include it. Use `snap` (boolean true) to avoid TS error.
- [2026-05-26] **SVGLoader for ExtrudeGeometry: scale = 0.00155, position = [-1900*s, 840*s, 0] to center raven using "700 240 2400 1200" crop.** Do NOT divide LOGO_POS_X/Y by scale — those are already in scene units. Position is in parent/scene space, not local SVG space.
- [2026-05-26] **@studio-freight/lenis is deprecated but still works; renamed to `lenis`.** If reinstalling, use `lenis` package. Current install uses `@studio-freight/lenis@1.0.42` which includes TypeScript types in `dist/types/`.

## Key Learnings (2026-06-11 redesign session)

- [2026-06-11] **Production Wix catalog is now EMPTY** — user removed the 15 dropship products (confirmed live: www.corvoathletic.com/shop shows 0). Shop page renders a newsletter-capture empty state; FeaturedProducts on /home renders null. Both light up automatically when the real catalog lands. Local dev shows the same (0 products) — this is correct, not a bug.
- [2026-06-11] **Design-system utilities now live in globals.css**: `.shell` (1440px container + responsive gutters), `.eyebrow` (rajdhani 11px 0.48em accent label), `.tech-label` (rajdhani muted metadata), `.field` (form inputs), global `:focus-visible` outline, themed scrollbar. Use these instead of re-inlining the same style objects.
- [2026-06-11] **Footer is always dark, but page-level CSS vars are light in luxury/light mode.** Components that read `--surface-elevated/--border/--page-fg/--muted/--accent` (e.g. NewsletterForm) must be wrapped in a div that re-scopes those vars to `--footer-*` equivalents (see Footer.tsx newsletter column).
- [2026-06-11] **New interactive components:** ShopGrid (client search/sort), ProductGallery (clickable thumbs + crossfade), InfoAccordion (PDP details), FeaturedProducts (server, null-safe), BackToTop. Product page now has a related-products rail.

## Do-Not-Repeat (2026-06-11)

- [2026-06-11] **Don't run `openwolf designqc` through the Bash tool on Windows.** MSYS path conversion mangles `/route` args into `C:/Program Files/Git/route` → "Cannot navigate to invalid URL". Run it from PowerShell. Also: it only reliably captures the FIRST route per invocation — pass one route at a time, and warm-compile dev routes (Invoke-WebRequest) before capturing.
- [2026-06-11] **designqc's browser has no corvo_aesthetic cookie**, so `/` AND `/home` both screenshot the SplitChooser (proxy redirects /home→/ without cookie). /home content cannot be captured this way.
- [2026-06-11] **Don't link to routes that don't exist.** Footer had /shop/supplements and /shop/apparel — those resolve to /shop/[slug] product lookups and 404. Real routes only: /shop /about /contact /shipping /returns /account.
- [2026-06-11] **Don't ship non-functional UI that looks interactive.** Shop page had filter tabs styled as buttons with cursor:default that did nothing — replaced with genuinely working search+sort. If a control can't work yet, don't render it.

## Decision Log (2026-06-11 remake)

- [2026-06-11] **User found the v2 design "bland, not lively" → full visual remake ordered.** New committed direction: the two aesthetics must be DISTINCT WORLDS, not one layout with two color swaps. Savage = pure-black brutalism (#070708 bg, electric crimson #FF2B3A primary, volt green #C8FF2E secondary, outlined display type, EKG heartbeat lines, rotating reticles, marching hazard stripes, blinking live-dot). Luxury = warm ivory atelier (#F4EFE4 bg, antique gold #9C7C26, Bodoni italic accent words, self-drawing gold flourishes, rising gold dust). The old navy-tinted dark palette (#07090F/#0C0F1B/#1B2038) and #D81829/#B8962C accents are RETIRED — do not reintroduce.
- [2026-06-11] **"Lively" = ambient animated SVG, always-on but subtle.** Library at src/components/svg/: EKGPulse + Reticle + DustField are server-safe (pure CSS keyframes — usable in server components); GoldFlourish is client (framer pathLength whileInView). Pattern for traveling-segment lines: pathLength={1} + strokeDasharray fractions + ekg-run keyframe animating stroke-dashoffset 1→-1.
- [2026-06-11] **Theme-specific ornament rule:** savage gets EKG/reticle/hazard-stripes/volt; luxury gets flourish/dust/italics — never cross them. html.luxury CSS neutralizes .hazard-stripes into hairlines as a safety net, but prefer conditional rendering on isLuxury.
- [2026-06-11] **Screenshot trick for cookie-gated pages:** temporary GET route /api/preview-aesthetic?a=savage|luxury that sets corvo_aesthetic and redirects /home — lets the designqc browser capture both themes. Create, capture, DELETE the route (never ship it).
- [2026-06-11] **Stripe PaymentElement appearance hexes live in src/app/checkout/CheckoutForm.tsx (colorPrimary, input bg/border)** — they are JS strings, not CSS vars, so palette changes must be applied there manually (done for the remake palette).

## Key Learnings (2026-06-12 remake + security)

- [2026-06-12] **Homepage heroes are now 100% typographic/SVG — NO photography.** hero_savage.png and hero_luxury.png are deleted from public/. SavageHero + LuxuryHero are separate components inside src/app/home/page.tsx. ParallaxImage is now unused on the homepage (component still exists for future use). User explicitly rejected the AI-generated hero photos — do not bring photographic heroes back without being asked.
- [2026-06-12] **Checkout trust model:** the PaymentIntent is the source of truth. Order completion verifies (1) PI status succeeded, (2) PI amount === server-repriced cart total, (3) PI metadata.cart_items fingerprint === submitted lines, (4) PI metadata.order_created not already set (replay), then flags the PI as consumed via metadata update. Any future checkout change must preserve all four checks.
- [2026-06-12] **CSP lives in next.config.ts headers()** — script-src needs ''unsafe-eval'' ONLY in dev (Turbopack HMR); prod omits it. Stripe needs js.stripe.com (script+frame), hooks.stripe.com (frame), api.stripe.com + m.stripe.network (connect), *.stripe.com (img). Wix browser SDK needs www.wixapis.com in connect-src; product images need static.wixstatic.com in img-src. If a third-party script breaks, check CSP first.
- [2026-06-12] **CheckoutForm country field is ISO-2** (default NZ, maxLength 2) — server validation slices to 2 chars uppercase; keep the form ISO-2.
- [2026-06-12] **No ESLint config in this project** — `pnpm lint` does not exist; `npx tsc --noEmit` is the static gate.

## Do-Not-Repeat (2026-06-12 ScrollSpine session)

- [2026-06-12] **Wix browser SDK calls edge.wixapis.com, NOT www.wixapis.com.** Any CSP connect-src must use https://*.wixapis.com or the cart silently breaks. The 404 from /ecom/v1/carts/current for fresh visitors is NORMAL (no cart yet) — do not chase it as a bug.
- [2026-06-12] **framer-motion MotionValues in SVG styles cause SSR hydration mismatches.** Any fixed/ambient framer component mounted in layout.tsx must be mount-gated (return null until useEffect fires, then fade in). ScrollSpine does this — follow the same pattern for future ambient layers.
- [2026-06-12] **designqc skips mobile captures when a page produces many desktop sections.** For guaranteed mobile verification, drive puppeteer-core directly from openwolf global install (npm root -g → openwolf/node_modules/puppeteer-core, headless new, viewport 390x844) — also the only way to read console/pageerror output, which designqc does not surface. Console checks caught 2 real bugs screenshots could not.

## Key Learnings (2026-06-12)

- [2026-06-12] **ScrollSpine** (src/components/svg/ScrollSpine.tsx) is the persistent cross-page scroll companion, mounted in layout.tsx (hidden on chooser). Savage = Vital Spine seismograph w/ scroll-velocity-reactive tip (volt flare on fast scroll); luxury = Golden Thread silk curve w/ diamond charm. Slimmer + 55% opacity under 768px; static hairline under prefers-reduced-motion. Savage hero vertical rail sits at right:4rem to clear it.

## Do-Not-Repeat (2026-06-12 cinematic session)

- [2026-06-12] **Headless Chrome (puppeteer headless new) forces prefers-reduced-motion: reduce.** All automated visual checks of framer-motion animations silently exercise the reduced/static fallback unless you call page.emulateMediaFeatures with prefers-reduced-motion: no-preference. This also means useReducedMotion-conditional TREES hydration-mismatch in headless checks (and for real reduce-pref users).
- [2026-06-12] **The hydration-safe pattern for scroll-driven framer components is: dyn = mounted AND !reduced.** Server and first client render must emit identical static styles; attach MotionValue styles and swap reduced trees only after mount. Never return a different JSX tree based on useReducedMotion at SSR/hydration time.
- [2026-06-12] **pnpm build EPERM unlink on .next while the dev server runs** — stop the port-3000 process and delete .next before judging it a real failure (repo lives in OneDrive; sync can hold locks too).

## Key Learnings (2026-06-12 cinematic)

- [2026-06-12] **Pinned scroll scenes** (wrapper 230-260vh + sticky 100svh inner + useScroll target progress) are the site signature: SavageHeroCinematic = the Descent (text divergence, speedlines, crimson rift, blackout), LuxuryHeroCinematic = the Vault (gold gun-barrel iris, espresso dark, Corvo. House of Corvo. title). Both degrade to a static composition for reduced motion.
- [2026-06-12] **HoloRaven** (src/components/hero/HoloRaven.tsx): CSS-3D 7-layer raven hologram with mouse tilt, HUD brackets, scan-sweep, threat readouts — fills the savage hero right column (hidden under lg).
- [2026-06-12] **Section transitions:** SlashReveal (savage diagonal blade wipe) and CurtainReveal (luxury parting panels + gold seam) share interchangeable props incl. panelColor. VelocityWarp wraps main children in layout — safe because ALL fixed UI is body-portaled. template.tsx does an accent-veil scaleY wipe on every route change.

## Do-Not-Repeat (2026-06-12 reduced-motion incident)

- [2026-06-12] **THE OWNER''S WINDOWS MACHINE REPORTS prefers-reduced-motion: reduce.** Any animation gated behind useReducedMotion or a global reduced-motion CSS kill-switch is INVISIBLE TO THE OWNER. By explicit owner decision, the site does NOT honor prefers-reduced-motion — never re-add useReducedMotion gates or the global @media (prefers-reduced-motion) kill block. Hydration mount-gates (dyn = mounted) stay. When the user says "I can''t see the animation," check this FIRST before touching animation code.

## Do-Not-Repeat (2026-06-12 empty-sections incident)

- [2026-06-12] **whileInView clip-path reveals left sections PERMANENTLY BLANK on the user''s machine** (initial clip hides content; the in-view trigger never fired for them). Rule: never gate section VISIBILITY behind an IntersectionObserver trigger. Use ScrubReveal (src/components/motion/ScrubReveal.tsx) — scroll-position-driven via useScroll target offsets, springed, reversible, and pre-mount it renders children fully visible. SlashReveal/CurtainReveal are DELETED — do not recreate trigger-based clip reveals.
- [2026-06-12] **The Next dev-overlay "1 Issue" badge on this project = the benign Wix carts/current 404** (no cart yet for fresh visitor). Confirm via console capture before chasing it.

## Key Learnings (2026-06-12 continuity pass)

- [2026-06-12] **Homepage is one continuous scroll sequence**: pinned hero (Descent/Vault) → ticker → ScrubReveal on sections 3 (collection), 6 (manifesto), 7 (standards), 8 (stats), 9 (newsletter), 10 (CTA), each themed (slash vs curtain) + VelocityWarp shear + ScrollSpine thread. ScrubReveal offsets: ["start 0.96", "start 0.5"], transforms complete by t=0.85-0.9.
- [2026-06-12] **GoldBezel** (src/components/svg/GoldBezel.tsx): luxury counterpart to Reticle — counter-rotating watch-bezel rings (130s/90s), 60 minute ticks, diamond quarter markers. Lives behind LuxuryHeroCinematic content w/ scroll-reactive scale/rotate/fade. `.text-gradient-gold` = shimmer class for gold headline words.

## Key Learnings (2026-06-12 Threshold)

- [2026-06-12] **The Threshold** (SplitChooser) is the permanent front door: proxy.ts no longer redirects / to /home when the aesthetic cookie exists — root ALWAYS shows the chooser; the cookie only controls theming inside. Pick sequence: setChosen -> portal animation (SavagePortal red rift detonation + screen shake / LuxuryPortal espresso circle + gold rim + Welcome to the House.) -> navigate to /home after 1250ms.
- [2026-06-12] **Chooser ambient kit:** GoldBezel + DustField + sheen-sweep + hairline frame (luxury) vs Reticle + scanlines + EmberField + EKGPulse + .glitch-burst headline (savage), separated by RiftSeam (bolt-flicker lightning arcs + ekg-run gold filament). "CHOOSE YOUR DIMENSION" label uses mix-blend-mode: difference to read on both panels.
- [2026-06-12] **De-AI details:** marquee separators are rotated 5px diamonds (not unicode stars); product trust row uses hairline stroke SVG icons. Pattern: replace typographic-dingbat/arrow placeholders with drawn SVG when polishing.

## Decision Log (2026-12-05)

- [2026-12-05] **Front-end first, backend later.** User wants the redesign finished BEFORE choosing/hooking up a backend (Shopify likely, not decided). src/lib/wix.ts no longer throws without NEXT_PUBLIC_WIX_CLIENT_ID; wix-products returns [] when unconfigured. Cart/search/auth/checkout/orders still call Wix and fail gracefully. pnpm lives at %APPDATA%
pm (not on PowerShell PATH) - use `npx pnpm dev`.
- [2026-12-05] **Redesign brief (user answers):** buyer = everyday gym-goers 18-35 in NZ; launch = apparel first (tees/hoodies/shorts, print-on-demand); price = mid (tee ~$60-80, hoodie ~$120-150 NZD); ONE identity, not Savage/Luxury split. Chooser page and dual theming are to be removed. Logo + red eye stay.

## Do-Not-Repeat (2026-12-05)
- Never declare a React component inside another component body (checkout Field remounted inputs and wiped values). Define at module scope.
- SVG textPath textLength is ignored in Chrome; tune letterSpacing to the circumference instead.
- Grid children need min-w-0 or an overflow-x-auto table widens the whole page on phones.
- (2026-12-05) User rejected acid-lime/volt accent ("looks worse") and the raven-as-V wordmark. Keep crimson/black/white; contrast accent is ice teal #38d9cf on dark only.
- (2026-12-05) If Turbopack serves a stale CSS chunk after token edits, make a real content change to globals.css (touch is not enough).
- (2026-12-05) Browser screenshot tool at scale<1 can show a stale mid-animation frame; use scale 1 after waiting. Tailwind v4 uses the CSS translate property, so animating transform on top of translate-* classes double-offsets: use inline/own transforms.
- (2026-12-05) Sizing is NOT a hero element per user; hero has one action only: Shop. Hero attempts 1-5 (plate roundel, range tiles, raven-as-V, volt palette, barbell rack) all rejected as generic/AI-looking; ask what they want instead of guessing again.
- (2026-12-05) Home hero is now a pinned scroll stage (ProductStage). Stage offset must equal real header height (6rem = 96px), not 6.5rem, or a white strip shows. Reduced motion unpins it into stacked cards.
- (2026-12-05) iOS Safari: svh-only sticky sections leave a gap when the URL bar collapses. Use dvh for the pinned element and give its wrapper a matching background; use lvh for scroll-travel height.
- (2026-12-05) Palette system: crimson = act (buy/select), teal (#38d9cf on dark, #0b6b67 on bone) = measurement/fit info, warm bone neutrals (#ece6d9). User felt red/black/white+grey was generic; volt rejected.
