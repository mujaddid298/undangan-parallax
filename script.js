/* ====== CONFIG: ubah isi undangan di sini ====== */
/* DEV:CONFIG:START */
const CONFIG = {
  "bismillah": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  "salam": "Assalamualaikum Wr. Wb.",
  "ayatArab": "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ",
  "ayat": "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya. (QS. Ar-Rum: 21)",
  "mempelai": [
    {
      "nama": "Nurul Syarifutri Alfaini",
      "ortu": "Putri Bapak Drs. M. Syarif, S. Pd., MA & Ibu Nurlina",
      "foto": ""
    },
    {
      "nama": "Ziad Al Qalbi",
      "ortu": "Putra Bapak Tohir & Ibu Amtinah Budiarti",
      "foto": ""
    }
  ],
  "acara": [
    {
      "judul": "Akad Nikah",
      "tanggal": "Ahad, 27 Desember 2026",
      "jam": "20.00 WIB s/d Selesai",
      "tempat": "JL. Pramuka, Gg. Permata RT 003/RW 003, Air putih, Bengkalis",
      "maps": "https://maps.app.goo.gl/Reqx6VEzdkPgmThC6?g_st=ic"
    },
    {
      "judul": "Resepsi",
      "tanggal": "Senin, 28 Desember 2026",
      "jam": "10.00 WIB s/d Selesai",
      "tempat": "JL. Pramuka, Gg. Permata RT 003/RW 003, Air putih, Bengkalis",
      "maps": "https://maps.app.goo.gl/Reqx6VEzdkPgmThC6?g_st=ic"
    }
  ],
  "targetISO": "2026-12-27T20:00:00+07:00",
  "rekening": [
    {
      "bank": "Bank BRK",
      "no": "8204083732",
      "an": "a.n. Nurul Syarifutri Alfaini"
    }
  ],
  "wa": "6283132442008",
  "musik": "assets/musik.mp3",
  "doa": "Ya Allah, sebagaimana Engkau menyatukan Adam dan Hawa, satukanlah kedua mempelai ini dalam pernikahan yang suci. Anugerahkanlah kebahagiaan yang abadi, saling memahami, dan saling menyayangi dalam ridha-Mu.\n\nYa Allah, jadikanlah mereka seperti Yusuf dan Zulaikha, yang sabar dalam ujian lalu dipertemukan dalam kebahagiaan. Jadikanlah rumah tangga mereka dipenuhi ketenangan dan kasih sayang, serta jadikanlah mereka pasangan yang saling melengkapi dan menguatkan.\n\nYa Allah, jadikanlah pernikahan ini seperti pernikahan Rasulullah SAW dan Sayyidatina Khadijah, yang dipenuhi kesetiaan dan keberkahan. Anugerahkanlah kepada mereka zuriat yang saleh dan salihah, penyejuk mata, dan pembawa kebaikan bagi keluarga.\n\nAamiin ya Rabbal 'alamin.",
  "tutup": "Merupakan kehormatan bagi kami atas kehadiran dan doa restu Anda. Wassalamualaikum Wr. Wb."
};
/* DEV:CONFIG:END */

/* DEV:MP_LAYERS:START */
const MP_LAYERS = [
  {
    "id": "mp-d-kiri",
    "src": "assets/daun-vintage.webp"
  },
  {
    "id": "mp-d-kanan",
    "src": "assets/daun-vintage-r.webp"
  },
  {
    "id": "mp-k-kiri",
    "src": "assets/kuning-1.webp"
  },
  {
    "id": "mp-k-kanan",
    "src": "assets/kuning-1-r.webp"
  },
  {
    "id": "mempelai-foto",
    "src": "assets/mempelai.webp",
    "main": true
  },
  {
    "id": "mp-m-kiri",
    "src": "assets/bunga-merah-r.webp"
  },
  {
    "id": "mp-m-kanan",
    "src": "assets/bunga-merah.webp"
  },
  {
    "id": "mp-p-kiri",
    "src": "assets/peony-tengah.webp"
  },
  {
    "id": "mp-p-kanan",
    "src": "assets/bunga-depan-kanan.webp"
  },
  {
    "id": "mp-p-tengah",
    "src": "assets/bunga-kecil-1.webp"
  }
];
/* DEV:MP_LAYERS:END */

/* DEV:ACARA_ASSETS:START */
const ACARA_ASSETS = [
  {
    "id": "ac-kanan-atas",
    "src": "assets/kuning-1-r.webp"
  },
  {
    "id": "ac-merah-kiri",
    "src": "assets/bunga-merah.webp"
  },
  {
    "id": "ac-merah-kanan",
    "src": "assets/bunga-merah-r.webp"
  },
  {
    "id": "ac-bawah-kiri",
    "src": "assets/peony-tengah.webp"
  },
  {
    "id": "ac-bawah-kanan",
    "src": "assets/bunga-depan-kanan.webp"
  }
];
/* DEV:ACARA_ASSETS:END */

/* ====== Isi konten ====== */
const $ = s => document.querySelector(s);
const escHtml = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const TAMU_KATA_KECIL = new Set(['bin', 'binti', 'dan', 'di', 'ke', 'dari']);
function formatNamaTamu(str) {
  return String(str || '')
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((kata, idx) => {
      if (!kata) return '';
      const low = kata.toLowerCase();
      if (idx > 0 && TAMU_KATA_KECIL.has(low)) return low;
      return kata
        .split(/([.\-])/)
        .map(seg => {
          if (seg === '.' || seg === '-' || !seg) return seg;
          if (/^(II|III|IV|VI|VII|VIII|IX|XI|XII)$/.test(seg)) return seg;
          if (/^[A-Z]/.test(seg) && /[a-z]/.test(seg) && /[A-Z]/.test(seg.slice(1))) return seg;
          return seg.charAt(0).toUpperCase() + seg.slice(1).toLowerCase();
        })
        .join('');
    })
    .join(' ');
}
function renderContent({ skipReveal = false } = {}) {
  const rev = skipReveal ? '' : ' reveal';
  const bisEl = $('#bismillah');
  if (bisEl) {
    const b = String(CONFIG.bismillah || '').trim();
    bisEl.style.display = b ? '' : 'none';
    bisEl.textContent = b;
  }
  $('#salam').textContent = CONFIG.salam;
  const arabEl = $('#ayat-arab');
  if (arabEl) {
    const ar = String(CONFIG.ayatArab || '').trim();
    arabEl.style.display = ar ? '' : 'none';
    arabEl.textContent = ar;
  }
  $('#ayat').textContent = CONFIG.ayat;
  const doaEl = $('#doa');
  if (doaEl) {
    const parts = String(CONFIG.doa || '').split(/\n\n+/).map(s => s.trim()).filter(Boolean);
    doaEl.style.display = parts.length ? '' : 'none';
    doaEl.innerHTML = parts.map((p, i) => `<p${i === parts.length - 1 && /aamiin/i.test(p) ? ' class="doa-aamiin"' : ''}>${escHtml(p)}</p>`).join('');
  }
  $('#tutup').textContent = CONFIG.tutup;
  const qs = new URLSearchParams(location.search);
  const toRaw = (qs.get('to') || '').trim();
  const partnerRaw = (qs.get('partner') || '').trim();
  let tamuNama = toRaw ? formatNamaTamu(toRaw) : 'Tamu Undangan';
  if (toRaw.includes(',')) {
    const parts = toRaw.split(',').map(formatNamaTamu).filter(Boolean);
    if (parts.length >= 2) tamuNama = `${parts[0]} & ${parts[1]}`;
  } else if (partnerRaw) {
    tamuNama = /^(1|true|ya|yes|partner)$/i.test(partnerRaw)
      ? `${tamuNama} & Partner`
      : `${tamuNama} & ${formatNamaTamu(partnerRaw)}`;
  }
  $('#tamu').textContent = tamuNama;
  $('#mempelai').innerHTML = `
    <h2 class="${rev.trim()}">Mempelai</h2>
    <div class="mempelai-bingkai${rev}">
      ${MP_LAYERS.map(l => `<img class="${l.main ? 'mempelai-foto' : `mp-bunga ${l.id}`}" src="${l.src}" alt="${l.main ? CONFIG.mempelai.map(m => m.nama).join(' & ') : ''}" loading="lazy" decoding="async">`).join('\n      ')}
    </div>
    <div class="mempelai-nama${rev}">
      ${CONFIG.mempelai.map((m, i) => `${i ? '<span class="mempelai-dan">&amp;</span>' : ''}<div class="mempelai"><h2>${m.nama}</h2><p>${m.ortu}</p></div>`).join('')}
    </div>`;
  $('#acara').innerHTML = `
    ${ACARA_ASSETS.map(l => `<img class="acara-asset ${l.id}" src="${l.src}" alt="" loading="lazy" decoding="async">`).join('\n    ')}
    <h2 class="${rev.trim()}">Acara</h2>
    <div class="acara-grid">
      ${CONFIG.acara.map((a, i) => `
        <div class="kartu acara-kartu${rev}">
          <span class="acara-tag">0${i + 1} · ${i === 0 ? 'Prosesi Suci' : 'Syukuran &amp; Walimah'}</span>
          <h2>${escHtml(a.judul)}</h2>
          <div class="acara-garis"></div>
          <div class="acara-meta">
            <div class="acara-row">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              <span>${escHtml(a.tanggal)}</span>
            </div>
            <div class="acara-row">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
              <span>${escHtml(a.jam)}</span>
            </div>
            <div class="acara-row acara-lokasi">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>
              <span>${escHtml(a.tempat)}</span>
            </div>
          </div>
          <a class="acara-btn" href="${escHtml(a.maps)}" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>
            Google Maps
          </a>
        </div>`).join('')}
    </div>`;
  const amplopEl = $('#amplop');
  if (amplopEl) {
    if (CONFIG.rekening.length) {
      amplopEl.style.display = '';
      if (amplopEl.previousElementSibling?.classList.contains('pembatas')) amplopEl.previousElementSibling.style.display = '';
      amplopEl.innerHTML = `<h2 class="${rev.trim()}">Amplop Digital</h2>` + CONFIG.rekening.map(r =>
        `<div class="kartu${rev}"><b>${r.bank}</b><p>${r.no}</p><p>${r.an}</p><button type="button" data-salin="${r.no}">Salin nomor</button></div>`).join('');
    } else {
      amplopEl.style.display = 'none';
      if (amplopEl.previousElementSibling?.classList.contains('pembatas')) amplopEl.previousElementSibling.style.display = 'none';
    }
  }
  const bgmEl = $('#bgm');
  if (bgmEl && CONFIG.musik && !bgmEl.paused && bgmEl.getAttribute('src') !== CONFIG.musik) {
    bgmEl.src = CONFIG.musik;
    bgmEl.play().catch(() => { });
  }
}
renderContent();
document.addEventListener('click', e => {
  const n = e.target.dataset?.salin; if (!n) return;
  navigator.clipboard?.writeText(n); e.target.textContent = 'Tersalin';
});

const tick = () => {
  const box = $('#hitung');
  if (!box) return;
  let d = Math.max(0, new Date(CONFIG.targetISO) - Date.now()) / 1000;
  const labels = [['Hari', 86400], ['Jam', 3600], ['Menit', 60], ['Detik', 1]];
  const nums = labels.map(([, s]) => { const n = Math.floor(d / s); d -= n * s; return n; });
  const bolds = box.querySelectorAll('b');
  if (bolds.length === 4) {
    bolds.forEach((b, i) => {
      const next = String(nums[i]);
      if (b.textContent !== next) b.textContent = next;
    });
  } else {
    box.innerHTML = labels.map(([l], i) => `<div><b>${nums[i]}</b>${l}</div>`).join('');
  }
};
tick(); setInterval(tick, 1000);

/* Ucapan disimpan di Cloudflare D1 lewat Worker (/api/ucapan) agar sama di semua HP. */
const UCAPAN_API = '/api/ucapan';
const formatWaktu = ts => {
  const diff = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diff < 60) return 'Baru saja';
  if (diff < 3600) return `${Math.floor(diff / 60)} menit lalu`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} jam lalu`;
  return new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};
let ucapanList = [];
let ucapanStatus = 'memuat';
const renderUcapan = () => {
  const listEl = $('#ucapan-list');
  if (!listEl) return;
  if (!ucapanList.length) {
    const pesan = ucapanStatus === 'memuat' ? 'Memuat ucapan...'
      : ucapanStatus === 'gagal' ? 'Ucapan belum dapat dimuat. Coba muat ulang halaman.'
        : 'Belum ada ucapan. Jadilah yang pertama mengirim doa untuk mempelai.';
    listEl.innerHTML = `<article class="ucapan-item"><p class="ucapan-teks">${pesan}</p></article>`;
    return;
  }
  listEl.innerHTML = ucapanList.map(u => `<article class="ucapan-item">
    <span class="ucapan-nama">${escHtml(u.nama)}</span>
    <p class="ucapan-teks">${escHtml(u.teks)}</p>
    <div class="ucapan-waktu">${formatWaktu(u.waktu || Date.now())}</div>
  </article>`).join('');
};
renderUcapan();

const muatUcapan = async () => {
  try {
    const res = await fetch(UCAPAN_API, { headers: { accept: 'application/json' }, cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    ucapanList = Array.isArray(data.items) ? data.items : [];
    ucapanStatus = 'siap';
  } catch {
    ucapanStatus = 'gagal';
  }
  renderUcapan();
};
muatUcapan();

let ucapanTerkirim = false;
const submitUcapan = async ({ viaWa = false } = {}) => {
  if (ucapanTerkirim) return;
  const namaEl = $('#f-nama');
  const hadirEl = $('#f-hadir');
  const ucapEl = $('#f-ucap');
  const infoEl = $('#f-info');
  const nama = namaEl.value.trim();
  const hadir = hadirEl.value;
  const teks = ucapEl.value.trim();
  if (!nama || !teks) {
    if (infoEl) infoEl.textContent = 'Mohon isi nama dan ucapan terlebih dahulu.';
    (!nama ? namaEl : ucapEl).focus();
    return;
  }
  // Buka tab WhatsApp lebih dulu (sinkron) supaya tidak diblokir popup blocker.
  if (viaWa) open(`https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(`Nama: ${nama}\nKehadiran: ${hadir}\nUcapan: ${teks}`)}`, '_blank');
  const tombol = [$('#f-kirim'), $('#f-wa')].filter(Boolean);
  ucapanTerkirim = true;
  tombol.forEach(b => { b.disabled = true; });
  if (infoEl) infoEl.textContent = 'Mengirim ucapan...';
  try {
    const res = await fetch(UCAPAN_API, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ nama, hadir, teks, website: $('#f-website')?.value || '' })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Gagal mengirim ucapan. Coba lagi.');
    ucapanList.unshift(data.item || { nama, hadir, teks, waktu: Date.now() });
    ucapanStatus = 'siap';
    renderUcapan();
    const listEl = $('#ucapan-list');
    if (listEl) listEl.scrollTop = 0;
    if (infoEl) infoEl.textContent = 'Terima kasih! Ucapan Anda sudah tampil di bawah.';
    ucapEl.value = '';
  } catch (err) {
    if (infoEl) infoEl.textContent = viaWa
      ? 'Ucapan terkirim via WhatsApp, tetapi belum tersimpan di daftar ucapan.'
      : (err?.message || 'Gagal mengirim ucapan. Coba lagi.');
  } finally {
    ucapanTerkirim = false;
    tombol.forEach(b => { b.disabled = false; });
  }
};

$('#form-ucapan')?.addEventListener('submit', e => {
  e.preventDefault();
  submitUcapan({ viaWa: false });
});
$('#f-wa')?.addEventListener('click', () => submitUcapan({ viaWa: true }));

/* ====== Loading ====== */
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
const heroPriorityImgs = [...document.querySelectorAll('#hero .stage img[fetchpriority="high"]')];
let n = 0;
let loadDone = false;
const predecodeHeroImgs = () => {
  const imgs = [...document.querySelectorAll('#hero .stage img')];
  let idx = 0;
  const next = () => {
    while (idx < imgs.length && imgs[idx].fetchPriority === 'high') idx++;
    if (idx >= imgs.length) return;
    const img = imgs[idx++];
    const run = () => {
      if (typeof img.decode === 'function') img.decode().catch(() => { }).finally(next);
      else next();
    };
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 600 });
    else setTimeout(run, 16);
  };
  next();
};
const finishLoad = () => {
  if (loadDone) return;
  loadDone = true;
  $('#loading')?.classList.add('selesai');
  if (!reduce && hasGsap && !document.getElementById('dev-panel')) {
    gsap.from('#cover > *', { opacity: 0, y: 24, scale: 0.94, duration: 0.75, stagger: 0.08, ease: 'power3.out', clearProps: 'opacity,transform' });
    gsap.from('#cover #tamu', { scale: 0.88, duration: 0.8, delay: 0.08, ease: 'back.out(1.5)', clearProps: 'transform' });
  }
  predecodeHeroImgs();
};
const done = () => {
  const el = $('#persen');
  if (el) el.textContent = Math.round(++n / Math.max(1, heroPriorityImgs.length) * 100) + '%';
  if (n >= heroPriorityImgs.length) finishLoad();
};
if (!heroPriorityImgs.length) finishLoad();
else heroPriorityImgs.forEach(i => {
  if (i.complete) done();
  else {
    i.addEventListener('load', done, { once: true });
    i.addEventListener('error', done, { once: true });
  }
});
setTimeout(finishLoad, 900);

/* ====== Musik ====== */
const bgm = $('#bgm');
const btnMusik = $('#btn-musik');
const syncMusikBtn = on => {
  if (!btnMusik) return;
  btnMusik.classList.toggle('aktif', !!on);
  btnMusik.setAttribute('aria-pressed', on ? 'true' : 'false');
};
const playMusik = () => {
  if (!bgm || !CONFIG.musik) return;
  if (bgm.getAttribute('src') !== CONFIG.musik) bgm.src = CONFIG.musik;
  const p = bgm.play();
  if (p && typeof p.then === 'function') {
    p.then(() => syncMusikBtn(true)).catch(() => syncMusikBtn(false));
  } else {
    syncMusikBtn(!bgm.paused);
  }
};
const toggleMusik = () => {
  if (!bgm) return;
  if (bgm.paused) playMusik();
  else {
    bgm.pause();
    syncMusikBtn(false);
  }
};
if (btnMusik) btnMusik.onclick = toggleMusik;
if (bgm) {
  bgm.addEventListener('play', () => syncMusikBtn(true));
  bgm.addEventListener('pause', () => syncMusikBtn(false));
}

/* ====== Animasi ====== */
if (hasGsap) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}
const lenis = typeof Lenis !== 'undefined' ? new Lenis({ lerp: 0.14 }) : null;
if (lenis) {
  if (hasGsap) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  lenis.stop();
}
const enterFullscreen = () => {
  if (document.getElementById('dev-panel')) return;
  if (document.fullscreenElement || document.webkitFullscreenElement) return;
  const root = document.documentElement;
  const req = root.requestFullscreen || root.webkitRequestFullscreen || root.msRequestFullscreen;
  if (!req) return;
  try {
    const p = req.call(root, { navigationUI: 'hide' });
    if (p && typeof p.catch === 'function') p.catch(() => { });
  } catch { }
};

let isEnteringHero = false;
let enterHeroTimer = null;

function getWeddingOfY() {
  const hero = document.getElementById('hero');
  if (!hero) return 0;
  const maxScroll = hero.offsetHeight - window.innerHeight;
  if (reduce || maxScroll <= 20) return hero.offsetTop;
  return hero.offsetTop + Math.round(maxScroll * 0.50);
}

function scrollToWeddingOf({ duration = 1.1, lock = false, force = false } = {}) {
  const hero = document.getElementById('hero');
  if (!hero || document.getElementById('dev-panel')) return;
  const targetY = getWeddingOfY();
  clearTimeout(enterHeroTimer);
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(enterHeroTimer);
    isEnteringHero = false;
    showScrollHintIfNeeded();
  };
  enterHeroTimer = setTimeout(finish, Math.round(duration * 1000) + 250);
  if (lenis) {
    lenis.scrollTo(targetY, {
      duration: reduce ? 0 : duration,
      easing: t => 1 - Math.pow(1 - t, 3),
      lock,
      force,
      onComplete: finish
    });
  } else {
    window.scrollTo({ top: targetY, behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(finish, reduce ? 50 : Math.min(1200, Math.round(duration * 1000)));
  }
}

let kontenPredecoded = false;
const predecodeKontenImgs = () => {
  if (kontenPredecoded) return;
  kontenPredecoded = true;
  const imgs = [...document.querySelectorAll('#konten img[loading="lazy"]')];
  let idx = 0;
  let changed = false;
  const next = () => {
    if (idx >= imgs.length) {
      if (changed && hasGsap && !document.getElementById('dev-panel')) {
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }
      return;
    }
    const img = imgs[idx++];
    const run = () => {
      if (!img.complete) changed = true;
      img.loading = 'eager';
      if (typeof img.decode === 'function') img.decode().catch(() => { }).finally(next);
      else next();
    };
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 600 });
    else setTimeout(run, 16);
  };
  next();
};

$('#btn-buka').onclick = () => {
  ensurePostHeroInit();
  document.body.classList.remove('terkunci');
  isEnteringHero = true;
  if (lenis) lenis.start();
  scrollToWeddingOf({ duration: 1.8, lock: true, force: true });
  scheduleScrollHintIdle();
  playMusik();
  enterFullscreen();
  predecodeKontenImgs();
};

/* DEV:ANIM:START */
const ANIM_CONFIG = {
  "scrub": 0.3,
  "idleSpeed": 1,
  "layers": {
    "j-kiri": {
      "intro": "none",
      "ease": "none",
      "at": 0.16,
      "dur": 0.26,
      "idle": "goyang",
      "amp": 2.4,
      "idleDur": 4.2
    },
    "j-kanan": {
      "intro": "none",
      "ease": "none",
      "at": 0.16,
      "dur": 0.26,
      "idle": "goyang",
      "amp": 2.4,
      "idleDur": 4.5
    },
    "ps-kiri": {
      "intro": "none",
      "ease": "none",
      "at": 0.16,
      "dur": 0.26,
      "idle": "goyang",
      "amp": 2.6,
      "idleDur": 3.8
    },
    "ps-kanan": {
      "intro": "none",
      "ease": "none",
      "at": 0.16,
      "dur": 0.26,
      "idle": "goyang",
      "amp": 2.6,
      "idleDur": 4.1
    },
    "a-kiri": {
      "intro": "kiri",
      "ease": "back.out(1.25)",
      "at": 0.3,
      "dur": 0.2,
      "idle": "goyang",
      "amp": 0.5,
      "idleDur": 3.6
    },
    "a-kanan": {
      "intro": "kanan",
      "ease": "back.out(1.25)",
      "at": 0.28,
      "dur": 0.2,
      "idle": "goyang",
      "amp": 1.5,
      "idleDur": 3.9
    },
    "pita": {
      "intro": "pita",
      "ease": "back.out(1.2)",
      "at": 0.22,
      "dur": 0.18,
      "idle": "none",
      "amp": 0,
      "idleDur": 4
    },
    "k-kiri": {
      "intro": "kiri",
      "ease": "back.out(1.3)",
      "at": 0.24,
      "dur": 0.18,
      "idle": "goyang",
      "amp": 4.8,
      "idleDur": 3
    },
    "k-kanan": {
      "intro": "kanan",
      "ease": "back.out(1.3)",
      "at": 0.24,
      "dur": 0.18,
      "idle": "goyang",
      "amp": 4.8,
      "idleDur": 3.2
    },
    "d-kiri": {
      "intro": "bawah",
      "ease": "back.out(1.15)",
      "at": 0.28,
      "dur": 0.18,
      "idle": "goyang",
      "amp": 3.8,
      "idleDur": 3.2
    },
    "d-kanan": {
      "intro": "bawah",
      "ease": "back.out(1.15)",
      "at": 0.24,
      "dur": 0.19,
      "idle": "goyang",
      "amp": 3.8,
      "idleDur": 3.4
    },
    "m-kiri": {
      "intro": "bawah",
      "ease": "back.out(1.3)",
      "at": 0.24,
      "dur": 0.18,
      "idle": "goyang",
      "amp": 4.4,
      "idleDur": 2.9
    },
    "m-kanan": {
      "intro": "bawah",
      "ease": "back.out(1.3)",
      "at": 0.26,
      "dur": 0.18,
      "idle": "goyang",
      "amp": 4.4,
      "idleDur": 3.1
    },
    "p-kiri": {
      "intro": "bawah",
      "ease": "back.out(1.25)",
      "at": 0.27,
      "dur": 0.17,
      "idle": "goyang",
      "amp": 4.2,
      "idleDur": 3.2
    },
    "p-kanan": {
      "intro": "bawah",
      "ease": "back.out(1.3)",
      "at": 0.28,
      "dur": 0.17,
      "idle": "goyang",
      "amp": 4.5,
      "idleDur": 2.8
    },
    "p-depan": {
      "intro": "bawah",
      "ease": "back.out(1.25)",
      "at": 0.29,
      "dur": 0.16,
      "idle": "goyang",
      "amp": 4.2,
      "idleDur": 3.3
    },
    "p-tengah": {
      "intro": "bawah",
      "ease": "back.out(1.3)",
      "at": 0.3,
      "dur": 0.16,
      "idle": "goyang",
      "amp": 4.6,
      "idleDur": 3
    },
    "p-vintage": {
      "intro": "bawah",
      "ease": "back.out(1.25)",
      "at": 0.31,
      "dur": 0.15,
      "idle": "goyang",
      "amp": 4.2,
      "idleDur": 3.2
    },
    "k1": {
      "intro": "pop",
      "ease": "back.out(1.6)",
      "at": 0.26,
      "dur": 0.12,
      "idle": "kupu",
      "amp": 5,
      "idleDur": 3.6
    },
    "k2": {
      "intro": "pop",
      "ease": "back.out(1.6)",
      "at": 0.28,
      "dur": 0.12,
      "idle": "kupu",
      "amp": 5,
      "idleDur": 4.2
    },
    "k3": {
      "intro": "pop",
      "ease": "back.out(1.6)",
      "at": 0.3,
      "dur": 0.12,
      "idle": "kupu",
      "amp": 5,
      "idleDur": 3.9
    },
    "judul": {
      "intro": "judul",
      "ease": "power2.out",
      "at": 0.32,
      "dur": 0.14,
      "idle": "none",
      "amp": 0,
      "idleDur": 4
    },
    "custom-2": {
      "intro": "bawah",
      "ease": "back.out(1.25)",
      "at": 0.28,
      "dur": 0.17,
      "idle": "goyang",
      "amp": 4.4,
      "idleDur": 2.9
    },
    "custom-3": {
      "intro": "bawah",
      "ease": "back.out(1.25)",
      "at": 0.3,
      "dur": 0.16,
      "idle": "goyang",
      "amp": 4.5,
      "idleDur": 3.2
    },
    "istana": {
      "intro": "none",
      "ease": "back.out(1.3)",
      "at": 0.3,
      "dur": 0.18,
      "idle": "none",
      "amp": 2.4,
      "idleDur": 4
    },
    "custom-4": {
      "intro": "bawah",
      "ease": "back.out(1.25)",
      "at": 0.28,
      "dur": 0.17,
      "idle": "goyang",
      "amp": 4.2,
      "idleDur": 3.1
    }
  }
};
/* DEV:ANIM:END */

const INTRO_PRESETS = {
  none: null,
  bawah: { yPercent: 110, opacity: 0 },
  atas: { yPercent: -60, opacity: 0 },
  pita: { yPercent: -100, opacity: 0 },
  kiri: { xPercent: -120, opacity: 0 },
  kanan: { xPercent: 120, opacity: 0 },
  zoom: { scale: 2.2 },
  'zoom-sm': { scale: 1.25 },
  pop: { opacity: 0, scale: 0.3 },
  fade: { opacity: 0 },
  jauh: { opacity: 0, y: 24 },
  judul: { opacity: 0, y: 20, scale: 0.94 }
};

let tl = null;
let pemanduTl = null;
const idleTweens = [];

function getDoorMetrics() {
  const stage = document.querySelector('#hero .stage');
  const istana = document.querySelector('#hero .stage .istana');
  if (!stage || !istana || !istana.offsetWidth) {
    return { dx: 0, dy: 0, doorScale: 9.5, doorX: 240, doorY: 500, doorW: 58, doorH: 70, hd: 12, bottomPct: 5, doorBottomPx: -399 };
  }
  const w = istana.offsetWidth;
  const h = istana.offsetHeight || w;
  const top = istana.offsetHeight ? istana.offsetTop : (stage.clientHeight * 0.95 - h);
  const doorX = istana.offsetLeft + w * 0.4875;
  const doorY = top + h * 0.701;
  const doorW = w * 0.131;
  const doorH = h * 0.160;
  const hd = 5;
  const bottomPct = stage.clientHeight ? ((stage.clientHeight - (top + h)) / stage.clientHeight) * 100 : 5;
  const doorBottomPx = h * (1 - 0.701) - (doorH * hd) / 2;
  const dx = stage.clientWidth / 2 - doorX;
  const dy = stage.clientHeight / 2 - doorY;
  const doorScale = Math.max(
    stage.clientWidth / (w * 0.104),
    (stage.clientHeight * 1.08) / (h * 0.132)
  );
  return { dx, dy, doorScale, doorX, doorY, doorW, doorH, hd, bottomPct, doorBottomPx };
}

function buildTimeline({ lockScroll = false, progress = null } = {}) {
  if (!hasGsap) return;
  const prevP = progress !== null ? progress : (tl ? tl.progress() : 0);
  if (tl) {
    tl.scrollTrigger?.kill();
    tl.kill();
  }
  gsap.set('#hero .stage .layer, #hero .stage .judul, #hero .stage .judul .kecil, #hero .stage .judul h1, #hero .stage .judul .dan, .pintu-stage, .pintu-kiri, .pintu-kanan, .ayat-hero, .ayat-kartu > *', {
    clearProps: 'xPercent,yPercent,x,y,scale,filter,opacity,rotation,rotationX,rotationY,letterSpacing'
  });
  gsap.set('.pintu-stage', { clearProps: 'left,top,bottom,width,height' });
  const { dx, dy, doorScale, doorX, doorY, doorW, doorH, hd, bottomPct, doorBottomPx } = getDoorMetrics();

  // Sinkronkan poros zoom rumput ke titik pintu rumah agar ikut zoom in/out bersama rumah
  const istanaEl = document.querySelector('#hero .stage .istana');
  const rumputEl = document.querySelector('#hero .stage .rumput');
  if (rumputEl && istanaEl?.offsetWidth) {
    gsap.set(rumputEl, { transformOrigin: `${doorX - rumputEl.offsetLeft}px ${doorY - rumputEl.offsetTop}px` });
  }

  // Render pintu pada resolusi 12x agar tetap HD saat dizoom penuh
  gsap.set('.pintu-stage', {
    left: doorX - (doorW * hd) / 2,
    top: 'auto',
    bottom: `calc(${bottomPct}% + ${doorBottomPx}px)`,
    width: doorW * hd,
    height: doorH * hd
  });

  tl = gsap.timeline({
    defaults: { ease: 'none', force3D: true },
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom bottom', scrub: reduce ? false : ANIM_CONFIG.scrub }
  });

  // Act 1 -> 2: Hanya pintu -> zoom out ke komposisi rumah & nama undangan
  tl.fromTo('.istana', { scale: doorScale * 1.15, x: dx, y: dy }, { scale: 1, x: 0, y: 0, duration: 0.40, ease: 'power2.inOut' }, 0)
    .fromTo('.istana', { opacity: 0 }, { opacity: 1, duration: 0.10, ease: 'power1.out' }, 0.03)
    .fromTo('.pintu-stage', { scale: (doorScale * 1.15) / hd, x: dx, y: dy, opacity: 1 }, { scale: 1 / hd, x: 0, y: 0, opacity: 1, duration: 0.40, ease: 'power2.inOut' }, 0)
    .fromTo('.rumput', { scale: doorScale * 1.15, x: dx, y: dy }, { scale: 1, x: 0, y: 0, duration: 0.40, ease: 'power2.inOut' }, 0)
    .fromTo('.rumput', { opacity: 0 }, { opacity: 1, duration: 0.10, ease: 'power1.out' }, 0.03)
    .fromTo('.bg', { scale: 1.35 }, { scale: 1, duration: 0.40, ease: 'power2.out' }, 0)
    .from('.kabut', { opacity: 0, duration: 0.26, ease: 'power1.out' }, 0.14)
    .from('.jauh', { opacity: 0, y: 24, duration: 0.26, ease: 'power2.out' }, 0.16)
    .from('.pisang', { opacity: 0, y: 24, duration: 0.26, ease: 'power2.out' }, 0.16);

  for (const [id, c] of Object.entries(ANIM_CONFIG.layers)) {
    if (id === 'judul') continue;
    const preset = INTRO_PRESETS[c.intro];
    if (!preset) continue;
    const sel = `#hero .stage .${id}`;
    if (!document.querySelector(sel)) continue;
    tl.from(sel, { ...preset, duration: c.dur ?? 0.18, ease: c.ease || 'none' }, c.at ?? 0.22);
  }

  // Animasi teks judul Hero langsung muncul utuh (tanpa efek mengetik/stagger)
  if (document.querySelector('#hero .stage .judul')) {
    tl.fromTo('#hero .stage .judul',
      { opacity: 0, y: 20, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.14, ease: 'power2.out' },
      0.28
    );
  }

  // Act 3: Scroll lagi -> elemen pinggir menyingkir, zoom ke pintu, pintu terbuka ke dalam -> masuk ke gunung
  tl.to('.judul', { opacity: 0, y: -20, duration: 0.12, ease: 'power2.in', immediateRender: false }, 0.52)
    .to('.k-kiri', { xPercent: -120, opacity: 0, duration: 0.14, ease: 'power2.in', immediateRender: false }, 0.52)
    .to('.k-kanan', { xPercent: 120, opacity: 0, duration: 0.14, ease: 'power2.in', immediateRender: false }, 0.52)
    .to('.bawah', { yPercent: 110, opacity: 0, duration: 0.14, ease: 'power2.in', immediateRender: false }, 0.52)
    .to('.pita', { yPercent: -100, opacity: 0, duration: 0.12, ease: 'power2.in', immediateRender: false }, 0.52)
    .to('.j-kiri, .ps-kiri', { xPercent: -120, opacity: 0, duration: 0.14, ease: 'power2.in', immediateRender: false }, 0.52)
    .to('.j-kanan, .ps-kanan', { xPercent: 120, opacity: 0, duration: 0.14, ease: 'power2.in', immediateRender: false }, 0.52)
    .to('.kupu', { opacity: 0, duration: 0.12, ease: 'power1.in', immediateRender: false }, 0.52)
    .to('.kabut', { opacity: 0, duration: 0.14, ease: 'power1.out', immediateRender: false }, 0.52)
    .to('.rumput', { scale: doorScale * 1.05, x: dx, y: dy, duration: 0.18, ease: 'power2.inOut', immediateRender: false }, 0.54)
    .to('.rumput', { opacity: 0, duration: 0.08, ease: 'power1.out', immediateRender: false }, 0.56)
    .to('.istana', { scale: doorScale * 1.05, x: dx, y: dy, duration: 0.18, ease: 'power2.inOut', immediateRender: false }, 0.54)
    .to('.pintu-stage', { scale: (doorScale * 1.05) / hd, x: dx, y: dy, duration: 0.18, ease: 'power2.inOut', immediateRender: false }, 0.54)
    .fromTo('.pintu-kiri', { rotationY: 0 }, { rotationY: 85, duration: 0.14, ease: 'power2.inOut', immediateRender: false }, 0.58)
    .fromTo('.pintu-kanan', { rotationY: 0 }, { rotationY: -85, duration: 0.14, ease: 'power2.inOut', immediateRender: false }, 0.58)
    .to('.rumput', { scale: doorScale * 2.2, duration: 0.11, ease: 'power2.in', immediateRender: false }, 0.68)
    .to('.istana', { scale: doorScale * 2.2, opacity: 0, duration: 0.11, ease: 'power2.in', immediateRender: false }, 0.68)
    .to('.pintu-stage', { scale: (doorScale * 2.2) / hd, opacity: 0, duration: 0.11, ease: 'power2.in', immediateRender: false }, 0.68)
    .to('.kabut', { opacity: 0.60, duration: 0.10, ease: 'power1.out', immediateRender: false }, 0.68)
    .fromTo('.ayat-hero', { opacity: 0, y: 48, scale: 0.88 }, { opacity: 1, y: 0, scale: 1, duration: 0.09, ease: 'power2.out' }, 0.68)
    .from('.ayat-kartu > *', { opacity: 0, y: 20, duration: 0.07, stagger: 0.025, ease: 'power2.out' }, 0.70);

  for (const [id, c] of Object.entries(ANIM_CONFIG.layers)) {
    const el = document.querySelector(`#hero .stage .${id}`);
    if (!el || el.matches('.bg, .rumput, .istana, .kabut, .judul, .k-kiri, .k-kanan, .bawah, .pita, .jauh, .pisang, .kupu')) continue;
    const exitMap = {
      bawah: { yPercent: 110, opacity: 0, ease: 'power2.in' },
      atas: { yPercent: -60, opacity: 0, ease: 'power2.in' },
      pita: { yPercent: -100, opacity: 0, ease: 'power2.in' },
      kiri: { xPercent: -120, opacity: 0, ease: 'power2.in' },
      kanan: { xPercent: 120, opacity: 0, ease: 'power2.in' }
    };
    tl.to(el, { ...(exitMap[c.intro] || { opacity: 0, ease: 'power1.in' }), duration: 0.14, immediateRender: false }, 0.52);
  }

  if (lockScroll) {
    tl.scrollTrigger?.disable(false);
    tl.progress(prevP);
  }
  if (window.__DEV) window.__DEV.tl = tl;
}

let lastStageW = 0;
let lastStageH = 0;
let lastIstanaW = 0;
let resizeSyncTimer = null;
const syncStageMetrics = ({ forceHeight = false } = {}) => {
  if (!hasGsap) return;
  const st = document.querySelector('#hero .stage');
  const ist = document.querySelector('#hero .stage .istana');
  if (!st || document.getElementById('dev-panel')) return;
  const istW = ist?.offsetWidth || 0;
  if (!lastStageW) { lastStageW = st.clientWidth; lastStageH = st.clientHeight; lastIstanaW = istW; return; }
  const widthChanged = st.clientWidth !== lastStageW || istW !== lastIstanaW;
  const heightDiff = Math.abs(st.clientHeight - lastStageH);
  const heightChanged = (forceHeight && heightDiff > 8) || (heroInView && heightDiff > 90);
  if (widthChanged || heightChanged) {
    lastStageW = st.clientWidth;
    lastStageH = st.clientHeight;
    lastIstanaW = istW;
    buildTimeline({ progress: tl ? tl.progress() : 0 });
    ScrollTrigger.refresh();
  }
};
const scheduleStageSync = () => {
  clearTimeout(resizeSyncTimer);
  resizeSyncTimer = setTimeout(() => syncStageMetrics(), 160);
};
addEventListener('resize', scheduleStageSync, { passive: true });
window.visualViewport?.addEventListener('resize', scheduleStageSync, { passive: true });
let fsRaf = 0;
['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => {
  document.addEventListener(ev, () => {
    cancelAnimationFrame(fsRaf);
    fsRaf = requestAnimationFrame(() => {
      syncStageMetrics({ forceHeight: true });
      if (isEnteringHero) scrollToWeddingOf({ duration: 1.8, lock: true, force: true });
    });
  });
});
addEventListener('load', () => {
  if (!hasGsap || document.getElementById('dev-panel')) return;
  syncStageMetrics({ forceHeight: true });
  ScrollTrigger.refresh();
}, { once: true });

let pemanduVisible = false;
function buildPemandu() {
  if (!hasGsap) return;
  if (pemanduTl) {
    pemanduTl.scrollTrigger?.kill();
    pemanduTl.kill();
  }
  const el = document.getElementById('pemandu');
  if (!el || reduce) return;
  const w = Math.min(innerWidth, 480) * 0.32;
  gsap.to(el, {
    opacity: 1,
    duration: 0.35,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top 45%',
      toggleActions: 'play none none reverse',
      onEnter: () => { pemanduVisible = true; },
      onLeaveBack: () => { pemanduVisible = false; }
    }
  });
  pemanduTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      endTrigger: '#konten',
      end: 'bottom bottom',
      scrub: 0.5
    }
  });
  pemanduTl
    .fromTo(el, { x: w * 0.45, y: '60vh', scale: 0.95, rotation: -12 }, { x: w * 0.5, y: '54vh', scale: 1.05, rotation: 10, duration: 0.05, ease: 'power1.out' })
    .to(el, { x: -w * 0.75, y: '24vh', rotation: -18, scale: 1, duration: 0.14, ease: 'sine.inOut' })
    .to(el, { x: 0, y: '48vh', rotation: 8, scale: 1.35, duration: 0.16, ease: 'sine.inOut' })
    .to(el, { x: w * 0.8, y: '32vh', rotation: 16, scale: 1.05, duration: 0.13, ease: 'sine.inOut' })
    .to(el, { x: -w * 0.85, y: '44vh', rotation: -15, scale: 1, duration: 0.13, ease: 'sine.inOut' })
    .to(el, { x: w * 0.8, y: '54vh', rotation: 14, scale: 1.05, duration: 0.13, ease: 'sine.inOut' })
    .to(el, { x: -w * 0.75, y: '36vh', rotation: -14, scale: 1, duration: 0.12, ease: 'sine.inOut' })
    .to(el, { x: w * 0.7, y: '48vh', rotation: 12, scale: 1.05, duration: 0.08, ease: 'sine.inOut' })
    .to(el, { x: 0, y: '68vh', rotation: -4, scale: 1.15, duration: 0.06, ease: 'sine.out' });
}

let idleObserver = null;
const sectionIdleMap = new Map();
const sectionVisibleMap = new Map();

function syncSectionIdleState(sec) {
  const tweens = sectionIdleMap.get(sec);
  if (!tweens) return;
  if (window.__DEV?.paused || document.hidden) {
    tweens.forEach(t => t.pause());
    return;
  }
  if (document.getElementById('dev-panel')) {
    tweens.forEach(t => t.resume());
    return;
  }
  const visible = sectionVisibleMap.get(sec) !== false;
  tweens.forEach(t => visible ? t.resume() : t.pause());
}

function registerIdleTween(el, tw) {
  idleTweens.push(tw);
  const sec = el.closest('#hero, #konten .sec');
  if (!sec) return;
  let list = sectionIdleMap.get(sec);
  if (!list) {
    list = [];
    sectionIdleMap.set(sec, list);
  }
  list.push(tw);
}

function observeIdleSections() {
  idleObserver?.disconnect();
  if (!('IntersectionObserver' in window)) return;
  idleObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      sectionVisibleMap.set(entry.target, entry.isIntersecting);
      syncSectionIdleState(entry.target);
    }
  }, { rootMargin: '140px 0px' });
  sectionIdleMap.forEach((_, sec) => {
    sectionVisibleMap.set(sec, true);
    idleObserver.observe(sec);
  });
}

function buildIdle() {
  if (!hasGsap) return;
  idleObserver?.disconnect();
  sectionIdleMap.clear();
  sectionVisibleMap.clear();
  idleTweens.forEach(t => t.kill());
  idleTweens.length = 0;
  document.querySelectorAll('#hero .stage .layer, #hero .stage .judul, .penutup-bunga, .mp-bunga, .acara-asset, .hitung-hiasan, .ucapan-hiasan').forEach(el => {
    delete el._devSway;
    gsap.set(el, { clearProps: 'y' });
  });
  if (reduce) return;
  const speed = ANIM_CONFIG.idleSpeed || 1;
  let idx = 0;
  for (const [id, c] of Object.entries(ANIM_CONFIG.layers)) {
    if (!c.idle || c.idle === 'none') continue;
    const el = document.querySelector(`#hero .stage .${id}`);
    if (!el) continue;
    const amp = c.amp ?? 2.4;
    const dur = c.idleDur ?? 4;
    const phase = (idx * 0.27) % 1;
    let tw;
    if (c.idle === 'goyang') {
      tw = gsap.fromTo(el, { rotation: -amp }, { rotation: amp, duration: dur, yoyo: true, repeat: -1, ease: 'sine.inOut' }).progress(phase);
      el._devSway = { tween: tw, amp, dur, phase, kind: 'bunga' };
    } else if (c.idle === 'melayang') {
      tw = gsap.fromTo(el, { y: -amp }, { y: amp, duration: dur, yoyo: true, repeat: -1, ease: 'sine.inOut' }).progress(phase);
      el._devSway = { tween: tw, amp, dur, phase, kind: 'melayang' };
    } else if (c.idle === 'kupu') {
      tw = gsap.to(el, { y: gsap.utils.random(-20, -12), rotation: amp, duration: dur, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: (idx % 3) * 0.4 });
      el._devSway = { tween: tw, amp, dur, kind: 'kupu' };
    } else if (c.idle === 'denyut') {
      const sMin = 1 - amp * 0.01, sMax = 1 + amp * 0.01;
      tw = gsap.fromTo(el, { scale: sMin }, { scale: sMax, duration: dur, yoyo: true, repeat: -1, ease: 'sine.inOut' }).progress(phase);
      el._devSway = { tween: tw, amp, dur, phase, kind: 'denyut' };
    }
    if (tw) {
      tw.timeScale(speed);
      if (window.__DEV?.paused) tw.pause();
      registerIdleTween(el, tw);
    }
    idx++;
  }
  document.querySelectorAll('.penutup-bunga').forEach((el, i) => {
    const dur = 3.4 + (i % 3) * 0.45;
    const phase = (i * 0.25) % 1;
    const tw = gsap.fromTo(el, { rotation: -2.6 }, { rotation: 2.6, duration: dur, yoyo: true, repeat: -1, ease: 'sine.inOut' }).progress(phase);
    el._devSway = { tween: tw, amp: 2.6, dur, phase, kind: 'bunga' };
    tw.timeScale(speed);
    if (window.__DEV?.paused) tw.pause();
    registerIdleTween(el, tw);
  });
  document.querySelectorAll('.mp-bunga').forEach((el, i) => {
    const amp = el.classList.contains('mp-d-kiri') || el.classList.contains('mp-d-kanan') ? 2.2 : 3.2;
    const dur = gsap.utils.random(3.2, 4.6);
    const phase = (i * 0.23) % 1;
    const tw = gsap.fromTo(el, { rotation: -amp }, { rotation: amp, duration: dur, yoyo: true, repeat: -1, ease: 'sine.inOut' }).progress(phase);
    el._devSway = { tween: tw, amp, dur, phase, kind: 'bunga' };
    tw.timeScale(speed);
    if (window.__DEV?.paused) tw.pause();
    registerIdleTween(el, tw);
  });
  document.querySelectorAll('.hitung-hiasan, .ucapan-hiasan').forEach((el, i) => {
    const dur = 3.8 + i * 0.5;
    const phase = i * 0.35;
    const tw = gsap.fromTo(el, { rotation: -2.8 }, { rotation: 2.8, duration: dur, yoyo: true, repeat: -1, ease: 'sine.inOut' }).progress(phase);
    el._devSway = { tween: tw, amp: 2.8, dur, phase, kind: 'bunga' };
    tw.timeScale(speed);
    if (window.__DEV?.paused) tw.pause();
    registerIdleTween(el, tw);
  });
  document.querySelectorAll('.acara-asset').forEach((el, i) => {
    const amp = el.classList.contains('ac-kanan-atas') ? 2.6 : 3.2;
    const dur = 3.4 + (i % 3) * 0.5;
    const phase = (i * 0.22) % 1;
    const tw = gsap.fromTo(el, { rotation: -amp }, { rotation: amp, duration: dur, yoyo: true, repeat: -1, ease: 'sine.inOut' }).progress(phase);
    el._devSway = { tween: tw, amp, dur, phase, kind: 'bunga' };
    tw.timeScale(speed);
    if (window.__DEV?.paused) tw.pause();
    registerIdleTween(el, tw);
  });
  observeIdleSections();
}

buildTimeline();
requestAnimationFrame(() => buildIdle());

let f = 0;
let heroInView = true;
const heroEl = document.getElementById('hero');
if (heroEl && 'IntersectionObserver' in window) {
  new IntersectionObserver(entries => { heroInView = entries[0]?.isIntersecting ?? true; }, { threshold: 0.01 }).observe(heroEl);
}
const kupuImgs = [...document.querySelectorAll('.kupu')];
const pemEl = document.getElementById('pemandu');
let kupuPreloaded = false;
const preloadKupu = () => {
  if (kupuPreloaded) return;
  kupuPreloaded = true;
  [1, 2, 3].forEach(n => {
    const img = new Image();
    img.src = `assets/kupu-${n}.webp`;
    img.decode?.().catch(() => { });
  });
};
setInterval(() => {
  if (document.hidden || document.body.classList.contains('terkunci') || window.__DEV?.paused) return;
  preloadKupu();
  f++;
  if (heroInView) {
    for (let i = 0; i < kupuImgs.length; i++) {
      if (!kupuImgs[i].dataset.devAsset) kupuImgs[i].src = `assets/kupu-${(f + i) % 3 + 1}.webp`;
    }
  }
  if (pemEl && pemanduVisible) pemEl.src = `assets/kupu-${f % 3 + 1}.webp`;
}, 260);

document.addEventListener('visibilitychange', () => {
  if (window.__DEV?.paused) return;
  if (sectionIdleMap.size) sectionIdleMap.forEach((_, sec) => syncSectionIdleState(sec));
  else idleTweens.forEach(t => document.hidden ? t.pause() : t.resume());
});

/* parallax pointer (khusus mouse/trackpad, hemat baterai di HP) */
if (hasGsap && matchMedia('(pointer: fine)').matches) {
  addEventListener('pointermove', e => {
    if (document.hidden || !heroInView || window.__DEV?.paused) return;
    const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
    gsap.to('.bg', { x: nx * -6, y: ny * -6, duration: 1, overwrite: 'auto' });
    gsap.to('.atas', { x: nx * -12, duration: 1, overwrite: 'auto' });
  }, { passive: true });
}

const kontenTweens = [];

function clearKontenScroll() {
  if (!hasGsap) return;
  while (kontenTweens.length) {
    const t = kontenTweens.pop();
    t.scrollTrigger?.kill();
    t.kill();
  }
  gsap.set('#konten .pembatas, #konten h2, #konten .kartu, #konten .form, #konten .ucapan-list, #konten .mempelai-bingkai, #konten .mempelai, #konten .mempelai-dan, #konten .mempelai h2, #konten .mempelai p, #konten .acara-asset, #konten .acara-tag, #konten .acara-row, #konten .acara-btn, #konten .hitung > div, #konten .hitung-hiasan, #konten .ucapan-hiasan, #konten #amplop b, #konten #amplop p, #konten #amplop button, #konten .penutup-bingkai, #konten #doa p, #konten #tutup, #konten .penutup .nama', {
    clearProps: 'opacity,transform,filter,letterSpacing'
  });
}

function buildKontenScroll() {
  clearKontenScroll();
  if (!hasGsap || reduce || document.getElementById('dev-panel')) return;
  const animIn = (targets, fromVars, trigger, { start = 'top 88%', stagger = 0, duration = 0.68, ease = 'power2.out' } = {}) => {
    const els = gsap.utils.toArray(targets);
    if (!els.length) return;
    const trig = trigger ? (typeof trigger === 'string' ? document.querySelector(trigger) : trigger) : els[0];
    if (!trig) return;
    const tw = gsap.from(els, {
      ...fromVars,
      duration,
      stagger,
      ease,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: trig, start, once: true }
    });
    kontenTweens.push(tw);
  };

  gsap.utils.toArray('#konten .pembatas').forEach(el =>
    animIn(el, { opacity: 0, scaleX: 0.25 }, el, { start: 'top 90%', duration: 0.75, ease: 'power3.out' }));

  gsap.utils.toArray('#konten .sec > h2:not(.nama)').forEach(el =>
    animIn(el, { opacity: 0, y: 28, scale: 0.94 }, el, {
      start: 'top 86%', duration: 0.65, ease: 'power3.out'
    }));

  animIn('#mempelai .mempelai-bingkai', { opacity: 0, y: 36, scale: 0.9 }, '#mempelai .mempelai-bingkai', {
    start: 'top 86%', duration: 0.75, ease: 'power3.out'
  });
  animIn('#mempelai .mempelai:first-of-type', {
    opacity: 0, x: -32
  }, '#mempelai .mempelai-nama', { start: 'top 86%', duration: 0.65, ease: 'power3.out' });
  animIn('#mempelai .mempelai-dan', {
    opacity: 0, scale: 0.6
  }, '#mempelai .mempelai-nama', { start: 'top 86%', duration: 0.6, ease: 'back.out(1.5)' });
  animIn('#mempelai .mempelai:last-of-type', {
    opacity: 0, x: 32
  }, '#mempelai .mempelai-nama', { start: 'top 86%', duration: 0.65, ease: 'power3.out' });
  animIn('#mempelai .mempelai p', { opacity: 0, y: 16 }, '#mempelai .mempelai-nama', {
    start: 'top 84%', stagger: 0.1, duration: 0.55, ease: 'power2.out'
  });

  animIn('#acara .ac-merah-kiri, #acara .ac-bawah-kiri', { opacity: 0, x: -48 }, '#acara', {
    start: 'top 84%', stagger: 0.1, duration: 0.7, ease: 'power3.out'
  });
  animIn('#acara .ac-kanan-atas, #acara .ac-merah-kanan, #acara .ac-bawah-kanan', { opacity: 0, x: 48 }, '#acara', {
    start: 'top 84%', stagger: 0.1, duration: 0.7, ease: 'power3.out'
  });
  gsap.utils.toArray('#acara .acara-kartu').forEach(card => {
    animIn(card, { opacity: 0, y: 40, scale: 0.95 }, card, { start: 'top 86%', duration: 0.7, ease: 'power3.out' });
    const inner = card.querySelectorAll('.acara-tag, h2, .acara-garis, .acara-meta, .acara-btn');
    animIn(inner, { opacity: 0, y: 16 }, card, { start: 'top 84%', stagger: 0.06, duration: 0.5, ease: 'power2.out' });
  });

  animIn('.sec-hitung .hitung-hiasan', { opacity: 0, x: 42 }, '.sec-hitung', { start: 'top 86%', duration: 0.7, ease: 'power3.out' });
  animIn('#hitung > div', { opacity: 0, y: 32, scale: 0.85 }, '#hitung', {
    start: 'top 86%', stagger: 0.08, duration: 0.6, ease: 'back.out(1.5)'
  });

  gsap.utils.toArray('#amplop .kartu').forEach(card => {
    animIn(card, { opacity: 0, y: 36, scale: 0.95 }, card, { start: 'top 86%', duration: 0.68, ease: 'power3.out' });
    animIn(card.querySelectorAll('b, p, button'), { opacity: 0, y: 14 }, card, {
      start: 'top 84%', stagger: 0.06, duration: 0.45, ease: 'power2.out'
    });
  });

  animIn('.sec-ucapan .ucapan-hiasan', { opacity: 0, x: -42 }, '.sec-ucapan', { start: 'top 86%', duration: 0.7, ease: 'power3.out' });
  animIn('#form-ucapan', { opacity: 0, y: 36, scale: 0.95 }, '#form-ucapan', { start: 'top 86%', duration: 0.68, ease: 'power3.out' });
  animIn('#ucapan-list .ucapan-item', { opacity: 0, y: 20 }, '#ucapan-list', { start: 'top 88%', stagger: 0.07, duration: 0.5, ease: 'power2.out' });

  animIn('.penutup-bingkai', { opacity: 0, y: 36, scale: 0.92 }, '.penutup-bingkai', {
    start: 'top 86%', duration: 0.75, ease: 'power3.out'
  });
  animIn('#doa', { opacity: 0, y: 32, scale: 0.95 }, '#doa', { start: 'top 86%', duration: 0.68, ease: 'power3.out' });
  animIn('#doa p', { opacity: 0, y: 14 }, '#doa', {
    start: 'top 84%', stagger: 0.08, duration: 0.5, ease: 'power2.out'
  });
  const tutupEl = document.getElementById('tutup');
  if (tutupEl) {
    animIn(tutupEl, { opacity: 0, y: 16 }, tutupEl, {
      start: 'top 90%', duration: 0.55, ease: 'power2.out'
    });
  }
  animIn('.penutup .nama', { opacity: 0, y: 18, scale: 0.94 }, '.penutup .nama', {
    start: 'top 96%', duration: 0.65, ease: 'power3.out'
  });

  requestAnimationFrame(() => ScrollTrigger.refresh());

  gsap.utils.toArray('.hitung-hiasan, .ucapan-hiasan, #acara .acara-asset').forEach(el => {
    const tw = gsap.fromTo(el, { y: -18 }, {
      y: 18, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.4 }
    });
    kontenTweens.push(tw);
  });
}

/* ====== Idle Cue (Petunjuk Scroll Muncul Lagi Saat Diam di Hero) ====== */
const scrollHintEl = document.getElementById('scroll-hint');
const scrollHintTextEl = scrollHintEl?.querySelector('.scroll-hint-text');
const scrollHintArrowEl = scrollHintEl?.querySelector('.scroll-hint-arrow');
const isTouchDevice = matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window && navigator.maxTouchPoints > 0);
let scrollHintTimer = null;

function getHeroProgress() {
  if (tl) return tl.progress();
  const hero = document.getElementById('hero');
  if (!hero) return 1;
  const max = Math.max(1, hero.offsetHeight - window.innerHeight);
  return Math.max(0, Math.min(1, (window.scrollY - hero.offsetTop) / max));
}

function isInHeroArea() {
  if (document.body.classList.contains('terkunci') || document.getElementById('dev-panel')) return false;
  const hero = document.getElementById('hero');
  if (!hero) return false;
  const rect = hero.getBoundingClientRect();
  return rect.top <= window.innerHeight * 0.45 && rect.bottom > window.innerHeight * 1.08 && getHeroProgress() < 0.90;
}

function updateScrollHintLabel() {
  if (!scrollHintEl || !scrollHintTextEl || !scrollHintArrowEl) return;
  const p = getHeroProgress();
  scrollHintEl.dataset.dir = isTouchDevice ? 'up' : 'down';
  scrollHintArrowEl.textContent = isTouchDevice ? '↑' : '↓';
  if (p < 0.25) {
    scrollHintTextEl.textContent = isTouchDevice ? 'Klik untuk masuk' : 'klik bawah untuk masuk';
  } else if (p < 0.56) {
    scrollHintTextEl.textContent = isTouchDevice ? 'Klik untuk buka pintu' : 'klik untuk buka pintu';
  } else {
    scrollHintTextEl.textContent = isTouchDevice ? 'Klik tombol ini' : 'klik button ini';
  }
}

function hideScrollHint() {
  scrollHintEl?.classList.add('is-hidden');
}

function showScrollHintIfNeeded() {
  if (!scrollHintEl) return;
  if (!isInHeroArea()) {
    hideScrollHint();
    return;
  }
  updateScrollHintLabel();
  scrollHintEl.classList.remove('is-hidden');
}

function scheduleScrollHintIdle() {
  clearTimeout(scrollHintTimer);
  if (!isInHeroArea()) {
    hideScrollHint();
    return;
  }
  scrollHintTimer = setTimeout(showScrollHintIfNeeded, 600);
}

const onScrollHintActivity = () => {
  if (isEnteringHero) {
    if (getHeroProgress() >= 0.42) showScrollHintIfNeeded();
    else hideScrollHint();
    return;
  }
  hideScrollHint();
  scheduleScrollHintIdle();
};
if (lenis) lenis.on('scroll', onScrollHintActivity);
addEventListener('scroll', onScrollHintActivity, { passive: true });
scrollHintEl?.addEventListener('click', () => {
  const hero = document.getElementById('hero');
  if (!hero) return;
  clearTimeout(enterHeroTimer);
  isEnteringHero = false;
  hideScrollHint();
  const maxScroll = Math.max(0, hero.offsetHeight - window.innerHeight);
  const target = hero.offsetTop + maxScroll;
  const remaining = Math.max(0, 1 - getHeroProgress());
  const dur = reduce ? 0 : Math.max(1.0, Math.min(2.2, remaining * 3.4));
  if (lenis) {
    lenis.scrollTo(target, {
      duration: dur,
      easing: t => 1 - Math.pow(1 - t, 3),
      force: true
    });
  } else {
    window.scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' });
  }
});

let postHeroInitialized = false;
function ensurePostHeroInit() {
  if (postHeroInitialized) return;
  postHeroInitialized = true;
  buildPemandu();
  buildKontenScroll();
}

window.__DEV = {
  tl,
  lenis,
  idleTweens,
  animConfig: ANIM_CONFIG,
  config: CONFIG,
  mpLayers: MP_LAYERS,
  acaraAssets: ACARA_ASSETS,
  paused: false,
  rebuildTimeline: buildTimeline,
  rebuildIdle: buildIdle,
  rebuildKontenScroll: buildKontenScroll,
  clearKontenScroll,
  renderContent,
  formatNamaTamu,
  tick
};

if ('requestIdleCallback' in window) {
  requestIdleCallback(() => ensurePostHeroInit(), { timeout: 1200 });
} else {
  setTimeout(ensurePostHeroInit, 200);
}
