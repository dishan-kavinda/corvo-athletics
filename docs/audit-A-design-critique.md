# Assessment A: Design critique, Corvo Athletic

Scope: design director review of the live site (localhost:3000) plus source for the product page. No PRODUCT.md. Persuade-mode shop; browse/size/buy tasks also judged.

## Design specificity verdict

Category-interchangeable on message, authored on mood. The visual execution is strong and clearly built by someone with taste: the savage theme (condensed grotesk, red/black, outlined "WITHOUT", HUD-frame logo), the luxury theme (Bodoni-style serif, gold, cream). The words and structure, though, belong to a different business. Evidence:

- The copy describes a supplements company, not a tee/hoodie/shorts brand. Home category tiles are TRAINING / SUPPLEMENTS ("ELITE NUTRITION") / RECOVERY / LIFESTYLE. About says "Cold-pressed isolates", "every supplement we ship", "Independent third-party labs verify the purity, potency". Footer: "Elite training gear and supplements engineered for those who refuse to be average". Shop intro: "Training gear, supplements, and recovery".
- Swap the logo and the hero line "Elite training gear for those who thrive where others fold. No shortcuts. Zero compromise." fits any gym brand on earth. "HUNT WITHOUT MERCY", "THE RAVEN NEVER RESTS. NEITHER DO WE.", "NO COMPROMISE" repeated in 6+ places (hero, 2 marquees, stat, value card, About H1, quote) is the genre default.
- The raven is the one truly ownable asset, and it is used well (3D logo hero, small mark in nav). Nothing else (fabric, fit, NZ, a person, a product) is specific.
- Luxury theme says "MEMBERS ONLY", "House of Corvo", "Artisan Craft", "Made to Endure", "master" for a 18-35 NZ gym-goer who is buying a $70 tee. That is a heritage-fashion voice with no heritage behind it.

Net: the design is authored; the brand story is not. It is about "Corvo" the aesthetic, not about what the buyer gets.

## Design Health Score

| # | Heuristic | Score | Key issue |
|---|-----------|-------|-----------|
| 1 | Visibility of system status | 2 | Cart drawer, search "Loading..." and empty states exist. But a full-screen red (savage) / gold (luxury) curtain covers the page on each hard load for roughly 2s, shipping threshold has no progress, and the page-text "LOADING…" is the checkout's first state. |
| 2 | Match with real world | 1 | Supplements/"lab tested"/"arena"/"specimen // threat: maximum"/"members only" language is alien to someone buying a tee. "Corvus-01 tracking" HUD is theatre, not information. |
| 3 | User control and freedom | 2 | Forced fork at `/` (two halves, no "just show me the shop"). Escape did not close the cart drawer in my test (CartDrawer has no key handler in source; only the X works). Theme swatch in the header has no label. Back to chooser is not obvious. |
| 4 | Consistency and standards | 2 | Two themes share structure but disagree on voice and claims; "Account" text on desktop becomes an unlabeled swatch/icon cluster on mobile. Standard patterns (breadcrumb, search, cart) are otherwise right. |
| 5 | Error prevention | 1 | PDP has no size or colour selector: `AddToCartButton` receives only a silently chosen `defaultVariantId` (first in-stock variant). On apparel that means people can buy the wrong size without being asked. |
| 6 | Recognition over recall | 2 | Header nav is Shop / About / Contact only; returns, shipping, size guide live in the footer or buried. No categories in the nav. Mobile nav is clean with search on top. |
| 7 | Flexibility and efficiency | 2 | Search modal, wishlist, sticky add-to-cart exist in code. No filters/sort (nothing to filter yet), no visible express pay, no quick size add from cards. Judged, not n/a: it is a shop. |
| 8 | Aesthetic and minimalist | 1 | 3D hero, rays, black-hole ring on scroll, HUD frame, three marquee tickers, lightning scroll line, noise, curtains, pinned scenes. Everything competes; the one job (what is sold, for whom, how much) is not on the screen. |
| 9 | Error recovery | 2 | Stripe PaymentElement supplies messages; app-level fallbacks are generic ("Payment failed.", "Payment details invalid."). Could not exercise live. |
| 10 | Help and documentation | 2 | Shipping, Returns, Contact, Size Guide modal all exist and are clear. But Size Guide is a 10px link squeezed next to the "Free shipping" line, there is no FAQ, no fabric/fit info, and Contact is one email repeated twice with no form or phone. |

**Total: 17/40. Band: Poor.** Craft is high, but task support, message and trust are low.

## Cognitive load

Checklist failures (6 of 8 = high, critical):

- Single focus: fail. Hero competes with HUD frame, rays, tickers, a scroll hint.
- Chunking: pass in most sections.
- Grouping: pass.
- Visual hierarchy: fail on home (ten full-bleed sections, all shouting at the same volume, stats block and quote and CTA all bold).
- One thing at a time: fail. Home asks you to pick a theme, then watch an intro curtain, then scroll through pinned scenes.
- Minimal choices: pass in nav, fail at the chooser (decision with no information).
- Working memory: fail. The chooser asks for a taste decision before the buyer knows what is sold, and nothing says the two themes sell the same clothes.
- Progressive disclosure: fail. Policy info is hidden in the footer; marketing is not.

Decision points with more than 4 options: none in nav (3 items + 3 icons). Home first screen has 2 CTAs + nav 3 + 3 icons + banner = 9 click targets. Footer has ~10 links plus a newsletter. The "Account" area is 2 choices. Not a wall of options, but there is no product choice at all, which is the real problem.

## Emotional journey (peak-end)

1. `/` chooser: intrigue and a bit of delight. Two dramatic halves, headline voice. Peak. But zero information (no product, no price, no NZ, no "clothing").
2. Red or gold curtain wipe, then `/home`: spectacle. Reads as a game or film site. Savage hero: strong. Pleasant for 10 seconds.
3. Scroll: pinned scenes and reveals are the mid-point. Category tiles are empty dark boxes (no image, no model, no garment) on both desktop and mobile: valley. "THE CORVO STANDARD / LAB TESTED" and "10K+ ATHLETES / 5★ / 100% LAB VERIFIED / 0 COMPROMISES" read as invented, then trust drops (valley, the deepest).
4. `/shop`: "THE FIRST DROP IS COMING." A dead end for someone who came to shop. It is well done (waitlist, brand mark), but it is the destination of every "Enter the collection" CTA.
5. Checkout (empty): "CART EMPTY". Flat. End state is a dead end, with no email capture reassurance.
Peak is the chooser; end is an empty shop. The user ends the visit with nothing to buy and no reason to come back beyond giving an email.

## First-impression test (5 seconds)

- What is sold? Not answered. Savage: "Elite training gear". Luxury: "performance wear". Never "tees, hoodies, shorts". Mobile first screen: wordmark, "HUNT WITHOUT MERCY", a sentence, two CTAs. No garment.
- For whom? "Those who thrive where others fold". Not "gym-goers", not "NZ". NZ appears only in a banner ("Free NZ shipping on orders over $100") and "EST. NEW ZEALAND" deep in a quote.
- Price? Not on first screen; no product exists. Only "$100" in the shipping banner.
- Why trust? Nothing on the first screen. Later, the trust claims are the ones that look invented.
- Chooser first: the very first screen of the site is a theme picker, so neither desktop nor mobile gives any of the four answers before an interaction. Home's first screen does not answer them either, on mobile or desktop.

## What is working

1. The raven mark and logo-as-hero on the savage theme: the 3D/glow logo in a HUD frame is memorable and ownable, and the nav lockup is crisp at 390px.
2. Craft and type: both themes are executed with real discipline. The savage headline (HUNT / outlined WITHOUT / red MERCY.) and the luxury serif italic gold are strong and legible at both sizes; mobile hero text scales properly.
3. The policy pages and empty state are better than the home: Returns (30 days, three plain steps), Shipping (a clear table with rural line), the Contact page (one-business-day promise), and the "First drop is coming" waitlist with a clear email field and button are honest, calm, and clear. Mobile nav is simple and has search first.

## Priority issues

### 1. [P0] Copy describes supplements; the product is apparel
- What: Home category tiles (SUPPLEMENTS "Elite nutrition", RECOVERY), About ("Cold-pressed isolates", "every supplement we ship"), footer, shop intro and the "LAB TESTED" value prop all describe a supplement brand.
- Why it matters: A buyer expects a tee; sees protein. Confusion at the first scroll, and anything on a clothing page about lab purity looks copy-pasted. It also makes the legal exposure real (health/purity claims for a product that doesn't exist).
- Fix: Rewrite every line to apparel: categories Tees / Hoodies / Shorts (/ New drop). Replace "Lab tested" with fabric, fit, print and wash truths.
- Command: `/impeccable clarify` then `/impeccable shape`.

### 2. [P0] PDP has no size or colour selection
- What: `src/app/shop/[slug]/page.tsx` passes a silent `defaultVariantId` (first in-stock variant) to `AddToCartButton`. There is no size picker, no colour swatch, no stock-per-size.
- Why it matters: On apparel this is the single most important control. Buyers will either bounce or receive the wrong size, which means returns on a print-on-demand item you can't resell.
- Fix: Add a size/colour selector above Add to Cart, make the button disabled until a size is chosen ("Select a size"), show per-size stock, and surface the size guide right next to the selector.
- Command: `/impeccable craft` (PDP).

### 3. [P0/P1] Invented-looking trust claims
- What: "10K+ ATHLETES WORLDWIDE" ("10K+ MEMBERS" in luxury), "5★ AVERAGE RATING", "100% LAB VERIFIED/CERTIFIED", "0 COMPROMISES MADE", "Lab-Tested & Independently Verified" on the PDP trust row, "Full certificate of analysis available on request".
- Why it matters: Brand new, no products, no reviews. A visitor who can't verify any of it assumes all of it is invented; a 5-star rating with no review page is a red flag, and false claims can breach NZ Fair Trading law. The strongest trust asset (real, small, honest facts) is unused.
- Fix: Delete the stats band. Replace with verifiable facts: designed in NZ, fabric weight/composition, print method, 30-day returns, real contact. Later add real reviews and photos.
- Command: `/impeccable clarify`.

### 4. [P1] Home doesn't say what is sold, to whom, for how much, and no product imagery exists
- What: Hero has the logo, slogan and two CTAs. The four category tiles are empty dark rectangles (no image). No garment, no model, no price, no "NZ$".
- Why it matters: The 5-second test fails on mobile and desktop; the whole page is atmosphere.
- Fix: Put a real garment (or a clear mockup of the first tee/hoodie) and a plain line in the first screen: "Gym tees, hoodies and shorts. Made for NZ lifters. From NZ$60." Put real or mockup imagery in category tiles.
- Command: `/impeccable layout` and `/impeccable shape`.

### 5. [P1] The chooser gate delays and splits the brand
- What: `/` is a full-screen "Choose your dimension" fork (savage vs luxury). `/home` redirects back to `/` without the cookie. No product, no explanation.
- Why it matters: A stranger on a phone must make an aesthetic choice before learning what is sold; it doubles the content to maintain and dilutes the brand (two brands, two voices, two claims). Choosing one theme as the brand is the owner's job, not the shopper's. Search engines and ad landings hit a picker.
- Fix: Decide one theme (for the target buyer, the savage direction is the closer fit, with a calmer type scale), make `/` the home, drop the chooser (or hide the other behind a footer toggle).
- Command: `/impeccable distill`.

### 6. [P1] The shop is empty and every CTA leads there
- What: "ENTER THE COLLECTION", "SHOP ALL", "SHOP THE COLLECTION", "SHOP THE RANGE" all go to `/shop` = "THE FIRST DROP IS COMING." The giant "ALL PRODUCTS / The full arsenal" header sits above the empty state; the waitlist is below the fold on desktop (needs a scroll) and under a marquee on mobile.
- Why it matters: The visitor's main CTA delivers nothing. The waitlist is the only conversion available, so it should be the home page's lead action, with an incentive and a date.
- Fix: Until there are products, relabel CTAs ("Get first access"), put the email capture on the first screen with a reason (launch date, 10% off, drop size), and remove "full arsenal" copy.
- Command: `/impeccable clarify`.

### 7. [P1] Motion and spectacle overload; blank-looking scenes
- What: Curtain wipe on each page load (red on savage, gold on luxury, about 2s of nothing), pinned hero that dissolves into rays and a black-hole ring, three marquee strips, a scroll "lightning" line on the right edge, noise/vignettes, parallax. In my captures, home at 1200px mobile is a near-empty red vignette; the luxury "Corvo. House of Corvo. MEMBERS ONLY" scene is a full dark screen with a wordmark; category cards appear blank until revealed. The page is 8,700px tall on desktop, 9,350px on mobile. Only 4 `prefers-reduced-motion` hits across the source.
- Why it matters: Jess on a bus pays in battery and time. Every section that isn't selling costs attention; blank scenes read as broken.
- Fix: Cut the page-load curtain to under 300ms or remove it, remove the second marquee and the pinned filler scenes, keep one hero moment. Honour reduced motion globally.
- Command: `/impeccable quieter` and `/remove-animations`.

### 8. [P2] Header/nav doesn't support shopping
- What: Header = Shop / About / Contact + search + unlabeled swatch + cart. No category links, no shipping/returns links; the mobile nav omits cart count and policy links (cart sits in the header, fine). Free-shipping banner has no threshold progress. The red/olive swatch is unlabeled.
- Why: Returns, size guide and delivery are the questions a first-time buyer has; they are in the footer only.
- Fix: Nav: Shop (Tees / Hoodies / Shorts), Size guide, About. Label the swatch or remove it (see issue 5). Link Shipping & Returns from the banner.
- Command: `/impeccable layout`.

### 9. [P2] Size guide and delivery info hidden or weak on the PDP
- What: Size Guide is a 10px link beside "Free Shipping on Orders Over $100" (the first of three trust-row items), not near the selector. The table is a single generic chart (XS to 2XL chest/waist/hips/inseam) for every product. No fabric, fit ("oversized/regular"), model height, or care. Accordion says "dispatched within 1-2 business days" (also in Shipping).
- Why: Mike wants fit and fabric; print-on-demand rarely dispatches in 1-2 days, so that promise is risky.
- Fix: Per-product fit notes, fabric weight and composition, model stats and size, honest production + dispatch time (e.g. "Made to order, ships in 3-6 days"). Move Size Guide beside the size picker.
- Command: `/impeccable clarify`.

### 10. [P2] Missing e-commerce essentials
- What: No reviews or ratings, no payment/express-pay icons (only Stripe's PaymentElement at checkout, not visible until after the cart), no NZ payment cues (Afterpay/Zip, POLi, Apple Pay), no "secure" cue, no FAQ, contact is a single email repeated for "Support" and "Partnerships" with no form or phone, no physical or legal entity (NZBN), no instagram feed/user content. Account page is "Sign in / Create account" with "Secured by Wix identity", an internal vendor name that means nothing to a buyer.
- Why: Mobile buyers who don't know the brand look for proof and easy payment.
- Fix: Add a payment-method row, "Ships from NZ", NZBN/address in the footer, real contact, and later reviews. Drop "Wix identity".
- Command: `/impeccable clarify`.

### 11. [P2] Newsletter ask repeated 3 times and generic
- What: Inner Circle form in home body, in the footer, and on the shop empty state. "NO SPAM. JUST SIGNAL." Copy promises "exclusive drops, athlete programs".
- Why: Diluted and no offer. One strong ask beats three weak ones.
- Fix: One offer (e.g. first-drop early access), one placement per page.
- Command: `/impeccable clarify`.

### 12. [P3] Accessibility and polish
- What: Many 10-11px, wide-tracked uppercase labels in grey on near-black (marquees, eyebrows, "NO SPAM. JUST SIGNAL.", 10px "Size Guide"). Escape does not close the cart drawer. Overflowing "MERCY." clipped at the left edge at the pinned-hero scroll stage on desktop. Gradient/colour strip artefact at the bottom-left/right of the viewport on savage home (at scroll 3600 and 5400).
- Fix: Raise small text to at least 12px with real contrast; add Escape and focus trap to drawers; check the clipped headline and strip.
- Command: `/impeccable polish`.

## Persona red flags

**Jess, 23, on her phone on a bus, never heard of Corvo**
- First screen: a picker, then a curtain, then slogan. She can't tell it is clothes within 5 seconds.
- Four category tiles with no photos and "SUPPLEMENTS": she thinks it's a protein brand.
- 9,350px of scroll, pinned scenes, blank-looking vignette sections on a data connection: she leaves before reaching the shop.
- "Enter the collection" lands on a "first drop is coming" page: nothing to buy.

**Mike, 31, lifts 5 days a week, hates being sold to**
- "HUNT WITHOUT MERCY / THREAT: MAXIMUM / THE RAVEN NEVER RESTS" reads as try-hard. "Luxury" theme "Pursuit of Excellence / Members only" is worse.
- Wants GSM, cotton/poly blend, cut (boxy or fitted), stretch, shrinkage: none of it on any page. "Lab tested" on a hoodie is a smell.
- "10K+ athletes / 5 stars" with no reviews: he assumes fake and trusts nothing else.
- Size guide is one generic chart; no model height.

**Casey (rubric): distracted mobile user**
- Interrupted with state lost? Cart is stored; unverified. Heavy 3D and curtain on every page load; tap targets in the header are small icons (search/swatch/cart about 24px visible).
- Primary action in the top half: the CTA sits mid-screen; the waitlist is below the fold on /shop.

**Jordan (rubric): confused first-timer**
- Chooser "Choose your dimension" gives no clue what each side is.
- Unlabeled swatch icon in the header; "Account" becomes icons on mobile.
- No help at decision points (size, delivery) except buried policy pages.

**Riley (rubric): stress tester**
- Empty states: shop (good), cart drawer ("Your cart is empty / Continue shopping", fine), checkout ("Cart empty / Shop the range"), search shows "Loading..." (not verified with results or no results).
- Escape doesn't close the cart drawer; refresh on `/home` without the cookie bounces to `/` (state-dependent route).
- Hard-loading any page flashes a full red/gold curtain, which makes it feel broken.

## Minor observations

- Savage home hero: HUD copy ("SPECIMEN // CORVUS 01", "STATUS: APEX PREDATOR", "THREAT: MAXIMUM", "TRACKING") is fiction aimed at no one.
- "CORVO" brand lockup in the footer reads "ATHLETIC" in red under the raven; elsewhere the brand is "Corvo Athletic"; the luxury theme calls it "House of Corvo". Pick one name.
- Both marquees repeat the same 8 slogans twice in the DOM (screen readers hear them 4x).
- `/home` is a separate URL from `/`: breadcrumbs on the PDP link "Home" to `/home` (cookie dependent).
- Free-shipping threshold "$100" without "NZ$": currency is unstated on first screen; hoodie at $120-150 clears it, tee does not, with no nudge ("add $20 for free shipping").
- Footer: Instagram and TikTok links only; no Facebook; fine for the audience.
- Account page is an empty portal, "Sign in / Create account", with the vendor name.
- Luxury shop empty state ("The First Collection Is Coming") is better written than the savage one.

## Provocative questions

1. If you removed the theme chooser and every slogan, could a stranger still tell in five seconds that Corvo sells tees and hoodies to NZ lifters? What is the first sentence you'd write if you had only a garment photo and a price?
2. Which version of Corvo would you be proud to wear: the one that "hunts without mercy" or the one in "House of Corvo, members only"? Why are you making the customer decide?
3. What can you actually prove today (fabric, fit, print, ship time, NZ), and what are the claims on the page that you can't? If a journalist or the Commerce Commission asked for the "10K+ athletes" figure, what would you show?
4. If the whole spectacle (curtain, 3D scenes, marquees, rays) disappeared, what would the page still be selling, and would anyone feel the loss?
5. What does a visitor do on day one when the shop is empty? Is the email form the real product of this site for now, and if so, why is it the quietest thing on the page?

## Run notes

Viewed (browser pane, own tab):
- `/` chooser: desktop 1440x900 and mobile 390x844, both themes inherent (it shows both).
- `/home`: savage on mobile (hero, category scenes, ticker, stepped scroll up to ~3200px, plus text of the entire page) and desktop (hero at 0, 900, 1800, 2700, 3600, 4500, 5400, 6300, 7200 and footer); luxury on mobile (hero, ~2600, ~5200 and full text) and desktop (hero, 1000, 2200, 3400, 4600).
- `/shop`: savage desktop and mobile; luxury desktop (empty state, scrolled).
- `/about`, `/contact`: savage desktop (contact also mobile footer); text and one screenshot each.
- `/shipping`, `/returns`, `/account`, `/checkout` (empty): savage desktop, page text only (checkout also one screenshot).
- Interactions: cart drawer (desktop, empty), search modal (desktop, "Loading..." state), mobile nav (savage, mobile).
- Source reviewed: `src/app/shop/[slug]/page.tsx`, `AddToCartButton.tsx` (variant handling), `SizeGuideButton.tsx` and `SizeGuideModal.tsx`, `CartDrawer.tsx` (key handling), `CheckoutForm.tsx` (fields and Stripe PaymentElement), and a repo-wide grep for reviews, payment icons and reduced motion.

Could not see:
- A real product detail page, product cards, filters, sort, sale prices, variants, and real stock states (no products).
- A cart with items, a live checkout form with Stripe tabs, and error states; any logged-in account/dashboard.
- Luxury `/about`, `/contact`, `/shipping`, `/returns`, `/account`, `/checkout`, luxury mobile mid-page scenes, and search results.
- Real-device performance and scroll-driven reveals. The pane's smooth scroll lags screenshots, so a few "blank" scenes might be reveals not yet triggered; I judged them blank only when they stayed blank after waiting 2s. The red/gold curtain at load was observed as lasting about 2s, and may be exaggerated by the pane's throttling.
- I did not submit any form, log in, or enter any data. Viewport was reset to desktop.

Skills used: none loaded; followed the impeccable critique and rubric reference files directly.
