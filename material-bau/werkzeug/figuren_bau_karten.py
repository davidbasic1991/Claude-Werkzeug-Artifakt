#!/usr/bin/env python3
# Baut aus Natural Earth (gemeinfrei, GeoJSON 1:50m) einfache SVG-Umrisse: Weltkarte, Kontinente, Laender.
import sys, os, re, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figuren_lib import *

ROH = P + "/material-bau/roh/naturalearth"
HEUTE = "2026-11-28"
K = 3.0  # Bildeinheiten je Grad (Hoehe)

KONT = {"Africa": "Afrika", "Asia": "Asien", "Europe": "Europa", "North America": "Nordamerika", "South America": "Südamerika",
        "Oceania": "Ozeanien", "Antarctica": "Antarktis"}
BOX = {"Europe": (-25, 34, 45, 72), "Asia": (25, -12, 180, 78), "Africa": (-20, -37, 55, 38), "North America": (-170, 5, -50, 84),
       "South America": (-82, -56, -34, 14), "Oceania": (110, -48, 180, 0), "Antarctica": (-180, -90, 180, -60)}

def ringe(geom):
    """Liste von Polygonen; jedes Polygon = Liste von Ringen; jeder Ring = Liste (lon, lat)."""
    if geom["type"] == "Polygon": return [geom["coordinates"]]
    if geom["type"] == "MultiPolygon": return geom["coordinates"]
    return []

def flaeche(r):
    a = 0.0
    for (x1, y1), (x2, y2) in zip(r, r[1:] + r[:1]): a += x1 * y2 - x2 * y1
    return abs(a) / 2

def schwerpunkt(r):
    xs = [p[0] for p in r]; ys = [p[1] for p in r]
    return sum(xs) / len(xs), sum(ys) / len(ys)

def pfad(polys, sx, x0, y0, K=K):
    out = []
    for poly in polys:
        for ring in poly:
            pts = []
            for lon, lat in ring:
                x = round((lon - x0) * sx * K, 1); y = round((y0 - lat) * K, 1)
                if not pts or pts[-1] != (x, y): pts.append((x, y))
            if len(pts) < 3: continue
            s = "M" + " ".join("%s %s" % (zahl_k(x), zahl_k(y)) for x, y in pts) + "Z"
            out.append(s)
    return "".join(out)

def zahl_k(v):
    return ("%g" % v)

def eintrag_aus(polys, name_id, name, woerter, kat, rand=2, schmal=False, wmax=None, mitgrenzen_polys=None, sx_override=None, ziel=None):
    lons = [p[0] for poly in polys for ring in poly for p in ring]; lats = [p[1] for poly in polys for ring in poly for p in ring]
    lo0, lo1, la0, la1 = min(lons), max(lons), min(lats), max(lats)
    sx = sx_override if sx_override else max(0.35, math.cos(math.radians((la0 + la1) / 2)))
    Kl = K
    if ziel: Kl = ziel / max((lo1 - lo0) * sx, (la1 - la0), 0.01)
    d = pfad(polys, sx, lo0, la1, Kl)
    w = (lo1 - lo0) * sx * Kl; h = (la1 - la0) * Kl
    vb = "%s %s %s %s" % (zahl_k(-rand), zahl_k(-rand), zahl_k(round(w + 2 * rand, 1)), zahl_k(round(h + 2 * rand, 1)))
    return {"id": name_id, "n": name, "w": woerter, "k": kat, "vb": vb, "s": '<path d="%s"/>' % d}

def main():
    def lade(datei):
        res = []
        for f in json.load(open(ROH + "/" + datei, encoding="utf-8"))["features"]:
            pr = f["properties"]
            polys = ringe(f["geometry"])
            if not polys: continue
            cont = pr.get("CONTINENT") or pr.get("continent")
            name_de = pr.get("NAME_DE") or pr.get("name_de") or pr.get("NAME") or pr.get("name")
            name_en = pr.get("NAME") or pr.get("name")
            iso = pr.get("ISO_A3") if pr.get("ISO_A3") not in (None, "-99") else pr.get("ADM0_A3")
            res.append({"cont": cont, "de": name_de, "en": name_en, "iso": iso, "polys": polys})
        return res
    laender = lade("ne_50m_admin_0_countries.geojson")
    laender110 = lade("ne_110m_admin_0_countries.geojson")
    out = []
    # Welt: ohne Antarktis, Aussenringe aller Polygone, mit weissen Grenzen
    welt = [l for l in laender110 if l["cont"] not in ("Antarctica", "Seven seas (open ocean)")]
    allp = [p for l in welt for p in l["polys"]]
    e = eintrag_aus(allp, "welt-umriss", "Weltkarte (Umriss)", "world map earth welt erde karte globus umriss land", "Karten", sx_override=0.8)
    out.append(e)
    # Welt mit Grenzen: je Land ein Pfad, weisse Linie
    lons = [p[0] for pl in allp for r in pl for p in r]; lats = [p[1] for pl in allp for r in pl for p in r]
    lo0, la1, la0 = min(lons), max(lats), min(lats)
    s = ""
    for l in welt:
        d = pfad(l["polys"], 0.8, lo0, la1)
        s += '<path d="%s"/>' % d
    ew = eintrag_aus(allp, "welt-grenzen", "Weltkarte (mit Ländergrenzen)", "world map countries borders welt karte laender grenzen staaten", "Karten", sx_override=0.8)
    ew["s"] = '<g stroke="#fff" stroke-width=".25" stroke-linejoin="round">%s</g>' % s
    out.append(ew)
    # Kontinente mit Grenzen
    for c, de in KONT.items():
        b = BOX[c]
        gruppe = []
        for l in (laender if c == "Europe" else laender110):
            if l["cont"] != c and not (c == "Europe" and l["en"] in ("Russia",)): continue
            teile = []
            for poly in l["polys"]:
                lon, lat = schwerpunkt(poly[0])
                if b[0] <= lon <= b[2] and b[1] <= lat <= b[3]: teile.append(poly)
            if teile: gruppe.append(teile)
        if not gruppe: continue
        allp = [p for g in gruppe for p in g]
        lons = [p[0] for pl in allp for r in pl for p in r]; lats = [p[1] for pl in allp for r in pl for p in r]
        lo0, lo1, la0, la1 = min(lons), max(lons), min(lats), max(lats)
        sx = max(0.35, math.cos(math.radians((la0 + la1) / 2)))
        e = eintrag_aus(allp, "kontinent-" + c.lower().replace(" ", "-"), de, "continent kontinent erdteil karte map " + c.lower() + " " + de.lower(), "Karten")
        s = "".join('<path d="%s"/>' % pfad(g, sx, lo0, la1) for g in gruppe)
        e["s"] = '<g stroke="#fff" stroke-width=".25" stroke-linejoin="round">%s</g>' % s
        e["n"] = de + " (mit Ländergrenzen)"
        out.append(e)
        out.append(eintrag_aus(allp, "kontinent-" + c.lower().replace(" ", "-") + "-umriss", de + " (Umriss)", "continent kontinent erdteil karte map umriss " + c.lower() + " " + de.lower(), "Karten"))
    # Einzelne Laender
    ids = set()
    for l in laender:
        if l["cont"] in ("Seven seas (open ocean)", "Antarctica") or not l["de"]: continue
        polys = l["polys"]
        groesste = max(polys, key=lambda p: flaeche(p[0]))
        gc = schwerpunkt(groesste[0]); ga = flaeche(groesste[0])
        keep = []
        for p in polys:
            c = schwerpunkt(p[0]); a = flaeche(p[0])
            dist = math.hypot(c[0] - gc[0], c[1] - gc[1])
            if p is groesste or dist <= 12 or a >= 0.2 * ga: keep.append(p)
        keep = [p for p in keep if flaeche(p[0]) >= 0.02 or p is groesste]
        if not keep: continue
        eid = "land-" + re.sub(r"[^a-z0-9]+", "-", (l["en"] or l["de"]).lower()).strip("-")
        if eid in ids: continue
        ids.add(eid)
        kat = "Karten: " + KONT.get(l["cont"], l["cont"])
        out.append(eintrag_aus(keep, eid, l["de"], ("country land staat karte map " + (l["en"] or "") + " " + l["de"] + " " + (l["iso"] or "")).lower(), kat, ziel=200))
    print("Eintraege", len(out))
    teile, index = schreibe_teile("naturalearth", out)
    txt = open(ROH + "/LICENSE.md", encoding="utf-8").read()
    open(MAT + "/lizenzen/naturalearth.txt", "w", encoding="utf-8").write("Natural Earth (https://www.naturalearthdata.com), Vektordaten 1:50m (Laender, Europa) und 1:110m (Welt, Kontinente) admin_0 countries, aus dem GitHub-Repository nvkelso/natural-earth-vector.\nUmgerechnet in einfache SVG-Umrisse (Plattkarte, 1 Dezimale).\nTerms of Use (naturalearthdata.com/about/terms-of-use, gelesen 2026-11-28): All versions of Natural Earth raster + vector map data found on this website are in the public domain.\n\nLICENSE.md des Repositories:\n" + txt)
    v = {"id": "naturalearth", "name": "Natural Earth: Karten", "reiter": "illustrationen", "art": "flaeche", "anzahl": len(out),
         "vb": "0 0 100 100", "wurzel": 'fill="currentColor"', "teile": teile, "index": index, "sprache": "de",
         "lizenz": "Public Domain", "lizenzDatei": "material/lizenzen/naturalearth.txt", "quelle": "https://www.naturalearthdata.com",
         "urheber": "Natural Earth (Tom Patterson, Nathaniel Vaughn Kelso und Mitwirkende)", "fassung": "natural-earth-vector master, ne_50m_admin_0_countries, Stand 2026-11-28",
         "nennung": None, "geprueft": HEUTE,
         "beleg": "LICENSE.md im Repository: «Everything here is public domain.»; naturalearthdata.com/about/terms-of-use: «All versions of Natural Earth raster + vector map data found on this website are in the public domain.» Umrisse in Plattkarte, Landesgrenzen so, wie Natural Earth sie zeigt."}
    verzeichnis_schreiben("karten", [v])
    print(teile, index)

main()
