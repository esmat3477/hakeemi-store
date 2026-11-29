'use strict';
/* Hakeemi General Store — zero-dependency Node.js server */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const core = require('./public/core.js');

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const PUBLIC_DIR = path.join(__dirname, 'public');
const IMG_DIR = path.join(DATA_DIR, 'images');
const SESSION_DAYS = 30;
const VERSION = require('./package.json').version;
const SETUP_CODE = process.env.SETUP_CODE || '';

fs.mkdirSync(IMG_DIR, { recursive: true });

// ---------- storage ----------
function loadDb() {
  try {
    const raw = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    const d = Object.assign(core.emptyDb(), raw);
    d.settings = Object.assign(core.emptyDb().settings, raw.settings || {});
    return d;
  } catch (e) {
    if (e.code === 'ENOENT') return core.emptyDb();
    const bad = DB_FILE + '.corrupt-' + Date.now();
    try { fs.renameSync(DB_FILE, bad); } catch (_) { /* ignore */ }
    console.error('Could not read database; moved it to', bad, '-', e.message);
    return core.emptyDb();
  }
}
let db = loadDb();

function saveDb() {
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, DB_FILE);
}

// ---------- auth ----------
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');

function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  return { salt, hash: crypto.scryptSync(pw, salt, 64).toString('hex') };
}
function checkPassword(pw, auth) {
  auth = auth || db.auth;
  if (!auth) return false;
  const h = crypto.scryptSync(pw, auth.salt, 64);
  const ref = Buffer.from(auth.hash, 'hex');
  return ref.length === h.length && crypto.timingSafeEqual(h, ref);
}
function getToken(req, name) {
  const m = new RegExp('(?:^|;\\s*)' + (name || 'sid') + '=([a-f0-9]{64})').exec(req.headers.cookie || '');
  return m ? m[1] : null;
}
function isAuthed(req) {
  const t = getToken(req, 'sid');
  const exp = t && db.sessions && db.sessions[sha(t)];
  return !!exp && exp > Date.now();
}
function getCustomer(req) {
  const t = getToken(req, 'csid');
  const s = t && db.csessions && db.csessions[sha(t)];
  if (!s || s.exp < Date.now()) return null;
  return db.customers.find((c) => c.id === s.cid) || null;
}
function cookie(req, name, value, maxAge) {
  return `${name}=${value}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${isSecure(req) ? '; Secure' : ''}`;
}
function startCustomerSession(req, res, cid) {
  const token = crypto.randomBytes(32).toString('hex');
  const now = Date.now();
  const all = {};
  for (const [k, v] of Object.entries(db.csessions || {})) if (v && v.exp > now) all[k] = v;
  all[sha(token)] = { cid, exp: now + 90 * 864e5 };
  db.csessions = all;
  saveDb();
  res.setHeader('Set-Cookie', cookie(req, 'csid', token, 90 * 86400));
}
function isSecure(req) {
  return req.socket.encrypted || String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https';
}
function startSession(req, res) {
  const token = crypto.randomBytes(32).toString('hex');
  const now = Date.now();
  const sessions = {};
  for (const [k, v] of Object.entries(db.sessions || {})) if (v > now) sessions[k] = v;
  sessions[sha(token)] = now + SESSION_DAYS * 864e5;
  db.sessions = sessions;
  saveDb();
  res.setHeader('Set-Cookie', cookie(req, 'sid', token, SESSION_DAYS * 86400));
}
function endSession(req, res) {
  const t = getToken(req, 'sid');
  if (t && db.sessions) { delete db.sessions[sha(t)]; saveDb(); }
  res.setHeader('Set-Cookie', 'sid=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');
}

// simple brute-force protection for the login form
const fails = new Map();
function clientIp(req) {
  return String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '?';
}
function tooMany(ip) {
  const f = fails.get(ip);
  if (!f) return false;
  if (Date.now() - f.first > 15 * 60e3) { fails.delete(ip); return false; }
  return f.count >= 10;
}
function recordFail(ip) {
  const f = fails.get(ip);
  if (!f || Date.now() - f.first > 15 * 60e3) fails.set(ip, { first: Date.now(), count: 1 });
  else f.count++;
}

// ---------- product pictures ----------
function saveImage(productId, dataUrl) {
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ''));
  if (!m) throw httpErr(400, 'err_image');
  const buf = Buffer.from(m[2], 'base64');
  if (!buf.length || buf.length > 3e6) throw httpErr(400, 'err_image');
  removeImage(productId);
  const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
  fs.writeFileSync(path.join(IMG_DIR, productId + '.' + ext), buf);
  return '/img/' + productId + '.' + ext + '?v=' + Date.now().toString(36);
}
function removeImage(productId) {
  for (const ext of ['jpg', 'png', 'webp']) {
    try { fs.unlinkSync(path.join(IMG_DIR, productId + '.' + ext)); } catch (_) { /* none */ }
  }
}
function imageAsDataUrl(url) {
  const m = /^\/img\/([\w-]+\.(jpg|png|webp))/.exec(url || '');
  if (!m) return null;
  try {
    const mime = m[2] === 'jpg' ? 'jpeg' : m[2];
    return 'data:image/' + mime + ';base64,' + fs.readFileSync(path.join(IMG_DIR, m[1])).toString('base64');
  } catch (_) { return null; }
}
function serveImage(req, res, pathname) {
  const m = /^\/img\/([\w-]+)\.(jpg|png|webp)$/.exec(pathname);
  if (!m) return sendJson(res, 404, { error: 'not_found' });
  fs.readFile(path.join(IMG_DIR, m[1] + '.' + m[2]), (err, buf) => {
    if (err) return sendJson(res, 404, { error: 'not_found' });
    res.writeHead(200, { 'Content-Type': 'image/' + (m[2] === 'jpg' ? 'jpeg' : m[2]), 'Cache-Control': 'public, max-age=86400' });
    res.end(buf);
  });
}

// ---------- http helpers ----------
function httpErr(status, code) {
  const e = new Error(code);
  e.status = status;
  return e;
}
function sendJson(res, status, obj) {
  const buf = Buffer.from(JSON.stringify(obj));
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Length': buf.length });
  res.end(buf);
}
function readBody(req, limit) {
  limit = limit || 20 * 1024 * 1024;
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) { reject(httpErr(413, 'too_large')); req.destroy(); }
      else chunks.push(c);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
      catch (_) { reject(httpErr(400, 'bad_json')); }
    });
    req.on('error', reject);
  });
}
function securityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
}

// ---------- static files ----------
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json'
};
function serveStatic(req, res, pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname); } catch (_) { return sendJson(res, 400, { error: 'bad_request' }); }
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR + path.sep)) return sendJson(res, 403, { error: 'forbidden' });
  fs.readFile(file, (err, buf) => {
    if (err) {
      if (path.extname(rel)) return sendJson(res, 404, { error: 'not_found' });
      return serveStatic(req, res, '/'); // unknown route -> app shell
    }
    const ext = path.extname(file);
    res.writeHead(200, {
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
    });
    res.end(req.method === 'HEAD' ? undefined : buf);
  });
}

// ---------- API ----------
async function handleApi(req, res, url) {
  const p = url.pathname, m = req.method;
  const mutating = m !== 'GET' && m !== 'HEAD';
  // JSON-only writes: browsers cannot send these cross-site without CORS approval (CSRF protection)
  if (mutating && !/^application\/json/i.test(req.headers['content-type'] || '')) throw httpErr(415, 'json_required');
  const body = mutating ? await readBody(req, p === '/api/restore' ? 80 * 1024 * 1024 : undefined) : {};

  if (p === '/api/status' && m === 'GET') {
    const owner = isAuthed(req);
    const c = getCustomer(req);
    return sendJson(res, 200, {
      setup: !!db.auth, owner, storeName: db.settings.storeName, version: VERSION, setupCode: !db.auth && !!SETUP_CODE,
      customer: c ? { id: c.id, name: c.name, phone: c.phone } : null,
      newOrders: owner ? db.orders.filter((o) => o.status === 'new').length : undefined
    });
  }
  if (p === '/api/shop' && m === 'GET') return sendJson(res, 200, core.shopData(db));

  // ----- customers -----
  if (p === '/api/c/signup' && m === 'POST') {
    const sip = 'signup:' + clientIp(req);
    if (tooMany(sip)) throw httpErr(429, 'err_too_many');
    recordFail(sip); // counts sign-ups: at most 10 per 15 minutes from one address
    const pw = String(body.password || '');
    if (pw.length < 4) throw httpErr(400, 'err_pin_short');
    const c = core.ops.addCustomer(db, body);
    c.auth = hashPassword(pw);
    startCustomerSession(req, res, c.id);
    return sendJson(res, 200, { customer: { id: c.id, name: c.name, phone: c.phone } });
  }
  if (p === '/api/c/login' && m === 'POST') {
    const ip = clientIp(req);
    if (tooMany(ip)) throw httpErr(429, 'err_too_many');
    const phone = core.normPhone(body.phone);
    const c = phone && db.customers.find((x) => x.phone === phone);
    if (!c || !c.auth || !checkPassword(String(body.password || ''), c.auth)) { recordFail(ip); throw httpErr(401, 'err_wrong_login'); }
    fails.delete(ip);
    startCustomerSession(req, res, c.id);
    return sendJson(res, 200, { customer: { id: c.id, name: c.name, phone: c.phone } });
  }
  if (p.startsWith('/api/c/')) {
    const c = getCustomer(req);
    if (!c) throw httpErr(401, 'unauthorized');
    if (p === '/api/c/logout' && m === 'POST') {
      const t = getToken(req, 'csid');
      if (t && db.csessions) { delete db.csessions[sha(t)]; saveDb(); }
      res.setHeader('Set-Cookie', cookie(req, 'csid', '', 0));
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/c/orders' && m === 'GET') return sendJson(res, 200, { orders: core.customerOrders(db, c.id) });
    if (p === '/api/c/orders' && m === 'POST') {
      const order = core.ops.placeOrder(db, c, body);
      saveDb();
      return sendJson(res, 200, { order, orders: core.customerOrders(db, c.id), shop: core.shopData(db) });
    }
    const cm = /^\/api\/c\/orders\/([\w-]{1,64})\/cancel$/.exec(p);
    if (cm && m === 'POST') {
      core.ops.customerCancel(db, c.id, cm[1]);
      saveDb();
      return sendJson(res, 200, { orders: core.customerOrders(db, c.id), shop: core.shopData(db) });
    }
    throw httpErr(404, 'err_not_found');
  }
  if (p === '/api/setup' && m === 'POST') {
    if (db.auth) throw httpErr(409, 'already_setup');
    if (SETUP_CODE && String(body.setupCode || '') !== SETUP_CODE) throw httpErr(403, 'err_setup_code');
    const pw = String(body.password || '');
    if (pw.length < 6) throw httpErr(400, 'err_password_short');
    db.auth = hashPassword(pw);
    const name = String(body.storeName || '').trim().slice(0, 80);
    if (name) db.settings.storeName = name;
    startSession(req, res);
    return sendJson(res, 200, { ok: true });
  }
  if (p === '/api/login' && m === 'POST') {
    const ip = clientIp(req);
    if (tooMany(ip)) throw httpErr(429, 'err_too_many');
    if (!checkPassword(String(body.password || ''))) { recordFail(ip); throw httpErr(401, 'err_wrong_password'); }
    fails.delete(ip);
    startSession(req, res);
    return sendJson(res, 200, { ok: true });
  }

  if (!isAuthed(req)) throw httpErr(401, 'unauthorized');

  if (p === '/api/logout' && m === 'POST') {
    endSession(req, res);
    return sendJson(res, 200, { ok: true });
  }
  if (p === '/api/password' && m === 'POST') {
    if (!checkPassword(String(body.current || ''))) throw httpErr(400, 'err_wrong_password');
    const next = String(body.next || '');
    if (next.length < 6) throw httpErr(400, 'err_password_short');
    db.auth = hashPassword(next);
    db.sessions = {}; // sign out every other device
    startSession(req, res);
    return sendJson(res, 200, { ok: true });
  }
  if (p === '/api/backup' && m === 'GET') {
    const images = {};
    for (const pr of db.products) { const d = imageAsDataUrl(pr.image); if (d) images[pr.id] = d; }
    db.lastBackupAt = new Date().toISOString();
    saveDb();
    return sendJson(res, 200, Object.assign(core.exportData(db), { images }));
  }
  if (p === '/api/restore' && m === 'POST') {
    // keep a copy of the current data before replacing it
    fs.writeFileSync(path.join(DATA_DIR, 'before-restore-' + Date.now() + '.json'), JSON.stringify(core.exportData(db)));
    core.restore(db, body);
    const images = body.images && typeof body.images === 'object' ? body.images : {};
    for (const pr of db.products) {
      const src = images[pr.id] || (String(pr.image).startsWith('data:') ? pr.image : null);
      if (src) { try { pr.image = saveImage(pr.id, src); } catch (_) { pr.image = ''; } }
    }
    saveDb();
    return sendJson(res, 200, { data: core.publicData(db) });
  }

  // product pictures arrive with the product form
  const isProductWrite = (m === 'POST' && p === '/api/products') || (m === 'PUT' && /^\/api\/products\/[\w-]+$/.test(p));
  const imageData = isProductWrite ? body.imageData : null;
  const dropImage = isProductWrite && (body.removeImage === true || body.removeImage === 'true');
  if (isProductWrite) { delete body.imageData; delete body.removeImage; }
  if (imageData && !/^data:image\/(jpeg|png|webp);base64,/.test(String(imageData))) throw httpErr(400, 'err_image');
  if (imageData && String(imageData).length > 4.2e6) throw httpErr(400, 'err_image');
  const delProduct = m === 'DELETE' && /^\/api\/products\/([\w-]+)$/.exec(p);

  const out = core.route(db, m, p, body);
  if (!out) throw httpErr(404, 'err_not_found');
  if (isProductWrite) {
    const id = m === 'POST' ? db.products[db.products.length - 1].id : p.split('/').pop();
    const prod = db.products.find((x) => x.id === id);
    if (prod && imageData) prod.image = saveImage(id, imageData);
    else if (prod && dropImage) { removeImage(id); prod.image = ''; }
    out.body = { data: core.publicData(db) };
  }
  if (delProduct) removeImage(delProduct[1]);
  if (out.changed) saveDb();
  return sendJson(res, out.status || 200, out.body);
}

const server = http.createServer(async (req, res) => {
  securityHeaders(res);
  let url;
  try { url = new URL(req.url, 'http://localhost'); } catch (_) { return sendJson(res, 400, { error: 'bad_request' }); }
  try {
    if (url.pathname === '/healthz') return sendJson(res, 200, { ok: true, version: VERSION });
    if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
    if (url.pathname.startsWith('/img/')) return serveImage(req, res, url.pathname);
    if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { error: 'method_not_allowed' });
    return serveStatic(req, res, url.pathname);
  } catch (e) {
    const status = e.status || 500;
    if (status >= 500) console.error(e);
    if (!res.headersSent) sendJson(res, status, { error: status >= 500 ? 'server_error' : e.message, params: e.params });
  }
});

server.listen(PORT, () => console.log(`Hakeemi General Store running on port ${PORT} (data: ${DB_FILE})`));
