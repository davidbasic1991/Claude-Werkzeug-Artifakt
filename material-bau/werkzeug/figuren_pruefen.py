#!/usr/bin/env python3
# Prueft alle Figuren-Pakete: laedt JSON, zaehlt, sucht verbotene Reste, gibt Groessen aus, schreibt Stichproben als SVG.
import sys, os, re, json, glob, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figuren_lib import *

random.seed(7)
verz = []
for f in sorted(glob.glob(P + "/material-bau/roh/_verz/*.json")):
    verz += json.load(open(f, encoding="utf-8"))
gesamt = 0; dateien = set(); probleme = 0
print("%-28s %6s %9s  %s" % ("Paket", "Anz", "Bytes", "Reste"))
for v in verz:
    n = 0; b = 0; reste = {}; ids = set(); dup = 0; es = []
    for t in v["teile"]:
        pfad = P + "/" + t["datei"]
        dateien.add(pfad)
        gr = os.path.getsize(pfad); b += gr
        if gr > 3_000_000: print("  ZU GROSS", pfad, gr); probleme += 1
        d = json.load(open(pfad, encoding="utf-8"))
        assert d["v"] == 1 and d["paket"] == v["id"], (pfad, d.get("paket"))
        if len(d["eintraege"]) != t["anzahl"]: print("  Anzahl falsch", pfad, len(d["eintraege"]), t["anzahl"]); probleme += 1
        for e in d["eintraege"]:
            n += 1
            if e["id"] in ids: dup += 1
            ids.add(e["id"])
            for k in ("id", "n", "w", "k"):
                if k not in e: print("  Feld fehlt", e.get("id"), k); probleme += 1
            if "s" not in e and "d" not in e: print("  kein s/d", e["id"]); probleme += 1
            for r in rest_pruefen(e.get("s", "")):
                reste[r] = reste.get(r, 0) + 1
            es.append(e)
    if v.get("index"):
        dateien.add(P + "/" + v["index"]); b += os.path.getsize(P + "/" + v["index"])
        ix = json.load(open(P + "/" + v["index"], encoding="utf-8"))
        if len(ix["eintraege"]) != n: print("  Index passt nicht", v["id"], len(ix["eintraege"]), n); probleme += 1
    if n != v["anzahl"]: print("  Verzeichnis-Anzahl falsch", v["id"], n, v["anzahl"]); probleme += 1
    lz = P + "/" + v["lizenzDatei"]
    if not os.path.exists(lz): print("  Lizenzdatei fehlt", lz); probleme += 1
    else: dateien.add(lz)
    gesamt += b
    if reste or dup: probleme += 1
    print("%-28s %6d %9d  %s dup=%d" % (v["id"], n, b, json.dumps(reste) if reste else "-", dup))
    # Stichprobe
    sd = P + "/material-bau/roh/%s/stichprobe" % v["id"]
    os.makedirs(sd, exist_ok=True)
    for alt in glob.glob(sd + "/*.svg") + glob.glob(sd + "/*.png"): os.remove(alt)
    for e in random.sample(es, min(10, len(es))):
        vb = e.get("vb") or v["vb"]
        wurzel = v.get("wurzel", "")
        inner = e["s"]
        farbe = "#2b2b2b"
        svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s" width="256" height="256" %s style="color:%s">' % (vb, wurzel, farbe)
        if v["art"] == "kachel":
            # Kachel zu 2x2 wiederholt zeigen
            w, h = [float(x) for x in vb.split()[2:4]]
            svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %s %s" width="256" height="256" style="color:%s"><rect width="100%%" height="100%%" fill="#f4eee7"/>' % (w * 2, h * 2, farbe)
            for i in range(2):
                for j in range(2):
                    svg += '<g transform="translate(%s %s)">%s</g>' % (i * w, j * h, inner)
            svg += "</svg>"
        else:
            svg += '<rect x="-100000" y="-100000" width="200000" height="200000" fill="#fff" fill-opacity="0"/>' + inner + "</svg>"
        svg = svg.replace("currentColor", farbe)
        fn = re.sub(r"[^A-Za-z0-9_-]", "_", e["id"])[:50]
        open("%s/%s.svg" % (sd, fn), "w", encoding="utf-8").write(svg)
print("Dateien in material/ (Daten + Lizenzen):", len(dateien), " Gesamtgroesse Daten:", gesamt, "Probleme:", probleme)
