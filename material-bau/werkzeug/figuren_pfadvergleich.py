#!/usr/bin/env python3
# Prueft ALLE Pakete: (1) jeder Pfad (d) in s ist nach SVG-Grammatik lesbar (Leser aus namen_pfadpruefung.py),
# (2) bei bioicons, openclipart, patternmonster: Pfadbefehle, Argumentzahl und Flags je Pfad gleich wie in den Rohdaten, Zahlen innerhalb 0.06.
import sys, os, re, json, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ["FIGUREN_NUR_ERZEUGEN"] = "1"; os.environ["FIGUREN_MAXB"] = "400000"
import xml.etree.ElementTree as ET
import figuren_lib
from figuren_lib import P, PFAD_ZAHL, ARGS
import namen_pfadpruefung as npz

def toks(d):
    """Liste (cmd, [args als Text]) oder None."""
    n = len(d); i = 0; out = []; cmd = None
    def ws():
        nonlocal i
        while i < n and d[i] in " ,\t\r\n": i += 1
    while True:
        ws()
        if i >= n: return out
        if d[i].isalpha():
            cmd = d[i]; i += 1
            if cmd in "zZ": out.append((cmd, [])); continue
        elif cmd is None or cmd in "zZ": return None
        k = ARGS.get(cmd.lower())
        if k is None: return None
        while True:
            ws()
            if i >= n or d[i].isalpha(): break
            a = []
            for j in range(k):
                ws()
                if cmd.lower() == "a" and j in (3, 4):
                    if i < n and d[i] in "01": a.append(d[i]); i += 1
                    else: return None
                else:
                    m = PFAD_ZAHL.match(d, i)
                    if not m: return None
                    i = m.end(); a.append(m.group(0))
            out.append((cmd, a))

def sig(t): return tuple((c, len(a), tuple(x for x in a if False)) for c, a in t)
def flags(t): return [a[3:5] for c, a in t if c.lower() == "a"]
def gleich(t1, t2, tol):
    if len(t1) != len(t2): return False
    for (c1, a1), (c2, a2) in zip(t1, t2):
        if c1 != c2 or len(a1) != len(a2): return False
        if c1.lower() == "a" and a1[3:5] != a2[3:5]: return False
        for j, (x, y) in enumerate(zip(a1, a2)):
            if c1.lower() == "a" and j in (3, 4): continue
            if abs(float(x) - float(y)) > tol: return False
    return True

def rohpfade_datei(f):
    t = open(f, encoding="utf-8", errors="replace").read()
    t = re.sub(r"<!DOCTYPE[^\[>]*\[.*?\]\s*>", "", t, flags=re.S); t = re.sub(r"<!DOCTYPE[^>]*>", "", t)
    t = re.sub(r"&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)[\w.-]+;", "", t)
    root = ET.fromstring(t.encode())
    return [e.attrib["d"] for e in root.iter() if "d" in e.attrib]

verz = json.load(open(P + "/material-bau/verzeichnis/figuren.json", encoding="utf-8"))
roh = {}
import figuren_bau_bioicons as bm, figuren_bau_openclipart as om, figuren_bau_muster as mm
if "--vergleich" in sys.argv:
    bm.main(); om.main()
    figuren_lib.DEZ[0] = 2
    for k, f in bm.ROHQ.items(): roh[("bioicons", k)] = ("datei", f)
    for k, f in om.ROHQ.items(): roh[("openclipart", k)] = ("datei", f)
    t = open([x for x in __import__("glob").glob(P + "/material-bau/roh/patternmonster/x/*/src/routes/_index.js")][0], encoding="utf-8").read()
    for p in json.loads(t[t.index("["):t.rindex("]") + 1]):
        roh[("patternmonster", p["slug"])] = ("liste", re.findall(r"d='([^']*)'", p["path"]))
import glob as _gl
if "--vergleich" in sys.argv:
    R = P + "/material-bau/roh"
    for f in _gl.glob(R + "/openpeeps/svg/*.svg"):
        m = re.search(r"peep-(sitting-|standing-)?(\d+)\.svg$", f)
        if m: roh[("openpeeps", {None: "brust-", "sitting-": "sitzend-", "standing-": "stehend-"}[m.group(1)] + m.group(2))] = ("datei", f)
    for f in _gl.glob(R + "/opendoodles/svg/*.svg"): roh[("opendoodles", os.path.basename(f)[:-4].lower())] = ("datei", f)
    for f in _gl.glob(R + "/humaaans/svg/*.svg"): roh[("humaaans", os.path.basename(f).split("_", 1)[1][:-4])] = ("datei", f)
    for f in _gl.glob(R + "/kenney/board-game-icons/x/Vector/Icons/*.svg"): roh[("kenney-brettspiel-symbole", os.path.basename(f)[:-4])] = ("datei", f)
    for f in _gl.glob(R + "/kenney/board-game-info/x/Vector/Default/*.svg"): roh[("kenney-brettspiel-angaben", os.path.basename(f)[:-4])] = ("datei", f)
    for f in _gl.glob(R + "/kenney/ui-pack/x/Vector/Blue/*.svg"): roh[("kenney-ui", os.path.basename(f)[:-4])] = ("datei", f)
    for f in _gl.glob(R + "/kenney/shape-characters/x/Vector/overview.svg"): roh[("kenney-formfiguren", "uebersicht")] = ("datei", f)
    for f in _gl.glob(R + "/kenney/pattern-pack/x/Vector/pattern_*.svg"): roh[("kenney-pattern-pack", "muster-%02d" % int(re.search(r"pattern_(\d+)", f).group(1)))] = ("datei", f)
tol = {"bioicons": 0.06, "openclipart": 0.06, "patternmonster": 0.006}
for _k in ("openpeeps", "opendoodles", "humaaans", "kenney-brettspiel-symbole", "kenney-brettspiel-angaben", "kenney-ui", "kenney-formfiguren", "kenney-pattern-pack"): tol[_k] = 0.006
print("%-28s %6s %8s %8s %8s %8s" % ("Paket", "Anz", "Pfade", "defekt", "verglich", "abweich"))
gesamt_def = 0
for v in verz:
    anz = 0; npfade = 0; defekt = []; verg = 0; abw = []
    for t in v["teile"]:
        d = json.load(open(P + "/" + t["datei"], encoding="utf-8"))
        for e in d["eintraege"]:
            anz += 1
            neu = re.findall(r'\sd="([^"]*)"', e["s"])
            npfade += len(neu)
            if any(npz.bad_path(x) for x in neu): defekt.append(e["id"])
            key = (v["id"], e["id"])
            if key not in roh and v["id"] in ("bioicons",):
                import re as _r
                base = _r.sub(r"-\d+$", "", e["id"]); cand = [k for k in roh if k[0] == "bioicons" and _r.sub(r"-\d+$", "", k[1]) == base and _r.search(r"-\d+$", k[1])]
                if e["id"] != base and len(cand) == 1: key = cand[0]
            if key in roh:
                kind, q = roh[key]
                try: rp = rohpfade_datei(q) if kind == "datei" else q
                except Exception as ex: abw.append((e["id"], "Rohdatei: " + str(ex)[:30])); continue
                rt = [toks(x) for x in rp]; nt = [toks(x) for x in neu]
                if any(x is None for x in nt): abw.append((e["id"], "neu nicht lesbar")); continue
                # jeder neue Pfad muss einem rohen Pfad (gleiche Befehle/Argumente/Flags, Zahlen in Toleranz) entsprechen
                pool = [x for x in rt if x is not None]
                ok = True
                for x in nt:
                    hit = next((i for i, y in enumerate(pool) if gleich(y, x, tol[v["id"]])), None)
                    if hit is None: ok = False; break
                    pool.pop(hit)
                verg += 1
                if not ok: abw.append((e["id"], "Pfad passt nicht zu den Rohdaten"))
                if kind == "datei":
                    rawtxt = open(q, encoding="utf-8", errors="replace").read().lower()
                    CP = r"(?:fill|stroke|stop-color|flood-color|lighting-color|color)\s*[:=]\s*[\"']?(#[0-9a-f]+)"
                    rawc = set(re.findall(CP, rawtxt))
                    for c in set(re.findall(CP, e["s"].lower())):
                        if len(c) not in (4, 5, 7, 9) or c not in rawc: abw.append((e["id"], "Farbe " + c)); break
    gesamt_def += len(defekt)
    print("%-28s %6d %8d %8d %8d %8d" % (v["id"], anz, npfade, len(defekt), verg, len(abw)), (defekt[:5] if defekt else ""), (abw[:4] if abw else ""))
print("defekte Eintraege gesamt:", gesamt_def)
