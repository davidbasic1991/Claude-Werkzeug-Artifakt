#!/usr/bin/env python3
# Gemeinsame Hilfen fuer die Figuren-Pakete: SVG saeubern, verkleinern, Teile schreiben.
# Nur Standardbibliothek. Liest fremde SVG nur als Text, fuehrt nichts aus.
import re, json, os, math
import xml.etree.ElementTree as ET

P = "/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung"
MAT = P + "/material"
VERZ = P + "/material-bau/verzeichnis"

ERLAUBT = set("svg g path rect circle ellipse line polyline polygon defs linearGradient radialGradient stop clipPath mask use pattern symbol".split())
# Elemente, die samt Inhalt verworfen werden
WEG = set("script foreignObject metadata title desc style image text tspan filter animate set animateTransform animateMotion a switch".split())
ATTR_WEG_PRAEFIX = ("inkscape", "sodipodi", "xmlns", "data-", "on", "xml")
ATTR_WEG = set("version enable-background class id xml:space xml:lang baseProfile requiredExtensions requiredFeatures systemLanguage overflow-x overflow-y x y width height".split())
ZAHL = re.compile(r"-?(?:\d+\.\d*|\.\d+|\d+)(?:[eE][-+]?\d+)?")

DEZ = [2]

def zahl(m, dez=None):
    dez = DEZ[0] if dez is None else dez
    s = m.group(0)
    try:
        v = float(s)
    except ValueError:
        return s
    if not math.isfinite(v) or abs(v) > 1e9:
        return s
    r = round(v, dez)
    if r == int(r):
        return str(int(r))
    t = ("%." + str(dez) + "f") % r
    t = t.rstrip("0").rstrip(".")
    if t.startswith("0."): t = t[1:]
    elif t.startswith("-0."): t = "-" + t[2:]
    return t

def runde(s, dez=None):
    """Rundet Zahlen in Werten ohne Flags (transform, points, viewBox, style). Zahl-Anzahl bleibt; fehlt ein Trenner und die neue Zahl beginnt mit '.', wird ein Leerzeichen gesetzt."""
    out = []; pos = 0
    for m in ZAHL.finditer(s):
        out.append(s[pos:m.start()])
        z = zahl(m, dez)
        if z.startswith(".") and out and (not out[-1] or out[-1][-1].isdigit()) and (m.start() == pos or True):
            if out[-1] == "" and len(out) >= 2 and out[-2] and out[-2][-1:].isdigit(): z = " " + z
            elif out[-1] and out[-1][-1].isdigit(): z = " " + z
        out.append(z); pos = m.end()
    out.append(s[pos:])
    return "".join(out)

PFAD_ZAHL = re.compile(r"[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?")
ARGS = {"m": 2, "l": 2, "h": 1, "v": 1, "c": 6, "s": 4, "q": 4, "t": 2, "a": 7, "z": 0}

def pfad_runden(d, dez=None):
    """Zerlegt Pfaddaten in Befehle und Argumente (A/a: Argument 4 und 5 sind Flags aus einem Zeichen),
    rundet nur Zahlen, setzt mit Leerzeichen zusammen. Bei Fehler: Originaltext zurueck (ValueError wird nicht geworfen)."""
    n = len(d); i = 0; teile = []; cmd = None
    def ws():
        nonlocal i
        while i < n and d[i] in " ,\t\r\n": i += 1
    try:
        while True:
            ws()
            if i >= n: break
            c = d[i]
            if c.isalpha():
                cmd = c; i += 1
                teile.append(c)
                if c in "zZ": continue
            elif cmd is None or cmd in "zZ":
                return d
            k = ARGS.get(cmd.lower())
            if k is None: return d
            while True:
                ws()
                if i >= n or d[i].isalpha(): break
                satz = []
                for j in range(k):
                    ws()
                    if cmd.lower() == "a" and j in (3, 4):
                        if i < n and d[i] in "01": satz.append(d[i]); i += 1
                        else: return d
                    else:
                        m = PFAD_ZAHL.match(d, i)
                        if not m: return d
                        i = m.end()
                        v = float(m.group(0))
                        satz.append(zahl(m, dez))
                teile.append(" ".join(satz))
    except Exception:
        return d
    return " ".join(teile)

def esc(v):
    return v.replace('&', '&amp;').replace('<', '&lt;').replace('"', '&quot;')

def ln(tag):
    return tag.split("}")[-1] if "}" in tag else tag

UNTERSTUETZT = [0, 0]  # [verstanden, nicht verstanden]

def css_regeln(text):
    """Regeln der Form .a / tag / tag.a / .a tag / tag tag -> Liste (vorfahr, tag, klasse, text). Rest wird gezaehlt, nicht angewendet."""
    out = []
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    if "@import" in text or "url(http" in text.replace(" ", ""):
        return out
    for sel, body in re.findall(r"([^{}]+)\{([^{}]*)\}", text):
        for sx in sel.split(","):
            toks = sx.strip().split()
            ok = False
            if 1 <= len(toks) <= 2:
                m = re.fullmatch(r"([a-zA-Z][\w-]*)?(?:\.([\w-]+))?", toks[-1])
                if m and (m.group(1) or m.group(2)):
                    anc = None
                    if len(toks) == 2:
                        ma = re.fullmatch(r"([a-zA-Z][\w-]*)?(?:\.([\w-]+))?", toks[0])
                        if ma and (ma.group(1) or ma.group(2)): anc = (ma.group(1), ma.group(2)); ok = True
                    else: ok = True
                    if ok: out.append((anc, m.group(1), m.group(2), body.strip().rstrip(";") + ";"))
            UNTERSTUETZT[0 if ok else 1] += 1
    return out

SCHUTZ = re.compile(r"(#[0-9a-fA-F]+|url\([^)]*\)|rgba?\([^)]*\)|hsla?\([^)]*\))")

def runde_geschuetzt(v):
    """Rundet Zahlen (2 Stellen), laesst Farben (#rrggbb), url(...) und rgb()/hsl() unveraendert."""
    teile = SCHUTZ.split(v)
    return "".join(t if i % 2 else runde(t, 2) for i, t in enumerate(teile))

def style_sauber(st):
    teile = []
    for dekl in st.split(";"):
        if ":" not in dekl: continue
        k, v = dekl.split(":", 1)
        k = k.strip(); v = v.strip()
        if not k or not v: continue
        if "url(" in v and not re.search(r"url\(\s*['\"]?#", v): continue
        if "@import" in v or "javascript" in v.lower() or "expression(" in v.lower(): continue
        if k.startswith("-inkscape") or k.startswith("-sodipodi"): continue
        teile.append(k + ":" + runde_geschuetzt(v))
    return ";".join(teile)

def parse(text):
    text = re.sub(r"<!DOCTYPE[^\[>]*\[.*?\]\s*>", "", text, flags=re.S)
    text = re.sub(r"<!DOCTYPE[^>]*>", "", text, flags=re.S)
    text = re.sub(r"&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)[\w.-]+;", "", text)
    text = re.sub(r"<\?xml[^>]*\?>", "", text)
    return ET.fromstring(text.encode("utf-8"))

class Sauber:
    def __init__(self, praefix):
        self.praefix = praefix
        self.ids = {}
        self.regeln = []
        self.verboten = 0

    def neue_id(self, alt):
        if alt not in self.ids:
            self.ids[alt] = "%s%d" % (self.praefix, len(self.ids) + 1)
        return self.ids[alt]

    def ref(self, wert):
        wert = re.sub(r"url\(\s*['\"]?#([^)'\"\s]+)['\"]?\s*\)", lambda m: "url(#%s)" % self.neue_id(m.group(1)), wert)
        return wert

    def element(self, e, farbe_map=None, anc=()):
        t = ln(e.tag)
        if t in WEG:
            if t in ("script", "foreignObject", "image"): self.verboten += 1
            return ""
        if t not in ERLAUBT:
            return ""
        attrs = []
        cls = e.attrib.get("class", "").split()
        st_extra = ""
        for (ra, rt, rc, body) in self.regeln:
            if rt and rt != t: continue
            if rc and rc not in cls: continue
            if ra is not None and not any((not ra[0] or ra[0] == at) and (not ra[1] or ra[1] in ac) for (at, ac) in anc): continue
            st_extra += body
        for k, v in e.attrib.items():
            k = ln(k) if k.startswith("{") and "xlink" in k else k
            if k.startswith("{"):
                continue
            kl = k.lower()
            if kl in ATTR_WEG and not (kl in ("x", "y", "width", "height") and t in ("rect", "use", "mask", "pattern", "clipPath")):
                if kl == "id":
                    continue
                continue
            if kl.startswith(ATTR_WEG_PRAEFIX):
                continue
            if kl in ("href", "xlink:href") or k == "href":
                if v.startswith("#"):
                    attrs.append(("href", "#" + self.neue_id(v[1:])))
                continue
            if kl == "style":
                continue
            if "javascript" in v.lower():
                continue
            v = self.ref(v)
            if farbe_map: v = farbe_map(kl, v)
            if kl in ("transform", "gradienttransform", "patterntransform"):
                v = runde(v, 4)
            elif t in ("linearGradient", "radialGradient", "stop", "pattern", "mask", "clipPath") and kl in ("x1", "x2", "y1", "y2", "cx", "cy", "r", "fx", "fy", "offset", "x", "y", "width", "height"):
                v = runde(v, 4)
            elif kl == "d":
                v = pfad_runden(v)
            elif kl in ("points", "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height", "offset", "stroke-width", "fx", "fy"):
                v = runde(v)
            attrs.append((k, v))
        st = e.attrib.get("style", "")
        allst = style_sauber((st_extra + st) if (st_extra or st) else "")
        if allst:
            allst = self.ref(allst)
            attrs.append(("style", allst))
        # eigene ID, wenn irgendwo darauf verwiesen wird: Vorab-Durchlauf setzt self.ids
        eid = e.attrib.get("id")
        if eid is not None and eid in self.ids:
            attrs.insert(0, ("id", self.ids[eid]))
        a = "".join(' %s="%s"' % (k, esc(v)) for k, v in attrs)
        inner = "".join(self.element(c, farbe_map, anc + ((t, cls),)) for c in e)
        txt = ""
        if t == "svg": return inner
        if not inner and t in ("g", "defs"):
            return ""
        if inner:
            return "<%s%s>%s</%s>" % (t, a, inner, t)
        return "<%s%s/>" % (t, a)

    def vorab(self, root):
        """Findet alle Verweise (#id), damit nur benutzte IDs bleiben."""
        for e in root.iter():
            for k, v in e.attrib.items():
                for m in re.finditer(r"url\(\s*['\"]?#([^)'\"\s]+)", v):
                    self.neue_id(m.group(1))
                if k.endswith("href") and v.startswith("#"):
                    self.neue_id(v[1:])
            if ln(e.tag) == "style" and e.text:
                for m in re.finditer(r"url\(\s*['\"]?#([^)'\"\s]+)", e.text):
                    self.neue_id(m.group(1))
        for e in root.iter():
            if ln(e.tag) == "style" and e.text:
                self.regeln += css_regeln(e.text)

def svg_zu_eintrag(text, praefix, farbe_map=None, max_bytes=60000):
    """Gibt (viewBox, innen) zurueck oder wirft ValueError."""
    root = parse(text)
    if ln(root.tag) != "svg":
        raise ValueError("kein svg")
    s = Sauber(praefix)
    s.vorab(root)
    vb = root.attrib.get("viewBox") or root.attrib.get("viewbox")
    w = root.attrib.get("width", ""); h = root.attrib.get("height", "")
    def num(x):
        m = re.match(r"\s*(-?[\d.]+)", x or "")
        return float(m.group(1)) if m else None
    if vb:
        vb = " ".join(zahl(re.match(r".*", p)) if False else runde(p) for p in re.split(r"[\s,]+", vb.strip()))
    elif num(w) and num(h):
        vb = "0 0 %s %s" % (runde(str(num(w))), runde(str(num(h))))
    else:
        vb = None
    # Wurzel-Attribute, die Darstellung beeinflussen, in eine Gruppe
    pres = []
    for k in ("fill", "stroke", "stroke-width", "opacity", "fill-opacity", "transform", "fill-rule", "stroke-linecap", "stroke-linejoin", "clip-rule"):
        if k in root.attrib:
            pres.append(' %s="%s"' % (k, runde(s.ref(root.attrib[k]))))
    rst = style_sauber(root.attrib.get("style", ""))
    if rst: pres.append(' style="%s"' % s.ref(rst))
    inner = "".join(s.element(c, farbe_map, ((ln(root.tag), (root.attrib.get("class", "").split())),)) for c in root)
    if not inner:
        raise ValueError("leer")
    if pres:
        inner = "<g%s>%s</g>" % ("".join(pres), inner)
    if len(inner.encode("utf-8")) > max_bytes:
        raise ValueError("zu gross %d" % len(inner))
    return vb, inner, s.verboten

VERBOTEN = [r"<script", r"\son\w+\s*=", r"foreignObject", r'href="http', r"href='http", r"@import", r"url\(\s*['\"]?http", r"javascript:", r"<image", r"<style"]

def rest_pruefen(s):
    return [p for p in VERBOTEN if re.search(p, s, re.I)]

def kompakt(o):
    return json.dumps(o, ensure_ascii=False, separators=(",", ":"))

def schreibe_teile(paket, eintraege, grenze=3_000_000, teil_ab=1_500_000, kategorie_feld="k"):
    """Schreibt material/<paket>.json oder Teile + Index. Gibt (teile, index_pfad) zurueck."""
    os.makedirs(MAT, exist_ok=True)
    import glob as _g
    for alt in _g.glob("%s/%s-[0-9][0-9].json" % (MAT, paket)) + _g.glob("%s/%s.json" % (MAT, paket)) + _g.glob("%s/%s.index.json" % (MAT, paket)):
        os.remove(alt)
    gesamt = len(kompakt(eintraege).encode("utf-8"))
    if gesamt <= teil_ab:
        pfad = "%s/%s.json" % (MAT, paket)
        open(pfad, "w", encoding="utf-8").write(kompakt({"v": 1, "paket": paket, "eintraege": eintraege}))
        return [{"datei": "material/%s.json" % paket, "anzahl": len(eintraege)}], None
    # nach Kategorie schneiden, Teile bis grenze fuellen
    nach = {}
    for e in eintraege: nach.setdefault(e.get(kategorie_feld, ""), []).append(e)
    teile = []; akt = []; gr = 0
    for kat in sorted(nach):
        for e in nach[kat]:
            b = len(kompakt(e).encode("utf-8")) + 1
            if akt and gr + b > grenze * 0.9:
                teile.append(akt); akt = []; gr = 0
            akt.append(e); gr += b
    if akt: teile.append(akt)
    out = []; idx = []
    for i, t in enumerate(teile, 1):
        name = "%s-%02d" % (paket, i)
        open("%s/%s.json" % (MAT, name), "w", encoding="utf-8").write(kompakt({"v": 1, "paket": paket, "eintraege": t}))
        out.append({"datei": "material/%s.json" % name, "anzahl": len(t)})
        for e in t: idx.append([e["id"], e["n"], e.get("w", ""), e.get("k", ""), i - 1])   # Teilnummer zählt ab 0 (Stelle in «teile», so liest 98b-material.js R.ausIndex)
    ip = "material/%s.index.json" % paket
    open("%s/%s.index.json" % (MAT, paket), "w", encoding="utf-8").write(kompakt({"v": 1, "paket": paket, "teile": [o["datei"] for o in out], "eintraege": idx}))
    return out, ip

def verzeichnis_schreiben(name, liste):
    d = P + "/material-bau/roh/_verz"
    os.makedirs(d, exist_ok=True)
    open("%s/%s.json" % (d, name), "w", encoding="utf-8").write(json.dumps(liste, ensure_ascii=False, indent=1))
