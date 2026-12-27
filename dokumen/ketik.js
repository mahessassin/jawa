/*!
 * Ketik aksara Jawa langsung seperti keyboard Keyman, plus keyboard aksara di layar.
 * Tata letak "Baku" = Javanese Basic (basic_kbdjav, © 2019 SIL International, lisensi MIT).
 * Pilihan "Fonetis" = aturan Nulisa Aksara Jawa (jawa.kmn, © 2019-2024 Benny Lin, lisensi MIT),
 * diterjemahkan dari berkas .kmn aslinya oleh _alat/buat-ketik.py, dengan vokal mengikuti ejaan halaman ini:
 * e = pepet, é (Shift+E) = taling, o = taling tarung.
 * © 2026 Mahesa Muhammad Elba
 */
(function () {
  'use strict';
  // ---------- Data (dibuat otomatis dari berkas Keyman) ----------
  const NULISA = {"s":{"indexAll":"ꦲꦤꦕꦫꦏꦢꦠꦱꦮꦭꦥꦝꦗꦪꦚꦩꦒꦧꦛꦔꦴꦶꦸꦺꦼꦵꦷꦹꦻ꦳","indexAll2":"ꦲꦤꦕꦫꦏꦢꦠꦱꦮꦭꦥꦝꦗꦪꦚꦩꦒꦧꦛꦔ꦳ꦑꦓꦖꦙꦡꦣꦟꦦꦨꦯꦰꦐꦘꦜꦞꦬꦽꦾꦿ","indexBasic":"ꦏꦒꦕꦗꦠꦢꦤꦥꦧꦩꦩꦭꦭꦮꦮꦱꦱ","indexBasic2":"ꦥꦥꦮꦮꦗ","indexCapital":"ꦑꦓꦖꦙꦡꦣꦟꦦꦨꦯꦰꦐ","indexMurda":"ꦑꦓꦖꦙꦜꦞꦟꦦꦨꦯ","indexNglegena":"ꦲꦤꦕꦫꦏꦢꦠꦱꦮꦭꦥꦝꦗꦪꦚꦩꦒꦧꦛꦔ","indexNglegena3":"ꦲꦤꦕꦫꦏꦢꦠꦱꦮꦭꦥꦝꦗꦪꦚꦩꦒꦧꦛꦔ꦳ꦑꦓꦖꦙꦡꦣꦟꦦꦨꦯꦰꦐꦘꦜꦞꦬ","indexNotAllowed":"꧀ꦁꦂꦃꦽꦾꦿꦀ","indexNotAllowed2":"ꦴꦶꦸꦺꦼꦵꦷꦹꦻ꦳ꦄꦆꦈꦌꦎ","indexOthers":"꧇꧑꧒꧓꧔꧕꧖꧗꧘꧙꧐꦳ꦀꦁꦂ︀꧈꧉꧊ꦵꧏ꧌꧍ꦷꦙ꧋꧁꧂ꦝꦛ꧆꧞꧟꧃꧄꧅ꦞꦜꦹꦅ?","indexPanjingan":"ꦪꦫꦭꦮ","indexPanjingan2":"ꦭꦮ","indexSandhangan":"ꦴꦶꦸꦺꦼꦵꦷꦹꦻ꦳","indexSesigeg":"ꦔꦫꦲ","indexSesigeg2":"ꦂꦃ꧀","indexVowel":"ꦶꦸꦺꦼ","indexVowel3":"ꦄꦆꦈꦌꦎ","indexWyanjana2":"ꦾꦿ","isA":"Aa","isBasic":"kgcjtdnpbmMlLwWs","isBasic2":"fFvVz","isCapital":"KGCJTDNPBSZQ","isE":"Ee","isI":"Ii","isMurdaAble":"ꦏꦒꦕꦗꦡꦣꦤꦥꦧꦱ","isNotAllowed":"qYRH&*(-~","isNotAllowed2":"q&*(-~","isNumbers2":"`1234567890꧇","isO":"Oo","isOthers":"`1234567890-=[]\\,.~!@()_+/{};'#$%^&*:\"<>?","isPanjingan":"yrlw","isPanjingan2":"lw","isSesigeg":"ꦁꦂꦃ","isSesigeg2":"rhq","isU":"Uu","isVowel":"iuex","isVowel2":"iue","isVowel3":"AIUEO","isWyanjana2":"yr","isX":"Xx","isYRH":"YRH","notJ":"ꦏꦒꦕꦠꦢꦤꦥꦧꦩꦩꦭꦭꦮꦮꦱꦱ"},"r":[{"c":[],"k":{"c":" "},"o":["‌"]},{"c":[],"k":{"vk":"CTRL K_SPACE"},"o":[" "]},{"c":[],"k":{"vk":"SHIFT K_SPACE"},"o":[" "]},{"c":[{"c":"ꦗ"},{"c":"꧀"},{"c":"ꦤ"},{"c":"꧀"}],"k":{"c":"y"},"o":["ꦘ","꧀"]},{"c":[{"any":"notJ"},{"c":"꧀"},{"c":"ꦤ"},{"c":"꧀"}],"k":{"c":"y"},"o":[{"ctx":1},{"ctx":2},"ꦚ","꧀"]},{"c":[{"c":"ꦔ"},{"c":"꧀"},{"c":"ꦒ"},{"c":"꧀"}],"k":{"any":"isWyanjana2"},"o":[{"ctx":1},{"ctx":2},{"ctx":3},{"index":"indexWyanjana2","n":5},"꧀"]},{"c":[{"any":"indexNglegena"},{"c":"꧀"},{"c":"ꦠ"},{"c":"꧀"}],"k":{"c":"h"},"o":[{"ctx":1},{"ctx":2},"ꦛ",{"ctx":4}]},{"c":[{"any":"indexNglegena"},{"c":"꧀"},{"c":"ꦢ"},{"c":"꧀"}],"k":{"c":"h"},"o":[{"ctx":1},{"ctx":2},"ꦝ",{"ctx":4}]},{"c":[{"any":"indexNglegena"},{"c":"꧀"},{"any":"indexNglegena"},{"c":"꧀"}],"k":{"any":"isBasic"},"o":[{"ctx":1},{"ctx":2},"‌",{"ctx":3},{"ctx":4},{"index":"indexBasic","n":5},"꧀"]},{"c":[{"any":"indexNglegena"},{"c":"꧀"},{"any":"indexNglegena"},{"c":"꧀"}],"k":{"c":"y"},"o":[{"ctx":1},{"ctx":2},{"ctx":3},"ꦾ","꧀"]},{"c":[{"any":"indexNglegena"},{"c":"꧀"},{"any":"indexNglegena"},{"c":"꧀"}],"k":{"any":"isBasic2"},"o":[{"ctx":1},{"ctx":2},"‌",{"ctx":3},{"ctx":4},{"index":"indexBasic2","n":5},"꦳","꧀"]},{"c":[],"k":{"c":"a"},"o":["ꦲ"]},{"c":[],"k":{"c":"o"},"o":["ꦲ","ꦺ","ꦴ"]},{"c":[],"k":{"any":"isVowel"},"o":["ꦲ",{"index":"indexVowel","n":1}]},{"c":[],"k":{"any":"isVowel3"},"o":[{"index":"indexVowel3","n":1}]},{"c":[{"c":"꧀"}],"k":{"c":"a"},"o":[]},{"c":[{"c":"꧀"}],"k":{"any":"isVowel"},"o":[{"index":"indexVowel","n":2}]},{"c":[{"c":"꧀"}],"k":{"c":"o"},"o":["ꦺ","ꦴ"]},{"c":[{"any":"isSesigeg"}],"k":{"c":"a"},"o":[{"index":"indexSesigeg","n":1}]},{"c":[{"any":"isSesigeg"}],"k":{"any":"isVowel2"},"o":[{"index":"indexSesigeg","n":1},{"index":"indexVowel","n":2}]},{"c":[{"any":"isSesigeg"}],"k":{"c":"o"},"o":[{"index":"indexSesigeg","n":1},"ꦺ","ꦴ"]},{"c":[{"c":"ꦁ"}],"k":{"any":"isX"},"o":["ꦔ","ꦼ"]},{"c":[{"c":"ꦂ"}],"k":{"any":"isX"},"o":["ꦉ"]},{"c":[{"c":"ꦃ"}],"k":{"any":"isX"},"o":["ꦲ","ꦼ"]},{"c":[{"c":"ꦭ"},{"c":"꧀"}],"k":{"any":"isX"},"o":["ꦊ"]},{"c":[{"c":"꧀"},{"c":"ꦭ"},{"c":"꧀"}],"k":{"any":"isX"},"o":["꧀","ꦭ","ꦼ"]},{"c":[{"c":"ꦿ"},{"c":"꧀"}],"k":{"any":"isX"},"o":["ꦽ"]},{"c":[{"any":"indexAll2"}],"k":{"any":"isA"},"o":[{"ctx":0},"ꦴ"]},{"c":[{"any":"indexNglegena3"}],"k":{"any":"isI"},"o":[{"ctx":0},"ꦻ"]},{"c":[{"any":"indexNglegena3"}],"k":{"any":"isU"},"o":[{"ctx":0},"ꦻ","ꦴ"]},{"c":[{"any":"indexNglegena"},{"c":"꦳"}],"k":{"any":"isO"},"o":[{"ctx":0},"꦳","ꦲ","ꦺ","ꦴ"]},{"c":[{"c":"ꦶ"}],"k":{"any":"isA"},"o":[{"ctx":0},"ꦪ"]},{"c":[{"c":"ꦶ"}],"k":{"any":"isI"},"o":["ꦷ"]},{"c":[{"c":"ꦶ"}],"k":{"any":"isU"},"o":[{"ctx":0},"ꦪ","ꦸ"]},{"c":[{"c":"ꦶ"}],"k":{"any":"isE"},"o":[{"ctx":0},"ꦪ","ꦺ"]},{"c":[{"c":"ꦶ"}],"k":{"any":"isX"},"o":[{"ctx":0},"ꦪ","ꦼ"]},{"c":[{"c":"ꦶ"}],"k":{"any":"isO"},"o":[{"ctx":0},"ꦪ","ꦺ","ꦴ"]},{"c":[{"c":"ꦸ"}],"k":{"any":"isA"},"o":[{"ctx":0},"ꦮ"]},{"c":[{"c":"ꦸ"}],"k":{"any":"isI"},"o":[{"ctx":0},"ꦮ","ꦶ"]},{"c":[{"c":"ꦸ"}],"k":{"any":"isU"},"o":["ꦹ"]},{"c":[{"c":"ꦸ"}],"k":{"any":"isE"},"o":[{"ctx":0},"ꦮ","ꦺ"]},{"c":[{"c":"ꦸ"}],"k":{"any":"isX"},"o":[{"ctx":0},"ꦮ","ꦼ"]},{"c":[{"c":"ꦸ"}],"k":{"any":"isO"},"o":[{"ctx":0},"ꦮ","ꦺ","ꦴ"]},{"c":[{"c":"ꦺ"}],"k":{"any":"isA"},"o":[{"ctx":0},"ꦪ"]},{"c":[{"c":"ꦺ"}],"k":{"any":"isI"},"o":[{"ctx":0},"ꦪ","ꦶ"]},{"c":[{"c":"ꦺ"}],"k":{"any":"isU"},"o":[{"ctx":0},"ꦪ","ꦸ"]},{"c":[{"c":"ꦼ"}],"k":{"any":"isU"},"o":[{"ctx":0},"ꦵ"]},{"c":[{"c":"ꦺ"}],"k":{"any":"isO"},"o":[{"ctx":0},"ꦪ","ꦺ","ꦴ"]},{"c":[{"c":"ꦺ"},{"c":"ꦴ"}],"k":{"any":"isA"},"o":[{"ctx":0},"ꦮ"]},{"c":[{"c":"ꦺ"},{"c":"ꦴ"}],"k":{"any":"isI"},"o":[{"ctx":0},"ꦮ","ꦶ"]},{"c":[{"c":"ꦺ"},{"c":"ꦴ"}],"k":{"any":"isU"},"o":[{"ctx":0},"ꦮ","ꦸ"]},{"c":[{"c":"ꦺ"},{"c":"ꦴ"}],"k":{"any":"isE"},"o":[{"ctx":0},"ꦮ","ꦺ"]},{"c":[{"c":"ꦺ"},{"c":"ꦴ"}],"k":{"any":"isX"},"o":[{"ctx":0},"ꦮ","ꦼ"]},{"c":[],"k":{"c":"X"},"o":["ꦄ","ꦼ"]},{"c":[{"c":"ꦄ"}],"k":{"any":"isA"},"o":[{"ctx":0},"ꦴ"]},{"c":[{"c":"ꦄ"}],"k":{"any":"isI"},"o":["ꦍ"]},{"c":[{"c":"ꦄ"}],"k":{"any":"isU"},"o":["ꦎ","ꦴ"]},{"c":[{"c":"ꦆ"}],"k":{"c":"i"},"o":["ꦇ"]},{"c":[{"c":"ꦆ"}],"k":{"c":"I"},"o":["ꦅ"]},{"c":[{"c":"ꦈ"}],"k":{"any":"isU"},"o":[{"ctx":0},"ꦴ"]},{"c":[{"c":"ꦎ"}],"k":{"any":"isO"},"o":[{"ctx":0},"ꦴ"]},{"c":[{"c":"ꦊ"}],"k":{"any":"isU"},"o":["ꦋ"]},{"c":[{"c":"ꦉ"}],"k":{"any":"isU"},"o":["ꦉ","ꦴ"]},{"c":[{"c":"ꦂ"}],"k":{"c":"R"},"o":["ꦬ","꧀"]},{"c":[],"k":{"any":"isBasic"},"o":[{"index":"indexBasic","n":1},"꧀"]},{"c":[],"k":{"c":"y"},"o":["ꦪ","꧀"]},{"c":[],"k":{"any":"isBasic2"},"o":[{"index":"indexBasic2","n":1},"꦳","꧀"]},{"c":[],"k":{"any":"isSesigeg2"},"o":[{"index":"indexSesigeg2","n":1}]},{"c":[{"c":"ꦤ"},{"c":"꧀"}],"k":{"c":"c"},"o":["ꦚ","꧀","ꦕ","꧀"]},{"c":[{"c":"ꦤ"},{"c":"꧀"}],"k":{"c":"j"},"o":["ꦚ","꧀","ꦗ","꧀"]},{"c":[{"c":"ꦤ"},{"c":"꧀"}],"k":{"c":"n"},"o":["ꦟ","꧀"]},{"c":[{"c":"ꦠ"},{"c":"꧀"}],"k":{"c":"h"},"o":["ꦛ","꧀"]},{"c":[{"c":"ꦢ"},{"c":"꧀"}],"k":{"c":"h"},"o":["ꦝ","꧀"]},{"c":[{"c":"ꦤ"},{"c":"꧀"}],"k":{"c":"y"},"o":["ꦚ","꧀"]},{"c":[{"c":"ꦤ"},{"c":"꧀"}],"k":{"c":"g"},"o":["ꦁ"]},{"c":[{"any":"isSesigeg"},{"c":"ꦤ"},{"c":"꧀"}],"k":{"c":"g"},"o":[{"ctx":1},"ꦔ","꧀"]},{"c":[{"any":"indexSesigeg"}],"k":{"c":"h"},"o":[{"ctx":1},"ꦲ","꧀"]},{"c":[{"any":"indexAll"},{"c":"ꦁ"}],"k":{"c":"g"},"o":[{"ctx":0},"ꦒ","꧀"]},{"c":[{"c":"ꦁ"}],"k":{"c":"g"},"o":["ꦔ","꧀","ꦒ","꧀"]},{"c":[{"any":"indexAll"},{"c":"ꦃ"}],"k":{"c":"r"},"o":[{"ctx":0},"ꦫ","꧀"]},{"c":[{"any":"indexAll"},{"any":"isSesigeg"}],"k":{"any":"isPanjingan"},"o":[{"ctx":0},{"index":"indexPanjingan","n":3},"꧀"]},{"c":[{"any":"isSesigeg"}],"k":{"any":"isPanjingan2"},"o":[{"index":"indexSesigeg","n":1},"꧀",{"index":"indexPanjingan2","n":2},"꧀"]},{"c":[{"any":"isSesigeg"}],"k":{"any":"isWyanjana2"},"o":[{"index":"indexSesigeg","n":1},{"index":"indexWyanjana2","n":2},"꧀"]},{"c":[{"any":"indexNglegena3"},{"c":"꧀"}],"k":{"any":"isWyanjana2"},"o":[{"ctx":1},{"index":"indexWyanjana2","n":3},"꧀"]},{"c":[],"k":{"vk":"T_new_1"},"o":["ꦔ","꧀"]},{"c":[],"k":{"vk":"T_new_2"},"o":["ꦚ","꧀"]},{"c":[],"k":{"vk":"T_new_3"},"o":["-"]},{"c":[{"c":"'"}],"k":{"vk":"T_new_3"},"o":[":"]},{"c":[{"c":":"}],"k":{"vk":"T_new_3"},"o":["\""]},{"c":[{"c":"\""}],"k":{"vk":"T_new_3"},"o":["'"]},{"c":[],"k":{"c":"|"},"o":["‌"]},{"c":[{"c":"꧀"}],"k":{"c":"."},"o":["꧀","꧈"]},{"c":[{"c":"꧀"}],"k":{"c":","},"o":["꧀"," "]},{"c":[],"k":{"any":"isOthers"},"o":[{"index":"indexOthers","n":1}]},{"c":[],"k":{"any":"isCapital"},"o":[{"index":"indexCapital","n":1},"꧀"]},{"c":[],"k":{"any":"isYRH"},"o":[{"index":"isSesigeg","n":1}]},{"c":[{"any":"isMurdaAble"},{"c":"꧀"}],"k":{"c":"h"},"o":[{"index":"indexMurda","n":1},"꧀"]},{"c":[],"k":{"c":"?"},"o":["?"]},{"c":[{"c":"?"}],"k":{"c":"?"},"o":["ꦴ"]},{"c":[{"c":"꧀"}],"k":{"c":"?"},"o":["ꦴ"]},{"c":[{"c":"ꦴ"}],"k":{"c":"?"},"o":["ꦵ"]},{"c":[{"c":"ꦵ"}],"k":{"c":"?"},"o":["ꦷ"]},{"c":[{"c":"ꦷ"}],"k":{"c":"?"},"o":["ꦹ"]},{"c":[{"c":"ꦹ"}],"k":{"c":"?"},"o":["ꦻ"]},{"c":[{"c":"ꦻ"}],"k":{"c":"?"},"o":["?"]},{"c":[{"any":"indexNotAllowed"}],"k":{"any":"isNotAllowed"},"o":[{"ctx":0},{"beep":1}]},{"c":[{"any":"indexNotAllowed2"}],"k":{"any":"isNotAllowed2"},"o":[{"ctx":0},{"beep":1}]},{"c":[{"any":"indexOthers"}],"k":{"any":"isNotAllowed"},"o":[{"ctx":0},{"beep":1}]},{"c":[{"any":"isNumbers2"}],"k":{"any":"isNotAllowed"},"o":[{"ctx":0},{"beep":1}]},{"c":[{"any":"indexSandhangan"}],"k":{"c":"~"},"o":[{"ctx":0},{"beep":1}]},{"c":[{"c":"꧇"}],"k":{"c":"`"},"o":[{"ctx":0},{"beep":1}]}]};
  const BAKU = {"Digit0":["꧐",")","0",null],"Digit1":["꧑","","1","!"],"Digit2":["꧒","ꧏ","2","@"],"Digit3":["꧓","꧆","3","#"],"Digit4":["꧔","꧞","4","$"],"Digit5":["꧕","꧟","5","%"],"Digit6":["꧖","꧃","6","^"],"Digit7":["꧗","꧄","7","&"],"Digit8":["꧘","꧅","8","*"],"Digit9":["꧙","(","9",null],"KeyA":["ꦄ","ꦴ","ꦄꦴ",null],"KeyB":["ꦧ","ꦨ",null,null],"KeyC":["ꦕ","ꦖ",null,null],"KeyD":["ꦢ","ꦣ",null,null],"KeyE":["ꦌ","ꦺ","ꦍ","ꦻ"],"KeyF":["ꦉ","ꦽ",null,null],"KeyG":["ꦒ","ꦓ",null,null],"KeyH":["ꦲ","ꦃ",null,null],"KeyI":["ꦆ","ꦶ","ꦇ","ꦷ"],"KeyJ":["ꦗ","ꦘ","ꦙ",null],"KeyK":["ꦏ","ꦑ","ꦐ",null],"KeyL":["ꦭ","꧀ꦭ",null,null],"KeyM":["ꦩ","꦳",null,null],"KeyN":["ꦤ","ꦟ",null,null],"KeyO":["ꦎ","ꦺꦴ",null,"ꦵ"],"KeyP":["ꦥ","ꦦ",null,null],"KeyQ":["ꦄꦼ","ꦼ","ꦅ",null],"KeyR":["ꦫ","ꦿ","ꦬ",null],"KeyS":["ꦱ","ꦯ","ꦰ",null],"KeyT":["ꦠ","ꦡ",null,null],"KeyU":["ꦈ","ꦸ",null,"ꦹ"],"KeyV":["ꦊ","","ꦋ",null],"KeyW":["ꦮ","꧀ꦮ",null,null],"KeyX":["ꦔ","ꦁ","ꦀ",null],"KeyY":["ꦪ","ꦾ",null,null],"KeyZ":["ꦚ","ꦂ",null,null],"Semicolon":["ꦛ","ꦜ",null,null],"Equal":[null,null,"=","+"],"Comma":["꧈","꧇",null,null],"Minus":[null,null,"-","_"],"Period":["꧉","",null,null],"Slash":["꧀","?","/",null],"Backquote":["꧋","꧊","`","~"],"BracketLeft":["[","꧁","꧌",null],"Backslash":["\\","|",null,null],"BracketRight":["]","꧂","꧍",null],"Quote":["ꦝ","ꦞ",null,null]};   // kode tombol → [biasa, Shift, AltGr, Shift+AltGr]
  const PANGKON = '\uA9C0', ZWNJ = '\u200C';
  const KONSONAN = /^[\uA989-\uA9B2]/;   // huruf yang punya bentuk pasangan
  const HURUF = /[\uA984-\uA9B2]/;        // huruf dasar (aksara swara dan konsonan)

  // ---------- Penerjemah aturan Keyman ----------
  // Aturan diurutkan seperti Keyman: konteks terpanjang dulu, lalu urutan di berkas.
  const ST = {}; for (const k in NULISA.s) ST[k] = [...NULISA.s[k]];
  // Pa cerek dan nga lelet juga suku kata, agar 'rengga' → ꦉꦁꦒ (di Nulisa asli → ꦉꦔ꧀ꦒ). indexAll hanya dipakai sebagai konteks.
  ST.indexAll.push('\uA989', '\uA98A', '\uA98B');
  const ATURAN = NULISA.r.map((r, i) => ({ ...r, i })).sort((a, b) => b.c.length - a.c.length || a.i - b.i);
  // ctx: teks sebelum kursor; kunci: satu karakter, atau 'vk:NAMA' untuk tombol khusus.
  // Hasil: { hapus, sisip } atau null bila tidak ada aturan (karakter diketik apa adanya).
  function tekan(ctxStr, kunci) {
    // Ejaan halaman: e = pepet, é = taling. Di aturan Nulisa pepet = x dan taling = e.
    // Shift+E: taling bila menempel pada huruf sebelumnya, aksara swara ꦌ bila berdiri sendiri (seperti A I U O).
    if (kunci === 'E') { const h = tekan(ctxStr, 'é'); return h && h.hapus ? h : tekan(ctxStr, 'E-swara'); }
    if (kunci === 'E-swara') kunci = 'E';
    else if (kunci === 'e' || 'êěÊĚ'.includes(kunci)) kunci = 'x';
    else if ('éèÉÈ'.includes(kunci)) kunci = 'e';
    const c = [...ctxStr];
    for (const r of ATURAN) {
      const pos = [], k = r.k;
      if (k.vk !== undefined) { if (kunci !== 'vk:' + k.vk) continue; }
      else if (k.c !== undefined) { if (kunci !== k.c) continue; }
      else { const ix = ST[k.any].indexOf(kunci); if (ix < 0) continue; pos[r.c.length] = ix; }
      if (r.c.length > c.length) continue;
      const off = c.length - r.c.length; let ok = true;
      for (let j = 0; j < r.c.length && ok; j++) {
        const it = r.c[j], ch = c[off + j];
        if (it.c !== undefined) ok = ch === it.c;
        else { const ix = ST[it.any].indexOf(ch); ok = ix >= 0; pos[j] = ix; }
      }
      if (!ok) continue;
      let out = '', beep = false;
      for (const o of r.o) {
        if (o.beep) beep = true;
        if (typeof o === 'string') out += o;
        else if (o.index) out += ST[o.index][pos[o.n - 1]] ?? '';
        else if (o.ctx === 0) out += c.slice(off).join('');
        else if (o.ctx) out += c[off + o.ctx - 1];
      }
      return beep ? { hapus: r.c.length, sisip: out, beep } : { hapus: r.c.length, sisip: out };   // beep = tidak boleh di posisi ini
    }
    return null;
  }
  window.KetikJawa = { tekan };

  // Keyboard fisik Baku
  function hasilFisik(kode, shift, alt) {
    const t = BAKU[kode]; if (!t) return null;
    const v = t[(alt ? 2 : 0) + (shift ? 1 : 0)];
    return v === undefined ? null : v;
  }

  // Keyboard sentuh Baku, sama dengan basic_kbdjav.keyman-touch-layout.
  // Token: huruf[pilihan,tekan,lama]; @lapis:label = pindah lapis; ⌫ ␣ ↵ = hapus, spasi, baris baru.
  const SENTUH = {
    default: ['ꦄꦼ[ꦅ] ꦮ ꦌ[ꦍ] ꦫ[ꦬ] ꦠ ꦪ ꦈ ꦆ[ꦇ] ꦎ ꦥ ꦝ', 'ꦄ[ꦄꦴ] ꦱ[ꦰ] ꦢ ꦉ ꦒ ꦲ ꦗ[ꦙ] ꦏ[ꦐ] ꦭ ꦛ', '@shift:⇧ ꦚ ꦔ ꦕ ꦊ[ꦋ] ꦧ ꦤ ꦩ ꧈ ꧉ ⌫', '@numeric:꧑꧒꧓ ␣ ↵'],
    shift: ['ꦼ ꧀ꦮ ꦺ ꦿ ꦡ ꦾ ꦸ ꦶ ꦺꦴ ꦦ ꦞ', 'ꦴ ꦯ ꦣ ꦽ ꦓ ꦃ ꦘ ꦑ ꧀ꦭ ꦜ', '@default:⇧ ꦂ ꦁ ꦖ ꦨ ꦟ ꦳ ꧇ ? ꧀ ⌫', '@numeric:꧑꧒꧓ ␣ ↵'],
    numeric: ['꧑[1,!] ꧒[2,@] ꧓[3,#] ꧔[4,$] ꧕[5,%] ꧖[6,^] ꧗[7,&] ꧘[8,*] ꧙[9,-,_] ꧐[0,=,+] ꧋[꧊,`,~]', '꧞ ꧏ ꧆ ꧟ ꧃ ꧄ ꧅ ꧁ ꧂ |[\\,/]', '[[(] ꦀ ꦻ ][)] ꦹ ꦷ ꦵ ꧌ ꧍ ⌫', '@default:ꦲꦤꦕ ␣ ↵']
  };
  const NAMA = { 'ꦼ': 'pepet', 'ꦺ': 'taling', 'ꦴ': 'tarung', 'ꦺꦴ': 'taling tarung', 'ꦶ': 'wulu', 'ꦸ': 'suku', 'ꦿ': 'cakra', 'ꦾ': 'pengkal', 'ꦽ': 'keret', 'ꦂ': 'layar', 'ꦁ': 'cecak', 'ꦃ': 'wignyan', '꧀': 'pangkon', '꦳': 'cecak telu', 'ꦀ': 'panyangga', 'ꦷ': 'wulu melik', 'ꦹ': 'suku mendut', 'ꦻ': 'dirga mure', 'ꦵ': 'tolong', '꧀ꦮ': 'pasangan wa', '꧀ꦭ': 'pasangan la', '꧈': 'lingsa', '꧉': 'lungsi', '꧇': 'pangkat', '꧊': 'adeg', '꧋': 'adeg-adeg', 'ꦉ': 'pa cerek', 'ꦊ': 'nga lelet', 'ꦄꦼ': 'ě', 'ꦄꦴ': 'aa' };

  // ---------- Antarmuka ----------
  const $ = id => document.getElementById(id);
  const alat = document.querySelector('.alat-tulis'), daftar = $('daftar');
  if (!alat || !daftar) return;
  const KUNCI = 'aksara-jawa:ketik-aksara', KUNCI_TATA = 'aksara-jawa:tata-ketik';
  let aktif = false, papanTampil = true, shift = false, altgr = false, lapis = 'default', simbol = false, kotak = null;
  let tata = 'baku'; try { if (localStorage.getItem(KUNCI_TATA) === 'fonetis') tata = 'fonetis'; } catch (_) {}

  const berspasi = () => document.querySelector('.seg-mati [data-nilai="1"]')?.getAttribute('aria-pressed') === 'true';
  const kotakBoleh = t => t && t.matches && t.matches('.blok textarea, .blok input[type=text]') && document.contains(t);
  const sentuh = () => matchMedia('(pointer: coarse)').matches;

  const css = document.createElement('style');
  css.textContent = `
.ketik-aks{font-family:var(--sans),'Aksara Jawa',sans-serif;gap:4px}
.ketik-aks[aria-pressed=true]{background:var(--aksen);border-color:var(--aksen);color:#fff}
body.mode-aksara .blok textarea,body.mode-aksara .blok input[type=text]{font-family:var(--sans),'Aksara Jawa',sans-serif}
body.mode-aksara #papan{display:none}
.kb{position:fixed;z-index:2147483000;bottom:0;background:var(--card);border:1px solid var(--line);border-bottom:0;border-radius:16px 16px 0 0;box-shadow:0 -8px 24px rgba(0,0,0,.08);padding:8px 8px calc(8px + env(safe-area-inset-bottom));user-select:none;-webkit-user-select:none;touch-action:manipulation;-webkit-touch-callout:none}
.kb[hidden]{display:none}
.kb-atas{display:flex;align-items:center;gap:8px;margin:0 2px 6px;font:500 12px var(--sans);color:var(--soft)}
.kb-atas .ket{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kb-atas button{font:500 12px var(--sans);border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:999px;padding:4px 10px;cursor:pointer;white-space:nowrap}
.kb-atas .seg-tata{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden;flex:none}
.kb-atas .seg-tata button{border:0;border-radius:0;padding:4px 10px}
.kb-atas .seg-tata button[aria-pressed=true]{background:var(--aksen);color:#fff}
.kb-baris{display:flex;gap:4px;margin-top:4px;justify-content:center}
.kb .t{position:relative;flex:1 1 0;min-width:0;height:58px;overflow:hidden;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--ink);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:0;font:inherit}
.kb .t:active,.kb .t.tekan{background:var(--aksen);color:#fff;border-color:var(--aksen)}
.kb .t b{font:400 17px/1 'Aksara Jawa',sans-serif;white-space:nowrap;height:32px;display:flex;align-items:center}
.kb .t small{font:500 10px/1 var(--sans);color:var(--soft);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kb .t:active small,.kb .t.tekan small{color:#fff}
.kb .t[data-sk]::after{content:'';position:absolute;top:4px;right:5px;width:4px;height:4px;border-radius:50%;background:var(--soft);opacity:.6}
.kb .t.lebar{flex-grow:1.6}.kb .t.spasi{flex-grow:5}
.kb .t.nyala{border-color:var(--aksen);color:var(--aksen)}
.kb .t.mati{opacity:.35;cursor:default}
.kb .t.redup{opacity:.4}
.kb .t .ikon{font:500 13px var(--sans)}
.kb-sk{position:fixed;z-index:2147483001;display:flex;gap:4px;padding:5px;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.18)}
.kb-sk[hidden]{display:none}
.kb-sk button{min-width:46px;height:52px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;cursor:pointer;padding:0 6px;font:inherit}
.kb-sk button b{font:400 21px/1.25 'Aksara Jawa',sans-serif}
.kb-sk button small{font:500 10px/1 var(--sans);color:var(--soft)}
.kb-sk button.pilih{background:var(--aksen);border-color:var(--aksen);color:#fff}
.kb-sk button.pilih small{color:#fff}
body.ada-kb .tulis{padding-bottom:var(--tinggi-kb,0px)}
@media (max-width:480px){.kb-atas .ket{display:none}.kb{padding-left:4px;padding-right:4px}.kb-baris{gap:3px}.kb .t{height:54px}.kb .t b{font-size:15px;height:30px}}
.kb-bantu{width:min(680px,calc(100vw - 24px))}
.kb-bantu .seg-tata{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden;margin:2px 0 8px}
.kb-bantu .seg-tata button{font:500 13px var(--sans);border:0;background:var(--bg);color:var(--ink);padding:6px 14px;cursor:pointer}
.kb-bantu .seg-tata button[aria-pressed=true]{background:var(--aksen);color:#fff}
.kb-bantu table{border-collapse:collapse;width:100%;margin:4px 0 12px;font-size:13.5px}
.kb-bantu th,.kb-bantu td{border-bottom:1px solid var(--line);padding:5px 8px;text-align:left;vertical-align:middle}
.kb-bantu th{font:600 12px var(--sans);color:var(--soft)}
.kb-bantu td .aks{font-size:1.35em;line-height:1.7}
.kb-bantu .redup{color:var(--soft);opacity:.5}
.kb-mini{display:flex;flex-direction:column;gap:3px;margin:2px 0 12px;overflow-x:auto}
.kb-mini div{display:flex;gap:3px}
.kb-mini span{flex:none;width:40px;height:46px;border:1px solid var(--line);border-radius:7px;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}
.kb-mini span.kosong{opacity:.4}
.kb-mini b{font:400 15px/1.3 'Aksara Jawa',sans-serif;white-space:nowrap}
.kb-mini small{font:500 9px/1 var(--sans);color:var(--soft)}
.kb-alt{line-height:2.4}
@media (max-width:560px){.kb-mini span{width:27px;height:40px}.kb-mini b{font-size:12px}}
.kb-bantu kbd{font:600 12px var(--sans);border:1px solid var(--line);border-bottom-width:2px;border-radius:6px;padding:1px 6px;background:var(--bg);white-space:nowrap}
@media print{.kb,.kb-sk{display:none}}`;
  document.head.appendChild(css);

  // Tombol di bilah alat, paling depan
  const tombol = document.createElement('button');
  tombol.type = 'button'; tombol.className = 'tbl ketik-aks'; tombol.id = 'ketik-aksara';
  tombol.setAttribute('aria-pressed', 'false');
  tombol.title = 'Ketik langsung dalam aksara Jawa, seperti keyboard Keyman';
  tombol.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>ꦲ';
  tombol.setAttribute('aria-label', 'Ketik aksara langsung');
  (alat.querySelector('.format') || alat.firstElementChild).prepend(tombol);

  const papan = document.createElement('div');
  papan.className = 'kb'; papan.hidden = true; papan.setAttribute('role', 'group'); papan.setAttribute('aria-label', 'Keyboard aksara Jawa'); papan.lang = 'jv-Java';
  document.body.appendChild(papan);
  const sk = document.createElement('div'); sk.className = 'kb-sk'; sk.hidden = true;
  document.body.appendChild(sk);

  const kodeDari = ch => /[a-z]/i.test(ch) ? 'Key' + ch.toUpperCase() : /[0-9]/.test(ch) ? 'Digit' + ch : { '[': 'BracketLeft', ']': 'BracketRight', ';': 'Semicolon', '\\': 'Backslash', '`': 'Backquote', '.': 'Period', ',': 'Comma', ' ': 'Space', '-': 'Minus', '=': 'Equal', "'": 'Quote', '/': 'Slash' }[ch] || '';
  const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const tanda = s => /^[\uA980-\uA983\uA9B3-\uA9C0]/.test(s) ? '◌' + s : s;   // sandhangan ditampilkan di atas lingkaran
  // Satu tombol layar. data-k = tombol fonetis/khusus, data-s = teks yang langsung disisipkan, data-l = pindah lapis
  const t = (atr, label, kecil, kelas = '') => `<button type="button" class="t ${kelas}" ${atr} tabindex="-1"><b>${label}</b><small>${kecil}</small></button>`;
  const khusus = { '⌫': () => t('data-k="Backspace" data-c="Backspace"', '<span class="ikon">⌫</span>', 'hapus', 'lebar'), '␣': () => t('data-k=" " data-c="Space"', '<span class="ikon">spasi</span>', '', 'spasi'), '↵': () => t('data-k="Enter" data-c="Enter"', '<span class="ikon">↵</span>', 'baris', 'lebar') };

  // --- Fonetis (Nulisa): baris QWERTY, label aksara mengikuti hasil di posisi kursor
  const labelDari = (h, ctx) => {
    if (!h) return '';
    const c = [...ctx], dasar = c.length - h.hapus, lama = c.slice(dasar), isi = [...h.sisip];
    let i = 0; while (i < lama.length && i < isi.length && lama[i] === isi[i]) i++;   // bagian konteks yang dikembalikan utuh
    const fin = [...c.slice(0, dasar), ...isi], kosong = ch => ch === PANGKON || ch === ZWNJ || /\s/.test(ch);
    const a = dasar + i; let z = fin.length;
    while (z > a && kosong(fin[z - 1])) z--;                      // pangkon, pemisah, dan spasi di belakang tidak ditampilkan
    if (z <= a) {                                                  // tidak ada huruf baru, mis. a setelah konsonan: tampilkan huruf hasilnya
      if (!h.hapus) return '';
      let j = fin.length; while (j > 0 && (fin[j - 1] === ZWNJ || /\s/.test(fin[j - 1]))) j--;
      const ch = fin[j - 1]; if (!ch || ch === PANGKON) return '';
      return tanda(KONSONAN.test(ch) && fin[j - 2] === PANGKON ? PANGKON + ch : ch);
    }
    let m = z - 1; while (m > a && !HURUF.test(fin[m])) m--;     // mulai dari huruf terakhir yang baru
    if (!HURUF.test(fin[m])) m = a;
    let s = fin.slice(m, z).join('').replace(/\u200C/g, '');
    if (KONSONAN.test(s) && fin[m - 1] === PANGKON) s = PANGKON + s; // jatuh setelah pangkon = pasangan
    return tanda(s);
  };
  // label tanpa konteks, untuk cadangan (q = pangkon tetap tampil ◌꧀)
  const labelPolos = k => { const h = tekan('', k); return labelDari(h, '') || (h && h.sisip.trim() ? tanda(h.sisip.trim()) : k); };
  // Lapis simbol Fonetis: tanda baca yang di keyboard fisik menghasilkan pada dan huruf langka (aturan Nulisa)
  const SIMBOL = [
    [['`', 'pangkat'], [',', 'lingsa'], ['.', 'lungsi'], ['~', 'adeg'], ['/', 'adeg-adeg'], ['^', 'andhap'], ['&', 'madya'], ['*', 'luhur'], ['#', 'windu'], ['@', 'pangrangkep']],
    [['(', 'piseleh'], [')', 'piseleh'], ['{', 'rerenggan'], ['}', 'rerenggan'], ['$', 'tirta tumetes'], ['%', 'isen-isen'], ['=', 'panyangga'], ['-', 'cecak telu'], [';', 'dha'], ["'", 'tha']],
    [['!', 'tolong'], ['_', 'wulu melik'], ['<', 'suku mendut'], ['>', 'i Kawi'], [':', 'dha mahaprana'], ['"', 'tha mahaprana'], ['+', 'ja mahaprana'], ['[', 'cecak'], [']', 'layar']]
  ];
  // Keyboard fisik: ⌥ (Mac) atau Alt/AltGr (Windows/Linux) + tombol di posisi yang sama = simbol itu
  const BARIS_SIMBOL = ['1234567890', 'qwertyuiop', 'asdfghjkl'];
  const SIMBOL_KODE = {}; SIMBOL.forEach((b, i) => b.forEach(([k], j) => { SIMBOL_KODE[kodeDari(BARIS_SIMBOL[i][j])] = k; }));
  const ALT = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? '⌥' : 'Alt ';
  function htmlFonetis() {
    const besar = k => shift ? k.toUpperCase() : k;
    const tk = (k, kecil, kelas) => t(`data-k="${esc(k)}" data-c="${kodeDari(k)}" data-v`, esc(labelPolos(k)), kecil, kelas);
    const ganti = t('data-k="Simbol"', `<span class="ikon" style="font-family:'Aksara Jawa',var(--sans)">${simbol || altgr ? 'ꦲꦤꦕ' : '꧁#'}</span>`, simbol || altgr ? 'huruf' : (sentuh() ? 'simbol' : 'simbol ' + ALT.trim()), 'lebar' + (simbol || altgr ? ' nyala' : ''));
    // Lapis simbol: di layar sentuh keterangannya nama tanda; di komputer tombol pintasnya (⌥1, ⌥Q, ...), nama di tooltip
    const ts = (k, n, fisik) => t(`data-k="${esc(k)}" data-c="${kodeDari(fisik)}" data-v title="${esc(n)} (${ALT.trim()}+${fisik.toUpperCase()})"`, esc(labelPolos(k)), sentuh() ? n : ALT + fisik.toUpperCase());
    if (simbol || altgr) return SIMBOL.map((b, i) => `<div class="kb-baris">${b.map(([k, n], j) => ts(k, n, BARIS_SIMBOL[i][j])).join('')}${i === 2 ? khusus['⌫']() : ''}</div>`).join('')
      + `<div class="kb-baris">${ganti}${khusus['␣']()}${khusus['↵']()}</div>`;
    return ['1234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((b, i) => {
      let isi = [...b].map(ch => { const k = /[a-z]/.test(ch) ? besar(ch) : ch; return tk(k, k); }).join('');
      if (i === 3) isi = t('data-k="Shift"', '<span class="ikon">⇧</span>', 'shift', 'lebar' + (shift ? ' nyala' : '')) + isi + khusus['⌫']();
      return `<div class="kb-baris">${isi}</div>`;
    }).join('') + `<div class="kb-baris">${ganti}${tk('é', 'é', 'lebar')}${khusus['␣']()}${tk(',', 'lingsa')}${tk('.', 'lungsi')}${khusus['↵']()}</div>`;
  }
  // Baku: setelah pangkon, tombol konsonan menampilkan bentuk pasangannya
  const labelBaku = (s, pas) => tanda(pas && KONSONAN.test(s) && [...s].length === 1 ? PANGKON + s : s);
  function perbaruiLabel() {
    if (papan.hidden) return;
    const x = kotakAktif(), a = x ? x.selectionStart : 0;
    const ctx = x ? x.value.slice(Math.max(0, a - 6), a) : '';
    if (tata === 'baku') {
      const pas = ctx.endsWith(PANGKON);
      [...papan.querySelectorAll('[data-s] b'), ...sk.querySelectorAll('[data-s] b')].forEach(el => { const l = labelBaku(el.parentNode.dataset.s, pas); if (el.textContent !== l) el.textContent = l; });
      return;
    }
    papan.querySelectorAll('[data-v]').forEach(b => {
      const h = tekan(ctx, b.dataset.k);
      b.classList.toggle('redup', !!(h && h.beep));               // tidak berlaku di posisi ini (aturan Nulisa): redupkan, tampilkan label aslinya
      const label = (h && h.beep ? '' : labelDari(h, ctx)) || labelPolos(b.dataset.k);
      const el = b.querySelector('b'); if (el.textContent !== label) el.textContent = label;
    });
  }
  document.addEventListener('selectionchange', perbaruiLabel);

  // --- Baku, layar sentuh
  function htmlSentuh() {
    const lap = SENTUH[lapis] ? lapis : (lapis = 'default');
    return SENTUH[lap].map(baris => `<div class="kb-baris">${baris.split(' ').map(tok => {
      if (khusus[tok]) return khusus[tok]();
      if (tok[0] === '@' && tok.length > 1) { const [ke, label] = tok.slice(1).split(':'); return t(`data-l="${ke}"`, `<span class="ikon" style="font-family:'Aksara Jawa',var(--sans)">${label}</span>`, '', 'lebar' + (ke === 'default' && lap === 'shift' ? ' nyala' : '')); }
      const m = tok.match(/^(.+?)(?:\[(.+)\])?$/), s = m[1], pil = m[2];
      return t(`data-s="${esc(s)}"${pil ? ` data-sk="${esc(pil)}"` : ''}`, esc(tanda(s)), NAMA[s] || '');
    }).join('')}</div>`).join('');
  }

  // --- Baku, keyboard fisik: tata letak QWERTY dengan huruf Latin tombolnya
  function htmlFisik() {
    const baris = ['`1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'];
    return baris.map((b, i) => {
      let isi = [...b].map(ch => {
        const s = hasilFisik(kodeDari(ch), shift, altgr), label = shift && /[a-z]/.test(ch) ? ch.toUpperCase() : ch;
        return s ? t(`data-s="${esc(s)}" data-c="${kodeDari(ch)}"`, esc(tanda(s)), esc(label)) : t(`disabled data-c="${kodeDari(ch)}"`, '', esc(label), 'mati');
      }).join('');
      if (i === 3) isi = t('data-k="Shift"', '<span class="ikon">⇧</span>', 'shift', 'lebar' + (shift ? ' nyala' : '')) + isi + t('data-k="Alt"', '<span class="ikon">Alt</span>', 'AltGr/⌥', 'lebar' + (altgr ? ' nyala' : '')) + khusus['⌫']();
      return `<div class="kb-baris">${isi}</div>`;
    }).join('') + `<div class="kb-baris">${khusus['␣']()}${khusus['↵']()}</div>`;
  }

  function gambarPapan() {
    tutupSk();
    const ket = tata === 'fonetis'
      ? 'Fonetis: ketik <b>hanacaraka</b>; tahan <b>' + ALT.trim() + '</b> untuk simbol; <b>e</b> = pepet, <b>E</b> = é (taling), di awal kata <span lang="jv-Java">ꦌ</span>, <b>o</b> = taling tarung, <b>q</b> = pangkon, huruf besar = murda.'
      : sentuh() ? 'Jawa Baku: satu tombol satu huruf. Tekan lama untuk huruf lain.' : 'Jawa Baku (Javanese Basic): satu tombol satu huruf, ketik di keyboard fisik atau klik di sini.';
    papan.innerHTML = `<div class="kb-atas"><span class="seg-tata" role="group" aria-label="Tata letak"><button type="button" data-tata="baku" aria-pressed="${tata === 'baku'}">Baku</button><button type="button" data-tata="fonetis" aria-pressed="${tata === 'fonetis'}">Fonetis</button></span><span class="ket">${ket}</span><button type="button" data-papan="bantu" aria-label="Panduan keyboard" title="Panduan keyboard">?</button><button type="button" data-papan="sembunyi">Sembunyikan</button><button type="button" data-papan="selesai">Selesai</button></div>`
      + (tata === 'fonetis' ? htmlFonetis() : sentuh() ? htmlSentuh() : htmlFisik());
    aturLetak(); perbaruiLabel();
  }

  function aturLetak() {
    const tulis = $('tulis'), lebar = innerWidth < 760;
    if (lebar || !tulis) { papan.style.left = '0'; papan.style.width = '100%'; }
    else { const b = tulis.getBoundingClientRect(); papan.style.left = b.left + 'px'; papan.style.width = b.width + 'px'; }
    document.body.style.setProperty('--tinggi-kb', papan.hidden ? '0px' : papan.offsetHeight + 'px');
  }

  const sistemDiam = diam => daftar.querySelectorAll('textarea, input[type=text]').forEach(x => {
    if (diam) x.setAttribute('inputmode', 'none'); else x.removeAttribute('inputmode');
  });
  function tampilkan() {
    papan.hidden = !(aktif && papanTampil);
    document.body.classList.toggle('mode-aksara', aktif);
    document.body.classList.toggle('ada-kb', !papan.hidden);
    tombol.setAttribute('aria-pressed', String(aktif));
    sistemDiam(!papan.hidden && sentuh());   // di layar sentuh, keyboard sistem disembunyikan
    if (!papan.hidden) gambarPapan(); else tutupSk();
    aturLetak();
  }
  function setel(on) {
    aktif = on; if (on) papanTampil = true;
    try { localStorage.setItem(KUNCI, on ? '1' : '0'); } catch (_) {}
    tampilkan();
  }
  function gantiTata(baru) {
    tata = baru; shift = altgr = false; lapis = 'default'; simbol = false;
    try { localStorage.setItem(KUNCI_TATA, baru); } catch (_) {}
    gambarPapan();
  }

  // Fonetis: masukkan satu tombol memakai aturan Nulisa
  function ketik(x, k) {
    if (!kotakBoleh(x)) return false;
    if (k === ' ' && berspasi()) return false;   // "Berspasi": spasi biasa; "Tanpa spasi": pemisah tak terlihat seperti Nulisa
    let a = x.selectionStart, z = x.selectionEnd;
    if (a !== z) { x.setRangeText('', a, z, 'end'); z = a; }
    const h = tekan(x.value.slice(Math.max(0, a - 6), a), k);
    if (!h) return false;
    x.setRangeText(h.sisip, a - h.hapus, a, 'end');
    x.dispatchEvent(new Event('input', { bubbles: true }));
    perbaruiLabel();
    return true;
  }
  function sisipBiasa(x, s) {
    if (!kotakBoleh(x)) return;
    x.setRangeText(s, x.selectionStart, x.selectionEnd, 'end');
    x.dispatchEvent(new Event('input', { bubbles: true }));
    perbaruiLabel();
  }
  function hapusSatu(x) {
    if (!kotakBoleh(x)) return;
    let a = x.selectionStart, z = x.selectionEnd;
    if (a === z) { if (!a) return; const s = [...x.value.slice(0, a)]; a -= s[s.length - 1].length; }
    x.setRangeText('', a, z, 'end');
    x.dispatchEvent(new Event('input', { bubbles: true }));
    perbaruiLabel();
  }
  const kotakAktif = () => kotakBoleh(kotak) ? kotak : daftar.querySelector('textarea');

  // Keyboard layar mengikuti keyboard fisik: Shift/Alt yang ditahan mengganti tampilan, tombol yang ditekan menyala
  const ikutFisik = () => aktif && !papan.hidden && !(tata === 'baku' && sentuh());
  function ikutModifier(e) {
    if (!ikutFisik() || !['Shift', 'Alt', 'AltGraph'].includes(e.key)) return;
    const s = e.shiftKey, a = !!(e.getModifierState?.('AltGraph') || e.altKey);   // Baku: lapis AltGr; Fonetis: lapis simbol
    if (s !== shift || a !== altgr) { shift = s; altgr = a; gambarPapan(); }
  }
  const nyalakan = (kode, on) => { if (kode) papan.querySelectorAll(`[data-c="${kode}"]`).forEach(b => b.classList.toggle('tekan', on)); };
  document.addEventListener('keydown', e => { ikutModifier(e); if (ikutFisik() && kotakBoleh(e.target)) nyalakan(e.code, true); }, true);
  document.addEventListener('keyup', e => { ikutModifier(e); if (ikutFisik()) nyalakan(e.code, false); }, true);
  addEventListener('blur', () => {
    papan.querySelectorAll('.tekan').forEach(b => b.classList.remove('tekan'));
    if (ikutFisik() && (shift || altgr)) { shift = altgr = false; gambarPapan(); }
  });

  // Keyboard fisik
  document.addEventListener('keydown', e => {
    if (!aktif || e.metaKey || e.isComposing || !kotakBoleh(e.target)) return;
    if (tata === 'baku') {
      const alt = e.getModifierState?.('AltGraph') || e.altKey;   // AltGr di Windows/Linux, Option di Mac
      if (e.ctrlKey && !alt) return;
      const s = hasilFisik(e.code, e.shiftKey, alt);
      if (s !== null) { e.preventDefault(); if (s) sisipBiasa(e.target, s); }
      return;
    }
    const alt = e.getModifierState?.('AltGraph') || e.altKey;
    if (alt) {                                                   // ⌥/Alt + tombol = simbol di posisi itu
      const k = SIMBOL_KODE[e.code];
      if (k) { e.preventDefault(); if (!ketik(e.target, k)) sisipBiasa(e.target, k); }
      return;
    }
    if (e.ctrlKey) return;
    if (e.code === 'Space' && e.shiftKey) { e.preventDefault(); sisipBiasa(e.target, ' '); return; }   // Shift+spasi = spasi biasa
    if (e.key.length !== 1) return;
    if (ketik(e.target, e.key)) e.preventDefault();
  }, true);
  document.addEventListener('focusin', e => {
    if (kotakBoleh(e.target)) { kotak = e.target; if (aktif && !papan.hidden && sentuh()) e.target.setAttribute('inputmode', 'none'); }
  });

  // Tekan lama: pilihan huruf lain di atas tombol (geser lalu lepas, atau ketuk)
  let tahan = null, lama = false;
  function tutupSk() { sk.hidden = true; sk.innerHTML = ''; }
  function bukaSk(b) {
    const pil = [b.dataset.s, ...b.dataset.sk.split(',')];
    sk.innerHTML = pil.map(s => `<button type="button" data-s="${esc(s)}"><b>${esc(tanda(s))}</b><small>${NAMA[s] || ''}</small></button>`).join('');
    sk.hidden = false; lama = true; perbaruiLabel();
    const r = b.getBoundingClientRect(), w = sk.offsetWidth;
    sk.style.left = Math.max(4, Math.min(innerWidth - w - 4, r.left + r.width / 2 - w / 2)) + 'px';
    sk.style.top = Math.max(4, r.top - sk.offsetHeight - 6) + 'px';
  }
  const skDi = e => { const el = document.elementFromPoint(e.clientX, e.clientY); return el && el.closest('.kb-sk button'); };
  papan.addEventListener('pointerdown', e => {
    const b = e.target.closest('button'); if (!b) return;
    e.preventDefault();                                   // fokus tetap di kotak teks
    clearTimeout(tahan); tutupSk(); lama = false;
    if (b.dataset.sk) tahan = setTimeout(() => { tahan = null; bukaSk(b); }, 420);
  });
  papan.addEventListener('pointermove', e => {
    if (sk.hidden) return;
    const p = skDi(e); sk.querySelectorAll('button').forEach(x => x.classList.toggle('pilih', x === p));
  });
  papan.addEventListener('pointerup', e => {
    clearTimeout(tahan);
    if (sk.hidden) return;
    const p = skDi(e);
    if (p) { const x = kotakAktif(); if (x) { x.focus({ preventScroll: true }); sisipBiasa(x, p.dataset.s); sesudahHuruf(); } tutupSk(); }
  });
  papan.addEventListener('contextmenu', e => e.preventDefault());
  sk.addEventListener('pointerdown', e => e.preventDefault());
  sk.addEventListener('click', e => {
    const p = e.target.closest('button'); if (!p) return;
    const x = kotakAktif(); if (x) { x.focus({ preventScroll: true }); sisipBiasa(x, p.dataset.s); sesudahHuruf(); }
    tutupSk();
  });
  document.addEventListener('pointerdown', e => { if (!sk.hidden && !e.target.closest('.kb-sk, .kb')) tutupSk(); });

  // Sesudah satu huruf: Shift/Alt yang diklik di layar kembali mati
  function sesudahHuruf() { if (shift || altgr) { shift = altgr = false; gambarPapan(); } }

  papan.addEventListener('click', e => {
    const tt = e.target.closest('[data-tata]'); if (tt) { gantiTata(tt.dataset.tata); return; }
    const p = e.target.closest('[data-papan]');
    if (p) { if (p.dataset.papan === 'bantu') bukaBantuan(); else if (p.dataset.papan === 'selesai') setel(false); else { papanTampil = false; tampilkan(); } return; }
    const b = e.target.closest('.t'); if (!b || b.disabled) return;
    if (lama || !sk.hidden) { lama = false; return; }    // tekan lama sudah menampilkan pilihan
    const x = kotakAktif(); if (!x) return;
    x.focus({ preventScroll: true });
    if (b.dataset.l) { lapis = b.dataset.l; gambarPapan(); return; }
    if (b.dataset.s != null) { sisipBiasa(x, b.dataset.s); sesudahHuruf(); return; }
    const k = b.dataset.k;
    if (k === 'Shift') { shift = !shift; gambarPapan(); return; }
    if (k === 'Alt') { altgr = !altgr; gambarPapan(); return; }
    if (k === 'Simbol') { simbol = !simbol; shift = false; gambarPapan(); return; }
    if (k === 'Backspace') hapusSatu(x);
    else if (k === 'Enter') sisipBiasa(x, '\n');
    else if (tata === 'baku') sisipBiasa(x, k);
    else if (!ketik(x, k)) sisipBiasa(x, k);
    if (shift && k.length === 1) { shift = false; gambarPapan(); }
  });

  // ---------- Panduan (tombol ? di kepala keyboard) ----------
  // Contoh dihitung langsung oleh mesin di atas, tabel tombol dibuat dari data tata letak: selalu sama dengan hasil ketikan.
  const ketikSemua = s => { let x = ''; for (const k of s) { const h = tekan(x.slice(-6), k); x = h ? x.slice(0, x.length - h.hapus) + h.sisip : x + k; } return x.replace(/\u200C/g, '\u200C'); };
  const kbd = s => `<kbd>${esc(s)}</kbd>`;
  const aks = s => `<span class="aks" lang="jv-Java">${esc(s)}</span>`;
  const tabel = (kepala, baris) => `<table><thead><tr>${kepala.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${baris.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const contoh = (daftarContoh) => tabel(['Ketik', 'Hasil', 'Keterangan'], daftarContoh.map(([k, ket]) => [k.split(' ').map(kbd).join(' '), aks(ketikSemua(k.replace(/ /g, ''))), ket]));
  function bantuBaku() {
    const baris = ['`1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'];
    const aksaraSaja = v => v && !/^[\x20-\x7e]+$/.test(v) ? v : '';
    // keyboard mini satu lapis: aksara besar, huruf Latin tombolnya di bawah
    const mini = i => `<div class="kb-mini">${baris.map((b, n) => `<div style="padding-left:${n * 12}px">${[...b].map(ch => { const v = aksaraSaja((BAKU[kodeDari(ch)] || [])[i]); return `<span${v ? '' : ' class="kosong"'}><b lang="jv-Java">${esc(tanda(v))}</b><small>${esc(ch.toUpperCase())}</small></span>`; }).join('')}</div>`).join('')}</div>`;
    const alt = baris.flatMap(b => [...b]).flatMap(ch => [2, 3].map(i => [ch, i, aksaraSaja((BAKU[kodeDari(ch)] || [])[i])])).filter(r => r[2])
      .map(([ch, i, v]) => `${i === 3 ? kbd('Shift') + '+' : ''}${kbd(ALT.trim())}+${kbd(ch.toUpperCase())} ${aks(tanda(v))}`).join(' &nbsp; ');
    return `<p>Tata letak <b>Javanese Basic</b>, sama dengan keyboard Jawa bawaan Windows. Satu tombol menghasilkan satu huruf atau sandhangan, tanpa aturan otomatis, jadi cocok bila sudah hafal letaknya.</p>
<h3>Menulis suku kata</h3><p>Ketik huruf lalu sandhangannya: ${aks('ꦏ')} + ${aks('◌ꦶ')} = ${aks('ꦏꦶ')}. Huruf tanpa sandhangan dibaca <i>-a</i>.</p>
<h3>Pasangan</h3><p>Ketik pangkon ${aks('◌꧀')} (tombol ${kbd('/')}) lalu hurufnya: ${aks('ꦏ')} ${aks('◌꧀')} ${aks('ꦠ')} = ${aks('ꦏ꧀ꦠ')}. Setelah pangkon, tombol huruf di keyboard layar langsung menampilkan bentuk pasangannya. Pasangan wa dan la juga ada sendiri: ${kbd('Shift')}+${kbd('W')} dan ${kbd('Shift')}+${kbd('L')}.</p>
<h3>Di HP dan tablet</h3><p>Tekan lama tombol bertitik untuk huruf lain, misalnya ${aks('ꦏ')} → ${aks('ꦐ')} dan ${aks('ꦆ')} → ${aks('ꦇ')}. Tombol ⇧ membuka sandhangan dan aksara murda, ${aks('꧑꧒꧓')} membuka angka dan pada.</p>
<h3>Tombol di keyboard fisik</h3><p><b>Biasa</b></p>${mini(0)}<p><b>Dengan Shift</b></p>${mini(1)}<p><b>Dengan ${ALT.trim() === '⌥' ? '⌥ Option' : 'Alt atau AltGr'}</b></p><p class="kb-alt">${alt}</p>
<h3>Sumber</h3><p>Javanese Basic © 2019 SIL International, lisensi MIT.</p>`;
  }
  function bantuFonetis() {
    const sim = SIMBOL.flatMap((b, i) => b.map(([k, n], j) => [kbd(ALT.trim() + ' ' + BARIS_SIMBOL[i][j].toUpperCase()) + ' atau ' + kbd(k), aks(tanda(ketikSemua(k))), n]));
    return `<p>Ketik bunyinya dengan huruf Latin, aksaranya langsung jadi: pangkon, pasangan, dan sandhangan dipasang otomatis. Konsonan yang belum diberi vokal tampil dengan pangkon dulu, lalu pangkonnya hilang saat vokal diketik.</p>
<h3>Vokal</h3>${contoh([['k a', 'konsonan + a'], ['k i', 'wulu'], ['k u', 'suku'], ['k e', '<b>e</b> = pepet'], ['k E', '<b>E</b> atau <b>é</b> = taling'], ['k o', 'taling tarung'], ['k a a', 'tarung (a panjang)'], ['a', 'vokal di awal kata = ha']])}
<h3>Aksara swara</h3><p>Huruf besar di awal kata. <b>E</b> setelah konsonan tetap taling.</p>${contoh([['A', ''], ['I', ''], ['U', ''], ['E', ''], ['O', ''], ['I i', 'i panjang']])}
<h3>Konsonan dan pasangan</h3><p>Pasangan muncul sendiri bila konsonan bertemu konsonan. Tulis tanpa spasi agar kata berikutnya ikut disambung pasangan.</p>${contoh([['n g', 'nga'], ['n y', 'nya'], ['d h', 'dha'], ['t h', 'tha'], ['s a s t r a', 'pasangan dan cakra'], ['p i t i k i k u', 'pitik iku, tanpa spasi'], ['p a n c E n', 'nc jadi nyc']])}
<h3>Panyigeg, wyanjana, nga lelet, pa cerek</h3>${contoh([['b a n g', 'ng di akhir suku = cecak'], ['p a g e r', 'r di akhir suku = layar'], ['g a j a h', 'h di akhir suku = wignyan'], ['k r a', 'cakra'], ['k y a', 'pengkal'], ['k r e', 'keret'], ['l e m a h', 'le = nga lelet'], ['r e n g g a', 're = pa cerek']])}
<h3>Aksara murda dan rékan</h3><p>Huruf besar untuk konsonan = aksara murda atau mahaprana.</p>${contoh([['P r a b u', 'pa murda'], ['N', 'na murda'], ['K', 'ka murda'], ['S', 'sa murda'], ['j n y', 'nya murda'], ['r R', 'ra agung'], ['Q', 'ka sasak'], ['f', 'rékan fa'], ['z', 'rékan za']])}
<h3>Tanda lain</h3>${tabel(['Ketik', 'Hasil', 'Keterangan'], [[kbd('q'), aks('◌꧀'), 'pangkon'], [kbd('1') + ' … ' + kbd('0'), aks(ketikSemua('1234567890')), 'angka'], [kbd('`'), aks('꧇'), 'pada pangkat, untuk mengapit angka'], [kbd('?'), aks('◌ꦴ ◌ꦵ ◌ꦷ ◌ꦹ ◌ꦻ'), 'tekan berulang setelah huruf: sandhangan panjang bergiliran'], [kbd('spasi'), '', 'saat <b>Tanpa spasi</b>: pemisah tak terlihat; saat <b>Berspasi</b>: spasi biasa'], [kbd('Shift') + '+' + kbd('spasi'), '', 'selalu spasi biasa']])}
<h3>Pada dan simbol</h3><p>Tahan ${kbd(ALT.trim())} (${ALT.trim() === '⌥' ? 'Option' : 'Alt atau AltGr'}): keyboard layar berganti ke simbol dan tombol di posisi yang sama memasukkannya. Di HP, ketuk ${aks('꧁#')}.</p>${tabel(['Ketik', 'Hasil', 'Nama'], sim)}
<h3>Sumber</h3><p>Aturan <b>Nulisa Aksara Jawa</b> karya Benny Lin (© 2019–2024, lisensi MIT), diterjemahkan langsung dari berkas keyboard Keyman-nya. Penyesuaian di sini: <b>e</b> = pepet dan <b>é</b>/<b>E</b> = taling mengikuti ejaan halaman ini (di Nulisa pepet = <b>x</b>), <b>E</b> di awal kata = ${aks('ꦌ')}, dan pa cerek serta nga lelet dihitung sebagai suku kata (<i>rengga</i> → ${aks('ꦉꦁꦒ')}).</p>`;
  }
  const dlg = document.createElement('dialog');
  dlg.className = 'kb-bantu'; dlg.setAttribute('aria-labelledby', 'kb-bantu-judul');
  document.body.appendChild(dlg);
  function bukaBantuan(jenis = tata) {
    dlg.innerHTML = `<div class="dlg-kepala"><h2 id="kb-bantu-judul">Keyboard aksara Jawa</h2><button type="button" class="tbl" data-kb-tutup aria-label="Tutup">✕</button></div>
<div class="dlg-isi"><div class="seg-tata" role="group" aria-label="Tata letak"><button type="button" data-kb-bantu="baku" aria-pressed="${jenis === 'baku'}">Baku</button><button type="button" data-kb-bantu="fonetis" aria-pressed="${jenis === 'fonetis'}">Fonetis</button></div>${jenis === 'baku' ? bantuBaku() : bantuFonetis()}</div>`;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-kb-tutup]')) { dlg.close(); return; }
    const b = e.target.closest('[data-kb-bantu]'); if (b) bukaBantuan(b.dataset.kbBantu);
  });
  dlg.addEventListener('close', () => kotakAktif()?.focus({ preventScroll: true }));

  tombol.addEventListener('mousedown', e => e.preventDefault());
  tombol.addEventListener('click', () => {
    if (aktif && !papanTampil) { papanTampil = true; tampilkan(); return; }
    setel(!aktif);
    if (aktif) kotakAktif()?.focus({ preventScroll: true });
  });
  addEventListener('resize', aturLetak);
  new MutationObserver(() => { if (aktif && !papan.hidden && sentuh()) sistemDiam(true); }).observe(daftar, { childList: true, subtree: true });

  let awal = false; try { awal = localStorage.getItem(KUNCI) === '1'; } catch (_) {}
  if (awal) setel(true);
})();
