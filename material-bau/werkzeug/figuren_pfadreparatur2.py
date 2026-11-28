#!/usr/bin/env python3
# Nachtrag: Eintraege, deren id sich beim Neuerzeugen verschob (Bioicons-Suffix) oder die der Dublettenfilter anders traf (Openclipart).
import sys, os, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ["FIGUREN_NUR_ERZEUGEN"] = "1"; os.environ["FIGUREN_MAXB"] = "400000"
import figuren_lib
from figuren_lib import *
verz = dict((v["id"], v) for v in json.load(open(P + "/material-bau/verzeichnis/figuren.json", encoding="utf-8")))
import figuren_bau_bioicons as bm
alt = {}
for pid in ("bioicons", "openclipart"):
    for t in verz[pid]["teile"]:
        d = json.load(open(P + "/" + t["datei"], encoding="utf-8"))
        alt[(pid, t["datei"])] = d
def hatpfadfehler(s): return False
# Bioicons: Basis-id -> neues s
n = bm.main()
base = {}
for e in n: base.setdefault(re.sub(r"-\d+$", "", e["id"]), []).append(e)
figuren_lib.DEZ[0] = 2
for (pid, datei), d in alt.items():
    for e in d["eintraege"]:
        if pid == "bioicons" and e["id"] not in set(x["id"] for x in n):
            b = re.sub(r"-\d+$", "", e["id"])
            c = base.get(b, [])
            c2 = [x for x in c if re.search(r"-\d+$", x["id"])]
            if len(c) == 1: e["s"] = c[0]["s"]; print("Bioicons per Basis-id", e["id"])
            elif len(c2) == 1: e["s"] = c2[0]["s"]; print("Bioicons per Basis-id (Dublette)", e["id"], c2[0]["id"])
            else: print("Bioicons NICHT gefunden", e["id"], len(c))
        if pid == "openclipart":
            f = "%s/material-bau/roh/openclipart/svg/%s.svg" % (P, e["id"])
            if os.path.exists(f):
                try:
                    vb, s, v = svg_zu_eintrag(open(f, encoding="utf-8", errors="replace").read(), "oc%s_" % e["id"], max_bytes=400000)
                    if e["id"] in ("210836", "222222", "208750", "190433", "221018", "245787"):
                        e["s"] = s; print("Openclipart direkt", e["id"])
                except Exception as ex: print("Openclipart Fehler", e["id"], ex)
for (pid, datei), d in alt.items():
    open(P + "/" + datei, "w", encoding="utf-8").write(kompakt(d))
