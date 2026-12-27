# Membuat dokumen/ketik.js dari _alat/ketik-sumber.js + aturan Keyman di _alat/sumber/keyman/:
#   jawa.kmn (Nulisa Aksara Jawa, Benny Lin, MIT)  -> aturan Fonetis
#   basic_kbdjav.kmn (Javanese Basic, SIL, MIT)    -> tabel tombol Baku
# Pakai: python3 _alat/buat-ketik.py   (lalu python3 _alat/versi.py bila ada)
import json, os, re, sys

AKAR = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SUMBER = os.path.join(AKAR, '_alat', 'sumber', 'keyman')


def kmn_ke_aturan(path):
    """Kompiler kecil .kmn (subset): store, any(), index(), outs(), context, context(n), nul, beep, $Nama, U+XXXX, teks, [VK]"""
    src = open(path, encoding='utf-8-sig').read()

    def buang_komentar(line):
        q = None
        for i, ch in enumerate(line):
            if q:
                if ch == q: q = None
                continue
            if ch in '\'"': q = ch; continue
            if ch == 'c' and (i == 0 or line[i-1].isspace()) and (i + 1 == len(line) or line[i+1].isspace()):
                return line[:i]
        return line

    lines, buf = [], ''
    for raw in src.split('\n'):
        l = buang_komentar(raw).rstrip()
        if l.endswith('\\'):
            buf += l[:-1] + ' '; continue
        buf += l
        if buf.strip(): lines.append(buf.strip())
        buf = ''

    TOK = re.compile(r"""\s*(?:'([^']*)'|"([^"]*)"|U\+([0-9A-Fa-f]{4,6})|\$(\w+)|(any|index|outs|context|notany)\(([^)]*)\)|(context|nul|beep|use|begin|group)\b|(\[[^\]]*\])|(\+|>)|(\S+))""")

    def tokens(s):
        out = []
        for m in TOK.finditer(s):
            if m.group(1) is not None: out.append(('str', m.group(1)))
            elif m.group(2) is not None: out.append(('str', m.group(2)))
            elif m.group(3): out.append(('str', chr(int(m.group(3), 16))))
            elif m.group(4): out.append(('ref', m.group(4)))
            elif m.group(5): out.append((m.group(5), m.group(6).strip()))
            elif m.group(7): out.append((m.group(7), None))
            elif m.group(8): out.append(('vk', m.group(8)[1:-1].strip()))
            elif m.group(9): out.append((m.group(9), None))
            elif m.group(10): out.append(('lain', m.group(10)))
        return out

    stores = {}
    rules = []
    for l in lines:
        m = re.match(r'store\((&?\w+)\)\s*(.*)$', l)
        if m:
            name, isi = m.group(1), m.group(2)
            if name.startswith('&'): continue
            chars = []
            for t, v in tokens(isi):
                if t == 'str': chars += list(v)
                elif t == 'ref': chars += stores[v]
                elif t == 'outs': chars += stores[v]
                else: raise ValueError(f'store tak dikenal: {l} -> {t}')
            stores[name] = chars
            continue
        if '>' not in l or l.startswith(('begin', 'group')): continue
        toks = tokens(l)
        if ('+', None) not in toks: continue
        ip, io = toks.index(('+', None)), toks.index(('>', None))
        ctx, key, out = toks[:ip], toks[ip+1:io], toks[io+1:]
        def ctx_items(ts):
            r = []
            for t, v in ts:
                if t == 'str': r += [{'c': ch} for ch in v]
                elif t == 'ref':
                    assert len(stores[v]) == 1, v; r.append({'c': stores[v][0]})
                elif t == 'any': r.append({'any': v})
                elif t == 'nul': pass
                else: raise ValueError(f'konteks tak dikenal: {l} -> {t}')
            return r
        c = ctx_items(ctx)
        assert len(key) == 1, l
        t, v = key[0]
        if t == 'str': k = {'c': v}
        elif t == 'any': k = {'any': v}
        elif t == 'vk': k = {'vk': v}
        else: raise ValueError(f'kunci tak dikenal: {l}')
        o = []
        for t, v in out:
            if t == 'str': o.append(v)
            elif t == 'ref': o.append(''.join(stores[v]))
            elif t == 'index':
                s, n = [x.strip() for x in v.split(',')]; o.append({'index': s, 'n': int(n)})
            elif t == 'context' and v is None: o.append({'ctx': 0})
            elif t == 'context': o.append({'ctx': int(v)})
            elif t == 'nul': pass
            elif t == 'beep': o.append({'beep': 1})
            else: raise ValueError(f'keluaran tak dikenal: {l} -> {t}')
        rules.append({'c': c, 'k': k, 'o': o})

    dipakai = set()
    for r in rules:
        for x in r['c'] + [r['k']]:
            if 'any' in x: dipakai.add(x['any'])
        for x in r['o']:
            if isinstance(x, dict) and 'index' in x: dipakai.add(x['index'])
    return {'s': {k: ''.join(stores[k]) for k in sorted(dipakai)}, 'r': rules}


def tabel_baku(path):
    VK = {'K_COLON': 'Semicolon', 'K_EQUAL': 'Equal', 'K_COMMA': 'Comma', 'K_HYPHEN': 'Minus', 'K_PERIOD': 'Period', 'K_SLASH': 'Slash',
          'K_BKQUOTE': 'Backquote', 'K_LBRKT': 'BracketLeft', 'K_RBRKT': 'BracketRight', 'K_BKSLASH': 'Backslash', 'K_QUOTE': 'Quote', 'K_SPACE': 'Space'}
    t = {}
    for l in open(path, encoding='utf-8-sig'):
        m = re.match(r"\+ \[((?:SHIFT |RALT )*)(K_\w+)\] > (.*)$", l.strip())
        if not m: continue
        mods, k, out = m.groups()
        code = VK.get(k) or ('Key' + k[2:] if len(k) == 3 and k[2].isalpha() else 'Digit' + k[2:])
        s = ''.join(chr(int(x, 16)) for x in re.findall(r'U\+([0-9a-fA-F]+)', out)) if out != 'nul' else ''
        i = (2 if 'RALT' in mods else 0) + (1 if 'SHIFT' in mods else 0)
        t.setdefault(code, [None] * 4)[i] = s
    t.pop('Space', None)
    return t


if __name__ == '__main__':
    j = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    aturan = kmn_ke_aturan(os.path.join(SUMBER, 'jawa.kmn'))
    baku = tabel_baku(os.path.join(SUMBER, 'basic_kbdjav.kmn'))
    s = open(os.path.join(AKAR, '_alat', 'ketik-sumber.js'), encoding='utf-8').read()
    s = s.replace('/*NULISA*/null', j(aturan)).replace('/*BAKU*/null', j(baku))
    open(os.path.join(AKAR, 'dokumen', 'ketik.js'), 'w', encoding='utf-8').write(s)
    print(len(aturan['r']), 'aturan Nulisa,', len(baku), 'tombol Baku')
