"""Kontaktboegen: die 60 groessten Abweichungen je Paket (nach roh/pikto-pruefung/bild-<paket>.json) als
 (a) PNG-Montage (Rohdatei links, Eintrag rechts, je 96 px; Reihenfolge zeilenweise = Liste in kontakt-<paket>.txt), erzeugt aus den QuickLook-PNG
 (b) HTML-Bogen mit Inline-SVG (Roh links, neu rechts, Beschriftung) zum Ansehen im Browser.
Aufruf: python3 -I pikto_kontaktbogen.py <paket> [id ...]   (ids: zusaetzliche Eintraege, z. B. die unklaren OpenMoji)"""
import sys, os, re, json, struct, zlib, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pikto_vergleich_zahlen as Z
import pikto_vergleich_bild as V

S = 96
W = V.W


def schreibe_png(pfad, w, h, rgb):
    raw = b''.join(b'\0' + bytes(rgb[y * w * 3:(y + 1) * w * 3]) for y in range(h))
    def ch(t, d):
        c = struct.pack('>I', len(d)) + t + d
        return c + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    open(pfad, 'wb').write(b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw, 6)) + ch(b'IEND', b''))


def lauf(pak, extra, n=60, spalten=6):
    res = json.load(open(Z.OUT + '/bild-%s.json' % pak))
    mat = Z.lade_material(pak)
    pos = {e['id']: i for i, (e, _) in enumerate(mat)}
    ent = {e['id']: e for e, _ in mat}
    karte = Z.rohkarte(pak)
    vb0 = [v for v in json.load(open(Z.P + '/material-bau/verzeichnis/piktogramme.json', encoding='utf-8')) if v['id'] == pak][0]['vb']
    rang = sorted((r for r in res if r[1] >= 0), key=lambda r: -r[1])
    ids = [r[0] for r in rang[:n]]
    for x in extra:
        if x not in ids:
            ids.append(x)
    info = {r[0]: r for r in res}
    # PNG-Montage
    base = '%s/%s' % (W, pak)
    zeilen = (len(ids) + spalten - 1) // spalten
    bw, bh = spalten * (2 * S + 8), zeilen * (S + 8)
    img = bytearray(b'\xc8\xc8\xc8' * (bw * bh))
    for k, i in enumerate(ids):
        zx, zy = (k % spalten) * (2 * S + 8), (k // spalten) * (S + 8)
        for j, s in enumerate('rn'):
            w, h, d = V.png('%s/%s/%d.svg.png' % (base, s, pos[i]))
            for y in range(h):
                for x in range(w):
                    p = (y * w + x) * 4
                    q = ((zy + y) * bw + zx + j * S + x) * 3
                    img[q:q + 3] = d[p:p + 3]
    schreibe_png('%s/kontakt-%s.png' % (Z.OUT, pak), bw, bh, img)
    with open('%s/kontakt-%s.txt' % (Z.OUT, pak), 'w', encoding='utf-8') as f:
        for k, i in enumerate(ids):
            r = info[i]
            f.write('%2d Zeile %d Spalte %d  %s  abweichend %d px (%.2f %% aller Pixel, %.1f %% der Tinte)\n' % (k + 1, k // spalten + 1, k % spalten + 1, i, r[1], r[1] / (S * S) * 100, r[1] / max(r[3], 1) * 100))
    # HTML
    h = ['<!doctype html><meta charset="utf-8"><title>Kontaktbogen %s</title><style>body{font:12px system-ui;margin:12px}.z{display:inline-block;border:1px solid #bbb;margin:4px;padding:4px;width:300px;vertical-align:top}'
         '.z svg{width:140px;height:140px;border:1px solid #ddd;background:#fff}.r{display:flex;gap:6px}.c{font-size:10px;color:#555;text-align:center}</style>'
         '<h3>%s: die %d groessten Abweichungen (Rohdatei links, Eintrag in material/ rechts) und gezielte Einzelfaelle; Rang nach Pixelabweichung im QuickLook-Vergleich (96 px)</h3>' % (pak, pak, n)]
    for i in ids:
        raw = open(karte[i], encoding='utf-8').read()
        raw = re.sub(r'<\?xml.*?\?>|<!DOCTYPE[^\[>]*(\[.*?\])?\s*>|<!--.*?-->', '', raw, flags=re.S)
        raw = re.sub(r'&ns_\w+;', 'urn:x', raw)
        raw = re.sub(r'<svg\b([^>]*)>', lambda m: '<svg' + re.sub(r'\s(width|height|x|y)="[^"]*"', '', m.group(1)) + '>', raw, count=1)
        e = ent[i]
        neu = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s">%s</svg>' % (e.get('vb', vb0), e['s'])
        r = info[i]
        h.append('<div class="z"><b>%s</b> (%d px, %.1f %% Tinte)<div class="r"><div>%s<div class="c">roh</div></div><div>%s<div class="c">material/</div></div></div></div>' % (html.escape(i), r[1], r[1] / max(r[3], 1) * 100, raw, neu))
    open('%s/kontaktbogen-%s.html' % (Z.OUT, pak), 'w', encoding='utf-8').write('\n'.join(h))
    return ids


if __name__ == '__main__':
    ids = lauf(sys.argv[1], sys.argv[2:])
    print(len(ids))
