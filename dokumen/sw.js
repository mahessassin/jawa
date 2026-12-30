/*!
 * Pekerja latar halaman Dokumen aksara.terus.in: menyimpan salinan halaman, font, dan mesin alih aksara
 * agar Dokumen tetap bisa dibuka dan dipakai tanpa internet. Halaman selalu diambil dari jaringan bila ada.
 * © 2026 Mahesa Muhammad Elba
 */
// Satu domain memuat banyak aksara: nama salinan dibedakan per folder agar pembaruan satu aksara tidak menghapus yang lain
const VERSI = '528979cc', AWAL = 'dokumen:' + self.registration.scope + ':', CACHE = AWAL + VERSI;
const boleh = u => u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(AWAL) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

// Halaman mengirim daftar berkas yang sudah dimuatnya
self.addEventListener('message', e => {
  const daftar = (e.data && e.data.simpan) || [];
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of daftar) {
      try { const url = new URL(u); if (!boleh(url) || url.pathname.includes('/gtag/') || (await c.match(url.href))) continue; const r = await fetch(url.href, { mode: url.origin === location.origin ? 'same-origin' : 'cors', credentials: 'omit' }); if (r.ok) await c.put(url.href, r); } catch (_) {}
    }
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const url = new URL(r.url); if (!boleh(url)) return;
  if (r.mode === 'navigate') {
    // Halaman: jaringan dulu supaya selalu versi terbaru; salinan hanya saat tanpa internet
    e.respondWith((async () => {
      const c = await caches.open(CACHE), kunci = url.origin + url.pathname;
      try { const n = await fetch(r); if (n.ok) c.put(kunci, n.clone()); return n; }
      catch (_) { return (await c.match(kunci)) || (await c.match(kunci + 'index.html')) || (await c.match(r, { ignoreSearch: true })) || Response.error(); }
    })());
    return;
  }
  // Berkas lain: pakai salinan bila ada sambil diperbarui di latar
  e.respondWith((async () => {
    const c = await caches.open(CACHE), lama = await c.match(r, { ignoreSearch: url.origin === location.origin && !url.searchParams.has('v') });   // berkas ber-?v= harus sama persis versinya
    const baru = fetch(r).then(n => { if (n.ok || n.type === 'opaque') c.put(r, n.clone()); return n; }).catch(() => null);
    if (lama) { e.waitUntil(baru); return lama; }
    return (await baru) || Response.error();
  })());
});
