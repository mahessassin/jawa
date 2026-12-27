# Penanda versi untuk berkas bersama (transliterasi.js, belajar.js, belajar.css, fitur.js, ketik.js) dan font di fonts/:
# alamatnya diberi ?v=<sidik isi> agar browser tidak memakai salinan lama dari cache setelah berkas diperbarui.
# VERSI di dokumen/sw.js juga diganti dengan sidik font + mesin, agar salinan offline Dokumen ikut diperbarui.
import os, re, glob, hashlib

AKAR = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
BERKAS = ['transliterasi.js', 'belajar/belajar.js', 'belajar/belajar.css', 'dokumen/fitur.js', 'dokumen/ketik.js']


def sidik(rel):
    p = os.path.join(AKAR, rel)
    return hashlib.sha1(open(p, 'rb').read()).hexdigest()[:8] if os.path.exists(p) else None


FONT_RE = r'''(["'(])((?:\.\./)*fonts/([\w.-]+\.woff2))(\?v=[\w.]+)?(?=["')])'''


def pasang():
    font = {os.path.basename(p): sidik(os.path.relpath(p, AKAR)) for p in sorted(glob.glob(os.path.join(AKAR, 'fonts', '*.woff2')))}
    ganti_font = lambda m: f'{m.group(1)}{m.group(2)}?v={font[m.group(3)]}' if font.get(m.group(3)) else m.group(0)
    # CSS lebih dulu (mis. belajar.css memuat font), karena sidik CSS dipakai di HTML
    for c in glob.glob(os.path.join(AKAR, '**', '*.css'), recursive=True):
        if '/_alat/' in c:
            continue
        s = open(c, encoding='utf-8').read()
        baru = re.sub(FONT_RE, ganti_font, s)
        if baru != s:
            open(c, 'w', encoding='utf-8').write(baru)
    v = {os.path.basename(b): sidik(b) for b in BERKAS}
    for h in glob.glob(os.path.join(AKAR, '**', '*.html'), recursive=True):
        if '/_alat/' in h:
            continue
        s = open(h, encoding='utf-8').read()
        baru = re.sub(r'((?:src|href)="[^"?]*?(transliterasi\.js|belajar\.js|belajar\.css|fitur\.js|ketik\.js))(\?v=[\w.]+)?"',
                      lambda m: f'{m.group(1)}?v={v[m.group(2)]}"' if v.get(m.group(2)) else m.group(0), s)
        # font milik repo ini saja (fonts/... atau ../fonts/...), bukan font dari folder aksara lain
        baru = re.sub(FONT_RE, ganti_font, baru)
        if baru != s:
            open(h, 'w', encoding='utf-8').write(baru)
    sw = os.path.join(AKAR, 'dokumen', 'sw.js')
    if os.path.exists(sw):
        isi = ''.join(font.values()) + ''.join(x or '' for x in v.values())
        tanda = hashlib.sha1(isi.encode()).hexdigest()[:8]
        s = open(sw, encoding='utf-8').read()
        baru = re.sub(r"const VERSI = '[^']*'", f"const VERSI = '{tanda}'", s)
        if baru != s:
            open(sw, 'w', encoding='utf-8').write(baru)


if __name__ == '__main__':
    pasang()
