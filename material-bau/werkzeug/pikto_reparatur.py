"""Reparatur 28.11.2026: Feld s neu aus den Rohdaten bauen (mit korrigiertem pikto_lib.py: vererbter Strich) und NUR s in den
vorhandenen Teildateien ersetzen. id, n, w, k, vb, Reihenfolge, Teilzuordnung, Index-Dateien bleiben unveraendert.
Aufruf: python3 -I pikto_reparatur.py <paket> [anwenden]    (ohne 'anwenden': nur zaehlen, nichts schreiben)"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pikto_saeubern as S1
import pikto_lib as L

P = S1.P
NDS = dict(mulberry=0, openmoji=1, fluent=2, twemoji=2)
TEILE = dict(mulberry=8, openmoji=5, fluent=2, twemoji=2)
pak = sys.argv[1]
anwenden = len(sys.argv) > 2 and sys.argv[2] == 'anwenden'
nd = NDS[pak]
if pak == 'mulberry':
    out, fehler = S1.mulberry(nd)
else:
    daten = S1.emojibase()
    if pak == 'openmoji':
        out, fehler, _ = S1.openmoji(nd, daten)
    elif pak == 'fluent':
        out, fehler, _ = S1.fluent(nd, daten)
    else:
        out, fehler, _ = S1.datei_paket(nd, daten, S1.TW + '/assets/svg', 'tw', 'tw', r'([0-9a-f-]+)\.svg')
assert not fehler, fehler[:3]
neu = {}
for e in out:
    S1.eintrag_endgueltig(e)
    neu[e['id']] = e['s']
geaendert = []
gesamt = 0
for i in range(1, TEILE[pak] + 1):
    pfad = '%s/material/%s-%02d.json' % (P, pak, i)
    alt = open(pfad, encoding='utf-8').read()
    d = json.loads(alt)
    # Rundlauf: unveraenderte Serialisierung muss byte-gleich sein, sonst wuerden andere Felder mitverschoben
    assert json.dumps(d, ensure_ascii=False, separators=(',', ':')) == alt, 'Serialisierung weicht ab: ' + pfad
    n_teil = 0
    for e in d['eintraege']:
        gesamt += 1
        if e['id'] not in neu:
            raise SystemExit('id fehlt im Neubau: ' + e['id'])
        if e['s'] != neu[e['id']]:
            geaendert.append(e['id'])
            n_teil += 1
            e['s'] = neu[e['id']]
    txt = json.dumps(d, ensure_ascii=False, separators=(',', ':'))
    b = len(txt.encode('utf-8'))
    print(pak, i, 'Eintraege', len(d['eintraege']), 'geaendert', n_teil, 'Bytes', b, 'ueber 3 MB!' if b > 3 * 1024 * 1024 else '')
    if anwenden and n_teil:
        open(pfad, 'w', encoding='utf-8').write(txt)
print(pak, 'gesamt', gesamt, 'geaendert', len(geaendert), 'angewendet' if anwenden else '(Trockenlauf)')
json.dump(geaendert, open('%s/material-bau/roh/pikto-pruefung/repariert-%s.json' % (P, pak), 'w'))
