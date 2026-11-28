"""Unabhaengige Pruefung Punkt 1: jedes Bild in material/ gegen seine Rohdatei, Zahl fuer Zahl.
Benutzt NICHT pikto_lib (eigener Pfadleser), damit ein Fehler im Bauweg nicht im Pruefer wiederkehrt.
Vergleich: Pfade (Befehlsfolge, Argumentzahl, Bogen-Flags exakt, jede Koordinate als ABSOLUTER Wert innerhalb
der Rundungsstufe), Kreise/Rechtecke/Linien/Polygone/Verlaeufe (Zahlen), Transformationen, viewBox.
Aufruf: python3 -I pikto_vergleich_zahlen.py [paket ...]   -> roh/pikto-pruefung/zahlen-<paket>.json, abbildung.json
Liest nur Daten."""
import sys, os, re, json, csv, difflib, collections
import xml.etree.ElementTree as ET

P = '/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung'
R = P + '/material-bau/roh'
OUT = R + '/pikto-pruefung'
ND = dict(mulberry=0, openmoji=1, fluent=2, twemoji=2)
TEILE = dict(mulberry=8, openmoji=5, fluent=2, twemoji=2)

NUM = re.compile(r'[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?')


def norm(hexs):
    return '-'.join('%x' % int(t, 16) for t in re.split(r'[-_ ]', hexs.lower()) if t and t != 'fe0f')


# ------------------------------------------------------------------ Rohdatei je id
def rohkarte(pak):
    m = {}
    if pak == 'mulberry':
        base = R + '/mulberry/x/mulberry-symbols-master'
        for r in csv.DictReader(open(base + '/scripts/data/symbol-info.csv', encoding='utf-8')):
            m[r['symbol-en']] = '%s/EN/%s.svg' % (base, r['symbol-en'])
    elif pak == 'openmoji':
        d = R + '/openmoji/x/package/color/svg'
        for f in os.listdir(d):
            if f.endswith('.svg'):
                m[norm(f[:-4])] = d + '/' + f
    elif pak == 'twemoji':
        d = R + '/twemoji/x/twemoji-main/assets/svg'
        for f in os.listdir(d):
            if re.fullmatch(r'[0-9a-f-]+\.svg', f):
                m[norm(f[:-4])] = d + '/' + f
    elif pak == 'fluent':
        base = R + '/fluent/x/fluentui-emoji-main/assets'
        for name in sorted(os.listdir(base)):
            dp = base + '/' + name
            meta = json.load(open(dp + '/metadata.json', encoding='utf-8'))
            fp = dp + '/Flat' if os.path.isdir(dp + '/Flat') else dp + '/Default/Flat'
            if not os.path.isdir(fp):
                continue
            svgs = [x for x in os.listdir(fp) if x.endswith('.svg')]
            if len(svgs) == 1:
                m.setdefault(norm(meta['unicode']), fp + '/' + svgs[0])
    return m


def lade_material(pak):
    res = []
    for i in range(1, TEILE[pak] + 1):
        d = json.load(open('%s/material/%s-%02d.json' % (P, pak, i), encoding='utf-8'))
        for e in d['eintraege']:
            res.append((e, i))
    return res


# ------------------------------------------------------------------ eigener Pfadleser
ARGC = dict(m=2, l=2, h=1, v=1, c=6, s=4, q=4, t=2, a=7, z=0)


def lies_pfad(d):
    """-> Liste (BEFEHL gross, [absolute Zahlen]); Bogen: [rx, ry, rot, f1, f2, x, y]. Wirft ValueError."""
    i, n = 0, len(d)
    cmd = None
    args = []
    out = []
    cx = cy = sx = sy = 0.0
    first = True

    def emit():
        nonlocal cx, cy, sx, sy, cmd, args, first
        lc = cmd.lower()
        rel = cmd.islower()
        a = args
        if lc == 'm':
            x, y = (cx + a[0], cy + a[1]) if (rel and not first) else (a[0], a[1])
            out.append(('M' if True else '', [x, y]))
            cx, cy = x, y
            sx, sy = x, y
            first = False
        elif lc == 'l' or lc == 't':
            x, y = (cx + a[0], cy + a[1]) if rel else (a[0], a[1])
            out.append((lc.upper(), [x, y]))
            cx, cy = x, y
        elif lc == 'h':
            x = cx + a[0] if rel else a[0]
            out.append(('H', [x]))
            cx = x
        elif lc == 'v':
            y = cy + a[0] if rel else a[0]
            out.append(('V', [y]))
            cy = y
        elif lc in 'cs q'.replace(' ', ''):
            k = len(a)
            v = []
            for j in range(0, k, 2):
                v += [(cx + a[j]) if rel else a[j], (cy + a[j + 1]) if rel else a[j + 1]]
            out.append((lc.upper(), v))
            cx, cy = v[-2], v[-1]
        elif lc == 'a':
            x, y = (cx + a[5], cy + a[6]) if rel else (a[5], a[6])
            out.append(('A', [a[0], a[1], a[2], a[3], a[4], x, y]))
            cx, cy = x, y
        args = []

    while i < n:
        c = d[i]
        if c in ' ,\t\r\n':
            i += 1
            continue
        if c.isalpha():
            if args:
                raise ValueError('unvollstaendiges Argument vor ' + c)
            if c in 'zZ':
                out.append(('Z', []))
                cx, cy = sx, sy
                cmd = c
                i += 1
                continue
            if c.lower() not in ARGC:
                raise ValueError('unbekannter Befehl ' + c)
            cmd = c
            i += 1
            continue
        if cmd is None or cmd in 'zZ':
            raise ValueError('Zahl ohne Befehl')
        lc = cmd.lower()
        if lc == 'a' and len(args) in (3, 4):
            if c not in '01':
                raise ValueError('Bogen-Flag ungueltig')
            args.append(float(c))
            i += 1
        else:
            m = NUM.match(d, i)
            if not m:
                raise ValueError('Zahl erwartet bei %d' % i)
            args.append(float(m.group(0)))
            i = m.end()
        if len(args) == ARGC[lc]:
            emit()
            if cmd == 'm':
                cmd = 'l'
            elif cmd == 'M':
                cmd = 'L'
    if args:
        raise ValueError('Rest ohne Befehl')
    return out


def startpunkte(seg):
    """Startpunkt je Segment (absolut)."""
    res = []
    cx = cy = sx = sy = 0.0
    for c, v in seg:
        res.append((cx, cy))
        if c == 'M':
            cx, cy = v
            sx, sy = cx, cy
        elif c in 'LT':
            cx, cy = v
        elif c == 'H':
            cx = v[0]
        elif c == 'V':
            cy = v[0]
        elif c == 'Z':
            cx, cy = sx, sy
        else:
            cx, cy = v[-2], v[-1]
    return res


def vergleiche_pfad(draw, dout, nd):
    """-> None wenn gleich, sonst Text der ersten Abweichung."""
    try:
        a = lies_pfad(draw)
    except ValueError as e:
        return 'roh unlesbar: %s' % e
    try:
        b = lies_pfad(dout)
    except ValueError as e:
        return 'neu unlesbar: %s' % e
    if len(a) != len(b):
        return 'Segmentzahl %d gegen %d' % (len(a), len(b))
    tol = 0.5 * 10 ** (-nd) + 1e-6
    st = startpunkte(a)
    for k, ((ca, va), (cb, vb)) in enumerate(zip(a, b)):
        if ca != cb:
            return 'Segment %d: Befehl %s gegen %s' % (k, ca, cb)
        if len(va) != len(vb):
            return 'Segment %d (%s): Argumentzahl %d gegen %d' % (k, ca, len(va), len(vb))
        for j, (x, y) in enumerate(zip(va, vb)):
            if ca == 'A' and j in (3, 4):
                if x != y:
                    return 'Segment %d: Bogen-Flag %d: %s gegen %s' % (k, j, x, y)
                continue
            t = 0.0006 if (ca == 'A' and j == 2) else tol
            if ca == 'A' and j in (5, 6) and va[3] == 1 and max(va[0], va[1]) >= 10 ** (-nd) \
                    and abs(va[5] - st[k][0]) < 0.5 * 10 ** (-nd) and abs(va[6] - st[k][1]) < 0.5 * 10 ** (-nd):
                t = 1.5 * 10 ** (-nd) + 1e-6   # bewusste Verschiebung des Endpunkts eines fast geschlossenen grossen Bogens um eine Stufe
            if abs(x - y) > t:
                return 'Segment %d (%s) Argument %d: %.4f gegen %.4f (Abw. %.4f > %.4f)' % (k, ca, j, x, y, abs(x - y), t)
    return None


# ------------------------------------------------------------------ Elementfolge
GEO = 'cx cy r rx ry x y width height x1 y1 x2 y2 fx fy offset points transform gradientTransform patternTransform stroke-width opacity fill-opacity stroke-opacity'.split()
SHAPES = set('path circle ellipse rect line polyline polygon text tspan use linearGradient radialGradient stop pattern clipPath mask filter feGaussianBlur feOffset feColorMatrix'.split())


def vorbehandeln(s):
    s = re.sub(r'<\?xml.*?\?>', '', s, flags=re.S)
    s = re.sub(r'<!DOCTYPE[^\[>]*(\[.*?\])?\s*>', '', s, flags=re.S)
    s = re.sub(r'<!--.*?-->', '', s, flags=re.S)
    s = re.sub(r'&ns_\w+;', 'urn:x', s)
    return s


def elemente(root):
    res = []
    for el in root.iter():
        if not isinstance(el.tag, str):
            continue
        t = el.tag.split('}')[-1]
        if t not in SHAPES:
            continue
        at = {}
        for k, v in el.attrib.items():
            k2 = k.split('}')[-1]
            if k2 == 'd' or k2 in GEO:
                at[k2] = v
        # Hinweis auf Unsichtbarkeit (nur Attribut, CSS bleibt dem Bildvergleich)
        res.append((t, at, el.get('display') == 'none' or (el.get('fill') == 'none' and el.get('stroke') in (None, 'none')
                                                              and el.get('style') is None and el.get('class') is None)))
    return res


def schluessel(t, at):
    if t == 'path' and 'd' in at:
        try:
            return 'path:' + ''.join(c for c, _ in lies_pfad(at['d']))
        except ValueError:
            return 'path:?'
    return t + ':' + ','.join(sorted(k for k in at if k != 'd'))


def zahlen(v):
    return [float(x) for x in NUM.findall(v)]


def vergleiche_elemente(raw_svg, e_s, vb_neu, nd, probleme):
    try:
        rr = ET.fromstring(vorbehandeln(raw_svg))
    except ET.ParseError as ex:
        probleme.append('Rohdatei nicht lesbar: %s' % ex)
        return None
    try:
        rn = ET.fromstring('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">%s</svg>' % e_s)
    except ET.ParseError as ex:
        probleme.append('Eintrag nicht lesbar: %s' % ex)
        return None
    A = elemente(rr)
    B = elemente(rn)
    # Greedy-Teilfolge: jedes Element des Eintrags muss in Dokumentreihenfolge ein Gegenstueck in der Rohdatei haben,
    # das in Tag, Befehlsfolge, Attributmenge und jeder Zahl (innerhalb der Rundungsstufe) uebereinstimmt.
    # Das linkeste Zuordnen ist fuer "ist Teilfolge" optimal.
    j = 0
    benutzt = set()
    paare = 0
    for tb, ab, _ in B:
        gef = None
        for q in range(j, len(A)):
            if A[q][0] == tb and not paar_probleme(A[q][1], ab, tb, nd):
                gef = q
                break
        if gef is None:
            # naechstliegendes Roh-Element gleicher Art fuer die Meldung
            kb = schluessel(tb, ab)
            kand = [x for x in A[j:] if x[0] == tb and schluessel(x[0], x[1]) == kb] or [x for x in A[j:] if x[0] == tb]
            if kand:
                pp = paar_probleme(kand[0][1], ab, tb, nd)
                probleme.append('%s ohne passendes Roh-Element: %s' % (tb, '; '.join(pp[:2])[:200]))
            else:
                probleme.append('%s ohne Roh-Element gleicher Art' % tb)
        else:
            benutzt.add(gef)
            j = gef + 1
            paare += 1
    rest = [x for q, x in enumerate(A) if q not in benutzt]
    nur_roh = len(rest)
    nur_roh_sichtbar = sum(1 for x in rest if not x[2])
    return dict(paare=paare, nur_roh=nur_roh, nur_roh_sichtbar=nur_roh_sichtbar, roh_el=len(A), neu_el=len(B))


def paar_probleme(aa, ab, ta, nd):
    probleme = []
    tolg = 0.5 * 10 ** (-max(nd, 2)) + 1e-6
    if set(aa) - set(ab):
        # Attribute der Rohdatei muessen bleiben; zusaetzliche im Eintrag stammen aus class/style (CSS wird zu Attributen)
        probleme.append('Attribut fehlt im Eintrag: %s' % sorted(set(aa) - set(ab)))
        return probleme
    for k in aa:
        if k == 'd':
            r = vergleiche_pfad(aa[k], ab[k], nd)
            if r:
                probleme.append('path d: ' + r)
        elif k == 'points':
            x, y = zahlen(aa[k]), zahlen(ab[k])
            if len(x) != len(y) or any(abs(p - q) > 0.5 * 10 ** (-nd) + 1e-6 for p, q in zip(x, y)):
                probleme.append('%s points weicht ab' % ta)
        else:
            x, y = zahlen(aa[k]), zahlen(ab[k])
            t = 0.5e-3 + 1e-6 if (k in ('offset', 'opacity') or 'opacity' in k) else tolg
            if k in ('transform', 'gradientTransform', 'patternTransform'):
                t = 0.5 * 10 ** (-max(nd, 3)) + 1e-6
            ts = [t] * len(x)
            if k in ('transform', 'gradientTransform', 'patternTransform') and re.match(r'\s*matrix', aa[k]) and len(x) == 6:
                ts[:4] = [0.5e-5 + 1e-9] * 4   # Faktoren a-d auf 5 Stellen (Korrektur 28.11.2026)
            if len(x) != len(y) or any(abs(p - q) > tt for p, q, tt in zip(x, y, ts)):
                probleme.append('%s %s: %r gegen %r' % (ta, k, aa[k][:40], ab[k][:40]))
    return probleme


def roh_vb(raw):
    m = re.search(r'<svg\b[^>]*>', raw, re.S)
    tag = m.group(0) if m else ''
    v = re.search(r'\sviewBox\s*=\s*"([^"]*)"', tag)
    if v:
        return zahlen(v.group(1))
    w = re.search(r'\swidth\s*=\s*"([^"]*)"', tag)
    h = re.search(r'\sheight\s*=\s*"([^"]*)"', tag)
    if w and h:
        return [0.0, 0.0] + zahlen(w.group(1))[:1] + zahlen(h.group(1))[:1]
    return None


def pruefe(pak):
    nd = ND[pak]
    karte = rohkarte(pak)
    mat = lade_material(pak)
    # Standard-vb aus Verzeichnis
    verz = {v['id']: v for v in json.load(open(P + '/material-bau/verzeichnis/piktogramme.json', encoding='utf-8'))}
    vb0 = verz[pak]['vb']
    erg = []
    abb = []
    kein_roh = []
    ids = collections.Counter(e['id'] for e, _ in mat)
    dop = [i for i, c in ids.items() if c > 1]
    for e, teil in mat:
        pid = e['id']
        rp = karte.get(pid)
        if not rp:
            kein_roh.append(pid)
            continue
        abb.append([pid, rp[len(P) + 1:], teil])
        raw = open(rp, encoding='utf-8').read()
        probleme = []
        vb = e.get('vb', vb0)
        rv = roh_vb(raw)
        if rv is None:
            probleme.append('Rohdatei ohne viewBox/Groesse')
        else:
            nv = zahlen(vb)
            if len(rv) != 4 or len(nv) != 4 or any(abs(p - q) > 0.0006 for p, q in zip(rv, nv)):
                probleme.append('viewBox roh %s gegen neu %s' % (rv, nv))
        info = vergleiche_elemente(raw, e['s'], vb, nd, probleme)
        erg.append(dict(id=pid, probleme=probleme[:8], np=len(probleme), info=info))
    return erg, abb, kein_roh, dop


if __name__ == '__main__':
    pakete = sys.argv[1:] or ['mulberry', 'openmoji', 'fluent', 'twemoji']
    os.makedirs(OUT, exist_ok=True)
    allabb = {}
    if os.path.exists(OUT + '/abbildung.json'):
        allabb = json.load(open(OUT + '/abbildung.json', encoding='utf-8'))
    for pak in pakete:
        erg, abb, kein, dop = pruefe(pak)
        allabb[pak] = abb
        json.dump(erg, open(OUT + '/zahlen-%s.json' % pak, 'w', encoding='utf-8'), ensure_ascii=False)
        bad = [x for x in erg if x['np']]
        nr = [x for x in erg if x['info'] and x['info']['nur_roh']]
        nrs = [x for x in erg if x['info'] and x['info']['nur_roh_sichtbar']]
        print(pak, 'Eintraege', len(erg), 'ohne Rohdatei', len(kein), 'doppelte ids', len(dop), 'mit Zahlenabweichung', len(bad),
              'mit Roh-Elementen ohne Gegenstueck', len(nr), '(davon nicht offensichtlich unsichtbar', len(nrs), ')')
        c = collections.Counter(p.split(':')[0][:30] for x in bad for p in x['probleme'])
        print('  Arten', c.most_common(8))
        for x in bad[:6]:
            print('  ', x['id'], x['probleme'][:2])
        if kein:
            print('  ohne Roh:', kein[:10])
    json.dump(allabb, open(OUT + '/abbildung.json', 'w', encoding='utf-8'), ensure_ascii=False)
