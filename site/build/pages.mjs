import { site, services, blends, layers, process, projects, galleryFilters, areas, pricing, priceFactors, faqs, reviews, neighborhoodBand } from './data.mjs';
import { page, ic, esc, abs, ctaSection, pageHead, crumbsHTML } from './layout.mjs';
import { visualizer, estimator, processSection, neighborSection, warrantySection, mapSection, reviewSection } from './home.mjs';

const S = n => String(n).padStart(2, '0');
const base = { services, areas };
const HOME = { label: 'Home', href: '/' };

/* ============================================================
   SERVICES INDEX
   ============================================================ */
export function servicesIndex() {
  const crumbs = [HOME, { label: 'Services', href: '/services/' }];
  return page({
    ...base,
    title: 'Concrete Coating Services | Aubrey & North Denton County, TX',
    desc: 'Garage floor coatings, full-flake and polyaspartic systems, patios, workshops and small commercial concrete across Aubrey and the 380 corridor.',
    path: '/services/', crumbs,
    body: `
${pageHead({ h1: 'Services', kicker: 'What we build', crumbs, blend: 'graphite', lead: 'Six systems, one preparation standard. Every floor starts diamond-ground and ends with a topcoat specified for what that surface actually has to survive.' })}
<section class="section">
  <div class="wrap">
    <div class="grid g-3">
      ${services.map((s, i) => `
      <a class="svc" href="/services/${s.slug}/" data-reveal style="--d:${i * 70}ms" data-tilt="3">
        <div class="svc__vis"><canvas data-scene="macro" data-blend="${s.blend}" data-seed="svcidx-${s.slug}" data-scale="2.2" aria-hidden="true"></canvas><span class="svc__no">${S(i + 1)}</span></div>
        <div class="svc__body">
          <p style="font-family:var(--f-mono);font-size:.62rem;letter-spacing:.18em;text-transform:uppercase;color:var(--flame)">${esc(s.tag)}</p>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.blurb)}</p>
          <span class="svc__more">Explore ${ic.arrow}</span>
        </div>
      </a>`).join('')}
    </div>
  </div>
</section>
${processSection}
${ctaSection('graphite')}`
  });
}

/* ============================================================
   SERVICE DETAIL
   ============================================================ */
export function servicePage(s) {
  const crumbs = [HOME, { label: 'Services', href: '/services/' }, { label: s.name, href: `/services/${s.slug}/` }];
  const others = services.filter(x => x.slug !== s.slug);
  const rel = projects.filter(p => p.blend === s.blend).slice(0, 3);
  const relProjects = (rel.length ? rel : projects.slice(0, 3));
  return page({
    ...base,
    title: s.title, desc: s.desc, path: `/services/${s.slug}/`, crumbs,
    extraLD: [{
      '@type': 'Service',
      name: s.name, serviceType: s.name, description: s.desc,
      provider: { '@id': abs('/#business') },
      url: abs(`/services/${s.slug}/`),
      areaServed: ['Aubrey TX', 'Providence Village TX', 'Cross Roads TX', 'Little Elm TX', 'Pilot Point TX', 'Prosper TX', 'Celina TX', 'Denton TX'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: `${s.name} options`,
        itemListElement: blends.slice(0, 5).map(b => ({ '@type': 'Offer', itemOffered: { '@type': 'Product', name: `${b.name} flake blend` } }))
      }
    }],
    body: `
${pageHead({ h1: s.h1, kicker: s.tag, crumbs, blend: s.blend, lead: esc(s.intro) })}
<section class="section">
  <div class="wrap">
    <div class="split">
      <div class="prose">
        ${s.sections.map(sec => `<h2>${esc(sec.h2)}</h2>${sec.body.map(p => `<p>${esc(p)}</p>`).join('')}`).join('')}
        <h2>Ready to price it?</h2>
        <p>Send the details and photos through the estimator and you will have a preliminary range immediately, or call and we will get out for a walkthrough.</p>
        <p><a class="btn mt-2" href="/quote/?service=${encodeURIComponent(s.name)}">Get my free quote ${ic.arrow}</a></p>
      </div>
      <aside>
        <div class="panel ticked" data-reveal="scale">
          <p class="eyebrow" data-num="—">System spec</p>
          <table class="spec"><tbody>
            ${layers.map(l => `<tr><th>${esc(l.title)}</th><td>${esc(l.thickness)} — ${esc(l.short)}</td></tr>`).join('')}
          </tbody></table>
          <a class="link-ar mt-3" href="/our-system/">Full cross section ${ic.arrow}</a>
        </div>
        <div class="panel mt-3" data-reveal>
          <p class="eyebrow" data-num="—">Typical pricing</p>
          ${pricing.slice(0, 3).map(p => `<div class="tier"><b style="font-size:1.3rem">${p.low ? '$' + (p.low / 1000).toFixed(2).replace('.00', '') + 'k' : '—'}</b><span><em>${esc(p.tier)}</em>$${p.low.toLocaleString()}–$${p.high.toLocaleString()} · ${esc(p.sqft)}</span></div>`).join('')}
          <a class="link-ar mt-3" href="/pricing/">Full pricing ${ic.arrow}</a>
        </div>
        <div class="panel mt-3" data-reveal>
          <p class="eyebrow" data-num="—">Other systems</p>
          <ul style="list-style:none;padding:0;margin:0">
            ${others.map(o => `<li style="border-bottom:1px solid var(--line)"><a href="/services/${o.slug}/" style="display:block;padding:.8rem 0;font-family:var(--f-display);font-size:1.15rem;text-transform:uppercase;letter-spacing:.04em;color:var(--bone-dim)">${esc(o.name)}</a></li>`).join('')}
          </ul>
        </div>
      </aside>
    </div>
  </div>
</section>
<section class="section section--dark">
  <div class="wrap">
    <p class="eyebrow" data-num="—">Related work</p>
    <h2 data-reveal>Projects like this</h2>
    <div class="grid g-3 mt-3">
      ${relProjects.map(p => projCard(p)).join('')}
    </div>
  </div>
</section>
${ctaSection(s.blend)}`
  });
}

/* Keeps project meta descriptions inside the 120–158 char window search
   engines actually render, without duplicating the locality twice. */
function projectDesc(p, b) {
  var where = p.neighborhood === p.city ? `${p.city}, TX` : `${p.neighborhood}, ${p.city} TX`;
  var d = `${p.sqft} sq ft ${p.type.toLowerCase()} in ${where}. ${b.name} flake blend, ${p.system}.`;
  return d.length < 120 ? d + ' Slab condition and repairs documented.' : d;
}

function projCard(p) {
  return `
  <a class="proj" href="/projects/${p.slug}/" data-tags="${p.tags.join('|')}" data-slug="${p.slug}" data-reveal>
    <div class="proj__vis"><canvas data-scene="${p.type === 'Patio' ? 'patio' : 'garage'}" data-blend="${p.blend}" data-seed="proj-${p.slug}" style="aspect-ratio:${p.ratio}" aria-hidden="true"></canvas></div>
    <span class="proj__go">${ic.arrow}</span>
    <div class="proj__cap">
      <span>${esc(p.city)} · ${esc(p.type)} · ${p.sqft} sq ft</span>
      <h3>${esc(p.title)}</h3>
    </div>
  </a>`;
}

/* ============================================================
   OUR SYSTEM
   ============================================================ */
export function systemPage() {
  const crumbs = [HOME, { label: 'Our System', href: '/our-system/' }];
  return page({
    ...base,
    title: 'The Hardline Coating System — Six Layers | Aubrey, TX',
    desc: 'A layer-by-layer breakdown of our coating system: diamond-ground profile, crack repair, high-build base, full flake and UV-stable polyaspartic topcoat.',
    path: '/our-system/', crumbs,
    body: `
${pageHead({ h1: 'We don’t paint concrete. We build coating systems.', kicker: 'The system', crumbs, blend: 'silverado', lead: 'Six layers, each doing a specific job. Remove any one of them and the floor becomes a cosmetic finish with a shelf life.' })}
<section class="section">
  <div class="wrap">
    <div class="split" style="align-items:start">
      <div>
        <div class="sysviz__legend" role="tablist" aria-label="Coating system layers">
          ${layers.map((l, i) => `
          <button class="legend-item" role="tab" aria-selected="${i === 0}">
            <span class="legend-item__n">${S(i + 1)}</span>
            <span class="legend-item__t">${esc(l.title)}</span>
            <span class="legend-item__th">${esc(l.thickness)}</span>
          </button>`).join('')}
        </div>
        <div class="sysviz__detail" id="sysDetail" aria-live="polite"></div>
      </div>
      <div id="sysviz" class="sysviz">
        <div class="sysviz__stage">
          ${layers.map((l, i) => `
          <div class="layer" style="--face:${['#6f6d68', '#7d7a74', '#7a776f', '#43464b', '#4a4d52', '#53565c'][i]};--th:${l.key === 'slab' ? 34 : 10}px" data-i="${i}" tabindex="0" aria-label="${esc(l.title)}">
            <div class="layer__face"><canvas data-scene="layer" data-layer="${l.key}" data-blend="silverado" data-dpr="1.2" aria-hidden="true"></canvas></div>
            <div class="layer__edge"></div>
            <div class="layer__pin"><b>${S(i + 1)}</b> ${esc(l.title)}</div>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>
<section class="section section--dark">
  <div class="wrap">
    <p class="eyebrow" data-num="—">Layer by layer</p>
    <h2 data-reveal>The whole build,<br>in writing</h2>
    <div class="grid g-2 mt-4">
      ${layers.map((l, i) => `
      <article class="panel" data-reveal style="--d:${i * 60}ms">
        <p class="eyebrow" data-num="${S(i + 1)}">${esc(l.thickness)}</p>
        <h3>${esc(l.title)}</h3>
        <p class="muted mt-2">${esc(l.detail)}</p>
        <div class="tagrow">${l.benefits.map(b => `<span class="tag tag--on">${esc(b)}</span>`).join('')}</div>
      </article>`).join('')}
    </div>
  </div>
</section>
${processSection}
${ctaSection('silverado')}`
  });
}

/* ============================================================
   PROJECTS
   ============================================================ */
export function projectsIndex() {
  const crumbs = [HOME, { label: 'Projects', href: '/projects/' }];
  return page({
    ...base,
    title: 'Garage Floor Coating Projects | Aubrey & Providence Village, TX',
    desc: 'Project gallery of garage floor coatings, patios, workshops and commercial floors across Aubrey, Providence Village, Little Elm and the 380 corridor.',
    path: '/projects/', crumbs,
    extraLD: [{
      '@type': 'ItemList',
      itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/projects/${p.slug}/`), name: p.title }))
    }],
    body: `
${pageHead({ h1: 'Projects', kicker: 'Recent work', crumbs, blend: 'obsidian', lead: 'Every job gets a file: slab condition, repairs performed, system installed, blend selected and square footage. These are demonstration entries built to the same structure real jobs will use.' })}
<section class="section" id="gallery">
  <div class="wrap">
    <div class="filters">
      <button class="filter is-on" data-filter="all">All (${projects.length})</button>
      ${galleryFilters.map(f => `<button class="filter" data-filter="${esc(f)}">${esc(f)}</button>`).join('')}
    </div>
    <div class="masonry">
      ${projects.map(p => projCard(p)).join('')}
    </div>
    <p class="placeholder-note mt-4">Demonstration project files — replaceable with real job photography and details</p>
  </div>
</section>
${ctaSection('obsidian')}`
  });
}

export function projectPage(p) {
  const crumbs = [HOME, { label: 'Projects', href: '/projects/' }, { label: p.title, href: `/projects/${p.slug}/` }];
  const b = blends.find(x => x.slug === p.blend);
  const more = projects.filter(x => x.slug !== p.slug).slice(0, 3);
  return page({
    ...base,
    title: `${p.title}${p.title.includes(p.city) ? '' : ` — ${p.city}, TX`} | Hardline Coatings`,
    desc: projectDesc(p, b),
    path: `/projects/${p.slug}/`, crumbs, ogType: 'article',
    body: `
${pageHead({ h1: p.title, kicker: `${p.city}, TX · ${p.type}`, crumbs, blend: p.blend })}
<section class="section">
  <div class="wrap">
    <div class="split">
      <div>
        <div class="ba ticked" data-ba style="--pos:50%;aspect-ratio:16/11">
          <canvas data-scene="bare" data-seed="ba-${p.slug}" data-cracks="${p.slab.match(/heavy|extensive|pitting/i) ? 5 : 3}" aria-label="Slab before coating"></canvas>
          <div class="ba__after"><canvas data-scene="${p.type === 'Patio' ? 'patio' : 'garage'}" data-blend="${p.blend}" data-seed="after-${p.slug}" aria-label="Finished floor"></canvas></div>
          <div class="ba__handle"><span class="ba__knob">${ic.swap}</span></div>
          <span class="ba__tag ba__tag--l">Before</span>
          <span class="ba__tag ba__tag--r">Finished</span>
        </div>
        <div class="grid g-2 mt-2" style="gap:.7rem">
          <div class="panel--flush panel"><canvas data-scene="layer" data-layer="ground" data-blend="${p.blend}" style="aspect-ratio:16/10" aria-label="During installation — diamond-ground slab"></canvas></div>
          <div class="panel--flush panel"><canvas data-scene="macro" data-blend="${p.blend}" data-seed="macro-${p.slug}" data-scale="3" style="aspect-ratio:16/10" aria-label="Finished surface close-up"></canvas></div>
        </div>
        <p class="small muted mt-2">Before · during · finished. Photography is generated for this demonstration build; real project photos drop into the same structure.</p>
      </div>
      <div>
        <p class="eyebrow" data-num="—">Project file</p>
        <table class="spec">
          <tbody>
            <tr><th>Location</th><td>${esc(p.neighborhood)}, ${esc(p.city)}, TX</td></tr>
            <tr><th>Project type</th><td>${esc(p.type)}</td></tr>
            <tr><th>Square footage</th><td>${p.sqft} sq ft</td></tr>
            <tr><th>Coating system</th><td>${esc(p.system)}</td></tr>
            <tr><th>Flake selection</th><td><a href="/colors/#${b.slug}">${esc(b.name)} (${esc(b.code)})</a></td></tr>
            <tr><th>Slab condition</th><td>${esc(p.slab)}</td></tr>
            <tr><th>Repairs performed</th><td>${esc(p.repairs)}</td></tr>
            <tr><th>Time on site</th><td>${p.days} days</td></tr>
          </tbody>
        </table>
        <p class="muted mt-3">${esc(p.notes)}</p>
        <a class="btn mt-3" href="/quote/?color=${encodeURIComponent(b.name)}">Get this floor quoted ${ic.arrow}</a>
      </div>
    </div>
  </div>
</section>
<section class="section section--dark">
  <div class="wrap">
    <p class="eyebrow" data-num="—">More projects</p>
    <div class="grid g-3 mt-3">${more.map(m => projCard(m)).join('')}</div>
  </div>
</section>
${ctaSection(p.blend)}`
  });
}

/* ============================================================
   COLORS
   ============================================================ */
export function colorsPage() {
  const crumbs = [HOME, { label: 'Colors', href: '/colors/' }];
  return page({
    ...base,
    title: 'Garage Floor Flake Colors & Blends | Hardline Coatings, Aubrey TX',
    desc: 'Ten decorative flake blends for garage floors, patios and shops. Preview Silverado, Texas Granite, Smoke, Saddle and Obsidian on a live garage render.',
    path: '/colors/', crumbs,
    extraLD: [{
      '@type': 'ItemList', name: 'Decorative flake blends',
      itemListElement: blends.map((b, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Product', name: b.name, sku: b.code, description: b.desc, brand: { '@id': abs('/#business') } } }))
    }],
    body: `
${pageHead({ h1: 'Flake Blends', kicker: 'Colors', crumbs, blend: 'lone-star', lead: 'Ten stock blends. Custom mixes available. Every one of them is 1/4-inch vinyl chip broadcast to full coverage and locked under a clear polyaspartic topcoat.' })}
${visualizer}
<section class="section section--dark">
  <div class="wrap">
    <p class="eyebrow" data-num="—">The full range</p>
    <h2 data-reveal>Every blend,<br>up close</h2>
    <div class="grid g-3 mt-4">
      ${blends.map((b, i) => `
      <article class="svc" id="${b.slug}" data-reveal style="--d:${i * 50}ms" data-tilt="3">
        <div class="svc__vis" style="aspect-ratio:16/10"><canvas data-scene="macro" data-blend="${b.slug}" data-seed="grid-${b.slug}" data-scale="2.4" aria-label="${esc(b.name)} flake blend close-up"></canvas></div>
        <div class="svc__body">
          <p style="font-family:var(--f-mono);font-size:.62rem;letter-spacing:.2em;color:var(--flame)">${esc(b.code)}</p>
          <h3>${esc(b.name)}</h3>
          <p>${esc(b.desc)}</p>
          <a class="svc__more" href="/quote/?color=${encodeURIComponent(b.name)}">Request this color ${ic.arrow}</a>
        </div>
      </article>`).join('')}
    </div>
    <p class="small muted mt-4" style="max-width:70ch">Rendered blends are close representations generated for this site. Physical flake samples are brought to every walkthrough — always choose from the sample, not from a screen. Chip color, ambient light and garage lighting all shift how a floor reads once it is down.</p>
  </div>
</section>
${ctaSection('saddle')}`
  });
}

/* ============================================================
   PRICING
   ============================================================ */
export function pricingPage() {
  const crumbs = [HOME, { label: 'Pricing', href: '/pricing/' }];
  return page({
    ...base,
    title: 'Garage Floor Coating Cost in Aubrey, TX | Transparent Pricing',
    desc: 'What a garage floor coating costs in Aubrey and Providence Village: 2-car garages typically $2,750–$3,500, 3-car $3,750–$5,000. What moves the number, explained.',
    path: '/pricing/', crumbs,
    extraLD: [{
      '@type': 'FAQPage',
      mainEntity: [faqs.find(f => /two-car garage cost/i.test(f.q)), faqs.find(f => /remove old coatings/i.test(f.q))].filter(Boolean).map(f => ({
        '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') }
      }))
    }],
    body: `
${pageHead({ h1: 'What does a garage floor cost?', kicker: 'Transparent pricing', crumbs, blend: 'texas-granite', lead: 'Published numbers. You should not have to sit through an appointment to find out whether this is a $3,000 project or a $9,000 one.' })}
<section class="section">
  <div class="wrap">
    <div class="grid g-4">
      ${pricing.map((p, i) => `
      <div class="price ${p.feat ? 'price--feat' : ''}" data-price-card="${esc(p.tier)}" data-reveal style="--d:${i * 70}ms">
        <p class="price__tag">${esc(p.tier)}</p>
        <div class="price__amt">${p.low ? 'Typically<br>$' + p.low.toLocaleString() + '–$' + p.high.toLocaleString() : 'By measure'}<small>${esc(p.sqft)}</small></div>
        <ul>${p.items.map(t => `<li>${ic.tick}<span>${esc(t)}</span></li>`).join('')}</ul>
      </div>`).join('')}
    </div>
    <p class="small muted mt-3">Ranges reflect complete installations in the 76227 area — all preparation, repair, materials, labor and warranty included. No separate charge for grinding, crack repair or masking; those are the job, not add-ons.</p>
  </div>
</section>
<section class="section section--dark">
  <div class="wrap">
    <div class="split" style="align-items:start">
      <div>
        <p class="eyebrow" data-num="—">Variables</p>
        <h2 data-reveal>What moves<br>the number</h2>
        <p class="muted mt-3">We will not promise an exact price without seeing the slab. Anyone who does is either padding the quote or planning to raise it on install day.</p>
        <div class="mt-3"><a class="btn" href="/quote/" data-magnet>Get an exact quote ${ic.arrow}</a></div>
        <div class="mt-4 panel">
          <p class="eyebrow" data-num="—">Also worth knowing</p>
          <p class="muted">Removing a failed DIY kit typically adds 25–40% to a job. Moisture mitigation, when the slab needs it, adds material cost. Both get identified at the walkthrough and priced before you sign anything.</p>
        </div>
      </div>
      <table class="spec" data-reveal>
        <tbody>${priceFactors.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>
${estimator}
${neighborSection}
${ctaSection('texas-granite')}`
  });
}

/* ============================================================
   SERVICE AREAS
   ============================================================ */
export function serviceAreasPage() {
  const crumbs = [HOME, { label: 'Service Areas', href: '/service-areas/' }];
  const cities = areas.filter(a => a.kind === 'city' || a.kind === 'zip');
  const hoods = areas.filter(a => a.kind === 'neighborhood' || a.kind === 'service-area');
  return page({
    ...base,
    title: 'Service Areas | Garage Floor Coating, North Denton County TX',
    desc: 'Garage floor coating service across Aubrey, Providence Village, 76227, Cross Roads, Little Elm, Pilot Point, Prosper, Celina and Denton, Texas.',
    path: '/service-areas/', crumbs,
    body: `
${pageHead({ h1: 'Service Areas', kicker: 'Where we work', crumbs, blend: 'smoke', lead: 'Based in Aubrey — serving homeowners throughout the 380 corridor and surrounding communities.' })}
${mapSection}
<section class="section">
  <div class="wrap">
    <p class="eyebrow" data-num="—">Cities &amp; ZIP</p>
    <h2 data-reveal>Towns we cover</h2>
    <div class="areas mt-3" data-reveal>
      ${cities.map(a => `<a class="area" href="/areas/${a.slug}/"><span>${a.kind === 'zip' ? 'ZIP code' : 'City'}</span><b>${esc(a.label)}</b><em>${esc(a.landmark)}</em></a>`).join('')}
    </div>
    <p class="eyebrow mt-4" data-num="—">Neighborhoods &amp; systems</p>
    <h2 data-reveal>Communities we work in often</h2>
    <div class="areas mt-3" data-reveal>
      ${hoods.map(a => `<a class="area" href="/areas/${a.slug}/"><span>${a.kind === 'neighborhood' ? 'Neighborhood' : 'System'}</span><b>${esc(a.label)}</b><em>${esc(a.landmark)}</em></a>`).join('')}
    </div>
    <div class="mt-4 panel">
      <p class="muted">Also regularly on the map without a dedicated page yet: Savannah, Oak Point, Union Park, Paloma Creek, Frisco Hills, Jackson Ridge, Winn Ridge, Bella Vista and the acreage properties along FM 428 and FM 1385. If you are inside the ${site.radiusMiles}-mile circle, we service it.</p>
    </div>
  </div>
</section>
${ctaSection('smoke')}`
  });
}

export function areaPage(a) {
  const crumbs = [HOME, { label: 'Service Areas', href: '/service-areas/' }, { label: a.label, href: `/areas/${a.slug}/` }];
  const localProjects = projects.filter(p => p.city === a.city || p.neighborhood === a.label);
  const shown = (localProjects.length ? localProjects : projects).slice(0, 3);
  const localFaqs = [faqs[0], faqs[15], faqs[16], faqs[6]];
  return page({
    ...base,
    title: a.title, desc: a.desc, path: `/areas/${a.slug}/`, crumbs,
    extraLD: [
      {
        '@type': 'Service',
        name: `Garage floor coating in ${a.label}`,
        provider: { '@id': abs('/#business') },
        areaServed: { '@type': a.kind === 'zip' ? 'PostalAddress' : 'Place', name: a.label, ...(a.kind === 'zip' ? { postalCode: '76227' } : {}) },
        description: a.desc, url: abs(`/areas/${a.slug}/`)
      },
      {
        '@type': 'FAQPage',
        mainEntity: localFaqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') } }))
      }
    ],
    body: `
${pageHead({ h1: a.h1, kicker: `${esc(a.landmark)}`, crumbs, blend: 'silverado', lead: esc(a.lead) })}
<section class="section">
  <div class="wrap">
    <div class="split">
      <div class="prose">
        <h2>Coating floors in ${esc(a.label)}</h2>
        ${a.body.map(p => `<p>${esc(p)}</p>`).join('')}
        <h2>What an install looks like here</h2>
        <p>Two days for a standard residential garage. Day one is masking, diamond grinding with HEPA extraction, crack and spall repair, high-build base coat and full flake broadcast. Day two is scraping, vacuuming and the clear polyaspartic topcoat. You walk on it that evening and park on it 72 hours later.</p>
        <p>Every job carries a ${site.warrantyYears}-year limited workmanship and adhesion warranty issued in writing at the final walkthrough.</p>
        <h2>Common questions from ${esc(a.label)} homeowners</h2>
        <div class="faq" style="border-top:0">
          ${localFaqs.map(f => `<details><summary>${esc(f.q)}<span class="faq__ic" aria-hidden="true"></span></summary><div class="faq__a">${f.a.map(x => `<p>${esc(x)}</p>`).join('')}</div></details>`).join('')}
        </div>
        <p class="mt-3"><a class="btn" href="/quote/?area=${encodeURIComponent(a.label)}">Get a quote in ${esc(a.label)} ${ic.arrow}</a></p>
      </div>
      <aside>
        <div class="panel ticked" data-reveal="scale">
          <p class="eyebrow" data-num="—">Area detail</p>
          <table class="spec"><tbody>
            <tr><th>Serving</th><td>${a.hoods.map(esc).join(', ')}</td></tr>
            <tr><th>Nearby routes</th><td>${esc(a.landmark)}</td></tr>
            <tr><th>Typical 2-car</th><td>$2,750–$3,500</td></tr>
            <tr><th>Typical 3-car</th><td>$3,750–$5,000</td></tr>
            <tr><th>Install time</th><td>2 days</td></tr>
            <tr><th>Warranty</th><td>${site.warrantyYears}-year limited, written</td></tr>
          </tbody></table>
          <a class="btn btn--block mt-3" href="tel:${site.phoneRaw}" data-loc="area_sidebar">${ic.phone} ${esc(site.phone)}</a>
        </div>
        <div class="panel mt-3">
          <p class="eyebrow" data-num="—">Nearby areas</p>
          <ul style="list-style:none;padding:0;margin:0">
            ${areas.filter(x => x.slug !== a.slug).slice(0, 7).map(x => `<li style="border-bottom:1px solid var(--line)"><a href="/areas/${x.slug}/" style="display:block;padding:.7rem 0;color:var(--bone-dim)">${esc(x.label)}</a></li>`).join('')}
          </ul>
        </div>
      </aside>
    </div>
  </div>
</section>
<section class="section section--dark">
  <div class="wrap">
    <p class="eyebrow" data-num="—">Nearby work</p>
    <h2 data-reveal>Projects around ${esc(a.label)}</h2>
    <div class="grid g-3 mt-3">${shown.map(p => projCard(p)).join('')}</div>
  </div>
</section>
${ctaSection('silverado')}`
  });
}

/* ============================================================
   ABOUT
   ============================================================ */
export function aboutPage() {
  const crumbs = [HOME, { label: 'About', href: '/about/' }];
  return page({
    ...base,
    title: 'About Hardline Coatings Co. | Locally Owned, Aubrey TX',
    desc: 'A locally operated North Texas concrete coatings company built around preparation, craftsmanship, premium products, communication and clean installations.',
    path: '/about/', crumbs,
    body: `
${pageHead({ h1: 'A local company that takes concrete seriously', kicker: 'About', crumbs, blend: 'driftwood', lead: 'Hardline Coatings is a locally operated North Texas coatings company working out of Aubrey. Small crew, tight service radius, one standard of preparation.' })}
<section class="section">
  <div class="wrap">
    <div class="split">
      <div class="prose">
        <h2>What we are</h2>
        <p>We coat garages, patios, shops and small commercial floors across the 380 corridor. That is the whole business. We are not a franchise, we do not have a call center, and there is no regional manager. The person who quotes your floor is on site when it goes down.</p>
        <p>The service radius is deliberately small. Staying inside roughly ${site.radiusMiles} miles of Aubrey means we can be back out for a warranty question in a day rather than a month, and it means we know what the slabs out here actually look like — which builders hard-trowel, which subdivisions are at the age where hairline cracking shows up, and which garages were poured before anyone bothered with a vapor barrier.</p>

        <h2>We don't paint concrete. We build coating systems.</h2>
        <p>A painted floor is a film sitting on top of a slab. A coating system is mechanically bonded into a profiled surface, built to a specified thickness, and finished with a topcoat chosen for the abuse that floor will actually take. The difference is invisible on day one and completely obvious in year three.</p>
        <p>That is why the majority of our labor goes into work you will never see: masking, grinding, repairing, vacuuming, gauging. Anyone can roll color onto concrete. The prep is the product.</p>

        <h2>What we are built around</h2>
        <ul>
          <li><strong>Preparation.</strong> Full diamond grinding, every job, no exceptions. No acid etching, no "cleaning and coating."</li>
          <li><strong>Craftsmanship.</strong> Hand-ground perimeters, cut-in corners, coated transitions. The edges are where you can tell who did the work.</li>
          <li><strong>Premium products.</strong> Commercial-grade base coats and polyaspartic topcoats. Nothing from a retail shelf.</li>
          <li><strong>Communication.</strong> A written scope, a fixed price, a schedule, and a phone that gets answered by someone who was on the job.</li>
          <li><strong>Clean installations.</strong> HEPA extraction on the grinder and full containment, because your garage shares a wall with your kitchen.</li>
        </ul>

        <h2>Honest limits</h2>
        <p>We turn down work. Slabs with active moisture drive and no way to relieve it, structural cracking that is still moving, and concrete that is delaminating are floors that will fail no matter how well they are coated. We would rather lose the job than warranty that outcome.</p>
        <p>We are also not an industrial coatings contractor. Chemical-process flooring, secondary containment and large warehouse installs belong with a firm built for that scope.</p>

        <h2>Where we work</h2>
        <p>Aubrey, Providence Village, 76227, Cross Roads, Savannah, Little Elm, Pilot Point, Denton, Prosper and Celina. Inside 76227 there is no travel charge, and we can usually get out for a walkthrough within a couple of days.</p>
      </div>
      <aside>
        <div class="panel ticked" data-reveal="scale" data-tilt="4">
          <p class="eyebrow" data-num="—">The company</p>
          <table class="spec"><tbody>
            <tr><th>Based in</th><td>${esc(site.city)}, ${esc(site.state)} ${esc(site.zip)}</td></tr>
            <tr><th>Service radius</th><td>${site.radiusMiles} miles — North Denton County</td></tr>
            <tr><th>Structure</th><td>Locally owned and operated. Not a franchise.</td></tr>
            <tr><th>Crew size</th><td>Small. The estimator is on site.</td></tr>
            <tr><th>Typical install</th><td>2 days, residential garage</td></tr>
            <tr><th>Warranty</th><td>${site.warrantyYears}-year limited, in writing</td></tr>
            <tr><th>Hours</th><td>${esc(site.hours)}</td></tr>
          </tbody></table>
          <a class="btn btn--block mt-3" href="/quote/">Get a free quote ${ic.arrow}</a>
        </div>
        <div class="panel mt-3">
          <p class="eyebrow" data-num="—">Where this goes</p>
          <p class="muted">Garage floors are the foundation of the business, not the ceiling of it. Cabinetry, slatwall, overhead storage, lighting and garage painting are the natural next steps — the same customer, the same garage, the same install window.</p>
        </div>
      </aside>
    </div>
  </div>
</section>
${reviewSection}
${ctaSection('driftwood')}`
  });
}

/* ============================================================
   FAQ
   ============================================================ */
export function faqPage() {
  const crumbs = [HOME, { label: 'FAQ', href: '/faq/' }];
  return page({
    ...base,
    title: 'Garage Floor Coating FAQ | Hardline Coatings, Aubrey TX',
    desc: 'Answers on install time, cure schedule, hot-tire pickup, epoxy vs polyaspartic, cracked concrete, cleaning, moisture, coating removal and cost.',
    path: '/faq/', crumbs,
    extraLD: [{
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') } }))
    }],
    body: `
${pageHead({ h1: 'Questions, answered properly', kicker: 'FAQ', crumbs, blend: 'arctic', lead: 'The things homeowners actually ask, answered the way we would answer them standing in your garage.' })}
<section class="section">
  <div class="wrap wrap--mid">
    <div class="faq">
      ${faqs.map(f => `
      <details>
        <summary>${esc(f.q)}<span class="faq__ic" aria-hidden="true"></span></summary>
        <div class="faq__a">${f.a.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      </details>`).join('')}
    </div>
    <div class="panel mt-4">
      <h3>Still have a question?</h3>
      <p class="muted mt-2">Call or text ${esc(site.phone)}, or send it through the quote form. Real answers, no appointment required.</p>
      <div class="mt-3" style="display:flex;gap:.7rem;flex-wrap:wrap">
        <a class="btn" href="/quote/">Get a free quote ${ic.arrow}</a>
        <a class="btn btn--ghost" href="tel:${site.phoneRaw}" data-loc="faq">${ic.phone} ${esc(site.phone)}</a>
      </div>
    </div>
  </div>
</section>
${ctaSection('arctic')}`
  });
}

/* ============================================================
   WARRANTY
   ============================================================ */
export function warrantyPage() {
  const crumbs = [HOME, { label: 'Warranty', href: '/warranty/' }];
  return page({
    ...base,
    title: `${site.warrantyYears}-Year Limited Warranty | Hardline Coatings, Aubrey TX`,
    desc: `Our ${site.warrantyYears}-year limited residential workmanship and adhesion warranty: what is covered, what is not, and how a claim works.`,
    path: '/warranty/', crumbs,
    body: `
${pageHead({ h1: 'Built to last. Backed in writing.', kicker: 'Warranty', crumbs, blend: 'graphite', lead: `A ${site.warrantyYears}-year limited residential workmanship and adhesion warranty, issued as a document at your final walkthrough.` })}
<section class="section">
  <div class="wrap">
    <div class="split">
      <div class="prose">
        <h2>Why not a lifetime warranty</h2>
        <p>Because no coating lasts a lifetime, and a warranty that outlives the company issuing it is not a warranty — it is a closing tool. Coatings wear. Slabs move. Vehicles, chemicals and time all take something out of a floor. A term you can actually rely on is worth more than a word that sounds impressive on a yard sign.</p>
        <p>What we do warrant is the part we control: the preparation and the application.</p>

        <h2>What is covered</h2>
        <ul>
          <li>Delamination or peeling attributable to our surface preparation or application.</li>
          <li>Adhesion failure between the coating system and a properly prepared slab.</li>
          <li>Hot-tire pickup on a floor that was cured per our written schedule and used normally.</li>
          <li>Blistering caused by our application, on slabs that passed moisture testing at the time of install.</li>
          <li>Topcoat ambering or yellowing under normal UV exposure.</li>
        </ul>

        <h2>What is not covered</h2>
        <ul>
          <li>Slab movement, settlement, heaving, or new structural cracking. Blackland clay moves; concrete follows it. That is a slab event, not a coating defect.</li>
          <li>Impact damage — dropped tools, jack stands under load, dragged equipment.</li>
          <li>Chemical abuse: paint stripper, battery acid, brake fluid or solvents left standing.</li>
          <li>Damage from improper cleaning, including acidic or citrus-based degreasers and aggressive pressure washing.</li>
          <li>Moisture-related failure on slabs we identified as elevated and coated at the owner's written direction.</li>
          <li>Normal wear, scratching, scuffing and gradual gloss reduction in traffic areas.</li>
          <li>Failure of coatings we did not install, including work over a previous installer's system.</li>
        </ul>

        <h2>How a claim works</h2>
        <ol>
          <li>Call or email with photos of the area in question. Most issues can be identified from a photo.</li>
          <li>We schedule a look, usually within a week. Inside 76227 that is typically a couple of days.</li>
          <li>If it is a covered defect, we repair or recoat the affected area at no charge to you.</li>
          <li>If it is not covered, we tell you what it is, what caused it, and what a repair would cost. No charge for the visit.</li>
        </ol>

        <h2>Transfer</h2>
        <p>The warranty transfers one time to the next owner of the home for the remainder of its term. Notify us within 30 days of closing and we will reissue the document in their name.</p>

        <h2>Keeping it valid</h2>
        <p>Follow the written cure schedule (walk at 8–12 hours, park at 72 hours), clean with a pH-neutral cleaner, and do not leave aggressive chemicals standing on the floor. That is the whole list.</p>

        <p class="small muted mt-4">This page summarizes the warranty in plain language. The document issued at your final walkthrough is the governing agreement, and it is the version that controls in any dispute. Ask for a copy before the job starts if you would like to read it in advance — we will send it.</p>
      </div>
      <aside>
        <div class="panel ticked" data-reveal="scale">
          <p class="eyebrow" data-num="—">At a glance</p>
          <table class="spec"><tbody>
            <tr><th>Term</th><td>${site.warrantyYears} years from install</td></tr>
            <tr><th>Applies to</th><td>Residential installations</td></tr>
            <tr><th>Covers</th><td>Workmanship &amp; adhesion</td></tr>
            <tr><th>Transferable</th><td>Once, to the next homeowner</td></tr>
            <tr><th>Issued</th><td>In writing, at final walkthrough</td></tr>
            <tr><th>Claim response</th><td>Typically within a week</td></tr>
          </tbody></table>
          <a class="btn btn--block mt-3" href="/quote/">Get a free quote ${ic.arrow}</a>
          <a class="btn btn--block btn--ghost mt-2" href="tel:${site.phoneRaw}" data-loc="warranty">${ic.phone} ${esc(site.phone)}</a>
        </div>
      </aside>
    </div>
  </div>
</section>
${ctaSection('graphite')}`
  });
}

/* ============================================================
   NEIGHBOR PROGRAM
   ============================================================ */
export function neighborPage() {
  const crumbs = [HOME, { label: 'Neighbor Program', href: '/neighbor-program/' }];
  return page({
    ...base,
    title: 'Neighbor Discount Program | Hardline Coatings, Aubrey TX',
    desc: 'Schedule garage floor coatings with neighbors in the same neighborhood and window, and share the mobilization savings — up to $250 off per project.',
    path: '/neighbor-program/', crumbs,
    body: `
${pageHead({ h1: 'Better floors. Better neighborhoods.', kicker: 'Neighbor program', crumbs, blend: 'lone-star', lead: 'Mobilization is a real cost. When it gets spread across several homes on the same street, we pass part of the savings back.' })}
<section class="section">
  <div class="wrap">
    <div class="split">
      <div class="prose">
        <h2>Why this exists</h2>
        <p>Setting up for a job is most of a day's overhead before any grinding happens: trailer, planetary grinder, HEPA extraction, containment, materials staged, crew scheduled. That cost is the same whether we coat one garage on your street or four.</p>
        <p>Neighborhoods like Silverado, Sandbrock Ranch, ArrowBrooke and Winn Ridge are dense enough that we regularly end up doing several garages within a few streets of each other. When those get scheduled together instead of scattered across three months, the savings are real — so we split them.</p>

        <h2>The tiers</h2>
        <div class="mt-3">
          <div class="tier"><b>2</b><span><em>homes scheduled together</em>Up to $150 off each project</span></div>
          <div class="tier"><b>3+</b><span><em>homes scheduled together</em>Up to $250 off each project</span></div>
        </div>

        <h2>How it works</h2>
        <ol>
          <li>Tell us who else on your street is interested — names or just addresses is fine.</li>
          <li>We quote each home separately. Every homeowner gets their own scope, their own price and their own contract. Nobody is responsible for anyone else's job.</li>
          <li>Once two or more sign for the same install window, the neighbor credit is applied to each contract.</li>
          <li>We schedule the block back to back and coat the street.</li>
        </ol>

        <h2>The fine print, in plain language</h2>
        <ul>
          <li>Homes must be in the same neighborhood — realistically within a few minutes' drive of each other.</li>
          <li>Installs must fall inside the same scheduling window, typically the same week or two.</li>
          <li>The credit is applied at contract, not as a rebate afterward.</li>
          <li>Not combined with other promotions.</li>
          <li>If a neighbor backs out and the count drops below two, the credit comes off the remaining contract. We will tell you before that happens, and you can cancel without penalty if it changes your decision.</li>
        </ul>
        <p>No referral fees, no commissions, no pressure to recruit anyone. If it works out, everybody saves. If it does not, your price is your price.</p>
      </div>
      <aside>
        <div class="panel ticked">
          <p class="eyebrow" data-num="—">Start a block</p>
          <form data-lead="neighbor_program">
            <label class="field"><span>Your name</span><input type="text" name="name" required autocomplete="name"></label>
            <label class="field"><span>Neighborhood</span><input type="text" name="neighborhood" placeholder="Silverado, Sandbrock Ranch…" required></label>
            <label class="field"><span>ZIP</span><input type="text" name="zip" inputmode="numeric" maxlength="5" placeholder="76227" required autocomplete="postal-code"></label>
            <label class="field"><span>Phone</span><input type="tel" name="phone" required autocomplete="tel"></label>
            <label class="field"><span>Email</span><input type="email" name="email" required autocomplete="email"></label>
            <label class="field"><span>How many homes are interested?</span>
              <select name="homes"><option>Just mine so far</option><option>2 homes</option><option>3 homes</option><option>4 or more</option></select>
            </label>
            <label class="field"><span>Anything else</span><textarea name="notes" rows="3" placeholder="Street names, timing, HOA considerations…"></textarea></label>
            <button class="btn btn--block" type="submit">Start a neighbor project ${ic.arrow}</button>
            <p class="small accent form-err mt-2"></p>
          </form>
        </div>
      </aside>
    </div>
  </div>
</section>
${ctaSection('lone-star')}`
  });
}

/* ============================================================
   QUOTE
   ============================================================ */
export function quotePage() {
  const crumbs = [HOME, { label: 'Get a Quote', href: '/quote/' }];
  return page({
    ...base,
    title: 'Get a Free Garage Floor Quote | Aubrey & Providence Village, TX',
    desc: 'Get a preliminary garage floor coating estimate in about a minute, or send photos for an exact written quote. Serving Aubrey, Providence Village and 76227.',
    path: '/quote/', crumbs,
    body: `
${pageHead({ h1: 'Get my free quote', kicker: 'No appointment required', crumbs, blend: 'silverado', lead: 'Run the estimator for a preliminary range right now, or send us the details and photos and we will come out for an exact written quote.' })}
<p id="prefillNote" class="wrap hide" style="font-family:var(--f-mono);font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;color:var(--flame);padding-top:1.5rem"></p>
${estimator}
<section class="section section--dark">
  <div class="wrap">
    <div class="split">
      <div>
        <p class="eyebrow" data-num="—">Prefer to just send it over?</p>
        <h2 data-reveal>Skip the estimator</h2>
        <p class="lead mt-3">Fill this in and we will call you back. One person reads these — no call center, no drip campaign, no third-party lead broker.</p>
        <div class="mt-4">
          <table class="spec"><tbody>
            <tr><th>Phone</th><td><a href="tel:${site.phoneRaw}" data-loc="quote_page">${esc(site.phone)}</a></td></tr>
            <tr><th>Text</th><td><a href="sms:${site.sms}" data-loc="quote_page">${esc(site.phone)}</a></td></tr>
            <tr><th>Email</th><td>${esc(site.email)}</td></tr>
            <tr><th>Hours</th><td>${esc(site.hours)}</td></tr>
            <tr><th>Based in</th><td>${esc(site.city)}, ${esc(site.state)} ${esc(site.zip)}</td></tr>
          </tbody></table>
        </div>
      </div>
      <div class="panel ticked" data-reveal="scale">
        <form data-lead="quote_short">
          <div class="grid g-2" style="gap:0 1.2rem">
            <label class="field"><span>Name</span><input type="text" name="name" required autocomplete="name"></label>
            <label class="field"><span>Phone</span><input type="tel" name="phone" required autocomplete="tel"></label>
          </div>
          <label class="field"><span>Email</span><input type="email" name="email" required autocomplete="email"></label>
          <div class="grid g-2" style="gap:0 1.2rem">
            <label class="field"><span>ZIP</span><input type="text" name="zip" inputmode="numeric" maxlength="5" placeholder="76227" required autocomplete="postal-code"></label>
            <label class="field"><span>Garage size</span>
              <select name="size"><option>1 car</option><option selected>2 car</option><option>3 car</option><option>4+ car</option><option>Patio / shop / other</option></select>
            </label>
          </div>
          <label class="field"><span>Service</span>
            <select name="service">${services.map(s => `<option>${esc(s.name)}</option>`).join('')}<option>Not sure yet</option></select>
          </label>
          <label class="field"><span>Flake color (optional)</span>
            <select name="color"><option value="">No preference yet</option>${blends.map(b => `<option>${esc(b.name)}</option>`).join('')}</select>
          </label>
          <label class="field"><span>Tell us about the floor</span><textarea name="notes" rows="4" placeholder="Age of the slab, cracking, existing coating, timing…"></textarea></label>
          <button class="btn btn--block btn--lg" type="submit">Send my request ${ic.arrow}</button>
          <p class="small accent form-err mt-2"></p>
          <p class="small muted mt-2">We will never sell or share your information. No spam, no lead resale.</p>
        </form>
      </div>
    </div>
  </div>
</section>
${ctaSection('silverado')}`
  });
}

/* ============================================================
   THANK YOU
   ============================================================ */
export function thankYouPage() {
  return page({
    ...base,
    title: 'Request Received | Hardline Coatings Co.',
    desc: 'Your project has been received. We will review the information and contact you shortly.',
    path: '/thank-you/',
    body: `
<section class="section" style="padding-top:calc(var(--nav-h) + 6rem)">
  <div class="wrap wrap--narrow">
    <div class="thanks">
      <div class="thanks__ic">${ic.tick}</div>
      <p class="eyebrow eyebrow--center" data-num="—">Received</p>
      <h1 class="h-xl">Your project has been received.</h1>
      <p class="lead mt-3" style="margin-inline:auto">We'll review the information and contact you shortly.</p>
      <div class="mt-4">
        <table class="spec" style="text-align:left">
          <tbody>
            <tr><th>Typical response</th><td>Same business day, usually within a few hours</td></tr>
            <tr><th>What happens next</th><td>We review your photos and details, then call to confirm scope and schedule a walkthrough</td></tr>
            <tr><th>Walkthrough</th><td>30–45 minutes. We measure, test the slab and hand you a fixed written price.</td></tr>
            <tr><th>Need us sooner?</th><td><a href="tel:${site.phoneRaw}" data-loc="thankyou">${esc(site.phone)}</a></td></tr>
          </tbody>
        </table>
      </div>
      <div class="mt-4" style="display:flex;gap:.7rem;justify-content:center;flex-wrap:wrap">
        <a class="btn btn--ghost" href="/projects/">See project files ${ic.arrow}</a>
        <a class="btn btn--ghost" href="/colors/">Browse flake blends ${ic.arrow}</a>
      </div>
    </div>
  </div>
</section>
<script>window.addEventListener('load',function(){if(window.HL)HL.track('lead_submitted',{ref:new URLSearchParams(location.search).get('ref')||'unknown'});});</script>`
  });
}

/* ============================================================
   404
   ============================================================ */
export function notFoundPage() {
  return page({
    ...base,
    title: 'Page Not Found | Hardline Coatings Co.',
    desc: 'That page does not exist.',
    path: '/404.html',
    body: `
<section class="section" style="padding-top:calc(var(--nav-h) + 6rem);min-height:70vh">
  <div class="wrap wrap--narrow center">
    <p class="eyebrow eyebrow--center" data-num="404">Not found</p>
    <h1 class="display">Nothing<br>here</h1>
    <p class="lead mt-3" style="margin-inline:auto">That page has moved or never existed. The floor, however, is still available.</p>
    <div class="mt-4" style="display:flex;gap:.7rem;justify-content:center;flex-wrap:wrap">
      <a class="btn" href="/">Back to home ${ic.arrow}</a>
      <a class="btn btn--ghost" href="/quote/">Get a quote ${ic.arrow}</a>
    </div>
  </div>
</section>`
  });
}
