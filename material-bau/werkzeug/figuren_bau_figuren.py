#!/usr/bin/env python3
# Baut die Pakete Open Peeps, Open Doodles, Humaaans (Reiter figuren) aus den geladenen SVG.
import sys, os, re, glob, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figuren_lib import *

ROH = P + "/material-bau/roh"
HEUTE = "2026-11-28"
fehler = []

def lies(pfad):
    return open(pfad, encoding="utf-8", errors="replace").read()

# ---------- Open Peeps ----------
def peeps():
    out = []
    for f in sorted(glob.glob(ROH + "/openpeeps/svg/*.svg")):
        b = os.path.basename(f)
        m = re.search(r"peep-(sitting-|standing-)?(\d+)\.svg$", b)
        if not m: continue
        art, nr = m.group(1), int(m.group(2))
        if art == "sitting-": k, n, i, w = "Sitzend", "Figur sitzend %d" % nr, "sitzend-%d" % nr, "peep person people sitting seated sitzen"
        elif art == "standing-": k, n, i, w = "Stehend", "Figur stehend %d" % nr, "stehend-%d" % nr, "peep person people standing stehen"
        else: k, n, i, w = "Brustbild", "Figur %d" % nr, "brust-%d" % nr, "peep person people portrait bust gesicht face emotion"
        try:
            vb, s, v = svg_zu_eintrag(lies(f), "p%s_" % i.replace("-", "").replace("stehend", "st").replace("sitzend", "si"), max_bytes=120000)
        except Exception as e:
            fehler.append(("openpeeps", b, str(e))); continue
        out.append({"id": i, "n": n, "w": w, "k": k, "vb": vb, "s": s})
    out.sort(key=lambda e: (e["k"], int(re.search(r"\d+", e["id"]).group())))
    return out

# ---------- Open Doodles ----------
DOODLE = {
 "ballet": ("Ballett", "ballet dance dancer tanzen"), "bikini": ("Bikini", "bikini beach summer swim sommer"),
 "chilling": ("Entspannen", "chilling relax rest sofa"), "clumsy": ("Tollpatsch", "clumsy messy oops"),
 "coffee": ("Kaffee trinken", "coffee drink cup kaffee"), "dancing": ("Tanzen", "dancing dance music"),
 "dog-jump": ("Hund springt", "dog jump play hund spielen"), "float": ("Schweben", "float floating swim"),
 "groovy": ("Im Takt", "groovy music dance"), "ice-cream": ("Eis essen", "ice cream eating eis"),
 "jumping": ("Springen", "jumping jump"), "laying": ("Liegen", "laying lying rest liegen"),
 "levitate": ("Abheben", "levitate float fly"), "loving": ("Verliebt", "loving love heart liebe herz"),
 "meditating": ("Meditieren", "meditating meditation calm ruhe"), "moshing": ("Mitrocken", "moshing music concert"),
 "petting": ("Hund streicheln", "petting dog animal tier"), "plant": ("Pflanze giessen", "plant pot water garden pflanze"),
 "reading-side": ("Lesen seitlich", "reading book lesen buch"), "reading": ("Lesen", "reading book lesen buch"),
 "roller-skating": ("Rollschuh fahren", "roller skating rollschuh sport"), "rolling": ("Rollen", "rolling roll"),
 "running": ("Rennen", "running run sport rennen"), "selfie": ("Selfie", "selfie phone photo handy foto"),
 "sitting-reading": ("Sitzend lesen", "sitting reading book sitzen lesen"), "sitting": ("Sitzen", "sitting sit sitzen"),
 "sleek": ("Elegant", "sleek cool style"), "sprinting": ("Sprinten", "sprinting sprint run sport"),
 "strolling": ("Spazieren", "strolling walk walking spazieren gehen"), "swinging": ("Schaukeln", "swinging swing playground schaukel"),
 "unboxing": ("Auspacken", "unboxing box parcel paket"), "zombieing": ("Zombie", "zombie halloween"),
 "doggie": ("Hund", "dog doggie hund tier"),
}
def doodles():
    out = []
    for f in sorted(glob.glob(ROH + "/opendoodles/svg/*.svg")):
        key = os.path.basename(f)[:-4].lower()
        de, w = DOODLE.get(key, (key.replace("-", " ").capitalize(), key.replace("-", " ")))
        k = "Tiere" if key in ("dog-jump", "petting", "doggie") else ("Sport und Bewegung" if key in ("ballet", "dancing", "jumping", "running", "sprinting", "roller-skating", "rolling", "float", "levitate", "swinging", "groovy", "moshing") else "Alltag und Ruhe")
        try:
            vb, s, v = svg_zu_eintrag(lies(f), "d%s_" % re.sub(r"\W", "", key), max_bytes=200000)
        except Exception as e:
            fehler.append(("opendoodles", key, str(e))); continue
        out.append({"id": key, "n": de, "w": ("doodle sketch person " + w).lower(), "k": k, "vb": vb, "s": s})
    return out

# ---------- Humaaans ----------
def humaaans():
    out = []
    for f in sorted(glob.glob(ROH + "/humaaans/svg/*.svg")):
        b = os.path.basename(f)
        key = b.split("_", 1)[1][:-4]
        n = "Szene weit" if key == "wide-shot" else "Szene %s" % key.split("-")[-1]
        try:
            vb, s, v = svg_zu_eintrag(lies(f), "h%s_" % re.sub(r"\W", "", key), max_bytes=400000)
        except Exception as e:
            fehler.append(("humaaans", b, str(e))); continue
        out.append({"id": key, "n": n, "w": "humaaans people persons scene illustration menschen szene", "k": "Szenen", "vb": vb, "s": s})
    return out

def baue(pid, name, eintraege, quelle, urheber, lizenzdatei_text, beleg, art="farbe"):
    # Paket-Standard-vb: gleichfoermig; Eintraege behalten eigenes vb
    teile, index = schreibe_teile(pid, eintraege)
    gr = sum(len(kompakt(e).encode()) for e in eintraege)
    os.makedirs(MAT + "/lizenzen", exist_ok=True)
    open(MAT + "/lizenzen/%s.txt" % pid, "w", encoding="utf-8").write(lizenzdatei_text)
    return {"id": pid, "name": name, "reiter": "figuren", "art": art, "anzahl": len(eintraege),
            "vb": "0 0 240 324", "wurzel": "", "teile": teile, "index": index, "sprache": "de",
            "lizenz": "CC0-1.0", "lizenzDatei": "material/lizenzen/%s.txt" % pid,
            "quelle": quelle, "urheber": urheber, "fassung": "Webseite-Stand " + HEUTE,
            "nennung": None, "geprueft": HEUTE, "beleg": beleg}

LIZ = """{name}
Lizenz: Creative Commons Zero 1.0 (CC0 1.0 Universal), gemeinfrei gewidmet.
Urheber: Pablo Stanley.
Quelle: {url}
Wortlaut auf der Seite (gelesen am 2026-11-28): "{satz}"
Lizenztext: https://creativecommons.org/publicdomain/zero/1.0/legalcode
Hinweis: CC0 deckt keine Marken-, Persoenlichkeits- oder Datenschutzrechte Dritter. Die Figuren sind frei erfunden.
"""

def main():
    verz = []
    e = peeps()
    verz.append(baue("openpeeps", "Open Peeps", e, "https://www.openpeeps.com", "Pablo Stanley",
        LIZ.format(name="Open Peeps", url="https://www.openpeeps.com", satz="Free for commercial and personal use under CC0 License."),
        "openpeeps.com, Kopfzeile: «Free for commercial and personal use under CC0 License.»; Bilddateien von cdn.prod.website-files.com (die fertigen Figuren der Startseite; die Bibliothek zum Zusammenbauen liegt nur bei Gumroad/Blush und ist nicht maschinell ladbar)"))
    e = doodles()
    verz.append(baue("opendoodles", "Open Doodles", e, "https://www.opendoodles.com", "Pablo Stanley",
        LIZ.format(name="Open Doodles", url="https://www.opendoodles.com", satz="Free for Commercial and Personal Use. No need to credit, license, or anything."),
        "opendoodles.com, Fusszeile mit CC0-Zeichen; SVG von opendoodles.s3-us-west-1.amazonaws.com (verlinkt auf der Seite)"))
    e = humaaans()
    verz.append(baue("humaaans", "Humaaans (Szenen)", e, "https://www.humaaans.com", "Pablo Stanley",
        LIZ.format(name="Humaaans", url="https://www.humaaans.com", satz="CC0 Free for commercial or personal use by Pablo Stanley."),
        "humaaans.com: «CC0 Free for commercial or personal use» mit Link auf creativecommons.org/share-your-work/public-domain/cc0/; nur die 5 Szenen der Webseite sind ladbar, die Bibliothek (gum.co/humaaans, blush.design) ist nicht maschinell ladbar"))
    for v in verz:
        v["vb"] = "0 0 240 324" if v["id"] == "openpeeps" else "0 0 1024 768"
    verzeichnis_schreiben("figuren_a", verz)
    for v in verz: print(v["id"], v["anzahl"], [t["datei"] for t in v["teile"]])
    print("Fehler", fehler)

main()
