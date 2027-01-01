/*!
 * Alih aksara Jawa: mesin alih aksara Latin ⇄ aksara Jawa
 * © 2026 Mahesa Muhammad Elba
 * https://aksara.terus.in/jawa
 */
// Alih aksara Latin ⇄ aksara Jawa (Unicode).
// Gugus konsonan ditulis dengan pasangan (pangkon U+A9C0 lalu konsonan, digambar font sebagai pasangan),
// atau dengan pangkon yang tampak (pangkon + ZWNJ) bila mode pangkon dipilih.
// Vokal di awal kata ditulis dengan ha (ꦲ), sesuai kebiasaan tulisan Jawa.
// Tanda ^ menandai aksara gedhé: di depan vokal menjadi aksara swara (^Indonésia → ꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦪ),
// di depan konsonan menjadi aksara murda (^Prabu → ꦦꦿꦧꦸ), atau aksara mahaprana untuk j d dh th, dan ra agung untuk r.
// Huruf Kawi dan Sanskerta: ā ī ū (tarung, wulu melik, suku mendut), ṛ ṝ ḷ ḹ (pa cêrêk, nga lêlêt), ṭ ḍ ṇ ś ṣ, ṭh ḍh jh,
// ^bh ^ph (ba dan pa murda; bh dan ph tanpa ^ tetap dua huruf: Subhan), ṁ (cecak), ḥ (wignyan), m̐ (panyangga). Ketik juga .t .d .n .s .r .l .m .h → ṭ ḍ ṇ ṣ ṛ ḷ ṁ ḥ.
(function (root) {
  const TELU = '꦳';                               // cecak telu, penanda aksara rékan
  const NGLEGENA = {
    h: 'ꦲ', n: 'ꦤ', c: 'ꦕ', r: 'ꦫ', k: 'ꦏ', d: 'ꦢ', t: 'ꦠ', s: 'ꦱ', w: 'ꦮ', l: 'ꦭ',
    p: 'ꦥ', dh: 'ꦝ', j: 'ꦗ', y: 'ꦪ', ny: 'ꦚ', m: 'ꦩ', g: 'ꦒ', b: 'ꦧ', th: 'ꦛ', ng: 'ꦔ',
    // aksara rékan (serapan)
    f: 'ꦥ' + TELU, v: 'ꦮ' + TELU, z: 'ꦗ' + TELU, kh: 'ꦏ' + TELU, gh: 'ꦒ' + TELU,
    dz: 'ꦢ' + TELU, sy: 'ꦱ' + TELU, q: 'ꦐ',
    // huruf Kawi dan Sanskerta
    'ṭ': 'ꦛ', 'ḍ': 'ꦝ', 'ṇ': 'ꦟ', 'ś': 'ꦯ', 'ṣ': 'ꦰ', 'ṭh': 'ꦜ', 'ḍh': 'ꦞ', jh: 'ꦙ'
  };
  const NAMA_KONS = { 'ṭ': 'tha (ṭ)', 'ḍ': 'dha (ḍ)', 'ṇ': 'na murda (ṇ)', 'ś': 'sa murda (ś)', 'ṣ': 'sa mahaprana (ṣ)',
    'ṭh': 'tha mahaprana (ṭh)', 'ḍh': 'dha mahaprana (ḍh)', jh: 'ja mahaprana (jh)' };
  const REKAN = new Set(['f', 'v', 'z', 'kh', 'gh', 'dz', 'sy', 'q']);
  const VOKAL = { a: '', i: 'ꦶ', u: 'ꦸ', 'é': 'ꦺ', o: 'ꦺꦴ', e: 'ꦼ', 'ā': 'ꦴ', 'ī': 'ꦷ', 'ū': 'ꦹ' };
  // ṛ ṝ ḷ ḹ: sesudah konsonan menjadi keret (ꦏꦽ) atau pasangan nga lêlêt, selain itu pa cêrêk dan nga lêlêt
  const VOKAL_KAWI = { 'ṛ': 'ꦉ', 'ṝ': 'ꦉꦴ', 'ḷ': 'ꦊ', 'ḹ': 'ꦋ' };
  const NAMA_VOKAL_KAWI = { 'ṛ': 'pa cêrêk (ṛ)', 'ṝ': 'pa cêrêk + tarung (ṝ)', 'ḷ': 'nga lêlêt (ḷ)', 'ḹ': 'nga lêlêt raswadi (ḹ)' };
  const TANDA = { 'ṁ': ['ꦁ', 'cecak (ṁ)'], 'ḥ': ['ꦃ', 'wignyan (ḥ)'], '\u0310': ['ꦀ', 'panyangga (m̐)'] };
  const TITIK = { t: 'ṭ', d: 'ḍ', n: 'ṇ', s: 'ṣ', r: 'ṛ', l: 'ḷ', m: 'ṁ', h: 'ḥ' };
  const AKHIR = { ng: 'ꦁ', r: 'ꦂ', h: 'ꦃ' };       // cecak, layar, wignyan
  const SISIP = { y: 'ꦾ', r: 'ꦿ' };               // pengkal, cakra
  const KERET = 'ꦽ';                              // cakra + pepet (rê)
  const PA_CEREK = 'ꦉ', NGA_LELET = 'ꦊ';          // rê dan lê berdiri sendiri
  const PANGKON = '꧀', ZWNJ = '\u200C';
  const ANGKA = '꧐꧑꧒꧓꧔꧕꧖꧗꧘꧙', PANGKAT = '꧇';
  const LINGSA = '꧈', LUNGSI = '꧉';
  const RANGKEP = 'ꧏ';                             // pangrangkep, tanda kata ulang (seperti ٢ dalam Pegon)
  const RERENGGAN = { '{': '꧁', '}': '꧂' };         // rerenggan kiwa dan tengen, hiasan pembuka dan penutup
  const PADA = { '꧁': 'rerenggan kiwa', '꧂': 'rerenggan tengen', '꧃': 'pada andhap', '꧄': 'pada madya', '꧅': 'pada luhur', '꧆': 'pada windu',
    '꧇': 'pada pangkat', '꧊': 'pada adeg', '꧋': 'pada adeg-adeg', '꧌': 'pada piseleh', '꧍': 'pada piseleh walikan', '꧞': 'pada tirta tumetes', '꧟': 'pada isen-isen', 'ꧏ': 'pangrangkep' };
  const AKSARA_SWARA = { a: 'ꦄ', i: 'ꦆ', u: 'ꦈ', 'é': 'ꦌ', o: 'ꦎ', ai: 'ꦍ', au: 'ꦎꦴ', 'ā': 'ꦄꦴ', 'ī': 'ꦇ', 'ū': 'ꦈꦴ' };
  // Diftong ai/au (terutama kata Kawi dan Sanskerta) ditulis dengan dirga mure, au = dirga mure + tarung.
  // Bawaannya ai/au tetap dua vokal (pantai → ꦥꦤ꧀ꦠꦲꦶ); tulis ^ di antaranya untuk sandhangan: da^itya → ꦢꦻꦠꦾ.
  const DIFTONG = { i: 'ꦻ', u: 'ꦻꦴ' }, NAMA_DIFTONG = { i: 'dirga mure', u: 'dirga mure + tarung' };
  const MURDA = { n: 'ꦟ', c: 'ꦖ', k: 'ꦑ', t: 'ꦡ', s: 'ꦯ', p: 'ꦦ', ny: 'ꦘ', g: 'ꦓ', b: 'ꦨ' };
  // Aksara gedhé lain dengan ^: mahaprana (Kawi dan Sanskerta) dan ra agung
  const MAHAPRANA = { j: 'ꦙ', d: 'ꦣ', th: 'ꦜ', dh: 'ꦞ', r: 'ꦬ' };
  const NAMA_MAHAPRANA = { j: 'ja mahaprana', d: 'da mahaprana', th: 'tha mahaprana', dh: 'dha mahaprana', r: 'ra agung' };

  const NAMA_VOKAL = { i: 'wulu', u: 'suku', 'é': 'taling', o: 'taling tarung', e: 'pepet', 'ā': 'tarung', 'ī': 'wulu melik', 'ū': 'suku mendut' };
  const NAMA_AKHIR = { ng: 'cecak', r: 'layar', h: 'wignyan' };
  const NAMA_SISIP = { y: 'pengkal', r: 'cakra' };
  const nama = x => (REKAN.has(x) ? `${x}a (rékan)` : NAMA_KONS[x] || `${x}a`);

  const TOKEN = /\^|ṭh|ḍh|ng|ny|dh|th|kh|gh|dz|sy|jh|[aiuéoeāīū]|[ṛṝḷḹ]|[bcdfghjklmnpqrstvwxyzṭḍṇśṣ]|[ṁḥ\u0310]|[0-9]+|[\s\S]/g;

  function siapkan(teks) {
    return teks.normalize('NFC')
      .replace(/(?<=^|[\s\p{L}'^])\.([tdnsrlmh])/gu, (m, b) => TITIK[b])   // .t .d .n .s .r .l .m .h → ṭ ḍ ṇ ṣ ṛ ḷ ṁ ḥ (huruf kecil saja)
      .toLowerCase()
      .replace(/ṃ/g, 'ṁ').replace(/ṅ/g, 'ng').replace(/ñ/g, 'ny').replace(/[mṁ]\u0310/g, '\u0310')
      .replace(/(?<=^|[\s\p{L}'^])\.e/gu, 'é')   // .e = é (taling), pintasan untuk keyboard tanpa é
      .replace(/[èëê]/g, m => (m === 'è' ? 'é' : 'e'))
      .replace(/x/g, 'ks');
  }

  // Memecah teks menjadi suku kata aksara: [{a: aksara, l: bacaan Latin, k: keterangan}]
  // Bagian yang bukan huruf (spasi, tanda baca) mendapat k = ''.
  // pasangan: true = gugus konsonan memakai pasangan, false = pangkon
  // spasi: false = tulisan tradisional tanpa spasi; konsonan akhir kata disambung pasangan ke kata berikutnya
  // ulang: true = kata ulang ditulis sekali lalu pangrangkep: bocah-bocah → ꦧꦺꦴꦕꦃꧏ
  function analisisInti(teks, { pasangan = true, spasi = true, ulang = false } = {}) {
    let s0 = siapkan(teks);
    const kataUlang = [];
    if (ulang) s0 = s0.replace(/(?<![\p{L}^])(\^?)(\p{L}+)-\1?\2(?!\p{L})/gu, (m, c, w) => { kataUlang.push(w); return c + w + RANGKEP; });
    let t = s0.match(TOKEN) || [];
    // awal[i] = token ke-i membuka kata baru sesudah spasi yang dihapus
    let awal = [];
    if (!spasi) {
      const t2 = [];
      let tandai = false;
      for (const x of t) {
        if (x === ' ' || x === '\t' || x === '\u00A0' || x === '-') { if (t2.length) tandai = true; continue; }
        t2.push(x); awal.push(tandai); if (x !== '^') tandai = false;
      }
      t = t2;
    }
    const sambung = pasangan ? PANGKON : PANGKON + ZWNJ;
    const seg = [];
    let cur = null, mati = false, sesudahVokal = false, putus = false, swara = false;
    const baru = (a, l, k) => { cur = { a, l, k: [k] }; seg.push(cur); };
    const tambah = (a, l, k) => { cur.a += a; cur.l += l; if (k) cur.k.push(k); };

    for (let i = 0; i < t.length; i++) {
      const x = t[i], lanjut = t[i + 1], lanjutAwal = !!awal[i + 1];
      const lanjutVokal = lanjut in VOKAL && !lanjutAwal;

      if (x === '^' && cur && !mati && !awal[i] && t[i - 1] === 'a' && (lanjut === 'i' || lanjut === 'u') && !lanjutAwal) {
        if (cur.a === AKSARA_SWARA.a) { cur.a = AKSARA_SWARA['a' + lanjut]; cur.l += lanjut; cur.k = [`aksara swara a${lanjut}`]; }   // ^a^i → ꦍ
        else tambah(DIFTONG[lanjut], lanjut, `${NAMA_DIFTONG[lanjut]} (a${lanjut})`);                                          // da^itya → ꦢꦻꦠꦾ
        i++; swara = false; sesudahVokal = true; putus = false;
        continue;
      }
      if (x === '^') { if (!mati) swara = true; continue; }   // penanda aksara swara
      const pakaiSwara = swara; swara = false;

      if (x in VOKAL_KAWI) {
        if (mati && (x === 'ṛ' || x === 'ṝ')) tambah(KERET + (x === 'ṝ' ? 'ꦴ' : ''), x, `keret (${x})`);           // kṛta → ꦏꦽꦠ
        else if (mati) tambah(sambung + VOKAL_KAWI[x], x, `pasangan ${NAMA_VOKAL_KAWI[x]}`);
        else baru(VOKAL_KAWI[x], x, NAMA_VOKAL_KAWI[x]);                                                    // ṛṣi → ꦉꦰꦶ
        mati = false; sesudahVokal = true; putus = false;
        continue;
      }
      if (x in TANDA) {                                                   // ṁ ḥ m̐
        const [a, n] = TANDA[x];
        if (cur && mati) { tambah(PANGKON, '', 'pangkon'); mati = false; }
        if (cur) tambah(a, x === '\u0310' ? 'm\u0310' : x, n); else baru(a, x === '\u0310' ? 'm\u0310' : x, n);
        sesudahVokal = false; putus = false;
        continue;
      }
      if (x in VOKAL) {
        if (!mati && pakaiSwara && x === 'a' && (lanjut === 'i' || lanjut === 'u') && !lanjutAwal) {   // ^ai → ꦍ, ^au → ꦎꦴ
          baru(AKSARA_SWARA['a' + lanjut], 'a' + lanjut, `aksara swara a${lanjut}`); i++;
        }
        else if (!mati && pakaiSwara && x in AKSARA_SWARA) baru(AKSARA_SWARA[x], x, `aksara swara ${x}`);   // ^Ana → ꦄꦤ
        else if (mati && awal[i]) tambah(sambung + 'ꦲ' + VOKAL[x], x,      // tanpa spasi: pitik iku → ꦥꦶꦠꦶꦏ꧀ꦲꦶꦏꦸ
          (pasangan ? 'pasangan ha' : 'pangkon, lalu ha') + (x === 'a' ? '' : ` + ${NAMA_VOKAL[x]} (${x})`));
        else if (mati) tambah(VOKAL[x], x, x === 'a' ? '' : `${NAMA_VOKAL[x]} (${x})`);
        else if (!awal[i] && /^[iuīū]$/.test(t[i - 1] || '')) {   // vokal sesudah i/u disambung ya/wa: Indonésia → …ꦱꦶꦪ, buah → ꦧꦸꦮꦃ
          const g = /[iī]/.test(t[i - 1]) ? 'y' : 'w';
          baru(NGLEGENA[g] + VOKAL[x], x, x === 'a' ? `${g}a` : `${g}a + ${NAMA_VOKAL[x]} (${x})`);
        }
        else baru('ꦲ' + VOKAL[x], x, x === 'a' ? 'ha' : `ha + ${NAMA_VOKAL[x]} (${x})`);   // aku → ꦲꦏꦸ
        mati = false; sesudahVokal = true; putus = false;
        continue;
      }

      if (x in NGLEGENA) {
        if (mati) {
          if (x === 'r' && lanjut === 'e' && !lanjutAwal && !putus) {
            tambah(KERET, 're', 'keret (rê)'); i++;                    // prenah → ꦥꦽꦤꦃ
            mati = false; sesudahVokal = true; putus = false;
            continue;
          }
          if (x in SISIP && lanjutVokal && !putus) {
            tambah(SISIP[x], x, `${NAMA_SISIP[x]} (${x})`);            // kraton, kyai
          } else {
            if (pasangan && /꧀[ꦄ-ꦲ]$/u.test(cur.a)) {                // pasangan tidak boleh bersusun dua:
              cur.a = cur.a.replace(/꧀([ꦄ-ꦲ])$/u, PANGKON + ZWNJ + '$1');   // gemblung → ꦒꦼꦩ꧀‌ꦧ꧀ꦭꦸꦁ (ma berpangkon)
              const j = cur.k.length - 1;
              if (/^pasangan /.test(cur.k[j])) cur.k[j] = cur.k[j].replace(/^pasangan /, 'pangkon, lalu ');
            }
            tambah(sambung + NGLEGENA[x], x,                            // Jawa → ꦗꦮ, sastra → ꦱꦱ꧀ꦠꦿ
              pasangan ? `pasangan ${x}a` : `pangkon, lalu ${x}a`);
          }
        } else if (pakaiSwara && (x === 'b' || x === 'p') && lanjut === 'h' && !lanjutAwal) {
          baru(MURDA[x], x + 'h', `${x}a murda (${x}h)`); i++;              // ^bhakti → ꦨꦏ꧀ꦠꦶ
        } else if (pakaiSwara && x in MURDA) {
          baru(MURDA[x], x, `${x}a murda`);                                // ^Bagus → ꦨꦒꦸꦱ꧀
        } else if (pakaiSwara && x in MAHAPRANA) {
          baru(MAHAPRANA[x], x, NAMA_MAHAPRANA[x]);                        // ^dharma → ꦞꦂꦩ
        } else if (x in AKHIR && sesudahVokal && !lanjutVokal) {
          tambah(AKHIR[x], x, `${NAMA_AKHIR[x]} (${x})`);                // bangsa, karya, bahkan
          sesudahVokal = false; putus = false;
          continue;
        } else if ((x === 'r' || x === 'l') && lanjut === 'e' && !lanjutAwal) {
          baru(x === 'r' ? PA_CEREK : NGA_LELET, x + 'e', x === 'r' ? 'pa cêrêk (rê)' : 'nga lêlêt (lê)'); i++;   // rêgêd, lêmah
          mati = false; sesudahVokal = true; putus = false;
          continue;
        } else {
          baru(NGLEGENA[x], x, nama(x));
        }
        mati = true; sesudahVokal = false; putus = false;
        continue;
      }

      // Bukan huruf: tutup konsonan yang masih mati.
      if (x === "'" && mati) { putus = true; continue; }  // pemisah suku kata
      if (mati) tambah(PANGKON, '', 'pangkon');
      mati = false; sesudahVokal = false; putus = false;
      if (/^[0-9]+$/.test(x)) {
        seg.push({ a: PANGKAT + [...x].map(d => ANGKA[d]).join('') + PANGKAT, l: x, k: ['angka'] });
      } else if (x === ',') {
        seg.push({ a: LINGSA, l: x, k: ['pada lingsa'] });
      } else if (x === '.') {
        seg.push({ a: LUNGSI, l: x, k: ['pada lungsi'] });
      } else if (x === RANGKEP) {
        seg.push({ a: RANGKEP, l: '-' + (kataUlang.shift() || ''), k: ['pangrangkep (kata ulang)'] });
      } else if (x in RERENGGAN) {
        seg.push({ a: RERENGGAN[x], l: x, k: [PADA[RERENGGAN[x]]] });
      } else if (x in PADA) {
        seg.push({ a: x, l: '', k: [PADA[x]] });
      } else if (x !== "'") {
        seg.push({ a: x, l: x, k: [] });
      }
      cur = null;
    }
    if (mati) tambah(PANGKON, '', 'pangkon');
    return seg.map(s => ({ a: s.a, l: s.l, k: s.k.filter(Boolean).join(' + ') }));
  }

  // Tulis sesuai ucapan (pilihan, bawaannya mati): dua vokal yang bertemu disambung bunyi peluncur seperti
  // ucapannya: i/é + vokal disisipi y (setiap → setiyap, siapa → siyapa), u/o + vokal disisipi w
  // (keluarga → keluwarga, doa → dowa). Pilihan diatur dengan aturUcapan(true) atau opsi { ucapan: true }.
  let ucapanAktif = false;
  const aturUcapan = v => (ucapanAktif = !!v);
  function sesuaiUcapan(teks) {
    return String(teks).normalize('NFC')
      .replace(/([iīIĪ])(?=[aeouéèêĕāōAEOUÉÈÊĔĀŌ])/gu, '$1y')
      .replace(/([éèÉÈ])(?=[aouāōAOU])/gu, '$1y')
      .replace(/([uūUŪ])(?=[aeioéèêĕāīōAEIOÉÈÊĔ])/gu, '$1w')
      .replace(/([oōOŌ])(?=[aeéèAEÉÈ])/gu, '$1w');
  }
  function analisis(teks, opsi = {}) {
    const ucapan = opsi && typeof opsi.ucapan === 'boolean' ? opsi.ucapan : ucapanAktif;
    return analisisInti(ucapan ? sesuaiUcapan(teks) : teks, opsi);
  }

  function alihAksara(teks, opsi) {
    return analisis(teks, opsi).map(s => s.a).join('');
  }

  // Aksara Jawa → Latin
  const DASAR = { 'ꦲ': 'h', 'ꦤ': 'n', 'ꦕ': 'c', 'ꦫ': 'r', 'ꦏ': 'k', 'ꦢ': 'd', 'ꦠ': 't', 'ꦱ': 's', 'ꦮ': 'w', 'ꦭ': 'l',
    'ꦥ': 'p', 'ꦝ': 'dh', 'ꦗ': 'j', 'ꦪ': 'y', 'ꦚ': 'ny', 'ꦩ': 'm', 'ꦒ': 'g', 'ꦧ': 'b', 'ꦛ': 'th', 'ꦔ': 'ng',
    // aksara murda dan mahaprana dibaca seperti nglegena
    'ꦟ': 'n', 'ꦑ': 'k', 'ꦡ': 't', 'ꦯ': 's', 'ꦦ': 'p', 'ꦘ': 'ny', 'ꦓ': 'g', 'ꦨ': 'b', 'ꦖ': 'c', 'ꦣ': 'd', 'ꦞ': 'dh', 'ꦜ': 'th',
    'ꦙ': 'j', 'ꦰ': 's', 'ꦐ': 'q', 'ꦬ': 'r', 'ꦔ': 'ng' };
  const DARI_REKAN = { 'ꦥ': 'f', 'ꦮ': 'v', 'ꦗ': 'z', 'ꦏ': 'kh', 'ꦒ': 'gh', 'ꦢ': 'dz', 'ꦱ': 'sy' };
  const SWARA = { 'ꦄ': 'a', 'ꦅ': 'i', 'ꦆ': 'i', 'ꦇ': 'ī', 'ꦈ': 'u', 'ꦉ': 're', 'ꦊ': 'le', 'ꦋ': 'leu', 'ꦌ': 'é', 'ꦍ': 'ai', 'ꦎ': 'o' };
  const BALIK_VOKAL = { 'ꦶ': 'i', 'ꦷ': 'ī', 'ꦸ': 'u', 'ꦹ': 'ū', 'ꦺ': 'é', 'ꦻ': 'ai', 'ꦼ': 'e' };
  const BALIK_AKHIR = { 'ꦁ': 'ng', 'ꦂ': 'r', 'ꦃ': 'h', 'ꦀ': 'm\u0310' };
  const BALIK_SISIP = { 'ꦾ': 'y', 'ꦿ': 'r' };

  function balik(teks) {
    let out = '', suku = null;
    const tutup = () => {
      if (!suku) return;
      // ha tanpa konsonan lain di awal kata: vokal saja (ꦲꦏꦸ → aku)
      const awal = suku.c === 'h' && (out === '' || /[\s\p{P}]$/u.test(out)) && suku.v;
      out += (awal ? '' : suku.c) + suku.v + suku.f; suku = null;
    };
    for (const c of teks.normalize('NFC')) {
      if (c in DASAR) { tutup(); suku = { c: DASAR[c], v: 'a', f: '', b: c }; }
      else if (c === TELU && suku && DARI_REKAN[suku.b]) suku.c = DARI_REKAN[suku.b];
      else if (suku && c in BALIK_SISIP) suku.c += BALIK_SISIP[c];
      else if (suku && c === KERET) { suku.c += 'r'; suku.v = 'e'; }
      else if (suku && c === 'ꦴ') suku.v = suku.v === 'é' ? 'o' : suku.v === 'ai' ? 'au' : suku.b === 'ꦎ' ? 'au'      // ꦏꦻꦴ → kau, ꦎꦴ → au
        : suku.v === 'a' ? 'ā' : suku.v === 'u' ? 'ū' : suku.v;                                                     // ꦏꦴ → kā, ꦈꦴ → ū
      else if (suku && c in BALIK_VOKAL) suku.v = BALIK_VOKAL[c];
      else if (suku && c === PANGKON) suku.v = '';
      else if (c in BALIK_AKHIR) { if (suku) suku.f += BALIK_AKHIR[c]; else out += BALIK_AKHIR[c]; }
      else if (c in SWARA) { tutup(); suku = { c: '', v: SWARA[c], f: '', b: c }; }
      else if (ANGKA.includes(c)) { tutup(); out += ANGKA.indexOf(c); }
      else if (c === LINGSA) { tutup(); out += ','; }
      else if (c === LUNGSI) { tutup(); out += '.'; }
      else if (c === RANGKEP) { tutup(); const w = out.match(/(\p{L}+)$/u); if (w) out += '-' + w[1]; }   // ꦧꦺꦴꦕꦃꧏ → bocah-bocah
      else if (c === ZWNJ || c in PADA) { tutup(); }   // hiasan dan pada tanpa bacaan Latin
      else { tutup(); out += c; }
    }
    tutup();
    // Angka ditulis di antara pada pangkat: ꧇꧒꧐꧒꧖꧇ → 2026
    out = out.replace(/꧇(\d+)꧇/g, '$1');
    // Huruf besar di awal kalimat
    return out.replace(/(^|[.!?]\s*|\n\s*)(\p{Ll})/gu, (m, a, b) => a + b.toUpperCase());
  }

  const TENTANG = Object.freeze({
    nama: 'Alih aksara Jawa',
    pembuat: 'Mahesa Muhammad Elba',
    situs: 'https://aksara.terus.in/jawa',
    hakCipta: '© 2026 Mahesa Muhammad Elba'
  });

  root.AksaraJawa = { aturUcapan, sesuaiUcapan, get ucapan() { return ucapanAktif; }, alihAksara, analisis, balik, NGLEGENA, VOKAL, AKHIR, SISIP, MURDA, MAHAPRANA, AKSARA_SWARA, PADA, RANGKEP, TENTANG };
  if (typeof module !== 'undefined') module.exports = root.AksaraJawa;
})(typeof window !== 'undefined' ? window : globalThis);
