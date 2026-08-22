/* ============================================================
   Hardline Coatings — local dev / demo server
   Static files + a deliberately small lead endpoint.
   Production swaps /api/lead for the real CRM / email / Sheets hook.
   ============================================================ */
import { createServer } from 'node:http';
import { readFile, appendFile, mkdir } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { join, extname, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, 'public');
const PORT = Number(process.env.PORT || 4321);
const LEADS = join(__dirname, 'leads.ndjson');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff2': 'font/woff2'
};

function resolve(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0]);
  p = normalize(p).replace(/^(\.\.[/\\])+/, '');
  let file = join(ROOT, p);
  if (!file.startsWith(ROOT)) return null;
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file) && !extname(file)) {
    const alt = join(ROOT, p, 'index.html');
    if (existsSync(alt)) file = alt;
  }
  return existsSync(file) && statSync(file).isFile() ? file : null;
}

/* Extremely small multipart reader — enough to log field + photo count. */
function parseMultipart(buf, boundary) {
  const out = { fields: {}, files: [] };
  const parts = buf.toString('latin1').split('--' + boundary);
  for (const part of parts) {
    const idx = part.indexOf('\r\n\r\n');
    if (idx === -1) continue;
    const head = part.slice(0, idx);
    const name = /name="([^"]+)"/.exec(head);
    if (!name) continue;
    const filename = /filename="([^"]*)"/.exec(head);
    const body = part.slice(idx + 4).replace(/\r\n$/, '');
    if (filename && filename[1]) out.files.push({ field: name[1], filename: filename[1], bytes: Buffer.byteLength(body, 'latin1') });
    else out.fields[name[1]] = Buffer.from(body, 'latin1').toString('utf8');
  }
  return out;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  /* ---- lead capture ---- */
  if (url.pathname === '/api/lead' && req.method === 'POST') {
    const chunks = [];
    let size = 0;
    req.on('data', c => {
      size += c.length;
      if (size > 60 * 1024 * 1024) { req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', async () => {
      try {
        const buf = Buffer.concat(chunks);
        const ct = req.headers['content-type'] || '';
        let payload = {}, files = [];
        if (ct.includes('multipart/form-data')) {
          const b = /boundary=(?:"([^"]+)"|([^;]+))/.exec(ct);
          const parsed = parseMultipart(buf, (b && (b[1] || b[2]) || '').trim());
          files = parsed.files;
          try { payload = JSON.parse(parsed.fields.payload || '{}'); } catch { payload = parsed.fields; }
        } else {
          try { payload = JSON.parse(buf.toString('utf8')); } catch { payload = {}; }
        }

        const lead = {
          received_at: new Date().toISOString(),
          ip: req.socket.remoteAddress,
          photos: files.map(f => ({ name: f.filename, bytes: f.bytes })),
          ...payload
        };
        await appendFile(LEADS, JSON.stringify(lead) + '\n');

        /* ---- integration points (stubbed for the demo) ----------------
           await sendEmail(lead)                 // transactional email
           await crm.createLead(lead)            // HubSpot / Jobber / GoHighLevel
           await sheets.append(lead)             // Google Sheets
           await twilio.messages.create({ ... }) // SMS notification to the owner
           Photos would be streamed to object storage rather than counted.
        ---------------------------------------------------------------- */

        console.log(`  ▸ LEAD  ${lead.form || 'form'} · ${lead.name || '—'} · ${lead.zip || '—'} · ${lead.photos.length} photo(s)` +
          (lead.estimate_low ? ` · $${lead.estimate_low}–$${lead.estimate_high}` : ''));

        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ ok: true, id: 'demo-' + Date.now() }));
      } catch (e) {
        res.writeHead(500, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ ok: false }));
      }
    });
    return;
  }

  /* ---- read captured leads back (demo convenience) ---- */
  if (url.pathname === '/api/leads' && req.method === 'GET') {
    let body = '';
    try { body = await readFile(LEADS, 'utf8'); } catch { }
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify(body.trim().split('\n').filter(Boolean).map(l => JSON.parse(l))));
    return;
  }

  /* ---- static ---- */
  const file = resolve(url.pathname);
  if (!file) {
    const nf = join(ROOT, '404.html');
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(existsSync(nf) ? await readFile(nf) : 'Not found');
    return;
  }
  const ext = extname(file);
  const headers = { 'content-type': MIME[ext] || 'application/octet-stream' };
  headers['cache-control'] = ext === '.html' ? 'no-cache' : 'public, max-age=3600';
  res.writeHead(200, headers);
  res.end(await readFile(file));
});

server.listen(PORT, () => {
  console.log(`\n  HARDLINE COATINGS — demo server`);
  console.log(`  ▸ http://localhost:${PORT}`);
  console.log(`  ▸ leads land in ${LEADS} and print here\n`);
});
