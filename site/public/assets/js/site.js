/* ============================================================
   HARDLINE COATINGS — interaction layer
   ============================================================ */
(function () {
  'use strict';
  var F = window.HLFloor;
  var D = window.HL_DATA || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var round50 = function (n) { return Math.round(n / 50) * 50; };

  if (D.blends && F) F.registerBlends(D.blends);

  /* ============================================================
     ANALYTICS — single funnel for GA4 / Meta / Ads / call tracking
     ============================================================ */
  var HL = window.HL = {
    track: function (name, params) {
      params = params || {};
      params.page_path = location.pathname;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: name }, params));
      if (typeof window.gtag === 'function') window.gtag('event', name, params);          // GA4 + Ads
      if (typeof window.fbq === 'function') window.fbq('trackCustom', name, params);       // Meta Pixel
      if (window.HL_DEBUG) console.debug('[track]', name, params);
    },
    attribution: function () {
      var KEY = 'hl_attr';
      var stored = null;
      try { stored = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { }
      if (!stored) {
        var q = new URLSearchParams(location.search), a = {};
        ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'msclkid'].forEach(function (k) {
          if (q.get(k)) a[k] = q.get(k);
        });
        a.landing_page = location.pathname + location.search;
        a.referrer = document.referrer || 'direct';
        a.first_seen = new Date().toISOString();
        try { sessionStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { }
        stored = a;
      }
      return stored;
    }
  };
  HL.attribution();

  /* phone / text click tracking (call-tracking ready) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="sms:"]');
    if (!a) return;
    HL.track(a.getAttribute('href').indexOf('sms:') === 0 ? 'text_click' : 'phone_click', {
      link_url: a.getAttribute('href'), link_location: a.dataset.loc || 'body'
    });
  });

  /* ============================================================
     NAVIGATION
     ============================================================ */
  (function nav() {
    var el = $('.nav'); if (!el) return;
    var drawer = $('.drawer'), burger = $('.nav__burger');
    var last = 0;
    var onScroll = function () {
      var y = window.scrollY;
      el.classList.toggle('is-stuck', y > 24);
      if (!el.classList.contains('is-open')) {
        el.classList.toggle('is-hidden', y > 420 && y > last + 4);
      }
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (burger && drawer) {
      burger.addEventListener('click', function () {
        var open = !el.classList.contains('is-open');
        el.classList.toggle('is-open', open);
        drawer.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
      });
      $$('.drawer__link', drawer).forEach(function (a) {
        a.addEventListener('click', function () {
          el.classList.remove('is-open'); drawer.classList.remove('is-open');
          document.body.style.overflow = '';
        });
      });
    }
  })();

  /* ============================================================
     SCROLL SCHEDULER
     One rAF-batched pass drives reveals and lazy canvas painting.
     Cheaper than dozens of observers and behaves identically
     everywhere — including browsers that throttle IntersectionObserver.
     ============================================================ */
  var scheduler = (function () {
    var reveals = [], paints = [], ticking = false, bound = false;

    function sweep() {
      ticking = false;
      var vh = window.innerHeight;

      for (var i = reveals.length - 1; i >= 0; i--) {
        var el = reveals[i];
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > -80) {
          el.classList.add('in');
          reveals.splice(i, 1);
        }
      }

      // paint in document order, a few per pass so a fast scroll never janks
      var budget = 2, keep = [];
      for (var j = 0; j < paints.length; j++) {
        var cv = paints[j];
        var cr = cv.getBoundingClientRect();
        var near = cr.top < vh + 500 && cr.bottom > -500;
        if (near && budget > 0) {
          budget--;
          if (cv.__hlRepaint) cv.__hlRepaint();
        } else {
          keep.push(cv);
        }
      }
      paints = keep;
      if (paints.length && budget === 0) requestAnimationFrame(function () { ticking = false; request(); });

      if (!reveals.length && !paints.length && bound) {
        window.removeEventListener('scroll', request);
        window.removeEventListener('resize', request);
        bound = false;
      }
    }

    function request() {
      if (!ticking) { ticking = true; requestAnimationFrame(sweep); }
    }

    function bind() {
      if (bound) return;
      bound = true;
      window.addEventListener('scroll', request, { passive: true });
      window.addEventListener('resize', request, { passive: true });
    }

    return {
      reveal: function (els) { reveals = reveals.concat(els); bind(); request(); },
      paint: function (els) { paints = paints.concat(els); bind(); request(); },
      kick: function () { request(); }
    };
  })();

  /* ============================================================
     SCROLL REVEALS + word stagger
     ============================================================ */
  (function revealsInit() {
    $$('.words').forEach(function (n) {
      if (n.dataset.split) return;
      n.dataset.split = '1';
      n.innerHTML = n.textContent.trim().split(/\s+/).map(function (wd, i) {
        return '<span style="--i:' + i + '">' + wd + '</span>';
      }).join(' ');
    });
    scheduler.reveal($$('[data-reveal], .words'));
  })();

  /* ============================================================
     PARALLAX + scroll-linked transforms (rAF batched)
     ============================================================ */
  (function parallax() {
    if (reduce) return;
    var items = $$('[data-parallax]');
    if (!items.length) return;
    var ticking = false;
    function update() {
      var vh = window.innerHeight;
      items.forEach(function (n) {
        var r = n.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;        // -1..1
        var amt = parseFloat(n.dataset.parallax) || 12;
        n.style.transform = 'translate3d(0,' + (-p * amt).toFixed(2) + '%,0)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  })();

  /* ============================================================
     COUNTERS
     ============================================================ */
  (function counters() {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target, to = parseFloat(el.dataset.count), dec = parseInt(el.dataset.dec || '0', 10);
        var pre = el.dataset.pre || '', suf = el.dataset.suf || '';
        if (reduce) { el.textContent = pre + to.toFixed(dec) + suf; return; }
        var t0 = performance.now(), dur = 1500;
        (function step(now) {
          var p = clamp((now - t0) / dur, 0, 1);
          var e2 = 1 - Math.pow(1 - p, 3);
          el.textContent = pre + (to * e2).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      });
    }, { threshold: .4 });
    $$('[data-count]').forEach(function (n) { io.observe(n); });
  })();

  /* ============================================================
     MAGNETIC BUTTONS + 3D TILT
     ============================================================ */
  (function pointerFx() {
    if (reduce || window.matchMedia('(hover: none)').matches) return;
    $$('[data-magnet]').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width;
        var y = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.transform = 'translate(' + (x * 8).toFixed(1) + 'px,' + (y * 6).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
    $$('[data-tilt]').forEach(function (c) {
      var max = parseFloat(c.dataset.tilt) || 5;
      c.style.transformStyle = 'preserve-3d';
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5;
        var y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = 'perspective(900px) rotateX(' + (-y * max).toFixed(2) + 'deg) rotateY(' + (x * max).toFixed(2) + 'deg) translateY(-4px)';
      });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
  })();

  /* ============================================================
     CANVAS MOUNTS — declarative via data attributes
     ============================================================ */
  (function canvases() {
    if (!F) return;
    $$('canvas[data-scene]').forEach(function (cv) {
      var scene = cv.dataset.scene;
      var b = F.blend(cv.dataset.blend || 'silverado');
      var seed = cv.dataset.seed || scene + '-' + (cv.dataset.blend || '');
      F.mount(cv, function (ctx, W, H) {
        switch (scene) {
          case 'macro': F.macro(ctx, W, H, b, { seed: seed, scale: parseFloat(cv.dataset.scale || 2.6), chip: parseFloat(cv.dataset.chip || 10) }); break;
          case 'bare': F.bareConcrete(ctx, W, H, { seed: seed, cracks: parseInt(cv.dataset.cracks || 3, 10), stains: parseInt(cv.dataset.stains || 7, 10) }); break;
          case 'floor': F.perspectiveFloor(ctx, W, H, b, { seed: seed }); F.gloss(ctx, W, H, { amount: .5, seed: seed }); break;
          case 'garage': F.garage(ctx, W, H, b, { seed: seed }); break;
          case 'patio': F.patio(ctx, W, H, b, { seed: seed }); break;
          case 'layer': F.layerSample(ctx, W, H, cv.dataset.layer, b); break;
          case 'swatch': F.flakeField(ctx, W, H, b, { seed: seed, scale: .55, chip: 7 }); F.gloss(ctx, W, H, { amount: .7, bars: false, vignette: .5 }); break;
          default: F.macro(ctx, W, H, b, { seed: seed });
        }
      }, { dpr: cv.dataset.dpr ? parseFloat(cv.dataset.dpr) : undefined, defer: true });
    });
    scheduler.paint($$('canvas[data-scene]'));

    var hero = $('#heroCanvas');
    if (hero) F.heroScene(hero, F.blend(hero.dataset.blend || 'graphite'), {});
  })();

  /* ============================================================
     BEFORE / AFTER SLIDER
     ============================================================ */
  (function beforeAfter() {
    $$('[data-ba]').forEach(function (el) {
      var pos = 50, dragging = false, tracked = false;
      var handle = $('.ba__handle', el), after = $('.ba__after', el);
      function set(p) {
        pos = clamp(p, 2, 98);
        el.style.setProperty('--pos', pos + '%');
        if (!tracked) { tracked = true; HL.track('before_after_use', {}); }
      }
      function fromEvent(e) {
        var r = el.getBoundingClientRect();
        set(((e.clientX - r.left) / r.width) * 100);
      }
      el.addEventListener('pointerdown', function (e) {
        dragging = true; el.setPointerCapture(e.pointerId); fromEvent(e);
      });
      el.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
      ['pointerup', 'pointercancel'].forEach(function (t) {
        el.addEventListener(t, function () { dragging = false; });
      });
      if (handle) {
        handle.setAttribute('tabindex', '0');
        handle.setAttribute('role', 'slider');
        handle.setAttribute('aria-label', 'Reveal before and after');
        handle.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowLeft') { set(pos - 4); e.preventDefault(); }
          if (e.key === 'ArrowRight') { set(pos + 4); e.preventDefault(); }
        });
      }
      // cinematic auto-reveal on first view
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        if (reduce) { el.style.setProperty('--pos', '50%'); return; }
        var t0 = performance.now();
        (function step(now) {
          var p = clamp((now - t0) / 1600, 0, 1);
          var e2 = 1 - Math.pow(1 - p, 4);
          el.style.setProperty('--pos', (8 + e2 * 42) + '%');
          if (p < 1 && !dragging) requestAnimationFrame(step);
        })(performance.now());
      }, { threshold: .35 });
      io.observe(el);
    });
  })();

  /* ============================================================
     COATING SYSTEM — exploded 3D cross section
     ============================================================ */
  (function system() {
    var viz = $('#sysviz'); if (!viz) return;
    var stage = $('.sysviz__stage', viz);
    var layers = $$('.layer', stage);
    var legend = $$('.legend-item');
    var detail = $('#sysDetail');
    var data = D.layers || [];
    var active = -1, explode = 0;

    function apply() {
      layers.forEach(function (l, i) {
        var gap = 34 * explode;                       // separation grows with scroll
        var z = i * gap;                              // slab at the bottom, topcoat on top
        // lift everything above the selection so the chosen layer reads clear
        if (active >= 0 && i > active) z += 58;
        l.style.setProperty('--z', z.toFixed(1));
        l.classList.toggle('is-active', i === active);
        l.classList.toggle('is-dim', active >= 0 && i !== active);
      });
    }

    function select(i) {
      active = i;
      legend.forEach(function (b, j) { b.classList.toggle('is-active', j === i); });
      var d = data[i];
      if (d && detail) {
        detail.innerHTML =
          '<h4>' + d.title + '</h4><p>' + d.detail + '</p>' +
          '<div class="tagrow">' + (d.benefits || []).map(function (t) {
            return '<span class="tag tag--on">' + t + '</span>';
          }).join('') + '</div>';
      }
      apply();
      HL.track('system_layer_view', { layer: d ? d.title : i });
    }

    layers.forEach(function (l, i) { l.addEventListener('click', function () { select(i); }); });
    legend.forEach(function (b, i) {
      b.addEventListener('click', function () { select(i); });
      b.addEventListener('mouseenter', function () { if (window.matchMedia('(hover:hover)').matches) select(i); });
    });

    // scroll-driven explode
    if (!reduce) {
      var ticking = false;
      function onScroll() {
        var r = viz.getBoundingClientRect();
        var vh = window.innerHeight;
        var p = clamp(1 - (r.top - vh * .18) / (vh * .7), 0, 1);
        explode = p;
        stage.style.setProperty('--s', (0.86 + p * .14).toFixed(3));
        apply();
        ticking = false;
      }
      window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
      }, { passive: true });
      onScroll();
    } else { explode = 1; apply(); }

    select(0);
  })();

  /* ============================================================
     COLOR VISUALIZER
     ============================================================ */
  (function visualizer() {
    var root = $('#viz'); if (!root || !F) return;
    var stage = $('.viz__stage', root);
    var cv = $('#vizCanvas', root);
    var nameEl = $('#vizName'), codeEl = $('#vizCode'), descEl = $('#vizDesc');
    var reqBtn = $('#vizRequest');
    var cache = {};
    var current = null;

    function render(slug) {
      var b = F.blend(slug);
      var m = F.sizeCanvas(cv, 1.5);
      var key = slug + '@' + m.w + 'x' + m.h;
      var ctx = cv.getContext('2d');
      if (cache[key]) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(cache[key], 0, 0); return; }
      var off = document.createElement('canvas');
      off.width = m.w; off.height = m.h;
      F.garage(off.getContext('2d'), m.w, m.h, b, { seed: 'viz-' + slug });
      cache[key] = off;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(off, 0, 0);
    }

    function select(slug, userInit) {
      var b = F.blend(slug);
      current = slug;
      $$('.swatch', root).forEach(function (s) { s.classList.toggle('is-on', s.dataset.blend === slug); });
      if (!reduce) {
        stage.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
      }
      render(slug);
      if (nameEl) nameEl.textContent = b.name;
      if (codeEl) codeEl.textContent = b.code || 'HL-' + slug.slice(0, 3).toUpperCase();
      if (descEl) descEl.textContent = b.desc || '';
      if (reqBtn) reqBtn.href = '/quote/?color=' + encodeURIComponent(b.name);
      if (userInit) {
        try { history.replaceState(null, '', '#' + slug); } catch (e) { }
        HL.track('color_visualizer_use', { color: b.name });
      }
    }

    $$('.swatch', root).forEach(function (s) {
      s.addEventListener('click', function () { select(s.dataset.blend, true); });
      // hover preview: pre-render in idle time so switching is instant
      s.addEventListener('mouseenter', function () {
        if (window.requestIdleCallback) requestIdleCallback(function () {
          var m = F.sizeCanvas(cv, 1.5);
          var key = s.dataset.blend + '@' + m.w + 'x' + m.h;
          if (cache[key]) return;
          var off = document.createElement('canvas');
          off.width = m.w; off.height = m.h;
          F.garage(off.getContext('2d'), m.w, m.h, F.blend(s.dataset.blend), { seed: 'viz-' + s.dataset.blend });
          cache[key] = off;
        }, { timeout: 900 });
      });
    });

    // keyboard: left/right cycles blends
    root.addEventListener('keydown', function (e) {
      var list = $$('.swatch', root).map(function (s) { return s.dataset.blend; });
      var i = list.indexOf(current);
      if (e.key === 'ArrowRight') { select(list[(i + 1) % list.length], true); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { select(list[(i - 1 + list.length) % list.length], true); e.preventDefault(); }
    });

    // build the remaining blend textures in idle time so switching never stalls
    if (window.requestIdleCallback && F.warmTexture) {
      var queue = $$('.swatch', root).map(function (s2) { return s2.dataset.blend; });
      (function warm() {
        var slug = queue.shift();
        if (!slug) return;
        requestIdleCallback(function () { F.warmTexture(F.blend(slug)); warm(); }, { timeout: 2500 });
      })();
    }

    var initial = (location.hash || '').replace('#', '');
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      select(F.blends[initial] ? initial : (root.dataset.default || 'silverado'));
    }, { rootMargin: '200px' });
    io.observe(root);

    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { if (current) render(current); }, 200);
    }, { passive: true });
  })();

  /* ============================================================
     PROCESS TIMELINE — vertical scroll drives horizontal track
     ============================================================ */
  (function process() {
    var sec = $('#process'); if (!sec) return;
    var track = $('.proc__track', sec);
    var rail = $('.proc__rail i', sec);
    var pin = $('.proc__pin', sec);
    if (!track) return;

    var wide = window.matchMedia('(min-width: 900px)');
    function setup() {
      if (!wide.matches || reduce) {
        sec.style.height = '';
        if (pin) { pin.style.position = ''; pin.style.top = ''; }
        track.style.transform = '';
        track.style.overflowX = 'auto';
        track.parentElement.style.overflowX = 'auto';
        return;
      }
      track.parentElement.style.overflowX = 'hidden';
      var dist = Math.max(0, track.scrollWidth - window.innerWidth + 120);
      sec.style.height = (window.innerHeight + dist) + 'px';
      if (pin) { pin.style.position = 'sticky'; pin.style.top = '0px'; }
      onScroll();
    }
    var ticking = false;
    function onScroll() {
      if (!wide.matches || reduce) { if (rail) rail.style.setProperty('--p', 1); ticking = false; return; }
      var r = sec.getBoundingClientRect();
      var dist = Math.max(1, track.scrollWidth - window.innerWidth + 120);
      var p = clamp(-r.top / dist, 0, 1);
      track.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
      if (rail) rail.style.setProperty('--p', p.toFixed(3));
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener('resize', function () { setup(); }, { passive: true });
    setTimeout(setup, 60);
  })();

  /* ============================================================
     GALLERY FILTERS
     ============================================================ */
  (function gallery() {
    var g = $('#gallery'); if (!g) return;
    var items = $$('.proj', g);
    $$('.filter', g).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.dataset.filter;
        $$('.filter', g).forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        items.forEach(function (it) {
          var tags = (it.dataset.tags || '').split('|');
          var show = f === 'all' || tags.indexOf(f) > -1;
          it.classList.toggle('is-hidden', !show);
          if (show && !reduce) it.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.16,1,.3,1)' });
        });
        HL.track('gallery_filter', { filter: f });
      });
    });
    items.forEach(function (it) {
      it.addEventListener('click', function () {
        HL.track('project_click', { project: it.dataset.slug || it.href });
      });
    });
  })();

  /* ============================================================
     PRICING interaction tracking
     ============================================================ */
  $$('[data-price-card]').forEach(function (c) {
    var once = false;
    c.addEventListener('mouseenter', function () {
      if (once) return; once = true;
      HL.track('pricing_interaction', { tier: c.dataset.priceCard });
    });
  });

  /* ============================================================
     ESTIMATOR
     ============================================================ */
  (function estimator() {
    var est = $('#estimator'); if (!est) return;
    var panes = $$('.est__pane', est);
    var prog = $('.est__prog i', est);
    var stepLabel = $('.est__step', est);
    var back = $('#estBack'), next = $('#estNext');
    var idx = 0, started = false;
    var state = { photos: [] };

    var SIZES = { '1': 264, '2': 440, '3': 700, '4': 950 };
    var SYSTEMS = {
      flake: { lo: 4.20, hi: 5.90, label: 'Full-flake system' },
      poly: { lo: 5.10, hi: 7.00, label: 'Premium polyaspartic' },
      unsure: { lo: 4.20, hi: 7.00, label: 'System to be recommended' }
    };
    var COND = {
      new: { lo: 0, hi: 0, label: 'New / clean' },
      minor: { lo: .15, hi: .32, label: 'Minor cracks' },
      heavy: { lo: 1.10, hi: 1.90, label: 'Heavy cracks / spalling' },
      coated: { lo: 1.25, hi: 2.20, label: 'Existing coating' }
    };
    var SETUP = 900;

    function estimate() {
      var sq = parseInt(state.sqft, 10);
      if (!sq || sq < 120) sq = SIZES[state.size] || 440;
      var sys = SYSTEMS[state.system] || SYSTEMS.unsure;
      var cond = COND[state.condition] || COND.new;
      var lo = SETUP + sq * (sys.lo + cond.lo);
      var hi = SETUP + sq * (sys.hi + cond.hi);
      lo = Math.max(1850, round50(lo));
      hi = Math.max(lo + 400, round50(hi));
      return { lo: lo, hi: hi, sqft: sq, sys: sys, cond: cond };
    }

    function show(i, noScroll) {
      idx = clamp(i, 0, panes.length - 1);
      panes.forEach(function (p, j) { p.classList.toggle('is-on', j === idx); });
      var pct = idx / (panes.length - 1);
      if (prog) prog.style.setProperty('--p', pct.toFixed(3));
      if (stepLabel) stepLabel.textContent = 'Step ' + String(idx + 1).padStart(2, '0') + ' / ' + String(panes.length).padStart(2, '0');
      if (back) back.classList.toggle('hide', idx === 0);
      if (next) {
        var last = idx === panes.length - 1;
        next.classList.toggle('hide', last);
        next.textContent = idx === panes.length - 2 ? 'Calculate estimate' : 'Continue';
      }
      if (!started && !noScroll) { started = true; HL.track('quote_form_start', { form: 'estimator' }); }
      if (idx === panes.length - 1) paintResult();
      if (!noScroll) est.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    }

    function paintResult() {
      var r = estimate();
      var out = $('#estRange');
      if (out) out.innerHTML = money(r.lo) + ' <em>&ndash;</em> ' + money(r.hi);
      var sum = $('#estSummary');
      if (sum) {
        sum.innerHTML = [
          r.sqft + ' sq ft',
          r.sys.label,
          r.cond.label,
          state.zip ? 'ZIP ' + state.zip : ''
        ].filter(Boolean).map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('');
      }
      HL.track('estimate_calculated', { low: r.lo, high: r.hi, sqft: r.sqft, system: state.system, condition: state.condition });
    }

    /* option buttons */
    $$('.opt', est).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.k, v = b.dataset.v;
        state[k] = v;
        $$('.opt[data-k="' + k + '"]', est).forEach(function (o) { o.classList.toggle('is-on', o === b); });
        if (b.dataset.advance !== 'false') setTimeout(function () { show(idx + 1); }, 220);
      });
    });

    /* text inputs */
    $$('input[data-k], select[data-k], textarea[data-k]', est).forEach(function (i) {
      i.addEventListener('input', function () { state[i.dataset.k] = i.value.trim(); });
    });

    /* validation per step */
    function valid() {
      var pane = panes[idx];
      var bad = false;
      $$('[data-req]', pane).forEach(function (f) {
        var wrap = f.closest('.field');
        var v = (f.value || '').trim();
        var ok = !!v;
        if (ok && f.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v);
        if (ok && f.dataset.k === 'phone') ok = v.replace(/\D/g, '').length >= 10;
        if (ok && f.dataset.k === 'zip') ok = /^\d{5}$/.test(v);
        if (wrap) {
          wrap.classList.toggle('field--err', !ok);
          var msg = $('.err-msg', wrap);
          if (msg) msg.textContent = ok ? '' : (f.dataset.err || 'Required');
        }
        if (!ok) bad = true;
      });
      var need = pane.dataset.needs;
      if (need && !state[need]) {
        var w = $('.est__err', pane);
        if (w) w.textContent = 'Choose an option to continue.';
        bad = true;
      }
      return !bad;
    }

    if (next) next.addEventListener('click', function () { if (valid()) show(idx + 1); });
    if (back) back.addEventListener('click', function () { show(idx - 1); });

    /* photo upload (max 5, client-side preview) */
    var drop = $('#estDrop'), fileInput = $('#estFiles'), thumbs = $('#estThumbs');
    if (drop && fileInput) {
      drop.addEventListener('click', function () { fileInput.click(); });
      drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('is-over'); });
      drop.addEventListener('dragleave', function () { drop.classList.remove('is-over'); });
      drop.addEventListener('drop', function (e) {
        e.preventDefault(); drop.classList.remove('is-over');
        addFiles(e.dataTransfer.files);
      });
      fileInput.addEventListener('change', function () { addFiles(fileInput.files); });
    }
    function addFiles(list) {
      Array.prototype.slice.call(list).forEach(function (f) {
        if (state.photos.length >= 5) return;
        if (!/^image\//.test(f.type)) return;
        if (f.size > 12 * 1024 * 1024) return;
        state.photos.push(f);
      });
      renderThumbs();
      HL.track('quote_photo_added', { count: state.photos.length });
    }
    function renderThumbs() {
      if (!thumbs) return;
      thumbs.innerHTML = '';
      state.photos.forEach(function (f, i) {
        var d = document.createElement('div');
        d.className = 'thumb';
        var img = document.createElement('img');
        img.alt = 'Uploaded garage photo ' + (i + 1);
        img.src = URL.createObjectURL(f);
        var x = document.createElement('button');
        x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Remove photo');
        x.addEventListener('click', function () { state.photos.splice(i, 1); renderThumbs(); });
        d.appendChild(img); d.appendChild(x);
        thumbs.appendChild(d);
      });
      var c = $('#estCount');
      if (c) c.textContent = state.photos.length + ' / 5 photos';
    }

    /* submit */
    var submit = $('#estSubmit');
    if (submit) submit.addEventListener('click', function () {
      var r = estimate();
      submit.disabled = true;
      submit.textContent = 'Sending…';
      sendLead({
        form: 'instant_estimate',
        requested_service: r.sys.label,
        zip: state.zip, size: state.size, sqft: r.sqft,
        condition: r.cond.label, system: state.system, timeframe: state.timeframe,
        name: state.name, phone: state.phone, email: state.email, notes: state.notes,
        estimate_low: r.lo, estimate_high: r.hi
      }, state.photos).then(function () {
        HL.track('quote_form_complete', { form: 'estimator', value: (r.lo + r.hi) / 2 });
        go('/thank-you/?ref=estimator');
      }).catch(function () {
        submit.disabled = false;
        submit.textContent = 'Send my project for review';
        var e = $('#estSubmitErr');
        if (e) e.textContent = 'Something went wrong sending that. Call or text (940) 555-0147 and we will pick it up from there.';
      });
    });

    show(0, true);
  })();

  /* Every in-app navigation goes through here. A host that owns routing
     (the single-file bundle, for one) sets HL_NAV and handles it instead. */
  function go(url) {
    if (typeof window.HL_NAV === 'function') window.HL_NAV(url);
    else location.href = url;
  }
  HL.go = go;

  /* ============================================================
     LEAD SUBMISSION — one path, ready for CRM / email / sheets
     ============================================================ */
  function sendLead(payload, photos) {
    var body = new FormData();
    var meta = Object.assign({}, payload, {
      source_page: location.pathname,
      page_title: document.title,
      submitted_at: new Date().toISOString(),
      user_agent: navigator.userAgent,
      attribution: HL.attribution()
    });
    body.append('payload', JSON.stringify(meta));
    (photos || []).forEach(function (f, i) { body.append('photo' + i, f, f.name); });
    try { localStorage.setItem('hl_last_lead', JSON.stringify(meta)); } catch (e) { }
    // No endpoint to post to — capture locally and report success.
    if (window.HL_DEMO) return Promise.resolve({ ok: true, id: 'demo-local' });
    return fetch('/api/lead', { method: 'POST', body: body }).then(function (r) {
      if (!r.ok) throw new Error('bad status');
      return r.json();
    });
  }
  HL.sendLead = sendLead;

  /* generic forms (quote page, neighbor program, contact) */
  $$('form[data-lead]').forEach(function (form) {
    var started = false;
    form.addEventListener('input', function () {
      if (started) return; started = true;
      HL.track('quote_form_start', { form: form.dataset.lead });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = $('button[type=submit]', form);
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      data.form = form.dataset.lead;
      if (btn) { btn.disabled = true; btn.dataset.t = btn.textContent; btn.textContent = 'Sending…'; }
      sendLead(data, []).then(function () {
        HL.track('quote_form_complete', { form: form.dataset.lead });
        go('/thank-you/?ref=' + encodeURIComponent(form.dataset.lead));
      }).catch(function () {
        if (btn) { btn.disabled = false; btn.textContent = btn.dataset.t; }
        var err = $('.form-err', form);
        if (err) err.textContent = 'That did not send. Please call or text (940) 555-0147.';
      });
    });
  });

  /* ============================================================
     MISC — year stamp, prefill from query, FAQ tracking
     ============================================================ */
  $$('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });
  [0, 120, 400, 900, 1800].forEach(function (d) { setTimeout(scheduler.kick, d); });
  window.addEventListener('load', scheduler.kick);

  (function prefill() {
    var q = new URLSearchParams(location.search);
    ['color', 'service', 'area', 'size'].forEach(function (k) {
      var v = q.get(k); if (!v) return;
      var f = $('[name="' + k + '"]');
      if (f) f.value = v;
      var note = $('#prefillNote');
      if (note && k === 'color') { note.textContent = 'Color requested: ' + v; note.classList.remove('hide'); }
    });
  })();

  $$('.faq details').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) HL.track('faq_open', { question: ($('summary', d) || {}).textContent });
    });
  });
})();
