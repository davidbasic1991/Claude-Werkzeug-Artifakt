# A3: Grafik- und Export-Wirklichkeit, Hin- und Rückweg

Subagent Sonnet-A3, Stand 28.11.2026. Kein Browser, keine Änderung im Projektordner. Skripte und Messdateien: `/tmp/claude-0/-home-user-lernwerkzeug/74c18dec-35a4-5bf2-8824-b291d4dd57ff/scratchpad/analyse-a/a3/`.
Zeichen: **gemessen** = selbst per node-Lauf gesehen. **gelesen** = im Code gesehen (Datei:Zeile). **vermutet** = Schluss ohne Beleg. Zeilennummern sind `src/js/…` im aktuellen Stand.

## 0. Wie gemessen wurde und wo die Messung endet

- Word-Export: `LW.docxExport.erzeuge` läuft in node vollständig (Muster aus `material-bau/werkzeug/test-word-runde14.js`, mit eigenem Mini-HTML-Parser für `template.innerHTML`). Ergebnis ist eine echte `.docx`, die ich aufgemacht habe (`probe.docx`, `probe2.docx`). [gemessen]
- PowerPoint-Export: `LW.pptx.erzeuge` läuft in node (Muster `test-pptx-titelfolie-stil.js`), echte `.pptx` (`probe.pptx`). [gemessen]
- Word-Rückweg: nur Teilmessung. `mammoth` läuft in node (Schritt «Datei zu HTML», gemessen). `dokumentPlan` (Textfelder, Abschnitte) läuft mit dem XML-Ersatz aus dem Test (gemessen). NICHT messbar in node: `blockBauen`, Seitenverteilung, Bildablage (brauchen echtes DOM, `template`, Canvas). Dieser Teil ist **gelesen**.
- PowerPoint-Rückweg: `pptxtojson.parse` läuft in node auf meiner `.pptx` (gemessen); die Umrechnung in Rahmen (`bauen`, 46-import-pptx.js:268–400) ist **gelesen**.
- PDF: `setzeFelder` (Formularfelder) und `heftReihenfolge` laufen in node mit echtem pdf-lib (gemessen). Das ganze PDF-Zeichnen braucht den Browser (misst das DOM): **gelesen**.
- Vorhandene Tests heute alle grün (gemessen): export_test 72, test-export-formate 78, test-word-import 65, test-pdf-doppelseiten 9, test-import-pptx-gruppen 51, test-word-runde14 43, test-pptx-titelfolie-stil 41.
- Grenze: Wie Word, PowerPoint und Acrobat die Dateien tatsächlich zeigen, ist nicht geprüft. Bildgrössen und Canvas-Verhalten sind nicht gemessen.

---

## 1. Befunde

### B1 Grosse Bilder beim Einfügen [TRÄGT, mit LÜCKEN] (gelesen)

**Ist.** `M.ausBlob` (08-medien.js:33–57): PNG und JPEG bis 2400 px an der langen Seite bleiben **unverändert** (Z. 43, `direkt`). Grösser: Canvas auf 2400 px, JPEG mit Qualität 0.88 (Z. 53), PNG bleibt PNG. Alles andere (GIF, WebP, SVG) wird zu PNG gerastert (Z. 45–53). Obergrenze Eingabe 25 MB (08-medien.js:147, 60-bilder.js:149). Zuschneiden/Drehen rechnet neu mit JPEG 0.92 (60-bilder.js:164). Zielgrösse nach Verwendung (Seitenbreite 165 mm ≈ 1950 px bei 300 dpi) gibt es nicht.

**Ablage.** Bilder liegen **nicht** im Dokument. Der Block trägt nur `medienId` (06-modell.js:275); die Daten stehen getrennt als Eintrag `m-<mid>` in Teilen (04-ablage.js:473–520, Teile ≤ 150 000 Zeichen, Eintrag ≤ 190 000 Byte `MAX_BYTES`, 04-ablage.js:5, 72). Das Dokument selbst bleibt also klein. Videos bis 20 MB in der Datei-Ablage, Audio bis 4 MB in der Datenbank (04-ablage.js:482).

**Ein 20-MB-Scan.** Typisch 4000+ px: wird auf 2400 px verkleinert, JPEG ca. 1–3 MB [vermutet, nicht gemessen: Canvas]. Aber: ein PNG oder JPEG, dessen lange Seite schon ≤ 2400 px ist, bleibt in voller Dateigrösse (z. B. 1700 × 2400 PNG-Scan mehrere MB).

**Ursache → Folgefehler.**
1. Keine Zielgrösse nach Verwendung → grosse Dateien in Word/PPTX (B2) und in der Ablage.
2. `fertig()` (08-medien.js:17–20) legt zu `b64` noch eine zweite Zeichenkette `dataUrl` an, `cache[mid]` (Z. 71) wird nie geleert → je Bild ca. 2 × 1.33 × Dateigrösse im Speicher bis zum Neuladen [gelesen, Rechnung vermutet].
3. `M.alleVon` (Z. 105) holt alle Medien als Base64 in **eine** Zeichenkette (Projektdatei, Kopien). Bei 467 Bildern (LS-1.05-Dossier, STAND:366) gross.
4. Ablageart «browser» = `localStorage` (04-ablage.js:29–35), Grenze des Browsers rund 5 MB: grosse Bilder werfen «Browser-Speicher voll».
5. SVG: `img.naturalWidth || 300` (Z. 42): SVG ohne Breite/Höhe wird 300 × 150 gross gerastert → unscharf, danach nie wieder Vektor [gelesen, Browserverhalten vermutet].
6. GIF-Animation geht verloren (wird ein Standbild).
7. JPEG ≤ 2400 px bleibt mit EXIF-Drehung. Im Browser richtig, aber pdf-lib/Word ignorieren die Drehung evtl. [vermutet].

**Randfälle.** CMYK-JPEG (Browser zeigt falsch oder gar nicht); Bild mit Transparenz als JPEG (weisser Grund Z. 51); 25-MB-Grenze gilt vor der Verkleinerung, ein 30-MB-TIFF wird abgelehnt (TIFF/EMF sowieso, Z. 31).

**Gegenprobe (im Browser).** 20-MB-JPEG 6000×8000, 20-MB-PNG 2000×2800, SVG ohne Grösse einfügen, danach `LW.medien.hole(mid)`: `m.b64.length`, `bpx`, Dateigrösse im Export.

**Lösung.** Ziel nach Gebrauch (z. B. längste Seite 2000 px; Foto-PNG ohne Alpha zu JPEG), `dataUrl` nur bei Bedarf bilden, `cache` begrenzen, SVG als Vektor-Medium behalten (siehe B3). Aufwand **S–M**. Risiko niedrig, aber alle Exportpfade (B2) und `bpx/hpx`-Annahmen (Seitenverhältnis `v`) müssen mitlaufen.

---

### B2 Bilder in den Exporten [TRÄGT, ungleich] (gelesen; Word/PPTX gemessen)

| Ziel | Verhalten | Beleg |
|---|---|---|
| PDF | verkleinert auf höchstens 300 dpi in Darstellungsgrösse, nur wenn > 1.15 × nötig; JPEG/PNG neu codiert mit 0.9, nur übernommen wenn kleiner | 40-export-pdf.js:820, 1067–1090 gelesen |
| Word | Originalbytes (≤ 2400 px) unverändert eingebettet, Grösse in mm gesetzt | 45-export-word.js:874–895 gelesen; gemessen: `word/media/image1.png` |
| PPTX | Originaldaten als Data-URL, unverändert | 42-export-pptx.js:834–840 gelesen |

**Folgefehler.** Word/PPTX-Dateien sind so gross wie die Summe der Ablage-Bilder; kein Hinweis an den Nutzer. **Gegenprobe:** Dokument mit 30 Fotos exportieren, Dateigrösse ansehen. **Lösung:** gleiche `bildSchaerfen`-Stufe auch für Word/PPTX (300 dpi). **S–M**, Risiko mittel (Canvas im Export, Speicher).

---

### B3 Vektoren: PDF ja, Word nein, PPTX teilweise [TRÄGT in PDF, LÜCKE in Word, TRÄGT-teils in PPTX]

**PDF** [gelesen]: Inline-SVG (Formen, Symbole, Schaubilder) und SVG-Medien werden als echte Vektorbefehle gezeichnet (`svgLies` 40:933, `svgZeichne` 40:1020, Bild 40:1610–1620). Was `svgLies` nicht kann (Verlauf, Marker, Filter, verschachteltes SVG), wird mit mindestens 600 dpi, höchstens 4096 px lange Seite gerastert (40:820, 1061–1066, `LW.objekte.svgZuPng`), mit Meldung «… als scharfes Bild (600 dpi), nicht als Vektor» (40:1728–1729). Text im SVG bleibt echter Text.

**Word** [gemessen]: Eine rote Form im Probedokument steht in der `.docx` als `<pic:pic>` (PNG), Name «Objekt» — **keine** Word-Form. Code: alle Objekte ausser Textrahmen laufen über `objektAlsBild` → `LW.objekte.alsPng(r, doc, { ppmm: 12 })` (45-export-word.js:1283), also **12 Pixel/mm ≈ 305 dpi**, Raster. Ein SVG-Medium als Bildblock wird **nicht** eingebettet, sondern durch den Platzhalter «[Bild fehlt: …]» ersetzt, Meldung «Bildtyp image/svg+xml wird nicht unterstützt» [gemessen mit `probe-svg.js`; Code 45-export-word.js:884–887]. Textrahmen dagegen sind echte `wps:txbx`-Textfelder mit Füllung/Kontur (gemessen).

**PowerPoint:** 21 Formen sind echte PowerPoint-Formen (FORMEN, 42-export-pptx.js:720–723; gemessen: Stern → `prst="star5"`, Füllung und Linie als Attribute). Linien nativ. Zeichnung, Diagramm, Schaubild, Formel usw. gehen als PNG («Objekt», gemessen 2 `pic`; 42:1191, ppmm 12). SVG-Medium: PptxGenJS 3.12 bettet `svgBlip` ein [gelesen im Bundle `neu/lib/pptxgen.bundle.js`], im Lauf nicht gemessen (braucht `Image`).

**Ursache.** Word-Export kennt nur docx-Läufe für Text, Bild, Textfeld; Formen und Vektoren sind nie als DrawingML (`wps:wsp` mit `a:prstGeom/a:custGeom`) gebaut worden. **Folgefehler.** Formen in Word nicht bearbeitbar, bei Zoom/Druck unscharf (305 dpi), Dateien grösser, Alt-Text nur am Bild. **Rückweg:** B6. **Randfälle:** Form mit Text und Spiegelung wird absichtlich als Bild gemalt (45:1268–1280); `custGeom` bräuchte `LW.formen.pfad` (SVG-Pfaddaten in mm, 62-formen.js:3) → EMU-Pfade.
**Gegenprobe:** Word-Datei öffnen, Form anklicken: Bild oder Form? Rote Form hineinzoomen 400 %.
**Lösung.** (a) Word: native `wps:wsp` mit `prstGeom` für die 21 Formen (Tabelle wie FORMEN in PPTX) und `custGeom` für Rest: **M**, Risiko mittel (docx 9.16 hat `WpsShapeRun`; Rückweg muss die Formen lesen, sonst gehen sie verloren, siehe B6). (b) SVG-Medium im Word als PNG-Raster ≥ 300 dpi statt Platzhalter: **S**, Risiko niedrig. (c) SVG-Medium beim Einfügen als Vektor behalten (B1): **M**.

---

### B4 PDF-Ausgabe [TRÄGT für Text, Lesezeichen, Felder; GIBT ES NICHT für Struktur-Tags und Druckvorstufe]

| Merkmal | Befund | Beleg |
|---|---|---|
| Text durchsuchbar | Jedes Wort wird als echter Text gesetzt, Zeilenumbrüche wie am Bildschirm; Schrift eingebettet (Inter als TrueType aus WOFF2 umgebaut, Subset, Z. 194) | 40:1–10, 194 gelesen. **gemessen:** pdf-lib + fontkit schreibt `ToUnicode` und `FontFile2` (Kontrolle mit TTF aus der Umgebung; das echte Inter-Umbauen im Browser nicht gemessen) |
| Emoji u. ä. | als kleines Bild, nicht durchsuchbar, gemeldet | 40:1–10 gelesen |
| Lesezeichen | Gliederung aus Überschriften, verschachtelt, `PageMode UseOutlines` | 40:1359–1385 gelesen |
| Links | URL und interne Sprünge als Flächen | 40:1285–1358 gelesen |
| Titel, Sprache | `setTitle` (Titelleiste), `setLanguage` (Standard de-CH), Creator | 40:1759–1764 gelesen |
| Formularfelder | 4 Arten: Text, mehrzeilig, Ankreuz, Auswahl (Radio) (09-feld.js:13). Pflicht, Vorgabewert, Tooltip (`TU`), Tab-Reihenfolge `Tabs S`, Schrift 11 pt eingebettet | 40:1393–1478 gelesen; **gemessen** (`probe-pdf-felder.js`, echtes `setzeFelder`): 2 Textfelder (eines mehrzeilig, Vorgabe «Hans» gelesen), 1 Checkbox mit Pflicht, 2 Radiogruppen; Gruppe g mit gewählter Option B → `getSelected() = "B"`, Optionen A, B, C |
| Fehlt bei Feldern | Dropdown, Datum, Unterschrift, Schaltfläche, JavaScript | `LW.FELDARTEN` hat nur 4 Arten (09-feld.js:13) |
| Broschüre | erst normales PDF, dann Seiten einbetten (`embedPages`), je 2 Seiten auf A4 quer, Heftreihenfolge, Seitenzahl auf Vielfaches von 4 mit Leerseiten (40:1793–1828). **gemessen** `heftReihenfolge(n)`: n=8 → [[7,0],[1,6],[5,2],[3,4]]; n=5 → 4 Blätter mit −1 als Leerseite | Links, Lesezeichen und Felder gehen verloren, **ohne Hinweis** (nur Doppelseiten meldet das, 40:1854–1867) |
| Doppelseiten | Seitenpaare nebeneinander in Originalgrösse, ohne Bundsteg (Entscheid David) | 40:1833–1870 gelesen; test-pdf-doppelseiten 9/9 gemessen (nur die Aufteilung, nicht das PDF) |
| Tagged PDF / Barrierefreiheit | **Keine Struktur-Tags**: `grep StructTreeRoot|MarkInfo|Tagged` in src/js findet nur 43-pdfwerkstatt-kern.js (Entfernen fremder Tags). 38-barrierefrei.js:85 sagt es selbst: «Es hat keine.» | gemessen (grep) und gelesen |
| Druckmarken, Beschnitt, Schnittmarken, TrimBox/BleedBox, CMYK, PDF/X, PDF/A | **gibt es nicht** (grep in allen `src/js` ohne Treffer ausser unbeteiligten Wörtern «beschnitten» in Bild- und Clipfunktionen) | gemessen (grep) |

**Ursache Tags.** Das PDF entsteht aus dem Messen des DOM und aus `drawText`; pdf-lib kennt keine Struktur-API, sie müsste von Hand in den Katalog (`StructTreeRoot`, `MarkInfo`, `/MCID` im Inhaltsstrom, Rollenabbildung). **Folgefehler.** Vorleseprogramme lesen nur Text, Tabellen und Überschriften ohne Struktur; ein Schulbetrieb mit Barrierefreiheitsanspruch (PDF/UA) ist nicht erfüllt. Der Alt-Text der Bilder (38-barrierefrei.js) geht im PDF **nicht** hinein (kein `/Alt`). **Randfälle:** Lernpfad-Seiten mit Unterlage-Bild (59-lp-pdf.js) wären zusätzlich als Artefakt zu markieren. **Gegenprobe:** exportiertes PDF in Acrobat «Tags» ansehen oder `qpdf --show-object` auf `/StructTreeRoot`.
**Lösung Tags.** Minimal-Tags: `Document`, `H1–H3`, `P`, `L/LI`, `Table/TR/TD`, `Figure` mit `/Alt`, Text per Marked-Content: **L**, Risiko hoch (jedes Wort wird einzeln gesetzt, Zuordnung zu Absatz/Block nötig; die Messung kennt `d.bloecke`, 40:625). Teilziel «Alt-Text und Titel/Lang bei Bildern»: **M**.
**Lösung Druck.** TrimBox/BleedBox und Schnittmarken sind ein Zusatzrand beim Seitenbau: **M**, Risiko niedrig; CMYK/PDF-X: **L**, nicht sinnvoll mit pdf-lib.
**Lösung Broschüre.** Hinweis wie bei Doppelseiten und, wenn Felder da sind, Warnung: **S**.

---

### B5 Word- und PowerPoint-Hinweg und Rückweg im Vergleich

Legende Spalte «Rück»: ✓ kommt zurück, ~ teilweise, ✗ geht verloren. «Beleg»: gemessen (g) oder gelesen (l).

#### Word (Probedokument `probe.docx`, `probe2.docx`)

| Merkmal | Export (Hin) | Import (Rück) | Beleg |
|---|---|---|---|
| Überschriften u1/u2 | `Heading1`/`Heading2` | ✓ `h1`/`h2` (mammoth) | g Export und mammoth |
| Absatz fett/kursiv/hoch/Link | Läufe (`w:b`, `w:i`, `vertAlign`, `w:hyperlink`) | ✓ `strong/em/sup/a` | g (mammoth-HTML) |
| Textmarker (gelb usw.) | `w:highlight` im XML (gemessen) | ✗ mammoth gibt den Text ohne Marke aus («Text und Marker gelb.», `probe2.docx`); ob der Import das Highlight an anderer Stelle liest, ist nicht gemessen | g (mammoth), Import-Weg l offen |
| Direkte Schrift/Grösse/Farbe | Lauf-Eigenschaften | ✗ «Immer verloren: Schriftart, Schriftgrösse, Farben, Ausrichtung, Tabellenrahmen» | l 44-import-word.js:1234 |
| Eigene Vorlagen, Zeichenvorlagen | echte Word-Stile (`styles.xml`) | ~ nur benutzte Stile plus `basedOn`-Kette werden Vorlagen | l, test-word-import 65 Prüfungen (g, nur Zuordnung) |
| Aufzählung, 2 Ebenen | `numbering.xml`, 2 Ebenen | ✓ `ul > li > ul` | g |
| Nummerierung | `decimal`, zusammenhängend (numId 3 für beide Einträge) | ✓ `ol` | g (nach meinem Fehler mit `art:'zahl'`: richtig ist `'nummer'`) |
| Tabelle mit Kopfzeile | `w:tbl`, `w:tblHeader`, Randfarben, Zellabstand | ✓ `thead/th`; Kopf = erste Zeile | g (mammoth) |
| Tabelle: Breiten, Rahmenfarbe, Füllung | ja (`tcW`, `shd`) | ✗ (Import setzt nur Struktur) | g Export, l Import |
| Bild im Text, Alt-Text, Beschriftung | `ImageRun`, `descr`, Caption mit SEQ-Feld | ✓ Bild + Alt; Beschriftung ~ (Nummer des SEQ-Felds: mammoth meldet `fldSimple` unbekannt, Text «Abbildung : Probe» ohne Nummer; Import baut selbst `Abbildung N` zurück) | g (mammoth) |
| Freies Bild, Form, Zeichnung | verankertes PNG («Objekt», `wp:anchor`, Seite-bezogen) | ✗ **Lage weg**: mammoth setzt die Bilder **in den ersten Absatz** (gemessen im `h1`), `dokumentPlan` liest nur Textfelder (`wps:txbx`, 44:496–509) → Bildblock im Fluss, keine Form | g |
| Textrahmen frei | `wps:txbx` mit Füllung/Kontur, Lage in EMU | ✓ Rahmen: **gemessen** `dokumentPlan` → x 100, y 120, b 50.0, h 20.1, Füllung `#FFE699` | g |
| Verkettete Textrahmen | `linkedTxbx` (Ketten, mit Rückfall auf Einzelfelder) | ~ `lk` wird gelesen (44:497–498), im Browser ungeprüft | l |
| Abschnitt quer, Ränder | `sectPr` mit `landscape` 16838×11906, Ränder 567, `nextPage`, `pgNumType start=1` (für 2 Abschnitte; Abschnittsliste von mir als Ersatz gesetzt, weil `LW.abschnitte` ohne Fluss-Messung nicht in node läuft) | ✓ **gemessen** `dokumentPlan`: Abschnitt 2 `quer: true`, Ränder 10/10/10/10, b 297 h 210 | g |
| Kopf-/Fusszeile (mit Seitenfeld) | `header1.xml`, `footer1.xml`, Felder | ✓ `kopfzeile/fusszeile` (44:553–570, 688) | g Export, l Import |
| Fussnoten | `footnotes.xml` | ✓ echte Fussnoten (44:~770) | l (im node nicht messbar: braucht DOM) |
| Inhaltsverzeichnis | echtes TOC-Feld mit Vorbelegung | ✓ als Verzeichnisblock (44:`tocFeld`) | l |
| Formularfeld «Ankreuz» | echtes `w14:checkbox` (`w:sdt`) | ✗ mammoth: `<input type=checkbox>`; Import zählt `w:sdt/ffData` und meldet «nur der Text ist übernommen» (44:1219) | g, l |
| Formularfeld Text und **Auswahl (Radio)** | **nur Linie** (Tab mit Unterstrich) und Beschriftung, **kein** Radio, kein Eingabefeld | ✗ | g (`probe2`: «Option A ▭▭▭») |
| Kommentare, Änderungen | Kommentare ja (ctx.kom), Änderungsmodus nein | ~ gezählt und gemeldet (44:553) | l |
| Seitenwechsel | Hauptfluss läuft durch, Umbruch durch Word | – (Seiten werden beim Import gemessen) | g Meldung im Export |
| Schutz | `readOnly`/`forms` | ✗ | l |

#### PowerPoint (`probe.pptx`)

| Merkmal | Export | Import | Beleg |
|---|---|---|---|
| Titelfolie/Layouts, Platzhalter | `ctrTitle`, `subTitle`, Layouttypen | ✓ `title/ctrTitle/body/subTitle` erkannt (46:306–318) | g (pptxtojson), l |
| Text mit fett, Link | Läufe `b="1"`, `hlinkClick` | ✓ (`<span>`, `<a href>` in pptxtojson-HTML) | g |
| Aufzählung 2 Ebenen, Nummern | `buChar`, `lvl` | ✓ `<ul><li data-pptx-level>`, `<ol>` | g |
| Tabelle | `a:tbl` | ✓, aber `kopfzeilen: 1` **fest** gesetzt (46:357) | g, l |
| Bild, Alt-Text | `pic` mit `descr` | ✓ (Zuschnitt ✗, wird gemeldet 46:333) | g, l |
| Form mit Text (Stern rot) | echte Form `star5`, Füllung rot | ~ kommt als **Textrahmen** («Stern»), Form-Art weg; Füllung ✓ über `stilAus` (46:82) | g (type `shape`, `shapType star5`, `fill #FF0000`), l |
| Form **ohne** Text | echte Form | ✗ **verworfen**, nur Meldung «N Formen ohne Text» (46:311, 374) | l |
| Zeichnung, Diagramm, Schaubild, Formel | PNG (2 Bilder gemessen) | ✓ als Bild | g |
| Freier Textrahmen, Lage | ✓ | ✓ mm-genau (`mm()`) | g, l |
| Sprechernotizen | `notesSlide` (gemessen: «Sprechernotiz Folie 2») | ✓ (`textVonNotiz`, 46:292) | g |
| Übergänge, Animationen | werden geschrieben (`uebergangXml` 42-export-pptx.js:1529, `<p:timing>` 1514) | ✗ gemeldet (46:377–378) | l |
| Master, Design, Fusszeile/Folienzahl | eigener Master | ✗ «Die Folien verwenden die Formatvorlagen des Lernwerkzeugs» (46:398) | l |
| Gruppen, Drehung | Gruppen ✓ (`grpSp`) | ✓ (test-import-pptx-gruppen 51 grün) | g |

**Auswertung.** Rückweg über Text, Listen, Tabellen, Textrahmen, Abschnitte, Kopf/Fuss, Notizen trägt. Verluste, die ich als eigene Befunde führe: freie Objekte in Word (B3), Formen in PPTX ohne Text, Formularfelder (B6), direkte Formatierung in Word (bewusst, gemeldet).

---

### B6 Verlustkette «Form» und «Formularfeld» [LÜCKE, [WIDERSPRUCH] zu STAND]

1. Form → Word → zurück: Form wird PNG → kommt als Bildblock in den ersten Absatz zurück (B5). Das Dokument ist danach **kein** Hin- und-Rück-fähiger Stand.
2. Form → PPTX → zurück: ohne Text verworfen, mit Text Textrahmen.
3. Radiogruppe → Word: nur Linie (gemessen). → PDF: echte Gruppe, gewählte Option kommt mit `mitWerten` (gemessen). → Rückweg PDF existiert nicht (PDF-Werkstatt 43 liest Felder fremder PDFs, kein Import ins Dokument).
4. [WIDERSPRUCH] `STAND.md:500` sagt: «ausgefüllte Auswahlknöpfe (Radio) … kommen nicht ins PDF». `STAND.md:129` meldet M-02 (Welle 0) erledigt, der Code liest `angekreuzt` (40:1430, 97-schutz.js:267–318). **gemessen:** `setzeFelder` schreibt Gruppe g mit Auswahl B korrekt. Der Satz in `STAND.md:500` ist veraltet (das Datum der Leitung-Zeile ist früher als die Welle 0). Der ganze Weg «im Werkzeug ankreuzen → PDF» ist **nicht** von mir im Browser geprüft. E10 laut `STAND.md:386` ist «Feldwerte leer» und wurde mit 343e7b8 «neu» gebaut (STAND:495).
**Lösung.** STAND.md-Zeile 500 streichen/aktualisieren (S, kein Risiko); Radio in Word als echtes Legacy-/Sdt-Dropdown oder zumindest ☐/◉ mit Beschriftung: **S–M**; Formen in PPTX-Rückweg als Form behalten: **M** (`46:311` ändern, `rahmen.typ='form'` aus `shapType` ableiten).

---

### B7 Rückweg-Messgrenze [LÜCKE in der Prüfung]

Es gibt keinen automatischen vollen Word-/PPTX-Rundlauf. Die Tests enden an `dokumentPlan`, `_sammle`, `_gruppeVergeben`, `stileZuordnen` (Kopfzeilen der Tests: «NICHT geprüft: mammoth, blockBauen, die ganze Rundreise»). Mein Lauf schliesst die Lücke bis zur HTML-/Plan-Stufe, nicht bis zum Dokument.
**Lösung.** Ein Browser-Rundlaufskript (Dokument → docx/pptx → Import → Vergleich der Blöcke je Art): **M**, Risiko niedrig; oder jsdom (keine Installation erlaubt, Rückfrage nötig).

---

### B8 InDesign / IDML [GIBT ES NICHT]

**Ist.** In `src/js` gibt es keinen IDML-Code. `grep -rli idml src/js` findet nichts; die Treffer «InDesign» in `src/js` sind Vergleichswörter in Kommentaren (11b-bogen.js:46, 13d-ketten.js:2 u. a.). Es gibt nur Recherche: `aenderungen/hybrid-grundlagen/teilberichte/11-idml-ersatz.md`, `03-indesign.md`, Entscheid E8/E10 in `aenderungen/hybrid-bauplan/e-austausch.md:371`: «später, nur Export, nie Import; jetzt nicht» (BAUPLAN.md:138, 165). InDesign-Weg heute: **PDF** und **Word-Datei** (InDesign platziert .docx mit Formatvorlagen).

**Was ein IDML-Export brauchte** (Aufbau aus Teilbericht 11, dort «aus Beispieldateien und fremdem Importer», Adobe-Spezifikation nicht erhältlich):
- Paket: ZIP mit `mimetype` (zuerst, unkomprimiert), `META-INF/container.xml`, `designmap.xml` (Layer, Master, Spreads, Stories, Styles), `MasterSpreads/`, `Spreads/Spread_x.xml`, `Stories/Story_x.xml`, `Resources/Styles.xml`, `Graphic.xml` (Farben/Swatches), `Fonts.xml`, `Preferences.xml`.
- **Stories:** Absatz → `ParagraphStyleRange`/`CharacterStyleRange`/`Content`/`Br`; unser Modell hat `doc.stories` (06b-story.js, gelesen), Läufe sind HTML (fett, kursiv, Link, Marker): Umrechnung HTML → Bereiche nötig. Fussnoten, Tabellen (`Table/Row/Cell`), Listen (Bullets/Numbering als Absatzformat-Eigenschaft), Zeichenformate.
- **Spreads:** Seiten und Doppelseiten (11b-bogen.js `LW.boegen`), `Page`, `AppliedMaster`, `ItemTransform` (6 Zahlen), `TextFrame` mit `ParentStory`, `PreviousTextFrame`/`NextTextFrame` (Ketten aus 13d-ketten.js; **keine** echte Kettendatei als Muster gefunden, Teilbericht 11, [vermutet]), Gruppen, Ebenen (`Layer`).
- **Formen:** `Rectangle/Oval/Polygon/GraphicLine` mit `PathPointArray` (Bezier). Hier hilft `LW.formen.pfad` (SVG-Pfaddaten in mm), Umrechnung in Punkte nötig.
- **Bilder:** `Rectangle` + `Image` mit Link oder eingebetteten Daten; die Bilder liegen als Base64 vor (B1).
- **Stile:** Absatz-, Zeichen-, Objekt-, Tabellenformate aus `doc.vorlagen`, `objektformate`; Farben nur RGB (CMYK gibt es nicht, B4).
- **Schriften:** `AppliedFont` per Namen; Inter müsste installiert sein, Century Gothic liegt nicht bei.
- **Grenze:** Prüfung nur in echtem InDesign (David hat es; `Adobe_InDesign_2027.sdef.xml` liegt in `uebergabe/`, der MCP-Server «indesign» war nicht verbunden).

**Aufwand.** Spike (1 Seite, 1 Story, 2 verkettete Rahmen, ein Absatzformat): **M**. Brauchbarer Export (Stories mit Stilen, Rahmen, Formen, Bilder, Tabellen, Master): **XL**, Risiko hoch (unbelegte Spezifikation, Fremdprüfung nur durch David). Billigere Alternativen mit Nutzen: (a) saubere Word-Datei für InDesign (heute da), (b) PDF mit Schnittmarken/Beschnitt (B4, **M**), (c) ICML (InCopy-Story) für reinen Text: **M** [vermutet, nicht geprüft].

---

### B9 Claude-Übergabe [TRÄGT als Hilfen im Dokument; GIBT ES NICHT als Gesprächs-Übergabe]

**Ist** (gelesen). `90-hilfe-adapter.js` ist «EINZIGE Stelle, die Claude fragt» (Z. 2) über die Laufzeitfähigkeit `LW.faehigkeit('sample')` (Z. 33; `window.claude.use`, 00-kern.js:605–620). Ablauf: `H.senden(def)` (90:131–185) zeigt den **ganzen Text** und die feste Anweisung in einem Dialog, erst «An Claude senden» schickt (Z. 135, 160–185). Antwort als JSON, streng geprüft (`A.grammatik.lies`, `A.synonyme.lies`, `A.uebersetzen.lies`, 91-hilfe-auftraege.js:41–150); «ß» wird zu «ss» (90:`zuSchweiz`). Grammatik: Liste mit **Übernehmen** und **Verwerfen** je Vorschlag, Übernehmen läuft über `LW.aendern` (ein Rückgängig-Schritt) (92-hilfe.js:100–135). Synonyme und Übersetzen ebenso (92:231–330). Grenze 12 000 Zeichen (90:`MAX_ZEICHEN`). Im Modus «Lernende» gesperrt. Ohne `window.claude` (lokal, Browser ohne Artifact) ist `quelle = null`, Knöpfe mit Grund gesperrt (90:48–53).

**Status.** [TRÄGT]: echter Aufruf, kein Mockup im Code (kein gespielter Rückgabewert); `ECHT_MELDEN = true` weil David die Probe im Artifact abgenommen hat (92:7). [GIBT ES NICHT]: Kontext-Export an ein laufendes Claude-**Gespräch** (z. B. «Dokument als Text/JSON in Claude öffnen», «Vorschläge zurück zu Blöcken»). Nur drei Hilfen (Grammatik, Synonyme, Übersetzen), alle Absatz-/Wortebene; kein «ganzes Dokument überarbeiten», keine Tabellen-/Bild-/Formatänderung durch Claude. Lokal nicht testbar [ungeprüft: Live im Artifact].
**Folgefehler.** Nutzer, die mit Claude über das ganze Dossier sprechen wollen, müssen Text kopieren; Antworten kommen nicht strukturiert zurück. **Randfälle:** Absatz mit Marken beim Übersetzen: bei geänderten Marken wird auf reinen Text zurückgefallen (`ohneFormat`, 91:~139). **Gegenprobe:** im Artifact eine Grammatik-Anfrage senden; im Netz-Tab prüfen, dass nur der gezeigte Text hinausgeht.
**Lösung (falls gewünscht).** «Kontext-Export»: Block-/Rahmen-IDs plus Text als JSON in die Zwischenablage oder als `sample`-Anfrage mit Rückgabe «Änderungen als [{blockId, html}]» und derselben Vorschau/Übernehmen-Maske wie Grammatik: **M**, Risiko mittel (Datenschutz-Dialog, Kontingent, Prüfung gegen Material/Marken, Story-Modell `LW.rahmenBloecke`).

---

## 2. Gesamtbild (für die Leitung)

1. Hinweg ist solide für Text, Listen, Tabellen, Bilder, Textrahmen, Abschnitte, Kopf/Fuss; Rückweg trägt das ebenfalls (gemessen bis zur Plan-Stufe).
2. Grafik ist die Schwachstelle: SVG wird beim Einfügen gerastert (B1), in Word ist jede Form ein Bild (B3), SVG-Medium wird in Word zum Platzhalter, in PPTX sind nur 21 Formen echt.
3. PDF ist stark (Text, Felder, Lesezeichen, Vektor) aber ohne Struktur-Tags und Druckvorstufe; Broschüre verliert Links und Felder ohne Warnung.
4. IDML gibt es nicht; Claude-Übergabe gibt es als drei Hilfen, nicht als Gesprächs-Übergabe.
5. Prüflücke: kein automatischer Rundlauf bis ins Dokument (B7); `STAND.md:500` widerspricht dem Code (B6).

## 3. Reihenfolge der Lösungen (Vorschlag, noch kein Auftrag)

1. STAND.md-Zeile 500 bereinigen (S). 2. Hinweis in Broschüre (S). 3. SVG-Medium in Word als Raster statt Platzhalter (S). 4. Bildziel nach Gebrauch und Cache (S–M). 5. Word-/PPTX-Bilder auf 300 dpi (S–M). 6. Native Formen in Word + Rückweg (M). 7. PDF-Tags Minimalstufe (L). 8. Druckvorstufe TrimBox/Schnittmarken (M). 9. IDML-Spike (M), Vollausbau (XL) nur auf Entscheid von David.
