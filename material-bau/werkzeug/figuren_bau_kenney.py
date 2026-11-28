#!/usr/bin/env python3
# Baut Kenney-Pakete (CC0): Board Game Icons, Board Game Info, UI Pack (Blau), Emotes (aus dem Vektorbogen), Shape Characters (Uebersicht).
import sys, os, re, json, glob, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figuren_lib import *

ROH = P + "/material-bau/roh/kenney"
HEUTE = "2026-11-28"

W = {"arrow": "Pfeil", "clockwise": "im Uhrzeigersinn", "counterclockwise": "gegen den Uhrzeigersinn", "cross": "Kreuz", "divided": "geteilt",
     "diagonal": "diagonal", "horizontal": "waagrecht", "vertical": "senkrecht", "reserve": "umkehren", "right": "rechts", "left": "links", "curve": "Kurve",
     "rotate": "drehen", "award": "Auszeichnung", "book": "Buch", "closed": "zu", "open": "offen", "bow": "Bogen", "campfire": "Lagerfeuer",
     "card": "Karte", "cards": "Karten", "add": "hinzufügen", "remove": "entfernen", "subtract": "abziehen", "down": "unten", "up": "oben", "flip": "wenden",
     "flipdouble": "doppelt wenden", "lift": "heben", "place": "legen", "outline": "Umriss", "tap": "antippen", "target": "Ziel", "collection": "Sammlung",
     "fan": "Fächer", "order": "ordnen", "return": "zurück", "seek": "suchen", "shift": "verschieben", "shuffle": "mischen", "skull": "Totenkopf",
     "stack": "Stapel", "high": "hoch", "take": "nehmen", "under": "unter", "character": "Figur", "bishop": "Läufer", "king": "König", "knight": "Springer",
     "pawn": "Spielfigur", "pawns": "Spielfiguren", "queen": "Dame", "rook": "Turm", "chess": "Schach", "crown": "Krone", "dice": "Würfel", "number": "Zahl",
     "detailed": "detailliert", "empty": "leer", "out": "aus", "question": "Frage", "shield": "Schild", "sword": "Schwert", "direction": "Richtung",
     "e": "Ost", "n": "Nord", "s": "Süd", "w": "West", "dollar": "Dollar", "exploding": "explodierend", "fire": "Feuer", "flag": "Fahne", "square": "Quadrat",
     "triangle": "Dreieck", "flask": "Kolben", "full": "voll", "half": "halb", "head": "Kopf", "tails": "Zahl", "hand": "Hand", "cube": "Würfel",
     "hexagon": "Sechseck", "token": "Spielstein", "tokens": "Spielsteine", "tile": "Plättchen", "switch": "tauschen", "hourglass": "Sanduhr",
     "bottom": "unten", "top": "oben", "lock": "Schloss", "notepad": "Notizblock", "write": "schreiben", "pouch": "Beutel", "puzzle": "Puzzle",
     "resource": "Rohstoff", "apple": "Apfel", "iron": "Eisen", "lumber": "Rundholz", "planks": "Bretter", "wheat": "Weizen", "wood": "Holz", "rhombus": "Raute",
     "pentagon": "Fünfeck", "spinner": "Drehscheibe", "segment": "Segment", "structure": "Gebäude", "church": "Kirche", "farm": "Bauernhof", "gate": "Tor",
     "house": "Haus", "tower": "Turm", "wall": "Mauer", "watchtower": "Wachturm", "suit": "Kartenfarbe", "clubs": "Kreuz", "diamonds": "Karo", "hearts": "Herz",
     "spades": "Pik", "broken": "gebrochen", "tag": "Etikett", "infinite": "unendlich", "infinte": "unendlich", "check": "Haken", "timer": "Zeitmesser",
     "give": "geben", "in": "hinein", "shadow": "Schatten", "table": "Tisch", "skip": "überspringen", "reverse": "umkehren", "close": "nah", "diagonal": "diagonal",
     "ages": "Alter", "all": "alle", "age": "Alter", "choking": "Verschlucken", "hazard": "Gefahr", "duration": "Dauer", "heavy": "schwer", "text": "mit Text",
     "interaction": "Austausch", "knowledge": "Wissen", "light": "leicht", "luck": "Glück", "medium": "mittel", "miniatures": "Figuren", "pen": "Stift", "paper": "Papier",
     "players": "Spielende", "alternative": "Variante", "stopwatch": "Stoppuhr", "strong": "derb", "language": "Sprache", "tablet": "Tablet", "teams": "Teams",
     "tiles": "Plättchen", "blank": "leer", "panel": "Tafel", "button": "Knopf", "rectangle": "rechteckig", "round": "rund", "border": "Rand", "depth": "Tiefe", "flat": "flach",
     "gloss": "glänzend", "gradient": "Verlauf", "line": "Linie", "color": "farbig", "grey": "grau", "circle": "Kreis", "checkmark": "Häkchen", "slide": "Schieber",
     "hangle": "Griff", "section": "Abschnitt", "star": "Stern", "decorative": "verziert", "basic": "einfach", "small": "klein", "icon": "Symbol", "sword": "Schwert",
     "d6": "W6", "d4": "W4", "d8": "W8", "d10": "W10", "d12": "W12", "d20": "W20", "d2": "W2", "d3": "W3", "3d": "3D", "ccw": "gegen den Uhrzeigersinn", "cw": "im Uhrzeigersinn",
     "scale": "Waage", "tablet": "Tablet", "ud": ""}

def deutsch(key):
    teile = re.split(r"[_]", key)
    out = []
    for t in teile:
        tl = t.lower()
        out.append(W.get(tl, t))
    return " ".join(x for x in out if x).strip().capitalize() if out else key

def kat_icons(k):
    if k.startswith(("arrow", "direction")): return "Pfeile"
    if k.startswith(("card", "suit", "hand_card")): return "Karten"
    if re.match(r"(d\d|dice|exploding|flip)", k): return "Würfel und Münze"
    if k.startswith(("pawn", "character", "chess", "token", "pouch", "hand", "crown")): return "Figuren und Spielsteine"
    if k.startswith(("hexagon", "pentagon", "rhombus", "puzzle", "spinner")): return "Formen"
    if k.startswith(("structure", "resource", "campfire", "fire", "flask", "bow", "sword", "shield", "skull", "award", "dollar")): return "Gebäude und Rohstoffe"
    if k.startswith(("timer", "hourglass")): return "Zeit"
    if k.startswith(("tag", "flag", "book", "notepad", "lock")): return "Marken und Zeichen"
    return "Weitere"

def kat_info(k):
    if k.startswith("players"): return "Spielende"
    if k.startswith(("ages", "choking", "duration")): return "Alter und Dauer"
    return "Eigenschaften"

def kat_ui(k):
    for p, c in (("arrow", "Pfeile"), ("button", "Knöpfe"), ("check", "Auswahlfelder"), ("icon", "Symbole"), ("slide", "Schieberegler"), ("star", "Sterne")):
        if k.startswith(p): return c
    return "Weitere"

def bbox(t):
    xs = []; ys = []
    for d in re.findall(r' d="([^"]+)"', t):
        n = [float(x) for x in re.findall(r"-?\d+\.?\d*", d)]
        xs += n[0::2]; ys += n[1::2]
    return min(xs), min(ys), max(xs), max(ys)

def weiss(kl, v):
    if kl == "fill" and v.upper() in ("#FFFFFF", "#FFF"): return "currentColor"
    return v

def baue_icons():
    out = []; fehler = []
    farben = collections.Counter()
    for f in sorted(glob.glob(ROH + "/board-game-icons/x/Vector/Icons/*.svg")):
        key = os.path.basename(f)[:-4]
        t = open(f, encoding="utf-8").read()
        farben.update(re.findall(r'fill="(#[0-9A-Fa-f]+)"', t))
        try:
            vb, s, v = svg_zu_eintrag(t, "bg%d_" % (len(out) + 1), farbe_map=weiss)
        except Exception as e:
            fehler.append((key, str(e))); continue
        out.append({"id": key, "n": deutsch(key), "w": (key.replace("_", " ") + " board game brettspiel spiel").lower(), "k": kat_icons(key), "vb": "-37 -37 74 74", "s": s})
    print("icons Farben:", dict(farben)); print("Fehler:", fehler)
    return out

def baue_info():
    out = []
    for f in sorted(glob.glob(ROH + "/board-game-info/x/Vector/Default/*.svg")):
        key = os.path.basename(f)[:-4]
        t = open(f, encoding="utf-8").read()
        try:
            vb, s, v = svg_zu_eintrag(t, "bi%d_" % (len(out) + 1))
        except Exception as e:
            print("info", key, e); continue
        out.append({"id": key, "n": deutsch(key), "w": (key.replace("_", " ") + " board game info brettspiel schachtel angaben").lower(), "k": kat_info(key), "vb": "-64 -64 128 128", "s": s})
    return out

def baue_ui():
    out = []
    for f in sorted(glob.glob(ROH + "/ui-pack/x/Vector/Blue/*.svg")):
        key = os.path.basename(f)[:-4]
        t = open(f, encoding="utf-8").read()
        try:
            vb, s, v = svg_zu_eintrag(t, "ui%d_" % (len(out) + 1))
            x0, y0, x1, y1 = bbox(t)
        except Exception as e:
            print("ui", key, e); continue
        out.append({"id": key, "n": deutsch(key), "w": (key.replace("_", " ") + " ui button interface knopf blau blue").lower(), "k": kat_ui(key),
                    "vb": "%s %s %s %s" % tuple(runde(str(round(x, 2))) for x in (x0 - .5, y0 - .5, x1 - x0 + 1, y1 - y0 + 1)), "s": s})
    return out

def baue_emotes():
    t = open(ROH + "/emotes-pack/x/Vector/emotes_vector.svg", encoding="utf-8").read()
    defs = dict(re.findall(r'(<linearGradient[^>]*?id="(gradient\d+)"[^>]*>.*?</linearGradient>)', t, flags=re.S) and [(m[1], m[0]) for m in re.findall(r'(<linearGradient[^>]*?id="(gradient\d+)"[^>]*>.*?</linearGradient>)', t, flags=re.S)])
    defs.update(dict((m[1], m[0]) for m in re.findall(r'(<radialGradient[^>]*?id="(gradient\d+)"[^>]*>.*?</radialGradient>)', t, flags=re.S)))
    body = t[t.index("</defs>") + 7:]
    pfade = re.findall(r"<path[^>]*/>", body)
    bb = []
    for p in pfade:
        d = re.search(r' d="([^"]+)"', p).group(1)
        n = [float(x) for x in re.findall(r"-?\d+\.?\d*", d)]
        xs = n[0::2]; ys = n[1::2]
        bb.append((p, min(xs), min(ys), max(xs), max(ys)))
    # Gruppen: Pfade, deren Rahmen (mit Abstand 9) sich beruehren
    par = list(range(len(bb)))
    def fi(i):
        while par[i] != i:
            par[i] = par[par[i]]; i = par[i]
        return i
    G = 9
    for i in range(len(bb)):
        for j in range(i + 1, len(bb)):
            a_, b_ = bb[i], bb[j]
            if a_[1] - G <= b_[3] and b_[1] - G <= a_[3] and a_[2] - G <= b_[4] and b_[2] - G <= a_[4]:
                par[fi(i)] = fi(j)
    gr = collections.OrderedDict()
    for i in range(len(bb)): gr.setdefault(fi(i), []).append(bb[i])
    zellen = {}
    for q in bb:
        cx = (q[1] + q[3]) / 2; cy = (q[2] + q[4]) / 2
        zellen.setdefault((int((cx - 16) // 40), int((cy - 16) // 40)), []).append(q)
    out = []
    print("Emote-Zellen", len(zellen))
    zl = [(z, ps) for z, ps in sorted(zellen.items(), key=lambda kv: (kv[0][1], kv[0][0])) if len(ps) >= 2 or max(q[3] - q[1] for q in ps) > 20]
    for i, (zelle, ps) in enumerate(zl, 1):
        x0 = min(p[1] for p in ps); y0 = min(p[2] for p in ps); x1 = max(p[3] for p in ps); y1 = max(p[4] for p in ps)
        brauch = set(re.findall(r"url\(#(gradient\d+)\)", "".join(p[0] for p in ps)))
        svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s %s %s %s"><defs>%s</defs>%s</svg>' % (x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2, "".join(defs[g] for g in sorted(brauch) if g in defs), "".join(p[0] for p in ps))
        try:
            vb, s, v = svg_zu_eintrag(svg, "em%d_" % i)
        except Exception as e:
            print("emote", i, e); continue
        if float(vb.split()[2]) > 60 or float(vb.split()[3]) > 60: continue
        out.append({"id": "emote-%02d" % i, "n": "Emote %d" % i, "w": "emote emoticon speech bubble sprechblase gesicht gefuehl gefühl face symbol kenney", "k": ("Emotes" if zelle[1] < 3 else ("Emotes Pixel" if zelle[1] < 6 else "Sprechblasen")), "vb": vb, "s": s})
    return out

def baue_formfiguren():
    t = open(ROH + "/shape-characters/x/Vector/overview.svg", encoding="utf-8").read()
    vb, s, v = svg_zu_eintrag(t, "sc_", max_bytes=300000)
    return [{"id": "uebersicht", "n": "Formfiguren: Übersicht", "w": "shape characters figuren formen gesichter uebersicht kenney", "k": "Formfiguren", "vb": "0 0 1280 720", "s": s}]

def mach(pid, name, es, reiter, art, vb, wurzel, quelle, fassung, beleg, lizfile, nennung=None, sprache="de"):
    teile, index = schreibe_teile(pid, es)
    txt = open(lizfile, encoding="utf-8").read()
    open(MAT + "/lizenzen/%s.txt" % pid, "w", encoding="utf-8").write("Kenney (www.kenney.nl), Paket: %s\nQuelle: %s\nLizenzdatei des Pakets (License.txt), gelesen %s:\n\n%s" % (name, quelle, HEUTE, txt))
    return {"id": pid, "name": name, "reiter": reiter, "art": art, "anzahl": len(es), "vb": vb, "wurzel": wurzel, "teile": teile, "index": index,
            "sprache": sprache, "lizenz": "CC0-1.0", "lizenzDatei": "material/lizenzen/%s.txt" % pid, "quelle": quelle, "urheber": "Kenney",
            "fassung": fassung, "nennung": nennung, "geprueft": HEUTE, "beleg": beleg}

def main():
    verz = []
    e = baue_icons()
    verz.append(mach("kenney-brettspiel-symbole", "Kenney: Brettspiel-Symbole", e, "illustrationen", "flaeche", "-37 -37 74 74", 'fill="currentColor"', "https://kenney.nl/assets/board-game-icons",
        "Board Game Icons 1.1 (22.07.2024)", "License.txt im Paket: «License: (Creative Commons Zero, CC0)»; Seite: «Creative Commons CC0»", ROH + "/board-game-icons/x/License.txt"))
    e = baue_info()
    verz.append(mach("kenney-brettspiel-angaben", "Kenney: Brettspiel-Angaben (Alter, Dauer, Spielende)", e, "illustrationen", "farbe", "-64 -64 128 128", "", "https://kenney.nl/assets/board-game-info",
        "Board Game Info (nur Ordner Default)", "License.txt im Paket: CC0; Ordner Fantasy und Space bewusst nicht aufgenommen (gleiche Symbole in anderer Gestaltung)", ROH + "/board-game-info/x/License.txt"))
    e = baue_ui()
    verz.append(mach("kenney-ui", "Kenney: Knöpfe, Pfeile, Auswahlfelder", e, "illustrationen", "farbe", "0 0 64 64", "", "https://kenney.nl/assets/ui-pack",
        "UI Pack (nur Farbe Blau)", "License.txt im Paket: CC0; Farben Grün, Grau, Rot, Gelb, Extra nicht aufgenommen (gleiche Formen)", ROH + "/ui-pack/x/License.txt"))
    e = baue_emotes()
    verz.append(mach("kenney-emotes", "Kenney: Emotes", e, "illustrationen", "farbe", "0 0 64 64", "", "https://kenney.nl/assets/emotes-pack",
        "Emotes Pack, Vektorbogen emotes_vector.svg", "License.txt im Paket: CC0; aus dem Vektorbogen nach Raster zerlegt (die 513 PNG nicht aufgenommen, Grenze 60 Bilddateien)", ROH + "/emotes-pack/x/License.txt"))
    e = baue_formfiguren()
    verz.append(mach("kenney-formfiguren", "Kenney: Formfiguren (Übersicht)", e, "illustrationen", "farbe", "0 0 1280 720", "", "https://kenney.nl/assets/shape-characters",
        "Shape Characters, overview.svg", "License.txt im Paket: CC0; nur die Übersichtsgrafik, Einzelteile liegen im Paket nur als PNG", ROH + "/shape-characters/x/License.txt"))
    verzeichnis_schreiben("kenney", verz)
    for v in verz: print(v["id"], v["anzahl"], [t["datei"] for t in v["teile"]])

main()
