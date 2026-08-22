import { site, services, blends, layers, process, projects, galleryFilters, areas, neighborhoodBand, pricing, priceFactors, faqs, reviews, stats, mapPins } from './data.mjs';
import { page, ic, esc, abs, ctaSection } from './layout.mjs';

const S = (n) => String(n).padStart(2, '0');

/* ---------- hero ---------- */
const hero = `
<section class="hero">
  <canvas id="heroCanvas" data-blend="graphite" aria-hidden="true" class="hero__canvas"></canvas>
  <div class="hero__scrim"></div>
  <div class="hero__grid" aria-hidden="true"></div>
  <div class="wrap hero__inner">
    <p class="eyebrow hero__fade" data-num="${site.zip}">Aubrey &nbsp;·&nbsp; Providence Village &nbsp;·&nbsp; North Denton County</p>
    <h1><span class="ln"><span>Garage floors</span></span><span class="ln"><span>built for</span></span><span class="ln"><span>Texas</span></span></h1>
    <p class="hero__sub hero__fade">Professional full-flake, epoxy, polyurea and polyaspartic concrete coating systems serving Aubrey, Providence Village and North Denton County.</p>
    <div class="hero__cta hero__fade">
      <a class="btn btn--lg" href="/quote/" data-magnet>Get My Free Quote ${ic.arrow}</a>
      <a class="btn btn--lg btn--ghost" href="/projects/">See Our Floors ${ic.arrow}</a>
    </div>
    <div class="trustbar hero__fade">
      <div>${ic.pin}Locally Owned</div>
      <div>${ic.grind}Professional Surface Prep</div>
      <div>${ic.sun}UV-Stable Systems</div>
      <div>${ic.shield}Written Warranty</div>
    </div>
  </div>
  <div class="scroll-hint" aria-hidden="true">Scroll</div>
</section>`;

/* ---------- ticker ---------- */
const tickerWords = ['Grind. Repair. Coat. Protect.', 'Not garage paint', 'Full flake broadcast to refusal', 'UV-stable polyaspartic', 'Built for hot tires', '76227', 'Diamond-ground prep', '5-year written warranty'];
export const ticker = `
<div class="ticker" aria-hidden="true">
  <div class="ticker__row">
    ${[0, 1].map(() => tickerWords.map(t => `<span>${esc(t)}</span>`).join('')).join('')}
  </div>
</div>`;

/* ---------- 02 before / after ---------- */
const beforeAfter = `
<section class="section" id="prep">
  <div class="wrap">
    <div class="split">
      <div>
        <p class="eyebrow" data-num="${S(1)}">The difference</p>
        <h2 data-reveal>The difference<br>is in the prep</h2>
        <p class="lead mt-3" data-reveal style="--d:80ms">A finished coating is only as good as the concrete underneath it. Everything visible on day one is decided before any color goes down.</p>
        <div class="mt-3" data-reveal style="--d:160ms">
          <table class="spec">
            <tbody>
              <tr><th>Diamond grinding</th><td>Full-slab mechanical profile to CSP 2–3. No acid etching.</td></tr>
              <tr><th>Crack repair</th><td>Chased, vacuumed, filled with rigid polyurea, ground flush.</td></tr>
              <tr><th>Surface profiling</th><td>Consistent edge to edge, hand-ground at the perimeter.</td></tr>
              <tr><th>Dust extraction</th><td>HEPA vacuum on the grinder. Your kitchen door is right there.</td></tr>
              <tr><th>Coating thickness</th><td>High-build base, wet-mil gauged as it goes down.</td></tr>
              <tr><th>Flake broadcast</th><td>Full coverage — broadcast until the floor rejects more.</td></tr>
              <tr><th>Clear topcoat</th><td>UV-stable polyaspartic. Does not amber in sunlight.</td></tr>
            </tbody>
          </table>
        </div>
        <a class="link-ar mt-3" href="/our-system/">See the full system ${ic.arrow}</a>
      </div>
      <div data-reveal="clip">
        <div class="ba ticked" data-ba style="--pos:50%">
          <canvas data-scene="bare" data-seed="ba-before" data-cracks="4" data-stains="9" aria-label="Raw stained concrete garage floor before coating"></canvas>
          <div class="ba__after"><canvas data-scene="floor" data-blend="silverado" data-seed="ba-after" aria-label="Finished full-flake coated garage floor"></canvas></div>
          <div class="ba__handle"><span class="ba__knob">${ic.swap}</span></div>
          <span class="ba__tag ba__tag--l">Before · Raw slab</span>
          <span class="ba__tag ba__tag--r">After · Full flake</span>
        </div>
        <p class="small muted mt-2">Drag the handle. Left: a typical uncoated 76227 garage slab with hairline cracking, oil staining and tire marking. Right: the same slab after grinding, repair and a full-flake polyaspartic build.</p>
      </div>
    </div>
  </div>
</section>`;

/* ---------- stats ---------- */
export const statsBand = `
<section class="section--tight">
  <div class="wrap">
    <div class="stats">
      ${stats.map(s => `<div class="stat"><b><span data-count="${s.n}" data-suf="${s.suf}">0</span></b><span>${esc(s.label)}</span></div>`).join('')}
    </div>
  </div>
</section>`;

/* ---------- 03 services ---------- */
const svcSection = `
<section class="section section--dark" id="services">
  <div class="wrap">
    <div class="split" style="align-items:end;margin-bottom:clamp(2rem,4vw,3.5rem)">
      <div>
        <p class="eyebrow" data-num="${S(2)}">What we build</p>
        <h2 data-reveal>Coating systems,<br>not paint jobs</h2>
      </div>
      <p class="muted" data-reveal style="--d:100ms;max-width:52ch">Six systems, one prep standard. Every one of them starts with a diamond-ground slab and ends with a topcoat specified for what that floor actually has to survive.</p>
    </div>
    <div class="grid g-3">
      ${services.map((s, i) => `
      <a class="svc" href="/services/${s.slug}/" data-reveal style="--d:${i * 70}ms" data-tilt="3">
        <div class="svc__vis"><canvas data-scene="macro" data-blend="${s.blend}" data-seed="svc-${s.slug}" data-scale="2.2" aria-hidden="true"></canvas><span class="svc__no">${S(i + 1)}</span></div>
        <div class="svc__body">
          <p class="small accent" style="font-family:var(--f-mono);font-size:.62rem;letter-spacing:.18em;text-transform:uppercase">${esc(s.tag)}</p>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.blurb)}</p>
          <span class="svc__more">Explore ${ic.arrow}</span>
        </div>
      </a>`).join('')}
    </div>
  </div>
</section>`;

/* ---------- 04 coating system cross-section ---------- */
const layerColors = { slab: '#6f6d68', ground: '#7d7a74', repair: '#7a776f', base: '#43464b', flake: '#4a4d52', top: '#53565c' };
const systemSection = `
<section class="section" id="system">
  <div class="wrap">
    <p class="eyebrow" data-num="${S(3)}">The coating system</p>
    <div class="split" style="align-items:start">
      <div>
        <h2 data-reveal>Six layers.<br>One surface.</h2>
        <p class="lead mt-3" data-reveal style="--d:80ms">Scroll to separate the build. Click any layer to see what it does and why it is there.</p>
        <div class="sysviz__legend mt-3" role="tablist" aria-label="Coating system layers">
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
          <div class="layer" style="--face:${layerColors[l.key]};--th:${l.key === 'slab' ? 34 : 10}px" data-i="${i}" tabindex="0" aria-label="${esc(l.title)}">
            <div class="layer__face"><canvas data-scene="layer" data-layer="${l.key}" data-blend="silverado" data-dpr="1.2" aria-hidden="true"></canvas></div>
            <div class="layer__edge"></div>
            <div class="layer__pin"><b>${S(i + 1)}</b> ${esc(l.title)}</div>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>`;

/* ---------- 05 why cheap epoxy fails ---------- */
const cheapList = ['Acid etching only — no mechanical profile', 'Thin coating spread to stretch the kit', 'Partial flake scatter, base color showing through', 'Cracks coated over instead of repaired', 'Weak adhesion to a slick troweled surface', 'UV discoloration where sunlight reaches', 'Hot-tire pickup in the first Texas summer', 'Inconsistent film thickness across the slab'];
const proList = ['Mechanical diamond grinding, full slab', 'Consistent CSP 2–3 surface profile', 'Cracks chased, filled with rigid polyurea, ground flush', 'High-build base coat, wet-mil gauged', 'Flake broadcast to refusal — 100% coverage', 'UV-stable polyaspartic clear topcoat', 'Commercial-grade materials, not retail kits', 'Controlled application, two installers, wet edge maintained'];

const whyFails = `
<section class="section section--graphite">
  <div class="wrap">
    <div style="max-width:62ch;margin-bottom:clamp(2rem,4vw,3rem)">
      <p class="eyebrow" data-num="${S(4)}">Failure modes</p>
      <h2 data-reveal>Why some<br>garage floors peel</h2>
      <p class="lead mt-3" data-reveal style="--d:80ms">Coating failure is almost never a material problem. It is a preparation problem that shows up eighteen months later.</p>
    </div>
    <div class="vs" data-reveal="scale">
      <div class="vs__col vs__col--bad">
        <div class="vs__head"><h3>Cheap DIY or low-cost install</h3></div>
        <ul>${cheapList.map(t => `<li>${ic.x}<span>${esc(t)}</span></li>`).join('')}</ul>
      </div>
      <div class="vs__div"><span>VS</span></div>
      <div class="vs__col vs__col--good">
        <div class="vs__head"><h3 class="accent">Our professional system</h3></div>
        <ul>${proList.map(t => `<li>${ic.check}<span>${esc(t)}</span></li>`).join('')}</ul>
      </div>
    </div>
    <p class="small muted mt-3" style="max-width:70ch">We are not naming competitors. Most of the failed floors we remove were installed by well-meaning homeowners with a big-box kit, and the kit told them acid etching was enough. It is not, on a hard-troweled North Texas slab.</p>
  </div>
</section>`;

/* ---------- 06 color visualizer ---------- */
export const visualizer = `
<section class="section" id="colors">
  <div class="wrap">
    <div class="split" style="align-items:end;margin-bottom:clamp(1.5rem,3vw,2.5rem)">
      <div>
        <p class="eyebrow" data-num="${S(5)}">Flake blends</p>
        <h2 data-reveal>Pick the floor.<br>See the garage.</h2>
      </div>
      <p class="muted" data-reveal style="--d:80ms;max-width:52ch">Ten stock blends, rendered live on a two-car garage. Arrow keys cycle through them. Custom mixes are available — bring a cabinet door to the estimate.</p>
    </div>
    <div class="viz ticked" id="viz" data-default="silverado" tabindex="0" data-reveal="clip">
      <div class="viz__stage">
        <canvas id="vizCanvas" aria-label="Garage floor colour preview"></canvas>
        <div class="viz__badge">
          <span id="vizCode">HL-101</span>
          <b id="vizName">Silverado</b>
        </div>
      </div>
      <div class="viz__side">
        <p class="small" style="font-family:var(--f-mono);font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--concrete-dk)">Select a blend</p>
        <div class="viz__swatches">
          ${blends.map(b => `
          <button class="swatch" data-blend="${b.slug}" aria-label="Preview ${esc(b.name)}">
            <canvas data-scene="swatch" data-blend="${b.slug}" data-dpr="1.3" aria-hidden="true"></canvas>
            <b>${esc(b.name)}</b>
          </button>`).join('')}
        </div>
        <div class="viz__meta">
          <p id="vizDesc"></p>
          <a class="btn btn--block mt-2" id="vizRequest" href="/quote/">Request this color ${ic.arrow}</a>
        </div>
      </div>
    </div>
  </div>
</section>`;

/* ---------- 07 pricing ---------- */
const pricingSection = `
<section class="section section--dark" id="pricing">
  <div class="wrap">
    <div class="split" style="align-items:end;margin-bottom:clamp(2rem,4vw,3rem)">
      <div>
        <p class="eyebrow" data-num="${S(6)}">Transparent pricing</p>
        <h2 data-reveal>What does a<br>garage floor cost?</h2>
      </div>
      <p class="muted" data-reveal style="--d:80ms;max-width:52ch">Real numbers, published. You should not have to sit through a sales appointment to find out whether this is a $3,000 project or a $9,000 one.</p>
    </div>
    <div class="grid g-4">
      ${pricing.map((p, i) => `
      <div class="price ${p.feat ? 'price--feat' : ''}" data-price-card="${esc(p.tier)}" data-reveal style="--d:${i * 70}ms">
        <p class="price__tag">${esc(p.tier)}</p>
        <div class="price__amt">${p.low ? 'Typically<br>$' + p.low.toLocaleString() + '–$' + p.high.toLocaleString() : 'By measure'}<small>${esc(p.sqft)}</small></div>
        <ul>${p.items.map(t => `<li>${ic.tick}<span>${esc(t)}</span></li>`).join('')}</ul>
      </div>`).join('')}
    </div>
    <div class="split mt-4" style="align-items:start">
      <div>
        <h3 data-reveal>What moves the number</h3>
        <p class="muted mt-2">Six things, in roughly the order they matter. We will not quote an exact price without seeing the slab — anyone who does is either padding the number or planning to raise it on install day.</p>
        <div class="mt-3"><a class="btn" href="/quote/" data-magnet>Get an exact quote ${ic.arrow}</a></div>
      </div>
      <table class="spec" data-reveal>
        <tbody>${priceFactors.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>`;

/* ---------- 08 estimator ---------- */
export const estimator = `
<section class="section" id="estimate">
  <div class="wrap wrap--mid">
    <div class="center" style="margin-bottom:clamp(2rem,4vw,3rem)">
      <p class="eyebrow eyebrow--center" data-num="${S(7)}">Instant estimate</p>
      <h2 data-reveal>Price your garage<br>in about a minute</h2>
      <p class="lead mt-3" data-reveal style="--d:80ms;margin-inline:auto">Answer eight questions, add photos, get a preliminary range. No phone call required to find out roughly where you land.</p>
    </div>

    <div class="est ticked" id="estimator" data-reveal="scale">
      <div class="est__bar">
        <span class="est__step">Step 01 / 09</span>
        <span class="est__prog" aria-hidden="true"><i></i></span>
        <span class="small muted" style="font-family:var(--f-mono);font-size:.62rem;letter-spacing:.18em">HARDLINE ESTIMATOR</span>
      </div>

      <div class="est__body">
        <!-- 1 zip -->
        <div class="est__pane is-on">
          <p class="est__q">Where is the project?</p>
          <p class="est__hint">ZIP code tells us whether you are inside our no-travel-charge radius.</p>
          <label class="field" style="max-width:260px"><span>ZIP code</span>
            <input type="text" inputmode="numeric" maxlength="5" data-k="zip" data-req data-err="Enter a 5-digit ZIP" placeholder="76227" autocomplete="postal-code">
            <span class="err-msg"></span>
          </label>
        </div>

        <!-- 2 size -->
        <div class="est__pane" data-needs="size">
          <p class="est__q">How big is the garage?</p>
          <p class="est__hint">Bay count is enough. We will measure exactly at the walkthrough.</p>
          <div class="opts">
            <button class="opt" data-k="size" data-v="1"><b>1 Car</b><span>~240–300 sq ft</span></button>
            <button class="opt" data-k="size" data-v="2"><b>2 Car</b><span>~400–480 sq ft</span></button>
            <button class="opt" data-k="size" data-v="3"><b>3 Car</b><span>~650–780 sq ft</span></button>
            <button class="opt" data-k="size" data-v="4"><b>4+ Car</b><span>900 sq ft and up</span></button>
          </div>
          <p class="small accent est__err mt-2"></p>
        </div>

        <!-- 3 sqft -->
        <div class="est__pane">
          <p class="est__q">Know the square footage?</p>
          <p class="est__hint">Optional. If you have it, the estimate gets tighter. If not, skip — we use the typical size for your bay count.</p>
          <label class="field" style="max-width:260px"><span>Approximate square feet</span>
            <input type="number" inputmode="numeric" data-k="sqft" placeholder="440" min="100" max="6000">
          </label>
        </div>

        <!-- 4 condition -->
        <div class="est__pane" data-needs="condition">
          <p class="est__q">What shape is the concrete in?</p>
          <p class="est__hint">Be honest — this is the variable that moves the price most.</p>
          <div class="opts">
            <button class="opt" data-k="condition" data-v="new"><b>New / Clean</b><span>Recent build, no cracking</span></button>
            <button class="opt" data-k="condition" data-v="minor"><b>Minor Cracks</b><span>Hairline, typical clay movement</span></button>
            <button class="opt" data-k="condition" data-v="heavy"><b>Heavy Cracks</b><span>Wide cracks, spalling, pitting</span></button>
            <button class="opt" data-k="condition" data-v="coated"><b>Existing Coating</b><span>Old kit or sealer to remove</span></button>
          </div>
          <p class="small accent est__err mt-2"></p>
        </div>

        <!-- 5 system -->
        <div class="est__pane" data-needs="system">
          <p class="est__q">Which system are you after?</p>
          <p class="est__hint">Not sure is a perfectly good answer — most people pick after seeing the slab.</p>
          <div class="opts">
            <button class="opt" data-k="system" data-v="flake"><b>Full Flake</b><span>Broadcast to refusal, polyaspartic clear</span></button>
            <button class="opt" data-k="system" data-v="poly"><b>Premium Polyaspartic</b><span>Heavier build, maximum UV &amp; chemical</span></button>
            <button class="opt" data-k="system" data-v="unsure"><b>Not Sure</b><span>Recommend one for me</span></button>
          </div>
          <p class="small accent est__err mt-2"></p>
        </div>

        <!-- 6 timeframe -->
        <div class="est__pane" data-needs="timeframe">
          <p class="est__q">When do you want it done?</p>
          <p class="est__hint">We schedule 380-corridor work in neighborhood blocks where we can.</p>
          <div class="opts">
            <button class="opt" data-k="timeframe" data-v="asap"><b>As Soon As Possible</b><span>Next available slot</span></button>
            <button class="opt" data-k="timeframe" data-v="30"><b>Within 30 Days</b><span>Flexible on the exact date</span></button>
            <button class="opt" data-k="timeframe" data-v="90"><b>1–3 Months</b><span>Planning ahead</span></button>
            <button class="opt" data-k="timeframe" data-v="research"><b>Just Researching</b><span>Gathering numbers</span></button>
          </div>
          <p class="small accent est__err mt-2"></p>
        </div>

        <!-- 7 contact -->
        <div class="est__pane">
          <p class="est__q">Where do we send it?</p>
          <p class="est__hint">One person reads these. No call center, no drip campaign.</p>
          <div class="grid g-2" style="gap:0 1.2rem">
            <label class="field"><span>Name</span><input type="text" data-k="name" data-req autocomplete="name" placeholder="First and last"><span class="err-msg"></span></label>
            <label class="field"><span>Phone</span><input type="tel" data-k="phone" data-req data-err="Enter a 10-digit phone" autocomplete="tel" placeholder="(940) 555-0147"><span class="err-msg"></span></label>
          </div>
          <label class="field"><span>Email</span><input type="email" data-k="email" data-req data-err="Enter a valid email" autocomplete="email" placeholder="you@email.com"><span class="err-msg"></span></label>
          <label class="field"><span>Anything we should know? (optional)</span><textarea data-k="notes" rows="3" placeholder="Cabinets going in, boat storage, third bay is a gym, etc."></textarea></label>
        </div>

        <!-- 8 photos -->
        <div class="est__pane">
          <p class="est__q">Add photos of the garage</p>
          <p class="est__hint">Up to five. A wide shot plus close-ups of any cracking gets us to an accurate number without a site visit.</p>
          <div class="drop" id="estDrop" role="button" tabindex="0">
            ${ic.upload}
            <p><strong>Drop photos here</strong> or tap to browse</p>
            <p class="small muted mt-1" id="estCount">0 / 5 photos</p>
          </div>
          <input type="file" id="estFiles" accept="image/*" multiple class="sr">
          <div class="thumbs" id="estThumbs"></div>
        </div>

        <!-- 9 result -->
        <div class="est__pane">
          <div class="est__result">
            <p class="eyebrow eyebrow--center" data-num="—">Preliminary estimate</p>
            <div class="est__range" id="estRange">$0 <em>–</em> $0</div>
            <div class="est__sum" id="estSummary"></div>
            <p class="est__disc">This is a preliminary range generated from what you told us — not a quote. Final pricing depends on the slab: existing coatings, moisture, crack severity and actual measured square footage. Send it over and we will confirm in writing after a walkthrough.</p>
            <div class="mt-3"><button class="btn btn--lg" id="estSubmit" type="button" data-magnet>Send my project for review ${ic.arrow}</button></div>
            <p class="small accent mt-2" id="estSubmitErr"></p>
          </div>
        </div>
      </div>

      <div class="est__nav">
        <button class="btn btn--ghost btn--sm hide" id="estBack" type="button">Back</button>
        <button class="btn btn--sm" id="estNext" type="button">Continue ${ic.arrow}</button>
      </div>
    </div>
  </div>
</section>`;

/* ---------- 09 process ---------- */
export const processSection = `
<section id="process">
  <div class="proc__pin" style="padding-block:var(--sec-y)">
    <div class="wrap">
      <p class="eyebrow" data-num="${S(8)}">The install</p>
      <h2 data-reveal>Grind. Repair.<br>Coat. Protect.</h2>
      <p class="lead mt-3" data-reveal style="--d:80ms">Seven steps over two days. Professional prep is what separates a durable coating from a cosmetic paint job.</p>
    </div>
    <div class="proc" style="margin-top:clamp(2rem,4vw,3.5rem);overflow:hidden">
      <div class="proc__track">
        ${process.map(p => `
        <article class="proc__step">
          <p class="proc__n">Step ${p.n}</p>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.body)}</p>
          <p class="proc__meta">${esc(p.meta)}</p>
        </article>`).join('')}
        <article class="proc__step" style="display:flex;flex-direction:column;justify-content:center">
          <h3 class="accent">Your floor<br>is done.</h3>
          <p class="mt-2">Walk on it that evening. Park on it in 72 hours. Warranty document in your hand before we leave.</p>
          <a class="btn mt-3" href="/quote/">Start yours ${ic.arrow}</a>
        </article>
      </div>
      <div class="wrap"><div class="proc__rail"><i></i></div></div>
    </div>
  </div>
</section>`;

/* ---------- 10 gallery ---------- */
const homeProjects = projects.slice(0, 6);
const gallerySection = `
<section class="section section--dark" id="gallery">
  <div class="wrap">
    <div class="split" style="align-items:end;margin-bottom:clamp(2rem,4vw,3rem)">
      <div>
        <p class="eyebrow" data-num="${S(9)}">Recent work</p>
        <h2 data-reveal>Floors we<br>have built</h2>
      </div>
      <p class="muted" data-reveal style="--d:80ms;max-width:52ch">Demonstration project files, structured exactly the way real jobs will be logged: slab condition, repairs performed, system, blend and square footage.</p>
    </div>
    <div class="filters">
      <button class="filter is-on" data-filter="all">All</button>
      ${galleryFilters.map(f => `<button class="filter" data-filter="${esc(f)}">${esc(f)}</button>`).join('')}
    </div>
    <div class="masonry">
      ${homeProjects.map((p, i) => `
      <a class="proj" href="/projects/${p.slug}/" data-tags="${p.tags.join('|')}" data-slug="${p.slug}" data-reveal style="--d:${i * 60}ms">
        <div class="proj__vis"><canvas data-scene="${p.type === 'Patio' ? 'patio' : 'garage'}" data-blend="${p.blend}" data-seed="proj-${p.slug}" style="aspect-ratio:${p.ratio}" aria-hidden="true"></canvas></div>
        <span class="proj__go">${ic.arrow}</span>
        <div class="proj__cap">
          <span>${esc(p.city)} · ${esc(p.type)} · ${p.sqft} sq ft</span>
          <h3>${esc(p.title)}</h3>
        </div>
      </a>`).join('')}
    </div>
    <div class="center mt-4"><a class="btn btn--ghost" href="/projects/">View all projects ${ic.arrow}</a></div>
  </div>
</section>`;

/* ---------- 11 neighborhoods ---------- */
const areaBySlugLabel = (label) => areas.find(a => a.label === label);
const hoodSection = `
<section class="section">
  <div class="wrap">
    <p class="eyebrow" data-num="${S(10)}">Where we work</p>
    <h2 data-reveal>Coating garages across<br>the 380 corridor</h2>
    <p class="lead mt-3" data-reveal style="--d:80ms">We are based in Aubrey. Most of our work happens within fifteen minutes of the shop, which is why we can schedule several installs on the same street in the same week.</p>
    <div class="areas mt-4" data-reveal>
      ${neighborhoodBand.map(n => {
  const a = areaBySlugLabel(n);
  const href = a ? `/areas/${a.slug}/` : '/service-areas/';
  return `<a class="area" href="${href}"><span>${a && a.kind === 'neighborhood' ? 'Neighborhood' : 'Community'}</span><b>${esc(n)}</b><em>${a ? esc(a.landmark) : 'North Denton County'}</em></a>`;
}).join('')}
    </div>
    <div class="center mt-3"><a class="link-ar" href="/service-areas/">All service areas ${ic.arrow}</a></div>
  </div>
</section>`;

/* ---------- 12 map ---------- */
export function mapSVG() {
  const pins = mapPins.map(p => `
    <g class="map__pin" transform="translate(${p.x} ${p.y})">
      ${p.home ? `<circle class="map__ring" r="14" fill="none" stroke="#E2531C" stroke-width=".35"/>` : ''}
      <circle r="${p.home ? 2.6 : 1.3}" fill="${p.home ? '#E2531C' : '#B7BBC1'}"/>
      ${p.home ? '<circle r="4.6" fill="none" stroke="#E2531C" stroke-width=".45"/>' : ''}
      <text class="map__label" x="${p.dx}" y="${p.dy}" text-anchor="${p.anchor}"
            style="font-size:2.3px;${p.home ? 'fill:#F1EFEC;letter-spacing:.5px' : ''}">${esc(p.name)}</text>
    </g>`).join('');
  return `
  <svg viewBox="4 14 94 59" role="img" aria-label="Service area map centred on Aubrey, Texas, showing the 25-mile core radius">
    <defs>
      <radialGradient id="rad" cx="44%" cy="44%" r="42%">
        <stop offset="0%" stop-color="#E2531C" stop-opacity=".18"/>
        <stop offset="62%" stop-color="#E2531C" stop-opacity=".05"/>
        <stop offset="100%" stop-color="#E2531C" stop-opacity="0"/>
      </radialGradient>
      <pattern id="gridp" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M5 0H0v5" fill="none" stroke="rgba(255,255,255,.045)" stroke-width=".22"/>
      </pattern>
    </defs>
    <rect x="0" y="0" width="100" height="100" fill="#0E1013"/>
    <rect x="0" y="0" width="100" height="100" fill="url(#gridp)"/>
    <circle cx="44" cy="44" r="30" fill="url(#rad)"/>
    <circle cx="44" cy="44" r="30" fill="none" stroke="rgba(226,83,28,.32)" stroke-width=".28" stroke-dasharray="1.6 1.6"/>
    <circle cx="44" cy="44" r="15" fill="none" stroke="rgba(226,83,28,.2)" stroke-width=".24" stroke-dasharray="1 1.6"/>

    <!-- US-380 runs east-west through the corridor -->
    <path d="M2 59 L30 56 L46 53.4 L70 51.4 L99 50" fill="none" stroke="rgba(255,255,255,.17)" stroke-width=".62"/>
    <!-- US-377 runs Denton to Aubrey to Pilot Point -->
    <path d="M22 63 L36 51 L44 44 L48 30 L50 14" fill="none" stroke="rgba(255,255,255,.13)" stroke-width=".5"/>
    <!-- I-35 past Denton, Dallas North Tollway past Prosper and Celina -->
    <path d="M12 14 L15 42 L18 74" fill="none" stroke="rgba(255,255,255,.11)" stroke-width=".48"/>
    <path d="M74 74 L72 46 L71 15" fill="none" stroke="rgba(255,255,255,.09)" stroke-width=".42"/>
    <!-- Lake Lewisville -->
    <path d="M79 59 Q88 57 93 63 Q97 69 88 71 Q79 73 77 67 Z" fill="rgba(90,120,150,.13)" stroke="rgba(120,150,180,.16)" stroke-width=".22"/>

    <text x="86" y="46.4" style="font-size:2.3px;fill:rgba(255,255,255,.36);font-family:monospace;letter-spacing:.3px">US-380</text>
    <text x="51" y="19" style="font-size:2.3px;fill:rgba(255,255,255,.3);font-family:monospace">US-377</text>
    <text x="10" y="19" style="font-size:2.3px;fill:rgba(255,255,255,.24);font-family:monospace">I-35</text>
    <text x="71.5" y="19" style="font-size:2.1px;fill:rgba(255,255,255,.22);font-family:monospace">DNT</text>
    <text x="79" y="66.5" style="font-size:1.8px;fill:rgba(150,180,210,.42);font-family:monospace">LAKE LEWISVILLE</text>
    ${pins}
    <text x="33" y="70" text-anchor="middle" style="font-size:2.3px;fill:rgba(226,83,28,.85);font-family:monospace;letter-spacing:.4px">${site.radiusMiles} MILE CORE RADIUS</text>
  </svg>`;
}

export const mapSection = `
<section class="section section--graphite">
  <div class="wrap">
    <div class="split" style="align-items:center">
      <div>
        <p class="eyebrow" data-num="${S(11)}">Service area</p>
        <h2 data-reveal>Based in North<br>Denton County</h2>
        <p class="lead mt-3" data-reveal style="--d:80ms">Serving homeowners throughout the 380 corridor and surrounding communities.</p>
        <div class="mt-3">
          <table class="spec">
            <tbody>
              <tr><th>Core radius</th><td>Aubrey, Providence Village, 76227, Cross Roads, Savannah — no travel charge</td></tr>
              <tr><th>Regular service</th><td>Little Elm, Pilot Point, Denton, Oak Point</td></tr>
              <tr><th>Scheduled in blocks</th><td>Prosper, Celina, north Frisco</td></tr>
              <tr><th>Based out of</th><td>${esc(site.city)}, ${esc(site.state)} ${esc(site.zip)}</td></tr>
            </tbody>
          </table>
        </div>
        <a class="link-ar mt-3" href="/service-areas/">See every area we cover ${ic.arrow}</a>
      </div>
      <div class="map ticked" data-reveal="scale">${mapSVG()}</div>
    </div>
  </div>
</section>`;

/* ---------- 13 reviews ---------- */
export const reviewSection = `
<section class="section">
  <div class="wrap">
    <div class="split" style="align-items:end;margin-bottom:clamp(2rem,4vw,3rem)">
      <div>
        <p class="eyebrow" data-num="${S(12)}">Social proof</p>
        <h2 data-reveal>What homeowners<br>say afterward</h2>
      </div>
      <div data-reveal style="--d:80ms">
        <span class="placeholder-note">Placeholder reviews — Google feed connects here at launch</span>
      </div>
    </div>
    <div class="grid g-3">
      ${reviews.map((r, i) => `
      <figure class="rev" data-reveal style="--d:${i * 60}ms">
        <div class="stars" aria-label="${r.stars} out of 5 stars">${ic.star.repeat(r.stars)}</div>
        <blockquote>&ldquo;${esc(r.text)}&rdquo;</blockquote>
        <footer><span>— ${esc(r.who)}</span><span>${esc(r.meta)}</span></footer>
      </figure>`).join('')}
    </div>
  </div>
</section>`;

/* ---------- 14 warranty ---------- */
export const warrantySection = `
<section class="section section--dark">
  <div class="wrap">
    <div class="split" style="align-items:center">
      <div>
        <p class="eyebrow" data-num="${S(13)}">Warranty</p>
        <h2 data-reveal>Built to last.<br>Backed in writing.</h2>
        <p class="lead mt-3" data-reveal style="--d:80ms">Every residential installation carries a ${site.warrantyYears}-year limited workmanship and adhesion warranty, issued as a document at the final walkthrough.</p>
        <p class="muted mt-2" data-reveal style="--d:120ms">It covers delamination, peeling and adhesion failure attributable to our preparation or application. It does not cover slab movement, new structural cracking, impact damage, chemical abuse or normal wear — and we would rather tell you that up front than bury it in a footnote.</p>
        <p class="muted mt-2" data-reveal style="--d:160ms">We do not market a "lifetime warranty." No coating lasts a lifetime, and a warranty that outlives the company issuing it is not a warranty.</p>
        <div class="mt-3" data-reveal style="--d:200ms"><a class="btn btn--ghost" href="/warranty/">View warranty details ${ic.arrow}</a></div>
      </div>
      <div class="panel ticked" data-reveal="scale" data-tilt="4">
        <p class="eyebrow" data-num="—">Coverage at a glance</p>
        <table class="spec">
          <tbody>
            <tr><th>Term</th><td>${site.warrantyYears} years, residential installations</td></tr>
            <tr><th>Covers</th><td>Delamination, peeling, adhesion failure from our prep or application</td></tr>
            <tr><th>Also covers</th><td>Hot-tire pickup on properly cured, correctly used floors</td></tr>
            <tr><th>Excludes</th><td>Slab movement, new structural cracks, impact, chemical abuse, neglect</td></tr>
            <tr><th>Transfers</th><td>One time, to the next owner of the home</td></tr>
            <tr><th>Issued</th><td>In writing at final walkthrough</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>`;

/* ---------- 15 neighbor program ---------- */
export const neighborSection = `
<section class="section">
  <div class="wrap">
    <div class="neighbor" data-reveal="scale">
      <div class="neighbor__inner">
        <div class="split" style="align-items:center">
          <div>
            <p class="eyebrow" data-num="${S(14)}">Neighbor program</p>
            <h2>Better floors.<br>Better neighborhoods.</h2>
            <p class="lead mt-3">Mobilization is a real cost. Trailer, grinder, containment, crew — that setup happens once whether we coat one garage on your street or four.</p>
            <p class="muted mt-2">When multiple homes in the same neighborhood schedule inside the same window, that cost gets spread. We pass part of the savings back rather than pocketing it.</p>
            <div class="mt-3"><a class="btn" href="/neighbor-program/" data-magnet>Start a neighbor project ${ic.arrow}</a></div>
          </div>
          <div>
            <div class="tier"><b>2</b><span><em>homes scheduled together</em>Up to $150 off each project</span></div>
            <div class="tier"><b>3+</b><span><em>homes scheduled together</em>Up to $250 off each project</span></div>
            <div class="tier" style="border-bottom:0"><b>—</b><span><em>How it works</em>You tell us who else is interested. We schedule the block. Everyone books their own job at their own price, minus the neighbor credit.</span></div>
            <p class="small muted mt-2">Savings applied at contract. Homes must be in the same neighborhood and scheduled within the same install window. Not combined with other promotions.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

/* ---------- 16 FAQ ---------- */
const homeFaqs = faqs.slice(0, 8);
const faqSection = `
<section class="section section--graphite">
  <div class="wrap wrap--mid">
    <div class="split" style="align-items:end;margin-bottom:clamp(1.5rem,3vw,2.5rem)">
      <div>
        <p class="eyebrow" data-num="${S(15)}">Questions</p>
        <h2 data-reveal>Straight answers</h2>
      </div>
      <a class="link-ar" href="/faq/">All ${faqs.length} questions ${ic.arrow}</a>
    </div>
    <div class="faq">
      ${homeFaqs.map(f => `
      <details>
        <summary>${esc(f.q)}<span class="faq__ic" aria-hidden="true"></span></summary>
        <div class="faq__a">${f.a.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      </details>`).join('')}
    </div>
  </div>
</section>`;

/* ---------- assemble ---------- */
export function homePage() {
  const faqLD = {
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map(f => ({
      '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') }
    }))
  };
  const serviceLD = services.map(s => ({
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    provider: { '@id': abs('/#business') },
    areaServed: { '@type': 'GeoCircle', geoMidpoint: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng }, geoRadius: String(site.radiusMiles * 1609) },
    url: abs(`/services/${s.slug}/`),
    description: s.blurb
  }));
  const offerLD = {
    '@type': 'Offer',
    name: 'Two-car garage floor coating',
    priceCurrency: 'USD',
    priceSpecification: { '@type': 'PriceSpecification', minPrice: 2750, maxPrice: 3500, priceCurrency: 'USD' },
    availability: 'https://schema.org/InStock',
    offeredBy: { '@id': abs('/#business') }
  };

  return page({
    title: 'Garage Floor Coating Aubrey & Providence Village TX | Hardline',
    desc: 'Premium garage floor coatings and full-flake polyaspartic systems for Aubrey, Providence Village and 76227. Diamond-ground prep, published pricing.',
    path: '/',
    services, areas,
    extraLD: [faqLD, ...serviceLD, offerLD],
    body: [
      hero, ticker, beforeAfter, statsBand, svcSection, systemSection, whyFails,
      visualizer, pricingSection, estimator, processSection, gallerySection,
      hoodSection, mapSection, reviewSection, warrantySection, neighborSection,
      faqSection, ctaSection('lone-star')
    ].join('\n')
  });
}
