/* ============================================================
   HARDLINE — procedural surface renderer
   All floor / flake / garage imagery is generated on canvas.
   Deterministic (seeded) so a given project always looks the same.
   ============================================================ */
(function (w) {
  'use strict';

  /* ---------- seeded rng ---------- */
  function hash(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < String(str).length; i++) {
      h ^= String(str).charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function rng(seed) {
    var a = typeof seed === 'number' ? seed >>> 0 : hash(seed);
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(r, arr) { return arr[(r() * arr.length) | 0]; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  /* ---------- color helpers ---------- */
  function hex2rgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgba(c, a) { var p = hex2rgb(c); return 'rgba(' + p[0] + ',' + p[1] + ',' + p[2] + ',' + a + ')'; }
  function shade(c, amt) {
    var p = hex2rgb(c);
    return 'rgb(' + p.map(function (v) {
      return Math.max(0, Math.min(255, Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt))));
    }).join(',') + ')';
  }

  /* ---------- blends registry ---------- */
  var BLENDS = {};
  function registerBlends(list) {
    (list || []).forEach(function (b) { BLENDS[b.slug] = b; });
  }
  function blend(slug) {
    return BLENDS[slug] || BLENDS[Object.keys(BLENDS)[0]] || {
      slug: 'default', name: 'Default', base: '#3a3d42', flakes: ['#8e9298', '#c9ccd0', '#20232a'], ratio: [.4, .3, .3]
    };
  }

  /* ---------- canvas mount w/ DPR + lazy render ---------- */
  function sizeCanvas(cv, maxDpr) {
    var r = cv.getBoundingClientRect();
    var wpx = Math.max(1, Math.round(r.width || cv.clientWidth || 640));
    var hpx = Math.max(1, Math.round(r.height || cv.clientHeight || 400));
    var dpr = Math.min(w.devicePixelRatio || 1, maxDpr || 1.75);
    cv.width = Math.round(wpx * dpr);
    cv.height = Math.round(hpx * dpr);
    return { w: cv.width, h: cv.height, dpr: dpr, cssW: wpx, cssH: hpx };
  }

  var _obs = null;
  function observer() {
    if (_obs) return _obs;
    _obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          _obs.unobserve(e.target);
          var fn = e.target.__hlDraw;
          if (fn) fn();
        }
      });
    }, { rootMargin: '220px 0px' });
    return _obs;
  }

  /* Mount a draw function on a canvas. Lazy on first paint, debounced on resize. */
  function mount(cv, draw, opts) {
    if (!cv) return;
    opts = opts || {};
    var run = function () {
      var m = sizeCanvas(cv, opts.dpr);
      var ctx = cv.getContext('2d');
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, m.w, m.h);
      draw(ctx, m.w, m.h, m);
      cv.__hlPainted = true;
    };
    cv.__hlDraw = run;
    cv.__hlRepaint = run;
    if (opts.eager) run();
    else if (!opts.defer) observer().observe(cv);   // scheduler-driven when deferred

    if (!opts.noResize) {
      var t;
      var ro = new ResizeObserver(function () {
        clearTimeout(t);
        t = setTimeout(function () { if (cv.__hlPainted) run(); }, 160);
      });
      ro.observe(cv);
    }
    return run;
  }

  /* ============================================================
     Layer 1 — concrete substrate
     ============================================================ */
  function drawConcrete(ctx, W, H, o) {
    o = o || {};
    var r = rng(o.seed || 'slab');
    var base = o.base || '#6f6d68';
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);

    // broad tonal mottling (troweled slab variation)
    var blobs = Math.round((W * H) / 26000) + 26;
    for (var i = 0; i < blobs; i++) {
      var x = r() * W, y = r() * H, rad = lerp(W * .05, W * .34, r());
      var g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      var amt = (r() - .5) * .34;
      g.addColorStop(0, rgba(amt > 0 ? '#ffffff' : '#000000', Math.abs(amt) * .34));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }

    // aggregate speckle
    var n = Math.round((W * H) / 900);
    for (var j = 0; j < n; j++) {
      var px = r() * W, py = r() * H, s = lerp(.6, 2.4, r()) * (W / 900);
      ctx.fillStyle = rgba(r() > .5 ? '#ffffff' : '#000000', r() * .13);
      ctx.fillRect(px, py, s, s);
    }

    // trowel swirl marks
    ctx.globalAlpha = .1;
    ctx.strokeStyle = '#ffffff';
    for (var k = 0; k < 16; k++) {
      ctx.lineWidth = lerp(.6, 2.2, r()) * (W / 1000);
      ctx.beginPath();
      var sx = r() * W, sy = r() * H, arc = lerp(W * .15, W * .5, r());
      ctx.arc(sx, sy, arc, r() * 6.28, r() * 6.28 + 1.1);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    return r;
  }

  /* crack path — organic branching */
  function drawCrack(ctx, x, y, ang, len, wdt, r, W) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    var steps = 26, cx = x, cy = y, a = ang;
    for (var i = 0; i < steps; i++) {
      a += (r() - .5) * .55;
      cx += Math.cos(a) * (len / steps);
      cy += Math.sin(a) * (len / steps);
      ctx.lineTo(cx, cy);
    }
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(0,0,0,.55)';
    ctx.lineWidth = wdt;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.09)';
    ctx.lineWidth = wdt * .5;
    ctx.stroke();
    // branch
    if (len > W * .12 && r() > .45) {
      drawCrack(ctx, lerp(x, cx, .55), lerp(y, cy, .55), a + (r() - .5) * 1.5, len * .45, wdt * .65, r, W);
    }
  }

  /* Worn / stained garage slab — the "before" state */
  function bareConcrete(ctx, W, H, o) {
    o = o || {};
    var r = drawConcrete(ctx, W, H, { seed: o.seed || 'before', base: o.base || '#6e6c67' });

    // oil + tire stains
    var stains = o.stains == null ? 7 : o.stains;
    for (var i = 0; i < stains; i++) {
      var x = lerp(W * .1, W * .9, r()), y = lerp(H * .18, H * .95, r());
      var rad = lerp(W * .05, W * .19, r());
      var g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      var dark = r() > .55 ? '#241d16' : '#1a1a1c';
      g.addColorStop(0, rgba(dark, lerp(.32, .62, r())));
      g.addColorStop(.55, rgba(dark, .16));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, y, rad * lerp(.75, 1.5, r()), rad * lerp(.5, 1, r()), r() * 3, 0, 6.283);
      ctx.fill();
    }

    // rust / paint spatter
    for (var s = 0; s < 40; s++) {
      ctx.fillStyle = rgba(pick(r, ['#7a4a2a', '#3d3a33', '#8a8378']), r() * .3);
      ctx.beginPath();
      ctx.ellipse(r() * W, r() * H, lerp(1, 6, r()) * (W / 900), lerp(1, 5, r()) * (W / 900), 0, 0, 6.283);
      ctx.fill();
    }

    // tire tracks
    ctx.save();
    ctx.globalAlpha = .3;
    for (var t = 0; t < 2; t++) {
      var tx = W * (t ? .62 : .3);
      var g2 = ctx.createLinearGradient(tx, 0, tx + W * .1, 0);
      g2.addColorStop(0, 'rgba(0,0,0,0)');
      g2.addColorStop(.5, 'rgba(15,14,13,.7)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.fillRect(tx, H * .25, W * .1, H * .8);
    }
    ctx.restore();

    // control joint
    ctx.strokeStyle = 'rgba(0,0,0,.45)';
    ctx.lineWidth = Math.max(1.5, W / 420);
    ctx.beginPath(); ctx.moveTo(W * .5, 0); ctx.lineTo(W * .47, H); ctx.stroke();

    // cracks
    var cracks = o.cracks == null ? 3 : o.cracks;
    for (var c = 0; c < cracks; c++) {
      drawCrack(ctx, r() * W, r() * H * .8, r() * 6.28, lerp(W * .2, W * .55, r()), Math.max(1.2, W / 520), r, W);
    }

    // spalled edge / pitting
    for (var p = 0; p < 60; p++) {
      ctx.fillStyle = 'rgba(0,0,0,.22)';
      ctx.beginPath();
      ctx.arc(r() * W, r() * H, lerp(.8, 3.4, r()) * (W / 900), 0, 6.283);
      ctx.fill();
    }
    // dull, dusty finish
    ctx.fillStyle = 'rgba(190,186,178,.06)';
    ctx.fillRect(0, 0, W, H);
  }

  /* ============================================================
     Flake field — the core coating texture
     ============================================================ */
  function flakeField(ctx, W, H, b, o) {
    o = o || {};
    var r = rng(o.seed || b.slug || 'flake');
    var scale = (o.scale || 1) * (W / 900);
    var coverage = o.coverage == null ? 1 : o.coverage;   // 0..1 broadcast density
    var base = o.baseColor || b.base;

    // 1. base coat
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);
    // subtle base mottle so it never reads flat
    for (var m = 0; m < 30; m++) {
      var mx = r() * W, my = r() * H, mr = lerp(W * .08, W * .3, r());
      var gg = ctx.createRadialGradient(mx, my, 0, mx, my, mr);
      gg.addColorStop(0, rgba(r() > .5 ? '#ffffff' : '#000000', .05));
      gg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gg;
      ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
    }

    // 2. flake chips
    var chip = (o.chip || 9) * scale;                 // ~1/4" chip at texture scale
    var count = Math.round((W * H) / (chip * chip) * 1.55 * coverage);
    count = Math.min(count, 34000);
    var pal = b.flakes || ['#9aa0a6'];
    var ratio = b.ratio || pal.map(function () { return 1 / pal.length; });
    var cum = [], acc = 0;
    ratio.forEach(function (v) { acc += v; cum.push(acc); });

    /* Fine-chip fast path. Below ~5px a chip needs no silhouette, shadow or
       specular — it reads as speckle. Plain rects let us carry the 100k+ chips
       a realistic perspective floor needs without the path cost. */
    if (chip < 5) {
      count = Math.min(Math.round((W * H) / (chip * chip) * 1.7 * coverage), 480000);
      /* Batched by colour + tone bucket: setting fillStyle is the expensive
         part, so we set it ~20 times instead of ~95,000. */
      var BUCKETS = 5;
      for (var ci2 = 0; ci2 < pal.length; ci2++) {
        var share = Math.round(count * ((ratio[ci2] || 1 / pal.length) / acc));
        for (var bk = 0; bk < BUCKETS; bk++) {
          ctx.fillStyle = shade(pal[ci2], (bk / (BUCKETS - 1) - .5) * .34);
          var n2 = Math.round(share / BUCKETS);
          for (var q = 0; q < n2; q++) {
            var qw = chip * lerp(.55, 1.5, r());
            ctx.fillRect(r() * W, r() * H, qw, qw * lerp(.6, 1, r()));
          }
        }
      }
      // sparkle the clear coat gives back
      ctx.fillStyle = 'rgba(255,255,255,.3)';
      var hi = Math.round(count * .04);
      for (var h2 = 0; h2 < hi; h2++) {
        var hw = chip * lerp(.4, .9, r());
        ctx.fillRect(r() * W, r() * H, hw, hw);
      }
      return r;
    }

    /* Pre-shade the palette. Building colour strings per chip was the single
       biggest cost in this loop; 8 variants per colour is indistinguishable. */
    var VAR = 8, variants = pal.map(function (c) {
      var out = [];
      for (var v = 0; v < VAR; v++) out.push(shade(c, (v / (VAR - 1) - .45) * .30));
      return out;
    });
    var edges = [];
    for (var e2 = 0; e2 < 6; e2++) edges.push(rgba('#ffffff', .12 + e2 * .032));
    var specs = [];
    for (var s2 = 0; s2 < 4; s2++) specs.push(rgba('#ffffff', .16 + s2 * .066));

    var drop = Math.max(.6, chip * .11);            // shadow offset — chips sit ON the base coat
    for (var i = 0; i < count; i++) {
      var x = r() * W, y = r() * H;
      var t = r() * acc, ci = 0;
      while (ci < cum.length - 1 && t > cum[ci]) ci++;
      var col = pal[ci] || pal[0];
      var sz = chip * lerp(.5, 1.45, r());
      var rot = r() * 6.283;

      // irregular chip silhouette (vinyl flake shard), built once and reused
      var path = new Path2D();
      var pts = 5 + ((r() * 3) | 0);
      var squash = lerp(.72, 1, r());
      for (var p2 = 0; p2 < pts; p2++) {
        var a = (p2 / pts) * 6.283;
        var rr = sz * lerp(.40, .60, r());
        var px = Math.cos(a) * rr, py = Math.sin(a) * rr * squash;
        p2 ? path.lineTo(px, py) : path.moveTo(px, py);
      }
      path.closePath();

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);

      // 1. contact shadow under the chip
      ctx.translate(drop * .6, drop);
      ctx.fillStyle = 'rgba(0,0,0,.34)';
      ctx.fill(path);
      ctx.translate(-drop * .6, -drop);

      // 2. chip body, with tonal variance so no two read the same
      ctx.fillStyle = variants[ci][(r() * VAR) | 0];
      ctx.fill(path);

      // 3. lit edge along the top — reads as thickness under the clear coat
      ctx.strokeStyle = edges[(r() * 6) | 0];
      ctx.lineWidth = Math.max(.4, sz * .055);
      ctx.stroke(path);

      // 4. specular hit on a minority of chips
      if (r() > .78) {
        ctx.beginPath();
        ctx.ellipse(-sz * .12, -sz * .14, sz * .13, sz * .08, -.6, 0, 6.283);
        ctx.fillStyle = specs[(r() * 4) | 0];
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. micro sparkle in the clear coat
    var sp = Math.round((W * H) / 5200);
    for (var s = 0; s < sp; s++) {
      ctx.fillStyle = rgba('#ffffff', r() * .5);
      var ss = lerp(.5, 1.5, r()) * scale;
      ctx.fillRect(r() * W, r() * H, ss, ss);
    }
    return r;
  }

  /* gloss / clear-coat pass — what makes it read as "coated" not "painted" */
  function glossPass(ctx, W, H, o) {
    o = o || {};
    var amt = o.amount == null ? 1 : o.amount;
    ctx.save();

    // broad specular sweep
    var ang = o.angle == null ? -.35 : o.angle;
    var g = ctx.createLinearGradient(0, H * .1, W, H * .9);
    g.addColorStop(0, rgba('#ffffff', 0));
    g.addColorStop(.38, rgba('#dfe6ee', .07 * amt));
    g.addColorStop(.52, rgba('#ffffff', .14 * amt));
    g.addColorStop(.62, rgba('#cfd8e2', .05 * amt));
    g.addColorStop(1, rgba('#ffffff', 0));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // reflected light bars (ceiling fixtures / garage door)
    if (o.bars !== false) {
      var r = rng(o.seed || 'gloss');
      for (var i = 0; i < 3; i++) {
        var bx = W * lerp(.12, .82, r());
        var bw = W * lerp(.03, .09, r());
        var g2 = ctx.createLinearGradient(bx, 0, bx + bw, 0);
        g2.addColorStop(0, rgba('#ffffff', 0));
        g2.addColorStop(.5, rgba('#eaf1f8', .11 * amt));
        g2.addColorStop(1, rgba('#ffffff', 0));
        ctx.fillStyle = g2;
        ctx.fillRect(bx, 0, bw, H);
      }
    }

    // vignette — keeps the frame cinematic
    var vg = ctx.createRadialGradient(W * .5, H * .45, Math.min(W, H) * .18, W * .5, H * .5, Math.max(W, H) * .78);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,' + (.5 * (o.vignette == null ? 1 : o.vignette)) + ')');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  /* Macro close-up of a finished coating — for hero / cards.
     Chip size is derived from canvas width so the framing stays constant
     whether it renders into a 300px card or a full-bleed banner. */
  function macro(ctx, W, H, b, o) {
    o = o || {};
    var zoom = (o.scale || 2.6) / 2.6;
    var chipPx = Math.max(6, (W / 50) * zoom);
    flakeField(ctx, W, H, b, {
      seed: o.seed || b.slug + '-macro',
      scale: 900 / W,                 // cancels flakeField's own width scaling
      chip: chipPx,
      coverage: o.coverage == null ? 1 : o.coverage
    });
    glossPass(ctx, W, H, { amount: o.gloss == null ? 1.1 : o.gloss, seed: o.seed, vignette: o.vignette });
  }

  /* ============================================================
     Perspective floor — texture mapped into a trapezoid
     ============================================================ */
  var TEXCACHE = {};
  function floorTexture(b, o) {
    o = o || {};
    var chip = o.chip || 2.2, scale = o.scale || 1, cov = o.coverage == null ? 1 : o.coverage;
    var key = b.slug + '|' + chip + '|' + scale + '|' + cov;
    if (TEXCACHE[key]) return TEXCACHE[key];
    var c = document.createElement('canvas');
    c.width = 900; c.height = 900;
    flakeField(c.getContext('2d'), 900, 900, b, { seed: b.slug + '-tex', scale: scale, chip: chip, coverage: cov });
    TEXCACHE[key] = c;
    return c;
  }

  function perspectiveFloor(ctx, W, H, b, o) {
    o = o || {};
    var horizon = o.horizon == null ? .10 : o.horizon;   // screen row where the floor meets the wall
    var nearW = o.nearW == null ? 2.8 : o.nearW;         // horizontal scale at the bottom edge
    var farW = o.farW == null ? 1.0 : o.farW;            // ...and at the horizon
    var texW = 900, texH = 900;

    /* The flake texture depends only on the blend, never on canvas size, so it
       is built once per blend and reused by every floor on the page. That is
       what makes a realistic chip density (a 1/4in chip is ~2px at this scale)
       affordable — the cost is paid once, not per render. */
    var tex = floorTexture(b, o);

    var y0 = H * horizon;
    var rows = Math.max(60, Math.round(H - y0));
    var step = (H - y0) / rows;
    var D = (o.depth || 1) * texH * 0.16;

    /* Ground-plane projection: for a screen row t below the horizon
       (t = 0 at the horizon, 1 at the bottom edge), the distance from the
       camera goes as 1/t. So world depth — and therefore how much texture a
       row consumes — grows toward the horizon, which is what makes near
       chips read large and distant ones compress into fine grain. */
    function depth(t) { return (1 / Math.max(t, 0.012) - 1) * D; }

    for (var i = 0; i < rows; i++) {
      var t0 = (i + 1) / rows;          // top edge of this row is further away
      var t1 = (i + 2) / rows;
      var w0 = depth(t0), w1 = depth(t1);
      var sh = Math.min(texH, Math.max(1, w0 - w1));
      var sy = w1 % texH;
      if (sy + sh > texH) sh = texH - sy;

      var wf = lerp(farW, nearW, t0);   // horizontal scale is linear in t
      var dw = W * wf;
      var dx = (W - dw) / 2;
      var dy = y0 + i * step;
      ctx.drawImage(tex, 0, sy, texW, sh, dx, dy, dw, step + 1);
    }

    // depth grading: the far end falls into shadow, the near end catches light
    var dg = ctx.createLinearGradient(0, y0, 0, H);
    dg.addColorStop(0, 'rgba(6,7,9,.80)');
    dg.addColorStop(.22, 'rgba(6,7,9,.34)');
    dg.addColorStop(1, 'rgba(6,7,9,0)');
    ctx.fillStyle = dg;
    ctx.fillRect(0, y0, W, H - y0);

    if (o.gloss !== false) {
      // long specular reflections running toward the viewer
      ctx.save();
      var r = rng(o.seed || 'pf');
      for (var k = 0; k < 4; k++) {
        var cx = W * lerp(.18, .82, r());
        var gw = W * lerp(.05, .14, r());
        var g = ctx.createLinearGradient(cx - gw, 0, cx + gw, 0);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(.5, 'rgba(228,238,248,.075)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx - gw * .25, y0);
        ctx.lineTo(cx + gw * .25, y0);
        ctx.lineTo(cx + gw * 1.5, H);
        ctx.lineTo(cx - gw * 1.5, H);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  /* ============================================================
     Garage scene — architectural, graphic, not photoreal
     ============================================================ */
  function garage(ctx, W, H, b, o) {
    o = o || {};
    // Seeded variation so no two project cards render the same garage:
    // camera height, bay width, cabinet run and fixture count all shift.
    var v = rng((o.seed || b.slug) + '-scene');
    var hz = o.horizon || lerp(.40, .52, v());
    var doorW = lerp(.44, .60, v());
    var doorH = lerp(.66, .80, v());
    var hasLeftCab = v() > .28, hasRightCab = v() > .40;
    var lightCount = v() > .45 ? 3 : 2;
    var wallTone = lerp(-.05, .06, v());
    var yh = H * hz;

    // --- back wall
    var wg = ctx.createLinearGradient(0, 0, 0, yh);
    wg.addColorStop(0, shade('#15171b', wallTone));
    wg.addColorStop(1, shade('#1e2126', wallTone));
    ctx.fillStyle = wg;
    ctx.fillRect(0, 0, W, yh);

    // --- ceiling wash
    var cg = ctx.createLinearGradient(0, 0, 0, H * .16);
    cg.addColorStop(0, 'rgba(255,255,255,.06)');
    cg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = cg;
    ctx.fillRect(0, 0, W, H * .16);

    // --- linear LED fixtures
    var lights = lightCount === 3 ? [[.22, .085], [.5, .07], [.78, .085]] : [[.33, .078], [.68, .078]];
    lights.forEach(function (L) {
      var lx = W * L[0], ly = H * L[1], lw = W * .13, lh = H * .012;
      var g = ctx.createRadialGradient(lx, ly, 0, lx, ly, W * .2);
      g.addColorStop(0, 'rgba(255,244,225,.24)');
      g.addColorStop(1, 'rgba(255,244,225,0)');
      ctx.fillStyle = g;
      ctx.fillRect(lx - W * .2, ly - W * .2, W * .4, W * .4);
      ctx.fillStyle = 'rgba(255,250,238,.92)';
      ctx.fillRect(lx - lw / 2, ly - lh / 2, lw, lh);
    });

    // --- garage door (back wall, sectional panels)
    var dw = W * doorW, dh = yh * doorH, dx = (W - dw) / 2, dy = yh - dh;
    var dg = ctx.createLinearGradient(0, dy, 0, yh);
    dg.addColorStop(0, '#262a30');
    dg.addColorStop(1, '#191c21');
    ctx.fillStyle = dg;
    ctx.fillRect(dx, dy, dw, dh);
    ctx.strokeStyle = 'rgba(0,0,0,.55)';
    ctx.lineWidth = Math.max(1, W / 900);
    for (var p = 1; p < 5; p++) {
      var py = dy + (dh / 5) * p;
      ctx.beginPath(); ctx.moveTo(dx, py); ctx.lineTo(dx + dw, py); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.055)';
      ctx.beginPath(); ctx.moveTo(dx, py + 1.5); ctx.lineTo(dx + dw, py + 1.5); ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,.55)';
    }
    // door windows on top panel
    ctx.fillStyle = 'rgba(120,140,160,.13)';
    for (var q = 0; q < 4; q++) {
      ctx.fillRect(dx + dw * (.07 + q * .225), dy + dh * .045, dw * .175, dh * .11);
    }
    ctx.strokeStyle = 'rgba(255,255,255,.09)';
    ctx.strokeRect(dx, dy, dw, dh);

    // --- side cabinets (silhouette, garage-transformation cue)
    function cab(x0, x1, top) {
      var cy = yh - (yh - top);
      ctx.fillStyle = '#1a1d22';
      ctx.fillRect(x0, top, x1 - x0, yh - top);
      ctx.strokeStyle = 'rgba(255,255,255,.07)';
      ctx.strokeRect(x0 + .5, top + .5, x1 - x0 - 1, yh - top - 1);
      // handles
      ctx.fillStyle = 'rgba(226,83,28,.5)';
      var n = Math.max(2, Math.round((x1 - x0) / (W * .07)));
      for (var i = 0; i < n; i++) {
        var hx = x0 + (x1 - x0) * ((i + .5) / n);
        ctx.fillRect(hx - W * .012, top + (yh - top) * .3, W * .024, Math.max(1.5, H * .004));
      }
      // shadow line under cabinet
      ctx.fillStyle = 'rgba(0,0,0,.5)';
      ctx.fillRect(x0, yh - H * .012, x1 - x0, H * .012);
      return cy;
    }
    if (hasLeftCab) {
      cab(0, W * .19, yh * .30);
      ctx.fillStyle = 'rgba(192,131,72,.30)';         // workbench slab
      ctx.fillRect(0, yh * .52, W * .19, H * .012);
    }
    if (hasRightCab) cab(W * .81, W, yh * lerp(.26, .38, v()));

    // --- wall/floor junction shadow
    var jg = ctx.createLinearGradient(0, yh - H * .06, 0, yh);
    jg.addColorStop(0, 'rgba(0,0,0,0)');
    jg.addColorStop(1, 'rgba(0,0,0,.65)');
    ctx.fillStyle = jg;
    ctx.fillRect(0, yh - H * .06, W, H * .06);

    // --- FLOOR
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, yh, W, H - yh);
    ctx.clip();
    perspectiveFloor(ctx, W, H, b, {
      horizon: hz, seed: o.seed || b.slug + '-garage',
      nearW: 2.9, farW: 1.0, scale: .9, chip: 2.2, depth: 1.05, gloss: false
    });

    // reflection of the door + lights on the coated floor
    var rg = ctx.createLinearGradient(0, yh, 0, H * .96);
    rg.addColorStop(0, 'rgba(226,232,240,.16)');
    rg.addColorStop(.35, 'rgba(226,232,240,.05)');
    rg.addColorStop(1, 'rgba(226,232,240,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(dx, yh);
    ctx.lineTo(dx + dw, yh);
    ctx.lineTo(W * .95, H);
    ctx.lineTo(W * .05, H);
    ctx.closePath();
    ctx.fill();

    lights.forEach(function (L) {
      var lx = W * L[0];
      var g = ctx.createLinearGradient(lx, yh, lx, H);
      g.addColorStop(0, 'rgba(255,246,228,.20)');
      g.addColorStop(1, 'rgba(255,246,228,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(lx - W * .045, yh);
      ctx.lineTo(lx + W * .045, yh);
      ctx.lineTo(lx + W * .13, H);
      ctx.lineTo(lx - W * .13, H);
      ctx.closePath();
      ctx.fill();
    });

    // cabinet reflections
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    if (hasLeftCab) ctx.fillRect(0, yh, W * .19, (H - yh) * .3);
    if (hasRightCab) ctx.fillRect(W * .81, yh, W * .19, (H - yh) * .3);

    ctx.restore();

    // near vignette
    var vg = ctx.createRadialGradient(W * .5, yh, Math.min(W, H) * .2, W * .5, H * .7, Math.max(W, H) * .85);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,.62)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  /* ============================================================
     Layer sample tiles — for the coating-system cross section
     ============================================================ */
  function layerSample(ctx, W, H, kind, b) {
    b = b || blend('silverado');
    var r;
    switch (kind) {
      case 'slab':
        bareConcrete(ctx, W, H, { seed: 'layer-slab', stains: 3, cracks: 2 });
        break;
      case 'ground':
        drawConcrete(ctx, W, H, { seed: 'layer-ground', base: '#6a6862' });
        // diamond-ground swirl pattern
        r = rng('grind');
        ctx.globalAlpha = .46;
        for (var i = 0; i < 130; i++) {
          ctx.strokeStyle = r() > .5 ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.26)';
          ctx.lineWidth = lerp(.8, 2.6, r()) * (W / 700);
          ctx.beginPath();
          var cx = r() * W, cy = r() * H, rad = lerp(W * .04, W * .13, r());
          ctx.arc(cx, cy, rad, 0, 6.283);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(120,124,132,.10)';
        ctx.fillRect(0, 0, W, H);
        break;
      case 'repair':
        drawConcrete(ctx, W, H, { seed: 'layer-repair', base: '#7d7a74' });
        r = rng('rep');
        // filled cracks — slightly different tone, ground flush
        for (var c = 0; c < 3; c++) {
          ctx.save();
          ctx.strokeStyle = 'rgba(150,146,138,.95)';
          ctx.lineWidth = Math.max(3, W / 90);
          ctx.lineCap = 'round';
          ctx.beginPath();
          var x = r() * W, y = r() * H, a = r() * 6.28;
          ctx.moveTo(x, y);
          for (var s = 0; s < 18; s++) {
            a += (r() - .5) * .6;
            x += Math.cos(a) * (W * .035); y += Math.sin(a) * (W * .035);
            ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.strokeStyle = 'rgba(0,0,0,.18)';
          ctx.lineWidth = Math.max(1, W / 260);
          ctx.stroke();
          ctx.restore();
        }
        break;
      case 'base':
        ctx.fillStyle = b.base;
        ctx.fillRect(0, 0, W, H);
        r = rng('base');
        for (var m = 0; m < 40; m++) {
          var mx = r() * W, my = r() * H, mr = lerp(W * .05, W * .2, r());
          var g = ctx.createRadialGradient(mx, my, 0, mx, my, mr);
          g.addColorStop(0, rgba(r() > .5 ? '#ffffff' : '#000000', .06));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g; ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
        }
        glossPass(ctx, W, H, { amount: .45, bars: false, vignette: .4 });
        break;
      case 'flake':
        flakeField(ctx, W, H, b, { seed: 'layer-flake', scale: 1.5, chip: 11, coverage: 1 });
        break;
      case 'top':
        flakeField(ctx, W, H, b, { seed: 'layer-flake', scale: 1.5, chip: 11, coverage: 1 });
        glossPass(ctx, W, H, { amount: 1.35, seed: 'top', vignette: .35 });
        break;
      default:
        macro(ctx, W, H, b, {});
    }
  }

  /* ============================================================
     Animated hero — macro coating with a travelling specular sweep
     ============================================================ */
  function heroScene(cv, b, opts) {
    opts = opts || {};
    var ctx = cv.getContext('2d');
    var m = sizeCanvas(cv, 1.5);
    var W = m.w, H = m.h;

    // static base layer rendered once
    var baseC = document.createElement('canvas');
    baseC.width = W; baseC.height = H;
    var bc = baseC.getContext('2d');
    // dramatic raking macro shot
    flakeField(bc, W, H, b, { seed: 'hero', scale: 1.15, chip: 9, coverage: 1 });
    // strong directional light from upper right
    var lg = bc.createLinearGradient(W, 0, 0, H);
    lg.addColorStop(0, 'rgba(255,236,214,.16)');
    lg.addColorStop(.45, 'rgba(255,255,255,.02)');
    lg.addColorStop(1, 'rgba(0,0,0,.5)');
    bc.fillStyle = lg;
    bc.fillRect(0, 0, W, H);
    var vg = bc.createRadialGradient(W * .68, H * .3, Math.min(W, H) * .1, W * .5, H * .55, Math.max(W, H) * .8);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,.72)');
    bc.fillStyle = vg;
    bc.fillRect(0, 0, W, H);

    var t0 = performance.now();
    var raf = null;
    var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function frame(now) {
      var t = ((now - t0) / 9000) % 1;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(baseC, 0, 0);
      // travelling gloss sweep
      var x = lerp(-W * .5, W * 1.5, t);
      var g = ctx.createLinearGradient(x - W * .45, 0, x + W * .45, H);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(.42, 'rgba(226,240,255,.055)');
      g.addColorStop(.5, 'rgba(255,255,255,.11)');
      g.addColorStop(.58, 'rgba(226,240,255,.05)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      // faint warm accent bloom
      var ag = ctx.createRadialGradient(W * .8, H * .2, 0, W * .8, H * .2, W * .55);
      ag.addColorStop(0, 'rgba(226,83,28,.09)');
      ag.addColorStop(1, 'rgba(226,83,28,0)');
      ctx.fillStyle = ag;
      ctx.fillRect(0, 0, W, H);
      raf = requestAnimationFrame(frame);
    }

    if (reduce) { frame(performance.now()); cancelAnimationFrame(raf); ctx.drawImage(baseC, 0, 0); }
    else raf = requestAnimationFrame(frame);

    // pause when offscreen (perf)
    var io = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { if (!raf && !reduce) raf = requestAnimationFrame(frame); }
      else if (raf) { cancelAnimationFrame(raf); raf = null; }
    }, { threshold: .01 });
    io.observe(cv);

    var rt;
    w.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (raf) cancelAnimationFrame(raf);
        raf = null; io.disconnect();
        heroScene(cv, b, opts);
      }, 250);
    }, { once: true });
  }

  // An exterior covered slab: rafters, masonry band, open edge to daylight.
  function patio(ctx, W, H, b, o) {
    o = o || {};
    var hz = .34, yh = H * hz;
    var sky = ctx.createLinearGradient(0, 0, 0, yh);
    sky.addColorStop(0, '#101215');
    sky.addColorStop(.62, '#191c20');
    sky.addColorStop(1, '#2a2f35');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, yh);

    ctx.fillStyle = 'rgba(0,0,0,.42)';
    for (var i = 1; i < 7; i++) ctx.fillRect(W * (i / 7) - W * .006, 0, W * .012, yh * .5);
    ctx.fillStyle = 'rgba(192,131,72,.16)';
    ctx.fillRect(0, yh * .48, W, H * .012);

    ctx.fillStyle = '#22252a';
    ctx.fillRect(0, yh * .56, W, yh * .44);
    var r = rng((o.seed || b.slug) + '-patio');
    for (var s2 = 0; s2 < 90; s2++) {
      ctx.fillStyle = rgba(r() > .5 ? '#ffffff' : '#000000', r() * .05);
      ctx.fillRect(r() * W, yh * .56 + r() * yh * .44, W * .05, H * .008);
    }
    var dl = ctx.createLinearGradient(W, 0, W * .45, H);
    dl.addColorStop(0, 'rgba(255,240,214,.16)');
    dl.addColorStop(1, 'rgba(255,240,214,0)');
    ctx.fillStyle = dl;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.beginPath(); ctx.rect(0, yh, W, H - yh); ctx.clip();
    perspectiveFloor(ctx, W, H, b, { horizon: hz, seed: o.seed || b.slug, nearW: 2.7, farW: 1.0, chip: 2.2, depth: 1.1, gloss: false });
    var wash = ctx.createLinearGradient(W, yh, W * .3, H);
    wash.addColorStop(0, 'rgba(255,244,224,.13)');
    wash.addColorStop(1, 'rgba(255,244,224,0)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, yh, W, H - yh);
    ctx.restore();

    var vg = ctx.createRadialGradient(W * .5, yh, Math.min(W, H) * .2, W * .5, H * .7, Math.max(W, H) * .85);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,.6)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  function warmTexture(b) { floorTexture(b, {}); }

  w.HLFloor = {
    rng: rng, hash: hash, lerp: lerp, shade: shade, rgba: rgba,
    registerBlends: registerBlends, blend: blend, blends: BLENDS,
    mount: mount, sizeCanvas: sizeCanvas,
    concrete: drawConcrete, bareConcrete: bareConcrete,
    flakeField: flakeField, gloss: glossPass, macro: macro,
    perspectiveFloor: perspectiveFloor, garage: garage, patio: patio,
    layerSample: layerSample, heroScene: heroScene, warmTexture: warmTexture
  };
})(window);
