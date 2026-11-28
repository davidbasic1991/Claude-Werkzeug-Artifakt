"""Zaehlt Boegen, die im Eintrag Start = Ende haben (entartet, wird nicht gezeichnet), in der Rohdatei aber nicht (naheliegend: Vollkreis aus fast geschlossenem Bogen).
Aufruf: python3 -I pikto_bogen_entartet.py <paket>..."""
import sys, os, re, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pikto_vergleich_zahlen as Z

def entartet(d):
    seg = Z.lies_pfad(d)
    cx = cy = sx = sy = 0.0
    res = []
    for k, (c, v) in enumerate(seg):
        if c == 'M':
            nx, ny = v; sx, sy = nx, ny
        elif c in 'LT':
            nx, ny = v
        elif c == 'H':
            nx, ny = v[0], cy
        elif c == 'V':
            nx, ny = cx, v[0]
        elif c == 'Z':
            nx, ny = sx, sy
        else:
            nx, ny = v[-2], v[-1]
        if c == 'A':
            res.append((k, abs(nx - cx) < 1e-9 and abs(ny - cy) < 1e-9 and v[3] == 1 and max(v[0], v[1]) >= 0.5, (round(nx - cx, 5), round(ny - cy, 5)), v[3]))
        cx, cy = nx, ny
    return res

if __name__ == '__main__':
    for pak in sys.argv[1:]:
        karte = Z.rohkarte(pak)
        liste = []
        for e, _ in Z.lade_material(pak):
            raw = open(karte[e['id']], encoding='utf-8').read()
            ra = [m for m in re.findall(r'\sd="([^"]*)"', raw)]
            ne = [m for m in re.findall(r'\sd="([^"]*)"', e['s'])]
            # Roh: Pfade, die mit Bogen entartet waeren? Zaehle je Eintrag Bogen entartet im Eintrag, die im Roh (gleiche Stelle) nicht entartet sind
            try:
                A = [x for d in ra for x in entartet(d)]
                B = [x for d in ne for x in entartet(d)]
            except ValueError:
                continue
            ea = sum(1 for x in A if x[1])
            eb = sum(1 for x in B if x[1])
            if eb > ea:
                liste.append((e['id'], ea, eb))
        print(pak, 'Eintraege mit neu entarteten Boegen:', len(liste), liste[:12])
        json.dump(liste, open(Z.OUT + '/bogen-entartet-%s.json' % pak, 'w'))
