# Random

## rng-ops-prototype

A browser prototype of a modern SCADA/HMI and alarm-intelligence console for a **fictional**
renewable natural gas facility — *Prairie Horizon RNG*.

Read-only, fully simulated, no control path. It demonstrates how a legacy plant mimic and alarm
banner could be reimagined as a ranked, correlated, spatially-aware operations console with a
digital-twin layer.

Requires Node.js 20.19+ or 22.12+.

```bash
cd rng-ops-prototype
npm install
npm run dev          # → http://localhost:5173
```

Or build a **single self-contained HTML file** you can double-click — offline, no server, 3D
included:

```bash
npm run build:standalone     # → dist-standalone/index.html
```

- [`rng-ops-prototype/README.md`](./rng-ops-prototype/README.md) — features, architecture, how the 3D view works
- [`rng-ops-prototype/CONCEPT.md`](./rng-ops-prototype/CONCEPT.md) — the fictional plant, tag naming, demo scenarios
