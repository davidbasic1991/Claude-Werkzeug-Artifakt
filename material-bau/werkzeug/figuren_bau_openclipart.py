#!/usr/bin/env python3
# Baut das Paket Openclipart (CC0) aus den geladenen SVG: Auswahl je Kategorie (die kleinsten, sauberen), deutsche Kategorien.
import sys, os, re, json, glob, collections, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import figuren_lib
from figuren_lib import *

ROH = P + "/material-bau/roh/openclipart"
HEUTE = "2026-11-28"
JE_KAT = 64
KAT = {"Schule": "Schule", "Betreuung und Spiel": "Betreuung und Spiel", "Alltag": "Alltag", "Natur": "Natur", "Gefuehle": "Gefühle",
       "Koerper": "Körper", "Essen und Trinken": "Essen und Trinken", "Wohnen": "Wohnen", "Verkehr": "Verkehr", "Gesundheit": "Gesundheit",
       "Sport und Freizeit": "Sport und Freizeit"}
DE = {"school": "Schule", "pencil": "Bleistift", "book": "Buch", "blackboard": "Wandtafel", "backpack": "Rucksack", "ruler": "Lineal", "scissors": "Schere",
      "calculator": "Taschenrechner", "globe": "Globus", "microscope": "Mikroskop", "notebook": "Heft", "eraser": "Radiergummi", "teddy bear": "Teddybär",
      "toy": "Spielzeug", "baby": "Baby", "playground": "Spielplatz", "kite": "Drachen", "balloon": "Ballon", "puzzle": "Puzzle", "crayon": "Wachsmalstift",
      "child": "Kind", "family": "Familie", "building blocks": "Bauklötze", "swing": "Schaukel", "clock": "Uhr", "calendar": "Kalender", "key": "Schlüssel",
      "umbrella": "Regenschirm", "lamp": "Lampe", "phone": "Telefon", "envelope": "Briefumschlag", "shopping cart": "Einkaufswagen", "gift": "Geschenk", "cup": "Tasse",
      "light bulb": "Glühbirne", "scale": "Waage", "tree": "Baum", "flower": "Blume", "sun": "Sonne", "cloud": "Wolke", "mountain": "Berg", "leaf": "Blatt",
      "rainbow": "Regenbogen", "butterfly": "Schmetterling", "bird": "Vogel", "fish": "Fisch", "cat": "Katze", "dog": "Hund", "bee": "Biene", "mushroom": "Pilz",
      "snowflake": "Schneeflocke", "river": "Fluss", "smiley": "Smiley", "emoticon": "Emoticon", "heart": "Herz", "face happy": "fröhliches Gesicht",
      "face sad": "trauriges Gesicht", "angry face": "wütendes Gesicht", "thumbs up": "Daumen hoch", "star": "Stern", "hand": "Hand", "eye": "Auge", "ear": "Ohr",
      "foot": "Fuss", "tooth": "Zahn", "brain": "Gehirn", "skeleton": "Skelett", "human body": "Körper", "nose": "Nase", "heart anatomy": "Herz",
      "apple": "Apfel", "banana": "Banane", "bread": "Brot", "cheese": "Käse", "carrot": "Karotte", "milk": "Milch", "pizza": "Pizza", "cake": "Kuchen",
      "vegetables": "Gemüse", "fruit": "Früchte", "water glass": "Wasserglas", "egg": "Ei", "tomato": "Tomate", "sandwich": "Sandwich", "house": "Haus",
      "chair": "Stuhl", "table": "Tisch", "bed": "Bett", "door": "Tür", "window": "Fenster", "sofa": "Sofa", "kitchen": "Küche", "bathroom": "Badezimmer",
      "bookshelf": "Bücherregal", "garden": "Garten", "refrigerator": "Kühlschrank", "car": "Auto", "bicycle": "Velo", "bus": "Bus", "train": "Zug",
      "airplane": "Flugzeug", "ship": "Schiff", "traffic light": "Ampel", "road sign": "Verkehrsschild", "tram": "Tram", "tractor": "Traktor",
      "helicopter": "Helikopter", "boat": "Boot", "first aid": "Erste Hilfe", "bandage": "Verband", "thermometer": "Thermometer", "pill": "Tablette",
      "stethoscope": "Stethoskop", "hospital": "Spital", "wheelchair": "Rollstuhl", "toothbrush": "Zahnbürste", "syringe": "Spritze", "football": "Fussball",
      "basketball": "Basketball", "guitar": "Gitarre", "piano": "Klavier", "camera": "Kamera", "paint brush": "Pinsel", "swimming": "Schwimmen",
      "bicycle helmet": "Velohelm", "tennis": "Tennis", "drum": "Trommel"}
SPERR = re.compile(r"nude|naked|sex|porn|erotic|bikini|adult|weapon|gun|rifle|pistol|nazi|swastika|logo|trademark|disney|mickey|pokemon|hitler|kill|blood|gore|drug|cocaine|weed|marijuana|cannabis|beer|alcohol|cigarette|smoking|tank|bomb|army|military|soldier|missile|grenade|knife|zombie|\bwar\b|nuclear", re.I)

ROHQ = {}

def main():
    figuren_lib.DEZ[0] = 1
    kand = json.load(open(ROH + "/kandidaten.json", encoding="utf-8"))
    nach = collections.defaultdict(list); skip = collections.Counter(); gesehen = set()
    for i, m in kand.items():
        f = "%s/svg/%s.svg" % (ROH, i)
        if not os.path.exists(f): skip["nicht geladen"] += 1; continue
        slug = m["slug"]
        if SPERR.search(slug) or SPERR.search(m["suche"]) and False: skip["Titel gesperrt"] += 1; continue
        t = open(f, encoding="utf-8", errors="replace").read()
        if "<image" in t or "data:image" in t: skip["Rasterbild enthalten"] += 1; continue
        if t.count("<text") > 2: skip["Text enthalten"] += 1; continue
        try:
            vb, s, v = svg_zu_eintrag(t, "oc%s_" % i, max_bytes=int(os.environ.get('FIGUREN_MAXB','26000')))
        except Exception as e:
            skip["svg: " + re.sub(r"\d+", "N", str(e))[:24]] += 1; continue
        if not vb: skip["ohne viewBox"] += 1; continue
        h = hashlib.md5(s.encode()).hexdigest()
        if h in gesehen: skip["doppelt"] += 1; continue
        gesehen.add(h)
        if len(s) < 500: skip["zu einfach"] += 1; continue
        nach[m["kat"]].append((len(s), i, m, vb, s, v))
    out = []
    for kat in sorted(nach):
        liste = sorted(nach[kat])[:JE_KAT]
        for gr, i, m, vb, s, v in sorted(liste, key=lambda x: (DE.get(x[2]["suche"], x[2]["suche"]), x[1])):
            titel = re.sub(r"[-_]+", " ", m["slug"]).strip()
            titel = titel[:1].upper() + titel[1:]
            de = DE.get(m["suche"], "")
            w = (titel + " " + m["suche"] + " " + de + " " + KAT[kat] + " clipart openclipart").lower()
            ROHQ[i] = "%s/svg/%s.svg" % (ROH, i)
            out.append({"id": i, "n": titel[:60], "w": w, "k": KAT[kat], "vb": vb, "s": s})
    print("gebaut", len(out), dict(skip), {k: len(v) for k, v in nach.items()})
    out.sort(key=lambda e: (e["k"], e["n"].lower()))
    if os.environ.get('FIGUREN_NUR_ERZEUGEN'): return out
    teile, index = schreibe_teile("openclipart", out)
    txt = ("Openclipart (https://openclipart.org), Auswahl von %d Cliparts.\nLizenz: Creative Commons Zero 1.0 (CC0), gemeinfrei.\n"
           "Belege (gelesen 2026-11-28): FAQ openclipart.org/faq: «entirely in the public domain» und «we use the Creative Commons Zero license»; "
           "jede Detailseite nennt im JSON-LD «license: https://creativecommons.org/publicdomain/zero/1.0/».\n"
           "robots.txt von openclipart.org: «User-agent: *», keine Sperre.\n"
           "Hinweis: CC0 deckt keine Marken- oder Persoenlichkeitsrechte Dritter. Marken, Logos und erkennbare Personen sind ausgesiebt (Titelfilter), aber nicht je Bild juristisch geprueft.\n"
           "Lizenztext: https://creativecommons.org/publicdomain/zero/1.0/legalcode\n\n") % len(out)
    txt += open(P + "/material-bau/roh/humaaans/cc0.txt", encoding="utf-8").read()
    open(MAT + "/lizenzen/openclipart.txt", "w", encoding="utf-8").write(txt)
    v = {"id": "openclipart", "name": "Openclipart (Auswahl)", "reiter": "illustrationen", "art": "farbe", "anzahl": len(out),
         "vb": "0 0 100 100", "wurzel": "", "teile": teile, "index": index, "sprache": "en",
         "lizenz": "CC0-1.0", "lizenzDatei": "material/lizenzen/openclipart.txt", "quelle": "https://openclipart.org",
         "urheber": "Openclipart-Künstlerinnen und -Künstler (CC0, keine Nennung nötig)", "fassung": "Suche und Download 2026-11-28",
         "nennung": None, "geprueft": HEUTE,
         "beleg": "openclipart.org/faq: «entirely in the public domain», «we use the Creative Commons Zero license»; Detailseiten: JSON-LD license CC0; robots.txt ohne Sperre. Die API v2 verlangt ein Token («UnauthorizedError: No authorization token was found»), darum Suchseiten und /download/<id>/<name>.svg; %d von %d Kandidaten aufgenommen" % (len(out), len(kand))}
    verzeichnis_schreiben("openclipart", [v])
    print(teile, index)

if __name__ == '__main__': main()
