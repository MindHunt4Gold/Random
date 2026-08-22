# Hardline Coatings Co. — demo site

A complete marketing site for a fictional premium garage-floor and concrete
coating company serving Aubrey, Providence Village and the 76227 / US-380
corridor in North Denton County, Texas.

Built as a demonstration: static HTML generated from one content file, no
framework, no bitmap assets, and a deliberately tiny server.

## Run it

```bash
npm install     # only needed for `npm run check`
npm start       # builds, then serves on http://localhost:4321
```

`npm start` regenerates every page and starts the dev server. Use
`npm run build` on its own to regenerate without serving.

A plain static file server also works, but `/api/lead` (form submissions)
needs `server.mjs`.

### Single-file build

```bash
npm run bundle     # → dist/hardline-coatings.html
```

Bundles all 46 pages, the stylesheet and both scripts into one portable HTML
file with no external dependencies. Open it straight from disk or email it to
someone — every page, canvas render and interaction works, and the estimator
runs in demo mode (`window.HL_DEMO`) since there is no backend to post to.

## What's here

45 pages: home, 6 service pages, 12 project case studies, 14 local-SEO area
pages, plus our-system, colors, pricing, projects, service-areas, about, faq,
warranty, neighbor-program, quote, thank-you and a 404.

**Interactive pieces**
- Draggable before/after slider (raw slab vs. finished full-flake floor)
- Exploded 3D coating cross-section — six layers, scroll-driven separation,
  click any layer for its spec
- Flake colour visualiser — ten blends rendered live onto a garage scene
- Nine-step instant estimator with photo upload and a preliminary price range
- Scroll-pinned horizontal install timeline
- Filterable masonry project gallery
- Stylised service-area map

**All imagery is procedural.** `public/assets/js/floor.js` renders every flake
macro, garage scene, patio, worn slab and layer sample to canvas from a seeded
PRNG. There are no photographs, so the site ships with no image payload and
every render is deterministic — a given project always looks the same.

## Editing content

Everything the owner would change lives in `build/data.mjs`: services,
projects, flake blends, service areas, pricing, FAQs, reviews, process steps
and the coating-system layers. Edit it and run `npm run build`.

The build also emits `public/data/*.json` (projects, colors, areas, services,
faqs, pricing, system, process) so a CMS or admin UI can read and write the
same shapes later without touching templates.

## Layout

```
build/
  data.mjs      all site content — the file to edit
  layout.mjs    document shell, meta, JSON-LD, nav, footer
  home.mjs      homepage sections (several are reused elsewhere)
  pages.mjs     every other page type
  build.mjs     writes public/, sitemap.xml, robots.txt, JSON endpoints
public/
  assets/css/site.css     design system
  assets/js/floor.js      procedural surface renderer
  assets/js/site.js       interaction layer
server.mjs      static server + /api/lead
check.mjs       crawls every page: JS errors, meta lengths, duplicate titles,
                JSON-LD validity, H1 count, broken internal links
```

## Leads

Form and estimator submissions POST to `/api/lead` and are appended to
`leads.ndjson`, then printed to the server console. Each record carries the
source page, UTM/gclid attribution, timestamp, requested service, ZIP, garage
size, contact details and photo metadata. `server.mjs` marks the spots where
email, CRM, Google Sheets and SMS integrations would attach. `GET /api/leads`
returns what has been captured.

## SEO and analytics

Per-page titles, descriptions and canonicals; LocalBusiness, Service, FAQPage,
Product, ItemList and BreadcrumbList JSON-LD; Open Graph and Twitter cards;
generated sitemap and robots.txt. `npm run check` enforces the basics.

Analytics is wired through one `HL.track()` funnel that pushes to `dataLayer`,
`gtag` and `fbq` — quote start/completion, phone and text clicks, colour
visualiser use, pricing interactions, gallery clicks and FAQ opens. Drop real
IDs into the commented block in `build/layout.mjs` to switch it on.

## Placeholder content

The phone number is a 555 demo number. Reviews are clearly marked as
placeholders pending a real Google feed. Projects are demonstration files
structured exactly as real jobs will be logged. Swap `site.origin` in
`build/data.mjs` for the production domain before launch.
