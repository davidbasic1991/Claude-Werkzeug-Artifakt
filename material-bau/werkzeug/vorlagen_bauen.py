#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""vorlagen_bauen.py: erzeugt src/js/68c-vorlagenpakete-daten.js (Runde 3, Paket «daten»).

Aufruf:  python3 -I material-bau/werkzeug/vorlagen_bauen.py   (aus P oder mit absolutem Pfad)
Liest nichts aus Davids Ordnern. Alle Werte der drei Originale stehen unten als Zahlen mit Beleg
(Datei, XML-Element); gelesen am 28.11.2026 aus D1/D2/D3 (siehe aenderungen/runde3-daten.md).
Varianten entstehen als Basis plus Änderungen; die fertige Datei enthält vollständige Pakete.
"""
import copy, json, os, sys

HIER = os.path.dirname(os.path.abspath(__file__))
P = os.path.abspath(os.path.join(HIER, '..', '..'))
ZIEL = os.path.join(P, 'src', 'js', '68c-vorlagenpakete-daten.js')

# ---------- Schriften (Namen laut VORLAGEN-VERTRAG-ERGAENZUNG.md, Abschnitt 5) ----------
CG, TG, SS, ZS, AH, PO, BC, MO, IN = ('Century Gothic', 'TeX Gyre Adventor', 'Source Serif 4', 'Zilla Slab',
                                      'Atkinson Hyperlegible', 'Poppins', 'Barlow Condensed', 'IBM Plex Mono', 'Inter')

TW = 1 / 56.6929          # Twips -> mm
def mm(tw): return round(tw * TW, 2)

# ---------- Farben ----------
def lum(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def kontrast(a, b):
    x, y = lum(a), lum(b); return (max(x, y) + 0.05) / (min(x, y) + 0.05)
def mische(a, b, t):
    a = a.lstrip('#'); b = b.lstrip('#')
    return '#' + ''.join('%02X' % round(int(a[i:i + 2], 16) * (1 - t) + int(b[i:i + 2], 16) * t) for i in (0, 2, 4))

def V(name, schrift, groesse, farbe, zh, davor, danach, fett=False, kursiv=False, ebene=0, **extra):
    v = {'name': name, 'schrift': schrift, 'groesse': groesse, 'fett': fett, 'kursiv': kursiv, 'farbe': farbe,
         'zeilenhoehe': zh, 'davor': davor, 'danach': danach, 'ebene': ebene}
    v.update(extra); return v
def L(breite, farbe, abstand=1, stil=None):
    o = {'breite': breite, 'farbe': farbe, 'abstand': abstand}
    if stil: o['stil'] = stil
    return o
def Z(name, basis=None, **felder):
    """Zeichenvorlage (Vertrag 3, Fassung 2): art 'zeichen', nur die genannten Felder (schrift, groesse, fett, kursiv, farbe), optional basis."""
    o = {'name': name, 'art': 'zeichen'}
    if basis: o['basis'] = basis
    o.update(felder); return o
def ABG(name, basis, **felder):
    """Abgeleitete Absatzvorlage (Vertrag 3, Fassung 2): nennt nur, was sie von ihrer Basis (Id im Paket oder im Werkzeug) unterscheidet."""
    o = {'name': name, 'basis': basis}
    o.update(felder); return o
def K(flaeche, rand, randStil, randBreite, titel, text):
    return {'flaeche': flaeche, 'rand': rand, 'randStil': randStil, 'randBreite': randBreite, 'titel': titel, 'text': text}
def FORM(x, y, b, h, fuellung, form='rechteck', linie=None, lb=0):
    return {'typ': 'form', 'platzhalter': None, 'rolle': 'frei', 'bloecke': [], 'x': x, 'y': y, 'b': b, 'h': h,
            'form': form, 'fuellung': fuellung, 'linie': linie, 'linienbreite': lb, 'text': '', 'textfarbe': '#FFFFFF',
            'textgroesse': 14, 'fett': False}

def merge(a, b):
    """b in a hineinschreiben (tief); None wird als null gesetzt."""
    for k, v in b.items():
        if isinstance(v, dict) and isinstance(a.get(k), dict) and not v.get('__ersetzen'): merge(a[k], v)
        else:
            if isinstance(v, dict): v = {x: y for x, y in v.items() if x != '__ersetzen'}
            a[k] = copy.deepcopy(v)
    return a

# =====================================================================================
# A. ORIGINALE
# =====================================================================================

# ---------- D1 «Designsystem Basix Pro.dotx» (word/styles.xml, numbering.xml, footer2.xml, document.xml) ----------
F1 = TG            # docDefaults/rPrDefault rFonts = TeX Gyre Adventor (beschafft laut Ergänzung 5)
def d1_dossier(normal_schrift, normal, jc_normal):
    """Die «custom»-Vorlagen des Arbeitsdossiers (in D1 und D2 gleich definiert, erben aber das jeweilige Normal).
    normal = (groesse, zeilenhoehe, davor, danach, farbe)."""
    g, zh, dv, dn, fa = normal
    al = {'ausrichtung': jc_normal} if jc_normal else {}
    def X(name, gr, farbe, z, davor, danach, fett=False, **e):
        o = dict(al); o.update(e)
        return V(name, normal_schrift, gr, farbe, z, davor, danach, fett=fett, **o)
    kal = X('Überschrift Kalenderwochen', 30, '#5B3A29', 1.0, dv, dn, True, ausrichtung='block', linieUnten=L(3, '#C49A6C', 1))
    return {
        'kalenderwochen': kal,
        'lernziele': X('Lernziele', 14, '#5B3A29', 1.0, dv, dn, True, linieUnten=L(1.5, '#C49A6C', 1)),
        'schoene-ueberschrift': X('Schöne Überschrift', 14, '#5B3A29', 1.0, 3, 3, True, linieUnten=L(1.5, '#C49A6C', 1)),
        'arbeitsauftragsleiste': X('Arbeitsauftragsleiste', 9, '#FFFFFF', 1.0, dv, dn, True),
        'praxissituation': X('Praxissituation', 12, '#976B3F', 1.0, dv, 8, True, laufweite=1.7, unterstrichen=True),
        'unterrichtsplanung': X('Unterrichtsplanung', g, '#FFFFFF', 1.0, dv, dn, True),
        'glossartext': X('Glossartext', g, '#241812', 1.0, dv, dn, True),
        'glossar': X('Glossar', 12, '#FFFFFF', 1.0, dv, 0, True, laufweite=1.4),
        'lernzieltext': X('Lernzieltext', 10, fa, 1.3, dv, 0, einzugLinks=mm(-34)),
        'lernziel-kstufe': X('Lernziel K-Stufe', 12, '#FFFFFF', 1.0, dv, 0, True, ausrichtung='mitte'),
        'sie-koennen': X('Sie können …', 12, '#442B1E', 1.0, dv, dn, True),
        'vorwissenfragen': X('Vorwissenfragen', 15, '#FFFFFF', 1.0, dv, 0, True, ausrichtung='mitte'),
        'vorwissen-text': X('Vorwissen-Text', g, fa, 1.3, dv, 0),
        'hilfe-titel': X('Titel Hilfe', 12, '#976B3F', 1.15, dv, 0, True, laufweite=1.5),
        'hilfetext': X('Hilfetext', g, fa, 1.15, dv, 0),
        'kw-wochentitel': X('KW Wochentitel', 22, '#5B3A29', 1.0, dv, dn, True, ausrichtung='block'),
        # basedOn Kalenderwochen: Linie 3 pt tan und fett geerbt
        'kw-lerncheck': X('KW Lerncheck', 20, '#976B3F', 1.15, 4, 4, True, ausrichtung='links', linieUnten=L(3, '#C49A6C', 1)),
        # nicht basedOn Normal, eigene Schrift Century Gothic, 11 pt, 1,08, nach 2 pt
        'gehirnvorwissen': V('Gehirnvorwissen', CG, 11, '#241812', 1.08, 0, 2),
        'titelseite': V('Titelseite', CG, 11, '#241812', 1.08, 0, 2),
        'titelseite-alles': V('Titelseite Alles', CG, 11, '#241812', 1.08, 0, 2),
    }

D1_V = {
    # Standard: sz 20, spacing before 0 after 120 line 360, jc both, color 241812
    'standard': V('Standard', F1, 10, '#241812', 1.5, 0, 6, ausrichtung='block'),
    'titel': V('Titel', F1, 34, '#241812', 1.08, 0, 0, ausrichtung='links'),
    'u1': V('Überschrift 1', F1, 22, '#241812', 1.05, 36, 0, ebene=1, ausrichtung='links'),
    'u2': V('Überschrift 2', F1, 13, '#5B3A29', 1.25, 16, 4, fett=True, ebene=2, ausrichtung='links'),
    'u3': V('Überschrift 3', F1, 11, '#241812', 1.25, 12, 3, fett=True, ebene=3, ausrichtung='links'),
    # kein Gegenstück in D1: aus «Beschriftung»-Farbe und «Tabellentext»-Grösse abgeleitet
    'hinweis': V('Hinweis', F1, 9, '#5B3A29', 1.35, 0, 6, ausrichtung='links'),
    'zitat': V('Zitat', F1, 12, '#F4EEE7', 1.5, 18, 18, kursiv=True, ausrichtung='block', flaeche='#241812', innen=0,
               einzugLinks=mm(480), einzugRechts=mm(480)),
    # Folien: kein Gegenstück in D1, abgeleitet von Überschrift 1 / Standard
    'folientitel': V('Folientitel', F1, 32, '#241812', 1.05, 0, 0, ebene=1, ausrichtung='links'),
    'folientext': V('Folientext', F1, 20, '#241812', 1.3, 0, 8, ausrichtung='links'),
    'untertitel': V('Untertitel', F1, 14, '#5B3A29', 1.3, 8, 0, ausrichtung='links'),
    'kicker': V('Kicker', F1, 11, '#976B3F', 1.3, 0, 8, ausrichtung='links'),
    'titelangaben': V('Titelangaben', F1, 8, '#5B3A29', 1.35, 24, 0, ausrichtung='links'),
    'kontakt': V('Kontakt', F1, 8, '#F4EEE7', 1.1, 0, 0, ausrichtung='rechts'),
    # Akzentstrich: sz 4 (2 pt), Zeile exakt 4 pt (= Faktor 2,0), vor 5 nach 24, Linie unten sz24 C49A6C space 0, Einzug rechts 9986
    'akzentstrich': V('Akzentstrich', F1, 2, '#241812', 2.0, 5, 24, ausrichtung='links', linieUnten=L(3, '#C49A6C', 0),
                      einzugRechts=mm(9986)),
    'tabellentext': V('Tabellentext', F1, 9, '#241812', 1.35, 0, 0, ausrichtung='links'),
    'beschriftung': V('Beschriftung', F1, 8, '#5B3A29', 1.08, 12, 5, ausrichtung='links'),
    'kopfzeile': V('Kopfzeile', F1, 8, '#5B3A29', 1.08, 0, 0, ausrichtung='rechts'),
    'fusszeile': V('Fusszeile', F1, 8, '#5B3A29', 1.08, 0, 0, ausrichtung='links'),
    'verzeichnis1': V('Verzeichnis 1', F1, 10, '#241812', 1.25, 8, 3, fett=True, ausrichtung='links', linieUnten=L(0.5, '#DCDAD9', 3)),
    'verzeichnis2': V('Verzeichnis 2', F1, 10, '#5B3A29', 1.25, 3, 3, ausrichtung='links', einzugLinks=mm(360), linieUnten=L(0.5, '#DCDAD9', 3)),
    # Verzeichnis 3: Themenschrift, kursiv, line 240, after 0, Einzug 440; erbt Normal (10 pt, Blocksatz)
    'verzeichnis3': V('Verzeichnis 3', CG, 10, '#241812', 1.0, 0, 0, kursiv=True, ausrichtung='block', einzugLinks=mm(440)),
    'abbildungsverzeichnis': V('Abbildungsverzeichnis', F1, 10, '#241812', 1.25, 3, 3, ausrichtung='links', linieUnten=L(0.5, '#DCDAD9', 3)),
    'listenabsatz': V('Listenabsatz', F1, 10, '#241812', 1.35, 0, 4, ausrichtung='block'),
    'aufzaehlung': V('Aufzählung', F1, 10, '#241812', 1.35, 0, 4, ausrichtung='block'),
    'nummerierung': V('Nummerierung', F1, 10, '#241812', 1.35, 0, 4, ausrichtung='block'),
    # Überschrift 4: Themenschrift (Century Gothic), kursiv A27341, vor 4 pt, erbt Normal (10 pt, 1,5, nach 6, Blocksatz)
    'u4': V('Überschrift 4', CG, 10, '#A27341', 1.5, 4, 6, kursiv=True, ausrichtung='block'),
    'zitat-intensiv': V('Intensives Zitat', F1, 10, '#A27341', 1.5, 18, 18, kursiv=True, ausrichtung='mitte',
                        linieOben=L(0.5, '#A27341', 10), linieUnten=L(0.5, '#A27341', 10), einzugLinks=mm(864), einzugRechts=mm(864)),
    'verzeichnis-titel': V('Inhaltsverzeichnisüberschrift', CG, 14, '#A27341', 1.15, 24, 0, ausrichtung='links'),
    'kein-leerraum': V('Kein Leerraum', CG, 11, '#241812', 1.0, 0, 0),
}
D1_V.update(d1_dossier(F1, (10, 1.5, 0, 6, '#241812'), 'block'))

D1 = {
    'id': 'basix-pro', 'name': 'Basix Pro', 'stamm': 'basix-pro', 'herkunft': 'original', 'zusatz': None, 'fuer': 'dokument',
    'beschreibung': 'Davids Basix-Pro-Vorlage: ruhige Grotesk, leichte grosse Überschriften mit kurzem Akzentstrich, Blocksatz und dunkler Zitatkasten.',
    'quelle': 'Designsystem Basix Pro.dotx',
    'farben': {'hintergrund': '#FFFFFF', 'text': '#241812', 'ueberschrift': '#5B3A29', 'akzent': '#C49A6C', 'flaeche': '#F4EEE7', 'linie': '#DCDAD9'},
    'schrift': F1, 'schriftTitel': None,
    'raender': {'o': 12.7, 'r': 12.7, 'u': 12.7, 'l': 12.7},
    'vorlagen': D1_V,
    'stil': {
        'toene': {'dunkel': '#241812', 'espresso': '#5B3A29', 'tan': '#C49A6C', 'hyperlink': '#976B3F', 'band': '#F4EEE7',
                  'tabellenlinie': '#DCDAD9', 'graubraun': '#8C7B6B', 'akzent-tief': '#A27341'},
        'tabelle': {'kopf': '~espresso', 'kopfText': '#FFFFFF', 'band': '~band', 'linie': '~tabellenlinie', 'linienbreite': 0.5, 'nurWaagrecht': True},
        'liste': {'zeichen': ['▪', '–', '◦', '▪'], 'farbe': '~espresso', 'nummerFett': True},
        'kopfFuss': {'groesse': 8, 'farbe': '~espresso', 'linie': {'wo': 'oben', 'breite': 0.5, 'farbe': '~tan'},
                     'seitenzahl': {'kasten': '~hyperlink', 'text': '#FFFFFF', 'fett': True}},
        # Zitatkasten des Musters: 1-Zellen-Tabelle, Füllung 241812, Zellrand 24 pt -> Kernsatz
        'kaesten': {'keyline': K('~dunkel', '~dunkel', 'keiner', 0, '~band', '~band')},
    },
}

# ---------- D2 «Designsystem FaBe Arbeitsdossier.dotx» ----------
F2 = CG   # Normal rFonts ascii = Century Gothic; Titel/Verzeichnisse Themenschrift = Century Gothic
D2_V = {
    # Normal: sz 22, after 40 (2 pt), line 259 (1,08), color 241812
    'standard': V('Standard', F2, 11, '#241812', 1.08, 0, 2),
    # Titel: sz 90, b, C49A6C, spacing -10 (-0,5 pt), line 240, after 0
    'titel': V('Titel', F2, 45, '#C49A6C', 1.0, 0, 0, fett=True, laufweite=-0.5),
    # Überschrift 1: basedOn Listenabsatz (line 240, after 2), numId 7 lvl 0 (Einzug 432 hängend 432), pBdr bottom sz24 space1 976B3F
    'u1': V('Überschrift 1', F2, 20, '#5B3A29', 1.0, 0, 2, fett=True, ebene=1, nummer='1',
            linieUnten=L(3, '#976B3F', 1), einzugLinks=mm(432), einzugErste=-mm(432)),
    'u2': V('Überschrift 2', F2, 14, '#6F4833', 1.0, 0, 2, fett=True, ebene=2, nummer='1.1',
            linieUnten=L(1.5, '#C49A6C', 1), einzugLinks=mm(709), einzugErste=-mm(709)),
    'u3': V('Überschrift 3', F2, 12, '#5B3A29', 1.15, 3, 4, fett=True, ebene=3, linieUnten=L(1, '#C49A6C', 1)),
    # kein Gegenstück in D2: «Hilfetext»-Masse mit Farbe Text 2
    'hinweis': V('Hinweis', F2, 10, '#5B3A29', 1.15, 0, 2),
    'zitat': V('Zitat', F2, 11, '#704A38', 1.08, 8, 8, kursiv=True, ausrichtung='mitte'),
    'folientitel': V('Folientitel', F2, 32, '#5B3A29', 1.0, 0, 0, fett=True, ebene=1),
    'folientext': V('Folientext', F2, 20, '#241812', 1.3, 0, 8),
    # Untertitel: kein basedOn -> docDefaults (after 60 = 3 pt), sz 40, FFFFFF, spacing 15 (+0,75 pt), line 240
    'untertitel': V('Untertitel', F2, 20, '#FFFFFF', 1.0, 0, 3, laufweite=0.75),
    'beschriftung': V('Beschriftung', F2, 9, '#5B3A29', 1.0, 0, 10, kursiv=True),
    'verzeichnis1': V('Verzeichnis 1', F2, 10, '#241812', 1.08, 6, 6, fett=True, versal='gross'),
    'verzeichnis2': V('Verzeichnis 2', F2, 10, '#241812', 1.08, 0, 0, versal='kapitaelchen', einzugLinks=mm(220)),
    'verzeichnis3': V('Verzeichnis 3', F2, 10, '#241812', 1.0, 0, 0, kursiv=True, einzugLinks=mm(440)),
    'listenabsatz': V('Listenabsatz', F2, 11, '#241812', 1.0, 0, 2, einzugLinks=mm(720), einzugErste=-mm(360)),
    'u4': V('Überschrift 4', F2, 11, '#A27341', 1.08, 4, 2, kursiv=True),
    'zitat-intensiv': V('Intensives Zitat', F2, 11, '#A27341', 1.08, 18, 18, kursiv=True, ausrichtung='mitte',
                        linieOben=L(0.5, '#A27341', 10), linieUnten=L(0.5, '#A27341', 10), einzugLinks=mm(864), einzugRechts=mm(864)),
    'verzeichnis-titel': V('Inhaltsverzeichnisüberschrift', F2, 14, '#A27341', 1.15, 24, 0, fett=True),
    'kein-leerraum': V('Kein Leerraum', F2, 11, '#241812', 1.0, 0, 0),
    'kopfzeile': V('Kopfzeile', F2, 10, '#5B3A29', 1.0, 0, 0),
    'fusszeile': V('Fusszeile', F2, 10, '#5B3A29', 1.0, 0, 0, fett=True, ausrichtung='mitte'),
}
D2_V.update(d1_dossier(F2, (11, 1.08, 0, 2, '#241812'), None))

D2_TOENE = {'fliesstext': '#241812', 'espresso': '#5B3A29', 'tan': '#C49A6C', 'hyperlink': '#976B3F', 'massstab': '#442B1E',
            'glossar-begriff': '#704A38', 'kastenweiss': '#FBF8F3', 'zusatzauftrag': '#DCC3AB', 'praxissituation': '#F4EEE7',
            'beige-hell': '#F3EAE1', 'lernzieltext': '#E5D7C7', 'lernkontrolle': '#0A3217', 'haarlinie': '#E3D8CA',
            'glossar-rahmen': '#B87F62', 'analyse-hell': '#E7D4CA', 'analyse-dunkel': '#D0AA96', 'ueberschrift2': '#6F4833',
            'akzent-tief': '#A27341'}
D2_KAESTEN = {
    'hilfe': K('~kastenweiss', '~tan', 'gestrichelt', 0.75, '~hyperlink', '@text'),          # Tabelle 15
    'schneller': K('~zusatzauftrag', '~tan', 'gestrichelt', 0.75, '~espresso', '@text'),       # Tabelle 16 (Zusatzauftrag)
    'ankerfall': K('~praxissituation', '~tan', 'links', 3, '~hyperlink', '@text'),           # Tabelle 9 (Praxissituation)
    'meta': K('~espresso', '~haarlinie', 'voll', 0.5, '#FFFFFF', '#FFFFFF'),                  # Tabellen 18-27 (Arbeitsleiste)
    'lzbar': K('~lernzieltext', '~tan', 'voll', 1.5, '~espresso', '@text'),                   # Tabellen 5, 8, 10 (K-Badge + Text)
    'end': K('~massstab', '~massstab', 'keiner', 0, '#FFFFFF', '#FFFFFF'),                    # Tabelle 17 (Massstab)
    'scale': K('~beige-hell', '~haarlinie', 'voll', 0.5, '~espresso', '@text'),              # Tabellen 28, 29 (Lerncheck)
    'refl': K('~beige-hell', '~haarlinie', 'voll', 0.5, '~espresso', '@text'),               # Tabelle 30 (Erkenntnisbox)
    'kq': K('#FFFFFF', '~tan', 'voll', 1.5, '~espresso', '@text'),                           # Tabellen 2-4 (Vorwissensfragen)
    'notes': K('#FFFFFF', '~haarlinie', 'voll', 0.5, '~espresso', '@text'),                  # Tabellen 11, 12 (Ihre Notizen)
    'band': K('~praxissituation', '~hyperlink', 'links', 3, '~espresso', '@text'),           # Tabelle 31 (Praxis- und Vorbereitungsauftrag)
}
D2 = {
    'id': 'fabe-arbeitsdossier', 'name': 'FaBe Arbeitsdossier', 'stamm': 'fabe-arbeitsdossier', 'herkunft': 'original', 'zusatz': None,
    'fuer': 'dokument',
    'beschreibung': 'Das Designsystem der BKU1-Arbeitsdossiers: nummerierte fette Überschriften mit Linie, Arbeitsleiste in Espresso und alle Dossier-Kästen.',
    'quelle': 'Designsystem FaBe Arbeitsdossier.dotx',
    'farben': {'hintergrund': '#FFFFFF', 'text': '#241812', 'ueberschrift': '#5B3A29', 'akzent': '#C49A6C', 'flaeche': '#F4EEE7', 'linie': '#E3D8CA'},
    'schrift': F2, 'schriftTitel': None,
    'raender': {'o': 12.7, 'r': 12.7, 'u': 12.7, 'l': 12.7},
    'vorlagen': D2_V,
    'stil': {
        'toene': D2_TOENE,
        'tabelle': {'kopf': '~espresso', 'kopfText': '#FFFFFF', 'band': None, 'linie': '~haarlinie', 'linienbreite': 0.5, 'nurWaagrecht': False,
                    # Hinweis (freiwillig, nicht im Vertrag): Glossar-Tabelle «Gitternetztabelle 4 Akzent 3»
                    'glossar': {'begriff': '~glossar-begriff', 'begriffText': '#FFFFFF', 'definition': '~beige-hell', 'rand': '~glossar-rahmen'}},
        'liste': {'zeichen': ['▪', '◦', '▪', '•'], 'farbe': '~espresso', 'nummerFett': False},
        'kopfFuss': {'groesse': 10, 'farbe': '~espresso', 'linie': None, 'seitenzahl': {'kasten': None, 'text': '~espresso', 'fett': True}},
        'kaesten': D2_KAESTEN,
    },
}

# ---------- D3 «Praesentation7-LS1.01-Vorlagenquelle.potx» ----------
F3 = CG
FB, FH = 338.67, 190.5
RING = mische('#241812', '#C49A6C', 0.22)   # Ring 101-103: Linie 1 pt C49A6C mit alpha 22 % auf Grund 241812 (Deckkraft gibt es nicht)
D3_V = {
    # Layouts 2-4, 6, 8-13: title lstStyle sz 4000, cap all, tx2 (=dk2 5B3A29); fett und Zeile 105 % aus dem Master (titleStyle)
    'folientitel': V('Folientitel', F3, 40, '#5B3A29', 1.05, 0, 0, fett=True, ebene=1, versal='gross'),
    # Layout 2 body lstStyle lvl1 sz 1800; Master bodyStyle: Zeile 140 %, spcAft 800 (8 pt)
    'folientext': V('Folientext', F3, 18, '#241812', 1.4, 0, 8),
    # Titelfolie (Layout 1): ctrTitle sz 4800 b 1, Zeile 105 %, tx2
    'titel': V('Titel', F3, 48, '#5B3A29', 1.05, 0, 0, fett=True, ebene=1),   # E12: zählt als Überschrift (Gliederung, PDF-Lesezeichen)
    'u1': V('Überschrift 1', F3, 32, '#241812', 1.05, 0, 0, fett=True, ebene=1),       # Master titleStyle (32 pt, b, tx1)
    'u2': V('Überschrift 2', F3, 20, '#241812', 1.4, 0, 8, fett=True, ebene=2),       # Layout 6 Spaltentitel (sz 2000 b 241812)
    'u3': V('Überschrift 3', F3, 18, '#5B3A29', 1.4, 0, 8, fett=True, ebene=3),       # Layout 9/10 Kartentitel (sz 1800 b 5B3A29)
    'standard': V('Standard', F3, 15, '#241812', 1.4, 0, 8),                          # Master bodyStyle Ebene 1
    'hinweis': V('Hinweis', F3, 12, '#5B3A29', 1.4, 0, 0),                            # Datum/Fusszeile sz 1200 tx2
    'zitat': V('Zitat', F3, 15, '#5B3A29', 1.4, 0, 8, kursiv=True),                   # kein Gegenstück, abgeleitet
    'folien-kicker': V('Folien-Kicker', F3, 10, '#5B3A29', 1.4, 0, 0, versal='gross'),            # Layout 1 kicker
    'folien-untertitel': V('Folien-Untertitel', F3, 14, '#5B3A29', 1.4, 0, 0),                     # Layout 1 subTitle
    'abschnitt-kicker': V('Abschnitt-Kicker', F3, 25, '#C49A6C', 1.4, 0, 0, versal='gross', laufweite=2.8),   # Layout 5 kicker spc 280
    'abschnitt-titel': V('Abschnittstitel', F3, 60, '#F4EEE7', 1.05, 0, 0, fett=True, versal='gross', ebene=1),   # E12        # Layout 5 title
    'abschnitt-text': V('Abschnitt-Text', F3, 30, '#C7B8A8', 1.4, 0, 0),                                      # Layout 5 text
    'kartentitel': V('Kartentitel', F3, 18, '#5B3A29', 1.4, 0, 0, fett=True),                                 # Layout 9/10
    'kartentext': V('Kartentext', F3, 15, '#241812', 1.4, 0, 0),
    'k-stufe': V('K-Stufe', F3, 15, '#FFFFFF', 1.4, 0, 0, fett=True, ausrichtung='mitte'),                   # Layout 11 k1-k5
    'lernziel': V('Lernziel', F3, 15, '#241812', 1.4, 0, 0),                                                  # Layout 11 goal1-5
    'ablauf-zeit': V('Ablauf-Zeit', F3, 15, '#976B3F', 1.4, 0, 0, fett=True),                                # Layout 12 time1-6
    'spaltentitel': V('Spaltentitel', F3, 20, '#241812', 1.4, 0, 0, fett=True),                               # Layout 6 leftTitle
    'folien-fusszeile': V('Folien-Fusszeile', F3, 12, '#5B3A29', 1.4, 0, 0, ausrichtung='rechts'),          # ftr sz 1200 tx2
}
TOPBAR = FORM(0, 0, FB, 1.76, '~tan')                # BASIC_Topbar: off 0/0, ext 12192000 x 63500 EMU
TRACK = FORM(0, 189.09, FB, 1.41, '~spur')          # BASIC_ProgressTrack: off 0/6807200, ext 12192000 x 50800
AKZENT = FORM(10.58, 40.22, 319.62, 2.0, '~tan')     # BASIC_TitelAkzent Layout 2 (Layout 13: 317,5 mm)
D3 = {
    'id': 'ls101-praesentation', 'name': 'Präsentation LS 1.01', 'stamm': 'ls101', 'herkunft': 'original', 'zusatz': None, 'fuer': 'praesentation',
    'beschreibung': 'Davids Folienvorlage aus LS 1.01: Sandgrund, Topbar in Tan, versale Titel mit Akzentlinie und dunkle Abschnittsfolien mit Ringen.',
    'quelle': 'Praesentation7-LS1.01-Vorlagenquelle.potx',
    'farben': {'hintergrund': '#F4EEE7', 'text': '#241812', 'ueberschrift': '#5B3A29', 'akzent': '#C49A6C', 'flaeche': '#FFFFFF', 'linie': '#DCD0C2'},
    'schrift': F3, 'schriftTitel': None,
    'vorlagen': D3_V,
    # Fusszeilenplatzhalter ftr (Layouts 2-13): 229,3/178,5 mm, 98,8 x 8,5 mm, «BKU1 | BaD», sz 1200 tx2, rechts -> freier Textrahmen
    'master': {'hintergrund': '#F4EEE7', 'elemente': [TOPBAR, TRACK,
        {'typ': 'text', 'platzhalter': None, 'rolle': 'frei', 'x': 229.3, 'y': 178.5, 'b': 98.8, 'h': 8.5,
         'bloecke': [{'typ': 'absatz', 'vorlage': 'folien-fusszeile', 'html': 'BKU1 | BaD', 'liste': None, 'ausrichtung': 'rechts'}]}]},
    'layouts': {   # Platzhalter wie D3 (doc.layouts), mm
        'titel-inhalt': {'titel': {'x': 10.58, 'y': 19.76, 'b': 317.5, 'h': 18.34}, 'inhalt': {'x': 10.58, 'y': 46.57, 'b': 317.5, 'h': 127.0}},
        'nur-titel': {'titel': {'x': 10.58, 'y': 19.76, 'b': 275.17, 'h': 18.34}},
        'zwei-inhalte': {'titel': {'x': 10.58, 'y': 19.76, 'b': 275.17, 'h': 18.34},
                         'inhalt': {'x': 10.58, 'y': 46.57, 'b': 153.5, 'h': 127.0}, 'inhalt2': {'x': 174.6, 'y': 46.57, 'b': 153.5, 'h': 127.0}},
        'titel': {'titel': {'x': 10.58, 'y': 64.2, 'b': 317.5, 'h': 46.6}, 'inhalt': {'x': 10.58, 'y': 118.5, 'b': 317.5, 'h': 28.2}},
        'abschnitt': {'titel': {'x': 10.58, 'y': 62.8, 'b': 255.1, 'h': 70.6}},
    },
    'stil': {
        'toene': {'dunkel': '#241812', 'espresso': '#5B3A29', 'tan': '#C49A6C', 'hyperlink': '#976B3F', 'spur': '#DCD0C2',
                  'abschnitt-text': '#C7B8A8', 'graubraun': '#8C7B6B', 'kachel': '#E8E0D8', 'ring': RING, 'sand': '#F4EEE7'},
        'tabelle': {'kopf': '~espresso', 'kopfText': '#FFFFFF', 'band': None, 'linie': '~spur', 'linienbreite': 1, 'nurWaagrecht': True},
        # Master bodyStyle: buChar ▪ – › ▪ (Arial); buClr accent1 (Ebene 1, 3, 4), accent2 (Ebene 2)
        'liste': {'zeichen': ['▪', '–', '›', '▪'], 'farbe': '~tan', 'nummerFett': False},
        'kaesten': {
            'tiles': K('#FFFFFF', '~hyperlink', 'links', 8, '~espresso', '@text'),       # Layout 9/10: Karte weiss + CardBar 2,8 mm 976B3F
            'merken': K('#FFFFFF', '~hyperlink', 'links', 8, '~espresso', '@text'),
            'lzbar': K('@hintergrund', '~spur', 'voll', 1, '~hyperlink', '@text'),      # Layout 11: Badge 976B3F, Trenner DCD0C2
            'agenda': K('@hintergrund', '~spur', 'voll', 1, '~hyperlink', '@text'),     # Layout 12: Zeit 976B3F fett, Trenner DCD0C2
        },
        'folie': {
            'hintergrund': '#F4EEE7',
            'layouts': {
                'titel-inhalt': {'hintergrund': None, 'elemente': [AKZENT]},
                'zwei-inhalte': {'hintergrund': None, 'elemente': [AKZENT]},
                'nur-titel': {'hintergrund': None, 'elemente': [FORM(10.58, 40.22, 317.5, 2.0, '~tan')]},
                # Layout 5: bg 241812, 3 Ringe (Ellipse, ohne Füllung, Linie 1 pt), Divider (Linie 3 pt C49A6C)
                'abschnitt': {'hintergrund': '~dunkel', 'titelFarbe': '#F4EEE7', 'textFarbe': '#C7B8A8', 'elemente': [
                    FORM(259.72, -34.72, 108.33, 108.33, None, 'ellipse', '~ring', 1),
                    FORM(276.39, -18.06, 75.0, 75.0, None, 'ellipse', '~ring', 1),
                    FORM(291.67, -2.78, 44.44, 44.44, None, 'ellipse', '~ring', 1),
                    FORM(12.7, 139.2, 142.52, 1.0, None, 'linie', '~tan', 3)]},
            },
        },
    },
}
D3['stil']['folie']['layouts']['titel'] = {'hintergrund': '~sand', 'elemente': []}   # Layout 1: bg2 = F4EEE7
# Nachtrag «Vorlage je Layout» (VORLAGEN-REGELN.md, Vertrag 2; nur im Original, die Varianten bauen ihre Layouts selbst mit lay()):
# Layout 1 ctrTitle sz 4800 b 1 -> Vorlage «titel» (48 pt); Layout 5 title sz 6000 b 1 cap all F4EEE7 -> «abschnitt-titel» (60 pt),
# Layout 5 kicker <p:ph type="body" idx="10"/> off 10,58/46,57 ext 317,5 x 9,17 mm, sz 2500 cap all spc 280 C49A6C -> Zusatz-Platzhalter mit «abschnitt-kicker»
# Runde 5, Titelfolie nach Original (potx slideLayout1.xml, gelesen): kicker <p:ph type="body" idx="10"/> off 381000/1905000 EMU = 10,58/52,92 mm, ext 317,5 x 9,17 mm,
# sz 1000 b 0 cap all spc 280 tx2 (5B3A29); ctrTitle wie oben; subTitle idx 1 off 10,58/118,5 ext 317,5 x 28,2 mm, sz 1400 b 0 tx2, buNone.
# Der Untertitel ist der eingebaute Platzhalter «inhalt» (Lage 118,5 in D3['layouts']). Vorlagen: folien-kicker (nur hier mit Laufweite 2,8 pt; die Varianten behalten ihre) und folien-untertitel.
D3['vorlagen'] = copy.deepcopy(D3_V)
D3['vorlagen']['folien-kicker']['laufweite'] = 2.8
D3['stil']['folie']['layouts']['titel']['vorlagen'] = {'titel': 'titel', 'kicker': 'folien-kicker', 'inhalt': 'folien-untertitel'}
D3['stil']['folie']['layouts']['titel']['platzhalter'] = {'kicker': {'x': 10.58, 'y': 52.92, 'b': 317.5, 'h': 9.17}}
D3['stil']['folie']['layouts']['abschnitt']['vorlagen'] = {'titel': 'abschnitt-titel', 'kicker': 'abschnitt-kicker'}
D3['stil']['folie']['layouts']['abschnitt']['platzhalter'] = {'kicker': {'x': 10.58, 'y': 46.57, 'b': 317.5, 'h': 9.17}}

# =====================================================================================
# Baukasten für Varianten und freie Designs
# =====================================================================================
def pal(hg, text, ue, akz, fl, lin, ged=None):
    return {'hintergrund': hg, 'text': text, 'ueberschrift': ue, 'akzent': akz, 'flaeche': fl, 'linie': lin, 'ged': ged or text}

def dok_vorlagen(f, ft, p, B=10.5, zh=1.45, ausr='links'):
    """Vollständiger Satz für ein Dokument: Standard-Vorlagen + Untertitel, Beschriftung, Kicker."""
    ft = ft or f
    r = lambda x: round(x * 2) / 2
    return {
        'titel': V('Titel', ft, r(B * 2.9), p['ueberschrift'], 1.1, 0, 6, fett=True),
        'untertitel': V('Untertitel', f, r(B * 1.3), p['ged'], 1.3, 0, 18),
        'kicker': V('Kicker', f, r(B * 0.95), p['ged'], 1.3, 0, 6, versal='gross', laufweite=1),
        'u1': V('Überschrift 1', ft, r(B * 1.9), p['ueberschrift'], 1.2, 18, 6, fett=True, ebene=1),
        'u2': V('Überschrift 2', ft, r(B * 1.35), p['ueberschrift'], 1.25, 12, 4, fett=True, ebene=2),
        'u3': V('Überschrift 3', f, r(B * 1.1), p['text'], 1.3, 9, 3, fett=True, ebene=3),
        'standard': V('Standard', f, B, p['text'], zh, 0, 6, ausrichtung=ausr),
        'hinweis': V('Hinweis', f, r(B * 0.9), p['ged'], 1.4, 0, 6),
        'zitat': V('Zitat', f, B + 1, p['ged'], 1.45, 9, 9, kursiv=True, einzugLinks=6, linieLinks=L(2, p['akzent'], 6)),
        'beschriftung': V('Beschriftung', f, r(B * 0.8), p['ged'], 1.3, 4, 8),
        'folientitel': V('Folientitel', ft, 32, p['ueberschrift'], 1.1, 0, 0, fett=True, ebene=1),
        'folientext': V('Folientext', f, 20, p['text'], 1.3, 0, 8),
    }

def dok_stil(p, toene=None, kaesten='flaeche', kopf=None, kopfText=None):
    t = dict(toene or {})
    st = {
        'toene': t,
        'tabelle': {'kopf': kopf or '@ueberschrift', 'kopfText': kopfText or '@hintergrund', 'band': '@flaeche', 'linie': '@linie',
                    'linienbreite': 0.5, 'nurWaagrecht': True},
        'liste': {'zeichen': ['•', '–', '◦', '▪'], 'farbe': '@akzent', 'nummerFett': False},
        'kopfFuss': {'groesse': 8, 'farbe': '@text', 'linie': None, 'seitenzahl': {'kasten': None, 'text': '@text', 'fett': False}},
        'kaesten': kaesten_satz(p, kaesten),
    }
    return st

def kaesten_satz(p, art):
    """Kästen aus der Palette. art: 'flaeche' (Fläche ohne Rand), 'linie' (weiss mit Rand), 'links' (Balken links),
    'gestrichelt' (Dossier-Art), 'minimal' (nur Haarlinie), 'kraeftig' (satte Flächen, helle Schrift)."""
    T, U, A, F, Li, H = '@text', '@ueberschrift', '@akzent', '@flaeche', '@linie', '@hintergrund'
    if art == 'flaeche':
        return {'*': K(F, F, 'keiner', 0, U, T), 'keyline': K(U, U, 'keiner', 0, H, H), 'hilfe': K(H, Li, 'gestrichelt', 0.75, U, T),
                'meta': K(U, U, 'keiner', 0, H, H)}
    if art == 'linie':
        return {'*': K(H, Li, 'voll', 0.75, U, T), 'keyline': K(H, A, 'links', 3, U, T), 'meta': K(F, Li, 'voll', 0.75, U, T)}
    if art == 'links':
        return {'*': K(F, A, 'links', 3, U, T), 'meta': K(U, U, 'keiner', 0, H, H), 'hilfe': K(H, Li, 'gestrichelt', 0.75, U, T)}
    if art == 'minimal':
        return {'*': K(H, Li, 'voll', 0.5, T, T), 'keyline': K(H, T, 'links', 1, T, T)}
    if art == 'kraeftig':
        return {'*': K(F, F, 'keiner', 0, U, T), 'keyline': K(A, A, 'keiner', 0, H, H), 'meta': K(U, U, 'keiner', 0, H, H),
                'hilfe': K(H, A, 'voll', 2, U, T), 'kq': K(A, A, 'keiner', 0, H, H)}
    if art == 'gestrichelt':
        return {'*': K(F, Li, 'voll', 0.5, U, T), 'hilfe': K(H, A, 'gestrichelt', 0.75, U, T), 'schneller': K(F, A, 'gestrichelt', 0.75, U, T),
                'ankerfall': K(F, A, 'links', 3, U, T), 'meta': K(U, Li, 'voll', 0.5, H, H), 'end': K(U, U, 'keiner', 0, H, H)}
    raise ValueError(art)

def paket(pid, name, stamm, herkunft, zusatz, fuer, beschreibung, abweichung, farben, schrift, schriftTitel, vorlagen, stil, raender=None, **mehr):
    o = {'id': pid, 'name': name, 'stamm': stamm, 'herkunft': herkunft, 'zusatz': zusatz, 'fuer': fuer, 'beschreibung': beschreibung,
         'abweichung': abweichung, 'farben': {k: v for k, v in farben.items() if k != 'ged'}, 'schrift': schrift, 'schriftTitel': schriftTitel,
         'vorlagen': vorlagen, 'stil': stil}
    if fuer == 'dokument': o['raender'] = raender or {'o': 20, 'r': 20, 'u': 20, 'l': 25}
    o.update(mehr)
    return o

def von(original, pid, name, herkunft, zusatz, beschreibung, abweichung, aendern):
    """Variante = Kopie des Originals + Änderungen (tief)."""
    o = copy.deepcopy(original)
    o.pop('quelle', None)
    o.update({'id': pid, 'name': name, 'herkunft': herkunft, 'zusatz': zusatz, 'beschreibung': beschreibung, 'abweichung': abweichung})
    merge(o, aendern)
    return o

def schrift_ueberall(vorlagen, f, ft=None, titel_ids=('titel', 'u1', 'u2', 'folientitel')):
    for k, v in vorlagen.items():
        v['schrift'] = ft if (ft and k in titel_ids) else f
    return vorlagen

def faerben(vorlagen, tabelle):
    """Farben in Vorlagen ersetzen: tabelle = {alt: neu}."""
    for v in vorlagen.values():
        for feld in ('farbe', 'flaeche'):
            if v.get(feld) in tabelle: v[feld] = tabelle[v[feld]]
        for feld in ('linieUnten', 'linieOben', 'linieLinks'):
            if v.get(feld) and v[feld]['farbe'] in tabelle: v[feld]['farbe'] = tabelle[v[feld]['farbe']]
    return vorlagen

PAKETE = [D1, D2, D3]

# =====================================================================================
# B1. Varianten zu Basix Pro (D1)
# =====================================================================================
def d1_kern():
    """Nur die Vorlagen, die eine Variante von Basix Pro tragen muss (ohne Dossier-Sonderformate)."""
    keep = ['standard', 'titel', 'u1', 'u2', 'u3', 'hinweis', 'zitat', 'folientitel', 'folientext', 'untertitel', 'kicker', 'titelangaben',
            'kontakt', 'akzentstrich', 'tabellentext', 'beschriftung', 'kopfzeile', 'fusszeile', 'verzeichnis1', 'verzeichnis2', 'aufzaehlung', 'nummerierung']
    return {k: copy.deepcopy(D1_V[k]) for k in keep}

def d1_von(pid, name, herkunft, zusatz, besch, abw, aendern, vorlagen=None):
    o = von(D1, pid, name, herkunft, zusatz, besch, abw, {})
    o['vorlagen'] = vorlagen if vorlagen is not None else d1_kern()
    merge(o, aendern)
    return o

# --- ähnlich ---
v = d1_kern()
for k in ('titel', 'u1'): v[k]['fett'] = True
v['u2']['farbe'] = '#241812'; v['u3']['farbe'] = '#5B3A29'
v['akzentstrich']['linieUnten']['breite'] = 4.5
PAKETE.append(d1_von('basix-pro-kraeftig', 'Basix Pro kräftig', 'aehnlich', None,
    'Basix Pro mit fetten Titeln und Hauptüberschriften und einem breiteren Akzentstrich.',
    ['Titel und Überschrift 1 fett', 'Akzentstrich 4,5 statt 3 pt', 'Überschrift 2 dunkel, Überschrift 3 braun'], {}, v))

v = d1_kern()
v['u1'].update({'davor': 30, 'danach': 10, 'linieUnten': L(1, '#C49A6C', 4)})
v['u2']['linieUnten'] = L(0.5, '#DCDAD9', 2)
del v['akzentstrich']['linieUnten']; v['akzentstrich'].update({'danach': 0, 'davor': 0, 'einzugRechts': 0})   # bleibt als leerer Absatz, damit Dokumente aus Basix Pro passen
PAKETE.append(d1_von('basix-pro-linie', 'Basix Pro durchgezogen', 'aehnlich', None,
    'Basix Pro, bei dem eine feine Linie über die ganze Breite unter Überschrift 1 den kurzen Akzentstrich ersetzt.',
    ['Linie 1 pt unter Überschrift 1 über die ganze Breite', 'kein kurzer Akzentstrich', 'Haarlinie unter Überschrift 2'], {}, v))

v = d1_kern()
v['standard'].update({'groesse': 10.5, 'zeilenhoehe': 1.6, 'danach': 8, 'ausrichtung': 'links'})
for k in ('aufzaehlung', 'nummerierung'): v[k].update({'groesse': 10.5, 'ausrichtung': 'links', 'zeilenhoehe': 1.45})
v['u1'].update({'davor': 42, 'groesse': 24}); v['u2']['davor'] = 22; v['u3']['davor'] = 16
PAKETE.append(d1_von('basix-pro-luftig', 'Basix Pro luftig', 'aehnlich', None,
    'Basix Pro mit mehr Weissraum: breitere Ränder, linksbündiger Text und grosszügige Abstände.',
    ['Ränder 22 mm statt 12,7 mm', 'linksbündig statt Blocksatz', 'Zeilenabstand 1,6', 'mehr Abstand vor Überschriften'],
    {'raender': {'o': 22, 'r': 22, 'u': 22, 'l': 22}}, v))

v = d1_kern()
faerben(v, {'#5B3A29': '#6A3E24', '#976B3F': '#9A5B2E', '#C49A6C': '#C98B52'})
v['zitat'].update({'flaeche': None, 'farbe': '#6A3E24', 'einzugLinks': 6, 'einzugRechts': 0, 'linieLinks': L(3, '#C98B52', 8), 'ausrichtung': 'links'})
v['zitat'] = {k: x for k, x in v['zitat'].items() if x is not None}
PAKETE.append(d1_von('basix-pro-mokka', 'Basix Pro Mokka', 'aehnlich', None,
    'Basix Pro in wärmerem, rötlichem Braun mit hellem Tabellenkopf und Zitat an einer Linie statt auf dunkler Fläche.',
    ['wärmeres Braun (6A3E24, C98B52)', 'Tabellenkopf hell mit dunkler Schrift', 'Zitat mit Linie links statt dunkler Fläche'],
    {'farben': {'ueberschrift': '#6A3E24', 'akzent': '#C98B52'},
     'stil': {'toene': {'espresso': '#6A3E24', 'tan': '#C98B52', 'hyperlink': '#9A5B2E', 'band': '#F7EFE6'},
              'tabelle': {'kopf': '~band', 'kopfText': '~espresso', 'band': None, 'nurWaagrecht': True},
              'kaesten': {'keyline': K('~band', '~tan', 'links', 3, '~espresso', '@text')}}}, v))

# --- kontrastierend (andere Farbwelt, andere Schrift, Aufbau wie Basix) ---
def d1_kontrast(pid, name, besch, abw, farben, toene, f, ft, faerb, tab=None, kasten=None):
    v = d1_kern(); faerben(v, faerb); schrift_ueberall(v, f, ft)
    a = {'farben': farben, 'schrift': f, 'schriftTitel': ft, 'stil': {'toene': {'__ersetzen': True, **toene}}}
    o = d1_von(pid, name, 'kontrast', None, besch, abw, a, v)
    if tab: merge(o['stil']['tabelle'], tab)
    if kasten: o['stil']['kaesten'] = kasten
    return o

PAKETE.append(d1_kontrast('basix-tanne', 'Tanne und Antiqua',
    'Der Aufbau von Basix Pro in Tannengrün mit einer ruhigen Antiqua für Text und Titel.',
    ['Tannengrün statt Braun', 'Antiqua Source Serif 4', 'Akzent Moosgrün'],
    {'hintergrund': '#FFFFFF', 'text': '#1C2B24', 'ueberschrift': '#1F4D3A', 'akzent': '#7FA36B', 'flaeche': '#EEF3EC', 'linie': '#D3DDD3'},
    {'dunkel': '#1C2B24', 'espresso': '#1F4D3A', 'tan': '#7FA36B', 'hyperlink': '#3E6B4F', 'band': '#EEF3EC', 'tabellenlinie': '#D3DDD3'},
    SS, None, {'#241812': '#1C2B24', '#5B3A29': '#1F4D3A', '#976B3F': '#3E6B4F', '#C49A6C': '#7FA36B', '#F4EEE7': '#EEF3EC', '#DCDAD9': '#D3DDD3'},
    kasten={'keyline': K('~espresso', '~espresso', 'keiner', 0, '#FFFFFF', '#FFFFFF'), 'merken': K('~band', '~tan', 'links', 3, '~espresso', '@text')}))

PAKETE.append(d1_kontrast('basix-nachtblau', 'Nachtblau schmal',
    'Basix-Aufbau in Nachtblau und Eisgrau mit schmaler Titelschrift und gut lesbarer Grotesk im Text.',
    ['Nachtblau und Eisgrau', 'schmale Titelschrift Barlow Condensed', 'Text in Atkinson Hyperlegible'],
    {'hintergrund': '#FFFFFF', 'text': '#1A2233', 'ueberschrift': '#1B2A4A', 'akzent': '#5B7DB1', 'flaeche': '#EDF1F7', 'linie': '#D5DCE6'},
    {'dunkel': '#1A2233', 'espresso': '#1B2A4A', 'tan': '#5B7DB1', 'hyperlink': '#3A5A8C', 'band': '#EDF1F7', 'tabellenlinie': '#D5DCE6'},
    AH, BC, {'#241812': '#1A2233', '#5B3A29': '#1B2A4A', '#976B3F': '#3A5A8C', '#C49A6C': '#5B7DB1', '#F4EEE7': '#EDF1F7', '#DCDAD9': '#D5DCE6'},
    kasten={'keyline': K('~espresso', '~espresso', 'keiner', 0, '#FFFFFF', '#FFFFFF'), 'merken': K('~band', '~tan', 'links', 3, '~espresso', '@text')}))
# schmale Titel brauchen mehr Grösse
PAKETE[-1]['vorlagen']['titel'].update({'groesse': 42, 'versal': 'gross', 'fett': True})
PAKETE[-1]['vorlagen']['u1'].update({'groesse': 28, 'fett': True})

PAKETE.append(d1_kontrast('basix-schiefer', 'Schiefer und Koralle',
    'Basix-Aufbau in kühlem Schiefergrau mit Korallenrot als sparsamem Akzent und geometrischer Schrift.',
    ['Schiefergrau mit Koralle', 'geometrische Schrift Poppins', 'Tabellenkopf in Schiefer'],
    {'hintergrund': '#FFFFFF', 'text': '#262B30', 'ueberschrift': '#37414B', 'akzent': '#D9654B', 'flaeche': '#F1F3F5', 'linie': '#D7DCE1'},
    {'dunkel': '#262B30', 'espresso': '#37414B', 'tan': '#D9654B', 'hyperlink': '#B4432C', 'band': '#F1F3F5', 'tabellenlinie': '#D7DCE1'},
    PO, None, {'#241812': '#262B30', '#5B3A29': '#37414B', '#976B3F': '#B4432C', '#C49A6C': '#D9654B', '#F4EEE7': '#F1F3F5', '#DCDAD9': '#D7DCE1'},
    kasten={'keyline': K('~espresso', '~espresso', 'keiner', 0, '#FFFFFF', '#FFFFFF'), 'merken': K('~band', '~tan', 'links', 3, '~espresso', '@text')}))
for k in ('standard', 'aufzaehlung', 'nummerierung'): PAKETE[-1]['vorlagen'][k]['groesse'] = 9.5   # Poppins läuft breit

PAKETE.append(d1_kontrast('basix-graphit', 'Graphit dunkel',
    'Basix-Aufbau auf dunklem Graphitgrund mit heller Schrift, Messingakzent und gut lesbarer Grotesk.',
    ['dunkler Grund Graphit', 'helle Schrift', 'Messing als Akzent', 'Schrift Atkinson Hyperlegible'],
    {'hintergrund': '#1E2124', 'text': '#E6E2DA', 'ueberschrift': '#F2EEE6', 'akzent': '#C9A45C', 'flaeche': '#2B2F33', 'linie': '#3C4146'},
    {'dunkel': '#111315', 'espresso': '#F2EEE6', 'tan': '#C9A45C', 'hyperlink': '#D8B978', 'band': '#2B2F33', 'tabellenlinie': '#3C4146'},
    AH, None, {'#241812': '#E6E2DA', '#5B3A29': '#F2EEE6', '#976B3F': '#D8B978', '#C49A6C': '#C9A45C', '#F4EEE7': '#2B2F33', '#DCDAD9': '#3C4146', '#A27341': '#D8B978'},
    tab={'kopf': '~tan', 'kopfText': '#1E2124'},
    kasten={'keyline': K('~dunkel', '~tan', 'links', 3, '#F2EEE6', '#E6E2DA'), 'merken': K('~band', '~tan', 'links', 3, '#F2EEE6', '#E6E2DA')}))
PAKETE[-1]['vorlagen']['zitat'].update({'flaeche': '#111315', 'farbe': '#E6E2DA'})
PAKETE[-1]['vorlagen']['kontakt']['farbe'] = '#E6E2DA'
PAKETE[-1]['stil']['kopfFuss']['seitenzahl'] = {'kasten': '~tan', 'text': '#1E2124', 'fett': True}

# --- andere Designs ---
def d1_design(pid, name, besch, abw, farben, toene, f, ft, vorl, stil, raender=None):
    o = paket(pid, name, 'basix-pro', 'kontrast', 'anderes Design', 'dokument', besch, abw, farben, f, ft, vorl, stil, raender)
    return o

p = pal('#FFFFFF', '#1A1A1A', '#111111', '#9B1C1C', '#F3F1EC', '#BDB8AE', '#4A4740')
v = dok_vorlagen(SS, ZS, p, B=10, zh=1.4, ausr='block')
v['titel'].update({'groesse': 40, 'fett': True, 'ausrichtung': 'mitte', 'linieUnten': L(3, '#111111', 4), 'linieOben': L(0.75, '#111111', 4), 'zeilenhoehe': 1.05})
v['kicker'].update({'versal': 'kapitaelchen', 'ausrichtung': 'mitte', 'farbe': '#9B1C1C', 'laufweite': 1.5})
v['untertitel'].update({'ausrichtung': 'mitte', 'kursiv': True, 'schrift': SS})
v['u1'].update({'groesse': 22, 'linieOben': L(1.5, '#111111', 4), 'davor': 20})
v['u2'].update({'versal': 'kapitaelchen', 'groesse': 13, 'laufweite': 0.6, 'fett': True})
v['u3'].update({'kursiv': True, 'fett': False, 'groesse': 11})
v['zitat'].update({'ausrichtung': 'mitte', 'linieLinks': None, 'einzugLinks': 12, 'einzugRechts': 12, 'groesse': 13, 'farbe': '#1A1A1A', 'linieOben': L(0.5, '#BDB8AE', 6), 'linieUnten': L(0.5, '#BDB8AE', 6)})
v['zitat'] = {k: x for k, x in v['zitat'].items() if x is not None}
st = dok_stil(p, kaesten='minimal')
st['tabelle'].update({'kopf': '#FFFFFF', 'kopfText': '#111111', 'band': None, 'linie': '#111111', 'linienbreite': 0.75})
st['kopfFuss'].update({'linie': {'wo': 'unten', 'breite': 0.75, 'farbe': '#111111'}, 'groesse': 8})
st['liste'].update({'zeichen': ['■', '–', '·', '–'], 'farbe': '#9B1C1C'})
PAKETE.append(d1_design('basix-zeitung', 'Zeitung',
    'Zeitungsbild mit Antiqua im Blocksatz, Slab-Titeln zwischen Linien, Kapitälchen und einem roten Tupfer.',
    ['Antiqua und Slab statt Grotesk', 'Titel zentriert zwischen zwei Linien', 'Überschrift 2 in Kapitälchen', 'Schwarz mit Rot statt Braun'],
    p, {}, SS, ZS, v, st, {'o': 15, 'r': 15, 'u': 15, 'l': 15}))

p = pal('#FFFFFF', '#1F2328', '#0B3D91', '#E07A10', '#EEF2F7', '#C6CED8', '#4B5563')
v = dok_vorlagen(AH, MO, p, B=10, zh=1.5)
v['titel'].update({'groesse': 30, 'fett': True, 'versal': None, 'linieUnten': L(2, '#0B3D91', 6)})
v['u1'].update({'nummer': '1', 'groesse': 18, 'flaeche': '#EEF2F7', 'innen': 4})
v['u2'].update({'nummer': '1.1', 'groesse': 13})
v['u3'].update({'nummer': '1.1.1', 'schrift': MO, 'groesse': 11})
v['kicker'].update({'schrift': MO, 'versal': None, 'farbe': '#0B3D91', 'laufweite': 0})
v['zitat'].update({'schrift': MO, 'kursiv': False, 'groesse': 10, 'flaeche': '#EEF2F7', 'innen': 6, 'linieLinks': L(3, '#E07A10', 6), 'einzugLinks': 0})
v['beschriftung'].update({'schrift': MO})
v['code'] = V('Code', MO, 9.5, '#1F2328', 1.4, 4, 4, flaeche='#EEF2F7', innen=4)
v = {k: {a: b for a, b in x.items() if b is not None} for k, x in v.items()}
st = dok_stil(p, kaesten='linie')
st['tabelle'].update({'kopf': '#0B3D91', 'kopfText': '#FFFFFF', 'band': '#EEF2F7', 'nurWaagrecht': False, 'linie': '#C6CED8'})
st['liste'].update({'zeichen': ['›', '–', '·', '–'], 'farbe': '#0B3D91', 'nummerFett': True})
st['kopfFuss'].update({'linie': {'wo': 'oben', 'breite': 0.5, 'farbe': '#C6CED8'}, 'seitenzahl': {'kasten': '#0B3D91', 'text': '#FFFFFF', 'fett': True}})
st['kaesten']['keyline'] = K('#EEF2F7', '#E07A10', 'links', 3, '#0B3D91', '#1F2328')
PAKETE.append(d1_design('basix-technisch', 'Technisch',
    'Technischer Aufbau mit Mono-Überschriften, nummerierten Kapiteln, Raster-Tabellen und Signalorange.',
    ['Mono-Schrift IBM Plex Mono für Überschriften', 'nummerierte Überschriften 1 / 1.1 / 1.1.1', 'Tabellen mit vollem Raster', 'Blau und Signalorange'],
    p, {}, AH, MO, v, st))

p = pal('#FFFFFF', '#2B2B2B', '#2B2B2B', '#8A8A8A', '#FFFFFF', '#E2E2E2', '#6B6B6B')
v = dok_vorlagen(IN, None, p, B=10, zh=1.65)
v['titel'].update({'groesse': 28, 'fett': False, 'zeilenhoehe': 1.15, 'danach': 24})
v['u1'].update({'groesse': 17, 'fett': False, 'davor': 36, 'danach': 12})
v['u2'].update({'groesse': 12, 'fett': True, 'davor': 24})
v['u3'].update({'groesse': 10, 'fett': True, 'versal': 'gross', 'laufweite': 1, 'farbe': '#6B6B6B'})
v['zitat'].update({'linieLinks': None, 'einzugLinks': 16, 'kursiv': False, 'farbe': '#6B6B6B'})
v = {k: {a: b for a, b in x.items() if b is not None} for k, x in v.items()}
st = dok_stil(p, kaesten='minimal')
st['tabelle'].update({'kopf': '#FFFFFF', 'kopfText': '#2B2B2B', 'band': None, 'linie': '#E2E2E2'})
st['liste'].update({'zeichen': ['–', '–', '–', '–'], 'farbe': '#8A8A8A'})
st['kopfFuss'].update({'farbe': '#6B6B6B', 'seitenzahl': {'kasten': None, 'text': '#6B6B6B', 'fett': False}})
PAKETE.append(d1_design('basix-minimal', 'Minimal Weissraum',
    'Reduziert auf Schrift und Weissraum: keine Flächen, keine Farbe, leichte Überschriften und weite Ränder.',
    ['keine Flächen und keine Akzentfarbe', 'leichte Überschriften', 'Ränder 30 mm', 'Zeilenabstand 1,65'],
    p, {}, IN, None, v, st, {'o': 30, 'r': 30, 'u': 30, 'l': 30}))

p = pal('#FFFFFF', '#141414', '#141414', '#F2C230', '#FFF6D6', '#141414', '#3A3A3A')
v = dok_vorlagen(PO, BC, p, B=10, zh=1.45)
v['titel'].update({'groesse': 64, 'versal': 'gross', 'zeilenhoehe': 0.95, 'laufweite': -0.5})
v['kicker'].update({'flaeche': '#141414', 'farbe': '#F2C230', 'innen': 3, 'fett': True})
v['u1'].update({'groesse': 30, 'versal': 'gross', 'flaeche': '#F2C230', 'farbe': '#141414', 'innen': 5, 'davor': 24, 'danach': 10})
v['u2'].update({'groesse': 18, 'versal': 'gross', 'linieUnten': L(4, '#141414', 2)})
v['zitat'].update({'schrift': BC, 'groesse': 20, 'kursiv': False, 'fett': True, 'linieLinks': L(8, '#F2C230', 8)})
st = dok_stil(p, kaesten='kraeftig')
st['tabelle'].update({'kopf': '#141414', 'kopfText': '#F2C230', 'band': '#FFF6D6', 'linie': '#141414', 'linienbreite': 1})
st['liste'].update({'zeichen': ['■', '▸', '–', '·'], 'farbe': '#141414', 'nummerFett': True})
st['kopfFuss'].update({'groesse': 9, 'linie': {'wo': 'oben', 'breite': 3, 'farbe': '#141414'}, 'seitenzahl': {'kasten': '#F2C230', 'text': '#141414', 'fett': True}})
st['kaesten']['keyline'] = K('#141414', '#141414', 'keiner', 0, '#F2C230', '#FFFFFF')
st['kaesten']['kq'] = K('#141414', '#141414', 'keiner', 0, '#F2C230', '#FFFFFF')
PAKETE.append(d1_design('basix-plakativ', 'Plakativ',
    'Laute Gestaltung mit riesigen schmalen Versaltiteln, gelben Balken hinter den Kapiteln und kräftigen Kästen.',
    ['riesige schmale Titel in Versalien', 'Überschrift 1 auf gelbem Balken', 'Schwarz und Signalgelb', 'kräftige Kastenflächen'],
    p, {}, PO, BC, v, st, {'o': 15, 'r': 15, 'u': 15, 'l': 15}))

# =====================================================================================
# B2. Varianten zu FaBe Arbeitsdossier (D2)
# =====================================================================================
def d2_von(pid, name, herkunft, zusatz, besch, abw, aendern, vorl_patch=None):
    o = von(D2, pid, name, herkunft, zusatz, besch, abw, aendern)
    # Das Original verletzt hier 4,5:1 (Titel tan 2,57; Hilfe- und Ankerfall-Titel); Varianten müssen lesbar sein
    o['vorlagen']['titel']['farbe'] = '#976B3F'
    merge(o['stil']['kaesten'], {'hilfe': {'titel': '~espresso'}, 'ankerfall': {'titel': '~espresso'}})
    if vorl_patch: vorl_patch(o['vorlagen'])
    if 'Titel in 976B3F (lesbar)' not in o['abweichung'] and len(o['abweichung']) < 5: o['abweichung'].append('Titel und Kastentitel lesbar dunkler')
    return o

def p_linie_oben(v):
    for k in ('u1', 'u2', 'u3', 'lernziele', 'kalenderwochen', 'schoene-ueberschrift', 'kw-lerncheck'):
        v[k]['linieOben'] = v[k].pop('linieUnten'); v[k]['linieOben']['abstand'] = 4
    v['u1']['davor'] = 12; v['u2']['davor'] = 8
PAKETE.append(d2_von('dossier-linie-oben', 'Dossier Linie oben', 'aehnlich', None,
    'Das FaBe-Arbeitsdossier, bei dem die Linien über statt unter den Überschriften stehen.',
    ['Linie über statt unter Überschriften', 'mehr Abstand vor Überschrift 1 und 2'], {}, p_linie_oben))

def p_leicht(v):
    for k in ('u1', 'u2'):
        v[k]['fett'] = False; v[k].pop('nummer', None); v[k].pop('einzugLinks', None); v[k].pop('einzugErste', None)
    v['u1']['groesse'] = 22; v['u2']['groesse'] = 15
    v['titel']['fett'] = False
PAKETE.append(d2_von('dossier-leicht', 'Dossier leicht', 'aehnlich', None,
    'Das Arbeitsdossier mit leichten, nicht fetten und nicht nummerierten Überschriften, sonst wie das Original.',
    ['Überschriften 1 und 2 nicht fett', 'keine Nummern vor den Überschriften', 'Titel nicht fett'], {}, p_leicht))

def p_kompakt(v):
    v['standard'].update({'groesse': 10, 'zeilenhoehe': 1.15, 'danach': 3})
    for k in ('hilfetext', 'vorwissen-text'): v[k]['groesse'] = 10
    v['u1'].update({'groesse': 18}); v['u2'].update({'groesse': 13}); v['u3'].update({'groesse': 11, 'davor': 2, 'danach': 2})
PAKETE.append(d2_von('dossier-kompakt', 'Dossier kompakt', 'aehnlich', None,
    'Das Arbeitsdossier so, wie die Muster es setzen: Text 10 pt mit Zeilenabstand 1,15, engere Abstände und heller Tabellenkopf.',
    ['Text 10 pt, Zeile 1,15, nach 3 pt', 'kleinere Überschriften', 'Tabellenkopf hell statt Espresso', 'Ränder 10 mm'],
    {'raender': {'o': 10, 'r': 10, 'u': 10, 'l': 10},
     'stil': {'tabelle': {'kopf': '~beige-hell', 'kopfText': '~espresso'}}}, p_kompakt))

def p_hasel(v):
    faerben(v, {'#5B3A29': '#4A3B33', '#6F4833': '#5A4A40', '#976B3F': '#7D6650', '#C49A6C': '#A89580', '#442B1E': '#3A2E28'})
PAKETE.append(d2_von('dossier-haselnuss', 'Dossier Haselnuss', 'aehnlich', None,
    'Das Arbeitsdossier in kühlerem, grauerem Braun; Kästen mit durchgezogenem statt gestricheltem Rand.',
    ['kühleres Graubraun (4A3B33, A89580)', 'Kastenränder durchgezogen statt gestrichelt'],
    {'farben': {'ueberschrift': '#4A3B33', 'akzent': '#A89580'},
     'stil': {'toene': {'espresso': '#4A3B33', 'tan': '#A89580', 'hyperlink': '#6E5843', 'massstab': '#3A2E28', 'ueberschrift2': '#5A4A40'},
              'kaesten': {'hilfe': {'randStil': 'voll'}, 'schneller': {'randStil': 'voll'}}}},
    lambda v: (p_hasel(v), v['hilfe-titel'].update({'farbe': '#6E5843'}), v['praxissituation'].update({'farbe': '#6E5843'}), v['titel'].update({'farbe': '#6E5843'}))))

# --- kontrastierend: ganze Dossier-Ausstattung in anderer Farbwelt und Schrift ---
def d2_kontrast(pid, name, besch, abw, farben, toene, f, ft, faerb):
    v = copy.deepcopy(D2_V); faerben(v, faerb); schrift_ueberall(v, f, ft, ('titel', 'u1', 'u2', 'kalenderwochen', 'kw-wochentitel', 'kw-lerncheck', 'folientitel'))
    t = dict(D2_TOENE); t.update(toene)
    o = von(D2, pid, name, 'kontrast', None, besch, abw, {'farben': farben, 'schrift': f, 'schriftTitel': ft, 'stil': {'toene': t}})
    o['vorlagen'] = v
    o['vorlagen']['titel']['farbe'] = farben['ueberschrift']        # Titel lesbar (Original: tan, 2,57:1)
    o['vorlagen']['untertitel']['farbe'] = toene['hyperlink']       # Untertitel lesbar (Original: weiss auf weiss)
    return o

def toene_aus(espresso, tan, hyper, massstab, begriff, kweiss, zusatz, praxis, beige, lzt, haar, rahmen, u2):
    return {'espresso': espresso, 'tan': tan, 'hyperlink': hyper, 'massstab': massstab, 'glossar-begriff': begriff, 'kastenweiss': kweiss,
            'zusatzauftrag': zusatz, 'praxissituation': praxis, 'beige-hell': beige, 'lernzieltext': lzt, 'haarlinie': haar,
            'glossar-rahmen': rahmen, 'ueberschrift2': u2}
def faerb_aus(t, text, akzt):
    return {'#241812': text, '#5B3A29': t['espresso'], '#6F4833': t['ueberschrift2'], '#976B3F': t['hyperlink'], '#C49A6C': t['tan'],
            '#442B1E': t['massstab'], '#704A38': t['glossar-begriff'], '#A27341': akzt}

t = toene_aus('#0F4C5C', '#5FA8A0', '#1D6B78', '#0A3540', '#2A5D66', '#F6FBFA', '#CFE6E2', '#EAF4F2', '#E3F0EE', '#D2E8E4', '#D3E4E1', '#4D8C86', '#14606F')
PAKETE.append(d2_kontrast('dossier-petrol', 'Dossier Petrol',
    'Alle Dossier-Bausteine in Petrol und Seegrün mit der gut lesbaren Atkinson Hyperlegible.',
    ['Petrol und Seegrün statt Braun', 'Schrift Atkinson Hyperlegible', 'Titel lesbar in Petrol'],
    {'hintergrund': '#FFFFFF', 'text': '#15282C', 'ueberschrift': '#0F4C5C', 'akzent': '#5FA8A0', 'flaeche': '#EAF4F2', 'linie': '#D3E4E1'},
    t, AH, None, faerb_aus(t, '#15282C', '#2F7F7A')))

t = toene_aus('#4A2545', '#B07AA1', '#7A3E6E', '#33182F', '#5E3157', '#FCF8FB', '#E8D3E2', '#F6EEF4', '#F1E6EE', '#E6D3E0', '#E7DAE3', '#9C6A8F', '#5E3157')
PAKETE.append(d2_kontrast('dossier-aubergine', 'Dossier Aubergine',
    'Die Dossier-Ausstattung in Aubergine und Malve, gesetzt in der Antiqua Source Serif 4.',
    ['Aubergine und Malve', 'Antiqua Source Serif 4', 'Titel lesbar in Aubergine'],
    {'hintergrund': '#FFFFFF', 'text': '#24161F', 'ueberschrift': '#4A2545', 'akzent': '#B07AA1', 'flaeche': '#F6EEF4', 'linie': '#E7DAE3'},
    t, SS, None, faerb_aus(t, '#24161F', '#8A4F7D')))

t = toene_aus('#2E3338', '#C99A2E', '#7A5A10', '#1E2226', '#3C434A', '#FBFAF6', '#EFE3C4', '#F4F1EA', '#EEEAE0', '#E2E0DA', '#DCDDDE', '#8A8F94', '#3C434A')
PAKETE.append(d2_kontrast('dossier-anthrazit', 'Dossier Anthrazit und Senf',
    'Die Dossier-Bausteine in Anthrazit mit Senfgelb als Linienfarbe und schmalen Titeln in Barlow Condensed.',
    ['Anthrazit und Senfgelb', 'schmale Titel Barlow Condensed', 'Text in Poppins'],
    {'hintergrund': '#FFFFFF', 'text': '#1E2226', 'ueberschrift': '#2E3338', 'akzent': '#C99A2E', 'flaeche': '#F4F1EA', 'linie': '#DCDDDE'},
    t, PO, BC, faerb_aus(t, '#1E2226', '#7A5A10')))
for k in ('standard', 'hilfetext', 'vorwissen-text', 'listenabsatz'): PAKETE[-1]['vorlagen'][k]['groesse'] = 10
PAKETE[-1]['vorlagen']['titel'].update({'groesse': 52, 'versal': 'gross'}); PAKETE[-1]['vorlagen']['u1']['groesse'] = 24

t = toene_aus('#8E3B2E', '#D98A6C', '#9E4A33', '#5E241B', '#7A3326', '#FFF9F6', '#F2D5C8', '#FBEFEA', '#F7E6DF', '#F0D9CF', '#EED9D0', '#B86A52', '#7A3326')
PAKETE.append(d2_kontrast('dossier-ziegel', 'Dossier Ziegel',
    'Die Dossier-Ausstattung in Ziegelrot und Terrakotta mit der Slab-Schrift Zilla Slab.',
    ['Ziegelrot und Terrakotta', 'Slab-Schrift Zilla Slab', 'Titel lesbar in Ziegelrot'],
    {'hintergrund': '#FFFFFF', 'text': '#2A1612', 'ueberschrift': '#8E3B2E', 'akzent': '#D98A6C', 'flaeche': '#FBEFEA', 'linie': '#EED9D0'},
    t, ZS, None, faerb_aus(t, '#2A1612', '#9E4A33')))
for k in ('standard', 'hilfetext', 'vorwissen-text', 'listenabsatz'): PAKETE[-1]['vorlagen'][k]['groesse'] = 11.5

# --- andere Designs (Dossier-Bausteine bleiben als Vorlagen, Gestaltung neu) ---
def d2_design(pid, name, besch, abw, p, f, ft, v, st, raender=None):
    # Dossier-Sonderformate mitnehmen (in den Farben des Designs), damit ein Dossier vollständig trägt
    extra = copy.deepcopy({k: D2_V[k] for k in ('kalenderwochen', 'lernziele', 'schoene-ueberschrift', 'arbeitsauftragsleiste',
                                                 'praxissituation', 'hilfe-titel', 'hilfetext', 'kw-wochentitel', 'kw-lerncheck', 'sie-koennen')})
    faerben(extra, {'#5B3A29': p['ueberschrift'], '#C49A6C': p['akzent'], '#976B3F': p['ged'], '#442B1E': p['ueberschrift'], '#241812': p['text']})
    schrift_ueberall(extra, f, ft, ('kalenderwochen', 'kw-wochentitel', 'kw-lerncheck'))
    for k, x in extra.items():
        if k not in v: v[k] = x
    return paket(pid, name, 'fabe-arbeitsdossier', 'kontrast', 'anderes Design', 'dokument', besch, abw, p, f, ft, v, st, raender)

p = pal('#FFFFFF', '#1E1E1E', '#1E1E1E', '#6B2737', '#F5F3EF', '#CFCAC0', '#4D4A45')
v = dok_vorlagen(SS, None, p, B=11, zh=1.5, ausr='block')
v['titel'].update({'groesse': 26, 'ausrichtung': 'mitte', 'fett': False, 'danach': 4})
v['untertitel'].update({'ausrichtung': 'mitte', 'kursiv': True})
v['u1'].update({'nummer': '1', 'groesse': 16, 'davor': 24})
v['u2'].update({'nummer': '1.1', 'groesse': 13, 'fett': True})
v['u3'].update({'nummer': '1.1.1', 'groesse': 11, 'kursiv': True, 'fett': False})
v['zitat'].update({'linieLinks': None, 'einzugLinks': 10, 'einzugRechts': 10, 'kursiv': False, 'groesse': 10, 'farbe': '#1E1E1E', 'ausrichtung': 'block'})
v['fussnote'] = V('Fussnote', SS, 8.5, '#4D4A45', 1.3, 0, 2, ausrichtung='block', einzugLinks=4, einzugErste=-4)
v['hinweis'].update({'groesse': 9})
v = {k: {a: b for a, b in x.items() if b is not None} for k, x in v.items()}
st = dok_stil(p, kaesten='minimal')
st['tabelle'].update({'kopf': '#FFFFFF', 'kopfText': '#1E1E1E', 'band': None, 'linie': '#1E1E1E', 'linienbreite': 0.5})
st['liste'].update({'zeichen': ['–', '·', '–', '·'], 'farbe': '#1E1E1E'})
st['kopfFuss'].update({'groesse': 8.5, 'linie': {'wo': 'unten', 'breite': 0.5, 'farbe': '#CFCAC0'}})
PAKETE.append(d2_design('dossier-akademisch', 'Akademisch',
    'Wissenschaftlicher Satz: Antiqua im Blocksatz, dreistufig nummerierte Überschriften, Fussnotenstil und ruhige Linien-Tabellen.',
    ['Antiqua Source Serif 4 im Blocksatz', 'Überschriften 1 bis 3 nummeriert', 'Vorlage Fussnote', 'Tabellen nur mit schwarzen Linien'],
    p, SS, None, v, st, {'o': 25, 'r': 25, 'u': 25, 'l': 30}))

p = pal('#FFFFFF', '#23213A', '#3D2C8D', '#FF7A59', '#FFF1EC', '#E4E1F2', '#4F4B6B')
v = dok_vorlagen(PO, None, p, B=10, zh=1.5)
v['titel'].update({'groesse': 36, 'farbe': '#3D2C8D'})
v['u1'].update({'groesse': 20, 'flaeche': '#EEEAFB', 'innen': 6, 'farbe': '#3D2C8D'})
v['u2'].update({'groesse': 14, 'farbe': '#B23A1E'})
v['u3'].update({'farbe': '#3D2C8D'})
v['zitat'].update({'flaeche': '#FFF1EC', 'innen': 8, 'linieLinks': None, 'einzugLinks': 0, 'farbe': '#23213A', 'kursiv': False})
v = {k: {a: b for a, b in x.items() if b is not None} for k, x in v.items()}
st = dok_stil(p, {'lila-hell': '#EEEAFB', 'koralle-hell': '#FFF1EC', 'mint-hell': '#E3F6EF', 'sonne-hell': '#FFF6D9'}, kaesten='kraeftig')
st['kaesten'].update({'hilfe': K('~mint-hell', '~mint-hell', 'keiner', 0, '#1E6B52', '#23213A'), 'schneller': K('~sonne-hell', '~sonne-hell', 'keiner', 0, '#7A5200', '#23213A'),
                      'ankerfall': K('~koralle-hell', '~koralle-hell', 'keiner', 0, '#B23A1E', '#23213A'), 'meta': K('#3D2C8D', '#3D2C8D', 'keiner', 0, '#FFFFFF', '#FFFFFF'),
                      'lzbar': K('~lila-hell', '~lila-hell', 'keiner', 0, '#3D2C8D', '#23213A'), 'keyline': K('#3D2C8D', '#3D2C8D', 'keiner', 0, '#FFFFFF', '#FFFFFF'),
                      'kq': K('#FF7A59', '#FF7A59', 'keiner', 0, '#23213A', '#23213A')})
st['tabelle'].update({'kopf': '#3D2C8D', 'kopfText': '#FFFFFF', 'band': '#EEEAFB', 'linie': '#E4E1F2'})
st['liste'].update({'zeichen': ['●', '○', '●', '○'], 'farbe': '#FF7A59'})
st['kopfFuss'].update({'seitenzahl': {'kasten': '#3D2C8D', 'text': '#FFFFFF', 'fett': True}})
PAKETE.append(d2_design('dossier-verspielt', 'Verspielt',
    'Fröhliche Lernunterlage mit kräftigen Pastellflächen statt Rändern, Kreispunkten und Lila mit Koralle.',
    ['Kästen als farbige Flächen ohne Rand', 'Überschrift 1 auf Lila-Fläche', 'Kreispunkte in Koralle', 'geometrische Schrift Poppins'],
    p, PO, None, v, st))

p = pal('#FFFFFF', '#202124', '#202124', '#2E7D32', '#F1F3F4', '#BDC1C6', '#4A4D52')
v = dok_vorlagen(AH, MO, p, B=10.5, zh=1.45)
v['titel'].update({'groesse': 28, 'versal': 'gross', 'laufweite': 1})
v['u1'].update({'nummer': '1', 'groesse': 16, 'linieUnten': L(1, '#202124', 3), 'versal': 'gross'})
v['u2'].update({'nummer': '1.1', 'groesse': 12.5})
v['u3'].update({'schrift': MO, 'groesse': 10.5})
v['kicker'].update({'schrift': MO, 'versal': None})
v['zitat'].update({'schrift': MO, 'kursiv': False, 'groesse': 10, 'linieLinks': L(2, '#2E7D32', 6)})
st = dok_stil(p, kaesten='linie')
st['kaesten'].update({'hilfe': K('#FFFFFF', '#202124', 'gestrichelt', 1, '#202124', '#202124'), 'meta': K('#202124', '#202124', 'keiner', 0, '#FFFFFF', '#FFFFFF'),
                      'end': K('#E8F5E9', '#2E7D32', 'voll', 1, '#1B5E20', '#202124'), 'ankerfall': K('#F1F3F4', '#202124', 'links', 3, '#202124', '#202124')})
st['tabelle'].update({'kopf': '#202124', 'kopfText': '#FFFFFF', 'band': None, 'nurWaagrecht': False, 'linie': '#BDC1C6', 'linienbreite': 0.75})
st['liste'].update({'zeichen': ['□', '–', '·', '–'], 'farbe': '#202124', 'nummerFett': True})
st['kopfFuss'].update({'linie': {'wo': 'unten', 'breite': 0.5, 'farbe': '#BDC1C6'}})
PAKETE.append(d2_design('dossier-werkstatt', 'Werkstatt',
    'Arbeitsblatt-Look wie aus der Werkstatt: Mono-Titel, nummerierte Abschnitte, Raster-Tabellen und Ankreuzkästchen als Aufzählung.',
    ['Mono-Schrift IBM Plex Mono für Titel', 'Raster-Tabellen mit schwarzem Kopf', 'Aufzählung mit Kästchen', 'Grün nur für «Fertig, wenn»'],
    p, AH, MO, v, st))

p = pal('#FFFFFF', '#1C1B1A', '#1C1B1A', '#C2410C', '#FAF5EF', '#E7DED3', '#57524C')
v = dok_vorlagen(IN, ZS, p, B=10, zh=1.5)
v['titel'].update({'groesse': 44, 'zeilenhoehe': 1.0, 'laufweite': -0.5})
v['kicker'].update({'farbe': '#C2410C', 'fett': True})
v['u1'].update({'groesse': 24, 'davor': 28, 'linieOben': L(6, '#C2410C', 8)})
v['u2'].update({'groesse': 15, 'farbe': '#C2410C', 'schrift': IN})
v['u3'].update({'versal': 'gross', 'laufweite': 0.8, 'groesse': 10})
v['zitat'].update({'schrift': ZS, 'groesse': 16, 'kursiv': False, 'linieLinks': None, 'einzugLinks': 0, 'farbe': '#1C1B1A', 'linieOben': L(1, '#C2410C', 6)})
v = {k: {a: b for a, b in x.items() if b is not None} for k, x in v.items()}
st = dok_stil(p, kaesten='flaeche')
st['tabelle'].update({'kopf': '#1C1B1A', 'kopfText': '#FFFFFF'})
st['kopfFuss'].update({'groesse': 8, 'farbe': '#57524C', 'linie': {'wo': 'oben', 'breite': 0.5, 'farbe': '#E7DED3'}})
st['kaesten']['keyline'] = K('#C2410C', '#C2410C', 'keiner', 0, '#FFFFFF', '#FFFFFF')
PAKETE.append(d2_design('dossier-magazin', 'Magazin',
    'Magazin-Aufmachung mit grossen Slab-Titeln, kräftigem Orangestrich über den Kapiteln und grossen Zitaten.',
    ['Slab-Titel Zilla Slab, Text Inter', 'dicker Strich über Überschrift 1', 'grosse Zitate ohne Kursiv', 'Orange als einziger Akzent'],
    p, IN, ZS, v, st))

# =====================================================================================
# B3. Varianten zu Präsentation LS 1.01 (D3): eigene Folien-Designs
# =====================================================================================
def folien_paket(pid, name, herkunft, zusatz, besch, abw, farben, toene, f, ft, titel, text, master_el, layouts, kaesten=None,
                 ueberschreiben=None, liste=None, stamm='ls101'):
    """titel/text: Farben für Folientitel/-text; layouts: {layoutId: {...}}."""
    ft = ft or f
    v = copy.deepcopy(D3_V)
    schrift_ueberall(v, f, ft, ('folientitel', 'titel', 'u1', 'abschnitt-titel'))
    v['folientitel']['farbe'] = titel; v['titel']['farbe'] = titel; v['u1']['farbe'] = text
    for k in ('folientext', 'standard', 'kartentext', 'lernziel', 'u2', 'spaltentitel'): v[k]['farbe'] = text
    for k in ('hinweis', 'folien-kicker', 'folien-untertitel', 'folien-fusszeile', 'u3', 'kartentitel', 'zitat'): v[k]['farbe'] = toene['gedaempft']
    v['ablauf-zeit']['farbe'] = toene['gedaempft']
    v['abschnitt-kicker']['farbe'] = toene.get('abschnitt-kicker', farben['akzent'])
    v['abschnitt-titel']['farbe'] = toene.get('abschnitt-titelfarbe', '#FFFFFF')
    v['abschnitt-text']['farbe'] = toene.get('abschnitt-textfarbe', '#DDDDDD')
    v['k-stufe']['farbe'] = toene.get('kstufe-text', '#FFFFFF')
    if ueberschreiben:
        for k, x in ueberschreiben.items(): v.setdefault(k, {}).update(x)
    v = {k: {a: b for a, b in x.items() if b is not None} for k, x in v.items()}
    st = {
        'toene': toene,
        'tabelle': {'kopf': '@ueberschrift', 'kopfText': toene.get('kopftext', '@hintergrund'), 'band': None, 'linie': '@linie', 'linienbreite': 1, 'nurWaagrecht': True},
        'liste': liste or {'zeichen': ['▪', '–', '›', '▪'], 'farbe': '@akzent', 'nummerFett': False},
        'kaesten': kaesten or {'*': K('@flaeche', '@linie', 'voll', 0.75, '@ueberschrift', '@text'),
                               'tiles': K('@flaeche', '@akzent', 'links', 8, '@ueberschrift', '@text'),
                               'merken': K('@flaeche', '@akzent', 'links', 8, '@ueberschrift', '@text')},
        'folie': {'hintergrund': farben['hintergrund'], 'layouts': layouts},
    }
    o = paket(pid, name, stamm, herkunft, zusatz, 'praesentation', besch, abw, farben, f, ft if ft != f else None, v, st,
              master={'hintergrund': farben['hintergrund'], 'elemente': master_el}, layouts=copy.deepcopy(D3['layouts']))
    return o

def lay(hg=None, el=None, titelFarbe=None, textFarbe=None):
    o = {'hintergrund': hg, 'elemente': el or []}
    if titelFarbe: o['titelFarbe'] = titelFarbe
    if textFarbe: o['textFarbe'] = textFarbe
    return o
def ringe(farbe, lb=1):
    return [FORM(259.72, -34.72, 108.33, 108.33, None, 'ellipse', farbe, lb), FORM(276.39, -18.06, 75.0, 75.0, None, 'ellipse', farbe, lb),
            FORM(291.67, -2.78, 44.44, 44.44, None, 'ellipse', farbe, lb)]
def akz(farbe, y=40.22, b=319.62, h=2.0, x=10.58): return FORM(x, y, b, h, farbe)
def std_layouts(akz_el, abschnitt):
    return {'titel-inhalt': lay(None, [akz_el]), 'zwei-inhalte': lay(None, [akz_el]), 'nur-titel': lay(None, [akz_el]), 'abschnitt': abschnitt}

# --- ähnlich ---
t = dict(D3['stil']['toene']); t.update({'gedaempft': '#5B3A29', 'abschnitt-titelfarbe': '#F4EEE7', 'abschnitt-textfarbe': '#C7B8A8', 'abschnitt-kicker': '#C49A6C'})
F_D3 = dict(D3['farben'])
PAKETE.append(folien_paket('ls101-weiss', 'LS Folien weiss', 'aehnlich', None,
    'Die LS-1.01-Folien auf weissem Grund mit kräftigerer Topbar; Akzentlinie und Abschnittsfolie wie im Original.',
    ['weisser statt sandfarbener Grund', 'Topbar 4 mm statt 1,8 mm', 'Fortschrittsspur in Sand'],
    dict(F_D3, hintergrund='#FFFFFF', flaeche='#F4EEE7'), t, CG, None, '#5B3A29', '#241812',
    [FORM(0, 0, FB, 4, '~tan'), FORM(0, 189.09, FB, 1.41, '~sand')],
    std_layouts(akz('~tan'), lay('~dunkel', ringe('~ring') + [FORM(12.7, 139.2, 142.52, 1.0, None, 'linie', '~tan', 3)], '#F4EEE7', '#C7B8A8')),
    ueberschreiben={'folientitel': {'versal': 'gross'}}))

t2 = dict(t)
PAKETE.append(folien_paket('ls101-seitenbalken', 'LS Folien Seitenbalken', 'aehnlich', None,
    'Die LS-1.01-Folien mit senkrechtem Balken links vom Titel statt der Linie darunter und Titeln in normaler Schreibung.',
    ['senkrechter Balken links statt Linie unter dem Titel', 'Titel nicht in Versalien, 36 pt', 'keine Topbar'],
    F_D3, t2, CG, None, '#5B3A29', '#241812',
    [FORM(0, 189.09, FB, 1.41, '~spur')],
    std_layouts(FORM(4.5, 19.76, 2.5, 18.34, '~tan'), lay('~dunkel', [FORM(0, 0, 6, FH, '~tan')], '#F4EEE7', '#C7B8A8')),
    ueberschreiben={'folientitel': {'versal': None, 'groesse': 36}}))

t3 = dict(t); t3.update({'gedaempft': '#E3CDB4', 'abschnitt-titelfarbe': '#FFFFFF', 'abschnitt-textfarbe': '#E3CDB4', 'kopftext': '#5B3A29', 'abschnitt-kicker': '#E3B98A'})
PAKETE.append(folien_paket('ls101-espresso', 'LS Folien Espresso', 'aehnlich', None,
    'Die LS-1.01-Folien umgekehrt: Espresso-Grund mit Sandschrift, Topbar und Akzentlinie in Tan.',
    ['dunkler Espresso-Grund (5B3A29)', 'Schrift in Sand und Weiss', 'Abschnittsfolie noch dunkler'],
    {'hintergrund': '#5B3A29', 'text': '#F4EEE7', 'ueberschrift': '#FFFFFF', 'akzent': '#C49A6C', 'flaeche': '#6E4A37', 'linie': '#8A6650'},
    t3, CG, None, '#FFFFFF', '#F4EEE7',
    [FORM(0, 0, FB, 1.76, '~tan'), FORM(0, 189.09, FB, 1.41, '#8A6650')],
    std_layouts(akz('~tan'), lay('~dunkel', ringe('~ring') + [FORM(12.7, 139.2, 142.52, 1.0, None, 'linie', '~tan', 3)], '#FFFFFF', '#E3CDB4')),
    kaesten={'*': K('@flaeche', '@linie', 'voll', 0.75, '#FFFFFF', '#F4EEE7'), 'tiles': K('@flaeche', '@akzent', 'links', 8, '#FFFFFF', '#F4EEE7'),
             'merken': K('@flaeche', '@akzent', 'links', 8, '#FFFFFF', '#F4EEE7')},
    ueberschreiben={'k-stufe': {'farbe': '#241812'}},
    liste={'zeichen': ['▪', '–', '›', '▪'], 'farbe': '~tan', 'nummerFett': False}))
PAKETE[-1]['stil']['tabelle'].update({'kopf': '~tan', 'kopfText': '#241812'})

t4 = dict(t); t4.update({'gedaempft': '#C7B8A8', 'abschnitt-titelfarbe': '#241812', 'abschnitt-textfarbe': '#5B3A29', 'kopftext': '#241812', 'abschnitt-kicker': '#5B3A29'})
PAKETE.append(folien_paket('ls101-nacht', 'LS Folien Nacht', 'aehnlich', None,
    'Die LS-1.01-Folien auf fast schwarzem Grund wie die Abschnittsfolie, mit Ringen auf jeder Folie; Abschnitte hell.',
    ['dunkler Grund 241812 auf allen Folien', 'Ringe auf allen Folien statt nur im Abschnitt', 'Abschnittsfolie umgekehrt hell'],
    {'hintergrund': '#241812', 'text': '#F4EEE7', 'ueberschrift': '#F4EEE7', 'akzent': '#C49A6C', 'flaeche': '#33241B', 'linie': '#4A3829'},
    t4, CG, None, '#F4EEE7', '#E8DDD0',
    ringe('~ring') + [FORM(0, 0, FB, 1.76, '~tan')],
    std_layouts(akz('~tan'), lay('~sand', [FORM(12.7, 139.2, 142.52, 1.0, None, 'linie', '~tan', 3)], '#241812', '#5B3A29')),
    kaesten={'*': K('@flaeche', '@linie', 'voll', 0.75, '#F4EEE7', '#E8DDD0'), 'tiles': K('@flaeche', '@akzent', 'links', 8, '#F4EEE7', '#E8DDD0'),
             'merken': K('@flaeche', '@akzent', 'links', 8, '#F4EEE7', '#E8DDD0')},
    ueberschreiben={'k-stufe': {'farbe': '#241812'}}))
PAKETE[-1]['stil']['tabelle'].update({'kopf': '~tan', 'kopfText': '#241812'})

# --- kontrastierend ---
def tk(ged, ab_titel, ab_text, ab_kicker, **mehr):
    d = {'gedaempft': ged, 'abschnitt-titelfarbe': ab_titel, 'abschnitt-textfarbe': ab_text, 'abschnitt-kicker': ab_kicker}; d.update(mehr); return d

t = tk('#2F5A45', '#FFFFFF', '#CFE0D4', '#9CC39A', grund='#1F4D3A', linie='#7FA36B', spur='#D3DDD3')
PAKETE.append(folien_paket('folie-tanne', 'Tanne hell', 'kontrast', None,
    'Helle Folien in Tannengrün mit Antiqua-Titeln, grüner Topbar und dunkelgrünen Abschnittsfolien.',
    ['Tannengrün statt Braun', 'Titel in Source Serif 4', 'Text in Atkinson Hyperlegible'],
    {'hintergrund': '#F5F8F4', 'text': '#1C2B24', 'ueberschrift': '#1F4D3A', 'akzent': '#7FA36B', 'flaeche': '#FFFFFF', 'linie': '#D3DDD3'},
    t, AH, SS, '#1F4D3A', '#1C2B24',
    [FORM(0, 0, FB, 2.5, '~grund'), FORM(0, 189.09, FB, 1.41, '~spur')],
    std_layouts(akz('~linie', h=1.2), lay('~grund', ringe('#3E6B57'), '#FFFFFF', '#CFE0D4')),
    ueberschreiben={'folientitel': {'versal': None, 'groesse': 38}}))

t = tk('#B9C6E0', '#0E1A33', '#2A3B5C', '#2A3B5C', grund='#14213D', hell='#E8EEF8', spur='#2C3D63', gold='#F2B544', kopftext='#14213D')
PAKETE.append(folien_paket('folie-nachtblau', 'Nachtblau dunkel', 'kontrast', None,
    'Dunkle Folien in Nachtblau mit schmalen Versaltiteln in Barlow Condensed und goldenem Akzent; Abschnitte hell.',
    ['dunkler Grund Nachtblau', 'schmale Titel Barlow Condensed', 'Gold als Akzent', 'Abschnittsfolie hell'],
    {'hintergrund': '#14213D', 'text': '#E8EEF8', 'ueberschrift': '#FFFFFF', 'akzent': '#F2B544', 'flaeche': '#1D2D52', 'linie': '#2C3D63'},
    t, IN, BC, '#FFFFFF', '#E8EEF8',
    [FORM(0, 0, 8, FH, '~gold')],
    std_layouts(akz('~gold', x=10.58, b=60, h=2.5), lay('~hell', [FORM(0, 0, 8, FH, '~grund')], '#0E1A33', '#2A3B5C')),
    kaesten={'*': K('@flaeche', '@linie', 'voll', 0.75, '#FFFFFF', '#E8EEF8'), 'tiles': K('@flaeche', '@akzent', 'links', 8, '#FFFFFF', '#E8EEF8'),
             'merken': K('@flaeche', '@akzent', 'links', 8, '#FFFFFF', '#E8EEF8')},
    ueberschreiben={'folientitel': {'groesse': 44}, 'k-stufe': {'farbe': '#14213D'}}))
PAKETE[-1]['stil']['tabelle'].update({'kopf': '~gold', 'kopfText': '#14213D'})

t = tk('#37414B', '#FFFFFF', '#F6D3C9', '#F6D3C9', grund='#37414B', koralle='#D9654B', spur='#D7DCE1', kopftext='#FFFFFF')
PAKETE.append(folien_paket('folie-koralle', 'Schiefer mit Koralle', 'kontrast', None,
    'Helle Folien in Schiefergrau mit Korallenpunkt, geometrischer Schrift und Abschnittsfolien in Koralle.',
    ['Schiefer und Koralle statt Braun', 'geometrische Schrift Poppins', 'Abschnittsfolie in Koralle'],
    {'hintergrund': '#F7F8FA', 'text': '#262B30', 'ueberschrift': '#37414B', 'akzent': '#D9654B', 'flaeche': '#FFFFFF', 'linie': '#D7DCE1'},
    t, PO, None, '#37414B', '#262B30',
    [FORM(318, 8, 10, 10, '~koralle', 'kreis'), FORM(0, 189.09, FB, 1.41, '~spur')],
    std_layouts(akz('~koralle', b=24, h=2.5), lay('#9E3A26', [FORM(12.7, 139.2, 60, 1.0, None, 'linie', '#FFFFFF', 3)], '#FFFFFF', '#F6D3C9')),
    ueberschreiben={'folientitel': {'versal': None, 'groesse': 34}}))

t = tk('#A9D3D1', '#0E2F36', '#1F5560', '#1F5560', grund='#0E2F36', hell='#E6F2F1', tuerkis='#3FB8AF', ring='#1F5560', kopftext='#0E2F36')
PAKETE.append(folien_paket('folie-petrol', 'Petrol dunkel', 'kontrast', None,
    'Dunkle Petrol-Folien mit Türkis-Akzent, Ringen in jeder Ecke und der gut lesbaren Atkinson Hyperlegible.',
    ['dunkler Grund Petrol', 'Türkis als Akzent', 'Ringe auf allen Folien', 'Schrift Atkinson Hyperlegible'],
    {'hintergrund': '#0E2F36', 'text': '#E6F2F1', 'ueberschrift': '#FFFFFF', 'akzent': '#3FB8AF', 'flaeche': '#16404A', 'linie': '#1F5560'},
    t, AH, None, '#FFFFFF', '#E6F2F1',
    ringe('~ring', 1.5) + [FORM(0, 189.09, FB, 1.41, '~tuerkis')],
    std_layouts(akz('~tuerkis', h=1.5), lay('~hell', [FORM(12.7, 139.2, 142.52, 1.0, None, 'linie', '~grund', 3)], '#0E2F36', '#1F5560')),
    kaesten={'*': K('@flaeche', '@linie', 'voll', 0.75, '#FFFFFF', '#E6F2F1'), 'tiles': K('@flaeche', '@akzent', 'links', 8, '#FFFFFF', '#E6F2F1'),
             'merken': K('@flaeche', '@akzent', 'links', 8, '#FFFFFF', '#E6F2F1')},
    ueberschreiben={'k-stufe': {'farbe': '#0E2F36'}}))
PAKETE[-1]['stil']['tabelle'].update({'kopf': '~tuerkis', 'kopfText': '#0E2F36'})

# --- andere Designs ---
t = tk('#E5E5E5', '#111111', '#333333', '#111111', gelb='#FFD400', grund='#111111', kopftext='#111111')
PAKETE.append(folien_paket('folie-plakativ', 'Folie Plakativ', 'kontrast', 'anderes Design',
    'Plakative Folien auf Schwarz: riesige schmale Versaltitel, ein breiter gelber Balken und Abschnitte ganz in Gelb.',
    ['riesige Titel 54 pt in Barlow Condensed', 'breiter gelber Balken statt feiner Linie', 'Schwarz und Gelb', 'Abschnittsfolie gelb'],
    {'hintergrund': '#111111', 'text': '#F5F5F5', 'ueberschrift': '#FFFFFF', 'akzent': '#FFD400', 'flaeche': '#222222', 'linie': '#3A3A3A'},
    t, IN, BC, '#FFFFFF', '#F5F5F5',
    [FORM(0, 176, FB, 14.5, '~gelb')],
    std_layouts(FORM(10.58, 42, 90, 6, '~gelb'), lay('~gelb', [FORM(0, 150, FB, 40.5, '~grund')], '#111111', '#333333')),
    kaesten={'*': K('#FFD400', '#FFD400', 'keiner', 0, '#111111', '#111111'), 'tiles': K('#222222', '#FFD400', 'links', 10, '#FFFFFF', '#F5F5F5')},
    ueberschreiben={'folientitel': {'groesse': 54, 'zeilenhoehe': 0.95}, 'titel': {'groesse': 80, 'versal': 'gross'}, 'k-stufe': {'farbe': '#111111'}},
    liste={'zeichen': ['■', '▸', '–', '·'], 'farbe': '~gelb', 'nummerFett': True}))
PAKETE[-1]['stil']['tabelle'].update({'kopf': '~gelb', 'kopfText': '#111111'})

t = tk('#5F6368', '#202124', '#5F6368', '#5F6368', haar='#DADCE0', kopftext='#FFFFFF')
PAKETE.append(folien_paket('folie-minimal', 'Folie Minimal', 'kontrast', 'anderes Design',
    'Stille weisse Folien: kein Balken, keine Fläche, nur eine Haarlinie unten und leichte grosse Titel.',
    ['keine Topbar, keine Akzentlinie', 'leichte Titel ohne Versalien', 'nur Grautöne', 'Abschnitt hell mit Haarlinie'],
    {'hintergrund': '#FFFFFF', 'text': '#202124', 'ueberschrift': '#202124', 'akzent': '#5F6368', 'flaeche': '#F8F9FA', 'linie': '#DADCE0'},
    t, IN, None, '#202124', '#202124',
    [FORM(10.58, 180, 317.5, 0.3, '~haar')],
    {'titel-inhalt': lay(None, []), 'zwei-inhalte': lay(None, []), 'nur-titel': lay(None, []),
     'abschnitt': lay('#F8F9FA', [FORM(10.58, 139.2, 40, 0.6, '#202124')], '#202124', '#5F6368')},
    kaesten={'*': K('#FFFFFF', '#DADCE0', 'voll', 0.5, '#202124', '#202124')},
    ueberschreiben={'folientitel': {'versal': None, 'fett': False, 'groesse': 36}, 'titel': {'fett': False}, 'abschnitt-titel': {'versal': None, 'fett': False}},
    liste={'zeichen': ['–', '–', '–', '–'], 'farbe': '#5F6368', 'nummerFett': False}))

t = tk('#8FB3D9', '#0B1220', '#1E3A5F', '#1E3A5F', raster='#1B2A3F', cyan='#4FC3F7', hell='#EAF2FA', kopftext='#0B1220')
PAKETE.append(folien_paket('folie-technisch', 'Folie Technisch', 'kontrast', 'anderes Design',
    'Technische Folien auf dunklem Blauschwarz mit Mono-Titeln, Rasterlinien und cyanfarbenen Markierungen.',
    ['Mono-Titel IBM Plex Mono', 'Rasterlinien im Master', 'dunkler Grund mit Cyan', 'Abschnittsfolie hell'],
    {'hintergrund': '#0B1220', 'text': '#DCE6F2', 'ueberschrift': '#FFFFFF', 'akzent': '#4FC3F7', 'flaeche': '#13203A', 'linie': '#1B2A3F'},
    t, AH, MO, '#FFFFFF', '#DCE6F2',
    [FORM(0, 12, FB, 0.3, '~raster'), FORM(0, 178, FB, 0.3, '~raster'), FORM(10.58, 0, 0.3, FH, '~raster'), FORM(328.09, 0, 0.3, FH, '~raster'),
     FORM(10.58, 4, 20, 4, '~cyan')],
    std_layouts(FORM(10.58, 40.22, 8, 2.0, '~cyan'), lay('~hell', [FORM(10.58, 139.2, 317.5, 0.4, '#1E3A5F')], '#0B1220', '#1E3A5F')),
    kaesten={'*': K('@flaeche', '@akzent', 'voll', 0.75, '#FFFFFF', '#DCE6F2')},
    ueberschreiben={'folientitel': {'versal': None, 'groesse': 30}, 'k-stufe': {'farbe': '#0B1220'}},
    liste={'zeichen': ['›', '-', '·', '-'], 'farbe': '~cyan', 'nummerFett': True}))
PAKETE[-1]['stil']['tabelle'].update({'kopf': '~cyan', 'kopfText': '#0B1220', 'nurWaagrecht': False})

t = tk('#5A3D8A', '#FFFFFF', '#FFE7DF', '#FFE7DF', koralle='#FF7A59', mint='#7ED3B2', sonne='#FFD166', lila='#5A3D8A', kopftext='#FFFFFF')
PAKETE.append(folien_paket('folie-verspielt', 'Folie Verspielt', 'kontrast', 'anderes Design',
    'Fröhliche helle Folien mit bunten Kreisen in den Ecken, runden Kacheln und Lila-Koralle-Abschnitten.',
    ['bunte Kreise im Master', 'abgerundete Akzentform statt Linie', 'Lila, Koralle, Mint', 'geometrische Schrift Poppins'],
    {'hintergrund': '#FFFBF5', 'text': '#2B2340', 'ueberschrift': '#5A3D8A', 'akzent': '#FF7A59', 'flaeche': '#FFFFFF', 'linie': '#EDE6F5'},
    t, PO, None, '#5A3D8A', '#2B2340',
    [FORM(318, -12, 32, 32, '~sonne', 'kreis'), FORM(-10, 172, 26, 26, '~mint', 'kreis'), FORM(305, 6, 10, 10, '~koralle', 'kreis')],
    std_layouts(FORM(10.58, 40.22, 30, 3, '~koralle', 'rund-rechteck'),
                lay('~lila', [FORM(240, 60, 140, 140, '#6E52A0', 'kreis'), FORM(12.7, 139.2, 40, 3, '~koralle', 'rund-rechteck')], '#FFFFFF', '#FFE7DF')),
    kaesten={'*': K('#F4EEFB', '#F4EEFB', 'keiner', 0, '#5A3D8A', '#2B2340'), 'tiles': K('#FFF0EB', '#FFF0EB', 'keiner', 0, '#B23A1E', '#2B2340'),
             'merken': K('#E6F7F0', '#E6F7F0', 'keiner', 0, '#1E6B52', '#2B2340')},
    ueberschreiben={'folientitel': {'versal': None, 'groesse': 36}},
    liste={'zeichen': ['●', '○', '●', '○'], 'farbe': '~koralle', 'nummerFett': False}))

# =====================================================================================
# C. Freie Designs (eigene Gestaltung, je für einen Zweck)
# =====================================================================================
def frei(pid, name, besch, p, f, ft, B, zh, ausr, vpatch, stpatch, kaesten='flaeche', raender=None, toene=None):
    v = dok_vorlagen(f, ft, p, B=B, zh=zh, ausr=ausr)
    for k, x in vpatch.items(): v.setdefault(k, {}).update(x)
    v = {k: {a: b for a, b in x.items() if b is not None} for k, x in v.items()}
    st = dok_stil(p, toene, kaesten)
    merge(st, stpatch)
    return paket(pid, name, 'frei', 'kontrast', 'eigenes Design', 'dokument', besch, None, p, f, ft, v, st, raender)

PAKETE.append(frei('frei-bericht', 'Bericht Fjord',
    'Sachlicher Bericht mit nummerierten Kapiteln, blauer Kapitellinie und gut lesbaren Tabellen.',
    pal('#FFFFFF', '#1D2733', '#123A63', '#2F80C1', '#EEF4FA', '#D4DEE9', '#4A5868'), IN, None, 10.5, 1.5, 'links',
    {'u1': {'nummer': '1', 'linieUnten': L(1.5, '#2F80C1', 4)}, 'u2': {'nummer': '1.1'}, 'u3': {'nummer': '1.1.1'},
     'titel': {'groesse': 32}, 'kicker': {'farbe': '#123A63'}},
    {'tabelle': {'kopf': '#123A63', 'kopfText': '#FFFFFF'}, 'kopfFuss': {'linie': {'wo': 'oben', 'breite': 0.5, 'farbe': '#D4DEE9'}, 'seitenzahl': {'text': '#123A63', 'fett': True}}},
    'links'))

PAKETE.append(frei('frei-brief', 'Brief Elegant',
    'Ruhiger Geschäftsbrief in Antiqua mit feinem Weinrot, viel Rand und dezenter Kopfzeile.',
    pal('#FFFFFF', '#222222', '#5A1E2B', '#8C3B4A', '#F7F2F0', '#DDD3D0', '#555050'), SS, None, 11, 1.4, 'links',
    {'titel': {'groesse': 20, 'fett': False, 'versal': 'kapitaelchen', 'laufweite': 1.5}, 'u1': {'groesse': 13, 'davor': 12}, 'u2': {'groesse': 11.5},
     'u3': {'groesse': 11, 'kursiv': True, 'fett': False}, 'betreff': V('Betreff', SS, 11, '#222222', 1.4, 12, 12, fett=True),
     'absender': V('Absenderzeile', SS, 7.5, '#555050', 1.2, 0, 4, unterstrichen=True)},
    {'tabelle': {'band': None}, 'kopfFuss': {'groesse': 7.5, 'farbe': '#555050'}}, 'minimal', {'o': 25, 'r': 20, 'u': 25, 'l': 25}))

PAKETE.append(frei('frei-protokoll', 'Protokoll Sachlich',
    'Nüchternes Protokoll mit Mono-Zeitangaben, Traktanden als nummerierte Überschriften und Rastertabelle für Beschlüsse.',
    pal('#FFFFFF', '#1F1F1F', '#1F1F1F', '#5C6B73', '#F2F4F5', '#C9CFD3', '#4E5559'), AH, None, 10, 1.4, 'links',
    {'titel': {'groesse': 22, 'linieUnten': L(1, '#1F1F1F', 4)}, 'u1': {'nummer': '1', 'groesse': 14, 'davor': 14},
     'u2': {'groesse': 11.5}, 'zeit': V('Zeitangabe', MO, 9, '#4E5559', 1.3, 0, 2), 'beschluss': V('Beschluss', AH, 10, '#1F1F1F', 1.4, 4, 4, fett=True, flaeche='#F2F4F5', innen=4)},
    {'tabelle': {'kopf': '#1F1F1F', 'kopfText': '#FFFFFF', 'band': None, 'nurWaagrecht': False}, 'liste': {'zeichen': ['–', '·', '–', '·'], 'farbe': '#1F1F1F'}},
    'linie'))

PAKETE.append(frei('frei-einladung', 'Einladung Festlich',
    'Festliche Einladung mit zentriertem grossem Antiqua-Titel, Goldlinien und viel Luft.',
    pal('#FFFDF8', '#2A2420', '#3B2A1E', '#B08D3C', '#F7F0E1', '#E5D9BF', '#5A4E44'), IN, SS, 11, 1.5, 'mitte',
    {'titel': {'groesse': 40, 'fett': False, 'ausrichtung': 'mitte', 'linieUnten': L(0.75, '#B08D3C', 8)}, 'untertitel': {'ausrichtung': 'mitte', 'kursiv': True, 'schrift': SS},
     'kicker': {'ausrichtung': 'mitte', 'versal': 'kapitaelchen', 'farbe': '#7A5F22'}, 'u1': {'ausrichtung': 'mitte', 'fett': False, 'groesse': 20},
     'u2': {'ausrichtung': 'mitte'}, 'u3': {'ausrichtung': 'mitte', 'versal': 'gross', 'laufweite': 1.5, 'groesse': 10}, 'zitat': {'ausrichtung': 'mitte', 'linieLinks': None, 'einzugLinks': 0}},
    {'kopfFuss': {'farbe': '#5A4E44'}, 'liste': {'zeichen': ['◆', '◇', '·', '·'], 'farbe': '#B08D3C'}}, 'linie', {'o': 30, 'r': 30, 'u': 30, 'l': 30}))

PAKETE.append(frei('frei-flyer', 'Flyer Kräftig',
    'Werbeflyer mit grossem schmalem Versaltitel, orangefarbenem Balken und kräftigen Infokästen.',
    pal('#FFFFFF', '#1A1A2E', '#1A1A2E', '#F25C05', '#FFF0E6', '#FFD2B3', '#45455A'), PO, BC, 10.5, 1.4, 'links',
    {'titel': {'groesse': 60, 'versal': 'gross', 'zeilenhoehe': 0.95}, 'kicker': {'flaeche': '#F25C05', 'farbe': '#1A1A2E', 'innen': 3, 'fett': True},
     'u1': {'groesse': 26, 'versal': 'gross', 'linieUnten': L(5, '#F25C05', 2)}, 'u2': {'groesse': 16, 'versal': 'gross'}},
    {'tabelle': {'kopf': '#1A1A2E', 'kopfText': '#FFFFFF'}, 'liste': {'zeichen': ['▶', '–', '·', '·'], 'farbe': '#F25C05', 'nummerFett': True},
     'kaesten': {'keyline': {'titel': '#1A1A2E', 'text': '#1A1A2E'}, 'kq': {'titel': '#1A1A2E', 'text': '#1A1A2E'}}},
    'kraeftig', {'o': 12, 'r': 12, 'u': 12, 'l': 12}))

PAKETE.append(frei('frei-newsletter', 'Newsletter Frisch',
    'Frischer Newsletter mit Slab-Titeln, grünen Rubrikmarken in Kapitälchen und hellen Infoflächen.',
    pal('#FFFFFF', '#1E2A24', '#14532D', '#22A06B', '#ECF8F1', '#CDE9DA', '#3F5248'), IN, ZS, 10, 1.5, 'links',
    {'titel': {'groesse': 36}, 'kicker': {'versal': 'kapitaelchen', 'farbe': '#14532D', 'fett': True, 'linieUnten': L(2, '#22A06B', 2)},
     'u1': {'groesse': 20, 'davor': 20}, 'u2': {'farbe': '#14532D'}, 'u3': {'versal': 'gross', 'laufweite': 0.8, 'groesse': 9.5, 'farbe': '#14532D'}},
    {'tabelle': {'kopf': '#14532D', 'kopfText': '#FFFFFF'}, 'kopfFuss': {'linie': {'wo': 'unten', 'breite': 2, 'farbe': '#22A06B'}}}, 'links'))

PAKETE.append(frei('frei-handout', 'Handout Kompakt',
    'Dichtes Handout für Vorträge: kleine Schrift, klare fette Überschriften mit Balken links und schmale Ränder.',
    pal('#FFFFFF', '#202020', '#3A2E5C', '#7C5CC4', '#F3F0FA', '#DDD6EE', '#4C4760'), AH, None, 9.5, 1.35, 'links',
    {'titel': {'groesse': 22}, 'u1': {'groesse': 14, 'davor': 10, 'linieLinks': L(4, '#7C5CC4', 5), 'einzugLinks': 0},
     'u2': {'groesse': 11.5, 'davor': 8}, 'u3': {'groesse': 10, 'davor': 6}, 'standard': {'danach': 4}},
    {'tabelle': {'kopf': '#3A2E5C', 'kopfText': '#FFFFFF'}, 'liste': {'zeichen': ['▪', '–', '·', '·'], 'farbe': '#7C5CC4'}}, 'links',
    {'o': 12, 'r': 12, 'u': 12, 'l': 15}))

PAKETE.append(frei('frei-arbeitsblatt', 'Arbeitsblatt Klar',
    'Gut lesbares Arbeitsblatt für Lernende: grosse Schrift, nummerierte Aufgaben, Hilfe-Kästen gestrichelt.',
    pal('#FFFFFF', '#1B1B1B', '#0B5563', '#F2A541', '#EAF5F6', '#C7DFE2', '#3E4C4F'), AH, None, 12, 1.5, 'links',
    {'titel': {'groesse': 26}, 'u1': {'nummer': '1', 'groesse': 17, 'flaeche': '#EAF5F6', 'innen': 4},
     'u2': {'groesse': 13.5}, 'aufgabe': V('Aufgabe', AH, 12, '#0B5563', 1.4, 10, 4, fett=True),
     'antwortzeile': V('Antwortzeile', AH, 12, '#1B1B1B', 2.0, 0, 0, linieUnten=L(0.5, '#3E4C4F', 2)),
     # Fassung 2 (NX-02): abgeleitete Vorlage (erbt Schrift, Grösse, Farbe von «aufgabe») und Zeichenvorlagen für einzelne Wörter
     'aufgabe-tipp': ABG('Aufgabe mit Tipp', 'aufgabe', fett=False, kursiv=True, davor=2),
     'z-betont': Z('Betont', fett=True, farbe='#0B5563'),
     'z-merke': Z('Merke', basis='z-betont', farbe='#8A4B00')},
    {'tabelle': {'kopf': '#0B5563', 'kopfText': '#FFFFFF', 'nurWaagrecht': False}, 'liste': {'zeichen': ['●', '–', '·', '·'], 'farbe': '#0B5563', 'nummerFett': True}},
    'gestrichelt', {'o': 15, 'r': 15, 'u': 15, 'l': 18}))

PAKETE.append(frei('frei-lebenslauf', 'Lebenslauf Modern',
    'Moderner Lebenslauf mit grossem Namen in Poppins, kleinen Versal-Rubriken und feinen Trennlinien.',
    pal('#FFFFFF', '#222831', '#222831', '#00897B', '#F0F7F6', '#DDE3E2', '#4F5B62'), IN, PO, 9.5, 1.45, 'links',
    {'titel': {'groesse': 30, 'fett': True, 'danach': 2}, 'untertitel': {'groesse': 12, 'farbe': '#00695C', 'danach': 12},
     'u1': {'groesse': 10.5, 'versal': 'gross', 'laufweite': 1.5, 'davor': 16, 'danach': 6, 'farbe': '#00695C', 'linieUnten': L(0.5, '#DDE3E2', 3)},
     'u2': {'groesse': 11}, 'u3': {'groesse': 9.5, 'farbe': '#4F5B62', 'fett': False}},
    {'tabelle': {'kopf': '#FFFFFF', 'kopfText': '#222831', 'band': None}, 'liste': {'zeichen': ['•', '–', '·', '·'], 'farbe': '#00897B'}},
    'minimal', {'o': 18, 'r': 18, 'u': 18, 'l': 18}))

PAKETE.append(frei('frei-urkunde', 'Urkunde Klassisch',
    'Urkunde oder Zertifikat mit zentrierter Antiqua, Versal-Titel mit weiter Laufweite und doppelten Goldlinien.',
    pal('#FFFDF7', '#2B2620', '#3D2E14', '#A8812F', '#F6EFDD', '#D9C79E', '#5C5243'), SS, None, 12, 1.5, 'mitte',
    {'titel': {'groesse': 38, 'versal': 'gross', 'laufweite': 3, 'ausrichtung': 'mitte', 'linieOben': L(1.5, '#A8812F', 8), 'linieUnten': L(1.5, '#A8812F', 8)},
     'untertitel': {'ausrichtung': 'mitte', 'kursiv': True, 'groesse': 16}, 'kicker': {'ausrichtung': 'mitte', 'versal': 'kapitaelchen', 'farbe': '#7A5D1F'},
     'u1': {'ausrichtung': 'mitte', 'groesse': 22, 'fett': False}, 'u2': {'ausrichtung': 'mitte'}, 'u3': {'ausrichtung': 'mitte'},
     'name-gross': V('Name', SS, 28, '#3D2E14', 1.2, 12, 12, kursiv=True, ausrichtung='mitte'),
     'unterschrift': V('Unterschriftszeile', SS, 9, '#5C5243', 1.3, 30, 0, ausrichtung='mitte', linieOben=L(0.5, '#2B2620', 3))},
    {'liste': {'zeichen': ['◆', '·', '·', '·'], 'farbe': '#A8812F'}, 'kopfFuss': {'farbe': '#5C5243'}}, 'linie', {'o': 25, 'r': 25, 'u': 25, 'l': 25}))

PAKETE.append(frei('frei-projektplan', 'Projektplan Raster',
    'Projektplan mit Mono-Kennzahlen, nummerierten Arbeitspaketen, Rastertabellen und Ampelfarben als Akzent.',
    pal('#FFFFFF', '#1E2329', '#1E2329', '#2563EB', '#EFF4FF', '#CBD5E1', '#475569'), IN, MO, 10, 1.45, 'links',
    {'titel': {'groesse': 26, 'versal': None}, 'u1': {'nummer': '1', 'groesse': 16, 'linieUnten': L(2, '#2563EB', 3)}, 'u2': {'nummer': '1.1', 'groesse': 12.5},
     'u3': {'schrift': IN}, 'meilenstein': V('Meilenstein', MO, 9.5, '#1E40AF', 1.3, 4, 2, fett=True)},
    {'tabelle': {'kopf': '#1E2329', 'kopfText': '#FFFFFF', 'band': '#EFF4FF', 'nurWaagrecht': False}, 'liste': {'zeichen': ['□', '–', '·', '·'], 'farbe': '#2563EB', 'nummerFett': True},
     'kopfFuss': {'seitenzahl': {'kasten': '#2563EB', 'text': '#FFFFFF', 'fett': True}}},
    'linie', {'o': 15, 'r': 15, 'u': 15, 'l': 15}))

PAKETE.append(frei('frei-konzept', 'Konzept Ruhig',
    'Ruhiges Konzeptpapier in warmem Grau mit Salbeigrün, leichten Überschriften und Kernsätzen auf heller Fläche.',
    pal('#FFFFFF', '#2A2A28', '#3F4A3C', '#8FA37E', '#F2F4EF', '#DADFD4', '#55594F'), IN, SS, 10.5, 1.55, 'links',
    {'titel': {'groesse': 30, 'fett': False}, 'u1': {'groesse': 19, 'fett': False, 'davor': 24}, 'u2': {'groesse': 13.5},
     'zitat': {'flaeche': '#F2F4EF', 'innen': 8, 'linieLinks': None, 'einzugLinks': 0, 'kursiv': False, 'farbe': '#3F4A3C'}},
    {'tabelle': {'kopf': '#3F4A3C', 'kopfText': '#FFFFFF'}}, 'flaeche', {'o': 22, 'r': 22, 'u': 22, 'l': 25}))

# --- freie Folien-Designs ---
t = tk('#475569', '#FFFFFF', '#DBEAFE', '#93C5FD', blau='#2563EB', kopftext='#FFFFFF')
PAKETE.append(folien_paket('frei-folie-vortrag', 'Vortrag Hell', 'kontrast', 'eigenes Design',
    'Klare helle Vortragsfolien mit blauer Kante links, Inter für alles und blauen Abschnittsfolien.',
    [], {'hintergrund': '#FFFFFF', 'text': '#1E293B', 'ueberschrift': '#0F172A', 'akzent': '#2563EB', 'flaeche': '#F1F5F9', 'linie': '#E2E8F0'},
    t, IN, None, '#0F172A', '#1E293B', [FORM(0, 0, 3, FH, '~blau')],
    std_layouts(FORM(10.58, 40.22, 40, 1.5, '~blau'), lay('#1E40AF', [], '#FFFFFF', '#DBEAFE')),
    ueberschreiben={'folientitel': {'versal': None, 'groesse': 34}}, stamm='frei'))
t = tk('#7A3B12', '#FFFFFF', '#FFE4CC', '#FFE4CC', orange='#F97316', gruen='#16A34A', kopftext='#FFFFFF')
PAKETE.append(folien_paket('frei-folie-workshop', 'Workshop Farbig', 'kontrast', 'eigenes Design',
    'Lebendige Workshop-Folien auf warmem Weiss mit orangem Kopfband, grünen Markierungen und Poppins.',
    [], {'hintergrund': '#FFFAF5', 'text': '#2B1D14', 'ueberschrift': '#7A3B12', 'akzent': '#F97316', 'flaeche': '#FFFFFF', 'linie': '#F3DCC8'},
    t, PO, None, '#7A3B12', '#2B1D14', [FORM(0, 0, FB, 6, '~orange'), FORM(10.58, 180, 30, 3, '~gruen', 'rund-rechteck')],
    std_layouts(FORM(10.58, 40.22, 16, 2.5, '~gruen', 'rund-rechteck'), lay('#9A3412', [FORM(0, 0, FB, 6, '#7A3B12')], '#FFFFFF', '#FFE4CC')),
    ueberschreiben={'folientitel': {'versal': None, 'groesse': 34}}, stamm='frei'))
t = tk('#A1A1AA', '#18181B', '#3F3F46', '#3F3F46', violett='#A78BFA', hell='#FAFAFA', kopftext='#18181B')
PAKETE.append(folien_paket('frei-folie-keynote', 'Keynote Dunkel', 'kontrast', 'eigenes Design',
    'Dunkle Bühnenfolien in Anthrazit mit violettem Akzent, grossen leichten Titeln und viel Ruhe.',
    [], {'hintergrund': '#18181B', 'text': '#E4E4E7', 'ueberschrift': '#FAFAFA', 'akzent': '#A78BFA', 'flaeche': '#27272A', 'linie': '#3F3F46'},
    t, IN, PO, '#FAFAFA', '#E4E4E7', [FORM(10.58, 182, 20, 1.2, '~violett')],
    std_layouts(FORM(10.58, 42, 24, 1.2, '~violett'), lay('~hell', [FORM(10.58, 139.2, 24, 1.2, '#18181B')], '#18181B', '#3F3F46')),
    kaesten={'*': K('@flaeche', '@linie', 'voll', 0.75, '#FAFAFA', '#E4E4E7')},
    ueberschreiben={'folientitel': {'versal': None, 'fett': False, 'groesse': 40}, 'k-stufe': {'farbe': '#18181B'}}, stamm='frei'))
PAKETE[-1]['stil']['tabelle'].update({'kopf': '~violett', 'kopfText': '#18181B'})
t = tk('#3F5B3A', '#FFFFFF', '#DCEBD5', '#DCEBD5', salbei='#7BA05B', sand='#EDE6D6', kopftext='#FFFFFF')
PAKETE.append(folien_paket('frei-folie-seminar', 'Seminar Salbei', 'kontrast', 'eigenes Design',
    'Ruhige Seminarfolien auf hellem Sand mit Salbeigrün, Slab-Titeln und gut lesbarem Text.',
    [], {'hintergrund': '#FAF7F0', 'text': '#22281F', 'ueberschrift': '#2F4A2A', 'akzent': '#7BA05B', 'flaeche': '#FFFFFF', 'linie': '#E3DCCB'},
    t, AH, ZS, '#2F4A2A', '#22281F', [FORM(0, 0, FB, 2.5, '~salbei'), FORM(0, 186, FB, 4.5, '~sand')],
    std_layouts(FORM(10.58, 40.22, 319.62, 0.75, '~salbei'), lay('#2F4A2A', ringe('#4E6B47'), '#FFFFFF', '#DCEBD5')),
    ueberschreiben={'folientitel': {'versal': None, 'groesse': 36}}, stamm='frei'))
for x in PAKETE[-4:]:
    x['abweichung'] = None

# =====================================================================================
# Prüfen im Erzeuger (kurz; der Prüfer in Node prüft alles)
# =====================================================================================
def aufloesen(p, w):
    if w is None: return None
    if w.startswith('@'): return p['farben'][w[1:]]
    if w.startswith('~'): return aufloesen(p, p['stil']['toene'][w[1:]])
    return w

def kurzpruefung():
    fehler = []
    for p in PAKETE:
        if p['herkunft'] == 'original': continue
        bg = p['farben']['hintergrund']
        for k in ('standard', 'hinweis', 'titel', 'u1', 'u2', 'u3', 'zitat', 'folientitel', 'folientext'):
            v = p['vorlagen'][k]; hg = aufloesen(p, v.get('flaeche')) or bg
            r = kontrast(aufloesen(p, v['farbe']), hg)
            if r < 4.5: fehler.append('%s %s %.2f' % (p['id'], k, r))
        t = p['stil']['tabelle']
        r = kontrast(aufloesen(p, t['kopfText']), aufloesen(p, t['kopf']))
        if r < 4.5: fehler.append('%s tabelle %.2f' % (p['id'], r))
        for a, kk in p['stil']['kaesten'].items():
            fl = aufloesen(p, kk['flaeche'])
            for feld in ('text', 'titel'):
                r = kontrast(aufloesen(p, kk[feld]), fl)
                if r < 4.5: fehler.append('%s kasten %s %s %.2f' % (p['id'], a, feld, r))
        if p['fuer'] == 'praesentation':
            for lid, l in p['stil']['folie']['layouts'].items():
                if l.get('hintergrund'):
                    r = kontrast(aufloesen(p, l.get('titelFarbe') or p['vorlagen']['folientitel']['farbe']), aufloesen(p, l['hintergrund']))
                    if r < 4.5: fehler.append('%s layout %s %.2f' % (p['id'], lid, r))
    return fehler

def unterschied(a, b, pfad, weg):
    """Was aus a (Basis) b macht: gesetzte Werte (verschachtelt) + Liste gelöschter Pfade."""
    o = {}
    for k, v in b.items():
        if k not in a: o[k] = v
        elif isinstance(v, dict) and isinstance(a[k], dict):
            d = unterschied(a[k], v, pfad + [k], weg)
            if d: o[k] = d
        elif v != a[k]: o[k] = v
    for k in a:
        if k not in b: weg.append('.'.join(pfad + [k]))
    return o

def ausbauen(basis, setze, weg):
    o = copy.deepcopy(basis)
    def m(z, q):
        for k, v in q.items():
            if isinstance(v, dict) and isinstance(z.get(k), dict): m(z[k], v)
            else: z[k] = copy.deepcopy(v)
    m(o, setze)
    for p in weg:
        t = p.split('.'); z = o
        for k in t[:-1]: z = z[k]
        z.pop(t[-1], None)
    return o

def kompakt():
    """Je Paket die kleinste Darstellung: vollständig oder Ableitung von einem früheren Paket."""
    roh = []
    for i, p in enumerate(PAKETE):
        best = (len(json.dumps(p, ensure_ascii=False, separators=(',', ':'))), p)
        for j in range(i):
            weg = []; d = unterschied(PAKETE[j], p, [], weg)
            e = {'basis': PAKETE[j]['id'], 'setze': d}
            if weg: e['weg'] = weg
            n = len(json.dumps(e, ensure_ascii=False, separators=(',', ':')))
            if n < best[0]: best = (n, e)
        e = best[1]
        if 'basis' in e:
            zurueck = ausbauen(PAKETE[[x['id'] for x in PAKETE].index(e['basis'])], e['setze'], e.get('weg', []))
            assert zurueck == p, p['id']
        roh.append(e)
    return roh

ABLEITUNG = '''
  /* Ableitung: Ein Eintrag mit «basis» ist eine Kopie des genannten früheren Pakets, darüber «setze» (tief), danach «weg» (Pfade löschen).
     Ausgebaut wird erst beim ersten Zugriff auf LW.vorlagenpakete.daten; danach ist «daten» ein gewöhnliches Feld mit vollständigen Paketen. */
  function kopie(o) { return JSON.parse(JSON.stringify(o)); }
  function setze(z, q) {
    Object.keys(q).forEach(function (k) {
      var v = q[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && z[k] && typeof z[k] === 'object' && !Array.isArray(z[k])) setze(z[k], v);
      else z[k] = kopie(v === undefined ? null : v);
    });
  }
  function ausbauen() {
    var fertig = {}, liste = [];
    ROH.forEach(function (e) {
      var p;
      if (e.basis) {
        p = kopie(fertig[e.basis]); setze(p, e.setze || {});
        (e.weg || []).forEach(function (pfad) {
          var t = pfad.split('.'), z = p, i;
          for (i = 0; i < t.length - 1 && z; i++) z = z[t[i]];
          if (z) delete z[t[t.length - 1]];
        });
      } else p = e;
      fertig[p.id] = p; liste.push(p);
    });
    return liste;
  }
  var NS = LW.vorlagenpakete, daten = null;
  Object.defineProperty(NS, 'daten', {
    configurable: true, enumerable: true,
    get: function () { if (!daten) daten = ausbauen(); return daten; },
    set: function (w) { Object.defineProperty(NS, 'daten', { value: w, writable: true, configurable: true, enumerable: true }); }
  });
'''

def vertrag_setzen():
    """Vertrag 3, Fassung 2: Pakete, die art oder basis in ihren Formatvorlagen nutzen, tragen vertrag = 2 (alle anderen das Feld nicht: Fassung 1)."""
    n = 0
    for p in PAKETE:
        if any(isinstance(v, dict) and ('art' in v or 'basis' in v) for v in p.get('vorlagen', {}).values()):
            p['vertrag'] = 2; n += 1
    return n

def ausgabe():
    vertrag_setzen()
    daten = json.dumps(kompakt(), ensure_ascii=False, separators=(',', ':'))
    daten = daten.replace('},{"id"', '},\n{"id"').replace('},{"basis"', '},\n{"basis"')
    kopf = ('/* == 68c-vorlagenpakete-daten.js: Vorlagenpakete (Runde 3, Paket «daten»). Nur Daten, kein Code. ==\n'
            '   Erzeugt von material-bau/werkzeug/vorlagen_bauen.py (nicht von Hand ändern; dort ändern und neu erzeugen).\n'
            '   Vertrag 3 in VORLAGEN-REGELN.md, Klärungen in VORLAGEN-VERTRAG-ERGAENZUNG.md. Bericht: aenderungen/runde3-daten.md.\n'
            '   Je Paket: id, name, stamm, herkunft (original|aehnlich|kontrast), zusatz, fuer, beschreibung, quelle (Original),\n'
            '   abweichung, farben (6 Rollen), schrift, schriftTitel, raender (Dokument), vorlagen, stil, master + layouts (Präsentation).\n'
            '   Zusatz zum Vertrag (freiwillig): stil.folie.layouts[id].titelFarbe/textFarbe, stil.tabelle.glossar, layouts (= doc.layouts).\n'
            '   Nachtrag «Vorlage je Layout» (Vertrag 2): stil.folie.layouts[id].vorlagen und .platzhalter, nur im Original ls101-praesentation.\n'
            '   Vertrag 3, Fassung 2 (NX-02): vorlagen[id] darf art: \'zeichen\' (Zeichenvorlage) und basis (Id der Basis) tragen; solche Pakete haben vertrag: 2. */\n')
    js = kopf + "(function () {\n  'use strict';\n  var LW = window.LW;\n  LW.vorlagenpakete = LW.vorlagenpakete || {};\n  var ROH = " + daten + ";\n" + ABLEITUNG + "})();\n"
    assert '</script' not in js.lower()
    with open(ZIEL, 'w', encoding='utf-8') as f: f.write(js)
    return len(js.encode('utf-8'))

if __name__ == '__main__':
    f = kurzpruefung()
    for x in f: print('KONTRAST', x)
    n = ausgabe()
    print('geschrieben:', ZIEL, n, 'Bytes,', len(PAKETE), 'Pakete')
    sys.exit(1 if f else 0)
