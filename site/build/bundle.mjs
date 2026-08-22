/* ============================================================
   Bundles the built site into ONE portable .html file.
   Every page, the stylesheet and both scripts are inlined; a tiny
   router swaps pages into a same-origin srcdoc frame, so each page
   boots exactly as it does on the server — no refactoring, no CDN,
   no backend. Open the file from disk and the whole site works.
   ============================================================ */
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './data.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUB = join(__dirname, '..', 'public');
const OUT = join(__dirname, '..', 'dist', 'hardline-coatings.html');

/* JSON for embedding inside a <script> block */
const embed = (v) => JSON.stringify(v).replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');

async function walk(dir, out = []) {
  for (const name of await readdir(dir)) {
    const full = join(dir, name);
    if ((await stat(full)).isDirectory()) await walk(full, out);
    else if (name.endsWith('.html')) out.push(full);
  }
  return out;
}

const bodyOf = (html) => {
  const m = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  return (m ? m[1] : html)
    .replace(/<script src="\/assets\/js\/[^"]+"[^>]*><\/script>/g, '')   // inlined below instead
    .trim();
};
const titleOf = (html) => (html.match(/<title>([^<]*)<\/title>/i) || [, 'Hardline Coatings'])[1];

const files = await walk(PUB);
const pages = {};
for (const f of files) {
  const rel = '/' + relative(PUB, f).replace(/\\/g, '/');
  const route = rel === '/404.html' ? '/404' : rel.replace(/index\.html$/, '');
  const html = await readFile(f, 'utf8');
  pages[route] = { t: titleOf(html), b: bodyOf(html) };
}

const css = await readFile(join(PUB, 'assets', 'css', 'site.css'), 'utf8');
const floor = await readFile(join(PUB, 'assets', 'js', 'floor.js'), 'utf8');
const app = await readFile(join(PUB, 'assets', 'js', 'site.js'), 'utf8');

const FONTS = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap';

const shell = `<title>Hardline Coatings</title>
<meta name="description" content="Premium garage and concrete coatings built for North Texas — Aubrey, Providence Village and the 380 corridor.">
<style>
  html,body{margin:0;padding:0;height:100%;background:#0A0B0D;color:#F1EFEC;
    font-family:"Inter Tight",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  #stage{display:block;width:100%;height:100vh;height:100dvh;border:0;background:#0A0B0D}
  /* Shown only if the frame cannot boot, so the page is never a blank rectangle. */
  #fallback{display:none;padding:14vh 8vw;max-width:60ch;line-height:1.6}
  #fallback h1{font-family:"Barlow Condensed",Impact,sans-serif;font-size:2.6rem;text-transform:uppercase;margin:0 0 .6rem}
  #fallback a{color:#E2531C}
</style>

<iframe id="stage" title="Hardline Coatings Co. — garage floor coatings, Aubrey TX"
        sandbox="allow-scripts allow-same-origin allow-popups"></iframe>

<div id="fallback">
  <h1>Hardline Coatings</h1>
  <p>This demo runs the site inside a frame, and this browser has blocked it.
     The full source is on GitHub under <code>site/</code> — run <code>npm start</code> to view it locally.</p>
</div>

<script>
(function () {
  var PAGES = ${embed(pages)};
  var CSS   = ${embed(css)};
  var FLOOR = ${embed(floor)};
  var APP   = ${embed(app)};
  var FONTS = ${embed(FONTS)};

  var stage = document.getElementById('stage');
  var current = null;

  function normalise(href) {
    if (!href) return '/';
    var url = href.split('#')[0];
    var q = url.indexOf('?');
    var path = (q === -1 ? url : url.slice(0, q)) || '/';
    if (path.charAt(path.length - 1) !== '/' && path.indexOf('.') === -1) path += '/';
    return PAGES[path] ? path : (PAGES['/404'] ? '/404' : '/');
  }

  function documentFor(route) {
    var page = PAGES[route] || PAGES['/'];
    return '<!doctype html><html lang="en"><head><meta charset="utf-8">'
      + '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
      + '<title>' + page.t + '</title>'
      + '<link rel="preconnect" href="https://fonts.googleapis.com">'
      + '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
      + '<link rel="stylesheet" href="' + FONTS + '">'
      + '<style>' + CSS + '</style></head><body>'
      + page.b
      + '<scr' + 'ipt>window.HL_DEMO=true;<\\/scr' + 'ipt>'
      + '<scr' + 'ipt>' + FLOOR + '<\\/scr' + 'ipt>'
      + '<scr' + 'ipt>' + APP + '<\\/scr' + 'ipt>'
      + '<scr' + 'ipt>' + BRIDGE + '<\\/scr' + 'ipt>'
      + '</body></html>';
  }

  /* Runs inside each page: routes internal links back up to the shell. */
  var BRIDGE = [
    '(function(){',
    '  function up(href){ parent.postMessage({ hlNav: href }, "*"); }',
    '  window.HL_NAV = up;',
    '  document.addEventListener("click", function(e){',
    '    var a = e.target.closest && e.target.closest("a[href]");',
    '    if (!a) return;',
    '    var href = a.getAttribute("href");',
    '    if (!href || href.charAt(0) === "#") return;',
    '    if (/^(tel:|sms:|mailto:)/i.test(href)) return;',
    '    if (href.charAt(0) === "/") { e.preventDefault(); up(href); return; }',
    '    if (/^https?:/i.test(href)) a.target = "_blank";',
    '  });',
    '})();'
  ].join('\\n');

  function show(route, hash) {
    if (route === current && !hash) return;
    current = route;
    stage.srcdoc = documentFor(route);
    if (hash) {
      stage.addEventListener('load', function once() {
        stage.removeEventListener('load', once);
        try {
          var el = stage.contentDocument.getElementById(hash);
          if (el) el.scrollIntoView();
        } catch (e) {}
      });
    }
    try { history.replaceState(null, '', '#' + route); } catch (e) {}
  }

  window.addEventListener('message', function (e) {
    if (!e.data || !e.data.hlNav) return;
    var href = e.data.hlNav;
    var hash = href.indexOf('#') > -1 ? href.split('#')[1] : '';
    show(normalise(href), hash);
  });

  var start = (location.hash || '').replace('#', '');
  show(PAGES[start] ? start : '/');

  // If the frame never boots (blocked), show the plain-text fallback.
  setTimeout(function () {
    var ok = false;
    try { ok = !!(stage.contentDocument && stage.contentDocument.body && stage.contentDocument.body.children.length); } catch (e) { ok = true; }
    if (!ok) { stage.style.display = 'none'; document.getElementById('fallback').style.display = 'block'; }
  }, 2500);
})();
<\/script>`;

await writeFile(OUT, shell, { flag: 'w' }).catch(async () => {
  const { mkdir } = await import('node:fs/promises');
  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, shell);
});

const kb = (Buffer.byteLength(shell) / 1024).toFixed(0);
console.log(`✓ dist/hardline-coatings.html — ${Object.keys(pages).length} pages, ${kb} KB, no external files`);
