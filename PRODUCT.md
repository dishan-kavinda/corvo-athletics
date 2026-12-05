# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Existing codebase: Next.js 16 (App Router), React 19, Tailwind CSS 4, Framer Motion. Package manager pnpm (run via `npx pnpm`). Hosting Vercel. Backend (products, cart, checkout, orders) is undecided and will be chosen after the front end is finished (Shopify is the leading candidate). Until then the site runs on a local mock catalogue and a local cart.

## Users

Everyday gym-goers aged 18-35 in New Zealand who shop mostly on their phone, often in short moments (on a bus, between sets). They have never heard of Corvo. They want gym tees, hoodies and shorts that look good, fit properly and arrive without drama. They distrust hype and big claims, and want to know fit, fabric, delivery time and returns before they pay.

## Product Purpose

Corvo Athletic is a new New Zealand gym and athleisure apparel brand launching with tees, hoodies and shorts (made on demand by a print partner). The website must earn a stranger's trust fast and sell clothes: say what is sold, show it, make size and fit easy, and make buying and returning feel safe. Success is a first-time visitor on a phone finding a garment, choosing the right size with confidence and completing checkout. Until the catalogue is live, a secondary success is joining the first-drop email list.

## Positioning

Gym clothing from a New Zealand brand that is honest about fit: real model measurements, real garment measurements per size, and (planned, in stages) a tool that helps a shopper see how a size suits their own body. The raven mark is the brand's one ownable asset.

## Operating Context

Garments are print-on-demand, so lead times and returns policy must be stated plainly. Prices are NZD including GST. Launch range and price (owner-confirmed): tee about NZ$60-80, hoodie about NZ$120-150, shorts to be priced. Markets: New Zealand first.

## Capabilities and Constraints

- Mock catalogue with clearly labelled placeholder garment illustrations until real photos or print-partner mockups exist.
- Local cart and checkout screens (visual, no real payment) until a backend is chosen.
- Policies carried over from the current published site, flagged for owner confirmation: 30-day returns; free NZ shipping over NZ$100. Print-on-demand dispatch time is UNDECIDED and must not be stated as fact.
- Per-size flat garment measurements are UNKNOWN until the print partner supplies them. Any size chart or fit tool built before then is placeholder and must be labelled as such.
- Fit visualiser: staged plan in docs/redesign-plan.md (honest model data and size guide first; size recommender next; 2D/3D mannequin only if used).
- Privacy: body measurements are personal information (NZ Privacy Act 2020); keep on device unless saved with consent.

## Brand Commitments

- Name: Corvo Athletic (primary). "Corvo" means raven.
- The logo is the white raven with a red eye (src/components/layout/Logo.tsx, public/logo-savage-clean.svg). It stays.
- Owner-confirmed: one identity, not two themes; no chooser page.
- No invented claims.

## Evidence on Hand

Real: the logo, NZ base, the three product types, the price ranges above, the current policy pages (returns, shipping, contact email support@corvoathletic.com).
Absent and must NOT be fabricated: customers, athlete counts, ratings or reviews, press, lab or purity certification, supplement products, coach or athlete endorsements, product photography, per-size measurements, delivery-time promises.

## Product Principles

1. Say what is sold, in plain words, on the first screen.
2. Fit is the product problem: make size and fit information the best thing on every product page.
3. Only claims we can show. Replace hype with specifics (fabric, cut, print method, returns).
4. Phone first, fast, and never hidden behind animation.
5. One brand, one voice: confident and plain, never try-hard.

## Accessibility & Inclusion

Target WCAG 2.2 AA: 4.5:1 body contrast, 44px touch targets, visible focus, full keyboard operation of menu, cart, search and size guide, labelled form fields. The owner's own device reports reduced-motion, so motion must never be required to see content. Size and fit content should be inclusive of a wide range of body types.
