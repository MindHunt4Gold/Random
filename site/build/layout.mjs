import { site, nav, blends, layers } from './data.mjs';

export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const abs = (p) => site.origin.replace(/\/$/, '') + p;

/* ---------- icons ---------- */
export const ic = {
  arrow: '<svg class="btn-ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="16" height="16" aria-hidden="true"><path d="M5 12h13M12 5l7 7-7 7"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="vs__ic" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="vs__ic" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
  msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 20.5l1.5-5.2a8.4 8.4 0 0 1-.9-3.8 8.4 8.4 0 0 1 8.4-9 8.4 8.4 0 0 1 9 9Z"/></svg>',
  quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M9 15h6M9 11h3"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01Z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  grind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M8 7 4 11l4 4M16 17l4-4-4-4"/></svg>'
};

const markSVG = `<svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
  <rect x="2" y="4" width="28" height="5" fill="#E2531C"/>
  <rect x="2" y="12" width="28" height="5" fill="#9AA0A7"/>
  <rect x="2" y="20" width="28" height="8" fill="#3A3D44"/>
</svg>`;

/* ---------- JSON-LD ---------- */
function localBusiness() {
  return {
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': abs('/#business'),
    name: site.name,
    legalName: site.legal,
    description: site.tagline,
    url: abs('/'),
    telephone: site.phoneRaw,
    email: site.email,
    priceRange: '$$-$$$',
    image: abs('/assets/img/og-default.svg'),
    logo: abs('/assets/img/logo.svg'),
    foundingDate: String(site.founded),
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.state, postalCode: site.zip, addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: [
      { '@type': 'City', name: 'Aubrey' }, { '@type': 'City', name: 'Providence Village' },
      { '@type': 'City', name: 'Cross Roads' }, { '@type': 'City', name: 'Little Elm' },
      { '@type': 'City', name: 'Pilot Point' }, { '@type': 'City', name: 'Prosper' },
      { '@type': 'City', name: 'Celina' }, { '@type': 'City', name: 'Denton' },
      { '@type': 'PostalAddress', postalCode: '76227' }
    ],
    serviceArea: {
      '@type': 'GeoCircle',
      geoMidpoint: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
      geoRadius: String(site.radiusMiles * 1609)
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '18:00' }
    ],
    sameAs: Object.values(site.social),
    knowsAbout: ['Garage floor coating', 'Epoxy flooring', 'Polyaspartic coating', 'Polyurea coating', 'Concrete crack repair', 'Diamond grinding']
  };
}

function breadcrumbLD(crumbs) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem', position: i + 1, name: c.label,
      item: c.href ? abs(c.href) : undefined
    }))
  };
}

/* ---------- nav / drawer ---------- */
function navHTML(current) {
  const links = nav.filter(n => n.href !== '/').map(n =>
    `<a class="nav__link" href="${n.href}"${current === n.href ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`
  ).join('');
  return `
<a class="sr" href="#main">Skip to content</a>
<header class="nav">
  <div class="nav__inner">
    <a class="brand" href="/" aria-label="${esc(site.name)} — home">
      ${markSVG}
      <span class="brand__name">Hardline<span class="brand__sub">Coatings Co. · Aubrey TX</span></span>
    </a>
    <nav class="nav__links" aria-label="Primary">${links}</nav>
    <a class="nav__phone" href="tel:${site.phoneRaw}" data-loc="nav">${ic.phone}${esc(site.phone)}</a>
    <a class="btn btn--sm nav__cta" href="/quote/" data-magnet>Get a Quote ${ic.arrow}</a>
    <button class="nav__burger" aria-label="Menu" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span></button>
  </div>
</header>
<div class="drawer" id="drawer">
  ${nav.map((n, i) => `<a class="drawer__link" href="${n.href}" style="--i:${i}">${esc(n.label)}<span>${String(i + 1).padStart(2, '0')}</span></a>`).join('')}
  <a class="btn btn--lg mt-3" href="/quote/">Get My Free Quote ${ic.arrow}</a>
  <a class="link-ar mt-3" href="tel:${site.phoneRaw}" data-loc="drawer">${esc(site.phone)}</a>
</div>`;
}

function mobileBar() {
  return `
<nav class="mobar" aria-label="Quick contact">
  <a href="tel:${site.phoneRaw}" data-loc="mobile_bar">${ic.phone}Call</a>
  <a href="sms:${site.sms}?&body=Hi%20Hardline%20-%20I'd%20like%20a%20garage%20floor%20quote." data-loc="mobile_bar">${ic.msg}Text</a>
  <a href="/quote/">${ic.quote}Free Quote</a>
</nav>`;
}

/* ---------- footer ---------- */
function footerHTML(services, areas) {
  return `
<footer class="foot">
  <div class="wrap">
    <div class="foot__grid">
      <div>
        <a class="brand" href="/">${markSVG}<span class="brand__name">Hardline<span class="brand__sub">Coatings Co.</span></span></a>
        <p class="small muted mt-2" style="max-width:38ch">${esc(site.tagline)} Locally owned and operated out of Aubrey, serving the 380 corridor and North Denton County.</p>
        <div class="mt-3">
          <a class="link-ar" href="tel:${site.phoneRaw}" data-loc="footer">${esc(site.phone)}</a>
        </div>
        <p class="small muted mt-2">${esc(site.hours)}</p>
      </div>
      <div>
        <h4>Services</h4>
        <ul>${services.map(s => `<li><a href="/services/${s.slug}/">${esc(s.name)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="/our-system/">Our System</a></li>
          <li><a href="/projects/">Projects</a></li>
          <li><a href="/colors/">Flake Colors</a></li>
          <li><a href="/pricing/">Pricing</a></li>
          <li><a href="/about/">About</a></li>
          <li><a href="/warranty/">Warranty</a></li>
          <li><a href="/neighbor-program/">Neighbor Program</a></li>
          <li><a href="/faq/">FAQ</a></li>
        </ul>
      </div>
      <div>
        <h4>Service Areas</h4>
        <ul>${areas.slice(0, 8).map(a => `<li><a href="/areas/${a.slug}/">${esc(a.label)}${a.kind === 'city' ? ', TX' : ''}</a></li>`).join('')}
        <li><a href="/service-areas/">All service areas</a></li></ul>
      </div>
    </div>
    <div class="foot__word" aria-hidden="true">GRIND · REPAIR · COAT · PROTECT</div>
    <div class="foot__bottom">
      <span>&copy; <span data-year></span> ${esc(site.legal)} · ${esc(site.city)}, ${esc(site.state)} ${esc(site.zip)}</span>
      <span>Aubrey · Providence Village · 76227 · North Denton County</span>
    </div>
    <p class="small muted mt-2" style="opacity:.55;font-size:.7rem">Demonstration build. Project photography, reviews and phone number are placeholder content pending real job files.</p>
  </div>
</footer>`;
}

/* ---------- shared sections ---------- */
export function ctaSection(blend = 'obsidian') {
  return `
<section class="cta">
  <canvas data-scene="macro" data-blend="${blend}" data-scale="3.4" aria-hidden="true"></canvas>
  <div class="cta__scrim"></div>
  <div class="wrap cta__inner">
    <p class="eyebrow" data-num="—">Next step</p>
    <h2 data-reveal>Ready to build a garage you actually want to show off?</h2>
    <div class="cta__row" data-reveal style="--d:120ms">
      <a class="btn btn--lg" href="/quote/" data-magnet>Get a Free Quote ${ic.arrow}</a>
      <a class="btn btn--lg btn--ghost" href="tel:${site.phoneRaw}" data-loc="cta">${ic.phone} Call ${esc(site.phone)}</a>
    </div>
    <p class="cta__geo" data-reveal style="--d:200ms">Aubrey &nbsp;•&nbsp; Providence Village &nbsp;•&nbsp; 76227 &nbsp;•&nbsp; North Denton County</p>
  </div>
</section>`;
}

export function crumbsHTML(crumbs) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs.map((c, i) =>
    `<li>${c.href && i < crumbs.length - 1 ? `<a href="${c.href}">${esc(c.label)}</a>` : `<span>${esc(c.label)}</span>`}</li>`
  ).join('')}</ol></nav>`;
}

export function pageHead({ title, desc, path, crumbs, blend = 'graphite', h1, lead, kicker }) {
  return `
<section class="phead">
  <canvas data-scene="macro" data-blend="${blend}" data-scale="3" aria-hidden="true"></canvas>
  <div class="wrap phead__inner">
    ${crumbs ? crumbsHTML(crumbs) : ''}
    ${kicker ? `<p class="eyebrow" data-num="—">${esc(kicker)}</p>` : ''}
    <h1 class="h-xl">${esc(h1 || title)}</h1>
    ${lead ? `<p class="lead mt-3">${lead}</p>` : ''}
  </div>
</section>`;
}

/* ---------- document shell ---------- */
export function page({
  title, desc, path, body, extraLD = [], crumbs = null, ogType = 'website',
  services = [], areas = [], bodyClass = '', preload = []
}) {
  const canonical = abs(path);
  const graph = [
    localBusiness(),
    { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: site.name, publisher: { '@id': abs('/#business') } },
    { '@type': 'WebPage', '@id': canonical + '#page', url: canonical, name: title, description: desc, isPartOf: { '@id': abs('/#website') }, about: { '@id': abs('/#business') } },
    ...(crumbs ? [breadcrumbLD(crumbs)] : []),
    ...extraLD
  ];

  return `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0A0B0D">
<meta name="format-detection" content="telephone=yes">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta name="geo.region" content="US-TX">
<meta name="geo.placename" content="Aubrey, Texas">
<meta name="geo.position" content="${site.geo.lat};${site.geo.lng}">

<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${abs('/assets/img/og-default.svg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${abs('/assets/img/og-default.svg')}">

<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"></noscript>
<link rel="stylesheet" href="/assets/css/site.css">
${preload.map(p => `<link rel="preload" href="${p}" as="script">`).join('\n')}

<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>

<!-- ===== Analytics placeholders — drop real IDs in at launch =====
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-XXXXXXXXXX');gtag('config','AW-XXXXXXXXX');</script>
<script>!function(f,b,e,v,n,t,s){...Meta Pixel...}(window,document,'script');fbq('init','PIXEL_ID');fbq('track','PageView');</script>
Google Search Console: <meta name="google-site-verification" content="...">
Call tracking: swap tel: hrefs for a dynamic-number-insertion snippet.
============================================================== -->
</head>
<body class="${bodyClass}">
${navHTML(path)}
<main id="main">
${body}
</main>
${footerHTML(services, areas)}
${mobileBar()}
<script>window.HL_DATA=${JSON.stringify({
    blends: blends.map(b => ({ slug: b.slug, name: b.name, code: b.code, base: b.base, flakes: b.flakes, ratio: b.ratio, desc: b.desc })),
    layers: layers.map(l => ({ title: l.title, detail: l.detail, benefits: l.benefits, thickness: l.thickness }))
  })}</script>
<script src="/assets/js/floor.js" defer></script>
<script src="/assets/js/site.js" defer></script>
</body>
</html>`;
}
