#!/usr/bin/env python3
# auswertung.py - liest nur inv.jsonl und inv_uebersprungen.txt, schreibt auswertung.md (gleicher Ordner).
# Aufruf: python3 -I /abs/pfad/auswertung.py
import json
import os
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
ZW = 'bcdefghijklmnopqrstuvwxyz'
BA = ['A', 'A-L', 'B', 'C', 'F']

with open(os.path.join(HERE, 'inv.jsonl'), encoding='utf-8') as fh:
    recs = [json.loads(z) for z in fh if z.strip()]
ski = []
sp = os.path.join(HERE, 'inv_uebersprungen.txt')
if os.path.exists(sp):
    with open(sp, encoding='utf-8') as fh:
        ski = [z.rstrip('\n').split('\t') for z in fh if z.strip()]

ohne = [r for r in recs if not r['kopie']]


def esc(s):
    return str(s).replace('|', '\\|')


def tab(head, rows):
    o = ['| ' + ' | '.join(head) + ' |', '|' + '|'.join(['---'] * len(head)) + '|']
    for r in rows:
        o.append('| ' + ' | '.join(esc(c) for c in r) + ' |')
    return '\n'.join(o)


def bl(items):
    return '\n'.join('- `' + str(i) + '`' for i in items) if items else '(keine)'


L = []
L.append('# Task 0.4 Inventar: Auswertung')
L.append('')
L.append('Alles gemessen (inv.py liest jede Datei als Bytes und parst das HTML mit html.parser). '
         'Nichts geschätzt. Keine Dateiinhalte, nur Pfade, Klassen- und Id-Namen.')
L.append('')
L.append('## Regeln, die gemessen wurden')
L.append('')
L.append('- Kopie (kopie=true): ein Ordnerteil (nicht der Dateiname) ist gleich einem der Wörter '
         '_test, alt, old, kopie, archiv, sicherung, backup, original_lokal (case-insensitiv), '
         'oder beginnt/endet damit, getrennt durch _ - Leerzeichen oder Ziffer. '
         '«Alternative» und «Kalt» zählen nicht.')
L.append('- Bauart, in dieser Reihenfolge geprüft: '
         'A = mindestens ein section.page mit direktem Kind mit class faden2 (Klassen als ganze Wörter); '
         'A-L = mindestens ein section.page, aber keine mit faden2-Kind; '
         'B = mindestens ein div.page UND ein script-Block, der (page UND (cloneNode ODER createElement)) enthält; '
         'C = div.page ohne solches Skript; F = sonst.')
L.append('- Felder: textarea; input mit type=text (nur explizites type-Attribut); input type=checkbox; '
         'input type=radio; div mit class ampelpick; Elemente mit Attribut data-feld; '
         'Elemente mit Attribut contenteditable (jeder Wert).')
L.append('- Skript: localStorage-Zeilen = Zeilen des ganzen Dateitextes, die localStorage enthalten. '
         'ohne try = keine Zeile in derselben oder den 3 vorherigen Zeilen enthält die Zeichenfolge «try». '
         'window.print, history.pushState, history.replaceState, confirm(, alert(, prompt(, fetch(, XMLHttpRequest '
         'werden als Vorkommen im ganzen Dateitext gezählt.')
L.append('- Extern: relative src/href bei img (src), link (href), script (src); Werte leer = nicht gezählt; '
         'nicht gezählt sind Werte, die mit http://, https://, data:, #, mailto: oder javascript: beginnen. '
         'Werte mit // zählen als relativ und zusätzlich in der Teilmenge «protokollrelativ». '
         'http(s)-Links: link href und script src. fonts.googleapis: Vorkommen im ganzen Dateitext.')
L.append('- Zeichensatz: utf8_roundtrip = decode(utf-8) gelingt und encode(utf-8) ergibt die Bytes. '
         'charset_meta = Wert von meta charset (oder content-type charset=), nur wenn ≠ utf-8.')
L.append('- Seitenzahl = Anzahl section.page (alle, unabhängig von der Bauart). '
         'seiten_ids nur für A und A-L, in Dokumentreihenfolge, null bei fehlender id.')
L.append('- gleich_sha_wie_andere = Anzahl anderer Dateien mit identischer sha256.')
L.append('- Übersprungen (inv_uebersprungen.txt): Symlinks (Dateien und Ordner) werden nicht gefolgt, '
         'Lesefehler werden mit Grund notiert.')
L.append('')

L.append('## 1. Gesamtzahl')
L.append('')
n_all = len(recs)
rows = [
    ['Dateien erfasst (alle)', n_all],
    ['Dateien > 20480 B', sum(1 for r in recs if r['bytes'] > 20480)],
    ['Dateien > 20000 B', sum(1 for r in recs if r['bytes'] > 20000)],
    ['Dateien mit kopie=true', sum(1 for r in recs if r['kopie'])],
    ['Dateien ohne Kopien', len(ohne)],
    ['Dateien mit mindestens einer gleichen sha256 bei anderer Datei', sum(1 for r in recs if r['gleich_sha_wie_andere'] > 0)],
    ['eindeutige sha256 (alle)', len(set(r['sha256'] for r in recs))],
    ['eindeutige sha256 (ohne Kopien)', len(set(r['sha256'] for r in ohne))],
    ['übersprungen (inv_uebersprungen.txt)', len(ski)],
]
L.append(tab(['Kennzahl', 'Wert'], rows))
L.append('')
if ski:
    L.append('Übersprungene Pfade:')
    L.append('')
    L.append(bl([a + ' (' + b + ')' for a, b in ski]))
    L.append('')

L.append('## 2. Bauart je Gruppe')
L.append('')
rows = []
for b in BA:
    al = [r for r in recs if r['bauart'] == b]
    oh = [r for r in al if not r['kopie']]
    rows.append([b, len(al), len(oh), len(set(r['sha256'] for r in al)), len(set(r['sha256'] for r in oh))])
rows.append(['Summe', n_all, len(ohne), len(set(r['sha256'] for r in recs)), len(set(r['sha256'] for r in ohne))])
L.append(tab(['Bauart', 'alle', 'ohne Kopien', 'eindeutige sha (alle)', 'eindeutige sha (ohne Kopien)'], rows))
L.append('')

L.append('## 3. Zeichensatz-Probleme (alle Dateien)')
L.append('')
no_rt = [r['pfad'] for r in recs if not r['utf8_roundtrip']]
bom = [r['pfad'] for r in recs if r['bom']]
crlf = [r['pfad'] for r in recs if r['crlf']]
cs = [(r['pfad'], r['charset_meta']) for r in recs if r['charset_meta'] is not None]
L.append(tab(['Problem', 'Anzahl'], [
    ['ohne utf8_roundtrip', len(no_rt)],
    ['mit BOM', len(bom)],
    ['mit CRLF', len(crlf)],
    ['charset ≠ utf-8', len(cs)],
]))
L.append('')
L.append('Ohne utf8_roundtrip:')
L.append(bl(no_rt)); L.append('')
L.append('Mit BOM:')
L.append(bl(bom)); L.append('')
L.append('Mit CRLF:')
L.append(bl(crlf)); L.append('')
L.append('charset ≠ utf-8 (Pfad, Wert):')
L.append(bl([p + ' = ' + str(v) for p, v in cs])); L.append('')

L.append('## 4. Felder je Bauart (ohne Kopien, Summen)')
L.append('')
FK = ['textarea', 'input_text', 'input_checkbox', 'input_radio', 'ampelpick', 'data_feld', 'contenteditable']
rows = []
for b in BA:
    oh = [r for r in ohne if r['bauart'] == b]
    rows.append([b, len(oh)] + [sum(r['felder'][k] for r in oh) for k in FK])
L.append(tab(['Bauart', 'Dateien'] + FK, rows))
L.append('')

L.append('## 5. Skript-Verhalten je Bauart (ohne Kopien)')
L.append('')
rows = []
for b in BA:
    oh = [r for r in ohne if r['bauart'] == b]
    s = [r['skript'] for r in oh]
    rows.append([
        b, len(oh),
        sum(1 for x in s if x['localStorage_zeilen'] > 0),
        sum(x['localStorage_zeilen'] for x in s),
        sum(1 for x in s if x['localStorage_ohne_try'] > 0),
        sum(x['localStorage_ohne_try'] for x in s),
        sum(1 for x in s if x['window_print'] > 0),
        sum(1 for x in s if x['history_pushState'] + x['history_replaceState'] > 0),
        sum(1 for x in s if x['confirm'] + x['alert'] + x['prompt'] > 0),
        sum(1 for x in s if x['fetch'] + x['XMLHttpRequest'] > 0),
    ])
L.append(tab(['Bauart', 'Dateien', 'Dateien mit localStorage', 'localStorage-Zeilen',
              'Dateien localStorage ohne try', 'Zeilen ohne try', 'Dateien window.print',
              'Dateien history push/replace', 'Dateien confirm/alert/prompt', 'Dateien fetch/XHR'], rows))
L.append('')
ls_ohne = [r['pfad'] for r in ohne if r['skript']['localStorage_ohne_try'] > 0]
L.append('localStorage ohne try, Dateiliste (max 30 von %d, ohne Kopien):' % len(ls_ohne))
L.append(bl(ls_ohne[:30])); L.append('')

L.append('## 6. Externe Abhängigkeiten je Bauart (ohne Kopien)')
L.append('')
rows = []
for b in BA:
    oh = [r for r in ohne if r['bauart'] == b]
    e = [r['extern'] for r in oh]
    rows.append([
        b, len(oh),
        sum(1 for x in e if x['rel_src_href'] > 0),
        sum(x['rel_src_href'] for x in e),
        sum(x['http_links_link_script'] for x in e),
        sum(1 for x in e if x['fonts_googleapis'] > 0),
        sum(x['protokollrelativ_teilmenge'] for x in e),
    ])
L.append(tab(['Bauart', 'Dateien', 'Dateien mit rel. src/href', 'Summe rel. src/href',
              'Summe http(s) link/script', 'Dateien fonts.googleapis', 'Summe protokollrelativ (Teilmenge)'], rows))
L.append('')
L.append('Top-10 Ordner nach Anzahl Dateien (alle Dateien, Kopien in eigener Spalte):')
L.append('')
cnt = Counter(os.path.dirname(r['pfad']) or '(Wurzel BFS)' for r in recs)
kop = Counter(os.path.dirname(r['pfad']) or '(Wurzel BFS)' for r in recs if r['kopie'])
rows = [[d, n, kop.get(d, 0)] for d, n in cnt.most_common(10)]
L.append(tab(['Ordner', 'Dateien', 'davon Kopien'], rows))
L.append('')

L.append('## 7. Bauart A ohne Kopien: Seiten, Id-Muster, Kollisionen')
L.append('')
A = [r for r in ohne if r['bauart'] == 'A']
L.append('Anzahl Dateien Bauart A ohne Kopien: %d' % len(A))
L.append('')
L.append(tab(['Pfad', 'Seitenzahl (section.page)', 'davon ohne id'],
             [[r['pfad'], r['seitenzahl'], sum(1 for x in (r['seiten_ids'] or []) if not x)] for r in A]))
L.append('')

fort, koll, spaet = [], [], []
for r in A:
    seq = r['seiten_ids'] or []
    alle = set(r['alle_ids'] or [])
    for idx, sid in enumerate(seq):
        if not sid or sid[-1] not in ZW:
            continue
        base = sid[:-1]
        if base in seq[:idx]:
            fort.append((r['pfad'], sid, base))
        elif base not in alle:
            koll.append((r['pfad'], sid, base))
        else:
            spaet.append((r['pfad'], sid, base))

L.append('Ids mit Endung b–z (Id endet auf Buchstabe b–z): gesamt %d' % (len(fort) + len(koll) + len(spaet)))
L.append('')
L.append('### Fortsetzungen (Vorgänger-Id = Id ohne letzten Buchstaben steht davor in der Datei)')
L.append('')
L.append(tab(['Pfad', 'Id', 'Vorgänger-Id'], fort) if fort else '(keine)')
L.append('')
L.append('### Kollisionen (Id endet auf b–z, Vorgänger-Id existiert nicht als Id in der Datei)')
L.append('')
L.append(tab(['Pfad', 'Id', 'Id ohne letzten Buchstaben'], koll) if koll else '(keine)')
L.append('')
L.append('### Id endet auf b–z, Vorgänger-Id existiert in der Datei, aber nicht davor')
L.append('')
L.append(tab(['Pfad', 'Id', 'Id ohne letzten Buchstaben'], spaet) if spaet else '(keine)')
L.append('')

L.append('## 8. Befehle')
L.append('')
L.append('Ausführung (nur Standardbibliothek, nur Lesen in BFS, Ausgaben im Scratchpad t04):')
L.append('')
L.append('```')
L.append('python3 -I "/private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/6e312653-4326-4be7-8d2c-022f858d7018/scratchpad/t04/inv.py"')
L.append('python3 -I "/private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/6e312653-4326-4be7-8d2c-022f858d7018/scratchpad/t04/auswertung.py"')
L.append('```')
L.append('')
L.append('Ausgaben: inv.jsonl, inv_uebersprungen.txt und auswertung.md im selben Ordner.')
L.append('')

out = '\n'.join(L) + '\n'
with open(os.path.join(HERE, 'auswertung.md'), 'w', encoding='utf-8') as fh:
    fh.write(out)
print('auswertung.md geschrieben, Zeilen: %d' % len(L))
