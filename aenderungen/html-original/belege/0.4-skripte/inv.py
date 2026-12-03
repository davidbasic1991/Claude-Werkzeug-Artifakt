#!/usr/bin/env python3
# inv.py - NUR LESEN. Erfasst alle .html/.htm unter BFS (kein Schreiben in BFS).
# Ausgaben im Ordner dieses Skripts: inv.jsonl (eine Zeile je Datei) und
# inv_uebersprungen.txt (nicht erfasste Pfade mit Grund).
# Aufruf: python3 -I /abs/pfad/inv.py   (nur Standardbibliothek)
import os
import json
import hashlib
from html.parser import HTMLParser
from collections import Counter

BFS = '/Users/davidbasic/Desktop/BFS'
HERE = os.path.dirname(os.path.abspath(__file__))

KOPIE_WORTE = ['_test', 'alt', 'old', 'kopie', 'archiv', 'sicherung', 'backup', 'original_lokal']
TRENN = '_- 0123456789'
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
        'param', 'source', 'track', 'wbr'}
EXT_PRE = ('http://', 'https://', 'data:', '#', 'mailto:', 'javascript:')
HTTP_PRE = ('http://', 'https://')


def kopie_ordner(name):
    """Ganzes Ordnerwort (case-insensitiv) oder Beginn/Ende, getrennt durch _ - Leerzeichen oder Ziffer."""
    n = name.lower()
    for kw in KOPIE_WORTE:
        if n == kw:
            return True
        if n.startswith(kw) and len(n) > len(kw) and n[len(kw)] in TRENN:
            return True
        if n.endswith(kw) and len(n) > len(kw) and (kw.startswith('_') or n[-len(kw) - 1] in TRENN):
            return True
    return False


class Analyse(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.stack = []          # offene Elemente (Tiefen-Stack)
        self.seiten = []         # section.page-Elemente in Reihenfolge
        self.divpage = 0
        self.feld = {'textarea': 0, 'input_text': 0, 'input_checkbox': 0, 'input_radio': 0,
                     'ampelpick': 0, 'data_feld': 0, 'contenteditable': 0}
        self.rel = 0             # relative src/href bei img, link, script
        self.protorel = 0        # Teilmenge von rel: beginnt mit //
        self.http = 0            # http(s)-Links bei link (href) und script (src)
        self.alle_ids = []
        self.meta_cs = None
        self.skripte = []        # Inhalt je <script>-Block
        self.cur = None

    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        a = {}
        for k, v in attrs:
            a[k.lower()] = v if v is not None else ''
        cls = a.get('class', '').split()
        parent = self.stack[-1] if self.stack else None
        el = {'tag': tag, 'id': a.get('id'),
              'seite': tag == 'section' and 'page' in cls, 'f2': False}
        # direktes Kind mit class faden2 einer section.page
        if 'faden2' in cls and parent is not None and parent['seite']:
            parent['f2'] = True
        if el['seite']:
            self.seiten.append(el)
        if 'id' in a:
            self.alle_ids.append(a['id'])
        if tag == 'div' and 'page' in cls:
            self.divpage += 1
        if tag == 'div' and 'ampelpick' in cls:
            self.feld['ampelpick'] += 1
        if tag == 'textarea':
            self.feld['textarea'] += 1
        if tag == 'input':
            t = a.get('type', '').strip().lower()
            if t == 'text':
                self.feld['input_text'] += 1
            elif t == 'checkbox':
                self.feld['input_checkbox'] += 1
            elif t == 'radio':
                self.feld['input_radio'] += 1
        if 'data-feld' in a:
            self.feld['data_feld'] += 1
        if 'contenteditable' in a:
            self.feld['contenteditable'] += 1
        if tag == 'meta' and self.meta_cs is None:
            if 'charset' in a:
                self.meta_cs = a['charset'].strip().lower()
            elif (a.get('http-equiv', '').strip().lower() == 'content-type'
                  and 'charset=' in a.get('content', '').lower()):
                self.meta_cs = a.get('content', '').lower().split('charset=', 1)[1].split(';')[0].strip()
        if tag in ('img', 'link', 'script'):
            attr = 'href' if tag == 'link' else 'src'
            if attr in a:
                v = a[attr].strip().lower()
                if v:
                    if tag in ('link', 'script') and v.startswith(HTTP_PRE):
                        self.http += 1
                    if v.startswith('//'):
                        self.protorel += 1
                    if not v.startswith(EXT_PRE):
                        self.rel += 1
        if tag not in VOID:
            self.stack.append(el)
        if tag == 'script':
            self.cur = []

    def handle_endtag(self, tag):
        tag = tag.lower()
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i]['tag'] == tag:
                del self.stack[i:]
                break
        if tag == 'script' and self.cur is not None:
            self.skripte.append(''.join(self.cur))
            self.cur = None

    def handle_data(self, data):
        if self.cur is not None:
            self.cur.append(data)


def analysiere(txt):
    p = Analyse()
    p.feed(txt)
    p.close()
    if p.cur is not None:
        p.skripte.append(''.join(p.cur))
    return p


def baue(rel, raw):
    teile = rel.split('/')[:-1]
    kop = any(kopie_ordner(t) for t in teile)
    try:
        txt = raw.decode('utf-8')
        rt = txt.encode('utf-8') == raw
    except UnicodeDecodeError:
        txt = raw.decode('utf-8', errors='replace')
        rt = False
    p = analysiere(txt)
    n_sp = len(p.seiten)
    n_f2 = sum(1 for s in p.seiten if s['f2'])
    skript_ok = any(('page' in b) and ('cloneNode' in b or 'createElement' in b) for b in p.skripte)
    if n_f2 > 0:
        ba = 'A'
    elif n_sp > 0:
        ba = 'A-L'
    elif p.divpage > 0 and skript_ok:
        ba = 'B'
    elif p.divpage > 0:
        ba = 'C'
    else:
        ba = 'F'
    cs = p.meta_cs
    if cs == 'utf-8':
        cs = None
    lines = txt.split('\n')
    ls_n = 0
    ls_ohne = 0
    for i, ln in enumerate(lines):
        if 'localStorage' in ln:
            ls_n += 1
            if not any('try' in x for x in lines[max(0, i - 3):i + 1]):
                ls_ohne += 1
    ist_ab = ba in ('A', 'A-L')
    return {
        'pfad': rel,
        'bytes': len(raw),
        'sha256': hashlib.sha256(raw).hexdigest(),
        'kopie': kop,
        'utf8_roundtrip': rt,
        'bom': raw.startswith(b'\xef\xbb\xbf'),
        'crlf': b'\r\n' in raw,
        'charset_meta': cs,
        'bauart': ba,
        'seitenzahl': n_sp,
        'divpage': p.divpage,
        'seiten_ids': [s['id'] for s in p.seiten] if ist_ab else None,
        'alle_ids': p.alle_ids if ist_ab else None,
        'felder': dict(p.feld),
        'skript': {
            'localStorage_zeilen': ls_n,
            'localStorage_ohne_try': ls_ohne,
            'window_print': txt.count('window.print'),
            'history_pushState': txt.count('history.pushState'),
            'history_replaceState': txt.count('history.replaceState'),
            'confirm': txt.count('confirm('),
            'alert': txt.count('alert('),
            'prompt': txt.count('prompt('),
            'fetch': txt.count('fetch('),
            'XMLHttpRequest': txt.count('XMLHttpRequest'),
        },
        'extern': {
            'rel_src_href': p.rel,
            'protokollrelativ_teilmenge': p.protorel,
            'http_links_link_script': p.http,
            'fonts_googleapis': txt.count('fonts.googleapis'),
        },
    }


def main():
    uebersprungen = []
    kandidaten = []

    def fehler_ordner(e):
        uebersprungen.append((os.path.relpath(getattr(e, 'filename', BFS) or BFS, BFS),
                              'ordner nicht lesbar'))

    for root, dirs, fnames in os.walk(BFS, onerror=fehler_ordner):
        for d in sorted(dirs):
            full = os.path.join(root, d)
            if os.path.islink(full):
                uebersprungen.append((os.path.relpath(full, BFS), 'symlink-Ordner, nicht gefolgt'))
        for fn in sorted(fnames):
            if not fn.lower().endswith(('.html', '.htm')):
                continue
            full = os.path.join(root, fn)
            rel = os.path.relpath(full, BFS).replace(os.sep, '/')
            if os.path.islink(full):
                uebersprungen.append((rel, 'symlink-Datei, nicht gefolgt'))
                continue
            try:
                with open(full, 'rb') as fh:
                    raw = fh.read()
            except OSError as e:
                uebersprungen.append((rel, 'lesefehler: ' + type(e).__name__))
                continue
            kandidaten.append((rel, raw))

    kandidaten.sort(key=lambda x: x[0])
    recs = [baue(rel, raw) for rel, raw in kandidaten]
    sha_count = Counter(r['sha256'] for r in recs)
    for r in recs:
        r['gleich_sha_wie_andere'] = sha_count[r['sha256']] - 1

    with open(os.path.join(HERE, 'inv.jsonl'), 'w', encoding='utf-8') as fh:
        for r in recs:
            fh.write(json.dumps(r, ensure_ascii=False) + '\n')
    with open(os.path.join(HERE, 'inv_uebersprungen.txt'), 'w', encoding='utf-8') as fh:
        for rel, grund in sorted(uebersprungen):
            fh.write(rel + '\t' + grund + '\n')
    print('erfasst: %d' % len(recs))
    print('uebersprungen: %d' % len(uebersprungen))


if __name__ == '__main__':
    main()
