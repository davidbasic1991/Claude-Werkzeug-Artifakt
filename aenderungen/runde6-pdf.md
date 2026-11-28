# Runde 6, PDF-Export für freies Gestalten (Stand: gebaut, ungeprüft im Browser)

Dateien: src/js/40-export-pdf.js, src/js/09-feld.js, src/js/36-felder.js, neu material-bau/werkzeug/test-pdf-frei.js. Nichts sonst angefasst.

## Änderungen (40-export-pdf.js)
- Z. 506-700 messeSeite: liest berechneten Stil (Füllung, Kontur, Eckenradius, opacity, object-fit/-position) aus dem DOM; Objekte: objektMasse (Z. 641), Inline-SVG als Modell, Seite wird nach dem Messen aus dem Behälter entfernt.
- Z. 780-1050 neuer Abschnitt «freies Gestalten»: eckenRadien, rundOps (Rundrechteck als Vektorpfad), passeEin/positionLesen (contain/cover/fill/none/scale-down, object-position), svgLies/svgZeichne (SVG als Vektor), svgAlsText/svgRasterGroesse (Raster-Ersatz, 600 dpi), bildSchaerfen (max. 300 dpi).
- Z. 1060-1200 zeichneSeite: rundFuellen/rundKontur (voll, gestrichelt, gepunktet), Deckkraft je Rahmen per ExtGState, bildPlatz mit Clip, objekt() (Füllung, Inhalt, Kontur), SVG-Elemente.
- Z. 1344 setzeFelder: Radiogruppen (art auswahl), Rand/Füllung aus dem Feldrahmen, Vorgabewerte, Tab-Reihenfolge.
- Z. 1448 baueDokument: Seite für Seite (messen, Ressourcen, zeichnen, Messdaten freigeben), Fortschritt je Seite.
- PDF.bytes (opt.felder 'auto', opt.fortschritt, opt.mitWerten), exportiere (Fortschritt «Seite n von N»), PDF.broschuere(doc, opt), Dialogtext, PDF.intern (für den Test).

## Entscheidungen
1. «Als PDF speichern» gibt Felder ausfüllbar aus, wenn das Dokument Felder hat (Aufruf mit felder:'auto'). Broschüre, Seriendruck (37-serie.js) und Handzettel (76) rufen PDF.bytes ohne 'auto' auf: dort bleibt alles flach wie bisher. Der Befehl «Ausfüllbares PDF» bleibt.
2. Vorbelegung nur aus block.vorgabe (Text; Ankreuz: true; Radio: gewaehlt:true). block.wert (im Werkzeug Ausgefülltes) kommt nur mit opt.mitWerten ins PDF, weil 97-schutz.js Lernenden zusichert, dass diese Werte in keinem Export stehen. Wenn David Vorbelegung aus wert will: opt.mitWerten:true in exportiere setzen und den Satz in 97-schutz.js ändern.
3. Radio: block.wert ist hier der Optionswert (wie im VERTRAG), Vorauswahl über gewaehlt:true. Radiogruppe im PDF = block.gruppe.
4. Bildlage: bei Blockbildern bleibt die Anzeige-Vorgabe object-fit:fill wie bisher «einpassen» (keine Änderung bestehender Dokumente); bei freien Bildrahmen gilt object-fit wie im Editor (strecken = fill).
5. Deckkraft: pro Rahmen als Grafikzustand auf jedes Teil (nicht als Gruppe): bei überlappenden Teilen im selben Rahmen kann es dunkler wirken als im Browser.
6. SVG: Vektor für path, rect (auch rx), circle, ellipse, line, polyline, polygon, g, transform, Füllung, Kontur, Strichmuster, currentColor, Deckkraft. Nicht Vektor (dann scharf gerastert, mind. 600 dpi, höchstens 4096 px an der langen Seite, im Bericht «SVG-Grafiken stehen als scharfes Bild»): Verläufe, Muster, Marker, Masken, Filter, use, image. fill-rule evenodd wird als nonzero gezeichnet (pdf-lib kann es nicht). Text in Inline-SVG bleibt echter Text (Wort-Läufer). Formrahmen: Vektor aus dem SVG im DOM, wenn kein Text darin ist, sonst wie bisher als Bild.
7. Nicht umgesetzt: overflow:hidden mit Radius schneidet Kinder in Textrahmen nicht ab; Schatten und Verläufe in Textrahmen weiter nicht (Lückenliste A4 nur Radius/Rand/Füllung verlangt).

## Leistung (vermutet, nicht gemessen)
115 Seiten: etwa 0,15 bis 0,4 s je Seite Messen und Zeichnen, also 20 bis 50 s; Speicher wächst nur mit den Bildern im PDF. Grösse grob 8 bis 15 MB (Text und Vektor 30 bis 80 kB je Seite, Bilder höchstens 300 dpi, Inter ganz eingebettet bei Feldern etwa 0,5 MB).

## Bedarf bei anderen Dateien (nicht von mir geändert)
- 97-schutz.js: Art «auswahl» wird dort als Textfeld behandelt (Zeile 291 ff.): sollte Radio-Kästchen zeigen und gewaehlt statt wert schreiben.
- 45-export-word.js (Z. 600, 703), 42-export-pptx.js (Z. 494): kennen «auswahl» nicht, behandeln sie als Textfeld.
- 60-kern.css: Regeln für [data-art="auswahl"] (jetzt inline in 09-feld.js gesetzt, dort ersetzbar).
- 14-band.js: kein Knopf «Auswahlfeld einfügen» (der Befehl felder.einfuegen.auswahl und der Dialog «Ausfüllfelder» haben ihn).

## Prüfung im Browser
1. Dossier mit Textrahmen mit Füllung, Kontur (voll, gestrichelt, gepunktet), Radius 6 mm, Deckkraft 50 %; Bildrahmen einpassen/füllen mit Ausschnitt und Radius; SVG-Symbole; je ein Text-, Mehrzeilen-, Ankreuz- und drei Auswahlfelder (gleiche Gruppe, eines vorausgewählt). Als PDF speichern, in Vorschau und Acrobat mit dem Editor vergleichen.
2. Radiogruppe: nur eines wählbar; Felder ausfüllen und speichern; Tab-Reihenfolge.
3. Hohes Bild (z. B. 4000 px) in kleinem Rahmen: Dateigrösse klein, Schärfe gut. Dokument mit 100+ Seiten: Fortschritt «Seite n von N», Speicherverbrauch im Aktivitätsmonitor.
4. Dokument ohne Felder: Ausgabe wie zuvor (Text, Ränder, Bilder, Links, Lesezeichen); Broschüre und Seriendruck unverändert flach.

## Tests
node material-bau/werkzeug/export_test.js -> «Alles in Ordnung (72 Prüfungen bestanden)»
node material-bau/werkzeug/test-pdf-frei.js -> «Alles in Ordnung (44 Prüfungen bestanden)» (Rechnungen, SVG-Modell, echtes Zeichnen mit pdf-lib, Radiogruppe, Rand-Farbe, Vorgabe)
Nicht testbar ohne Browser: Messen im DOM, Verkleinern über Leinwand, Rastern von SVG.

## Nachtrag nach Messung im Browser (LS 1.05, 115 Seiten)
1. Gedrehter Text: Ursache beim Lesen NICHT gefunden. Die Drehung um die Mitte gilt im Code für Fläche und Wörter gleich (drehMatrix, Ebene), nichts in meinem Teil verwirft Wörter gedrehter Rahmen. Nicht geändert, damit nichts Falsches «behoben» wird. Bitte das Modell eines Reiters (rahmen-JSON mit stil, bloecke, drehung) und ob das Dokument doc.lernpfad trägt (dann würde 59-lp-pdf die gedrehten Texte aus der Seite nehmen).
2. Doppelkreis: Ursache vermutlich der Textrahmen um das Feld (Rand/Füllung/Radius 50 % aus «Frei gestalten») zusätzlich zum Widget. Jetzt: Hat ein Textrahmen genau ein Feld und selbst Rand oder Füllung, gehören sie dem Feld (Widget bekommt Lage, Radius, Rand, Füllung des Rahmens; der Rahmen zeichnet sie nicht mehr). Die Fläche im Feld wurde schon vorher nicht doppelt gezeichnet. Gilt für Text-, Ankreuz-, Auswahlfelder.
3. Radius [8,0,8,0]: der Pfad war rechnerisch richtig (nachgerechnet). Geändert: Ecken mit Radius 0 ohne Kurve der Länge 0 (Vorschau zeichnete sie vermutlich falsch). Falls es so bleibt: berechneten Stil des Rahmens mitteilen.
4. Gepunktet: jetzt eckige Punkte (Strichmuster [Breite, 1,5 x Breite], gerade Enden) statt Länge 0 mit runden Enden (blass).
5. Felderzahl: Namen kollidieren nicht (eindeutig() macht Suffixe, Radiogruppen je gruppe einmal). Wahrscheinlich 5 Felder mit Fläche ohne Grösse. Neu: Felder, die nicht ins PDF kamen, stehen mit Namen im Bericht und in der Konsole («LW PDF Felder fehlen»). Bitte erneut exportieren und die Namen melden.
Tests: export_test.js «Alles in Ordnung (72 Prüfungen bestanden)», test-pdf-frei.js «Alles in Ordnung (45 Prüfungen bestanden)». Im Browser ungeprüft.
