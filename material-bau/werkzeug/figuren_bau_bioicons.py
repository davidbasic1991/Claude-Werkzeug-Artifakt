#!/usr/bin/env python3
# Baut das Paket Bioicons (nur Lizenzen CC0, CC BY 4.0, CC BY 3.0) fuer den Reiter illustrationen.
import sys, os, re, json, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figuren_lib import *

ROH = P + "/material-bau/roh/bioicons/x"
HEUTE = "2026-11-28"
LIZ = {"cc-0": ("CC0-1.0", "CC0 1.0"), "cc-by-4.0": ("CC-BY-4.0", "CC BY 4.0"), "cc-by-3.0": ("CC-BY-3.0", "CC BY 3.0")}
KAT = {"Amino-Acids": "Aminosäuren", "Animals": "Tiere", "Blood_Immunology": "Blut und Immunsystem", "Cell_culture": "Zellkultur",
       "Cell_lines": "Zelllinien", "Cell_membrane": "Zellmembran", "Cell_types": "Zelltypen", "Chemistry": "Chemie",
       "Chemo-_and_Bioinformatics": "Bioinformatik", "Computer_hardware": "Computer", "Epigenetics": "Epigenetik",
       "Extracellular_matrix": "Extrazelluläre Matrix", "General_items": "Allgemeine Gegenstände", "Genetics": "Genetik",
       "Genomics": "Genomik", "Human_physiology": "Körper des Menschen", "Imaging": "Bildgebung",
       "Intracellular_components": "Zellbestandteile", "Lab_apparatus": "Laborgeräte", "Machine_Learning": "Maschinelles Lernen",
       "Microbiology": "Mikrobiologie", "Molecular_Biology": "Molekularbiologie", "Molecular_modelling": "Molekülmodelle",
       "Nanotechnology": "Nanotechnologie", "Neuroscience": "Nervensystem", "Nucleic_acids": "Nukleinsäuren", "Oncology": "Krebs",
       "Parasites": "Parasiten", "Peptides": "Peptide", "People-Other": "Menschen", "Plants_Algae": "Pflanzen und Algen",
       "Procedures": "Verfahren", "Receptors_channels": "Rezeptoren", "Safety_symbols": "Sicherheitszeichen",
       "Scientific_graphs": "Diagramme", "Tissues": "Gewebe", "Viruses": "Viren"}

ROHQ = {}

def main():
    info = json.load(open(ROH + "/static/icons/icons.json", encoding="utf-8"))
    autoren = json.load(open(ROH + "/static/icons/authors.json", encoding="utf-8"))
    out = []; skip = collections.Counter(); ids = set()
    liste = []
    imap = dict(((i["license"], i["category"], i["name"]), i["author"]) for i in info)
    for lic in LIZ:
        basis = ROH + "/static/icons/" + lic
        for wurzel, ds, fs in os.walk(basis):
            for fn in sorted(fs):
                if not fn.endswith(".svg"): continue
                rel = os.path.relpath(wurzel, basis).split(os.sep)
                cat = rel[0]; au = rel[1] if len(rel) > 1 else imap.get((lic, cat, fn[:-4]), "unbekannt")
                liste.append((lic, cat, au, fn[:-4], os.path.join(wurzel, fn)))
    liste.sort()
    print("Dateien", len(liste), "icons.json", len(info))
    figur_dez = 1
    import figuren_lib
    figuren_lib.DEZ[0] = 1
    for (lic, cat, au, name, pfad) in liste:
        try:
            nr = len(out) + 1
            vb, s, v = svg_zu_eintrag(open(pfad, encoding="utf-8", errors="replace").read(), "b%d_" % nr, max_bytes=int(os.environ.get('FIGUREN_MAXB','22000')))
        except Exception as e:
            skip["svg: " + str(e)[:20]] += 1; continue
        if v: skip["verbotenes entfernt"] += 1
        if not vb: skip["ohne viewBox"] += 1; continue
        eid = "%s-%s-%s" % (lic.replace("cc-", "cc").replace("-", ""), re.sub(r"\W+", "_", cat)[:12], re.sub(r"\W+", "_", name))
        if eid in ids: eid += "-%d" % nr
        ids.add(eid); ROHQ[eid] = pfad
        autor = au.replace("--", " ").replace("-", " ").replace("_", " ").strip()
        autor_name = [a for a in autoren if re.sub(r"\W+", "", a).lower() == re.sub(r"\W+", "", au).lower()]
        autor_txt = autor_name[0] if autor_name else autor
        lk, ltxt = LIZ[lic]
        q = "«%s» von %s (bioicons.com), %s" % (name.replace("_", " "), autor_txt, ltxt)
        w = (name.replace("_", " ") + " " + cat.replace("_", " ") + " " + autor_txt + " bio science").lower()
        out.append({"id": eid, "n": name.replace("_", " "), "w": w, "k": KAT.get(cat, cat.replace("_", " ")), "vb": vb, "s": s, "q": q, "l": lk})
    sk=collections.Counter(("zu gross" if k.startswith("svg: zu gross") else k) for k in skip for _ in range(skip[k]))
    print("gebaut", len(out), dict(sk))
    if os.environ.get('FIGUREN_NUR_ERZEUGEN'): return out
    teile, index = schreibe_teile("bioicons", out)
    for l in ("cc-0", "cc-by-4.0", "cc-by-3.0"): pass
    txt = "Bioicons (https://bioicons.com, GitHub duerrsimon/bioicons)\nLizenz je Icon, enthalten sind nur Icons mit CC0 1.0, CC BY 4.0 und CC BY 3.0.\nRepository-Hinweis (README.md, gelesen 2026-11-28): Please always cite the individual icons and their respective license.\nJeder Eintrag traegt die fertige Quellenzeile im Feld q und das Kuerzel im Feld l.\n\n"
    for l in ("cc-0", "cc-by-4.0", "cc-by-3.0"):
        txt += "=" * 70 + "\nOrdner static/icons/%s/LICENSE im Repository:\n%s\n" % (l, open(ROH + "/static/icons/%s/LICENSE" % l, encoding="utf-8").read())
    open(MAT + "/lizenzen/bioicons.txt", "w", encoding="utf-8").write(txt)
    zaehl = collections.Counter(e["l"] for e in out)
    e = {"id": "bioicons", "name": "Bioicons (Wissenschaft, Biologie, Körper)", "reiter": "illustrationen", "art": "farbe", "anzahl": len(out),
         "vb": "0 0 100 100", "wurzel": "", "teile": teile, "index": index, "sprache": "en",
         "lizenz": "CC0-1.0 / CC-BY-4.0 / CC-BY-3.0 (je Eintrag)", "lizenzDatei": "material/lizenzen/bioicons.txt",
         "quelle": "https://bioicons.com", "urheber": "Verschieden, je Eintrag in der Quellenzeile (u. a. Servier, DBCLS/TogoTV)", "fassung": "GitHub duerrsimon/bioicons main, Stand 2026-11-28",
         "nennung": "je Eintrag", "geprueft": HEUTE,
         "beleg": "README.md: «Please always cite the individual icons and their respective license.»; Lizenz je Ordner static/icons/<lizenz>/LICENSE; verteilt: " + json.dumps(dict(zaehl)) + "; ausgelassen: CC BY-SA, MIT, BSD (nicht verlangt), SVG ueber 22 KB Innenleben (Tempo und Gesamtgroesse) und fehlerhafte SVG; Zahlen auf 1 Nachkommastelle gerundet"}
    verzeichnis_schreiben("bioicons", [e])
    print(teile, index)

if __name__ == '__main__': main()
