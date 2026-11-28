#!/usr/bin/env python3
# Holt eine Auswahl Cliparts von openclipart.org (offizielle Suche, robots.txt erlaubt alles).
# Nur Daten: Suchseiten (HTML lesen) und SVG-Dateien. Es wird nichts ausgefuehrt.
import re, sys, time, urllib.request, urllib.parse, os, json, html, ssl
CTX = ssl.create_default_context(cafile='/etc/ssl/cert.pem')

ZIEL = sys.argv[1]            # roher Ordner
UA = {"User-Agent": "Mozilla/5.0 (Lernwerkzeug-Materialbau; Daten-Download)"}

# Kategorie -> Suchbegriffe (englisch, weil die Seite englisch verschlagwortet ist)
THEMEN = {
 "Schule": ["school", "pencil", "book", "blackboard", "backpack", "ruler", "scissors", "calculator", "globe", "microscope", "notebook", "eraser"],
 "Betreuung und Spiel": ["teddy bear", "toy", "baby", "playground", "kite", "balloon", "puzzle", "crayon", "child", "family", "building blocks", "swing"],
 "Alltag": ["clock", "calendar", "key", "umbrella", "lamp", "phone", "envelope", "shopping cart", "gift", "cup", "light bulb", "scale"],
 "Natur": ["tree", "flower", "sun", "cloud", "mountain", "leaf", "rainbow", "butterfly", "bird", "fish", "cat", "dog", "bee", "mushroom", "snowflake", "river"],
 "Gefuehle": ["smiley", "emoticon", "heart", "face happy", "face sad", "angry face", "thumbs up", "star"],
 "Koerper": ["hand", "eye", "ear", "foot", "tooth", "brain", "skeleton", "human body", "nose", "heart anatomy"],
 "Essen und Trinken": ["apple", "banana", "bread", "cheese", "carrot", "milk", "pizza", "cake", "vegetables", "fruit", "water glass", "egg", "tomato", "sandwich"],
 "Wohnen": ["house", "chair", "table", "bed", "door", "window", "sofa", "kitchen", "bathroom", "bookshelf", "garden", "refrigerator"],
 "Verkehr": ["car", "bicycle", "bus", "train", "airplane", "ship", "traffic light", "road sign", "tram", "tractor", "helicopter", "boat"],
 "Gesundheit": ["first aid", "bandage", "thermometer", "pill", "stethoscope", "hospital", "wheelchair", "toothbrush", "syringe"],
 "Sport und Freizeit": ["football", "basketball", "guitar", "piano", "camera", "paint brush", "swimming", "bicycle helmet", "tennis", "drum"],
}
PRO_BEGRIFF = 11

def hole(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=40, context=CTX) as r:
        return r.read()

def main():
    os.makedirs(ZIEL + "/svg", exist_ok=True)
    gesehen = {}
    for kat, begriffe in THEMEN.items():
        for b in begriffe:
            u = "https://openclipart.org/search/?query=" + urllib.parse.quote(b)
            try:
                t = hole(u).decode("utf-8", "ignore")
            except Exception as e:
                print("FEHLER Suche", b, e); continue
            ids = re.findall(r'href="/detail/(\d+)/([^"]*)"', t)
            n = 0
            for i, slug in ids:
                if i in gesehen: continue
                gesehen[i] = {"slug": slug, "kat": kat, "suche": b}
                n += 1
                if n >= PRO_BEGRIFF: break
            time.sleep(0.4)
    print("Kandidaten", len(gesehen))
    json.dump(gesehen, open(ZIEL + "/kandidaten.json", "w"), ensure_ascii=False)
    ok = 0
    for i, m in gesehen.items():
        p = "%s/svg/%s.svg" % (ZIEL, i)
        if os.path.exists(p): ok += 1; continue
        try:
            d = hole("https://openclipart.org/download/%s/%s.svg" % (i, urllib.parse.quote(m["slug"])))
            open(p, "wb").write(d); ok += 1
        except Exception as e:
            print("FEHLER", i, e)
        time.sleep(0.25)
    print("geladen", ok)

main()
