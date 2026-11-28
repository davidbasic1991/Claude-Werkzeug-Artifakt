#!/usr/bin/env python3
# Beweis A: vergleicht JEDEN Icon-Pfad (alle 39 980) in material/ mit der Rohdatei.
#  1. je d-Attribut: gleiche Befehlsfolge, gleiche Argumentzahl je Befehl, Flags identisch, jede Zahl hoechstens 0.005 abweichend
#  2. alle uebrigen Zahlenattribute (cx, r, points, transform ...): gleiche Zahlenzahl, Abweichung hoechstens 0.005
#  3. Lesefehler nach SVG-Grammatik (pfad_lib.zerlege) und mit namen_pfadpruefung.bad_path (zweiter, unabhaengiger Leser): 0
# Aufruf: python3 -I icons_reparatur_pruefen.py [verzeichnis-mit-material]   (Standard: material/ im Projekt)
import sys, os, re, json, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfad_lib as pl
import namen_pfadpruefung as np_

P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
MAT = sys.argv[1] if len(sys.argv) > 1 else P + '/material'
ROH = P + '/material-bau/roh'
EPS = 0.005 + 1e-9
verz = json.load(open(P + '/material-bau/verzeichnis/icons.json', encoding='utf-8'))
meta_h = json.load(open(ROH + '/healthicons/pkg/package/public/icons/meta-data.json', encoding='utf-8'))
hpfad = dict((m['id'], m['path']) for m in meta_h)

def rohdatei(pid, i):
    if pid == 'lucide': return ROH + '/lucide-static/pkg/package/icons/%s.svg' % i
    if pid.startswith('healthicons-'):
        return ROH + '/healthicons/pkg/package/public/icons/svg/%s/%s.svg' % (pid.split('-')[1], hpfad[i])
    if pid.startswith('tabler-'): return ROH + '/tabler-icons/pkg/package/icons/%s/%s.svg' % (pid.split('-')[1], i)
    if pid.startswith('phosphor-'):
        w = pid.split('-')[1]
        return ROH + '/phosphor-icons-core/pkg/package/assets/%s/%s%s.svg' % (w, i, '' if w == 'regular' else '-' + w)
    if pid == 'bootstrap-icons': return ROH + '/bootstrap-icons/pkg/package/icons/%s.svg' % i
    if pid.startswith('heroicons-'): return ROH + '/heroicons/pkg/package/24/%s/%s.svg' % (pid.split('-')[1], i)
    if pid.startswith('material-'): return ROH + '/material-symbols-svg-400/pkg/package/%s/%s.svg' % (pid.split('-')[1], i)
    if pid == 'fontawesome':
        st, nm = i.split('-', 1)
        return ROH + '/fortawesome-fontawesome-free/pkg/package/svgs/%s/%s.svg' % (st, nm)
    raise KeyError(pid)

ATTR = re.compile(r'\s([\w:.-]+)="([^"]*)"')
SKIP = pl.ATTR_SKIP | set(['xmlns:xlink', 'viewBox', 'width', 'height', 'version', 'role', 'focusable', 'aria-hidden', 'data-slot', 'xml:space'])
PLATZ = 'M0 0h24v24H0z'

def attrs(text, roh):
    """liefert ([d-Werte], [Zahlenlisten anderer Attribute]) in Dokumentreihenfolge; Root-Element und Kommentare entfallen"""
    if roh:
        text = re.sub(r'<!--.*?-->', '', text, flags=re.S)
        m = re.search(r'<svg\b[^>]*>(.*)</svg>\s*$', text.strip(), re.S)
        text = m.group(1)
        text = re.sub(r'<(title|desc|metadata)\b.*?</\1\s*>', '', text, flags=re.S)
    ds, zs = [], []
    for n, w in ATTR.findall(text):
        if n == 'd':
            ds.append(w)
        elif n not in SKIP:
            zs.append(pl.ZAHL.findall(w))
    return ds, zs

def vergleiche_pfad(r, n):
    a, b = pl.zerlege(r), pl.zerlege(n)
    if [c for c, _ in a] != [c for c, _ in b]:
        return 'Befehlsfolge'
    mx = 0.0
    for (c, ar), (_, an) in zip(a, b):
        if len(ar) != len(an):
            return 'Argumentzahl bei ' + c
        for j, (x, y) in enumerate(zip(ar, an)):
            if c.lower() == 'a' and j % 7 in (3, 4):
                if x != y:
                    return 'Flag veraendert'
                continue
            mx = max(mx, abs(float(x) - float(y)))
    return mx if mx <= EPS else 'Zahl zu weit: %g' % mx

gesamt = collections.Counter()
je_paket = {}
fehler = []
for v in verz:
    pid = v['id']
    z = collections.Counter()
    for t in v['teile']:
        d = json.load(open(MAT + '/' + os.path.basename(t['datei']), encoding='utf-8'))
        for e in d['eintraege']:
            z['icons'] += 1
            try:
                rt = open(rohdatei(pid, e['id']), encoding='utf-8').read()
            except Exception as ex:
                fehler.append((pid, e['id'], 'Rohdatei fehlt: %s' % ex)); z['ohne_roh'] += 1; continue
            rd, rz = attrs(rt, True)
            nd, nz = attrs(e['s'], False)
            if pid.startswith('tabler-'):
                rd = [x for x in rd if x != PLATZ]
            if len(rd) != len(nd):
                fehler.append((pid, e['id'], 'Zahl der d-Attribute %d/%d' % (len(rd), len(nd)))); continue
            ok = True
            for r, n in zip(rd, nd):
                z['pfade'] += 1
                try:
                    zpr = pl.zerlege(r)
                except pl.PfadFehler as ex:
                    z['roh_unlesbar'] += 1; fehler.append((pid, e['id'], 'ROH unlesbar: %s' % ex)); ok = False; continue
                try:
                    pl.zerlege(n)
                except pl.PfadFehler as ex:
                    z['neu_lesefehler_eigener_leser'] += 1; fehler.append((pid, e['id'], 'NEU Lesefehler: %s' % ex)); ok = False; continue
                if np_.bad_path(n):
                    z['neu_lesefehler_zweiter_leser'] += 1; fehler.append((pid, e['id'], 'NEU Lesefehler (namen_pfadpruefung)')); ok = False; continue
                res = vergleiche_pfad(r, n)
                if isinstance(res, str):
                    z['pfad_abweichung'] += 1; fehler.append((pid, e['id'], res)); ok = False; continue
                z['zahlen'] += sum(len(a) for _, a in zpr)
                z['max_abw_x1e6'] = max(z['max_abw_x1e6'], int(round(res * 1e6)))
            if len(rz) != len(nz) or any(len(a) != len(b) for a, b in zip(rz, nz)):
                z['attr_abweichung'] += 1; fehler.append((pid, e['id'], 'Zahlenattribute: Anzahl')); continue
            for a, b in zip(rz, nz):
                for x, y in zip(a, b):
                    if abs(float(x) - float(y)) > EPS:
                        z['attr_abweichung'] += 1; fehler.append((pid, e['id'], 'Attributzahl %s -> %s' % (x, y))); ok = False
                    z['attr_zahlen'] += 1
            if ok:
                z['ok'] += 1
    je_paket[pid] = z
    gesamt.update({k: v_ for k, v_ in z.items() if k != 'max_abw_x1e6'})
    gesamt['max_abw_x1e6'] = max(gesamt['max_abw_x1e6'], z['max_abw_x1e6'])
print('%-20s %6s %6s %8s %9s %6s' % ('Paket', 'Icons', 'ok', 'Pfade', 'Zahlen', 'Fehler'))
for pid, z in je_paket.items():
    f = z['icons'] - z['ok']
    print('%-20s %6d %6d %8d %9d %6d  maxAbw=%.6f' % (pid, z['icons'], z['ok'], z['pfade'], z['zahlen'], f, z['max_abw_x1e6'] / 1e6))
print('SUMME icons=%d ok=%d pfade=%d zahlen=%d attrzahlen=%d' % (gesamt['icons'], gesamt['ok'], gesamt['pfade'], gesamt['zahlen'], gesamt['attr_zahlen']))
print({k: v for k, v in gesamt.items() if k.startswith(('roh_', 'neu_', 'pfad_', 'attr_ab', 'ohne'))})
print('Fehler gesamt:', len(fehler))
for f in fehler[:25]:
    print(f)
