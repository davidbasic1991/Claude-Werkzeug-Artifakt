# Bestandsaufnahme PDF-Export (src/js/40-export-pdf.js, 1358 Zeilen) und Haken Lernpfad (src/js/59-lp-pdf.js, 228 Zeilen)

Stand: nur gelesen, nichts gemessen, nichts ausgeführt, kein Browser. «gelesen» = Datei:Zeile im Code. «vermutet» = Schluss aus dem Code, nicht erprobt.
Wichtig vorab: Es gibt zwei Wege. (A) Normaler Weg: das DOM der Seite wird gemessen und als echte PDF-Objekte gesetzt. (B) Lernpfad-Weg (nur Dokumente mit doc.lernpfad und seite.lp, 59-lp-pdf.js:105): zusätzlich wird je Seite eine Bild-«Unterlage» gerechnet; Text, Links, Lesezeichen bleiben echt. Viele «fehlt»-Punkte von A sind in B nur als Pixel da.

## 1. Was heute ins PDF kommt

| Punkt | Stand | Beleg |
|---|---|---|
| Text, Schriften | vorhanden. Jedes Wort einzeln gesetzt (Position aus DOM-Range), echter, auswählbarer Text. Inter (aus woff2 zu TTF umgerechnet, Teilmenge), Century Gothic, TeX Gyre Adventor, Source Serif 4, Zilla Slab, Atkinson, Poppins, Barlow Condensed, IBM Plex Mono eingebettet; Arial/Verdana/Georgia/Times/Courier Standardschriften nicht eingebettet. Questrial (Lernpfad) eingebettet. Kursiv ohne Datei künstlich geneigt, fett bei Questrial künstlich | 40:22-134 (woff2), 40:186-207, 40:293-310, 40:764-797, 59-lp-pdf:35-71 |
| Silbentrennung | vorhanden, nur wenn doc.silbentrennung === true und LW.sprache.trenne da; weiche Trenner nur Fliesstext/Tabellen/Fussnoten, nicht in Objekten/Feldern/Kopf-Fuss | 40:394-414, 40:540-541 |
| Versalien, Kapitälchen, Laufweite, Unter-/Durchstreichen | vorhanden | 40:327-344, 40:353-364, 40:794-796 |
| Zeichen ohne Glyphe (Emoji) | teilweise: als kleines Bild, nicht suchbar | 40:267-282, 40:699-702 |
| Bilder (Block «Bild») | teilweise: JPEG/PNG roh eingebettet (embedJpg/embedPng), keine Neuberechnung, keine Verkleinerung; Platzierung nur «contain» (zentriert, Seitenverhältnis), kein Zuschnitt/cover/Rundung; fehlendes Bild = gestrichelter Platzhalter | 40:616-619, 40:744-757, 40:1072-1085 |
| Freie Objekte (Form, freies Bild, Zeichnung, Medium) | teilweise: als Bild des ganzen Rahmens (alsPng, 12 Pixel/mm = rund 305 dpi, PNG), Vektor geht verloren; Text im Objekt steckt im Bild; Drehung per Matrix | 40:799-802, 40:1010-1022, 40:1087-1102, 13-objekte:51-66 |
| Inline-SVG (Symbole) in normalen Seiten | fehlt: kein Code für svg-Elemente im Export (grep «svg» in 40: nur Kommentar Z. 994); Symbole erscheinen nicht; SVG-<text> würde vom Wort-Läufer als Text erfasst (vermutet) | 40:626-652, 40:674-707 |
| Inline-SVG im Lernpfad-Weg | teilweise: als Pixel in der Unterlage (192 dpi), Farbe über currentColor festgehalten; nicht als Vektor | 59-lp-pdf:134-135, 18, 183-205 |
| Hintergrundfarben | vorhanden (Volltonfläche je Element, Deckkraft aus rgba-Alpha); Seitenfarbe nur wenn nicht weiss | 40:613-614, 40:626-634, 40:733-735 |
| Verläufe, background-image | fehlt in A (nur backgroundColor gelesen); in B als Pixel | 40:631; 59-lp-pdf:3-5 |
| Rahmenlinien | teilweise: je Seite ein gefülltes Rechteck, solid/dotted/dashed; dotted/dashed als Strichlinie; kein double/groove; Ecken überlappen halb | 40:636-643, 40:736-742 |
| Eckenradien | fehlt in A (Flächen immer eckig, kein border-radius gelesen); in B als Pixel | 40:733-735 |
| Schatten | fehlt in A; in B als Pixel (box-shadow bleibt in der Unterlage) | 59-lp-pdf:165-169 |
| Deckkraft | teilweise: nur Alpha der Farbe (Fläche/Linie/Text-Farbe); CSS opacity eines Elements wird nicht gelesen | 40:289, 40:734 |
| Drehung | teilweise: nur Rahmen-Drehung (r.drehung) um die Mitte, ins PDF-Matrix; CSS-Transforms im Inhalt nicht; vertikaler Text (Register) nur als Pixel in B | 40:586-588, 40:723-727, 59-lp-pdf:137-141 |
| ::before / ::after | teilweise: fest verdrahtet nur für Listenzeichen/Nummern (data-liste), Überschriftsnummern, Fussnoten-Trennlinie, Kasten-Nummern; allgemein fehlt; in B als Farbe-Fix, Inhalt im Bild | 40:545-566, 40:644-651, 40:421-441, 59-lp-pdf:127-133 |
| Links | vorhanden: URI (nur http/https/mailto), Sprung auf Block/Seite, Objektlinks; Rect mit Drehung | 40:659-672, 40:833-904 |
| Lesezeichen | vorhanden (alle Überschriften, verschachtelt, Ziel XYZ) | 40:906-932 |
| Metadaten | vorhanden: Titel, Sprache (de-CH), Creator | 40:1170-1175 |
| Kommentare, Sprachaufnahmen, Animationen | fehlen bewusst, mit Hinweis | 40:1140-1141 |
| Broschüre | vorhanden (Heftsatz) | 40:1208-1234 |

### Formularfelder (Befehl «export.pdf-formular», 40:1297-1300)
- Echte AcroForm-Felder: vorhanden, für Blocktyp `feld`: Text (createTextField), mehrzeilig (enableMultiline), Checkbox (createCheckBox). 40:944-974.
- Name: aus block.name, bereinigt und eindeutig gemacht (40:946-950). Tooltip /TU aus Beschriftung (40:970-971). «Pflicht» setzt Required (40:969).
- Wert: fehlt (kein Vorbelegen; b.wert nur in 97-schutz.js benutzt, nicht im Export). Schriftgrösse fest 11 pt, Farbe dunkel, eingebettete Inter ganz (nicht Teilmenge), /DR und /DA gesetzt, Aussehen via updateFieldAppearances (40:976-990, 40:1155-1160). «Standard-Aussehen des Formulars» (Z. 976) = diese DA/DR-Vorgabe.
- Aussehen des Feldes: borderWidth 0, keine Hintergrund-/Randfarbe (40:958). Das sichtbare Kästchen/der Strich kommt aus der gemessenen Fläche (Rahmenlinie) darunter. Bei Checkbox keine eigene Haken-Darstellung konfiguriert (pdf-lib-Standard, vermutet).
- Lage: aus `.lw-feld[data-block] .lw-feld-flaeche` (40:621-624). Keine Radio-Gruppen, keine Auswahllisten, keine Tab-Reihenfolge, keine Schutz-/Schreibschutz-Option, kein Feld-JavaScript (grep ohne Treffer).
- Beide Wege: Wer das PDF ohne `opt.formular` erzeugt, bekommt keine Felder (40:1155).

## 2. Felder im Editor

- Modell: Block `{ id, typ:'feld', art:'text'|'mehrzeilig'|'ankreuz', name, beschriftung, zeilen (2..12), pflicht }`, 09-feld.js:2-3, 09-feld.js:10-13. Darstellung `div.lw-feld > span.lw-feld-text + span.lw-feld-flaeche`, 09-feld.js:24-38. Nur als Block in Textrahmen (36-felder.js:21-26; Kommentar Z. 3-4: bewusst keine Felder in Tabellenzellen, keine Lücken im Satz, keine Auswahllisten).
- Bedienung: Band-Reiter «Felder» mit «Ausfüllfelder», Seriendruck, Fassung (14-band.js:247); Einfügen/Dialog in 36-felder.js (einfuegen ab Z. 34, dialogFeld ca. Z. 141). Namens-Vergabe LW.feldName 09-feld.js:15-23. Serie: 37-serie.js:188-189.
- Schreibt der Export sie als echte PDF-Felder? Ja, aber nur diese Block-Felder und nur im Befehl «Ausfüllbares PDF» (siehe oben).
- Lernpfad-Dossier: ANDERES Modell. Die Lernpfad-Blöcke (Typ `lp`, 59-lp-export.js:473) zeichnen Felder als `<textarea class="tf" data-feld="feld_<block>_<id>">`, `<input type=checkbox class="cb">` und Radio `<input type=radio name=gruppe>` (59-lp-zeichner.js:213-231, 529-541; Felder je Block in `b.felder` mit typ text/auswahl/…). Der PDF-Export sammelt nur `.lw-feld`, nicht diese Elemente (40:621); `hatFelder` prüft nur typ 'feld' (40:245-250). Folge: ein Lernpfad-Dossier hat im PDF KEINE ausfüllbaren Felder; Kästchen/Textflächen sind nur Pixel der Unterlage (vermutet für das Aussehen, gelesen für das Fehlen der Felder). Der Befehl «Ausfüllbares PDF» wäre sogar abgeschaltet (formularAktiv, 40:1284-1287).
- Radio-Gruppen (Typ auswahl) haben im Editor-Modell Platz (`gruppe`), im Export keinen Weg.

## 3. Leistung und Speicher (Schätzung, nichts gemessen)

- Messen: alle Seiten nacheinander im selben versteckten Behälter, die Seiten bleiben bis zum Ende im DOM (40:1059-1061, aufraeumen erst danach). 115 Seiten voll im DOM = viel Speicher/Layout (vermutet). Je Seite getComputedStyle für alle Elemente mehrfach: in B zusätzlich in vorbereiten (59-lp-pdf:121-142) und in messeSeite (40:626-652, 654-707); bei vielen Hundert Elementen je Seite, Hunderten SVG, mehrere hundert Tausend Aufrufe insgesamt (vermutet: Sekunden bis Minute).
- Rastern: Ja, im Lernpfad-Weg wird JEDE Seite gerastert: SVG mit foreignObject, Canvas 2× (192 dpi) = rund 1588×2246 px, PNG, bei >300 kB JPEG q0.9 (59-lp-pdf:18, 183-205), 3 Seiten gleichzeitig (Z. 19, 221). Das Seiten-SVG trägt Schriften als base64 (Inter/Century ca. mehrere hundert kB, doppelt codiert) und alle passenden CSS-Regeln, je Seite neu in den String eingesetzt (Z. 175-181, 216; Schrift-CSS pro Schlüssel gecacht, aber der String je Seite neu gebaut) und über TextEncoder+btoa gewandelt (Z. 186). 176 Bilder und 271 SVG laufen dabei als Teil der Seite mit durch, Bilder werden NICHT einzeln eingebettet, sondern 1× pro Seite in die Unterlage gebacken.
- Schriften: je PDF einmal je Schnitt (fonts-Objekt je Dokument, 40:1067, 1113-1128); Inter-Umrechnung woff2→TTF je Sitzung gecacht (40:162-165); eingebettete Dateibytes je Sitzung (40:171-174). Nicht je Seite neu. Aber bei Formular zusätzlich die GANZE Inter (subset:false) (40:1157), Grössenfolge vermutet 0,3 bis 1 MB.
- Dateigrösse (vermutet): 115 Unterlagen als JPEG/PNG zu je 0,3 bis 1,5 MB = grob 35 bis 170 MB. Keine Wiederverwendung gleicher Bilder (Seiten mit gleichem Register/Hintergrund werden je Seite neu gerastert).
- Speichergrenzen: Canvas 3,6 MP × 4 Byte = rund 14 MB je Seite, 3 parallel; pdf-lib hält alle Bilder im Speicher; save() ohne Streaming; bytes→base64 in 32k-Stücken (59-lp-pdf:28-32). Sicher nicht begrenzt im Code; Grenze ist der Browser-Speicher (vermutet: bei 115 Seiten kritisch, besonders in Safari; Foreign-Object-Bild darf kein externes Bild/Schrift laden, darum alles inline, Z. 175-179).
- Normaler Weg (A): kein Rastern ausser Objekten und Emoji; Kosten = Messen; unkritisch (vermutet).
- Fortschritt: nur ein Toast/ui.fortschritt ohne Seitenzähler (40:1255). Kein Abbruch.

## 4. Lückenliste für das Ziel (Dossier mit Checkboxen, Textfeldern, Symbolen, Flächen als PDF, ausfüllbar)

Voraussetzung: das Dossier ist in «freie Objekte» zerlegt (Rahmen typ ≠ text → Weg «Objekt = Bild des Rahmens», 40:799-802). Dann gilt:

**A (ohne das geht das Ziel nicht)**
1. Formularfelder aus freien Objekten: Es gibt keinen Objekttyp «Feld». Export liest nur `.lw-feld` in Textrahmen (40:621-624). Einbau: neuer Rahmentyp (Text-/Checkbox-/Radiofeld mit Name, Wert, Pflicht, Grösse) in 13-objekte/62-formen oder eigenes Modul; in messeSeite die Lage aus `info.box` des Rahmens nehmen (statt `.lw-feld-flaeche`); setzeFelder (40:944) um Rahmen-Felder erweitern, `hatFelder` (40:245) mitziehen. Und für das Lernpfad-Dossier: `textarea.tf[data-feld]`, `input.cb[data-feld]`, `input[type=radio]` in messeSeite einsammeln (Name = data-feld, Gruppe = data-gruppe).
2. Radio-Gruppen (Auswahl): fehlt. Einbau: in setzeFelder `form.createRadioGroup`, Gruppierung nach data-gruppe.
3. Symbole (271 Inline-SVG) als Vektor: in A gar nicht, in B nur Pixel. Einbau: in messeSeite `svg`-Elemente samt Lage/Farbe erfassen und in zeichneSeite Pfade zeichnen (page.drawSvgPath; Pfade, Stroke, currentColor, viewBox-Umrechnung), oder als Objekt-Rahmen mit SVG-Pfaden (62-formen.js:530-545 hat `svgPfade`). Pixel bei 192 dpi sind für Druck grenzwertig.
4. Flächen mit Eckenradius, Rand, Schatten, Verlauf als Vektor: in A fehlt. Einbau: in messeSeite border-radius, box-shadow und linear-gradient lesen; in zeichneSeite `drawSvgPath`/Kurven (Rundrechteck), Verlauf als Shading-Pattern (pdf-lib: Low-Level), Schatten als weiches Bild oder weglassen (Entscheid David).
5. Sichtbares Aussehen der Felder: Checkbox/Textfeld haben keinen Rahmen und keine Haken-Darstellung (40:958). Einbau: in setzeFelder Rand/Hintergrund/Haken (`borderColor`, `backgroundColor`, `checkBox`-Stil) und `updateFieldAppearances`; sonst bleibt ein Haken beim Ausfüllen unsichtbar oder fremd.
6. Leistung bei 115 Seiten: Ohne Anpassung im Lernpfad-Weg 115 Seiten gerastert, gross und langsam (siehe 3). Ziel «freie Objekte» braucht die Unterlage nicht mehr, wenn 3. und 4. gelöst sind. Einbau: Unterlage (59-lp-pdf) nur für noch nicht vektorisierbare Reste; Messung der Dauer/Grösse mit Probelauf.

**B (nötig für gute Qualität)**
7. Bilder: Zuschnitt (object-fit: cover, Ausschnitt), Rundung, Auflösung begrenzen/umrechnen. Einbau: bildBlock (40:744) mit Clip (pushOperators `re W n` und Rundrechteck); optional Neuberechnung grosser JPEG über Canvas vor embedJpg (40:1079). Bilder in Objekten gehen heute als PNG des ganzen Rahmens (40:1012), also keine Wiederverwendung gleicher Bilder (Dateigrösse).
8. Daumenregister am Rand (gedrehter Text): als echter Text mit Rotation statt Pixel; heute nur Rahmendrehung (40:723-727) und in B Pixel (59-lp-pdf:137-141). Einbau: Drehmatrix auch für Wörter (setTextMatrix, 40:786) oder Rahmen typ Text mit `drehung` (existiert, 40:586).
9. Deckkraft ganzer Elemente (CSS opacity, Gruppen-Deckkraft): in zeichneSeite ExtGState (`page.pushOperators`/setGraphicsState).
10. Feldwerte vorbelegen, Tab-Reihenfolge, Lesezeichen/Lesereihenfolge für Felder: fehlt (kein setText/check; kein /Tabs /S). Einbau: setzeFelder (40:944) um `wert` und `page.node.set(Tabs, S)`.
11. Barrierefreiheit der Felder: /TU vorhanden (40:970-971); Tag-Struktur (PDF/UA) fehlt ganz.

**C (später / klein)**
12. Fortschrittsanzeige je Seite, Abbruchknopf, Speicher schonen (Seiten nach dem Messen aus dem DOM nehmen, Unterlage seitenweise einbetten und freigeben).
13. Rahmenstile double/groove/ridge, mehrfarbige Einzelränder mit Gehrung (40:636-643).
14. Emoji als Vektor/Schrift statt Bild (40:267-282).
15. Standardschriften als Helvetica/Times nicht eingebettet (40:293-294): nur wenn PDF/A oder Druckerei verlangt.
16. Javascript/Berechnungen/Format in Feldern; Unterschriftsfeld; Auswahlliste/Dropdown (im Editor ausgeschlossen, 36-felder.js:3-4).

Offen / nicht belegt: tatsächliche Dauer und Dateigrösse (nur Probelauf im Browser klärt es; hier verboten), wie die Viewer (Vorschau, Acrobat) Checkbox ohne Randdarstellung zeigen, ob `b.wert` für Vorbelegen im Editor überhaupt für Lernpfad-Felder gilt.
