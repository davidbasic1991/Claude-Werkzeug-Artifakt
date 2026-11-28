# Einmalige Korrektur nach der Stichprobe: Openclipart 168 «Moldy cheese» zeigt einen Käse mit Löchern, keinen Schimmel.
import json
M = "/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung/material/"
for f in ("openclipart-01", "openclipart-02", "openclipart.index"):
    d = json.load(open(M + f + ".json", encoding="utf-8")); n = 0
    for e in d["eintraege"]:
        if isinstance(e, dict):
            if e["n"] == "Verschimmelter Käse": e["n"] = "Käse mit Löchern"; e["w"] += " käse löchern"; n += 1
        elif e[1] == "Verschimmelter Käse": e[1] = "Käse mit Löchern"; e[2] += " käse löchern"; n += 1
    open(M + f + ".json", "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, separators=(",", ":")))
    print(f, n)
