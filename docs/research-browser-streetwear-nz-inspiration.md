# Browser teardown: streetwear, gym and NZ apparel sites + design inspiration

Date of session: 2026-12-05 (holiday trading period, so many banners are Christmas cut-off notices).
Method: real browser pane, own tab. Phone = 390x844 emulated, desktop = 1440x900 emulated (pane shows it scaled). Page text and structure read via DOM, layout seen via screenshots. No logins, no emails entered, no checkout. Screenshots cannot be saved, so everything below is a written description.

Legend: **[O]** observed directly on screen or in page text. **[I]** my inference. Prices are as the site showed them to an NZ visitor (often NZD, sometimes the site geolocated me to AUD/USD, flagged where so).

## 0. Coverage and honesty log (read first)

| Site | Reached? | Notes |
|---|---|---|
| Fear of God Essentials | Yes | Desktop + phone, collection + PDP |
| Kith | Yes | Phone: home, PDP, size guide, popups. Collection URLs I guessed 404'd |
| Stussy (AU site, NZ redirect) | Yes | Phone: home + PDP. Home was almost empty when I looked (hero photo then blank) |
| Carhartt WIP | Yes | Phone: home + PDP. Redirected to UK store |
| Aime Leon Dore | Yes | Desktop home only (country modal + hero). No PDP read |
| Everlane | Yes | Phone PDP (via Shopify JSON handle) |
| Pangaia | NOT visited | Ran out of budget, no data |
| Allbirds NZ | Yes | Phone home only |
| Culture Kings NZ | Yes | Phone home + PDP + try-on; desktop PDP |
| Rodd & Gunn NZ | Yes | Phone home, collection, PDP |
| Icebreaker NZ (ap.icebreaker.com) | Yes | Phone home + PDP |
| Doyoueven | Yes | Phone home + PDP |
| Glassons | Yes (partial) | Phone home only. Geolocated me to Australia (AUD prices) |
| Cotton On | NOT visited | |
| Uniqlo (NZ/AU) | BLOCKED | NZ path 404; AU site returned 403 Access Denied. Not bypassed. No Uniqlo fit tool seen |
| Ten Thousand | Yes | Phone home + PDP |
| NOBULL (Public Rec now redirects here) | Yes | Phone collection + PDP |
| Levi's NZ | Yes | Phone PDP (extra, chosen to hunt for fit tools) |
| ASOS | Yes | Phone PDP, Fit Guide sheet |
| Gymshark | Yes | Desktop-ish PDP + size guide |
| Rhone, Buck Mason | NOT visited | |
| Zara / H&M / Nike fit tools | NOT visited | |
| Culture Kings "Try On" | Opened, stopped at the photo-upload step | I did not upload a photo of anyone |
| Awwwards (fashion, e-commerce) | Yes | Lists readable, no editorial blurbs in list view |
| Httpster | Yes | Mostly studios, little apparel |
| Land-book | Yes | Has an Ecommerce / Product page category, mostly non-apparel |
| Godly | Redirected to recent.design | Image-only grid, no readable names; low value |
| Lapa Ninja (fashion) | Yes | 369 fashion examples, names readable |
| SiteInspire (fashion) | Yes | Good named list |
| Dribbble | Yes | Search page viewable without login |
| Behance | BLOCKED 403 | Not bypassed |
| Pinterest | LOGIN WALL | Modal over blurred grid; stopped |
| Instagram | LOGIN WALL | Public profile blurred behind login modal; stopped |

Other limits: **cart behaviour was not tested** on any site (I did not add items). Page-weight numbers are the browser Resource Timing totals; cross-origin assets often report 0 bytes so they under-count. Desktop first screens were only viewed on Fear of God and Culture Kings; for other sites desktop layout is not reported.

## 1. Per-site teardown

### Fear of God Essentials (fearofgod.com/en-nz)
- **First screen (collection, desktop)** [O]: slim dark announcement strip ("order by Dec 9 to guarantee U.S. ground arrival by Dec 25"), white header with tiny letter-spaced uppercase nav (FEATURED, COLLECTIONS, MENS, WOMENS, KIDS, HOLIDAY SALE), centred "FEAR OF GOD" wordmark, SEARCH / ACCOUNT / BAG on the right. Grid is 3-up, tall portrait photos on warm grey, very small caps product labels (ESSENTIALS above the name), price in light grey. 714 items on one collection.
- **Card anatomy** [O]: photo, brand tag, name, price, "SOLD OUT" tag. No swatches, no rating, no quick add.
- **PDP desktop** [O]: tall single-column image stack on the left, sticky narrow info panel on the right: brand tag, name, price, colour field, **SIZE as a dropdown ("SELECT SIZE")**, grey ADD TO CART bar, one short descriptive paragraph, then collapsed DETAILS / SHIPPING POLICY / SHARE. "Final sale, no exchanges" in caps during promo. No reviews, no size guide link visible, no model height. Recently viewed + similar styles below.
- **Phone** [O]: header collapses to hamburger / logo / search / bag. Photo is full-bleed and fills most of the first screen. Cookie consent card sits bottom, covering roughly a fifth of the screen on arrival and again on the PDP.
- **Popups** [O]: cookie card only. No email popup seen.
- **Page weight** [O]: collection page 284 requests, about 4.4 MB reported.
- **Memorable**: monochrome restraint and oversized, soft-lit photography with tiny type; the product silhouette does the selling.
- **Weakness**: dropdown size picker hides stock and sizes, zero fit guidance or reviews on a NZ$739 jacket; relies entirely on brand heat a new brand does not have.

### Kith (kith.com)
- **First screen (phone)** [O]: black/dark full-bleed hero carousel (6 slides, dots) with big serif headline "Kithmas 2026", two outlined buttons SHOP NOW / A CLOSER LOOK. **A "Welcome to Kith" country/shipping modal (ships from the US, localised currency, duties paid at checkout) opened over the hero on arrival**, with its text visually colliding with the slide text.
- **Section order** [O]: rotating campaign slides (collabs: Sith/Star Wars, Knicks, Armani, Yankees, K-Tech), each with headline, 2-line blurb, two CTAs. Editorial campaign-led, not product-led.
- **PDP phone** [O]: breadcrumb, image slides ("Slide 1 of 5"), price NZ$145 for a collab tee, labelled rows COLOR / **FIT: STANDARD** / SIZE with chips XS-XXL, "VIEW SIZE GUIDE", holiday shipping deadline block, "FINAL SALE", "Limited to 2 per customer". Tabs DESCRIPTION / SIZE & FIT / SHIPPING & RETURNS. Specs: 230 GSM cotton jersey, 100% cotton, machine wash. "Complete the Look" cards each have their own size chips and ADD TO CART inline. Related products.
- **Size guide** [O]: right-side drawer with a garment measurement table per size (body length, shoulder width, chest, sleeve length) plus numbered instructions on how to measure a garment.
- **Popups** [O]: after a few seconds on the PDP a **centred newsletter modal ("+50 Loyalty Points", photo top half, email field, Mens/Womens/Kids checkboxes)** covers about 60% of the phone screen. It also appeared on top of the size-guide drawer (stacking flaw). A chat bubble sits bottom-left.
- **Memorable**: collab-first storytelling and serif headlines on dark imagery.
- **Weakness**: three overlays (country, newsletter, chat) stack on a phone, and the popup was still visible when I opened the size guide.

### Stussy (stussy.com.au, NZ redirect)
- **Home** [O]: the chrome is the **huge hand-drawn black logo top-left (about 120px wide on phone)** and three text links (SEARCH, BAG, MENU) in a plain sans. Hero is one saturated colour-gelled portrait with no text. Rest of the home appeared blank on my visit [could be lazy-loading].
- **PDP phone** [O]: full-width photo (full-length model on seamless grey), name in small caps, price, colour name, **sizes as plain text ("XS XL")** not buttons, black ADD TO BAG bar, collapsed PRODUCT DETAILS, SIZE GUIDE, SHIPPING & RETURNS. No reviews, no model size. Product spec is terse, uppercase bullet lines.
- **Memorable**: the logo as the brand; nothing else needed.
- **Weakness**: text-only size selector and no fit info; works only because the brand is already a streetwear name.

### Carhartt WIP (UK store after redirect)
- **Phone first screen** [O]: top app-install banner ("Carhartt WIP App, now available, Download"), logo + Bag + search + menu, full-bleed dimmed photo with "The Holiday 2026 Collection". A **cookie sheet (Accept All / Necessary Only / More information) covers roughly the bottom third and reappeared on the PDP** even after I chose Necessary Only.
- **PDP** [O]: slide gallery ("1/6"), price GBP 95, colour swatch label, size options XS-XXL as buttons, "Choose Size", wishlist. Trust list: 30 days free returns, free shipping over GBP 90, delivery 3-5 working days, **"No customs fees, everything included"**. Tabs: Details / Material & Care / Size & Fit / Additional Information. Footer newsletter protected by Friendly Captcha.
- **Memorable**: gritty editorial photography and clean workwear-tag logo.
- **Weakness**: consent banner and app banner eat the phone viewport.

### Aime Leon Dore (aimeleondore.com)
- **First screen (desktop)** [O]: a **country/region modal** (currently shipping to New Zealand, NZD, Save) over a very dark macro photo of a brown leather New Balance sneaker. After closing: no headline, no CTA, only a centred "AIME LEON DORE" wordmark, tiny live line **"Queens, NY | Friday, December 04, 2026"**, search and bag icons.
- **Memorable**: macro craft shots, tiny type, a live place/date stamp that makes the brand feel like a place.
- **Weakness**: the first screen has no instruction at all; unusable without prior awareness. PDP not read.

### Everlane (everlane.com, NZD)
- **PDP phone** [O]: announcement strip, spaced-letter logo, breadcrumb, title, price NZ$81, **honest rating 3.7 stars (7 reviews)**, green chip "3 FOR $69 USD". Image carousel with progress bar. Caption "Model is 5'9", wearing a size S". Colour swatches, style, size XXS-XXL, SIZE GUIDE, ADD TO BAG. **Inline bundle builder** ("Buy 3 for $69", each colour with ADD). Description in a human voice ("I got married in this tee"). Fit block: "Relaxed fit, slightly cropped, length 22.5in" then **"Questions about fit? Size guide / Chat with an expert"**. Materials and care, factory ("made in Kandy, Sri Lanka, see the factory"), certifications. Footer "20% off first order".
- **Memorable**: radical transparency (factory, cost breakdowns in their wider brand).
- **Weakness**: low review count shown straight, which is honest but undersells a hero tee; page is long on text.

### Allbirds NZ (allbirds.co.nz)
- **Phone home** [O]: pale sand announcement bar, script wordmark, full-bleed warm-tan hero ("Holiday Gift Guide / Gift Like A Pro", **rounded gold pill CTA**), floating green chat bubble. "Free pair of socks with every shoe order" bar. Product rows show regular vs sale with "(40% off)" and a "Final Sale" tag. No popup on arrival.
- **Memorable**: warm, soft colour-matched photography and rounded pills; feels friendly.
- **Weakness**: footwear, little transferable to apparel sizing; heavy discount framing.

### Culture Kings NZ (culturekings.co.nz) [closest NZ mid-price streetwear benchmark]
- **Home phone** [O]: black rotating announcement bar with pause control, white header (hamburger, logo, search, account, bag), horizontal scroll nav (NEW, MENS, WOMENS, HEADWEAR, CLOTHING...), large collab hero (73Studio x Marvel, framed art with a small SHOP NOW), "SHOP BY CATEGORY" tab chips with a heavy condensed display face, 2-up product cards with a **"12 DROPS DAY 5" badge** and QUICK ADD. **A floating "Download our official App! GET" card sits over the bottom of the first screen.** Order: hero, categories, new arrivals, best sellers, promo tiles (Pokemon, gifting, bundles), "Just dropped".
- **Price points** [O]: tees NZ$63-100, hoodies NZ$139-189, tank NZ$69.99 (a useful ceiling and floor for Corvo's NZ$60-80 tee and NZ$120-150 hoodie).
- **PDP phone** [O]: breadcrumbs, 4:5 full-width gallery with thumbnails, brand logo + name + price + 5.0 stars "7 REVIEWS", "Qualifies for free shipping" with truck icon, colour thumbnail, **"SIZE: XS: 1 LEFT" with SIZE CHART link, size chips with a stock bar under them (red = low stock, diagonal strike = sold out)**, ADD TO BAG (wide black) beside a **TRY ON** button (sparkle icon), then **FIT CHECK slider ("Runs small / True to size / Oversized")**, then **MODEL DETAILS: name, usual size, worn size, height 180 cm, chest 98 cm, waist 79 cm**. Accordions: Description, Find in store, Delivery (postcode check), Returns, Share. Complete the look with quick add, "2 for $100" promo, newsletter "Become a VIP" (email + optional phone) at the bottom (not a popup), app download.
- **Desktop PDP** [O]: 2x2 grid of photos at left, sticky right column: brand mark, big condensed title, rating, price, size chips, ADD TO BAG + TRY ON side by side, Fit Check slider, model details.
- **Page weight** not captured.
- **Memorable**: drop numbering, condensed all-caps type, collab culture, stock-scarcity bars.
- **Weakness**: app banner + chat bubble + announcement bar crowd the phone; the Try On opens a chat-style panel that took several seconds to initialise.

### Rodd & Gunn NZ (roddandgunn.com/nz)
- **Home phone** [O]: dark green announcement strip ("Get gifting sorted. See delivery cut-offs here"), **deep maroon header and hero frame with a cream inset border**, centred serif wordmark with the hunting-dog crest, hero carousel "Gunn Gifts / For the Gunn guy" with underlined text CTA. Then "Gunn Multi Buys: save when you buy 2 or more" with prices on tiles (Tee 2.0 NZ$49, polos NZ$59, chino shorts NZ$99). Cookie notice faint at bottom.
- **Collection** [O]: page title in serif "Shorts", outlined FILTERS and SORT BY buttons, 2-up/1-up grid toggle, tall studio shots on light grey, centred serif product names, price, round colour swatch dots, "BUY 2, SAVE $60" label, rating with count on some cards.
- **PDP phone** [O]: breadcrumb bar, large product shot, serif title, price NZ$129, **4.7 stars (508 reviews)**, blue "BUY 2, SAVE $60", colour swatches (12+), waist sizes 28-44 as boxes, SIZE CHART, QTY, ADD TO CART, FIND IN STORE, **"or 4 payments of $32.25" (BNPL line)**, loyalty 10% off prompt, accordions: Description, Size & Fit, Designer Notes, Click & Collect, Delivery & Returns, Reviews. Trust strip: free domestic shipping, 30 day returns, "Proudly Kiwi, since 1946". Complete the look and "You may also like" with ratings.
- **Memorable**: heritage palette (maroon, cream, dark green) and serif voice; multi-buy mechanic as a real selling device.
- **Weakness**: reads dated and formal for an 18-35 gym buyer; palette is not transferable.

### Icebreaker NZ (ap.icebreaker.com/en-nz)
- **Home phone** [O]: black strip ("Shipping in 3-5 business days", free over NZ$99, 10% off first order, rotates), logo + "Move to natural", **full-bleed autoplay video hero with mute and pause buttons**, headline "The lightest layer. The longest runs." with two outlined CTAs (Shop Women's / Shop Men's). Below: gift sections, "Merino for every way you move" by activity (hiking, running, everyday, snow), then education links (get to know merino, T-shirts guide, care, repair station, sustainability).
- **PDP phone** [O]: NEW tag top-left, heart top-right, dot pager, breadcrumb, title, 5 stars (2 reviews), NZ$129.99, colour swatch. Benefit blocks (odour, moisture, washable, temperature). Reviews + Q&A, rating histogram, review search/filters. **A real review says "the sizing is generous, I am a S on the chart..."** [O], i.e. fit feedback appears in reviews, not in a tool.
- **Memorable**: fibre story, repair station, activity-led navigation.
- **Weakness**: only 2 reviews on a hero tee and the size info is buried below the fold.

### Doyoueven (doyoueven.com)
- **Home phone** [O]: royal-blue scrolling ticker "Drop 13 is live, new fits, fresh colours, only at Big W", logo with slash mark, heart/bag/menu, saturated pastel hero with italic condensed headline "Your summer starts here" + "SHOP NOW" pill. Cards use a mint "New" pill and **list available sizes (S M L XL XXL) on the card itself**, "Ships from 7th Dec" tag, "+3 more" colours, "Sold out" labels. Prices in local AUD-style numbers: hoodie 87, oversized hoodie 112, shorts 69.
- **PDP phone** [O]: dot pager gallery, "Regular Fit" and "New" tags, honest **pre-order notice ("begins shipping 7th December")**, benefit headline "One short. Every occasion." with 4-way stretch, mesh liner, zip pockets, colour, sizes S-XXL, SIZE GUIDE, "Select your size" button, complete the look with its own quick add, "Pay in 4 instalments", free shipping over $99, "Fast and easy returns". Vertical **"In stock reminder" tab** on the left edge and a floating **"Rewards" pill** bottom right.
- **Memorable**: fitness-meets-fashion with Australian retail partnership and numbered drops.
- **Weakness**: two floating widgets cover the photo on phone.

### Glassons (glassons.com)
- **Phone** [O]: **three overlays on the first screen**: top "Choose your country" panel (it guessed Australia), bottom "Download our app for 15% off" sheet with two buttons, and a rotated "Join for 15% off" tab on the right edge. Hero is a full-bleed beach photo with script type "Summer '26". Prices shown in AUD to me. Womens-only, not reviewed further.
- **Weakness**: worst overlay stack I met; the product is barely visible.

### Ten Thousand (tenthousand.cc) [closest gym-brand benchmark]
- **Arrival** [O]: a **full-screen dark takeover popup on phone**: "You've got 15% off. To claim, let us know: how do you train? Running / Lifting / Hybrid", email field, white pill SUBMIT, tiny X top right. It came back on the PDP after I tapped something. Behind it: moving ticker "Free shipping on orders of $150+ / Free returns & exchanges", logo with X mark.
- **PDP phone** [O]: breadcrumb, **all-caps condensed title, price, mono-type tagline "Heritage performance", 5 stars "19 reviews" above the photo**, 1/6 gallery counter, **sticky black pill "SELECT SIZE" at the bottom of the screen**. Specs: colour tabs (core colours, limited edition), SIZE with a SIZE GUIDE link and "Not sure of your size? See the size chart", trust bullets (free shipping, free returns & exchanges, quality guarantee, "developed and tested by athletes"). Long benefits (425 GSM French terry, odour-block, pre-shrunk, "classic fit with slightly dropped shoulder"), features list, materials and care.
- **Pricing seen** [O]: heavyweight hoodie 336, shorts 242, probably NZD conversion [I].
- **Memorable**: gym-first language ("session carry" pockets), mono type accents, quiz-flavoured discount capture.
- **Weakness**: popup is a hard gate on a phone before any product is seen.

### NOBULL (formerly Public Rec; publicrec.com redirects to nobullproject.com)
- **Collection phone** [O]: sky-blue announcement bar, logo, tab nav (WOMEN MEN NUTRITION GIFTS SALE), H1 "Men's Lifestyle Collection", thumbnail row of "hero products" (Dealmaker 5-Pocket, Chino+, Adapt Tee), "Filter & Sort" left with item count and 2-up/1-up toggle right. **Card anatomy:** black "40% OFF" chip top-left, "+" quick add top-right, small star + rating bottom-right of the image, colour dots, name, subtitle, price with strike-through and red "Gear Up. 40% Off." line.
- **PDP phone** [O]: big photo with **overlay caption "Dilon is 6'0" and wears a size Medium"**, big black display title "Adapt Tee", subtitle, 4.8 stars (169), NZ-converted price 115, colour swatches (Essentials), "Limited quantities", US size row with SIZE GUIDE, sold-out sizes labelled, qty, **sticky BUY NOW bar fixed bottom**, "hey, before you keep scrolling" trust strip (free shipping over 99, 30-day money back), "Complete your kit" bundles. Marquee chips "ATHLETIC FIT / BREATHABLE / 4-WAY STRETCH". Specs: fit "Athletic fit with room to move", fabric 67% recycled poly / 28% lyocell / 5% elastane. **"It's all in the details" attribute bars: Stretch HIGH, Weight LOW, Softness HIGH, Structure MEDIUM, Breathability HIGH.**
- **Memorable**: attribute meters turn fabric feel into something scannable.
- **Weakness**: US-centric sizing (US SIZE label) and a dense, long PDP.

### Levi's NZ (levis.co.nz) [extra]
- **PDP phone** [O]: black strip "Shipping flat rate $15 on all orders", red batwing logo, sticky **ADD TO BAG bar fixed at the bottom**, 10 images, caption **"Model 1: wearing size 27, normally a size 26. Model 2 is 5'6", waist 27", wearing 27"**, waist boxes 23-32 with length, SIZE GUIDE, FIND IN STORE, **estimated delivery date range ("Wed, December 09 - Tue, December 15")**, flat rate, 30-day returns, secure checkout, RedTab loyalty. "How it fits" copy tells you to **size up 1-2 sizes for a looser fit**. No tool.

### ASOS (asos.com) [extra, fit UX]
- **PDP phone** [O]: image overlay "Model: 187cm, wearing M, chest 40", **size options carry the measurement in the label: "S - Chest 38 | M - Chest 40 | L - Chest 42 | XL - Chest 44, out of stock"**, "How does this fit?" button, Size Guide link, BNPL line ("4 interest-free payments of NZD 13.50"), "Buy the look", "People also bought", delivery and returns (returns fee charged).
- See fit section below for the Fit Guide sheet.

### Gymshark (gymshark.com) [extra, gym-brand benchmark]
- **PDP** [O]: "Arrival Oversized T-Shirt" at US$26, tag "the essentials", **"Oversized Fit" label**, 3.8 stars (76) shown as-is, one-line use tag "Designed for lifting, running and HIIT", colour thumbnails of the model in every colour, size grid XS-3XL, size guide, "Pay in 4 interest-free payments of $6.50", free delivery over $75, XP rewards. Desktop gallery is a stacked 2-up photo wall next to a sticky panel. "Are you in the right place? ROW / US" popup on arrival.
- **Size guide** [O]: simple modal table with a **in/cm toggle and body measurements, e.g. chest 94 cm / waist 75 cm = XS, then +5 cm per size to XXXL 124 / 105**. Simple, but this is the exact data a mannequin tool would need.

## 2. Comparison table

| Site | First-screen clarity | Size guidance quality | Mobile PDP quality | Motion level | Popups on phone | Standout idea |
|---|---|---|---|---|---|---|
| Fear of God Essentials | Medium (image-first, tiny type) | Weak (dropdown, no guide) | Good photography, thin info | Low | Cookie card only | Silhouette-led monochrome |
| Kith | Medium (campaign slides) | Good (garment table drawer, Fit label) | Good | Medium (carousel) | 3 stacked (country, newsletter, chat) | Complete-the-look with inline sizes |
| Stussy | Low (no text) | Weak (text sizes) | Clean, minimal | Low | None seen | Logo as the whole UI |
| Carhartt WIP | Medium | Medium (Size & Fit tab) | Good, spoiled by banners | Low | App banner + big cookie sheet | "No customs fees" line |
| Aime Leon Dore | Low (no headline) | Not read | Not read | Low | Country modal | Live place/date stamp |
| Everlane | High | Good (fit block, size guide, chat) | Strong | Low | None on PDP | Honest rating, bundle builder |
| Allbirds NZ | High | Not read | Not read | Low | Chat bubble | Warm pills and palette |
| Culture Kings NZ | High | **Very good** (stock bars, Fit Check slider, model chest/waist, Try On) | **Strong** | Medium | App card, chat | Fit Check + stock bars |
| Rodd & Gunn NZ | High | Good (size chart, Size & Fit tab) | Strong | Low | Cookie only | Multi-buy + heritage palette |
| Icebreaker NZ | High | Medium (reviews carry fit) | Good | Medium (video) | None seen | Activity-based navigation |
| Doyoueven | High | Medium (sizes on cards, guide) | Good | Medium (ticker) | In-stock tab + rewards pill | Sizes on the product card |
| Glassons | Low (overlays) | Not read | Not read | Low | 3 overlays | (none) |
| Ten Thousand | Low until popup closed | Medium (chart link) | **Strong** (reviews up top, sticky pill) | Medium (ticker) | **Full-screen takeover** | Sticky "Select size" pill |
| NOBULL | High | Medium (model caption, athletic fit, guide) | **Strong** (sticky buy, attribute bars) | Low | None seen | Fabric attribute meters |
| Levi's NZ | High | Good (normally-a-26 caption, size up advice) | Strong | Low | None seen | Delivery date range |
| ASOS | Medium | **Very good** (chest in size label, Fit Guide scale) | Strong | Low | None seen | Same model in 5 fit levels |
| Gymshark | High | Medium (cm table with toggle) | Good | Low | Region popup | "Designed for" use tag |

## 3. Fit and size tools I actually used

I found **no body-measurement mannequin tool** on any reachable NZ or streetwear site. Uniqlo (blocked, 403), Zara, H&M and Nike fit tools were not reached. What I did open:

### 3a. Culture Kings "TRY ON" (phone)
1. Tap TRY ON (sparkle icon, white button next to ADD TO BAG on the PDP).
2. A full-height panel opens, shows a spinner with the text "Initializing chat" (about 3 seconds).
3. Screen titled "Upload Image": "Ready to see how this product looks on you? See how every product looks on you, with just one click" and one black button **Upload your photo**.
4. I stopped here (would require uploading a personal photo).
- Questions asked: 0. Body figure: the shopper's own photo (AI try-on) [I: likely generative]. Accuracy claim: none stated. Friction: needs a face/body photo, no explanation of storage or privacy visible, panel loaded like a chat widget. Phone feel: full-screen, easy to dismiss with an X.

### 3b. Culture Kings Fit Check + Model Details (phone and desktop)
- Passive slider "Runs small | True to size | Oversized" with a marker per product (the Loiter zip hoodie marker sat at the Oversized end). Zero input from the shopper. Model block: "Model Malebo normally wears size M top... Height 5'9 (180 cm), Chest 38in (98 cm), Waist 31in (79 cm)". One tap, always-visible, very fast. **This is the cheapest, highest-value fit aid I saw.**

### 3c. ASOS "How does this fit?" Fit Guide (phone)
1. Tap "How does this fit?" under the price.
2. A dark sheet slides up titled "Fit Guide".
3. It shows the garment's fit name (OVERSIZED) with two outlined chips (GENEROUS FIT, DROPPED SHOULDER), then **a looping model video (6'1"/186 cm, wearing M) turning front to back**.
4. Below is a **FIT SCALE: five thumbnails of the same model in Muscle, Slim, Regular, Relaxed, Oversized**, so you can see where this garment sits.
5. CTA "Shop all oversized".
- 0 questions. No body figure of the shopper. It teaches fit vocabulary visually. Combined with size labels that include the measurement (chest 38/40/42/44) this is a strong pattern. Phone feel: lovely, one tap, instantly understood.

### 3d. Gymshark size guide modal (desktop)
Tap Size Guide, modal with in/cm toggle and a Chest / Waist table (XS 94/75 up to XXXL 124/105). No figure. Friction minimal. This is the "body measurement -> size" mapping, in 5 cm steps.

### 3e. Kith size guide (phone)
Right-hand drawer, per-product garment measurements (body length, shoulder, chest, sleeve), plus numbered how-to-measure steps. Accurate but homework: shopper must measure a garment they own.

### 3f. Levi's / Rodd & Gunn / Everlane / NOBULL (passive aids)
Model height and worn size caption, "normally a 26 wearing 27", "size up 1-2 sizes for a looser fit", fit tag (Athletic / Relaxed / Regular), "Chat with an expert". All zero-question.

### Lessons for Corvo's mannequin idea
1. **Observed gap**: nobody I could reach offers "set your measurements, see a mannequin in the size." Differentiator for an unknown brand, but see the risks.
2. **Keep input to 2-3 fields** (height + chest or weight + usual fit preference). Every competitor I met asks zero questions; each added question is a drop-off point [I].
3. **Honest model data first.** Culture Kings and Levi's prove height + chest + waist + "wears size X" captions already do most of the job. Ship this on every PDP before building the tool.
4. **Show fit categories visually** (ASOS Fit Scale). A mannequin can render Slim / Regular / Oversized of the same tee for the same body; that is the real value of a figure, not guessing the size.
5. **Do not claim accuracy** you cannot prove; nobody I saw stated a percentage. Use wording like "based on our garment measurements" and show the numbers (garment width vs your chest) [I].
6. **Reuse the size-guide data**: Gymshark's body-to-size table and Kith's garment table are exactly the lookup the tool needs. Keep it on the PDP, not behind a separate page.
7. **No photo upload.** The Culture Kings try-on needs a selfie; for 18-35 phone buyers and an unknown brand that is a trust cliff [I].
8. **Phone**: use a bottom sheet or full-screen step with big chips (ASOS sheet pattern), remember the values locally, and place the entry point next to the size chips (Culture Kings placed TRY ON beside ADD TO BAG).
9. **Performance**: a 3D mannequin must not slow the PDP; load it on tap only [I]. Reference weights: Fear of God collection ~4.4 MB, Gymshark PDP 188 requests (under-reported bytes).

## 4. Inspiration gallery list

Reachable sources and what they showed. URLs are the ones I opened or read from lists.

| # | Site / design | URL | Borrow |
|---|---|---|---|
| 1 | Palace Skateboards (listed on Awwwards fashion) | https://palaceskateboards.com | Floating black pill nav (logo, Web shop, Shops, Advice, Cart); bold condensed italic link list on a photo; yellow "View shop" button; deadpan voice ("Boring stuff", "Advice") |
| 2 | Sail Racing (Awwwards e-commerce) | https://sailracing.com | Dark full-bleed expedition imagery with small centred caps title + "Explore" eyebrow; cookie panel with 4 toggles, marketing off by default |
| 3 | Aime Leon Dore | https://www.aimeleondore.com | Macro product crop hero, tiny type, live place/date stamp |
| 4 | Stussy | https://stussy.com.au | Logo as dominant UI, three text links, nothing else |
| 5 | Culture Kings NZ | https://www.culturekings.co.nz | Drop badges, stock bars on sizes, Fit Check slider, model details |
| 6 | NOBULL | https://nobullproject.com/products/mens-adapt-tee-black | Attribute meters, overlay model caption, sticky buy bar |
| 7 | Ten Thousand | https://www.tenthousand.cc | Reviews above the photo, sticky "Select size", gym-specific feature language |
| 8 | ASOS Fit Guide | https://www.asos.com (any tee PDP) | Fit scale of the same model in 5 fits, chest in size label |
| 9 | Everlane | https://www.everlane.com | Honest rating, inline bundle builder, factory transparency |
| 10 | Rodd & Gunn NZ | https://www.roddandgunn.com/nz/ | Multi-buy ladder; framed hero with inset border; Kiwi proof line |
| 11 | Doyoueven | https://www.doyoueven.com | Sizes on the card, pre-order honesty, "Drop 13" numbering |
| 12 | Gymshark | https://www.gymshark.com | "Designed for lifting, running, HIIT" use tags; cm table with toggle |
| 13 | Icebreaker NZ | https://ap.icebreaker.com/en-nz | Activity-led categories, repair/care education |
| 14 | Dribbble "streetwear ecommerce website" | https://dribbble.com/search/streetwear-ecommerce-website | Concept shots: neon-lime and black collage layouts, orange/black "Ruckus" device mockups, big condensed type over photo. Study composition, not the template look |
| 15 | SiteInspire fashion category | https://www.siteinspire.com/websites/category/fashion | Named finds: Denim Tears, JW Anderson, Sezane, Heliot Emil, No Fear, Virgil Abloh Archive, Akke Knitwear, Estudio Niksen (not visited live, listed only) |
| 16 | Awwwards fashion | https://www.awwwards.com/websites/fashion/ | 3,400+ entries; names seen: Atticus Finch Clothing, Almada Label, Deadly Ponies, Patike Webshop, Infinity Socks, Thebe Magugu (list view only, not opened) |
| 17 | Awwwards e-commerce | https://www.awwwards.com/websites/e-commerce/ | Names seen: Sour Boys, Tonal, Mayhem Wheels, Vonder, Sease (not opened) |
| 18 | Lapa Ninja fashion | https://www.lapa.ninja/category/fashion/ | 369 pages; names seen: Posthmn Lab, Odd Ritual, Stel Stores, Line of Sight, Alter Geneva (list only) |
| 19 | Land-book product pages | https://land-book.com/design/product-page | Useful category filter ("Product page", "Product listing"); content mostly non-apparel (one Organic Basics entry) |
| 20 | Httpster | https://httpster.net | 3,100 sites, mostly studios; one merch store (ShopMrBeast). Low yield for apparel |

Not usable: Godly (redirected to a captionless image grid), Behance (403), Pinterest (login modal; blurred thumbnails behind it showed dark pages with huge condensed caps like "Built heavy. Cut to last." and "Wear your idea"), Instagram (login modal over a blurred profile).

## 5. Trends

### Recurring patterns I actually saw
- **Oversized or condensed display type over photography** (Culture Kings headings, Dribbble streetwear shots, Pinterest thumbnails, Doyoueven italic headline). Seen everywhere.
- **Dark, full-bleed hero photography** (Sail Racing, ALD, Kith, Fear of God). Suits a dark raven brand.
- **Marquee / ticker text** in announcement bars (Doyoueven, Ten Thousand). Cheap and common.
- **Floating or pill navigation** (Palace). Rare, distinctive.
- **Sticky buy/size bar on phone** (Ten Thousand, NOBULL, Levi's). Now standard.
- **Sticky product panel beside a stacked photo wall on desktop** (Fear of God, Culture Kings, Gymshark).
- **Mono or tech accent type** for labels (Ten Thousand tagline and reviews).
- **Neon lime/orange + black** concept layouts (Dribbble). Looks like a UI kit [I].
- **Video-first hero** (Icebreaker, Sail Racing). Heavy.
- Bento grids, grain and 3D heroes were NOT clearly seen on the real stores I visited; I did not open the Awwwards 3D-heavy winners, so I cannot judge them.

### Use for Corvo
- Dark hero with real gym or Auckland photography, large condensed type, small caps eyebrow lines (works with the raven).
- Logo as the strongest element (Stussy, Palace): the raven with the red eye can carry the header.
- Honest model block on every PDP (height, chest, waist, size worn) plus a Fit Check slider.
- Sticky "Select size" / Add to bag bar on phone.
- Fabric attribute meters (NOBULL) and a "designed for" tag (Gymshark).
- Numbered drops with stock bars (Culture Kings) for a small run: scarcity is real and gives launch buzz.
- Distinct voice and a live detail (ALD date stamp, Palace "Advice") that cost no performance.

### Avoid
- **Stacked popups on phone** (Glassons, Kith, Ten Thousand takeover): the data shows how bad it gets.
- **App-download banners** for a brand with no app (Culture Kings, Glassons, Carhartt).
- **Neon-lime plus black UI-kit looks** and generic "Upgrade your style" copy (Dribbble): reads as template.
- **Autoplay video heroes** for a first release (weight, mute button hassle).
- **Dropdown-only or text-only size pickers** (Fear of God, Stussy) as a default.
- **Final sale with no fit help** on a first-time brand.
- Heavy 3D or WebGL as the main shell: the 3D budget should go to the fit tool only [I].

### Suitability for a small NZ gym brand
Big type, dark hero, sticky phone bar, honest model data, drop numbering: **yes**. Marquee text: **fine in the announcement bar only**. Video: **small and optional**. Grain/bento/3D shell: **skip**. Pill floating nav: **optional, cheap flair**.

## 6. What makes a clothing site memorable (observed evidence)

1. **A logo that is the interface**: Stussy's hand-drawn mark is most of the chrome; Palace's pill nav. [O]
2. **A place/time stamp**: ALD's "Queens, NY | Friday, December 04, 2026" under the wordmark. [O]
3. **A voice**: Everlane ("I got married in this tee"), Palace ("Boring stuff"), Rodd & Gunn ("Proudly Kiwi, since 1946"), Ten Thousand ("session carry"). [O]
4. **Drop culture**: Culture Kings "12 drops day 5", Doyoueven "Drop 13", Kith's named campaigns. [O]
5. **Making fabric legible**: NOBULL attribute bars. [O]
6. **A signature palette**: Rodd & Gunn maroon + cream + green, Doyoueven electric blue ticker, Allbirds sand and gold. [O]
7. **Product craft shots**: ALD macro crop, Fear of God quiet silhouettes. [O]
8. **One interaction that shows care**: Culture Kings stock bar under sizes, ASOS fit scale. [O]
9. Counter-evidence: the sites with the most overlays (Glassons, Kith) are the least memorable per unit of effort; clutter hurts [I].

## 7. Concrete recommendations for Corvo (15)

1. **Put model data on every PDP**: name, height, chest, waist, size worn (Culture Kings, Levi's, NOBULL caption on the image).
2. **Add a Fit Check slider** (Runs small / True to size / Oversized) per product (Culture Kings).
3. **Show size chips, not a dropdown**, with stock bars and strike-through for sold out, and "XS: 1 left" text only when true (Culture Kings; avoid Fear of God's dropdown).
4. **Label sizes with the measurement** ("M - Chest 40") for tees and hoodies (ASOS), and add a cm/in toggle size guide with body measurements (Gymshark).
5. **Sticky bottom "Select size / Add to bag" bar on phone** (Ten Thousand, NOBULL, Levi's).
6. **Put rating and review count under the title above the photo** once you have real reviews; show honest numbers even when low (Ten Thousand, Everlane). Until then show "model size and fit notes" instead; do not fake reviews.
7. **Build the mannequin as a tap-to-open bottom sheet with 2-3 inputs**, rendering the same tee as Slim / Regular / Oversized on the user's body (ASOS Fit Scale + your idea). No selfie upload (Culture Kings try-on is the cautionary pattern).
8. **Use a short, non-blocking email capture**: a footer or end-of-PDP block like Culture Kings' "Become a VIP", never a full-screen takeover (Ten Thousand) and never stacked with other overlays (Kith, Glassons).
9. **No app banner, no country popup** unless required; detect NZ and set NZD silently (ALD and Glassons both interrupt first load).
10. **Trust strip near the button**: free shipping threshold, 30-day returns, "NZ made/designed" proof line, NZ delivery date range (Levi's date range, Rodd & Gunn "Proudly Kiwi", Carhartt "no customs fees"). Add a BNPL line ("4 payments of NZ$X") because Rodd & Gunn, ASOS, Gymshark and Doyoueven all show one.
11. **Number your drops and show real scarcity** (Culture Kings badges, Doyoueven pre-order honesty), which suits a small first run and helps hype.
12. **Dark hero with a condensed caps headline, small caps eyebrow, one clear CTA** (Sail Racing, Culture Kings condensed face), using real training photography; let the raven logo be large in the header (Stussy/Palace).
13. **Make fabric tangible**: attribute meters (Stretch, Weight, Softness, Structure) and a one-line "Designed for lifting / running / HIIT" tag (NOBULL, Gymshark).
14. **Price with a multi-buy ladder for tees** (Rodd & Gunn "Buy 2, save $20", Culture Kings "2 for $100"); keep Corvo tees at NZ$60-80 and hoodies at NZ$120-150 which sits between Doyoueven/Gymshark volume pricing and Culture Kings NZ$88/NZ$139-189.
15. **Give the site one signature detail that costs no weight**: a live Auckland time/date stamp under the wordmark (ALD), or a deadpan voice section (Palace "Advice") rather than a heavy 3D shell. Spend the 3D budget on the fit tool and lazy-load it.

## 8. Observed vs inferred summary
Everything marked [O] was on screen or in page text during this session. Items marked [I] are my reading (for example that the Try On is generative, that cross-origin weight is under-counted, that Dribbble shots look like UI kits). I did not verify any brand's claims about accuracy, conversion or return rates.
