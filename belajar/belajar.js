/* Belajar aksara Jawa · skrip bersama untuk halaman pelajaran
   Butuh ../transliterasi.js (window.AksaraJawa). */
(() => {
  const A = window.AksaraJawa;
  const SWARA_SET = new Set(Object.values(A.AKSARA_SWARA));
  // Opsi alih aksara untuk satu contoh: data-tanpa-spasi = tulisan tradisional (pasangan menyambung antarkata)
  const opsi = el => ({ pasangan: true, spasi: !el.hasAttribute('data-tanpa-spasi'), ulang: el.hasAttribute('data-ulang') });

  // Contoh kata: <span class="kata" data-w="buah" data-sorot="swara"><i>bu<mark>a</mark>h</i></span>
  // Aksaranya dibuat oleh mesin alih aksara yang sama dengan alatnya, huruf yang dibahas diberi tanda.
  const SOROT = { swara: c => SWARA_SET.has(c) };
  document.querySelectorAll('.kata[data-w]').forEach(el => {
    const aks = A.alihAksara(el.dataset.w, opsi(el));
    // data-sorot="swara" untuk semua swara, atau aksara tertentu, misalnya data-sorot="ꦶ"
    const cocok = SOROT[el.dataset.sorot] || (el.dataset.sorot ? c => el.dataset.sorot.includes(c) : () => false);
    const s = document.createElement('span');
    s.className = 'aks'; s.lang = 'jv-Java';
    // Kelompokkan aksara dasar dengan sandhangan dan pasangan yang menempel
    // agar penanda tidak memutus bentuk hurufnya
    const gugus = aks.match(/[\uA984-\uA9B2](?:\uA9C0[\uA984-\uA9B2]|[\uA980-\uA983\uA9B3-\uA9C0\u200C])*|[\s\S]/g) || [];
    for (const g of gugus) {
      if ([...g].some(cocok)) { const m = document.createElement('mark'); m.textContent = g; s.append(m); }
      else s.append(g);
    }
    el.prepend(s);
  });

  // <span data-aks="pasangan"></span> → aksaranya diisi oleh mesin alih aksara
  document.querySelectorAll('[data-aks]').forEach(el => { el.textContent = A.alihAksara(el.dataset.aks, opsi(el)); el.lang = 'jv-Java'; });

  // ---------- Latihan pilihan ganda ----------
  // buat() mengembalikan { soal: Node|string, ket, pilihan: [{ isi, benar, aks }] }
  const acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  window.latihan = (wadah, { jumlah = 10, buat }) => {
    const $ = s => wadah.querySelector(s);
    let no = 0, skor = 0, terakhir = null;
    const skorEl = $('.skor');
    const tulisSkor = () => { skorEl.innerHTML = `Soal <b>${Math.min(no + 1, jumlah)}</b> dari ${jumlah} · benar <b>${skor}</b>`; };
    const isi = $('.isi-latihan');
    const mulai = () => { no = 0; skor = 0; soal(); };
    const soal = () => {
      let s; do { s = buat(); } while (jumlah > 1 && s.kunci === terakhir);
      terakhir = s.kunci;
      tulisSkor();
      isi.innerHTML = '';
      const tampil = document.createElement('div'); tampil.className = 'soal'; tampil.innerHTML = s.soal;
      const ket = document.createElement('p'); ket.className = 'soal-ket'; ket.textContent = s.ket;
      const pil = document.createElement('div'); pil.className = 'pilihan'; pil.setAttribute('role', 'group'); pil.setAttribute('aria-label', 'Pilihan jawaban');
      const umpan = document.createElement('p'); umpan.className = 'umpan'; umpan.setAttribute('role', 'status');
      const bawah = document.createElement('div'); bawah.className = 'latihan-bawah';
      s.pilihan.forEach(p => {
        const b = document.createElement('button'); b.type = 'button';
        if (p.aks) { b.className = 'aks'; b.lang = 'jv-Java'; }
        b.innerHTML = p.isi; if (p.label) b.setAttribute('aria-label', p.label);
        b.addEventListener('click', () => {
          pil.querySelectorAll('button').forEach(x => { x.disabled = true; });
          const benar = s.pilihan.find(x => x.benar);
          if (p.benar) { skor++; b.classList.add('benar'); umpan.className = 'umpan benar'; umpan.textContent = s.pujian || 'Benar!'; }
          else {
            b.classList.add('salah'); umpan.className = 'umpan salah';
            umpan.textContent = s.koreksi || 'Belum tepat.';
            pil.querySelectorAll('button')[s.pilihan.indexOf(benar)].classList.add('benar');
          }
          tulisSkor();
          const lanjut = document.createElement('button'); lanjut.type = 'button'; lanjut.className = 'utama';
          lanjut.textContent = no + 1 < jumlah ? 'Soal berikutnya' : 'Lihat hasil';
          lanjut.addEventListener('click', () => { no++; no < jumlah ? soal() : hasil(); });
          bawah.replaceChildren(lanjut); lanjut.focus();
        });
        pil.append(b);
      });
      isi.append(tampil, ket, pil, umpan, bawah);
    };
    const hasil = () => {
      skorEl.textContent = 'Selesai';
      const pesan = skor === jumlah ? 'Sempurna! Kamu sudah hafal.' : skor >= jumlah * .7 ? 'Bagus! Sedikit lagi hafal semua.' : 'Tidak apa-apa. Lihat lagi tabel di atas, lalu coba sekali lagi.';
      isi.innerHTML = `<div class="selesai"><div class="angka">${skor}/${jumlah}</div><p>${pesan}</p></div>`;
      const ulang = document.createElement('button'); ulang.type = 'button'; ulang.className = 'utama'; ulang.textContent = 'Ulangi latihan';
      ulang.addEventListener('click', mulai);
      const b = document.createElement('div'); b.className = 'latihan-bawah'; b.append(ulang);
      isi.append(b);
      window.lacak?.('latihan_selesai', { latihan: wadah.id, skor, jumlah });
    };
    window.latihan.acak = acak;
    mulai();
  };
  window.latihan.acak = acak;

  // Tombol Saweria melayang: muncul setelah halaman digulir
  {
    const t = document.createElement('a');
    t.className = 'traktir'; t.href = 'https://saweria.co/terusin'; t.target = '_blank'; t.rel = 'noopener';
    t.setAttribute('aria-label', 'Jika tool ini bermanfaat, silakan donasi seikhlasnya di Saweria (tab baru)');
    t.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/></svg><span>Jika tool ini bermanfaat,<br>silakan donasi seikhlasnya.</span>';
    document.body.append(t);
    // Halaman aplikasi (body.app, misalnya Dokumen) tidak menggulir jendela: tombol langsung tampil
    const app = document.body.classList.contains('app');
    const cek = () => t.classList.toggle('tampil', (app || scrollY > 320) && !document.body.classList.contains('ada-izin'));
    addEventListener('scroll', cek, { passive: true }); cek();
    t.addEventListener('click', () => window.lacak?.('saweria_klik', { tempat: 'melayang', halaman: location.pathname }));
  }

  // ---------- Analytics: hanya kalau pengunjung sudah mengizinkan di halaman alih aksara ----------
  const izin = (document.cookie.match(/(?:^|; )izin-analitik=(ya|tidak)/) || [])[1] || (() => { try { return localStorage.getItem('izin-analitik'); } catch (e) { return null; } })();
  if (izin === 'ya' && /^https:$/.test(location.protocol) && /terus\.in$/.test(location.hostname)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    const sc = document.createElement('script');
    sc.async = true; sc.src = 'https://www.googletagmanager.com/gtm.js?id=G-HC21W2ZJ7P';
    document.head.appendChild(sc);
    window.lacak = (n, p) => gtag('event', n, p);
  }
})();

// Menu atas: Belajar ▾ dan tombol ☰ di ponsel
(() => {
  const nav = document.querySelector('nav.atas'); if (!nav || !nav.querySelector('.burger')) return;
  const burger = nav.querySelector('.burger'), turun = nav.querySelector('.buka-turun');
  const tutup = () => { nav.classList.remove('terbuka'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Buka menu'); turun?.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => { const b = !nav.classList.contains('terbuka'); tutup(); if (b) { nav.style.setProperty('--atas-panel', Math.round(nav.getBoundingClientRect().bottom + 8) + 'px'); nav.classList.add('terbuka'); burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Tutup menu'); } });
  turun?.addEventListener('click', () => turun.setAttribute('aria-expanded', turun.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) tutup(); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) tutup(); });
  addEventListener('scroll', () => { if (nav.classList.contains('terbuka')) tutup(); }, { passive: true });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && (nav.classList.contains('terbuka') || turun?.getAttribute('aria-expanded') === 'true')) { tutup(); (nav.classList.contains('terbuka') ? burger : turun)?.focus(); } });
})();

// Tautan "Ada huruf atau ejaan yang keliru?" (alat bersama)
{ const s = document.createElement('script'); s.src = '/alat/lapor.js'; s.defer = true; document.head.append(s); }
