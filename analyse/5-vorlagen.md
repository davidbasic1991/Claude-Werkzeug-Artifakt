# 5 Vorlagen: Davids Office-Vorlagen und das Design-Modell des Lernwerkzeugs

Stand: 28.11.2026. Reine Leseanalyse, kein Code geändert. Kennzeichnung: **[gelesen]** = im XML bzw. Code gesehen, **[gemessen]** = ausgezählt, **[vermutet]** = Schluss ohne direkten Beleg.
Quellen (nur gelesen, im Arbeitsspeicher entpackt):
- D1 = `Vorlagen/Word Design/Designsystem Basix Pro.dotx` (376 KB styles.xml)
- D2 = `Vorlagen/Word Design/Designsystem FaBe Arbeitsdossier.dotx` (372 KB styles.xml, 517 KB document.xml)
- D3 = `Vorlagen/Praesentation7-LS1.01-Vorlagenquelle.potx`

Umrechnungen: Word-Grösse in Halbpunkten / 2 = pt; Abstände in Twips / 20 = pt; 567 Twips = 1 cm; EMU / 36000 = mm.

---

## Teil A: Die drei Vorlagen

### A0 Gemeinsames Farbschema und Themen-Schrift (D1, D2, D3)

`word/theme/theme1.xml` von D1 und D2 ist byteidentisch (gleicher md5). `ppt/theme/theme1.xml` von D3 hat dasselbe Schema «FaBe» [gelesen].

| Themenrolle | Hex | Verwendung (laut D2 `document.xml`, Tabelle «FARBE», Rolle in D2 benannt) |
|---|---|---|
| dk1 / accent4 | 241812 | «fliesstext»: Schriftfarbe überall; Grund der Titelseite |
| lt1 | FFFFFF | Seitengrund, Schrift auf dunklen Flächen |
| dk2 / accent3 | 5B3A29 | «espresso»: Arbeitsleiste, K-Badge, Tabellenköpfe, Überschrift 1 und 3, Kopf-/Fusszeile |
| lt2 | F4EEE7 | «praxissituation»: Ankerfall-Kasten; Folienhintergrund in D3 |
| accent1 | C49A6C | «tan»: Linien, gestrichelte Rahmen, Akzent |
| accent2 / hlink | 976B3F | «hyperlink»: Links, Labels HILFE, Linie unter Überschrift 1, Seitenzahl-Kasten (D1) |
| accent5 | 8C7B6B | grau-braun (D1: Trennzeichen in Fusszeile) |
| accent6 | DCD0C2 | D3: Linien/Spuren (ProgressTrack, Trenner) |
| folHlink | B8A897 | – |

Themen-Schriften: major und minor = **Century Gothic** (`a:majorFont/a:latin`, `a:minorFont/a:latin`) [gelesen]. D1 setzt aber in `styles.xml` fest **TeX Gyre Adventor** (docDefaults/rPrDefault `rFonts` und fast jede Formatvorlage) [gelesen]; D2 setzt `Century Gothic` (Normal, `rFonts ascii=Century Gothic`) bzw. Themenschrift [gelesen]. TeX Gyre Adventor ist ein Century-Gothic-/Avant-Garde-Ersatz [vermutet].

D2-Designsystem-Text nennt zusätzlich: Emoji in Apple Color Emoji, Ankreuzkästchen in MS Gothic [gelesen, `document.xml`, Abschnitt «Schrift»]. «Kursiv wird aus Century Gothic Regular berechnet, weil nur Regular und Bold hochgeladen sind» [gelesen].

### A1 D1 «Designsystem Basix Pro.dotx»

**Inhalt:** Leere Mustervorlage, 1 Bild, keine eigenen Kästen ausser Zitat und Tabelle [gelesen, `document.xml`, 12 KB].

**Seite** (`sectPr`): A4 11906×16838 Twips; Ränder 720 Twips = 12,7 mm rundum; Kopf 283 (5 mm), Fuss 283; `titlePg` (andere erste Seite); 3 Kopf- und 3 Fusszeilen (gerade/Standard/erste) [gelesen].
**Kopfzeile** (`header2.xml`): Text «[Kurztitel | Version]» in Formatvorlage Kopfzeile (8 pt, 5B3A29, rechtsbündig). `header1/3.xml` leer.
**Fusszeile** (`footer2.xml`): Absatz «[Dokumenttitel]   |   [Institution]», obere Linie `pBdr/top single sz4 space6 C49A6C`, Trenner in 8C7B6B; dazu ein verankertes Textfeld «Seitenzahl» (`wps:wsp`, 10,6×8,5 mm, Füllung 976B3F, weisse fette 8 pt, Feld `PAGE \# "00"`, Lage 199,4 mm von links / 288,5 mm von oben auf der Seite) [gelesen].

**Muster im Dokumentkörper** (Reihenfolge): Titelseite mit Kicker «[Institution | Reihe | Projekt]» + verankertem Wellenbild (`image4.png`, 69 KB, 210×118,8 mm, hinter dem Text, ab 178 mm von oben), Titel, Untertitel, Titelangaben, Kontakt (Rahmen `framePr` auf Seite, Schriftfarbe F4EEE7 auf der Welle); Seitenumbruch; Überschrift 1 «Inhaltsverzeichnis» + Akzentstrich + TOC-Feld (`TOC \o "1-2"`); Kapitel «1 [Kapitelüberschrift]» + Akzentstrich; Fliesstext Blocksatz; Absatz mit fettem Einleitungswort; Überschrift 2; Aufzählung (2 Punkte); Überschrift 3; Nummerierung (2 Schritte); Tabellenbeschriftung mit SEQ-Feld; **Mustertabelle** (3 Spalten, Kopf 5B3A29 mit weisser fetter Schrift, jede zweite Zeile F4EEE7, nur waagrechte Linien DCDAD9 sz4, Zellrand 5/6/5/6 pt); **Zitatkasten** (1-Zellen-Tabelle, Füllung 241812, Zellrand 24 pt, Zitat + Zitatquelle); Zeile über das Trennzeichen «|» [gelesen].
Bilder: 1 (Welle, verankert). Tabellen: 2. 

**Absatz-Formatvorlagen (D1, `styles.xml`)** [gelesen; alle Schrift TeX Gyre Adventor, wo nicht anders vermerkt]:

| Vorlage (styleId) | Grösse | Stil | Farbe | Abstand vor/nach, Zeilenabstand | Weiteres |
|---|---|---|---|---|---|
| Normal (Standard) | 10 pt | normal | 241812 | 0 / 6 pt, 1,5 (line 360) | Blocksatz, kern 0 |
| Überschrift 1 | 22 pt | nicht fett | 241812 | 36 pt / 0, 1,05 | `next`=Akzentstrich, keepNext |
| Überschrift 2 | 13 pt | fett | 5B3A29 | 16 / 4 pt, 1,25 | |
| Überschrift 3 | 11 pt | fett | 241812 | 12 / 3 pt, 1,25 | |
| Überschrift 4 | (11 pt Erbe) | kursiv | A27341 (accent1 Shade BF) | 4 pt vor | `numPr` numId 7 lvl 3 (nicht angewendet) [vermutet] |
| Titel | 34 pt | nicht fett | 241812 | 0 / 0, 1,08 | |
| Untertitel | 14 pt | normal | 5B3A29 | 8 / 0, 1,3 | |
| Kicker | 11 pt | normal | 976B3F | 0 / 8 pt, 1,3 | `next`=Titel |
| Titelangaben | 8 pt | normal | 5B3A29 | 24 / 0, 1,35 | |
| Kontakt | 8 pt | normal | F4EEE7 | 0 / 0, 1,1 | rechtsbündig |
| Akzentstrich | 0,2 pt (sz4) | – | – | 5 / 24 pt, **exakt 4 pt** Zeile | `pBdr/bottom single sz24 (3 pt) C49A6C space0`, Einzug rechts 9986 Twips: ergibt kurzen Strich (480 Twips ≈ 0,85 cm) |
| Tabellentext | 9 pt | normal | 241812 | 0 / 0, 1,35 | linksbündig |
| Aufzählung (Aufzaehlung) | 11 pt | – | – | 0 / 4 pt, 1,35 | basedOn Listenabsatz, `numId 29`, Blocksatz |
| Nummerierung | – | – | – | wie oben | `numId 30` |
| Listenabsatz | – | – | – | 0 / 4 pt, 1,35, contextualSpacing | |
| Zitat | 12 pt | kursiv | F4EEE7 | 18 / 18 pt, 1,5 | **Schattierung `shd fill=241812`**, Einzug links/rechts 480 Twips (0,85 cm) |
| Beschriftung | 8 pt | nicht kursiv | 5B3A29 | 12 / 5 pt | keepNext |
| Kopfzeile / Fusszeile | 8 pt | – | 5B3A29 | 0/0, 1,08 | Kopf rechtsbündig, Fuss linksbündig |
| Verzeichnis 1 | 10 pt | fett | 241812 | 8 / 3 pt | `pBdr/bottom single sz4 space3 DCDAD9`, rechter Tab 10466 |
| Verzeichnis 2 | 10 pt | normal | 5B3A29 | 3 / 3 pt, Einzug 360 | gleiche Linie |
| Hyperlink (Zeichen) | – | – | 5B3A29 | – | |

**Weitere eigene Absatzvorlagen aus dem Arbeitsdossier (in D1 und D2 gleich, «custom»)** [gelesen]: Überschrift Kalenderwochen (30 pt fett 5B3A29, Linie unten sz24 C49A6C, Blocksatz), Lernziele (14 pt fett 5B3A29, Linie sz12 C49A6C), Schöne Überschrift (erbt Lernziele, 3/3 pt), Arbeitsauftragsleiste (9 pt fett weiss), Praxissituation (12 pt fett 976B3F, Laufweite +1,7 pt, unterstrichen), Unterrichtsplanung (fett weiss), Glossartext (fett 241812), Glossar (12 pt fett weiss, Laufweite +1,4 pt), Lernzieltext (10 pt, Rahmen `framePr`), Lernziel K-Stufe (12 pt fett weiss, zentriert, `framePr`), Sie können… (12 pt fett 442B1E), Vorwissenfragen (15 pt fett weiss, zentriert), Vorwissen-Text (Zeilenabstand 1,3), Titel Hilfe (12 pt fett 976B3F, Laufweite +1,5 pt), Hilfetext, KW Wochentitel (22 pt fett 5B3A29), KW Lerncheck (20 pt, 976B3F, erbt KW-Überschrift), Aufzählung (alt, `numId 0`), Gehirnvorwissen / Titelseite / Titelseite Alles (11 pt Century Gothic, 241812).
Zeichen-Formatvorlagen: nur Hyperlink eigen; 19 «…Zchn»-Verknüpfungen, in D1 meist leer, in D2 teilweise mit Schrift/Farbe (siehe unten).
**Tabellen-Formatvorlagen:** 104 eingebaute Word-Tabellenvorlagen (`Gitternetztabelle…`, `Listentabelle…`, `Helle Schattierung…` u. a.), ihre Definitionen nicht einzeln gelesen. Eigene Änderung nur an «Tabellenraster» (Raster 0,5 pt «auto») [gelesen]. Die Mustertabelle in D1 überschreibt direkt (Kopf 5B3A29, Band F4EEE7).
**Nummerierung** (`numbering.xml`): numId 29 (Aufzählung) = Wingdings-Zeichen U+F0A7 (Quadrat ▪), Farbe 5B3A29, 10 pt, Einzug 283 hängend 283 Twips (0,5 cm); numId 30 (Nummerierung) = «1.», fett 5B3A29 10 pt, Einzug 397 hängend 397 (0,7 cm); numId 7 (Überschriften, Ebenen «%1.», «%1.%2», …); numId 9 «Aktuelle Liste1» [gelesen].
**Fehler in D1:** Das Muster verwendet die Formatvorlage `Zitatquelle`, sie ist in `styles.xml` nicht definiert (nicht in der Stilliste) [gelesen/gemessen]. Zwei Vorlagen heissen «Aufzählung» (`Aufzhlung` alt, `Aufzaehlung` neu).

### A2 D2 «Designsystem FaBe Arbeitsdossier.dotx»

**Charakter:** Kein leeres Muster, sondern ein **Designsystem-Dokument** (Beschreibung + Nachbildungen aller Bausteine des Arbeitsdossiers BKU1). Es erklärt sich selbst: Farben, Schrift, Masse, Reihenfolge, Symbole, Bilder, «44 AutoText-Einträge aus Arbeitsdossier Vorlage BKU1.dotx» (Glossar-Teil `word/glossary/` vorhanden) [gelesen].

**Seite** (`sectPr`): A4, Ränder 720 Twips (1,27 cm), Kopf 720, Fuss 524; `titlePg`. Kopfzeile (`header2.xml`): Zeile 1 fett «BKU1 | Designsystem:» + «FaBe Arbeitsdossier», Zeile 2 «Grundlage: Musterdossier LS 2.04 …», beide 10 pt Farbe 5B3A29 (Text 2). Fusszeile (`footer2.xml`): nur Seitenzahl-Feld, zentriert, fett 10 pt 5B3A29. Erste Seite: leere Kopf-/Fusszeile (`header1/3`, `footer1/3`) [gelesen].

**Absatz-Formatvorlagen (D2)** [gelesen; Schrift Century Gothic bzw. Themenschrift]:

| Vorlage | Grösse | Farbe | Weiteres |
|---|---|---|---|
| Normal | 11 pt, 1,08, nach 2 pt | 241812 | `kern 0`, `ligatures none`; Designsystem sagt: im Muster meist direkt auf 10 pt, Zeilenabstand 1,15, nach 3 pt |
| Überschrift 1 | 20 pt fett | 5B3A29 | nummeriert (`numId 7`), **Linie unten sz24 (3 pt) 976B3F** |
| Überschrift 2 | 14 pt fett | 6F4833 | nummeriert «1.1», Linie unten sz12 C49A6C, Einzug 709 hängend 709 Twips (1,25 cm) |
| Überschrift 3 | 12 pt fett | 5B3A29 | Linie unten sz8 C49A6C, vor 3 / nach 4 pt, 1,15 |
| Titel | 45 pt fett | C49A6C | Laufweite **−0,5 pt** (`spacing -10`), `kern 28`; laut Designsystem im Muster nicht benutzt |
| Untertitel | 20 pt | FFFFFF | Laufweite +0,75 pt |
| Zitat | – | 704A38 (text1 Tint BF) | kursiv, zentriert, 8 / 8 pt |
| Beschriftung | 9 pt kursiv | 5B3A29 | nach 10 pt |
| Verzeichnis 1 | 10 pt fett | – | **Grossbuchstaben (`caps`)**, 6 / 6 pt |
| Verzeichnis 2 | 10 pt | – | **Kapitälchen (`smallCaps`)**, Einzug 220 |
| Listenabsatz | – | – | `numId 8` = Quadrat ▪ (Wingdings U+F0A7, 5B3A29), Einzug 720 hängend 360 Twips (1,27 / 0,63 cm) |
| Hyperlink | – | 976B3F | unterstrichen |
| Kopf-/Fusszeile | – | – | nur Tabulatoren 4680/9360, keine eigene Schrift |
| Dossier-Vorlagen | wie in A1 | | identisch zu D1 (Kalenderwochen, Lernziele, Arbeitsauftragsleiste, Praxissituation, Glossar, …) |

Zeichenvorlagen mit Inhalt: Überschrift 1 Zchn (20 pt fett 5B3A29), Überschrift 2 Zchn (14 pt fett 6F4833), Überschrift 3 Zchn (fett 5B3A29), Titel Zchn (45 pt, C49A6C, −0,5 pt), Untertitel Zchn (20 pt weiss, +0,75 pt), Zitat Zchn (kursiv 704A38 11 pt), Überschrift 4 bis 9 Zchn (A27341 / 8E5E47 / 523729, 11 pt) [gelesen].

**Farben des Dossiers** (D2 Tabelle «FARBE», 22 Zeilen, plus gemessene Füllungen): siehe A0; dazu die Flächenfarben (alle [gelesen] mit Verwendung):

| Name | Hex | Fläche / Zweck |
|---|---|---|
| espresso | 5B3A29 | Arbeitsleiste, K-Badge, Tabellenköpfe, Vorwissensnummern |
| massstab | 442B1E | Kasten «Massstab», Lerncheck-Stufe SICHER |
| glossar-begriff | 704A38 | Begriffsspalte Glossar |
| kastenweiss | FBF8F3 | Kasten HILFE |
| zusatzauftrag | DCC3AB | Kasten Zusatzauftrag |
| praxissituation | F4EEE7 | Ankerfall, Praxis-/Vorbereitungsauftrag |
| beige-hell | F3EAE1 | Beschriftungsspalte Antwortfeld, Definition Glossar, Erkenntnisbox |
| lernzieltext | E5D7C7 | Textzelle neben K-Badge |
| lernkontrolle | 0A3217 | einzige grüne Fläche (Zeile Lernkontrolle) |
| haarlinie | E3D8CA | feine Zellrahmen (sz4) |
| glossar-rahmen | B87F62 | Zellrahmen aus «Gitternetztabelle 4 Akzent 3» |
| analyse-hell / -dunkel | E7D4CA / D0AA96 | AutoText «Analysetabelle» |
| Überschrift 2 / 4 / 6 / 8 | 6F4833 / A27341 / 8E5E47 / 523729 | Formatvorlagen-Farben |

Das Dokument benennt vier Kontrast-Befunde unter 4,5:1 (Weiss auf tan 2,57; hyperlink auf praxissituation 4,06; hyperlink auf kastenweiss 4,41; Weiss auf glossar-rahmen 3,36) [gelesen].

**Rahmen/Linien (gemessen in `document.xml`):** Absatzrahmen unten 4× sz18 C49A6C, 3× sz4 E3D8CA; Zellrahmen sz12 C49A6C (15–17×), sz24 C49A6C links (Ankerfall, Praxisauftrag; 4×), gestrichelt sz6 C49A6C (HILFE, Zusatzauftrag, Schreibgerüst; 3×), sz4 E3D8CA (Haarlinie, 33–48×). Zellränder: HILFE/Zusatzauftrag 7 pt oben/unten, 10 pt seitlich (Text) [gelesen].

**Muster im Dokumentkörper (D2, [gemessen])**: 32 Tabellen (alle Kästen sind Tabellen), 12 Zeichnungsobjekte, 2 Bilder. Bausteine (je mit Namenzeile in «Schöne Überschrift», dann der Baustein):
- Titelseite Alles: ganzflächiges Rechteck 230×302 mm (Grund 241812), 7 Kreise/Ringe (45 bis 133 mm, tan 22 % Deckkraft), Titelblock als Textfeld 163×103 mm (gestrichelter Rahmen 3 pt tan; «Arbeitsdossier» 60 pt weiss, «LERNSITUATION x.xx» 40 pt tan, LS-Titel 26 pt tan über Trennlinie).
- Inhaltsverzeichnis (TOC-Feld, Ebene 1–3).
- Kernthema, 1.1 bis 1.8 (Überschrift 1/2), Vorwissensfragen (Tabelle 483/9957 dxa: Nummernkasten 5B3A29 + Frage), Gehirn-Bild (inline 77×52 mm), Lernzieleblock (K-Badge 5B3A29 + Text E5D7C7), Literatur, Glossar (Gitternetztabelle 4 Akzent 3, 2 Spalten 704A38/F3EAE1), Unterrichtsplanung (Tabellenraster, Zeile Lernkontrolle 0A3217).
- Wochenbausteine: Überschrift KW 1/2, Lernziele-Kopf, Rückblick/Ausblick, Auswertung, Praxissituation (Ankerfall-Kasten F4EEE7 mit Grafik 177×99 mm), Einstiegsfrage.
- Auftragsbausteine: Lernziel einzeln, Arbeitsauftrag mit/ohne Einleitung, Antwortfeld einspaltig/zweispaltig, Analysetabelle (Gitternetztabelle 5 dunkel Akzent 1), Schreibgerüst, HILFE, Zusatzauftrag, Massstab, **11 Varianten der Arbeitsleiste** (ZEIT / SOZIALFORM / HILFSMITTEL, 3 Spalten, 5B3A29).
- Wochenabschluss: Lerncheck (Skala 4 Stufen: 442B1E, 5B3A29, 976B3F, C49A6C), Erkenntnisbox (F3EAE1, 3 Spalten), Praxis-/Vorbereitungsauftrag (F4EEE7).
Medien: `image1.png` 295 KB und `image4.png` 2,27 MB (Zuordnung zu Gehirn/Grafik [vermutet]; `rId8`=image1, `rId11`=image4 [gelesen]).
Nummerierung `numbering.xml`: numId 7 Überschriften «%1» / «%1.%2» / «%1.%2.%3», Einzug 432/576/720 hängend; numId 8 Listenabsatz ▪; numId 9 «%1.» 360 hängend [gelesen].

### A3 Unterschiede D1 zu D2 [gelesen, `styles.xml` Normalform verglichen]

| Merkmal | D1 Basix Pro | D2 FaBe Arbeitsdossier |
|---|---|---|
| Schrift | fest «TeX Gyre Adventor» | Century Gothic (Normal) bzw. Themenschrift |
| Normal | 10 pt, 1,5, nach 6 pt, Blocksatz | 11 pt, 1,08, nach 2 pt |
| Überschrift 1 | 22 pt, nicht fett, 241812, ohne Linie, Akzentstrich als eigener Absatz, nicht nummeriert | 20 pt fett 5B3A29, **eigene Linie 3 pt 976B3F**, nummeriert |
| Überschrift 2 | 13 pt fett 5B3A29, ohne Linie | 14 pt fett 6F4833, **Linie 1,5 pt**, nummeriert, hängend |
| Überschrift 3 | 11 pt fett 241812 | 12 pt fett 5B3A29, **Linie 1 pt** |
| Titel / Untertitel | 34 pt dunkel / 14 pt braun | 45 pt tan fett / 20 pt weiss |
| Zitat | Schattierung 241812, helle kursive Schrift, Einzüge | zentriert, kursiv 704A38, ohne Fläche |
| Verzeichnis 1/2 | fett / normal, Linien DCDAD9, Tab rechts | Grossbuchstaben / Kapitälchen, ohne Linie |
| Kopf-/Fusszeile (Formatvorlage) | 8 pt 5B3A29 | nur Tabulatoren |
| Hyperlink | 5B3A29 | 976B3F unterstrichen |
| Nur in D1 (8 Vorlagen) | Abbildungsverzeichnis, **Akzentstrich, Kicker, Titelangaben, Kontakt, Tabellentext, Aufzählung (neu), Nummerierung** | – |
| Nur in D2 | – (keine) | – |
| Dokumentkörper | leeres Muster (Titelseite, TOC, Kapitel, Tabelle, Zitat), Welle | Designsystem + 32 Baustein-Tabellen, 7 Ringe, 2 Fotos/Grafiken |
| Kopf-/Fusszeile | Fusszeile mit Linie tan + Seitenzahl-Kasten 976B3F | Seitenzahl nur als Zahl, Kopf 2 Zeilen |

### A4 D3 «Praesentation7-LS1.01-Vorlagenquelle.potx»

**Format:** 12192000×6858000 EMU = 338,67×190,5 mm (16:9, `presentation.xml sldSz`) [gelesen]. 77 Folien, 1 Master, 13 Layouts, 66 Notizen, 3 Themes (Folie, Notizen, Handzettel) [gemessen].

**Master (`slideMaster1.xml`):**
- Hintergrund `bgPr solidFill F4EEE7` [gelesen].
- Feste Formen: `BASIC_Topbar` Rechteck 0/0, 338,7×1,8 mm, Füllung C49A6C; `BASIC_ProgressTrack` 0/189,1 mm, 338,7×1,4 mm, DCD0C2; Platzhalter Datum (10,6/178,5, 98,8×8,5 mm), Fusszeile «BKU1 | BaD» (229,3/178,5, 98,8×8,5), Titel (10,6/19,8, 317,5×18,3), Text (10,6/46,6, 317,5×127,0) [gelesen].
- `titleStyle`: 32 pt fett, tx1 (241812), `+mj-lt` (Century Gothic), Zeilenabstand 105 %.
- `bodyStyle` (Zeilenabstand 140 %, Schrift `+mn-lt`): Ebene 1 15 pt, Aufzählung «▪» (Arial), Einzug 7,6 mm (274320 EMU), hängend; Ebene 2 14 pt «–» (Einzug 15,2 mm); Ebene 3 14 pt «›»; Ebene 4 14 pt «▪»; Farbe tx1.

**13 Layouts** (Lage in mm, x/y B×H) [gelesen, `slideLayoutN.xml`]:

| # | Name | Hintergrund | Platzhalter | Eigene Formen/Bilder | Folien (gemessen) |
|---|---|---|---|---|---|
| 1 | Titelfolie | bg2 (F4EEE7) | Kicker (10,6/52,9 317,5×9,2), ctrTitle (10,6/64,2 317,5×46,6), Untertitel (10,6/118,5 317,5×28,2) | Logo-Grafik (2,8/3,1 52,9×13,4), Foliennummer (320,3/6,7 15,5×9,9) | 1 |
| 2 | Titel und Inhalt | Master | Titel (10,6/19,8 317,5×18,3), Inhalt (10,6/46,6 317,5×127), Datum, Fusszeile | Logo, Nummer, **BASIC_TitelAkzent** Rechteck 10,6/40,2 319,6×2,0 C49A6C | **40** |
| 3 | Arbeitsauftrag – Einzel | bg2 | Titel (275,2×18,3), Text (317,5×122,8) | Logo, **Grafik 9** (294,4/4,1 43,5×43,5, Bild oben rechts), TitelAkzent | 2 |
| 4 | Arbeitsauftrag – Plenum | bg2 | wie 3 | wie 3 | 5 |
| 5 | Abschnittsüberschrift | solid **241812** (dunkel) | Kicker (10,6/46,6), Titel (10,6/62,8 255,1×70,6), Text (10,6/146,8 317,5×25,4), Nummer (308,5/15,9) | 3 Ringe (108,3 / 75,0 / 44,4 mm, ab 259,7/−34,7), Trennlinie 12,7/139,7 142,5 mm, Logo gross (59×19,1) | 1 |
| 6 | Vergleich | Master | 2 Spaltentitel + 2 Spaltentexte (153,5 mm breit, links 10,6 / rechts 174,6) | Logo, TitelAkzent | 10 |
| 7 | Leer | Master | nur Datum/Fusszeile/Nummer | Logo | 0 |
| 8 | Inhalt mit Überschrift | Master | Beschreibung links (10,6/46,6 153,5×127), Inhalt rechts (174,6) | Logo, TitelAkzent | 3 |
| 9 | Karten 2er | Master | je Karte Bild-, Titel- (278,7×9,9), Textplatzhalter | 2 weisse `roundRect` Karten (314,7×52,9) + Balken 2,8 mm 976B3F links | **0** |
| 10 | Karten 3er | Master | wie 9, 3 Karten (35,3 mm hoch) | 3 Karten + Balken 976B3F | 1 |
| 11 | Lernziele | Master | 5 K-Platzhalter (19,8×15,5) + 5 Lernziel-Platzhalter (291,4×21,2) | 5 `roundRect`-Badges 976B3F, 5 Trenner DCD0C2 (0,3 mm) | **0** |
| 12 | Ablauf | Master | 6× Zeit (31,8×19,1) + 6× Schritt (281,5×19,1) | 5 Trennlinien DCD0C2 | 2 |
| 13 | Nur Titel | Master | Titel | Logo, TitelAkzent (317,5 mm) | 12 |

**Gestaltungsmuster der 77 Folien [gemessen, `ppt/slides/slide*.xml`]:**
- Layout-Nutzung: 2 → 40, 13 → 12, 6 → 10, 4 → 5, 8 → 3, 3 → 2, 12 → 2, 1/5/10 → je 1; 7, 9, 11 unbenutzt. Kein Folienhintergrund überschrieben (keine `p:bg` in Folien).
- Formen: 609 `rect`, 234 `ellipse`, 165 `roundRect`, 12 `rightArrow`, 7 `line`, einzelne `gear9`, `hexagon`, `circularArrow`, `leftArrow`, `upArrow`. **0 Gruppen**, 9 Tabellen, 85 Bilder.
- Benannte, wiederkehrende Bausteine: **`_ProgressTrack/_ProgressFill/_ProgressBadge`** (55/33/42; Fortschrittsleiste mit Badge), **`_KTitel/_KText`** (je 42; Kacheln), `Karte` (20), `_Schema`/`_Schema Karte`/`_Titel__schema` (22/11/14; Schemabilder), `_Titel__karten` (17), `Titelbalken` (10), `Band` (7), `_Beispiel/_BspBox` (8/8), `_Merkmal` (7), `_PolL/_PolR`/`Paarachse` (Gegensatzpaare), `_Slot` (15), `Divider` (9).
- Füllfarben (Zahl Formen): C49A6C 169, DCD0C2 120, 5B3A29 119, 976B3F 92, F4EEE7 52, FFFFFF 51, E8E0D8 31, 3F2A1C 14, 0A441E 6 (Grün), 8C7B6B 6, B07F4C 5; daneben Themenfarben accent6/accent3/accent1/tx2 (Tönungen lumMod/lumOff selten).
- Linien: 1 pt DCD0C2 (41), 1,5 pt C49A6C (27), 1 pt C49A6C (26), 1,75 pt C49A6C (21), 2 pt C49A6C (17), 3 pt 976B3F (10).
- Schriften: «Century Gothic» ausdrücklich 192×, Themenschrift 49×. Grössen (Textläufe): 20 pt 211×, 18 pt 210×, 22 pt 115×, 24 pt 76×, 16 pt 71×, 12 pt 61×, 14 pt 32×, 40 pt 28×, 15 pt 27×.
- Beispiele (grob): Folie 1 Titel (Layout 1, Topbar + Ring + Nummer), Folien 2/3 Übersicht «Teil 1 / Teil 2» (Karten + Pfeile), 13 «1. Auftrag: Merkmale von Gruppen» (Layout 4), 22 «TEIL 1: LERNCHECK» (Layout 3, Bild), 24 «NÄCHSTE WOCHE» (Abschnitt, dunkel), 26 Ablauf mit Zeiten, 28 Begriffskarten mit Beispiel, 32 Gruppe-oder-nicht-Schema, 63 zwei Gesetzesartikel, 65 Definition, 75 Sozialisationsschema mit Pfeilen.
**Medien [gemessen]:** 73 Dateien: 64 SVG (Icons 0,3–13 KB, alle auf Folien benutzt), 5 PNG (image1 4 KB, image2 16 KB, image3 17 KB = Logo/Layout-Grafiken; **image6 1,4 MB** auf Folie 9; **image7 4,9 MB** auf Folie 11), 2 JPEG (1,8 und 1,9 MB, Folien 22 und 23), 2 HD-Photo `.wdp` (15 KB Layout 3, 359 KB Folie 9).

---

## Teil B: Wie das Lernwerkzeug heute Designs speichert

Pfade relativ zu `Lernwerkzeug-Ueberarbeitung/src/js/` (nur dort gelesen, ausser `css/`).

### B(a) Datenmodell

| Baustein | Modell (Feldnamen) | Beleg |
|---|---|---|
| **Design** | `doc.design` (Name), `doc.farben = { hintergrund, text, ueberschrift, akzent, flaeche, linie }`, `doc.designFarben = { vorlageId: '#RRGGBB' }` (merkt zuletzt gesetzte Farbe) | 68-designs.js:2–4, 63–69; 06-modell.js:83–86 |
| Vorgabe ohne Design | `LW.FARBEN_VORGABE` (#FFFFFF, #2C100E, #2C100E, #9A4A22, #F3E9E1, #8A6F63) | 06-modell.js:85 |
| Designs im Vorrat | `V.designs = [{ name, beschreibung, farben }]`, **7 Stück**: Kupfer hell, Sand, Weiss klassisch, Lehmbraun, Walnuss, Rahmen dunkel, Nacht. Kein Basix-/FaBe-Design | 58-vorrat.js:3, 9 |
| Was ein Design färbt | nur `doc.vorlagen[id].farbe` (Überschrift-Rolle für `titel`, `folientitel`, `ebene>=1`, sonst Text), Tabellen (CSS-Variablen `--lw-d-*`), Links, Platzhaltertexte, Master-/Seitenhintergrund (`LW.hintergrund`); nur wenn die Vorlagenfarbe noch Kernwert oder zuletzt gesetzter Wert ist | 68-designs.js:32–45, 218–229; 94-master.css:54–62; 06-modell.js:94–97 |
| Was es **nicht** färbt | Kästen (Farbgruppen `akzent/hinweis/ok/auswahl/fokus` aus 00-werte.css, keine `--lw-d-` in 59-kasten.css), Diagramme (bewusst) | 59-kasten.js:16; 59-kasten.css:5–8; 68-designs.js:5–6 |
| **Formatvorlage** | `doc.vorlagen[id] = { id, name, art:'absatz', schrift, groesse, fett, kursiv, farbe, zeilenhoehe, davor, danach, ebene, fest }`; Block verweist mit `block.vorlage`. Pro Block zusätzlich `ausrichtung`, `zeilenhoehe` (Direktformat), Zeichen als `<span data-fmt>` mit nur Schrift, Grösse, Farbe | 06-modell.js:99–101, 121–123; 47-direktformat.js:3–5 |
| Standard-Vorlagen | 9: Titel 26 pt, Überschrift 1/2/3 (18/14/12 pt, `ebene` 1–3), Standard 11 pt, Hinweis 10 pt (#764A21), Zitat 11 pt kursiv, Folientitel 32 pt fett, Folientext 20 pt; alle Schrift «Inter», Farbe #2C100E, Zeilenhöhe 1,4 (Titel 1,15, Ü1 1,2, Ü2 1,25, Ü3 1,3), danach 6 pt | 06-modell.js:99–119 |
| Bearbeitbar im Dialog | Name, Grösse 6–96, fett, kursiv, Farbe, Zeilenhöhe 1–2,5, davor/danach 0–72 pt, Rolle (Ebene 0–3); «Neue Formatvorlage» = Kopie, `fest:false` | 12-text.js:296–357 |
| Schriften | `LW.SCHRIFTEN = ['Inter','Century Gothic']` (Vorlagen); `LW.SCHRIFTEN_DIREKT` (Inter, Arial, Georgia, Times New Roman, Courier New, Verdana, Century Gothic) für markierten Text | 12-text.js:179; 47-direktformat.js:15 |
| **Master** (nur Präsentation) | `doc.master = { hintergrund, elemente: [Rahmen] }`, `seite.ohneMaster`; Elemente sind freie Rahmen in mm, hinter dem Inhalt; **kein eigener Master je Layout** («Vereinfachte Form, von David genehmigt») | 67-master.js:2–4, 54–59; 10-editor.js:111 |
| **Layouts** | fest eingebaut `LW.LAYOUTS`: 7 (nur Folien) + 'text'; Platzhalter `{ rolle, platzhalter, x,y,b,h, vorlage }`; Anpassung `doc.layouts[layoutId][platzhalter] = {x,y,b,h}`; Folienformat 338,67×190,5 mm | 06-modell.js:7–29, 32–44; 67-master.js:106–113 |
| **Seitenvorlagen** | `LW.seitenvorlagenDaten.vorlagen`: **16** `{ id, name, beschreibung, aufbau:[Teile], fassung? }`; Teile `absatz`, `kasten`, `tabelle`, `feld`, `verzeichnis`, `rahmen`; `SV.baue(doc,id)` baut eine Seite; nur Dokumente; je «Neue Seite» oder «Seite zurücksetzen» | 69-seitenvorlagen-daten.js:5–11, 23–70; 69-seitenvorlagen.js:56–89 |
| **Kasten** | Block `{ id, typ:'kasten', art, titel?, text, eintraege?[{titel,text}], loesung?, fassung? }`; **24 Arten** in `LW.kastenDaten.arten` (u. a. merken, kq, steps, tiles, meta, band, lzbar, hilfe, schneller, ankerfall, ticktable); je Art Farbgruppe | 59-kasten.js:3; 59-kasten-daten.js:8–58 |
| **Kopf-/Fusszeile** | `doc.kopfzeile`, `doc.fusszeile = { links, mitte, rechts, ersteAnders }`, nur Dokumente, eine Zeile 9 pt, Höhe 5 mm (`D.KF_HOEHE`); keine Schrift-/Farb-/Linienfelder | 07-dossier.js:127, 323; 51-kopffuss.js:23–25 |
| **Seitenränder** | `doc.raender = { o, r, u, l }` mm, Vorgabe 20/20/20/25; `doc.format {b,h}` 210×297 | 06-modell.js:143, 8 |
| **Tabellenstil** | Block `{ typ:'tabelle', kopfzeilen:n, spalten, zeilen:[[{html,cs,rs}]], stil? }`, `stil` ∈ standard, gl (Begriffsspalte), up (Nummer und Ergebnis), fill (Ausfülltabelle), ampel (Ampeltabelle); Zellaussehen aus `zellStil()` (fett, mittig, Füllung aus CSS-Variable `--flaeche-erhoeht`); keine Bänder, keine eigene Kopffarbe pro Tabelle (nur über Design: Kopf = Fläche, Rand = Linie) | 30-tabellen.js:91, 410–452; 94-master.css:59–60 |
| Import Word | mammoth-Stilabbildung nur für Title/Heading 1–6/TOC/Caption/Listen; unbekannte Formatvorlagen → «Standard» mit Meldung; «Immer verloren: Schriftart, Schriftgrösse, Farben, Ausrichtung, Tabellenrahmen, Seitenränder» | 44-import-word.js:183–199, 531, 585 |
| Import PowerPoint | Folientexte, Bilder, Platzhalter (Titel/Inhalt); «Design, Masterfolien … Die Folien verwenden die Formatvorlagen des Lernwerkzeugs» | 46-import-pptx.js:239–240, 308–309 |
| Export Word | Formatvorlagen mit Schrift, Grösse, fett, kursiv, Farbe, Abstand davor/danach, Zeilenabstand, Gliederungsebene; Kopf-/Fusszeile als Header/Footer | 45-export-word.js:270–293, 852, 965 |
| Schriftbeschaffung | Inter eingebettet (woff2); «Century Gothic» ist im Werkzeug nur ein **Name**, gezeichnet mit Inter; PDF: Vorlagenschrift immer Inter, direkt gewählte Century Gothic → Helvetica; Questrial nur für Lernpfad-Dossiers | 00-werte.css:7–8; 69-seitenvorlagen.css:3–5; 01-lib-eingebettet.js:75–92; 40-export-pdf.js:243–248; 59-lp-zeichner.css:6 |
| Vorhandener Basix-Satz | `59-lp-zeichner.css:30–58` enthält die Basix-Pro/FaBe-Absatzvorlagen (Überschrift 1–3, Titel, Zitat, Kalenderwochen, Lernziele, Arbeitsauftragsleiste, Praxissituation, Glossar, Hilfe, KW …) als **CSS für importierte Lernpfad-Dossiers** in Questrial, aber nicht als `doc.vorlagen` | 59-lp-zeichner.css:30–58 |

### B(b) Was bildet sich ab?

| Merkmal aus Teil A | Stufe | Begründung / Beleg |
|---|---|---|
| 6 Farbrollen (Hintergrund FFFFFF/F4EEE7, Text 241812, Überschrift 5B3A29, Akzent C49A6C oder 976B3F, Fläche F3EAE1/F4EEE7, Linie C49A6C/DCD0C2) | **1:1** als `doc.farben` | 68-designs.js:10, 34. Zuordnung Rolle zu Themenfarbe ist **Vorschlag** [vermutet] |
| Weitere Töne (massstab 442B1E, glossar 704A38, zusatzauftrag DCC3AB, lernkontrolle 0A3217, haarlinie E3D8CA) | **gar nicht** (nur 6 Rollen) | 68-designs.js:10 |
| Themenfarbe mit Tönung (lumMod/lumOff) | **angenähert** (nur fertige Hex) | `normHex` 68-designs.js:24 |
| Vorlage: Schrift, Grösse, fett, kursiv, Farbe, davor, danach, Zeilenabstand, Gliederungsebene | **1:1** | 06-modell.js:100; 12-text.js:318–328 |
| Zeilenabstand «line 360 / 259» → Faktor 1,5 / 1,08 | **1:1** (Bereich 1–2,5) | 12-text.js:325 |
| Blocksatz / zentriert / rechts | **angenähert**: je Block, nicht in der Vorlage | 12-text.js:153; 06-modell.js:265 |
| Einzug links/rechts, hängend (Zitat 480, Ü2 709, Verzeichnis) | **gar nicht** (kein Feld; nur Listen-Ebenen) | 06-modell.js:100 |
| Absatzrahmen unten (Ü1/Ü2/Ü3 mit Linie 1–3 pt tan, Kalenderwochen, Akzentstrich) | **gar nicht** als Vorlagenmerkmal; angenähert nur als eigener Baustein/Kasten oder Hilfslinie | kein `rahmen`-Feld in 06-modell.js:100 |
| Schattierung (Zitat 241812, Akzentstrich) | **gar nicht** in Vorlage; angenähert durch Kasten «Kernsatz» (keyline) | 59-kasten-daten.js:15 |
| Grossbuchstaben / Kapitälchen (Verzeichnis 1/2) | **gar nicht** (Direktformat kennt nur Schrift, Grösse, Farbe) | 47-direktformat.js:3–4 |
| Laufweite (Titel −0,5 pt, Praxissituation +1,7 pt) | **gar nicht** | s. o. |
| Unterstreichung in Vorlage (Praxissituation, Hyperlink) | **gar nicht** in Vorlage (Text-`<u>` pro Stelle) | 59-kasten.js:20 (`<b><i><u>`) |
| Aufzählung ▪ (Wingdings), Einzug 0,5 cm, Nummerierung fett braun | **angenähert**: Zeichen •, –, ◦, ▪ nach Ebene; Einzug fest, Farbe/Fett nicht einstellbar | 06-modell.js:226–236; 45-export-word.js:309–323 |
| Themen-Schrift **Century Gothic** | **angenähert**: Name wählbar, Bildschirm zeigt Inter, PDF Inter/Helvetica, Word schreibt den Namen; Original-TTF liegt auf dem Desktop (`Century Gothic/`, © Monotype, Einbettungsrecht nicht geprüft) | 69-seitenvorlagen.js:12–13; 40-export-pdf.js:243–248 |
| TeX Gyre Adventor (D1) | **gar nicht** | nicht in `LW.SCHRIFTEN` |
| Seitenformat A4, Ränder 12,7 mm | **angenähert**: Ränder einstellbar (Vorgabe 20/20/20/25 mm), 12,7 mm eintragbar | 06-modell.js:143 |
| Kopfzeile: Text, 8–10 pt 5B3A29 | **angenähert**: Text links/Mitte/rechts, aber nur eine Zeile, 9 pt, ohne eigene Farbe/Linie | 51-kopffuss.js:23–25 |
| Fusszeile mit Linie tan + Seitenzahl-Kasten 976B3F | **gar nicht** (Seitenzahl als Textfeld in der Zeile, keine Fläche) | 07-dossier.js:127 |
| Titelseite Welle / Ringe / Vollflächen-Rechteck | **angenähert** (freie Rahmen, Formen, Bilder gibt es; als Seitenvorlage «Titel» nur Text) | 69-seitenvorlagen-daten.js:24–26 |
| Tabellenkopf 5B3A29 weiss, Bänder F4EEE7 / F3EAE1, Haarlinien | **angenähert**: Kopf = Rolle Fläche, Rand = Rolle Linie, keine Bänder, keine Kopf-Textfarbe weiss | 94-master.css:60 |
| Bausteine (HILFE, Zusatzauftrag, Ankerfall, Arbeitsleiste, Lernzielleiste, Massstab, Lerncheck) | **angenähert**: Kästen `hilfe`, `schneller`, `ankerfall`, `meta`, `lzbar` gibt es mit eigener Farbgruppe, aber nicht in den Basix-Farben und ohne gestrichelte Rahmen | 59-kasten-daten.js:34–53, 59-kasten.css:5–8 |
| Master: Hintergrund F4EEE7, Topbar, ProgressTrack | **1:1** Hintergrund; **angenähert** Topbar/Track als zwei Master-Rechtecke (freie Rahmen) | 67-master.js:60–62; 06-modell.js:95 |
| Folien-Master-Titel 32 pt fett / Text 15 pt mit ▪ | **1:1** für Titel (Folientitel 32 pt); Text **angenähert** (Folientext 20 pt, Zeilenabstand 1,3 statt 1,4 und 15 pt) | 06-modell.js:113–114 |
| 13 Layouts mit eigenen Hintergründen (Abschnitt dunkel, Ringe) und Karten/Lernziele/Ablauf-Platzhalter | **gar nicht**: nur 6 Layouts + 'leer', Platzhalter `titel`/`inhalt`, kein Layout-Hintergrund, kein Bildplatzhalter | 06-modell.js:12–29; 67-master.js:4 |
| Folienkacheln (`_KTitel/_KText`), Fortschrittsband, Nummernbadges | **angenähert** mit Formen/Rahmen auf der Folie (kein Muster) | Formen-Modul 62-formen.js [nicht gelesen] |
| 64 SVG-Icons, Fotos | **angenähert**: eigener Symbolvorrat (146 Lucide-Symbole), Bilder einfügbar | 58-vorrat.js:3 |

### B(c) Wo eine «Auswahl von Vorlagen» andockt

**1. Dialog «Designs» (68-designs.js:116–158), erste Wahl.** Die Galerie ist schon da: `V.designs` + `vorschau(farben)` + `anwenden(name)` (ein Rückgängig-Schritt, Meldung über unberührte Vorlagen).
- Kennzeichnung: je Eintrag in `V.designs` ein Feld `art: 'original' | 'aehnlich' | 'kontrast'` und `vorlage: 'Basix Pro'` (rein Daten, 58-vorrat.js:9). In der Karte (68-designs.js:135–137) eine Plakette neben dem Namen und im `aria-label`.
  - **Original**: die Hex-Werte aus A0 unverändert.
  - **Ähnlich**: gleiche Farbfamilie, Töne mit `mische()` (68-designs.js:22) verschoben; Kontrast ≥ 4,5:1 prüfen mit `kontrast()` (68-designs.js:21).
  - **Kontrastierend**: z. B. Muster «Rahmen dunkel/Nacht» (dunkler Grund, 58-vorrat.js:9) oder aus der Gegenfarbe des Akzents gerechnet.
- Grenze: setzt nur 6 Farben und die Vorlagenfarben (68-designs.js:36–46). Soll «Original» auch Century Gothic, Grössen, Abstände der Basix-Vorlagen setzen, braucht es einen zweiten Teil **«Vorlagensatz»** (Liste von Vorlagenfeldern), den `anwendenFarben` mit demselben `LW.aendern`-Schritt schreibt.
- Vorschau: `vorschau()` (68-designs.js:98–105) zeichnet 4 Mini-Elemente. Erweiterbar um Titel mit Linie (Akzent), Zitat-/Kernsatzkasten, Tabellenkopf und für Folien ein 16:9-Miniaturbild mit Topbar. Alles über die vorhandenen CSS-Variablen; eine Gross-Vorschau mit Lesbarkeitspaaren gibt es schon im Dialog «Eigene Farben» (68-designs.js:166–179).

**2. Dialog «Neues Dokument» (16-rahmen.js:253–266), zweite Wahl.** Heute nur Titel und Art (A4/16:9). Dritte Zeile «Vorlage» mit Karten wie in «Designs»; `LW.neu(titel, art)` (16-rahmen.js:229–239) gäbe das Paket an `LW.neuesDokument` (06-modell.js:138–149) oder wendet `LW.designs.anwendenFarben` + Vorlagensatz vor `A.speichern` an. Dasselbe wäre für Word-/PowerPoint-Import (44-import-word.js:615; 46-import-pptx.js:207) möglich, weil beide `neuesDokument` benutzen.
  - Vorschau: Seitenminiatur aus `SV.baue(doc, 'titelseite')` auf einer Wegwerfkopie des Dokuments mit dem Design (Wirkung nach Aufbau 69-seitenvorlagen.js:56–74; Renderer für Miniaturen nicht geprüft).

**3. Seitenvorlagen (69-seitenvorlagen.js:93–115).** Sie regeln **Inhaltsaufbau** (Überschrift, Kästen, Felder), nicht das Aussehen. Sie sollten getrennt bleiben; sinnvoll nur: im selben Dialog eine Vorschau-Miniatur je Vorlage (heute nur Radiobutton und Text, Z. 99–104) und die Basix-Namen (Titelseite, Kalenderwoche, Praxissituation, Lerncheck) als zusätzliche Aufbauten.

**4. Folien: Dialog Master (67-master.js) und Layouts (66-folien.js:269).** Für D3 bräuchte es: Master-Hintergrund F4EEE7 (geht, 67-master.js:60), Topbar/ProgressTrack als Master-Rechtecke (geht über `inMasterLegen`, 67-master.js:64–82), Layout-Plätze für Karten/Lernziele/Ablauf (nicht vorhanden, 06-modell.js:12–29). Ein Vorlagenpaket «Präsentation» könnte `doc.master` und `doc.layouts` füllen.

Empfehlung zur Reihenfolge [vermutet]: erst Daten (`V.designs` um `art`/`vorlage` und einen Vorlagensatz ergänzen), dann «Designs», dann «Neues Dokument».

---

## Nicht gelesen / unsicher

- Definitionen der 104 Word-Tabellenvorlagen (nur Namen); Wirkung von «Gitternetztabelle 4 Akzent 3» nur aus dem Designsystem-Text (Rahmen B87F62), nicht aus `styles.xml`.
- `glossary/document.xml` von D2 (die «44 AutoText-Einträge») nicht ausgewertet.
- `settings.xml`, `fontTable.xml`, `webextensions` beider Word-Dateien nicht gelesen; Einbettung von Schriften ungeprüft.
- Zuordnung der Bilder in D2 (`image1`/`image4` zu Gehirn bzw. Grafik 11) nur über `rId`; Inhalt der PNG nicht angesehen. D1 `image4.png` als «Welle» nach Objektname, Bild nicht angesehen.
- D3: Textstile in den Layouts (`slideLayoutN.xml`, Überschreibungen von Grösse/Farbe) nicht ausgewertet, nur Lage und Formen; Notiz-/Handzettel-Master nicht gelesen; Animationen, Übergänge und Tabellenformate der 9 Tabellen nicht gelesen; Gruppierung der 77 Folien nach Gestaltungsmustern nur über Formnamen und Stichproben (Folien 1, 2, 3, 13, 22, 24, 26, 28, 32, 41, 63, 65, 75).
- Rolle→Themenfarbe für die 6 Designfarben ist ein Vorschlag, nicht von David bestätigt.
- Lernwerkzeug: Seitenminiatur-Renderer, `62-formen.js` (Master-Elemente), `42-export-pptx.js` Schrift-Konstante `SCHRIFT`, `00-werte.css` Kastenfarben-Werte und `94-master.css` ausser den Zeilen 54–62 nicht gelesen. Ob `59-lernpfad.js` die Basix-CSS-Klassen auch in `doc.vorlagen` abbildet, nicht geprüft.
- Century Gothic (Monotype): Lizenz zum Einbetten/Mitliefern nicht geklärt; `COPYRIGHT.txt` nennt nur das Copyright.
