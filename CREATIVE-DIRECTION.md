# Tyre retailer concept: creative direction (draft for approval)

Fictional portfolio concept built by Compass Digital. Nothing here describes a real business, real stock, real reviews or real certifications.

---

## 0. Audit: what exists today

| Item | Finding |
|---|---|
| Repository | `Compass-Digital-SL/compass-tyres`: **public, completely empty**. No commits, no branches and no files. Created 2026-11-30. |
| Default branch | None yet. The first push creates `main`, so there is no history that could be lost. |
| Remote | `git@github-personal:Compass-Digital-SL/compass-tyres.git` (account `harshawalisundara97`), cloned to `org-repos/compass-tyres` |
| Vercel | There is **no tyre project** in team `nuvira2`. After approval I'll create `compass-tyres` with the same CLI workflow as the other sites (no Git connection, `vercel deploy --prod --yes --scope nuvira2`). |
| Sister sites | Apex Auto (`compass-auto`) is the closest vertical. It's a **white/near-black** dealership with Manrope and Geist Mono. KERF (`compass-hardware`) already uses **graphite with amber #FFC21A**. This concept has to look clearly different from both. |
| Fonts already used | Fraunces, Geist, Geist Mono, Manrope, Poppins, Archivo, Bodoni Moda, Bricolage, Hanken Grotesk, Instrument Serif, JetBrains Mono, Anybody, Host Grotesk, IBM Plex Mono. All are avoided here. |
| Currency | The other sites use **LKR**. This one follows suit. |

---

## 1. Brand identity and naming

### Naming check: TORQ TYRES conflicts with an existing tyre brand
**Torque** is a tyre brand that's already on sale. It's a budget car, SUV, van and truck range sold through UK and EU retailers such as Oponeo, Just Tyres, Tirendo and reifen.com, and listed on tyrereviews.com. Spoken aloud, "TORQ TYRES" sounds the same as "Torque tyres", and it's the same product category. Even for a portfolio piece, that reads as a knock-off of a real brand.

### Recommendation: **CAMBER**
- *Camber* is the angle of a wheel against the road, the setting that decides how a tyre's contact patch meets the tarmac. It's a real tyre-fitting term, it's short, and it works as a wordmark.
- One search for a tyre retailer or brand called "Camber Tyres" or "Camber Tires" found nothing. The only hits were the place names Camber and Camberley. **I haven't checked trademark availability, and this isn't a claim that the name is free.**
- Full name: **CAMBER Tyre & Fit**. Wordmark: **CAMBER**.
- Tagline: keep **"The right grip. Every journey."** Alternative: *"Set up for the road ahead."*
- Mark: a single slanted bar, a wheel tilted at about 3°, in front of the wordmark. The same angle becomes a layout device: section dividers, image masks and the cart badge all lean 3°. It's distinctive without using racing stripes.

**Fallbacks:** *SIPE* (sipes are the fine slits in tread, and no tyre brand with that name came up), or keeping TORQ if you accept the Torque similarity.

### Brand voice
Plain and precise, like a good fitter talking you through it. Short declaratives. Specs set in mono. No hype, no "best-in-class", no invented test results.

### Product brands
The tyres in the catalogue need brands of their own. Using real manufacturers (Michelin, Pirelli and so on) would put fake products and prices under real names, so all of these are **fictional brands**. I'll check each name for conflicts before the build.
| Brand | Positioning | Price tier |
|---|---|---|
| HALVORN | Premium touring and comfort | Premium |
| VEYRA | Performance and ultra-high-performance (UHP) | Premium |
| OSTRAND | SUV, 4×4, all-terrain | Mid–premium |
| KESSICK | Everyday passenger and van value | Value |
| CAMBER Line | Retailer's own house range | Mid |

---

## 2. Visual direction: "Asphalt after rain"

The concept is a city road at night after rain: dark wet asphalt, a reflected line of cool light, and chalk-white sidewall lettering. It's cinematic and technical without leaning on the usual motorsport red and yellow. KERF already took warm amber, Apex Auto is bright white, and this one goes cool.

- **Composition:** asymmetric editorial grids, tyre crops that run off the page, very large type crossing the images, and lots of negative space in black.
- **Signature devices:**
  1. **Tread-band masks.** Images reveal through bands shaped like tread blocks.
  2. **Spec plates.** Mono labels like `205/55 R16 91V`, styled after sidewall code, with each part explained.
  3. **3° camber tilt.** Dividers, masks and CTAs lean slightly.
  4. **Contact-patch dot grid.** A faint dot texture behind the data sections.
- **Avoid:** card grids repeated down the page, chequered flags, racing stripes, neon glow, fake "-40%" badges, star ratings.

## 3. Colour palette and typography

### Colour
| Token | Hex | Use |
|---|---|---|
| `--asphalt` | `#0D0E10` | Page background |
| `--wet` | `#15181C` | Raised surfaces, drawer |
| `--carbon` | `#1F2328` | Cards, inputs |
| `--seam` | `#2E343B` | Hairlines, borders |
| `--steel` | `#8B939C` | Secondary text |
| `--chalk` | `#ECEAE4` | Primary text (sidewall-lettering white) |
| `--wetline` | `#6FD0E6` | **Accent:** CTAs, active filters, the reflected light line |
| `--wetline-deep` | `#2A8AA3` | Accent hover and focus ring on light surfaces |
| `--hazard` | `#FF6B3D` | Fitment warnings and validation errors only |
| `--fit` | `#8FD18A` | "Matches your search" status only |

There's also one **light section**, the checkout, on `--chalk` with dark ink. Forms need high-contrast text that's comfortable to read. All text and accent pairs will be checked against WCAG AA.

### Typography (Google Fonts, all OFL; none used on earlier sites)
- **Display: Big Shoulders Display**, weights 800–900, uppercase. It's condensed and industrial, closer to pit-board signage than racing clichés. Used for oversized headlines at clamp(4rem, 14vw, 13rem).
- **UI and body: Schibsted Grotesk**, weights 400–700. A sturdy, editorial grotesque for body copy, filters and forms.
- **Specs and data: Martian Mono**, weights 400–500. Used for tyre sizes, load and speed codes, prices, order references and step counters. Tabular figures.

---

## 4. Landing-page storyboard

| # | Scene | What happens |
|---|---|---|
| 01 | **Hero: "Grip the road ahead."** | A wet road at night fills the screen, with a tyre in dramatic close-up in the foreground. The headline reveals line by line through a tread-band mask. Three parallax layers: road, tyre and reflected light line. Primary CTA **Find your tyres** (scrolls to the finder). Secondary CTA **Explore the collection**. |
| 02 | **Read your sidewall** (bridge) | A pinned close-up of a sidewall. As you scroll, each part of `205 / 55 R 16 91 V` lights up and gets a plain explanation: width, profile, construction, rim, load index, speed rating. This teaches the size format just before the finder asks for it. |
| 03 | **Find the right tyre** (main feature) | A large finder panel with two tabs, **By size** and **By vehicle**, a live results summary, and a link into the filtered catalogue. Details in §6. |
| 04 | **Categories** | An editorial sequence, not a grid. Each category (Passenger, SUV & 4×4, Performance, Touring, All-terrain, Van, Motorcycle) gets its own composition: a large type index, a cropped image and a one-line purpose. On desktop it scrolls horizontally while pinned. |
| 05 | **Featured collections** | Four brand moments: HALVORN, VEYRA, OSTRAND and the CAMBER Line. A rendered tyre turns as you scroll (image sequence), and the spec plates change with each product. |
| 06 | **Built for the road** | A pinned scrollytelling scene over five stages: tread pattern, grip, handling, comfort, durability. A tread diagram (SVG) draws itself, and each stage highlights the tyre feature involved: grooves, sipes, shoulder blocks, the compound and the contact patch. **The copy explains how tyres work in general and makes no performance claims about our fictional products.** |
| 07 | **Find your driving style** | An interactive picker with three questions: mostly city, motorway or rough roads; your priority (comfort, sharp handling, longevity or off-road ability); and your vehicle type. It returns a category recommendation with matching sample products, plus a note that this is guidance and not a fitment check. |
| 08 | **The fitting experience** | Four steps, choose → book a bay → fitted and balanced → drive away, shown as a scrubbed sequence over workshop imagery. It also previews the three fulfilment options you'll choose from at checkout. |
| 09 | **Final CTA** | A full-bleed road at dusk, the headline "Your next journey starts at the contact patch", a compact size search inline, and a **Shop all tyres** button. |
| — | **Footer** | CAMBER (fictional concept), "Concept website by Compass Digital", and a full demo disclaimer. |

The **catalogue**, **product drawer**, **cart drawer** and **checkout** are full working views on the same page (`#shop`, `#checkout`), opened from the navigation and from any CTA.

---

## 5. Tyre catalogue structure

All data lives in `script.js` under one `DATA` object, so it's easy to update:

```js
DATA.products = [{
  id: 'veyra-apex-s', brand: 'VEYRA', model: 'Apex S',
  category: 'performance',        // passenger|suv|4x4|performance|touring|all-terrain|van|motorcycle
  width: 225, profile: 45, rim: 17, load: 94, speed: 'Y',
  season: 'Summer',               // Summer | All-season | All-terrain | Commercial
  use: 'Spirited road driving',
  description: '…',
  price: 38500,                   // LKR, per tyre, DEMO
  stock: 'in-stock',              // in-stock | low | order-in (DEMO labels)
  fits: ['hatch', 'saloon'],      // sample vehicle classes
  image: 'assets/img/tyre-veyra-apex-s.webp'
}];
DATA.vehicles = [...];   // sample fitment, see §6
DATA.workshops = [...];  // demo locations, see §7
DATA.slots = {...};      // demo time-slot generator rules
```

- **About 28 sample products** across 5 brands, 8 categories and 3 price tiers. Every category is covered, including 3 motorcycle tyres with front and rear sizes.
- **Shop view:** a filter rail on desktop and a bottom-sheet filter panel on mobile. Options: search by brand or model, width, profile, rim, brand, category, a two-handle price slider, and an "in stock (demo)" toggle. Sort by price (low to high, high to low) or by name (A–Z).
- **Results layout:** a list of horizontal rows on desktop (image, name, spec plate, price, CTA), not a wall of identical cards. Compact rows on mobile.
- **Product drawer:** a large image, a full spec table (each code explained on hover or tap), a sample availability status, compatible vehicle classes, a quantity stepper with **1 / 2 / 4** quick-set chips, and Add to cart.
- **Cart:** a drawer showing product, size, quantity stepper, unit price, line total, remove, and subtotal. It's saved in `localStorage` under `camber.cart.v1`.
- **Labels everywhere:** "Demo price", "Sample availability". Nothing claims real stock.

---

## 6. Tyre finder interaction plan

### By size
- Three steppers or selects, **Width** (155–315), **Profile** (30–80) and **Rim** (13"–22"), next to a live preview reading `205/55 R16` in big mono type.
- The options narrow as you go. After you pick a width, profile only offers values that exist in the sample catalogue, so you can never reach a dead end. A "where do I find this?" link shows the sidewall scene from scene 02.
- Results: "**6 sample tyres in 205/55 R16**", with a split between exact matches and other sizes for the same rim. Each result carries a **Matches your size** label.

### By vehicle
**Make → Model → Year → Variant**, as chained selects that only offer valid combinations.

**Decision for you:** the brief says not to claim that tyres fit real vehicles based on invented data. Two ways to handle that:
- **A (recommended): fictional sample makes**, for example *Norvik*, *Calder* and *Aster Motors*, each with 2–3 models across hatch, saloon, SUV, 4×4, van and motorcycle. It can't be mistaken for real fitment data.
- **B: real makes and models** with sizes taken from public sources. It's more familiar, but it edges towards fitment claims for real cars that we can't back up.

Each sample variant lists 1–2 OE sizes in the demo data, and the results show "**Sample fitment: 215/60 R17, 225/55 R18**", grouped by size.

### Always shown
- A persistent notice: *"Sample fitment data for demonstration. Always check tyre size, load index and speed rating against your vehicle manufacturer's handbook or door-jamb placard before buying."*
- Compatibility labels: **Matches selected size**, **Listed for this sample vehicle**, **Check load/speed rating**. The last one appears when a product's load or speed rating is below the sample vehicle's minimum.
- No registration lookup. The section notes that real lookup needs a licensed vehicle-data API.
- No-results state: offers the nearest sizes and a "Clear and try again" button.

---

## 7. Cart, checkout and fitting booking

A full-screen checkout on the light `--chalk` surface, with a sticky progress rail. A demo banner stays visible on every step.

| Step | Contents | Validation |
|---|---|---|
| 1. Find | The finder or catalogue | — |
| 2. Compare | Product drawer. Up to 3 tyres can be compared side by side in a compare tray. | — |
| 3. Quantity | Stepper plus 1, 2 or 4 chips, in the drawer and in the cart | 1–8 |
| 4. Cart | Product, size, quantity, unit price, line total, subtotal | Can't continue with an empty cart |
| 5. Fulfilment | **Tyres only (delivery)**, **Fitting at the demo workshop**, or **Fitting at a chosen demo location**. Each option shows a demo fitting fee per tyre, labelled illustrative. | One must be selected |
| 6. Appointment | Fitting options only. Pick a location (e.g. "Demo Workshop: Northside Bay"), then a 14-day date strip, then time slots. Slots are generated by rule: closed Sundays, some slots shown as taken. **Labelled "Demo slots, not real availability."** Delivery skips this step and asks for a delivery area instead. | A date and slot are required |
| 7. Details | Name, email, phone (Sri Lankan and international formats accepted), and optional vehicle notes | Inline validation on blur, an error summary on submit, with focus moved to the first error |
| 8. Review | Every line item, fulfilment, appointment, contact details and totals. "Payment: not collected (demo)". Confirm → **order reference** `CMB-` + date + 4 random characters. Then a confirmation screen, the cart is cleared, and a "Start again" option. | A checkbox to confirm you understand it's a demo |

**What it never does:** collect any card fields, say payment has been processed, send anything over the network, or claim stock or bookings are real. A footnote explains that a real version needs payment, stock, delivery and workshop-scheduling backends.

---

## 8. Animation strategy

- **Libraries:** GSAP 3, ScrollTrigger and Lenis, from a CDN, pinned to fixed versions.
- **Hero:** headline lines reveal through masks, the image unmasks via tread bands, and three-layer parallax moves on scroll.
- **Sidewall scene (02):** pinned, with each part of the size highlighted as you scroll.
- **Categories (04):** pinned horizontal scroll on desktop. On mobile it becomes a vertical stack where each image reveals through a mask.
- **Collections (05):** a canvas image sequence of a tyre turning, scrubbed by scroll, with 48 frames at about 25 KB each that load lazily. Below 768 px it drops to 24 frames.
- **Built for the road (06):** a pinned SVG tread diagram using stroke-draw and scrub, five stages.
- **Fitting (08):** a step timeline scrubbed by scroll.
- **Micro-interactions:** a 3° tilt on CTA hover, the cart badge pulses when you add something, drawers slide in with a backdrop fade.
- **Guardrails:**
  - Lenis is paused whenever a drawer, filter sheet or the checkout is open, and those panels scroll natively.
  - No scroll-jacking inside the shop or checkout.
  - With `prefers-reduced-motion`, there's no Lenis, no pinning and no scrub. Static images and simple fades only.
  - Animations use only `transform` and `opacity`.
  - Below 768 px or on low-power devices: fewer pins, shorter sequences.

## 9. Desktop and mobile UX strategy

**Desktop (≥1100 px):** asymmetric 12-column editorial grid. Finder panel beside a large image. Shop with a filter rail and list of rows. Cart drawer on the right. Checkout in two columns (form, then a sticky summary).

**Mobile, designed for its own sake:**
- **Sticky bottom bar** (`Find tyres · Shop · Cart (n)`), reachable with a thumb.
- The finder is a **full-screen, step-by-step sheet**: one question per screen, large tap targets (≥48 px), and native `<select>`s for the size fields so the platform picker wheels appear.
- Filters open in a **bottom sheet** with an "Apply (12 results)" button.
- Product drawer and cart open as **full-height sheets**.
- Checkout uses **one step per screen**, a progress indicator, a sticky continue button, and `inputmode`/`autocomplete` on every field.
- Images are art-directed with `<picture>` so the crops are portrait on mobile, not squashed desktop images.

**Accessibility:**
- Skip link and semantic landmarks.
- Drawers and sheets are dialogs that trap focus and close with Esc.
- Visible focus ring in `--wetline`.
- Form errors announced through `aria-live`.
- The size steppers are labelled spinbuttons.
- Colour is never the only signal: status labels include text and an icon.
- Contrast checked to AA.

---

## 10. Image asset plan and checklist

### Licensing approach
1. **Product tyre images are original renders.** I'll model them procedurally in Three.js (tread pattern, sidewall, fictional brand moulded into the sidewall) and export WebP studio shots plus the turning sequence. Photos of real tyres almost always show real manufacturer names on the sidewall, which the brief rules out. Renders avoid that, keep every product consistent, and Compass Digital owns them outright. KERF used the same method.
2. **Lifestyle, road and workshop photography** comes from Unsplash or Pexels. Under their licences commercial use is allowed. I'll **check each photo's page individually**, record the photographer and URL in `CREDITS.md`, and reject any image that shows a readable manufacturer logo, a number plate or an identifiable face. Unsplash and Pexels don't provide model or property releases, so the credits file will say so.
3. Everything ends up as **WebP, max 2400 px wide, mostly under 250 KB**, with `srcset` widths of 800, 1400 and 2400, and mobile crops where needed.

### Checklist (draft)
| File | Size (px) | Description | Section | Source |
|---|---|---|---|---|
| `hero-road-night.webp` | 2400×1350 / mobile 1080×1920 | Wet asphalt at night with a reflected light line, low angle | 01 Hero (back layer) | Stock (to verify) |
| `hero-tyre-closeup.webp` | 1800×1800 (alpha) | Studio render of a tyre, three-quarter view, tread in sharp focus | 01 Hero (front layer) | Original render |
| `sidewall-macro.webp` | 2400×1200 | Render of the sidewall with `205/55 R16 91V` moulded in | 02 Sidewall | Original render |
| `cat-passenger.webp` | 1600×2000 | Hatchback wheel on a city street, unbranded | 04 | Stock |
| `cat-suv.webp` | 1600×2000 | SUV wheel on gravel at dusk | 04 | Stock |
| `cat-performance.webp` | 1600×2000 | Low-profile tyre on an alloy, motion blur | 04 | Stock or render |
| `cat-touring.webp` | 1600×2000 | Open motorway, long exposure | 04 | Stock |
| `cat-allterrain.webp` | 1600×2000 | Aggressive tread on mud and rock | 04 | Stock or render |
| `cat-van.webp` | 1600×2000 | Commercial van wheel, loading bay | 04 | Stock |
| `cat-moto.webp` | 1600×2000 | Motorcycle rear tyre, leaning | 04 | Stock |
| `seq/tyre-0001…0048.webp` | 1200×1200 | Turning tyre sequence | 05 Collections | Original render |
| `tyre-<id>.webp` ×28 | 1200×1200 | Per-product studio renders (5 tread families × colourways and angles) | Catalogue and drawer | Original render |
| `tread-diagram.svg` | vector | Grooves, sipes, shoulder and centre rib | 06 Built for the road | Original SVG |
| `workshop-bay.webp` | 2400×1350 | Tyre-fitting bay, wheel on the balancer, no visible branding | 08 Fitting | Stock |
| `workshop-hands.webp` | 1600×2000 | Hands torquing wheel nuts | 08 Fitting | Stock |
| `cta-dusk-road.webp` | 2400×1350 | Road at dusk, leading lines | 09 Final CTA | Stock |
| `og.jpg` | 1200×630 | Social share card | meta | Composite |
| `favicon.svg` | vector | Camber tilt mark | meta | Original |

---

## Decisions needed from you
1. **Name:** CAMBER (recommended), SIPE, or keep TORQ despite the "Torque" similarity?
2. **Sample vehicles:** fictional makes (recommended) or real makes?
3. **Accent:** cool "wet-line" cyan (recommended, distinct from KERF's amber), or a warmer motorsport accent?
4. **Currency:** LKR like the other sites (recommended)?

After you approve, I'll build `index.html`, `style.css`, `script.js`, the assets, `CREDITS.md` and `ASSETS.md`, then push to `main` as `harshawalisundara97` (no force-push), create the `compass-tyres` Vercel project in `nuvira2`, deploy with the CLI, and check the live site on desktop and mobile.
