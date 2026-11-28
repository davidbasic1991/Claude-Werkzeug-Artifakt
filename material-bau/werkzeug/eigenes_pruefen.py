#!/usr/bin/env python3
"""Prüft die Pakete eigene-fotos, eigene-illustrationen, eigene-icons, eigene-logo.
Aufruf: python3 -I eigenes_pruefen.py   (Exit 0 = alles in Ordnung)
"""
import base64, collections, hashlib, json, os, re, subprocess, sys, tempfile

P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
Q = '/Users/davidbasic/Desktop/BFS/lernende-app/inhalte'
fehler = []


def f(msg):
    fehler.append(msg)
    print('FEHLER:', msg)


def masse(p):
    o = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', p], capture_output=True, text=True).stdout
    return int(re.search(r'pixelWidth: (\d+)', o).group(1)), int(re.search(r'pixelHeight: (\d+)', o).group(1))


def sha(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()


verz = json.load(open(P + '/material-bau/verzeichnis/eigenes.json', encoding='utf-8'))
print('Verzeichniseinträge:', [v['id'] for v in verz])
pakete = {}
dateigr = {}
for v in verz:
    ein = []
    summe = 0
    for i, t in enumerate(v['teile']):
        pf = P + '/' + t['datei']
        if not os.path.exists(pf):
            f('Teil fehlt ' + t['datei']); continue
        gr = os.path.getsize(pf)
        dateigr[t['datei']] = gr
        if gr > 3 * 1000 * 1000:
            f('Teil über 3 MB ' + t['datei'])
        d = json.load(open(pf, encoding='utf-8'))
        if d['paket'] != v['id']: f('paket stimmt nicht ' + t['datei'])
        if len(d['eintraege']) != t['anzahl']: f('Anzahl im Teil stimmt nicht ' + t['datei'])
        for e in d['eintraege']:
            e['_teil'] = i
        ein += d['eintraege']
        summe += gr
    if len(ein) != v['anzahl']: f('Anzahl Verzeichnis %s: %d statt %d' % (v['id'], len(ein), v['anzahl']))
    ids = collections.Counter(e['id'] for e in ein)
    dup = [k for k, c in ids.items() if c > 1]
    if dup: f('doppelte id in %s: %s' % (v['id'], dup))
    for e in ein:
        for k in ('id', 'n', 'w', 'k'):
            if not e.get(k): f('%s: %s ohne %s' % (v['id'], e.get('id'), k))
    pakete[v['id']] = ein
    gesamt_mb = summe / 1e6
    print('%-22s %4d Einträge, %d Teil(e), %.2f MB Daten, Index: %s' % (v['id'], len(ein), len(v['teile']), gesamt_mb, v['index']))
    if v['index']:
        ix = json.load(open(P + '/' + v['index'], encoding='utf-8'))
        if ix['teile'] != [t['datei'] for t in v['teile']]: f('Index-Teileliste weicht ab')
        if len(ix['eintraege']) != len(ein): f('Index-Anzahl weicht ab')
        byid = dict((e['id'], e) for e in ein)
        for r in ix['eintraege']:
            e = byid.get(r[0])
            if not e or e['n'] != r[1] or e['w'] != r[2] or e['k'] != r[3] or e['_teil'] != r[4]:
                f('Index-Eintrag weicht ab: ' + r[0])
    print('   Kategorien:', dict(collections.Counter(e['k'] for e in ein)))

# Bilddateien
tmp = tempfile.mkdtemp(prefix='eigenes_pr_')
dateien = {}
bildpakete = ['eigene-fotos', 'eigene-illustrationen']
nb, summe = 0, 0
for pid in bildpakete:
    for e in pakete[pid]:
        pf = P + '/' + e['d']
        if not os.path.exists(pf): f('Datei fehlt ' + e['d']); continue
        if re.search(r'[^A-Za-z0-9._/-]', e['d']): f('Dateiname mit Sonderzeichen ' + e['d'])
        if e['d'] in dateien: f('Datei doppelt vergeben ' + e['d'])
        dateien[e['d']] = pid
        nb += 1
        summe += os.path.getsize(pf)
        b, h = masse(pf)
        if (b, h) != (e['b'], e['h']): f('b/h falsch %s: %s statt %s' % (e['id'], (e['b'], e['h']), (b, h)))
        if not e.get('alt'): f('alt fehlt ' + e['id'])
        t = e['t']
        if not t.startswith('data:image/jpeg;base64,'): f('Vorschau kein jpeg ' + e['id']); continue
        tp = tmp + '/' + e['id'] + '.jpg'
        open(tp, 'wb').write(base64.b64decode(t.split(',', 1)[1]))
        tb, th = masse(tp)
        if max(tb, th) > 240: f('Vorschau zu gross %s %dx%d' % (e['id'], tb, th))
        if max(tb, th) < 100 and max(b, h) >= 240: f('Vorschau sehr klein ' + e['id'])
print('Bilddateien im Paket: %d (%.1f MB); Grenze 200 Dateien / 25 MB' % (nb, summe / 1e6))
if nb > 200 or summe > 25 * 1000 * 1000: f('Bilddateigrenze überschritten')
auf_platte = set('material/eigene/' + x for x in os.listdir(P + '/material/eigene'))
if auf_platte != set(dateien): f('Dateien in material/eigene ohne Eintrag: %s' % sorted(auf_platte - set(dateien)))

# Quelldateien gegen Pakete (Hash)
paket_hash = collections.defaultdict(list)
for d in dateien:
    paket_hash[sha(P + '/' + d)].append(d)
quellen = []
for sub in ('bilder', 'bilder-gemini', 'grafiken', 'lernweg-2.05'):
    for dp, dn, fn in os.walk(Q + '/' + sub):
        for x in fn:
            if x.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
                quellen.append(os.path.join(dp, x))
zahlen = json.load(open(P + '/material-bau/werkzeug/eigenes_zahlen.json', encoding='utf-8'))
zuord = zahlen['zuordnung_grafiken']
hashes = collections.defaultdict(list)
fehlend = []
for q in quellen:
    rel = os.path.relpath(q, Q)
    if q.lower().endswith('.webp'):
        ziel = zuord.get(rel)
        if not ziel or ziel not in dateien:
            fehlend.append(rel)
        else:
            qb, qh = masse(q); zb, zh = masse(P + '/' + ziel)
            if (qb, qh) != (zb, zh): f('webp-Umwandlung ändert Masse ' + rel)
            hashes['webp:' + rel].append(rel)
        continue
    h = sha(q)
    hashes[h].append(rel)
    if h not in paket_hash: fehlend.append(rel)
print('Quelldateien (Bild): %d, davon verschiedene Inhalte: %d, Doppelte (Mehrfachvorkommen): %d' % (
    len(quellen), len(hashes), len(quellen) - len(hashes)))
print('Quelldateien ohne Gegenstück im Paket: %d' % len(fehlend))
for x in fehlend: f('Quelle fehlt im Paket: ' + x)
# jedes Paketbild stammt aus der Quelle
quell_h = set(k for k in hashes if not k.startswith('webp:'))
for h, ds in paket_hash.items():
    if len(ds) > 1: f('Gleicher Inhalt zweimal im Paket: %s' % ds)
    if h not in quell_h and not any(d.startswith('material/eigene/ill-') and d.endswith('.jpg') for d in ds):
        f('Paketbild ohne Quelle: %s' % ds)

# SVG
svgs = sorted(x[:-4] for x in os.listdir(Q + '/grafiken/icons') if x.endswith('.svg'))
ids = set(e['id'] for e in pakete['eigene-icons']) | set(e['id'] for e in pakete['eigene-logo'])
print('SVG-Quellen: %d, im Paket: %d' % (len(svgs), len(ids)))
if set(svgs) != ids: f('SVG-Menge weicht ab: %s' % sorted(set(svgs) ^ ids))
verboten = re.compile(r'<script|<foreignObject|\son\w+=|href=|@import|url\((?!#)', re.I)
for pid in ('eigene-icons', 'eigene-logo'):
    for e in pakete[pid]:
        if verboten.search(e['s']): f('SVG nicht sauber ' + e['id'])
        src = open(Q + '/grafiken/icons/%s.svg' % e['id'], encoding='utf-8').read()
        inner = re.match(r'\s*<svg [^>]*>(.*)</svg>\s*$', src, re.S).group(1)
        if pid == 'eigene-icons' and inner.strip() != e['s']: f('Innenleben weicht von der Quelle ab ' + e['id'])
vi = [v for v in verz if v['id'] == 'eigene-icons'][0]
print('Icons: vb=%s wurzel=%s' % (vi['vb'], vi['wurzel']))
# Lizenzdatei und Pflichtfelder
for v in verz:
    if not os.path.exists(P + '/' + v['lizenzDatei']): f('Lizenzdatei fehlt')
    for k in ('urheber', 'lizenz', 'quelle', 'beleg', 'sprache', 'reiter', 'art', 'anzahl', 'teile', 'geprueft'):
        if k not in v: f('Verzeichnisfeld fehlt %s in %s' % (k, v['id']))
    if v['nennung'] is not None: f('nennung nicht null')
if 'Nutzungsrechte Canva und Gemini offen' not in open(P + '/material/lizenzen/eigenes.txt', encoding='utf-8').read(): f('Satz fehlt in Lizenzdatei')
print('Ergebnis:', 'ALLES IN ORDNUNG' if not fehler else '%d FEHLER' % len(fehler))
sys.exit(1 if fehler else 0)
