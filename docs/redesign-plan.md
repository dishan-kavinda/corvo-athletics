# Corvo Athletic: Redesign Plan (draft v1)

Sources: `audit-A-design-critique.md`, `audit-B-technical-audit.md`, `research-report.md`, `research-browser-gym.md`, `research-browser-streetwear-nz-inspiration.md`. Everything below is traceable to those files. Items marked DECIDE need the owner's call.

## 1. What is decided
- Buyer: everyday gym-goers, 18-35, New Zealand, mostly on phones.
- Launch range: apparel first (tees, hoodies, shorts), print-on-demand.
- Price: tee about NZ$60-80, hoodie about NZ$120-150. Sits between Gym King (tee NZ$68) and Lululemon (tee NZ$64-99); Culture Kings tees about NZ$63-100, hoodies NZ$139-189.
- One identity. No Savage/Luxury split, no chooser page.
- Logo: white raven with red eye stays.
- Front end first, backend (likely Shopify) decided and connected after the site is settled.
- Fit visualiser (mannequin) is wanted, built in stages (section 6).

## 2. Why the current site underperforms (evidence)
- Design critique 17/40, technical audit 9/20.
- First screen is a theme picker; the root page has no heading, links or product. A stranger cannot tell it sells clothes.
- Copy is about supplements, "lab tested", "10K+ athletes", "5 star". None can be proven. Also in page title, description, keywords and the product-page trust block. NZ Fair Trading Act risk (not legal advice).
- Product page has no size or colour picker (silently picks first variant).
- Heavy motion: whole-page skew, 2s colour veil on every route change, pinned scenes, content hidden until JavaScript runs.
- Grey body text 3.25:1 on black, white on red buttons 3.71:1; touch targets 17-36px; overlays not keyboard-safe; checkout labels not linked to inputs; shipping always $0 vs page says calculated; no Privacy or Terms pages.

## 3. What the research says to do
Observed on real sites (research-browser-*):
- Product pages that win: model pill with height (ideally weight and chest) on the photo; one-line fit sentence above the sizes; sticky "Select size" bar on phone; loud, clear size error; pay-in-4 under price; named returns promise; delivery date range; stock bar under size chips; reviews high on the page when they exist.
- ASOS puts chest in the size label ("M - Chest 40") and shows one model in Slim, Regular, Oversized. Kith has a garment-measurement drawer. Gymshark has a body-to-size cm table. These are the data a mannequin needs.
- Category cards: fit in the name line ("Boxy Fit - Black"), fit chips, sticky pill filters.
- Popups: Represent, Vuori, Myprotein, Gym King, Glassons, Kith stack cookie/region/discount overlays on the first phone screen. Avoid.
- Weight: Alo and Fabletics about 18 MB on the home page; Lululemon and Vuori about 1.3-1.4 MB. Target the latter.
- New-brand trust: showing "0.0 (0)" reviews hurts. Hide stars until about 5 real reviews; lead with returns, NZ support, real contact.
- No reachable site had a body-measurement mannequin. Nearest: Culture Kings photo-upload try-on and Fit Check slider. This is a genuine differentiator if done honestly.
Sourced facts (research-report.md): average cart abandonment about 70%, extra costs the top reason (Baymard); fit/size is the leading cause of apparel returns (53-56% in two sources); each 0.1s mobile speed gain linked to about 8% retail conversion (Google/Deloitte, correlational).
Gaps: no cart teardown anywhere; Pinterest/Instagram/Behance not viewable; Uniqlo, Zara, H&M fit tools not seen.

## 4. Site structure (one job per page)
1. Home: first screen = real garment image, one plain line ("Gym tees, hoodies and shorts. Designed in NZ."), price cue, one button. Then: best sellers or newest; three fit/fabric/returns facts; delivery and returns reassurance; one email ask (first-drop access); footer. About 5 sections, not 10.
2. Shop (collection): Tees / Hoodies / Shorts, fit chips, sticky pill filters, price sort, 2-column phone grid, card shows name + fit + price + swatches.
3. Product page: gallery; price; colour; size chips with chest in label; "Select size" error; model pill; one-line fit sentence; fabric/care; size and fit panel (section 6); delivery and returns; sticky add-to-bag on phone; payment and pay-later icons once the backend supports them; reviews only when real.
4. About: short NZ brand story with only provable facts.
5. Contact (form + email), Shipping, Returns, Size guide, Privacy, Terms, Account, Cart drawer, Checkout.
Removed: chooser page, marquees, stats band, manifesto, lab/supplement copy, HUD fiction, curtain veil, whole-page skew.

## 5. Look and motion (DECIDE)
Principles from audits: product first, one accent (red eye), no stacked popups, readable contrast (body text at least 4.5:1, CTA white-on-red replaced with a darker red or dark text), 44px touch targets, 12px+ functional text.
Look options:
- A Dark and sharp: black/white, red only as accent, condensed caps display type, large product photography. Closest to current brand, matches observed trend (dark full-bleed hero, logo as interface).
- B Light and clean: off-white, space, product-led. Clothes read well.
- C Hybrid: dark hero and footer, light shop and product pages.
Motion options: Minimal (fades, hover, cart drawer) or Minimal + one hero moment. Rules either way: content visible without JavaScript, no whole-page transforms, no route veil, motion respects an in-site toggle and the OS setting.
Placeholder imagery until photos or print-supplier mockups exist; mock product data (section 8).

## 6. Fit visualiser, staged
Prerequisite: flat garment measurements per size from the print supplier (chest, body length, shoulder, sleeve, shorts waist and inseam, tolerance, fabric weight, shrinkage). No fit feature is truthful without these.
- Stage 1 (launch): model data on every photo, fit tag (Regular/Oversized), size labels with chest, real size guide with measuring instructions.
- Stage 2: size recommender. Shopper enters height, weight, chest, waist; chart shows garment measurements vs body, recommends a size, explains why. No images needed.
- Stage 3: tap-to-open mannequin sheet, 2-3 inputs, shows Slim/Regular/Oversized silhouette on the shopper's proportions. Start 2D; 3D only if used. Avoid cloth simulation.
- Rules: no accuracy claims beyond the data, no selfie upload, measurements stay on the device unless saved with consent (NZ Privacy Act 2020), inclusive body range, works on a mid-range phone, loads only when opened.
- Licensing: SMPL body models are non-commercial unless licensed (Meshcapade, from about EUR 1,500/yr); MakeHuman assets are CC0.

## 7. Claims policy
Remove: 10K+ athletes, 5 star, lab verified, certificates of analysis, supplement categories, "designed with strength coaches" unless true. Metadata, JSON-LD, keywords and footer must be rewritten for apparel. Returns wording ("30 days, no questions") needs a real decision. Use only facts that can be shown: designed in NZ, fabric, print method, returns window, contact.

## 8. Technical plan
- Replace Wix-coupled data with a small product data layer (mock products now; swap for Shopify or other backend later). Cart in local state for the front-end phase.
- Remove dead code: 7 unused packages (postprocessing, react-google-recaptcha and types, tailwind-merge, lucide-react, jimp, potrace; next-themes if unused), ParallaxImage, RevealImage, RevealText, TiltCard, ThemeProvider, wix-browser; the `/_api` rewrite to a personal Wix site; unused logo PNGs; compress or drop the 1.5 MB fabric PNGs.
- One design-token set; remove the 57 isLuxury branches and 91 hex / 113 rgba literals.
- Shared accessible dialog for cart, nav, search, size guide (Escape, focus move and trap, labels); skip link; fix heading order and checkout labels and autocomplete; theme the Stripe form to the new look.
- Server-render visible content; no content gated on hydration.
- Fix SEO: sitemap pages, robots for /checkout, sameAs links, per-page canonical, root page real content.

## 9. Order of work
0. (Optional now) Remove false claims from live copy.
1. Design foundation: tokens, type, buttons, focus, contrast, accessible dialog primitive.
2. Product data layer with mock products; cart in local state.
3. Home.
4. Shop and product page including size/fit stage 1.
5. About, Contact, Shipping, Returns, Size guide, Privacy, Terms.
6. Cart drawer, checkout screens (visual), account.
7. Delete old chooser, themes, dead code and packages.
8. Re-run critique and audit with test products; fix; then fit stage 2.
9. Backend selection and hookup (Shopify vs alternatives), domain and DNS cutover.

## 10. Open decisions
1. Look: A, B or C.
2. Motion level.
3. Remove live false claims now, or with the redesign.
4. Returns promise wording and window.
5. Free-shipping threshold and rates (current banner says $100).
6. Whether a second hands-on research pass on Uniqlo/Zara/H&M fit tools and cart behaviour is wanted.
7. Supplier measurement data: who requests it and when.
