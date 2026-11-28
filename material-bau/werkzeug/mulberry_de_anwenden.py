# python3 -I mulberry_de_anwenden.py
"""Wendet die Zuordnung mulberry-de.json (englisch -> deutsch) auf die Mulberry-Dateien an.
Nur Standardbibliothek. Aufruf: python3 -I mulberry_de_anwenden.py <P-Ordner>
(P = Lernwerkzeug-Ueberarbeitung). Aendert n und w in material/mulberry-01..08.json und
material/mulberry.index.json sowie sprache in material-bau/verzeichnis/piktogramme.json.
Ein zweiter Lauf bricht ab, weil die Namen dann schon deutsch sind.
"""
import json, os, re, sys

P = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
MAT = os.path.join(P, 'material')
ZUORD = os.path.join(P, 'material-bau', 'werkzeug', 'mulberry-de.json')
VERZ = os.path.join(P, 'material-bau', 'verzeichnis', 'piktogramme.json')


def lesen(pfad):
    with open(pfad, encoding='utf-8') as f:
        return json.load(f)


def schreiben(pfad, daten):
    with open(pfad, 'w', encoding='utf-8') as f:
        f.write(json.dumps(daten, separators=(',', ':'), ensure_ascii=False))


def norm(s):
    s = re.sub(r'[()«»,;:?!]', ' ', s.lower())
    return re.sub(r'\s+', ' ', s).strip()


def neu_w(n_alt, w_alt, de):
    de_k = norm(de)
    en_k = norm(n_alt)
    teile = []
    if de_k and (de_k not in w_alt):
        teile.append(de_k)
    teile.append(w_alt)
    if en_k and en_k not in w_alt:
        teile.append(en_k)          # englischer Name geht nie verloren
    return ' '.join(teile)


zu = lesen(ZUORD)
# Sicherung gegen doppeltes Anwenden: die Namen muessen noch englisch (Schluessel) sein
teile = [lesen(os.path.join(MAT, 'mulberry-%02d.json' % i)) for i in range(1, 9)]
index = lesen(os.path.join(MAT, 'mulberry.index.json'))
anz = 0
neu = {}
for t in teile:
    for e in t['eintraege']:
        if e['n'] not in zu:
            sys.exit('FEHLER: Name nicht in der Zuordnung (schon uebersetzt?): %r' % e['n'])
for t in teile:
    for e in t['eintraege']:
        de = zu[e['n']]
        w = neu_w(e['n'], e['w'], de)
        neu[e['id']] = (de, w)
        e['n'], e['w'] = de, w
        anz += 1
for z in index['eintraege']:
    de, w = neu[z[0]]
    z[1], z[2] = de, w
for i, t in enumerate(teile, 1):
    schreiben(os.path.join(MAT, 'mulberry-%02d.json' % i), t)
schreiben(os.path.join(MAT, 'mulberry.index.json'), index)

verz = lesen(VERZ)
gefunden = False
for p in verz:
    if p.get('id') == 'mulberry':
        p['sprache'] = 'de'
        gefunden = True
if not gefunden:
    sys.exit('FEHLER: Paket mulberry im Verzeichnis nicht gefunden')
with open(VERZ, 'w', encoding='utf-8') as f:
    f.write(json.dumps(verz, ensure_ascii=False, indent=1))
print('Eintraege umgestellt:', anz)
