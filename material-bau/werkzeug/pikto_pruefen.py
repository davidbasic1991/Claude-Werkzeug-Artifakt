"""Pruefskript: laedt alle erzeugten JSON der Piktogramm- und Emoji-Pakete, zaehlt, sucht verbotene Reste,
prueft Verweise (id), Index und Grenzen, schreibt je Paket 10 zufaellige Eintraege als SVG nach roh/<paket>/stichprobe/.
Aufruf: python3 -I pikto_pruefen.py"""
import sys, os, json, re, random, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pikto_lib as L

P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
M = P + '/material'
R = P + '/material-bau/roh'
verz = json.load(open(P + '/material-bau/verzeichnis/piktogramme.json', encoding='utf-8'))
random.seed(20261128)
gesamt = 0
dateien = 0
probleme = 0
print('%-10s %6s %5s %10s  %s' % ('Paket', 'Anzahl', 'Teile', 'Bytes', 'Teile (Bytes)'))
for v in verz:
    pak = v['id']
    alle = []
    gb = 0
    teilgr = []
    for t in v['teile']:
        p = P + '/' + t['datei']
        b = os.path.getsize(p)
        gb += b
        dateien += 1
        teilgr.append(b)
        if b > 3 * 1024 * 1024:
            print('FEHLER: Teil zu gross', p, b)
            probleme += 1
        d = json.load(open(p, encoding='utf-8'))
        assert d['v'] == 1 and d['paket'] == pak
        if len(d['eintraege']) != t['anzahl']:
            print('FEHLER: Anzahl im Teil', p)
            probleme += 1
        for e in d['eintraege']:
            e['_t'] = t['datei']
        alle += d['eintraege']
    ip = P + '/' + v['index']
    ib = os.path.getsize(ip)
    gb += ib
    dateien += 1
    idx = json.load(open(ip, encoding='utf-8'))
    # Index gegen Teile
    byid = {e['id']: e for e in alle}
    if len(byid) != len(alle):
        print('FEHLER: doppelte id in', pak)
        probleme += 1
    if len(idx['eintraege']) != len(alle) or len(alle) != v['anzahl']:
        print('FEHLER: Anzahl Index/Verzeichnis', pak, len(idx['eintraege']), len(alle), v['anzahl'])
        probleme += 1
    for i, n, w, k, tn in idx['eintraege']:
        e = byid.get(i)
        if not e or e['n'] != n or e['w'] != w or e['k'] != k or idx['teile'][tn] != e['_t']:
            print('FEHLER: Index passt nicht', pak, i)
            probleme += 1
            break
    # Inhalt pruefen
    verboten = collections.Counter()
    ids_doppelt = 0
    ref_kaputt = 0
    leer = 0
    alle_ids = collections.Counter()
    for e in alle:
        s = e['s']
        if not s.strip():
            leer += 1
        for f in L.verbotenes(s):
            verboten[f] += 1
        ids = re.findall(r'\sid="([^"]+)"', s)
        for i in ids:
            alle_ids[i] += 1
        refs = set(re.findall(r'url\(#([^)]+)\)', s)) | set(re.findall(r'href="#([^"]+)"', s))
        if not refs <= set(ids):
            ref_kaputt += 1
        for kk in ('id', 'n', 'w', 'k', 's'):
            if kk not in e or not isinstance(e[kk], str):
                print('FEHLER: Feld fehlt', pak, e.get('id'), kk)
                probleme += 1
                break
    ids_doppelt = sum(1 for c in alle_ids.values() if c > 1)
    print('%-10s %6d %5d %10d  %s  Index %d' % (pak, len(alle), len(v['teile']), gb, teilgr, ib))
    print('   verbotene Reste: %s | leere s: %d | kaputte Verweise: %d | doppelte svg-ids im Paket: %d | Kategorien: %d' % (
        dict(verboten) or 'keine', leer, ref_kaputt, ids_doppelt, len(set(e['k'] for e in alle))))
    if verboten or leer or ref_kaputt or ids_doppelt:
        probleme += 1
    gesamt += gb
    # Stichprobe
    sd = R + '/%s/stichprobe' % pak
    os.makedirs(sd, exist_ok=True)
    for f in os.listdir(sd):
        os.remove(os.path.join(sd, f))
    for e in random.sample(alle, 10):
        vb = e.get('vb', v['vb'])
        svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s"%s>%s</svg>' % (vb, (' ' + v['wurzel']) if v['wurzel'] else '', e['s'])
        fn = re.sub(r'[^\w.-]+', '_', e['id'])[:60]
        open(os.path.join(sd, fn + '.svg'), 'w', encoding='utf-8').write(svg)
print('Dateien gesamt (Teile + Index):', dateien, '| Bytes gesamt: %d (%.2f MB)' % (gesamt, gesamt / 1048576.0))
print('Lizenzdateien:', [(v['lizenzDatei'], os.path.exists(P + '/' + v['lizenzDatei'])) for v in verz])
print('PROBLEME:', probleme)
