#!/usr/bin/env python3
# Baut die Muster-Pakete: Hero Patterns (CC BY 4.0), Pattern Monster (MIT), Kenney Pattern Pack (CC0).
# Liest JS/JSON nur als Text. Nichts wird ausgefuehrt.
import sys, os, re, json, glob, urllib.parse, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figuren_lib import *

ROH = P + "/material-bau/roh"
HEUTE = "2026-11-28"

def kat_hero(name):
    n = name.lower()
    reg = [("Linien und Raster", "line stripe grid paper graph diagonal zig wave tile floor brick wall plus cross tic dot polka lined hatch"),
           ("Natur", "leaf flower rain cloud wind snow moon star autumn bamboo bubble jupiter topograph"),
           ("Formen", "circle square triangle hexagon diamond box dominos shape cutout dots")]
    for k, ws in reg:
        if any(w in n for w in ws.split()): return k
    return "Weitere Muster"

def hero():
    t = open(ROH + "/heropatterns/x/package/dist/hero-patterns.es.js", encoding="utf-8").read()
    ex = t[t.rindex("export{"):]
    namen = dict((a, b) for a, b in re.findall(r"(\w+) as (\w+)", ex))
    out = []
    for m in re.finditer(r'(\w+)=\(l="#[0-9a-fA-F]{3,8}",h=([\d.]+)\)=>"url\(\'data:image/svg\+xml,(.*?)\'\)"', t, flags=re.S):
        kurz, h, body = m.group(1), m.group(2), m.group(3)
        body = re.sub(r'"\)?\.concat\((c\(l\)|h)\)?,?"?', lambda m: "@@C@@" if m.group(1) == "c(l)" else "@@H@@", body)
        svg = urllib.parse.unquote(body)
        svg = svg.replace("#@@C@@", "currentColor").replace("@@C@@", "currentColor").replace("@@H@@", h)
        out.append((kurz, svg))
    ergebnis = []
    for kurz, svg in out:
        name = [b for a, b in namen.items() if a == kurz]
        if not name: continue
        camel = name[0]
        mm = re.match(r"<svg([^>]*)>(.*)</svg>", svg, flags=re.S)
        if not mm: print("nicht lesbar", camel); continue
        at, inner = mm.groups()
        vb = re.search(r'viewBox="([^"]+)"', at).group(1)
        fo = re.search(r'fill-opacity="([\d.]+)"', svg)
        fillop = fo.group(1) if fo else "1"
        # <svg ... fill=currentColor fill-opacity=...> -> Gruppe
        inner = inner.strip()
        g = '<g fill="currentColor" fill-opacity="%s">%s</g>' % (runde(fillop), inner)
        g = g.replace(' fill="currentColor" fill-opacity="%s"' % fillop, "", 0)
        g = re.sub(r'(<[a-z]+) fill="currentColor"(?= fill-opacity="[\d.]+")', r"\1", g) if False else g
        g = runde(g) if False else g
        ident = re.sub(r"([A-Z])", lambda x: "-" + x.group(1).lower(), camel)
        titel = re.sub(r"([A-Z])", lambda x: " " + x.group(1), camel); titel = titel[0].upper() + titel[1:]
        ergebnis.append({"id": ident, "n": titel, "w": "hero pattern background muster hintergrund " + ident.replace("-", " "),
                         "k": kat_hero(ident), "vb": vb, "s": g})
    ergebnis.sort(key=lambda e: e["n"])
    return ergebnis

def kachel_zahl(s):
    return runde(s)

def monster():
    t = open(glob.glob(ROH + "/patternmonster/x/*/src/routes/_index.js")[0], encoding="utf-8").read()
    d = json.loads(t[t.index("["):t.rindex("]") + 1])
    out = []
    for p in d:
        layers = p["path"].split("~")
        mode = p["mode"]
        teile = []
        for i, l in enumerate(layers):
            op = [1, .7, .45, .3, .2][min(i, 4)]
            l = re.sub(r"\s*/>", "/>", l.replace("'", '"'))
            attrs = ' fill="currentColor"' if mode == "fill" else (' fill="none" stroke="currentColor" stroke-width="1"' + (' stroke-linecap="round" stroke-linejoin="round"' if mode == "stroke-join" else ""))
            if op != 1: attrs += ' opacity="%s"' % ("%g" % op).lstrip("0")
            l = re.sub(r"<(\w+)", lambda m: "<%s%s" % (m.group(1), attrs), l, count=1)
            teile.append(l)
        inner = re.sub(r' d="([^"]*)"', lambda mm: ' d="%s"' % pfad_runden(mm.group(1)), "".join(teile))
        w = runde(str(p["width"])); h = runde(str(p["height"]))
        titel = p["title"]
        tags = " ".join(p.get("tags", []))
        grp = titel.split(" - ")[0]
        out.append({"id": p["slug"], "n": titel, "w": ("pattern monster muster background " + tags + " " + titel).lower(),
                    "k": grp, "vb": "0 0 %s %s" % (w, h), "s": inner})
    return out

def kenney_muster():
    out = []
    for f in sorted(glob.glob(ROH + "/kenney/pattern-pack/x/Vector/pattern_*.svg")):
        t = open(f, encoding="utf-8").read()
        nr = int(re.search(r"pattern_(\d+)", f).group(1))
        d = [dd for dd in re.findall(r'<path stroke="none" fill="(#[0-9A-Fa-f]{6})" d="([^"]+)"', t)]
        schwarz = [pfad_runden(dd) for c, dd in d if c.upper() == "#000000"]
        if not schwarz: continue
        inner = '<path fill="currentColor" d="%s"/>' % " ".join(schwarz)
        wh = re.search(r'width="(\d+)" height="(\d+)"', t)
        vb = "0 0 %s %s" % wh.groups() if wh else "0 0 64 64"
        out.append({"id": "muster-%02d" % nr, "n": "Muster %d" % nr, "w": "kenney pattern muster tile kachel hintergrund schwarz weiss", "k": "Schwarz-Weiss", "vb": vb, "s": inner})
    return out

def lizenz_schreiben(pid, text):
    os.makedirs(MAT + "/lizenzen", exist_ok=True)
    open(MAT + "/lizenzen/%s.txt" % pid, "w", encoding="utf-8").write(text)

def eintrag(pid, name, es, lizenz, quelle, urheber, fassung, nennung, beleg, sprache="en", vb="0 0 100 100"):
    teile, index = schreibe_teile(pid, es)
    return {"id": pid, "name": name, "reiter": "muster", "art": "kachel", "anzahl": len(es), "vb": vb,
            "wurzel": "", "teile": teile, "index": index, "sprache": sprache, "lizenz": lizenz,
            "lizenzDatei": "material/lizenzen/%s.txt" % pid, "quelle": quelle, "urheber": urheber,
            "fassung": fassung, "nennung": nennung, "geprueft": HEUTE, "beleg": beleg}

def main():
    verz = []
    h = hero()
    lizenz_schreiben("heropatterns", """Hero Patterns von Steve Schoger
Quelle: https://heropatterns.com
Lizenz der Muster: Creative Commons Namensnennung 4.0 International (CC BY 4.0), https://creativecommons.org/licenses/by/4.0/
Belegt: Fusszeile von heropatterns.com zeigt «CC BY 4.0» mit diesem Link (gelesen 2026-11-28); Urheber: Steve Schoger.
Der npm-Code (hero-patterns 2.1.0, MIT, Copyright (c) 2016 Alec Lomas) ist nur das Verpackungsprogramm; die Muster selbst stehen unter CC BY 4.0.
Namensnennung verlangt: Urheber nennen, Lizenz nennen, Link zur Lizenz, Aenderungen angeben (hier: Farbe und Deckkraft angepasst).

""" + open(ROH + "/heropatterns/cc-by-4.0.txt", encoding="utf-8").read())
    verz.append(eintrag("heropatterns", "Hero Patterns", h, "CC-BY-4.0", "https://heropatterns.com", "Steve Schoger", "npm hero-patterns@2.1.0 (Muster-Stand der Webseite 2026-11-28)",
        "Muster: Hero Patterns von Steve Schoger, CC BY 4.0 (farblich angepasst)",
        "Fusszeile heropatterns.com: «CC BY 4.0» mit Link creativecommons.org/licenses/by/4.0/; npm-Paket hero-patterns@2.1.0 enthaelt nur MIT-Code (LICENSE, Alec Lomas)", vb="0 0 100 100"))
    m = monster()
    ml = open(glob.glob(ROH + "/patternmonster/x/*/LICENSE.md")[0], encoding="utf-8").read()
    lizenz_schreiben("patternmonster", """Pattern Monster (pattern.monster), Repository catchspider2002/svelte-svg-patterns
Lizenz: MIT License, Copyright (c) 2020 - 2023 pattern.monster
Fundstelle: Datei LICENSE.md und Abschnitt «License» in README.md des Repositories (gelesen 2026-11-28). Die Mustervorlagen liegen im selben Repository (src/routes/_index.js).
Das Repository nimmt keine Datei von der Lizenz aus. Die Lizenz verlangt, den Hinweis unten bei Kopien mitzufuehren.

""" + ml)
    verz.append(eintrag("patternmonster", "Pattern Monster", m, "MIT", "https://pattern.monster", "pattern.monster (catchspider2002)", "GitHub catchspider2002/svelte-svg-patterns, Stand 2026-11-28",
        "Muster: pattern.monster, MIT-Lizenz (Copyright (c) 2020-2023 pattern.monster)",
        "LICENSE.md und README.md Abschnitt «License»: «MIT License … Copyright (c) 2020 - 2023 pattern.monster» fuer das ganze Repository, in dem auch die Mustervorlagen (src/routes/_index.js) liegen; keine Ausnahme genannt. Mehrfarbige Muster als Deckkraft-Stufen von currentColor vereinfacht", vb="0 0 100 100"))
    k = kenney_muster()
    lizenz_schreiben("kenney-pattern-pack", open(ROH + "/kenney/pattern-pack/x/License.txt", encoding="utf-8").read())
    verz.append(eintrag("kenney-pattern-pack", "Kenney Pattern Pack", k, "CC0-1.0", "https://kenney.nl/assets/pattern-pack", "Kenney", "Pattern Pack (Download 2026-11-28)",
        None, "License.txt im Paket: «License: (Creative Commons Zero, CC0)»; Seite kenney.nl/assets/pattern-pack nennt «Creative Commons CC0»", vb="0 0 64 64"))
    verzeichnis_schreiben("muster", verz)
    for v in verz: print(v["id"], v["anzahl"], [t["datei"] for t in v["teile"]])

if __name__ == '__main__': main()
