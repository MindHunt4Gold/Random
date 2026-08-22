/* ============================================================
   HARDLINE COATINGS CO. — content source of truth
   Everything the owner would edit lives here (or in /public/data).
   ============================================================ */

export const site = {
  name: 'Hardline Coatings Co.',
  shortName: 'Hardline Coatings',
  legal: 'Hardline Coatings Co., LLC',
  tagline: 'Premium garage and concrete coatings built for North Texas.',
  phone: '(940) 555-0147',
  phoneRaw: '+19405550147',
  sms: '+19405550147',
  email: 'quotes@hardlinecoatings.com',
  street: '',                        // mobile trade — no storefront address published
  city: 'Aubrey',
  state: 'TX',
  zip: '76227',
  county: 'Denton County',
  geo: { lat: 33.2965, lng: -96.9861 },
  radiusMiles: 25,
  hours: 'Mon–Fri 7:30a–6p · Sat by appointment',
  founded: 2019,
  origin: 'http://localhost:4321',   // swap for the production domain at launch
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    google: 'https://g.page/'
  },
  warrantyYears: 5
};

/* ---------- primary navigation ---------- */
export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Garage Floors', href: '/services/garage-floor-coatings/' },
  { label: 'Services', href: '/services/' },
  { label: 'Our System', href: '/our-system/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Colors', href: '/colors/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Service Areas', href: '/service-areas/' },
  { label: 'About', href: '/about/' },
  { label: 'FAQ', href: '/faq/' }
];

/* ---------- decorative flake blends ---------- */
export const blends = [
  { slug: 'silverado', name: 'Silverado', code: 'HL-101', base: '#43464b',
    flakes: ['#d7dade', '#9aa0a7', '#2b2e33'], ratio: [.34, .40, .26],
    desc: 'Cool silver-gray with a clean black-and-white break. The most requested blend in new-construction garages along 380.' },
  { slug: 'texas-granite', name: 'Texas Granite', code: 'HL-102', base: '#4a4640',
    flakes: ['#cfc6b6', '#8a8175', '#2c2a27', '#6d6357'], ratio: [.30, .30, .22, .18],
    desc: 'Warm tan and bone over charcoal. Hides North Texas dust and reads well against builder-standard beige brick.' },
  { slug: 'smoke', name: 'Smoke', code: 'HL-103', base: '#4e5157',
    flakes: ['#c3c7cc', '#9498a0', '#6b6f77'], ratio: [.34, .36, .30],
    desc: 'Soft mid-gray, low contrast. A quiet floor that lets cabinets, lifts and vehicles be the focal point.' },
  { slug: 'saddle', name: 'Saddle', code: 'HL-104', base: '#4a3d31',
    flakes: ['#c8a97e', '#8a6a45', '#3a2c20', '#e0d3bc'], ratio: [.30, .28, .24, .18],
    desc: 'Leather browns and cream. Popular on covered patios and outdoor kitchens where warm tone matters.' },
  { slug: 'obsidian', name: 'Obsidian', code: 'HL-105', base: '#202226',
    flakes: ['#3a3d44', '#6d727a', '#0f1013', '#b9bec5'], ratio: [.32, .28, .30, .10],
    desc: 'Near-black with silver break. Dramatic under LED strip lighting — and it shows dust, so plan on a broom.' },
  { slug: 'driftwood', name: 'Driftwood', code: 'HL-106', base: '#55524c',
    flakes: ['#b9b1a4', '#82796c', '#4a453e', '#d6cfc2'], ratio: [.30, .28, .24, .18],
    desc: 'Gray-brown with bleached highlights. Forgiving on shop floors that see mud from the pasture side of Aubrey.' },
  { slug: 'graphite', name: 'Graphite', code: 'HL-107', base: '#33363b',
    flakes: ['#7f858d', '#babfc6', '#1c1e22'], ratio: [.38, .30, .32],
    desc: 'Dark industrial gray. Our default for workshops and small commercial bays.' },
  { slug: 'sandstone', name: 'Sandstone', code: 'HL-108', base: '#6b6154',
    flakes: ['#e0d5c0', '#b8a68a', '#8a7a63', '#4a4238'], ratio: [.30, .30, .22, .18],
    desc: 'Light warm neutral. Runs cooler underfoot on uncovered patios than the dark blends do.' },
  { slug: 'lone-star', name: 'Lone Star', code: 'HL-109', base: '#3d3630',
    flakes: ['#9c4a2a', '#d2c4ad', '#6b6055', '#221f1c'], ratio: [.22, .28, .28, .22],
    desc: 'Copper-rust accent through warm gray. Custom-mixed; the only blend with a true color note in it.' },
  { slug: 'arctic', name: 'Arctic', code: 'HL-110', base: '#5b6068',
    flakes: ['#e8ecef', '#b6bfc7', '#8592a0', '#3a4149'], ratio: [.32, .28, .22, .18],
    desc: 'Bright cool white-gray. Reflects light and makes a north-facing two-car garage feel considerably larger.' }
];

/* ---------- coating system cross-section ---------- */
export const layers = [
  {
    key: 'slab',
    title: 'Concrete Slab',
    thickness: '4 in. nominal',
    short: 'The substrate we inherit.',
    detail: 'Almost every garage in 76227 sits on a post-tensioned slab poured on expansive Blackland clay. That soil moves with our wet-dry cycles, which is why 3-to-6-year-old homes in Silverado, ArrowBrooke and Winn Ridge show hairline cracking that has nothing to do with build quality. We evaluate the slab first: age, cure, moisture, existing sealer, and whether the surface is hard-troweled or broom finished. Nothing gets coated until we know what we are coating.',
    benefits: ['Moisture tested', 'Post-tension aware', 'Cure verified']
  },
  {
    key: 'ground',
    title: 'Diamond-Ground Surface',
    thickness: 'CSP 2–3 profile',
    short: 'Mechanical profile. No acid.',
    detail: 'We grind the entire floor with diamond tooling on a planetary grinder running HEPA dust extraction. Grinding removes the slick troweled skin, curing compounds and builder overspray, and opens the surface to roughly a CSP 2–3 profile so the coating can key into the concrete instead of sitting on top of it. Acid etching cannot produce a consistent profile on a hard-troweled Texas garage slab, and it leaves salts behind. This step is the single largest predictor of whether a floor lasts.',
    benefits: ['Mechanical adhesion', 'Dust-controlled', 'Removes cure compound']
  },
  {
    key: 'repair',
    title: 'Crack & Defect Repair',
    thickness: 'Full-depth fill',
    short: 'Cracks, spalls, joints, pits.',
    detail: 'Static cracks are chased open, vacuumed and filled with a rigid polyurea joint compound, then ground flush. Spalled areas at the garage door line — usually from years of deicing salt tracked off 380 in January — get rebuilt with a patching mortar compatible with the coating. Control joints are handled by choice, not by accident: filled flush for a monolithic look, or honored through the coating where slab movement makes that the smarter call. We do not core or cut post-tension slabs.',
    benefits: ['Rigid polyurea fill', 'Ground flush', 'Joint strategy documented']
  },
  {
    key: 'base',
    title: 'Base Coating',
    thickness: '10–14 mils',
    short: 'High-build pigmented body coat.',
    detail: 'A high-solids pigmented base coat is squeegeed and back-rolled to a controlled film thickness, wet-mil gauged as we go. This is the body of the system — it carries the color, penetrates the ground profile, and provides the wet bed the flake is broadcast into. Thin, over-spread base coats are how cheap installs fail; there is no way to get film thickness back after the fact.',
    benefits: ['Wet-mil gauged', 'Adhesion body', 'Color carrier']
  },
  {
    key: 'flake',
    title: 'Full Decorative Flake Broadcast',
    thickness: '1/4 in. vinyl chip',
    short: 'Broadcast to refusal.',
    detail: 'Vinyl chip is hand-broadcast into the wet base until the floor rejects more — full coverage, not the 15% scatter you see in a builder-grade or big-box install. Full broadcast does three things: it hides slab imperfections, it builds real thickness into the system, and it creates the texture that gives the finished floor its slip resistance. The next day the floor is scraped and vacuumed to knock down standing chip before the topcoat goes on.',
    benefits: ['100% coverage', 'Slip texture', 'Hides slab variation']
  },
  {
    key: 'top',
    title: 'Polyaspartic Clear Topcoat',
    thickness: '12–18 mils',
    short: 'UV-stable wear surface.',
    detail: 'A clear polyaspartic topcoat locks the flake down and becomes the surface you actually drive, walk and spill on. Polyaspartic is UV stable, so a west-facing garage with the door open every afternoon will not amber the way a straight epoxy topcoat does. It resists hot-tire pickup at the temperatures a closed North Texas garage reaches in August, shrugs off brake cleaner, oil and road salt, and cleans with a mop. Slip additive is available and recommended on any coated patio.',
    benefits: ['UV stable', 'Hot-tire resistant', 'Chemical resistant', 'Mop clean']
  }
];

/* ---------- installation process ---------- */
export const process = [
  { n: '01', title: 'Inspect', meta: 'Day 0 · 30–45 minutes', body: 'We measure the slab, map every crack and control joint, check for prior sealers with a solvent test, and run a moisture check. On homes under a year old we confirm the slab has cured long enough. You get the system recommendation, the flake blend, the joint plan and a fixed price in writing — not a range that moves on install day.' },
  { n: '02', title: 'Prepare', meta: 'Day 1 · morning', body: 'Everything gets masked: drywall, door jambs, trim, water heater platform, the driveway apron. Then the whole floor is diamond-ground with HEPA extraction. Corners and the perimeter are cut in by hand grinder so the profile is uniform edge to edge. Your garage stays connected to the house — dust control is not optional when the door to the kitchen is right there.' },
  { n: '03', title: 'Repair', meta: 'Day 1 · midday', body: 'Cracks are chased, vacuumed and filled with rigid polyurea. Spalls and pitting near the door line are rebuilt. Control joints are filled or honored per the plan we agreed on. Repairs are re-ground flush so nothing telegraphs through the finished surface.' },
  { n: '04', title: 'Coat', meta: 'Day 1 · afternoon', body: 'The pigmented base coat goes down at a controlled film thickness, squeegeed and back-rolled, checked with a wet-mil gauge. We coat wall-to-wall and up the transition at the garage door so there is no raw edge to chip.' },
  { n: '05', title: 'Broadcast Flake', meta: 'Day 1 · immediately after', body: 'Flake is broadcast into the wet base to refusal while two installers keep a wet edge. Full coverage across the entire floor, including under where your cabinets and shelving will sit.' },
  { n: '06', title: 'Clear Coat', meta: 'Day 2 · morning', body: 'The floor is scraped and vacuumed to remove loose chip, then the clear polyaspartic topcoat is applied — with slip additive if specified. On most two-car garages the topcoat is rolling by 10am and we are cleaning up by early afternoon.' },
  { n: '07', title: 'Final Inspection', meta: 'Day 2 · walkthrough', body: 'We walk the floor with you: coverage, edges, transitions, joint lines. You get the cure schedule in writing, care instructions, the leftover flake blend name for future reference, and your warranty document. Photos go into the project file in case you ever need us back.' }
];

/* ---------- services ---------- */
export const services = [
  {
    slug: 'garage-floor-coatings',
    name: 'Garage Floor Coatings',
    nav: 'Garage Floors',
    tag: 'Flagship residential',
    blend: 'silverado',
    blurb: 'The full system on a residential garage: diamond grind, crack repair, high-build base, full flake broadcast, polyaspartic clear. Two days, wall to wall.',
    title: 'Garage Floor Coating in Aubrey & Providence Village, TX',
    desc: 'Garage floor coatings for Aubrey, Providence Village and North Denton County. Diamond-ground prep, full-flake polyaspartic systems, written warranty.',
    h1: 'Garage Floor Coatings',
    intro: 'A residential garage floor is the highest-traffic slab on the property. It takes hot tires in August, road salt in January, dropped tools, gas, brake cleaner and every bag of fertilizer you ever set down. We build a coating system for that — not a finish that photographs well and fails in year three.',
    sections: [
      { h2: 'What is actually included', body: [
        'Full mask and containment of the garage, including the door into the house. Diamond grinding of the entire slab with HEPA dust extraction, hand-ground perimeter and corners. Crack and spall repair with rigid polyurea. High-build pigmented base coat applied to gauged film thickness. Vinyl flake broadcast to refusal. Next-morning scrape, vacuum and clear polyaspartic topcoat. Final walkthrough, written cure schedule and warranty.',
        'Coating runs wall to wall and wraps the transition at the garage door line, which is where thin installs chip first.'
      ] },
      { h2: 'Typical schedule', body: [
        'Most two- and three-car garages in 76227 are a two-day install. Day one is prep, repair, base and flake. Day two is scrape and clear coat. You are walking on it that evening and parking on it 72 hours later. Full chemical cure lands around day seven.',
        'We ask you to clear the garage before we arrive. If you need help moving a gun safe or a chest freezer, tell us at the estimate and we will plan for it.'
      ] },
      { h2: 'What makes a garage floor fail', body: [
        'Three things, in order: no mechanical profile, not enough film thickness, and skipped crack repair. Acid etching a hard-troweled slab does not produce a bondable profile. A base coat spread thin to cover more square footage per kit does not have the body to survive hot-tire pickup. And a crack that was coated over is a crack that will telegraph through by the second summer.',
        'All three are prep decisions made before any color goes down, which is why we price the prep honestly instead of quoting a floor we would have to cut corners to deliver.'
      ] }
    ]
  },
  {
    slug: 'full-flake-systems',
    name: 'Full-Flake Systems',
    nav: 'Full Flake',
    tag: 'Decorative + durable',
    blend: 'texas-granite',
    blurb: 'Vinyl chip broadcast to refusal, locked under clear polyaspartic. Complete coverage, real thickness, natural slip texture.',
    title: 'Full-Flake Epoxy & Polyaspartic Floor Systems | Aubrey TX',
    desc: 'Full-flake floor systems with 100% chip coverage, high-build base coat and UV-stable clear topcoat. Serving Aubrey, Providence Village and the 380 corridor.',
    h1: 'Full-Flake Systems',
    intro: 'A full-flake system is the standard we build on. Chip is broadcast into the wet base until the floor will not take more, then locked under a clear topcoat. The result is a surface with genuine thickness, a natural slip texture, and enough visual break to hide the reality of a working slab.',
    sections: [
      { h2: 'Full broadcast vs. partial broadcast', body: [
        'Partial broadcast — a light scatter of chip over a colored base — is faster, cheaper and immediately identifiable. You can see the base color between the flakes, the floor has almost no texture, and every imperfection in the slab reads straight through.',
        'Full broadcast covers 100% of the surface. It takes roughly four times the chip and a second installer keeping a wet edge, and it produces a floor that is measurably thicker, easier to keep looking clean, and far more forgiving of the slab underneath.'
      ] },
      { h2: 'Chip size and blend', body: [
        'We run 1/4-inch vinyl chip as standard. It has enough visual scale to read as a designed surface rather than speckle, and it builds thickness efficiently. 1/8-inch is available where a finer, more uniform look is wanted — common on interior commercial floors.',
        'Ten stock blends are on the color page, and custom mixes are possible. Bring a cabinet door or a paint chip to the estimate and we will match to it.'
      ] },
      { h2: 'Texture and slip', body: [
        'The chip edges themselves create the primary texture. On garage floors that is usually enough. On covered patios, pool-adjacent concrete and any commercial floor that sees water, we add a graded aluminum-oxide or polymer slip additive into the topcoat. Say the word "patio" and we will spec it by default.'
      ] }
    ]
  },
  {
    slug: 'polyaspartic-polyurea',
    name: 'Polyurea / Polyaspartic',
    nav: 'Polyaspartic',
    tag: 'Fast cure · UV stable',
    blend: 'graphite',
    blurb: 'Fast-curing premium chemistry with UV stability and chemical resistance. The reason we can hand a garage back in two days.',
    title: 'Polyaspartic & Polyurea Garage Floor Coatings | Aubrey, TX',
    desc: 'Polyaspartic and polyurea garage floor systems — UV stable, fast curing, hot-tire resistant. Installed across Aubrey, Providence Village and Denton County.',
    h1: 'Polyurea / Polyaspartic',
    intro: 'Polyaspartic is a polyurea derivative with a controllable cure window. It goes down fast, cures fast, stays clear, and holds up to the specific abuse a North Texas garage delivers. It is the reason a two-day install is realistic instead of a week of cure time.',
    sections: [
      { h2: 'Why it matters in Texas', body: [
        'UV stability is the headline. A straight epoxy topcoat ambers — it yellows under sunlight. In a garage with the door open all afternoon, or on any patio, that shows up within a couple of seasons as a visible line where the sun reaches. Polyaspartic does not amber.',
        'Heat is the second reason. A closed North Texas garage regularly runs past 110°F in July and August. Tires come off 380 hot, park on the slab, and soften a coating that is not rated for it — that is hot-tire pickup, and it lifts epoxy in patches. Polyaspartic topcoats resist it.'
      ] },
      { h2: 'Cure window and temperature', body: [
        'Polyaspartic cures on a chemistry clock, not on evaporation, which means it works in cold weather when epoxy will not. It also means the crew has a real working window per batch — 20 to 40 minutes depending on the mix and slab temperature. That is a professional-application material, not a weekend product.',
        'It also means we can install through most of the North Texas winter. Humidity and slab temperature get checked before each coat goes down.'
      ] },
      { h2: 'Where we still use epoxy', body: [
        'Epoxy is not a bad material — it is a specific one. A high-build epoxy base under a polyaspartic topcoat is an excellent combination: the epoxy provides body and adhesion, the polyaspartic provides UV stability and wear. What we do not do is put an epoxy clear coat on a floor that sees sunlight and call it finished.'
      ] }
    ]
  },
  {
    slug: 'patios-outdoor-concrete',
    name: 'Patios & Outdoor Concrete',
    nav: 'Patios',
    tag: 'Exterior systems',
    blend: 'saddle',
    blurb: 'Covered and uncovered exterior concrete, specified by substrate and exposure. Slip additive standard. Honest about what exterior slabs can and cannot take.',
    title: 'Patio Concrete Coating in Aubrey & Providence Village, TX',
    desc: 'Coated patios and exterior concrete across North Denton County. UV-stable systems, slip additive standard, honest assessment of moisture and substrate.',
    h1: 'Patios & Outdoor Concrete',
    intro: 'Exterior concrete is a different problem than a garage slab. It moves more, it gets full sun, it gets standing water, and in most North Texas backyards it was poured without a vapor barrier under it. We spec exterior work by substrate and exposure, and we will tell you when a coating is the wrong answer.',
    sections: [
      { h2: 'Covered patios', body: [
        'A covered patio under a roofline or pergola is straightforward — effectively a garage floor with weather exposure at the edges. Full system, UV-stable topcoat, slip additive in the clear as standard. Saddle, Sandstone and Driftwood are the blends that get chosen most often out here because they hold up visually against stone and stained cedar.'
      ] },
      { h2: 'Uncovered concrete', body: [
        'Uncovered slabs need a harder look. Full sun, freeze-thaw at the surface a handful of nights each winter, and moisture driving up through the slab from below all work against a film coating. Where the slab is sound and drains correctly, we can coat it with a system specified for exterior exposure. Where it is not, we say so.',
        'Pool decks are their own conversation. Chlorinated water, bare feet and constant wet mean slip rating drives the spec — and in many cases a textured overlay is a better product than a flake coating.'
      ] },
      { h2: 'What we will turn down', body: [
        'Slabs with active moisture drive and no way to relieve it. Slabs with structural cracking that is still moving. Concrete that is delaminating or has been sealed repeatedly with a product we cannot get off. Coating those is spending your money on a floor that will fail, and we would rather lose the job than warranty that.'
      ] }
    ]
  },
  {
    slug: 'workshops-shops',
    name: 'Workshops & Shops',
    nav: 'Workshops',
    tag: 'Working environments',
    blend: 'driftwood',
    blurb: 'Detached shops, barns and equipment bays on the acreage side of Aubrey and Pilot Point. Built for jack stands, welding and mud.',
    title: 'Workshop & Shop Floor Coatings | Aubrey, Pilot Point TX',
    desc: 'Durable coated floors for detached workshops, barns and equipment bays across North Denton County. Chemical resistant, high build, easy to sweep.',
    h1: 'Workshops & Shops',
    intro: 'Aubrey, Pilot Point and Cross Roads still have real acreage, and behind a lot of those houses is a 30x40 shop with a bare slab that has never been anything but bare. Those floors get a different spec than a homeowner garage — more build, more chemical resistance, and a blend that does not show every footprint.',
    sections: [
      { h2: 'Spec differences', body: [
        'Heavier base coat film, larger chip for texture underfoot around equipment, and a topcoat with slip additive since shop floors see coolant, cutting oil and hose water. Where a lift is going in, we coordinate around the anchor locations and coat after the plate positions are known.',
        'Darker blends — Graphite, Driftwood, Obsidian — get chosen most often because they read clean between sweepings.'
      ] },
      { h2: 'Chemical and impact reality', body: [
        'A coated shop floor resists gasoline, diesel, brake cleaner, hydraulic fluid, battery acid and most solvents if they are wiped up in a reasonable window. It is not indestructible: a dropped transmission or a jack stand under load on a bare foot will mark any coating. The flake break is what makes those marks disappear at normal viewing distance instead of standing out like they do on solid color.'
      ] },
      { h2: 'Why coated beats bare', body: [
        'Bare concrete in a working shop is a dust factory — the slab surface abrades and that dust ends up in your tools, your air compressor and your paint work. A coated slab stops dusting, sweeps clean, and reflects enough light that a shop with two fixtures suddenly feels properly lit.'
      ] }
    ]
  },
  {
    slug: 'commercial-floors',
    name: 'Commercial Floors',
    nav: 'Commercial',
    tag: 'Small commercial',
    blend: 'obsidian',
    blurb: 'Small commercial applications along the 380 corridor — service bays, retail back-of-house, salon and studio floors, storage buildings.',
    title: 'Small Commercial Concrete Coatings | Denton County, TX',
    desc: 'Commercial floor coatings for small businesses in Aubrey, Providence Village, Little Elm and Prosper. Night and weekend installs, fast return to service.',
    h1: 'Commercial Floors',
    intro: 'Small commercial work along 380 — a service bay, a back-of-house, a studio, a storage building. We are sized for the jobs that a national industrial contractor will not schedule and a residential-only crew is not equipped to handle.',
    sections: [
      { h2: 'Return to service', body: [
        'Downtime is the real cost of a commercial floor, which is why polyaspartic matters here more than anywhere. A single-bay install can go down after close and be back in service the following afternoon. Larger floors get sequenced in sections so you keep operating.',
        'We work nights and weekends on commercial jobs as a matter of course.'
      ] },
      { h2: 'Specification', body: [
        'Commercial floors get moisture tested without exception — a failure under a commercial floor costs a great deal more than the test. Depending on use we will spec full flake, a solid-color high-build system, or a quartz broadcast where slip rating and cleanability are regulated.',
        'We will provide product data sheets and the system spec in writing for your file or your landlord.'
      ] },
      { h2: 'What we do not do', body: [
        'We are not an industrial coatings contractor. Secondary containment, chemical-process flooring, food-plant urethane cement and 40,000 square foot warehouse installs belong with a firm built for that scope. If your job is that job, we will say so at the walkthrough.'
      ] }
    ]
  }
];

/* ---------- projects (demo data — replace with real jobs) ---------- */
export const projects = [
  { slug: 'sandbrock-ranch-3-car', title: 'Sandbrock Ranch 3-Car', neighborhood: 'Sandbrock Ranch', city: 'Aubrey', type: '3-Car Garage',
    tags: ['Aubrey', 'Sandbrock Ranch', '3-Car Garage'], sqft: 712, blend: 'silverado', system: 'Full flake + polyaspartic clear',
    slab: 'Four-year-old post-tension slab, hard troweled, builder sealer present across roughly 60% of the surface.',
    repairs: 'Two static hairline cracks chased and filled with rigid polyurea. Control joint filled flush. Minor spalling at the door line rebuilt.',
    days: 2, ratio: 1.25,
    notes: 'Homeowner was adding overhead storage and cabinets, so full flake coverage under the cabinet run mattered — no visible line if the layout ever changes.' },
  { slug: 'silverado-2-car', title: 'Silverado 2-Car', neighborhood: 'Silverado', city: 'Aubrey', type: '2-Car Garage',
    tags: ['Aubrey', 'Silverado', '2-Car Garage'], sqft: 448, blend: 'texas-granite', system: 'Full flake + polyaspartic clear',
    slab: 'Two-year-old slab, very light surface cracking, no prior coating.', repairs: 'One hairline crack filled. Joint honored through the coating at the homeowner\'s request.',
    days: 2, ratio: 1.4,
    notes: 'West-facing garage with the door open most afternoons. Polyaspartic clear specified specifically for UV stability.' },
  { slug: 'providence-village-2-car', title: 'Providence Village 2-Car', neighborhood: 'Providence Village', city: 'Providence Village', type: '2-Car Garage',
    tags: ['Providence Village', '2-Car Garage'], sqft: 432, blend: 'smoke', system: 'Full flake + polyaspartic clear',
    slab: 'Original 2007-era slab. Broom finish, heavy dusting, moderate oil staining under the vehicle bay.',
    repairs: 'Oil-contaminated area degreased and re-ground twice. Three cracks filled. Spalled apron edge rebuilt.',
    days: 2, ratio: 1.3,
    notes: 'Older slab in the original Providence Village section — a good example of an existing home rather than new construction.' },
  { slug: 'arrowbrooke-3-car-tandem', title: 'ArrowBrooke 3-Car Tandem', neighborhood: 'ArrowBrooke', city: 'Aubrey', type: '3-Car Garage',
    tags: ['Aubrey', '3-Car Garage'], sqft: 796, blend: 'graphite', system: 'Full flake + polyaspartic clear, slip additive',
    slab: 'New construction, slab cured 41 days at time of install. Clean, no prior treatment.',
    repairs: 'None required. Control joints filled flush for a monolithic appearance.', days: 2, ratio: 1.2,
    notes: 'Tandem third bay used as a home gym — slip additive added to the clear at the owner\'s request.' },
  { slug: 'winn-ridge-2-car', title: 'Winn Ridge 2-Car', neighborhood: 'Winn Ridge', city: 'Aubrey', type: '2-Car Garage',
    tags: ['Aubrey', '2-Car Garage'], sqft: 441, blend: 'saddle', system: 'Full flake + polyaspartic clear',
    slab: 'Three-year-old slab, light hairline map cracking consistent with clay movement.',
    repairs: 'Four hairline cracks filled and ground flush.', days: 2, ratio: 1.35,
    notes: 'Warm blend chosen to work with the home\'s brick and the cedar garage door.' },
  { slug: 'cross-roads-workshop', title: 'Cross Roads Workshop', neighborhood: 'Cross Roads', city: 'Cross Roads', type: 'Workshop',
    tags: ['Workshop'], sqft: 1180, blend: 'obsidian', system: 'High-build base, full flake, slip additive clear',
    slab: 'Detached 30x40 shop. Bare slab, never sealed, heavy dusting and tire marking.',
    repairs: 'Two control joints filled. Saw-cut edge repaired at the overhead door. Surface degreased at the welding bay.',
    days: 3, ratio: 1.3,
    notes: 'Anchor locations for a two-post lift were masked and coated around, then set after full cure.' },
  { slug: 'providence-village-patio', title: 'Providence Village Covered Patio', neighborhood: 'Providence Village', city: 'Providence Village', type: 'Patio',
    tags: ['Providence Village', 'Patio'], sqft: 384, blend: 'driftwood', system: 'Exterior full flake, slip additive clear',
    slab: 'Covered patio under an existing roofline. Sound slab, prior acrylic sealer.',
    repairs: 'Sealer removed by grinding. Edge spalling at the step rebuilt.', days: 2, ratio: 1.45,
    notes: 'Outdoor kitchen adjacent — slip additive and a warm blend that works with the flagstone.' },
  { slug: 'union-park-3-car', title: 'Union Park 3-Car', neighborhood: 'Union Park', city: 'Aubrey', type: '3-Car Garage',
    tags: ['Aubrey', '3-Car Garage'], sqft: 684, blend: 'lone-star', system: 'Full flake + polyaspartic clear',
    slab: 'Five-year-old slab. Previous DIY roll-on epoxy kit, peeling across roughly 30%.',
    repairs: 'Full mechanical removal of the failed coating. Two cracks filled. Re-profiled to CSP 3.', days: 3, ratio: 1.25,
    notes: 'Textbook example of why removal costs what it does. The original kit had been acid etched, never ground.' },
  { slug: '380-service-bay', title: '380 Corridor Service Bay', neighborhood: 'US-380', city: 'Aubrey', type: 'Commercial',
    tags: ['Aubrey', 'Commercial'], sqft: 2340, blend: 'graphite', system: 'High-build base, full flake, industrial clear',
    slab: 'Commercial slab, moderate age. Moisture tested prior to install (in range).',
    repairs: 'Multiple joints filled. Two areas of surface delamination removed and rebuilt.', days: 4, ratio: 1.5,
    notes: 'Installed in two phases over consecutive weekends so the business never lost a service day.' },
  { slug: 'paloma-creek-patio', title: 'Paloma Creek Patio', neighborhood: 'Paloma Creek', city: 'Little Elm', type: 'Patio',
    tags: ['Patio'], sqft: 296, blend: 'sandstone', system: 'Exterior full flake, slip additive clear',
    slab: 'Covered rear patio, ten-year-old slab in good condition.',
    repairs: 'Hairline crack filled. Surface profiled.', days: 2, ratio: 1.5,
    notes: 'Light blend specified to keep the surface cooler underfoot at the uncovered edge.' },
  { slug: 'prosper-4-car', title: 'Prosper 4-Car', neighborhood: 'Prosper', city: 'Prosper', type: '3-Car Garage',
    tags: ['3-Car Garage'], sqft: 968, blend: 'arctic', system: 'Full flake + polyaspartic clear',
    slab: 'New construction, 34-day cure. Clean slab, hard troweled.',
    repairs: 'None. Joints filled flush.', days: 2, ratio: 1.2,
    notes: 'North-facing four-bay garage. Bright blend chosen to lift light in a space with only two fixtures.' },
  { slug: 'aubrey-shop-barn', title: 'Aubrey Shop Barn', neighborhood: 'Aubrey (acreage)', city: 'Aubrey', type: 'Workshop',
    tags: ['Aubrey', 'Workshop'], sqft: 1440, blend: 'driftwood', system: 'High-build base, full flake, slip additive clear',
    slab: 'Barn slab, ten-plus years, heavy staining and surface pitting throughout.',
    repairs: 'Extensive pitting filled. Two long static cracks routed and filled. Perimeter edge rebuilt.', days: 3, ratio: 1.35,
    notes: 'Owner wanted a floor that would not show mud tracked in off the pasture between sweepings.' }
];

export const galleryFilters = ['Aubrey', 'Providence Village', 'Silverado', 'Sandbrock Ranch', '2-Car Garage', '3-Car Garage', 'Patio', 'Workshop', 'Commercial'];

/* ---------- service areas / local SEO ---------- */
export const areas = [
  {
    slug: 'epoxy-flooring-aubrey-tx', city: 'Aubrey', label: 'Aubrey', kind: 'city', featured: true,
    title: 'Epoxy Flooring & Garage Floor Coating in Aubrey, TX',
    desc: 'Garage floor coatings and epoxy flooring in Aubrey, TX. Diamond-ground prep, full-flake polyaspartic systems, written warranty. Based in North Denton County.',
    h1: 'Epoxy Flooring in Aubrey, Texas',
    lead: 'We are based here. Aubrey and the 76227 ZIP are the center of our service map, not the outer edge of it.',
    body: [
      'Aubrey has changed considerably. Ten years ago it was a small town on 377 with a rodeo arena and a handful of subdivisions. Today 76227 is one of the fastest-growing ZIP codes in Texas, with Silverado, Sandbrock Ranch, ArrowBrooke, Winn Ridge and Union Park all building at once. That means we work on two very different kinds of slab in the same week.',
      'New construction garages are clean, hard troweled and often still curing. Those jobs are about profile and film thickness — the concrete is sound, so the work is entirely in the prep and the application. Older homes on the 377 side of town, and the acreage properties out toward FM 428, bring slabs with fifteen years of oil, dusting surfaces and real cracking from clay movement. Those need honest evaluation before anyone quotes a price.',
      'Either way the same constraint applies: our soil moves. Blackland clay swells when it rains and shrinks when it does not, and a slab sitting on it will develop hairline cracking. That is not a defect in your house. It does mean crack repair has to be part of the system rather than an upsell, and it means we are careful about how control joints get treated.'
    ],
    hoods: ['Silverado', 'Sandbrock Ranch', 'ArrowBrooke', 'Winn Ridge', 'Union Park', 'Jackson Ridge', 'Aubrey acreage'],
    landmark: 'Aubrey ISD · US-377 · FM 428 · FM 1385'
  },
  {
    slug: 'garage-floor-coating-providence-village-tx', city: 'Providence Village', label: 'Providence Village', kind: 'city', featured: true,
    title: 'Garage Floor Coating in Providence Village, TX',
    desc: 'Garage floor coatings for Providence Village, TX. Full-flake polyaspartic systems installed on original 2000s slabs and newer construction alike.',
    h1: 'Garage Floor Coating in Providence Village',
    lead: 'Providence Village is minutes from our shop, and it is one of the few places out here where most of the housing stock is old enough to actually need repair work.',
    body: [
      'The original sections of Providence Village went in during the mid-2000s. Those slabs are now eighteen to twenty years old, and it shows: broom-finished surfaces that dust, oil staining under the vehicle bay, spalling at the apron where deicing salt got tracked in over a decade of North Texas ice storms.',
      'That is a different job than a new build. It usually means an extra grinding pass, real degreasing on contaminated areas, and rebuilding the door-line edge before anything gets coated. It is also the job where a coating makes the biggest visual difference — a twenty-year-old garage slab goes from the worst-looking surface on the property to the best in two days.',
      'Newer construction on the Lake Ray Roberts side of the community is straightforward by comparison. Either way, we quote after looking at the slab, not from a square-foot table over the phone.'
    ],
    hoods: ['Providence Village', 'Waterbrook', 'Lakeview', 'The Village'],
    landmark: 'FM 2931 · US-380 · Lake Lewisville'
  },
  {
    slug: 'garage-floor-coating-76227', city: 'Aubrey', label: '76227', kind: 'zip', featured: true,
    title: 'Garage Floor Coating in 76227 | Aubrey & Providence Village',
    desc: 'Garage floor coating and epoxy flooring across the 76227 ZIP code — Aubrey, Providence Village, Cross Roads and Savannah. Local crew, written warranty.',
    h1: 'Garage Floor Coating in 76227',
    lead: '76227 covers Aubrey, Providence Village, Savannah, part of Cross Roads and a lot of ground in between. It is our home ZIP.',
    body: [
      '76227 has been one of the fastest-growing ZIP codes in the country for most of the last decade. The practical effect for us is that we can run a full week of installs without driving more than fifteen minutes between jobs — which is exactly why our neighbor program exists and why mobilization savings are real rather than a marketing device.',
      'The housing here spans about twenty years, from the original Savannah and Providence Village sections through the current build-out in Sandbrock Ranch and ArrowBrooke. Slab condition varies accordingly, and so does the work. What does not vary is the prep standard.',
      'If you are inside 76227, you are inside our core radius. No travel charge, and we can usually get out for a walkthrough within a couple of days.'
    ],
    hoods: ['Aubrey', 'Providence Village', 'Savannah', 'Cross Roads', 'Silverado', 'Sandbrock Ranch', 'ArrowBrooke', 'Winn Ridge'],
    landmark: 'US-380 · US-377 · FM 720 · FM 2931'
  },
  {
    slug: 'garage-floor-coating-silverado-aubrey', city: 'Aubrey', label: 'Silverado', kind: 'neighborhood',
    title: 'Garage Floor Coating in Silverado — Aubrey, TX',
    desc: 'Full-flake garage floor coatings in the Silverado community, Aubrey TX. Neighborhood scheduling, written warranty, two-day installs.',
    h1: 'Garage Floor Coating in Silverado',
    lead: 'Silverado is one of the neighborhoods where we most often end up doing several garages in the same week.',
    body: [
      'Silverado is newer construction, which means most slabs we see here are between one and six years old, hard troweled, and structurally sound. The prep conversation is about removing builder sealer and cure compound and getting a consistent CSP 2–3 profile — not about repair.',
      'The garages are mostly two-car and three-car layouts in the 440 to 760 square foot range, which puts a typical full-flake install in the $2,750 to $5,000 band. Because the streets are tight and the driveways are short, we stage the grinder off the driveway and keep the containment inside the garage.',
      'If a neighbor on your street is also considering it, tell us. Two or more installs in the same neighborhood inside the same window reduces our mobilization cost and we pass part of that back.'
    ],
    hoods: ['Silverado', 'Aubrey'],
    landmark: 'FM 1385 · US-380'
  },
  {
    slug: 'garage-floor-coating-sandbrock-ranch', city: 'Aubrey', label: 'Sandbrock Ranch', kind: 'neighborhood',
    title: 'Garage Floor Coating in Sandbrock Ranch — Aubrey, TX',
    desc: 'Garage floor coatings for Sandbrock Ranch homes in Aubrey, TX. Full-flake polyaspartic systems, new-construction slab expertise.',
    h1: 'Garage Floor Coating in Sandbrock Ranch',
    lead: 'Sandbrock Ranch is active new construction, and new construction has one rule that matters: let the slab cure.',
    body: [
      'Concrete needs roughly 28 days before it will accept a coating reliably, and on a brand-new build we would rather see 30 or more. Coating a green slab traps moisture that is still leaving the concrete, and that shows up later as blistering or adhesion loss. If you just closed, we will tell you the earliest date we would put a coating down.',
      'The upside of a new slab is that the rest of the job is clean. No prior coatings, no oil contamination, minimal repair. Most Sandbrock Ranch garages are a straight two-day install: grind, base, flake day one; scrape and clear day two.',
      'Three-car layouts are common here and run 700 to 800 square feet, which lands in the $3,750 to $5,000 range for a full-flake polyaspartic system.'
    ],
    hoods: ['Sandbrock Ranch', 'Aubrey'],
    landmark: 'FM 428 · US-377'
  },
  {
    slug: 'garage-floor-coating-arrowbrooke-aubrey', city: 'Aubrey', label: 'ArrowBrooke', kind: 'neighborhood',
    title: 'Garage Floor Coating in ArrowBrooke — Aubrey, TX',
    desc: 'Epoxy and polyaspartic garage floor coatings in ArrowBrooke, Aubrey TX. Two-day installs, full-flake coverage, five-year workmanship warranty.',
    h1: 'Garage Floor Coating in ArrowBrooke',
    lead: 'ArrowBrooke sits right off 380, which makes it one of the easiest neighborhoods in our map to service.',
    body: [
      'Most ArrowBrooke garages are two-car and three-car tandem layouts on slabs poured within the last several years. Clean substrate, minimal repair, straightforward two-day install.',
      'The tandem third bay is worth mentioning: a lot of homeowners here use it as a gym, a workshop or storage rather than parking. If yours is a gym, ask for slip additive in the clear coat — a flake floor is already textured, but a floor that sees bare feet and sweat should have more.',
      'Being close to 380 also means road grit and, in January, deicing material. That is exactly what a coated floor is good at shrugging off.'
    ],
    hoods: ['ArrowBrooke', 'Aubrey'],
    landmark: 'US-380 · FM 1385'
  },
  {
    slug: 'garage-floor-coating-winn-ridge-aubrey', city: 'Aubrey', label: 'Winn Ridge', kind: 'neighborhood',
    title: 'Garage Floor Coating in Winn Ridge — Aubrey, TX',
    desc: 'Garage floor coating in Winn Ridge, Aubrey TX. Crack repair, diamond-ground prep, full-flake systems with UV-stable topcoat.',
    h1: 'Garage Floor Coating in Winn Ridge',
    lead: 'Winn Ridge slabs are now in the age range where hairline cracking starts showing up — which is normal, and which is exactly what crack repair is for.',
    body: [
      'Homes in Winn Ridge are generally in the three-to-eight-year window. That is the age where clay movement has had time to produce fine map cracking in a garage slab. It is cosmetic in almost every case, and it is the single most common thing homeowners here call us about.',
      'Those cracks get chased open, vacuumed and filled with rigid polyurea, then ground flush before any coating goes down. Filled properly, they disappear under a full-flake broadcast and stay disappeared.',
      'Typical two-car garages here run 430 to 460 square feet — a standard two-day install.'
    ],
    hoods: ['Winn Ridge', 'Aubrey'],
    landmark: 'FM 1385 · US-380'
  },
  {
    slug: 'polyaspartic-garage-floor-aubrey', city: 'Aubrey', label: 'Polyaspartic in Aubrey', kind: 'service-area',
    title: 'Polyaspartic Garage Floor Coating in Aubrey, TX',
    desc: 'Polyaspartic garage floor systems in Aubrey, TX — UV stable, hot-tire resistant, two-day install. Built for North Texas heat.',
    h1: 'Polyaspartic Garage Floors in Aubrey',
    lead: 'If you have read anything about garage floors, you have run into the epoxy-versus-polyaspartic question. Here is how it actually plays out in Aubrey.',
    body: [
      'A closed garage in Aubrey in August is over 110°F. Tires coming off 380 or 377 at that temperature are soft, and they sit on the slab for hours. On a coating that is not rated for it, the tire plasticizer softens the film and lifts it when the car moves — hot-tire pickup. It is the number one failure mode we get called out to look at, and it is almost always a straight epoxy topcoat.',
      'The second issue is sunlight. Epoxy ambers under UV. In a garage with the door open every afternoon, you eventually get a visible yellowed band where the sun reaches and original color where it does not. Polyaspartic is UV stable and does not do this.',
      'Our standard build uses a high-build pigmented base coat with a clear polyaspartic topcoat — the base provides body and adhesion, the polyaspartic provides UV stability, chemical resistance and hot-tire performance. Fast cure is a bonus, not the point: it lets us hand a garage back in two days instead of a week.'
    ],
    hoods: ['Aubrey', 'Providence Village', 'Cross Roads'],
    landmark: 'US-380 · US-377'
  },
  {
    slug: 'garage-floor-coating-cross-roads-tx', city: 'Cross Roads', label: 'Cross Roads', kind: 'city',
    title: 'Garage Floor Coating in Cross Roads, TX',
    desc: 'Garage, shop and patio coatings in Cross Roads, TX. Acreage shops and residential garages across the 380 corridor.',
    h1: 'Garage Floor Coating in Cross Roads',
    lead: 'Cross Roads is where the subdivisions thin out and the shop buildings start.',
    body: [
      'A good share of our Cross Roads work is detached shops and equipment barns rather than attached garages. Those slabs are usually bare, older, and have never had anything on them — heavy dusting, tire marking, and pitting from years of equipment.',
      'Shop floors get a heavier spec: more base coat film, larger chip for texture, slip additive in the clear. And a darker blend, because a shop floor that shows every footprint is a floor you will be annoyed by.',
      'Residential work here is standard, and Cross Roads sits inside our no-travel-charge radius.'
    ],
    hoods: ['Cross Roads', 'Oak Point', 'Lake Ray Roberts side'],
    landmark: 'US-380 · US-377 · FM 720'
  },
  {
    slug: 'garage-floor-coating-little-elm-tx', city: 'Little Elm', label: 'Little Elm', kind: 'city',
    title: 'Garage Floor Coating in Little Elm, TX',
    desc: 'Epoxy and polyaspartic garage floor coatings in Little Elm, TX — Union Park, Paloma Creek, Frisco Hills and the lake side.',
    h1: 'Garage Floor Coating in Little Elm',
    lead: 'Little Elm spans a wide range of housing age, from lakefront homes to the newest sections of Union Park.',
    body: [
      'Paloma Creek and the older lake-side neighborhoods bring slabs with real age on them. Union Park and the newer build-out are closer to what we see in Aubrey — clean, hard troweled, recently poured.',
      'Lake proximity changes one thing worth knowing: boats. A garage that stores a boat or a set of jet skis sees standing water on the slab regularly, and standing water on bare concrete is how you get efflorescence and surface breakdown. A coated floor sheds it and mops dry.',
      'Little Elm is inside our normal service radius from Aubrey.'
    ],
    hoods: ['Union Park', 'Paloma Creek', 'Frisco Hills', 'Sunset Pointe'],
    landmark: 'FM 720 · US-380 · Lake Lewisville'
  },
  {
    slug: 'garage-floor-coating-prosper-tx', city: 'Prosper', label: 'Prosper', kind: 'city',
    title: 'Garage Floor Coating in Prosper, TX',
    desc: 'Premium garage floor coatings in Prosper, TX. Three- and four-car garages, full-flake polyaspartic systems, written warranty.',
    h1: 'Garage Floor Coating in Prosper',
    lead: 'Prosper garages are bigger, which changes the math but not the method.',
    body: [
      'Three- and four-car garages are the norm here, running 700 to 1,100 square feet. Larger floors mean more material, a longer grinding day, and usually two full crews on the base-and-flake day so we can maintain a wet edge across the whole slab.',
      'Homes in Windsong Ranch, Star Trail and the Legacy corridor are recent enough that slab condition is rarely an issue. The conversation is almost always about blend selection and whether the third bay is going to be a shop.',
      'Prosper is at the edge of our comfortable daily radius, so we schedule Prosper work in blocks rather than one-offs where we can.'
    ],
    hoods: ['Windsong Ranch', 'Star Trail', 'Legacy corridor'],
    landmark: 'US-380 · Dallas North Tollway · Preston Rd'
  },
  {
    slug: 'garage-floor-coating-celina-tx', city: 'Celina', label: 'Celina', kind: 'city',
    title: 'Garage Floor Coating in Celina, TX',
    desc: 'Garage floor coatings in Celina, TX. New-construction slab expertise, full-flake polyaspartic systems, two-day installs.',
    h1: 'Garage Floor Coating in Celina',
    lead: 'Celina is building faster than almost anywhere in the country right now, which means most of our work there is on slabs that are months old.',
    body: [
      'New construction is the dominant condition in Celina — Light Farms, Mustang Lakes, and the build-out along the Preston corridor. The prep conversation is about cure time and builder sealer, not repair.',
      'The one thing worth watching on brand-new garages is the timing. Thirty days of cure minimum before we coat, and we would rather push a week than warranty a floor that was coated green.',
      'Celina is at the outer edge of our radius. We service it, and we schedule it in blocks.'
    ],
    hoods: ['Light Farms', 'Mustang Lakes', 'Preston corridor'],
    landmark: 'Preston Rd · FM 455 · Dallas North Tollway'
  },
  {
    slug: 'epoxy-flooring-denton-tx', city: 'Denton', label: 'Denton', kind: 'city',
    title: 'Epoxy Flooring & Garage Floor Coating in Denton, TX',
    desc: 'Epoxy flooring and garage floor coatings in Denton, TX — from historic near-campus homes to new construction on the south side.',
    h1: 'Epoxy Flooring in Denton, Texas',
    lead: 'Denton has the widest range of slab conditions in our service area, by a distance.',
    body: [
      'A garage near the square or the university may sit on a slab poured in the 1950s or 60s — thin, sometimes unreinforced, occasionally with no vapor barrier under it at all. Those require moisture testing and an honest conversation, because a coating over a slab with active moisture drive will fail no matter how good the prep was.',
      'South Denton and the newer developments toward 380 are conventional modern construction and behave like everything else we coat out here.',
      'Detached garages and alley-loaded garages are more common in Denton than in the newer suburbs, which means access and power get discussed before install day.'
    ],
    hoods: ['South Denton', 'Robson Ranch area', 'Historic districts', 'Rayzor Ranch corridor'],
    landmark: 'I-35 · US-380 · Loop 288'
  },
  {
    slug: 'garage-floor-coating-pilot-point-tx', city: 'Pilot Point', label: 'Pilot Point', kind: 'city',
    title: 'Garage Floor Coating in Pilot Point, TX',
    desc: 'Garage, barn and shop floor coatings in Pilot Point, TX. Acreage properties, equipment barns and residential garages.',
    h1: 'Garage Floor Coating in Pilot Point',
    lead: 'Pilot Point is horse country, and a lot of what we coat there is not a garage at all.',
    body: [
      'Barn aisles, tack rooms, equipment bays and shop buildings make up most of our Pilot Point work. Those slabs are older, harder used, and frequently have surface pitting that needs filling before anything else happens.',
      'A coated barn or shop slab stops dusting, which matters more than people expect around equipment and feed. It also washes down instead of soaking in.',
      'Residential garages in and around town are standard installs. Pilot Point is a short run north for us on 377.'
    ],
    hoods: ['Pilot Point', 'Tioga side', 'Ray Roberts area'],
    landmark: 'US-377 · FM 455 · Lake Ray Roberts'
  }
];

export const neighborhoodBand = ['Aubrey', 'Providence Village', 'Silverado', 'Sandbrock Ranch', 'ArrowBrooke', 'Winn Ridge', 'Cross Roads', 'Little Elm', 'Prosper', 'Celina'];

/* ---------- pricing ---------- */
export const pricing = [
  { tier: '1-Car / Single Bay', sqft: '240–300 sq ft', low: 2200, high: 2700, feat: false,
    items: ['Full diamond grind', 'Crack & spall repair', 'High-build base coat', 'Full flake broadcast', 'Polyaspartic clear', '5-year written warranty'] },
  { tier: '2-Car Garage', sqft: '400–480 sq ft', low: 2750, high: 3500, feat: true,
    items: ['Full diamond grind with HEPA extraction', 'Crack & spall repair, joints per plan', 'High-build base coat, wet-mil gauged', 'Flake broadcast to refusal', 'UV-stable polyaspartic clear', '5-year written warranty'] },
  { tier: '3-Car Garage', sqft: '650–780 sq ft', low: 3750, high: 5000, feat: false,
    items: ['Full diamond grind with HEPA extraction', 'Crack & spall repair, joints per plan', 'High-build base coat, wet-mil gauged', 'Flake broadcast to refusal', 'UV-stable polyaspartic clear', '5-year written warranty'] },
  { tier: 'Shops & Patios', sqft: 'Quoted by measure', low: 0, high: 0, feat: false,
    items: ['Exterior and shop systems specified by exposure', 'Slip additive standard on patios', 'Moisture testing on commercial slabs', 'Sequenced installs to limit downtime'] }
];

export const priceFactors = [
  ['Square footage', 'The largest single variable. We measure at the walkthrough rather than working from plan dimensions, because the two rarely match.'],
  ['Existing coatings', 'A failed DIY kit or an old sealer has to come off mechanically before anything goes on. That is a full extra grinding phase and it is the most common reason a quote comes in above the typical band.'],
  ['Cracks & spalling', 'Hairline cracking is routine and included. Extensive cracking, spalled aprons or pitted surfaces take real repair time and material.'],
  ['Moisture', 'If the slab is driving moisture, it needs a moisture-mitigating primer — or in some cases it should not be coated at all. We test before we quote a system.'],
  ['Concrete condition', 'A hard-troweled slab grinds differently than a broom finish. Contamination — oil, paint, adhesive — adds passes.'],
  ['System selected', 'Full flake and premium polyaspartic are different material costs. Slip additive, custom blends and larger chip all move the number.']
];

/* ---------- FAQ ---------- */
export const faqs = [
  { q: 'How long does installation take?', a: ['Two days for most residential garages. Day one is masking, diamond grinding, crack repair, base coat and flake broadcast. Day two is scraping, vacuuming and the clear topcoat — usually finished by early afternoon.', 'Shops, large three- and four-car garages, and floors with an old coating to remove run three days. We give you the schedule in writing before we start.'] },
  { q: 'When can I walk on the floor?', a: ['That evening — roughly 8 to 12 hours after the topcoat goes down, depending on slab temperature and humidity. We will tell you the specific time before we leave.'] },
  { q: 'When can I park on it?', a: ['72 hours after the topcoat. Tires are the hardest thing you will put on the floor and the coating needs that window to develop its full hardness. Full chemical cure is about seven days.', 'If you need the garage sooner than that, tell us at the estimate and we will schedule around it.'] },
  { q: 'Is a coated floor slippery?', a: ['A full-flake floor has natural texture from the chip edges — it is meaningfully less slippery than bare sealed concrete when wet. For garages that is generally enough.', 'For patios, pool decks, shops and anywhere that regularly sees water, we add a graded slip additive to the clear coat. On patios we spec it by default.'] },
  { q: 'Will hot tires damage the coating?', a: ['Not on a properly installed polyaspartic system. Hot-tire pickup happens when a coating is not rated for the temperature or was applied too thin — the tire plasticizer softens the film and lifts it when the vehicle moves.', 'It is the most common failure we get called to look at, and it is almost always a DIY kit or an epoxy-only topcoat. Our clear coat is specified for it.'] },
  { q: 'Does the floor fade?', a: ['The polyaspartic clear coat is UV stable, so it does not amber or yellow the way a straight epoxy topcoat does. This matters in a garage with a west-facing door open every afternoon, and it matters a great deal on a patio.', 'The vinyl flake itself is colorfast. A floor installed today should look the same in five years, allowing for wear.'] },
  { q: 'Can you coat cracked concrete?', a: ['Usually yes. Hairline and static cracks are routine out here — Blackland clay moves and slabs crack. Those get chased open, vacuumed, filled with rigid polyurea and ground flush before coating.', 'What we cannot coat over is a crack that is still actively moving or a structural failure. If we see that at the walkthrough we will tell you, and we will tell you what it would take to address it properly.'] },
  { q: 'Do you repair cracks, or just cover them?', a: ['Repair. A crack that gets coated over telegraphs back through, usually by the second summer. Repair is part of the system, not a line item we upsell.'] },
  { q: 'Can you coat a brand-new garage?', a: ['Yes, once the slab has cured. Thirty days minimum from the pour, and we would rather have more. Coating green concrete traps moisture that is still leaving the slab and can cause blistering or adhesion loss later.', 'If you just closed on a new build in Sandbrock Ranch, Celina or anywhere else that is actively building, send us the pour date and we will tell you the earliest sensible install date.'] },
  { q: 'What is polyaspartic?', a: ['Polyaspartic is a derivative of polyurea with a controllable cure time. It is a two-component coating that cures chemically rather than by evaporation, which means it works in cold weather, cures fast, and has excellent UV stability and abrasion resistance.', 'It is a professional-application material — the working window per batch is 20 to 40 minutes. There is no consumer version of it in a box.'] },
  { q: 'Epoxy vs. polyurea: what is the difference?', a: ['Epoxy is a rigid, high-build material with excellent adhesion and body. It is a good base coat. Its weaknesses are UV instability (it ambers in sunlight) and relatively poor hot-tire resistance as a wear surface.', 'Polyurea and polyaspartic are more flexible, cure much faster, are UV stable and handle hot tires. Our standard build uses a high-build pigmented base with a clear polyaspartic topcoat, which takes the strengths of both.'] },
  { q: 'How do I clean the floor?', a: ['Dust mop or blow it out for daily dirt. For a wash, a mop with warm water and a pH-neutral cleaner, or a hose and a soft-bristle push broom if the garage drains out.', 'Avoid citrus-based degreasers, acids and anything with harsh solvents left standing. Wipe up brake fluid, battery acid and paint stripper promptly rather than letting them sit.'] },
  { q: 'Do I need to empty my garage?', a: ['Yes — the entire floor has to be clear, including shelving, cabinets that sit on the slab, refrigerators and gun safes. We grind wall to wall, so anything on the floor has to move.', 'If you have something you cannot move yourself, tell us at the estimate. We will plan for it rather than discovering it on install morning.'] },
  { q: 'What happens if moisture is found?', a: ['We test before quoting a system. If the slab shows elevated moisture vapor transmission, the options are a moisture-mitigating primer designed for it, or — where the number is high enough — not coating that slab at all.', 'This comes up most often on older Denton garages and on exterior slabs poured without a vapor barrier. We would rather turn a job down than warranty a floor we expect to fail.'] },
  { q: 'Do you remove old coatings?', a: ['Yes. Failed DIY kits, old sealers and previous coatings come off mechanically with diamond tooling before we re-profile the slab. It is a full extra phase of work and it is priced accordingly — typically it adds 25 to 40 percent to a job.', 'It is also the single most common reason a quote lands above the typical range.'] },
  { q: 'How much does a two-car garage cost?', a: ['A typical two-car garage in the 400 to 480 square foot range runs $2,750 to $3,500 for a full-flake polyaspartic system, all prep and repair included.', 'Existing coatings, heavy cracking or moisture mitigation move that number. The instant estimator on this site will get you close, and a walkthrough gets you an exact figure in writing.'] },
  { q: 'What areas do you serve?', a: ['We are based in Aubrey and work the 380 corridor and North Denton County: Aubrey, Providence Village, 76227, Cross Roads, Little Elm, Pilot Point, Prosper, Celina and Denton.', 'Inside 76227 there is no travel charge. Prosper, Celina and Denton are serviced and typically scheduled in blocks.'] }
];

/* ---------- reviews (placeholder until Google reviews are connected) ---------- */
export const reviews = [
  { stars: 5, text: 'Extremely clean installation and the garage looks completely different. They masked everything and the dust control was better than I expected.', who: 'Aubrey homeowner', meta: '2-car garage · Silverado blend' },
  { stars: 5, text: 'They ground the whole slab instead of just etching it like the other quote we got. Explained exactly why. Floor still looks new.', who: 'Providence Village homeowner', meta: '2-car garage · Smoke blend' },
  { stars: 5, text: 'Showed up when they said, finished when they said, and the price on the invoice was the price on the estimate.', who: 'Sandbrock Ranch homeowner', meta: '3-car garage · Texas Granite' },
  { stars: 5, text: 'Had a failed kit from the previous owner. They removed all of it and the new floor has been through two summers with no lifting.', who: 'Little Elm homeowner', meta: '3-car garage · Lone Star blend' },
  { stars: 5, text: 'Coated the shop and it stopped the concrete dust problem completely. Sweeps out in about five minutes now.', who: 'Cross Roads shop owner', meta: 'Workshop · Obsidian blend' },
  { stars: 5, text: 'Two neighbors and I scheduled the same week and all three of us got a discount. Floors are consistent across all three garages.', who: 'Winn Ridge homeowner', meta: '2-car garage · Saddle blend' }
];

export const stats = [
  { n: 5, suf: '', label: 'Year written warranty' },
  { n: 2, suf: '', label: 'Day typical install' },
  { n: 100, suf: '%', label: 'Flake broadcast coverage' },
  { n: 25, suf: ' mi', label: 'Service radius from Aubrey' }
];

/* ---------- map pins (approximate positions on our stylized map) ---------- */
/* Stylised service-area map. Positions are scaled from real lat/long around
   Aubrey (33.2965, -96.9861); dx/dy/anchor place each label clear of the rest. */
export const mapPins = [
  { name: 'Aubrey',             x: 44, y: 44, dx: 5.5, dy: 1,   anchor: 'start', home: true },
  { name: 'Pilot Point',        x: 48, y: 30, dx: 4,   dy: 1,   anchor: 'start' },
  { name: 'Celina',             x: 71, y: 41, dx: 4,   dy: 1,   anchor: 'start' },
  { name: 'Prosper',            x: 69, y: 52, dx: 4,   dy: 1,   anchor: 'start' },
  { name: 'Providence Village', x: 52, y: 48, dx: 4,   dy: 1,   anchor: 'start' },
  { name: 'Denton',             x: 20, y: 58, dx: -4,  dy: 1,   anchor: 'end' },
  { name: 'Cross Roads',        x: 44, y: 53, dx: -4,  dy: 1,   anchor: 'end' },
  { name: 'Savannah',           x: 54, y: 55, dx: 4,   dy: 1,   anchor: 'start' },
  { name: 'Oak Point',          x: 46, y: 61, dx: -4,  dy: 1,   anchor: 'end' },
  { name: 'Little Elm',         x: 56, y: 63, dx: 4,   dy: 1,   anchor: 'start' }
];
