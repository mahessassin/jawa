# Menggambar keris (bilah ber-luk 7) dan ukiran nama di hulu, untuk hero halaman /jawa.
# Pemakaian: python3 _alat/keris.py > keris.svg.part   (lalu ditempel ke index.html)
# Ukiran: T=$(node -e "process.stdout.write(require('./transliterasi.js').alihAksara('Mahésa Muhammad Élba'))")
#         hb-view --output-format=svg --font-size=100 --margin=0 ~/Library/Fonts/NotoSansJavanese-Medium.ttf "$T" -o DIR/nama.svg
import math, re, sys
CX, UJUNG, PANGKAL, LURUS = 262, 40, 560, 468
def tengah(y):
    if y >= LURUS: return CX
    t = (LURUS - y) / (LURUS - UJUNG)
    amp = 15 * (1 - .55 * t)
    return CX + amp * math.sin(t * 7 * math.pi)        # 7 luk = 7 lengkung
def lebar(y):
    if y >= LURUS: return 46 + (y - LURUS) / (PANGKAL - LURUS) * 6
    t = (y - UJUNG) / (LURUS - UJUNG)
    return 46 * t ** .5
ys = [UJUNG + i * 6 for i in range(int((PANGKAL - UJUNG) / 6) + 1)]
kiri = [(tengah(y) - lebar(y), y) for y in ys]
kanan = [(tengah(y) + lebar(y), y) for y in ys]
def mulus(pts):
    # Catmull-Rom → Bézier kubik
    d = []
    for i in range(len(pts) - 1):
        p0 = pts[max(i - 1, 0)]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[min(i + 2, len(pts) - 1)]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d.append(f'C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}')
    return ' '.join(d)
ujung = (tengah(UJUNG), UJUNG)
bilah = f'M{ujung[0]:.1f},{ujung[1]:.1f} ' + mulus([ujung] + kanan[1:]) + f' L{kiri[-1][0]:.1f},{kiri[-1][1]:.1f} ' + mulus(list(reversed(kiri[1:])) + [ujung]) + ' Z'
ada = [(tengah(y), y) for y in ys if 92 <= y <= 540]
ada_ada = f'M{ada[0][0]:.1f},{ada[0][1]:.1f} ' + mulus(ada)
print(f'<path id="bilah" d="{bilah}"/>')
print(f'<path id="ada-ada" d="{ada_ada}"/>')
# Ukiran nama
if len(sys.argv) > 1:
    svg = open(sys.argv[1]).read()
    defs = {m.group(1): m.group(2) or '' for m in re.finditer(r'<g id="(glyph-[\d-]+)">\s*(?:<path d="([^"]*)"/>)?', svg)}
    uses = [(m.group(1), float(m.group(2)), float(m.group(3))) for m in re.finditer(r'<use xlink:href="#(glyph-[\d-]+)" x="([-\d.]+)" y="([-\d.]+)"/>', svg)]
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', svg).group(1).split()]
    w, h = vb[2], vb[3]
    panjang = 168                                   # panjang ukiran di hulu (satuan viewBox keris)
    k = panjang / w
    cx, cy = 270, 700                                # titik tengah ukiran di hulu
    isi = ''.join(f'<path transform="translate({x:.1f} {y:.1f})" d="{defs[g]}"/>' for g, x, y in uses if defs.get(g))
    print(f'<g class="ukiran" transform="translate({cx} {cy}) rotate(-90) scale({k:.4f}) translate({-w/2:.1f} {-h/2:.1f})">{isi}</g>')
