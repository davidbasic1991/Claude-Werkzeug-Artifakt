# Baut P/material/woerter-de-en.json aus woerter/*.txt und misst die Trefferquote gegen lucide-static tags.json.
import json, re, glob, os, sys
P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
W = P + '/material-bau/werkzeug/woerter'
TAGS = P + '/material-bau/roh/beigaben/x-lucide/package/tags.json'
d = {}
def add(k, ws):
    k = k.strip().lower()
    if not k: return
    cur = d.setdefault(k, [])
    for w in ws:
        if w not in cur: cur.append(w)
def ascii_(k):
    return k.replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue').replace('ß', 'ss')
zeilen = 0
for f in sorted(glob.glob(W + '/*.txt')):
    for line in open(f, encoding='utf-8'):
        line = line.strip()
        if not line or line.startswith('#'): continue
        assert '|' in line, (f, line)
        l, r = line.split('|', 1)
        ws = r.lower().split()
        assert ws, (f, line)
        zeilen += 1
        for k in l.split(','):
            k = k.strip().lower()
            add(k, ws)
            a = ascii_(k)
            if a != k: add(a, ws)
# Wortvarianten: Wörter mit Leerzeichen zusätzlich als zusammengeschrieben? (nein; Suche arbeitet je Wort)
vorhandene = [k for k in d]
# Kompakt, sortiert
out = {k: d[k] for k in sorted(d)}
json.dump(out, open(P + '/material/woerter-de-en.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('Zeilen', zeilen, 'Schlüssel', len(out), 'Bytes', os.path.getsize(P + '/material/woerter-de-en.json'))
# Messung
tags = json.load(open(TAGS))
voc = set()
for name, ts in tags.items():
    for p in name.split('-'): voc.add(p)
    for t in ts:
        voc.add(t.lower())
        for p in t.lower().split(): voc.add(p)
def treffer(ws): return any(w in voc for w in ws)
# Nur Originalschlüssel (ohne ae/oe-Duplikate) zählen
orig = [k for k in out if ascii_(k) == k or ascii_(k) not in out or ascii_(k) == k]
orig = [k for k in out if not (re.search('ae|oe|ue', k) and any(c in 'äöü' for c in ''.join(out)) and False)]
miss = [k for k, ws in out.items() if not treffer(ws)]
ok = len(out) - len(miss)
print('Lucide-Wortschatz', len(voc), 'Icons', len(tags))
print('Quote: %d von %d = %.1f %%' % (ok, len(out), 100.0 * ok / len(out)))
# Quote je englisches Wort
alle = set(w for ws in out.values() for w in ws)
print('Englische Wörter gesamt', len(alle), 'davon in Lucide', len([w for w in alle if w in voc]))
if '-v' in sys.argv:
    print('\n'.join('%s: %s' % (k, ' '.join(out[k])) for k in miss))
