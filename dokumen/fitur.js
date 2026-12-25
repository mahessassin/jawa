/*!
 * Fitur tambahan halaman Dokumen aksara.terus.in: urungkan/ulangi, pengaturan halaman, Latin berdampingan,
 * seret untuk mengatur urutan blok, cari dan ganti, hitung kata, dan bisa dipakai tanpa internet.
 * Berkas ini sama untuk semua aksara. Halaman memanggil DokumenFitur.pasang(api) sekali,
 * DokumenFitur.rekam() setiap dokumen berubah, dan DokumenFitur.mulai() setiap dokumen dibuka.
 * © 2026 Mahesa Muhammad Elba
 */
(() => {
  const SRC = document.currentScript && document.currentScript.src;
  const KERTAS = { A4: [210, 297], F4: [215, 330], A5: [148, 210], Letter: [216, 279] };
  const TEPI = { sempit: 12.7, normal: 20, lebar: 30 };
  let api = null;
  const $ = id => document.getElementById(id);
  const dok = () => api.ambil();
  const setelan = () => dok().setelan;

  // ---------- Gaya ----------
  const gaya = document.createElement('style');
  gaya.textContent = `
.fitur-sep{width:1px;align-self:stretch;background:var(--line);margin:4px 2px}
.format .tbl:disabled{opacity:.35;cursor:default;border-color:var(--line)}
.hitung-kata{font-size:12.5px;color:var(--soft);white-space:nowrap}
@media (max-width:860px){.hitung-kata{display:none}}
.panel-cari{flex:1 1 100%;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px;margin:0;border:1px solid var(--line);border-radius:14px;background:var(--card);box-shadow:0 10px 30px -18px rgba(0,0,0,.35)}
.panel-cari[hidden]{display:none}
.panel-cari input{min-width:0;height:38px;padding:0 10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:400 15px var(--sans)}
.panel-cari input:focus{outline:2px solid var(--aksen);outline-offset:-1px}
.panel-cari .aksi{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.panel-cari .aksi button{min-height:34px;padding:0 12px;border:1px solid var(--line);border-radius:999px;background:none;color:var(--ink);font:500 13px var(--sans);cursor:pointer}
.panel-cari .aksi button:hover{border-color:var(--aksen)}
.panel-cari .aksi button:disabled{opacity:.4;cursor:default}
.panel-cari .info{order:9;flex:1 1 100%;font-size:12.5px;color:var(--soft)}
.panel-cari .tutup{margin-left:auto}
.blok-kepala .seret{cursor:grab;touch-action:none;color:var(--soft);font:700 15px/1 var(--sans);letter-spacing:-2px;padding:0 6px}
.blok-kepala .seret:active{cursor:grabbing}
.blok.diseret{opacity:.55;outline:2px dashed var(--aksen);outline-offset:2px}
.garis-sisip{position:absolute;left:0;right:0;height:3px;border-radius:2px;background:var(--aksen);pointer-events:none;z-index:20}
body.menyeret,body.menyeret *{cursor:grabbing!important;user-select:none!important}
.atur-halaman .seg button{min-width:0}
.atur-halaman .baris[aria-disabled=true]{opacity:.45;pointer-events:none}
/* Latin berdampingan dengan aksara */
.kertas[data-tata=samping]>div:has(>.lat){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:8mm;align-items:start}
.kertas[data-tata=samping]>div>.lat{margin:0;padding-top:.55em}
.kertas[data-tata=samping]>.b-judul>.lat{align-self:center;padding-top:0;text-align:start}
.kertas[data-tata=samping] .aks-daftar .isi{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:8mm;align-items:start}
.kertas[data-tata=samping] .aks-daftar .isi .lat{margin:0;padding-top:.45em}
`;
  document.head.appendChild(gaya);
  const gayaHalaman = document.createElement('style');
  document.head.appendChild(gayaHalaman);

  // ---------- Pengaturan halaman ----------
  const ukuranHalaman = () => {
    const s = setelan(), [w, h] = KERTAS[s.kertas] || KERTAS.A4, datar = s.arah === 'datar';
    return { w: datar ? h : w, h: datar ? w : h, tepi: TEPI[s.tepi] || TEPI.normal, nomor: !!s.nomor };
  };
  const terapkanHalaman = () => {
    if (!api || !dok()) return;
    const k = api.kertas, u = ukuranHalaman(), s = setelan();
    k.dataset.rasio = (u.h / u.w).toFixed(5); k.dataset.nomor = u.nomor ? 'ya' : 'tidak';
    k.dataset.tata = s.latin && s.tata === 'samping' ? 'samping' : 'bawah';
    const kertasCss = `.kertas{width:${u.w}mm;min-height:${u.h}mm;padding:${u.tepi}mm}`;
    const nomor = u.nomor ? `@bottom-center{content:counter(page);font:10pt 'Plus Jakarta Sans',sans-serif;color:#77665b}` : '';
    const isi = kertasCss + `@media print{@page{size:${u.w}mm ${u.h}mm;margin:${u.tepi}mm;${nomor}}.kertas{width:auto;min-height:0;padding:0}}`;
    if (gayaHalaman.textContent !== isi) { gayaHalaman.textContent = isi; requestAnimationFrame(() => dispatchEvent(new Event('resize'))); }
  };
  const seg = (kunci, label, pilihan) => `<div class="baris"><span>${label}</span><div class="seg" role="group" aria-label="${label}">`
    + pilihan.map(([v, t]) => `<button type="button" data-hal="${kunci}" data-nilai="${v}">${t}</button>`).join('') + '</div></div>';
  const pasangAturHalaman = () => {
    const panel = document.querySelector('#menu-atur .panel'); if (!panel || panel.querySelector('.atur-halaman')) return;
    const latin = $('atur-latin') && $('atur-latin').closest('.baris');
    if (latin) latin.insertAdjacentHTML('afterend', `<div class="atur-halaman" id="baris-tata">${seg('tata', 'Letak tulisan Latin', [['bawah', 'Di bawah aksara'], ['samping', 'Berdampingan']])}</div>`);
    panel.insertAdjacentHTML('beforeend', '<hr><div class="atur-halaman">'
      + seg('kertas', 'Ukuran kertas', [['A4', 'A4'], ['F4', 'F4'], ['A5', 'A5'], ['Letter', 'Letter']])
      + seg('arah', 'Arah kertas', [['tegak', 'Tegak'], ['datar', 'Mendatar']])
      + seg('tepi', 'Tepi kertas', [['sempit', 'Sempit'], ['normal', 'Normal'], ['lebar', 'Lebar']])
      + '<div class="baris"><label class="cek"><input type="checkbox" id="atur-nomor"> Nomor halaman (cetak, PDF, dan gambar)</label></div></div>');
    panel.addEventListener('click', e => {
      const b = e.target.closest('[data-hal]'); if (!b) return;
      setelan()[b.dataset.hal] = b.dataset.nilai; sinkronHalaman(); api.segarkan(); api.simpan();
    });
    $('atur-nomor').addEventListener('change', e => { setelan().nomor = e.target.checked; sinkronHalaman(); api.simpan(); });
    if ($('atur-latin')) $('atur-latin').addEventListener('change', () => setTimeout(sinkronHalaman));
  };
  const sinkronHalaman = () => {
    const s = setelan(), nilai = { kertas: s.kertas || 'A4', arah: s.arah || 'tegak', tepi: s.tepi || 'normal', tata: s.tata || 'bawah' };
    document.querySelectorAll('[data-hal]').forEach(b => b.setAttribute('aria-pressed', nilai[b.dataset.hal] === b.dataset.nilai));
    if ($('atur-nomor')) $('atur-nomor').checked = !!s.nomor;
    const t = $('baris-tata'); if (t) t.querySelector('.baris').setAttribute('aria-disabled', !s.latin);
    terapkanHalaman();
  };

  // ---------- Urungkan dan ulangi ----------
  const MAKS = 200;
  let riwayat = [], pos = -1, tRekam = 0;
  const idGbr = new WeakMap(); let nGbr = 0;
  const salin = d => ({
    judul: d.judul, setelan: { ...d.setelan },
    blok: d.blok.map(b => ({ ...b, ...(b.sel ? { sel: b.sel.map(r => [...r]) } : {}), ...(b.pas ? { pas: [...b.pas] } : {}) }))
  });
  const kunci = s => JSON.stringify(s, (k, v) => (v instanceof Blob ? 'gbr' + (idGbr.get(v) || (idGbr.set(v, ++nGbr), nGbr)) : v));
  const catat = () => {
    clearTimeout(tRekam); tRekam = 0; if (!api) return;
    const s = salin(dok()), kk = kunci(s);
    if (pos >= 0 && riwayat[pos].k === kk) return;
    riwayat.splice(pos + 1); riwayat.push({ s, k: kk });
    if (riwayat.length > MAKS) riwayat.shift();
    pos = riwayat.length - 1; tombolRiwayat();
  };
  const pulihkan = arah => {
    if (tRekam) catat();
    const p = pos + arah; if (p < 0 || p >= riwayat.length) return;
    const aktif = document.activeElement, blokId = aktif && aktif.closest && aktif.closest('.blok') && aktif.closest('.blok').dataset.id;
    pos = p; const s = salin(riwayat[p].s), d = dok();
    d.judul = s.judul; d.setelan = s.setelan; d.blok = s.blok;
    api.segarkan(); sinkronHalaman(); api.simpan(); tombolRiwayat(); hitung();
    if (blokId) { const f = api.daftar.querySelector(`.blok[data-id="${blokId}"] textarea, .blok[data-id="${blokId}"] input`); if (f) { f.focus({ preventScroll: true }); if (f.setSelectionRange && f.type !== 'checkbox') f.setSelectionRange(f.value.length, f.value.length); } }
  };
  const tombolRiwayat = () => {
    if ($('fitur-urung')) $('fitur-urung').disabled = pos <= 0;
    if ($('fitur-ulang')) $('fitur-ulang').disabled = pos >= riwayat.length - 1;
  };

  // ---------- Hitung kata ----------
  const teksSemua = () => dok().blok.flatMap(b => b.jenis === 'tabel' ? b.sel.flat() : b.jenis === 'gambar' ? [b.ket || ''] : [b.teks || '']);
  const jumlahKata = () => teksSemua().join(' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_^]/g, '').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  const hitung = () => {
    const el = $('hitung-kata'); if (!el || !api) return;
    const n = jumlahKata(); el.textContent = n ? `${n.toLocaleString('id-ID')} kata` : '';
    if (!$('panel-cari').hidden) cariInfo();
  };

  // ---------- Cari dan ganti ----------
  const reCari = (q, g = true) => new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), g ? 'gi' : 'i');
  const kolom = () => [...api.daftar.querySelectorAll('textarea[data-aksi="teks"], input[data-aksi="sel"], input[data-aksi="ket"]')];
  const cariInfo = () => {
    const q = $('cari-q').value, info = $('cari-info');
    const kata = jumlahKata(), dasar = `${kata.toLocaleString('id-ID')} kata, ${teksSemua().join('').length.toLocaleString('id-ID')} huruf`;
    if (!q) { info.textContent = dasar; ['cari-mundur', 'cari-maju', 'cari-ganti', 'cari-semua'].forEach(i => ($(i).disabled = true)); return 0; }
    const n = kolom().reduce((a, f) => a + (f.value.match(reCari(q)) || []).length, 0);
    info.textContent = n ? `${n} ditemukan · ${dasar}` : `Tidak ditemukan · ${dasar}`;
    ['cari-mundur', 'cari-maju', 'cari-ganti', 'cari-semua'].forEach(i => ($(i).disabled = !n));
    return n;
  };
  const kini = () => { const a = document.activeElement; return kolom().includes(a) ? a : null; };
  const lompat = arah => {
    const q = $('cari-q').value; if (!q) return;
    const fs = kolom(), re = reCari(q), cocok = [];
    fs.forEach((f, i) => { for (const m of f.value.matchAll(re)) cocok.push({ f, i, a: m.index, z: m.index + m[0].length }); });
    if (!cocok.length) return;
    const a = kini(), ia = a ? fs.indexOf(a) : -1, sa = a ? a.selectionStart : -1;
    let j = arah > 0 ? cocok.findIndex(c => c.i > ia || (c.i === ia && c.a > sa)) : -1;
    if (arah < 0) for (let x = cocok.length - 1; x >= 0; x--) { const c = cocok[x]; if (c.i < ia || (c.i === ia && c.a < sa)) { j = x; break; } }
    if (j < 0) j = arah > 0 ? 0 : cocok.length - 1;
    const c = cocok[j];
    c.f.focus({ preventScroll: true }); c.f.setSelectionRange(c.a, c.z);
    c.f.closest('.blok').scrollIntoView({ block: 'center', behavior: 'smooth' });
    $('cari-q').focus({ preventScroll: true });   // fokus kembali ke kotak cari agar bisa terus menekan Enter
    terpilih = c;
  };
  let terpilih = null;
  const kirimInput = f => f.dispatchEvent(new Event('input', { bubbles: true }));
  const ganti = () => {
    const q = $('cari-q').value, r = $('cari-r').value; if (!q) return;
    const c = terpilih;
    if (c && document.contains(c.f) && reCari(q, false).test(c.f.value.slice(c.a, c.z)) && c.f.value.slice(c.a, c.z).length === c.z - c.a) {
      c.f.setRangeText(r, c.a, c.z, 'end'); kirimInput(c.f); terpilih = null;
    }
    lompat(1); cariInfo();
  };
  const gantiSemua = () => {
    const q = $('cari-q').value, r = $('cari-r').value; if (!q) return;
    let n = 0;
    kolom().forEach(f => { const re = reCari(q), m = f.value.match(re); if (!m) return; n += m.length; f.value = f.value.replace(re, () => r); kirimInput(f); });
    terpilih = null; cariInfo();
    api.pesan(n ? `${n} diganti.` : 'Tidak ada yang diganti.', n ? 'Urungkan' : '', () => pulihkan(-1));
  };
  const bukaCari = () => {
    const p = $('panel-cari'); p.hidden = false;
    const a = kini(); if (a && a.selectionEnd > a.selectionStart) $('cari-q').value = a.value.slice(a.selectionStart, a.selectionEnd);
    cariInfo(); $('cari-q').focus(); $('cari-q').select();
  };
  const tutupCari = () => { $('panel-cari').hidden = true; terpilih = null; };

  // ---------- Seret untuk mengatur urutan blok ----------
  const pasangPegangan = () => {
    api.daftar.querySelectorAll('.blok-kepala').forEach(k => {
      if (k.querySelector('.seret')) return;
      k.querySelector('.alat')?.insertAdjacentHTML('afterbegin', '<button type="button" class="mini seret" aria-label="Seret untuk memindahkan blok" title="Seret untuk memindahkan">⋮⋮</button>');
    });
  };
  let seret = null;
  const mulaiSeret = e => {
    const h = e.target.closest('.seret'); if (!h || e.button > 0) return;
    const blok = h.closest('.blok'); if (!blok) return;
    e.preventDefault(); h.setPointerCapture?.(e.pointerId);
    const garis = document.createElement('div'); garis.className = 'garis-sisip';
    const wadah = api.daftar; if (getComputedStyle(wadah).position === 'static') wadah.style.position = 'relative';
    wadah.appendChild(garis); blok.classList.add('diseret'); document.body.classList.add('menyeret');
    seret = { h, blok, garis, id: blok.dataset.id, ke: null, y: e.clientY, gulir: 0 };
    geser(e);
  };
  const geser = e => {
    if (!seret) return;
    seret.y = e.clientY;
    const bloks = [...api.daftar.querySelectorAll('.blok')], wadah = api.daftar.getBoundingClientRect();
    let ke = bloks.length;
    for (let i = 0; i < bloks.length; i++) { const r = bloks[i].getBoundingClientRect(); if (e.clientY < r.top + r.height / 2) { ke = i; break; } }
    seret.ke = ke;
    const acuan = bloks[ke] ? bloks[ke].getBoundingClientRect().top - 6 : bloks[bloks.length - 1].getBoundingClientRect().bottom + 3;
    seret.garis.style.top = (acuan - wadah.top) + 'px';
    // Gulir otomatis bila penunjuk mendekati tepi kolom
    const kol = api.gulir || document.scrollingElement, rk = kol.getBoundingClientRect ? kol.getBoundingClientRect() : { top: 0, bottom: innerHeight };
    const atas = Math.max(rk.top, 0), bawah = Math.min(rk.bottom, innerHeight);
    seret.laju = e.clientY < atas + 60 ? -12 : e.clientY > bawah - 60 ? 12 : 0;
    if (seret.laju && !seret.gulir) { const jalan = () => { if (!seret || !seret.laju) { if (seret) seret.gulir = 0; return; } kol.scrollTop += seret.laju; geser({ clientY: seret.y }); seret.gulir = requestAnimationFrame(jalan); }; seret.gulir = requestAnimationFrame(jalan); }
  };
  const lepasSeret = () => {
    if (!seret) return;
    const { blok, garis, id, ke } = seret; cancelAnimationFrame(seret.gulir); seret = null;
    garis.remove(); blok.classList.remove('diseret'); document.body.classList.remove('menyeret');
    const d = dok(), dari = d.blok.findIndex(b => b.id === id); if (dari < 0 || ke == null) return;
    let tuju = ke > dari ? ke - 1 : ke;
    if (tuju === dari) return;
    const [b] = d.blok.splice(dari, 1); d.blok.splice(tuju, 0, b);
    api.segarkan(); api.simpan();
    const k = api.daftar.querySelector(`.blok[data-id="${id}"]`); k?.scrollIntoView({ block: 'nearest' }); k?.querySelector('.seret')?.focus({ preventScroll: true });
  };
  // Papan ketik: tombol pegangan + panah atas/bawah memindahkan blok
  const seretPapan = e => {
    const h = e.target.closest && e.target.closest('.seret'); if (!h || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
    e.preventDefault(); h.closest('.blok').querySelector(`[data-aksi="${e.key === 'ArrowUp' ? 'naik' : 'turun'}"]`)?.click();
    const id = h.closest('.blok')?.dataset.id; setTimeout(() => api.daftar.querySelector(`.blok[data-id="${id}"] .seret`)?.focus());
  };

  // ---------- Tanpa internet ----------
  const pasangOffline = () => {
    if (!('serviceWorker' in navigator) || !SRC || location.protocol === 'file:') return;
    navigator.serviceWorker.register(new URL('sw.js', SRC), { scope: new URL('./', SRC).pathname }).then(() => navigator.serviceWorker.ready).then(reg => {
      // Simpan berkas yang sudah dimuat halaman ini (font, mesin alih aksara) agar langsung tersedia tanpa internet
      const berkas = [location.href.split('#')[0], ...performance.getEntriesByType('resource').map(r => r.name)].filter(u => u.startsWith(location.origin) || /fonts\.(googleapis|gstatic)\.com/.test(u));
      reg.active?.postMessage({ simpan: berkas });
    }).catch(() => {});
  };

  // ---------- Pasang ----------
  const pasang = a => {
    api = a;
    // Tombol urungkan, ulangi, dan cari di bilah format
    const fmt = document.querySelector('.alat-tulis .format');
    if (fmt) fmt.insertAdjacentHTML('beforeend', '<span class="fitur-sep" aria-hidden="true"></span>'
      + '<button type="button" class="tbl" id="fitur-urung" title="Urungkan (Ctrl/⌘ + Z)" aria-label="Urungkan" disabled><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg></button>'
      + '<button type="button" class="tbl" id="fitur-ulang" title="Ulangi (Ctrl/⌘ + Shift + Z)" aria-label="Ulangi" disabled><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg></button>'
      + '<button type="button" class="tbl" id="fitur-cari" title="Cari dan ganti (Ctrl/⌘ + F di kolom Tulis)" aria-label="Cari dan ganti"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg></button>');
    $('fitur-urung')?.addEventListener('click', () => pulihkan(-1));
    $('fitur-ulang')?.addEventListener('click', () => pulihkan(1));
    $('fitur-cari')?.addEventListener('click', () => ($('panel-cari').hidden ? bukaCari() : tutupCari()));
    // Panel cari di atas daftar blok
    (fmt || api.daftar).insertAdjacentHTML(fmt ? 'afterend' : 'beforebegin', '<div class="panel-cari" id="panel-cari" role="search" hidden>'
      + '<input type="search" id="cari-q" placeholder="Cari…" aria-label="Cari" spellcheck="false" autocomplete="off">'
      + '<input type="text" id="cari-r" placeholder="Ganti dengan…" aria-label="Ganti dengan" spellcheck="false" autocomplete="off">'
      + '<div class="aksi"><button type="button" id="cari-mundur" aria-label="Sebelumnya">↑</button><button type="button" id="cari-maju" aria-label="Berikutnya">↓</button>'
      + '<button type="button" id="cari-ganti">Ganti</button><button type="button" id="cari-semua">Ganti semua</button>'
      + '<span class="info" id="cari-info" aria-live="polite"></span><button type="button" class="tutup" id="cari-tutup" aria-label="Tutup pencarian">✕</button></div></div>');
    $('cari-q').addEventListener('input', () => { terpilih = null; cariInfo(); });
    $('cari-q').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); lompat(e.shiftKey ? -1 : 1); } if (e.key === 'Escape') tutupCari(); });
    $('cari-r').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ganti(); } if (e.key === 'Escape') tutupCari(); });
    $('cari-maju').addEventListener('click', () => lompat(1));
    $('cari-mundur').addEventListener('click', () => lompat(-1));
    $('cari-ganti').addEventListener('click', ganti);
    $('cari-semua').addEventListener('click', gantiSemua);
    $('cari-tutup').addEventListener('click', tutupCari);
    // Hitungan kata di bilah atas
    $('status')?.insertAdjacentHTML('afterend', '<span class="hitung-kata" id="hitung-kata" aria-live="off"></span>');
    // Pintasan papan ketik
    document.addEventListener('keydown', e => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const el = e.target instanceof Element ? e.target : document.body, k = e.key.toLowerCase();
      if (el.closest('dialog, .panel-cari, .panel') || (el.matches('input, textarea') && !el.closest('#tulis'))) return;   // kotak lain (judul, cari, tautan) memakai urungkan bawaan browser
      const diKolom = el.closest('#tulis');
      if (k === 'z' && !e.shiftKey) { e.preventDefault(); pulihkan(-1); }
      else if ((k === 'z' && e.shiftKey) || k === 'y') { e.preventDefault(); pulihkan(1); }
      else if (k === 'f' && diKolom) { e.preventDefault(); bukaCari(); }
    });
    // Pegangan seret di setiap blok, juga sesudah daftar digambar ulang
    new MutationObserver(pasangPegangan).observe(api.daftar, { childList: true });
    pasangPegangan();
    api.daftar.addEventListener('pointerdown', mulaiSeret);
    api.daftar.addEventListener('keydown', seretPapan);
    addEventListener('pointermove', geser);
    addEventListener('pointerup', lepasSeret);
    addEventListener('pointercancel', lepasSeret);
    // Pengaturan halaman selalu diterapkan sesudah kertas digambar ulang
    pasangAturHalaman();
    new MutationObserver(terapkanHalaman).observe(api.kertas, { childList: true });
    pasangOffline();
  };

  window.DokumenFitur = {
    pasang,
    // Dipanggil setiap dokumen dibuka: riwayat urungkan dimulai dari awal
    mulai() { if (!api) return; clearTimeout(tRekam); tRekam = 0; riwayat = []; pos = -1; catat(); sinkronHalaman(); hitung(); },
    // Dipanggil setiap dokumen berubah; ketikan beruntun digabung menjadi satu langkah urungkan
    rekam() { if (!api) return; clearTimeout(tRekam); tRekam = setTimeout(() => { catat(); hitung(); }, 450); },
    // Untuk halaman: ukuran halaman (mm) dan apakah nomor halaman dipakai, misalnya saat menyimpan gambar
    halaman: () => (api ? ukuranHalaman() : { w: 210, h: 297, tepi: 20, nomor: false })
  };
})();
