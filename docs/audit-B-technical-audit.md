# Corvo Athletic: Technical Audit (Assessment B) - pre-redesign

Method: Assessment B only (detector + browser measurements + code audit). Read-only on source. Date 2026-12-05. Dev server (Next 16 / Turbopack), so bundle sizes are dev numbers.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | Muted text #5E6068 on #050506 is 3.25:1 across footer and body copy; mobile nav, cart drawer and search have no focus move, trap or (nav, cart) Escape; checkout labels not bound to inputs; no skip link |
| 2 | Performance | 2 | Whole page skewed by VelocityWarp, ~20+ infinite animations, 1.5 MB fabric PNGs, full Wix SDK in every page; but no long tasks and CLS 0.0006 measured (low confidence, see notes) |
| 3 | Theming | 2 | Good token base (636 `var(--` uses) but 91 hex + 113 rgba literals in TSX (SplitChooser 70), 57 `isLuxury` branches, Stripe form is always dark |
| 4 | Responsive Design | 2 | No horizontal overflow at 390/768, but header icons 20-36px, footer links 17px tall, 10-11px functional text |
| 5 | Implementation Integrity | 1 | Fabricated stats, lab-test/CoA claims, supplement copy on an apparel-only launch, shipping page contradicts checkout |
| **Total** | | **9/20** | **Poor (major overhaul of trust/a11y layers; the visual and motion system itself is coherent)** |

## Implementation Integrity Verdict

FAIL on content integrity, PASS on system coherence.
- The code expresses a coherent, product-specific two-theme system (CSS variable tokens, per-theme heroes, spine, chooser). It is not interchangeable boilerplate.
- But the copy asserts things that are not true for a brand-new apparel-only launch (details in P0). The detector's `pulsing-dot`, `gradient-text`, `kicker-above-heading`, `repeating-stripes-gradient` and `italic-serif-display` hits confirm a set of AI-template tells layered on the system.

## Executive Summary

- Score 9/20 (Poor). Issue counts: P0 1, P1 8, P2 9, P3 4.
- Top issues: (1) invented stats and "lab tested / CoA" claims plus supplement positioning on an apparel brand; (2) systemic contrast failure from the `--footer-muted`/`smoke` token and white-on-crimson/gold buttons; (3) overlays (mobile nav, cart, search) are not keyboard-safe; (4) content hidden in server HTML until hydration, plus a full-screen opaque route veil on every navigation; (5) the root URL has no h1, no nav and no crawlable links.
- Next steps: fix claims and policy consistency first (legal/trust), then tokens (contrast), then overlay a11y, then motion/perf budget, then redesign.

## Detector results (Step 2)

Scanned: `impeccable detect --json src` (source tree) exit 2; URL scans at 390x844 and 1440x900 of /, /shop, /about, /contact, /shipping, /returns, /account, /checkout, /home (savage cookie was already set in the browser profile used by the scanner, /home loaded). The CLI has no flag to pass cookies, so a luxury-theme scan was NOT possible with the detector; luxury was measured by hand in the browser instead. Live-server overlay skipped as instructed. `hooks/init/doctor/update` not run.

Source scan (2 findings, both `gradient-text`, warning): `src/app/globals.css:390` (`.text-gradient-blade`) and `:399` (`.text-gradient-gold`). Verified real (background-clip text over linear-gradient). Empty result on TSX does not mean clean: the source scanner reads markup and static CSS only, it cannot see inline-style contrast or runtime layout.

URL scan totals across 18 scans (page x viewport; most hits repeat on every page via header/footer): low-contrast 58, undersized-ui-text 42, kicker-above-heading 16, straggler 11, gradient-text 8, hero-eyebrow-chip 6, numbered-section-labels 4, pulsing-dot 4, repeating-stripes-gradient 4, italic-serif-display 2, overused-font 2.

Verified in context:
- low-contrast: TRUE. Footer/body text `#5e6068` on `#050506` = 3.2:1 (and 14-17 more elements per page); `#ffffff` on `#ff2b3a` = 3.7:1 (every primary CTA); `#ffd9dc` on `#ff2b3a` 2.9:1; luxury `#9c7c26` on `#f4efe4` 3.4:1. Note `#26262c on #070708` 1.0-1.3:1 and `#0d0d0e on #070708` 1.0:1 are the decorative ghost numerals/outline-text "01", "WITHOUT": decorative, low priority (but outlined display words are unreadable as text by design). Placeholder 4.48:1 is a 0.02 miss (P3).
- undersized-ui-text: TRUE (10px: "Top" back-to-top label, "$100" shipping strip, "01/02" labels, table headers "Destination/Delivery Time/Cost" on /shipping, "Corvo Athletic" chooser label). The "$100" free-shipping strip is the key conversion message and it is 10px.
- kicker-above-heading / hero-eyebrow-chip: TRUE, a systemic pattern ("── Get in Touch", "── Delivery", "The Brand", "Cart/Empty" etc.). Design-judgment, not a defect; flagged as AI-tell.
- gradient-text: TRUE (`.text-gradient-gold`, `.text-gradient-blade` used in home headings).
- pulsing-dot: TRUE (`.live-dot` "blink-dot" infinite, SavageHeroCinematic.tsx:141 and SplitChooser.tsx:497). Decorative: it implies "live" status with no live data.
- repeating-stripes-gradient: TRUE (decorative texture on /). italic-serif-display: TRUE (Bodoni Moda italic 94px "Grace Under Pressure", luxury chooser).
- overused-font (Inter 47% of text on /shipping, /returns): TRUE but low value; a function of body copy.
- straggler: TRUE, cosmetic (P3), e.g. "updates." alone on last line in the footer newsletter blurb on mobile.
- False positives: none outright. The `numbered-section-labels` on /account ("01 Sign In", "02 New Here?") is borderline: tiny numbering on two parallel panels, decorative not navigational.

## Detailed Findings

### P0

**[P0] Unsubstantiated and false claims (consumer-trust / NZ Fair Trading Act risk, not legal advice)**
- Location: `src/app/home/page.tsx:62-64` and `:69-71` (stats array: `10K+ Athletes Worldwide`, `5★ Average Rating`, `100% Lab Verified`; luxury: `10K+ Members Worldwide`, `100% Lab Certified`); `home/page.tsx:28,47,148` ("Lab Tested", "Every batch independently verified by third-party laboratories... Full certificates of analysis available on request, without exception"); `src/app/about/page.tsx:12,20-21,36,138` ("Independent third-party labs verify the purity, potency, and composition of every supplement we ship. Full certificate of analysis..."; "Our supplements deliver exactly what the label says"); `src/app/shop/[slug]/page.tsx:259,289` ("Lab-Tested & Independently Verified", "Every product is independently lab-tested"); `src/app/layout.tsx:50,59-60,75,81,94` (description, OG, Twitter and JSON-LD say "lab-tested supplements"; keywords "protein powder", "gym supplements"); `src/components/layout/Footer.tsx:56-57` ("Dark discipline. Proven performance."); `src/app/returns/page.tsx:5,32,40` ("30 days, no questions", "30-Day Guarantee"); `src/components/ui/CategoryGrid.tsx:18` (Supplements/Recovery categories); `src/app/shop/page.tsx:15-16,87`.
- Category: Implementation Integrity
- Impact: A brand that has not launched cannot have 10K+ athletes, a 5-star average, or lab certification on products that do not exist. These are verifiable-looking statistics and testing claims that the Commerce Commission treats as misleading-conduct risks if they cannot be substantiated. The product is apparel-first, yet title/description/schema/search keywords and the product-page trust block sell supplements. Also harms ad approval and credibility the first time a buyer checks.
- WCAG/Standard: Fair Trading Act 1986 (misleading representations; substantiation expectations in Commerce Commission guidance); marked as risk, get advice before launch.
- Recommendation: Delete the stats row or replace with true launch facts (e.g. "NZ designed", real founding year, real product spec). Remove every lab/CoA/supplement string until it is true and documented. Rewrite metadata/OG/JSON-LD to apparel. Decide whether "30 days, no questions" is the actual policy and keep it consistent with CGA rights wording. Replace "Built by Athletes / strength coaches" with named, real people or drop it.
- Suggested command: `/impeccable clarify`

### P1

**[P1] Systemic text contrast failures**
- Location: `globals.css:35` (`--color-smoke #5E6068`), `:69` and `:98` (`--footer-muted #5E6068`); footer text, `.about` body paragraphs (14-16px, "Elite training gear and s..." 12 elements/page); CTA `.btn-glow` white on `--accent #FF2B3A`; luxury white on gold `#C9A961` ("Join the Circle", 2.25:1) and on `#9C7C26` (3.9:1); luxury eyebrow `--color-gold-deep #9C7C26` on parchment 3.4:1; hero small text `rgba(255,255,255,0.4-0.82)` on crimson/gold 1.5-3.2:1.
- Category: Accessibility / Theming
- Impact: Footer links and body copy are hard to read on phones outdoors; primary button labels fail AA in both themes.
- WCAG/Standard: 1.4.3 Contrast (Minimum) AA.
- Recommendation: Raise `--footer-muted`/`smoke` to at least `#8F919C` (about 6.5:1 on #050506); darken CTA red (e.g. `#D31E2C` blade-deep gives 5.1:1 with white) or use dark text on gold; use `#7A5F14`-class gold for text on parchment (~5:1).
- Suggested command: `/impeccable colorize`

**[P1] Touch targets and tiny functional text on mobile**
- Location: Header cart button 20x20 (`CartIcon.tsx`), hamburger 36x31, search 32x32, theme toggle 26x26, logo link 76x38, "Back to top" 71x34 (label 10px), footer links 17px tall (All Products, Account, About, Contact, Shipping, Returns, Instagram, TikTok = 8 links under 24px), Cart "Close cart" 20x20, desktop nav links 18px tall at 768+, `View All →` 91x36.
- Category: Responsive
- Impact: Mis-taps on the cart (the money button) and footer nav; 10 interactive elements are under the WCAG 24px minimum and 16-19 under 44px on every page.
- WCAG/Standard: 2.5.8 Target Size (Minimum) AA (24x24); 2.5.5 AAA/Apple HIG 44px.
- Recommendation: 44x44 hit areas via padding on header icon buttons and footer links; raise 10px labels to 12px+.
- Suggested command: `/impeccable adapt`

**[P1] Overlay keyboard/focus handling (mobile nav, cart drawer, search, size guide, quick view)**
- Location: `MobileNav.tsx:78-96` (role=dialog aria-modal, no Escape handler, no focus move or trap; measured: after opening, `document.activeElement` stayed on the hamburger; Escape did not close); `CartDrawer.tsx:57-75` (no role/aria-modal, no Escape, no focus move; when closed it is only `translateX(100%)` + `aria-hidden`, so its 2 buttons stay tabbable: aria-hidden-focus violation); `SearchModal.tsx:84-100` (has Escape and input autofocus, but the dialog is always mounted at opacity 0 so its input is tabbable when closed; no trap; input has no label, only a placeholder); `SizeGuideModal`, `QuickView` also lack Escape (grep: only SearchModal has an Escape listener).
- Category: Accessibility
- Impact: Keyboard and screen-reader users can tab into invisible controls and cannot dismiss nav/cart with Escape; focus never enters the dialog.
- WCAG/Standard: 2.1.2 No Keyboard Trap (inverse: no containment), 2.4.3 Focus Order, 4.1.2 Name/Role/Value, 1.3.1 (aria-hidden on focusable).
- Recommendation: Use the `inert` attribute on closed drawers/search, move focus in on open and restore on close, add Escape, add `aria-label` to the search input. A small shared `useDialog` hook covers all five.
- Suggested command: `/impeccable harden`

**[P1] Checkout form accessibility and UX gaps**
- Location: `src/app/checkout/CheckoutForm.tsx:52,86` (`<label>` siblings without `htmlFor`, so no input has an accessible name), `:203-239` (no `autoComplete`, so no browser autofill for name/address/email/tel; country is a free-text 2-letter input, `maxLength={2}`, state free text), `:359-396` (Stripe `appearance` hard-codes dark hexes `#131825`, `#16161A`, `#E8ECF4`, `#6B7494`; inside the luxury (light) theme the card form will be a dark block), `actions.ts:34` (`SHIPPING_FLAT_NZD = 0`).
- Category: Accessibility / Implementation Integrity
- Impact: Slower mobile checkout (no autofill; typing "NZ" by hand), screen reader cannot name the fields, theme mismatch on payment step. No guest-vs-account choice is presented (it is effectively guest, which is good), but I found no trust block (returns, secure payment badge, delivery estimate) near the pay button; I could not render the populated checkout (empty catalog), so order-summary layout is unverified.
- WCAG/Standard: 1.3.1, 3.3.2, 1.3.5 Identify Input Purpose AA.
- Recommendation: Bind labels (`htmlFor`/`id`), add `autoComplete` (`email`, `given-name`, `family-name`, `address-line1`, `address-level2`, `postal-code`, `country`, `tel`), country as `<select>` defaulting NZ, theme-aware Stripe appearance from CSS variables, shipping and returns summary beside the pay button.
- Suggested command: `/impeccable harden`

**[P1] Policy pages contradict checkout and legal pages are missing**
- Location: `shipping/page.tsx:10-11` (orders under $100 "Calculated at checkout"); `checkout/actions.ts:34,119,203` (shipping is always $0, so there is no calculation); `shop/[slug]/page.tsx:243,281` (free over $100); `home/page.tsx` 10px "$100" strip; no `/privacy` or `/terms` route exists, yet newsletter (`NewsletterForm.tsx`, in the footer of every page), account creation and checkout collect personal data.
- Category: Implementation Integrity
- Impact: Buyer under $100 is told one thing and charged another (or the brand eats shipping). Missing privacy policy is a Privacy Act 2020 expectation for collecting personal information. Contact page offers only an email address (no form, no business details such as trading name/NZBN, which NZ online traders typically show).
- Recommendation: Decide the real shipping policy and implement it in `actions.ts`; add Privacy, Terms, and a company details block; link privacy under the newsletter field and at checkout.
- Suggested command: `/impeccable clarify`

**[P1] Content is hidden in server HTML until hydration; opaque veil on every navigation**
- Location: `components/motion/FadeIn.tsx:21-24` (`initial={{opacity:0,y}}` rendered into SSR output, revealed by `whileInView`), same for HeroReveal/Stagger; `app/template.tsx:21-35` (a fixed full-viewport `var(--accent)` panel at `z-index:60`, initial `scaleY:1`, server-rendered, removed only when Framer runs).
- Category: Performance / Accessibility / Integrity
- Impact: On a slow phone or if JS fails or hydration is delayed, the visitor sees a solid crimson/gold screen and blank content (LCP also waits for hydration). This is the same failure family as the owner's earlier "scroll sections not showing" incident. `ScrubReveal.tsx:14-15` already does it right (pre-mount renders fully visible) but FadeIn does not. I could not time this on a throttled device. During scroll tests in my browser, all sections revealed (no stuck elements after a full scroll), so it is a resilience risk, not a reproduced failure.
- WCAG/Standard: 2.2.2 / resilience; Core Web Vitals LCP.
- Recommendation: Make hidden initial states client-only (render visible until `mounted`), add a CSS-only fallback (`<noscript>` or animation with timeout), and shorten or remove the whole-screen veil on route change.
- Suggested command: `/impeccable optimize`

**[P1] Root URL has no h1, no navigation and no crawlable links**
- Location: `src/app/page.tsx` + `SplitChooser.tsx`; layout hides Header/Footer when pathname is `/` (`layout.tsx:106-129`). Measured on `/`: h1 count 0 (two h2s: "Grace Under Pressure", "Hunt Without Mercy"), 0 anchors (two `<button>`s only), title "Choose Your Aesthetic", sitemap lists `/` as priority 1.0, `/home` redirects to `/` without a cookie (`proxy.ts:10-12`) while `/home` carries canonical `/home`.
- Category: Accessibility / SEO / Conversion
- Impact: Search engines and link previews see an empty brand page; every first-time paid-social click lands on a theme picker with no way to shop or learn what the brand sells; a user with JS blocked cannot enter. Two required choices before seeing a product add friction for buyers aged 18-35 on phones.
- Recommendation: Give `/` real content (h1, one-line brand statement, product-first link) and treat theme as a preference; make the entry choices `<a href>` links; fix canonical for `/home`.
- Suggested command: `/impeccable shape`

**[P1] Motion architecture is expensive on mid-range phones**
- Location: `layout.tsx:125` `VelocityWarp` wraps all of `<main>` in a `skewY` transform driven by scroll velocity (a transformed ancestor over the whole document: text re-rasterises while skewed, and it changes the containing block for any fixed descendants, the code comment says they are portaled); `SmoothScroll.tsx` (Lenis `touchMultiplier 1.8` plus `html{scroll-behavior:smooth}` in `globals.css:102`) hijacks native touch scroll; `ScrollSpine.tsx` fixed full-height SVG with 2 `useSpring`s on every non-root page; hero sections 230vh/260vh sticky (`SavageHeroCinematic.tsx:91`, `LuxuryHeroCinematic.tsx:60`); 6 `useScroll` hooks, 22 `infinite` animations in TSX + 5 in CSS, 15 blur/backdrop-filter uses (nav/cart/search backdrops at blur 6-8px), 4 fixed/sticky layers, 24 files import framer-motion. Measured /home mobile: 761 DOM nodes (savage), 673 (luxury), 21 (savage) / 67 (luxury) animations running at rest, 0 elements with `will-change`.
- Category: Performance
- Impact: Constant main-thread and compositor work during scroll on the cheapest target devices; Lenis smoothing on touch adds input latency versus native momentum. I could not get a trustworthy frame-time measurement (see Run notes).
- WCAG/Standard: Core Web Vitals INP/CLS; 2.3.3 (see P2 reduced-motion).
- Recommendation: Disable VelocityWarp and Lenis on touch/coarse pointers, cap infinite animations (pause off-screen with IntersectionObserver), drop the page-wide skew, keep one hero scene.
- Suggested command: `/impeccable optimize`

### P2

**[P2] Reduced-motion is deliberately ignored**
- Location: `globals.css:257-260` (comment: kill-switch removed by owner 2026-06-12), only the grain overlay (`:113`) respects it; no `useReducedMotion` anywhere (grep).
- Category: Accessibility
- Impact: Users with vestibular disorders get skew-on-scroll, parallax and a full-screen wipe every navigation, with no way to reduce them. The owner's reason (Windows "animation effects off" showed a static site) is valid; the failure was that all reveals vanished.
- WCAG/Standard: 2.3.3 Animation from Interactions (AAA), best practice per audit method (needs an intentional alternative, not a 0.01ms kill).
- Recommendation: Keep state/hierarchy changes but replace skew, parallax, veil and infinite loops with fades under `prefers-reduced-motion`; also offer an in-site "Reduce motion" toggle that works regardless of OS setting.
- Suggested command: `/impeccable animate`

**[P2] Heavy static assets and global JS**
- Location: `public/fabric_savage.png` 834 KB and `fabric_luxury.png` 676 KB (home section background `home/page.tsx:265`, CSS `backgroundImage`, not `next/image`), `logo-luxury.png` 293 KB, `logo-savage.png` 261 KB (unused in src, grep shows only the `-clean.svg` is referenced); `CartProvider` (in root layout) and `SearchModal` import the whole Wix SDK (`@wix/ecom` cart/checkout/draft-orders/orders, `@wix/stores` products-v3 etc.): 80 separate Wix chunks requested on every page including `/`; 9 woff2 files (~176 KB) from 4 families (Anton, Rajdhani 500/600/700, Inter variable, Bodoni Moda 4 weights x italic); 7 preloaded fonts reported "preloaded but not used" by Chrome on `/` (chooser needs fewer than loaded).
- Category: Performance
- Impact: ~1.5 MB of PNG on the home page for a texture; the cart SDK is paid by visitors who never add to cart.
- Recommendation: Convert the fabric textures to ~40 KB AVIF/WebP or tiled SVG; lazy-import Wix modules on first cart interaction; trim to 2 fonts (display + body), 2-3 weights.
- Suggested command: `/impeccable optimize`

**[P2] Token bypass and duplicated theme branching**
- Location: 91 six-digit hex + 113 `rgba(` literals in TSX (SplitChooser.tsx 70, LuxuryHeroCinematic 18, CheckoutForm 17, ScrollSpine 14, home/page 13, SavageHeroCinematic 12, CategoryGrid 7, ProductCard 6); plus 82 hex and 35 rgba in `globals.css` (partly the token definitions); 646 inline `style={{` objects versus Tailwind; 57 `isLuxury` references (39 ternaries): `home/page.tsx` 32, `about` 11, `shop/page` 8, `FeaturedProducts` 6; legacy tokens kept "for backward compat" (`--color-onyx/graphite/ash/linen/charcoal`, `globals.css:30-35`).
- Category: Theming
- Impact: Every copy/layout change must be made twice and tested twice; hero colors cannot be restyled from tokens; inline styles cannot respond to hover/focus via CSS (several components use JS `onMouseEnter` to set border colors).
- Recommendation: Per-theme content from one data object; move colors to tokens (`--accent-glow`, `--on-accent`); reduce to one theme or keep two with content parity.
- Suggested command: `/impeccable document`

**[P2] Dead code and unused dependencies**
- Location: `package.json`: `postprocessing`, `react-google-recaptcha`, `@types/react-google-recaptcha`, `tailwind-merge`, `lucide-react`, `jimp`, `potrace` have zero imports in `src` (grep). `next-themes` is only imported by `providers/ThemeProvider.tsx`, which nothing imports. `clsx` only via `lib/cn.ts` (fine). Dead components with no importers: `components/motion/ParallaxImage.tsx`, `RevealImage.tsx`, `RevealText.tsx`, `components/ui/TiltCard.tsx`, `providers/ThemeProvider.tsx`, `lib/wix-browser.ts`. `Container`/`Section`/`QuickView` are used (checkout, product page, ProductCard), so not dead. The `/api/preview-aesthetic` route no longer exists (`src/app/api` has only `auth/*` and `set-aesthetic`); `set-aesthetic` is validated against two values and is fine. Stray root files: `claude_*_instructions.md`, `PRODUCT-RESEARCH.txt`, `SVG/`.
- Category: Implementation Integrity / Performance
- Impact: Install size and supply-chain surface (7 removable packages); confusion for the redesign.
- Recommendation: `pnpm remove` the 8 packages; delete the 6 dead files.
- Suggested command: `/impeccable distill`

**[P2] Product page, /shop empty state and catalog-dependent paths not renderable**
- Location: `src/app/shop/[slug]/page.tsx` (350 lines), `ProductCard`, `ProductGallery`, `StickyAddToCart`, `RestockNotify`, `SizeGuideModal` could not be rendered (empty catalog). Code-level: JSON-LD Product with offers and availability present (`:70-90`), canonical per product set (`:31`), breadcrumb present, `notFound()` handled; `aggregateRating` absent (good, no fake rating). Product images use `next/image` with `sizes`; gallery thumbs `alt=""` (acceptable, buttons have `aria-label`). `/shop` empty state: "The first drop is coming." with h1 "All Products".
- Category: Implementation Integrity (unverified)
- Impact: Cannot confirm PDP layout at 390px, size selection, variant errors, sticky ATC overlap with the bottom safe area, or stock states.
- Recommendation: Load 3 test products before the redesign sign-off and re-run this audit on `/shop` and `/shop/[slug]`.
- Suggested command: `/impeccable audit` (rerun)

**[P2] SEO basics partially wrong**
- Location: `layout.tsx:67` sets `alternates.canonical: siteUrl` globally (pages that do not override it, such as any page lacking its own `alternates`, canonicalise to the home URL; measured canonical for /shop, /about, /contact, /account, /home was correct, so per-page overrides exist); title says "Choose Your Aesthetic" on `/`; `robots.ts` disallows `/account`, `/thank-you`, `/api/` but not `/checkout`; sitemap lists only `/`, `/shop`, `/about` plus products (no `/shipping`, `/returns`, `/contact`); JSON-LD is only `Organization` with empty `sameAs` (socials known: Instagram, TikTok); no `WebSite`/search schema; `/home` canonical `/home` but it redirects to `/` for new visitors; the root document has a single `<h1>` on every inner page (good), 0 on `/`.
- Category: Implementation Integrity
- Recommendation: Fill `sameAs`, add pages to sitemap, disallow `/checkout`, add an h1 on `/`.
- Suggested command: `/impeccable polish`

**[P2] Missing landmarks/semantics**
- Location: no skip link on any page; Header renders two `<header>` elements (one is the cart drawer's `<header>` inside `<aside>`, which has no role/label); footer headings jump `h2 -> h4` on every page ("Shop", "Company", "Support", "Follow", "The Inner Circle" are h4); cart drawer "Cart" h2 is in the DOM on every page even when closed; `/` has no nav or footer; 4 inline SVGs per page lack `aria-hidden`/title (minor); a logo link with no text (relies on SVG `aria-label`, fine).
- Category: Accessibility
- WCAG/Standard: 2.4.1 Bypass Blocks, 1.3.1, 2.4.6.
- Recommendation: Add skip link, make footer headings h2/h3, give the cart `aside` `role="dialog" aria-modal="true" aria-label="Cart"`.
- Suggested command: `/impeccable harden`

**[P2] Security headers and secrets (high level)**
- Location: `next.config.ts`: CSP is present with `'unsafe-inline'` for scripts and styles (acceptable for Next without nonce); `font-src 'self' data:` works because `next/font` self-hosts (no Google CDN calls were seen in network, only `/_next/static/media/*.woff2`). `.env*` is git-ignored; only `.env.example` is tracked and holds placeholders (checked with values redacted). `rewrites` proxies `/_api/*` to a personal Wix site (`dishanbulugoda.wixsite.com/my-site`), a leftover that exposes that domain and should be removed if unused. A "failed to load resource: 400" error appears on every page load in the console (source not identified; cart/Wix call is the likely cause with no `NEXT_PUBLIC_WIX_CLIENT_ID`).
- Category: Implementation Integrity
- Recommendation: Remove the unused rewrite; fix the 400 once the Wix client ID is configured.
- Suggested command: `/impeccable harden`

**[P2] Detector-flagged AI-template tells**
- Location: kicker/eyebrow labels above headings on 16 page-instances (home, about, shop, account, checkout, shipping, returns, contact), `.text-gradient-blade/gold` (`globals.css:387-399`), `.live-dot` pulse, `repeating-linear-gradient` stripes, numbered "01/02" labels, italic Bodoni display.
- Category: Implementation Integrity
- Impact: The look reads as generated-template; weakens brand specificity.
- Suggested command: `/impeccable distill`

### P3

- **[P3] Placeholder contrast 4.48:1** (`#7c7c7a` on `#121212`) in newsletter/search inputs. Raise to `#8a8a88`. `/impeccable colorize`.
- **[P3] Stragglers** (one-word last lines) on about/contact/returns/footer; add `text-wrap: pretty`. `/impeccable typeset`.
- **[P3] 28 KB inline Logo SVG** (`Logo.tsx`, 28.5 KB of path data) duplicated in header and mobile nav markup and again as `/logo-savage-clean.svg` (28 KB) in footer/about/hero; `<img>` logo has no `loading` or dimensions problem but is double-delivered. Consolidate.
- **[P3] Inputs rely on `outline: none` plus border-color change** (`NewsletterForm`, `SearchModal`, `CheckoutForm`, `AuthForm`, `RestockNotify`). Global `:focus-visible` (2px accent) exists in `globals.css:360`, but these inline `outline:none` styles override it; border-only focus on dark surfaces is weak (1.4.11).

## Patterns and Systemic Issues

- Content truth and substantiation: the same lab-test/stats claims are repeated in 8+ files and in metadata, so a single content source is needed.
- Two-theme duplication drives cost: 57 `isLuxury` branches and 70 hex/rgba values in the chooser alone.
- Overlays are all hand-rolled (5 different modal implementations, one has Escape), so a11y fixes should be one shared primitive.
- Tiny text everywhere: 26-40 text nodes under 12px per page and 7-16 at 10px or below.
- Hidden-until-JS rendering (FadeIn, Template veil) is a recurring resilience risk.
- Inline `style` objects (646) mean hover/focus/media states are implemented in JS, which is why touch targets and focus rings are inconsistent.

## Positive Findings

- Zero horizontal overflow at 390 and 768 on every page checked; viewport meta correct; `lang="en"` set.
- Every page has exactly one h1 except `/`; single `<main>`; no images missing `alt` (0 of 8 on home); decorative images have `alt=""`.
- Global `:focus-visible` outline exists; `AuthForm` has proper `htmlFor` labels and `autoComplete` values.
- Real metadata per page, canonical per page, sitemap and robots exist, product JSON-LD without a fake rating, `en_NZ` locale.
- Solid CSP/security headers; `.env` ignored; no secrets in repo; `set-aesthetic` input-validated.
- `next/image` with `sizes` for product media, `next/font` self-hosted with `display: swap`, no `will-change` abuse, no observed long tasks, CLS 0.0006 on /home.
- `ScrubReveal` is written resilient (visible before mount); film grain is disabled on mobile and reduced-motion; free-shipping threshold is communicated in several places.
- Token system (CSS variables) is real: 636 `var(--...)` uses.

## Recommended Actions (priority order)

1. **[P0] `/impeccable clarify`**: remove or replace fabricated stats, lab/CoA claims and supplement copy (home, about, PDP, layout metadata, footer, categories); settle the real returns wording.
2. **[P1] `/impeccable clarify`**: align shipping policy with checkout logic; add Privacy, Terms, company details; link privacy at newsletter and checkout.
3. **[P1] `/impeccable colorize`**: fix muted/footer token, CTA contrast in both themes, gold-on-parchment text.
4. **[P1] `/impeccable adapt`**: 44px hit areas for header icons and footer links; raise 10-11px functional text to 12px+.
5. **[P1] `/impeccable harden`**: shared dialog primitive (inert when closed, focus in/restore, Escape, labelled search input), checkout labels and autocomplete, theme-aware Stripe appearance, skip link, footer heading levels.
6. **[P1] `/impeccable optimize`**: visible-by-default SSR (FadeIn, template veil), drop VelocityWarp and Lenis on touch, cap infinite animations, compress fabric PNGs, lazy-load Wix SDK, trim fonts.
7. **[P1] `/impeccable shape`**: give `/` real content, an h1 and real links; make theme a preference not a gate.
8. **[P2] `/impeccable animate`**: intentional reduced-motion alternative plus in-site motion toggle.
9. **[P2] `/impeccable distill`**: remove 8 unused packages, 6 dead files, kicker/gradient-text/pulse AI tells, the `/_api` rewrite.
10. **[P2] `/impeccable document`**: consolidate tokens and per-theme content into one source.
11. Final: **`/impeccable polish`** (SEO sitemap/robots/sameAs, stragglers, placeholder contrast, focus outlines on inputs).

> Re-run `/impeccable audit` after fixes, and again with 3 test products loaded so the PDP and checkout can be rendered.

---

## Appendix: Measurements

Browser: Browser pane tab-2 (own tab), dev server, cookie `corvo_aesthetic=savage` unless noted.

Horizontal overflow (`scrollWidth > innerWidth`): 390px /, /shop, /home (savage + luxury), /about, /contact, /account: none (scrollWidth 390). 768px /home: scrollWidth 758 vs 768, none. /shipping, /returns, /checkout at 390: not measured individually (detector scans only; no overflow reported but the detector does not test overflow). 1440px: not measured with JS (resize applied, no per-page script run).

Interactive targets (visible at 390px): /shop 22 targets, 16 under 44px, 10 under 24px; /home 32 targets, 19 under 44, 10 under 24; /about 22/16/10; /contact 23/16/10; /account 22/18/10; / (chooser) 4 targets, 1 under 44 (Close cart 20x20; the two chooser buttons are large). At 768 on /home: 20 under 44, 14 under 24 (desktop nav links 38x18, 46x18, 64x18). Sizes: cart button 20x20, hamburger 36x31, search 32x32, theme toggle 26x26, logo link 76x38, Back to top 71x34, ESC (search) 30x32, footer links 39-80 x 17.

Contrast (computed, savage unless noted):
- `#5E6068` on `#050506` = 3.25:1 at 10px bold uppercase ("Est. New Zealand"), 11px (©), 13px, 14px (12 nodes), 16px body on /about.
- `#FFFFFF` on `#FF2B3A` = 3.71:1 (buttons, 14-16px); `rgba(255,255,255,.82)` on crimson 2.86:1 (ticker, 11px bold, 16 nodes); `.55` 1.91:1; `.4` 1.54:1.
- Luxury: gold-deep `#9C7C26` on `#F4EFE4` 3.44:1 (11-13px eyebrows); on `#FBF8F0` 3.72:1; white on `#9C7C26` 3.94:1; white on `#C9A961` 2.25:1; `rgba(255,255,255,.4)` on gold 1.85:1; `.55` 2.28:1; `.82` on gold-deep 3.21:1.
- Ghost numerals/outline text (transparent fill): 1.0-1.43:1 (decorative).
- Passing: `--muted #8F919C` text on `#070708` (about 6.5:1 computed, not in failure lists); body `#F2F1EC` on `#070708`.
- Font-size distribution of text nodes, /home 390px: 16 at <=10px, 40 at 10-12px, 3 at 12-14px, 65 at 14px+. /shop: 8 at <=10px, 26 at <12px.

Headings: / h1 0 (h2, h2). /home h1 1 (HUNT WITHOUT MERCY.), then h2 x5, h3 x3, footer h4 x5. /shop h1 1 (All Products), /about 1, /contact 1, /account 1 (+h2 Sign In, New Here?). All inner pages jump h2/h1 to h4 in the footer. Landmarks: main 1 on all pages; header count 2 (includes the cart drawer's `<header>`); nav 1 (0 on `/`); footer 1-2 (/home reported 2); no skip link anywhere.

Images: /home 8 `<img>` (6 `alt=""`, rest labelled; logo `alt="Corvo Athletic"`); 0 without an alt attribute; `loading` not lazy on logo images; no `next/image` on /home (products are empty). Logo `/logo-savage-clean.svg` natural 300px at 150px display (fine). SVGs without aria-hidden/title: 4 per page.

Inputs without accessible label (programmatic): newsletter email (every page, placeholder only), search input (placeholder only), checkout fields (labels not bound, from code); AuthForm labelled.

Overlays (code + DOM): mobile nav opened; focus stayed on the trigger, `aria-modal` set, body scroll locked (`overflow:hidden`), Escape did not close it; cart drawer closed state `aria-hidden="true"` with 2 focusable buttons inside (left=390px offscreen); search dialog always in DOM (opacity 0 when closed).

Network (dev, /home, 390 reload): 46 resources in Performance API (359 entries in the tool log across page loads); JS decoded 10.4 MB (dev; includes React DevTools, HMR, Turbopack, unminified Wix SDK; not representative of production: a production `next build` size run was not done, I did not run builds); 32 script requests; 80 requests matching "wix" in the log (Wix SDK chunks: ecom cart/checkout/draft-orders/orders/current-cart, stores products and products-v3, info-sections); fonts: 9 woff2 files, 9-47 KB each, ~176 KB decoded total (Anton, Rajdhani x3, Inter, Bodoni Moda x4 incl. italic); biggest chunks: `node_modules` bundle 2.3 MB, react-dom 1.0 MB, next client 771 KB, Wix products-v3 742 KB, next-devtools 729 KB, motion-dom 696 KB, framer-motion 390 KB, Wix draft-orders 379 KB. HTML document 271 KB decoded (dev). Public assets: fabric_savage.png 834 KB, fabric_luxury.png 676 KB, logo-luxury.png 293 KB, logo-savage.png 261 KB, logo-savage-clean.svg 28 KB, logo-text-only.svg 23 KB, lightning.svg 69 KB; public total 2.2 MB. TTFB 98 ms, DCL 119 ms, load 188 ms (local dev, not representative).

Console: `[error] Failed to load resource: ... status 400` on every page load; `[warn] The resource ...woff2 was preloaded but not used within a few seconds` x7 (on `/`); `[warn] Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute'` (Framer `useScroll` target); React DevTools and HMR info only.

Runtime signals (/home, 390x844, savage): DOM 761 nodes (luxury 673; shop 309; chooser 303; contact 265); `will-change` elements 0; fixed/sticky visible layers 4 (header, sticky hero, cart aside, backdrop; luxury also `.scroll-spine`); animations running at rest: savage 21 (30 total), luxury 67; CLS during full programmatic scroll 0.0006 (sum, no recent input); long tasks 0; full scroll height 8,454 px of document at 390 wide; after a stepped scroll to the bottom, no element remained at opacity 0 (so reveals did fire in this browser). rAF frame gaps median 34 ms, p95 36 ms in this tab (about 30 fps) but the pane was hidden/backgrounded (rAF throttled, document `hasFocus` false), so frame timing and LCP are NOT valid.

Theme/cookie: `/` stays on chooser even with a cookie (by design); `/home` requires the cookie (`proxy.ts`).

## Run notes

Ran: `impeccable detect --json src`; `impeccable detect --json --viewport 390x844` and `1440x900` for /, /shop, /about, /contact, /shipping, /returns, /account, /checkout, /home (18 URL scans, outputs saved to the scratchpad); browser measurements via own tab (tab-2) at 390x844, 768x1024 and a 1440x900 resize (reset to desktop at the end); Grep/Read/Bash greps over `src`, `package.json`, `next.config.ts`, `.gitignore`, `.env.example` (values redacted).

Could not / did not:
- Detector URL scans cannot send the cookie, so luxury theme was scanned only by hand-computed contrast, not by the detector. Detector scan for /home worked only because the scanner browser already held `savage`.
- The Browser pane was hidden, so animations/rAF were throttled and tab was not focused: no valid LCP, INP, frame-time or scroll-jank numbers; the longtask and layout-shift numbers (0 and 0.0006) are low-confidence. No focus-ring screenshot could be taken; focus visibility was verified from CSS (`:focus-visible` at `globals.css:360`) and the `outline:none` overrides in code, not visually. A real Tab-key traversal was not done: keyboard behaviour of nav/cart/search was tested by DOM state and code reading (focus location, `aria-hidden`, event handlers) with synthetic Escape events.
- Could not render /shop/[slug], product cards, quick view, size guide, sticky add-to-cart, restock notify, a populated cart or populated checkout (empty catalog, no Wix settings). Those were audited in code only. Did not log in, submit forms or enter payment data. /shipping, /returns, /checkout were measured by detector and code, not per-page JS overflow/target scripts. 1440px JS measurements were not run.
- Did not run `next build`, so production bundle sizes are unknown; all weights above are dev. Live-server overlay skipped. No project source file was edited.

Skills used: impeccable (audit and critique method), none else
