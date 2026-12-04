# CAMBER Tyre & Fit — concept store

A fictional tyre retailer built as a portfolio piece by [Compass Digital](https://compassdigital.space). **Everything is demonstration data.** No real products, stock, prices, vehicles, locations or appointments are involved, and checkout takes no payment.

## What works
- **Tyre finder** by size (width → profile → rim) or by fictional sample vehicle (make → model → year → variant), with compatibility labels and load/speed checks.
- **Catalogue** of 31 fictional tyres: search, size/category/brand/price/stock filters, sorting, a product drawer and compare (up to 3).
- **Cart**: single, pair or set of 4, quantity controls, saved in `localStorage`.
- **Demo checkout**: cart → delivery or fitting → slot or delivery area → details (validated) → review → fictional `CMB-YYMMDD-XXXX` reference.
- **Motion**: GSAP + ScrollTrigger + Lenis, with pinned scenes on desktop. `prefers-reduced-motion` gets a static layout.

## Files
- `index.html`, `style.css`, `script.js`: no build step. Product, vehicle, workshop and fee data is the `DATA` object at the top of `script.js`.
- `assets/`: renders and photos (see `ASSETS.md`, `CREDITS.md`).

## Run locally
```bash
npx serve .
```
