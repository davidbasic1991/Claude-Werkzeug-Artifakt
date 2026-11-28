"""SVG saeubern und verkleinern (nur Standardbibliothek). Wird von pikto_bauen.py benutzt.
Starten nie aus dem Download-Ordner; Aufruf: python3 -I pikto_bauen.py"""
import re
import xml.etree.ElementTree as ET
from collections import Counter

SVGNS = 'http://www.w3.org/2000/svg'
XLINK = 'http://www.w3.org/1999/xlink'

ZAEHLER = Counter()   # Protokoll: was wurde verworfen

TAGS = set('g path circle ellipse rect line polyline polygon defs clipPath mask linearGradient radialGradient stop use pattern symbol filter feColorMatrix feBlend feFlood feGaussianBlur feOffset feComposite feMerge feMergeNode feMorphology feComponentTransfer feFuncA feFuncR feFuncG feFuncB feDropShadow text tspan'.split())
PROPS = set('fill fill-opacity fill-rule stroke stroke-width stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset stroke-opacity opacity stop-color stop-opacity clip-rule clip-path display visibility font-family font-size font-weight font-style text-anchor letter-spacing paint-order filter mask flood-color flood-opacity color lighting-color'.split())
ATTRS_OK = PROPS | set('d points x y x1 x2 y1 y2 cx cy r rx ry fx fy width height transform gradientTransform gradientUnits spreadMethod offset patternUnits patternTransform patternContentUnits clipPathUnits maskUnits maskContentUnits filterUnits primitiveUnits href viewBox preserveAspectRatio in in2 result mode values type stdDeviation dx dy tableValues slope intercept amplitude exponent k1 k2 k3 k4 operator radius flood-color overflow'.split())
GEOM3 = set('offset opacity fill-opacity stroke-opacity stop-opacity flood-opacity transform gradientTransform patternTransform stroke-miterlimit values'.split())
FARBATTR = set('fill stroke stop-color flood-color color lighting-color'.split())

NUM = r'-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?'


def fmt(x, nd):
    v = round(float(x), nd)
    if v == 0:
        return '0'
    s = '%.*f' % (nd, v)
    if '.' in s:
        s = s.rstrip('0').rstrip('.')
    if s.startswith('0.'):
        s = s[1:]
    elif s.startswith('-0.'):
        s = '-' + s[2:]
    return s


def join_nums(toks):
    out = []
    prev = None
    for t in toks:
        if prev is None:
            out.append(t)
        elif t.startswith('-'):
            out.append(t)
        elif t.startswith('.') and '.' in prev:
            out.append(t)
        else:
            out.append(' ' + t)
        prev = t
    return ''.join(out)


def pfad_segmente(d):
    """Zerlegt d in Einzelsegmente [(befehl, [zahlen als float])]; Bogenflags als 0/1."""
    argc = {'m': 2, 'l': 2, 'h': 1, 'v': 1, 'c': 6, 's': 4, 'q': 4, 't': 2, 'a': 7, 'z': 0}
    numre = re.compile(NUM)
    i = 0
    n = len(d)
    cmd = None
    vals = []
    segs = []

    def fertig():
        nonlocal vals
        k = argc[cmd.lower()]
        if k == 0:
            return
        while len(vals) >= k:
            segs.append((cmd, vals[:k]))
            vals = vals[k:]
            # implizite Wiederholung: nach m wird es l
            if cmd == 'm':
                pass
    while i < n:
        c = d[i]
        if c in ' ,\t\r\n':
            i += 1
            continue
        if c.isalpha():
            if cmd is not None:
                fertig()
                if vals:
                    raise ValueError('pfad-rest')
            cmd = c
            vals = []
            if c in 'zZ':
                segs.append((c, []))
            i += 1
            continue
        if cmd is None:
            raise ValueError('pfad')
        lc = cmd.lower()
        if lc == 'a' and len(vals) % 7 in (3, 4):
            if c not in '01':
                raise ValueError('flag')
            vals.append(float(c))
            i += 1
        else:
            m = numre.match(d, i)
            if not m:
                raise ValueError('zahl')
            vals.append(float(m.group(0)))
            i = m.end()
        k = argc[lc]
        if k and len(vals) == k:
            segs.append((cmd, vals))
            vals = []
            if cmd == 'm':
                cmd = 'l'
            elif cmd == 'M':
                cmd = 'L'
    if cmd is not None and vals:
        raise ValueError('pfad-rest')
    return segs


def runden_pfad(d, nd):
    segs = pfad_segmente(d)
    S = 10 ** nd
    ox = oy = 0.0      # genauer Punkt
    rx_ = ry_ = 0      # gerundeter Punkt (ganze Einheiten)
    sx = sy = 0.0
    srx = sry = 0
    teile = []         # (buchstabe, [zahlenstrings])

    def z(v):
        return fmt(v / S, nd)

    def rnd(v):
        return int(round(v * S))
    erste = True
    for cmd, v in segs:
        lc = cmd.lower()
        rel = cmd != lc and False or (cmd == lc)
        if lc == 'z':
            teile.append(('z', []))
            ox, oy, rx_, ry_ = sx, sy, srx, sry
            continue
        if erste:
            rel = False if lc == 'm' else rel
            erste = False
        bx, by = (ox, oy) if rel else (0.0, 0.0)
        if lc == 'h':
            ax = bx + v[0]
            ay = oy
            pts = []
        elif lc == 'v':
            ax = ox
            ay = by + v[0]
            pts = []
        elif lc == 'a':
            ax = bx + v[5]
            ay = by + v[6]
            pts = []
        else:
            pts = [(bx + v[i], by + v[i + 1]) for i in range(0, len(v) - 2, 2)] if lc in 'cqs' else []
            ax = bx + v[-2]
            ay = by + v[-1]
        # gerundete absolute Werte
        arx, ary = rnd(ax), rnd(ay)
        if lc == 'a' and v[3] == 1 and max(v[0], v[1]) * S >= 1 and (arx, ary) == (rx_, ry_) and (ax, ay) != (ox, oy):
            # Korrektur 28.11.2026: fast geschlossener grosser Bogen (Vollkreis, Ende nur Bruchteile neben dem Start) wuerde durch das Runden
            # zu Start = Ende und vom Renderer weggelassen. Ende um eine Rundungsstufe in Richtung der echten Abweichung verschieben.
            if abs(ax - ox) >= abs(ay - oy):
                arx += 1 if ax > ox else -1
            else:
                ary += 1 if ay > oy else -1
        prs = [(rnd(px), rnd(py)) for px, py in pts]
        if lc == 'h':
            A = [z(arx)]
            Rl = [z(arx - rx_)]
        elif lc == 'v':
            A = [z(ary)]
            Rl = [z(ary - ry_)]
        elif lc == 'a':
            pre = [fmt(v[0], nd), fmt(v[1], nd), fmt(v[2], 3), str(int(v[3])), str(int(v[4]))]
            A = pre + [z(arx), z(ary)]
            Rl = pre + [z(arx - rx_), z(ary - ry_)]
        else:
            A = []
            Rl = []
            for px, py in prs:
                A += [z(px), z(py)]
                Rl += [z(px - rx_), z(py - ry_)]
            A += [z(arx), z(ary)]
            Rl += [z(arx - rx_), z(ary - ry_)]
        if lc == 'm' and not teile:
            wahl = ('M', A)
        else:
            sa = len(join_nums(A))
            sr = len(join_nums(Rl))
            wahl = (lc.upper(), A) if sa < sr else (lc, Rl)
        teile.append(wahl)
        ox, oy, rx_, ry_ = ax, ay, arx, ary
        if lc == 'm':
            sx, sy, srx, sry = ax, ay, arx, ary
    toks = []
    letzt = None
    for b, zl in teile:
        if b in 'Mmzx' or b != letzt:
            toks.append(('b', b))
        letzt = None if b in 'zZ' else b
        for t in zl:
            toks.append(('n', t))
    res = []
    prev = None
    for k, t in toks:
        if k == 'b':
            res.append(t)
            prev = None
        else:
            if prev is None or t.startswith('-') or (t.startswith('.') and '.' in prev):
                res.append(t)
            else:
                res.append(' ' + t)
            prev = t
    return ''.join(res)


def runden_liste(v, nd):
    toks = [fmt(x, nd) for x in re.findall(NUM, v)]
    return join_nums(toks)


def runden_transform(v, nd):
    """Korrektur 28.11.2026: Matrix-/Skalierungsfaktoren auf 5 Stellen (vorher 3): ein Fehler von 0,0005 im Faktor wird mit den Pfadkoordinaten
    (bis 500 und mehr) malgenommen und verschob Linien um bis zu 0,9 Einheiten (OpenMoji 1f250). Verschiebungen e, f und Winkel wie bisher."""
    def fn(m):
        name, args = m.group(1), m.group(2)
        nums = re.findall(NUM, args)
        if name == 'matrix' and len(nums) == 6:
            q = [fmt(x, 5) for x in nums[:4]] + [fmt(x, nd) for x in nums[4:]]
        elif name == 'scale':
            q = [fmt(x, 5) for x in nums]
        elif name == 'rotate':
            q = [fmt(nums[0], 4)] + [fmt(x, nd) for x in nums[1:]]
        else:
            q = [fmt(x, nd) for x in nums]
        return name + '(' + join_nums(q) + ')'
    return re.sub(r'([a-zA-Z]+)\(([^)]*)\)', fn, v)


def farbe(v):
    def f(m):
        h = m.group(1).lower()
        if h[0] == h[1] and h[2] == h[3] and h[4] == h[5]:
            return '#' + h[0] + h[2] + h[4]
        return '#' + h
    return re.sub(r'#([0-9a-fA-F]{6})(?![0-9a-fA-F])', f, v)


def parse_css(text):
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
    if '@font-face' in text:
        ZAEHLER['font-face-entfernt'] += 1
        text = re.sub(r'@font-face\s*\{.*?\}', '', text, flags=re.S)
    if '@' in text or 'url(' in text.replace('url(#', ''):
        raise ValueError('css-at')
    regeln = []
    for teil in text.split('}'):
        if '{' not in teil:
            if teil.strip():
                raise ValueError('css')
            continue
        sel, dek = teil.split('{', 1)
        decls = []
        for dd in dek.split(';'):
            if ':' in dd:
                k, v = dd.split(':', 1)
                decls.append((k.strip(), v.strip()))
        sels = []
        for s in sel.split(','):
            s = s.strip()
            if not re.match(r'^(\*|[a-zA-Z]+)?(\.[\w-]+)*$', s) or not s:
                raise ValueError('css-sel ' + s)
            sels.append(s)
        regeln.append((sels, decls))
    return regeln


def sel_passt(s, tag, klassen):
    m = re.match(r'^(\*|[a-zA-Z]+)?((?:\.[\w-]+)*)$', s)
    t = m.group(1)
    if t and t != '*' and t != tag:
        return False
    for kl in re.findall(r'\.([\w-]+)', m.group(2)):
        if kl not in klassen:
            return False
    return True


def lokal(tag):
    if tag.startswith('{'):
        ns, n = tag[1:].split('}', 1)
        return ns, n
    return '', tag


class Saeuberer:
    def __init__(self, nd=2, praefix='x'):
        self.nd = nd
        self.praefix = praefix
        self.idmap = {}
        self.regeln = []

    # --- Vorbereitung -------------------------------------------------
    @staticmethod
    def vorbehandeln(s):
        s = re.sub(r'<\?xml.*?\?>', '', s, flags=re.S)
        s = re.sub(r'<!DOCTYPE[^\[>]*(\[.*?\])?\s*>', '', s, flags=re.S)
        s = re.sub(r'<!--.*?-->', '', s, flags=re.S)
        s = re.sub(r'&ns_\w+;', 'urn:x', s)
        if '<!ENTITY' in s:
            raise ValueError('entity')
        return s

    def verweise_sammeln(self, root):
        ref = set()
        for el in root.iter():
            for k, v in el.attrib.items():
                for m in re.finditer(r'url\(\s*#([^)\s]+)\s*\)', v):
                    ref.add(m.group(1))
                if lokal(k)[1] == 'href' and v.startswith('#'):
                    ref.add(v[1:])
            if lokal(el.tag)[1] == 'style' and el.text:
                for m in re.finditer(r'url\(\s*#([^)\s]+)\s*\)', el.text):
                    ref.add(m.group(1))
        return ref

    def neue_id(self, alt):
        if alt not in self.idmap:
            self.idmap[alt] = '%s%s' % (self.praefix, len(self.idmap))
        return self.idmap[alt]

    # --- Hauptweg ------------------------------------------------------
    def saeubern(self, text):
        text = self.vorbehandeln(text)
        root = ET.fromstring(text)
        ns, name = lokal(root.tag)
        if name != 'svg':
            raise ValueError('kein svg')
        # CSS
        for el in root.iter():
            if lokal(el.tag)[1] == 'style':
                self.regeln += parse_css(el.text or '')
        vorhandene = {}
        for el in root.iter():
            i = el.get('id')
            if i is not None:
                vorhandene[i] = True
        ref = self.verweise_sammeln(root)
        self.ref = ref
        vb = root.get('viewBox')
        if not vb:
            w, h = root.get('width'), root.get('height')
            if w and h:
                vb = '0 0 %s %s' % (re.sub('[a-z]+', '', w), re.sub('[a-z]+', '', h))
            else:
                raise ValueError('kein viewBox')
        vb = runden_liste(vb, 3)
        rootattr = self.attribute(root, 'svg')
        for k in ('x', 'y', 'width', 'height', 'viewBox', 'overflow', 'preserveAspectRatio'):
            rootattr.pop(k, None)
        inner = []
        for ch in root:
            self.element(ch, inner, False, rootattr.get('stroke', 'none'))
        return ''.join(inner), vb, rootattr

    def attribute(self, el, tag):
        a = {}
        stil = {}
        klassen = (el.get('class') or '').split()
        for sels, decls in self.regeln:
            if any(sel_passt(s, tag, klassen) for s in sels):
                for k, v in decls:
                    stil[k] = v
        st = el.get('style')
        if st:
            for dd in st.split(';'):
                if ':' in dd:
                    k, v = dd.split(':', 1)
                    stil[k.strip()] = v.strip()
        for k, v in el.attrib.items():
            ns, n = lokal(k)
            if ns not in ('', XLINK):
                ZAEHLER['attr-ns-' + ns[:20]] += 1
                continue
            if n in ('style', 'class') or n.startswith('on') or n.startswith('data-'):
                continue
            if n == 'id':
                if v in self.ref:
                    a['id'] = self.neue_id(v)
                continue
            if n == 'href':
                if not v.startswith('#'):
                    ZAEHLER['href-extern'] += 1
                    continue
                a['href'] = '#' + self.neue_id(v[1:])
                continue
            if n in ATTRS_OK or n in ('viewBox', 'x', 'y', 'width', 'height'):
                a[n] = v
            else:
                ZAEHLER['attr-verworfen-' + n] += 1
        for k, v in stil.items():
            if k in PROPS:
                a[k] = v
            else:
                ZAEHLER['css-verworfen-' + k] += 1
        # Werte pruefen und runden
        for k in list(a.keys()):
            v = a[k]
            if k == 'id' or k == 'href':
                continue
            if 'url(' in v:
                m = re.fullmatch(r'\s*url\(\s*#([^)\s]+)\s*\)\s*(none|[#\w]+)?\s*', v)
                if not m:
                    ZAEHLER['url-verworfen'] += 1
                    del a[k]
                    continue
                a[k] = 'url(#%s)' % self.neue_id(m.group(1))
                continue
            if re.search(r'@import|javascript:|expression\(', v, re.I):
                del a[k]
                continue
            if k == 'font-family':
                # Schriftname wie Arial-BoldMT / ComicSansMS-Bold meint Fettschrift; ohne eingebettete Schrift muss das als font-weight stehen
                # (Korrektur 28.11.2026: vorher ging das Fett beim Ersetzen durch Arial verloren)
                if re.search(r'bold', v, re.I) and 'font-weight' not in a:
                    a['font-weight'] = 'bold'
                a[k] = 'Arial,Helvetica,sans-serif'
                continue
            if k in FARBATTR:
                a[k] = farbe(v.strip())
            elif k == 'd':
                a[k] = runden_pfad(v, self.nd)
            elif k == 'points':
                a[k] = runden_liste(v, self.nd)
            elif k in ('transform', 'gradientTransform', 'patternTransform'):
                a[k] = runden_transform(v, max(self.nd, 3))
            elif k == 'values':
                a[k] = runden_liste(v, 3)
            elif k in GEOM3 and re.fullmatch(NUM, v.strip()):
                a[k] = fmt(v.strip(), 3)
            elif re.fullmatch(NUM, v.strip()):
                a[k] = fmt(v.strip(), max(self.nd, 2))
            elif re.fullmatch(NUM + r'(\s+' + NUM + r')+', v.strip()) and k in ('stroke-dasharray',):
                a[k] = runden_liste(v, max(self.nd, 2))
            elif k == 'stroke-width' or k in ('stdDeviation',):
                a[k] = v.strip()
            else:
                a[k] = v.strip()
        return a

    def element(self, el, out, in_defs, stroke_inh='none'):
        ns, tag = lokal(el.tag)
        if not isinstance(el.tag, str):
            return
        if ns != SVGNS:
            ZAEHLER['elem-fremd-' + ns[:20]] += 1
            return
        if tag == 'style':
            return
        if tag not in TAGS:
            ZAEHLER['elem-verworfen-' + tag] += 1
            return
        a = self.attribute(el, tag)
        in_def = in_defs or tag in ('defs', 'clipPath', 'mask', 'symbol', 'pattern', 'filter')
        if not in_def:
            if a.get('display') == 'none':
                ZAEHLER['display-none'] += 1
                return
            if tag in ('path', 'rect', 'circle', 'ellipse', 'polygon', 'polyline') and a.get('fill') == 'none' \
                    and a.get('stroke', stroke_inh) == 'none':   # Strich wird vererbt (Korrektur 28.11.2026: vorher nur eigenes Attribut)
                ZAEHLER['unsichtbar'] += 1
                return
        if tag == 'use' and 'href' not in a:
            return
        # Kinder
        kin = []
        for ch in el:
            self.element(ch, kin, in_def, a.get('stroke', stroke_inh))
        text = None
        if tag in ('text', 'tspan'):
            text = (el.text or '').strip()
            for ch in el:
                pass
        if tag in ('text', 'tspan') and text:
            kin.insert(0, esc_text(text))
        inhalt = ''.join(kin)
        if tag == 'g':
            if not a:
                out.append(inhalt)
                return
            if not inhalt:
                return
        if tag in ('defs',) and not inhalt:
            return
        attrs = ''.join(' %s="%s"' % (k, esc_attr(v)) for k, v in a.items())
        if inhalt:
            out.append('<%s%s>%s</%s>' % (tag, attrs, inhalt, tag))
        else:
            out.append('<%s%s/>' % (tag, attrs))


def esc_attr(v):
    return v.replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;').replace('>', '&gt;')


def esc_text(v):
    return v.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


VERBOTEN = [r'<script', r'\son\w+\s*=', r'foreignObject', r'href\s*=\s*"\s*(?!#)', r'@import', r'url\(\s*["\']?\s*(?!#)', r'<style', r'javascript:', r'<!ENTITY', r'<image']


def verbotenes(s):
    r = []
    for p in VERBOTEN:
        if re.search(p, s, re.I):
            r.append(p)
    return r
