#!/usr/bin/env python3
# Wendet die deutschen Namen und Kategorien auf Hero Patterns, Pattern Monster, Kenney Pattern Pack, Openclipart und Bioicons an.
# Aufruf: python3 -I namen_anwenden.py [--trocken]
# Ändert nur n, k, w (Teildateien und Index) und im Verzeichnis-Teilstück figuren.json das Feld "sprache". Nichts sonst.
import json, os, re, sys, glob
P = "/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung"
M = P + "/material/"
HIER = os.path.dirname(os.path.abspath(__file__))
TROCKEN = "--trocken" in sys.argv

def lade(f): return json.load(open(f, encoding="utf-8"))
def schreibe(f, d):
    if TROCKEN: return
    open(f, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, separators=(",", ":")))

def wort(s):
    """Text -> kleingeschriebene Suchwörter ohne Satzzeichen"""
    s = s.lower().replace("«", " ").replace("»", " ")
    s = re.sub(r"[,:;()/]", " ", s)
    return re.sub(r"\s+", " ", s).strip()

def w_neu(w, en, de, extra="", alt_k=None):
    teile = [w.strip()]
    low = " " + w.lower() + " "
    def zu(phrase):
        nonlocal low
        p = wort(phrase)
        if p and (" " + p + " ") not in low:
            teile.append(p); low += p + " "
    zu(en); zu(de)
    for t in wort(extra).split():
        if (" " + t + " ") not in low: teile.append(t); low += t + " "
    if alt_k: zu(alt_k)
    return " ".join(x for x in teile if x)

def teile_von(basis, n):
    return [M + "%s-%02d.json" % (basis, i + 1) for i in range(n)]

def pruefe_gleich(teile_d, index_d):
    a = [e["id"] for t in teile_d for e in t["eintraege"]]
    b = [e[0] for e in index_d["eintraege"]]
    assert a == b, "Index und Teildateien weichen ab"

def lies_zuordnung(muster):
    z = {}
    for f in sorted(glob.glob(HIER + "/namen/" + muster)):
        for zeile in open(f, encoding="utf-8").read().split("\n"):
            if not zeile.strip(): continue
            t = zeile.split("|")
            i = int(t[0]); assert i not in z, (f, i)
            z[i] = (t[1].strip(), t[2].strip() if len(t) > 2 else "")
    return z

bericht = {}
# Schutz: einmal anwenden. Zweiter Lauf würde schon deutsche Namen als «englisch» an w anhängen.
_v = lade(P + "/material-bau/verzeichnis/figuren.json")
if any(e["id"] == "heropatterns" and e["sprache"] == "de" for e in _v) and not TROCKEN:
    sys.exit("Schon angewendet (sprache = de). Abbruch.")

# ---- Hero Patterns (Kategorien waren schon deutsch)
exec(open(HIER + "/uebersetzen_hero.py", encoding="utf-8").read(), g := {})
f = M + "heropatterns.json"; d = lade(f); n_vor = len(d["eintraege"]); ids = [e["id"] for e in d["eintraege"]]
for e in d["eintraege"]:
    de = g["NAMEN"][e["id"]]; en = e["n"]
    e["w"] = w_neu(e["w"], en, de); e["n"] = de
assert [e["id"] for e in d["eintraege"]] == ids and len(ids) == n_vor == 86
schreibe(f, d); bericht["heropatterns"] = len(ids)

# ---- Pattern Monster
exec(open(HIER + "/uebersetzen_pm.py", encoding="utf-8").read(), g := {})
f = M + "patternmonster.json"; d = lade(f); ids = [e["id"] for e in d["eintraege"]]
for e in d["eintraege"]:
    en, alt = e["n"], e["k"]
    de, kde = g["uebersetze"](e)
    e["w"] = w_neu(e["w"], en, de, wort(kde), alt); e["n"] = de; e["k"] = kde
assert [e["id"] for e in d["eintraege"]] == ids and len(ids) == 330
schreibe(f, d); bericht["patternmonster"] = len(ids)

# ---- Kenney Pattern Pack: Namen und Kategorie waren schon deutsch; keine Änderung an den Daten.
bericht["kenney-pattern-pack"] = 83

# ---- Openclipart (Kategorien waren schon deutsch)
z = lies_zuordnung("oc_*.txt")
tf = teile_von("openclipart", 2); td = [lade(x) for x in tf]; ix = lade(M + "openclipart.index.json")
pruefe_gleich(td, ix)
alle = [e for t in td for e in t["eintraege"]]
assert sorted(z) == list(range(len(alle))), "Zuordnung unvollständig"
neu = {}
for i, e in enumerate(alle):
    de, extra = z[i]; en = e["n"]
    e["w"] = w_neu(e["w"], en, de, extra); e["n"] = de
for t, x in zip(td, tf): schreibe(x, t)
for r, e in zip(ix["eintraege"], alle):
    assert r[0] == e["id"] and r[4] in (1, 2)
    r[1] = e["n"]; r[2] = e["w"]; r[3] = e["k"]
schreibe(M + "openclipart.index.json", ix); bericht["openclipart"] = len(alle)

# ---- Bioicons
KAT_BIO = {"Nanotechnologie": "Chemie", "Zelllinien": "Zellkultur", "Peptide": "Aminosäuren und Peptide", "Aminosäuren": "Aminosäuren und Peptide",
           "Epigenetik": "Genetik", "Extrazelluläre Matrix": "Gewebe", "Viren": "Mikrobiologie", "Nervensystem": "Körper des Menschen"}
z = lies_zuordnung("bio_*.txt")
tf = teile_von("bioicons", 5); td = [lade(x) for x in tf]; ix = lade(M + "bioicons.index.json")
pruefe_gleich(td, ix)
alle = [e for t in td for e in t["eintraege"]]
assert sorted(z) == list(range(len(alle))), "Zuordnung unvollständig"
for i, e in enumerate(alle):
    de, extra = z[i]; en = e["n"]; alt = e["k"]; kde = KAT_BIO.get(alt, alt)
    e["w"] = w_neu(e["w"], en, de, extra + " " + (kde if kde != alt else ""), None); e["n"] = de; e["k"] = kde
for t, x in zip(td, tf): schreibe(x, t)
for r, e in zip(ix["eintraege"], alle):
    assert r[0] == e["id"]
    r[1] = e["n"]; r[2] = e["w"]; r[3] = e["k"]
schreibe(M + "bioicons.index.json", ix); bericht["bioicons"] = len(alle)

# ---- Verzeichnis-Teilstück: nur sprache
vf = P + "/material-bau/verzeichnis/figuren.json"
v = lade(vf)
for e in v:
    if e["id"] in ("heropatterns", "patternmonster", "kenney-pattern-pack", "openclipart", "bioicons"):
        e["sprache"] = "de"
if not TROCKEN:
    open(vf, "w", encoding="utf-8").write(json.dumps(v, ensure_ascii=False, indent=1))
print(bericht, "(trocken)" if TROCKEN else "geschrieben")
