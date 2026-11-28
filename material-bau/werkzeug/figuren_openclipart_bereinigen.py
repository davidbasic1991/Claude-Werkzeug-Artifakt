#!/usr/bin/env python3
# Entfernt 267196 (Firmenlogo) und 314125 (reale Person); berichtigt 263954 (Quelltitel Train, Bild Schere).
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figuren_lib import P, kompakt
WEG = {"267196", "314125"}
vf = P + "/material-bau/verzeichnis/figuren.json"
verz = json.load(open(vf, encoding="utf-8"))
v = [x for x in verz if x["id"] == "openclipart"][0]
gesamt = 0
for t in v["teile"]:
    pf = P + "/" + t["datei"]
    d = json.load(open(pf, encoding="utf-8"))
    neu = []
    for e in d["eintraege"]:
        if e["id"] in WEG: print("entfernt", e["id"], e["n"]); continue
        if e["id"] == "263954":
            e["k"] = "Schule"; e["w"] = e["w"].replace("train zug verkehr", "scissors schere basteln schule").replace("eisenbahn", "")
            print("berichtigt", e["id"], e["n"], e["k"], e["w"])
        neu.append(e)
    d["eintraege"] = neu; t["anzahl"] = len(neu); gesamt += len(neu)
    open(pf, "w", encoding="utf-8").write(kompakt(d))
v["anzahl"] = gesamt
ip = P + "/" + v["index"]
ix = json.load(open(ip, encoding="utf-8"))
ne = []
for r in ix["eintraege"]:
    if r[0] in WEG: continue
    if r[0] == "263954": r[2] = r[2].replace("train zug verkehr", "scissors schere basteln schule").replace("eisenbahn", ""); r[3] = "Schule"
    ne.append(r)
ix["eintraege"] = ne
open(ip, "w", encoding="utf-8").write(kompakt(ix))
v["beleg"] = v["beleg"] + "; Nachtrag: Nr. 267196 (Firmenlogo) und 314125 (reale Person) entfernt, 263954 berichtigt (Quellseite openclipart.org/detail/263954 heisst «Train», zeigt aber eine Schere)"
open(vf, "w", encoding="utf-8").write(json.dumps(verz, ensure_ascii=False, indent=1))
rv = P + "/material-bau/roh/_verz/openclipart.json"
r = json.load(open(rv, encoding="utf-8")); r[0]["anzahl"] = gesamt; r[0]["teile"] = v["teile"]; r[0]["beleg"] = v["beleg"]
open(rv, "w", encoding="utf-8").write(json.dumps(r, ensure_ascii=False, indent=1))
print("openclipart jetzt", gesamt)
