"""Punkt 2 ohne Browser: Rohdatei und Eintrag aus material/ werden mit macOS QuickLook (qlmanage -t) zu PNG gerendert
und in Python (nur Standardbibliothek: zlib, struct, multiprocessing) Pixel fuer Pixel verglichen.
Aufruf: python3 -I pikto_vergleich_bild.py <paket> [<paket> ...]
Schreibt roh/pikto-pruefung/bild-<paket>.json: [[id, abweichend, abweichend_roh, tinte, mittlere_abw, notiz]]
 abweichend = Pixel, deren Farbe (auf Weiss und auf Schwarz gerechnet) um mehr als 40/255 abweicht UND fuer die auch im 3x3-Umfeld
 des anderen Bildes kein passender Pixel liegt (unterdrueckt Kantenrauschen unter 1 Pixel)."""
import sys, os, re, json, struct, zlib, subprocess, shutil
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pikto_vergleich_zahlen as Z

S = 96
W = '/private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/634c49d0-f7bd-4d97-9808-ee6f45ead3a2/scratchpad/bild'
T = 40


def raw_normal(txt):
    txt = re.sub(r'<\?xml.*?\?>', '', txt, flags=re.S)
    txt = re.sub(r'<!DOCTYPE[^\[>]*(\[.*?\])?\s*>', '', txt, flags=re.S)
    txt = re.sub(r'<!--.*?-->', '', txt, flags=re.S)
    txt = re.sub(r'&ns_\w+;', 'urn:x', txt)
    m = re.search(r'<svg\b[^>]*>', txt, re.S)
    tag = m.group(0)
    vb = re.search(r'\sviewBox\s*=\s*"([^"]*)"', tag)
    w = re.search(r'\swidth\s*=\s*"([^"]*)"', tag)
    h = re.search(r'\sheight\s*=\s*"([^"]*)"', tag)
    if vb:
        v = vb.group(1)
    elif w and h:
        v = '0 0 %s %s' % (Z.zahlen(w.group(1))[0], Z.zahlen(h.group(1))[0])
    else:
        return None
    t2 = re.sub(r'\s(width|height|x|y|viewBox)\s*=\s*"[^"]*"', '', tag)
    t2 = t2[:-1].rstrip('/') + ' viewBox="%s"%s>' % (v, '/' if tag.endswith('/>') else '')
    return txt[:m.start()] + t2 + txt[m.end():]


def neu_svg(e, vb0):
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s">%s</svg>' % (e.get('vb', vb0), e['s'])


def png(path):
    b = open(path, 'rb').read()
    i = 8
    idat = b''
    while i < len(b):
        n, t = struct.unpack('>I4s', b[i:i + 8])
        if t == b'IHDR':
            w, h, bd, ct, _, _, il = struct.unpack('>IIBBBBB', b[i + 8:i + 21])
            assert bd == 8 and ct == 6 and il == 0, (bd, ct, il)
        elif t == b'IDAT':
            idat += b[i + 8:i + 8 + n]
        i += 12 + n
    raw = zlib.decompress(idat)
    st = w * 4
    out = bytearray(h * st)
    prev = bytearray(st)
    p = 0
    for y in range(h):
        f = raw[p]
        row = bytearray(raw[p + 1:p + 1 + st])
        p += 1 + st
        if f == 1:
            for x in range(4, st):
                row[x] = (row[x] + row[x - 4]) & 255
        elif f == 2:
            for x in range(st):
                row[x] = (row[x] + prev[x]) & 255
        elif f == 3:
            for x in range(st):
                a = row[x - 4] if x >= 4 else 0
                row[x] = (row[x] + ((a + prev[x]) >> 1)) & 255
        elif f == 4:
            for x in range(st):
                a = row[x - 4] if x >= 4 else 0
                c = prev[x - 4] if x >= 4 else 0
                bb = prev[x]
                pa = abs(bb - c)
                pb = abs(a - c)
                pc = abs(a + bb - 2 * c)
                pr = a if (pa <= pb and pa <= pc) else (bb if pb <= pc else c)
                row[x] = (row[x] + pr) & 255
        out[y * st:(y + 1) * st] = row
        prev = row
    return w, h, bytes(out)


def komp(d, p):
    a = d[4 * p + 3]
    r, g, b = d[4 * p], d[4 * p + 1], d[4 * p + 2]
    # (weiss: c*a/255 + 255-a ; schwarz: c*a/255)  -- RGBA aus QuickLook ist nicht-vormultipliziert
    return (r * a // 255, g * a // 255, b * a // 255, r * a // 255 + 255 - a, g * a // 255 + 255 - a, b * a // 255 + 255 - a)


def vergleiche(args):
    idx, pa, pb = args
    try:
        w, h, A = png(pa)
        w2, h2, B = png(pb)
    except Exception as ex:
        return [idx, -1, -1, -1, -1, 'png: %s' % ex]
    if (w, h) != (w2, h2):
        return [idx, -1, -1, -1, -1, 'Groesse %s gegen %s' % ((w, h), (w2, h2))]
    n = w * h
    if A == B:
        ink = sum(1 for p in range(n) if A[4 * p] + A[4 * p + 1] + A[4 * p + 2] < 700)
        return [idx, 0, 0, ink, 0, '']
    ca = [None] * n
    cb = [None] * n
    ink = 0
    sad = 0
    np_ = 0
    nd = 0
    diffs = []
    for p in range(n):
        if A[4 * p] + A[4 * p + 1] + A[4 * p + 2] < 700 or B[4 * p] + B[4 * p + 1] + B[4 * p + 2] < 700:
            ink += 1
        if A[4 * p:4 * p + 4] == B[4 * p:4 * p + 4]:
            continue
        x = komp(A, p)
        y = komp(B, p)
        m = max(abs(x[k] - y[k]) for k in range(6))
        sad += m
        if m > T:
            np_ += 1
            diffs.append(p)
    for p in diffs:
        px, py = p % w, p // w
        x = komp(A, p)
        y = komp(B, p)
        ok1 = ok2 = False
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                xx, yy = px + dx, py + dy
                if xx < 0 or yy < 0 or xx >= w or yy >= h:
                    continue
                r = yy * w + xx
                yr = komp(B, r)
                xr = komp(A, r)
                if not ok1 and max(abs(x[k] - yr[k]) for k in range(6)) <= T:
                    ok1 = True
                if not ok2 and max(abs(xr[k] - y[k]) for k in range(6)) <= T:
                    ok2 = True
        if not (ok1 and ok2):
            nd += 1
    return [idx, nd, np_, ink, round(sad / n, 3), '']


def rendern(dirp, dateien):
    # qlmanage in Stapeln; Ausgabe <datei>.png
    for i in range(0, len(dateien), 100):
        subprocess.run(['qlmanage', '-t', '-s', str(S), '-o', dirp] + dateien[i:i + 100], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=900)


def rendern_job(a):
    return rendern(*a)


def lauf(pak):
    karte = Z.rohkarte(pak)
    mat = Z.lade_material(pak)
    vb0 = [v for v in json.load(open(Z.P + '/material-bau/verzeichnis/piktogramme.json', encoding='utf-8')) if v['id'] == pak][0]['vb']
    base = '%s/%s' % (W, pak)
    shutil.rmtree(base, ignore_errors=True)
    for s in 'rn':
        os.makedirs('%s/%s' % (base, s))
    ids = []
    notiz = {}
    for i, (e, _) in enumerate(mat):
        ids.append(e['id'])
        t = raw_normal(open(karte[e['id']], encoding='utf-8').read())
        if t is None:
            notiz[i] = 'roh ohne viewBox'
            t = '<svg xmlns="http://www.w3.org/2000/svg"/>'
        open('%s/r/%d.svg' % (base, i), 'w', encoding='utf-8').write(t)
        open('%s/n/%d.svg' % (base, i), 'w', encoding='utf-8').write(neu_svg(e, vb0))
    jobs = []
    for s in 'rn':
        fl = ['%s/%s/%d.svg' % (base, s, i) for i in range(len(ids))]
        for k in range(0, len(fl), 400):
            jobs.append(('%s/%s' % (base, s), fl[k:k + 400]))
    with Pool(6) as pool:
        pool.map(rendern_job, jobs)
        todo = []
        fehl = []
        for i in range(len(ids)):
            pa, pb = '%s/r/%d.svg.png' % (base, i), '%s/n/%d.svg.png' % (base, i)
            if os.path.exists(pa) and os.path.exists(pb):
                todo.append((i, pa, pb))
            else:
                fehl.append(i)
        res = pool.map(vergleiche, todo, chunksize=20)
    out = []
    for r in res:
        out.append([ids[r[0]]] + r[1:5] + [r[5] or notiz.get(r[0], '')])
    for i in fehl:
        out.append([ids[i], -1, -1, -1, -1, 'nicht gerendert'])
    json.dump(out, open(Z.OUT + '/bild-%s.json' % pak, 'w', encoding='utf-8'), ensure_ascii=False)
    print(pak, 'verglichen', len(res), 'nicht gerendert', len(fehl))


if __name__ == '__main__':
    for p in sys.argv[1:]:
        lauf(p)
