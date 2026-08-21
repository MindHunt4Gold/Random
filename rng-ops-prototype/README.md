# Prairie Horizon RNG — Operations & Alarm Intelligence Console

A browser prototype of a modern operations interface for a **fictional** renewable natural gas
facility. It exists to answer one question better than a legacy SCADA mimic can:

> *What is happening, where is it happening, what is affected, how severe is it, and where do I click next?*

Everything in it is simulated. There is no PLC, no historian, no control path — and no way to add
one without writing new code, which is the point.

![read-only](https://img.shields.io/badge/mode-read--only-informational) ![data](https://img.shields.io/badge/data-simulated-yellow)

---

## Running it

**Requires Node.js 20.19+ or 22.12+** (`node -v` to check; get it from [nodejs.org](https://nodejs.org)).

```bash
git clone https://github.com/MindHunt4Gold/Random.git
cd Random
git checkout claude/rng-plant-hmi-prototype-5sjg1y
cd rng-ops-prototype

npm install          # ~30 s
npm run dev          # → http://localhost:5173
```

Open the URL it prints. That is the whole setup — no database, no API keys, no services.

### Other commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Static bundle in `dist/` — serve it from any web server or subpath |
| `npm run preview` | Serve the `dist/` build locally to check it |
| `npm run build:standalone` | **One self-contained file** — see below |
| `npm run typecheck` | TypeScript, no emit |

### The single-file demo build

```bash
npm run build:standalone     # → dist-standalone/index.html  (~1.8 MB)
```

That one file contains the entire application — markup, styles, script, fonts and all the seeded
data inlined. **Double-click it and it runs**, offline, with the 3D view intact. Nothing is fetched
at any point.

It exists because this is a demo artefact. Handing someone a single attachment they can open on a
plant-office laptop with no Node, no install and no network is a materially different pitch from
"let me set something up on your machine first."

Two notes on how it is built (`vite.config.ts`): the bundle is emitted as an IIFE rather than an ES
module, because browsers refuse to load ES modules over `file://` no matter how the paths are
written; and the inlined script is placed at the end of `<body>`, because an inline script cannot be
deferred and would otherwise run before `#root` exists.

---

## What is mocked

| Layer | Reality in this prototype |
|---|---|
| Process values | ~90 instruments seeded with plausible values in `src/data/instruments.ts`. A 2 s "scan" jitters them around their baseline. Pause it with the **SIM** button in the header. |
| History / trends | Synthesised on demand from a hash of the tag name (`src/data/trends.ts`), so every reload and every screen shows the *same* curve. No data is stored. |
| Alarms | A fixed set of 20 alarms with severities, states, acknowledgements and correlations (`src/data/alarms.ts`). |
| Events | A hand-written event stream (`src/data/events.ts`). |
| 3D model | Block geometry placed on a site grid (`src/data/layout3d.ts`). Not an engineering model. |
| Clock | Frozen at `2026-08-21 12:52 CT` (`DEMO_NOW`) so every duration in the UI reads identically on every run. |

**Not implemented, deliberately:** acknowledge / shelve / suppress, set-point changes, start-stop
commands, or any other write. Buttons that would perform them do not exist.

---

## Features

**Facility overview** — process flow map with per-area health, live headline values and alarm
counts; ranked "needs attention now" list; correlated-situation cards; per-area KPI cards;
off-normal reading list.

**Eleven process screens** — purpose-built mimics for manure handling, the substrate manifold, both
digesters, flare, gas upgrade, dehydration, compression, chromatographs, truck loading and
utilities. Every symbol is bound to a real asset record and opens its detail panel on click.

**Alarm centre** — filter by severity, area, text, acknowledgement state; sort by time, duration,
severity or area; three presentations: flat list, grouped by area, or **grouped by correlated
situation** with a working root-cause hypothesis per group.

**Alarm detail** — severity, state, first occurrence, duration, acknowledgement, condition text,
likely impact, recommended operator checks, related process variables charted with alarm markers,
related alarms, nearby assets (computed from the site model), and recent event history. Three
cross-navigation actions: open the process screen, locate in 3D, open in trends.

**Asset detail drawer** — live instrument list, health summary, upstream/downstream relationships,
sub-assets, nearby assets, per-tag trends, event history, and document/maintenance placeholders.

**Trends** — up to 8 tags, stacked or overlaid, over 1 h / 8 h / 24 h / 7 d, with configured Hi/Lo
limits drawn as reference lines and alarm activations marked on the axis. Min/max/mean/Δ per tag.

**3D plant** — see below.

**Also** — global search (`⌘K` or `/`) across tags, assets, alarms and areas; asset register with
filters; filterable event history; light/dark themes.

---

## How the 3D view works

`src/components/three/PlantScene.tsx`, built on React Three Fiber.

- **The model.** `src/data/layout3d.ts` holds ~34 nodes, each with a position on a metre-scale site
  grid, a shape (`dome-tank`, `cylinder`, `stack`, `box`, `skid`, `canopy`), a size, and the **asset
  id it represents**. Because node ids *are* asset ids, a click in the scene resolves to the same
  asset record the 2D screens use — the two views cannot drift apart.
- **Colour.** Each block's health comes from `assetHealth()`, the same function the 2D screens use.
  The state colour tints the steel rather than repainting it, and a bright status band is drawn at
  the base — a 10 m digester rendered in solid red reads as decoration, not data.
- **Alarms** raise a pulsing beacon above the asset, sized by severity.
- **Locate.** `Locate in 3D` (from an alarm or an asset) sets `locateAssetId`; `CameraRig` lerps the
  camera and orbit target to that asset, drops a ground ring, and the side panel lists what is
  within 20 m. Nothing is dimmed — seeing the neighbours is the entire purpose.
- **Isolate.** Selecting an area from the rail (or clicking its ground zone) dims every other area
  and flies to that area's anchor.
- **Pipes** are simplified corridors with automatic rack stanchions under elevated runs.

It is intentionally low-detail. A production build would swap the primitives for the plant's own
IFC or point-cloud model without changing anything above it.

---

## Architecture

```
src/
  types/            domain model (Facility · Area · Asset · Instrument · Alarm · Event · Trend)
  data/             all seeded fiction
    facility.ts       site + 11 process areas + the frozen demo clock
    assets.ts         asset register with hierarchy and process relationships
    instruments.ts    ~90 tags with units, alarm bands, and drift used to stage the scenarios
    alarms.ts         alarms + the two correlated clusters
    events.ts         event / audit stream
    trends.ts         deterministic mock historian
    layout3d.ts       site plan for the digital twin
  lib/
    health.ts         every colour decision in the app resolves through here
    format.ts         durations, plant-local clock, value rendering
    spatial.ts        "what is near this?" from the site model
    tone.ts           semantic tone → CSS custom properties
  store/useAppStore   selection, drawers, camera intent, theme, simulated scan
  components/
    layout/           app shell, navigation, status strip
    common/           primitives, readouts, KPI cards, sparklines, command palette
    process/          P&ID symbol kit + the 11 area diagrams
    alarms/  assets/  trends/  three/
  pages/              Overview · ProcessArea · Alarms · Trends · Plant3D · Assets · Events
```

Two rules keep the UI coherent:

1. **One source of colour.** Area, asset and facility health all resolve through `lib/health.ts`;
   an entity is exactly as unhealthy as its worst active alarm. Instrument readouts colour from
   their own configured band. Nothing picks a colour ad hoc.
2. **One source of identity.** 3D nodes, diagram symbols, alarm rows and table rows all key off the
   same asset and instrument ids, so any view can hand off to any other view.

### Connecting real data later

`useAppStore.live` is a plain `Record<tagId, number>` that the simulated scan writes to and every
readout reads from. Replacing `tick()` with a read-only historian or OPC-UA subscription that writes
the same map is the whole integration — no component changes. That is the only seam that would need
to open, and it is one-way by construction.

---

## Documentation

- [`CONCEPT.md`](./CONCEPT.md) — the fictional plant, the tag naming logic, and a click-by-click
  walkthrough of both demo scenarios.

---

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Three Fiber / three.js · Recharts · Zustand.
No backend, no network calls, no analytics.
