# ME Kind Cloud live refresh

## Files changed
- `app/globals.css` only. Home, products, and the Kind Cloud page already matched the approved copy, screenshots, founding partner section, metadata, and `kindnest` gallery variant. Old `.png` screenshots were left in place.

## CSS
New classes under `/* Kind Cloud live refresh */`:
- `kc-eyebrow-row`
- `kc-more`, `kc-more__grid`, `kc-more__card`
- `kc-founding`, `kc-founding__grid`, `kc-founding__card`
- `product-gallery__org-tag--kindnest`

Existing classes extended in that block:
- `products-flagship__live-badge` green dot via `::before` (the badge was already green, so no extra colour modifier)
- `.btn` minimum height 44px
- screenshot images `width: 100%`, `max-width: 100%`, `height: auto`
- carousel arrows, dots, and lightbox close: 44px hit area

`npm run check:globals-css`: opening 874, closing 874, difference 0.

## What was missing and fixed
Carousel arrows were 44px on desktop and 36px below 768px. Dots were 10px. The lightbox close control was already 44px.

Arrows now stay 44px at every width, including inside the lightbox. Each dot is a 44px hit target with the same 10px marker. The close control stays 44px.

Checked in the browser: Next advances the slide, the enlarged view opens on the same screenshot, and close dismisses it. The founding partner button lands on `#founding-partners`. The contact form subject for that link is `ME Kind Cloud founding partner`.

## Step 5 search
Searched `app`, `components`, and `content` for "pilot", "Pilot", "going live", and "Going live".

No remaining hits.

## Step 6 checks
Measured in the browser at 375, 768, 1440, and 1920.

| Page | Horizontal scroll | Screenshot ratio | Buttons |
| --- | --- | --- | --- |
| `/` | none at all four widths | `kc-home.jpg` ratio held (delta about 0.001) | `.btn` links at least 53px |
| `/products` | none at all four widths | `kc-dashboard.jpg` ratio held | `.btn` links at least 53px |
| `/products/kind-cloud` | none at all four widths | all six screenshots and the hero image held ratio | `.btn` links, arrows, dots, and lightbox close at least 44px |

Founding partner columns: 1 column at 375 and 768, 2 columns at 1440 and 1920. The two-column layout starts at 1024px.

## Build
`npx next build` passed. Next.js 14.2.35 compiled, generated 15 static pages, and listed `/`, `/products`, and `/products/kind-cloud` as static routes.

Lint was not run as a separate command. No e2e.
