const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp'
};

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    const seed = {
      users: [
        { id: 'stu-1', role: 'student', username: 'STU2024891', password: 'student123', name: 'Rahul R. Sharma', studentId: 'STU2024891', email: 'rahul.sharma@college.edu', phone: '+91 98765 43210', city: 'Mumbai', language: 'en', avatar: '' },
        { id: 'adm-1', role: 'admin', username: 'admin', password: 'admin123', name: 'Transit Admin', depotCode: 'DEPOT-01', email: 'admin@ebuspass.gov.in', city: 'Mumbai', language: 'en' }
      ],
      sessions: {},
      applications: [],
      feedback: [],
      contacts: []
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2));
  }
}

function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}
function writeDb(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    ...extraHeaders
  });
  res.end(body);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); }
      catch (e) { reject(new Error('Invalid JSON body')); }
    });
    req.on('error', reject);
  });
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  return header.split(';').map(v => v.trim()).filter(Boolean).reduce((acc, part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return acc;
    acc[decodeURIComponent(part.slice(0, idx))] = decodeURIComponent(part.slice(idx + 1));
    return acc;
  }, {});
}

function getSession(req, db) {
  const cookies = parseCookies(req);
  const token = cookies.ebus_session;
  if (!token) return null;
  const session = db.sessions[token];
  if (!session) return null;
  if (session.expiresAt && Date.now() > session.expiresAt) {
    delete db.sessions[token];
    writeDb(db);
    return null;
  }
  const user = db.users.find(u => u.id === session.userId);
  if (!user) return null;
  return { token, session, user };
}

function publicUser(user) {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
}

function setSessionCookie(token) {
  return `ebus_session=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}`;
}
function clearSessionCookie() {
  return 'ebus_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0';
}

function requireAuth(req, res, db) {
  const auth = getSession(req, db);
  if (!auth) {
    sendJson(res, 401, { error: 'Not authenticated' });
    return null;
  }
  return auth;
}

async function handleApi(req, res, url) {
  const db = readDb();
  const method = req.method.toUpperCase();

  if (url.pathname === '/api/health' && method === 'GET') {
    return sendJson(res, 200, { ok: true, time: new Date().toISOString() });
  }

  if (url.pathname === '/api/login' && method === 'POST') {
    const body = await parseBody(req).catch(e => ({ __error: e.message }));
    if (body.__error) return sendJson(res, 400, { error: body.__error });
    const { role, username, password } = body;
    if (!role || !username || !password) return sendJson(res, 400, { error: 'role, username and password are required' });
    const user = db.users.find(u => u.role === role && u.username.toLowerCase() === String(username).toLowerCase() && u.password === String(password));
    if (!user) return sendJson(res, 401, { error: 'Invalid credentials' });
    const token = crypto.randomBytes(24).toString('hex');
    db.sessions[token] = { userId: user.id, createdAt: Date.now(), expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000 };
    writeDb(db);
    return sendJson(res, 200, { ok: true, user: publicUser(user) }, { 'Set-Cookie': setSessionCookie(token) });
  }

  if (url.pathname === '/api/logout' && method === 'POST') {
    const cookies = parseCookies(req);
    const token = cookies.ebus_session;
    if (token && db.sessions[token]) {
      delete db.sessions[token];
      writeDb(db);
    }
    return sendJson(res, 200, { ok: true }, { 'Set-Cookie': clearSessionCookie() });
  }

  if (url.pathname === '/api/me' && method === 'GET') {
    const auth = getSession(req, db);
    return sendJson(res, 200, { authenticated: !!auth, user: auth ? publicUser(auth.user) : null });
  }

  if (url.pathname === '/api/profile' && method === 'GET') {
    const auth = requireAuth(req, res, db);
    if (!auth) return;
    return sendJson(res, 200, { user: publicUser(auth.user) });
  }

  if (url.pathname === '/api/profile' && method === 'POST') {
    const auth = requireAuth(req, res, db);
    if (!auth) return;
    const body = await parseBody(req).catch(e => ({ __error: e.message }));
    if (body.__error) return sendJson(res, 400, { error: body.__error });
    const allowed = ['name', 'phone', 'email', 'city', 'language', 'avatar', 'studentId', 'depotCode'];
    for (const k of allowed) {
      if (typeof body[k] === 'string' && body[k].trim()) auth.user[k] = body[k].trim();
    }
    writeDb(db);
    return sendJson(res, 200, { ok: true, user: publicUser(auth.user) });
  }

  if (url.pathname === '/api/language' && method === 'GET') {
    const auth = getSession(req, db);
    return sendJson(res, 200, { language: auth?.user?.language || 'en' });
  }

  if (url.pathname === '/api/language' && method === 'POST') {
    const body = await parseBody(req).catch(e => ({ __error: e.message }));
    if (body.__error) return sendJson(res, 400, { error: body.__error });
    const { language } = body;
    const allowed = ['en', 'hi', 'mr', 'ta', 'te', 'kn', 'bn'];
    if (!allowed.includes(language)) return sendJson(res, 400, { error: 'Unsupported language' });
    const auth = getSession(req, db);
    if (auth) {
      auth.user.language = language;
      writeDb(db);
    }
    return sendJson(res, 200, { ok: true, language, persisted: !!auth });
  }

  if (url.pathname === '/api/applications' && method === 'GET') {
    const auth = requireAuth(req, res, db);
    if (!auth) return;
    const items = db.applications.filter(a => a.userId === auth.user.id).sort((a,b) => b.createdAt - a.createdAt);
    return sendJson(res, 200, { items });
  }

  if (url.pathname === '/api/applications' && method === 'POST') {
    const auth = getSession(req, db); // allow guest apply too? better allow but attach user if present
    const body = await parseBody(req).catch(e => ({ __error: e.message }));
    if (body.__error) return sendJson(res, 400, { error: body.__error });
    const required = ['fullName', 'phone', 'aadhaar', 'fromStop', 'toStop', 'passName', 'amount'];
    for (const k of required) {
      if (!body[k] || String(body[k]).trim() === '') return sendJson(res, 400, { error: `Missing field: ${k}` });
    }
    const app = {
      id: 'APP-' + Date.now().toString(36).toUpperCase(),
      userId: auth?.user?.id || null,
      fullName: String(body.fullName).trim(),
      phone: String(body.phone).trim(),
      aadhaar: String(body.aadhaar).trim(),
      fromStop: String(body.fromStop).trim(),
      toStop: String(body.toStop).trim(),
      passName: String(body.passName).trim(),
      amount: Number(body.amount) || 0,
      status: 'submitted',
      createdAt: Date.now()
    };
    db.applications.push(app);
    writeDb(db);
    return sendJson(res, 201, { ok: true, application: app });
  }

  if (url.pathname === '/api/feedback' && method === 'POST') {
    const body = await parseBody(req).catch(e => ({ __error: e.message }));
    if (body.__error) return sendJson(res, 400, { error: body.__error });
    const message = String(body.message || '').trim();
    if (!message) return sendJson(res, 400, { error: 'Message is required' });
    const auth = getSession(req, db);
    const entry = {
      id: 'FB-' + Date.now().toString(36).toUpperCase(),
      userId: auth?.user?.id || null,
      name: String(body.name || auth?.user?.name || '').trim(),
      topic: String(body.topic || 'General feedback').trim(),
      message,
      createdAt: Date.now()
    };
    db.feedback.push(entry);
    writeDb(db);
    return sendJson(res, 201, { ok: true, feedback: entry });
  }

  if (url.pathname === '/api/contact' && method === 'POST') {
    const body = await parseBody(req).catch(e => ({ __error: e.message }));
    if (body.__error) return sendJson(res, 400, { error: body.__error });
    const message = String(body.message || '').trim();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    if (!name || !message) return sendJson(res, 400, { error: 'Name and message are required' });
    const entry = { id: 'CT-' + Date.now().toString(36).toUpperCase(), name, email, message, createdAt: Date.now() };
    db.contacts.push(entry);
    writeDb(db);
    return sendJson(res, 201, { ok: true, contact: entry });
  }

  return sendJson(res, 404, { error: 'Not found' });
}

function serveStatic(req, res, url) {
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === '/') pathname = '/index.html';
  // prevent path traversal
  const safePath = path.normalize(pathname).replace(/^([.][.][/\\])+/, '');
  const filePath = path.join(ROOT, safePath);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403); res.end('Forbidden'); return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // SPA-ish fallback for unknown top-level paths? No, keep simple.
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  try {
    if (url.pathname.startsWith('/api/')) {
      await handleApi(req, res, url);
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Method not allowed');
      return;
    }
    serveStatic(req, res, url);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) sendJson(res, 500, { error: 'Internal server error' });
  }
});

ensureDb();
server.listen(PORT, () => {
  console.log(`E-Bus Pass server running at http://localhost:${PORT}`);
  console.log('Demo logins: student STU2024891 / student123 | admin admin / admin123');
});
