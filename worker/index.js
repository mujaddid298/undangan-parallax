// Worker API ucapan & kehadiran. Aset statis tetap dilayani oleh binding ASSETS.
const HADIR_OPSI = ['Hadir', 'Tidak hadir', 'Masih ragu'];
const MAX_NAMA = 60;
const MAX_TEKS = 500;
const LIMIT_LIST = 200;

let tabelSiap = false;
const siapkanTabel = async db => {
  if (tabelSiap) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS ucapan (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nama TEXT NOT NULL,
      hadir TEXT NOT NULL,
      teks TEXT NOT NULL,
      waktu INTEGER NOT NULL,
      ip_hash TEXT
    )`),
    db.prepare('CREATE INDEX IF NOT EXISTS idx_ucapan_waktu ON ucapan (waktu DESC)'),
  ]);
  tabelSiap = true;
};

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const bersihkan = (v, max) =>
  String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);

const hashIp = async ip => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`ucapan:${ip}`));
  return [...new Uint8Array(buf)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
};

const ambilDaftar = async db => {
  const { results } = await db
    .prepare('SELECT nama, hadir, teks, waktu FROM ucapan ORDER BY waktu DESC, id DESC LIMIT ?')
    .bind(LIMIT_LIST)
    .all();
  return json({ items: results });
};

const kirimUcapan = async (request, db) => {
  const type = request.headers.get('content-type') || '';
  if (!type.includes('application/json')) return json({ error: 'Format tidak didukung.' }, 415);

  let body;
  try { body = await request.json(); } catch { return json({ error: 'Data tidak valid.' }, 400); }

  // Honeypot anti-bot: field tersembunyi harus kosong.
  if (body && body.website) return json({ ok: true });

  const nama = bersihkan(body?.nama, MAX_NAMA);
  const teks = bersihkan(body?.teks, MAX_TEKS);
  const hadir = HADIR_OPSI.includes(body?.hadir) ? body.hadir : HADIR_OPSI[0];
  if (!nama || !teks) return json({ error: 'Mohon isi nama dan ucapan terlebih dahulu.' }, 400);

  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const ipHash = await hashIp(ip);
  const waktu = Date.now();

  // Batas sederhana: maksimal 5 ucapan per IP per 10 menit.
  const { n } = await db
    .prepare('SELECT COUNT(*) AS n FROM ucapan WHERE ip_hash = ? AND waktu > ?')
    .bind(ipHash, waktu - 10 * 60 * 1000)
    .first();
  if (n >= 5) return json({ error: 'Terlalu banyak ucapan. Coba lagi beberapa menit lagi.' }, 429);

  await db
    .prepare('INSERT INTO ucapan (nama, hadir, teks, waktu, ip_hash) VALUES (?, ?, ?, ?, ?)')
    .bind(nama, hadir, teks, waktu, ipHash)
    .run();

  console.log(JSON.stringify({ event: 'ucapan_baru', hadir }));
  return json({ ok: true, item: { nama, hadir, teks, waktu } }, 201);
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/ucapan') {
      try {
        await siapkanTabel(env.DB);
        if (request.method === 'GET') return await ambilDaftar(env.DB);
        if (request.method === 'POST') return await kirimUcapan(request, env.DB);
        return json({ error: 'Metode tidak diizinkan.' }, 405);
      } catch (err) {
        console.error(JSON.stringify({ event: 'ucapan_error', message: String(err?.message || err) }));
        return json({ error: 'Server sedang bermasalah. Coba lagi nanti.' }, 500);
      }
    }

    if (url.pathname.startsWith('/api/')) return json({ error: 'Tidak ditemukan.' }, 404);
    return env.ASSETS.fetch(request);
  },
};
