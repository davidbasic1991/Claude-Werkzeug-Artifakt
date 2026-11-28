#!/usr/bin/env python3
# Fasst die Teilstuecke zu P/material-bau/verzeichnis/figuren.json zusammen.
import sys, os, json, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figuren_lib import *
reihe = ["openpeeps", "opendoodles", "humaaans", "openclipart", "kenney-brettspiel-symbole", "kenney-brettspiel-angaben", "kenney-ui", "kenney-emotes", "kenney-formfiguren",
         "naturalearth", "bioicons", "heropatterns", "patternmonster", "kenney-pattern-pack"]
alle = {}
for f in sorted(glob.glob(P + "/material-bau/roh/_verz/*.json")):
    for e in json.load(open(f, encoding="utf-8")): alle[e["id"]] = e
liste = [alle[i] for i in reihe if i in alle] + [e for i, e in alle.items() if i not in reihe]
os.makedirs(VERZ, exist_ok=True)
open(VERZ + "/figuren.json", "w", encoding="utf-8").write(json.dumps(liste, ensure_ascii=False, indent=1))
print(len(liste), "Pakete,", sum(e["anzahl"] for e in liste), "Eintraege")
