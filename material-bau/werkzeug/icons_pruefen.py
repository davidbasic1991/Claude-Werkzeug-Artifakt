#!/usr/bin/env python3
# Prueft die erzeugten Icon-Dateien und schreibt Stichproben. Aufruf: python3 -I icons_pruefen.py
import json, os, re, random, collections, sys

P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
ORDNER = {'lucide': 'lucide-static', 'healthicons-outline': 'healthicons', 'healthicons-filled': 'healthicons',
          'tabler-outline': 'tabler-icons', 'tabler-filled': 'tabler-icons', 'bootstrap-icons': 'bootstrap-icons',
          'heroicons-outline': 'heroicons', 'heroicons-solid': 'heroicons', 'fontawesome': 'fortawesome-fontawesome-free'}
for w in ('regular', 'fill', 'bold', 'light', 'thin', 'duotone'):
    ORDNER['phosphor-' + w] = 'phosphor-icons-core'
for s in ('outlined', 'rounded', 'sharp'):
    ORDNER['material-' + s] = 'material-symbols-svg-400'

VERBOTEN = [r'<script', r'onload\s*=', r'\son[a-z]+\s*=', r'foreignObject', r'href="http', r"href='http", r'xlink:href',
            r'<style', r'@import', r'url\(\s*["\']?http', r'<!--', r'sodipodi', r'inkscape', r'<metadata', r'<title', r'javascript:']
FARBE = re.compile(r'#[0-9a-fA-F]{3,8}\b|rgba?\(|\b(?:black|white|red|blue)\b')

verz = json.load(open(P + '/material-bau/verzeichnis/icons.json', encoding='utf-8'))
random.seed(20261128)
fehler = []
gesamt_bytes = 0
dateien = set()
summe = 0
print('%-22s %7s %5s %10s  %s' % ('Paket', 'Anzahl', 'Teile', 'Bytes', 'Hinweise'))
for v in verz:
    pid = v['id']
    alle = []
    byt = 0
    for t in v['teile']:
        pf = P + '/' + t['datei']
        dateien.add(pf)
        b = os.path.getsize(pf)
        byt += b
        if b > 3000000:
            fehler.append('%s: Teil über 3 MB: %d' % (t['datei'], b))
        d = json.load(open(pf, encoding='utf-8'))
        if d['v'] != 1 or d['paket'] != pid:
            fehler.append(pf + ': Kopf falsch')
        if len(d['eintraege']) != t['anzahl']:
            fehler.append(pf + ': Anzahl im Verzeichnis passt nicht')
        for e in d['eintraege']:
            e['_teil'] = v['teile'].index(t)
        alle += d['eintraege']
    if v['index']:
        pf = P + '/' + v['index']
        dateien.add(pf)
        byt += os.path.getsize(pf)
        ix = json.load(open(pf, encoding='utf-8'))
        if ix['teile'] != [t['datei'] for t in v['teile']]:
            fehler.append(pid + ': Index-Teile passen nicht')
        if len(ix['eintraege']) != len(alle):
            fehler.append(pid + ': Index-Anzahl passt nicht')
        m = dict((e['id'], e) for e in alle)
        for z in ix['eintraege']:
            e = m.get(z[0])
            if e is None or e['n'] != z[1] or e['w'] != z[2] or e['k'] != z[3] or e['_teil'] != z[4]:
                fehler.append(pid + ': Index weicht ab bei ' + z[0])
                break
    if os.path.getsize(P + '/' + v['lizenzDatei']) < 200:
        fehler.append(pid + ': Lizenzdatei fehlt/leer')
    dateien.add(P + '/' + v['lizenzDatei'])
    ids = [e['id'] for e in alle]
    if len(ids) != len(set(ids)):
        fehler.append(pid + ': doppelte ids')
    if len(alle) != v['anzahl']:
        fehler.append(pid + ': Anzahl ' + str(len(alle)) + ' statt ' + str(v['anzahl']))
    leer = [e['id'] for e in alle if not e.get('s') or not e.get('n') or not e.get('k')]
    if leer:
        fehler.append('%s: leere Felder bei %s' % (pid, leer[:5]))
    ver = collections.Counter()
    farben = collections.Counter()
    for e in alle:
        for rx in VERBOTEN:
            if re.search(rx, e['s'], re.I):
                ver[rx] += 1
        for f in FARBE.findall(e['s']):
            farben[f] += 1
    if ver:
        fehler.append('%s: verbotene Reste %s' % (pid, dict(ver)))
    # fill="none" der Wurzel erhalten, currentColor da?
    hin = []
    if 'none' in v['wurzel'] and 'currentColor' not in (v['wurzel'] + ''.join(e['s'][:400] for e in alle[:50])):
        hin.append('currentColor fehlt?')
    if farben:
        hin.append('Farben %s' % dict(farben.most_common(5)))
    kat = collections.Counter(e['k'] for e in alle)
    hin.append('%d Kategorien' % len(kat))
    summe += len(alle)
    gesamt_bytes += byt
    print('%-22s %7d %5d %10d  %s' % (pid, len(alle), len(v['teile']), byt, '; '.join(hin)))
    # Stichprobe
    sd = '%s/material-bau/roh/%s/stichprobe' % (P, ORDNER[pid])
    os.makedirs(sd, exist_ok=True)
    for e in random.sample(alle, 10):
        vb = e.get('vb') or v['vb']
        svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s" %s width="128" height="128" style="color:#3D1F12">%s</svg>' % (
            vb, v['wurzel'], e['s'])
        fn = '%s__%s.svg' % (pid, re.sub(r'[^\w.-]', '_', e['id']))
        open(sd + '/' + fn, 'w', encoding='utf-8').write(svg)
print()
print('Icons gesamt:', summe)
print('Dateien (Teile + Index + Lizenzen):', len(dateien))
print('Bytes Daten (ohne Lizenzen):', gesamt_bytes, '= %.1f MB' % (gesamt_bytes / 1048576.0))
if fehler:
    print('FEHLER:')
    for f in fehler:
        print(' -', f)
    sys.exit(1)
print('keine Fehler')
