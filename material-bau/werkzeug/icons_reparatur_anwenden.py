#!/usr/bin/env python3
# Uebernimmt aus dem Neubau (Arbeitsordner) nur das Pfadfeld s in die Dateien unter material/.
# id, n, w, k, vb, Reihenfolge, Kopf, Teilung und Index muessen unveraendert gleich bleiben (sonst Abbruch ohne zu schreiben).
# Aufruf: python3 -I icons_reparatur_anwenden.py <neubau-ordner> [--schreiben]
import sys, json, os
P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
NEU = sys.argv[1]
schreiben = '--schreiben' in sys.argv
verz = json.load(open(P + '/material-bau/verzeichnis/icons.json', encoding='utf-8'))
nverz = json.load(open(NEU + '/material-bau/verzeichnis/icons.json', encoding='utf-8'))
dumpe = lambda o: json.dumps(o, separators=(',', ':'), ensure_ascii=False)
fehler, plan, stat = [], {}, {}
if verz != nverz:
    # Verzeichnis darf sich nur im Teil-Aufbau nicht aendern
    for a, b in zip(verz, nverz):
        for k in a:
            if a[k] != b.get(k):
                fehler.append('Verzeichnis %s Feld %s weicht ab' % (a['id'], k))
for v in verz:
    for t in v['teile']:
        fn = t['datei']
        raw = open(P + '/' + fn, encoding='utf-8').read()
        alt = json.loads(raw)
        neu = json.load(open(NEU + '/' + fn, encoding='utf-8'))
        if dumpe(alt) != raw:
            fehler.append(fn + ': Rundlauf-Format der Datei weicht ab')
        if [k for k in alt if k != 'eintraege'] != [k for k in neu if k != 'eintraege'] or any(alt[k] != neu[k] for k in alt if k != 'eintraege'):
            fehler.append(fn + ': Kopf weicht ab')
        if len(alt['eintraege']) != len(neu['eintraege']):
            fehler.append(fn + ': Anzahl weicht ab'); continue
        geaendert = 0
        for a, b in zip(alt['eintraege'], neu['eintraege']):
            if list(a.keys()) != list(b.keys()) or any(a[k] != b[k] for k in a if k != 's'):
                fehler.append('%s: Eintrag %s weicht ausser s ab' % (fn, a['id'])); break
            if a['s'] != b['s']:
                geaendert += 1
            a['s'] = b['s']
        stat[fn] = geaendert
        plan[fn] = dumpe(alt)
    if v['index']:
        a = open(P + '/' + v['index'], encoding='utf-8').read()
        b = open(NEU + '/' + v['index'], encoding='utf-8').read()
        if a != b:
            fehler.append(v['index'] + ': Index weicht ab')
if fehler:
    print('ABBRUCH', len(fehler)); print('\n'.join(fehler[:30])); sys.exit(1)
for fn, n in stat.items():
    print('%-36s Pfadfeld geaendert: %5d  Bytes neu %d' % (fn, n, len(plan[fn].encode('utf-8'))))
if schreiben:
    for fn, s in plan.items():
        with open(P + '/' + fn, 'w', encoding='utf-8') as f:
            f.write(s)
    print('geschrieben')
