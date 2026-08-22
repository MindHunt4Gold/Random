/* Crawls every page in the sitemap and reports JS errors, meta problems,
   duplicate titles/descriptions, invalid JSON-LD and broken internal links.
   Usage: npm run check   (server must already be running)
*/
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const EXE = process.env.CHROME_PATH || undefined;   // set if Playwright's bundled build is missing
const b = await chromium.launch(EXE ? { executablePath: EXE } : {});
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const problems = [];
p.on('pageerror', e => problems.push(`${p.url()} :: PAGEERROR ${e.message}`));
p.on('console', m => { const t = m.text(); if (m.type() === 'error' && !/ERR_CONNECTION_RESET|fonts.googleapis/.test(t)) problems.push(`${p.url()} :: ${t}`); });

const urls = readFileSync('public/sitemap.xml','utf8').match(/<loc>([^<]+)<\/loc>/g).map(x=>x.replace(/<\/?loc>/g,''));
console.log('checking', urls.length, 'pages');
const seen = { titles: new Map(), descs: new Map() };
for (const u of urls) {
  const res = await p.goto(u, { waitUntil: 'domcontentloaded' });
  if (res.status() !== 200) problems.push(`${u} :: HTTP ${res.status()}`);
  await p.waitForTimeout(140);
  const meta = await p.evaluate(() => ({
    title: document.title,
    desc: (document.querySelector('meta[name=description]')||{}).content || '',
    canonical: (document.querySelector('link[rel=canonical]')||{}).href || '',
    h1: [...document.querySelectorAll('h1')].map(h=>h.textContent.trim()),
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>{ try { JSON.parse(s.textContent); return 'ok'; } catch(e){ return 'BAD JSON-LD'; } }),
    og: !!document.querySelector('meta[property="og:title"]'),
    imgNoAlt: [...document.querySelectorAll('img')].filter(i=>!i.alt).length
  }));
  const path = new URL(u).pathname;
  if (meta.h1.length !== 1) problems.push(`${path} :: ${meta.h1.length} h1 tags`);
  if (meta.title.length > 65) problems.push(`${path} :: title ${meta.title.length} chars — "${meta.title}"`);
  if (meta.desc.length < 70 || meta.desc.length > 165) problems.push(`${path} :: desc ${meta.desc.length} chars`);
  if (!meta.canonical) problems.push(`${path} :: no canonical`);
  if (!meta.og) problems.push(`${path} :: no og:title`);
  if (meta.ld.includes('BAD JSON-LD')) problems.push(`${path} :: invalid JSON-LD`);
  if (meta.imgNoAlt) problems.push(`${path} :: ${meta.imgNoAlt} img without alt`);
  if (seen.titles.has(meta.title)) problems.push(`${path} :: duplicate title with ${seen.titles.get(meta.title)}`);
  seen.titles.set(meta.title, path);
  if (seen.descs.has(meta.desc)) problems.push(`${path} :: duplicate description with ${seen.descs.get(meta.desc)}`);
  seen.descs.set(meta.desc, path);
}
// internal link check
await p.goto('http://localhost:4321/', { waitUntil: 'domcontentloaded' });
const links = await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="/"]')].map(a=>a.getAttribute('href').split('#')[0].split('?')[0]))]);
for (const l of links) {
  const r = await p.request.get('http://localhost:4321' + l);
  if (r.status() !== 200) problems.push(`link ${l} :: HTTP ${r.status()}`);
}
console.log(problems.length ? 'ISSUES:\n' + problems.join('\n') : '✓ no issues across ' + urls.length + ' pages and ' + links.length + ' links');
await b.close();
