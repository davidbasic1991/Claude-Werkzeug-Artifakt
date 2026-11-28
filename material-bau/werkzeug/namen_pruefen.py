#!/usr/bin/env python3
# Prüft nach namen_anwenden.py gegen eine Sicherungskopie des Zustands davor. Aufruf: python3 -I namen_pruefen.py <ordner_mit_sicherung>
import json, sys, re, collections
P = "/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung"
M = P + "/material/"; B = sys.argv[1].rstrip("/") + "/"
dateien = ["heropatterns","patternmonster","kenney-pattern-pack","openclipart-01","openclipart-02","openclipart.index",
           "bioicons-01","bioicons-02","bioicons-03","bioicons-04","bioicons-05","bioicons.index"]
fehler = 0
def f(msg):
    global fehler; fehler += 1; print("FEHLER", msg)
for d in dateien:
    a = json.load(open(B + d + ".json", encoding="utf-8")); b = json.load(open(M + d + ".json", encoding="utf-8"))
    if "index" in d:
        if a["teile"] != b["teile"] or a["paket"] != b["paket"] or a["v"] != b["v"]: f(d + " Kopf geändert")
        if len(a["eintraege"]) != len(b["eintraege"]): f(d + " Anzahl")
        for x, y in zip(a["eintraege"], b["eintraege"]):
            if x[0] != y[0] or x[4] != y[4]: f("%s id/teilNr %s" % (d, x[0]))
    else:
        if {k: v for k, v in a.items() if k != "eintraege"} != {k: v for k, v in b.items() if k != "eintraege"}: f(d + " Kopf geändert")
        if [e["id"] for e in a["eintraege"]] != [e["id"] for e in b["eintraege"]]: f(d + " ids/Reihenfolge")
        for x, y in zip(a["eintraege"], b["eintraege"]):
            for k in x:
                if k not in ("n", "w", "k") and x[k] != y.get(k): f("%s Feld %s geändert bei %s" % (d, k, x["id"]))
            if set(x) != set(y): f("%s Felder bei %s" % (d, x["id"]))
            if not y["n"].strip() or not y["k"].strip(): f("leer " + y["id"])
            if "ß" in y["n"] + y["k"] + y["w"]: f("ß in " + y["id"])
            if x["n"] != y["n"] and x["n"].lower() not in y["w"].lower() and x["n"].lower().replace("-", " ") not in y["w"].lower(): f("alter Name fehlt in w: %s / %s" % (d, y["id"]))
    print("ok", d, len(b["eintraege"]))
# Index gleich Teildateien
for paket, teile in (("openclipart", ["openclipart-01", "openclipart-02"]), ("bioicons", ["bioicons-0%d" % i for i in range(1, 6)])):
    ix = json.load(open(M + paket + ".index.json", encoding="utf-8"))["eintraege"]
    te = [e for t in teile for e in json.load(open(M + t + ".json", encoding="utf-8"))["eintraege"]]
    if len(ix) != len(te): f(paket + " Anzahl Index")
    for r, e in zip(ix, te):
        if [r[0], r[1], r[2], r[3]] != [e["id"], e["n"], e["w"], e["k"]]: f("Index weicht ab " + e["id"])
# Kategorien
for paket, teile in (("heropatterns", ["heropatterns"]), ("patternmonster", ["patternmonster"]), ("kenney", ["kenney-pattern-pack"]),
                     ("openclipart", ["openclipart-01", "openclipart-02"]), ("bioicons", ["bioicons-0%d" % i for i in range(1, 6)])):
    te = [e for t in teile for e in json.load(open(M + t + ".json", encoding="utf-8"))["eintraege"]]
    c = collections.Counter(e["k"] for e in te)
    print(paket, len(te), "Einträge,", len(c), "Kategorien, kleinste:", min(c.values()))
# Verzeichnis
va = json.load(open(B + "figuren.json", encoding="utf-8")); vb = json.load(open(P + "/material-bau/verzeichnis/figuren.json", encoding="utf-8"))
for x, y in zip(va, vb):
    d = {k for k in x if x[k] != y[k]}
    if d and (d != {"sprache"} or y["sprache"] != "de" or y["id"] not in ("heropatterns", "patternmonster", "kenney-pattern-pack", "openclipart", "bioicons")): f("Verzeichnis " + y["id"] + str(d))
print("Fehler:", fehler)
