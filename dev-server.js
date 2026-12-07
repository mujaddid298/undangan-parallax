const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3300;
const ALLOWED_WRITE = new Set(['index.html', 'style.css', 'script.js']);
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg'
};

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store, no-cache, must-revalidate'
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (req.method === 'OPTIONS') {
    res.writeHead(204, CORS);
    res.end();
    return;
  }

  if (req.method === 'GET' && urlPath === '/__dev_ping') {
    res.writeHead(200, { ...CORS, 'Content-Type': 'application/json' });
    res.end('{"ok":true}');
    return;
  }

  if (req.method === 'GET' && urlPath === '/__dev_assets') {
    try {
      const files = fs.readdirSync(path.join(ROOT, 'assets'))
        .filter(f => /\.(webp|png|jpe?g|svg|gif)$/i.test(f))
        .sort((a, b) => a.localeCompare(b));
      res.writeHead(200, { ...CORS, 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, assets: files }));
    } catch (err) {
      res.writeHead(500, { ...CORS, 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: err.message }));
    }
    return;
  }

  if (req.method === 'POST' && urlPath === '/__dev_save') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 2 * 1024 * 1024) req.destroy();
    });
    req.on('end', () => {
      try {
        const { files } = JSON.parse(body || '{}');
        if (!files || typeof files !== 'object') throw new Error('Invalid payload');
        const saved = [];
        for (const [name, content] of Object.entries(files)) {
          if (!ALLOWED_WRITE.has(name) || typeof content !== 'string') continue;
          fs.writeFileSync(path.join(ROOT, name), content, 'utf8');
          saved.push(name);
        }
        res.writeHead(200, { ...CORS, 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, saved }));
      } catch (err) {
        res.writeHead(400, { ...CORS, 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const full = path.resolve(ROOT, rel);
  if (!full.startsWith(ROOT + path.sep) && full !== ROOT) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  fs.readFile(full, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(full).toLowerCase();
    res.writeHead(200, { ...CORS, 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

const OPEN_BROWSER = process.argv.includes('--open');
const DEV_URL = `http://127.0.0.1:${PORT}/?dev=1`;

function openBrowser(url) {
  if (process.platform === 'win32') {
    const child = spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' });
    child.unref();
  }
}

server.on('error', err => {
  if (err && err.code === 'EADDRINUSE') {
    http.get(`http://127.0.0.1:${PORT}/__dev_ping`, res => {
      res.resume();
      if (res.statusCode === 200) {
        console.log(`Dev server sudah aktif di ${DEV_URL}`);
        if (OPEN_BROWSER) openBrowser(DEV_URL);
        process.exit(0);
      } else {
        console.error(`Port ${PORT} sudah dipakai aplikasi lain.`);
        process.exit(1);
      }
    }).on('error', () => {
      console.error(`Port ${PORT} sudah dipakai aplikasi lain.`);
      process.exit(1);
    });
    return;
  }
  console.error('Gagal menjalankan dev server:', err.message);
  process.exit(1);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Dev server aktif di ${DEV_URL}`);
  console.log('Biarkan jendela ini terbuka selama mengedit. Tekan Ctrl+C untuk berhenti.');
  if (OPEN_BROWSER) openBrowser(DEV_URL);
});
