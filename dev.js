(() => {
  'use strict';

  const STORAGE_KEY = 'undangan-melayu1-dev-v6';
  try {
    ['undangan-melayu1-dev-v1', 'undangan-melayu1-dev-v2', 'undangan-melayu1-dev-v3', 'undangan-melayu1-dev-v4', 'undangan-melayu1-dev-v5']
      .forEach(k => localStorage.removeItem(k));
  } catch {}

  const ASSETS = [
    'bg-gunung.webp',
    'bunga-kecil-1.webp',
    'bunga kecil 2.png',
    'bunga-kecil-3.webp',
    'bunga-depan-kanan.webp',
    'bunga-merah-r.webp',
    'bunga-merah.webp',
    'bunga-vintage-daun.webp',
    'daun-kecil.webp',
    'daun-vintage-r.webp',
    'daun-vintage.webp',
    'kelapa-antik-r.webp',
    'kelapa-antik.webp',
    'kuning-1-r.webp',
    'kuning-1.webp',
    'kuning-2.webp',
    'kupu-1.webp',
    'kupu-2.webp',
    'kupu-3.webp',
    'Lembar Aset Botani Cat Air Vintage.png',
    'mempelai.webp',
    'motif-atas.webp',
    'motif-atas2 (2).png',
    'motif-atas2.png',
    'motif-kain.webp',
    'palem-antik-r.webp',
    'palem-antik.webp',
    'Pasangan Pengantin Adat dalam Bingkai Ornamen.png',
    'penutup-mempelai.webp',
    'peony-kanan.webp',
    'peony-kiri.webp',
    'peony-tengah.webp',
    'pintu-kanan.webp',
    'pintu-kiri.webp',
    'pisang-botani-r.webp',
    'pisang-botani.webp',
    'pohon-pisang.webp',
    'rumah-adat.webp',
    'rumahadat.webp',
    'rumput.webp'
  ];

  const HERO_LAYERS = [
    { id: 'bg', sel: '.bg', name: 'Background Gunung', kind: 'img', asset: 'bg-gunung.webp', xProp: 'left', xVal: 0, yProp: 'top', yVal: 0, sizeProp: 'width', sizeVal: 100, opacity: 1, zIndex: -20, locked: true },
    { id: 'j-kiri', sel: '.j-kiri', name: 'Kelapa Jauh Kiri', kind: 'img', asset: 'kelapa-antik.webp', xProp: 'left', xVal: -6, yProp: 'top', yVal: 20, sizeProp: 'width', sizeVal: 40, opacity: 0.3, zIndex: '' },
    { id: 'j-kanan', sel: '.j-kanan', name: 'Kelapa Jauh Kanan', kind: 'img', asset: 'kelapa-antik-r.webp', xProp: 'right', xVal: -6, yProp: 'top', yVal: 20, sizeProp: 'width', sizeVal: 40, opacity: 0.3, zIndex: '' },
    { id: 'ps-kiri', sel: '.ps-kiri', name: 'Pisang Kiri', kind: 'img', asset: 'pisang-botani.webp', xProp: 'left', xVal: -8, yProp: 'bottom', yVal: 16, sizeProp: 'width', sizeVal: 38, opacity: 0.4, zIndex: '' },
    { id: 'ps-kanan', sel: '.ps-kanan', name: 'Pisang Kanan', kind: 'img', asset: 'pisang-botani-r.webp', xProp: 'right', xVal: -8, yProp: 'bottom', yVal: 16, sizeProp: 'width', sizeVal: 38, opacity: 0.4, zIndex: '' },
    { id: 'rumput', sel: '.rumput', name: 'Rumput', kind: 'img', asset: 'rumput.webp', xProp: 'left', xVal: -4.5, yProp: 'top', yVal: 52.5, sizeProp: 'width', sizeVal: 112.5, opacity: 1, zIndex: -1, origin: '50% 60%' },
    { id: 'istana', sel: '.istana', name: 'Rumah Adat', kind: 'istana', asset: 'rumah-adat.webp', xProp: 'left', xVal: 5, yProp: 'bottom', yVal: 5, sizeProp: 'width', sizeVal: 91.5, opacity: 1, zIndex: 0, origin: '48.75% 70.1%' },
    { id: 'kabut', sel: '.kabut', name: 'Kabut Overlay', kind: 'overlay', asset: '', xProp: 'left', xVal: 0, yProp: 'top', yVal: 0, sizeProp: null, sizeVal: 100, opacity: 1, zIndex: '', locked: true },
    { id: 'a-kiri', sel: '.a-kiri', name: 'Palem Atas Kiri', kind: 'atas', asset: 'palem-antik.webp', xProp: 'left', xVal: -44, yProp: 'top', yVal: -2.5, sizeProp: 'width', sizeVal: 78, opacity: 1, zIndex: '', rot: 44, baseRot: 44 },
    { id: 'a-kanan', sel: '.a-kanan', name: 'Palem Atas Kanan', kind: 'atas', asset: 'palem-antik-r.webp', xProp: 'right', xVal: -46.5, yProp: 'top', yVal: -2, sizeProp: 'width', sizeVal: 78, opacity: 1, zIndex: 1, rot: -29, baseRot: -29 },
    { id: 'pita', sel: '.pita', name: 'List Atas (Pita)', kind: 'bgimg', asset: 'motif-atas.webp', xProp: 'left', xVal: 0, yProp: 'top', yVal: 0, sizeProp: 'heightPx', sizeVal: 28, opacity: 0.95, zIndex: '' },
    { id: 'k-kiri', sel: '.k-kiri', name: 'Bunga Kuning Kiri', kind: 'img', asset: 'kuning-1.webp', xProp: 'left', xVal: -3, yProp: 'top', yVal: 41, sizeProp: 'width', sizeVal: 24, opacity: 1, zIndex: '', origin: '5% 85%' },
    { id: 'k-kanan', sel: '.k-kanan', name: 'Bunga Kuning Kanan', kind: 'img', asset: 'kuning-1.webp', xProp: 'right', xVal: -8, yProp: 'top', yVal: 52.5, sizeProp: 'width', sizeVal: 24, opacity: 1, zIndex: '', origin: '95% 85%' },
    { id: 'd-kiri', sel: '.d-kiri', name: 'Daun Bawah Kiri', kind: 'img', asset: 'daun-vintage.webp', xProp: 'left', xVal: -3.5, yProp: 'bottom', yVal: 2.5, sizeProp: 'width', sizeVal: 34, opacity: 0.99, zIndex: 0, origin: '20% 105%' },
    { id: 'd-kanan', sel: '.d-kanan', name: 'Daun Bawah Kanan', kind: 'img', asset: 'daun-vintage-r.webp', xProp: 'right', xVal: 8, yProp: 'bottom', yVal: -1.5, sizeProp: 'width', sizeVal: 34, opacity: 1, zIndex: 1, origin: '80% 105%' },
    { id: 'm-kiri', sel: '.m-kiri', name: 'Bunga Merah Kiri', kind: 'img', asset: 'bunga-merah.webp', xProp: 'left', xVal: -3.5, yProp: 'bottom', yVal: 14, sizeProp: 'width', sizeVal: 15, opacity: 1, zIndex: 7 },
    { id: 'm-kanan', sel: '.m-kanan', name: 'Bunga Merah Kanan', kind: 'img', asset: 'bunga-merah-r.webp', xProp: 'right', xVal: -9.5, yProp: 'bottom', yVal: 4, sizeProp: 'width', sizeVal: 20.5, opacity: 1, zIndex: 2, rot: -14, baseRot: -14 },
    { id: 'p-kiri', sel: '.p-kiri', name: 'Peony Kiri', kind: 'img', asset: 'peony-tengah.webp', xProp: 'left', xVal: -4.5, yProp: 'bottom', yVal: -10, sizeProp: 'width', sizeVal: 40, opacity: 1, zIndex: 3, origin: '20% 105%' },
    { id: 'p-kanan', sel: '.p-kanan', name: 'Peony Kanan', kind: 'img', asset: 'peony-kanan.webp', xProp: 'right', xVal: -1, yProp: 'bottom', yVal: 3.5, sizeProp: 'width', sizeVal: 20, opacity: 1, zIndex: '', rot: -31, baseRot: -31 },
    { id: 'p-depan', sel: '.p-depan', name: 'Bunga Depan Kanan', kind: 'img', asset: 'bunga-depan-kanan.webp', xProp: 'right', xVal: -11.5, yProp: 'bottom', yVal: -6, sizeProp: 'width', sizeVal: 44, opacity: 1, zIndex: 9, rot: -14, baseRot: -14, origin: '80% 105%' },
    { id: 'p-tengah', sel: '.p-tengah', name: 'Peony Tengah', kind: 'img', asset: 'kuning-2.webp', xProp: 'left', xVal: 25.5, yProp: 'bottom', yVal: -6.5, sizeProp: 'width', sizeVal: 24.5, opacity: 1, zIndex: '', rot: 15, baseRot: 15 },
    { id: 'p-vintage', sel: '.p-vintage', name: 'Bunga Vintage Bawah', kind: 'img', asset: 'bunga-vintage-daun.webp', xProp: 'left', xVal: -14.5, yProp: 'bottom', yVal: 2.5, sizeProp: 'width', sizeVal: 27, opacity: 1, zIndex: 9 },
    { id: 'k1', sel: '.k1', name: 'Kupu-kupu 1', kind: 'img', asset: 'kupu-1.webp', xProp: 'left', xVal: 84.5, yProp: 'top', yVal: 42, sizeProp: 'width', sizeVal: 8, opacity: 1, zIndex: '' },
    { id: 'k2', sel: '.k2', name: 'Kupu-kupu 2', kind: 'img', asset: 'kupu-2.webp', xProp: 'left', xVal: 17, yProp: 'top', yVal: 50, sizeProp: 'width', sizeVal: 8, opacity: 1, zIndex: '' },
    { id: 'k3', sel: '.k3', name: 'Kupu-kupu 3', kind: 'img', asset: 'kupu-3.webp', xProp: 'left', xVal: 46, yProp: 'top', yVal: 80, sizeProp: 'width', sizeVal: 8, opacity: 1, zIndex: '' },
    { id: 'judul', sel: '.judul', name: 'Teks Judul', kind: 'text', asset: '', xProp: 'left', xVal: 25, yProp: 'top', yVal: 36, sizeProp: null, sizeVal: 100, opacity: 1, zIndex: 10 }
  ];

  const MP_LAYERS_DEF = [
    { id: 'mp-d-kiri', sel: '.mp-d-kiri', name: 'Daun Atas Kiri', kind: 'img', asset: 'daun-vintage.webp', xProp: 'left', xVal: 1, yProp: 'top', yVal: 21, sizeProp: 'width', sizeVal: 30, opacity: 1, zIndex: 1, rot: -18, baseRot: -18, origin: '70% 80%' },
    { id: 'mp-d-kanan', sel: '.mp-d-kanan', name: 'Daun Atas Kanan', kind: 'img', asset: 'daun-vintage-r.webp', xProp: 'right', xVal: 4, yProp: 'top', yVal: 8.5, sizeProp: 'width', sizeVal: 30, opacity: 1, zIndex: 1, rot: 18, baseRot: 18, origin: '30% 80%' },
    { id: 'mp-k-kiri', sel: '.mp-k-kiri', name: 'Kuning Kiri', kind: 'img', asset: 'kuning-1.webp', xProp: 'left', xVal: 8, yProp: 'top', yVal: 38, sizeProp: 'width', sizeVal: 26, opacity: 1, zIndex: 3, origin: '85% 65%' },
    { id: 'mp-k-kanan', sel: '.mp-k-kanan', name: 'Kuning Kanan', kind: 'img', asset: 'kuning-1-r.webp', xProp: 'right', xVal: 0.5, yProp: 'top', yVal: 35.5, sizeProp: 'width', sizeVal: 26, opacity: 1, zIndex: 3, origin: '15% 65%' },
    { id: 'mempelai-foto', sel: '.mempelai-foto', name: 'Bingkai Mempelai', kind: 'img', asset: 'mempelai.webp', xProp: 'left', xVal: 1, yProp: 'top', yVal: 1, sizeProp: 'width', sizeVal: 82, opacity: 1, zIndex: 2, main: true },
    { id: 'mp-m-kiri', sel: '.mp-m-kiri', name: 'Merah Kiri', kind: 'img', asset: 'bunga-merah.webp', xProp: 'left', xVal: 12, yProp: 'bottom', yVal: 24, sizeProp: 'width', sizeVal: 20, opacity: 1, zIndex: 3, rot: -55, baseRot: -55, origin: '70% 85%' },
    { id: 'mp-m-kanan', sel: '.mp-m-kanan', name: 'Merah Kanan', kind: 'img', asset: 'bunga-merah-r.webp', xProp: 'right', xVal: 14, yProp: 'bottom', yVal: 25.5, sizeProp: 'width', sizeVal: 20, opacity: 1, zIndex: 3, rot: 86, baseRot: 86, origin: '30% 85%' },
    { id: 'mp-p-kiri', sel: '.mp-p-kiri', name: 'Peony Kiri', kind: 'img', asset: 'peony-tengah.webp', xProp: 'left', xVal: 12.5, yProp: 'bottom', yVal: 5.5, sizeProp: 'width', sizeVal: 26.5, opacity: 1, zIndex: 3, rot: 6, baseRot: 6, origin: '50% 90%' },
    { id: 'mp-p-kanan', sel: '.mp-p-kanan', name: 'Bunga Kanan', kind: 'img', asset: 'bunga-depan-kanan.webp', xProp: 'right', xVal: 10.5, yProp: 'bottom', yVal: 4, sizeProp: 'width', sizeVal: 35, opacity: 1, zIndex: 3, rot: -36, baseRot: -36, origin: '50% 90%' },
    { id: 'mp-p-tengah', sel: '.mp-p-tengah', name: 'Kuning Tengah', kind: 'img', asset: 'bunga-kecil-1.webp', xProp: 'left', xVal: 40, yProp: 'bottom', yVal: -4, sizeProp: 'width', sizeVal: 23, opacity: 1, zIndex: 4, rot: -33, baseRot: -33, origin: '50% 90%' }
  ];

  const ACARA_LAYERS_DEF = [
    { id: 'ac-kanan-atas', sel: '.ac-kanan-atas', name: 'Acara Kuning Kanan Atas', kind: 'img', asset: 'kuning-1-r.webp', xProp: 'right', xVal: -3.5, yProp: 'top', yVal: -1, sizeProp: 'width', sizeVal: 23, opacity: 0.9, zIndex: 1, rot: -10, baseRot: -10, origin: '85% 10%' },
    { id: 'ac-merah-kiri', sel: '.ac-merah-kiri', name: 'Acara Merah Kiri', kind: 'img', asset: 'bunga-merah.webp', xProp: 'left', xVal: -4, yProp: 'top', yVal: 47, sizeProp: 'width', sizeVal: 16, opacity: 1, zIndex: 3, rot: 24, baseRot: 24, origin: '20% 80%' },
    { id: 'ac-merah-kanan', sel: '.ac-merah-kanan', name: 'Acara Merah Kanan', kind: 'img', asset: 'bunga-merah-r.webp', xProp: 'right', xVal: -4, yProp: 'top', yVal: 47, sizeProp: 'width', sizeVal: 16, opacity: 1, zIndex: 3, rot: -24, baseRot: -24, origin: '80% 80%' },
    { id: 'ac-bawah-kiri', sel: '.ac-bawah-kiri', name: 'Acara Peony Bawah Kiri', kind: 'img', asset: 'peony-tengah.webp', xProp: 'left', xVal: -5, yProp: 'bottom', yVal: -2, sizeProp: 'width', sizeVal: 27, opacity: 1, zIndex: 3, rot: 12, baseRot: 12, origin: '20% 90%' },
    { id: 'ac-bawah-kanan', sel: '.ac-bawah-kanan', name: 'Acara Peony Bawah Kanan', kind: 'img', asset: 'bunga-depan-kanan.webp', xProp: 'right', xVal: -6, yProp: 'bottom', yVal: -2.5, sizeProp: 'width', sizeVal: 31, opacity: 1, zIndex: 3, rot: -8, baseRot: -8, origin: '80% 90%' }
  ];

  const EXTRA_LAYERS_DEF = [
    { id: 'hitung-hiasan', sel: '.hitung-hiasan', containerSel: '.sec-hitung', name: 'Bunga Hitung Mundur', kind: 'img', asset: 'kuning-1-r.webp', xProp: 'right', xVal: -2.5, yProp: 'top', yVal: -3.5, sizeProp: 'width', sizeVal: 21, opacity: 0.88, zIndex: 0, rot: 10, baseRot: 10, origin: '90% 10%' },
    { id: 'ucapan-hiasan', sel: '.ucapan-hiasan', containerSel: '.sec-ucapan', name: 'Bunga Ucapan', kind: 'img', asset: 'kuning-1.webp', xProp: 'left', xVal: -3.5, yProp: 'top', yVal: 1.5, sizeProp: 'width', sizeVal: 20, opacity: 0.8, zIndex: 0, rot: -14, baseRot: -14, origin: '10% 15%' },
    { id: 'pb-daun-kiri', sel: '.pb-daun-kiri', containerSel: '.penutup-bingkai', name: 'Penutup Daun Kiri', kind: 'img', asset: 'daun-vintage.webp', xProp: 'left', xVal: 2, yProp: 'bottom', yVal: 10, sizeProp: 'width', sizeVal: 28, opacity: 1, zIndex: 1, rot: -18, baseRot: -18, origin: '70% 85%' },
    { id: 'pb-daun-kanan', sel: '.pb-daun-kanan', containerSel: '.penutup-bingkai', name: 'Penutup Daun Kanan', kind: 'img', asset: 'daun-vintage-r.webp', xProp: 'right', xVal: 2, yProp: 'bottom', yVal: 10, sizeProp: 'width', sizeVal: 28, opacity: 1, zIndex: 1, rot: 18, baseRot: 18, origin: '30% 85%' },
    { id: 'penutup-foto', sel: '.penutup-foto', containerSel: '.penutup-bingkai', name: 'Ilustrasi Penutup', kind: 'img', asset: 'penutup-mempelai.webp', xProp: 'left', xVal: 0, yProp: 'top', yVal: 0, sizeProp: 'width', sizeVal: 82, opacity: 1, zIndex: 2, main: true },
    { id: 'pb-kiri', sel: '.pb-kiri', containerSel: '.penutup-bingkai', name: 'Penutup Peony Kiri', kind: 'img', asset: 'peony-tengah.webp', xProp: 'left', xVal: 4, yProp: 'bottom', yVal: -2, sizeProp: 'width', sizeVal: 34, opacity: 1, zIndex: 3, origin: '50% 90%' },
    { id: 'pb-kanan', sel: '.pb-kanan', containerSel: '.penutup-bingkai', name: 'Penutup Bunga Kanan', kind: 'img', asset: 'bunga-depan-kanan.webp', xProp: 'right', xVal: 2, yProp: 'bottom', yVal: -3, sizeProp: 'width', sizeVal: 36, opacity: 1, zIndex: 3, origin: '50% 90%' },
    { id: 'pb-tengah', sel: '.pb-tengah', containerSel: '.penutup-bingkai', name: 'Penutup Kuning Tengah', kind: 'img', asset: 'kuning-2.webp', xProp: 'left', xVal: 33, yProp: 'bottom', yVal: -4, sizeProp: 'width', sizeVal: 34, opacity: 1, zIndex: 4, origin: '50% 90%' }
  ];

  const THEME_DEFAULTS = {
    '--krem': '#F4EFE6',
    '--marun': '#6D131B',
    '--marun-gelap': '#4A0B11',
    '--emas': '#C9A24B',
    '--emas-terang': '#E3C16E',
    '--sage': '#7E8F6A'
  };

  function readCssRuleProps(sel) {
    const out = {};
    for (const sheet of document.styleSheets) {
      let rules;
      try { rules = sheet.cssRules; } catch { continue; }
      if (!rules) continue;
      for (const r of rules) {
        if (r.selectorText !== sel) continue;
        const st = r.style;
        if (sel === '.bg') {
          if (st.left && st.left.endsWith('%')) { out.xProp = 'left'; out.xVal = parseFloat(st.left) || 0; }
          else if (st.right && st.right.endsWith('%')) { out.xProp = 'right'; out.xVal = parseFloat(st.right) || 0; }
          if (st.top && st.top.endsWith('%')) { out.yProp = 'top'; out.yVal = parseFloat(st.top) || 0; }
          else if (st.bottom && st.bottom.endsWith('%')) { out.yProp = 'bottom'; out.yVal = parseFloat(st.bottom) || 0; }
          if (st.width && st.width.endsWith('%')) out.sizeVal = parseFloat(st.width) || 100;
        } else {
          if (sel === '.judul') {
            const hasMarginAuto = (st.marginInlineStart === 'auto' && st.marginInlineEnd === 'auto')
              || (st.marginLeft === 'auto' && st.marginRight === 'auto')
              || (st.left === '0px' && st.right === '0px');
            if (hasMarginAuto) {
              out.customX = false;
            } else {
              if (st.left && st.left !== 'auto') { out.xProp = 'left'; out.xVal = parseFloat(st.left) || 0; out.customX = true; }
              else if (st.right && st.right !== 'auto') { out.xProp = 'right'; out.xVal = parseFloat(st.right) || 0; out.customX = true; }
            }
          } else {
            if (st.left && st.left !== 'auto') { out.xProp = 'left'; out.xVal = parseFloat(st.left) || 0; }
            else if (st.right && st.right !== 'auto') { out.xProp = 'right'; out.xVal = parseFloat(st.right) || 0; }
          }
          if (st.top && st.top !== 'auto') { out.yProp = 'top'; out.yVal = parseFloat(st.top) || 0; }
          else if (st.bottom && st.bottom !== 'auto') { out.yProp = 'bottom'; out.yVal = parseFloat(st.bottom) || 0; }
          if (sel === '.pita') {
            if (st.height && st.height.endsWith('px')) out.sizeVal = parseFloat(st.height) || 28;
            const mBg = st.backgroundImage && st.backgroundImage.match(/assets\/([^"')]+)/i);
            if (mBg) {
              try { out.asset = decodeURIComponent(mBg[1]); } catch { out.asset = mBg[1]; }
            }
          } else if (st.width) {
            out.sizeVal = parseFloat(st.width) || 30;
          }
        }
        if (st.opacity) out.opacity = parseFloat(st.opacity);
        if (st.zIndex) out.zIndex = parseInt(st.zIndex, 10);
        if (st.visibility === 'hidden') out.hidden = true;
        if (st.rotate && st.rotate !== 'none') out.rot = parseFloat(st.rotate) || 0;
        if (st.scale && st.scale !== 'none') {
          const parts = st.scale.trim().split(/\s+/).map(Number);
          out.flipX = (parts[0] ?? 1) < 0;
          out.flipY = (parts[1] ?? 1) < 0;
        }
        if (st.transformOrigin) out.origin = st.transformOrigin;
      }
    }
    return out;
  }

  function extractAssetName(src) {
    if (!src) return '';
    const m = String(src).match(/(?:^|\/)assets\/([^?#]+)/i);
    if (!m) return '';
    try { return decodeURIComponent(m[1]); } catch { return m[1]; }
  }

  function hydrateBuiltInLayers() {
    for (const l of HERO_LAYERS) {
      const p = readCssRuleProps(l.sel);
      Object.assign(l, p);
      l.zIndex = p.zIndex !== undefined ? p.zIndex : '';
      l.rot = p.rot ?? 0;
      l.baseRot = p.rot ?? 0;
      l.flipX = !!p.flipX;
      l.flipY = !!p.flipY;
      l.hidden = !!p.hidden;
      if (l.kind === 'atas') {
        const a = extractAssetName(document.querySelector(`#hero .stage ${l.sel} img`)?.getAttribute('src'));
        if (a) l.asset = a;
      } else if (l.kind === 'istana') {
        const a = extractAssetName(document.querySelector('#hero .stage .istana-img')?.getAttribute('src'));
        if (a) l.asset = a;
      } else if (l.kind === 'img') {
        const a = extractAssetName(document.querySelector(`#hero .stage ${l.sel}`)?.getAttribute('src'));
        if (a) l.asset = a;
      }
    }
    const mpMap = Object.fromEntries((window.__DEV?.mpLayers || []).map(x => [x.id, extractAssetName(x.src)]));
    for (const l of MP_LAYERS_DEF) {
      const p = readCssRuleProps(l.sel);
      Object.assign(l, p);
      l.zIndex = p.zIndex !== undefined ? p.zIndex : '';
      l.rot = p.rot ?? 0;
      l.baseRot = p.rot ?? 0;
      l.flipX = !!p.flipX;
      l.flipY = !!p.flipY;
      l.hidden = !!p.hidden;
      if (mpMap[l.id]) l.asset = mpMap[l.id];
    }
    const acMap = Object.fromEntries((window.__DEV?.acaraAssets || []).map(x => [x.id, extractAssetName(x.src)]));
    for (const l of ACARA_LAYERS_DEF) {
      const p = readCssRuleProps(l.sel);
      Object.assign(l, p);
      l.zIndex = p.zIndex !== undefined ? p.zIndex : '';
      l.rot = p.rot ?? 0;
      l.baseRot = p.rot ?? 0;
      l.flipX = !!p.flipX;
      l.flipY = !!p.flipY;
      l.hidden = !!p.hidden;
      if (acMap[l.id]) l.asset = acMap[l.id];
    }
    for (const l of EXTRA_LAYERS_DEF) {
      const p = readCssRuleProps(l.sel);
      Object.assign(l, p);
      l.zIndex = p.zIndex !== undefined ? p.zIndex : '';
      l.rot = p.rot ?? 0;
      l.baseRot = p.rot ?? 0;
      l.flipX = !!p.flipX;
      l.flipY = !!p.flipY;
      l.hidden = !!p.hidden;
      const el = document.querySelector(`${l.containerSel || '.penutup-bingkai'} ${l.sel}`);
      const a = extractAssetName(el?.getAttribute('src'));
      if (a) l.asset = a;
    }
  }
  hydrateBuiltInLayers();

  const INITIAL_ANIM = JSON.parse(JSON.stringify(window.__DEV?.animConfig || { scrub: 1, idleSpeed: 1, layers: {} }));
  const HERO_DEFAULTS = Object.fromEntries(HERO_LAYERS.map(l => [l.id, { rot: 0, flipX: false, flipY: false, ...l }]));
  const MP_DEFAULTS = Object.fromEntries(MP_LAYERS_DEF.map(l => [l.id, { rot: 0, flipX: false, flipY: false, ...l }]));
  const ACARA_DEFAULTS = Object.fromEntries(ACARA_LAYERS_DEF.map(l => [l.id, { rot: 0, flipX: false, flipY: false, ...l }]));
  const EXTRA_DEFAULTS = Object.fromEntries(EXTRA_LAYERS_DEF.map(l => [l.id, { rot: 0, flipX: false, flipY: false, ...l }]));
  const isKupuAsset = asset => /^kupu-/i.test(asset || '');
  function defaultHeroAnimForAsset(asset) {
    return isKupuAsset(asset)
      ? { intro: 'pop', ease: 'back.out(1.6)', at: 0.28, dur: 0.12, idle: 'kupu', amp: 5, idleDur: 3.8 }
      : { intro: 'bawah', ease: 'back.out(1.25)', at: 0.28, dur: 0.17, idle: 'goyang', amp: 4.2, idleDur: 3.1 };
  }

  const state = loadState();
  const hasStoredCustom = {
    hero: Array.isArray(state.heroCustom),
    mempelai: Array.isArray(state.mpCustom),
    acara: Array.isArray(state.acaraCustom),
    extra: Array.isArray(state.extraCustom)
  };
  if (!state.hero || typeof state.hero !== 'object') state.hero = {};
  if (!Array.isArray(state.heroCustom)) state.heroCustom = [];
  if (!state.mp || typeof state.mp !== 'object') state.mp = {};
  if (!Array.isArray(state.mpCustom)) state.mpCustom = [];
  if (!state.acara || typeof state.acara !== 'object') state.acara = {};
  if (!Array.isArray(state.acaraCustom)) state.acaraCustom = [];
  if (!state.extra || typeof state.extra !== 'object') state.extra = {};
  if (!Array.isArray(state.extraCustom)) state.extraCustom = [];
  if (!state.anim || typeof state.anim !== 'object') state.anim = {};
  if (!state.theme || typeof state.theme !== 'object') state.theme = {};
  if (!state.config || typeof state.config !== 'object') state.config = null;

  const diskCustomIds = {
    hero: new Set(),
    mempelai: new Set(),
    acara: new Set(),
    extra: new Set()
  };

  function hydrateSavedCustomLayers() {
    document.querySelectorAll('#hero .stage > img.layer').forEach(el => {
      const id = [...el.classList].find(c => /^custom-\d+$/.test(c));
      if (!id || HERO_DEFAULTS[id]) return;
      diskCustomIds.hero.add(id);
      if (hasStoredCustom.hero || state.heroCustom.some(c => c.id === id)) return;
      const n = parseInt(id.replace('custom-', ''), 10) || 1;
      const asset = extractAssetName(el.getAttribute('src')) || 'peony-tengah.webp';
      const p = readCssRuleProps(`.${id}`);
      state.heroCustom.push({
        id, sel: `.${id}`, name: `Aset Baru ${n}`, kind: 'img', asset,
        xProp: 'left', xVal: 33, yProp: 'bottom', yVal: 14, sizeProp: 'width', sizeVal: 34,
        opacity: 1, zIndex: 9, rot: 0, baseRot: p.rot || 0, flipX: false, flipY: false, origin: '50% 90%',
        ...p, zIndex: p.zIndex !== undefined ? p.zIndex : '', custom: true
      });
    });
    (window.__DEV?.mpLayers || []).forEach(l => {
      if (!/^mp-custom-\d+$/.test(l.id) || MP_DEFAULTS[l.id]) return;
      diskCustomIds.mempelai.add(l.id);
      if (hasStoredCustom.mempelai || state.mpCustom.some(c => c.id === l.id)) return;
      const n = parseInt(l.id.replace('mp-custom-', ''), 10) || 1;
      const asset = extractAssetName(l.src) || 'peony-tengah.webp';
      const p = readCssRuleProps(`.${l.id}`);
      state.mpCustom.push({
        id: l.id, sel: `.${l.id}`, name: `Bunga Baru ${n}`, kind: 'img', asset,
        xProp: 'left', xVal: 35, yProp: 'bottom', yVal: 4, sizeProp: 'width', sizeVal: 30,
        opacity: 1, zIndex: 5, rot: 0, baseRot: p.rot || 0, flipX: false, flipY: false, origin: '50% 90%',
        ...p, zIndex: p.zIndex !== undefined ? p.zIndex : '', custom: true
      });
    });
    (window.__DEV?.acaraAssets || []).forEach(l => {
      if (!/^ac-custom-\d+$/.test(l.id) || ACARA_DEFAULTS[l.id]) return;
      diskCustomIds.acara.add(l.id);
      if (hasStoredCustom.acara || state.acaraCustom.some(c => c.id === l.id)) return;
      const n = parseInt(l.id.replace('ac-custom-', ''), 10) || 1;
      const asset = extractAssetName(l.src) || 'kuning-2.webp';
      const p = readCssRuleProps(`.${l.id}`);
      state.acaraCustom.push({
        id: l.id, sel: `.${l.id}`, name: `Aset Acara ${n}`, kind: 'img', asset,
        xProp: 'right', xVal: 4, yProp: 'top', yVal: 18, sizeProp: 'width', sizeVal: 22,
        opacity: 1, zIndex: 3, rot: 0, baseRot: p.rot || 0, flipX: false, flipY: false, origin: '50% 90%',
        ...p, zIndex: p.zIndex !== undefined ? p.zIndex : '', custom: true
      });
    });
    document.querySelectorAll('.penutup-bingkai img').forEach(el => {
      const id = [...el.classList].find(c => /^pb-custom-\d+$/.test(c));
      if (!id || EXTRA_DEFAULTS[id]) return;
      diskCustomIds.extra.add(id);
      if (hasStoredCustom.extra || state.extraCustom.some(c => c.id === id)) return;
      const n = parseInt(id.replace('pb-custom-', ''), 10) || 1;
      const asset = extractAssetName(el.getAttribute('src')) || 'kuning-2.webp';
      const p = readCssRuleProps(`.${id}`);
      state.extraCustom.push({
        id, sel: `.${id}`, containerSel: '.penutup-bingkai', name: `Bunga Penutup ${n}`, kind: 'img', asset,
        xProp: 'left', xVal: 34, yProp: 'bottom', yVal: 2, sizeProp: 'width', sizeVal: 30,
        opacity: 1, zIndex: 4, rot: 0, baseRot: p.rot || 0, flipX: false, flipY: false, origin: '50% 90%',
        ...p, zIndex: p.zIndex !== undefined ? p.zIndex : '', custom: true
      });
    });
    for (const [arr, set] of [
      [state.heroCustom, diskCustomIds.hero],
      [state.mpCustom, diskCustomIds.mempelai],
      [state.acaraCustom, diskCustomIds.acara],
      [state.extraCustom, diskCustomIds.extra]
    ]) {
      for (const c of arr) {
        c.baseRot = set.has(c.id) ? (readCssRuleProps(c.sel).rot || 0) : 0;
      }
    }
  }
  hydrateSavedCustomLayers();

  let activeTab = 'hero'; // 'hero' | 'mempelai' | 'acara' | 'extra' | 'konten'
  let selectedHeroId = 'p-kiri';
  let selectedMpId = 'mp-p-tengah';
  let selectedAcaraId = 'ac-kanan-atas';
  let selectedExtraId = 'penutup-foto';
  let guidesOn = true;
  let panelOpen = true;
  let pickerOpen = false;
  let dragInfo = null;
  let previewTween = null;
  let savedDirHandle = null;
  let editLocked = true;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return saved && typeof saved === 'object' ? saved : {};
    } catch {
      return {};
    }
  }

  function setsDiffCustom(customArr, diskSet) {
    if (customArr.length !== diskSet.size) return true;
    return customArr.some(c => !diskSet.has(c.id));
  }

  function hasUnsavedState() {
    return !!(
      Object.keys(state.hero).length || setsDiffCustom(state.heroCustom, diskCustomIds.hero) ||
      Object.keys(state.mp).length || setsDiffCustom(state.mpCustom, diskCustomIds.mempelai) ||
      Object.keys(state.acara).length || setsDiffCustom(state.acaraCustom, diskCustomIds.acara) ||
      Object.keys(state.extra).length || setsDiffCustom(state.extraCustom, diskCustomIds.extra) ||
      Object.keys(state.theme).length || state.config ||
      (state.anim && (state.anim.scrub !== undefined || state.anim.idleSpeed !== undefined || Object.keys(state.anim.layers || {}).length))
    );
  }

  function updateDirtyBadge() {
    const saveBtn = document.getElementById('dev-save-file');
    const tip = document.getElementById('dev-dirty-tip');
    const dirty = hasUnsavedState();
    if (saveBtn) {
      saveBtn.textContent = dirty ? '💾 Simpan ke File *' : '💾 Simpan ke File';
    }
    if (tip) {
      tip.style.display = dirty ? 'block' : 'none';
    }
  }

  function saveState() {
    try {
      const cleanMap = obj => {
        const res = {};
        for (const [k, v] of Object.entries(obj)) {
          const copy = { ...v };
          delete copy.localUrl;
          if (Object.keys(copy).length) res[k] = copy;
        }
        return res;
      };
      const out = {
        hero: cleanMap(state.hero),
        heroCustom: state.heroCustom.map(({ localUrl, ...rest }) => rest),
        mp: cleanMap(state.mp),
        mpCustom: state.mpCustom.map(({ localUrl, ...rest }) => rest),
        acara: cleanMap(state.acara),
        acaraCustom: state.acaraCustom.map(({ localUrl, ...rest }) => rest),
        extra: cleanMap(state.extra),
        extraCustom: state.extraCustom.map(({ localUrl, ...rest }) => rest),
        anim: state.anim,
        theme: state.theme,
        config: state.config
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(out));
      updateDirtyBadge();
    } catch {}
  }

  function scopeInfo(tab = activeTab) {
    if (tab === 'mempelai') {
      return {
        tab: 'mempelai',
        base: MP_LAYERS_DEF,
        defaults: MP_DEFAULTS,
        ovMap: state.mp,
        customArr: state.mpCustom,
        container: () => document.querySelector('#mempelai .mempelai-bingkai'),
        containerSel: '#mempelai .mempelai-bingkai',
        selectedId: selectedMpId,
        setSelectedId: id => { selectedMpId = id; }
      };
    }
    if (tab === 'acara') {
      return {
        tab: 'acara',
        base: ACARA_LAYERS_DEF,
        defaults: ACARA_DEFAULTS,
        ovMap: state.acara,
        customArr: state.acaraCustom,
        container: () => document.querySelector('#acara'),
        containerSel: '#acara',
        selectedId: selectedAcaraId,
        setSelectedId: id => { selectedAcaraId = id; }
      };
    }
    if (tab === 'extra') {
      return {
        tab: 'extra',
        base: EXTRA_LAYERS_DEF,
        defaults: EXTRA_DEFAULTS,
        ovMap: state.extra,
        customArr: state.extraCustom,
        container: () => document.querySelector('.penutup-bingkai'),
        containerSel: '.penutup-bingkai',
        selectedId: selectedExtraId,
        setSelectedId: id => { selectedExtraId = id; }
      };
    }
    return {
      tab: 'hero',
      base: HERO_LAYERS,
      defaults: HERO_DEFAULTS,
      ovMap: state.hero,
      customArr: state.heroCustom,
      container: () => document.querySelector('#hero .stage'),
      containerSel: '#hero .stage',
      selectedId: selectedHeroId,
      setSelectedId: id => { selectedHeroId = id; }
    };
  }

  function allLayers(tab = activeTab) {
    const s = scopeInfo(tab);
    return [...s.base, ...s.customArr];
  }

  function getDef(id, tab = activeTab) {
    const s = scopeInfo(tab);
    return s.defaults[id] || s.customArr.find(l => l.id === id);
  }

  function getLayerVal(id, tab = activeTab) {
    const s = scopeInfo(tab);
    const def = getDef(id, tab);
    if (!def) return null;
    return { rot: 0, flipX: false, flipY: false, ...def, ...(s.ovMap[id] || {}) };
  }

  function layerContainer(def, tab = activeTab) {
    if (def?.containerSel) return document.querySelector(def.containerSel);
    return scopeInfo(tab).container();
  }

  function getEl(selOrDef, tab = activeTab) {
    const sel = typeof selOrDef === 'string' ? selOrDef : selOrDef?.sel;
    if (!sel) return null;
    const def = typeof selOrDef === 'string' ? allLayers(tab).find(l => l.sel === sel) : selOrDef;
    const c = layerContainer(def, tab);
    return c ? c.querySelector(sel) : document.querySelector(sel);
  }

  function getImgSrc(layer, tab = activeTab) {
    const v = getLayerVal(layer.id, tab);
    if (v.localUrl) return v.localUrl;
    return v.asset ? `assets/${v.asset}` : '';
  }

  // Inject dev UI & override stylesheets
  const devCss = document.createElement('style');
  devCss.id = 'dev-ui-style';
  devCss.textContent = `
    #dev-pill{position:fixed;bottom:14px;right:14px;z-index:10000;background:#18181b;color:#f4f4f5;border:1px solid #C9A24B;border-radius:999px;padding:8px 14px;font:600 13px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.35);display:flex;align-items:center;gap:6px}
    #dev-panel{position:fixed;top:10px;right:10px;width:364px;max-width:calc(100vw - 20px);max-height:calc(100vh - 20px);z-index:10001;background:#16161a;color:#e4e4f7;border:1px solid #3f3f46;border-radius:10px;box-shadow:0 14px 40px rgba(0,0,0,.5);font:12px/1.4 system-ui,-apple-system,sans-serif;display:flex;flex-direction:column;overflow:hidden}
    @media (max-width:860px){#dev-panel{top:auto;bottom:0;left:0;right:0;width:100%;max-width:100%;max-height:50vh;border-radius:12px 12px 0 0}}
    #dev-panel.hidden{display:none}
    #dev-panel *{box-sizing:border-box}
    #dev-panel button{font:inherit;padding:5px 8px;border-radius:5px;border:1px solid #3f3f46;background:#27272a;color:#f4f4f5;cursor:pointer;letter-spacing:0;box-shadow:none}
    #dev-panel button:hover{background:#3f3f46}
    #dev-panel button.active{background:#C9A24B;color:#18181b;border-color:#C9A24B;font-weight:600}
    #dev-panel button.danger{border-color:#7f1d1d;color:#fca5a5}
    #dev-panel input,#dev-panel select,#dev-panel textarea{font:inherit;background:#27272a;color:#f4f4f5;border:1px solid #3f3f46;border-radius:5px;padding:4px 6px}
    .dev-head{display:flex;align-items:center;justify-content:space-between;padding:8px 11px;background:#1f1f24;border-bottom:1px solid #2e2e36;gap:6px}
    .dev-head b{font-size:13px;color:#E7C873}
    .dev-head-btns{display:flex;gap:4px}
    .dev-tabs{display:flex;flex-wrap:wrap;gap:4px;padding:6px 8px;background:#1a1a1f;border-bottom:1px solid #2e2e36}
    .dev-tab{flex:1 1 30%;padding:5px 4px!important;font-size:11px!important;text-align:center;white-space:nowrap}
    .dev-scrub{padding:8px 11px;border-bottom:1px solid #2e2e36;background:#1a1a1f;display:flex;flex-direction:column;gap:6px}
    .dev-row{display:flex;align-items:center;justify-content:space-between;gap:6px}
    .dev-layers-bar{display:flex;align-items:center;justify-content:space-between;padding:5px 11px;background:#1a1a1f;border-bottom:1px solid #2e2e36;font-size:11px;color:#a1a1aa}
    .dev-layers{max-height:145px;overflow-y:auto;border-bottom:1px solid #2e2e36;padding:4px}
    .dev-layer-item{display:flex;align-items:center;gap:7px;padding:4px 6px;border-radius:6px;cursor:pointer;border:1px solid transparent}
    .dev-layer-item:hover{background:#232329}
    .dev-layer-item.sel{background:#2b2619;border-color:#C9A24B}
    .dev-thumb{width:24px;height:24px;border-radius:4px;background:#27272a;object-fit:contain;flex-shrink:0;border:1px solid #3f3f46}
    .dev-thumb-box{width:24px;height:24px;border-radius:4px;background:#27272a;display:grid;place-items:center;font-size:11px;flex-shrink:0;border:1px solid #3f3f46;color:#a1a1aa}
    .dev-layer-meta{flex:1;min-width:0}
    .dev-layer-name{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#f4f4f5}
    .dev-layer-sub{font-size:10px;color:#a1a1aa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .dev-mini-btn{padding:2px 5px!important;font-size:11px!important;line-height:1.1}
    .dev-body{padding:10px 11px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;flex:1}
    .dev-sec{background:#1d1d22;border:1px solid #2e2e36;border-radius:7px;padding:8px;display:flex;flex-direction:column;gap:7px}
    .dev-sec-title{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#a1a1aa;display:flex;justify-content:space-between;align-items:center}
    #dev-panel .dev-ctrl{display:grid;grid-template-columns:56px 1fr 56px;align-items:center;gap:6px}
    #dev-panel .dev-ctrl label{color:#d4d4d8;font-size:11px}
    #dev-panel .dev-ctrl input[type=range]{padding:0;width:100%;accent-color:#C9A24B;cursor:pointer}
    #dev-panel .dev-ctrl input[type=number]{width:56px;text-align:right}
    .dev-field{display:flex;flex-direction:column;gap:3px}
    .dev-field label{font-size:10px;color:#a1a1aa}
    .dev-field input,.dev-field textarea{width:100%}
    .dev-colors{display:grid;grid-template-columns:1fr 1fr;gap:6px}
    .dev-color-item{display:flex;align-items:center;gap:6px;background:#27272a;padding:4px 6px;border-radius:5px;border:1px solid #3f3f46}
    .dev-color-item input[type=color]{width:24px;height:20px;padding:0;border:0;background:none;cursor:pointer}
    .dev-anchor-btn{padding:2px 6px!important;font-size:10px!important;text-transform:uppercase}
    .dev-gallery{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;max-height:170px;overflow-y:auto;padding:4px;background:#121215;border-radius:6px;border:1px solid #2e2e36}
    .dev-gal-item{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px;border-radius:5px;cursor:pointer;border:1px solid #27272a;background:#1c1c21}
    .dev-gal-item:hover,.dev-gal-item.cur{border-color:#C9A24B;background:#2b2619}
    .dev-gal-item img{width:100%;height:38px;object-fit:contain}
    .dev-gal-item span{font-size:9px;color:#d4d4d8;word-break:break-all;text-align:center;line-height:1.1}
    .dev-foot{padding:8px 11px;background:#1f1f24;border-top:1px solid #2e2e36;display:flex;gap:6px;justify-content:space-between;align-items:center}
    #dev-dirty-tip{display:none;padding:4px 11px;background:#2a220e;color:#fde68a;border-top:1px solid #443714;font-size:10.5px}
    #dev-hover-tag{position:absolute;top:8px;left:8px;z-index:999;background:rgba(24,24,27,.86);color:#E7C873;border:1px solid #C9A24B;padding:3px 8px;border-radius:5px;font:600 11px/1.3 system-ui,sans-serif;pointer-events:none;display:none}
    #dev-center-guide{position:absolute;top:0;bottom:0;left:50%;width:1px;border-left:1px dashed rgba(201,162,75,.55);z-index:998;pointer-events:none;display:none}
    .dev-stage-pick .layer,.dev-stage-pick .judul{pointer-events:auto!important;cursor:move}
    .dev-mp-pick .mp-bunga,.dev-mp-pick .mempelai-foto{pointer-events:auto!important;cursor:move}
    .dev-acara-pick .acara-asset{pointer-events:auto!important;cursor:move}
    .dev-extra-pick .hitung-hiasan,.dev-extra-pick .ucapan-hiasan,.dev-extra-pick .penutup-foto,.dev-extra-pick .penutup-bunga{pointer-events:auto!important;cursor:move}
    .dev-locked{pointer-events:none!important;cursor:default!important}
    .dev-selected-el{outline:2px solid #C9A24B!important;outline-offset:1px}
    .dev-hover-el{outline:1px dashed rgba(56,189,248,.9)!important}
    body.dev-show-reveal #konten .reveal{opacity:1!important;transform:none!important}
    #dev-export-modal{position:fixed;inset:0;z-index:10002;background:rgba(0,0,0,.65);display:none;place-items:center;padding:16px}
    #dev-export-modal.open{display:grid}
    #dev-export-box{background:#18181b;color:#f4f4f5;border:1px solid #C9A24B;border-radius:10px;width:540px;max-width:100%;padding:14px;display:flex;flex-direction:column;gap:10px;font:12px/1.4 system-ui,sans-serif}
    #dev-export-box textarea{width:100%;height:260px;background:#09090b;color:#a7f3d0;border:1px solid #3f3f46;border-radius:6px;padding:10px;font:12px/1.45 ui-monospace,monospace;resize:vertical}
  `;
  document.head.appendChild(devCss);

  const overrideStyle = document.createElement('style');
  overrideStyle.id = 'dev-overrides';
  document.head.appendChild(overrideStyle);

  const stage = document.querySelector('#hero .stage');
  const hoverTag = document.createElement('div');
  hoverTag.id = 'dev-hover-tag';
  const centerGuide = document.createElement('div');
  centerGuide.id = 'dev-center-guide';
  stage.appendChild(hoverTag);
  stage.appendChild(centerGuide);

  const pill = document.createElement('button');
  pill.id = 'dev-pill';
  pill.type = 'button';
  pill.textContent = '🛠 Dev Mode';
  document.body.appendChild(pill);

  const panel = document.createElement('aside');
  panel.id = 'dev-panel';
  panel.innerHTML = `
    <div class="dev-head">
      <b>🛠 Dev Mode</b>
      <div class="dev-head-btns">
        <button id="dev-pause" type="button" title="Pause goyang bunga, kupu & parallax">⏸ Pause</button>
        <button id="dev-guides" type="button" class="active" title="Tampilkan garis bantu & highlight">📐 Guides</button>
        <button id="dev-close" type="button" title="Tutup panel (Alt+D)">✕</button>
      </div>
    </div>
    <div class="dev-tabs">
      <button type="button" class="dev-tab active" data-tab="hero">🏠 Hero</button>
      <button type="button" class="dev-tab" data-tab="mempelai">💍 Mempelai</button>
      <button type="button" class="dev-tab" data-tab="acara">📅 Acara</button>
      <button type="button" class="dev-tab" data-tab="extra">🌸 Lainnya</button>
      <button type="button" class="dev-tab" data-tab="konten">📝 Teks &amp; Link</button>
    </div>
    <div id="dev-hero-bar" class="dev-scrub">
      <div class="dev-row">
        <span style="color:#a1a1aa">Timeline: <b id="dev-prog-lbl" style="color:#E7C873">50%</b></span>
        <div style="display:flex;gap:4px">
          <button id="dev-play-intro" type="button" class="dev-mini-btn" title="Putar skenario lengkap 0% ke 100%">▶ Play</button>
          <button id="dev-lock-scroll" type="button" class="dev-mini-btn active" title="Kunci timeline agar tidak berubah saat scroll">🔒 Edit</button>
          <button id="dev-go-door" type="button" class="dev-mini-btn">Pintu</button>
          <button id="dev-go-hero" type="button" class="dev-mini-btn">Nama</button>
          <button id="dev-go-cover" type="button" class="dev-mini-btn">Cover</button>
        </div>
      </div>
      <input id="dev-prog" type="range" min="0" max="100" value="50" step="1" style="width:100%;accent-color:#C9A24B">
      <div class="dev-ctrl" style="grid-template-columns:72px 1fr 48px">
        <label style="font-size:10px;color:#a1a1aa">Speed Idle</label>
        <input id="dev-idle-speed-r" type="range" min="0.2" max="3" step="0.1" value="1">
        <input id="dev-idle-speed-n" type="number" min="0.1" max="5" step="0.1" value="1" style="width:48px">
      </div>
      <div class="dev-ctrl" style="grid-template-columns:72px 1fr 48px">
        <label style="font-size:10px;color:#a1a1aa">Scrub (detik)</label>
        <input id="dev-scrub-r" type="range" min="0.1" max="2.5" step="0.1" value="1">
        <input id="dev-scrub-n" type="number" min="0" max="5" step="0.1" value="1" style="width:48px">
      </div>
    </div>
    <div id="dev-layers-bar" class="dev-layers-bar">
      <span id="dev-layers-title">Daftar Layer Hero</span>
      <button id="dev-add-asset" type="button" class="dev-mini-btn active">+ Tambah Aset</button>
    </div>
    <div class="dev-layers" id="dev-layers"></div>
    <div class="dev-body" id="dev-inspector"></div>
    <div id="dev-dirty-tip">Ada perubahan belum tersimpan ke file asli — klik <b>Simpan ke File</b> (jalankan mulai-dev.bat).</div>
    <div id="dev-save-msg" style="display:none;padding:5px 11px;background:#14281d;color:#86efac;border-top:1px solid #2e2e36;font-size:11px"></div>
    <div class="dev-foot">
      <button id="dev-reset-all" type="button" class="danger">Reset</button>
      <div style="display:flex;gap:5px">
        <button id="dev-export" type="button">📋 Export</button>
        <button id="dev-save-file" type="button" class="active">💾 Simpan ke File</button>
      </div>
    </div>
  `;
  document.body.appendChild(panel);

  const exportModal = document.createElement('div');
  exportModal.id = 'dev-export-modal';
  exportModal.innerHTML = `
    <div id="dev-export-box">
      <div class="dev-row">
        <b style="color:#E7C873;font-size:14px">Export Perubahan CSS, HTML &amp; Config</b>
        <button id="dev-exp-close" type="button">Tutup</button>
      </div>
      <p style="color:#a1a1aa;margin:0">Salin atau gunakan tombol <b style="color:#E7C873">Simpan ke File</b> untuk menyimpan langsung.</p>
      <textarea id="dev-exp-text" readonly></textarea>
      <div class="dev-row" style="justify-content:flex-end">
        <span id="dev-exp-msg" style="color:#86efac;font-size:11px"></span>
        <button id="dev-exp-copy" type="button" class="active">Salin ke Clipboard</button>
      </div>
    </div>
  `;
  document.body.appendChild(exportModal);

  function syncCustomDom(tab) {
    const s = scopeInfo(tab);
    const valid = new Set(s.customArr.map(c => c.id));
    const customRe = tab === 'mempelai' ? /^mp-custom-\d+$/
      : tab === 'acara' ? /^ac-custom-\d+$/
      : tab === 'extra' ? /^pb-custom-\d+$/
      : /^custom-\d+$/;
    const containers = tab === 'extra'
      ? [document.querySelector('.penutup-bingkai')].filter(Boolean)
      : [s.container()].filter(Boolean);
    for (const container of containers) {
      container.querySelectorAll('img').forEach(el => {
        const cid = el.dataset.devId || [...el.classList].find(c => customRe.test(c));
        if (cid && customRe.test(cid) && !valid.has(cid)) el.remove();
      });
    }
    for (const c of s.customArr) {
      const container = layerContainer(c, tab);
      if (!container || getEl(c, tab)) continue;
      const img = document.createElement('img');
      const asset = s.ovMap[c.id]?.asset || c.asset;
      if (tab === 'mempelai') img.className = `mp-bunga ${c.id} dev-custom-el`;
      else if (tab === 'acara') img.className = `acara-asset ${c.id} dev-custom-el`;
      else if (tab === 'extra') img.className = `penutup-bunga ${c.id} dev-custom-el`;
      else img.className = `layer ${isKupuAsset(asset) ? 'kupu' : 'bawah'} ${c.id} dev-custom-el`;
      img.dataset.devId = c.id;
      img.alt = '';
      img.src = getImgSrc(c, tab);
      if (tab === 'hero') container.insertBefore(img, container.querySelector('.judul'));
      else if (tab === 'acara') container.insertBefore(img, container.querySelector('h2'));
      else container.appendChild(img);
    }
  }

  function buildLayerDecls(def, ov, { forceAll = false, forExport = false, tab = 'hero' } = {}) {
    const v = getLayerVal(def.id, tab);
    const decls = [];
    if (ov?.hidden) decls.push('visibility:hidden !important');
    if (def.id === 'judul' && ov?.customX === false) {
      decls.push('left:0', 'right:0', 'width:fit-content', 'margin-inline:auto');
    } else if (forceAll || ov?.xProp !== undefined || ov?.xVal !== undefined) {
      const xp = v.xProp;
      const xv = v.xVal;
      decls.push(`${xp}:${xv}%`);
      if (!forceAll) {
        if (xp === 'left' && (def.xProp === 'right' || ['bg', 'pita', 'kabut', 'judul'].includes(def.id))) decls.push('right:auto');
        if (xp === 'right' && (def.xProp === 'left' || ['bg', 'pita', 'kabut', 'judul'].includes(def.id))) decls.push('left:auto');
      } else {
        decls.push(xp === 'left' ? 'right:auto' : 'left:auto');
      }
      if (def.id === 'judul') decls.push('width:auto', 'margin-inline:0');
    }
    if (forceAll || ov?.yProp !== undefined || ov?.yVal !== undefined) {
      const yp = v.yProp;
      const yv = v.yVal;
      decls.push(`${yp}:${yv}%`);
      if (!forceAll) {
        if (yp === 'top' && (def.yProp === 'bottom' || ['bg', 'kabut'].includes(def.id) || /^(ps-|d-|m-|p-|custom-)/.test(def.id))) decls.push('bottom:auto');
        if (yp === 'bottom' && (def.yProp === 'top' || ['bg', 'kabut'].includes(def.id) || /^(j-|a-|k-)/.test(def.id))) decls.push('top:auto');
      } else {
        decls.push(yp === 'top' ? 'bottom:auto' : 'top:auto');
      }
    }
    if ((forceAll || ov?.sizeVal !== undefined) && def.sizeProp) {
      if (def.sizeProp === 'heightPx') decls.push(`height:${v.sizeVal}px`);
      else decls.push(`${def.sizeProp}:${v.sizeVal}%`);
    }
    if (forceAll || ov?.opacity !== undefined) decls.push(`opacity:${v.opacity}`);
    if ((forceAll && v.zIndex !== '' && v.zIndex !== undefined) || (ov?.zIndex !== undefined && ov.zIndex !== '')) {
      decls.push(`z-index:${v.zIndex}`);
    }
    if (forceAll || ov?.rot !== undefined) decls.push(`rotate:${v.rot || 0}deg`);

    if (v.flipX || v.flipY || ov?.flipX !== undefined || ov?.flipY !== undefined) {
      decls.push(`scale:${v.flipX ? -1 : 1} ${v.flipY ? -1 : 1}`);
    }
    if (v.flipX || v.flipY) decls.push('transform-origin:center');
    else if (forceAll && def.origin) decls.push(`transform-origin:${def.origin}`);

    if (ov?.asset && def.kind === 'bgimg') {
      decls.push(`background-image:url("${ov.localUrl || `assets/${ov.asset}`}")`);
    } else if (ov?.localUrl && def.kind === 'bgimg') {
      decls.push(`background-image:url("${ov.localUrl}")`);
    }
    return decls;
  }

  function buildOverrideCSS() {
    const rules = [];
    const themeDecls = Object.entries(state.theme || {}).map(([k, v]) => `${k}:${v}`);
    if (themeDecls.length) rules.push(`:root{${themeDecls.join(';')}}`);

    const emitScope = (tab, prefixFor) => {
      const s = scopeInfo(tab);
      for (const def of allLayers(tab)) {
        const ov = s.ovMap[def.id];
        if (!def.custom && !ov) continue;
        const decls = buildLayerDecls(def, ov, { forceAll: !!def.custom, tab });
        if (decls.length) rules.push(`${prefixFor(def)}{${decls.join(';')}}`);
      }
    };
    emitScope('hero', def => `#hero .stage ${def.sel}`);
    emitScope('mempelai', def => `#mempelai .mempelai-bingkai ${def.sel}`);
    emitScope('acara', def => `#acara ${def.sel}`);
    emitScope('extra', def => `${def.containerSel || '.penutup-bingkai'} ${def.sel}`);
    return rules.join('\n');
  }

  function applyAssetsFor(tab) {
    syncCustomDom(tab);
    const s = scopeInfo(tab);
    for (const def of allLayers(tab)) {
      const el = getEl(def, tab);
      if (!el) continue;
      const v = getLayerVal(def.id, tab);
      const ov = s.ovMap[def.id];
      el.classList.toggle('dev-locked', !!v.locked);
      el.classList.toggle('dev-selected-el', guidesOn && tab === activeTab && def.id === s.selectedId);
      if (def.kind === 'img') {
        const targetSrc = getImgSrc(def, tab);
        if (def.custom && tab === 'hero') {
          const kupu = isKupuAsset(v.asset);
          el.classList.toggle('kupu', kupu);
          el.classList.toggle('bawah', !kupu);
        }
        if ((ov && (ov.asset || ov.localUrl)) || def.custom) {
          el.dataset.devAsset = '1';
          if (el.getAttribute('src') !== targetSrc) el.src = targetSrc;
        } else {
          delete el.dataset.devAsset;
          if (el.getAttribute('src') !== `assets/${def.asset}`) el.src = `assets/${def.asset}`;
        }
      } else if (def.kind === 'atas') {
        const img = el.querySelector('img');
        if (img) {
          const targetSrc = getImgSrc(def, tab);
          if (img.getAttribute('src') !== targetSrc) img.src = targetSrc;
        }
      } else if (def.kind === 'istana') {
        const img = el.querySelector('.istana-img');
        if (img) {
          const targetSrc = getImgSrc(def, tab);
          if (img.getAttribute('src') !== targetSrc) img.src = targetSrc;
        }
      }
    }
  }

  function syncGsapOpacity() {
    const dev = window.__DEV;
    if (!dev || !dev.tl) return;
    const p = dev.tl.progress();
    for (const def of allLayers('hero')) {
      const el = getEl(def, 'hero');
      if (el) el.style.removeProperty('opacity');
    }
    dev.tl.invalidate();
    dev.tl.progress(p === 0 ? 0.0001 : 0).progress(p);
  }

  function applyTransforms() {
    if (typeof gsap === 'undefined') return;
    const dev = window.__DEV;
    for (const tab of ['hero', 'mempelai', 'acara', 'extra']) {
      for (const def of allLayers(tab)) {
        const el = getEl(def, tab);
        if (!el) continue;
        if (el._devSway && (el._devSway.kind === 'bunga' || el._devSway.kind === 'kupu')) {
          const s = el._devSway;
          if (s.appliedRot !== 0) {
            s.appliedRot = 0;
            const idx = dev?.idleTweens?.indexOf(s.tween);
            s.tween?.kill();
            const newTw = s.kind === 'bunga'
              ? gsap.fromTo(el, { rotation: -s.amp }, { rotation: s.amp, duration: s.dur, yoyo: true, repeat: -1, ease: 'sine.inOut' }).progress(s.phase)
              : gsap.fromTo(el, { rotation: -s.amp }, { y: gsap.utils.random(-20, -12), rotation: s.amp, duration: s.dur, yoyo: true, repeat: -1, ease: 'sine.inOut' });
            newTw.timeScale(dev?.animConfig?.idleSpeed || 1);
            if (dev?.paused) {
              newTw.pause();
              gsap.set(el, { rotation: 0 });
            }
            s.tween = newTw;
            if (dev?.idleTweens && idx >= 0) dev.idleTweens[idx] = newTw;
            else if (dev?.idleTweens) dev.idleTweens.push(newTw);
          } else if (dev?.paused && el._devSway.lastPausedRot !== 0) {
            el._devSway.lastPausedRot = 0;
            gsap.set(el, { rotation: 0 });
          }
        } else {
          gsap.set(el, { rotation: 0 });
        }
      }
    }
  }

  function applyAll({ refreshOpacity = false, skipSave = false } = {}) {
    overrideStyle.textContent = buildOverrideCSS();
    for (const tab of ['hero', 'mempelai', 'acara', 'extra']) applyAssetsFor(tab);
    applyTransforms();
    if (refreshOpacity) syncGsapOpacity();
    const pickOn = guidesOn || panelOpen;
    stage.classList.toggle('dev-stage-pick', activeTab === 'hero' && pickOn);
    document.querySelector('#mempelai .mempelai-bingkai')?.classList.toggle('dev-mp-pick', activeTab === 'mempelai' && pickOn);
    document.querySelector('#acara')?.classList.toggle('dev-acara-pick', activeTab === 'acara' && pickOn);
    document.body.classList.toggle('dev-extra-pick', activeTab === 'extra' && pickOn);
    centerGuide.style.display = (guidesOn && activeTab === 'hero') ? 'block' : 'none';
    if (!skipSave) saveState();
  }

  function updateProp(id, patch, opts = {}) {
    const s = scopeInfo();
    s.ovMap[id] = { ...(s.ovMap[id] || {}), ...patch };
    applyAll(opts);
  }

  function getLayerAnim(id) {
    const def = HERO_DEFAULTS[id] || state.heroCustom.find(l => l.id === id);
    const fallback = def?.custom
      ? defaultHeroAnimForAsset(getLayerVal(id, 'hero').asset)
      : { intro: 'none', ease: 'back.out(1.3)', at: 0.28, dur: 0.18, idle: 'none', amp: 2.4, idleDur: 4 };
    const base = window.__DEV?.animConfig?.layers?.[id] || fallback;
    const ov = state.anim?.layers?.[id] || {};
    return { ...base, ...ov };
  }

  function applyAnimOverrides({ timeline = false, idle = false } = {}) {
    const dev = window.__DEV;
    if (!dev?.animConfig) return;
    if (state.anim.scrub !== undefined) dev.animConfig.scrub = state.anim.scrub;
    if (state.anim.idleSpeed !== undefined) dev.animConfig.idleSpeed = state.anim.idleSpeed;
    if (state.anim.layers) {
      for (const [id, c] of Object.entries(state.anim.layers)) {
        dev.animConfig.layers[id] = { ...(dev.animConfig.layers[id] || {}), ...c };
      }
    }
    if (timeline) {
      const pct = parseFloat(document.getElementById('dev-prog')?.value ?? 50);
      dev.rebuildTimeline?.({ lockScroll: editLocked, progress: pct / 100 });
      applyTransforms();
    }
    if (idle) {
      dev.rebuildIdle?.();
      applyTransforms();
    }
    saveState();
  }

  function updateLayerAnim(id, patch, opts) {
    if (!state.anim.layers) state.anim.layers = {};
    state.anim.layers[id] = { ...getLayerAnim(id), ...patch };
    applyAnimOverrides(opts);
  }

  function addCustomLayer() {
    const s = scopeInfo();
    const prefixMap = { hero: 'custom-', mempelai: 'mp-custom-', acara: 'ac-custom-', extra: 'pb-custom-' };
    const nameMap = { hero: 'Aset Baru', mempelai: 'Bunga Baru', acara: 'Aset Acara', extra: 'Bunga Penutup' };
    const prefix = prefixMap[activeTab] || 'custom-';
    const nums = s.customArr.map(c => parseInt(c.id.replace(prefix, ''), 10) || 0);
    const n = (nums.length ? Math.max(...nums) : 0) + 1;
    const id = `${prefix}${n}`;
    const def = {
      id,
      sel: `.${id}`,
      ...(activeTab === 'extra' ? { containerSel: '.penutup-bingkai' } : {}),
      name: `${nameMap[activeTab] || 'Aset Baru'} ${n}`,
      kind: 'img',
      asset: activeTab === 'acara' ? 'kuning-2.webp' : 'peony-tengah.webp',
      xProp: 'left',
      xVal: activeTab === 'hero' ? 33 : 35,
      yProp: 'bottom',
      yVal: activeTab === 'hero' ? 14 : 4,
      sizeProp: 'width',
      sizeVal: activeTab === 'acara' ? 22 : activeTab === 'hero' ? 34 : 30,
      opacity: 1,
      zIndex: activeTab === 'hero' ? 9 : activeTab === 'acara' ? 3 : 5,
      rot: 0,
      flipX: false,
      flipY: false,
      origin: '50% 90%',
      custom: true
    };
    s.customArr.push(def);
    s.setSelectedId(id);
    pickerOpen = true;
    applyAll();
    if (activeTab === 'hero') {
      if (!state.anim.layers) state.anim.layers = {};
      state.anim.layers[id] = defaultHeroAnimForAsset(def.asset);
      applyAnimOverrides({ timeline: true, idle: true });
    } else {
      window.__DEV?.rebuildIdle?.();
      applyTransforms();
    }
    renderLayers();
    renderInspector();
  }

  function deleteCustomLayer(id) {
    const s = scopeInfo();
    const idx = s.customArr.findIndex(c => c.id === id);
    if (idx >= 0) s.customArr.splice(idx, 1);
    delete s.ovMap[id];
    if (activeTab === 'hero') {
      if (state.anim?.layers) delete state.anim.layers[id];
      if (window.__DEV?.animConfig?.layers) delete window.__DEV.animConfig.layers[id];
      applyAnimOverrides({ timeline: true, idle: true });
    }
    s.setSelectedId(s.base[0].id);
    applyAll();
    if (activeTab !== 'hero') {
      window.__DEV?.rebuildIdle?.();
      applyTransforms();
    }
    renderLayers();
    renderInspector();
  }

  function resetLayer(id) {
    const s = scopeInfo();
    const def = getDef(id);
    delete s.ovMap[id];
    if (activeTab === 'hero') {
      if (def?.custom) {
        if (!state.anim.layers) state.anim.layers = {};
        state.anim.layers[id] = defaultHeroAnimForAsset(def.asset);
      } else {
        if (state.anim?.layers) delete state.anim.layers[id];
        if (window.__DEV?.animConfig?.layers) {
          if (INITIAL_ANIM.layers?.[id]) window.__DEV.animConfig.layers[id] = { ...INITIAL_ANIM.layers[id] };
          else delete window.__DEV.animConfig.layers[id];
        }
      }
      applyAnimOverrides({ timeline: true, idle: true });
    }
    applyAll({ refreshOpacity: activeTab === 'hero' });
    if (activeTab !== 'hero') {
      window.__DEV?.rebuildIdle?.();
      applyTransforms();
    }
    renderLayers();
    renderInspector();
  }

  function renderLayers() {
    const wrap = document.getElementById('dev-layers');
    if (activeTab === 'konten') {
      wrap.innerHTML = '';
      return;
    }
    const s = scopeInfo();
    wrap.innerHTML = allLayers().map(def => {
      const v = getLayerVal(def.id);
      const thumb = (def.kind === 'img' || def.kind === 'atas' || def.kind === 'bgimg' || def.kind === 'istana')
        ? `<img class="dev-thumb" src="${getImgSrc(def)}" alt="">`
        : `<div class="dev-thumb-box">${def.kind === 'text' ? 'Aa' : '░'}</div>`;
      const modDot = (s.ovMap[def.id] || def.custom) ? ' •' : '';
      return `
        <div class="dev-layer-item ${def.id === s.selectedId ? 'sel' : ''}" data-id="${def.id}">
          ${thumb}
          <div class="dev-layer-meta">
            <div class="dev-layer-name">${def.name}${modDot}</div>
            <div class="dev-layer-sub">${def.sel}${v.asset ? ' · ' + v.asset : ''}</div>
          </div>
          <button type="button" class="dev-mini-btn ${v.locked ? 'active' : ''}" data-act="lock" title="Kunci">${v.locked ? '🔒' : '🔓'}</button>
          <button type="button" class="dev-mini-btn ${v.hidden ? 'active' : ''}" data-act="hide" title="Sembunyikan">${v.hidden ? '🙈' : '👁'}</button>
        </div>
      `;
    }).join('');
  }

  function renderKontenInspector() {
    const wrap = document.getElementById('dev-inspector');
    const cfg = window.__DEV?.config;
    if (!cfg) {
      wrap.innerHTML = '<div class="dev-sec">Config belum termuat.</div>';
      return;
    }
    const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const themeVal = k => state.theme[k] || getComputedStyle(document.documentElement).getPropertyValue(k).trim() || THEME_DEFAULTS[k];

    wrap.innerHTML = `
      <div class="dev-sec">
        <div class="dev-sec-title"><span>Generator Link Tamu (?to=)</span></div>
        <div class="dev-colors">
          <div class="dev-field"><label>Tamu 1</label><input id="dev-to-1" placeholder="cth: Budi"></div>
          <div class="dev-field"><label>Tamu 2 (opsional)</label><input id="dev-to-2" placeholder="cth: Siti"></div>
        </div>
        <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:#d4d4d8;cursor:pointer">
          <input id="dev-to-partner" type="checkbox"> Tambahkan "&amp; Partner"
        </label>
        <div class="dev-field"><label>Hasil Link Undangan</label><input id="dev-to-url" readonly></div>
        <div style="display:flex;gap:5px">
          <button type="button" id="dev-to-copy" class="dev-mini-btn active" style="flex:1">📋 Salin Link</button>
          <button type="button" id="dev-to-preview" class="dev-mini-btn" style="flex:1">👁 Tes di Cover</button>
        </div>
        <span id="dev-to-msg" style="font-size:10px;color:#86efac;display:none"></span>
      </div>

      <div class="dev-sec">
        <div class="dev-sec-title"><span>Lompat ke Bagian</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:4px">
          <button type="button" class="dev-mini-btn" data-jump="#cover">Cover</button>
          <button type="button" class="dev-mini-btn" data-jump="#mempelai">Mempelai</button>
          <button type="button" class="dev-mini-btn" data-jump="#acara">Acara</button>
          <button type="button" class="dev-mini-btn" data-jump="#hitung">Countdown</button>
          <button type="button" class="dev-mini-btn" data-jump="#amplop">Amplop</button>
          <button type="button" class="dev-mini-btn" data-jump="#f-nama">Ucapan</button>
          <button type="button" class="dev-mini-btn" data-jump=".penutup">Penutup</button>
        </div>
      </div>

      <div class="dev-sec">
        <div class="dev-sec-title">
          <span>Tema Warna Melayu</span>
          <button type="button" id="dev-theme-reset" class="dev-mini-btn">Reset Warna</button>
        </div>
        <div class="dev-colors">
          ${[
            ['--marun', 'Marun'],
            ['--marun-gelap', 'Marun Gelap'],
            ['--emas', 'Emas'],
            ['--krem', 'Krem']
          ].map(([k, lbl]) => `
            <label class="dev-color-item">
              <input type="color" data-theme="${k}" value="${themeVal(k)}">
              <span>${lbl}</span>
            </label>
          `).join('')}
        </div>
      </div>

      <div class="dev-sec">
        <div class="dev-sec-title"><span>Pembuka &amp; Ayat</span></div>
        <div class="dev-field"><label>Bismillah (Arab)</label><input dir="rtl" data-cfg="bismillah" value="${esc(cfg.bismillah ?? 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ')}"></div>
        <div class="dev-field"><label>Salam</label><input data-cfg="salam" value="${esc(cfg.salam)}"></div>
        <div class="dev-field"><label>Ayat (Arab)</label><textarea rows="3" dir="rtl" data-cfg="ayatArab">${esc(cfg.ayatArab ?? '')}</textarea></div>
        <div class="dev-field"><label>Terjemahan Ayat</label><textarea rows="3" data-cfg="ayat">${esc(cfg.ayat)}</textarea></div>
      </div>

      <div class="dev-sec">
        <div class="dev-sec-title"><span>Data Mempelai</span></div>
        <div class="dev-field"><label>Mempelai 1 - Nama</label><input data-cfg="mempelai.0.nama" value="${esc(cfg.mempelai[0]?.nama)}"></div>
        <div class="dev-field"><label>Mempelai 1 - Orang Tua</label><input data-cfg="mempelai.0.ortu" value="${esc(cfg.mempelai[0]?.ortu)}"></div>
        <div class="dev-field"><label>Mempelai 2 - Nama</label><input data-cfg="mempelai.1.nama" value="${esc(cfg.mempelai[1]?.nama)}"></div>
        <div class="dev-field"><label>Mempelai 2 - Orang Tua</label><input data-cfg="mempelai.1.ortu" value="${esc(cfg.mempelai[1]?.ortu)}"></div>
      </div>

      <div class="dev-sec">
        <div class="dev-sec-title"><span>Acara &amp; Countdown</span></div>
        ${cfg.acara.map((a, i) => `
          <div class="dev-field"><label>Acara ${i + 1} - Judul</label><input data-cfg="acara.${i}.judul" value="${esc(a.judul)}"></div>
          <div class="dev-field"><label>Acara ${i + 1} - Tanggal</label><input data-cfg="acara.${i}.tanggal" value="${esc(a.tanggal)}"></div>
          <div class="dev-field"><label>Acara ${i + 1} - Jam</label><input data-cfg="acara.${i}.jam" value="${esc(a.jam)}"></div>
          <div class="dev-field"><label>Acara ${i + 1} - Tempat</label><input data-cfg="acara.${i}.tempat" value="${esc(a.tempat)}"></div>
          <div class="dev-field"><label>Acara ${i + 1} - Maps URL</label><input data-cfg="acara.${i}.maps" value="${esc(a.maps)}"></div>
        `).join('')}
        <div class="dev-field"><label>Target Countdown (ISO)</label><input data-cfg="targetISO" value="${esc(cfg.targetISO)}"></div>
      </div>

      <div class="dev-sec">
        <div class="dev-sec-title"><span>Amplop, WhatsApp, Musik &amp; Penutup</span></div>
        <div class="dev-field"><label>Bank</label><input data-cfg="rekening.0.bank" value="${esc(cfg.rekening[0]?.bank || '')}"></div>
        <div class="dev-field"><label>No Rekening</label><input data-cfg="rekening.0.no" value="${esc(cfg.rekening[0]?.no || '')}"></div>
        <div class="dev-field"><label>Atas Nama</label><input data-cfg="rekening.0.an" value="${esc(cfg.rekening[0]?.an || '')}"></div>
        <div class="dev-field"><label>No WhatsApp (628...)</label><input data-cfg="wa" value="${esc(cfg.wa)}"></div>
        <div class="dev-field"><label>Musik (file / URL)</label><input data-cfg="musik" value="${esc(cfg.musik || '')}" placeholder="assets/musik.mp3"></div>
        <div class="dev-field"><label>Doa Penutup</label><textarea rows="4" data-cfg="doa">${esc(cfg.doa || '')}</textarea></div>
        <div class="dev-field"><label>Teks Penutup</label><textarea rows="2" data-cfg="tutup">${esc(cfg.tutup)}</textarea></div>
      </div>
    `;

    // Guest link generator wiring
    const t1 = document.getElementById('dev-to-1');
    const t2 = document.getElementById('dev-to-2');
    const tp = document.getElementById('dev-to-partner');
    const tUrl = document.getElementById('dev-to-url');
    const tMsg = document.getElementById('dev-to-msg');
    const fmtGuest = s => (window.__DEV?.formatNamaTamu ? window.__DEV.formatNamaTamu(s) : String(s || '').trim());
    const buildGuestLink = () => {
      const n1 = fmtGuest(t1.value);
      const n2 = fmtGuest(t2.value);
      const base = location.origin !== 'null' ? (location.origin + location.pathname) : 'index.html';
      const q = new URLSearchParams();
      if (n1 && n2) q.set('to', `${n1},${n2}`);
      else if (n1) q.set('to', n1);
      if (tp.checked && n1 && !n2) q.set('partner', '1');
      const qsStr = q.toString().replace(/%2C/gi, ',');
      tUrl.value = qsStr ? `${base}?${qsStr}` : base;
    };
    [t1, t2].forEach(el => { el.oninput = buildGuestLink; });
    tp.onchange = buildGuestLink;
    buildGuestLink();

    document.getElementById('dev-to-copy').onclick = async () => {
      try { await navigator.clipboard.writeText(tUrl.value); } catch { tUrl.select(); document.execCommand('copy'); }
      tMsg.textContent = 'Link tamu tersalin!';
      tMsg.style.display = 'block';
      setTimeout(() => { tMsg.style.display = 'none'; }, 2500);
    };
    document.getElementById('dev-to-preview').onclick = () => {
      const n1 = fmtGuest(t1.value);
      const n2 = fmtGuest(t2.value);
      let label = n1 || 'Tamu Undangan';
      if (n1 && n2) label = `${n1} & ${n2}`;
      else if (tp.checked && n1) label = `${n1} & Partner`;
      const tamuEl = document.getElementById('tamu');
      if (tamuEl) tamuEl.textContent = label;
      document.getElementById('cover')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    wrap.querySelectorAll('[data-jump]').forEach(btn => {
      btn.onclick = () => {
        const el = document.querySelector(btn.dataset.jump);
        if (!el) return;
        setEditLock(false);
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
    });

    wrap.querySelectorAll('[data-theme]').forEach(inp => {
      inp.oninput = () => {
        state.theme[inp.dataset.theme] = inp.value;
        applyAll();
      };
    });

    document.getElementById('dev-theme-reset').onclick = () => {
      state.theme = {};
      applyAll();
      renderKontenInspector();
    };

    wrap.querySelectorAll('[data-cfg]').forEach(inp => {
      inp.oninput = () => {
        const path = inp.dataset.cfg.split('.');
        if (path[0] === 'rekening' && !cfg.rekening.length) cfg.rekening.push({ bank: '', no: '', an: '' });
        let cur = cfg;
        for (let i = 0; i < path.length - 1; i++) cur = cur[path[i]];
        cur[path[path.length - 1]] = inp.value;
        state.config = JSON.parse(JSON.stringify(cfg));
        window.__DEV.renderContent?.({ skipReveal: true });
        window.__DEV.tick?.();
        window.__DEV.rebuildIdle?.();
        applyAll();
        rebindSectionCanvases();
      };
    });
  }

  function renderInspector() {
    if (activeTab === 'konten') {
      renderKontenInspector();
      return;
    }
    const s = scopeInfo();
    const def = getDef(s.selectedId) || s.base[0];
    s.setSelectedId(def.id);
    const v = getLayerVal(def.id);
    const wrap = document.getElementById('dev-inspector');
    const hasAsset = def.kind === 'img' || def.kind === 'atas' || def.kind === 'bgimg' || def.kind === 'istana';

    const assetHtml = hasAsset ? `
      <div class="dev-sec">
        <div class="dev-sec-title">
          <span>Aset Gambar</span>
          <button type="button" id="dev-toggle-gal" class="dev-mini-btn">${pickerOpen ? 'Tutup Galeri' : '🖼 Pilih Visual'}</button>
        </div>
        <select id="dev-asset-sel" style="width:100%">
          ${ASSETS.map(a => `<option value="${a}" ${v.asset === a ? 'selected' : ''}>${a}</option>`).join('')}
        </select>
        ${pickerOpen ? `
          <div class="dev-gallery">
            ${ASSETS.map(a => `
              <div class="dev-gal-item ${v.asset === a ? 'cur' : ''}" data-asset="${a}">
                <img src="assets/${a}" alt="${a}" loading="lazy">
                <span>${a.replace(/\.(webp|png|jpg)$/, '')}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
        <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:#a1a1aa;cursor:pointer">
          <span>Upload preview lokal:</span>
          <input id="dev-file-up" type="file" accept="image/*" style="flex:1;font-size:10px;padding:2px">
        </label>
      </div>
    ` : '';

    const sizeHtml = def.sizeProp === 'heightPx' ? `
      <div class="dev-ctrl">
        <label>Height (px)</label>
        <input id="dev-size-r" type="range" min="8" max="120" step="1" value="${v.sizeVal}">
        <input id="dev-size-n" type="number" min="4" max="300" step="1" value="${v.sizeVal}">
      </div>
    ` : def.sizeProp === 'width' ? `
      <div class="dev-ctrl">
        <label>Width (%)</label>
        <input id="dev-size-r" type="range" min="2" max="150" step="0.5" value="${v.sizeVal}">
        <input id="dev-size-n" type="number" min="1" max="300" step="0.5" value="${v.sizeVal}">
      </div>
    ` : '';

    const anim = getLayerAnim(def.id);
    const INTRO_OPTS = [
      ['none', 'Tanpa Animasi'], ['bawah', 'Dari Bawah'], ['atas', 'Dari Atas'], ['pita', 'Turun Pita'],
      ['kiri', 'Dari Kiri'], ['kanan', 'Dari Kanan'], ['zoom', 'Zoom Besar (2.2x)'], ['zoom-sm', 'Zoom Halus (1.25x)'],
      ['pop', 'Pop Scale'], ['fade', 'Fade In'], ['jauh', 'Parallax Jauh'], ['judul', 'Judul (Blur+Naik)']
    ];
    const EASE_OPTS = [
      ['none', 'Linear'], ['power2.out', 'Halus (power2)'], ['back.out(1.2)', 'Bounce Halus (1.2)'],
      ['back.out(1.4)', 'Bounce Sedang (1.4)'], ['back.out(1.8)', 'Bounce Kuat (1.8)'],
      ['back.out(2.4)', 'Bounce Ekstra (2.4)'], ['elastic.out(1, 0.5)', 'Elastis']
    ];
    const IDLE_OPTS = [
      ['none', 'Tidak Ada'], ['goyang', 'Goyang (Rotasi)'], ['melayang', 'Melayang (Naik-Turun)'],
      ['kupu', 'Terbang Kupu'], ['denyut', 'Denyut (Scale)']
    ];

    const animHtml = activeTab === 'hero' ? `
      <div class="dev-sec">
        <div class="dev-sec-title"><span>Animasi Masuk (Scroll)</span></div>
        <div class="dev-ctrl" style="grid-template-columns:64px 1fr">
          <label>Tipe</label>
          <select id="dev-anim-intro">${INTRO_OPTS.map(([k, l]) => `<option value="${k}" ${anim.intro === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
        </div>
        <div class="dev-ctrl" style="grid-template-columns:64px 1fr">
          <label>Bounce</label>
          <select id="dev-anim-ease">${EASE_OPTS.map(([k, l]) => `<option value="${k}" ${anim.ease === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
        </div>
        <div class="dev-ctrl">
          <label>Mulai</label>
          <input id="dev-anim-at-r" type="range" min="0" max="0.9" step="0.01" value="${anim.at ?? 0.28}">
          <input id="dev-anim-at-n" type="number" min="0" max="0.95" step="0.01" value="${anim.at ?? 0.28}">
        </div>
        <div class="dev-ctrl">
          <label>Durasi</label>
          <input id="dev-anim-dur-r" type="range" min="0.05" max="1" step="0.01" value="${anim.dur ?? 0.18}">
          <input id="dev-anim-dur-n" type="number" min="0.05" max="1" step="0.01" value="${anim.dur ?? 0.18}">
        </div>
      </div>
      <div class="dev-sec">
        <div class="dev-sec-title"><span>Animasi Idle (Looping)</span></div>
        <div class="dev-ctrl" style="grid-template-columns:64px 1fr">
          <label>Efek</label>
          <select id="dev-idle-type">${IDLE_OPTS.map(([k, l]) => `<option value="${k}" ${(anim.idle || 'none') === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
        </div>
        <div class="dev-ctrl">
          <label>Besar</label>
          <input id="dev-idle-amp-r" type="range" min="0.5" max="25" step="0.5" value="${anim.amp ?? 2.4}">
          <input id="dev-idle-amp-n" type="number" min="0" max="60" step="0.5" value="${anim.amp ?? 2.4}">
        </div>
        <div class="dev-ctrl">
          <label>Siklus (d)</label>
          <input id="dev-idle-dur-r" type="range" min="0.8" max="10" step="0.1" value="${anim.idleDur ?? 4}">
          <input id="dev-idle-dur-n" type="number" min="0.3" max="20" step="0.1" value="${anim.idleDur ?? 4}">
        </div>
      </div>
    ` : '';

    wrap.innerHTML = `
      <div class="dev-row">
        <div>
          <b style="color:#E7C873">${def.name}</b>
          <span style="color:#a1a1aa;margin-left:4px">${def.sel}</span>
        </div>
        <div style="display:flex;gap:4px">
          ${def.id === 'judul' ? '<button type="button" id="dev-judul-center" class="dev-mini-btn">↔ Tengah</button>' : ''}
          ${def.custom ? '<button type="button" id="dev-del-one" class="dev-mini-btn danger">🗑 Hapus</button>' : ''}
          <button type="button" id="dev-reset-one" class="dev-mini-btn">Reset Layer</button>
        </div>
      </div>
      ${assetHtml}
      <div class="dev-sec">
        <div class="dev-sec-title">
          <span>Posisi</span>
          <span style="font-weight:400;text-transform:none;font-size:10px">Geser di kanvas / Panah</span>
        </div>
        <div class="dev-ctrl">
          <button type="button" id="dev-x-anchor" class="dev-anchor-btn" title="Ganti jangkar Left/Right">${v.xProp}</button>
          <input id="dev-x-r" type="range" min="-50" max="120" step="0.5" value="${v.xVal}">
          <input id="dev-x-n" type="number" min="-200" max="200" step="0.5" value="${v.xVal}">
        </div>
        <div class="dev-ctrl">
          <button type="button" id="dev-y-anchor" class="dev-anchor-btn" title="Ganti jangkar Top/Bottom">${v.yProp}</button>
          <input id="dev-y-r" type="range" min="-50" max="120" step="0.5" value="${v.yVal}">
          <input id="dev-y-n" type="number" min="-200" max="200" step="0.5" value="${v.yVal}">
        </div>
      </div>
      <div class="dev-sec">
        <div class="dev-sec-title"><span>Ukuran, Rotasi, Flip &amp; Layer</span></div>
        ${sizeHtml}
        <div class="dev-ctrl">
          <label>Rotasi (°)</label>
          <input id="dev-rot-r" type="range" min="-180" max="180" step="1" value="${v.rot || 0}">
          <input id="dev-rot-n" type="number" min="-360" max="360" step="1" value="${v.rot || 0}">
        </div>
        <div class="dev-ctrl">
          <label>Flip</label>
          <div style="display:flex;gap:4px">
            <button type="button" id="dev-flip-x" class="dev-mini-btn ${v.flipX ? 'active' : ''}" style="flex:1">⇄ Horizontal</button>
            <button type="button" id="dev-flip-y" class="dev-mini-btn ${v.flipY ? 'active' : ''}" style="flex:1">⇅ Vertical</button>
          </div>
          <button type="button" id="dev-rot-zero" class="dev-mini-btn" title="Reset rotasi &amp; flip">0°</button>
        </div>
        <div class="dev-ctrl">
          <label>Opacity</label>
          <input id="dev-op-r" type="range" min="0" max="1" step="0.01" value="${v.opacity}">
          <input id="dev-op-n" type="number" min="0" max="1" step="0.01" value="${v.opacity}">
        </div>
        <div class="dev-ctrl">
          <label>Z-Index</label>
          <div style="display:flex;gap:4px">
            <button type="button" id="dev-z-dec" class="dev-mini-btn" style="flex:1">− Mundur</button>
            <button type="button" id="dev-z-inc" class="dev-mini-btn" style="flex:1">+ Maju</button>
          </div>
          <input id="dev-z-n" type="number" placeholder="auto" value="${v.zIndex}">
        </div>
      </div>
      ${animHtml}
    `;

    bindInspectorEvents(def);
  }

  function bindInspectorEvents(def) {
    const container = layerContainer(def);
    document.getElementById('dev-reset-one').onclick = () => resetLayer(def.id);
    const delBtn = document.getElementById('dev-del-one');
    if (delBtn) delBtn.onclick = () => deleteCustomLayer(def.id);

    const centerJudulBtn = document.getElementById('dev-judul-center');
    if (centerJudulBtn) {
      centerJudulBtn.onclick = () => {
        updateProp('judul', { customX: false, xProp: 'left', xVal: 25 });
        renderInspector();
      };
    }

    const bindPair = (rId, nId, key, opts = {}) => {
      const r = document.getElementById(rId);
      const n = document.getElementById(nId);
      if (!r || !n) return;
      const extraPatch = (def.id === 'judul' && key === 'xVal') ? { customX: true } : {};
      r.oninput = () => { n.value = r.value; updateProp(def.id, { [key]: parseFloat(r.value), ...extraPatch }, opts); };
      n.oninput = () => {
        const val = parseFloat(n.value);
        if (!Number.isFinite(val)) return;
        r.value = val;
        updateProp(def.id, { [key]: val, ...extraPatch }, opts);
      };
    };

    bindPair('dev-x-r', 'dev-x-n', 'xVal');
    bindPair('dev-y-r', 'dev-y-n', 'yVal');
    bindPair('dev-size-r', 'dev-size-n', 'sizeVal');
    bindPair('dev-rot-r', 'dev-rot-n', 'rot');
    bindPair('dev-op-r', 'dev-op-n', 'opacity', { refreshOpacity: activeTab === 'hero' });

    if (activeTab === 'hero') {
      const bindAnimPair = (rId, nId, key, opts) => {
        const r = document.getElementById(rId);
        const n = document.getElementById(nId);
        if (!r || !n) return;
        r.oninput = () => { n.value = r.value; updateLayerAnim(def.id, { [key]: parseFloat(r.value) }, opts); };
        n.oninput = () => {
          const val = parseFloat(n.value);
          if (!Number.isFinite(val)) return;
          r.value = val;
          updateLayerAnim(def.id, { [key]: val }, opts);
        };
      };
      document.getElementById('dev-anim-intro').onchange = e => updateLayerAnim(def.id, { intro: e.target.value }, { timeline: true });
      document.getElementById('dev-anim-ease').onchange = e => updateLayerAnim(def.id, { ease: e.target.value }, { timeline: true });
      bindAnimPair('dev-anim-at-r', 'dev-anim-at-n', 'at', { timeline: true });
      bindAnimPair('dev-anim-dur-r', 'dev-anim-dur-n', 'dur', { timeline: true });
      document.getElementById('dev-idle-type').onchange = e => updateLayerAnim(def.id, { idle: e.target.value }, { idle: true });
      bindAnimPair('dev-idle-amp-r', 'dev-idle-amp-n', 'amp', { idle: true });
      bindAnimPair('dev-idle-dur-r', 'dev-idle-dur-n', 'idleDur', { idle: true });
    }

    document.getElementById('dev-flip-x').onclick = () => {
      const cur = getLayerVal(def.id);
      updateProp(def.id, { flipX: !cur.flipX });
      renderInspector();
    };
    document.getElementById('dev-flip-y').onclick = () => {
      const cur = getLayerVal(def.id);
      updateProp(def.id, { flipY: !cur.flipY });
      renderInspector();
    };
    document.getElementById('dev-rot-zero').onclick = () => {
      updateProp(def.id, { rot: 0, flipX: false, flipY: false });
      renderInspector();
    };

    document.getElementById('dev-x-anchor').onclick = () => {
      const el = getEl(def);
      const cur = getLayerVal(def.id);
      const nextProp = cur.xProp === 'left' ? 'right' : 'left';
      let nextVal = cur.xVal;
      if (el && container) {
        const sr = container.getBoundingClientRect();
        const er = el.getBoundingClientRect();
        nextVal = Math.round((100 - cur.xVal - (er.width / sr.width) * 100) * 2) / 2;
      }
      updateProp(def.id, { xProp: nextProp, xVal: nextVal, ...(def.id === 'judul' ? { customX: true } : {}) });
      renderInspector();
    };

    document.getElementById('dev-y-anchor').onclick = () => {
      const el = getEl(def);
      const cur = getLayerVal(def.id);
      const nextProp = cur.yProp === 'top' ? 'bottom' : 'top';
      let nextVal = cur.yVal;
      if (el && container) {
        const sr = container.getBoundingClientRect();
        const er = el.getBoundingClientRect();
        nextVal = Math.round((100 - cur.yVal - (er.height / sr.height) * 100) * 2) / 2;
      }
      updateProp(def.id, { yProp: nextProp, yVal: nextVal });
      renderInspector();
    };

    const zIn = document.getElementById('dev-z-n');
    zIn.oninput = () => updateProp(def.id, { zIndex: zIn.value === '' ? '' : parseInt(zIn.value, 10) });
    document.getElementById('dev-z-dec').onclick = () => {
      const cur = parseInt(zIn.value || getComputedStyle(getEl(def)).zIndex, 10) || 0;
      zIn.value = cur - 1;
      updateProp(def.id, { zIndex: cur - 1 });
    };
    document.getElementById('dev-z-inc').onclick = () => {
      const cur = parseInt(zIn.value || getComputedStyle(getEl(def)).zIndex, 10) || 0;
      zIn.value = cur + 1;
      updateProp(def.id, { zIndex: cur + 1 });
    };

    const setAssetChoice = nextAsset => {
      const prevAsset = getLayerVal(def.id).asset;
      updateProp(def.id, { asset: nextAsset, localUrl: '' });
      if (activeTab === 'hero' && def.custom && isKupuAsset(prevAsset) !== isKupuAsset(nextAsset)) {
        const curAnim = getLayerAnim(def.id);
        const prevDefault = defaultHeroAnimForAsset(prevAsset);
        if (curAnim.intro === prevDefault.intro && curAnim.idle === prevDefault.idle) {
          if (!state.anim.layers) state.anim.layers = {};
          state.anim.layers[def.id] = defaultHeroAnimForAsset(nextAsset);
          applyAnimOverrides({ timeline: true, idle: true });
        }
      }
    };

    const sel = document.getElementById('dev-asset-sel');
    if (sel) {
      sel.onchange = () => {
        setAssetChoice(sel.value);
        renderLayers();
        renderInspector();
      };
    }
    const togGal = document.getElementById('dev-toggle-gal');
    if (togGal) {
      togGal.onclick = () => { pickerOpen = !pickerOpen; renderInspector(); };
    }
    document.querySelectorAll('.dev-gal-item').forEach(item => {
      item.onclick = () => {
        setAssetChoice(item.dataset.asset);
        renderLayers();
        renderInspector();
      };
    });
    const fileUp = document.getElementById('dev-file-up');
    if (fileUp) {
      fileUp.onchange = () => {
        const f = fileUp.files?.[0];
        if (!f) return;
        const url = URL.createObjectURL(f);
        updateProp(def.id, { asset: f.name, localUrl: url });
        renderLayers();
        renderInspector();
      };
    }
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.dev-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.getElementById('dev-hero-bar').style.display = tab === 'hero' ? 'flex' : 'none';
    document.getElementById('dev-layers-bar').style.display = tab === 'konten' ? 'none' : 'flex';
    document.getElementById('dev-layers').style.display = tab === 'konten' ? 'none' : 'block';
    const titles = {
      hero: 'Daftar Layer Hero',
      mempelai: 'Bingkai & Bunga Mempelai',
      acara: 'Bunga Bagian Acara',
      extra: 'Hiasan & Penutup'
    };
    const addLabels = {
      hero: '+ Tambah Aset',
      mempelai: '+ Tambah Bunga',
      acara: '+ Tambah Aset',
      extra: '+ Tambah Bunga Penutup'
    };
    document.getElementById('dev-layers-title').textContent = titles[tab] || 'Daftar Layer';
    document.getElementById('dev-add-asset').textContent = addLabels[tab] || '+ Tambah Aset';
    document.body.classList.toggle('dev-show-reveal', tab !== 'hero');

    if (tab === 'hero') {
      setEditLock(true);
      setHeroProgress(parseFloat(document.getElementById('dev-prog').value || 50));
    } else {
      setEditLock(false);
      rebindSectionCanvases();
      const scrollTargets = {
        mempelai: '#mempelai',
        acara: '#acara',
        extra: '.penutup'
      };
      if (scrollTargets[tab]) {
        document.querySelector(scrollTargets[tab])?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    applyAll();
    renderLayers();
    renderInspector();
  }

  document.querySelectorAll('.dev-tab').forEach(b => {
    b.onclick = () => switchTab(b.dataset.tab);
  });

  document.getElementById('dev-layers').addEventListener('click', e => {
    const item = e.target.closest('.dev-layer-item');
    if (!item) return;
    const id = item.dataset.id;
    const s = scopeInfo();
    const btn = e.target.closest('[data-act]');
    if (btn) {
      const act = btn.dataset.act;
      const cur = getLayerVal(id);
      if (act === 'lock') updateProp(id, { locked: !cur.locked });
      if (act === 'hide') updateProp(id, { hidden: !cur.hidden });
      renderLayers();
      return;
    }
    s.setSelectedId(id);
    applyAll();
    renderLayers();
    renderInspector();
    if (activeTab === 'extra') {
      const def = getDef(id, 'extra');
      layerContainer(def, 'extra')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  function findLayerFromTarget(node, tab) {
    const layers = allLayers(tab);
    const candidates = layers
      .map((def, idx) => ({ def, idx, el: getEl(def, tab) }))
      .filter(({ def, el }) => el && (el === node || el.contains(node)) && !getLayerVal(def.id, tab)?.locked)
      .sort((a, b) => {
        const za = parseInt(getComputedStyle(a.el).zIndex, 10) || 0;
        const zb = parseInt(getComputedStyle(b.el).zIndex, 10) || 0;
        return zb !== za ? zb - za : b.idx - a.idx;
      });
    return candidates[0]?.def || null;
  }

  function attachCanvasPick(getContainer, tabName) {
    const c = getContainer();
    if (!c || c.dataset.devPick) return;
    c.dataset.devPick = '1';
    c.addEventListener('pointerover', e => {
      if (!guidesOn || activeTab !== tabName) return;
      const target = findLayerFromTarget(e.target, tabName);
      if (!target) return;
      getEl(target, tabName)?.classList.add('dev-hover-el');
      if (tabName === 'hero') {
        hoverTag.textContent = `${target.sel}${target.asset ? ' · ' + getLayerVal(target.id, tabName).asset : ''}`;
        hoverTag.style.display = 'block';
      }
    });
    c.addEventListener('pointerout', e => {
      if (activeTab !== tabName) return;
      const target = findLayerFromTarget(e.target, tabName);
      if (!target) return;
      getEl(target, tabName)?.classList.remove('dev-hover-el');
      if (tabName === 'hero') hoverTag.style.display = 'none';
    });
    c.addEventListener('pointerdown', e => {
      if (activeTab !== tabName || (!guidesOn && !panelOpen)) return;
      const target = findLayerFromTarget(e.target, tabName);
      if (!target) return;
      e.preventDefault();
      const s = scopeInfo(tabName);
      s.setSelectedId(target.id);
      applyAll();
      renderLayers();
      renderInspector();
      const v = getLayerVal(target.id, tabName);
      if (v.locked) return;
      const box = layerContainer(target, tabName) || c;
      dragInfo = {
        tab: tabName,
        container: box,
        id: target.id,
        startX: e.clientX,
        startY: e.clientY,
        origX: v.xVal,
        origY: v.yVal,
        xProp: v.xProp,
        yProp: v.yProp
      };
    });
  }

  function rebindSectionCanvases() {
    attachCanvasPick(() => document.querySelector('#mempelai .mempelai-bingkai'), 'mempelai');
    attachCanvasPick(() => document.querySelector('#acara'), 'acara');
    attachCanvasPick(() => document.querySelector('.sec-hitung'), 'extra');
    attachCanvasPick(() => document.querySelector('.sec-ucapan'), 'extra');
    attachCanvasPick(() => document.querySelector('.penutup-bingkai'), 'extra');
  }

  attachCanvasPick(() => stage, 'hero');
  rebindSectionCanvases();

  addEventListener('pointermove', e => {
    if (!dragInfo) return;
    const sr = dragInfo.container.getBoundingClientRect();
    const dxPct = ((e.clientX - dragInfo.startX) / sr.width) * 100;
    const dyPct = ((e.clientY - dragInfo.startY) / sr.height) * 100;
    const nx = Math.round((dragInfo.origX + (dragInfo.xProp === 'left' ? dxPct : -dxPct)) * 2) / 2;
    const ny = Math.round((dragInfo.origY + (dragInfo.yProp === 'top' ? dyPct : -dyPct)) * 2) / 2;
    const isCenteredJudul = dragInfo.id === 'judul' && !getLayerVal('judul', 'hero').customX && Math.abs(nx - dragInfo.origX) < 0.5;
    updateProp(dragInfo.id, isCenteredJudul ? { yVal: ny } : { xVal: nx, yVal: ny, ...(dragInfo.id === 'judul' ? { customX: true } : {}) });
    const xr = document.getElementById('dev-x-r');
    const xn = document.getElementById('dev-x-n');
    const yr = document.getElementById('dev-y-r');
    const yn = document.getElementById('dev-y-n');
    if (xr && xn) { xr.value = nx; xn.value = nx; }
    if (yr && yn) { yr.value = ny; yn.value = ny; }
  });

  addEventListener('pointerup', () => { dragInfo = null; });

  document.getElementById('dev-add-asset').onclick = addCustomLayer;

  addEventListener('keydown', e => {
    if ((e.altKey || (e.ctrlKey && e.shiftKey)) && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      togglePanel();
      return;
    }
    if (!panelOpen || activeTab === 'konten' || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    const step = e.shiftKey ? 2 : 0.5;
    const s = scopeInfo();
    const v = getLayerVal(s.selectedId);
    if (!v || v.locked) return;
    let dx = 0, dy = 0;
    if (e.key === 'ArrowLeft') dx = -step;
    else if (e.key === 'ArrowRight') dx = step;
    else if (e.key === 'ArrowUp') dy = -step;
    else if (e.key === 'ArrowDown') dy = step;
    else return;
    e.preventDefault();
    const nx = Math.round((v.xVal + (v.xProp === 'left' ? dx : -dx)) * 2) / 2;
    const ny = Math.round((v.yVal + (v.yProp === 'top' ? dy : -dy)) * 2) / 2;
    const patch = dx !== 0
      ? { xVal: nx, yVal: ny, ...(s.selectedId === 'judul' ? { customX: true } : {}) }
      : { yVal: ny };
    updateProp(s.selectedId, patch);
    renderInspector();
  });

  function togglePanel(force) {
    panelOpen = force !== undefined ? force : !panelOpen;
    panel.classList.toggle('hidden', !panelOpen);
    pill.style.display = panelOpen ? 'none' : 'flex';
    applyAll();
  }

  pill.onclick = () => togglePanel(true);
  document.getElementById('dev-close').onclick = () => togglePanel(false);
  document.getElementById('dev-guides').onclick = e => {
    guidesOn = !guidesOn;
    e.currentTarget.classList.toggle('active', guidesOn);
    applyAll();
  };

  document.getElementById('dev-pause').onclick = e => {
    const dev = window.__DEV;
    if (!dev) return;
    dev.paused = !dev.paused;
    dev.idleTweens.forEach(t => dev.paused ? t.pause() : t.resume());
    e.currentTarget.classList.toggle('active', dev.paused);
    e.currentTarget.textContent = dev.paused ? '▶ Play' : '⏸ Pause';
  };

  const progSlider = document.getElementById('dev-prog');
  const progLbl = document.getElementById('dev-prog-lbl');
  const lockScrollBtn = document.getElementById('dev-lock-scroll');

  function setEditLock(on) {
    editLocked = on;
    lockScrollBtn.classList.toggle('active', on);
    lockScrollBtn.textContent = on ? '🔒 Edit' : '🖱 Tes Scroll';
    const dev = window.__DEV;
    if (!dev) return;
    const st = dev.tl?.scrollTrigger;
    if (on) {
      st?.getTween()?.kill();
      st?.disable(false);
      dev.lenis?.stop();
    } else {
      dev.lenis?.start();
      st?.enable(false);
      ScrollTrigger.refresh();
    }
  }

  function setHeroProgress(pct) {
    const hero = document.getElementById('hero');
    const start = hero.offsetTop;
    const end = hero.offsetTop + hero.offsetHeight - window.innerHeight;
    const y = start + (pct / 100) * Math.max(0, end - start);
    if (!editLocked && window.__DEV?.lenis) {
      window.__DEV.lenis.scrollTo(y, { immediate: true });
    } else {
      window.scrollTo(0, Math.max(start, Math.min(end, y)));
    }
    const tl = window.__DEV?.tl;
    if (tl) {
      tl.scrollTrigger?.getTween()?.kill();
      tl.progress(pct / 100);
    }
    progSlider.value = pct;
    progLbl.textContent = `${Math.round(pct)}%`;
  }

  lockScrollBtn.onclick = () => {
    setEditLock(!editLocked);
    if (editLocked) setHeroProgress(parseFloat(progSlider.value));
  };
  progSlider.oninput = () => setHeroProgress(parseFloat(progSlider.value));
  document.getElementById('dev-go-cover').onclick = () => {
    setEditLock(false);
    if (window.__DEV?.lenis) window.__DEV.lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    progSlider.value = 0;
    progLbl.textContent = '0%';
  };
  document.getElementById('dev-go-door').onclick = () => {
    setEditLock(true);
    setHeroProgress(0);
  };
  document.getElementById('dev-go-hero').onclick = () => {
    setEditLock(true);
    setHeroProgress(50);
  };

  document.getElementById('dev-play-intro').onclick = () => {
    const tl = window.__DEV?.tl;
    if (!tl) return;
    setEditLock(true);
    previewTween?.kill();
    const proxy = { p: 0 };
    previewTween = gsap.to(proxy, {
      p: 100,
      duration: 5.5,
      ease: 'none',
      onUpdate: () => setHeroProgress(proxy.p),
      onComplete: () => setHeroProgress(100)
    });
  };

  const idleSpeedR = document.getElementById('dev-idle-speed-r');
  const idleSpeedN = document.getElementById('dev-idle-speed-n');
  const setGlobalIdleSpeed = val => {
    if (!Number.isFinite(val) || val <= 0) return;
    idleSpeedR.value = val;
    idleSpeedN.value = val;
    state.anim.idleSpeed = val;
    if (window.__DEV?.animConfig) window.__DEV.animConfig.idleSpeed = val;
    window.__DEV?.idleTweens?.forEach(t => t.timeScale(val));
    saveState();
  };
  idleSpeedR.oninput = () => setGlobalIdleSpeed(parseFloat(idleSpeedR.value));
  idleSpeedN.oninput = () => setGlobalIdleSpeed(parseFloat(idleSpeedN.value));

  const scrubR = document.getElementById('dev-scrub-r');
  const scrubN = document.getElementById('dev-scrub-n');
  const setGlobalScrub = val => {
    if (!Number.isFinite(val) || val < 0) return;
    scrubR.value = val;
    scrubN.value = val;
    state.anim.scrub = val;
    applyAnimOverrides({ timeline: true });
  };
  scrubR.oninput = () => setGlobalScrub(parseFloat(scrubR.value));
  scrubN.oninput = () => setGlobalScrub(parseFloat(scrubN.value));

  addEventListener('scroll', () => {
    if (editLocked || activeTab !== 'hero') return;
    const dev = window.__DEV;
    if (!dev?.tl?.scrollTrigger) return;
    const pct = Math.round(dev.tl.scrollTrigger.progress * 100);
    progSlider.value = pct;
    progLbl.textContent = `${pct}%`;
  }, { passive: true });

  document.getElementById('dev-reset-all').onclick = () => {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  };

  function showSaveMsg(msg, isErr = false) {
    const box = document.getElementById('dev-save-msg');
    box.style.display = 'block';
    box.style.background = isErr ? '#2c1517' : '#14281d';
    box.style.color = isErr ? '#fca5a5' : '#86efac';
    box.textContent = msg;
    clearTimeout(showSaveMsg._t);
    showSaveMsg._t = setTimeout(() => { box.style.display = 'none'; }, 5500);
  }

  function generateLayersHtml() {
    const lines = [];
    for (const def of allLayers('hero')) {
      const v = getLayerVal(def.id, 'hero');
      if (def.kind === 'atas') {
        lines.push(`        <div class="layer atas ${def.id}"><img src="assets/${v.asset}" alt="" decoding="async"></div>`);
      } else if (def.id === 'istana') {
        lines.push(`        <div class="pintu-stage">\n          <img class="pintu-kiri" src="assets/pintu-kiri.webp" alt="" decoding="async" fetchpriority="high">\n          <img class="pintu-kanan" src="assets/pintu-kanan.webp" alt="" decoding="async" fetchpriority="high">\n        </div>\n        <div class="layer istana"><img class="istana-img" src="assets/${v.asset}" alt="" decoding="async" fetchpriority="high"></div>`);
      } else if (def.kind === 'overlay' || def.kind === 'bgimg') {
        lines.push(`        <div class="layer ${def.id}"></div>`);
      } else if (def.kind === 'text') {
        const inner = getEl(def, 'hero')?.innerHTML?.trim() || '<p class="kecil">The Wedding of</p>\n          <h1>Putri</h1><span class="dan">&amp;</span><h1>Qolbi</h1>';
        lines.push(`        <div class="judul">\n          ${inner}\n        </div>`);
      } else {
        const extra = def.id.startsWith('j-') ? ' jauh'
          : def.id.startsWith('ps-') ? ' pisang'
          : def.id.startsWith('k-') ? ' kuning'
          : def.id.startsWith('d-') ? ' bawah daun'
          : def.id.startsWith('m-') ? ' bawah merah'
          : def.id.startsWith('p-') ? ' bawah'
          : /^k\d+$/.test(def.id) ? ' kupu'
          : def.custom ? (isKupuAsset(v.asset) ? ' kupu' : ' bawah')
          : '';
        const prio = (def.id === 'bg' || def.id === 'rumput') ? ' fetchpriority="high"' : '';
        lines.push(`        <img class="layer${extra} ${def.id}" src="assets/${v.asset}" alt="" decoding="async"${prio}>`);
      }
    }
    return `<!-- DEV:LAYERS:START -->\n${lines.join('\n')}\n        <!-- DEV:LAYERS:END -->`;
  }

  function generateHitungAssetHtml() {
    const v = getLayerVal('hitung-hiasan', 'extra');
    return `<!-- DEV:HITUNG_ASSET:START -->\n        <img class="hitung-hiasan" src="assets/${v.asset}" alt="" loading="lazy" decoding="async">\n        <!-- DEV:HITUNG_ASSET:END -->`;
  }

  function generateUcapanAssetHtml() {
    const v = getLayerVal('ucapan-hiasan', 'extra');
    return `<!-- DEV:UCAPAN_ASSET:START -->\n        <img class="ucapan-hiasan" src="assets/${v.asset}" alt="" loading="lazy" decoding="async">\n        <!-- DEV:UCAPAN_ASSET:END -->`;
  }

  function generatePenutupLayersHtml() {
    const lines = [];
    for (const def of allLayers('extra')) {
      if (def.containerSel !== '.penutup-bingkai') continue;
      const v = getLayerVal(def.id, 'extra');
      if (def.main) lines.push(`          <img class="penutup-foto" src="assets/${v.asset}" alt="Putri &amp; Qolbi" loading="lazy" decoding="async">`);
      else lines.push(`          <img class="penutup-bunga ${def.id}" src="assets/${v.asset}" alt="" loading="lazy" decoding="async">`);
    }
    return `<!-- DEV:PENUTUP_LAYERS:START -->\n${lines.join('\n')}\n          <!-- DEV:PENUTUP_LAYERS:END -->`;
  }

  function generateThemeCss() {
    const merged = { ...THEME_DEFAULTS, ...(state.theme || {}) };
    const lines = Object.entries(merged).map(([k, v]) => `    ${k}: ${v}`);
    return `/* DEV:THEME:START */\n:root {\n${lines.join(';\n')}\n}\n/* DEV:THEME:END */`;
  }

  function generateStylesCss() {
    const GROUP_RULES = {
      jauh: '.jauh {\n    top: 20%;\n    width: 40%;\n    opacity: .3\n}',
      pisang: '.pisang {\n    bottom: 16%;\n    width: 38%;\n    opacity: .4\n}',
      atas: '.atas {\n    top: 0;\n    width: 54%;\n    aspect-ratio: 505/440;\n    overflow: hidden;\n    clip-path: inset(0);\n    -webkit-mask-image: linear-gradient(#000 72%, transparent);\n    mask-image: linear-gradient(#000 72%, transparent)\n}\n\n.atas img {\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: auto;\n    display: block\n}',
      kuning: '.kuning {\n    top: 41%;\n    width: 24%\n}',
      bawah: '.bawah {\n    bottom: 0;\n    transform-origin: 50% 105%\n}',
      daun: '.daun {\n    width: 34%;\n    bottom: -1%\n}',
      merah: '.merah {\n    width: 15%;\n    bottom: 8%\n}',
      kupu: '.kupu {\n    width: 8%\n}'
    };
    const ORIGINS = {
      rumput: '50% 60%', istana: '48.75% 70.1%', 'k-kiri': '5% 85%', 'k-kanan': '95% 85%',
      'd-kiri': '20% 105%', 'd-kanan': '80% 105%', 'p-kiri': '20% 105%', 'p-depan': '80% 105%'
    };
    const blocks = [];
    const emittedGroups = new Set();
    const emitGroup = key => {
      if (!emittedGroups.has(key) && GROUP_RULES[key]) {
        emittedGroups.add(key);
        blocks.push(GROUP_RULES[key]);
      }
    };
    for (const def of allLayers('hero')) {
      if (def.id === 'j-kiri') emitGroup('jauh');
      if (def.id === 'ps-kiri') emitGroup('pisang');
      if (def.id === 'a-kiri') emitGroup('atas');
      if (def.id === 'k-kiri') emitGroup('kuning');
      if (def.id === 'd-kiri') { emitGroup('bawah'); emitGroup('daun'); }
      if (def.id === 'm-kiri') emitGroup('merah');
      if (def.id === 'k1') emitGroup('kupu');

      const v = getLayerVal(def.id, 'hero');
      const decls = [];
      if (def.id === 'bg') {
        const movedX = v.xVal !== 0 || v.xProp !== 'left';
        const movedY = v.yVal !== 0 || v.yProp !== 'top';
        if (!movedX && !movedY) decls.push('inset: 0');
        else {
          decls.push(movedX ? `${v.xProp}: ${v.xVal}%` : 'left: 0');
          decls.push(movedY ? `${v.yProp}: ${v.yVal}%` : 'top: 0');
        }
        decls.push(`width: ${v.sizeVal}%`, 'height: 100%', 'object-fit: cover');
      } else if (def.id === 'kabut') {
        decls.push('inset: 0', 'background: linear-gradient(to bottom, rgba(109, 19, 27, .28) 0%, rgba(148, 66, 73, .22) 40%, rgba(109, 19, 27, .10) 100%)');
      } else if (def.id === 'pita') {
        decls.push(`${v.yProp}: ${v.yVal}%`, 'left: 0', 'right: 0', `height: ${v.sizeVal}px`, `background: url("assets/${v.asset}") repeat-x center/auto 100%`);
      } else if (def.id === 'judul') {
        const hasCustomX = !!(v.customX || state.hero?.judul?.xVal !== undefined || state.hero?.judul?.xProp !== undefined);
        decls.push('position: absolute', `${v.yProp}: ${v.yVal}%`, ...(hasCustomX ? [`${v.xProp}: ${v.xVal}%`] : ['left: 0', 'right: 0', 'width: fit-content', 'margin-inline: auto']), 'text-align: center', 'text-shadow: 0 0 18px rgba(243, 238, 228, .9)');
      } else {
        decls.push(`${v.xProp}: ${v.xVal}%`);
        if (v.yProp === 'bottom' && /^(j-|a-|k-)/.test(def.id)) decls.push('top: auto');
        if (v.yProp === 'top' && /^(ps-|d-|m-|p-|custom-)/.test(def.id)) decls.push('bottom: auto');
        decls.push(`${v.yProp}: ${v.yVal}%`);
        if (def.sizeProp === 'width') decls.push(`width: ${v.sizeVal}%`);
        if (def.id === 'istana') decls.push('aspect-ratio: 1');
      }
      if (['rumput', 'istana', 'kabut', 'pita'].includes(def.id) || v.opacity !== 1) decls.push(`opacity: ${v.opacity}`);
      if (v.zIndex !== '' && v.zIndex !== undefined) decls.push(`z-index: ${v.zIndex}`);
      if (v.hidden) decls.push('visibility: hidden');
      if (v.rot) decls.push(`rotate: ${v.rot}deg`);
      if (v.flipX || v.flipY) decls.push(`scale: ${v.flipX ? -1 : 1} ${v.flipY ? -1 : 1}`, 'transform-origin: center');
      else if (ORIGINS[def.id] || def.origin) decls.push(`transform-origin: ${ORIGINS[def.id] || def.origin}`);
      blocks.push(`${def.sel} {\n    ${decls.join(';\n    ')}\n}`);
    }
    return `/* DEV:STYLES:START */\n${blocks.join('\n\n')}\n/* DEV:STYLES:END */`;
  }

  function generatePositionedBlocks(tab) {
    const blocks = [];
    for (const def of allLayers(tab)) {
      const v = getLayerVal(def.id, tab);
      const decls = [];
      if (def.main) {
        decls.push('position: relative', `width: ${v.sizeVal}%`, 'margin: 0 auto', 'display: block', `z-index: ${v.zIndex ?? 2}`);
        if (def.id === 'penutup-foto') {
          decls.push(
            'filter: drop-shadow(0 10px 20px rgba(74, 11, 17, .2))',
            '-webkit-mask-image: linear-gradient(to bottom, #000 72%, rgba(0, 0, 0, .65) 87%, transparent 100%)',
            'mask-image: linear-gradient(to bottom, #000 72%, rgba(0, 0, 0, .65) 87%, transparent 100%)'
          );
        } else {
          decls.push('filter: drop-shadow(0 12px 24px rgba(74, 11, 17, .24))', 'will-change: transform');
        }
        if (v.xVal !== 0) decls.push(`${v.xProp}: ${v.xVal}%`);
        if (v.yVal !== 0) decls.push(`${v.yProp}: ${v.yVal}%`);
      } else {
        if (def.id === 'hitung-hiasan' || def.id === 'ucapan-hiasan') {
          decls.push('position: absolute', 'will-change: transform', 'pointer-events: none');
        }
        decls.push(`${v.yProp}: ${v.yVal}%`, `${v.xProp}: ${v.xVal}%`, `width: ${v.sizeVal}%`, `z-index: ${v.zIndex ?? 1}`);
        if (v.origin) decls.push(`transform-origin: ${v.origin}`);
      }
      if (v.opacity !== 1) decls.push(`opacity: ${v.opacity}`);
      if (v.hidden) decls.push('visibility: hidden');
      if (v.rot) decls.push(`rotate: ${v.rot}deg`);
      if (v.flipX || v.flipY) decls.push(`scale: ${v.flipX ? -1 : 1} ${v.flipY ? -1 : 1}`, 'transform-origin: center');
      blocks.push(`${def.sel} {\n    ${decls.join(';\n    ')}\n}`);
    }
    return blocks.join('\n\n');
  }

  function generateMpStylesCss() {
    return `/* DEV:MP_STYLES:START */\n${generatePositionedBlocks('mempelai')}\n/* DEV:MP_STYLES:END */`;
  }

  function generateAcaraStylesCss() {
    return `/* DEV:ACARA_STYLES:START */\n${generatePositionedBlocks('acara')}\n/* DEV:ACARA_STYLES:END */`;
  }

  function generateExtraStylesCss() {
    return `/* DEV:EXTRA_STYLES:START */\n${generatePositionedBlocks('extra')}\n/* DEV:EXTRA_STYLES:END */`;
  }

  function generateConfigJs() {
    const cfg = window.__DEV?.config || {};
    return `/* DEV:CONFIG:START */\nconst CONFIG = ${JSON.stringify(cfg, null, 2)};\n/* DEV:CONFIG:END */`;
  }

  function generateMpLayersJs() {
    const arr = allLayers('mempelai').map(def => {
      const v = getLayerVal(def.id, 'mempelai');
      return def.main ? { id: def.id, src: `assets/${v.asset}`, main: true } : { id: def.id, src: `assets/${v.asset}` };
    });
    return `/* DEV:MP_LAYERS:START */\nconst MP_LAYERS = ${JSON.stringify(arr, null, 2)};\n/* DEV:MP_LAYERS:END */`;
  }

  function generateAcaraAssetsJs() {
    const arr = allLayers('acara').map(def => ({ id: def.id, src: `assets/${getLayerVal(def.id, 'acara').asset}` }));
    return `/* DEV:ACARA_ASSETS:START */\nconst ACARA_ASSETS = ${JSON.stringify(arr, null, 2)};\n/* DEV:ACARA_ASSETS:END */`;
  }

  function generateAnimJs() {
    const cfg = window.__DEV?.animConfig || { scrub: 1, idleSpeed: 1, layers: {} };
    return `/* DEV:ANIM:START */\nconst ANIM_CONFIG = ${JSON.stringify(cfg, null, 2)};\n/* DEV:ANIM:END */`;
  }

  function replaceMarker(src, startTag, endTag, replacement) {
    const i = src.indexOf(startTag);
    const j = src.indexOf(endTag);
    if (i === -1 || j === -1 || j < i) throw new Error(`Marker ${startTag} tidak ditemukan`);
    return src.slice(0, i) + replacement + src.slice(j + endTag.length);
  }

  function buildUpdatedFiles(html, css, js) {
    let nextCss = replaceMarker(css, '/* DEV:THEME:START */', '/* DEV:THEME:END */', generateThemeCss());
    nextCss = replaceMarker(nextCss, '/* DEV:STYLES:START */', '/* DEV:STYLES:END */', generateStylesCss());
    nextCss = replaceMarker(nextCss, '/* DEV:MP_STYLES:START */', '/* DEV:MP_STYLES:END */', generateMpStylesCss());
    nextCss = replaceMarker(nextCss, '/* DEV:ACARA_STYLES:START */', '/* DEV:ACARA_STYLES:END */', generateAcaraStylesCss());
    nextCss = replaceMarker(nextCss, '/* DEV:EXTRA_STYLES:START */', '/* DEV:EXTRA_STYLES:END */', generateExtraStylesCss());

    let nextJs = replaceMarker(js, '/* DEV:CONFIG:START */', '/* DEV:CONFIG:END */', generateConfigJs());
    nextJs = replaceMarker(nextJs, '/* DEV:MP_LAYERS:START */', '/* DEV:MP_LAYERS:END */', generateMpLayersJs());
    nextJs = replaceMarker(nextJs, '/* DEV:ACARA_ASSETS:START */', '/* DEV:ACARA_ASSETS:END */', generateAcaraAssetsJs());
    nextJs = replaceMarker(nextJs, '/* DEV:ANIM:START */', '/* DEV:ANIM:END */', generateAnimJs());

    let nextHtml = replaceMarker(html, '<!-- DEV:LAYERS:START -->', '<!-- DEV:LAYERS:END -->', generateLayersHtml());
    nextHtml = replaceMarker(nextHtml, '<!-- DEV:HITUNG_ASSET:START -->', '<!-- DEV:HITUNG_ASSET:END -->', generateHitungAssetHtml());
    nextHtml = replaceMarker(nextHtml, '<!-- DEV:UCAPAN_ASSET:START -->', '<!-- DEV:UCAPAN_ASSET:END -->', generateUcapanAssetHtml());
    nextHtml = replaceMarker(nextHtml, '<!-- DEV:PENUTUP_LAYERS:START -->', '<!-- DEV:PENUTUP_LAYERS:END -->', generatePenutupLayersHtml());

    return {
      'index.html': nextHtml,
      'style.css': nextCss,
      'script.js': nextJs
    };
  }

  function reloadMainStylesheet(serverBase) {
    const links = [...document.querySelectorAll('link[rel="stylesheet"]')];
    const link = links.find(l => /(?:^|\/)style\.css(?:\?|$)/i.test(l.getAttribute('href') || ''));
    if (!link) return Promise.resolve();
    return new Promise(resolve => {
      const prefix = serverBase ? `${serverBase}/` : '';
      const next = document.createElement('link');
      next.rel = 'stylesheet';
      next.href = `${prefix}style.css?t=${Date.now()}`;
      next.onload = () => { link.remove(); resolve(); };
      next.onerror = () => resolve();
      link.after(next);
    });
  }

  function clearDirtyStateAfterDiskSave() {
    for (const [tab, arr, defaults, customArr] of [
      ['hero', HERO_LAYERS, HERO_DEFAULTS, state.heroCustom],
      ['mempelai', MP_LAYERS_DEF, MP_DEFAULTS, state.mpCustom],
      ['acara', ACARA_LAYERS_DEF, ACARA_DEFAULTS, state.acaraCustom],
      ['extra', EXTRA_LAYERS_DEF, EXTRA_DEFAULTS, state.extraCustom]
    ]) {
      for (const l of arr) {
        const cur = getLayerVal(l.id, tab);
        if (l.id === 'judul') {
          if (state.hero?.judul?.customX !== undefined) cur.customX = !!state.hero.judul.customX;
          else if (state.hero?.judul?.xVal !== undefined || state.hero?.judul?.xProp !== undefined) cur.customX = true;
        }
        Object.assign(l, cur);
        l.baseRot = cur.rot || 0;
        defaults[l.id] = { rot: 0, flipX: false, flipY: false, ...l };
      }
      for (const c of customArr) {
        const cur = getLayerVal(c.id, tab);
        Object.assign(c, cur);
        c.baseRot = cur.rot || 0;
      }
      diskCustomIds[tab] = new Set(customArr.map(c => c.id));
    }
    state.hero = {}; state.mp = {}; state.acara = {}; state.extra = {};
    state.theme = {}; state.anim = {}; state.config = null;
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    applyAll({ refreshOpacity: activeTab === 'hero', skipSave: true });
    renderLayers();
    renderInspector();
    updateDirtyBadge();
  }

  async function findDevServerBase() {
    const candidates = location.protocol === 'file:' ? ['http://127.0.0.1:3300'] : ['', 'http://127.0.0.1:3300'];
    for (const base of candidates) {
      try {
        const ping = await fetch(`${base}/__dev_ping`, { cache: 'no-store' });
        if (ping.ok) return base;
      } catch {}
    }
    return null;
  }

  async function saveFilesToDisk() {
    try {
      const serverBase = await findDevServerBase();
      if (serverBase !== null) {
        const [html, css, js] = await Promise.all([
          fetch(`${serverBase}/index.html`, { cache: 'no-store' }).then(r => r.text()),
          fetch(`${serverBase}/style.css`, { cache: 'no-store' }).then(r => r.text()),
          fetch(`${serverBase}/script.js`, { cache: 'no-store' }).then(r => r.text())
        ]);
        const nextFiles = buildUpdatedFiles(html, css, js);
        const resp = await fetch(`${serverBase}/__dev_save`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ files: nextFiles })
        });
        const data = await resp.json();
        if (!data.ok) throw new Error(data.error || 'Gagal menyimpan');
        await reloadMainStylesheet(serverBase);
        clearDirtyStateAfterDiskSave();
        showSaveMsg('✅ Tersimpan ke index.html, style.css, script.js! Web asli sudah ikut terupdate.');
        return;
      }

      if (location.protocol === 'file:') {
        showSaveMsg('Jalankan mulai-dev.bat terlebih dahulu agar bisa menyimpan langsung ke file!', true);
        return;
      }

      if (window.showDirectoryPicker) {
        if (!savedDirHandle) savedDirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        const readText = async name => await (await (await savedDirHandle.getFileHandle(name)).getFile()).text();
        const writeText = async (name, content) => {
          const w = await (await savedDirHandle.getFileHandle(name)).createWritable();
          await w.write(content);
          await w.close();
        };
        const [html, css, js] = await Promise.all([readText('index.html'), readText('style.css'), readText('script.js')]);
        const nextFiles = buildUpdatedFiles(html, css, js);
        await Promise.all(Object.entries(nextFiles).map(([n, c]) => writeText(n, c)));
        clearDirtyStateAfterDiskSave();
        showSaveMsg('✅ Tersimpan langsung ke folder undangan-melayu1!');
        return;
      }

      showSaveMsg('Server dev belum aktif. Jalankan mulai-dev.bat atau gunakan tombol Export.', true);
    } catch (err) {
      if (err?.name === 'AbortError') return;
      showSaveMsg('Gagal simpan: ' + err.message, true);
    }
  }

  document.getElementById('dev-save-file').onclick = saveFilesToDisk;

  document.getElementById('dev-export').onclick = () => {
    const out = [
      generateLayersHtml(), '',
      generateHitungAssetHtml(), '',
      generateUcapanAssetHtml(), '',
      generatePenutupLayersHtml(), '',
      generateThemeCss(), '',
      generateStylesCss(), '',
      generateMpStylesCss(), '',
      generateAcaraStylesCss(), '',
      generateExtraStylesCss(), '',
      generateConfigJs(), '',
      generateMpLayersJs(), '',
      generateAcaraAssetsJs(), '',
      generateAnimJs()
    ].join('\n');
    document.getElementById('dev-exp-text').value = out;
    document.getElementById('dev-exp-msg').textContent = '';
    exportModal.classList.add('open');
  };

  document.getElementById('dev-exp-close').onclick = () => exportModal.classList.remove('open');
  document.getElementById('dev-exp-copy').onclick = async () => {
    const txt = document.getElementById('dev-exp-text').value;
    try {
      await navigator.clipboard.writeText(txt);
      document.getElementById('dev-exp-msg').textContent = 'Tersalin!';
    } catch {
      document.getElementById('dev-exp-text').select();
      document.execCommand('copy');
      document.getElementById('dev-exp-msg').textContent = 'Tersalin!';
    }
  };

  // Init Dev Mode
  window.__DEV?.clearKontenScroll?.();
  document.getElementById('loading')?.classList.add('selesai');
  document.body.classList.remove('terkunci');
  if (state.config && window.__DEV?.config) {
    Object.assign(window.__DEV.config, state.config);
    window.__DEV.renderContent?.({ skipReveal: true });
    window.__DEV.tick?.();
    rebindSectionCanvases();
  }
  window.__DEV?.lenis?.start();
  if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
  setEditLock(true);
  for (const tab of ['hero', 'mempelai', 'acara', 'extra']) applyAssetsFor(tab);
  for (const c of state.heroCustom) {
    if (!state.anim.layers?.[c.id] && !window.__DEV?.animConfig?.layers?.[c.id]) {
      if (!state.anim.layers) state.anim.layers = {};
      state.anim.layers[c.id] = defaultHeroAnimForAsset(getLayerVal(c.id, 'hero').asset);
    }
  }
  applyAnimOverrides({
    timeline: !!(state.anim.scrub !== undefined || state.heroCustom.length || (state.anim.layers && Object.keys(state.anim.layers).length)),
    idle: !!(state.anim.idleSpeed !== undefined || state.heroCustom.length || state.mpCustom.length || state.acaraCustom.length || state.extraCustom.length || (state.anim.layers && Object.keys(state.anim.layers).length))
  });
  if (window.__DEV?.animConfig) {
    idleSpeedR.value = idleSpeedN.value = window.__DEV.animConfig.idleSpeed ?? 1;
    scrubR.value = scrubN.value = window.__DEV.animConfig.scrub ?? 1;
  }
  setHeroProgress(50);
  applyAll({ refreshOpacity: true, skipSave: true });
  renderLayers();
  renderInspector();
  updateDirtyBadge();
  pill.style.display = 'none';
  requestAnimationFrame(() => setHeroProgress(50));
  findDevServerBase().then(base => {
    if (base === null) return;
    return fetch(`${base}/__dev_assets`, { cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (!data?.ok || !Array.isArray(data.assets)) return;
        const merged = [...new Set([...ASSETS, ...data.assets])].sort((a, b) => a.localeCompare(b));
        ASSETS.length = 0;
        ASSETS.push(...merged);
        if (activeTab !== 'konten') renderInspector();
      });
  }).catch(() => {});
})();
