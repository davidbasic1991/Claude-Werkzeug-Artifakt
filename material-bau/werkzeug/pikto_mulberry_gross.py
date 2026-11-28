"""Punkt 4: leiden feine Linien durch die Rundung von Mulberry auf ganze Einheiten?
 1. Kandidaten: die 300 Eintraege ohne Text mit der groessten Abweichung im 96-px-Vergleich (bild-mulberry.json)
 2. Diese Kandidaten roh und aus material/ in 1000 px rendern (QuickLook), Abweichung messen (Pixel mit Differenz > 60, 3x3-tolerant)
 3. Die 20 mit der groessten Abweichung -> HTML mit grossen Paaren (volle Seitenbreite) + PNG-Bogen mit 400-px-Ausschnitt der staerksten Abweichung
Aufruf: python3 -I pikto_mulberry_gross.py"""
import sys, os, re, json, shutil, subprocess
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pikto_vergleich_zahlen as Z
import pikto_vergleich_bild as V
import pikto_kontaktbogen as K

G = 1000
BASE = V.W + '/gross'
T = 60


def rend(a):
    d, fl = a
    subprocess.run(['qlmanage', '-t', '-s', str(G), '-o', d] + fl, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=900)


def mass(args):
    i, pa, pb = args
    w, h, A = V.png(pa)
    w2, h2, B = V.png(pb)
    n = w * h
    if A == B:
        return [i, 0, 0, 0, 0]
    blk = {}
    cnt = 0
    ink = 0
    for p in range(n):
        a = A[4 * p:4 * p + 3]
        b = B[4 * p:4 * p + 3]
        if sum(a) < 700 or sum(b) < 700:
            ink += 1
        if a == b:
            continue
        m = max(abs(a[0] - b[0]), abs(a[1] - b[1]), abs(a[2] - b[2]))
        if m <= T:
            continue
        x, y = p % w, p // w
        # 3x3-tolerant
        ok = False
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                xx, yy = x + dx, y + dy
                if 0 <= xx < w and 0 <= yy < h:
                    q = 4 * (yy * w + xx)
                    if max(abs(a[0] - B[q]), abs(a[1] - B[q + 1]), abs(a[2] - B[q + 2])) <= T:
                        ok = True
        if ok:
            continue
        cnt += 1
        k = (x // 20, y // 20)
        blk[k] = blk.get(k, 0) + 1
    bx, by = max(blk, key=blk.get) if blk else (w // 40, h // 40)
    return [i, cnt, ink, bx * 20 + 10, by * 20 + 10]


def lauf():
    mat = Z.lade_material('mulberry')
    ent = {e['id']: e for e, _ in mat}
    pos = {e['id']: i for i, (e, _) in enumerate(mat)}
    karte = Z.rohkarte('mulberry')
    vb0 = '0 0 850.394 850.394'
    res = json.load(open(Z.OUT + '/bild-mulberry.json'))
    kand = [r for r in res if '<text' not in ent[r[0]]['s']]
    kand.sort(key=lambda r: -r[1] / max(r[3], 1))
    kand = [r[0] for r in kand[:300]]
    shutil.rmtree(BASE, ignore_errors=True)
    os.makedirs(BASE + '/r')
    os.makedirs(BASE + '/n')
    for j, i in enumerate(kand):
        t = V.raw_normal(open(karte[i], encoding='utf-8').read())
        open('%s/r/%d.svg' % (BASE, j), 'w', encoding='utf-8').write(t)
        open('%s/n/%d.svg' % (BASE, j), 'w', encoding='utf-8').write(V.neu_svg(ent[i], vb0))
    jobs = []
    for s in 'rn':
        fl = ['%s/%s/%d.svg' % (BASE, s, j) for j in range(len(kand))]
        for k in range(0, len(fl), 25):
            jobs.append(('%s/%s' % (BASE, s), fl[k:k + 25]))
    with Pool(6) as pool:
        pool.map(rend, jobs)
        erg = pool.map(mass, [(j, '%s/r/%d.svg.png' % (BASE, j), '%s/n/%d.svg.png' % (BASE, j)) for j in range(len(kand))], chunksize=2)
    erg = [[kand[r[0]]] + r for r in erg]
    erg.sort(key=lambda r: -r[2])
    json.dump(erg, open(Z.OUT + '/gross-mulberry-kandidaten.json', 'w'))
    top = erg[:20]
    # PNG-Boegen mit Ausschnitt
    C = 200   # Halbbreite des Ausschnitts
    sheets = []
    for sh in range(4):
        grp = top[sh * 5:(sh + 1) * 5]
        W_ = 2 * 2 * C + 12
        H_ = len(grp) * (2 * C + 8)
        img = bytearray(b'\xc8\xc8\xc8' * (W_ * H_))
        for r_i, (i, j, cnt, ink, cx, cy) in enumerate(grp):
            for pj, s in enumerate('rn'):
                w, h, d = V.png('%s/%s/%d.svg.png' % (BASE, s, j))
                x0 = min(max(cx - C, 0), w - 2 * C)
                y0 = min(max(cy - C, 0), h - 2 * C)
                for y in range(2 * C):
                    for x in range(2 * C):
                        p = ((y0 + y) * w + x0 + x) * 4
                        q = ((r_i * (2 * C + 8) + y) * W_ + pj * (2 * C + 12) + x) * 3
                        img[q:q + 3] = d[p:p + 3]
        K.schreibe_png('%s/gross-mulberry-%d.png' % (Z.OUT, sh + 1), W_, H_, img)
    with open(Z.OUT + '/gross-mulberry.txt', 'w', encoding='utf-8') as f:
        for k, (i, j, cnt, ink, cx, cy) in enumerate(top):
            f.write('Bogen %d Zeile %d: %s  abweichend (1000 px) %d px, Tinte %d, %.2f %% der Tinte; Ausschnitt um (%d,%d)\n' % (k // 5 + 1, k % 5 + 1, i, cnt, ink, cnt / max(ink, 1) * 100, cx, cy))
    # HTML in voller Breite
    h = ['<!doctype html><meta charset="utf-8"><title>Mulberry: Rundung auf ganze Einheiten, gross</title><style>body{font:14px system-ui;margin:0 12px}.p{display:flex;gap:8px;margin:0 0 28px}.p>div{flex:1}'
         'svg{width:100%;height:auto;border:1px solid #ccc;background:#fff;display:block}h4{margin:14px 0 4px}</style>'
         '<h3>Mulberry (ganze Einheiten): 20 Beispiele, gross. Links Rohdatei, rechts Eintrag in material/. Auswahl: unter den 300 textfreien Symbolen mit der groessten Abweichung im 96-px-Vergleich die 20 mit der groessten Abweichung bei 1000 px.</h3>']
    for (i, j, cnt, ink, cx, cy) in top:
        raw = open(karte[i], encoding='utf-8').read()
        raw = re.sub(r'<\?xml.*?\?>|<!DOCTYPE[^\[>]*(\[.*?\])?\s*>|<!--.*?-->', '', raw, flags=re.S)
        raw = re.sub(r'&ns_\w+;', 'urn:x', raw)
        raw = re.sub(r'<svg\b([^>]*)>', lambda m: '<svg' + re.sub(r'\s(width|height|x|y)="[^"]*"', '', m.group(1)) + '>', raw, count=1)
        e = ent[i]
        neu = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s">%s</svg>' % (e.get('vb', vb0), e['s'])
        h.append('<h4>%s (%s) - %d px abweichend bei 1000 px</h4><div class="p"><div>%s</div><div>%s</div></div>' % (i, e['n'], cnt, raw, neu))
    open(Z.OUT + '/gross-mulberry.html', 'w', encoding='utf-8').write('\n'.join(h))
    print([(r[0], r[2], round(r[2] / max(r[3], 1) * 100, 2)) for r in top])
    print('Kandidaten gesamt', len(erg), 'Median % der Tinte', sorted(round(r[2] / max(r[3], 1) * 100, 2) for r in erg)[len(erg) // 2])


if __name__ == '__main__':
    lauf()
