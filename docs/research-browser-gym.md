# Browser teardown: gym and athleisure e-commerce (Dec 2026)

Method: real in-app browser, own tab, desktop 1440x900 and phone 390x844. Screenshots were taken at a small pane scale and some came back blank, so many findings come from the DOM text, `performance` API and a few screenshots. **Observed** = seen or read on the page. **Inferred** = my judgement. No logins, no emails, no checkout. Where I clicked "Add to bag" it was only to see the size-error or size-sheet state.

## Honest coverage note

| Site | Reached? | Depth |
|---|---|---|
| Gymshark (US store, geo popup) | yes | desktop home, collection, PDP, size guide; mobile PDP and add-to-bag sheet. Mobile home and cart page NOT seen. |
| Alphalete | yes | desktop home, collection, PDP, size guide; mobile PDP. Cart NOT seen. |
| Lululemon NZ | yes | mobile home, collection, PDP, True Fit sheet; desktop home first screen only. |
| Vuori | yes | desktop home, collection, PDP, fit tool; mobile PDP and popup. |
| Alo Yoga (NZ) | yes | mobile home, collection, PDP; desktop NOT seen. |
| Represent | yes | mobile home overlays, PDP. Collection NOT seen (guessed URL 404). Desktop NOT seen. |
| Gym King NZ | yes | mobile home, collection text, PDP. Desktop NOT seen. |
| Myprotein NZ | yes | mobile collection and PDP. Desktop NOT seen. |
| Fabletics | partial | mobile home only (welcome chooser). No PDP. |
| Under Armour NZ | partial | only a 404 page plus its header and a product list. No PDP. |
| Nike NZ | partial | nike.com/nz has no online store (see below). |
| Bam Bam Clothing | NO | `bambamclothing.com` failed TLS (cert not trusted); `.co.nz` would not load. Skipped. |
| Better Than Yesterday | NO | guessed domain would not load. Skipped. |
| Lorna Jane, Ten Thousand, Rhone, Muscle Nation | NOT tried | ran out of time. |

Not measured anywhere: seconds-to-understanding (estimated from first-screen content), real load time, layout shift numbers, cart drawers and free-shipping bars (no cart drawer was reached, so section 5 is mostly empty and flagged). Transfer sizes come from `performance.getEntriesByType('resource')` shortly after load (can undercount cross-origin items and later lazy loads).

---

## 1. Gymshark (US store)

1. **First screen.** Desktop: a slim grey announcement bar (rotating: shipping over US$75, student 12% off, refer-a-friend, extended returns), a nav row with Women / Men / Accessories / Explore on the left, centred wordmark, a grey search field with the text "What are you looking for?", and wishlist / account / bag icons on the right. The hero is a framed dark rounded video of a female lifter, headline "NEW IN: APEX X ANALIS" in condensed bold caps, two buttons (white filled "Shop Now", outlined "Explore The Collection"), with mute and pause controls. It reads as "gym clothes" in about 2 seconds (inferred), but it is a campaign shot, not a price or product. Overlays on arrival: a cookie bar with "OK, Thanks!" and a black "Are you in the right place?" country card (ROW / US) at bottom right.
2. **Below fold.** (Order from headings.) New-in carousel, "Popular right now", gifting, bestsellers, "GSLC Miami: our first ever public gym" (brand/community story), shop by activity ("How do you train?": lifting, HIIT, running, pilates, rest day), "Wait there's more" editorial (guides, blog tiles: leggings guide, shorts guide, training articles), SEO copy block. About 6,700px tall on desktop. 2 videos, 257 images.
3. **Category (men's tees).** 302 products. The page opens with a big title, a short SEO paragraph with "See more", then a **carousel of fit categories with one-line voice descriptions** (Compression: "Super tight fit, like a second skin"; Muscle; Tank; Short sleeve; Oversized "The most versatile fit around"; Graphic; Stringers). Below, a left sticky filter sidebar ("Filter & Sort", Clear All): Sort (price low/high, relevancy, newest, discount), Product Type, Size, Features, **Fit**, Activity, Collection. 4-column grid on desktop. Card: model photo on warm beige, heart top right, colour swatch row (squares, "+23" overflow), name, star + rating (e.g. 4.4), a grey descriptor line "Boxy Fit - Black" (**fit is part of the card title**), price. Tags such as "made for lifting" sit on the image bottom-left.
4. **PDP (Arrival Oversized T-Shirt, US$26).**
   - Gallery: desktop 2-column image grid with a thumbnail rail on the left, clickable zoom, 5 images. At first paint the whole gallery was blank grey placeholders (observed on desktop and phone).
   - Buy box: small tag "the essentials", title in condensed caps, grey "Oversized Fit" under it, price left and ★3.8 (76) right, 2-line description with "Learn more", colour thumbnails (photo thumbnails, not dots), then "Select a size" and "Size Guide" link.
   - **Size picker.** Desktop: a bordered grid of square cells, labels bottom-left in small type (XS S M L XL XXL 3XL). On the phone it is 4 columns with the same outlined squares. Selected = solid black cell with white text. Error state: a small red "Please select a size" line between the grid and the button (easy to miss). On the phone, tapping "Add to bag" opens a **bottom sheet that lists every size with its own Add to bag button** (quick-add), so the user does not pick a size on the page.
   - Size guide opens as a right drawer: just an in/cm toggle and a **Chest and Waist table only** (XS 94/75 to 3XL 124/105 cm). No "how to measure", no model info in the drawer. I did not find "model is X tall" text on the PDP (inferred absent).
   - Social proof: "4.7k people viewed this in the last 24 hours" pill on the image. Reviews section: 3.8 average, 76 reviews, a rating histogram, value/quality sliders, "79% recommend", filters by Rating / Activity / Age / Workout Frequency, verified buyer + loyalty XP tag per review.
   - Trust: Afterpay-style "Pay in 4" line under the button, free delivery over US$75, express option, "Delivery & Returns" accordion, "Purchasing earns 208 XP" loyalty line. "You might like" recommendations, "Recently viewed".
   - No sticky add-to-bag bar on the phone (no fixed elements found).
5. **Cart.** Not reached (see coverage). Mobile add-to-bag opens the size sheet above.
6. **Performance.** Home: about 20 requests at first read, much more later; PDP on phone: 185 requests, ~514 KB transferred early. On the phone PDP the first screen was: app-install banner, announcement bar, header, then a **grey empty gallery** with the country modal covering the bottom third (three stacked intrusions, observed). On desktop the country card sat directly on top of the size picker and covered it (observed), so I had to close it to click a size.
7. **Memorable / weakness.** Memorable: fit names written in plain gym voice ("will make your arms look massive"), "Fit" shown on every card, and a workout-based taxonomy. Weakness: the size guide is a bare two-column table, and chrome (app banner, geo card, cookie bar) buries the product on phone.

## 2. Alphalete

1. **First screen.** Desktop: black announcement bar "free domestic shipping over $120", help / wishlist / join-us links, a white header with the wordmark left and WOMEN / MEN dropdowns, a country label, search / account / bag icons. Hero is a full-bleed outdoor photo of two women in dark jumpsuits, huge headline "THE WINTER EDIT", sub-line "New colors, new fits, same standard.", a ghost pill "SHOP WOMEN'S NEW". **The first thing on screen was a centred email modal ("Your welcome offer is waiting", "Who are you shopping for?": three red buttons Women's / Men's / Both, tiny text link "No, I'd rather pay full price"), plus a chat bubble bottom right.** (Observed.) The modal asks for a gender before the email, which is a segmentation trick.
2. **Below fold.** New arrivals carousel (women's/men's tabs), "Popular categories", "Finish strong" tiles, bestsellers. ~6,800px tall, 4 videos, 311 requests, 4.2 MB transferred (largest asset ~310 KB, so images are well compressed).
3. **Category (men's shirts).** 60 products ("Showing 50 of 60"), load-more style. Filter by Size, Colour, Product Type, **Fit**, Collection, Price in a left column. **Each colourway is its own product card** (name, "Men's Short Sleeve Shirt", colour name, price, "REGULAR PRICE"), `NEW` badge on nearly everything (this dilutes the badge). Content fades in on load (cards were invisible for ~1 second).
4. **PDP (Aged Wash Tee, US$48).**
   - Desktop layout: vertical thumbnail rail of 5+ images at left, a large single image with an arrow, buy box on the right. Mobile: horizontal swipe carousel with the next image peeking, dots, and **a white pill over the image bottom-left: "Caleb is 6'1" wearing a size L"** (the model note repeated 7 times in the DOM, once per slide).
   - Tags in outlined chips: `NEW`, `OVERSIZED`. Title in heavy caps, rating "0.0 (0)" visible (a brand-new product with no reviews shows a 0, which is a trust leak).
   - Colour swatches: small squares. Size picker: small outlined pill buttons. **Sold-out sizes are greyed with a strike and a bell icon (notify me); here XS to XXL were all sold out in this colour** (observed; the page still shows "ADD TO CART" in black).
   - Size guide: drawer/modal with "How to measure" for chest and waist (with plain-language instructions), in/cm toggle, chest and waist **ranges** (S 37-39, L 42-45 in).
   - **"Fit Suggestion" block** under the button: "This item has an oversized fit. Caleb is 6'1"/185.4cm, wearing a size L with a 42"/106.7cm chest." (model height plus model chest). Accordions: Materials and washing, Description ("why we made this"). Highlights bullets (heavyweight cotton jersey, pre-shrunk).
   - Pay-in-4 (Shop Pay) line under the button. "You may also like" of 8 other colourways.
   - Mobile: a **sticky full-width black pill "ADD TO CART"** at the bottom (observed).
5. **Cart.** Not reached.
6. **Performance.** See above. On a second visit in the same session, no email modal appeared on the PDP.
7. **Memorable / weakness.** Memorable: the "Caleb is 6'1" wearing L" caption pattern and a clear OVERSIZED fit tag, plus the segmenting welcome modal. Weakness: zero-review stars shown as 0.0, every item labelled NEW, and the modal is the very first thing a new visitor sees.

## 3. Lululemon NZ

1. **First screen.** Phone: announcement carousel with arrows (free express shipping if you sign up; 10% off for signing up), header (hamburger, wordmark, account, wishlist, bag), **a permanent bordered search field "Search gear, activity"** under the header, the word "lululemon" as a page title, then a full-width photo of a man and a woman against a grey backdrop (calm, bright colour on dark neutrals), and two full-width outlined buttons "WOMEN'S WHAT'S NEW" / "MEN'S WHAT'S NEW". Desktop: small utility links (Track order, Gift cards, Email signup, Stores, NZ region), main nav WOMEN / MEN / ACCESSORIES / WHAT'S NEW / COMMUNITY, outlined search box, Sign In, heart, bag. Hero is a still, no video autoplay seen. Understandable in ~2 s (inferred). No intrusive popup observed on arrival (a location picker exists in the DOM).
2. **Below fold.** "Must haves" bestsellers carousel with "Quick add", editorial, community/ambassador content, footer email signup that asks "I usually shop for: Women / Men". ~8,700px tall on phone. 4 videos, 155 requests, ~1.4 MB.
3. **Category (men's short sleeve, 22 products).** Phone: **sub-category cards at the top, each with benefit bullets** ("Metal Vent Tech: designed for running and training, mesh construction"), a "Read more" SEO line, a dark filled "Filter" button and an outlined "Sort" button with **quick-filter text chips (US Size, Colour, Activity)** right below, a "Compare" toggle, 22 products, 2-column grid. Cards: square image, heart, `Bestseller` label bottom-left of image, circular colour swatches with arrows under the image, name, price.
4. **PDP (Everyday Cotton-Blend Classic T-Shirt, NZ$99).**
   - Model caption in the gallery: "Model is 6'2" (188cm) and wears a size L".
   - "DESIGNED FOR CASUAL" tag, rating 2.0 with (1) review shown honestly, "Write a review" link.
   - Price "NZ$99" plus "or 4 payments of NZ$24.75 with [Afterpay-type logos]".
   - Label "Select US Size (NZ Size)" with **"Size guide" link at the right** and a size row XS to XXL as small white squares with bold black letters.
   - **Error state (observed, screenshot):** tapping Add to Bag with no size shows a **pink alert box with a red outline and an exclamation icon, "Please select a US size"**, and the page scrolls to it. Very noticeable.
   - **"What's my size?" link with a True Fit "T" mark.** It opens a bottom sheet "Let's get your best fitting size": Height (cm / in toggle), Weight (kg / lb toggle), Age (optional), a disabled grey NEXT button until filled, "Powered by True Fit", sign-in link. I did not enter data.
   - Red filled "ADD TO BAG" below the size row, then Free returns (full price), Free express shipping for account holders, **"Find in store: select a size to check availability"**, "Why we made this" short copy, accordions: **Fit (Classic Fit: designed with room in chest and waist)**, Fabric, Materials and care. "Goes well with" (shorts) and "You may also like" carousels. Footer signup.
5. **Cart.** Not seen. (Note: "Added to your bag" panel exists in the DOM.)
6. **Performance.** Moderate (155 requests, ~1.4 MB).
7. **Memorable / weakness.** Memorable: the **size-error alert**, True Fit sheet, and "Fit" accordion that names the fit in a sentence. Weakness: at NZ$99 for a plain tee it is out of Corvo's range, and the rating 2.0 from one review sits openly on a product page.

**NZ price benchmark seen on lululemon.co.nz (observed):** tees NZ$49-109 (heavyweight cotton tee NZ$64-89, Everyday tee NZ$99), shorts NZ$89-155.

## 4. Vuori

1. **First screen.** Desktop: a thin grey top bar (Sign Up, Find a Store, Gift Cards, region), a header with the lower-case wordmark with a blue-yellow-green striped mark, nav (New / Women / Men / Accessories / Gifting in red / Explore), a **wide rounded search field plus an "Ask AI" button**, account / wishlist / bag. Hero is a 3-slide **split carousel** (two women in warm sweats beside a lake; a man in a jacket in mountains) with headings like "The Cyber Drop" and "The Vuori Meta Collection", white square buttons, left/right arrows. A centred "Welcome to United States" modal (Shop now / Change my shipping destination) sat over the hero on arrival. The brand reads as "relaxed coastal premium" (inferred). Landscape photography is a key part of the identity.
2. **Below fold.** Trending styles carousel, holiday gift guide, season's best sweaters, fleece collection, popular categories, brand line "A new perspective on performance apparel". 5,200px tall, 0 videos, 250 requests, ~1.3 MB.
3. **Category (men's short sleeve, 103 results).** Breadcrumbs, category pill links (Short Sleeve Tops, Shorts, Boardshorts, Pants, Polos, Long Sleeve, Hoodies, Joggers), "Filters" and "Sort", filters: Size, Activities, **Fit**, Color. Product names include the fit: "Short Sleeve Strato Pocket Tee - Relaxed Fit". Prices show strike-through original + sale.
4. **PDP (Strato Tech Tee, US$58 to $40 on sale).**
   - Desktop gallery: **2-column grid of full images, no carousel** (about 7+ images), a pill on the image: "Model is 6'2" / Size L".
   - Title, price (strike + red sale), **5 stars and 14,769 reviews** next to price.
   - Colour: 14 round swatches with **diagonal strike-through on sold-out colours**.
   - **A line directly above the size picker: "Customers say this runs True to Size"** (linked). Then "Size" with two links to the right: "What's My Size?" and "Size Guide".
   - Size picker: outlined squares XXS to 3XL, sold-out ones greyed with a diagonal strike (only XL looked selectable on this colour). The main button reads **"Select Size"** in dark grey until a size is chosen, then becomes Add to bag (inferred).
   - **"What's My Size?" = a Bold Metrics modal**: Height (ft/in or cm toggle), Weight (lb or kg), Age, **Pant waist**, a disabled "What's My Size?" button, "How does this work?" link. I did not fill it.
   - Under the button: "$40 or 4 payments of $10 (Afterpay)", a bordered box "Free shipping on all orders over $75 / View options", and **"Investment in Happiness: love it or send it back. Free returns on eligible items."** (guarantee as a named promise).
   - Details accordions: Product Details (with Fit: "Modern Athletic Fit, 29" body length, Model is 6'2" / Size L"), Shop the Look, Fabric & Care, Product Features. A **"One Tee. Two Options" comparison** (Strato vs Strato Breathe, "Best for / Feels like").
   - Reviews: **4.8 from 14,769**, a "How was the fit?" slider (2.97 of 5, labels "They run small / True to size / They run big"), "Review highlights powered by AI", suggested questions to ask ("Is it moisture wicking?").
   - Phone: product name + price + stars sit **above** the full-bleed image, a thin progress bar under the image, a "Shop The Look" pill over the image, colour swatches in 2 rows, and a **sticky dark "Select Size" bar fixed at the bottom**. After a few seconds a **bottom-sheet email popup appeared: "20% off your first purchase", Men's / Women's / I want it all radios, email field, "Get 20% off", covering ~45% of the screen** (observed).
5. **Cart.** Not reached.
6. **Performance.** Fine.
7. **Memorable / weakness.** Memorable: the fit stack: "True to size" sentence, "What's My Size?", fit slider in reviews, model height, body length number. Weakness: stacked region modal then 20% email sheet on phone; the best size info is spread across 4 places.

## 5. Alo Yoga (NZ store)

1. **First screen.** Phone: teal announcement bar ("Complimentary shipping over NZ$131", pause button), header (hamburger, search, wordmark "alo", account, wishlist, bag), **a black strip "Get rewards with Alo Access / SIGN IN"**, then a **row of small square photo tiles with labels (WOMEN'S, BEST SELLERS, MEN'S, GIFTS...) that scrolls sideways** (story-ring style), then a full-bleed editorial photo (woman in dark green set among snowy pines) with a **serif-italic "New Drop" above sans caps "MIDNIGHT GREEN"** and a black "SHOP NEW IN" button. A non-modal grey cookie bar at the bottom with an X. Luxury-calm feeling; sells clothes through mood, not price.
2. **Below fold.** Shop by colour, shop by activity, "New to Alo? Start here", featured edits. Only ~3,400px tall on phone (short page). **Transferred ~18 MB on the home page (365 requests)**, mostly large photography (inferred from images; I did not break it down). Images load with a blur-up.
3. **Category (men's sweatshirts and hoodies, 198 products).** Phone: **sticky pill filter bar: "ALL" with a sliders icon, SORT, SIZE, COLOR, FABRIC**, 2-column grid, circular swatches with "+9", label chip (NEW / BEST SELLER) under the swatches, name, colour name, price, a small number (count of colours?) beside some. Hoodies cost NZ$205-375.
4. **PDP (Double Take Hoodie NZ$245).**
   - Top: `BEST SELLER` caps tag, title, "NZ$245 | ★ (420) Review summary", "(Including taxes and duties)". Full-bleed image, "1/N" style progress bar, caption pill "Model is 6'3" wearing M".
   - Colours grouped in two labelled sets (Core 5 colours, Limited 3 colours).
   - **Fit line in plain words: "intentional drape for an oversized look; we recommend sizing down if you prefer a closer fit"**. Size options S to 2XL, "Size Guide" and "Fit & Description" links, Add to bag, Add to wishlist.
   - Returns/shipping: "Enjoy extended returns through Jan 10", "Complimentary shipping over NZ$131 and free returns".
   - Tabs: Description / Fit / Fabrication / Reviews. **Reviews: 4.3 stars from 420, a "Size & fit average" slider (Runs small / True to size / Runs large), an AI "Review highlights" paragraph, filters (Comfort, Softness...) and per-review "Height", "Size ordered", "Usual size", and a small slider per review.** This is the strongest fit-from-real-people pattern I saw.
   - Sticky "Select Size" button fixed at the bottom on phone (observed as a fixed element).
5. **Cart.** Not reached.
6. **Performance.** Heavy (see above). The blur-up kept it feeling alive but the 18 MB figure is large for a phone on mobile data (inferred).
7. **Memorable / weakness.** Memorable: serif-italic + sans-caps overlay on luxury photography, and review cards with "size ordered vs usual size". Weakness: very heavy pages, NZ$245-285 hoodies assume a trusted brand.

## 6. Represent (row.representclo.com, NZ visitor)

1. **First screen (phone).** Arrival gave me **three stacked interruptions: (1) a full-screen "Welcome to Represent: confirm your shipping location" with NEW ZEALAND - NZD preselected and a white "Confirm shipping location" button, (2) a full-width cookie sheet with "Accept & Close" and "Preferences" (the reject option was one tap deeper: Preferences, Reject All, then Save), (3) a dark "Want to unlock 15% off your first order? YES / No, thanks" popup over a baseball photo.** Behind them: a black ticker "BLACK FRIDAY SALE CLOSING IN: 02D:08H:11M:00S" with a countdown, a header with hamburger / search / notification bell with a red "4" badge / wordmark / wishlist / account / bag, a model hero and "Black Friday" text. The eventual hero wording is hard to read through the overlays.
2. **Below fold.** (From headings.) Product grids: caps, socks, holiday edit, "Represent x Wrangler" collab. 4,900px, 261 requests, 2.1 MB, 1 video.
3. **Category.** Not reached.
4. **PDP (Owners Club Hoodie, NZ$475).** Full-bleed ghost-mannequin photo on light grey, a **counter "1/11" with a caption chip "Model is 188cm and 75kg wearing size M"** (height AND weight) and a fullscreen icon. Title left, price right (`$475 NZD`), 5 stars with **"345 Reviews"**. Colour label with a count, "Add to wishlist", Size row XS-XXL with a "Size Chart" link and a **"Find your perfect size" button**. Add to cart. Under it: "Gift with confidence: returns until 14 Jan", "Free shipping over $510 NZD. Duties and taxes paid", "Make 4 interest-free payments of $118.75 NZD fortnightly", a VIP box ("extra 15% off prestige reward, log in or sign up"). "Style With" carousel (beanie, tee, sweatpants). Long product copy with weight in gsm (380gsm), silhouette note ("boxy cropped silhouette, dropped shoulders"), composition and care, plus icon feature tiles.
5. **Cart.** Not reached.
6. **Performance.** OK; **the problem was the stacked modals, not the weight.**
7. **Memorable / weakness.** Memorable: hype ticker with countdown, hardware-level product storytelling (gsm, poppers) and weight-in-grams copy. Weakness: three gates before the hoodie, and the cookie reject is buried.

**NZ price benchmark: hoodie NZ$475, tee NZ$159 (observed).** Far above Corvo.

## 7. Gym King (NZ store, ships from UK)

1. **First screen (phone).** Black bar "12 Days of Christmas | SHOP NOW", header with a letter-spaced wordmark "G Y M K I N G", **a carousel strip "INTERNATIONAL SHIPPING FROM THE UK / pay in your local currency"** (honest and reassuring), a "Sign in to see your rewards" row, then a grey promo hero ("up to 60% off") with two outlined buttons "SHOP WOMEN'S" / "SHOP MEN'S". **A "We value your privacy" modal ("Accept All Cookies" / "Let me choose") centred over the page, repeated on every page I opened** (it was still there on the PDP).
2. **Below fold.** Not examined in detail (about 5,800px tall, 196 requests, 1.2 MB, no videos).
3. **Category (men's t-shirts, 144).** Top of page: **fit chips with counts: Muscle Fit (53), Regular Fit (17), Relaxed Fit (16), Comfort Fit (8)**, a "Grid Size" toggle, Filters, paginated ("Next page"), SEO copy with "Read more".
4. **PDP (Fundamental Jersey Tee, NZ$68).** Gallery swipe with dots, a heart and a zoom icon on the image, a corner label "NEW". Title + colour on one line, price, "Select your colour" swatches, "Select your size" with "size guide" link, XS-XXXL, **a one-line fit note: "This product is muscle fit, size up for a relaxed fit"**, a "SELECT SIZE" button, **"Model is wearing size: L / Model's height: 5'11""**, "Order now for same day dispatch", "36,000+ 5 star reviews" claim, key features chips (Muscle Fit, Soft Touch, Breathable), fabric 95% cotton 5% elastane, care, delivery and returns (international delivery from £5 in local currency, 7+ working days; 30-day paid international returns), **"Stocked by the world's leading retailers" logos (John Lewis, Frasers, Selfridges, Next)**, "Complete the look" with in-card size pickers and Add to bag.
5. **Cart.** Not reached.
7. **Memorable / weakness.** Memorable: third-party retailer logos as trust proof; fit-count chips. Weakness: cookie modal blocks the image on every page; slow, paid international returns.

## 8. Myprotein NZ

1. **First screen (phone).** **Three stacked bars before the product: (1) an app-install banner (icon, "Myprotein: Fitness & Shopping", blue Download button, ×), (2) a grey strip "NZ shipping available" with a truck icon, (3) a dark-teal "DECEMBER SAVINGS | 30% OFF EVERYTHING + free gift on orders over $100" strip**, then the header (hamburger, an AI sparkle icon, wordmark, account, basket). On the PDP there is also a breadcrumb and a **bottom cookie sheet ("Let's tailor your experience": "Set preferences" outline / green "That's OK")**, so the photo gets only ~25% of the screen at first.
2. **Category (men's tops).** Sub-nav chips (Tops and Vests, Outlet, Running Tops, Gym Training, MP Originals), Filters and Sort, cards with name, **"QUICK BUY" button**, **"30% OFF EVERYTHING / DISCOUNT APPLIED" badge**, star rating with count (e.g. 4.68 from 19, 4.33 from 18, **4 from 1**), strike-through "Was NZ$53.99 / Save NZ$32.39", discounted price (e.g. NZ$21.60). Shows the look of a lower-count rating honestly.
3. **PDP (Training Tee).** Title, rating, "Men's sweat wicking t-shirt made with recycled polyester", **"Size Guide" and "Virtual Try-On" buttons side by side**, sizes XXS to XXXL, colour, price block, an "Out of stock" button state, feature chips (Sweat wicking, Breathable), accordions (Description, Style Notes, Fit & Fabric Composition), **"Frequently bought with" bundle builder with a running total and "Save NZ$70.90"**, recommendations with Quick Buy. **Virtual Try-On opens a bottom sheet: "See how it looks on you", warns it uses AI and will process your photo(s), "I agree and continue" / "Cancel".** I cancelled and did not upload anything.
4. **Weakness / memorable.** Memorable: AI try-on and the "frequently bought with" bundle at the bottom; NZ prices are low (tee NZ$15-22 on sale, hoodie NZ$35 on sale) so they anchor customers to cheap gym tees. Weakness: heavy stacked chrome and a nutrition-first identity that crowds clothing.

## 9. Fabletics (partial)

- **First screen (phone):** a full-height modal over the page, "Welcome to Fabletics! Get Started", with three stacked photo buttons: Shop Women's, Shop Men's, Shop Scrubs (white labels over photos). Behind it: a membership notice "skip by the 5th of every month to avoid a US$69.95 charge", a Black Friday strip of "VIP offers" ("2 for $24", "80% off"). This is a **VIP membership business model** (inferred from the notice). 10 videos on the home page and **18.6 MB transferred** (observed). I did not reach a PDP.
- Memorable: the gender chooser as a gate. Weakness: billing-by-default language placed on the first screen and a very heavy page.

## 10. Under Armour NZ (partial)

- Only the 404 page loaded for my guessed URL, but it showed: a dark announcement bar "UA members get 30% off", header with logo (centred), search and bag, an Afterpay strip ("Shop now. Pay later. Afterpay available"), a friendly 404 ("Hit a wall?") with a Home button and a **"Discover New Arrivals" product row with prices**, and a pop-up peeking from the bottom ("Unlock 30% off"). **NZ prices: UA tee NZ$99.99, leggings NZ$129.99, women's SS NZ$69.99.**
- A helpful 404 page that sells products was also seen on Vuori, Represent and Alo.

## 11. Nike NZ

- **nike.com/nz has no online store.** Any category URL I tried (men's training tops) redirected to the NZ landing page. Phone: an empty grey announcement strip, header (swoosh, search, account, bag, menu), then a **tall portrait brand-film still of an athlete with "JUST DO IT." in neon green and a "Watch" button** (no product, no price, no shop button above the fold). Lower sections: "How to shop Nike in New Zealand" (find a store / find a stockist), Nike Run Club and Nike Training Club app promos. 3 videos, 247 requests, ~3.2 MB.
- Lesson: only brand fame lets you hold a first screen with zero product. Corvo cannot.

---

## Comparison table

| Site | First-screen clarity | Size guidance quality | Mobile PDP quality | Motion level | Popups on arrival (phone) | Standout idea |
|---|---|---|---|---|---|---|
| Gymshark | Good (campaign hero, clear nav) | Weak: chest and waist table only | Medium: size quick-add sheet, no sticky bar, blank gallery first | Medium (hero video) | App banner, country card, cookie | Fit named on every card, fit sub-category cards with voice |
| Alphalete | Good | Good: how to measure, ranges, model height and chest, fit tag | Strong: peeking swipe gallery, model pill, sticky Add | Low-medium | Email modal first (desktop) | "Caleb is 6'1 wearing L" pill plus OVERSIZED tag |
| Lululemon NZ | Very good (clear CTAs, search visible) | Very good: True Fit sheet, fit accordion, NZ vs US size label | Strong: loud error alert, free returns block, in-store check | Low | None seen | Pink size-error alert; "What's my size?" sheet |
| Vuori | Good (but modal covers hero) | Excellent: "runs true to size" line, Bold Metrics, fit slider in reviews | Strong: sticky Select Size, swatches with strike | Medium (carousel) | Region modal, then 20% sheet | Fit evidence stacked around the size row |
| Alo | Good (mood-led) | Very good: sizing note in plain words, size-ordered vs usual size in reviews | Good: sticky Select Size, model pill | Medium | Cookie bar only | Review cards with "size ordered / usual size" |
| Represent | Poor (3 overlays) | Medium: height + weight caption, "Find your perfect size" | Good image, but gated | Medium | Region, cookie, 15% | Height and weight caption; drop-culture countdown |
| Gym King NZ | Medium (promo-led) | Medium: one fit sentence, model height | OK, cookie modal over image | Low | Cookie modal | Retailer-logo trust band; fit count chips |
| Myprotein NZ | Medium (nutrition first) | Medium: size guide + AI virtual try-on | Poor first screen (3 bars + cookie) | Low | App banner, cookie | AI try-on, bundle builder with savings |
| Fabletics | Poor (modal gate, billing text) | Not reached | Not reached | High (10 videos) | Full-screen gender chooser | Chooser as gate |
| Under Armour NZ | Not reached | Not reached | Not reached | n/a | Pop-up 30% | Afterpay strip under header |
| Nike NZ | Clear but sells nothing | n/a | n/a | Medium (video) | None | No shop at all in NZ |

---

## Patterns that win

**First screen**
- A search field or category buttons visible without a tap (Lululemon: always-visible search plus two full-width outlined "Women's / Men's what's new" buttons).
- One hero, one headline, one or two buttons (Gymshark: white filled + outlined pair; Alphalete: one ghost pill).
- A model or person, not a flat lay, and a stable palette (Lululemon calm neutrals, Alo editorial).
- Honest, specific top bar copy ("International shipping from the UK, pay in local currency" on Gym King; free shipping threshold on all).
- Category tile rows above the hero on phone (Alo's small square tiles).

**Category**
- Fit as a first-class filter and in the card (Gymshark "Boxy Fit - Black" under the name; Gym King fit chips with counts; Vuori and Alphalete fit filter).
- Short quick-filter chips (Alo sticky pill bar; Lululemon "US Size / Colour / Activity" chips) rather than only a heavy drawer.
- One-line plain descriptors above the grid (Gymshark fit cards, Lululemon benefit bullets).
- Colour swatches on the card with "+N" overflow (Gymshark, Alo, Lululemon).

**PDP**
- Model caption as a pill on the photo (Alphalete, Vuori, Alo, Represent) with height, and ideally weight or chest.
- A one-line fit sentence near the size picker (Vuori "runs true to size", Gym King "size up for relaxed", Alo "size down for closer").
- Sticky bottom button on phone (Alphalete, Vuori, Alo).
- A loud size-error state (Lululemon).
- Pay-in-4 under the price (Gymshark, Alphalete, Vuori, Lululemon, Represent).
- Free returns promise with a name (Vuori's "Love it or send it back").

**Cart**
- Not observed in this pass (no cart drawer reached). Only inference: quick-add size sheets (Gymshark phone) and quick-buy (Myprotein) shorten the path.

## Size and fit UI patterns seen (best three)

1. **Vuori: the fit stack.** Sentence above sizes ("Customers say this runs True to Size"), model height pill, "What's My Size?" (height, weight, age, pant waist) in a modal, a "How was the fit?" slider from reviews, body length in inches. Why: the answer to "which size" appears at every point a shopper hesitates, and it uses real customers.
2. **Alphalete: model height and chest in text plus a fit tag.** "Caleb is 6'1" wearing L with a 42" chest" plus an OVERSIZED chip. Why: cheapest high-value pattern; needs no third-party tool; works with just one fit model; the size guide gives chest and waist **ranges** and "how to measure" instructions.
3. **Lululemon: loud error plus True Fit sheet.** Why: it prevents "wrong size" returns and ensures a size is chosen; the pink alert is hard to miss on a phone. (Alo's "size ordered / usual size" per review is a close fourth and the easiest to copy after launch.)

Worst seen: Gymshark's size guide (two-column table only, no instructions) and its faint small red error line.

## What every gym brand does that Corvo should NOT copy

- Stacked first-visit overlays: app banner + region card + cookie sheet + email popup (Gymshark, Represent, Vuori, Myprotein). On phones they eat 45-70% of the screen.
- Showing "0.0 (0)" reviews (Alphalete). Hide stars until there are reviews.
- Marking everything `NEW` (Alphalete) or everything `30% OFF EVERYTHING` (Myprotein), which makes badges meaningless.
- Fake urgency: countdown tickers (Represent), "4.7k people viewed this" (Gymshark) when you cannot back it up.
- Gender gates before content (Fabletics full-screen chooser, Alphalete modal). Corvo has a chooser concept, so keep it fast and skippable.
- Membership or billing small print on the first screen (Fabletics).
- 18 MB home pages (Alo, Fabletics) and 10 videos.
- A cookie reject buried behind Preferences, Reject All, Save (Represent).
- Sold-out sizes that still leave a live black Add to cart (Alphalete, all six sizes sold out).
- Fame-dependent heroes (Nike: film still and no product).

## Concrete recommendations for Corvo (15)

1. **One welcome gate only.** Use a single, small, dismissible bottom strip for cookies and delay any email offer until after the first product view or 40 seconds; never show app banner + cookie + email together. (Seen as a failure on Represent, Vuori, Myprotein.)
2. **First screen = one product-led hero with a visible shop button and price cue.** E.g. a model in the black tee with "Tees from NZ$60" and a single filled "Shop tees" button, like Lululemon's two big full-width buttons. No brand-film-only hero (Nike).
3. **Put the nav category tiles above or under the hero on phone** as small square photos with labels (Alo's sideways tile row).
4. **Show fit in the product card name line.** "Oversized - Black", "Regular - White" under the title (Gymshark). Add a Fit filter first in the list (Vuori, Alphalete, Gym King).
5. **Fit sub-category cards with one line of voice** at the top of the tees page: "Oversized", "Regular", "Muscle" (Gymshark). Short and gym-plain, no AI-sounding adjectives.
6. **Model pill on every PDP photo:** "Josh is 183cm, 80kg, wearing M. Chest 100cm." (Alphalete + Represent: height and weight + chest). Takes five minutes per product and was the best value item seen.
7. **A one-line fit sentence right above the size buttons:** "Oversized. True to size for a boxy fit, size down for regular." (Vuori, Alo, Gym King).
8. **Size guide with "How to measure" and chest ranges plus body length,** in cm first for NZ (Alphalete's table; Vuori's body length). Open it as a bottom sheet on phone.
9. **Make the size error loud:** a full-width alert with an icon above the size row that scrolls into view (Lululemon). Do not use a tiny red line (Gymshark).
10. **Sticky bottom bar on phone** that reads "Select size" until a size is chosen, then "Add to bag - NZ$70" (Vuori, Alo, Alphalete).
11. **Sold-out sizes: greyed with a diagonal strike plus "notify me" bell** and disable Add when nothing is available (Vuori swatches, Alphalete bells).
12. **Early-stage trust without fake reviews:** show "Made in X, 30-day free returns, NZ-based support" under the button and a named guarantee like Vuori's "Love it or send it back." Hide stars until 5+ reviews; once you have them, copy Alo's "size ordered vs usual size" in each review.
13. **Pay-in-4 line (Afterpay/Zip) under the price** for NZ$60-150 items (Lululemon, Vuori, Gymshark). It is expected at mid prices.
14. **Price anchor awareness.** NZ prices seen: Lululemon tee NZ$64-99, UA tee NZ$99.99, Gym King tee NZ$68, Myprotein tee NZ$15-22 on sale, Represent tee NZ$159, Alo hoodie NZ$245+. Corvo's tee NZ$60-80 and hoodie NZ$120-150 sits between Gym King and Lululemon; justify it with fabric weight in gsm and fit info (Represent's gsm copy, Alphalete's "heavyweight cotton").
15. **Keep the page light and fast on phone:** aim under ~2 MB for home (Gymshark early ~0.5 MB PDP, Lululemon 1.4 MB, Vuori 1.3 MB versus Alo and Fabletics at ~18 MB), at most one autoplay video, and use a helpful 404 that shows products (Vuori, Represent, Alo, Under Armour all do).

*Skills used: none (browser research task).*
