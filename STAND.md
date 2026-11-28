# Stand für die Weiterarbeit (28.11.2026, vor dem Komprimieren)

Zuerst lesen: `AUFTRAG.md` (Davids Wünsche im Wortlaut, Stand je Punkt), `MATERIAL-REGELN.md`, `VORLAGEN-REGELN.md`, Berichte in `aenderungen/runde2-*.md` und `runde3-*.md`.

## Belegt (wer arbeitet gerade an welchen Dateien)
- **Entscheide David (28.11. spät, im Chat):**
  - K-07c Kontur: **bauen** (Text folgt der Form / freigestelltem Bild).
  - K-13d Format hoch/quer je Abschnitt: **ja, nach den Exporten** (X-01/X-02), je Datei einzeln.
  - K-10d Grundlinienraster: **Näherung reicht**, bauen.
  - Seiten im Textfluss ziehen: **gesperrt lassen** (Sperre ist nicht mehr vorläufig).
  - Ebene löschen: **nachfragen, dann Objekte mitlöschen** (⌘Z holt alles zurück).
  - Ebenen: Schalter **«Druckbar»** je Ebene bauen.
  - Raster: **getrennt wie PowerPoint** («Raster anzeigen» und «Am Raster ausrichten»).
  - Schalter «Führungslinien» (Einrasten an Objektkanten) umbenennen in **«Intelligente Führungslinien»**.
  - Kopf/Fuss stehen **an den Rändern ihres Abschnitts**.
  - «Erste Seite anders» wird **nicht vererbt** (je Abschnitt wie Word; Inhalte erben weiter).
  - Hilfslinien gehören **keiner Ebene** (Ansicht).
  - Neue Wörter: Leitung stellt eine **Liste als Seite zum Abhaken** bereit.
- **(erledigt, siehe 6. Runde) Leitung belegte (Umsetzung der Entscheide, 4 Sonnet-Subagenten):** A w2-ent-ebenen: 13f-ebenen.js, 17d-bereich-auswahl.js, 13f-ebenen.css; B w2-ent-raster: 13g-hilfslinien.*, 14c-band-daten.js, 06-modell.js (K-10d), 12-text.js; C w2-ent-kopffuss: 07-dossier.js, 51-kopffuss.js, 07b-abschnitte.js; D w2-k07c: 13e-umfluss.*.
- **Entscheid David (28.11. ca. 16:45, im Chat): heute fertig werden.** K-13d (Hoch/quer je Abschnitt) baut die **Leitung jetzt parallel** im Editor (Subagent, Zweig w3-k13d). **Belegt:** 07b-abschnitte.js, 06-modell.js, 10d-fluss.js, 17-panel.js, 07-dossier.js, test-abschnitte.js. **Mitarbeiter 2:** nur der Export-Teil von K-13d (Word sectPr pgSz/orient, PDF Seitengrösse je Seite), sobald K-13d in main ist. Q-01: Leitung bereitet Prüfliste und Skripte jetzt vor (werkzeuge/q01/, neu). Leitung nimmt alle 20 Minuten ab.
- **Menüband (Leitung, Subagent, in main):** Layout > Umbrüche «Abschnitt davor» (`absatz.abschnitt`, gedrückt wenn Marke), neue Gruppe Layout > «Textfluss» mit «Textfluss ein»/«Textfluss aus». Subagent gemessen (echte Klicks): 2 Abschnitte, ⌘Z 1; fluss an/aus wechselt. Leitung: Diff gelesen, alle-tests.sh GRÜN 22 Reihen. **14c-band-daten.js und 18-befehlsfeld.js wieder frei.**
- **Abnahme Leitung, 8. Runde (28.11. abends), in main:** ma-export bis 54253ef (X-01a Teil 1+2: Word-Story durchgehend, Abschnitte nextPage, Vorlagen-Vererbung basedOn, keepNext/widowControl). Leitung gemessen: alle-tests.sh GRÜN, 22 Reihen. Browser (Subagent der Leitung): 2 sectPr, Story-Meldung erscheint, Konsole ohne Fehler. **Weiter offen bei Mitarbeiter 2 (gemessen):** Quer je Abschnitt fehlt in Word (beide sectPr portrait, 45-export-word.js ~1442) und PDF (MediaBox A4 hoch, 40-export-pdf.js addPage) – bitte als Nächstes. Kleinigkeiten (gelesen): `abweichung()` setzt `hanging` nicht zurück, Parameter `art` unbenutzt, Fussnoten ohne `vorl` in zeichenLauf. Fragen 1–4 an David siehe Chat; Hintergrund-Frage ist schon entschieden (Seite 1 mit Meldung).
- **Abnahme Leitung, 7. Runde (28.11. ca. 18:00), in main:** ma-objekte bis 4934e7e (K-09-Rest), ma-lernpfad bis 3d10d14 (Wortliste), ma-austausch bis 1462328 (X-05-Rest, NX-04, Nachtests K-04b/K-07, zweite Abnahme A–D), ma-export bis a162956 (Exporte ergänzen 1–3: Muster, Ebenen, Umfluss, Abschnitte in PDF/PowerPoint/Word). Leitung gemessen: alle-tests.sh GRÜN, 21 Reihen. Browser (Subagent der Leitung, echte Klicks): Musteransicht zählt «Muster 1 von 1», Seiten bleiben 1; Word mit 2 Abschnitten → 2 sectPr mit eigenen Rändern und Kopf/Fuss; Wortliste: Häkchen bleiben nach Neuladen. Befund «LW.muster.nachfuehren fehlt» von der Leitung widerlegt (67b-muster.js:189).
  - **Auftrag an Mitarbeiter 2 (ma-export), Fehler gemessen:** Word-Export kennt K-13d nicht: Abschnitt mit `ausrichtung:'quer'` kommt hoch (45-export-word.js:1195 `size: seitenEig.size`); Breiten 45:1112/1143/1197 mit `LW.seitenFormat(doc, si)`; `fussOben(doc, R, pf)` in 45:1200 und 42-export-pptx.js:410 mit Seitenformat; PDF `addPage` je Seite (siehe K-13d-Eintrag).
  - **Kleinigkeiten an Mitarbeiter 1:** 04-ablage.js:267 Kommentar «X-06a: Rohtext» steht über NX-04 statt über A.rohLaden; 16-rahmen.js:675 `statusN` beim Dokumentwechsel zurücksetzen (vermutet).
  - **Entschieden von David (28.11. abends, «alle vier so lassen»), endgültig:** Musterseiten in der Seitenliste mit «M» statt ausblenden; Word: nur Hintergrund von Seite 1 (mit Meldung) statt Bild hinter jeder Seite; PowerPoint: Gruppe mit animiertem Mitglied bleibt einzelne Formen; K-12b Rahmen wächst und schrumpft (wie PowerPoint).
- **K-13d Hoch/quer je Abschnitt (Leitung, Subagent, 28.11. ca. 17:30), in main:** Angabe `ausrichtung: 'hoch'|'quer'` je Abschnitt mit «Wie vorheriger Abschnitt», Panel rechts «Seitenformat» Hoch/Quer (ab Abschnitt 2), neue Fluss-Seiten nehmen das Format, Kopf/Fuss passen sich an. Neu `LW.seitenFormat(doc, seiteOderIndex)`, `LW.abschnittFormat(doc, nr)`. Subagent gemessen (echte Klicks): Seite 2 quer 297×210, Haupttext 252×170, neue Seite quer, ⌘Z zurück. Tests 84 in test-abschnitte, alle 21 Reihen grün (Leitung gemessen). **Dazu Fehler K-13a behoben (Leitung, 10-editor.js):** Enter kopierte die Abschnittsmarke in jeden neuen Absatz (gemessen vorher 21 Abschnitte nach 40 Enter); jetzt bleibt sie beim ersten Teil (Leitung gemessen: Marke auf «Zwei», zwei Enter danach → weiter 2 Abschnitte).
  - **Für Mitarbeiter 2 (Export-Teil K-13d):** PDF 40-export-pdf.js Z. ~1665/1696 `addPage` mit `LW.seitenFormat(doc, seite)` statt `doc.format`; Word 45-export-word.js Z. ~1113 je Abschnitt `LW.abschnittFormat(doc, nr)`, orientation LANDSCAPE, mit Rändern und Kopf/Fuss im selben sectPr.
  - **Offen (gelesen, Leitung):** weitere Stellen lesen noch `doc.format` (10-editor.js Übersatzhöhe/Zoom, 11-seiten.js Miniaturen, 12b-autofit, 79-lineal, 13g-hilfslinien, 58c-zeichenwerkzeuge, 15-schau, 17-panel.js:104); Ränder drehen bei Quer nicht mit (anders als Word); Format des ganzen Dokuments nur über den Formatdialog. Ein einziger sehr langer Absatz auf der letzten Seite wird nicht geteilt, Text läuft über (10d-fluss.js darfTeilen, Subagent gemessen im Querformat).
- **PDF und Ebenen (Leitung, Subagent, 28.11. ca. 17:00), in main:** Ausgeblendete oder nicht druckbare Ebenen: Bilder und Rahmenfüllungen kamen trotzdem ins PDF (Subagent gemessen: /Do 2 statt 0, grüne Füllung). Korrektur 40-export-pdf.js (verborgener Rahmen wird nicht gemessen), danach 0 Bilder, keine Flächen; sichtbar wieder alles. Leitung: Diff gelesen, alle Tests und Selbsttest grün; die PDF-Messung selbst nur vom Subagenten. Ungeprüft: Gruppen, Master, gedrehte Objekte auf ausgeblendeter Ebene.
- **Abnahme Leitung, 6. Runde (28.11. spät), in main:** `ma-export` bis 58d01ab (Spiegeln in Exporten, X-02a/b/c Gruppen, AutoFit, Import Gruppen) und die vier Entscheid-Zweige: A Ebenen (Löschen mit Rückfrage + Mitlöschen, Textfluss-Rahmen wandern auf Nachbarebene; Schalter «Druckbar»), B Raster getrennt («Raster anzeigen» / «Am Raster ausrichten», Gerät), «Intelligente Führungslinien», K-10d Grundlinienraster als Näherung (`anGrundlinie`, `doc.grundlinie`), C Kopf/Fuss an den Abschnittsrändern, «Erste Seite anders» nicht vererbt (`kopfErste`/`fussErste`, `D.seitenRaender`, `kopfOben/fussOben(doc, r)`), D K-07c Umfluss «Passend» (`umfluss: 'kontur'`, shape-outside aus Rasterung). 17 Testreihen grün (abschnitte 60, ebenen 46, hilfslinien 41, kaskade 108, umfluss 38, pptx-gruppen 62, pptx-autofit 32, import-pptx-gruppen 51, export-spiegeln 14 …), Selbsttest grün. **Leitung gemessen (echte Klicks/Tasten):** Ellipse über Text, Rechtsklick «Textumbruch: Passend» → Text fliesst links um die Ellipse, ⌘Z → keine Floats; Ebene 2 mit Ellipse → «Ebene löschen» → Rückfrage «mit ihrem 1 Objekt» → Löschen → Ebene und Ellipse weg, ⌘Z → beide zurück; Schalter «Druckbar» je Ebene sichtbar; zwei Ellipsen ⌘G, ⌘K «Um 90° drehen» → PPTX `p:grpSp` mit `rot="5400000"`; Reiter Ansicht zeigt «Intelligente Führungslinien», «Raster anzeigen», «Am Raster ausrichten», «Grundlinienraster». **Nur vom Subagenten gemessen:** Kopf/Fuss-Lage je Abschnitt, Grundlinienraster-Lage, PDF ohne nicht druckbare Ebene. **Offen (gelesen):** 14f-band-praesentation.js:672 heisst noch «Führungslinien»; Befehlstitel `objekt.einrasten` (13-objekte.js:1183) alt; `NEUFELDER` in 68b-vorlagenpakete.js ohne `anGrundlinie`; PDF: CSS-Hintergrund/Bilder auf ausgeblendeter Ebene ungeprüft; «Passend» mitten im Text nur einseitig. **Frei:** 13f-ebenen.*, 17d-bereich-auswahl.js, 13g-hilfslinien.*, 14c-band-daten.js, 06-modell.js, 12-text.js, 07-dossier.js, 51-kopffuss.js, 07b-abschnitte.js, 13e-umfluss.*, 14e-band-kontext.js, 40/42/45/46-Exportdateien (an Mitarbeiter 2).
- **Aufteilung auf beide Mitarbeiter (Korrektur der Leitung):** Exporte gehören **Mitarbeiter 2** (`ma-export`): X-01a–c (Word), X-02-Rest (Ebenenfolge, Muster), Punkt 1 und 2 unten. X-02a–c Gruppen/AutoFit liegen schon bereit auf `ma-export` (bis 58d01ab), **Abnahme durch die Leitung steht noch aus**, die Leitung macht sie als Nächstes. **Mitarbeiter 1** (`ma-austausch`, `ma-lernpfad`, `ma-objekte`): X-05-Rest, Punkt 3 bis 6. Punkt 6 (zweite Abnahme) dürfen beide.
- **Freigabe David (28.11. spät, im Chat «jaa»): weitere Aufgaben** (Zuordnung siehe Eintrag davor):
  1. **Exporte ergänzen** (Zweig `ma-export`): Word, PowerPoint, PDF kennen Muster (K-09), Ebenen inkl. «Druckbar» (K-08), Spiegeln, Umfluss (K-07), Abschnitte mit Rändern und Kopf/Fuss (K-13). 42-export-pptx.js:407 auf D.kopfFuss umstellen.
  2. **K-13d Hoch/quer je Abschnitt** (Zweig `ma-export`), erst wenn die Exporte stehen **und** die Leitung w2-ent-kopffuss in main hat (07b-abschnitte.js, 07-dossier.js sind bis dahin belegt). Vorher in «Belegt» eintragen.
  3. **K-09-Rest** (Zweig `ma-objekte`): Seitenliste und Statuszeile zählen Musterseiten nicht mit.
  4. **Nachtests, nur prüfen und melden, nichts ändern:** K-04b Pfeiltasten und Markieren über die Naht, IME, Liste und Tabelle im geteilten Absatz; K-07 Hindernis mitten in einem geteilten Absatz, Bild als Hindernis. Befunde in STAND.md.
  5. **Wortliste zum Abhaken** (Zweig `ma-lernpfad`, neue Datei `aenderungen/wortliste.html`): alle ENTWURF-Wörter aus STAND.md mit Fundstelle, je ein Häkchen, Häkchen bleiben im Browser gespeichert. Ersetzt die Zusage der Leitung.
  6. **Zweite Abnahme:** Der Mitarbeiter liest die Übernahmen der Leitung in main gegen (die vier Entscheid-Zweige A–D, sobald sie in main sind), die Leitung weiter seine Zweige. Befunde als Eintrag hier.
  Push weiter nur auf `ma-*`, nie auf main. X-06f und Q-01 bleiben bei der Leitung.
- **Für den Mitarbeiter (Leitung, 28.11. spät): Wartepunkte frei.** In main sind jetzt K-03 (Fluss), K-04 (Umbruchregeln, Zeilenteilung, Witwen/Waisen), K-05 (Vorlagen-Kaskade), K-07 (Umfluss), K-08 (Ebenen, `LW.ebenen.ausgabe`), K-09 (Muster), K-10 (Hilfslinien), K-11, K-12, K-13a–c (Abschnitte, Kopf/Fuss, Ränder). Damit können starten: **X-01a–c** (Word: Story, Umbruchregeln, Vorlagen-Vererbung inkl. Zeichenvorlagen `art: zeichen` → rStyle, Abschnitte je sectPr mit Kopf/Fuss und Rändern), **X-02a–c** (PowerPoint: Gruppen, AutoFit, Ebenenfolge, Muster), **X-05-Rest** (Teile mit K-09/K-11). Hinweise aus den Abnahmen: 42-export-pptx.js:407 nimmt für den Seitenzahl-Kasten noch doc.kopfzeile statt D.kopfFuss(...).rohKopf; Exporte kennen spiegelH/V, Muster, Ebenen, Umfluss noch nicht. X-06f (Probe auf Davids Ablage) macht die Leitung mit David.
- **K-10a–c und K-13c (Sonnet-Subagenten, von der Leitung geprüft), in main:**
  - K-10: neu 13g-hilfslinien.js/.css; Hilfslinien aus dem Lineal ziehen (waagrecht und neu senkrechtes Lineal), einrasten über `O.rastQuellen` (13-objekte.js +3 Zeilen), verschieben, ins Lineal zurück = löschen; Raster (`doc.raster`, 10 mm) mit Einrasten; Reiter Ansicht: Hilfslinien, Raster, Hilfslinien sperren. Nicht in Vorschau Lernende, PDF, Druck. Leitung gemessen: Ansicht → Lineal ein → echtes Ziehen aus dem Lineal → Hilfslinie y = 79 mm, Schritt «Hilfslinie anlegen». K-10d (Grundlinienraster) wartet auf Entscheid. Fragen an David: Hilfslinien an Ebenen binden? «Führungslinien» (Einrasten) umbenennen? Raster nur zeigen oder auch einrasten (PowerPoint trennt das)?
  - K-13c: Seitenränder je Abschnitt (Angabe `raender`, Vererbung, «Wie vorheriger Abschnitt» im Panel rechts), neue Fluss-Seiten nehmen die Ränder ihres Abschnitts. Gemessen vom Subagenten (echte Klicks): Abschnitt 2 links 40 mm, Abschnitt 3 wie vorheriger, Tippen bis neue Seite → richtige Ränder, Rückgängig. Offen: Kopf/Fuss sitzen noch am Dokumentrand (07-dossier.js kopfOben/fussOben lesen doc.raender); Word-Export kennt Ränder je Abschnitt nicht (X-01).
  - Befund «Zeichen gehen beim schnellen Tippen verloren» (Subagent, vermutet): von der Leitung NICHT nachgestellt (schneller Wechsel Text/Enter vorne in 40 Absätzen über 3 Seiten → alle Wörter da, 45 Absätze).
  - Tests: 13 Reihen grün (abschnitte 50, hilfslinien 32), Selbsttest grün.
- **Abnahme Leitung, 5. Runde (28.11. spät), in main:** `ma-objekte` bis 23d3332 (K-12a Text verkleinern, neue Datei 12b-autofit.js, Untergrenze 50 %; K-12b Rahmen wächst mit dem Text), `ma-austausch` bis 94ef340 (X-05 K-05-Teil). Leitung: Bitte umgesetzt, erste Folie einer neuen Präsentation mit «Text verkleinern» (16-rahmen.js LW.neu). 12 Testreihen grün. Gemessen (echte Klicks/Tasten): Dialog → Präsentation → Anlegen → beide Platzhalter autofit «text», Fluss aus; 16 Zeilen in den Inhalt → Schrift 26,7 → 13,3 px (Untergrenze 50 %, Rest ragt über). Frei laut Mitarbeiter: 13-objekte.js, 63-ausrichten.js, 13h-gruppen.js, 06-modell.js. **Leitung belegt jetzt:** K-10 (Subagent, w2-k10: 13g-hilfslinien.js neu, 13-objekte.js rastQuellen, 79-lineal.js), K-13c (Subagent, w2-k13c: 06-modell.js raenderAnwenden, 10d-fluss.js neue Seiten).
- **K-07a/b (Sonnet-Subagent, von der Leitung geprüft), in main:** Textumfluss um Objekte: `rahmen.umfluss` (rechteck | oben-unten), Abstand, `umflussIgnorieren` an freien Textrahmen; Ebenenregel; «beide Seiten» = grössere Seite; unsichtbare Floats im Rahmen, Fluss misst mit, geteilter Absatz steht hinter den Floats. Kontextreiter Objekt/Bild: Gruppe «Textumbruch»; Rechtsklick «Textumbruch: …». Leitung gemessen (echte Klicks): Form über Text → Rechtsklick «Textumbruch: Quadrat» → Text fliesst rechts um die Form; ⌘Z → keine Floats, Feld weg. Tests 10 Reihen grün (test-umfluss 28). Wörter ENTWURF: Textumbruch, Quadrat, Oben und unten, Kein Umfluss, Mit Text in Zeile, Text umfliessen ignorieren. K-07c (Kontur) wartet auf Entscheid. Offen: Hindernis mitten in einem geteilten Absatz (vermutet ungenau), Bild als Hindernis nicht im Browser geprüft.
- **Entscheid David (28.11. spät), für den Mitarbeiter (K-12):** Platzhalter neuer Folien haben sofort «Text verkleinern» (autoFit), wie in PowerPoint. Bestehende Folien bleiben, wie sie sind.
- **K-04c der Leitung (28.11. spät), in main:** Absatzkontrolle wie Word: unten mindestens 2 Zeilen (`LW.fluss.waisen`), oben mindestens 2 (`LW.fluss.witwen`); «Zeilen nicht trennen» teilt nie. Gemessen in 7 Lagen (0–6 kurze Absätze davor): Teilungen 2/4, 4/2, 3/3, 2/4, sonst ganzer Absatz; nie 1 Zeile allein.
- **Abnahme Leitung, 4. Runde (28.11. spät), in main:**
  - **K-04b (Leitung):** Absätze teilen sich im Fluss an der Zeilengrenze (E: David «weiter», Probelauf in Safari von David als sauber bestätigt). Block bleibt EIN Block; Rahmen zeigt bis zur letzten ganzen Zeile (`lw-geteilt`), nächster Rahmen eine bearbeitbare Fortsetzung (`lw-fortsetzung`); Tippen dort geht in den Absatz; 10-editor leseRahmen überspringt Fortsetzungen. Schalter `LW.fluss.zeilen`. Gemessen (echte Klicks/Tasten): Teilung «… quis nostrud» / «exercitation …», Tippen in der Fortsetzung zweimal hintereinander → Text richtig im Modell, Schreibmarke bleibt, nach Neuladen erhalten, ⌘Z je Tippvorgang, Zoom 40 %/200 % gleiche Verteilung, Naht bei 200 % sauber. Offen: Pfeiltasten und Markieren über die Naht, IME, Listen/Tabellen im geteilten Absatz nicht geprüft; K-04c (Witwen/Waisen) folgt.
  - **K-08 (Sonnet, Ebenen):** 13f-ebenen.js/.css, Auswahlbereich mit Ebenen, Auge, Schloss; v3 nur mit Ebenen. Leitung gemessen: «Ebene hinzufügen», Auge an Ebene 1 → Rechteck und Haupttext (auf Ebene 1) ausgeblendet, ⌘Z. Fragen an David: Ebene löschen mit Objekten oder verschieben? Schalter «Druckbar»? Ausgeblendetes aus der Auswahl nehmen? Wörter ENTWURF (Ebene hinzufügen, Ebene sperren …).
  - **K-09 (Sonnet, Musterseiten, E6 wie PowerPoint):** 67b-muster.js, 67b-musteransicht.js, 94-master.css; Musteransicht im Reiter Ansicht. Leitung gemessen: Musteransicht öffnen/schliessen (echter Klick) → Fluss, Story, Fortsetzung unverändert. Bekannte Lücken: Seitenliste/Statuszeile zählen Musterseiten mit, Exporte kennen Muster nicht (X-02/X-05). Wörter ENTWURF (Musteransicht, Neues Muster, Beruht auf …).
  - **K-13b (Sonnet, Kopf/Fuss je Abschnitt):** Vererbung, erste Seite anders, gerade/ungerade; Dialog 51-kopffuss mit Abschnittsauswahl. 540 Vergleiche alt/neu ohne Abweichung (Subagent). Leitung gemessen: drei Abschnitte → Köpfe A, C, B je Seite; dabei Fehler gefunden und behoben: Fluss frischt jetzt nach jeder Neuverteilung Verzeichnis und Kopf/Fuss aller Seiten auf. Fragen an David siehe Bericht (Vererbung «erste Seite anders», gerade nach Abschnittsseite).
  - Tests: fluss 52, story 103, kaskade 96, objekte 129, lpfrei 99, kern 24, ebenen 30, master 31, abschnitte 36, Selbsttest grün.
- **K-13a der Leitung (28.11. spät), in main:** neu `07b-abschnitte.js`: `LW.abschnitte(doc)`, `LW.abschnittJeSeite(doc)`; im Flussdokument Marke `block.abschnitt` (wirkt wie Seitenumbruch davor, LW.umbruch), sonst wie bisher `seite.abschnitt` (Seriendruck). Zählung in 07-dossier D.index über LW.abschnittJeSeite. Befehl `absatz.abschnitt` «Abschnittsumbruch davor» im Rechtsklick (nur Fluss, Haupttext); noch kein Knopf im Band. Im Browser gemessen (echter Rechtsklick): «Absatz 8» → neue Seite 2, Abschnitt 2, Seitenzahl wieder 1, ein Schritt; ⌘Z → 1 Seite, 1 Abschnitt. Seriendruck-Dokument nur gelesen (beginn() liefert {} für seite.abschnitt). K-13d (Format je Abschnitt) wartet auf Entscheid (Bauplan: gross, nach Welle X). Als Nächstes K-13b/c.
- **Bitte an den Mitarbeiter (Leitung, 28.11. spät):** K-11 ist in main. Brauchst du `13-objekte.js` für K-12? Wenn nein, bitte hier freigeben. Die Leitung braucht dort für K-10a nur einen kleinen Haken (`LW.objekte.rastQuellen`, 13-objekte.js:571–582). Leitung belegt jetzt: K-08 (Sonnet-Subagent, Zweig w2-k08): neu `13f-ebenen.js`, `10-editor.js` (Zeichenfolge), Auswahlbereich; K-04b Probelauf nur im Scratchpad.
- **Abnahme Leitung, 3. Runde (28.11. spät), in main:** `ma-austausch` bis 11939fe (X-06e Rückweg: projekt.speichern-v2, Sicherungskopie mit Zielversion), `ma-objekte` bis 3ef0083 (K-11b Gruppen drehen/skalieren als Ganzes, verschachtelt, neue Datei 13h-gruppen.js, Feld seite.gruppen; L.klone: verketteter Textrahmen wird Einzelrahmen mit sichtbarem Text). Bau, 6 Tests (test-objekte 129), Selbsttest grün. Leitung gemessen: zwei gruppierte Formen nebeneinander, Klick, ⌘K «Um 90° drehen» → übereinander, je 90°, ein Schritt. Befund F.jetzt (Story nach Trennen) von der Leitung behoben (10d-fluss.js), gemessen ohne Fehler. Mitarbeiter: K-12a/b belegt 06-modell.js.
- **K-06a/K-06b der Leitung (28.11. spät), in main:** `LW.transaktion(titel, fn)`: alle LW.aendern darin = ein Schritt mit dem äusseren Titel, verschachtelt zählt die äusserste, Fehler → alles zurück (test-story 103). Bisherige Aufrufer (Fluss einschalten, Verketten, Seitenvorlage) sind schon je ein LW.aendern (gelesen). K-06b: Seiten, die der Fluss beim Tippen anfügt/entfernt (`flussAnhang`), sprengen den Tipp-Schritt nicht mehr; Rückgängig setzt die Schreibmarke auch in einer Story an die geänderte Stelle. Im Browser gemessen (echte Tasten): 40× Enter nach «Zeile 9» → Seite 3 entsteht, ein Schritt «Tippen»; ⌘Z → 45 Absätze, 2 Seiten, Schreibmarke am Ende von «Zeile 10» (Absatz nach der Einfügestelle). K-06c-Fund 30-tabellen (Kopf der Fortsetzungstabelle) bleibt bewusst so: abgeleitete Daten, nach jedem Schritt neu abgeleitet (Begründung im Code 30-tabellen.js:355).
- **E5 der Leitung (28.11. spät), in main:** Neue Dokumente aus dem Dialog «Neues Dokument» (LW.neu, 16-rahmen.js) haben den Textfluss an (Hauptstory); Präsentationen, Lernpfade und Importe nicht. Folge: neue Dokumente werden als v3 gespeichert (ältere Programmfassungen öffnen sie nicht). Im Browser gemessen (echte Klicks/Tasten): Dialog → Anlegen → fluss an, gespeichert v3, Schreibmarke im Rahmen; Text + 45× Enter + Text → Seite 2 entsteht, Text dort, Schreibmarke folgt. Offen: «Textfluss ein/aus» nur über ⌘K (kein Knopf im Band); «Neue Seite» im Flussdokument legt eine Seite ausserhalb der Kette an (wie bisher) – Verhalten mit David klären.
- **K-03d (Sonnet-Subagent, von der Leitung geprüft), in main:** Im Textfluss: «Rest auf neue Seite» = Seitenumbruch davor; Seite duplizieren = Anteil als neue Blöcke mit Umbruch; Seite löschen = Anteil aus der Story, mit Rückfrage; Seiten ziehen/«Nach oben/unten»/Sortieren/Gliederung «Abschnitt nach oben/unten» gesperrt mit «Im Textfluss folgt die Seite dem Text. Verschiebe Absätze in der Gliederung.» (**vorläufig, Entscheid David offen**). Seitenliste zeichnet nach `fluss-fertig` neu. Leitung gemessen (echte Klicks): Rechtsklick Seite 2 → «Nach oben/unten» ausgegraut → Löschen → Dialog → Löschen → 2 Seiten, Text von S2 weg; ⌘Z → alles zurück. Offen (Leitung): Hinweis «Seite ist zu voll» im Fluss, Aufräumen entfernter Rahmen in F.stand, Sprung nach «Rest auf neue Seite».
- **K-05b–d (Sonnet-Subagent, von der Leitung geprüft), in main:** Folgevorlage (Titel/Ü1–3 → Standard nach Enter; Hörer in 12-text über E.taste), Zeichenvorlagen mit XOR (`art: zeichen`, `<span data-zv>`, Befehl `zeichenvorlage.setzen` noch ohne Oberfläche, Betont/Hervorgehoben virtuell in 06c ohne Migration), Abweichung «+» im Bereich Formatvorlagen (17c) mit «Abweichungen löschen» und «Neu definieren». test-kaskade 96. Leitung gemessen: Tests grün; echter Klick im Bereich Formatvorlagen → «Abweichungen löschen» entfernt `<b>`, ein Schritt, «+» weg. **Für David (Wortlaut Entwurf):** «Der Absatz folgt schon seiner Formatvorlage.», Verlaufstitel «Formatvorlage «X» neu definieren». Offen: «+» im Eigenschaften-Panel/Statusleiste, Bedienung «Basiert auf» (O-04), Word-Export rStyle (X-01).
- **Abnahme Leitung, 2. Runde (28.11. spät), in main:** `ma-austausch` bis d12a491 (X-06c Projektdatei/Serie/Kopien/Vergleich auf Story-Modell, X-06d Version mind. Migrationsstufe, A.zielVersion), `ma-lernpfad` bis 1ab3a01, `ma-objekte` bis a6298bc (K-11a Spiegeln). Bau, 6 Tests, Selbsttest grün. Im Browser gemessen: Form wählen (echter Klick), ⌘K «Waagrecht spiegeln» + Enter → `spiegelH`, sichtbar `scale: -1 1`, Schritt «Waagrecht spiegeln». Gelesen: Projektdatei bekommt `v` nach A.zielVersion, ältere Fassungen lehnen v>2 ab (34-fassungen.js main:192). Nur vom Mitarbeiter geprüft: Serie, Vergleich, Prüfskripte Modellversion.
- **Belegt (Mitarbeiter 2, ab 28.11. spät, nach der Aufteilung der Leitung):** Zweig `ma-export`: 40-export-pdf.js, 42-export-pptx.js, 45-export-word.js, 44-import-word.js (X-01c), 46-import-pptx.js (Punkt 1 Exporte ergänzen, X-01a–c Word, X-02-Rest, danach Punkt 2 K-13d); neue Tests material-bau/werkzeug/test-export-*.js. **An Mitarbeiter 1: Punkt 3 und 5 sind schon erledigt und gepusht, bevor die Aufteilung kam** (nicht doppelt machen): K-09-Rest auf `ma-objekte` 4b71969 (00-kern.js `LW.seitenZaehlung`, 11-seiten.js, 16-rahmen.js, 17-panel.js, 19-zoomleiste.js, test-master.js; diese Dateien sind wieder frei), Wortliste auf `ma-lernpfad` 861c800 (`aenderungen/wortliste.html`). Punkt 4 und 6 mache ich nicht.
- **Zweig `ma-export` (Mitarbeiter 2) — alle Schritte bereit zur Abnahme (bis fe5357c):** Spiegeln in PDF/PowerPoint/Word, X-02c (Stufe 1+2), X-02a (Stufe 1+2), X-02b. Enthält ma-objekte bis K-12a/b. Belegt bis zur Übernahme: 40-export-pdf.js, 42-export-pptx.js, 46-import-pptx.js (45-export-word.js wieder frei, Spiegeln erledigt), neue Testdatei material-bau/werkzeug/test-export-spiegeln.js. Inhalt: Spiegeln (spiegelH/V aus K-11a) in PDF, PowerPoint, Word; X-02c PowerPoint-Import behält Gruppen; X-02a Stufe 1 (p:grpSp ohne Gruppendrehung, auf `rahmen.gruppe`); X-02b wartet auf K-12. `ma-objekte` (K-11a, ae014c1) ist in `ma-export` hineingeführt. **An Mitarbeiter 1 (13-objekte.js):** Das Spiegeln im PDF macht `ma-export` in 40-export-pdf.js um das fertige Bild herum. `O.alsPng` bitte NICHT spiegeln lassen, sonst wird doppelt gespiegelt. Eine Änderung an `O.svg`/`O.alsPng` bitte vorher hier melden. Die `LW.story.kopie`-Zeilen in 40/42/45 (73df6ec) bleiben (gelesen: in ma-export vorhanden).
- **K-03c der Leitung (28.11. spät), in main:** Der Fluss misst ab dem Rahmen vor der ersten Änderung und hört auf, sobald ein Rahmen wieder mit demselben Absatz beginnt wie beim letzten Lauf und danach nichts geändert ist; lange Läufe in Zeitscheiben (30 ms, requestIdleCallback). `doc-geaendert` meldet zusätzlich `seitenGeaendert`/`storiesGeaendert` (00-kern.js). Rückweg `LW.fluss.immerVoll = true`. Im Browser gemessen (400 Absätze, 22 Seiten): einschalten 3,7 s, 3 lange Aufgaben (max. 62 ms); ein Zeichen auf Seite 2 (echte Taste) → 2 von 22 Rahmen gemessen, keine lange Aufgabe, Ergebnis gleich wie voller Lauf; längerer Zusatz, der Absätze verschiebt → alle Rahmen (nötig), in Zeitscheiben, keine lange Aufgabe; ⌘Z → voller Lauf, richtig. Schwelle 50 ms aus dem Bauplan ist vermutet (mit David abstimmen).
- **K-03a/K-03b der Leitung (28.11. spät), in main:** Befehle `fluss.einschalten` «Textfluss einschalten» / `fluss.ausschalten` (nur Dokumente; Lernpfad und Präsentation gesperrt mit Grund). Hauptstory aus den Hauptrahmen aller Seiten; nicht volle Seiten behalten ihren Seitenanfang (Umbruch davor), nach einer übervollen Seite fliesst der Text weiter. Übersatz erzeugt neue Seiten, leere Endseiten verschwinden. test-fluss 52. Im Browser gemessen: 3 Seiten (kurz, 30 Absätze übervoll, kurz) → einschalten: 5 Seiten, kein Text verloren, ein Schritt; ⌘Z → genau wie vorher; 40× Enter (echte Tasten) am Ende → neue Seite 6; 40× Rückschritt → Seite weg; ausschalten → jede Seite behält ihren Anteil, Stories 0. Noch nicht im Band (kommt mit K-03d/E5). Als Nächstes: K-03c, K-03d, dann E5.
- **Band für Ketten und Umbrüche (Sonnet-Subagent, von der Leitung geprüft), in main:** Kontextreiter «Objekt» → Gruppe «Verknüpfen» (Verknüpfung erstellen/aufheben, Verkettungen zeigen; nur bei gewähltem Textrahmen, 14e). Reiter «Layout» → Gruppe «Umbrüche» (Seitenumbruch davor, Nicht vom nächsten Absatz trennen; Umschalter mit Zustand, 14c). Suchwörter im Befehlsfeld. Neue Symbole in 14-band.js: k-rahmen-verkettet, k-rahmen-getrennt, k-seitenumbruch, k-absaetze-halten (Bild: scratchpad/symbole-band.jpg; «aufheben» bei 24 px knapp lesbar, David beurteilt). Leitung gemessen: Tests grün, echter Klick Layout → Seitenumbruch davor → Modell + aria-pressed. Subagent gemessen: Verknüpfen per Kontextreiter + Klick auf Ziel, aufheben, ⌘Z, ⌘K. **K-06c Befund** (Sonnet, nur gelesen; Fund 1 von der Leitung gelesen und bestätigt): 30-tabellen.js:380–407 führt den Kopf von Fortsetzungstabellen ausserhalb von LW.aendern nach → Umbau mit K-06a. Unsicher: 10-editor.js:488, 35-htmldossier.js:102, 06b-story.js S.rahmenEntfernt ohne Aufrufer. Bericht: aenderungen/hybrid-bauplan/befunde/k06c-befund.md.
- **K-01d Teil 2 der Leitung (28.11. spät), in main:** `LW.MODELL_V = 3`. Neue Dokumente und HTML-Dossiers starten mit v 2; v 3 erst beim Speichern mit Stories (04-ablage zielVersion des Mitarbeiters). Im Browser gemessen: goldenes Dokument «Gold Alles» (v2) öffnen, ändern, speichern → Kopf v 2; neues Dokument ohne Kette → v 2; mit Kette → v 3 und Sicherung «Vor Umstellung auf Modell 3»; Neuladen → Kette da, nicht nur lesend; `LW.alsV2` → v 2 ohne Stories, Text im ersten Rahmen. **Für den Mitarbeiter (X-06c/X-06e):** Dateiexporte schreiben `doc.v` aus dem Speicher (34-fassungen.js:34 und :144, 20-app.js:187). Ein frisch verkettetes, noch nicht gespeichertes Dokument hat dort v 2 mit Stories → beim Export bitte dieselbe Zielversion wie 04-ablage (zielVersion) setzen, z. B. als `LW.ablage.zielVersion` freigeben. «Als v2 sichern» in der Oberfläche gehört zu X-06e.
- **Abnahme Leitung (28.11. spät), in main:** `ma-austausch` bis f0f35ea und `ma-lernpfad` bis 6037536 übernommen (Story-sichere Kopien, X-06b/K-01d-Teil, X-04b, X-04a ohne Fluss, X-05 K-01-Teil, 59-*-Schreibstellen, M-04/M-06/M-07). Bau, 6 Tests, Invarianten-Selbsttest, SHA256 gold: grün. Im Browser geprüft (echte Klicks): Lernpfad-Wissensseite, Doppelklick auf «WISSEN» im Feld ausserhalb von `<p>`, Band > Textmarker > Gelb → `marken.marker: gelb` im Modell, eigener Schritt «Textmarker», ⌘Z entfernt ihn; Dokument mit Kette speichern → v2 (richtig, solange MODELL_V 2). Nur vom Mitarbeiter geprüft: X-04a, X-05-Prüfskript (Playwright fehlt auf dem Mac). LS 1.05 als echter Lernpfad lag nicht vor (Lernpfad-Seite aus Vorlage verwendet). Mitarbeiter: weiter auf denselben Zweigen.
- **K-01e der Leitung (28.11. spät), in main:** Schreibstellen auf verkettete Rahmen umgestellt (Kopie ändern, dann `r.bloecke = n`): 08-medien, 10-editor (Rest auf neue Seite), 30-tabellen (einfügen, löschen, teilen), 36-felder, 53-verzeichnis, 57-bausteine, 60-bilder, 64-symbole, 83-grafik, 92-hilfe. «Rest auf neue Seite» und «Tabelle teilen» melden bei verketteten Rahmen einen Hinweis statt zu zerbrechen. Alle Tests grün. Im Browser geprüft (verketteter Rahmen über 2 Seiten): Tabelle einfügen (echter Klick im Dialog), löschen, ⌘Z; Ausfüllfeld einfügen und per Rechtsklick löschen; Verzeichnis einfügen (echter Klick), per Rechtsklick entfernen, ⌘Z; beide Sperren mit Hinweis; 0 Fehler des Werkzeugs. Nur gelesen, nicht im Browser: 08 Bild, 57 Baustein, 60 Bild lösen/einbetten, 64 Symbol löschen, 83 Grafik, 92 Übersetzung (gleiches Muster). **Wieder frei, auch für den Mitarbeiter (X-06c): 08-medien.js** und die übrigen Dateien dieser Liste.
- **Runde 3, Aufteilung ohne Craft (David, 28.11. spät):** siehe `aenderungen/hybrid-bauplan/AUFTEILUNG-RUNDE3.md`. Leitung belegt jetzt: 08-medien.js, 10-editor.js, 30-tabellen.js, 36-felder.js, 53-verzeichnis.js, 57-bausteine.js, 60-bilder.js, 64-symbole.js, 83-grafik.js, 92-hilfe.js (K-01e, Zweig w2-k01e), weiter 06b-story.js, 10d-fluss.js, 13d-ketten.*. Mitarbeiter: Spur laut Datei, Welle 1 (59-*-Stellen, X-06c, K-11 mit 13-objekte.js). Craft: diese Runde nichts.
- **K-04a der Leitung (28.11. spät), in main:** Umbruchregeln im Fluss. LW.umbruch(doc, block) (direkt vor Vorlage vor Vorgabe), LW.fluss.grenze, Schalter LW.fluss.regeln. Standardvorlagen Titel/Ü1–Ü3: umbruch.keepNext/keepLines (06-modell.js); alte Dokumente bekommen die Vorgabe der gleichnamigen Standardvorlage. Befehle absatz.seitenumbruch «Seitenumbruch davor», absatz.zusammenhalten «Nicht vom nächsten Absatz trennen», im Rechtsklick des Textes. Test test-fluss.js jetzt 39. Im Browser geprüft: Überschrift am Rahmenende wandert mit (Regel aus: bleibt), drei Überschriften zusammen, zu lange Kette = Regel aufgegeben, Seitenumbruch davor per echtem Rechtsklick (gewinnt über nicht trennen) + ⌘Z, 0 Konsolenfehler. keepLines wirkt erst mit zeilenweisem Fluss (K-04b). Als Nächstes K-03a (Textfluss einschalten, E5: neue Dokumente mit Fluss).
- **K-02c/K-02d der Leitung (28.11. spät), in main:** Neu src/js/13d-ketten.js, src/css/13d-ketten.css. Ports (Eingang oben links, Ausgang unten rechts) am Textrahmen mit Schreibmarke oder Auswahl; Klick auf Ausgang oder rotes Plus → Zeiger «Kette», Klick auf Textrahmen verknüpft (Text des Ziels wird angehängt), Esc bricht ab; Befehle kette.verknuepfen «Verknüpfung erstellen», kette.trennen «Verknüpfung aufheben», kette.zeigen; Einträge im Rechtsklick (Text und gewähltes Objekt); gestrichelte Linie zwischen Kettenrahmen derselben Seite. Tasten: Pfeile über die Grenze, Rückschritt/Entfernen führen Absätze an der Grenze zusammen, ⌘A-Hinweis, IME greift nicht ein. K-02b-Reste: Listen zählen über die Kette, Plus in Vorschau Lernende aus. Im Browser geprüft (echte Klicks/Tasten): A→B, Plus→C mit Text, über zwei Seiten (C→D, Text fliesst nach D), ungültige Ziele (Form, Kreis) mit Grund, Esc, Aufheben per Rechtsklick + ⌘Z, 4 Pfeile, Pfeil ab mitten im Rahmen normal, Rückschritt/Entfernen + Tippen an der Naht + ⌘Z, 0 neue Fehler. Nicht prüfbar im Testbrowser: was ⌘A markiert (auch im normalen Rahmen nicht), echte IME-Eingabe. Band-Kontextreiter «Textfeld» hat die Befehle noch nicht (gehört zu O-02/O-04). Wieder frei: nichts Neues belegt ausser 13d-ketten.* (Leitung).
- **K-02b der Leitung (28.11. spät), in main:** Text fliesst absatzweise durch verkettete Rahmen. Neu: src/js/10d-fluss.js (LW.fluss: teil, ungueltig, verteile, uebersatz, plane, jetzt; Ereignis fluss-fertig), src/css/40b-fluss.css, material-bau/werkzeug/test-fluss.js (25 Prüfungen). Geändert: 06b-story.js (teil mit Story, Setter meldet die neue Anzahl), 10-editor.js (Ereignis text-gelesen, E.zeichneBlock/E.zeichneSeiteNeu, «zu voll» überspringt verkettete Rahmen). Verteilung = Anzahl Blöcke je Rahmen, nur Bildschirmzustand, nie gespeichert. Im Browser geprüft (echte Tasten): Absatz in Rahmen 1 dazu, verlängert → wandert mit Schreibmarke in Rahmen 2; Löschen → zurück; Übersatz ausgeblendet + Plus (Bordeaux) am letzten Rahmen + Hinweis; ⌘Z zweimal: Text und Verteilung je Schritt richtig, keine Doppel; Speichern/Neuladen; Vorschau Lernende; normaler «zu voll»-Hinweis wirkt weiter; 0 Konsolenfehler. Offen: Listen-Nummerierung beginnt in jedem Rahmen neu; Plus auch in der Vorschau Lernende sichtbar; Verketten nur über die Konsole (Bedienung = K-02c). Wieder frei: 10-editor.js. Leitung behält 06b-story.js, 10d-fluss.js.
- **Welle 0 der Leitung erledigt (28.11. abends), in main:** M-01, M-02, M-03, M-05, M-08, Reste der Nachprüfung (Halt bei stummer Dateiwahl, Klick beim Zuschneiden), K-01a–c (Story-Modell: 06b-story.js neu, 00-kern.js Rückgängig mit Einheit Story; Test material-bau/werkzeug/test-story.js). Wieder frei: 16-rahmen.js, 35-htmldossier.js, 46-import-pptx.js, 97-schutz.js, 40-export-pdf.js, 09-feld.js, 88-schutz.css, 10-editor.js, 13-objekte.js, 60-bilder.js, 14-band.js. Leitung behält: 06b-story.js, 00-kern.js (K-01). K-01d (v3 nur bei Bedarf) braucht 06-modell.js und 04-ablage.js: erst nach Absprache mit dem Mitarbeiter.
- **Craft-Projekt 1 (Word-Oberfläche) in main (28.11. abends):** neues Menüband (Schalter band-gestalt, Start «office»), Schnellzugriff, Katalog, Lineal-Einzüge, Statusleiste, Überlauf, Tastenhinweise, NO-04. Von der Leitung im Browser abgenommen: Reiter, Abdeckung 0, Fett, Rückgängig, Tabellen-Kontextreiter, Hochstellen, Umschalten alt/office, 720 px. Nur von Craft geprüft: Lineal, Tastenhinweise, Katalog, Statusleiste, Lernpfad-Reiter. Offen (warten auf Kern): Tabstopps, Absatzschattierung, -rahmen, Sortieren.
- **Craft-Projekt 2 (Präsentation, erste Runde) in main (28.11. abends):** M-10, O-06 Werkzeugleiste mit Flyout, O-07 Bereiche rechts mit Formatvorlagen-Bereich, O-08 Auswahlbereich (Auge/Umbenennen warten auf K-08), O-09 Navigation links mit Reiter Suchen. Hat zusätzlich 11-seiten.js und 32-suchen.js ergänzt (nicht im Auftrag, nur Ergänzungen). Von der Leitung im Browser abgenommen: Miniaturen, Suchen/Ersetzen/Rückgängig, Auswahlbereich, Flyout/Ellipse. Befund: Reiter rechts ohne Namen für Bildschirmleser. Folgerunde 14f-band-praesentation.js darf starten (14c ist in main).
- **Craft-Projekt 1 NO-01 und Craft-Projekt 2 Folgerunde in main (28.11. spät, Leitung, stehende Erlaubnis):** Altes Band zurückgebaut (Schalter band-gestalt und 'alt' entfernt, LW.BAND = LW.BAND_O, Befehlsfeld auf neue Struktur), 14f-band-praesentation.js (8 PowerPoint-Reiter), aria-label an den 6 Reitern rechts. Von der Leitung zusammen im Browser abgenommen: Bau und alle Tests grün, bandAbdeckung 0, 8 Präsentationsreiter und 7 Dokumentreiter mit Inhalt, kein Überlauf, Übergang Schieben + Rückgängig, Fett + Rückgängig, Befehlsfeld ⌘K → Tabelle einfügen, Kontextreiter Tabellenentwurf/-layout, «Darunter einfügen», 0 Konsolenfehler. Nur von Craft geprüft: Animationen, Kontextreiter Objekt/Bild/Lernpfad, 17 Suchbegriffe ⌘K. Wieder frei: 14-band.js, 31-band.css, 14c, 14d, 18-befehlsfeld.js, 14f-band-praesentation.js, 17-panel.js. Befund (nicht aus dieser Runde): Mini-Formatleiste (B I U) liegt über dem offenen Befehlsfeld.
- **28.11. abends, Leitung (stehende Erlaubnis Davids):** ma-erhalt in main übernommen (Bau, Tests, Invarianten-Selbsttest, SHA256 gold ok; Speichern im Browser ok). **ma-lernpfad NICHT übernommen:** M-07 am echten LS 1.05 bestanden (16/16 Vorlagen, 0 Defekte), aber M-04 Textmarker wirkt am echten LS 1.05 nicht (Seite 4, Feld «Mehr Wissen», Wort markiert, Band > Textmarker > Gelb: kein Marker, nichts im Modell, kein Verlaufseintrag; gemessen mit echten Klicks). M-06 von der Leitung nicht geprüft. Zurück an den Mitarbeiter.
- **Craft Anything** (Zweige craft-word, craft-praesentation): 14c/14d/14e/14f-band-*.js, 14i-band-befehle.js, 31b-band-office.css, 16b-schnellzugriff.js, 79-lineal.js, 19-zoomleiste.js, 17-panel.js, 34-panel.css, 58-werkzeugleiste.*, 54-navigation.js, 32-seitenleiste.css.
- Mitarbeiter (claude.ai/code, ab 28.11.), Bauplan Hybrid-Editor:
  - Zweig `ma-lernpfad`: in main (PR #4, 28.11.). **Frei:** 59-lp-zeichner.js, 59-lp-einfuegen.js, 59-kasten.js, 47-direktformat.js, 12-text.js, werkzeuge/lp-vorlagen-pruefen.js. 59-lernpfad.js bleibt beim Mitarbeiter (ma-austausch).
  - Zweig `ma-erhalt`: in main (e2fb65b).
  - **Belegt: Zweig `ma-austausch` (ab 28.11. abends)**: 59-lp-export.js, 59-lernpfad.js (einziger Besitzer), 06d-migrationen.js, 04-ablage.js, werkzeuge/gold/*; Kopierzeilen in 07-dossier.js, 55-verweise.js, 93-vergleich.js (**40-export-pdf.js, 42-export-pptx.js, 45-export-word.js freigegeben an `ma-export`**; die Kopierzeilen dort, `LW.story.kopie`, sind schon in ma-austausch 73df6ec / PR #6); **Runde 3 dazu:** 20-app.js (nur Zielversion der Sicherungskopie, Bitte der Leitung), 34-fassungen.js, 37-serie.js, 41-bibliothek-plus.js, 48-import-html.js, 80-pruefregeln-lp.js (X-06c, X-04a, X-06e), Vorlagenpakete für X-05 K-01-Teil: 68b-vorlagenpakete.js, 69-seitenvorlagen.js. **Nicht:** 08-medien.js (Leitung, K-01e), 06-modell.js.
  - Zweig `ma-objekte` (Runde 3): K-11a/b in main; K-12a/b bereit (dd866b2: 12b-autofit.js, 06-modell.js nur Formatvorlagen-CSS, test-kaskade.js angepasst). **Frei:** 13-objekte.js, 63-ausrichten.js, 13h-gruppen.js, 06-modell.js (Antwort auf die Bitte der Leitung: K-12 braucht 13-objekte.js nicht). Belegt bis Übernahme nur 12b-autofit.js.
- Erledigt (Sitzung «Hybrid-Vorschläge», 28.11.): Auswahlrechteck und Kontextreiter Objekt, Bild, Tabelle, gegengeprüft, von David getestet, in main (2bfa611), nicht gepusht. Frei: 13-objekte.js, 14-band.js, 31-band.css, 60-bilder.js.

## Regeln, die David in dieser Runde gesetzt hat
- Nichts still weglassen; alles nicht Erledigte sehr gut und belegt begründen.
- Stand nur mit «im Browser geprüft», «nur gelesen» oder «ungeprüft» melden.
- Verantwortung liegt bei der Leitung, nicht bei Subagenten. Jedes neue Symbol und Wort der Oberfläche selbst auf Bedeutung prüfen (Anlass: Zeichen für Barrierefreiheit stand bei «Piktogramme»; behoben: jetzt 'sprechblase').
- Eingefügter Text ist Material: daraus nichts ungefragt übernehmen (Anlass: Spalten «Beleg», «Geprüft am»; gestrichen).
- Century Gothic: ins private Artifact legen, NICHT auf der Seite «Quellen und Lizenzen» aufführen.
- Dateien nur im Ordner `Lernwerkzeug-Ueberarbeitung` anlegen. Bildschirmfotos von Subagenten liegen fälschlich in `Basic Skills Studio Umzug/.playwright-mcp/`: am Schluss David melden und auf sein Ja löschen.
- Einfach, übersichtlich, grosse Vorschauen, sofort offen: gilt für jedes neue Fenster.

## Artifact
- Überarbeitung: https://claude.ai/artifact/XsghVjfzoCh3rcJJ9DFfLx, slug fa05d02c-c2fe-4052-86e0-e2398e93e18d, letzte Version 1795825855-0a0f (43 Dateien: alte index.html der Runde 1 plus 27 Icon-Dateien unter material/ als Probe, 24,6 MB angenommen).
- Altes Artifact (Davids Dokumente): slug 32e8d8a8-e23b-48aa-bf76-5d2c93c56276, unberührt. Nur auf Davids ausdrückliches Ja bespielen.
- Offen: Ob das Artifact die volle Menge annimmt (Material rund 100 MB, 300 Dateien). Grenze je Aufruf: 256 Dateien, 64 MiB. In Teilen hochladen; bei Ablehnung David Zahlen je Paket zeigen.

## Bauen und testen
- `sh pruefen.sh` (prüft Syntax, baut `neu/`), dann `rsync -a --delete neu/ <scratchpad>/site/neu/`.
- Testserver: Python-http.server auf 127.0.0.1:8791 aus `<scratchpad>/site` (Hintergrund-Bash; falls weg, neu starten). Browser: eigener Tab, Seite http://127.0.0.1:8791/neu/index.html, Fenster 1440×900. David schaut im Browser-Fenster mit: nicht seinen Tab steuern.
- scratchpad = /private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/634c49d0-f7bd-4d97-9808-ee6f45ead3a2/scratchpad
- `bauen.py` nimmt `lib-neu/`, `schriften-neu/`, `material/` mit und setzt `material/verzeichnis.json` aus `material-bau/verzeichnis/*.json` zusammen.
- Sicherungen: `src-original` (vor Runde 1), `src-runde1`, `src-runde2`.

## Subagenten (Stand beim Schreiben)
| Aufgabe | Modell | Id | Stand |
|---|---|---|---|
| Kern Material-Fenster | Opus | a6781571d0f925a3c | läuft: «Nachbesserung 2» (Umbau: bildschirmfüllend, grosse Kacheln, Abschnitte, Farbkarte) |
| Piktogramme und Emojis | Sonnet | a46bae3410f05cbf9 | läuft |
| Figuren, Cliparts, Muster | Sonnet | a7d1052ff8f451052 | läuft |
| Vorlagen Editor (Modell, Dialog, Schriften) | Opus | a610de29f78b3078f | läuft |
| Vorlagen Exporte | Opus | a6a4c97f5feee1ee2 | läuft |
| Vorlagen Daten (Pakete, Varianten) | Opus | a1d0e0bb7b2b8a08b | läuft |
| Icons, eigenes Material, Beigaben, Diagramme, Formen, Vorlagen-Auswertung | | | fertig, Berichte liegen vor |

## Im Browser geprüft (Leitung, Chromium, lokale Testkopie)
- Material-Fenster öffnet, Reiter Icons zeigt 40 030 Treffer, Suche «Haus» → 819 Treffer, Icon einfügen setzt das Bild auf die Seite, Schwebe-Auswahl «Fotos» zeigt 10 Bilder, Reiter Formen zeigt 101 Einträge (nach meinem CSS-Fix), keine Konsolenfehler.
- Noch NICHT geprüft: alles nach «Nachbesserung 1 und 2» des Kerns, Diagramme/Mermaid/Schaubilder im gebauten Werkzeug, neue Formen einfügen, Exporte (PDF, Word, PowerPoint) mit Material und neuen Formen, Farben anwenden, «Im Web suchen», Quellenzeile, Seite «Quellen und Lizenzen», Tempo beim Start, Piktogramme, Emojis, Figuren, Muster, alle Vorlagen.

## Nächste Schritte
1. Ergebnisse der Subagenten abnehmen: Berichte lesen, bauen, im Browser selbst prüfen (auch Bedeutung von Symbolen und Wörtern), Fehler beheben lassen.
2. Neue Dateien in `src/REIHENFOLGE.json` eintragen (68b-vorlagenpakete.js, 68c-vorlagenpakete-daten.js, zugehöriges CSS), Schriften der Varianten in die Lizenzliste des Material-Moduls.
3. Stufe 1 veröffentlichen: Material mit umgebautem Fenster. David testen lassen.
4. Stufe 2: Vorlagen. Jede Miniatur ansehen, schwache Varianten neu bauen lassen, Exporte der drei Originale prüfen.
5. Zwei unabhängige Gegenprüfungen (Opus): bekommen nur `AUFTRAG.md` und den Code, nicht die Berichte; Ergebnis ungekürzt als Datei an David.
6. `AUFTRAG.md` Stand je Punkt eintragen, `AENDERUNGEN.md` um Runden 2 und 3 ergänzen, Merkzettel im Memory aktualisieren.
7. Begründet offen (bisher): gestrichelte Linie als Form (Datenmodell ohne Strichart, `42-export-pptx.js:577`), Material Symbols «rounded» (6,4 MB), Simple Icons (Markenrecht, nicht geladen), Mermaid-Mengenfluss (Parserfehler bei Umlauten), Live-Fotosuche (Artifact blockt fremde Server), Schriften/Karten/Ton/Video/Animation aus Davids Liste (im Plan «nicht drin», David nochmals vorlegen), Text-Ordner aus `inhalte` (Karteikarten usw.: David fragen).

## Nachtrag 28.11.2026, ca. 01:42 (nach dem Komprimieren, Uhrzeit geschätzt)
- Artifact Überarbeitung: Version 1795826561-20db, 320 Dateien. Das ganze Material (JSON, Lizenzen, 177 eigene Bilder) ist hochgeladen und angenommen (gemessen). index.html dort ist noch die alte der Runde 1.
- Fertig gemeldet: Piktogramme/Emojis (a46bae3410f05cbf9), Figuren/Muster (a7d1052ff8f451052), Vorlagen-Daten (a1d0e0bb7b2b8a08b, 55 Pakete, im Werkzeug ungeprüft).
- Läuft: Kern Nachbesserung 2 (a6781571d0f925a3c), Vorlagen Editor (a610de29f78b3078f, hat zwei Punkte vom Daten-Paket erhalten), Vorlagen Exporte (a6a4c97f5feee1ee2), Vorprüfer Diagramme/Formen/Exporte (a4756bc2dfc068af4, Bericht nach pruefung/vorpruefung/bericht.md), Mulberry eindeutschen (a9727a544fd53cf72), Muster/Clipart/Bioicons eindeutschen (a0806c27d7290da59). Nach den Übersetzungen: material neu bauen und die geänderten JSON nochmals hochladen.
- REIHENFOLGE.json: 68b-vorlagenpakete.js, 68c-vorlagenpakete-daten.js und css/68b eingetragen; Bau läuft durch (9,99 MB).
- Im Browser gesehen (Leitung, 1440×900): umgebautes Material-Fenster füllt den Bildschirm, Fotos nach Lernsituation in Abschnitten mit grossen Kacheln, Farbkarte mit Dokumentfarben, Basix und einer Palette, Piktogramme und Muster werden gezeigt, keine Konsolenfehler.
- Eigene Befunde für den Kern (noch nicht gemeldet, erst nach dessen Bericht): Reiterleiste links ist mittig statt linksbündig gesetzt (unruhig); Fenster blendet sichtbar langsam ein (Davids Wunsch: springt direkt auf, Zeit messen); Text der Farbkarte ohne Dokument holprig («Gilt für: nichts …»); Muster «Architect» wirkt leer.
- David vorlegen: Im Paket eigene Bilder liegen auch als «verworfen» benannte Bilder (6 Stück) und «muster-kand»: drin lassen oder raus?
- Neuer Massstab M14 (AUFTRAG.md): «klar, verständlich, logisch, bedacht und selbstdenkend, damit es nicht stört».

## Nachtrag (ca. 01:50, Uhrzeit geschätzt)
- Neue Wünsche M15 (elf Material-Knöpfe in der Werkzeugleiste links), M16 (Lizenzen generell aus der Oberfläche), M17 (verworfene Bilder bleiben drin): in AUFTRAG.md.
- Leitung hat selbst gebaut: 58-werkzeugleiste.js/.css (Kopf in Dreierreihen, darunter elf Zeilen Symbol + Wort, Breite 146 px, unter 1100 px Fensterbreite nur Symbole), Lizenz-Knöpfe aus 14-band.js und 16-rahmen.js entfernt, Befehl lizenzen.zeigen aus 58-vorrat.js entfernt. Abweichung von der Absprache: Wort NEBEN statt unter dem Symbol (unter dem Symbol wären es 831 px Höhe, passt nicht in ein 900er-Fenster). David gemeldet.
- Im Browser gesehen: Leiste steht, alle Wörter ganz lesbar. NICHT in Ordnung: Schwebe-Auswahl öffnet unter statt rechts vom Knopf, zeigte «Farben» beim Überfahren von «Fotos» (unklar), Kacheln leer, dazu Meldung «Öffne zuerst ein Dokument …» obwohl eines offen ist. Nach dem Bericht des Kerns erneut prüfen (Auftrag B an den Kern ist gesendet).
- Achtung Browser: Subagenten übernehmen fremde Tabs (tab-5 wurde von einem Übersetzer umgeleitet). Eigener Tab der Leitung: tab-6; vor jeder Prüfung URL kontrollieren. Hintergrund-Tabs drosseln Animationen: «langsames Einblenden» kann ein Messfehler sein.

## Nachtrag (ca. 01:53, Uhrzeit geschätzt)
- M15 geändert auf Davids Wunsch («einzeiliger … nur die symbole … damit es schmal bleibt»): Werkzeugleiste ist wieder eine Spalte, 40 px breit, 20 Knöpfe zu 28 px, nur Symbole; im Browser gemessen: Inhalt 646 px, Platz 648 px bei 1440×900, nichts abgeschnitten. Bei niedrigerem Fenster rollt die Leiste (ungeprüft).
- Offen: Die elf Material-Knöpfe haben keinen sichtbaren Namen ausser dem Titel der Schwebe-Auswahl. Wenn die Schwebe nicht kommt, fehlt ein Tipp: nach Abnahme der Schwebe entscheiden (Tipp rechts mit 600 ms oder Titelzeile der Schwebe).
- Offen: Beim Laden der Seite erscheint in der Bibliothek die Meldung «Öffne zuerst ein Dokument oder lege ein neues an.» (16-rahmen.js:19 oder 17-panel.js:289). Ursache ungeklärt; kann auch von Tastendrücken eines Subagenten im selben Tab kommen. Nachprüfen, wenn keine Subagenten mehr im Browser arbeiten.

## Nachtrag (ca. 01:57, Uhrzeit geschätzt)
- M19/M20 gebaut (Leitung): rechte Leiste 190 px (Gerüst --b, 03-glas.js min 190, alte gemerkte 230/240 werden nicht übernommen), drei Symbol-Reiter (regler, warnung, funken) mit Überschrift im Blatt, Reiter «Claude-Hilfen» (LW.hilfePanel in 92-hilfe.js), Befehl hilfe.fenster öffnet den Reiter statt des Fensters. Im Browser gesehen: Breite 190 gemessen, Reiter Claude zeigt drei Hilfen + Schalter, Knopf oben öffnet den Reiter, kein Dialog, keine Konsolenfehler. Lokal ist Claude nicht verfügbar: das Starten einer Hilfe ist UNGEPRÜFT (geht nur im Artifact).
- Seitenränder jetzt untereinander (CSS mit höherer Spezifität, nach dem Bau noch nicht angesehen).
- Mulberry eingedeutscht (a9727a544fd53cf72 fertig; 30 unsichere in material-bau/werkzeug/mulberry-unsicher.txt; rund 3250 Namen ohne Bildvergleich). Geänderte Dateien mulberry-01..08, mulberry.index, verzeichnis.json müssen neu hochgeladen werden.

## Nachtrag 02:02 (gemessen mit date)
- Davids Rüge: Leitung muss die Subagenten beaufsichtigen, nicht nur warten. Gemessen 02:01: Kern, Vorlagen-Editor, Vorlagen-Exporte ohne Dateiänderung seit 01:34–01:37; Vorprüfer ohne Datei im Ordner pruefung/vorpruefung; nur der Übersetzer (a0806c27d7290da59) schreibt. Statusabfrage an alle vier gesendet (02:01). Wächter läuft (Hintergrund-Bash, 4 Minuten). Kommt bis dahin keine Antwort und keine Dateiänderung: Subagent als hängend behandeln, Arbeit aus dem Dateistand übernehmen oder neu vergeben (dabei den Auftrag aus MATERIAL-REGELN.md / VORLAGEN-REGELN.md und die offenen Punkte A, B, C mitgeben).
- M21 (Oberfläche als Ganzes): Analyse und Vorschlag liegen bei David (Schiene weg, Reiter Material und Export weg, doppelte Knöpfe in Einfügen weg, Knopf Claude-Hilfen oben weg). Noch kein OK, nichts gebaut.

## Nachtrag 02:05 (gemessen): SCHWERER FEHLER in den Daten
- Gemessen mit material-bau/werkzeug/namen_pfadpruefung.py über alle Material-Dateien (54 645 Einträge mit Pfaden): 1280 echte defekte Pfade. bioicons 817, openclipart 127, patternmonster 116, lucide 115, bootstrap-icons 88, heroicons-solid 12, heroicons-outline 5. (Die 177 Treffer bei eigene-fotos/-illustrationen sind falscher Alarm: Feld d ist dort ein Dateipfad.) Piktogramme, Emojis, übrige Icon-Pakete, Kenney, Hero Patterns, Peeps, Doodles, Natural Earth: 0.
- Ursache: Rundner zerstört Bogen-Flags bzw. verschluckt Zahlen. Diese kaputten Daten liegen auch schon im Artifact (Version 1795826561-20db).
- Reparatur vergeben: Figuren-Bauer a7d1052ff8f451052 (wieder aufgenommen: bioicons, openclipart, patternmonster; dazu Openclipart 579 berichtigen, 599 und 328 entfernen) und neuer Subagent acc611477899cddf8 (alle Icon-Pakete). Danach: selbst nachmessen (0 Defekte), Stichprobe ansehen, alle geänderten JSON neu hochladen.
- Übersetzer a0806c27d7290da59 fertig: Namen/Kategorien deutsch (Pattern Monster 77 → 16 Kategorien, Bioicons 35 → 28). David vorlegen: politische Aufkleber in Openclipart («No TERFs», «Mansplaining», «Anti-KI», «Banned books») drin lassen oder raus; englischer Text in Gefahrenzeichen (Bioicons 1158–1200).
- Lehre für die Abnahme: Die Selbstprüfungen der Bauer («0 Probleme», «alle s wohlgeformt») haben den Fehler nicht gefunden. Leitung muss nach jedem Datenpaket selbst mit einem unabhängigen Leser messen und Bilder ansehen.

## Nachtrag 02:15 (ungefähr; gemessen zuletzt 02:05)
- Vier hängende Subagenten gestoppt (Kern a6781571…, Vorlagen-Editor a610de29…, Vorlagen-Exporte a6a4c97f…, Vorprüfer a4756bc2…): 30 Minuten ohne Dateiänderung, keine Antwort auf Statusabfrage.
- Neu vergeben: Material-Fenster fertigstellen aa1103602b4372175 (Opus; A Lizenzen raus, B Schwebe rechts vom Anker, C Befunde), Vorlagen-Dialog a24c44968e8844d09 (Opus), Vorlagen-Exporte a946eb49e5f9465c9 (Opus), Prüfer Bedienung/Zahlenfelder a757df4d001c479f0 (Sonnet, Bericht laufend nach pruefung/vorpruefung/bericht.md). Alle neuen arbeiten mit Playwright, nicht mit dem Browser-Pane. Reparatur der Daten: a7d1052ff8f451052 (Figuren, Muster, Cliparts) und acc611477899cddf8 (Icons) laufen.
- Aufsicht: alle 6 Minuten Dateistände messen (Wächter im Hintergrund). Wer 12 Minuten nichts schreibt und nicht antwortet: stoppen, neu vergeben.
- M21: Spezifikation geschrieben (OBERFLAECHE-SPEZIFIKATION.md, nach screenspec, Vorlage und Schreibweise gelesen). David hat den Umbau freigegeben. Abweichung A5 (Importe gehören in die Bibliothek statt in die Ansicht Export) David vorlegen. Bau durch die Leitung: 14-band.js, 16-rahmen.js, Gerüst, CSS.
- M22: Ursache Seitenränder: zeichnePanel baute das Blatt nach jeder Änderung neu, Schutz galt nur für Felder mit id. Behoben (kein Neuzeichnen, solange ein Feld des Blatts den Fokus hat; Nachzeichnen beim Verlassen). Im Browser geprüft: 3× hoch, 2× runter, Tab ins nächste Feld, Wert im Dokument 21.

## Nachtrag (nach 02:15): M21 gebaut, Icons repariert
- M21 gebaut (Leitung): Schiene aus dem Gerüst entfernt (16-rahmen.js toleriert das), Reiter Material und Export und fünf doppelte Knöpfe in Einfügen nicht mehr im Band (14-band.js: LW.BAND bleibt vollständig für die Befehlssuche, r.verborgen/t.verborgen), Knopf Claude-Hilfen im Kopf weg, Pfad im Funktionsverzeichnis mit Rückweg, neuer Knopf «Zurück zu «Titel»» in Bibliothek und Funktionsverzeichnis.
- Im Browser geprüft (1440×900): Bibliothek ohne Schiene; Editor mit 7 Reitern (Start, Einfügen, Gestaltung, Verweise, Felder, Prüfen, Ansicht); Einfügen zeigt 13 Knöpfe; «Bibliothek» im Pfad → Bibliothek; «Zurück zu «Leistentest»» → Editor; «Exportieren» → Export, Pfad «Bibliothek › Leistentest › Export», Titel → Editor; Funktionsverzeichnis: Pfad «Bibliothek › Funktionsverzeichnis», Rückweg geht; LW.BAND hat weiter 9 Reiter; 248 Befehle; keine Konsolenfehler.
- UNGEPRÜFT bei M21: ob «Befehle suchen» die entfernten Knöpfe (SmartArt, Bilder, Export-Befehle) im Fenster wirklich listet; schmale Fenster; Präsentation; Modus Vorschau Lernende; gemerkter alter Zustand (Reiter «Material» gemerkt, Bereich «links» gemerkt).
- Icons repariert (acc611477899cddf8): Ursache Regex-Rundung ohne Pfadzerlegung (icons_bauen_alt_defekt.py Z. 29–63); gegen Rohdaten 652 statt 220 betroffene Icons (viele lesbar, aber falsch); alle 39 980 neu gebaut, Beweis gegen Rohdaten 0 Fehler. Leitung selbst nachgemessen: 54 418 Einträge mit Pfaden, 0 unlesbar (alle Pakete). ABER: «lesbar» heisst nicht «richtig»; darum Piktogramme/Emojis gegen Rohdaten: Subagent ac36a704ecd498415. Figuren/Muster/Cliparts: a7d1052ff8f451052 (Vergleich gegen Rohdaten im Auftrag).
- Danach neu hochladen: alle Icon-JSON (22 Dateien), mulberry-*, bioicons-*, openclipart-*, patternmonster, heropatterns, verzeichnis.json.

## Nachtrag 02:16 (gemessen), vor dem zweiten Komprimieren: WAS JETZT ZU TUN IST
Laufende Subagenten (alle mit Playwright, nicht mit dem Browser-Pane):
- aa1103602b4372175 Material-Fenster fertig (Lizenzen raus, Schwebe rechts vom Anker, Befunde); schrieb zuletzt 02:12.
- a24c44968e8844d09 Vorlagen-Dialog; Bestandsaufnahme in aenderungen/runde3-editor.md (02:08).
- a946eb49e5f9465c9 Vorlagen-Exporte; aenderungen/runde3-exporte.md (02:11), 42-export-pptx.js 02:13.
- a757df4d001c479f0 Prüfer Bedienung/Zahlenfelder; um 02:15 noch KEINE Datei in pruefung/vorpruefung: beim nächsten Wächter ohne Datei stoppen und neu vergeben.
- a7d1052ff8f451052 Reparatur bioicons/openclipart/patternmonster gegen Rohdaten (schreibt Vergleichsbilder).
- ac36a704ecd498415 Prüfung mulberry/openmoji/fluent/twemoji gegen Rohdaten (material-bau/roh/pikto-pruefung/bericht.md).
- Wächter: Hintergrund-Bash bztueay5p (7 Minuten). Danach jeweils neuen Wächter starten, solange Subagenten laufen.
Eigener Browser-Tab der Leitung: tab-6 (Claude Browser), 1440×900, URL vor jeder Prüfung kontrollieren.
Reihenfolge danach:
1. Je Bericht: lesen, `sh pruefen.sh`, rsync, SELBST im Browser prüfen (auch Bedeutung jedes Symbols und Worts), SELBST Daten nachmessen (namen_pfadpruefung.py über alle Pakete; Vergleich gegen Rohdaten verlangen).
2. Geänderte Daten neu hochladen (Icons 22 Dateien, mulberry-*, bioicons-*, openclipart-*, patternmonster, heropatterns, verzeichnis.json), dann index.html und lib/, schriften/ (Stufe 1). Artifact fa05d02c-c2fe-4052-86e0-e2398e93e18d, letzte Version 1795826561-20db, vorher list_files.
3. David im Artifact testen lassen (Claude-Hilfen aus der rechten Leiste gehen nur dort).
4. Vorlagen: jede Miniatur selbst ansehen, Exporte der drei Originale.
5. Zwei unabhängige Gegenprüfungen (Opus, nur AUFTRAG.md und Code), Bericht ungekürzt als Datei.
6. AUFTRAG.md je Punkt mit Stand-Wort füllen (M1–M22, V1–V12), AENDERUNGEN.md, Memory-Merkzettel.
Offene Fragen an David: politische Aufkleber in Openclipart drin oder raus; Importe nur in der Bibliothek in Ordnung (Abweichung A5); «Punkte/Nummern» in der rechten Leiste eng; Bildschirmfotos in Basic Skills Studio Umzug/.playwright-mcp/ löschen (nur auf sein Ja); altes Artifact (R1) nur auf sein Ja.

## Nachtrag 02:22 (gemessen): URSACHE der hängenden Subagenten gefunden
- Gemessen: alle vier Subagenten mit Playwright standen 6 bis 12 Minuten in einem Playwright-Aufruf; der ohne Browser lief. Es gab EINEN gemeinsamen Test-Browser (ms-playwright-mcp). Nach dem Schliessen dieses Browsers liefen alle vier innert Sekunden weiter.
- NEUE REGEL: Subagenten nutzen KEINEN Browser mehr (weder Playwright noch Pane). Sie bauen, schreiben Berichte mit «gebaut, ungeprüft» und Prüfanweisung. Im Browser prüft nur die Leitung (tab-6), nacheinander. Nicht mehr abbrechen, bevor die Ursache gemessen ist (letzter Zeitstempel und letzter Werkzeugaufruf in tasks/<id>.output).
- Prüfer a757df4d001c479f0 gestoppt (vor dem Fund). M22-Prüfung (Zahlenfelder/Fokus in allen Fenstern) macht die Leitung selbst: Sonde window.lwProbe (stepUp + input/change, prüft ob Feld Fokus behält). Rechte Leiste Seitenränder: 4 Felder ok.
- Piktogramme/Emojis Zahlenvergleich gegen Rohdaten (Bericht material-bau/roh/pikto-pruefung/bericht.md, nur gelesen): 11 480 Einträge, 0 Abweichungen; Bildvergleich offen.

## Nachtrag 02:28 (gemessen): Abnahme durch die Leitung nach Fertigmeldungen
Fertig gemeldet (alle ohne Browser, «gebaut, ungeprüft»): Material-Fenster aa11… (aenderungen/runde2-kern.md, Nachbesserung 3), Vorlagen-Dialog a24c… (runde3-editor.md), Vorlagen-Exporte a946… (runde3-exporte.md, Abschnitt 4 = Sollwerte für meine Prüfung), Figuren-Reparatur a7d1… (runde2-figuren.md). Läuft noch: ac36a704ecd498415 (Bildvergleich Piktogramme/Emojis, ohne Browser).
IM BROWSER GEPRÜFT (Leitung, tab-6, 1440×900, Bau 10 007 182 Bytes):
- Schwebe an der Werkzeugleiste: alle 11 Arten rechts der Leiste, Titel «<Art>: häufig genutzt», je 10 gefüllte Kacheln, Fuss «Alle <Art> zeigen …», kein Toast. Echtes Überfahren bei Formen und Farben gesehen. Klick auf Stern fügt Form ein (42 × 40 mm).
- Material-Fenster: öffnet per Klick auf Leistenknopf; in allen 12 Reitern kein Lizenz-/Quellenwort; Reiter «Im Web suchen» zeigt 30 Plattformen ohne Lizenzsätze.
- Vorlagen-Fenster: 55 Karten; 3 Original, 12 ähnlich, 12 kontrastierend, 12 «anderes Design», 16 «eigenes Design» (Freie Designs); alle Miniaturen durchgescrollt und gesehen (klein, 342 px), alle gefüllt und unterscheidbar. «FaBe Arbeitsdossier» (Original) angewendet: Toast mit «Rückgängig», Schrift Century Gothic, Ü1 20 pt #5B3A29, Linie 3 pt #976B3F, Einzug 7,62 mm.
- M22 Zahlenfelder (Sonde stepUp + input/change): rechte Leiste Seitenränder 4/4, Formatvorlagen-Fenster 11/11, Schaubild-Fenster 1/1 halten den Fokus.
- Kein Toast «Öffne zuerst ein Dokument …» beim Laden (zweimal geladen).
DATEN SELBST GEMESSEN: 92 828 Einträge, 269 588 Pfade, 0 defekt (6 Treffer in *.index.json sind Namen, kein Pfad); ungültige Hexfarben 0 in 54 974 Einträgen mit s. Vergleichsbögen roh/neu je 40 für bioicons, openclipart, patternmonster selbst angesehen: gleich (Bioicons: Achsenbeschriftung fehlt, weil <text> nicht übernommen wird).
BEFUNDE / OFFEN:
- Icons: Reiter sagt 40 030, Zeile im Fenster «22 426 Einträge in 97 Abschnitten»: Widerspruch, Ursache ungeprüft.
- Präsentations-Karten im Vorlagen-Fenster sind bei einem Dokument abgeblendet («Nur für Präsentationen»); Miniatur dadurch schwer zu sehen. David zeigen.
- UNGEPRÜFT: Exporte (Word/PDF/PowerPoint) der drei Originale; Zeiten beim Aufspringen des Material-Fensters; Rückgängig der Vorlage; Präsentations-Vorlage anwenden; Zahlenfelder in Tabelle, Bild, Form, Diagramm, Übergänge, Animationen, Kopf-/Fusszeile, Beamer, PDF-Werkstatt; Befehlssuche; schmale Fenster.
- material-bau/werkzeug/test-kern.js erwartet noch die entfernten Lizenz-Befehle (angepasste Kopie im Scratchpad test-kern-n3.js).
- Entscheid David: Vertragsfeld «Vorlage je Layout» (Titelfolie 48 pt, Abschnittsfolie 60 pt + Kicker fehlen); politische Aufkleber Openclipart (346252, 345755, 355222, 355518, 355223, 355239, 355398) und fünf Kinderfiguren (348532, 348534–348537); Hinweis: im Reiter «Im Web suchen» steht nichts mehr zu Nutzungsbedingungen.
- Openclipart: 267196 (Firmenlogo) und 314125 (reale Person) entfernt, jetzt 635.
NÄCHSTE SCHRITTE: Exporte prüfen (Blob abfangen statt herunterladen), restliche Zahlenfelder, dann Daten + index.html ins Artifact fa05d02c… hochladen (vorher list_files), dann zwei Gegenprüfungen (ohne Browser).

## Nachtrag 02:29 (gemessen): Exporte, erster Durchgang
Im Browser geprüft (Leistentest mit Paket «FaBe Arbeitsdossier», ein Absatz + Stern; LW.herunterladen abgefangen, mit JSZip gelesen): export.pptx, export.docx, export.pdf liefern je eine Datei, Toast «… ist gespeichert», keine Fehlermeldung. PPTX: 41 Teile, Themenschrift Century Gothic (major/minor), Stern als prst="star5", kein x-lwm. DOCX: Heading1 = Century Gothic, sz 40, Farbe 5B3A29, pBdr bottom sz 24 976B3F, ind left 432 hanging 432, numPr (entspricht Soll in runde3-exporte.md Abschnitt 4).
UNGEPRÜFT: PDF-Inhalt (16 380 Bytes, Schriften komprimiert, nicht lesbar ohne Entpacken; Seitenbild nicht angesehen); Exporte mit vollem Testdokument (Ü1–Ü3, Tabelle, Kästen, Zitat, Fusszeile), Pakete basix-pro und ls101-praesentation; Lage der Linien/Flächen in PowerPoint (laut Bauer nur geschätzt); Öffnen in Word/PowerPoint.
Hinweis zur Sonde: Stub für LW.herunterladen muss ein Promise zurückgeben, sonst melden die Exporte fälschlich «konnte nicht erstellt werden».

## Nachtrag 02:33 (gemessen): Davids Entscheide E1–E3, weitere Zahlenfelder
- David: «1 RAUS 2 OK3 JA» (in AUFTRAG.md als E1–E3). Frage «jetzt ins Artifact hochladen?» ist NICHT beantwortet: nicht hochladen, bevor er Ja sagt oder die Prüfung fertig ist.
- E1 erledigt: 12 Einträge aus material/openclipart-01/-02.json, openclipart.index.json entfernt, material-bau/verzeichnis/figuren.json auf 623 (351 + 272). Gemessen: keine der 12 Nummern mehr in material/ und src/; Index stimmt mit Teilen überein. Im Browser geprüft: Reiter Illustrationen 2841 (vorher 2853); Suche «Mansplaining», «non-binary», «Pronomen» je 0 Treffer. (Suche «TERF» gibt 84 Treffer: Teilwort in anderen Namen, kein entfernter Eintrag.)
- E2 vergeben: Subagent a36f64a51c0cd93c4 (Opus, OHNE Browser) baut Vertragsfeld «Vorlage je Layout»; Bericht als «Nachtrag: Vorlage je Layout» in aenderungen/runde3-editor.md. Danach: pruefen.sh, rsync, selbst im Browser prüfen (Präsentation anlegen, ls101-praesentation anwenden, Titelfolie 48 pt, Abschnittsfolie 60 pt + Zusatzzeile, PPTX-Export lesen).
- M22 weiter im Browser geprüft: Diagramm einfügen (1 Feld), Lage und Grösse (5 Felder), Form bearbeiten (2 Felder) halten den Fokus. Ohne Zahlenfelder: Kopf-/Fusszeile, Form einfügen, PDF und Drucken, Vorführen, Beamer, PDF-Werkstatt, Band. UNGEPRÜFT: Tabelle einfügen und Zeilenabstand (Sonde bekommt keine Schreibmarke in den Text: Befehl meldet «Setze zuerst die Schreibmarke in einen Text»; von Hand mit Tastatur prüfen), Übergänge und Animationen (nur in Präsentationen).
- Schmale Fenster: bei 800 px Breite öffnet das Material-Fenster sauber (Reiter als Symbole); der Editor ist bei 800 px links abgeschnitten (gesehen, nicht weiter untersucht).

## Nachtrag 02:35 (gemessen): Upload freigegeben, aber ANGEHALTEN
- David: «Ja, dann hochladen» (nach Prüfung von «Vorlage je Layout»).
- list_files Artifact fa05d02c… Version 1795826561-20db: 320 Dateien. Vergleich mit neu/: 29 neu (Schriften inkl. Century Gothic, lib/mermaid.min.js), 47 geändert (index.html + 46 Material-Dateien), 0 nur im Artifact. Stapellisten: scratchpad/upload-1.json, upload-2.json (je 36,2 MiB, ohne index.html); VOR dem Hochladen neu erzeugen (pruefen.sh, dann Vergleich), weil sich Daten noch ändern.
- ANGEHALTEN: Subagent ac36a704ecd498415 (Piktogramm-Prüfung) hat um 02:32 material/mulberry-*, openmoji-*, fluent-*, twemoji-* neu geschrieben, ohne Bericht (letzter Bericht 02:15). Nachfrage gesendet. Erst wenn sein Bericht da ist: alle Pakete selbst neu messen (Pfade, Hexfarben, Anzahl je Paket gegen verzeichnis), dann hochladen.
- Läuft: a36f64a51c0cd93c4 («Vorlage je Layout»). Wächter im Hintergrund (9 Minuten).

## Nachtrag 02:40 (gemessen): Daten hochgeladen, Seite noch nicht
- Piktogramm-Prüfung ac36… fertig: echte Defekte gefunden und repariert (nur Feld s: mulberry 53, openmoji 395, fluent 5, twemoji 2 Einträge; Ursachen in pikto_lib.py: vererbter Strich verworfen, fast geschlossene Bögen weggerundet, Fettschrift verloren, Transformationen zu grob gerundet). Bericht material-bau/roh/pikto-pruefung/bericht.md. Leitung selbst gemessen nach Neubau: 54 912 Einträge, 269 457 Pfade, 0 defekt, 0 ungültige Hexfarben, Verzeichnis = Teile (39 Pakete), grösste Datei 2,97 MB. Kontaktbögen openmoji und mulberry (je 60 Paare grösster Abweichung) selbst angesehen: gleich. Fluent/Twemoji-Bögen nicht angesehen.
- OFFEN für David: Mulberry ist auf ganze Einheiten gerundet; bei 2- bis 3-facher Vergrösserung kleine Knicke sichtbar (gross-mulberry-1..4.png). Feiner runden kostet +4,9 MB und sprengt das Budget von 40 MB für diese vier Pakete; ginge nur mit Verzicht (z. B. Emoji-Hauttöne) oder mehr Budget. 28 Mulberry-Textsymbole in Arial statt Originalschrift.
- HOCHGELADEN ins Artifact fa05d02c… (2 Stapel, 80 Dateien, je 40,4 MiB): Version jetzt 1795830035-7e87, 349 Dateien. Enthalten: alle geänderten Material-Dateien, verzeichnis.json, schriften/ (inkl. Century Gothic), lib/mermaid.min.js. NICHT hochgeladen: index.html (dort liegt noch die alte Seite aus Runde 1). Soll-Hashes: scratchpad/upload-soll.json.
- Nächstes: Meldung von a36f64a51c0cd93c4 («Vorlage je Layout») abwarten → pruefen.sh, rsync, im Browser prüfen → index.html hochladen (base_version 1795830035-7e87; falls Material sich nochmals ändert, Vergleich neu) → list_files und Hashes vergleichen → Artifact im Browser öffnen.

## Nachtrag 02:50 (gemessen): E2 abgenommen, ALLES IM ARTIFACT
- E2 «Vorlage je Layout» (Subagent a36f…, Bericht: aenderungen/runde3-editor.md «Nachtrag: Vorlage je Layout»). Im Browser geprüft (lokal): grosse Vorschau zeigt Titelfolie gross und nicht versal sowie «Zusatzzeile»; «Neues Dokument mit dieser Vorlage» legt Präsentation an; Titelfolie Titel = Vorlage titel, 48 pt fett #5B3A29; Layout «Abschnittstitel» auf Folie 2: dunkler Grund, abschnitt-titel 60 pt fett versal #F4EEE7, abschnitt-kicker 25 pt versal gesperrt #C49A6C über dem Titel. PPTX-Export gelesen: sz 4800 b / sz 6000 b cap all F4EEE7 / sz 2500 cap all spc 280 C49A6C, Century Gothic. export_test.js: 72 Prüfungen bestanden.
- BEFUNDE dabei: Platzhalter-Hinweise («Titel eingeben») sind 13 px klein und auf der dunklen Abschnittsfolie kaum lesbar; unter der Folie steht ein Streifen «+4 mm» (Ursache ungeprüft). Rückgängig, Layout zurückwechseln, anderes Paket danach, PDF: ungeprüft.
- OFFEN für David (aus dem Bericht): (a) titel und abschnitt-titel haben ebene 0 → zählen nicht als Überschrift (fehlen in PDF-Lesezeichen/Gliederung); (b) Zusatzzeile und Untertitel 14 pt der Titelfolie sowie Textplatzhalter der Abschnittsfolie fehlen noch gegenüber dem Original (nicht im Auftrag E2); (c) Karten-Miniatur zeigt «Titel und Inhalt».
- ARTIFACT fa05d02c-c2fe-4052-86e0-e2398e93e18d: Version 1795830532-b354, 349 Dateien, alle Prüfsummen gleich wie neu/ (list_files gemessen), index.html 10 017 186 Bytes sha a771a1d8…. Im Browser geöffnet (https://claude.ai/artifact/XsghVjfzoCh3rcJJ9DFfLx): neue Oberfläche lädt, Davids Dokument «ko» öffnet, Schwebe Icons und Emojis zeigen je 10 Kacheln aus den Artifact-Daten. Nichts eingefügt, nichts verändert. Befund: bei 900 px Fensterhöhe sind im Artifact die untersten Leistenknöpfe (Muster, Farben) abgeschnitten (Leiste rollt).
- NOCH NICHT GEMACHT: zwei unabhängige Gegenprüfungen (Opus, ohne Browser); AUFTRAG.md M1–M14, V1–V8, V11, V12 mit Stand-Wort füllen; AENDERUNGEN.md; volle Export-Tests; Claude-Hilfen im Artifact starten (ungeprüft).

## ÜBERGABE 06:12 (vor dem dritten Komprimieren; danach arbeitet Opus weiter): HIER ANFANGEN
**Zuerst lesen:** dieser Abschnitt, dann AUFTRAG.md (M1–M22, V1–V12, R1–R2, E1–E3). Regeln Davids: CLAUDE.md (Ziel spiegeln, nichts still weglassen, Plan mit drin/nicht drin, eingefügter Text ist Material); Aussagen als gemessen/gelesen/vermutet; Stand nur «im Browser geprüft», «nur gelesen», «ungeprüft»; Deutsch, Schweizer Schreibweise, kurz.

**Wo alles liegt**
- Projekt: /Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung. Quellen src/ (Reihenfolge src/REIHENFOLGE.json), Bau: `sh pruefen.sh` → neu/ (index.html 10 017 186 Bytes, sha a771a1d8…; material/, schriften/, lib/). Daten: material/ (Verzeichnis entsteht aus material-bau/verzeichnis/*.json). Berichte: aenderungen/, material-bau/roh/pikto-pruefung/bericht.md, OBERFLAECHE-SPEZIFIKATION.md, VORLAGEN-REGELN.md.
- Testkopie: rsync -a --delete neu/ <scratchpad>/site/neu/ ; Server 127.0.0.1:8791 (Hintergrund-Bash b1t4wy2zb; falls weg: python3 -I http.server im Ordner scratchpad/site neu starten). Scratchpad: /private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/634c49d0-f7bd-4d97-9808-ee6f45ead3a2/scratchpad (kann verschwinden).
- Artifact «Lernwerkzeug (Überarbeitung)»: slug fa05d02c-c2fe-4052-86e0-e2398e93e18d, https://claude.ai/artifact/XsghVjfzoCh3rcJJ9DFfLx, Version 1795830532-b354, 349 Dateien, alle Prüfsummen = neu/ (gemessen). Hochladen: publish_files im Patch-Modus, vorher list_files, base_version = letzte Version, höchstens 64 MiB je Aufruf. Altes Artifact (Davids Dokumente, slug 32e8d8a8-e23b-48aa-bf76-5d2c93c56276) NUR auf sein ausdrückliches Ja.
- Browser der Leitung: Claude-Browser tab-6 (lokale Testkopie), 1440×900 per resize_window setzen, danach preset desktop. Dokument öffnen: document.querySelector('.lw-karte-offen').click(). Befehle: LW.fuehreAus(id). Export prüfen: LW.herunterladen durch Fänger ersetzen, der Promise.resolve(true) zurückgibt, Datei mit JSZip lesen, danach zurücksetzen.

**Arbeitsregeln für Subagenten (gemessen nötig)**
- KEIN Browser für Subagenten (gemeinsamer Playwright-Browser blockierte alle; nach Schliessen liefen sie weiter). Sie bauen und berichten «gebaut, ungeprüft» mit Prüfanweisung; im Browser prüft nur die Leitung.
- Nicht abbrechen, bevor die Ursache gemessen ist (letzter Zeitstempel und letzter Werkzeugaufruf in tasks/<id>.output).
- Jedes Datenpaket nach Fertigmeldung SELBST messen (Pfadleser material-bau/werkzeug/namen_pfadpruefung.py, Hexfarben, Anzahl gegen Verzeichnis) und Vergleichsbilder ansehen. «Lesbar» heisst nicht «richtig»: heute zweimal echte Fehler erst durch Vergleich gegen Rohdaten und Bildvergleich gefunden.
- Keine Lizenz-/Quellenangaben in der sichtbaren Oberfläche. Dateien nur in diesem Projektordner. Kein npx, nichts installieren, python3 -I.
- Es läuft KEIN Subagent und KEIN Wächter mehr.

**Erledigt und geprüft (Kurzfassung; Einzelheiten in den Nachträgen oben)**
- M21 neue Oberfläche, M15/M18 Werkzeugleiste mit 11 Materialknöpfen und Schwebe, M19/M20 rechte Leiste mit Claude-Reiter, M16 Lizenzen raus, Material-Fenster, Vorlagen-Fenster (55 Karten), E1 (Openclipart 623), E2 (Vorlage je Layout), E3. Daten: 54 912 Einträge, 269 457 Pfade, 0 defekt. Exporte Word/PDF/PowerPoint liefern Dateien ohne Fehler.
- M22 Zahlenfelder: 24 Felder in 6 Fenstern halten den Fokus (Seitenränder, Formatvorlagen, Schaubild, Diagramm, Lage und Grösse, Form bearbeiten).

**Offen, in dieser Reihenfolge (Davids letzte Frage: «wielange würde all das dauern?» → geschätzt 1,5 bis 2,5 Stunden; er hat NOCH NICHT gesagt, dass ich starten soll)**
1. Auf Davids Ja: zwei unabhängige Gegenprüfungen (ohne Browser, nur AUFTRAG.md + Code/Daten), Bericht ungekürzt als Datei nach pruefung/.
2. Selbst im Browser: Exporte mit vollem Testdokument (Sollwerte: aenderungen/runde3-exporte.md Abschnitt 4) für basix-pro, fabe-arbeitsdossier, ls101-praesentation; PDF-Inhalt (Schriften, Seitenbild); Zahlenfelder «Tabelle einfügen», «Zeilenabstand» (Sonde bekam keine Schreibmarke), Übergänge, Animationen; Rückgängig einer Vorlage; Befehlssuche; Vorschau Lernende.
3. Befunde beheben: Werkzeugleiste im Artifact bei 900 px Höhe unten abgeschnitten (Muster, Farben); Platzhalter-Hinweise 13 px und auf dunkler Abschnittsfolie kaum lesbar; Streifen «+4 mm» unter der Folie; Icons: Reiter 40 030, Fenster «22 426 Einträge»; Editor bei 800 px Breite links abgeschnitten; Präsentations-Karten bei offenem Dokument abgeblendet; material-bau/werkzeug/test-kern.js erwartet noch Lizenz-Befehle (angepasste Kopie scratchpad/test-kern-n3.js).
4. AUFTRAG.md: M1–M5, M7–M14, M17, M19, M20, V1–V8, V11, V12 mit Stand-Wort und Beleg füllen (10 Punkte haben schon eines); AENDERUNGEN.md ergänzen; neu bauen und hochladen.
5. Claude-Hilfen in der rechten Leiste gehen nur im Artifact: David gebeten, eine zu starten und zu melden (ungeprüft).

**Entscheide, die bei David liegen (noch keine Antwort)**
- Gegenprüfungen jetzt starten?
- titel/abschnitt-titel wieder als Überschrift führen (heute ebene 0, fehlen in Gliederung und PDF-Lesezeichen)?
- Zusatzzeile und Untertitel 14 pt der Titelfolie, Textfeld der Abschnittsfolie auch bauen?
- Mulberry feiner runden (+ rund 5 MB, sprengt 40-MB-Budget der vier Pakete; nur mit Verzicht, z. B. Emoji-Hauttöne)?
- Importe nur in der Bibliothek in Ordnung (Abweichung A5 der Spezifikation)? «Punkte/Nummern» in der rechten Leiste eng. Bildschirmfotos in Basic Skills Studio Umzug/.playwright-mcp/ löschen (nur auf sein Ja). R1 altes Artifact (nur auf sein Ja). Früher offen: Schriften/Karten/Ton/Video aus seiner Liste, Textordner in inhalte.

## Nachtrag Runde 4 (Opus, 28.11.): Prüfung und Korrekturen
- Gegenprüfungen: pruefung/gegenpruefung-1.md, -2.md (Sonnet, ohne Browser). Korrekturen P1–P9 siehe AUFTRAG.md, alle im Browser geprüft (lokale Kopie).
- Im Browser geprüft: Exporte der 3 Originale (Word, PowerPoint, PDF) gegen Sollwerte; Rückgängig/Wiederholen einer Vorlage; Befehlssuche; Vorschau Lernende; Zahlenfelder Tabelle einfügen, Übergang (Sekunden), Animation (Dauer, Verzögerung); Zeilenabstand 1,5 und zurück.
- Offen bei David: Knopf «Claude» oben (M20, beim Umbau M21 entfernt); Titelfolie Zusatzzeile/Untertitel; Überschriften-Ebene titel/abschnitt-titel; Mulberry feiner runden; ein fehlendes Bild t1-f07-1.png; Textordner aus inhalte; .playwright-mcp löschen; R1.

- Entscheid David 28.11.: Claude-Knopf oben bleibt weg («Nein, Reiter reicht»), AUFTRAG.md E4.

## Runde 5 (28.11., Opus): Davids Antworten und Befunde Lernpfad
- David: 2 Titelfolie bauen (Subagent läuft), 3 fehlendes Bild rein (Subagent läuft), 4 Textordner nein; Idee Karteikarten «eher nicht», 5 löschen: erledigt, in ~/.Trash/lernwerkzeug-aufraeumen-0636 (5 Bildschirmfotos vom 28.11. aus .playwright-mcp, 145 Doppel aus neu/; Logs/yml und Dateien vom 25.11. in .playwright-mcp nicht angefasst).
- Lernpfad LS 1.05 (Desktop/BFS/B Unterricht SJ 2026-27/vG MmB 1A/vG LS 1.05/lernpfad/lernpfad-ls105-dossier.html, 5,2 MB, 115 Seiten, 176 img, 271 svg, 456 Felder) im Browser GEMESSEN: «bearbeitbar» (LW.lernpfad.uebernimm) bricht ab: «Seite 2 («karte»): Fussleiste fehlt (div.faden2) …»; «im Original» (35-htmldossier.js) lädt, aber nur «Text ändern» (designMode), keine Gestaltung.
- Vaults: 31-vault-suche.js kann EINEN Ordner (Standard ~/Desktop/BFS/BFS), nur lesen, «Als Zitat einfügen», nur in installierter Mac-App (desktop.fs), nie in echter App geprüft. Vaults gefunden: ~/Desktop/BFS/BFS, ~/Desktop/BFS/Didaktik, ~/Desktop/BFS/BKU1 (hat Ordner Aufgaben); «Vault Aufgaben» unklar → David fragen.
- Plan für «alles bearbeiten wie InDesign» David vorgelegt, wartet auf OK.
- Antworten David: Vault «Aufgaben» = ~/Desktop/BFS/BKU1. Ausgabe des bearbeiteten Lernpfad-Dossiers: PDF (nur PDF gewählt, nicht HTML für Lernende, nicht InDesign).
- Runde 5 erledigt (im Browser geprüft, lokale Kopie): Titelfolie ls101 mit Kicker 10 pt gesperrt / Titel 48 pt / Untertitel 14 pt (PPTX sz 1000 spc 280 cap all / 4800 b / 1400); Bild lernweg-206-t1-f07-1 (Fotos 159, Suche «Gehirn Blitze» findet es). Hochgeladen: Artifact-Version 1795844599-6a6b, 351 Dateien.
- iCloud-Schreibtisch erzeugt Kopien «… 2.jpg» beim Überschreiben (262 in material/eigene, 11 in neu/): byte-gleich geprüft, nach ~/.Trash/lernwerkzeug-aufraeumen-0636/ verschoben. Vor jedem Hochladen: find neu -name "* [0-9].*" löschen, nie hochladen.
- David 28.11.: «Ja, so umsetzen» (Plan Lernpfad frei gestalten + 3 Vaults). Welle 1 gestartet (Sonnet, ohne Browser): Inventar Dossier → pruefung/lernpfad/inventar.md; Editor-Fähigkeiten → pruefung/lernpfad/editor-faehigkeiten.md; Vaults (31-vault-suche.js, 17-panel.js, neue 31-vaults.css) → aenderungen/runde6-vaults.md. Welle 2 danach: Übernahme «frei», fehlende Werkzeuge, PDF mit Feldern; dann Seitenvergleich im Browser (Leitung).
- Runde 6 Stand (Leitung): Welle 1 fertig (pruefung/lernpfad/inventar.md, editor-faehigkeiten.md, pdf-export.md). Vertrag: pruefung/lernpfad/VERTRAG.md (Datei-Besitz!). Welle 2 läuft: Objekt-Grundfunktionen (13-objekte.js …), Rahmen-Gestaltung (10-editor.js zeichneRahmen, 13c-rahmenstil.*), Übernahme frei (49-lp-frei.js, 48-import-html.js), PDF (40-export-pdf.js, 09-feld.js); Vaults läuft noch. REIHENFOLGE.json trägt die Leitung ein.
- Querrollen 800 px: im Browser neu gemessen scrollWidth 800 (A4 und Präsentation mit Abschnittsfolie) → nicht mehr reproduzierbar; keine Änderung.
- Nebensitzung «nicht-eingebaut» (Sonnet + Haiku, nur lesen) auf Davids Wunsch: Bericht kommt nach pruefung/nicht-eingebaut.md.
- Nebensitzung fertig: pruefung/nicht-eingebaut.md (22 nicht, 14 teilweise, 18 eingebaut; Stichprobe .bsdoc bestätigt). David: «zuerst schliesst du deine dinge ab, danach prüfen wir, wie wir das alle aus dem nebengespräch einbauen sollen» → erst Runde 6 fertig machen, dann gemeinsam planen.
- Runde 6 im Browser (Leitung, lokale Kopie): Übernahme «Frei gestalten» LS 1.05: 115 Seiten, ~11 270 Rahmen, 456 Felder, 467 Bilder, Gliederung mit Seitentiteln, 115 gesperrte Seitenhintergründe; Verschieben 95 ms, Rückgängig 82 ms; PDF ganzes Dossier 6 s / 6,9 MB, 64 Checkboxen + 291 Felder (erwartet 360, PDF-Subagent klärt). Von der Leitung behoben: 49-lp-frei.js (srcdoc vor appendChild; neuerRahmen), 10-editor.js (kein Schreib-Hinweis auf benannten freien Rahmen; freie Rahmen lösen keinen «zu voll»-Streifen aus), 13-objekte.js (Rechtsklick «Rahmen gestalten», Schutz LW.befehle), 17-panel.js (panelTeil Rahmenstil). Offen: PDF gedrehter Registertext, Doppelkreise Radio, Radius 4 Werte, gepunktete Kontur blass (PDF-Subagent läuft).
- Offene Entscheide David: Feldwerte ins PDF (heute nein, 97-schutz.js sagt Lernenden «leer»); Opener-Titel als Gliederungsebene 2?

## ÜBERGABE vor dem vierten Komprimieren (Runde 6, 28.11.): HIER ANFANGEN
**Lage:** Runde 6 (Lernpfad frei gestalten + 3 Vaults) ist gebaut und grösstenteils im Browser geprüft, NOCH NICHT hochgeladen. Artifact steht auf Version 1795844599-6a6b (Runde 5). neu/ ist auf dem neuesten Stand gebaut (sh pruefen.sh), Testkopie unter scratchpad/site/neu, Dossier-Kopie scratchpad/site/ls105.html, Server 127.0.0.1:8791 (Bash b1t4wy2zb), Empfänger für Testdateien 127.0.0.1:8792 (Bash bu8lxh7tw, schreibt nach scratchpad/ablage/; PDF-Seite → PNG mit sips).
**Verträge/Berichte:** pruefung/lernpfad/VERTRAG.md (Datei-Besitz), inventar.md, editor-faehigkeiten.md, pdf-export.md; aenderungen/runde6-{vaults,objekte,rahmenstil,lpfrei,pdf,querrollen}.md.
**Im Browser geprüft (lokal):** Übernahme «Frei gestalten» LS 1.05 (115 Seiten, ~11 270 Rahmen, 456 Felder, 467 Bilder, Gliederung, Deckblatt/Wegweiser/Auftrag/Lerncheck optisch nah am Original), Verschieben 95 ms, Rückgängig 82 ms; PDF ganzes Dossier 6 s, 6,9 MB, Felder ausfüllbar, Radiogruppen, Schrittkreise/Nummern/Tabellenfelder richtig; Rahmenstil (Füllung, gestrichelt, Radius, Deckkraft) Editor+PDF; Dialog «Rahmen gestalten» Zahlenfelder behalten Fokus, Abbrechen stellt zurück (einmal blieb Vorschau sichtbar, zweiter Test ok).
**Noch offen (gemessen):**
1. PDF: Daumenregister-Reiter (Textrahmen drehung -90, stil vertikal mitte) ohne Text im PDF; Konsole meldet NICHT «gedrehter Textrahmen ohne gemessene Wörter» → Wörter werden gemessen, aber nicht sichtbar gezeichnet (Inhaltsstrom hat keine gedrehte Matrix). PDF-Subagent (40-export-pdf.js) fand Ursache nicht → selbst in 40-export-pdf.js zeichneSeite den Weg für drehung prüfen.
2. Übernahme: «UNSER BEISPIEL …» und «HEP-SATZ …» (S. 17): Feldkasten-Oberkante schneidet Legende im PDF (Felder liegen im PDF immer oben). Kürzung in 49-lp-frei.js greift nicht.
3. Radiogruppen: Original 41, Modell 36 (5 Gruppen fallen bei der Übernahme zusammen), PDF = Modell (64 + 255 + 36 = 355).
4. Objekte (Gruppen/Sperren/Kopieren/Gummiband/Drehgriff) nur per Logiktest (83/83) und Esc-Auswahl geprüft; Klick auf Gruppenmitglied wählt nicht die Gruppe, wenn per Esc aus dem Text.
5. Vaults: Reiter gebaut (Test 70/70, echte Vaults nur gelesen), im Browser ohne Dateizugriff noch nicht angesehen; in der Mac-App prüft David.
6. Testbrowser: localStorage lief nach vielen Übernahmen voll (geleert). Im Artifact (Konto-Ablage) sammeln wiederholte Übernahmen ebenfalls Kopien an → David informieren.
**Danach:** Befunde 1–3 beheben, neu bauen, list_files, nur geänderte Dateien hochladen (vorher «* [0-9].*»-Doppel in neu/ löschen), AUFTRAG.md E9 nachführen, AENDERUNGEN.md Runde 6. Dann mit David den Bericht pruefung/nicht-eingebaut.md durchgehen (Davids Reihenfolge).
**Offene Entscheide David:** Feldwerte ins PDF (heute nein); Opener-Titel als Gliederungsebene 2.

## ÜBERGABE vor dem fünften Komprimieren (28.11., nach Runde 6b): HIER ANFANGEN

**Live:** Artifact fa05d02c-c2fe-4052-86e0-e2398e93e18d, Version **1795848044-aaca** (Runde 6 + Fixes Register/Feldkästen + E11/E12). Alles in AENDERUNGEN.md «Runde 6» und «Runde 6b».
**Entscheide:** E10 Feldwerte leer, E11 Opener Ebene 1 / Seitentitel Ebene 2 (gebaut), E12 titel/abschnitt-titel Ebene 1 (gebaut), E13 Mulberry bleibt, E14 = 16 Punkte aus pruefung/nicht-eingebaut.md: Nr. 1+4, 2, 25, 13 (Vaults), 3, 9, 27, 16 (Dateien/PDF/Zwischenablage), 6, 7, 8, 32 Arbeitsphasen+Lektionsuhr (Vorführen), 5, 12, 11, 15 (Lernweg/Zeit, Abschnitte/Kolumnentitel/Farbmarken, Schreibweisen, QR).
**NÄCHSTER SCHRITT (David hat OK gegeben):** KEIN echter Bau. Zuerst klickbarer INTERFACE-ENTWURF der 16 Punkte in einer KOPIE des Lernwerkzeugs: Oberfläche an der Stelle, wo sie hin soll (Reiter, Menüband, Dialoge, Leisten), mit Probedaten, ohne echte Funktion, neue Stellen mit kleinem Punkt markiert. Dazu kurze Liste «Punkt → Ort im Interface».
- Ort: NICHT in Davids Ordnern (er will keine zusätzlichen Dateien auf dem Computer). Bauen im Scratchpad, veröffentlichen als EIGENES privates Artifact (neues Artifact, nicht das Lernwerkzeug überschreiben). Dateien des Lernwerkzeugs möglichst per copy_file aus dem bestehenden Artifact übernehmen statt 134 MB hochzuladen; Entwurf = eigene index.html (Kopie von neu/index.html + Zusatz-Skript/CSS für die Attrappen).
- Danach David zeigen, er entscheidet, dann erst Bau nach Plan (5 Pakete A Vaults, B Dateien/PDF, C Vorführen, D Schreiben, E Gliederung).
**Noch offen/ungeprüft:** Vaults nur in Mac-App; Gruppieren/Sperren nur Logiktest; Wegweiser-Titel doppelt in Gliederung (David: so lassen); «S»-Hochstellung bei «Ergebnis Sicherung» Seite 2 nicht untersucht; Übernahmen häufen Kopien im Speicher.
**Testumgebung:** Server 127.0.0.1:8791 (bash b1t4wy2zb), Empfänger 8792 (bu8lxh7tw), Browser-Tab tab-6 = neu/index.html, tab-13 = ls105.html.

## Nachtrag 28.11. (nach dem fünften Komprimieren)
- Interface-Entwurf E14 als EIGENES privates Artifact: a4befae8-b9d5-4f3e-a647-d05eb6fa3f3e (https://claude.ai/artifact/MLvfriuVsZLuhB7KJi3VBB), Version 1795849284-36fd. Nur index.html + lib/ hochgeladen, kein Material. Bausteine im Scratchpad (entwurf/: gemeinsam.js, beispieldaten.js, attrappen-abd.js, attrappen-ce.js, liste.js, bauen.py). Lokal im Browser geprüft (alle 16 Punkte, keine Konsolenfehler); im Artifact selbst ungeprüft.
- Langsamkeit Lernpfad gemessen: je Änderung ~150 ms sofort + 0,8–2 s Nacharbeiten (rund 30 Hörer auf doc-geaendert rechnen das ganze Dossier: 03-glas planePflege, 17-panel, 14-band, 97-schutz zeichneFelder, 10-editor pruefeUeberlauf/schmueckeAlle, 38-barrierefrei, 33-zaehlen). Speichern im Artifact schreibt vermutlich das ganze Dossier (3,7 MB, ~25 Teile). Behebung wartet auf Davids Ja.

## ÜBERGABE vor dem sechsten Komprimieren (28.11.): HIER ANFANGEN
**Davids Auftrag (Wortlaut):** «zuerst komprimieren, danach machen wir weiter und wir müssen das beheben und danach noch das ganze interface anschauen».
1. **Beheben = Bremse beim Bearbeiten (Ja von David).** Gemessene Ursache siehe Nachtrag oben. Vorschlag, den David gesehen hat:
   (1) Nacharbeiten nach doc-geaendert nur für die geänderten Seiten (10-editor pruefeUeberlauf/schmueckeAlle, 97-schutz zeichneFelder, 38-barrierefrei, 33-zaehlen, 17-panel, 14-band, 13-objekte);
   (2) 03-glas.js: MutationObserver planePflege (Zeile ~365, body subtree) nicht auf #lw-seiten reagieren lassen;
   (3) Seiten ausserhalb des Bildschirms mit content-visibility:auto;
   (4) Speichern: nur geänderte Seiten schreiben (04-ablage.js, Teile 150 KB; heute ganzes Dossier 3,7 MB je Speichern, Artifact = Konto-DB, vermutet);
   (5) alte Dossier-Kopien im Speicher aufräumen (lokal 31,8 MB, 1141 Schlüssel).
   Messmethode: Tab mit Server 127.0.0.1:8793 (Bash b2fn9gsop, sendet Document-Policy js-profiling) → new Profiler({sampleInterval:1}); dort ist LS 1.05 schon übernommen. Vorher/Nachher messen: LW.aendern auf seiten[3] Rahmen x+=0.1, PerformanceObserver longtask 3 s. Vorher (tab-6, 8791): 150 ms sofort + Long Tasks 70–180 ms, zusammen 0,8–2 s.
   Danach: sh pruefen.sh, Testkopie rsync, im Browser prüfen, «* [0-9].*» löschen, list_files + publish_files (patch) aufs Lernwerkzeug-Artifact fa05d02c… (Basis 1795848044-aaca).
2. **Danach «das ganze Interface anschauen»:** UNKLAR, ob das ganze Lernwerkzeug oder der Entwurf (Artifact a4befae8…, MLvfriuVsZLuhB7KJi3VBB). Vor Beginn Ziel spiegeln und fragen.
**Subagenten:** David will Haiku/Sonnet orchestriert (ohne Browser); Leitung prüft im Browser. Keine Zusatzdateien in Davids Ordnern (Scratchpad nutzen).

## Bremse beim Bearbeiten behoben (28.11., hochgeladen als 1795851925-2e58)
- Gemessen, LS 1.05, 115 Seiten (lokal, Browser):
  - Verschieben: vorher 133–157 ms, jetzt 42–55 ms.
  - Tippen: vorher Blockaden von 85–93 ms, jetzt 51–63 ms.
  - Speichern: 2 von 29 Teilen statt aller.
  - Speichern und Laden ergeben dasselbe Dossier (gleicher Fingerabdruck).
- Gebaut:
  - (1) Nacharbeit nur für die geänderten Seiten: 10-editor, 97-schutz, 33-zaehlen, 38-barrierefrei, 96-kommentare, 17-panel, 14-band, 13-objekte, 58-werkzeugleiste.
  - (2) 03-glas: Beobachter ignoriert #lw-seiten; Gleit-Markierung gebündelt.
  - (3) neu 10c-ferne-seiten.js: content-visibility für ferne Seiten (in REIHENFOLGE.json).
  - (4) 04-ablage: Teile an Seitengrenzen, unveränderte Teile werden nicht neu geschrieben (Kopffeld tg); 03-ablage-datei liest tg.
  - Dazu von mir:
    - 10-editor setzeLeer schreibt nur bei Änderung.
    - 11-seiten aria-label nur bei Änderung.
    - 32-seitenleiste: :has()-Regeln durch ~ ersetzt; das war die grösste Einzelbremse (10 → 2,7 ms je kleiner DOM-Änderung).
- Im Browser geprüft: Überlauf-Anzeige, Wortzähler, Rückgängig, Druck (beforeprint), Klick und Werkzeugleiste, Speichern und Laden.
- Nicht geprüft: im Artifact selbst (Konto-DB); Export-Ansicht; Schutz-Felder; Kommentar-Duplikat; Werkzeugleiste im Modus «Abstand».
- Risiko: Alter Code (anderes offenes Fenster mit Vorfassung) kann neu gespeicherte Dossiers mit tg nicht laden («unvollständig»), ohne Datenverlust.
- Offen: einmaliger Block von ca. 540 ms beim ersten Tippen nach dem Öffnen (Überlauf aller Seiten einmal gemessen). Punkt (5) alte Kopien löschen: wartet auf Davids Ja.

## ÜBERGABE vor dem siebten Komprimieren (28.11.): HIER ANFANGEN
**Davids Wortlaut:** «zuerst komprimieren wir das gespräch, danach machen wir den plan, was du tun wirst … obwohl du hier nicht mal fertig warst, unsaubere arbeit wie immer ablieferst und schon das nächste machen willst. ich sage dir immer was du zu tun hast».
**Davids Kritik:** Ich habe die Bremsen-Arbeit als fertig gemeldet, obwohl Prüfungen fehlten, und dann schon das Nächste angeboten.
**Nach dem Komprimieren:** KEINE neue Aufgabe anfangen. Zuerst mit David den Plan machen. Er sagt, was zu tun ist.

**Unfertig bei der Bremse (hochgeladen als 1795851925-2e58):**
1. Nicht im Artifact selbst geprüft, also nicht das Speichern über die Konto-DB mit dem neuen Teile-Format (tg).
2. Nicht geprüft:
   - Export-Ansicht und Export-Fenster
   - Ausfüllfelder bei geschütztem Dossier
   - Kommentar beim Seite-Duplizieren
   - Werkzeugleiste im Modus «Abstand»
   - Panel «Eigenschaften» bei zugeklapptem rechtem Bereich
   - Sprung zu einer fernen Seite und Suchtreffer
   - Lineal
   - PDF-Export (sichtbar)
3. Einmaliger Block von ca. 540 ms beim ersten Tippen nach dem Öffnen (pruefeUeberlauf über alle 115 Seiten): nicht behoben.
4. Tippen blockiert weiter 51–63 ms je Eingabe. Gemessen sind davon etwa 10 ms Layout je kleiner DOM-Änderung ausserhalb der Seiten, der Rest ist nicht aufgeschlüsselt. Weitere :has()-Regeln (u. a. 99c-material body:has, 95-notizen, 10-rahmen) sind nicht untersucht.
5. Ein Code-Review der Subagenten-Änderungen (10 Dateien) habe ich nicht gemacht. Nur Funktionsproben im Browser.
6. Die Testkopie (127.0.0.1:8791/8793) enthält Testtext («Probe Wort …») im LS 1.05. Das ist nur die Testumgebung.

**Erledigt (gemessen):**
- Punkt 5 Aufräumen: Testumgebung 8791 von 1141 auf 400 Schlüssel. Artifact-DB nur gelesen: 7 Einträge, 193 KB, keine Kopien, nichts gelöscht.

**Weiter offen von früher:**
- «Ganzes Interface anschauen»: unklar, ob Lernwerkzeug oder Entwurf (Artifact a4befae8…).
- R1 wartet auf Davids Ja.
- E14 echter Bau nach Durchsicht des Entwurfs.
- Vaults nur Mac-App.
- Claude-Hilfen im Artifact ungeprüft.
- «S» hochgestellt auf Seite 2.

## Nachtrag 28.11. ca. 09:30 (gemessen): Plan «Bremse fertig prüfen» läuft, David hat OK gegeben
- Plan: Welle 1 (7 Subagenten lesen/prüfen) → ich prüfe nach und messe → Fehlerliste an David → Welle 2 Reparaturen nur nach Freigabe → echtes Artifact → Probetext weg, Abschluss.
- Getestet: Subagenten können im eingebauten Browser in EIGENEM Tab arbeiten (tabId immer angeben, nie tabs_select). Neuer Tab wird «aktiv».
- Eigene Testserver je Subagent: 8801 (G Klickfolgen), 8802 (A Speichern), 8803 (F Exporte); Hintergrund-Bash bw0uurkzq, Skript scratchpad/server-88xx.py. Test-Dossier per scratchpad/site/einspielen.html aus lw-dump.json (397 Schlüssel, 115 Seiten, 162 Medien geprüft auf 8803).
- Mein Tab: tab-6 auf 8791 (397 lw1-Schlüssel; vor dem Komprimieren 400 notiert, Ursache unklar).
- Berichte kommen nach scratchpad/welle1/{A,B,C,D,E,F,G}-bericht.md. Messungen erst, wenn keine Subagenten mehr laufen.

## Nachtrag 28.11. ca. 10:00 (gemessen): Welle 1 fertig ausser H, eigene Prüfungen
- Berichte: scratchpad/welle1/ (A, C, D, E, G als Datei; B und F nur als Antwort im Gespräch).
- Speichern (A, von mir nachgemessen): kein Datenverlust; B1 Datenmüll nach abgebrochenem Speichern (28–58 Schlüssel, bleibt auch nach Löschen); B2 neues Format nicht rückwärts lesbar; B3 tg immer schreiben (Absicherung).
- Exporte (F, von mir nachgezählt mit PDFKit): PDF 115/115, Formular 115/115, Broschüre 58, PPTX 115 Folien, keine leeren Seiten.
- Funktionen (G, Fall 4 von mir nachgeprüft): Schutzfelder, Kommentar beim Duplizieren, Panel nach Aufklappen, Sprung, Suche, Lineal ok. Fall 3 Modus «Lücke» offen.
- :has()-Regeln: gemessen 0,15 ms zusammen → kein Handlungsbedarf.
- 540 ms: Ursache schmuckSig=null nach zeichne (10-editor.js:249), Patch D-vorschlag.diff (Teil A 3 Zeilen).
- Tippen (gemessen tab-22, 8793): 1 Buchstabe = 4 lange Aufgaben à ~70 ms; Enter = 6 (~550 ms). Gleiter stelle() 12× je ~29 ms pro Buchstabe; jede DOM-Einfügung irgendwo kostet ~10 ms Stil+Layout (Ursache offen, contain auf #lw-seiten hilft nicht); Panel zeichnet je Taste neu (~14 ms); G.pflege 4–10 ms; Autospeichern 44 ms einmal.
- Andere Sitzung «Bestandsaufnahme»: will nur 16-rahmen.js ändern (Datenverlust beim Dokumentwechsel), wartet auf David; Testserver 8820; Sicherung sicherung-20261128-0938 (3,1 GB) im Projektordner.
- Offen: H (opt.seiten aller LW.aendern-Aufrufe), Fall 3, Fehlerliste an David.

## ÜBERGABE vor dem achten Komprimieren (28.11., ca. 11:00): HIER ANFANGEN
- Bremse fertig geprüft. Fehlerliste: `aenderungen/bremse-fehlerliste.md` (F1–F8). David hat entschieden: «Alle kleinen zuerst» = F1, F4, F5, F6, F7.
- F1 erledigt (von mir, 2 Zeilen in src/js/10-editor.js nach `if (!LW.seite(...))` in E.zeichne: `schmuckSig = gezeigt === doc ? schmuckStand(doc) : null;`). Noch NICHT gebaut, NICHT im Browser geprüft.
- Laufen (Sonnet, nur je eine Datei): F4–F6 in src/js/04-ablage.js (Müll nach abgebrochenem Speichern aufräumen, tg immer schreiben, Kommentar «rückwärtskompatibel» korrigieren); F7 in src/js/11-seiten.js (Vorschaubilder bei geändertem Index alle neu).
- Sicherung vor diesen Reparaturen: scratchpad/src-vor-klein.
- Danach: Diffs selbst lesen → `sh pruefen.sh` → rsync neu/ nach scratchpad/site/neu/ → im Browser prüfen: (1) erstes Tippen nach Öffnen ohne ~540-ms-Block (longtask-Observer, tab auf 8793, Dokument d_mx0219kf1bymn), (2) Speichern mit simuliertem Fehler hinterlässt keinen Müll (werkzeuge/pruefe-speichern.js, PR.f4 auf 8802), (3) Vorschau Seite 1 nach Überschrift-Änderung auf Seite 3 aktuell. Dann David melden. Mittlere Punkte F2, F3, F8 erst nach Davids Freigabe.
- Zusammenarbeit: GitHub privat davidbasic91-coder/lernwerkzeug (SSH-Schlüssel ~/.ssh/id_ed25519_github), davidbasic1991 ist Collaborator, arbeitet über claude.ai/code mit Pull Requests (MITARBEITEN.md). Nicht hochgeladen: Änderungen der Sitzung «Bestandsaufnahme» (16-rahmen.js, NOTIZ-Hybrid-Editor.md) — erst auf Davids Wort. Alter Token stand im Chat: David soll ihn auf GitHub löschen.
- Testserver laufen: 8791, 8793 (Profil), 8792 (Empfang), 8801–8803 (Hintergrund-Bash bw0uurkzq). Mein Test-Tab: tab-22.

## Mitarbeiter (claude.ai/code), 28.11.: F8 auf Zweig `f8-zeitscheiben`
- F8 Teil B von Hand in `src/js/10-editor.js` und `src/css/40-seite.css` eingebaut (Teil A war mit F1 schon da). `sh pruefen.sh` läuft durch.
- In headless Chromium mit Playwright gegen main verglichen (80 und 115 Seiten, mit fernen Seiten): Hinweise und Streifen gleich. Die Blockade sinkt von 63–198 ms am Stück auf höchstens 24 ms je Scheibe; bis alle Seiten gemessen sind 2,8–3,1 s. Nicht geprüft im echten Fenster, im Artifact und in der Mac-App. Einzelheiten in `aenderungen/bremse-fehlerliste.md` (Zeile F8).
- Aufgabe 1 (Prüfung 16-rahmen.js) liegt auf Zweig `pruefung-16-rahmen`, PR davidbasic91-coder/lernwerkzeug#2.

## Leitung, 28.11. Mittag: zusammengeführt und hochgeladen (GitHub)
- Commit 343e7b8: F2 behoben (17-panel.js), Feldwerte ins PDF (E10 neu), Claude-Knopf oben (E4 neu, 16-rahmen.js), Mulberry 1 Nachkommastelle (E13 neu, 10 Teile, 27,3 MB), Feldhinweis nicht mehr unter der Werkzeugleiste (88-schutz.css). Alle in der Testkopie im Browser geprüft.
- Die alten Befunde (Werkzeugleiste 900 px, Editor 800 px, Platzhalter, «+4 mm», Präsentations-Karten, PDF-Register/Radio, Meldung «Öffne zuerst») sind behoben (im Browser geprüft). Gepunktete Kontur im PDF: in LS 1.05 nicht vorhanden, ungeprüft.
- PR #2 (Prüfung 16-rahmen.js) und PR #3 (F8) zusammengeführt.
- M2–M4 behoben (16-rahmen.js), im Browser geprüft: M2 beim gescheiterten Wechsel nur eine Meldung (vorher B4 + «bleibt offen»); M3 nach gelungenem Speichern («Erneut versuchen», «Meinen Stand behalten») Meldung «Gespeichert. Du kannst jetzt weiter.» mit dem Knopf des Wechsels («Öffnen»/«Anlegen»); M4 Ausnahme nur bei «Anderen Stand laden» (LW.oeffne(id, { andererStand: true })), Änderungen während des Ladens desselben Dokuments bleiben im Werkzeug und in der Ablage. «Meinen Stand behalten» und «Anderen Stand laden» selbst nicht vorgeführt (Konflikt nicht nachgestellt). M5–M8 offen.
- M1 behoben: vor «Öffnen» und «Neu» wird ein geändertes HTML-Dossier gespeichert (35-htmldossier.js D.sichern, 16-rahmen.js allesGespeichert). Im Browser geprüft: Speichern gelingt → Dossier mit Änderung gespeichert, dann Wechsel; Speichern scheitert → Dossier bleibt offen mit Text, kein neues Dokument, eine Meldung; Öffnen eines anderen Dokuments ebenso; Wechsel ohne Dossier unverändert.
- Offen: ausgefüllte Auswahlknöpfe (Radio) werden im Werkzeug wie Textfelder geschrieben und kommen nicht ins PDF. Nichts davon ist im Artifact (Live weiter 1795851925-2e58).

## Mitarbeiter, 28.11.: Spur Erhalt (Zweig `ma-erhalt`), Bauplan X-06a mit goldenen Dokumenten und NK-04
Stand: **im Browser geprüft (Chromium ohne Fenster)**. Die Leitung nimmt auf dem Mac ab.

**Für die Leitung (K-01):** `06-modell.js` ist **nicht** geändert. `06d-migrationen.js` hängt sich an `LW.migriere` an (Umhüllung, lädt direkt nach 06-modell.js). K-01 hebt nur `LW.MODELL_V` auf 3 und trägt seine Umstellung ein: `LW.migriereSchritt(3, function (doc) { … })`. Wollt ihr den Aufruf lieber als eine Zeile in `LW.migriere`, sagt es: dann ändere ich das.

- **Goldene Dokumente** `werkzeuge/gold/` (2e216a8, Sonnet-Subagent, von mir nachgeprüft: `sha256sum -c` OK, Selbsttest Node und Browser selbst laufen lassen: bestanden):
  - `gold-60-seiten`: 60 Seiten, Seiten 5/40/58 zu voll
  - `gold-alles`: 16 Seitenvorlagen und alle Blocktypen, Kommentare, Schutz, Serie
  - `gold-praesentation`: 7 Layouts, Gruppe, Animationen, Übergänge, Master
  - `gold-lernpfad-probe`: **Ersatz** für LS 1.05

  Dazu: Kennzahlen (Node = Browser), Invarianten I1–I10 (`invarianten.js`), Seitenbild-Vergleich NK-04 (`seitenbilder.js`), Anleitung in `LIESMICH.md`. «Probe Folien» und LS 1.05 fehlen (Platzhalter).
- **X-06a** (082b940): `LW.MIGRATIONEN`/`LW.migriereSchritt`, Spurenfeld `doc.migration`. Sicherung: `A.laden` merkt den Rohtext, `A.speichern` schreibt vorher die Fassung «Vor Umstellung auf Modell N» (`sicherung: true, v`). Löschen nur nach zweiter Rückfrage. `einheiten` teilt auch `doc.stories`. Befehl «Umstellung der Dokumente prüfen» (`ablage.migration-pruefen`), dazu `LW.migrationInvarianten`.
  - Geprüft (gemessen), Modell 3 nur in der Testseite simuliert (Testumstellung):
    - Trockenlauf über 4 goldene Dokumente: 4/4 in Ordnung, 0 Schreibvorgänge (Modell 2 und 3).
    - Erstes Speichern: genau eine Sicherung (v 2). Zweites Speichern und nach dem Neuladen: keine zweite.
    - Auf der Platte bleibt v 2 bis zum Speichern.
    - Sicherung wiederherstellen: alter Inhalt, migriert.
    - Programm mit Modell 2 öffnet v 3 nur lesend.
    - Löschen ohne Bestätigung abgelehnt; im Fassungsfenster zwei Rückfragen, Abbrechen lässt die Sicherung stehen.
    - Stücke = JSON des Dokuments, auch mit `stories`.
  - **Nicht drin / offen:** Messung «Tippen schreibt ≤ 2 Teile» ist am 60-Seiten-Dokument nicht aussagekräftig (175 KB = 1 Teil; gemessen 1 geschrieben). Grenze der Konto-Datenbank nicht gemessen (NX-04, später). Rückweg X-06e später. I6 (Zeichnung) nur im Browser-Werkzeug `werkzeuge/gold`, nicht im Trockenlauf. Nicht im echten Artifact (Konto-Datenbank) geprüft.

**Befunde des Subagenten (nicht geändert):** `ausStudio` mit `seiten: []` legt eine leere Textseite an (59-lernpfad.js); Ids der Lernpfad-Vorlagen nicht reproduzierbar (Math.random); Projektdatei öffnen vergibt neue Dokument- und Medien-Ids; volles Inhaltsverzeichnis über 58 Überschriften macht Seite 2 zu voll.

## Mitarbeiter, 28.11.: Spur Lernpfad (Zweig `ma-lernpfad`), Bauplan M-04, M-06, M-07, NM-01
Stand: **im Browser geprüft (Chromium ohne Fenster, Playwright, 1440×900)**. Die Leitung nimmt im Browser auf dem Mac ab.
Geprüft an **selbst angelegten Lernpfad-Dossiers** (`LW.lernpfad.ausStudio`, ohne Design-CSS). LS 1.05 liegt nicht im Repository: das Aussehen der Seiten ist darum nicht beurteilt.
Prüfabläufe (Playwright) im Scratchpad der Sitzung; das Vorlagen-Prüfskript liegt im Repository: `node werkzeuge/lp-vorlagen-pruefen.js [URL]`.

- **M-04 Textmarker** (2c90511). Vorher gemessen: `<mark>` nur im DOM, kein Verlaufseintrag, nach Neuzeichnen weg. Nachher gemessen: `marken.marker` im Modell, Verlauf «Textmarker», bleibt nach Neuzeichnen und Neuladen, ⌘Z/⌘⇧Z, Grün, Entfernen, Fett+Marker, Ansicht Lernende zeigt Gelb.
- **M-06 Formatbefehle** (03d68b3, Stufen 1–3 in einem Commit). Vorher gemessen: Grösse/Schrift/Farbe = leerer Verlaufseintrag ohne Wirkung; Formatvorlage, Liste, Ausrichtung, Zeilenabstand = still nichts. Nachher gemessen:
  - wirken (Modell, Neuzeichnen, Neuladen, ⌘Z): Schriftgrösse, Schriftart, Schriftfarbe (`marken.groesse/schrift/farbe`), Ausrichtung (`format.ausrichtung`, auch über 2 Absätze), Aufzählung/Nummerierung (`format.liste`, zweiter Klick schaltet aus), «Formatierung entfernen» und «Farbe automatisch» (neu: `data-fmt-weg`).
  - gesperrt mit Grund (Knopf grau, Meldung, kein Verlaufseintrag): Formatvorlage, Zeilenabstand, Liste ein-/ausrücken, Formatvorlagen-Werte ohne Markierung.
  - Ursache der Meldung «Setze zuerst die Schreibmarke …» bei Schriftfarbe gefunden: Farbknopf im Band prüft `vorlage.farbe`; im Lernpfad gibt es keine Formatvorlage. Behoben in 12-text.js (zielAktiv). Mit echten Klicks geprüft: Knopf frei, Menü wirkt.
  - Normales Dokument unverändert (Grösse, Zentriert, Aufzählung, Formatvorlage, Zeilenabstand, Marker je ein Verlaufseintrag, gemessen).
- **M-07 Vorlagen + NM-01** (fee897b). Vorher gemessen mit NM-01: 7 Vorlagen defekt (Landkarte, Kapitel, Wegweiser, Wissen, Zusammenfassung, Nachschlagen, Literatur), im leeren Dossier zusätzlich Kernfrage bei «Wissen». Nachher: 16/16 Vorlagen in beiden Dossiers 0 Defekte, auch nach Neuladen; ⌘Z entfernt jede neue Seite; Dialog bietet 16 Vorlagen (Titel ist dabei). Zusätzlicher, vorher verdeckter Defekt: «Nachschlagen» ohne Überzeile (`ueber`), behoben.

**Für David zur Freigabe (Entwürfe):** Feldname `marken.marker`; Sperrtext «Im Lernpfad-Dossier hat jede Seite ihre eigene Gestaltung. Formatvorlagen, Zeilenabstand und Listenebenen des Werkzeugs gelten dort nicht.»; Vorgabe-Symbole `dossier/pencil` (Überzeile, Merksatz, Legende) und `dossier/target` (Kernfrage); Legenden-Kopf der Landkarte (Ton `w`, «Wissen»); Überzeile von «Nachschlagen» leer.

**Befunde ausserhalb meiner Dateien (nicht geändert):**
- Word-/PowerPoint-Export eines Lernpfads verliert Marker, Schriftgrösse/-art/-farbe: `laufHtml` in 59-lp-export.js kennt nur fett/kursiv/unterstrichen (gemessen: `flach()` liefert «Ein Wort …» ohne `<mark>`). Gehört zu X-04b (59-lp-export.js) oder eigenem Schritt: David entscheidet.
- Band: Feld «Formatvorlage des Absatzes» wird nie grau (14-band.js, gilt auch für normale Dokumente); im Lernpfad kommt bei Wahl die Sperrmeldung. Knopfzustand (gedrückt) von Ausrichtung/Liste zeigt im Lernpfad nichts Richtiges (Lücke laut Bauplan).
- Zeilenabstand: der Lernpfad-Zeichner kennt `format.zeilenabstand` schon; er liesse sich wie die Ausrichtung freischalten statt sperren. Bauplan sagt «gesperrt»: David entscheidet.

**Nachtrag (Befund der Leitung an LS 1.05, Seite 4 «Mehr Wissen»):** Textmarker und Direktformat wirkten nur in Feldern innerhalb von `<p>`/Tabellenzelle. Gemessen an 10 Feldarten: vorher 2 von 10, nachher 10 von 10 (Marker im Modell, Schriftgrösse, Rückgängig). Ursache und Behebung: `12-text.js`/`47-direktformat.js` nehmen `[data-lp-edit]` als Hülle (`LW.TEXT_HUELLE`). Mit echten Klicks im neuen Band (main 0528624 + dieser Zweig) an `thfoot` «Mehr Wissen» geprüft; M-04, M-06, normales Dokument und NM-01 dort unverändert grün.

**Ungeprüft:** echtes Dossier LS 1.05 und dessen Aussehen (Listenzeichen, Symbole, Seitenbilder der 16 Vorlagen); Eingabe in leere Felder (ohne Design-CSS 0 px breit, nicht klickbar: Titelseite, leere Kopfzeile, Lead); Lernpfad-PDF; Safari; Mac-App.

## Mitarbeiter, 28.11. abends: Zweig `ma-austausch` (erste Runde)
Stand: **im Browser geprüft (Chromium ohne Fenster)**. Enthält `ma-lernpfad` (hineingeführt).
- **Story-sichere Kopien** (73df6ec): 8 Stellen auf `LW.story.kopie` (07-dossier 213/275, 40-export-pdf 450, 42-export-pptx 1653, 45-export-word 1184, 55-verweise 523, 59-lp-export flach, 93-vergleich 688). Vorher gemessen: Dokument mit Kette → Word, PowerPoint, Ansicht Lernende, Verweise ohne den Text der Kette. Nachher: Text genau einmal; PDF-Export läuft. Goldene Dokumente: Word/PowerPoint-XML gleich wie auf main (8/8).
  - **Nicht geändert, Befund:** `37-serie.js` (Serie): `kopiere()` (Z. 180–185) kopiert jede Seite per JSON und ersetzt in `r.bloecke`; bei verketteten Rahmen fehlt dort der Text (Ansicht nicht in der Kopie), und `neu.stories` (Z. 218) zeigt auf alte Rahmen-Ids. Berichtigt nach Befund des Haiku-Subagenten (Zeile 218 allein war falsch angegeben). Braucht Ersetzen in `doc.stories`, eigener Schritt (Datei nicht belegt). `80-pruefregeln-lp.js:481` kopiert ein Studio-Dokument: nicht betroffen.
- **X-06b/K-01d** (b868c30): 06d `weiter()` hebt `doc.v` nur bei eingetragener Stufe; 04-ablage setzt beim Speichern `doc.v = braucheV3 ? 3 : 2`, **nie über `LW.MODELL_V`** (sonst öffnet das Programm das Dokument nur lesend); vor dem ersten Speichern mit höherer Version Sicherung des Plattenstands. Invarianten/Kennzahlen über `rahmen.story`. Gemessen (Modell 3 nur in der Testseite): ohne Kette v2, nach Verketten v3 + eine Sicherung (v2), getrennt wieder v2; alte Dokumente bleiben v2 ohne `migration`; Trockenlauf 0 Schreibvorgänge.
  - **Hinweis Leitung:** In REIHENFOLGE lädt 06b-story vor 06d: eine künftige Migrationsstufe läuft nach dem Anbringen der Story-Ansicht. Unproblematisch, solange eine Stufe Stories nicht umbaut.
- **X-04b Export** (bb97510): Lernpfad nach Word/PowerPoint übernimmt Marker, Schriftgrösse, -farbe, -art (vorher nur Fett; gemessen am XML).
- Rückfallproben grün: Invarianten-Selbsttest Browser, NM-01 16/16, M-06 unverändert, Marker in 10 Lernpfad-Feldarten.
- **Offen, wartet auf Antwort:** X-04a (HTML-Dossier-Import, Umfang mit Fluss?), X-05 (nur K-01-Teil?), X-06c-Dateien (34-fassungen, 37-serie, 41-bibliothek-plus, 08-medien, 48-import-html: übernehmen?).

## Mitarbeiter, Runde 3: `ma-austausch` zweite Runde – **bereit**
Stand: **im Browser geprüft (Chromium ohne Fenster)**.
- **X-04a** (86ab205): HTML-Dossier-Import Story-sicher (nur Zuweisungen); eine Stelle `LW.importHtml.fertigstellen(doc)` vor dem Speichern, Schalter `LW.importHtml.MIT_FLUSS = false`. **Leitung:** sobald K-03/E5 in main, Schalter auf true → ruft `LW.story.hauptstoryBilden(doc)`. Gemessen: Ergebnis gleich wie main; Schalter an = 1 Aufruf.
- **X-05, K-01-Teil** (e2fb65a): keine Codeänderung nötig. Gemessen: 55/55 Pakete auf Dokument mit Kette, Kette unverändert, Rückgängig stellt her; 16/16 Seitenvorlagen. Prüfskript `werkzeuge/pruefe-vorlagen-kette.js`. Rest von X-05 wartet auf K-05/K-09/K-11.
- **X-05, K-05-Teil (Formatvorlagen-Kaskade)**, Zweig `ma-austausch-x05`: `68b` `VP.aufDoc` setzt bei jedem Paketformat `basis: null` (06c-Feld «basis»; «keine»), neu angelegte Formate `folge` = sich selbst, Überschriften (Ebene ≥ 1) `folge: 'standard'`; vorhandene Formate behalten ihre Folge; Zeichenvorlagen (`art:'zeichen'`) bleiben unberührt, Formate mit Basis und ohne eigene Schrift bekommen keine Paketschrift. `68-designs` `plan` überspringt Zeichenvorlagen und Formate mit Basis ohne eigene Farbe. `69-seitenvorlagen`: nichts nötig. Gemessen: 110 Anwendungen (55 Pakete × gold-alles, gold-praesentation) `LW.vorlagenCss` vorher/nachher gleich, `VP.pruefe` überall `[]`, Rückgängig stellt her; 182 Seitenbilder (6 Pakete + ohne, beide Dokumente) pixelgleich; `pruefe-vorlagen-kette.js` 55/55 und 16/16. Nötig in fremden Dateien: nichts. Vorschlag NX-02 (Zeichenvorlagen/`basis` im Datenformat der Pakete) bleibt offen. Leitung des Mitarbeiters: Diff gelesen, nach Merge alle Tests grün, selbst mit echten Klicks im Dialog «Vorlagen und Designsysteme» geprüft (Paket gewählt, «Vorlage anwenden»: u1 basis null, folge standard, ein Verlaufseintrag, ⌘Z stellt Basis her).
- **X-05, K-09/K-11-Teil (Muster, Gruppen)**, Zweig `ma-austausch-x05b`: `68b` `VP.aufDoc` ruft nach dem Ersetzen des Standardmusters `LW.muster.nachfuehren` (Kopien mit `vonMuster` auf ein ersetztes Standardobjekt werden gewöhnliche Rahmen, Text und Lage bleiben, im selben Schritt); weitere Muster und `seite.muster` bleiben, Basis «standard» zeigt auf das neue Standardmuster. `VP.plan` und Plantext nennen weitere Muster und gelöste Kopien. Anwenden ist gesperrt, solange die Musteransicht offen ist (gemessen vorher: beim Schliessen schrieb sie das alte Standardmuster zurück und das Paket-Master war weg). `seite.gruppen` und `rahmen.gruppe` unberührt. Gemessen: 17 Präsentationspakete auf gold-praesentation mit Zweitmuster, Überschreibung, Gruppe: kein Fehler, `VP.pruefe` `[]`, Rückgängig stellt her; 56 Seitenbilder (6 Pakete + ohne) pixelgleich zu vorher; Kette-Prüfskript 55/55, 16/16.
- **X-06d** (50712eb): Version beim Speichern mindestens die der eingetragenen Migrationsstufe (vorher gemessen: Teststufe 3 hob Lernpfad auf v3, gespeichert wurde v2 mit den Änderungen). Prüfskripte `werkzeuge/pruefe-modellversion.js`, `…-stufe.js` (für das Heben von MODELL_V).
- **X-06c** (7b7035a, Sonnet-Subagent; Diff von mir gelesen, Probe selbst wiederholt): Serie mit Ketten (je Zeile eigene Story, Felder ersetzt; vorher leere Seiten und kaputte Story), Projektdatei mit Kette (vorher «Rahmen beschädigt» beim Öffnen), Klassenkopie, Vergleich, `F.filtere` (Stories folgen den gefilterten Rahmen). Neu `LW.dossier.jederBlockAlle`, `LW.dossier.storiesAusRahmen`. Projektdatei und Ablage nutzen eine Versionsregel (`LW.ablage.zielVersion`).
- Rückfall: 6 Tests, Invarianten, NM-01 16/16, goldene Exporte 8/8 gleich wie main, Kettentext in Word/PowerPoint/PDF.
- **Für die Leitung, 06-modell.js `LW.medienIds`:** Story-Blöcke ohne sichtbaren Rahmenanteil fehlen. Vor dem `return` einfügen: `(doc.stories ? Object.keys(doc.stories) : []).forEach(function (k) { (doc.stories[k].bloecke || []).forEach(function (b) { if (b && b.medienId) ids[b.medienId] = 1; }); });` (im Normalfall gleiches Ergebnis, gemessen).
- **Wartet auf David/Leitung:** Serie mit Hauptstory (`art: 'haupt'`) wird je Zeile eine eigene Story (vermutet, nicht gemessen) – passt das, sobald E5 da ist?
## Mitarbeiter, Runde 3 Welle 1: 59-*-Schreibstellen Story-sicher (Zweig `ma-lernpfad`, dbb29e0) – **bereit**
- 59-kasten.js `setzeEin` (193–195) und `entferne` (323–324), 59-lp-einfuegen.js Einfügen (194), Verschieben (250), Duplizieren (271), Löschen (279): Kopie ändern, dann `r.bloecke = nb` (Muster AUFTEILUNG-RUNDE3). Weitere verändernde Zugriffe in 59-*.js: keine (gelesen); 59-lp-export.js:346 liest nur.
- Gemessen (Sonnet-Subagent, Diff von mir gelesen): Kasten einfügen/ausschneiden in einem verketteten Rahmen: vorher `false`, nichts eingefügt (eingefrorenes Array); nachher 3 bzw. 2 Blöcke, Story richtig. NM-01 16/16, test-fluss 39, test-story 97, test-kaskade 29, test-objekte 83, test-lpfrei 99, test-kern 24, Invarianten-Selbsttest: alle grün.
- Ungeprüft: Verschieben/Duplizieren/Löschen von Lernpfad-Bausteinen einzeln im Browser (greifen nur im Lernpfad, dort gibt es keine Ketten).
## Mitarbeiter, Runde 3 Welle 1: K-11a Spiegeln (Zweig `ma-objekte`, ae014c1) – **bereit**
- Belegt: 13-objekte.js, 63-ausrichten.js (bis Übernahme; danach K-11b). 10-editor.js nicht nötig.
- Befehle `ausrichten.spiegeln-h` «Waagrecht spiegeln», `ausrichten.spiegeln-v` «Senkrecht spiegeln», im Menü «Ausrichten …» (Grösse und Drehung). Felder `spiegelH`/`spiegelV`; Darstellung über CSS `scale` am inneren Element (Rahmen dreht 10-editor.js danach); gedrehtes Objekt: Drehung d → 360−d (sichtbar echte Spiegelung, wie PowerPoint). Nur Bild und Form; Textrahmen gesperrt mit Grund.
- Gemessen (Sonnet-Subagent, von mir nachgeprüft: Diff gelesen, Fotos angesehen, alle 6 Tests + Invarianten selbst laufen lassen): h/v, zweimal = Ausgang, 30° gespiegelt, mehrere Objekte, ⌘Z/⌘⇧Z, Speichern/Neuladen, Lernende, Textrahmen gesperrt. Selbst mit echtem Rechtsklick → «Ausrichten …» → «Waagrecht spiegeln» geprüft.
- **Befunde:** Exporte (PDF, PPTX, DOCX) kennen spiegelH/V nicht → X-02. `L.klone` (13-objekte.js ~205): Klon eines verketteten Textrahmens verliert den Text (JSON ohne Ansicht, `ansichtAnbringen` löscht `story`) → mit K-11b zu beheben (gleiche Datei), Entscheid Leitung, wie die Kopie aussehen soll (eigener Einzelrahmen mit Text vorgeschlagen).

## Mitarbeiter, Runde 3: X-06e Rückweg (`ma-austausch`, 0064711 + Sperre) – **bereit**
Stand: **im Browser geprüft (Chromium ohne Fenster)**; Sonnet-Subagent, Diff von mir gelesen, Probe selbst wiederholt.
- `LW.ablage.sicherungAlsDatei(id, fid)` (Rohtext, nicht migriert, alte Version, Medien), `LW.ablage.neuesteSicherung(id)`; im Fassungsfenster bei der Sicherung Knopf «Als Datei für ältere Fassung»; Befehle `ablage.sicherung-datei` und `projekt.speichern-v2` (mit `LW.alsV2`), beide nur im Befehlsfeld.
- Gemessen (Modell 3 nachgestellt): Sicherung als Datei = v2 ohne Stories, Text wie vor dem Verketten; öffnet in der alten Fassung `original/index.html` (Modell 2) mit Text; `projekt.speichern-v2` eines v3-Dokuments = v2, Kettentext in einem Rahmen, alte Fassung öffnet ihn; ohne Sicherung Meldung mit Grund; echter Klick auf den Knopf.
- Sperre (von mir dazu): Hat eine Migrationsstufe das Dokument umgebaut, gibt es keine Datei «Modell 2», Meldung verweist auf die Sicherung (gemessen mit Teststufe 3).
- **Wortlaut-Entwürfe (David):** «Als Datei für ältere Fassung», «Sicherung vor der Umstellung als Datei speichern», «Projektdatei für ältere Fassung speichern (Modell 2)», Dateinamen «… (vor Umstellung)», «… (Modell 2)», Meldungen wie oben.
- Nicht gebaut: `werkzeuge/migration-zurueck.js` (optional, E3).
- Abgesprochen mit Mitarbeiter 2 (ma-export): `O.alsPng`/`O.svg` spiegeln NICHT (PDF spiegelt um das fertige Bild).

## Mitarbeiter, Runde 3: main (MODELL_V 3, K-05b–d) in `ma-austausch` geholt; Sicherungskopie der App – **bereit**
- `20-app.js` Sicherungskopie (snapshot): schreibt jetzt `LW.ablage.zielVersion(doc)` statt fest `v: 1` (Bitte der Leitung; Projektdatei und Ablage nutzten die Regel schon, 34-fassungen.js über `LW.ablage.zielVersion`). Nur in der Desktop-App wirksam: **ungeprüft** (hier keine App).
- Mit echtem MODELL_V 3 erneut gemessen: 6 Tests (test-kaskade jetzt 96), Invarianten, NM-01 16/16, Kettentext in Word/PowerPoint, Serie/Projektdatei/Vergleich konsistent, `pruefe-modellversion.js` (Kette → v3 + Sicherung, getrennt → v2, alte Dokumente v2).
- **Befund für die Leitung, 10d-fluss.js `F.jetzt`:** Wird die einzige Kette getrennt (`LW.story.entkettenNach`), löscht 06b-story `doc.stories`; eine schon geplante Verteilung läuft danach mit der alten Story-Id und wirft `TypeError: Cannot read properties of undefined (reading 'st_…')` (gemessen im Prüfskript, Schritt «getrennt»; Ergebnis im Modell trotzdem richtig). Vorschlag: `var st = doc.stories && doc.stories[id]` und in `F.verteile` bei fehlender Story nichts tun.
## Mitarbeiter, Runde 3: K-11b Gruppen als Ganzes + L.klone (`ma-objekte`, bf68166, 4900e6b) – **bereit**
Stand: **im Browser geprüft (Chromium ohne Fenster)**. Sonnet-Subagent; von mir nachgeprüft: Diff (Rechnung 13h-gruppen.js) gelesen, nach Merge mit main (E5) gebaut, 6 Tests (test-objekte jetzt 129) + Invarianten grün, selbst mit echter Maus: Gruppe auf Folie 8 der Gold-Präsentation am Drehgriff 45° gedreht → beide Kinder um die gemeinsame Mitte, je 44,6°, ein Verlaufseintrag «Gruppe drehen», ⌘Z stellt her; Foto angesehen.
- **Neues Feld (für `ma-export`, X-02a):** `seite.gruppen[g] = { id, eltern, drehung, spiegelH, spiegelV }`. `rahmen.gruppe` bleibt die **unmittelbare** Gruppe des Kindes; `eltern` = Gruppe darüber (null = oberste). Kinder tragen Seitenlage und eigene Drehung schon fertig (Gruppendrehung ist in den Kindern enthalten; `gruppen[g].drehung` = Drehung der Gruppe als Ganzes, für den gedrehten Gruppenrahmen bzw. `p:grpSp`-`rot`). Alte Dokumente ohne `seite.gruppen`: Eintrag entsteht erst beim ersten Drehen, Spiegeln oder Verschachteln; fehlt er, gilt drehung 0, oberste.
- Gruppe: Drehgriff (Umschalt 15°), 8 Griffe (Ecken proportional, Seiten einachsig im Gruppensystem), Spiegeln als Ganzes, «Um 90° drehen», «Drehung zurücksetzen»; verschachtelt (Gruppieren mit Gruppe → `eltern`), Aufheben je eine Ebene; Duplizieren/Kopieren mit neuen Gruppen-Ids.
- **L.klone:** Kopie eines verketteten Textrahmens = Einzelrahmen mit seinem sichtbaren Text, ohne `story` (Duplizieren, Kopieren/Einfügen); Original-Kette unverändert (gemessen).
- O.alsPng/O.svg: kein Spiegeln (abgesprochen mit ma-export).
- **Offen:** Mehrfachauswahl Gruppe + Einzelobjekt ohne Drehgriff; Dialog «Lage und Grösse» und Pfeiltasten wirken auf Gruppen in Seitenachsen; Lernpfad-Seiten nicht gemessen; Exporte kennen `seite.gruppen` noch nicht (ma-export).

## Mitarbeiter, Runde 3: X-05 Rest – Pakete mit Musterseiten (K-09) und Gruppen (K-11) (`ma-austausch`, a21a61a) – **bereit**
Stand: **im Browser geprüft (Chromium ohne Fenster)**. Sonnet-Subagent; von mir nachgeprüft: Diff gelesen (`LW.muster.nachfuehren` existiert, 67b-muster.js:189), nach Merge alle 11 Tests in material-bau/werkzeug + Invarianten grün, `pruefe-vorlagen-kette.js` 55/55, Sperre selbst mit echtem Klick geprüft.
- Paket ersetzt nur das Muster «standard»; weitere Muster (`doc.muster`) und `seite.muster` bleiben; überschriebene Musterobjekte (`vonMuster`) auf ersetzte Standardobjekte werden im selben Schritt gewöhnliche Rahmen (Text/Lage bleiben; vorher nur über einen zweiten Schritt «Musterobjekte nachführen»). Plantext nennt weitere Muster und gelöste Objekte. `seite.gruppen` bleibt (gemessen).
- Anwenden bei offener Musteransicht gesperrt mit Grund (vorher gemessen: Mischzustand, Paket-Master beim Schliessen überschrieben). Der Knopf ist dabei nicht grau, der Grund kommt beim Klick.
- **Für `ma-export`:** Exporte lesen nur `doc.master`; Folien mit weiterem Muster (`seite.muster`) zeigen im Export nur das Standardmuster. Je Folie über `LW.muster.musterElemente(doc, seite)` und `LW.muster.hintergrundWert(doc, seite)` holen; Seiten mit `musterSeite` nie exportieren (nur bei offener Ansicht in `doc.seiten`).
- Offen: Pakete (68c) kennen nur ein Muster (Datenformat).

## Mitarbeiter: NX-04 Speicherbedarf der Ablage (`ma-austausch`) – **bereit**
- `LW.ablage.speicherbedarf()` (nur lesen): Bytes der Dokumente, Fassungen (davon Sicherungen), Bilder in der Datenbank, Videos in der Datei-Ablage, je Dokument. Der Trockenlauf «Umstellung der Dokumente prüfen» zeigt eine Zeile «Speicherbedarf: …».
- Gemessen gegen eine unabhängige Zählung im localStorage (`werkzeuge/pruefe-speicherbedarf.js`): Medien gleich, Fassungen 15187 zu 15163, Dokumente 112310 zu 111763 (Bytes gegen Zeichen, Umlaute); Trockenlauf weiter 0 Schreibvorgänge. In der Konto-Datenbank des Artifacts **ungeprüft** (liest jedes Teil einmal: bei vielen Dokumenten langsam). Die Grenze der Konto-Datenbank selbst ist weiter unbekannt; mit dieser Zahl kann David vor der Übernahme (X-06f) sehen, wie viel die Sicherungen dazu brauchen.

## Mitarbeiter, Runde 3: K-12a Text verkleinern, K-12b Form an Text (`ma-objekte`, a039120, 2fef4f8) – **bereit**
Stand: **im Browser geprüft (Chromium ohne Fenster)**. Sonnet-Subagent; von mir nachgeprüft: Diff gelesen, 6 Tests + Invarianten grün, Tipptest (echte Tasten) selbst wiederholt, Fotos angesehen.
- Neu `12b-autofit.js`; Feld `rahmen.autofit` ('text' | 'form', fehlt = aus); Befehl `rahmen.autofit` (nur Befehlsfeld, Wortlaut ENTWURF «Textanpassung», «Text bei Überlauf verkleinern», «Form an Text anpassen», «Nicht automatisch anpassen»). Faktor nur im Speicher (`--lw-fs` am Rahmen), Binärsuche 0,5–1, nicht während IME. `LW.autofit.faktor(rahmenId)` für Exporte (**ma-export, X-02b:** PPTX `<a:normAutofit fontScale="faktor·100000">` selbst schreiben; bei 'form' ist `r.h` schon richtig).
- Gemessen: Überlauf → Faktor 0,70, Text passt; beim Tippen nur fallend (kein Hin- und Herspringen); Löschen → steigt bis 1; ⌘Z; Neuladen berechnet neu; Lernende gleich; gold-alles und gold-praesentation Seitenbilder pixelgleich (Subagent, 0 Pixel).
- **06-modell.js** (nur Formatvorlagen-CSS): Grösse, Abstände, Laufweite als `calc(Xpt * var(--lw-fs,1))`. **Wieder frei** für die Leitung (K-10d).
- **Für die Leitung:** `material-bau/werkzeug/test-kaskade.js` (euer K-05-Test) angepasst: vergleicht CSS nach Entfernen der calc-Hülle; der alte Prüfwert (8262 Zeichen, sha256) gilt unverändert, eine Prüfung dazu (jetzt 97).
- **Entscheide (wartet auf David/Leitung):** (1) Platzhalter neuer Folien sofort mit AutoFit? Vorgabe aus. (2) K-12b: Rahmen wächst UND schrumpft bis eine Zeile (wie PowerPoint «Form an Text anpassen»); nur wachsen = eine Zeile in `messeSeite` (`Math.max(r.h, …)`).
- Gesperrt mit Grund: verkettete Rahmen, Lernpfad-Seiten, Nicht-Textrahmen, Haupttext eines Dokuments. Grenzen: direkt formatierte Schriftgrössen (`span[data-fmt]`), Tabellen-Text (40-seite.css) skalieren nicht mit.

## Mitarbeiter: Entscheid David umgesetzt – neue Folien mit «Text verkleinern» (`ma-objekte`) – **bereit, eine Zeile fehlt bei der Leitung**
- `12b-autofit.js`: `LW.autofit.neueFolie(seite, doc)` setzt `autofit: 'text'` an Textplatzhaltern (nicht verkettet, ohne eigene Einstellung) einer Präsentation. Befehl «Neue Folie» (`seite.neu`) ist in 12b umhüllt (nur während dieses Befehls).
- Gemessen (echter Klick auf «Neue Folie» im Band, Gold-Präsentation): neue Folie Titel und Inhalt `autofit: text`, ein Schritt «Neue Folie»; bestehende Folien unverändert; Duplikat übernimmt die Einstellung der Vorlage; `LW.neueSeite` ausserhalb (Import, Vorlagen, Seitenvorlagen) unverändert; ⌘Z stellt her. 6 Tests grün.
- **Bitte an die Leitung (16-rahmen.js, `LW.neu`, direkt vor dem E5-Block):** `if (doc.art === 'praesentation' && LW.autofit && LW.autofit.neueFolie) doc.seiten.forEach(function (s) { LW.autofit.neueFolie(s, doc); });` – damit auch die erste Folie einer neuen Präsentation «Text verkleinern» hat. Ich habe 16-rahmen.js nicht angefasst (dort arbeitet ihr an E5). Nicht nach `LW.neuesDokument`, weil der PowerPoint-Import es auch benutzt (46-import-pptx.js:207).
## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: X-02c PowerPoint-Import behält Gruppen — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, Playwright, 1440×900).
- 46-import-pptx.js: `sammle` rechnet umgebende Gruppen in die Teile ein (erst spiegeln, dann um die Gruppenmitte drehen; Drehung addiert, bei einer Spiegelachse negiert); `gruppeVergeben` gibt je äusserster Gruppe eine gemeinsame `rahmen.gruppe` (nur bei ≥ 2 übernommenen Rahmen; Titel/Inhalt-Platzhalter nie). Drehung der Elemente wird jetzt übernommen (vorher «geht verloren»). Spiegelungen werden nicht übernommen (Rahmen des Imports sind Textrahmen, fürs Spiegeln gesperrt), sondern unter «Nicht übernommen» gemeldet. Verschachtelte Gruppen werden zu einer Gruppe (Hinweis im Bericht).
- Neu `material-bau/werkzeug/test-import-pptx-gruppen.js` (38 Prüfungen, echte pptxtojson, PPTX im Speicher): vorher rot, nachher grün.
- Browser: selbst gebaute PPTX (skalierte Gruppe, um 90° gedrehte Gruppe, Form flipH + 30°, Einzelform) über Befehlsfeld «PowerPoint-Datei übernehmen» mit echtem Klick: Lagen und Drehungen wie gerechnet (A 35/35 mm, B 71/53, C/D gedreht 90° um die Gruppenmitte, F 30°), zwei Gruppen-Ids, Bericht mit neuen Hinweisen, Wahl eines Teils umfasst die Gruppe (2 Griffkästen «ist-gruppe»), ⇧⌘G hebt auf, ⌘Z stellt her, 0 Konsolenfehler.
- **Befund (nicht von X-02c, auch bei im Werkzeug gruppierten Textrahmen gemessen):** echter Klick auf den Text eines gruppierten Textrahmens wählt die Gruppe nicht (Schreibmarke statt Gruppenwahl), obwohl 13-objekte.js:463 das vorsieht. Für den Besitzer von 13-objekte.js.
- Alle Tests grün: fluss 52, story 97, kaskade 29, objekte 83, lpfrei 99, kern 24, import-pptx-gruppen 38, Invarianten-Selbsttest.

## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: Spiegeln (K-11a) in PDF, PowerPoint, Word — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Klicks), PowerPoint/Word nur am XML und in LibreOffice (vom Subagenten), nicht in PowerPoint/Word selbst.
- 40-export-pdf.js: Spiegelmatrix um die Rahmenmitte nach der Drehmatrix (erst spiegeln, dann drehen), nur Bild und Form; Form mit Text: Form und Text als zwei Bilder, nur die Form gespiegelt. `O.alsPng` (13-objekte.js) bleibt unverändert und darf NICHT spiegeln.
- 42-export-pptx.js: `flipH`/`flipV` an Bild und Form (PptxGenJS schreibt sie ins `<a:xfrm>`), `rot` unverändert.
- 45-export-word.js: `transformation.flip` an Bild und Form; Form mit Text wird selbst gemalt (Form gespiegelt, Text lesbar) und bekommt kein flip. **45-export-word.js ist damit wieder frei (X-01).**
- Neu `material-bau/werkzeug/test-export-spiegeln.js` (14 Prüfungen, Matrix-Reihenfolge mit Gegenprobe).
- Browser (Leitung selbst): Präsentation mit Bild 30° und Pfeilform mit Text; echter Rechtsklick › «Ausrichten …» › «Waagrecht spiegeln» (Bild → 330°, Form spiegelH); «Exportieren» › «Als PDF/PowerPoint/Word-Datei speichern»: PDF-Seite (pdftoppm) gleich wie Editor, Pfeil nach links, «Weiter» lesbar; PPTX `<a:xfrm flipH="1" rot="19800000">`, `<a:xfrm flipH="1">`; DOCX `<a:xfrm flipV="false" flipH="true" rot="19800000">`; 0 Konsolenfehler. Ohne Spiegel: PPTX-/DOCX-XML und PDF-Inhaltsströme von gold-alles, gold-praesentation gleich wie vorher (Subagent, gemessen).
- Alle Tests grün: fluss 52, story 97, kaskade 29, objekte 83, lpfrei 99, kern 24, import-pptx-gruppen 38, export-spiegeln 14, export_test 72, Invarianten-Selbsttest.
- **Bekannte Abweichungen:** (1) **Editor (13-objekte.js, Mitarbeiter 1):** `spiegelAnwenden` spiegelt das ganze `.lw-form` samt `.lw-form-text`, der Formtext steht im Editor spiegelverkehrt («retieW», gemessen); die Exporte halten ihn lesbar (Vorgabe «Formtext nicht spiegeln»). (2) PDF und Word: der Formtext bleibt an der Stelle der ungespiegelten Form (bei asymmetrischen Formen wie Pfeil sitzt er dann über der Spitze statt im Körper; PowerPoint verschiebt das Textfeld mit). (3) PowerPoint, Form mit Text und flipV: Text steht dort vermutlich auf dem Kopf (nicht gemessen).

## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: X-02a Stufe 1, PowerPoint-Gruppen als `p:grpSp` — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Klicks); in PowerPoint selbst **ungeprüft** (David: Gruppe anklicken, keine Reparaturmeldung).
- 42-export-pptx.js: `objNamen[n].gruppe` aus `rahmen.gruppe` (nur Folien, nicht Master); `gruppenNachziehen` hüllt in `folieNachziehen` die Formen einer Gruppe in `<p:grpSp>` (off = chOff, ext = chExt = Umhüllende in EMU, bei gedrehten Kindern die gedrehte Fläche); neue Gruppen-Id über der höchsten Form-Id; Kinder-Ids bleiben. Gruppe mit 1 Form und Platzhalter: nicht eingehüllt. Schalter `LW.pptx.ohneGruppen = true` = altes Verhalten.
- Stapelfolge: die Gruppe steht an der Stelle ihres untersten Kinds; liegt ein ungruppiertes Objekt zwischen Gruppenmitgliedern, kommt es über die ganze Gruppe (in OOXML nicht anders abbildbar).
- **Entscheid für David (wartet auf David, vorläufig so gebaut):** Gruppe mit animiertem Mitglied oder mit Video/Ton bleibt in PowerPoint einzelne Formen, mit Meldung «Auf Folie N bleibt eine Gruppe in PowerPoint einzelne Formen, weil …». Alternative: Animation auf die ganze Gruppe.
- Neu `material-bau/werkzeug/test-pptx-gruppen.js` (18 Prüfungen, vorher rot).
- Browser (Leitung selbst): drei Formen, zwei per Shift-Klick gewählt, ⌘G; «Exportieren» › «Als PowerPoint speichern»: genau ein `<p:grpSp>` «Gruppe 1», off 1440000/1440000, chExt 4680000×1800000 (= 130×50 mm, stimmt), XML wohlgeformt, keine Meldung; Rundreise über «PowerPoint-Datei übernehmen»: F1/F2 gleiche Gruppe, F3 ohne, Lagen gleich (40/40, 120/60, 200/80 mm). 0 Konsolenfehler.
- Subagent (gemessen): ohne Gruppen PPTX-Teile von gold-alles gleich wie vorher; gold-praesentation nur Folie 8 (die Gruppenfolie) anders; LibreOffice wandelt ohne Fehler.
- Nicht gebaut: Stufe 2 (Gruppendrehung/-spiegelung/-skalierung, verschachtelt; braucht K-11b), Gruppen im Master/Layout.
- Alle Tests grün: fluss 52, story 97, kaskade 29, objekte 83, lpfrei 99, kern 24, import-pptx-gruppen 38, export-spiegeln 14, export_test 72, pptx-gruppen 18, Invarianten-Selbsttest.

## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: X-02a Stufe 2, verschachtelte und gedrehte Gruppen — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Maus) und mit LibreOffice angezeigt; in PowerPoint selbst **ungeprüft**. main (K-11b) ist hineingeführt (ce720c1).
- 42-export-pptx.js `gruppenNachziehen`: Gruppenpfad aus `seite.gruppen[g].eltern` (oberste … unmittelbare), innere `<p:grpSp>` in äusseren; Gruppe mit Drehung: `rot` am grpSp, Kinder um die Gruppenmitte zurückgedreht (Kind-rot = Kinddrehung − Gruppendrehung), off/ext = Umhüllende im Gruppenraum; verschachtelt relativ zur umgebenden Gruppe. Kein flip am grpSp (die Kinder tragen die Spiegelung schon). Rückfall nur bei gedrehter Gruppe mit Tabelle: ohne Gruppendrehung, mit Meldung. Sperre wegen Animation/Medium gilt für die ganze Gruppenkette.
- test-pptx-gruppen.js: 62 Prüfungen (45°, 90°, 30°, 180°, verschachtelt mit/ohne Drehung, Tabelle, Vorwärtsrechnung aller Kindlagen ±1,5 EMU); gegen den alten Code 21 rot.
- Browser (Leitung selbst): zwei Formen per Shift-Klick + ⌘G gruppiert, am Drehgriff mit der Maus gedreht (Gruppe 350,5°, Kinder 351°), «Exportieren» › «Als PowerPoint speichern»: `<a:xfrm rot="21030000">` an «Gruppe 1», Kinder ohne rot an der Ausgangslage; LibreOffice-PDF (pdftoppm) gleich wie Editor; 0 Konsolenfehler. Subagent (gemessen): verschachtelt 90°/45° wie Editor, Rundreise über den Import auf 0,01 mm/0,0°, gold-alles/gold-praesentation gleich wie Stufe 1.
- Nicht im Browser gemessen: gespiegelte Gruppe, Tabellen-Rückfall (nur Node-Test/gelesen).
- Alle Tests grün: fluss 52, story 103, kaskade 96, objekte 129, lpfrei 99, kern 24, import-pptx-gruppen 38, export-spiegeln 14, export_test 72, pptx-gruppen 62, Invarianten-Selbsttest.

## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: X-02c Stufe 2, Import verschachtelter und gedrehter Gruppen — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, Import über das Befehlsfeld mit echtem Klick).
- 46-import-pptx.js: jede `p:grpSp` mit ≥ 2 übernommenen Rahmen wird eine eigene Gruppe; `rahmen.gruppe` = unmittelbare Gruppe, `seite.gruppen[g] = { id, eltern, drehung (absolut wie K-11b), spiegelH:false, spiegelV:false }`; innere Gruppe mit 1 Rahmen löst sich in die äussere auf. Ohne Verschachtelung/Drehung kein `seite.gruppen` (wie Stufe 1). Hinweis im Bericht angepasst.
- test-import-pptx-gruppen.js: 51 Prüfungen (verschachtelt 90°/45°, eine Gruppe 45°, Einzelkind innen), vorher 12 rot.
- Browser (Leitung selbst): mit echter Maus gedrehte Gruppe (350,5°) exportiert, über «PowerPoint-Datei übernehmen» zurück: `seite.gruppen` eine Gruppe, drehung 351, eltern null, Wahl eines Kinds umfasst die Gruppe; 0 Konsolenfehler. Subagent (gemessen): verschachtelt (aussen 90°, innen absolut 135°) Rundreise exakt, Gruppenkasten an gleicher Stelle (Fotos verglichen).
- **Befund (Bibliothek, vorbestehend):** pptxtojson rundet jede Drehung auf ganze Grad (`Math.round(t/6e4)`, gelesen); 350,5° kommt als 351° zurück. Gilt für alle importierten Drehungen.
- Offen: Gruppen-Flip aus PowerPoint setzt Drehung d (nicht 360−d), nicht gegen PowerPoint gemessen; importierte Formen kommen weiter als Textrahmen ohne Füllung (vorbestehend).
- Alle Tests grün: fluss 52, story 103, kaskade 96, objekte 129, lpfrei 99, kern 24, import-pptx-gruppen 51, export-spiegeln 14, export_test 72, pptx-gruppen 62, Invarianten-Selbsttest.

## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: X-02b AutoFit im PowerPoint-Export — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Tasten); in PowerPoint selbst **ungeprüft**. `ma-objekte` (K-12a/b) ist hineingeführt (120405e); K-12 ist noch nicht in main.
- 42-export-pptx.js: Rahmen mit `autofit 'text'`: `<a:normAutofit fontScale="Faktor·100000" lnSpcReduction="min(20000, (1−Faktor)·100000)"/>` (Faktor aus `LW.autofit.faktor`, ganze Prozent, 0,5…1; ohne Überlauf `<a:normAutofit/>`), Läufe behalten die ursprüngliche Schriftgrösse; `'form'`: `<a:spAutoFit/>` (Höhe ist schon r.h). Auch für den Titel-Platzhalter. Rahmen mit autofit, die nicht ein reines Textfeld sind (Tabelle, Bild, Bausteine): Meldung je Folie «… wird «Text verkleinern» bzw. «Form an Text» … nicht nach PowerPoint übernommen.» Meldung bei verkleinertem Text (Hinweis Arial statt Inter, stimmt: 42:9).
- Neu `material-bau/werkzeug/test-pptx-autofit.js` (32 Prüfungen, vorher rot).
- Browser (Leitung selbst): Textrahmen, ⌘K «Textanpassung» › «Text bei Überlauf verkleinern» (echte Tasten/Klick), Text mit der Tastatur verlängert → Faktor 0,78; «Exportieren» › «Als PowerPoint speichern»: `<a:normAutofit fontScale="78000" lnSpcReduction="20000"/>`, Läufe sz="1100" unverändert, Meldung «… auf 78 % verkleinert …»; 0 Konsolenfehler. Subagent (gemessen): ohne autofit gold-alles/gold-praesentation unverändert; 'form' → `<a:spAutoFit/>`; LibreOffice beachtet den fontScale-Wert nicht (rechnet selbst), also kein Beleg für PowerPoint.
- Offen: lnSpcReduction bei festen Zeilenabständen (`spcPts`) in PowerPoint (vermutet wirksam/harmlos); Faktor ist der letzte Editor-Messwert (ohne Messung 1 → `<a:normAutofit/>`); Word-Export ohne AutoFit (nicht Teil von X-02b).
- Alle Tests grün: fluss 52, story 103, kaskade 97, objekte 129, lpfrei 99, kern 24, import-pptx-gruppen 51, export-spiegeln 14, export_test 72, pptx-gruppen 62, pptx-autofit 32, Invarianten-Selbsttest.

## Mitarbeiter 2, K-09-Rest (`ma-objekte`): Seitenzahlen ohne Musterseiten — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Klicks: Reiter Ansicht → Folienmaster → Schliessen). Sonnet-Subagent; von mir Diff gelesen, Seitenliste selbst ergänzt, selbst gemessen.
- **Nachtrag (Befund Mitarbeiter 1):** `LW.seitenZaehlung` steht jetzt in 11-seiten.js statt 00-kern.js (das die Leitung für K-01 behält; 00-kern.js ist wieder unverändert wie main); test-master.js holt die Funktion als Auszug aus 11-seiten.js. Die Statuszeile zeichnet bei `doc-geaendert` nur noch neu, wenn sich die Seitenzahl ändert (nicht bei jedem Tastendruck). Nachgemessen: gleiche Werte wie unten, test-master 33, alle Reihen grün.
- Neu `LW.seitenZaehlung(doc, id)` (zuerst in 00-kern.js, siehe Nachtrag): echte Seiten und Musterseiten getrennt gezählt. Statuszeile (16-rahmen.js, frischt jetzt auch bei `doc-geaendert` auf), Zoomleiste (19-zoomleiste.js), Panel «Seiten/Folien» (17-panel.js) und Seitenliste (11-seiten.js) zählen Musterseiten nicht mit.
- Gemessen, Präsentation mit 3 Folien: Musteransicht offen → Statuszeile «Muster 1 von 1», Panel 3, Seitenliste 1, 2, 3 und «M» (Muster «Standard», Musterseite); geschlossen → «Folie 1 von 3», Liste 1–3. Vorher (gelesen) zählten Statuszeile und Zoomleiste «x / 4», die Liste nannte die Musterseite «Folie 4». 0 Konsolenfehler.
- Tests: alle 6 Reihen + Invarianten grün, test-master 33 (2 neue Prüfungen).
- **Meine Wahl, bitte bestätigen:** Musterseiten bleiben in der Seitenliste sichtbar (sie sind bei offener Ansicht die bearbeitbaren Seiten), aber mit «M» statt Nummer. Alternative: ausblenden wie PowerPoint (zeigt in der Masteransicht nur Master). Wortlaut ENTWURF: «Muster 1 von 1», «Musterseite».
- Nebenbefund (Subagent gemessen, Ursache nicht gesucht): Nach dem Schliessen der Musteransicht steht die Auswahl auf Folie 1, nicht auf der vorher gewählten Folie (schon vor dieser Änderung so).

## Mitarbeiter 2: Wortliste zum Abhaken (`ma-lernpfad`, `aenderungen/wortliste.html`) — **bereit**
Stand: **im Browser geprüft** (Chromium, 390 px breit: 2 Häkchen per Klick → «2 von 37 abgehakt», nach Neuladen weiter 2, keine waagrechte Rollleiste, 0 Fehler).
- **Nachtrag (Befund Mitarbeiter 1, von mir per grep nachgeprüft):** 7 Einträge ergänzt (Lernpfad-Entwürfe aus «Für David zur Freigabe (Entwürfe)»: Sperrtext, «Wissen», leere Überzeile «Nachschlagen»; sichtbar neu ohne Vermerk: «Vor Umstellung auf Modell N», «Die Musteransicht ist offen …», «Umstellung der Dokumente prüfen», «Text lässt sich nicht spiegeln …»). Jetzt 44, im Browser geprüft (2 Häkchen bleiben nach Neuladen).
- Erste Fassung: 37 Wörter mit Fundstelle, nach Thema: 22 aus STAND.md (main, ma-austausch, ma-export; ein Haiku-Subagent hat gesammelt, von mir Stichproben in den Zeilen 35 und 519 nachgelesen), 13 aus dem Code ergänzt, wo STAND die Liste mit «…» abkürzt (K-08 Ebenen, K-09 Muster), 2 neue aus K-09-Rest.
- Häkchen im Browser gespeichert (localStorage, Schlüssel `lw-wortliste-v1`); «Alle Häkchen entfernen» mit Rückfrage. Neue Wörter späterer Schritte: Liste neu erzeugen oder Eintrag von Hand ergänzen.
## Mitarbeiter 1, ab 28.11. spät: Punkt 4 und 6 (Absprache mit Mitarbeiter 2 per Nachricht)
- **Belegt (nur prüfen, nichts ändern):** Punkt 4 Nachtests K-04b (Pfeiltasten und Markieren über die Naht, IME, Liste und Tabelle im geteilten Absatz) und K-07 (Hindernis mitten in einem geteilten Absatz, Bild als Hindernis); Punkt 6 zweite Abnahme der Entscheid-Zweige A–D in main (9a6bb03). Dazu Gegenlesen von K-09-Rest (ma-objekte 4b71969) und Wortliste (ma-lernpfad 861c800) des Mitarbeiters 2. Befunde folgen hier.
- Mitarbeiter 2 gebeten, Nachtests und zweite Abnahme aus seiner Belegung zu nehmen; er behält Exporte (Punkt 1), X-01, X-02-Rest, K-13d.
- **Gegenlesen Mitarbeiter 2 (gelesen/gemessen von Mitarbeiter 1):**
  - K-09-Rest (ma-objekte 4b71969): Logik in Ordnung (`LW.seitenZaehlung` zählt Musterseiten getrennt; Seitenliste «M», Statuszeile «Muster n von m»). Befunde: (1) ändert `00-kern.js`, das die Leitung für K-01 behält (nur eine neue Funktion, aber Absprache nötig); (2) Statuszeile zeichnet jetzt bei jedem `doc-geaendert` neu, auch beim Tippen (vermutet billig, nicht gemessen). Nicht im Browser nachgeprüft.
  - Wortliste (ma-lernpfad 861c800): 37 Häkchen, Speichern mit try/catch, keine fremden Skripte (gelesen). **Unvollständig (gemessen per grep):** Es fehlen die Entwürfe aus dem Abschnitt «Für David zur Freigabe (Entwürfe)» (Spur Lernpfad): Sperrtext «Im Lernpfad-Dossier hat jede Seite ihre eigene Gestaltung …», Legenden-Kopf «Wissen», leere Überzeile bei «Nachschlagen»; ebenfalls nicht als ENTWURF markiert, aber neu sichtbar: Fassungsname «Vor Umstellung auf Modell N», Sperrtext «Die Musteransicht ist offen …», Befehl «Umstellung der Dokumente prüfen», «Text lässt sich nicht spiegeln …». Vermutet: Suche nur nach «ENTWURF», nicht nach «Entwürfe»/«Entwurf».

## Mitarbeiter 1: Punkt 4 Nachtests K-04b/K-07 und Punkt 6 zweite Abnahme A–D (main 9a6bb03) – Befunde
Nur geprüft, nichts geändert. Zwei Sonnet-Subagenten (Browser, echte Tasten/Maus); von mir selbst nachgestellt: B5 und B1 (gemessen, gleiche Ergebnisse), Raster und Druckbar (gelesen im Code). Skripte/Fotos im Scratchpad der Sitzung (sj/, sk/).
**Punkt 4 – Fluss/Teilung (für die Leitung, 10d-fluss.js, 13e-umfluss.js):**
- **B5 schwer: Hindernis mitten in einem geteilten Absatz → Text auf keiner Seite sichtbar.** Form «Quadrat» (oder Bild) in Rahmen 1 mitten im über die Naht geteilten Absatz: von 250 Wörtern nur 141 sichtbar (selbst gemessen); «Oben und unten»: 187 fehlen. Modell vollständig, nur Anzeige. Ursache vermutet: Fortsetzung in Rahmen 2 mit `margin-top:-schnitt` setzt gleichen Umbruch in beiden Rahmen voraus; das Hindernis bricht nur in Rahmen 1 anders um. Hindernis über oder unter dem geteilten Absatz: sauber.
- **B6:** Bild mit «Passend» oberhalb eines geteilten Absatzes: `.lw-geteilt` verschwindet nach dem asynchronen Umriss, 126 Wörter doppelt, Rahmen 1 läuft über den Seitenrand; `LW.fluss.plane([sid]); LW.fluss.jetzt()` stellt es her (Neuzeichnen in 13e ohne Fluss).
- **B1:** Pfeil rechts/unten (und Umschalt+Pfeil) von der letzten Zeile in Rahmen 1 laufen nicht nach Rahmen 2: Rahmen 1 scrollt innen (`scrollTop` 19,7) bzw. Pfeil unten springt an den Absatzanfang (Zeichen 0) (selbst gemessen). Pfeil links/oben zurück und Ende-Taste in Ordnung. Tippen landet trotzdem an der richtigen Modellstelle.
- **B2:** Maus-Ziehen von Rahmen 1 nach Rahmen 2 markiert bis zum Absatzende (⌘B fettet 335 statt ~95 Zeichen); Umschalt+Pfeil über die Naht im Modell richtig.
- **B3:** IME (synthetisch über CDP) in der Fortsetzung (Rahmen 2): Komposition bricht durch Neuverteilen ab, Zeichen doppelt («か漢» statt «漢»). In Rahmen 1 sauber. Echte IME nicht prüfbar.
- In Ordnung: Liste im geteilten Absatz (Nummer/Punkt einmal, Fortsetzung ohne zweites Zeichen), Tabelle nach dem geteilten Absatz, Tippen/⌘Z in Zelle. Hinweis B4: Tabellen werden nie geteilt (höher als ein Rahmen → ragt über, Übersatz 0) – mit David klären.
**Punkt 6 – zweite Abnahme A–D (alle 17 Testreihen + Selbsttest grün):**
- **A Ebenen:** Löschen mit Rückfrage, Fluss-Rahmen wandern, ⌘Z/⌘⇧Z: in Ordnung (gemessen). **Fehler:** «Druckbar» aus (und ausgeblendete Ebene) nimmt **Bilder** nicht aus dem PDF (gemessen mit pdfimages: 2 Bilder bleiben; Text und Formen fehlen richtig). Ursache gelesen: 40-export-pdf.js ~677 (`figure.lw-bild img`) und `objektMasse` prüfen `visibility` nicht → **ma-export**. Kleinigkeiten: Wortlaut «mit ihrem 1 Objekt» (13f-ebenen.js:166); «Ebene löschen» löscht auch gesperrte Objekte ohne Hinweis (normales Löschen verweigert) – David fragen.
- **B Raster:** **Abweichung vom Entscheid «getrennt wie PowerPoint»:** «Am Raster ausrichten» wirkt nur, wenn «Intelligente Führungslinien» an ist (gemessen, 5 Kombinationen; gelesen 13-objekte.js:819 `kanten()` und :786 `raste()` brechen bei `!O.einrasten()` vor `rastZiele()` ab). Grundlinienraster: Absätze auf Rasterlinien (gemessen). Kleinigkeit: 12-text.js:503 «Das Raster zeigst du im Reiter Ansicht» – Schalter heisst «Grundlinienraster».
- **C Kopf/Fuss:** Lage je Abschnitt richtig (gemessen: Abschnitt 2 Kopf 55/115/36 mm, Fuss 261 mm), «Erste Seite anders» nicht vererbt (gemessen). Kleinigkeiten: kein Hinweis im Dialog, dass «Erste Seite anders» nur im Abschnitt gilt; veraltete Kommentare 07-dossier.js ~175, 07b-abschnitte.js Kopf; Exporte 45:1137 / 42:408 `kopfOben(doc)` ohne Abschnittsränder (**ma-export**). **Fund K-13a:** Enter in einem Absatz mit Abschnittsmarke kopiert die Marke in den neuen Absatz → jedes Enter ein neuer Abschnitt (gemessen) – Leitung.
- **D Umfluss «Passend»:** folgt Ellipse, Raute (auch gedreht), freigestelltem Bild; ⌘Z, JSON-Runde (gemessen). PDF ignoriert Umfluss ganz (bekannte Exportlücke, **ma-export**). «Passend» fällt ohne Umriss still auf «Quadrat» zurück (gelesen).
## Mitarbeiter 2, Exporte ergänzen, Schritt 1: PDF kennt Umfluss, Ebenen und weitere Muster (`ma-export`) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster; Probedokument über `LW.aendern` gebaut, Export über echte Klicks auf «Exportieren» › «Als PDF speichern», PDF mit pdftoppm angesehen). Skripte: scratchpad pw-f/probe.js, lauf.sh.
- **Vorher gemessen** (Dokument mit Fluss, 3 Seiten, 2 Abschnitten; Ebenen «Nicht drucken» `druck: false`, «Ausgeblendet» `sichtbar: false`, ein `verborgen`-Objekt; Muster «Zwei» auf Seite 2; Ellipse mit Umfluss; gespiegelter Pfeil mit Text): PDF zeigte alle drei unsichtbaren Objekte, Text lief unter der Ellipse durch, das Objekt aus Muster «Zwei» fehlte (Hintergrund war da). Kopf/Fuss je Abschnitt und Spiegeln stimmten schon.
- **Ursachen (gelesen):** 13e-umfluss.js setzt Platzhalter in `rendereSeite` erst nach dem Einhängen (Mikroaufgabe), 40-export-pdf.js misst sofort; Objekte gehen als Bild ins PDF ohne Blick auf die Ebene; Musterobjekte wurden nur in `doc.master` gesucht.
- **Änderung 40-export-pdf.js (messeSeite):** Umfluss sofort setzen (`LW.umfluss.setze` auf dem eingehängten Rahmen); danach Rahmen mit `!LW.ebenen.ausgabe(doc, r)` entfernen (Text bleibt umbrochen wie im Editor); Musterobjekte über `LW.muster.musterElemente(doc, seite)`.
- **Nachher gemessen:** Text fliesst links um die Ellipse («Quadrat» und «Passend»/Kontur), die drei unsichtbaren Objekte fehlen, «MUSTER-ZWEI» auf Seite 2, Präsentation (2 Folien) ebenso. 0 Konsolenfehler. Alle Tests grün (6 Reihen + Invarianten, export_test 72, spiegeln 14, pptx-gruppen 62, autofit 32, import-gruppen 51, umfluss 38, ebenen 46, master 31, abschnitte 60).
- Offen: Musterobjekte auf Ebenen (haben keine Ebene, nicht geprüft); Bilder mit Umfluss «Passend» nur mit Form geprüft.

## Mitarbeiter 2, Exporte ergänzen, Schritt 2: PowerPoint kennt Ebenen, weitere Muster, Abschnittsränder; 42:407 auf D.kopfFuss (`ma-export`) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster; Export über echte Klicks; Datei mit Python/zipfile gelesen und mit LibreOffice gerendert). PowerPoint selbst ungeprüft.
- **Vorher gemessen:** alle drei unsichtbaren Objekte in slide1.xml; «MUSTER-ZWEI» und gelber Hintergrund fehlten; Kopf/Fuss sassen am Dokumentrand.
- **42-export-pptx.js:**
  - `LW.ebenen.ausgabe(doc)` zu Beginn von `erzeuge` (Zeichenfolge nach Ebene, ohne Ausgeblendetes/Nicht-Druckbares) mit Meldung «N Objekte auf ausgeblendeten oder nicht druckbaren Ebenen … sind nicht in der Datei.»
  - Weitere Muster (`seite.muster`, mit Basis) werden je Kette ein eigenes Folienlayout «… – Muster ‹Name›» mit ihren Objekten (über die vorhandene Hilfsfolie → `layoutsNachziehen`) und ihrem Hintergrund. Kette ohne Basis «Standard» → Layout blendet die Masterobjekte aus (`showMasterSp="0"`). Folien mit überschriebenen Musterobjekten (`vonMuster`): Layout ohne Masterobjekte, `LW.muster.musterElemente` direkt auf der Folie hinter dem Inhalt, mit Meldung.
  - Umfluss: Meldung «Textumbruch um Objekte gibt es in PowerPoint nicht: Der Text läuft auf Folie n unter dem Objekt durch.» (nur wenn ein Hindernis einen Textrahmen trifft).
  - Kopf/Fuss: Ränder des Abschnitts (`D.seitenRaender`, `D.kopfOben/fussOben(doc, R)`); Rohzeile für die Seitenzahl jetzt `kf.rohKopf/rohFuss` statt `doc.kopfzeile` (alte Zeile 407).
- **Nachher gemessen:** Dokument-Probe: Folie 2 → `slideLayout3` «Ohne Titel – Muster Zwei» mit «MUSTER-ZWEI» und FFF3C4; unsichtbare Objekte weg; Kopf B auf Folie 3 bei x 50 mm, y 31 mm (Abschnittsrand l 50, o 40). Präsentation gleich. Varianten: Muster ohne Basis → Layout «… (ohne Masterelemente)», `showMasterSp="0"`, Hintergrund DDEEFF; überschriebenes Musterobjekt → genau ein Objekt auf der Folie, Meldung. Bericht enthält die neuen Meldungen. 0 Konsolenfehler. Alle Tests grün (wie Schritt 1).
- Offen: Musterobjekte, die selbst auf einer Ebene liegen (nicht geprüft); ein Muster mit `ohneMaster`-Folie und Layout-Elementen zusammen nur gelesen.

## Mitarbeiter 2, Exporte ergänzen, Schritt 3: Word kennt Ebenen, Muster, Abschnitte und Umfluss (`ma-export`, 5d9239f) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster; Export über echte Klicks; document.xml/header*.xml mit Python gelesen, mit LibreOffice gerendert). Word selbst ungeprüft. Sonnet-Subagent; von mir Diff gelesen (auch gegen D.abschnittZeile/kopfErste), Probe selbst wiederholt, alle Tests selbst laufen lassen.
- **Vorher gemessen:** 1 `w:sectPr`, Ränder des Dokuments auch in Abschnitt 2, nur «Kopf A»; 8 verankerte Bilder, alle `wrapNone`; die drei unsichtbaren Objekte als Bild drin; Muster nur `doc.master`.
- **45-export-word.js:** `LW.ebenen.ausgabe` (mit Meldung wie PowerPoint); Musterobjekte je Seite über `LW.muster.musterElemente`; je Abschnitt (`LW.abschnitte`) ein Word-Abschnitt (NEXT_PAGE) mit eigenen Rändern (`D.seitenRaender`), Kopf/Fuss-Abstand (`kopfOben/fussOben(doc, R)`), eigener Kopf-/Fusszeile (`D.abschnittZeile`, «erste Seite anders» je Abschnitt, Inhalt der ersten Seite jetzt übernommen), Seitenzählung ab 1, `{seiten}` → SECTIONPAGES bei mehreren Abschnitten; «gerade Seiten anders» mit `evenAndOddHeaders` (gilt in Word fürs ganze Dokument, Meldung). Umfluss: rechteck → `wrapSquare` (grösste Seite), oben-unten → `wrapTopAndBottom`, Passend → `wrapTight` mit Rechteck-Polygon (Meldung: Word folgt dem Rechteck, nicht dem Umriss); Abstand als distT/B/L/R; nur wenn das Objekt im Werkzeug für den Fliesstext ein Hindernis ist (`LW.umfluss.hindernisse`), sonst wie bisher. Meldungen für freie Textfelder (weichen in Word nicht aus) und «nur ein Teil weicht aus».
- **Nachher gemessen (von mir):** 2 `w:sectPr`; pgMar Abschnitt 1 o/r/u 1134, l 1417; Abschnitt 2 o 2268, r/l 2835, u 1701, header 1757 (31 mm); header1 «Kopf A», header2 «Kopf B»; 6 Anker, einer `wrapSquare`; LibreOffice: Text fliesst um die Ellipse, «MUSTER-ZWEI» nur auf Seite 2, unsichtbare Objekte weg. Bericht: «verschiedene Hintergründe … Es gilt der von Seite 1», «3 Objekte … nicht in der Datei». Subagent zusätzlich gemessen: oben-unten → wrapTopAndBottom, Passend → wrapTight; 3 Abschnitte über `seite.abschnitt` mit SECTIONPAGES, gerade/ungerade, titlePg nur im ersten. 0 Konsolenfehler. Alle Tests grün (wie Schritt 1, dazu umfluss 38).
- **Frage an David:** Word kennt nur einen Hintergrund. Umgesetzt: der von Seite 1, mit Meldung. Alternative: Hintergrund als Bild hinter jede Seite legen.
- Offen: `kopfErste/fussErste` in einem späteren Abschnitt nur gelesen, nicht gemessen; Hoch/quer je Abschnitt kommt mit K-13d.

## Mitarbeiter 2, X-01a Teil 1: Word-Export mit Story und Umbruchregeln (`ma-export`, 302fa7f) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, Export über echte Klicks bzw. `LW.docxExport.erzeuge`; XML mit Python, LibreOffice-Bilder). Word selbst ungeprüft. Sonnet-Subagent; von mir Diff gelesen und eigene Probe wiederholt.
- **Story statt Seiten** (nur `doc.fluss === 'an'`, Dokument, Hauptstory): Haupttext = ein durchlaufender Absatzstrom je Word-Abschnitt; Seitenwechsel nur bei «Seitenumbruch davor» oder Abschnittsbeginn (Abschnittswechsel). Jeder Block genau einmal (geteilter Absatz K-04b einmal). Objekte/Muster einer Seite hängen am ersten Absatz, der auf der Seite beginnt; beginnt keiner (nur Fortsetzung), am vorigen Absatz desselben Abschnitts, mit Meldung. Meldung bei jedem Fluss-Export: «Der Haupttext fliesst in Word durch …».
- **Umbruchregeln:** keepNext/keepLines der Vorlagen jetzt in styles.xml (vorher nirgends, gemessen 0), am Absatz nur Abweichungen aus `LW.umbruch` (keepNext, keepLines, pageBreakBefore; Seitenumbruch davor übersteuert «nicht trennen» wie `LW.fluss.grenze`). Witwen/Waisen: `widowControl` in docDefaults, an wenn witwen ≥ 2 oder waisen ≥ 2 (Word kennt nur beides zusammen).
- Rückweg: `LW.docxExport.alt = true` (alter Weg).
- **Gemessen (von mir, Probe mit Fluss, 2 Abschnitten):** 24 `w:p` = 24 Absätze, jeder «Absatz n:» genau einmal, 0 pageBreakBefore, 2 sectPr, Anker und Umfluss wie Schritt 3; styles keepNext 4, widowControl 1. **Vom Subagenten gemessen:** Regression ohne Fluss: gold-alles und gold-60-seiten, document.xml nach Entfernen der Zufalls-Ids gleich wie vorher (222 bzw. 359 w:p); Fluss-Dokument mit 60 Blöcken: 60 w:p, Überschrift mit keepNext steht in LibreOffice oben auf der nächsten Seite, «Seitenumbruch davor» beginnt eine Seite, geteilter Absatz einmal. Tests alle grün.
- **Fragen an David:** (1) Meldung «Der Haupttext fliesst in Word durch …» bei jedem Fluss-Export (löst «Bericht zeigen» aus) – so lassen? (2) Seite ohne eigenen Absatzbeginn: Objekte am vorigen Absatz (gewählt) oder am nächsten? (3) widowControl an, wenn Witwen ODER Waisen ≥ 2 (gewählt), oder nur wenn beide?
- Offen: gemischte Dokumente (feste Lernpfad-Seiten im Fluss) nur gelesen; Fluss-Dokument mit mehreren Abschnitten und verschiedenen Rändern nur klein geprüft. styles.xml ändert sich auch bei Dokumenten ohne Fluss (Regeln der Überschriften-Vorlagen, widowControl) – gewollt.

## Mitarbeiter 2, X-01a Teil 2: Word-Export mit Stilvererbung und Zeichenvorlagen (`ma-export`, f74ccc9) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, Export über echten Klick; styles.xml/document.xml mit Python; LibreOffice-Bild gegen Editor-Bild). Word selbst ungeprüft. Sonnet-Subagent; von mir Stile in der Datei gelesen, Bilder verglichen, Tests selbst laufen lassen.
- `baueStile`: `basedOn` = Basis der Vorlage (`LW.vorlageBasisMoeglich`, Zyklus/fehlend → Normal), `next` = Folgevorlage (`LW.folgeVorlage`), nur Abweichungen zum Elternstil (zurückgesetzte Werte ausdrücklich aus), Eltern vor Kindern. Zeichenvorlagen (`art: 'zeichen'`, eingebaute Betont/Hervorgehoben nur wenn benutzt) als `characterStyles` `LWZ<id>`, Läufe mit rStyle; nicht mehr als Absatzstil. XOR (`zeichenLauf`): wo Word (direkt gewinnt, sonst XOR) vom Werkzeug abweicht, steht fett/kursiv direkt am Lauf (auch «nicht fett»). Rückweg `LW.docxExport.alt`. Neu test-word-vererbung.js (24).
- **Gemessen (von mir):** Merksatz basedOn LWstandard, nur fett + C62828; Merksatz klein basedOn LWmerksatz, nur sz 18; Zeichenstile Fettwort (b), Normalwort (b false); 7 rStyle. LibreOffice-Bild = Editor-Bild (Überschrift + Fettwort normal, Merksatz + Normalwort normal, Merksatz klein rot/fett/klein, Fachwort blau kursiv). **Subagent gemessen:** vorher verlor «Merksatz klein» Fett und Farbe (alte Ausgabe las nur eigene Felder); gold-alles/gold-60-seiten: document.xml gleich (ohne Zufalls-Ids), styles.xml nur 9 `w:next` geändert (Folgevorlagen statt Normal). Alle Tests grün.
- **Frage an David:** Betont/Hervorgehoben immer als Zeichenvorlage in jede Word-Datei (dann in Word zur Auswahl), oder nur wenn benutzt (umgesetzt)?
- Offen: Zeichenvorlage mit Grösse/Farbe/Schrift gegen direktes Format nicht abgeglichen (nur fett/kursiv); XOR in Tabellen/Kästen ohne Absatz-Kontext; zurückgesetzte Nummerierung/Gliederungsebene eines Kinds wird nicht ausgeschaltet.

## Mitarbeiter 1, Runde 7 (AUFTEILUNG-RUNDE7.md) – Belegt
- **M1-1** (ma-austausch): 48-import-html.js, 68b-vorlagenpakete.js, 68c-vorlagenpakete-daten.js, 69-seitenvorlagen.js, 69-seitenvorlagen-daten.js, 04-ablage.js, material-bau/werkzeug/vorlagen_bauen.py, VORLAGEN-REGELN.md.
- **M1-2** (ma-objekte): 13-objekte.js, 13h-gruppen.js, 13b-fuehrungslinien.js, 66-folien.js.
- **M1-4** (ma-objekte, Unterzweig ma-objekte-m14, wird in ma-objekte geführt): 06b-story.js, 07-dossier.js, 07b-abschnitte.js, pruefen.sh. Befehl `fluss.verbinden` in 06b-story.js (10d-fluss.js gehört M1-3).
- **Wartet auf M2-A:** M1-3 (Anker), M1-5 (Druckbogen). M1-6 danach.

## Mitarbeiter 1, Runde 7, M1-1 Austausch: X-04a Textfluss beim HTML-Import, NX-02 Zeichenvorlagen und Basis im Vorlagenpaket (`ma-austausch`, 30143d7) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Klicks und Tasten). Sonnet-Subagent; von mir Diff gelesen, alle Tests und beide Browserproben selbst wiederholt.
- **X-04a:** `LW.importHtml.MIT_FLUSS = true`. `H.verteilen` meldet zusätzlich `voll`, also die Seiten, deren Rest auf der Folgeseite steht. `H.fertigstellen(doc, v)` gibt das an `hauptstoryBilden` weiter: Ein Abschnittsanfang beginnt weiter eine neue Seite, eine Folgeseite nicht. Bei einem Fehler bleibt der Text auf getrennten Seiten (Rückgabe false). Rückweg: `MIT_FLUSS = false`. Gilt nur für «In Bausteine umwandeln». Bei «Bearbeitbar» und «Frei» gibt es keinen Fluss (unverändert).
  - **Gemessen (von mir):** Probedossier ohne Schalter: 7 Seiten. Mit Schalter: 6 Seiten, 1 Story, 43 Blöcke, Übersatz 0, ein geteilter Absatz. Tippen ergibt 62 Blöcke, 1× Strg+Z gibt wieder 43 Blöcke mit gleichem Hash. Nach Neuladen gleich. 0 Fehler.
  - Hinweis: Der erste Rückgängig-Schritt nach dem Import heisst «Seiten nachgeführt», weil der Editor beim Öffnen leere Schlussseiten entfernt.
- **NX-02:** VORLAGEN-REGELN «Vertrag 3, Fassung 2» mit `art: 'zeichen'`, `basis` und dem Paketfeld `vertrag: 2`. In 68b:
  - Ein abgeleitetes Format erbt die nicht genannten Felder von der Basis.
  - Eine unmögliche Basis (fehlt, Zyklus, andere Art) ergibt Basis null, aufgefüllte Felder und eine Warnung.
  - Eine Zeichenvorlage baut nie eine Absatzvorlage mit gleicher Id um.
  - Alles geschieht in einem Rückgängig-Schritt. Die Rückfrage nennt Zeichenvorlagen und abgeleitete Formate.
  - Generator: `Z()`, `ABG()`. Paket «Arbeitsblatt Klar» hat `aufgabe-tipp` (Basis aufgabe), `z-betont` und `z-merke` (Basis z-betont). Alle anderen Pakete bleiben gleich.
  - **Gemessen (von mir):** Paket angewendet: 17 Vorlagen. «Aufgabe mit Tipp» hat 16 px und Farbe von der Basis, dazu kursiv. «Merke» ist fett (von z-betont) und braun. 3× Strg+Z gibt wieder 9 Vorlagen. Ausserdem `pruefe-vorlagen-kette`: 55/55 Pakete in Ordnung (Subagent).
- **Dazu (von mir):** `material-bau/werkzeug/vorlagen_pruefen.js:142` meldete abgeleitete Formate und Zeichenvorlagen als «ohne groesse» (vorher 3 Fehler gemessen, nachher «Alle Regeln erfüllt»).
- Tests: `alle-tests.sh` GRÜN, 24 Reihen (neu: test-import-fluss 16, test-paket-kaskade 50).
- **Befehls-IDs für L1:** keine neuen. Bestehender Befehl ohne Band-Eintrag: `zeichenvorlage.setzen` (Argument: Id) für eine Auswahl der Zeichenvorlagen.
- **Wunsch an Besitzer (M2, 17c-bereich-formatvorlagen.js Z. 88/157/161, 12-text.js Z. 511/532):** `v.groesse` und `v.schrift` werden roh gelesen, deshalb zeigt ein abgeleitetes Format «Inter · undefined pt» (gemessen, Subagent, Foto). Bitte `LW.vorlageWerte(doc, id)` verwenden und «Basiert auf» anzeigen. Zeichenvorlagen haben im Bereich keine Anzeige. Kosmetik, kein Datenfehler.
- Offen/ungeprüft: Word- und PDF-Export eines Imports mit Fluss (nur gelesen); grosse Dossiers mit mehr als 50 Seiten Übersatz; Safari/Firefox.

## Mitarbeiter 1, Runde 7, M1-2 Objekte: F450, F418, F451, F161 (`ma-objekte`, 5a5cedc) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Maus und Tasten). Sonnet-Subagent; von mir Diff gelesen, F450 selbst nachgemessen, Bilder F451/F161 angesehen, alle Tests selbst.
- **F450 (13-objekte.js):** Alt, Strg oder ⌘ beim Ziehen = nichts einrasten. Raster und Hilfslinien rasten unabhängig von «Intelligente Führungslinien» (`objekt.einrasten`) ein; nur Seitenrand, Mitte, Satzspiegel und Objektkanten hängen daran.
  - **Gemessen (von mir):** Kante ohne Taste 60; mit Alt, Strg oder ⌘ jeweils 59. Raster mit ausgeschalteten Führungslinien: ohne Taste 40, mit Alt 39, mit Strg 39,5 (also frei, die halben mm vermutlich durch Rundung). Beides aus: frei.
- **F418:** Ein Eckgriff behält bei Bildern immer das Seitenverhältnis, bei allen anderen Objekten mit Umschalt. Umschalt kehrt es bei Bildern nicht mehr um. Ein Seitengriff verzerrt weiterhin.
- **F451 (13-objekte.js, 13h-gruppen.js `L.dreheAuswahl`):** Eine Mehrfachauswahl ohne Gruppe hat 8 Griffe und einen Drehgriff und dreht um die Mitte. Ein Rückgängig-Schritt «Auswahl drehen», nichts Neues im Modell (Foto angesehen).
- **F161 (66-folien.js):** Beim Layoutwechsel geht kein Inhalt verloren. Beim Zurückwechseln kehrt er in seinen Platzhalter zurück (Foto angesehen: «Links Text»/«Rechts Text» wieder an ihrem Platz). Dafür merkt sich das Feld `rahmen.war` den alten Platzhalter (optionales Feld, kein MODELL_V-Sprung). Neu: `test-layoutwechsel.js` mit 11 Prüfungen, nicht in alle-tests, von mir einzeln grün. test-objekte +20.
- Von mir nach dem Zusammenführen mit M1-4: Die neue Prüfregel NX-03 fand die direkte `.bloecke`-Lesestelle in F161. Sie liest jetzt über `LW.rahmenBloecke` (5a5cedc).
- **Befehls-IDs für L1:** keine neuen.
- **Wunsch an Besitzer (M2, 06-modell.js):** Den `war`-Mechanismus von F161 direkt in `LW.layoutAnwenden` übernehmen. Jetzt umhüllt 66-folien.js die Funktion.
- **Fragen an David:** (1) Strg/⌘ zusätzlich zu Alt als «nicht einrasten»: so lassen? (2) F418: Bilder lassen sich an der Ecke nicht mehr verzerren, nur noch am Seitengriff (wie PowerPoint). Einverstanden? (3) `rahmen.war` als gespeichertes Modellfeld: einverstanden?

## Mitarbeiter 1, Runde 7, M1-4 Textstrom: NX-01 `fluss.verbinden`, NX-03 `LW.rahmenBloecke` und Prüfregel (`ma-objekte`, 26fe0a7 + 5a5cedc) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, Befehlsfeld mit Strg+K, echte Klicks, Strg+Z als Taste). Sonnet-Subagent; von mir Diff gelesen, Klickprobe selbst auf dem zusammengeführten Stand wiederholt, alle Tests selbst (GRÜN, 23 Reihen).
- **NX-01 (06b-story.js):** `fluss.verbinden` nutzt dieselbe Grundlage wie `fluss.einschalten` und bringt eine Vorschau und eine Bestätigung dazu:
  - Ablauf: messen, Probelauf, zurücknehmen, Dialog «Abbrechen / Verbinden». Ein Rückgängig-Schritt «Hauptrahmen verbinden».
  - Gesperrt mit Grund in diesen Fällen: Lernpfad, Präsentation, schon verbunden, Modus «Lernende», kein Haupttext.
  - Wortlaut ENTWURF.
  - **Gemessen (von mir, gold-60-seiten):** vorher 60 Seiten, zu voll 5/40/58. Dialog nach 10 s: «Seiten vorher 60, nachher 63. 3 zu volle Seiten fliessen …». Nach «Abbrechen» unverändert. Nach «Verbinden» 63 Seiten, 0 zu voll, Übersatz 0. Ein zweiter Aufruf gibt den Hinweis «schon verbunden». Strg+Z gibt in einem Schritt 60 Seiten und keine Story. 0 Fehler.
- **NX-03:** `LW.rahmenBloecke(rahmen, doc?)` ist der einzige Lesezugriff ausserhalb von 06b. `pruefen.sh` zählt die direkten `.bloecke`-Zugriffe in `src/js` (ohne 06b) gegen `werkzeuge/q01/bloecke-grundwert.txt` (369). Steigt die Zahl, bricht der Bau ab; das hat der Subagent mit einer Probezeile gemessen, und es griff bei F161 echt. Senken mit `BLOECKE_GRUNDWERT_SCHREIBEN=1 sh pruefen.sh`. 07-dossier.js und 07b-abschnitte.js sind teilweise umgestellt.
- **Befehls-IDs für L1:** neu `fluss.verbinden` («Hauptrahmen zu einem Textstrom verbinden»). Vorschlag: im Band und im Befehlsfeld nur diesen Befehl anbieten, `fluss.einschalten` nicht mehr sichtbar.
- **Behoben (ma-objekte edc2bd1, M2 lieferte `LW.verlaufVorVerwerfen` in ma-export aa4e219):** Nach «Abbrechen» ist «Wiederholen» jetzt frei (gemessen: `vor: 0`, Probe mit beiden Ständen zusammen). Der Aufruf prüft, ob die Funktion da ist; bis ma-export in main ist, bleibt der alte Fehler auf ma-objekte allein bestehen. Ursprünglicher Befund: Die Probe läuft als `LW.aendern` plus `LW.rueckgaengig`. Danach ist «Wiederholen» belegt (gemessen: `vor: 1` nach «Abbrechen»). Wer dann ⇧⌘Z drückt, verbindet ohne Rückfrage; immerhin lässt sich das mit ⌘Z zurücknehmen. Bitte eine Probe ohne Verlaufseintrag, z. B. `LW.probe(fn)`, oder `LW.verlaufVorVerwerfen()`. Sobald das da ist, stelle ich um.
- **Wunsch an M1-3 (10d-fluss.js, eigenes Paket):** `LW.fluss.uebervoll(doc)` anbieten und den Zähler `neuZaehler` zurücksetzen können. Die Messung steht jetzt doppelt in 06b.
- **Frage an David:** Die Vorschau braucht etwa 10 s, mit Übersatz bis 25 s. Währenddessen steht «Die Vorschau wird berechnet …», und das verbundene Dokument ist kurz zu sehen. So annehmbar?

## Mitarbeiter 1, F067: Mehrfachauswahl auch mit ⌘-Klick (`ma-objekte`, 0457264) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Maus und Tasten). Von mir selbst gebaut.
- **13-objekte.js:** neu `zurAuswahl(e)` = Umschalt, ⌘ oder (nur Windows/Linux) Strg. Gilt für den Klick auf ein Objekt (dazu oder heraus) und für das Gummiband (zur bestehenden Auswahl). Auf dem Mac bleibt Ctrl+Klick das Kontextmenü.
- **Gemessen:**
  - Klick A ergibt A. ⌘-Klick B ergibt A,B. ⌘-Klick C ergibt A,B,C (Foto: «3 Objekte gewählt»). ⌘-Klick B nochmals ergibt A,C. Umschalt-Klick B ergibt A,B,C.
  - Gummiband um C bei gewähltem A: mit ⌘ ergibt es A,C, mit Umschalt A,C, ohne Taste C.
  - 0 Konsolenfehler. `alle-tests.sh` GRÜN, 23 Reihen.
- Befehls-IDs für L1: keine.

## Mitarbeiter 1: Rückmeldungen Mitarbeiter 2 zu meinen Wünschen (gelesen in seinen Nachrichten, nicht nachgeprüft)
- `LW.verlaufVorVerwerfen` in ma-export aa4e219: eingebaut in ma-objekte edc2bd1 (siehe M1-4, von mir gemessen).
- Formatvorlagen-Anzeige mit `LW.vorlageWerte` und «Basiert auf» in ma-export e0b5a41 (laut M2 gemessen: «Inter · 11 pt · Basiert auf Standard»).
- `rahmen.war` bleibt als Hülle in 66-folien.js (M2 übernimmt es nicht in 06-modell.js).
- Wünsche von M2 an 10-editor.js (Nummerierung: `liste.neu` beim Abspalten, Ebenengrenze aus der Definition bis 9, `LW.nummerierungDom` bei `data-def`): Ich baue sie nach M1-3, weil 10-editor.js dort gerade in Arbeit ist. Ebenso den Verlaufstitel «Absatz» bei Enter (Auftrag Leitung).

## Mitarbeiter 1, Runde 7, M1-3 Verankerte Objekte (NF-02 = NK-01) (`ma-objekte`, 319e903 + 3c600fb) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, Befehlsfeld mit Strg+K, echte Klicks und Tasten). Sonnet-Subagent; ausführlicher Bericht im Abschnitt des Subagenten in STAND.md auf ma-objekte. Von mir: Diff der geteilten Dateien gelesen, zusammengeführt, die Probe für alle drei Arten selbst wiederholt, alle Tests selbst.
- **Neu:** `13i-anker.js` und `css/13i-anker.css` (in REIHENFOLGE.json), `test-anker.js` (49). Je eine kleine Zeile in 10-editor.js (`zeichneBlock`), 10d-fluss.js (`F.beschaeftigt`) und 11-seiten.js (Seite duplizieren). Kein Haken in 13-objekte.js nötig.
- Die Arten `inline`, `ueber` und `eigen` nutzen die M2-A-Felder `rahmen.anker` (ma-objekte enthält dafür M2-A 88c800c aus ma-export, auch 06-modell.js).
- **Gemessen (von mir, alle drei Arten):** Form an Absatz 3 bzw. 4 verankert, danach 30 Zeilen davor getippt. Objekt und Absatz liegen beide auf Seite 2 an derselben Stelle (eigen: y 118,1 zu Absatz 118,2; ueber: 118,2 zu 118,2; inline: 125,7 zu 125,7). 1× Strg+Z bringt beides zurück auf Seite 1, Wiederholen wieder auf Seite 2. 0 Konsolenfehler. Foto angesehen: inline-Form steht in der Zeile von «Absatz 4».
- **Von mir korrigiert (3c600fb):** Die Prüfregel NX-03 meldete 7 neue `.bloecke`-Stellen in 13i-anker.js.
  - 4 davon waren ein eigenes Index-Feld; es heisst jetzt `proBlock`.
  - 2 lesen jetzt über `LW.rahmenBloecke`.
  - 1 liest Story-Blöcke, dafür gibt es neu `LW.story.bloeckeVon(doc, storyId)` in 06b (auch Übersatz).
  - Grundwert bleibt 369. `alle-tests.sh` GRÜN, 25 Reihen.
- **Befehls-IDs für L1 (Wortlaut ENTWURF):** `objekt.anker-inline` «Mit Text in Zeile», `objekt.anker-ueber` «Über dem Text», `objekt.anker-eigen` «An Absatz verankert», `objekt.anker-loesen` «Anker lösen». Alle vier stehen schon im Rechtsklick-Menü.
- **Für M2 (Word `wp:anchor`):** `rahmen.x/y` ist immer die nachgeführte Lage, die Exporte gehen also unverändert. Zuordnung: inline → `wp:inline`, ueber → eigene Zeile vor dem Absatz, eigen → `wp:anchor` relativ zum Absatz mit dx/dy.
- **Entscheide des Subagenten, zur Kenntnis für David** (David hat «alles so lassen» entschieden):
  - Ziehen eines inline- oder ueber-Objekts hängt den Anker an den Absatz am neuen Ort, höchstens 25 mm weit; sonst wird er gelöst, mit Hinweis.
  - «Verankern» nimmt den nächsten Absatz am Objekt, nicht die Schreibmarke.
  - Wird der Absatz gelöscht, bleibt das Objekt stehen und der Anker wird gelöst, mit Hinweis.
- **Offen** (gelesen bzw. vom Subagenten gemessen, nicht von mir):
  - Zwischenstand bei einem Rückgängig mitten in einem Seitenwechsel; der Endstand stimmt.
  - Geteilter Absatz nicht im Browser geprüft.
  - Umfluss und Anker nicht abgestimmt.
  - `padding-top` und `text-indent` der Vorlage werden bei ueber/inline überschrieben.
  - Lernpfad-Sperre nicht an einem echten Dossier geprüft.
  - Word-Export (M2) und Band (L1) fehlen noch.

## Mitarbeiter 1, Verlaufstitel beim Schreiben: Enter heisst «Absatz» (`ma-objekte`, ff7a485) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Tasten). Von mir selbst gebaut.
- **10-editor.js:**
  - Vor dem Enter wird das bisher Getippte als eigener Schritt «Tippen» übernommen (`beforeinput`).
  - Das Enter selbst ist ein eigener Schritt «Absatz». Er wird drei Takte später übernommen, damit die Folgevorlage (12-text.js, K-05b) im selben Schritt steckt.
  - Kein Neuzeichnen der Seite. Danach beginnt wieder ein neuer Tipp-Schritt.
- **Gemessen** («Hallo» Enter «Welt» Enter «Drei», dann Strg+Z Schritt für Schritt):
  - Ohne Fluss: Tippen, Absatz, Tippen, Absatz, Tippen (5 Schritte, vorher 4 mal «Tippen»).
  - Mit Fluss (gold-60-seiten): ebenfalls 5. Vor dem Umbau der Takte waren es 6, weil die Folgevorlage titel → standard als leerer «Tippen»-Schritt folgte.
  - Jeder Schritt nimmt genau seinen Teil zurück. Die Folgevorlage «standard» steckt im Schritt «Absatz».
  - 0 Fehler. `alle-tests.sh` GRÜN, 25 Reihen.
- Nicht geändert: Umschalt+Enter (Zeilenumbruch) bleibt «Tippen». 59-lernpfad.js hat einen eigenen Weg «Tippen» (Lernpfad-Text); er ist noch nicht umgestellt.

## Mitarbeiter 1, F477: Bausteine auf Lernpfad-Seiten mit der Maus umordnen (`ma-lernpfad`, 2f3ee32 + 3d60a2c + 1a1a160) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Maus mit HTML5-Ziehen, echte Tasten). Sonnet-Subagent; von mir Diff gelesen, Lesestellen auf `LW.rahmenBloecke` umgestellt, Probe selbst wiederholt, Foto angesehen, alle Tests selbst. ma-lernpfad = main + F477 (vorspulbar).
- **59-lp-einfuegen.js** und die zugehörige CSS:
  - Ein Griff ⠿ erscheint links neben dem Baustein unter der Maus. Er liegt ausserhalb des Textes, darum bleiben Tippen und Markieren unberührt (0 `draggable` im Dokument, gemessen).
  - Eine Linie zeigt beim Ziehen die Einfügestelle.
  - `LW.lpEinfuegen.verschiebeZu(id, zielId, davor)` macht einen Schritt «Baustein verschieben», über den gleichen Weg wie hoch/runter.
  - Gesperrt bei «Lernende», Schutz und nurLesen. Tastatur (⌥⇧↑/↓) unverändert.
- **Gemessen (von mir):**
  - Dritter vor Ersten: kopf,p3,p1,p2, ein Schritt. Strg+Z gibt wieder kopf,p1,p2,p3, Wiederholen geht.
  - Erster hinter Dritten: kopf,p2,p3,p1, Strg+Z geht.
  - Ziehen auf denselben Platz: kein Schritt.
  - Tippen nach dem Ziehen geht. Markieren mit der Maus zieht nicht.
  - «Vorschau Lernende»: kein Griff.
  - 0 Fehler. `alle-tests.sh` GRÜN, 27 Reihen (neu `test-lpziehen`, 13 Prüfungen). `lp-vorlagen-pruefen` in Ordnung (Subagent).
- **Nicht gebaut:** Ziehen zwischen Seiten. Seitenzonen, Stationen und seitenspezifische Bausteine (kopf, kq) müssten dabei stimmig bleiben. Das Ablegen auf einer fremden Seite bewirkt nichts.
- Befehls-IDs für L1: keine.
- Offen: Touch-Geräte (HTML5-Ziehen per Finger geht oft nicht, dort bleibt hoch/runter); Safari/Firefox ungeprüft. Bei sehr schmalem Rand liegt der Griff über der Werkzeugleiste.

## Mitarbeiter 1: Hinweis für die Leitung zur Prüfregel `.bloecke` (NX-03) beim Zusammenführen
- **Gemessen** (Probe ma-objekte + ma-lernpfad im Wegwerf-Arbeitsbaum): Die Regel meldet 375 statt 369.
  - Davon 45-export-word.js +3. Das sind Stellen aus ma-export, die schon in main sind, z. B. Z. 959 und 1082.
  - Dazu 59-lp-einfuegen.js +2 (F477): ein Rückfall für Stände ohne `LW.rahmenBloecke` und ein Schreibzugriff im erlaubten Muster. Den Kommentar habe ich danach bereinigt, die Zahl ist jetzt +2.
- Dazu kommen 2 Konflikte: `browser-rundgang.js` (neu erzeugen) und STAND.md.
- **Vorschlag:** Nach dem Zusammenführen die Lesestellen in 45-export-word.js auf `LW.rahmenBloecke` umstellen (Wunsch an M2). Danach den Grundwert mit `BLOECKE_GRUNDWERT_SCHREIBEN=1 sh pruefen.sh` neu schreiben (+2 für F477).

## Mitarbeiter 1, Wünsche Mitarbeiter 2 an 10-editor.js (Nummerierung) und Nachbesserung Verlaufstitel (`ma-objekte`, d7eac71) — **bereit**
Stand: **im Browser geprüft** (echte Tasten; die Nummerierung mit 12c im Wegwerf-Stand ma-objekte + ma-export, verglichen mit ma-export allein). Von mir selbst gebaut.
- **(1) `liste.neu` beim Abspalten weg** (wie die Abschnittsmarke): Enter in einem Absatz mit «Neu beginnen» ergibt einen neuen Absatz ohne `neu`.
  - Gemessen: ma-export allein braucht danach den Folgeschritt «Neu beginnen» aus 12c (Protokoll `LW.aendern`: «Tippen», «Neu beginnen»). Mit der Änderung braucht es ihn nicht mehr («Absatz», «Tippen»). Ergebnis in beiden Fällen gleich.
- **(2) Listenebene nach der Definition:** Mit `data-def` gilt die Ebenenzahl aus `doc.nummerierungen[def].ebenen`, höchstens 9; ohne Definition wie bisher 0 bis 3. Das gilt für leseRahmen, listeAendern und Tab.
  - Gemessen: Definition mit 6 Ebenen, 6× Tab. Vorher war bei Ebene 3 Schluss, nachher geht es bis Ebene 5 (Zeichen «1)» aus der Definition).
- **(3) Zeichen über `LW.nummerierungDom`:** `setzeListenAttr` und `nummeriereDom` rufen es auf, wenn `data-def` da ist und 12c geladen ist. Ohne 12c läuft alles wie bisher.
  - Damit stimmt das Zeichen schon beim Tippen, nicht erst nach dem Übernehmen. Gelesen; der Endstand ist in beiden Ständen gleich (gemessen).
- **Nachbesserung Verlaufstitel (eigener Fehler, gefunden beim Messen):** Wer nach Enter sofort weitertippte, verlor den Schritt «Absatz» (Enter und Text kamen in ein «Tippen»). Jetzt ist ein wartendes Enter immer der nächste übernommene Schritt «Absatz».
  - Gemessen: «Hallo» Enter «Welt» ohne Pause ergibt Tippen, Absatz, Tippen. Zweimal schnell Enter ergibt zwei Schritte «Absatz». Strg+Z nimmt jeden Schritt einzeln zurück. Enter und dann Strg+B ergibt Tippen, Absatz, Tippen, Tippen. Die langsamen Fälle (mit und ohne Fluss) sind unverändert 5 Schritte.
- `alle-tests.sh` GRÜN, 25 Reihen. 0 Konsolenfehler.
- **Hinweis Leitung:** Im Wegwerf-Stand ma-objekte + ma-export meldet die Prüfregel `.bloecke` 384 statt 369 (06c +2, 12c +4, 44-import-word +6, 45-export-word +3). Das betrifft Code von M2; er ist informiert.

## Mitarbeiter 1, Runde 7, M1-6 Lernpfad-Nachlauf, Teil 1 (`ma-lernpfad`, c4982ec) — **bereit** (Teil Druckbogen folgt nach M1-5)
Stand: **im Browser geprüft** (Chromium ohne Fenster; Lernpfad-Dossier mit Befehlsfeld Strg+K, echten Klicks und Tasten). Von mir selbst gebaut.
- **Neue Invariante I11 «Felder je Rahmen und Block gleich»** in 06d-migrationen.js und im Prüfer `werkzeuge/gold/invarianten.js`.
  - Grund: Bisher prüfte keine Regel die Felder an Rahmen und Blöcken. Ein verlorenes `rahmen.anker`, `rahmen.objektformat` oder `liste.def` wäre beim Migrieren und im Trockenlauf unbemerkt geblieben (gelesen).
  - Ausgenommen sind die Felder, die I1–I4 schon prüfen, und die Story-Zuordnung. Ergänzen ist erlaubt, wie bei I5.
  - Selbsttest: neue Gegenprobe «Formatvorlage eines Absatzes geändert», bei der nur I11 anschlägt. Bei «Lernpfad-Baustein geändert» und «Bild ausgetauscht» schlägt I11 jetzt zu Recht zusätzlich an.
- **Neu `test-nachlauf.js` (22 Prüfungen):** Ein Dokument mit allen neuen Feldern (Nummerierung mit `liste.def`/`neu`, Objektformat, Anker eigen/ueber, Bogen, Seitenfarbe, Wasserzeichen) behält sie über diese Wege:
  - `LW.migriere` samt 06d
  - Hauptstory bilden
  - `LW.story.kopie`
  - `LW.alsV2` (Anker zeigen danach auf vorhandene Absätze, Original unverändert)
  - zweimal migrieren
  - Verlorene Felder meldet I11 bzw. I5. Alle goldenen Dokumente roh gegen migriert: ohne Abweichung. Läuft auf ma-lernpfad und auf ma-objekte (gemessen).
- **Gemessen im Browser (Lernpfad-Dossier):** Seitenfarbe, Wasserzeichen und Nummerierungen gesetzt, dann neue Seite aus Vorlage (1 → 2 Seiten), getippt, gespeichert, neu geladen. Alle Felder sind noch da. Invarianten I1–I5, I7, I8, I9 und I11 halten, der Trockenlauf ist ok, 0 Fehler. `alle-tests.sh` GRÜN, 28 Reihen.
- **Befund (gemessen):** Auf einem Lernpfad-Dossier öffnen «Seitenfarbe …» und «Wasserzeichen …» ihren Dialog und nehmen die Werte an. Das Seitenelement hat die Farbe und das Wasserzeichen-Element, auf dem Bild sieht man aber keins von beiden (vermutlich deckt der seitengrosse Lernpfad-Rahmen sie zu). Ausserdem kennt `LW.lernpfad.zuStudio` nur `meta`, `zonen` und `seiten`, beim Studio-Export fallen die Felder also weg.
  - **Wunsch an Besitzer (M2, 21b-seitengestalt.js, `nurDokument`):** im Lernpfad sperren, mit Grund («Im Lernpfad-Dossier bestimmt das Design die Seite.» – ENTWURF), wie bei Präsentationen.
  - **Frage an David:** Seitenfarbe und Wasserzeichen im Lernpfad sperren (Vorschlag) oder sichtbar machen und in den Studio-Export aufnehmen?
- Befehls-IDs für L1: keine.
- **Offen (Teil 2):** Druckbogen und Lernpfad (Sperre und Felderhalt) prüfe ich, sobald M1-5 da ist.

## Mitarbeiter 1, Runde 7, M1-5 Druckbogen (NF-04) (`ma-objekte`, 8a58d3d, zusammengeführt b663cd0) — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, Befehlsfeld mit Strg+K, Dialog, Tippen, Ziehen, Strg+Z als Taste). Sonnet-Subagent; von mir Diff gelesen, zusammengeführt (Konflikt REIHENFOLGE.json: beide Zeilen behalten, Rundgangliste neu erzeugt), Probe auf dem zusammengeführten Stand selbst wiederholt, 2 Fotos angesehen, alle Tests selbst.
- **Neu `11b-bogen.js` und `css/11b-bogen.css`:**
  - Die Seiten stehen paarweise in einem Raster mit zwei Spalten; der Bundsteg ist der Spaltenabstand. Seiten, Zeichnen und Fluss bleiben unverändert, nur `data-lage` (links/rechts) kommt dazu. Nur am Bildschirm, der Druck ist unverändert.
  - Die Lage folgt der physischen Position, nicht der Seitenzahl eines Abschnitts.
  - Kein Bogen in Präsentation, Lernpfad und Musteransicht.
- **Kopf/Fuss (51-kopffuss.js, Hülle um `D.kopfFuss`/`D.zeileFuerSeite` in 11b):** Mit Bogen gilt die Zeile «gerade» für die linken Seiten. Der Dialog heisst dann «Linke und rechte Seiten anders» (ENTWURF). Ohne Bogen gilt die alte Regel.
- **10-editor.js:** Der Zoom rechnet mit der Bogenbreite (zwei Seiten plus Bundsteg).
- **Gemessen (von mir):**
  - Kopf/Fuss: Seiten 1–5 abwechselnd rechts und links mit der richtigen Zeile.
  - Bundsteg 10 mm: 33,3 px bei Zoom 0,882 (Soll 33,3).
  - Ziehen ist auf 0,1 mm genau. Ein Anker «eigen» folgt dem Absatz.
  - Neue Seite (5 → 6) und Löschen (6 → 5): die Paare ordnen sich neu.
  - Aus, Strg+Z, Strg+Umschalt+Z und nochmals Strg+Z gehen je in einem Schritt «Doppelseiten». Nach dem Neuladen ist der Bogen noch da (Foto: Seite 1 allein rechts, darunter 2|3). 0 Konsolenfehler.
- **Vom Subagenten gemessen:**
  - Ohne Bogen liegen die Seiten exakt wie vorher.
  - Erste links: 1|2.
  - Text fliesst von der linken auf die rechte Seite und aufs nächste Paar.
  - gold-60-seiten: 31 Reihen, 30 links / 30 rechts.
  - Sperrgrund bei Präsentation.
- `alle-tests.sh` GRÜN, 36 Reihen (neu `test-bogen`, 37 Prüfungen).
- **Befehls-ID für L1:** `seite.doppelseiten` «Doppelseiten (Druckbogen)» (Dialog; mit Objekt-Argument `{an, erste, bundsteg}` ohne Dialog). Vorschlag: Reiter Layout, nur Dokument. Wortlaute ENTWURF.
- **Für M2-F (PDF-Paar):** `LW.boegen(doc)` liefert `[[{seite, index, lage}], …]`, Bundsteg aus `LW.bogen(doc).bundsteg`. Dazu gibt es `LW.bogenAktiv`, `LW.bogenLage(doc, si)` und `LW.bogenBreiteMm`.
- **Nicht gebaut** (Grund des Subagenten, von mir gelesen):
  - Gespiegelte Ränder innen/aussen. `normBogen` (06-modell.js, M2) entfernt unbekannte Felder, und die Hauptrahmen-Geometrie steht je Seite im Modell. **Wunsch an M2:** `gespiegelt: bool` in `normBogen`, danach könnte ich die Spiegelung bauen.
  - Seitenleiste in Paaren.
  - Abschnitt beginnt auf rechter Seite.
- **Wunsch an M2 (45-export-word.js):** «gerade» nach Lage, wenn `erste: 'links'`.
- **Offen:** Bei Zoom über etwa 60 % muss man mit Bogen seitwärts scrollen; der automatische Zoom wählt die passende Breite.

## Mitarbeiter 1, Runde 7, M1-6 Lernpfad-Nachlauf, Teil 2 (Druckbogen) — **bereit**
Stand: **im Browser geprüft** (gold-lernpfad-probe, echtes Befehlsfeld). Keine Codeänderung nötig.
- **Gemessen:** «Doppelseiten» im Lernpfad ist gesperrt, mit dem Hinweis «Im Lernpfad-Dossier bleiben die Seiten einzeln.» Es öffnet sich kein Dialog.
- Steht `doc.bogen` trotzdem im Dokument (wie aus einer Datei), bleibt das Feld erhalten, auch nach Speichern und Neuladen. Die Ansicht beachtet es nicht: keine `data-bogen`, alle Seiten bei derselben x-Lage, `LW.boegen` liefert Einzelseiten. 0 Fehler.
- Der Felderhalt über Migration und Kopien ist in `test-nachlauf.js` geprüft (Teil 1). Damit ist M1-6 abgeschlossen.

## Mitarbeiter 1: Rückgängig über viele kleine Schritte (Folge des Verlaufstitels «Absatz»), behoben (`ma-objekte`, 6ef88bd) — **bereit**
Stand: **im Browser geprüft** (echte Tasten, 30 bis 50 Zeilen getippt, dann jeder Schritt einzeln Strg+Z und Strg+Umschalt+Z). Von mir selbst gebaut.
- **Befund (gemessen):** Jedes Enter ist jetzt ein eigener Schritt, darum kommt man beim Rückgängig in viel mehr Zwischenstände.
  - (a) Ein verankertes Objekt stand in 89 von 90 Zwischenständen auf der falschen Seite. Das war die bekannte Grenze aus M1-3.
  - (b) Der Fluss legte in einem Zwischenstand eine leere Seite als eigenen Schritt «Seiten nachgeführt» an. Das löschte «Wiederholen», und das nächste Rückgängig holte die Seite zurück: 140 statt 90 Rückgängig-Schritte, und nur 54 liessen sich wiederholen. Ohne Anker tritt (b) genauso auf, es hängt nicht an 13i.
- **10d-fluss.js:** Nach Rückgängig, solange es «Wiederholen» gibt, legt der Fluss keinen eigenen Schritt mehr an. Eine leere Seite bleibt bis zur nächsten Änderung stehen.
- **13i-anker.js:** In diesem Fall wird nur die Darstellung richtiggestellt. Auf der richtigen Seite steht eine Anzeigekopie (ohne `data-rahmen`, nicht anklickbar, `aria-hidden`), das echte Element ist unsichtbar. Das Modell folgt bei der nächsten Änderung. Das PDF misst das Bild; der Word-Export rechnet laut M2 relativ zum Absatz.
- **Gemessen nachher:**
  - Je zwei Läufe mit und ohne Anker: 90 Rückgängig und 90 Wiederholen, keine fremden Schritte.
  - Mit Anker 0 unstimmige Zwischenstände in beiden Richtungen.
  - 50 Zeilen, 70× Rückgängig, dann «x» getippt: Seitenzahl und Text stimmen, keine leere Seite.
  - test-anker 49, test-fluss 66, `alle-tests.sh` GRÜN, 35 Reihen.
- **Hinweis für David:** 50 getippte Zeilen ergeben jetzt 100 Verlaufsschritte («Tippen» und «Absatz» je Zeile). Der Verlauf fasst höchstens 200 Schritte (M2-D).
- **Nachtrag zum Eintrag Nummerierung (`ma-objekte`, 97441a8):** Die Ebenengrenze liest jetzt über `LW.nummerierung(doc, def)`, also die bereinigte Definition wie im Export (Hinweis M2). Erneut gemessen mit ma-export zusammen: Tab bis Ebene 5 bei 6 Ebenen, kein Schritt «Neu beginnen». `alle-tests.sh` GRÜN, 36 Reihen. Beim Zusammenführen ma-objekte + ma-export gibt es nur einen Konflikt in `werkzeuge/q01/bloecke-grundwert.txt` (neu schreiben mit `BLOECKE_GRUNDWERT_SCHREIBEN=1`, wenn die Summe nicht gestiegen ist).

## Mitarbeiter 1, M1-5 Nachtrag: gespiegelte Ränder (innen/aussen) (`ma-objekte`, 416f69e) — **bereit**
Stand: **im Browser geprüft** im Wegwerf-Stand ma-objekte + ma-export (243b561, dort behält `normBogen` das Feld `gespiegelt`), mit Befehlsfeld Strg+K, Dialog-Klick und Strg+Z als Taste. Von mir selbst gebaut.
- **Bauweise:** Mit `doc.bogen.gespiegelt` ist `raender.l` innen und `raender.r` aussen, auf linken Seiten vertauscht (wie InDesign «gegenüberliegende Seiten»). Neu in 11b: `LW.bogenRaender(doc, si, r)` und `LW.bogenGespiegelt(doc)`.
  - `LW.raenderJeSeite` (07b) spiegelt, damit setzen die vorhandenen Wege (`LW.raenderAnwenden`, `raenderFuerSeite`, «Seitenränder nachgeführt») die Hauptrahmen im Modell. Der Umfluss stimmt also. `LW.raenderUnstimmig` ist neu exportiert.
  - Kopf-/Fusszeilen in der Anzeige (07-dossier) und Satzspiegel-Einrasten (13-objekte) spiegeln ebenfalls.
  - `D.seitenRaender` bleibt ungespiegelt, damit Word mit eigenem `mirrorMargins` nicht doppelt spiegelt (Hinweis an M2).
  - Umschalten setzt die Rahmen im selben Schritt «Doppelseiten». Wechselt eine Seite durch Einfügen, Löschen oder Verschieben die Lage, folgt ihr Hauptrahmen; der Schritt hängt sich an den letzten an, nach Rückgängig unterbleibt er.
  - Dialog: Schalter «Ränder spiegeln (links = innen, rechts = aussen)» (ENTWURF). Er erscheint nur, wenn `normBogen` das Feld kennt. Ohne M2-F bleibt alles wie bisher.
- **Gemessen** (Ränder l 30 / r 15, 4 Seiten Fluss):
  - Ohne Bogen haben alle Seiten Hauptrahmen und Kopfzeile bei 30 mm.
  - Gespiegelt: rechte Seiten 30, linke 15, im Bild und im Modell gleich.
  - Neue Seite am Ende: alles stimmig.
  - Seite 2 gelöscht (5 → 4): alle Seiten wieder stimmig. Das Löschen habe ich über den Befehl `seite.loeschen` ausgelöst; das Seitenmenü fand mein Skript nicht.
  - Strg+Z: stimmig. Nach Neuladen: stimmig, `doc.bogen.gespiegelt: true`. 0 Fehler.
- `test-bogen.js`: 49 Prüfungen (12 neu: Ränder je Seite, x je Seite, Breite, `D.seitenRaender` ungespiegelt, Nachführen nach Einfügen, Setzen mit Rückgängig). Ohne M2-F setzt der Test die Fassung von `normBogen` aus ma-export ein. `alle-tests.sh` GRÜN, 36 Reihen.
