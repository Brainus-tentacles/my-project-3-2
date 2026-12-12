const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const STATE_FILE = path.join(DATA_DIR, 'family-state.json');
const MEDIA_DIR = path.join(DATA_DIR, 'partner-media');
const MAX_MEDIA_BYTES = 250 * 1024 * 1024; // 250 MB per file

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.m4v': 'video/mp4',
  '.ogg': 'video/ogg',
  '.ico': 'image/x-icon',
};

/** @type {Set<http.ServerResponse>} */
const sseClients = new Set();

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function ensureMediaDir() {
  ensureDataDir();
  if (!fs.existsSync(MEDIA_DIR)) {
    fs.mkdirSync(MEDIA_DIR, { recursive: true });
  }
}

function sanitizeMediaId(raw) {
  const s = String(raw || '').trim();
  if (!/^[a-zA-Z0-9_-]{4,80}$/.test(s)) return null;
  return s;
}

function readStoredState() {
  try {
    if (!fs.existsSync(STATE_FILE)) return null;
    const raw = fs.readFileSync(STATE_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read state file:', err.message);
    return null;
  }
}

function writeStoredState(stateObj) {
  ensureDataDir();
  const tmpFile = `${STATE_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(stateObj, null, 2), 'utf8');
  fs.renameSync(tmpFile, STATE_FILE);
}

function getLanUrls() {
  const interfaces = os.networkInterfaces();
  const urls = [];
  for (const [name, entries] of Object.entries(interfaces)) {
    if (!entries) continue;
    for (const entry of entries) {
      if (entry.family === 'IPv4' && !entry.internal) {
        urls.push({
          interface: name,
          address: entry.address,
          url: `http://${entry.address}:${PORT}`,
        });
      }
    }
  }
  return urls;
}

function broadcastUpdate(updatedAt, clientId) {
  const payload = `event: state-updated\ndata: ${JSON.stringify({ updatedAt, clientId })}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(payload);
    } catch {
      sseClients.delete(res);
    }
  }
}

function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > 5 * 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function serveStatic(req, res, pathname) {
  const safePath = pathname === '/' ? '/index.html' : pathname;
  const resolved = path.normalize(path.join(ROOT_DIR, safePath));
  if (!resolved.startsWith(ROOT_DIR) || resolved.includes(`${path.sep}data${path.sep}`) || path.basename(resolved) === 'server.js') {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(resolved, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=60',
    });
    fs.createReadStream(resolved).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const { pathname } = url;

  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, {
      ok: true,
      mode: 'lan-server',
      port: PORT,
      connectedDevices: sseClients.size,
      lanUrls: getLanUrls(),
      localUrl: `http://localhost:${PORT}`,
      hostname: os.hostname(),
    });
  }

  if (pathname === '/api/state' && req.method === 'GET') {
    const state = readStoredState();
    return sendJson(res, 200, { exists: Boolean(state), state });
  }

  if (pathname === '/api/state' && req.method === 'PUT') {
    try {
      const payload = await parseBody(req);
      if (!payload || typeof payload !== 'object' || !payload.state) {
        return sendJson(res, 400, { error: 'Expected { state, clientId }' });
      }
      const nextState = payload.state;
      nextState.updatedAt = new Date().toISOString();
      writeStoredState(nextState);
      broadcastUpdate(nextState.updatedAt, payload.clientId || null);
      return sendJson(res, 200, { ok: true, updatedAt: nextState.updatedAt });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === '/api/events' && req.method === 'GET') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });
    res.write(`event: connected\ndata: ${JSON.stringify({ connectedDevices: sseClients.size + 1 })}\n\n`);
    sseClients.add(res);
    broadcastUpdate(null, 'presence');

    const heartbeat = setInterval(() => {
      try {
        res.write(': heartbeat\n\n');
      } catch {
        clearInterval(heartbeat);
        sseClients.delete(res);
      }
    }, 25000);

    req.on('close', () => {
      clearInterval(heartbeat);
      sseClients.delete(res);
    });
    return;
  }

  serveStatic(req, res, pathname);
});

server.listen(PORT, HOST, () => {
  const lanUrls = getLanUrls();
  console.log('\nHearthScale — Local Network Family Scale Server');
  console.log('───────────────────────────────────────────────');
  console.log(`Local:   http://localhost:${PORT}`);
  if (lanUrls.length > 0) {
    for (const item of lanUrls) {
      console.log(`Network: ${item.url}  (${item.interface})`);
    }
  } else {
    console.log('Network: No external IPv4 interface detected.');
  }
  console.log(`Data:    ${STATE_FILE}`);
  console.log('───────────────────────────────────────────────\n');
});
