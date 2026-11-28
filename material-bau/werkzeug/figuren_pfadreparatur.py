#!/usr/bin/env python3
# Ersetzt in bioicons, openclipart, patternmonster nur das Feld s (neu aus Rohdaten, mit richtigem Pfad-Rundner). Alles andere bleibt.
import sys, os, json, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ["FIGUREN_NUR_ERZEUGEN"] = "1"; os.environ["FIGUREN_MAXB"] = "400000"
import figuren_lib
from figuren_lib import P, MAT, kompakt
verz = json.load(open(P + "/material-bau/verzeichnis/figuren.json", encoding="utf-8"))
vm = dict((v["id"], v) for v in verz)

def neu(pid):
    if pid == "bioicons":
        import figuren_bau_bioicons as m; return m.main()
    if pid == "openclipart":
        import figuren_bau_openclipart as m; return m.main()
    if pid == "patternmonster":
        import figuren_bau_muster as m; return m.monster()

for pid in ("bioicons", "openclipart", "patternmonster"):
    figuren_lib.DEZ[0] = 2
    n = neu(pid)
    nm = dict((e["id"], e["s"]) for e in n)
    fehl = 0; ersetzt = 0
    for t in vm[pid]["teile"]:
        pfad = P + "/" + t["datei"]
        d = json.load(open(pfad, encoding="utf-8"))
        for e in d["eintraege"]:
            if e["id"] in nm:
                e["s"] = nm[e["id"]]; ersetzt += 1
            else:
                fehl += 1; print("  kein neues s fuer", pid, e["id"])
        open(pfad, "w", encoding="utf-8").write(kompakt(d))
        print(pid, t["datei"], os.path.getsize(pfad))
    print(pid, "ersetzt", ersetzt, "ohne neues s", fehl, "neu erzeugt", len(n))
