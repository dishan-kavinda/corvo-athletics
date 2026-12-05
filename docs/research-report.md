# Corvo Athletic: UX/UI Research Report for the Full Site Redesign

Date of research: 2026-12-05. Method: live page fetches (text extraction, not a rendered browser), web searches, secondary summaries.

**Evidence labels used throughout**
- **[SOURCED]** = read on a fetched page or search result, link given.
- **[INFERENCE]** = my reasoning from the evidence. Treat as a hypothesis.
- **[UNVERIFIED]** = could not confirm; do not quote it externally.

**Limits of this research (be aware)**
- Site fetches return extracted text, so I could not see imagery, typography, motion or real mobile layout. Claims about those are marked INFERENCE or omitted.
- Blocked or failed: Alphalete (403), Culture Kings AU/Icebreaker (Icebreaker 403), Land-book (403), Behance (403), Dribbble (empty), Pinterest (redirect, nothing read), Allbirds PDP (429), Gymshark PDP (my guessed URL 404). Better Than Yesterday (domain did not resolve). I did not fetch Lululemon, Fabletics, Myprotein, Nike, Everlane, Kith, Stussy, Carhartt WIP, Fear of God, Lorna Jane, Gym King, Bam Bam. They are not in the table; I will not describe them.
- Book-based principles (Cialdini, Kahneman, Sharp, etc.) are cited to the books, not fetched pages. I list no URLs for them rather than invent any.
- Vendor case-study numbers (fit tools) are marketing claims; I say so where relevant.

---

## 1. Executive summary: top 10 takeaways

1. **Sell, don't perform.** Every high-volume gym site fetched (Gymshark, Vuori, Alo) opens on product and a clear shop path with a shipping/returns strip above the header. None opens on a chooser or an experience page. [SOURCED, Part 1]
2. **Fit is the money problem.** Size/fit is the top apparel return reason (53% in Coresight 2023; 56% in Loop's data). Baymard finds 83% desktop / 87% mobile apparel sites give insufficient sizing info. A clear size guide with real garment measurements is worth more than any animation. [SOURCED, Part 3]
3. **Trust must be earned in seconds.** With no brand awareness, the trust stack is: real reviews or honest "new brand" framing, visible returns and delivery terms on the product page (60% of shoppers look for returns info there, Baymard), NZD prices, local payment (Afterpay), real contact details. [SOURCED]
4. **Cost surprises kill carts.** Of the stated abandonment reasons, extra costs (40%), slow delivery (20%), distrust with card info (19%), forced account (18%) lead. Show NZ shipping cost and threshold early; offer guest checkout. [SOURCED, Baymard]
5. **Speed is conversion.** Google/Deloitte: each 0.1s mobile speed gain was associated with +8.4% retail conversion (commissioned study, correlational). Core Web Vitals targets: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1. Heavy motion and 3D work against this. [SOURCED]
6. **Memorability comes from a few distinctive assets used consistently**, not from effects (Byron Sharp; von Restorff). Corvo already owns two: the white raven and the red eye on black. Use red sparingly so it stays distinctive. [SOURCED principle + INFERENCE]
7. **Fake-looking stats are a credibility liability** (Stanford: errors and insincere content hurt credibility). Remove them; replace with verifiable facts (fabric weight, GSM, print method, NZ ship time, return window). [SOURCED + INFERENCE]
8. **The fit dummy is feasible but should be staged.** Independent evidence says fit information raises conversion and lowers returns, but the proven mechanism is size recommendation and accurate garment measurements, not a 3D avatar. Build a measurement-based size recommender plus garment-vs-body chart first (cheap, truthful). Treat the 3D dummy as a later, optional layer. [SOURCED + INFERENCE, Part 4]
9. **Licensing trap:** SMPL/SMPL-X are non-commercial by default; commercial use needs a Meshcapade licence (listed from EUR 1,500/year for the smallest commercial tier). MakeHuman's assets are CC0 since 2020 per its own FAQ. Ready Player Me shut down (Jan 2026). Do not depend on third-party avatar services. [SOURCED]
10. **None of the fit data is truthful unless the supplier gives per-size garment flat measurements.** Get them before any design work on fit. [INFERENCE, Part 4e]

---

## 2. Part 1: Site-by-site findings

Fetch date 2026-12-05 (during holiday/Black Friday promos, so promo-heavy tops are seasonal). "Not visible" means not present in the extracted text, which may omit images/JS widgets.

| Site | First screen (observed) | Navigation | Social proof seen | Shipping/returns seen | Takeaway |
|---|---|---|---|---|---|
| **Gymshark** (gymshark.com) | Rotating banner for a collab drop ("Apex x Analis") with "Shop Now" and "Explore"; promo bar cycles free shipping over $75, student discount, referral, extended free returns | Women / Men / Accessories / Explore. Men's mega-menu: Trending, T-shirts & Tops, Products, Gifting, Shop by Collection/Activity, Last Chance. Explore holds size guides, loyalty, blog | Star ratings on product cards (3.8 to 4.7, no counts visible); "Best Sellers/Top Rated/Most Loved" lists | Free shipping threshold and free returns in top bar | Product cards carry fit tags ("oversized fit", "slim fit") and colour counts: fit info before the click. Activity-based entry ("How do you train?") |
| **Vuori** (vuoriclothing.com) | Holiday hero carousel with split CTAs "Shop Women's New / Shop Men's New" | New, Women, Men, Accessories, Gifting, Explore; search with "Ask AI" | Athlete/personality named collections as endorsement; no ratings visible on home | Free shipping over $75 | Clean split-by-gender CTA; endorsement via named curation |
| **Alo Yoga** (aloyoga.com) | Promo strip "same-day delivery" and "complimentary shipping & returns"; hero carousel; row of circular category tiles under it | Women / Men / Accessories / Sale; activity groupings (Yoga, Train, Run...); "Compare Fabrics" guide for men | Curated labels, celebrity collection link; no ratings visible | Complimentary shipping and returns | Fast category tile row; fabric comparison guide reduces fit/feel uncertainty |
| **Represent** (representclo.com) | Black Friday countdown and code strip; promo product carousel; prize-draw widget | Represent / 247 (activewear) / Outlet; brand lines separated | Almost none visible; loyalty sign-up (10% first order) | Not visible on home | Promo-heavy; the countdown read 00:00:00 yet page said "LIVE" (a credibility slip, SOURCED). Separating the gym line (247) from core brand is a clear IA move |
| **Allbirds** (allbirds.com) | Sale banner, free shipping over $100 banner, lifestyle hero "Gifts they'll actually wear" with Shop Men / Shop Women | Sale, Shop All, Men, Women, search | Best Sellers / Customer Favorites sections; no ratings on home | Free ground shipping over $100; 15-day returns for unworn items with tags; customer pays return shipping unless bought at checkout (from refund policy) | Short, plain return rules; cart nudges "spend more to earn free shipping" |
| **Pangaia** (pangaia.com) | Gift hero "For your whole world"; promo strip (free shipping over $150, 10% first order) | Women / Men / Kids / "Our mission" | B Corp badge; materials pages; no reviews on home | Duties included; free shipping threshold in cart | Proof by materials and certification instead of reviews |
| **Aime Leon Dore** (aimeleondore.com) | Fetch captured overlays: country prompt, accessibility menu (high contrast, remove styling) | Shop / Explore, Lookbook, News, Stores, Cafe | "Recently Viewed" row | Not visible | Includes a built-in accessibility menu; editorial navigation next to shop. Fetch was messy; limited conclusions |
| **Rodd & Gunn NZ** (roddandgunn.com/nz) | Gifting banner linking to delivery cutoffs; hero carousel; NZD; region selector AU/NZ | Best Sellers, Clothing (deep category list), Multi Buys, Accessories, Footwear, Gifts by price, Outlet, Brand Story | No reviews on home. Credibility by heritage: "proudly kiwi since 1946", "2 Year Guarantee" | "Free shipping on domestic orders", "30 day returns" badges | Trust badges as a compact row; gifts by price band; multi-buy (Tee 2 for NZ$49 each) |
| **Culture Kings NZ** (culturekings.co.nz) | Country picker pop-up (US/AU/NZ); rotating promos (2 for $100, BOGO 50%) | Mega-menus: New, Mens, Womens, Headwear, Clothing, Footwear, Best Sellers, Releases, Sale, Brands | None visible | Free standard over $100 NZD, express over $199, Christmas cutoff date shown | Delivery cutoff dates are prominent. Fetch showed "Original $0 NZD" (a pricing display error, SOURCED), a trust leak |
| **Doyoueven** (doyoueven.com) | "Drop 13 is live" banner; hero sends users to BIG W (retail partner) | Womens, Mens, Unisex, Clearance; currency selector incl. NZD | None visible | "Afterpay & Klarna Available", "Easy Returns", free shipping over $99 AUS only | Drop/numbered release language builds a return habit; Afterpay shown in header. Unclear NZ shipping |
| **Aime/Alphalete/Icebreaker** | Blocked (403) or poor capture | n/a | n/a | n/a | No claims made |

### Product-page anatomy
I could not capture a real PDP (Allbirds 429; Gymshark guessed URL 404). From the Gymshark collection page I could only confirm **product cards** show price, rating, fit tag, colour count (SOURCED). For the PDP anatomy below, the evidence is Baymard, not my observation of those sites:
- 60% of shoppers look for return info on the product page; 44% of sites do not show or link it from the main PDP content. [SOURCED: Baymard via search summary]
- Size selectors in dropdowns are often overlooked by shoppers in testing; the size chart is the only complete source of garment measurements; show apparel on human models (21% of sites don't). [SOURCED: Baymard via search summary; paywalled detail not read]
- **Gap to close for Corvo:** do a hands-on review of 4 to 5 PDPs in a real browser (Gymshark, Vuori, Alo, Rodd & Gunn, Allbirds) before final design. I have not done that.

### Patterns that win (observed, or supported by Baymard)
1. **Utility strip above header:** shipping threshold, returns, delivery cutoff (Gymshark, Vuori, Alo, Culture Kings, Rodd & Gunn). [SOURCED]
2. **Product first, immediately shoppable hero** with 2 clear CTAs. [SOURCED]
3. **Shop by activity or need, not by internal collection names** (Gymshark "How do you train?", Alo activity menus). [SOURCED]
4. **Fit tags on product cards** ("oversized fit", "slim fit") (Gymshark). [SOURCED]
5. **Compact trust badges** (Rodd & Gunn: guarantee, returns, free shipping). [SOURCED]
6. **Local currency and local payment** (NZD at Rodd & Gunn and Culture Kings; Afterpay/Klarna at Doyoueven). [SOURCED]
7. **Numbered drops** build reasons to come back (Doyoueven "Drop 13"). [SOURCED; effect on retention is INFERENCE]
8. **Proof beyond reviews**: materials/certification (Pangaia B Corp), heritage (Rodd & Gunn). For a new brand: fabric weight, print method, real fit photos. [INFERENCE]
9. **Notice what is absent:** none of the home pages I fetched showed review counts on the homepage itself. Reviews live on cards and PDPs. A brand with none should be honest about it.

### Not verified for any site
Motion level, page speed, typography, colour. I did not measure them. Do not treat any statement about them as evidence.

---

## 3. Part 2: Social inspiration

**What I could and could not access**
- Instagram: public profile of @gymshark loaded without login: name, 8.8M followers, bio link, highlight titles ("Men's", "Women's", "Everyday", "Lift Seamless"), post grid thumbnails and types (Carousel/Clip). Individual posts not viewable. [SOURCED]
- Pinterest: redirected to nz.pinterest.com; I did not complete the fetch. **No Pinterest data.**
- Behance: 403. Dribbble: empty response. Land-book: 403. Mobbin and Httpster and Savee: not attempted successfully. **No data from any of these.**
- Awwwards fashion category loaded: names only (Palace Skateboards, Sail Racing, Almada Label, Thebe Magugu, Deadly Ponies, etc.), plus a category intro mentioning "bold visuals", "interactive experiences such as virtual try-ons and interactive lookbooks", "culture and community content". [SOURCED] https://www.awwwards.com/websites/fashion/
- Awwwards is a design-awards site; its winners reward experimentation, not conversion. [INFERENCE] That matches the brief's concern that the current site was over-designed.

**Trend notes (what I can support)**
- Brands use Instagram **highlights as a navigation layer** (Men's / Women's / Everyday). [SOURCED] Corvo can mirror those categories in the shop nav.
- Alo-style **circular category tiles** and activity navigation recur. [SOURCED, Part 1]
- Category-intro claim that interactive try-ons and lookbooks are trendy. [SOURCED, but award category copy, not conversion evidence]
- **Fads to avoid for Corvo [INFERENCE]:** full-screen intros, scroll-jacking, custom cursors, heavy WebGL on the home page, front-door choosers, countdown timers that can read 0 (Represent), pop-ups before content (Culture Kings country picker; ALD overlays), and fake-looking stats. Each adds load or friction or reduces credibility with no sourced conversion benefit.
- **Trends I cannot honestly report** (Pinterest, Behance, Mobbin, Land-book, Dribbble) because access failed. Suggest the owner browses these manually and saves 10 reference screenshots.

---

## 4. Part 3: Evidence and theory, with actions for Corvo

### Data blocks (sourced)
- **Cart abandonment:** average 70.22% (50-study average, Baymard); reasons: extra costs 40%, slow delivery 20%, distrust with card 19%, account required 18%, long checkout 17%, site errors 17%, unsatisfactory return policy 13%, total cost not visible 12%, card declined 10%, too few payment methods 9%. https://baymard.com/lists/cart-abandonment-rate
- **Speed:** Google/Deloitte "Milliseconds Make Millions": retail conversion +8.4% and order value +9.2% per 0.1s mobile speed gain; travel +10.1%; commissioned by Google, based on Fifty-Five data, four weeks of mobile data across Europe and US; gain needed to hold across the journey; no independent replication found. https://web.dev/case-studies/milliseconds-make-millions
- **Core Web Vitals "good" (75th percentile):** LCP <= 2.5s, INP <= 200ms, CLS <= 0.1. https://web.dev/articles/vitals
- **Returns and fit:** Coresight Research (2023): size/fit 53% of apparel return reasons, colour 16%, damage 10%; US online apparel return rate about 24.4%. Loop Returns: fit/size 56%, style 25%. McKinsey (via secondary source): about 70% of apparel returns trace to poor fit or style. NRF/Happy Returns 2025: 19.3% overall online return rate. Mostly vendor/survey figures with differing definitions. Sources: https://coresight.com/research/the-true-cost-of-apparel-returns/ , https://www.loopreturns.com/blog/items-returned-most-often-ecommerce/ (headline claims read via search summary, not fully verified on-page).
- **Sizing info on sites:** Baymard: 83% desktop / 87% mobile apparel sites lack sufficient sizing info (2022 benchmark; later updates say 80%+). https://baymard.com/blog/apparel-size-information
- **Returns messaging:** 13% say they abandoned a checkout in the past quarter over return policy dissatisfaction; 60% look for return info on PDP; 44% of sites don't show it there. https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates (via search summary).
- **Reading patterns:** NN/g: F-pattern appears by default when pages offer no strong visual cues; layer-cake scanning (headings) is the most effective for users. https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/

### Principles table

| Principle | Source | What it means | Apply to Corvo (action) |
|---|---|---|---|
| Aesthetic-usability effect | Law of UX: attractive designs perceived as more usable. https://lawsofux.com/aesthetic-usability-effect/ | Good looks buy patience, but do not fix real usability faults | Polished, restrained dark theme with strong photography. Do not rely on looks to hide a confusing size picker |
| Jakob's Law | https://lawsofux.com/jakobs-law/ | Users expect your site to work like others | Standard pattern: top nav, search, cart icon top right, size swatches under product title, sticky Add to Cart on mobile. Be distinctive in visuals, not in structure |
| Hick's Law | https://lawsofux.com/hicks-law/ | More choices means slower decisions | Max 5 top-nav items (Men, Women if applicable, New, Sizing, Support). Launch with tees/hoodies/shorts only |
| Fitts's Law | https://lawsofux.com/fittss-law/ | Big, near targets are quicker to hit | Thumb-zone design: sticky bottom Add to Cart, 44px+ tap targets, big size buttons |
| Peak-End rule | https://lawsofux.com/peak-end-rule/ | People remember the peak and the end | Peak = a great product photo/feel moment on PDP; End = order confirmation + packaging + email. Invest in the confirmation page and parcel unboxing (raven insert) |
| Von Restorff effect | https://lawsofux.com/von-restorff-effect/ | The odd item out is remembered | Reserve red for the eye/CTA/sale only. If everything is red, nothing stands out |
| Miller's law / cognitive load | https://lawsofux.com/millers-law/ , https://lawsofux.com/cognitive-load/ | Limit what must be held in working memory | Keep PDP scannable: price, size, add to cart, 3 to 4 proof lines. Details in accordion |
| NN/g scanning (F-pattern, layer-cake) | https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ | People scan; headings and bold cues guide the eye | Short headed sections; left-aligned key info; no long paragraphs on PDP |
| Speed / Core Web Vitals | web.dev links above | Faster mobile means more conversion (correlational) | Performance budget: LCP <= 2.5s on mid-range 4G. No WebGL on home; lazy-load any 3D |
| Baymard: size and fit | https://baymard.com/blog/apparel-size-information | Most sites under-deliver sizing info; chart is the only full measurement source | Per-size garment measurements table (cm) on every PDP, plus "model is 180cm, wears M" |
| Baymard: returns visibility | https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates | Shoppers look for returns on PDP | One-line returns and NZ delivery under Add to Cart, linked to full policy |
| Baymard: abandonment | https://baymard.com/lists/cart-abandonment-rate | Costs, speed, trust, forced accounts | Show NZ shipping cost/threshold from page one, guest checkout, Afterpay/cards/Apple Pay, delivery estimate |
| Stanford Web Credibility (Fogg) | https://credibility.stanford.edu/guidelines (search summary confirmed guidelines on verifiability, design fit, usefulness, avoiding pop-ups, clear sincere writing, avoiding typos/broken links; full list of 10 not read) | Credibility is built by verifiability and absence of errors | Real About page with names, NZ address/contact, honest copy. Remove fake stats. QA every link and price |
| Fogg Behaviour Model | B.J. Fogg, behaviour = motivation x ability x prompt (book/paper; not fetched) | Make the action easy at the moment of motivation | Make Add to Cart and size choice low-effort; prompt with delivery cut-off and low stock only if true |
| Don Norman, Emotional Design | Book (not fetched): visceral, behavioural, reflective levels | Look/feel, use, and meaning/self-image | Visceral: dark photography and raven. Behavioural: easy sizing and checkout. Reflective: gym identity, "wear it to train" |
| Steve Krug, Don't Make Me Think | Book (not fetched) | Self-evident pages; users satisfice | Clear labels ("Shop Tees"), no clever naming |
| Cialdini, Influence | Book (not fetched): social proof, scarcity, reciprocity, authority, commitment, liking, unity | Persuasion levers | Social proof: real reviews with fit comments, "customers 175 to 185cm usually pick M" once data exists. Scarcity: only real stock/limited runs (print-on-demand has no real scarcity, so do not fake it). Reciprocity: free size guide/training content. Unity: NZ gym identity |
| Kahneman / Ariely (anchoring) | Books (not fetched) | Reference prices shape perceived value | Show a clear ladder: tee about NZ$70, hoodie about NZ$135; avoid fake "was" prices (also a consumer-law risk in NZ; check Fair Trading Act) |
| Sharp, How Brands Grow | Book (not fetched): distinctive brand assets build mental availability | Be recognisable and easy to notice | Raven mark, red eye, black base, one font pairing, same photographic treatment everywhere. Put the raven on the product, packaging, favicon, social avatar |
| Wheeler / Neumeier | Books (not fetched) | Brand = consistent system and a clear differentiator | One-page brand rules (colour, type, voice) the site follows |
| Berger, Contagious; Heath, Made to Stick | Books (not fetched) | Shareable, simple, concrete, emotional | Build one memorable concrete idea (e.g. the raven watching your lift). Make a wearable, photographable product people tag |
| Nir Eyal, Hooked | Book (not fetched) | Trigger, action, reward, investment | For return visits: numbered drops, email/SMS restock alerts, saved sizes ("remember my size") as the investment. Keep it honest, not manipulative |

### Trust, memorability, retention, returns (synthesis, INFERENCE built on above)
- **Trust fast:** NZ identity (NZD, NZ ship time, NZ returns address), visible returns, real contact, real product photos on real bodies, Afterpay, secure-payment cues, no fake stats.
- **Memorable:** consistent raven/red-eye/black system; one signature product shot style; a recognisable parcel insert.
- **Return visits:** numbered drops, size saved to profile or browser, restock/launch alerts, simple content (training-fit tips), referral credit (Gymshark uses referral and loyalty).
- **Fewer returns/abandons:** measurement table, model stats, fit tags, size recommender, honest fabric descriptions (shrinkage, stretch), clear returns.

---

## 5. Part 4: The "fit dummy" evaluation

### (a) Prior art and evidence
- **Independent evidence:** A randomized field experiment (Management Science / INFORMS, Gallino and Moreno) found that virtual fit information raised conversion and order value, and lowered fulfilment costs from returns and home try-on. https://pubsonline.informs.org/doi/fpi/10.1287/msom.2017.0686 (read via search summary only). A secondary source says Metail's virtual fitting room at a Latin American retailer led to fewer returns. [UNVERIFIED beyond the secondary source]
- **Vendor claims (treat as marketing):** Fit Analytics/ARMEDANGELS test across 105,000 shoppers: +29.9% conversion, -2.4% returns (vendor case study, https://fitanalytics.com/case-studies/armedangels); Mammut -20% returns, +22% conversion; True Fit: 4.71% sitewide incremental revenue, 15% return reduction in the APL case, and generic 3 to 6% lift; DRESSX claims -40% returns. True Fit and DRESSX numbers conflict within their own materials. Sources: https://www.truefit.com/customer-stories/apl , https://dressx.com/news/why-sizing-is-still-fashion-ecommerce-s-biggest-return-driver
- **Walmart/Zeekit:** Walmart bought Zeekit in 2021 and folded it in; no standalone product for other brands. Claims of return cuts up to 36% are self-reported. https://tryva.ai/blog/is-zeekit-still-available (secondary vendor blog).
- **ASOS Virtual Catwalk (2019):** AR of models walking, built with HoloMe, trialled on 100 products. This is a presentation feature, not a fit tool. I could not find whether it was discontinued. [UNVERIFIED]
- **H&M, Gap, Levi's, Uniqlo, Adidas tools, Kiwi Sizing, Bold Metrics, 3DLook, Sizebay, Zyler, Browzwear, CLO3D, Marvelous Designer:** I did not find or verify evidence on outcomes in this research. Do not cite any claim about them.
- **Reading across evidence [INFERENCE]:** the best-supported win is **size recommendation + accurate fit info**, not photoreal avatars. Evidence for a 3D draped avatar specifically improving outcomes for a small brand is weak or unverified.

### (b) Technical feasibility on the web
- **Morph targets:** Three.js with WebGL 2 supports many morph targets via textures; WebGL 1 limits active targets (4 to 8). One forum report had a model with 240+ shape keys fail on Android. Morph data adds file size quickly (about 12 bytes per vertex per target per attribute). Draco does not compress morph targets; Meshopt does. https://discourse.threejs.org/t/gltf-morph-animation-retention-limits/41762 , https://forum.playcanvas.com/t/tricks-to-decrease-morph-target-sizes/18628 , https://needle.gitbook.io/needle-engine/documentation/gltf-progressive/index (forums/community sources, anecdotal). Test on real low-end Android.
- **Body models:**
  - **SMPL / SMPL-X:** academic licence by default; commercial use via Meshcapade (listed tiers: Micro EUR 1,500/year commercial; SME EUR 25,000/year). Licence terms also restrict training neural networks for commercial use. Possible Epic Games acquisition of Meshcapade is [UNVERIFIED]. Check current terms directly. https://meshcapade.com/smpl , https://smpl-x.is.tue.mpg.de/modellicense.html
  - **MakeHuman:** official FAQ says since 2020 assets (targets, proxies, base mesh) are CC0; older sources describe AGPL. Confirm the version's licence before use. https://static.makehumancommunity.org/oldsite/faq/what_changed_regarding_the_license_in_2020.html
  - **Ready Player Me:** shut down; services wound down on 31 Jan 2026 after Netflix acquisition (per multiple sources; some are competitor blogs). Do not build on it. https://techcrunch.com/2025/12/19/netflix-acquires-gaming-avatar-maker-ready-player-me/
  - **Mixamo bodies / custom:** not researched; [UNVERIFIED]. Commissioning a bespoke low-poly body with a few blendshapes from a 3D artist gives clean ownership.
- **Garment draping options (no web evidence gathered; reasoning is mine [INFERENCE]):**
  - Pre-baked per-size garment meshes: deterministic, accurate for a small set of body presets, cheap at runtime, but expensive in asset production (each size x each body shape).
  - Per-size garment morph targets driven by body parameters: more flexible; garments can get distorted outside tested body shapes.
  - Real-time cloth simulation: heaviest on mid-range phones and hardest to make trustworthy.
  - 2D layered overlay/silhouette: lightest and most honest.
- **Who makes 3D garments:** CLO3D/Marvelous Designer artists or freelancers from the supplier's pattern (flat) data. Cost not researched; get quotes. Print-on-demand blanks often have no 3D files. [INFERENCE]

### (c) Ladder of approaches (my estimates, INFERENCE; costs unquoted)

| Step | What | Effort | Risk | Wow | Accuracy limits |
|---|---|---|---|---|---|
| 1 | **Size recommender + garment-vs-body chart.** Shopper enters height, weight (optional), chest, waist; site compares to per-size garment measurements and says "M fits, relaxed; L fits, oversized". Show a simple bar overlay of body vs garment width. | Low (days to 2 weeks). No 3D | Low | Medium | Only as good as supplier measurements; ignores posture, fabric stretch. Say "guide, not guarantee" |
| 2 | **2D proportional silhouette** scaling with height/chest/waist, garment outline per size drawn over it | Low to medium (1 to 3 weeks, SVG/Canvas, small bundle) | Low | Medium to high | Silhouette not realistic drape; stylised but honest |
| 3 | **3D parametric mannequin with per-size garment morphs (no cloth sim)** | High: custom body mesh with blendshapes, per-product garment assets, QA per size | Medium to high (mobile perf, asset cost, mis-fit looks wrong, licensing) | High | Visual approximation only; can look precise and mislead |
| 4 | **Full cloth simulation** | Very high | High | Very high | Even big vendors treat this as R&D; poor value for a tiny brand |

### (d) Risks
- **Accuracy claims:** a realistic-looking 3D fit implies accuracy you cannot deliver. Use wording like "estimated fit". Mis-promising fit creates returns and distrust. [INFERENCE]
- **Body image / inclusivity:** my search found no sources on psychological effects, so I make no sourced claim. Sourced: AI/datasets not diverse can give poor recommendations for non-standard body types (Shoosmiths). https://www.shoosmiths.com/insights/articles/fitting-rooms-in-the-cloud-privacy-implications-of-vto-in-retail . [INFERENCE] Avoid judgmental labels (no "too tight/too big" in red); offer neutral language ("snug", "relaxed"), a wide body-shape range, and optional weight entry.
- **Privacy:** NZ Privacy Act 2020 has 13 information privacy principles (purpose, collection, storage/security, access/correction, retention limits, disclosure, disclosure outside NZ). https://www.privacy.org.nz/privacy-act-2020/privacy-principles/ . Law firms note body dimensions may be special category data under UK GDPR Article 9 and that consent must be explicit, not bundled. [SOURCED via Shoosmiths summary]. **Practical:** keep measurements on-device (localStorage), do not send to servers unless the shopper opts in, state purpose in plain words, no photos. [INFERENCE]. This is not legal advice; check with a NZ privacy lawyer before selling to EU/UK.
- **Accessibility:** a WebGL canvas is not screen-reader friendly; provide a text/table equivalent and keyboard-operable controls. [INFERENCE]
- **Load time:** morph-heavy GLB plus three.js adds JS weight and hurts LCP/INP. Load only on user action (button "See fit"), never on page load. [INFERENCE]

### (e) Recommendation and staged path
1. **Stage 0 (before launch, free):** collect **garment flat measurements per size** from the print supplier. Required fields: chest width (pit to pit), body length (HPS), shoulder width, sleeve length, hem/waist width, hood/neck where relevant, shorts: waist (relaxed), hip, inseam, rise, leg opening; hoodie: also cuff/hem relaxed. Record units (cm), tolerance (+/- cm), measurement method, fabric GSM, expected shrinkage and stretch, and whether measurements are flat or circumference. Measure a physical sample yourself and compare with the supplier sheet; real tolerances can be 1 to 3 cm. [INFERENCE] If the supplier cannot provide this, the fit feature cannot be truthful.
2. **Stage 1 (launch):** size table on PDP + model height/size worn + fit tag (slim/regular/oversized) + step-1 recommender with overlay chart. Add "Was this size right?" feedback and review fit sliders. Collect return reasons from day one to build your own data.
3. **Stage 2 (after you have sales/returns data):** 2D silhouette overlay. Lightweight, brandable (raven-red outline), mobile-safe.
4. **Stage 3 (only if Stage 1 to 2 show demand and you have budget):** limited 3D mannequin for one hero product, using a self-owned or CC0/commercially licensed body (not SMPL unless licensed), lazy-loaded, with a text alternative. Budget for asset production and test on low-end Android.
5. **Skip cloth simulation.**

**Honest verdict:** the owner's idea is a valid long-term differentiator and not frivolous, but for a brand with no 3D assets and no brand awareness it is the wrong first investment. Stages 0 and 1 deliver most of the proven benefit (fit information) at a fraction of the cost, and are the prerequisite for the 3D version anyway. [INFERENCE]

---

## 6. What most competitors get wrong / where Corvo can be better (INFERENCE grounded in observations)

1. **Promo noise over clarity:** Represent's countdown at zero and prize-draw widget; Culture Kings stacked offers. Corvo: one calm strip, one offer at a time, real dates only.
2. **Display errors undermine trust:** Culture Kings "Original $0 NZD"; ALD capture showed a sort-menu error. Corvo: QA prices and states; no placeholder values.
3. **Sizing is an afterthought:** Baymard's 83%/87% finding. Corvo: measurements, model stats and recommender on every PDP.
4. **Reviews hidden or absent on the homepage** for most sites seen. For a new brand, start with honest "launch edition" framing plus early-customer fit feedback, not fake counts.
5. **Doyoueven's hero sent to a retail partner** and AU-centric free shipping: unclear NZ proposition. Corvo: NZ-first shipping, NZD, local returns, clear delivery days.
6. **Country/currency pop-ups block content** (Culture Kings, ALD). Corvo: default to NZ, no pop-up; subtle selector.
7. **Gym brands feature elite athletes**; everyday gym-goers are underserved. Corvo: real customers 18 to 35 in NZ gyms, normal bodies, sizes shown on people.
8. **Experience before shopping** (the current Corvo site's chooser page). Corvo: product on the first screen.
9. **Print-on-demand brands rarely disclose product details:** Corvo: state fabric weight, print method, lead time honestly.

---

## 7. Source list

Fetched or searched directly (read at least via extracted text or search summary):
- Baymard cart abandonment: https://baymard.com/lists/cart-abandonment-rate
- Baymard apparel size information: https://baymard.com/blog/apparel-size-information
- Baymard return-rate UX tips: https://baymard.com/blog/ux-tips-reduce-ecommerce-return-rates
- Baymard apparel research page: https://baymard.com/research/apparel-and-accessories
- Google/Deloitte Milliseconds Make Millions: https://web.dev/case-studies/milliseconds-make-millions
- Core Web Vitals: https://web.dev/articles/vitals
- NN/g F-pattern: https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
- Laws of UX: https://lawsofux.com/
- Stanford Web Credibility: https://credibility.stanford.edu/guidelines
- Coresight (returns): https://coresight.com/research/the-true-cost-of-apparel-returns/
- Loop Returns: https://www.loopreturns.com/blog/items-returned-most-often-ecommerce/
- INFORMS fit info experiment: https://pubsonline.informs.org/doi/fpi/10.1287/msom.2017.0686
- True Fit / APL: https://www.truefit.com/customer-stories/apl
- Fit Analytics case studies: https://fitanalytics.com/case-studies
- DRESSX: https://dressx.com/news/why-sizing-is-still-fashion-ecommerce-s-biggest-return-driver
- Zeekit status (secondary): https://tryva.ai/blog/is-zeekit-still-available
- ASOS Virtual Catwalk: https://www.retailgazette.co.uk/blog/2019/07/hands-asos-virtual-catwalk/
- Meshcapade SMPL licensing: https://meshcapade.com/smpl
- SMPL-X licence: https://smpl-x.is.tue.mpg.de/modellicense.html
- MakeHuman licence FAQ: https://static.makehumancommunity.org/oldsite/faq/what_changed_regarding_the_license_in_2020.html
- Ready Player Me acquisition: https://techcrunch.com/2025/12/19/netflix-acquires-gaming-avatar-maker-ready-player-me/
- three.js morph target forum: https://discourse.threejs.org/t/gltf-morph-animation-retention-limits/41762
- PlayCanvas morph size forum: https://forum.playcanvas.com/t/tricks-to-decrease-morph-target-sizes/18628
- Needle glTF compression: https://needle.gitbook.io/needle-engine/documentation/gltf-progressive/index
- Shoosmiths VTO privacy: https://www.shoosmiths.com/insights/articles/fitting-rooms-in-the-cloud-privacy-implications-of-vto-in-retail
- NZ Privacy Act principles: https://www.privacy.org.nz/privacy-act-2020/privacy-principles/
- Awwwards fashion: https://www.awwwards.com/websites/fashion/
- Instagram (public profile): https://www.instagram.com/gymshark/

Sites fetched (2026-12-05): https://www.gymshark.com/ , https://www.vuoriclothing.com/ , https://www.aloyoga.com/ , https://www.representclo.com/ , https://www.allbirds.com/ , https://pangaia.com/ , https://www.aimeleondore.com/ , https://www.roddandgunn.com/nz/ , https://www.culturekings.co.nz/ , https://www.doyoueven.com/ , https://www.gymshark.com/collections/t-shirts-tops/mens

Books (cited from knowledge, not fetched, no URLs given): Cialdini *Influence*; Kahneman *Thinking, Fast and Slow*; Ariely *Predictably Irrational*; Sharp *How Brands Grow*; Wheeler *Designing Brand Identity*; Neumeier *The Brand Gap*; Berger *Contagious*; Heath and Heath *Made to Stick*; Norman *Emotional Design*; Krug *Don't Make Me Think*; Eyal *Hooked*; Fogg Behaviour Model.

Not accessed: Alphalete, Icebreaker, Better Than Yesterday, Land-book, Behance, Dribbble, Pinterest, Mobbin, Httpster, Savee.
