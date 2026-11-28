# Q-01 Gesamtprüfung, Teil B: Welle X, Welle M, Oberfläche (28.11.2026, Zweig q01b aus main a355c3e)

Geprüft im eingebauten Browser (eigener Tab, Testserver Port 8922, eigener Speicher), Fenster 1400 x 900 und 720 x 900, danach wieder desktop. Gebaut mit `sh pruefen.sh` (Ausgabe: «BLOECKE … 369 (Grundwert 369)»). `alle-tests.sh` nicht gelaufen (Teil A).

Kennzeichnung: **gemessen** = im Browser gesehen oder Bytes entpackt; **gelesen** = im Code oder in einer Datei gesehen; **vermutet** = Schluss ohne Beleg.

Arbeitsweise (ehrlich): Echte Klicks und Tasten für Dokument anlegen, Tippen, Absatzvorlage, «Nicht vom nächsten Absatz trennen», Abschnittsumbruch (Rechtsklick), Textfelder einfügen, Gummiband und ⌘G (Gruppe), Drehen und Exportieren über ⌘K, Ebene hinzufügen und Auge im Auswahlbereich, Verknüpfung erstellen (Objekt-Reiter), Textmarker und Schriftgrösse im Band, Rückfrage-Dialoge, Tabelle einfügen, Ausfüllfeld-Dialog, Original-1:1-Import. Per Skript (`javascript_exec`) wurden gemacht: Download abfangen und entpacken, Dateiauswahl füllen, Modellwerte lesen, `LW.fuehreAus(...)` für einzelne Befehle (jeweils vermerkt), Lernpfad-Dokument anlegen (`LW.lernpfad.ausStudio`, das echte LS 1.05 liegt nicht vor), die Reihe der 93 Pakete.

## Tabelle

Ergebnis: ok / Fehler / teilweise / ausstehend / nicht prüfbar / nicht geprüft (Zeit oder Voraussetzung fehlte, keine Aussage).

### B. Welle X (Austausch)

| Punkt | Ergebnis | Was gemessen | Befund |
|---|---|---|---|
| X-01a Word-Export | ok (mit Lücken) | Dokument mit Überschrift (Vorlage u1), Absatz mit «Nicht trennen», Abschnittsumbruch, Gruppe aus 2 Textfeldern um 90° gedreht, per ⌘K «Als Word-Datei speichern». Bytes entpackt: alle 17 XML-Teile wohlgeformt; 2 `w:sectPr` (zweiter `nextPage`, Ränder je Abschnitt); `<w:keepNext/>` am Absatz; Gruppe als `wpg:wgp` mit `a:xfrm rot="5400000"`. Ebene 1 ausgeblendet (Auge im Auswahlbereich), neuer Export: 0 `wpg:wgp`, 0 `txbxContent` (ausgeblendete Ebene fehlt in Word). Vorlage `u2.basis='u1'` (per Skript gesetzt): `Heading2` hat `<w:basedOn w:val="Heading1"/>`. Toast: «Die Word-Datei ist gespeichert … Einiges wurde vereinfacht oder nicht übernommen» mit «Bericht zeigen». | Nicht gemessen: Zeichenvorlagen (`rStyle`), Schalter «Druckbar» im Word-Export, Hinweis-Text des Berichts. Die Überschrift trägt `keepNext w:val="false"`: gelesen 45-export-word.js:408 (Absatz davor einer Seitenumbruch-Stelle, Regel gewollt). Zip enthält einen Verzeichniseintrag `word/` (gemessen), vermutet harmlos, in Word prüfen. «Öffnet ohne Reparaturmeldung» nicht prüfbar. |
| X-01b linkedTxbx | teilweise | Kette aus 2 freien Textrahmen (Objekt > Verknüpfung erstellen, echte Klicks), 222 Zeichen Text. Export ohne Schalter: 2 `txbxContent`, Text je einmal, Meldung «fragmente 1». Mit `LW.docxExport.ketten = true`: 1 `txbx id="1"` und `<wps:linkedTxbx id="1" seq="1"/>`, Text je einmal. | Der Schalter «Textfelder in Word verketten» ist nur eine JS-Eigenschaft (gelesen: grep findet `docxExport.ketten` nur in 45-export-word.js:1575/1577, kein Bedienknopf). Verhalten in echtem Word: nicht prüfbar. |
| X-01c Word-Import | teilweise | Export aus X-01a mit ⌘K «Word-Datei übernehmen» zurückgelesen: neues Dokument, 2 Absätze (1 Überschrift), 2 Umbruchregeln, Abschnitt, Bericht-Dialog mit «Nicht übernommen». Das echte LS-1.05-DOCX liegt nicht im Repository: nicht prüfbar. | Aus der Gruppe mit 2 Textfeldern kam nur 1 Textfeld zurück, das andere steht im Bericht als «nicht als freier Rahmen übernommen» (gemessen). Störend, nicht blockierend. |
| X-02a PowerPoint-Gruppen | ok | Präsentation, 2 Textfelder mit Text gruppiert (Panel-Auswahl + ⌘G), «Um 90° drehen», ⌘K «Als PowerPoint speichern». XML wohlgeformt, 1 `<p:grpSp>`, `rot="5400000"`. | In PowerPoint selbst ungeprüft. |
| X-02b AutoFit-Export | ok | Inhalts-Platzhalter mit 16 echten Zeilen (Tippen + Enter): Export enthält `<a:normAutofit fontScale="50000" lnSpcReduction="20000"/>` (und `<a:normAutofit/>` für den Titel). Das Feld läuft trotz 50 % über die Folie hinaus («+61 mm»), erwartet bei Untergrenze 50 %. | In PowerPoint ungeprüft. |
| X-02c PowerPoint-Import Gruppen | ok | Datei aus X-02a mit ⌘K «PowerPoint-Datei übernehmen» zurück: 3 Textrahmen, Gruppe mit `drehung: 90` bleibt Gruppe, Bericht «Gruppen bleiben Gruppen … Drehung bleibt erhalten». Ein erster Versuch mit leeren Textfeldern verlor die Gruppe (leere Formen werden als «Formen ohne Text» nicht übernommen), erwartet. | Beobachtung (vermutet): `normAutofit` wird beim Import nicht wieder gelesen; der importierte Rahmen zeigt Zeile 1 bis 7 in voller Grösse, der Rest läuft aus der Folie. Nicht Teil der Liste, zur Kenntnis. |
| X-02-Rest Ebenen, Muster, Umfluss, Abschnitte in PPTX/PDF | teilweise | Rauchprobe an «Q01B Test» (2 Abschnitte, Tabelle): PDF 2 Seiten 595 x 842, PPTX 2 Folien, Tabelle als `a:tbl`. | Muster, Umfluss, Ebenen in PPTX/PDF, Quer-Abschnitt und `42-export-pptx.js:407` nicht nachgestellt. |
| X-03 IDML | nicht prüfbar | InDesign-Verbindung fehlt (MCP «indesign» Connection closed). | David entscheidet nach Auswertung E10. |
| X-04a HTML-Dossier-Import | ok | Einfaches HTML per ⌘K «HTML-Dossier übernehmen»: neues Dokument v3, `fluss: an`, 1 Hauptstory (1 Rahmen, 5 Blöcke), `LW.importHtml.MIT_FLUSS` ist `true`. «Original 1:1» (Dialog, echter Klick auf die Schaltfläche) geht auf. | Die Prüfliste ist hier veraltet: der Schalter steht schon auf `true` (gelesen 48-import-html.js:654). |
| X-04b Lernpfad-Export | ok | Lernpfad-Seite (angelegt per Skript), Wort markiert (Band Start > Textmarker > Gelb), Wort «zum» auf 22 pt (Dropdown). Word: `<w:highlight w:val="yellow"/>`, `<w:sz w:val="44"/>`. PPTX: `sz="2200"`, Hervorhebung vorhanden. | Schriftfarbe und -art nicht einzeln gemessen. |
| X-05 Vorlagen und Pakete | teilweise | 38 Dokument-Pakete und 55 Folien-Pakete über `LW.neu(titel, art, paketId)` angelegt: alle 93 Dokumente da, 0 Skriptfehler. | Anwenden eines Pakets auf Dokument mit Kette, Muster und Gruppen (X-05-Rest) nicht gemessen. `node werkzeuge/pruefe-vorlagen-kette.js` braucht Playwright: nicht ausgeführt. |
| X-06a Migration, Sicherung, Invarianten | teilweise | `ablage.migration-pruefen` (per Skript): «6 von 6 Dokumenten in Ordnung. Gespeichert wurde nichts (0 Schreibvorgänge)», Modell 2 bzw. 3 je Dokument, Hinweis Speicherbedarf. | Befehl hat keinen Titel und ist über ⌘K nicht auffindbar (gemessen, «Nichts gefunden» bei «Umstellung»; `titel` ist null). Sicherung «Vor Umstellung auf Modell N» und die 10 Invarianten (Node/Playwright) nicht ausgeführt. |
| X-06b/d Version beim Speichern | ok | Präsentation ohne Kette: Modell 2. Dokumente mit Fluss/Kette: Modell 3. v2-Rückweg siehe X-06e. | `werkzeuge/pruefe-modellversion*.js` nicht ausgeführt (Playwright). |
| X-06c Projektdatei, Serie, Kopien, Vergleich | teilweise | «Projektdatei speichern» mit Kette: Modell 3, 2 Stories (1 und 2 Rahmen). «Projektdatei übernehmen» zurück: Kette bleibt (1 und 2 Rahmen), Dokument nicht «nur lesend». Dialoge «Dokumente vergleichen», «Seriendruck», «Kopie für neue Klasse» öffnen. | Serie mit Kette, Vergleich und Klassenkopie nicht durchgespielt. |
| X-06e Rückweg Modell 2 | ok | «Projektdatei für ältere Fassung speichern (Modell 2)» an Kettendokument: Datei «… (Modell 2).lernwerk.json», `v: 2`, 0 Stories, Text steht im ersten Rahmen. | Der Text der Kette liegt ganz im ersten Rahmen, der zweite ist leer (vermutet: in der alten Fassung läuft der Text über; so gewollt?). |
| X-06f Probe auf Davids Ablage | nicht prüfbar | LS 1.05 und «Probe Folien» fehlen im Repository. | Mit David. |

### C. Welle M (Mängel)

| Punkt | Ergebnis | Was gemessen | Befund |
|---|---|---|---|
| M-01 Original 1:1, Neuladen | ok | Import «Original 1:1», «Text ändern», in den Text getippt: `LW.htmlDossier.ungespeichert()` ist `true`, ein künstliches `beforeunload` wird verhindert (Rückfrage). «Schliessen» sichert und meldet «Gespeichert.». | Die Kopfzeile des Dossiers zeigte während der ungesicherten Änderung «Gespeichert» (gemessen, Schönheit). |
| M-02 Radio-Felder ins PDF | ok (Vorbelegung) | Auswahlfeld (Radio) über Dialog angelegt, «Vorausgewählt» an, «Ausfüllbares PDF» gespeichert, mit PDFLib gelesen: 1 Radiogruppe «auswahl», Option `w1`, gewählt `w1`. | «Ausfüllen im Werkzeug» (`angekreuzt`) und geschütztes Dokument nicht durchgespielt. |
| M-03 M5 bis M8 | teilweise | Nur gelesen: M6 `.catch` in 16-rahmen.js:297, M8 `lwWeg` in 16-rahmen.js:260 sind in main. | M5 und M7 brauchen den Zustand «Speichern scheitert»; nicht im Browser nachgestellt. |
| M-04 Textmarker | ok | Wort markieren, Band Start > Textmarker > Gelb: Modell `marken.marker = gelb`. ⌘Z zurück (zwei Schritte: Grösse, dann Marker), wiederholen stellt beides her. Seite neu geladen: Marker und Grösse bleiben. «Vorschau Lernende»: Marker sichtbar. | Echtes LS 1.05 nicht vorhanden. |
| M-05 Überlauf-Warnung | teilweise | Lernpfad-Seite (Modus «auto») mit 968 Wörtern gefüllt: kein Hinweis «zu voll», keine Hinweise in `LW.hinweise.alle()`. | Vermutet: die Seite wächst im Modus «auto», darum kein Überlauf. Fester Modus und freier Rahmen nicht gemessen. |
| M-06 Lernpfad-Formatbefehle | Fehler | Wort in der Lernpfad-Seite markiert, Zahl 20 in das Feld «Schriftgrösse in Punkt» getippt, Enter: nichts geändert, zweimal Meldung «Setze zuerst die Schreibmarke in einen Text.» Über das Dropdown «Schriftgrösse wählen» wirkt es. Im normalen Dokument wirkt dasselbe Zahlenfeld (gemessen, 24 pt). | Siehe «Fehler», störend. |
| M-07 + NM-01 Lernpfad-Vorlagen | ok | Alle 16 Vorlagen mit `lp.seite.neu` (per Skript): je 0 `.lp-defekt`, Seite da, ⌘Z entfernt sie. | Die Klickfolge «Einfügen > Neue Seite > Kapitel» nicht selbst geklickt. |
| M-08 Gummiband | teilweise | Dokumentseite mit 2 freien Textrahmen: Aufziehen aus freier Fläche wählt beide (⌘G danach). | Lernpfad- und Frei-Seite nicht gemessen. |
| M-09 Kontextreiter-Mängel 1 bis 10 | nicht geprüft | Gesehen nur: Kontextreiter «Objekt», «Tabellenentwurf», «Tabellenlayout», «Lernpfad» erscheinen passend. | Bild-Reiter, gesperrte Objekte, 720 px nicht abgearbeitet. |
| M-10 Panel-Hinweise | ok | Tabelle eingefügt, Panel «Eigenschaften»: «3 Zeilen, 3 Spalten. Die Werkzeuge dazu findest du im Menüband im Reiter «Tabellenlayout» oder mit Rechtsklick.» Bei zwei gewählten Objekten: Hinweis auf Reiter «Objekt» (im verkleinerten Bild gelesen). | Panel zeigt dazu Tabellenformat und Zellenformat. |

### D. Oberfläche und neue Schritte

| Punkt | Ergebnis | Was gemessen | Befund |
|---|---|---|---|
| `LW.bandAbdeckung()` | ok | Rückgabe `[]` (0 fehlend), 367 Befehle; genau 1 Befehl ohne Titel (`ablage.migration-pruefen`). | s. X-06a. |
| O-01 bis O-11, NO-01, NO-04 | teilweise | Dokument: Reiter Start, Einfügen, Entwurf, Layout, Referenzen, Überprüfen, Ansicht + Kontextreiter; Präsentation: 8 Reiter (Start, Einfügen, Entwurf, Übergänge, Animationen, Bildschirmpräsentation, Überprüfen, Ansicht). Band bei 1400 px: 0 abgeschnittene Knöpfe in allen 8 Reitern, nie «Mehr». Bei 720 px: 0 abgeschnittene Knöpfe, «Mehr» (Weitere Gruppen) bei Einfügen, Überprüfen, Ansicht, Gruppen als Aufklappknöpfe, kein Knopf bei links < 0. Namen: Seitenfarbe, Wasserzeichen (Entwurf), Verlauf (Ansicht), Seiten verbinden, Verankern, Objekt-/Tabellen-/Zellenformat (Layout), Nummerierung, Zeichen (Start) im Band gefunden. Schnellzugriff, Lineal, Statusleiste, Auswahlbereich, Katalog der Vorlagen sichtbar. | Bei 720 px stehen beide Seitenleisten offen; die Seite bleibt etwa 230 px breit und ist rechts abgeschnitten (Schönheit/störend). Mini-Formatleiste über dem offenen Befehlsfeld: nicht bestätigt (kein Text markiert zu bekommen, offen). Kontextreiter «Bild», Tastenhinweise, 17 Suchbegriffe ⌘K nicht geprüft. |
| NO-02, NO-03 | nicht geprüft | STAND: von Leitung/Subagent erledigt (L2 Teil 2). | |
| NO-05 Seitenfarbe/Wasserzeichen, NK-03 Verlauf, NX-01 Seiten verbinden | teilweise | Knöpfe im Band da (Entwurf, Ansicht, Layout). | Wirkung nicht erneut gemessen (STAND: 10./11. Runde von Leitung gemessen). |
| NX-03 direkte `.bloecke`-Zugriffe | ok | Beim Bauen: «369 (Grundwert 369)». | |
| NX-04 Speicherbedarf | ok | `LW.ablage.speicherbedarf()` liefert Dokumente 832943 Bytes, 113 Einträge, je Dokument aufgeschlüsselt. | |
| NK-04 Seitenbild-Vergleich | nicht prüfbar | Braucht Playwright (`werkzeuge/gold/seitenbilder.js`), im eingebauten Browser nicht möglich. | |
| NO-04/NF-01/NF-02/NF-03, NK-01/NK-02, NX-02 | nicht geprüft | Nur STAND gelesen: keine Lieferung nachgestellt. | |
| NF-04 Druckbogen/Doppelseiten (auch M1-5, M2-F) | ausstehend | Noch nicht geliefert. | |
| Textrahmen-Gestaltung (Füllung/Kontur) nach Word/PowerPoint | Word: erledigt (Runde 14, Zweig r-word); PowerPoint ausstehend | Word: Füllung (a:solidFill) und Kontur (a:ln, Breite pt→EMU, Farbe) bei Textfeldern, Import liest sie zurück (nur a:srgbClr). Rundreise im Browser gemessen. | Nicht übernommen: Linienart (gestrichelt/gepunktet) beim Export, Radius, Deckkraft, Innenabstand; Aussehen in echtem Word ungeprüft |
| 75 «vorhanden»-F-Nummern | nicht geprüft | Von Leitung teils gemessen (PRUEFUNG-F-TEIL1/2), hier nicht wiederholt. | |
| Wortliste | nicht geprüft | Datei `aenderungen/wortliste.html` ist da (gelesen: ls); Abhaken nicht geklickt. | |

### E. Nur im echten Programm prüfbar (nur aufgelistet)
Word (Mac) öffnet die Exporte ohne Reparatur, Formatvorlagenbereich, «Verknüpfung unterbrechen» statt «erstellen»; PowerPoint (Mac) Gruppen, AutoFit, Notizen, Theme; Safari K-04b; IME und ⌘A über die Kette; Davids echte Ablage (X-06f).

## Zählung

Zeilen der drei Tabellen (zusammengefasste Zeilen zählen einmal): ok 16, teilweise 11, Fehler 1, ausstehend 2, nicht prüfbar 3, nicht geprüft 6. Summe 39 (B 16, C 10, D 12 Zeilen).

## Fehler nach Schwere

- **blockierend:** keiner gefunden.
- **störend:**
  1. M-06: Im Lernpfad nimmt das Zahlenfeld «Schriftgrösse in Punkt» die Eingabe nicht an («Setze zuerst die Schreibmarke in einen Text.», obwohl ein Wort markiert ist). Das Dropdown wirkt, im normalen Dokument wirkt das Feld. Gemessen. Datei nicht gelesen (vermutet: Fokus im Feld löscht die gemerkte Auswahl im Lernpfad-Editor).
  2. X-01c: Word-Round-Trip einer Gruppe aus 2 Textfeldern bringt nur 1 Textfeld zurück (gemessen).
  3. X-06a: Befehl `ablage.migration-pruefen` hat keinen Titel und ist über ⌘K nicht auffindbar (gemessen), obwohl die Prüfliste ihn als «Umstellung der Dokumente prüfen» nennt.
  4. 720 px: beide Seitenleisten offen, Seite rechts abgeschnitten (gemessen im Bild).
- **Schönheit:**
  1. M-01: Kopfzeile des Original-Dossiers zeigt «Gespeichert» trotz ungesicherter Änderung (gemessen).
  2. X-01b: Schalter «Textfelder in Word verketten» hat keinen Bedienknopf (gelesen).
  3. Freier Textrahmen in der Präsentation: ein einzelner Klick wählt nur, Tippen danach ging ins Leere (Doppelklick nötig). Gemessen, vermutet gewollt.
  4. Zip der Word-Datei enthält einen Eintrag `word/` (gemessen, vermutet harmlos).
  5. PowerPoint-Import: `normAutofit` kommt nicht zurück (vermutet).

## Nur in echtem Word/PowerPoint/Safari prüfbar (für David)
1. Word (Mac): die Dateien aus «Als Word-Datei speichern» öffnen (Überschrift mit Abschnitt, Gruppe um 90°, Textmarker gelb, 22 pt, verkettete Textfelder mit `LW.docxExport.ketten = true`): keine Reparaturmeldung, Gruppe richtig gedreht, Reihenfolge der Textfelder, Vorlage «Überschrift 2» baut auf «Überschrift 1».
2. Word: «Verknüpfung unterbrechen» statt «erstellen» bei verketteten Textfeldern.
3. PowerPoint (Mac): Datei mit gedrehter Gruppe (`p:grpSp`, `rot=5400000`) und mit AutoFit (`fontScale 50 %`, Zeilenabstand 20 % kleiner) öffnen: keine Reparatur, Schrift schrumpft sichtbar.
4. PowerPoint: Notizen und Theme (F006/F007), Textmarker (`highlight`) im Export der Lernpfad-Seite.
5. Safari (aktuell): Original 1:1 (Text ändern, Rückfrage beim Neuladen), Band bei schmalem Fenster, Textmarker.
6. Echte IME-Eingabe und ⌘A über die Kette.
7. Davids echte Ablage (LS 1.05, «Probe Folien»): öffnen, speichern, neu laden, Invarianten gleich (X-06f).

## Aufräumen
Testserver beendet, Tab geschlossen, Viewport desktop. Die Hilfsdatei `werkzeuge/site/q01b-helfer.js` (nicht im Repository, in `.gitignore`) entfernt. Die Testdokumente liegen nur im Speicher des Testbrowsers (Port 8922).
