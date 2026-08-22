import { mkdir, writeFile, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, services, projects, areas, blends, faqs, pricing, layers, process as steps } from './data.mjs';
import { homePage } from './home.mjs';
import * as P from './pages.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'public');

const pages = [];
async function emit(path, html) {
  const file = path === '/404.html' ? join(OUT, '404.html') : join(OUT, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  if (path !== '/404.html') pages.push(path);
}

/* ---------- brand assets (SVG — no binary deps) ---------- */
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
<rect width="32" height="32" fill="#0A0B0D"/>
<rect x="4" y="6" width="24" height="4" fill="#E2531C"/>
<rect x="4" y="13" width="24" height="4" fill="#9AA0A7"/>
<rect x="4" y="20" width="24" height="6" fill="#3A3D44"/>
</svg>`;

const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64">
<rect x="2" y="12" width="40" height="8" fill="#E2531C"/>
<rect x="2" y="26" width="40" height="8" fill="#9AA0A7"/>
<rect x="2" y="40" width="40" height="12" fill="#3A3D44"/>
<text x="56" y="38" font-family="'Barlow Condensed',Impact,sans-serif" font-size="34" font-weight="700" letter-spacing="1" fill="#F1EFEC">HARDLINE</text>
<text x="57" y="52" font-family="monospace" font-size="9" letter-spacing="4" fill="#93908A">COATINGS CO. · AUBREY TX</text>
</svg>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#141619"/><stop offset="55%" stop-color="#0A0B0D"/><stop offset="100%" stop-color="#1B1E23"/>
  </linearGradient>
  <radialGradient id="glow" cx="78%" cy="20%" r="60%">
    <stop offset="0%" stop-color="#E2531C" stop-opacity=".22"/><stop offset="100%" stop-color="#E2531C" stop-opacity="0"/>
  </radialGradient>
  <pattern id="flk" width="26" height="26" patternUnits="userSpaceOnUse">
    <rect width="26" height="26" fill="none"/>
    <rect x="2" y="4" width="6" height="4" fill="#9AA0A7" opacity=".5" transform="rotate(18 5 6)"/>
    <rect x="14" y="12" width="5" height="4" fill="#D7DADE" opacity=".4" transform="rotate(-24 16 14)"/>
    <rect x="7" y="18" width="6" height="3" fill="#2B2E33" opacity=".6" transform="rotate(40 10 19)"/>
  </pattern>
</defs>
<rect width="1200" height="630" fill="url(#bg)"/>
<rect width="1200" height="630" fill="url(#flk)" opacity=".55"/>
<rect width="1200" height="630" fill="url(#glow)"/>
<rect x="0" y="0" width="1200" height="6" fill="#E2531C"/>
<g transform="translate(80,96)">
  <rect x="0" y="0" width="52" height="10" fill="#E2531C"/>
  <rect x="0" y="18" width="52" height="10" fill="#9AA0A7"/>
  <rect x="0" y="36" width="52" height="14" fill="#3A3D44"/>
</g>
<text x="152" y="130" font-family="'Barlow Condensed',Impact,sans-serif" font-size="40" font-weight="700" letter-spacing="2" fill="#F1EFEC">HARDLINE COATINGS CO.</text>
<text x="153" y="156" font-family="monospace" font-size="15" letter-spacing="7" fill="#93908A">AUBREY · PROVIDENCE VILLAGE · 76227</text>
<text x="80" y="330" font-family="'Barlow Condensed',Impact,sans-serif" font-size="118" font-weight="700" letter-spacing="-1" fill="#F1EFEC">GARAGE FLOORS</text>
<text x="80" y="440" font-family="'Barlow Condensed',Impact,sans-serif" font-size="118" font-weight="700" letter-spacing="-1" fill="#E2531C">BUILT FOR TEXAS</text>
<rect x="80" y="486" width="1040" height="1" fill="#ffffff" opacity=".12"/>
<text x="80" y="536" font-family="monospace" font-size="19" letter-spacing="3" fill="#C8C5C0">FULL-FLAKE · EPOXY · POLYUREA · POLYASPARTIC</text>
<text x="80" y="570" font-family="monospace" font-size="15" letter-spacing="3" fill="#6B6862">DIAMOND-GROUND PREP · UV-STABLE TOPCOAT · WRITTEN WARRANTY</text>
</svg>`;

/* ---------- CMS-ready JSON (owner-editable content endpoints) ---------- */
const contentJSON = {
  'projects.json': projects,
  'colors.json': blends,
  'areas.json': areas.map(a => ({ slug: a.slug, label: a.label, city: a.city, kind: a.kind, url: `/areas/${a.slug}/` })),
  'services.json': services.map(s => ({ slug: s.slug, name: s.name, blurb: s.blurb, url: `/services/${s.slug}/` })),
  'faqs.json': faqs,
  'pricing.json': pricing,
  'system.json': layers,
  'process.json': steps
};

async function main() {
  await rm(join(OUT, 'services'), { recursive: true, force: true });
  await rm(join(OUT, 'areas'), { recursive: true, force: true });
  await rm(join(OUT, 'projects'), { recursive: true, force: true });

  await emit('/', homePage());
  await emit('/services/', P.servicesIndex());
  for (const s of services) await emit(`/services/${s.slug}/`, P.servicePage(s));
  await emit('/our-system/', P.systemPage());
  await emit('/projects/', P.projectsIndex());
  for (const p of projects) await emit(`/projects/${p.slug}/`, P.projectPage(p));
  await emit('/colors/', P.colorsPage());
  await emit('/pricing/', P.pricingPage());
  await emit('/service-areas/', P.serviceAreasPage());
  for (const a of areas) await emit(`/areas/${a.slug}/`, P.areaPage(a));
  await emit('/about/', P.aboutPage());
  await emit('/faq/', P.faqPage());
  await emit('/warranty/', P.warrantyPage());
  await emit('/neighbor-program/', P.neighborPage());
  await emit('/quote/', P.quotePage());
  await emit('/thank-you/', P.thankYouPage());
  await emit('/404.html', P.notFoundPage());

  /* assets */
  await mkdir(join(OUT, 'assets', 'img'), { recursive: true });
  await writeFile(join(OUT, 'assets', 'img', 'favicon.svg'), favicon);
  await writeFile(join(OUT, 'assets', 'img', 'logo.svg'), logo);
  await writeFile(join(OUT, 'assets', 'img', 'og-default.svg'), og);

  /* owner-editable content endpoints */
  await mkdir(join(OUT, 'data'), { recursive: true });
  for (const [name, val] of Object.entries(contentJSON)) {
    await writeFile(join(OUT, 'data', name), JSON.stringify(val, null, 2));
  }

  /* sitemap */
  const priority = p => p === '/' ? '1.0'
    : /^\/(services|projects|colors|pricing|service-areas|quote)\/$/.test(p) ? '0.9'
      : /^\/(areas|services)\//.test(p) ? '0.8'
        : /thank-you/.test(p) ? '0.2' : '0.7';
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(p => p !== '/thank-you/').map(p => `  <url>
    <loc>${site.origin}${p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${priority(p)}</priority>
  </url>`).join('\n')}
</urlset>`;
  await writeFile(join(OUT, 'sitemap.xml'), sitemap);

  /* robots */
  await writeFile(join(OUT, 'robots.txt'), `User-agent: *
Allow: /
Disallow: /thank-you/
Disallow: /api/

Sitemap: ${site.origin}/sitemap.xml
`);

  /* humans / launch notes */
  await writeFile(join(OUT, 'humans.txt'), `/* TEAM */
${site.legal} — ${site.city}, ${site.state}

/* SITE */
Standards: HTML5, CSS custom properties, vanilla JS, Canvas 2D
Components: procedural surface renderer (no bitmap assets)
Build: static generator, content in /build/data.mjs and /data/*.json
`);

  console.log(`✓ ${pages.length} pages`);
  console.log(`  services: ${services.length} · projects: ${projects.length} · areas: ${areas.length} · blends: ${blends.length}`);
  console.log(`  sitemap.xml, robots.txt, ${Object.keys(contentJSON).length} JSON content endpoints`);
}

main().catch(e => { console.error(e); process.exit(1); });
