#!/usr/bin/env python3
# Laedt die noch fehlenden Openclipart-SVG der Kandidatenliste (6 Verbindungen, hoeflich verteilt).
import sys, os, json, time, ssl, urllib.request, urllib.parse
from concurrent.futures import ThreadPoolExecutor
CTX = ssl.create_default_context(cafile='/etc/ssl/cert.pem')
ZIEL = sys.argv[1]
UA = {"User-Agent": "Mozilla/5.0 (Lernwerkzeug-Materialbau; Daten-Download)"}
kand = json.load(open(ZIEL + "/kandidaten.json", encoding="utf-8"))
def holen(item):
    i, m = item
    p = "%s/svg/%s.svg" % (ZIEL, i)
    if os.path.exists(p) and os.path.getsize(p) > 0: return 1
    for versuch in range(2):
        try:
            req = urllib.request.Request("https://openclipart.org/download/%s/%s.svg" % (i, urllib.parse.quote(m["slug"])), headers=UA)
            d = urllib.request.urlopen(req, timeout=40, context=CTX).read()
            open(p + ".tmp", "wb").write(d); os.replace(p + ".tmp", p)
            time.sleep(0.15); return 1
        except Exception as e:
            time.sleep(1)
    return 0
with ThreadPoolExecutor(6) as ex:
    r = list(ex.map(holen, kand.items()))
print("geladen", sum(r), "von", len(r))
