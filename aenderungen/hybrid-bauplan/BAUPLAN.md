# Bauplan Hybrid-Editor (Etappe 3), Stand 28.11.2026

> **Für Ausführende (Subagenten, Mitarbeiter):** Jeden Schritt einzeln nach seiner Beschreibung in den Anhängen b bis e ausführen: Prüffall zuerst, dann umsetzen, dann im Browser prüfen, bauen und committen. Schritte sind Kästchen `- [ ]`. Vor dem Ändern in `STAND.md` unter «Belegt» die eigenen Dateien eintragen.

**Ziel:** Aus dem Lernwerkzeug wird ein Hybrid aus Word (Textfluss, Formatvorlagen, Kontextreiter), PowerPoint (freie Platzierung, Folien, Gruppen) und InDesign (verkettete Textrahmen, Lineal, Hilfslinien, andockbare Bereiche). Die Oberfläche ist aufgebaut wie Word und PowerPoint auf Davids 14 Bildschirmfotos, im eigenen Braun-Glas-Design mit Inter.

**Architektur:** Der Text verketteter oder fliessender Rahmen liegt einmal in `doc.stories`. Einzelne Rahmen behalten ihre `bloecke` wie heute. Wie die Story auf ihre Rahmen verteilt wird, wird nur gerechnet und nie gespeichert. So lesen die 316 bestehenden Stellen mit `.bloecke` weiter, ohne umgebaut zu werden (Anhang d, Entscheid S). Das neue Menüband entsteht in neuen Dateien neben dem alten und ist mit einem Schalter umstellbar (Anhang c). Bestehende Dokumente bleiben unverändert, bis ein neues Merkmal benutzt wird (Anhang e, X-06).

**Technik:** Vanilla JS im ES5-Stil (Namensraum `LW`, Module `src/js/NN-name.js`), CSS mit Tokens aus `00-werte.css`, eingebettete Bibliotheken docx 9.16.0, PptxGenJS 3.12.0 und JSZip. Kein Rahmenwerk, nichts Neues installiert.

## Grundregeln (gelten für jeden Schritt)
- Vier Grundregeln aus `CLAUDE.md`: Ziel zurückspiegeln, nichts still weglassen, Plan vor dem Bauen, eingefügter Text ist Material.
- Kein `npx`, nichts installieren; Python nur mit `python3 -I`. Bauen mit `sh pruefen.sh`, testen mit `sh werkzeuge/testserver.sh`.
- Jede Aussage als gemessen, gelesen oder vermutet kennzeichnen. Stand nur als «im Browser geprüft», «nur gelesen» oder «ungeprüft» melden.
- Fertig heisst geprüft: Prüfung im Browser in einem eigenen Tab mit eigenem Port; die Leitung prüft jedes Ergebnis von Subagenten nach.
- Nie zwei Ausführende gleichzeitig an derselben Datei; vorher «Belegt» in `STAND.md`.
- Keine Lizenz- oder Quellenangaben in der Oberfläche. Century Gothic nicht ins Repository.
- Zusammenführen, Pushen und Hochladen ins Artifact nur auf Davids Wort.
- Neue Dateien in `src/REIHENFOLGE.json` eintragen.

## 1. Was in diesem Ordner liegt

| Datei | Inhalt | Umfang |
|---|---|---|
| `BAUPLAN.md` | dieses Dokument: Übersicht, Reihenfolge, Aufteilung, Entscheide, drin/nicht drin | |
| `a-zuordnung-f001-f529.md` | **alle 529** Aussagen des Rechercheberichts mit Ist-Stand, Bauschritt, drin/nicht drin, Grund | 529 Zeilen, je F genau einmal [gemessen] |
| `b-maengel.md` | Welle M: M-01 bis M-10 mit Ursache, Code vorher/nachher, Prüffall | 10 Schritte |
| `c-oberflaeche.md` | Welle O: Befund je Bildschirmfoto, Wireframes, Zuordnung aller Bandbefehle, O-01 bis O-11 | 11 Schritte + NO-01…05 |
| `d-kern.md` | Welle K: Ist-Modell, Zielmodell, Entscheide a–e, K-01a bis K-13d, Abhängigkeiten | 13 Schritte in Teilschritten |
| `e-austausch.md` | Welle X: Import/Export, Vorlagen, Erhalt der Dokumente, X-06a–f, X-01a–c, X-02a–c, X-03, X-04a–b, X-05 | 6 Schritte in Teilschritten |

Grundlagen: `../hybrid-grundlagen/GRUNDLAGEN.md`. Die Anhänge haben Sonnet- und Opus-Subagenten aus dem Code gelesen und geschrieben. Die Leitung hat davon Stichproben im Code nachgeprüft (Abschnitt 9). **Nichts davon ist gebaut oder im Browser geprüft.**

**Bauplan a–i aus dem Auftrag, wo er steht:**

| Teil | Wo |
|---|---|
| a Zielarchitektur und Datenmodell | d, Abschnitte 1–2 |
| b Wireframe | c, Abschnitt 2 |
| c Was bleibt, umgebaut, ersetzt | d, Entscheid e; c, Zuordnungstabelle |
| d Verzeichnis und Code-Gerüst | Abschnitt 3 hier; Dateien je Schritt in b–e |
| e Erhalt der Dokumente | e, X-06 |
| f Import, Export, Vorlagen | e |
| g Entscheide mit Empfehlung | Abschnitt 6 hier |
| h Kleine Bauschritte mit Abnahme und Rückweg | b–e, je Schritt |
| i Drin / nicht drin | Abschnitt 7 hier; a, Spalte «drin / nicht drin» |

## 2. Zahlen zur Zuordnung F001–F529 (Anhang a)

| drin | drin, Entscheid nötig | bleibt (vorhanden) | bleibt, Lernpfad-Lücke drin | nicht drin |
|---|---|---|---|---|
| 265 | 38 | 93 | 3 | 130 |

- Die Gesamttabelle hatte 256 Zeilen als «nicht anwendbar». Davon sind 127 neu einem Bauschritt zugeordnet, weil sie Folgen für den Export, die Kette oder IDML haben. Die übrigen 129 sind «nicht drin», jede mit Grund. Laut Stichprobe des Subagenten trifft die neue Einstufung in 18 von 30 Fällen zu.
- Die meisten F-Nummern haben K-02 (35), X-01 (34), K-03 (26), X-02 (24), X-03 (23) und K-05 (22).
- Q-01 prüft 75 Nummern, bei denen «vorhanden» nur auf Berichten beruht.
- 159 Lernpfad-Einträge sind «ungeprüft». Für sie gilt je Schritt eine Regel, die vermutet ist.

## 3. Neue Dateien (Code-Gerüst)
- Kern: `06b-story.js`, `06c-kaskade.js`, `10d-fluss.js`, `13d-ketten.js`, `13e-umfluss.js`, `13f-ebenen.js`, `13g-hilfslinien.js`, `67b-muster.js`, `12b-autofit.js` (d, Entscheid e). An `10-editor.js` kommen nur kleine Haken.
- Band: `14c-band-daten.js`, `14d-band-zeichner.js`, `14e-band-kontext.js`, `31b-band-office.css`, mit Schalter `band-gestalt` (c, O-01/O-02). Dazu die Abdeckungsprüfung `LW.bandAbdeckung()`: Sie meldet jeden heutigen Befehl, der im neuen Band fehlt.
- Erhalt: `LW.MIGRATIONEN`, Sicherungsfassung vor dem ersten Speichern, Trockenlauf über die Ablage, goldene Testdokumente mit 10 Invarianten, Rückweg `LW.alsV2` (e, X-06a–f).
- Keine heutige Datei wird ersetzt. Das alte Band wird erst am Schluss zurückgebaut (NO-01).

## 4. Reihenfolge (Wellen und Spuren)

Spuren derselben Welle teilen keine Datei und laufen gleichzeitig. Innerhalb einer Spur geht es der Reihe nach.

**Welle 0: sofort, ohne Kernumbau**

| Spur | Schritte | Dateien | Wer |
|---|---|---|---|
| A | M-01 → M-03 | 16-rahmen.js, 35-htmldossier.js, 46-import-pptx.js | Leitung (Sonnet-Subagent) |
| B | M-04 → M-06 → M-07, NM-01 (Prüfskript für alle Lernpfad-Vorlagen) | 59-lernpfad.js, 59-lp-zeichner.js, 59-lp-einfuegen.js, 12-text.js, 47-direktformat.js | **Mitarbeiter** |
| C | M-02, M-05, M-10 (je eigener Subagent) | 97-schutz.js + 40-export-pdf.js / 10-editor.js / 17-panel.js | Leitung |
| D | X-06a (Migrationstabelle, Sicherung, goldene Testdokumente mit Kennzahlen, Erzeuger für ein 60-Seiten-Testdokument; in e heisst der Rückweg X-06e, er kommt später), NK-04, NM-01; X-03 wartet auf die InDesign-Auswertung (E10) | **neu `06d-migrationen.js`**, in 06-modell.js nur der Aufruf an einer Stelle (vorher in STAND.md und der Leitung melden), neue Prüfdateien | **Mitarbeiter** |
| F | **K-01a–d schon in Welle 0** (Story-Modell) | `06b-story.js`; 06-modell.js erst nach Absprache mit Spur D | Leitung (Opus) |
| E | `hybrid-bau` ist erledigt: von David getestet, in main zusammengeführt (2bfa611, 56f4491), nicht gepusht; die vier Dateien sind wieder frei. Bleibt: M-08 (Auswahlrechteck auf Lernpfad- und Frei-Seiten) und als Rest von M-09 die zwei Punkte aus `../hybrid-grundlagen/uebergabe/gegenpruefung.md`, «Nachprüfung»: MITTEL, der Halt hängt, wenn die Dateiwahl nicht antwortet (14-band.js:461, 60-bilder.js:76); NIEDRIG, Klick in den Text beim Zuschneiden | 13-objekte.js, 14-band.js, 60-bilder.js | Leitung (Sonnet-Subagent) |

**Craft Anything (Vorschlag vom 28.11., Start erst auf Davids Wort)**
- Welle O geht an zwei Craft-Projekte. Jedes hat eine eigene Arbeitskopie unter `.craft/` (nicht eingecheckt) und einen eigenen Zweig; der Auftrag liegt dort als `CRAFT-AUFTRAG.md`.
  - **Projekt 1 `craft-word`:** O-01 bis O-05b, O-10, O-11, NO-02 bis NO-04.
  - **Projekt 2 `craft-praesentation`:** O-06 bis O-09, M-10, danach die Präsentationsreiter.
- M-10 wandert damit von Spur C zu Projekt 2, weil beides `17-panel.js` ändert.
- Die Leitung nimmt jedes Projekt im Browser ab. Zusammengeführt wird auf Davids Wort.

**Welle 1: Oberfläche Runde 1 und Kerngrundlage**
- Seit 2bfa611 sind 13-objekte.js, 14-band.js, 31-band.css und 60-bilder.js frei. Damit entfallen die Wartepunkte «wartet auf Freigabe» in b, c und d (M-08, `LW.bandHilfen`, Kontextteil von O-02, K-10a, K-11b). Jeder Schritt geht vom neuen main aus.
- Parallel und je ein Subagent: O-01, O-03, O-05a/b, O-06, O-07, O-09, O-10 (c, Parallelplan Runde 1). M-10 vor O-07 (beide `17-panel.js`).
- K-01a–d ist in Welle 0 vorgezogen (Spur F), damit der Mitarbeiter früher an X-06b–d, X-04 und X-05 kann. Damit Spur D und F nicht in dieselbe Datei schreiben, kommt X-06a in die neue Datei `06d-migrationen.js` (Änderung vom 28.11., Davids Ja).
- Gleichzeitig laufen zu Beginn 6–10 Subagenten, auf der Seite des Mitarbeiters höchstens 4. Den Auftrag hat David dem Mitarbeiter am 28.11. gegeben.
- Mitarbeiter: Vorbereitung X-01a/X-02a (Lesen und Prüfdateien aus Word und PowerPoint, noch ohne Änderung an den Exportdateien).

**Welle 2: Kette, Fluss, Formatvorlagen; Oberfläche Runde 2**
- Leitung (Opus): K-02 (Kette) → K-03 (Fluss, ganze Absätze) → K-04 (Umbruchregeln); daneben K-05 (Kaskade, `06c-kaskade.js`), weil es andere Dateien hat. K-02b ist mit M-05 abzustimmen.
- Subagenten: O-02, O-04, O-08, O-11 (Runde 2). O-02 und O-04 schreiben nacheinander in `14c-band-daten.js`.
- Mitarbeiter: X-06b–d (Migration, Trockenlauf), X-04a–b (Lernpfad/HTML auf das neue Modell; ein Besitzer für 59-lernpfad.js und 59-lp-export.js), X-05 (Vorlagen).

**Welle 3: Rest des Kerns und Austausch**
- Leitung: K-06 (Transaktionen), K-07, K-08 (Ebenen) → O-08 fertig, K-09, K-12, K-13. K-10a und K-11b erst, wenn `13-objekte.js` frei ist.
- Mitarbeiter: X-01a–c (Word), X-02a–c (PowerPoint), jede Exportdatei nacheinander.
- Am Schluss: NO-01 (altes Band zurückbauen), danach Q-01 Gesamtabnahme.

## 5. Aufteilung mit dem Mitarbeiter (so viel wie möglich abgeben)

Grundsatz: Der Mitarbeiter bekommt ganze Spuren mit **eigenen Dateien**, nicht einzelne Schritte, damit wir uns nicht gegenseitig warten lassen.

| Der Mitarbeiter übernimmt | Warum er | Was die Leitung macht |
|---|---|---|
| **Ganze Welle X** (X-01 bis X-06, ohne X-06a-Teil in 06-modell.js nach K-01) | eigene Dateien (42/44/45/46/48, 59-lp-export), braucht nur die Schnittstelle aus K-01 | gibt die Story-Schnittstelle schriftlich vor (d, K-01, «liefert») und nimmt ab |
| **Lernpfad-Spur B** (M-04, M-06, M-07, NM-01) | ganz in 59-*.js, unabhängig vom Kern | nimmt im Browser ab |
| **Testdokumente und Prüfskripte** (goldene Testdokumente aus X-06a, NM-01, NK-04 Referenzdokumente, Erzeuger des 60-Seiten-Dokuments neu) | entlastet jede Abnahme, ist früh nötig | nutzt sie bei jeder Abnahme |
| **Gegenprüfung der Leitung** | ein Blick ohne die Annahmen der Leitung | prüft umgekehrt seine Schritte |
| Entscheidpapier IDML (X-03) und Lizenzdatei `lib/LIZENZEN.txt` | reines Lesen und Schreiben | legt David den Entscheid vor |
| Bildschirmfotos der Programme, die noch fehlen (Kontextreiter Textfeld, Bild, Tabelle in Word; Smart Guides, Gruppieren, Auswahlbereich in PowerPoint; siehe GRUNDLAGEN «Nicht gesehen») | er hat Word, PowerPoint und InDesign | baut O-02, O-07, O-08 danach |

Ablauf der Übergabe:
1. Jeder arbeitet auf einem eigenen Zweig (`ma-x-austausch`, `ma-lernpfad`, …) und trägt seine Dateien vorher unter «Belegt» in `STAND.md` ein.
2. Nach jeder Spur: bauen, im Browser prüfen, Eintrag in `STAND.md`, Pull Request. Der andere nimmt im Browser ab.
3. Zusammengeführt wird auf Davids Wort.
4. Feste Übergabestellen: K-01 liefert `doc.stories` und den Getter → X-06b, X-04, X-05 können beginnen. K-05 → X-01a. K-02/K-03 → X-01b. K-11 → X-02a. K-12 → X-02b.

**Auf Leitungsseite bleiben:** der Kern (K, wegen 06-modell.js und 10-editor.js nur ein Besitzer), die Oberfläche (O) und die Gesamtabnahme.

## 6. Entscheide für David (mit Empfehlung)

| # | Frage | Empfehlung | Wo |
|---|---|---|---|
| E1 | Fluss ganze Absätze oder zeilenweise wie Word? | zuerst ganze Absätze, zeilenweise später nach Probe K-04b | d (a) |
| E2 | Tippen über eine Kette: contenteditable je Rahmen oder versteckte Eingabefläche? | je Rahmen bleibt | d (b) |
| E3 | Rückgängig ganz auf Befehle oder gemischt? | gemischt, mit `LW.transaktion` | d (c) |
| E4 | Mindestbrowser (Safari-Version) | David legt fest; neuer Code im ES5-Stil | d (d) |
| E5 | Fluss bei neuen Dokumenten sofort an? Seiten im Fluss ziehbar? | Entscheid David | d, Punkt 12 |
| E6 | Musteransicht (K-09c) gegen die genehmigte Vereinfachung in 67-master.js | Entscheid David | d, K-09c |
| E7 | Bestehende Dokumente: jeder Rahmen wird eine eigene Story ohne Kette | ja, das Layout bleibt gleich | e, E1 |
| E8 | Word-Export mit verketteten Textfeldern | ja, hinter einem Schalter, zuerst aus | e, E6 |
| E9 | PowerPoint-Gruppen | PptxGenJS 3.12.0 nachbearbeiten, Stufe 1 ohne Drehung | e, E7 |
| E10 | IDML | jetzt nicht, später höchstens Export | e, E8 |
| E11 | Bilder, Formen, Piktogramme, SmartArt, Diagramm wieder im Reiter Einfügen (kehrt M21 teilweise um) | ja, wie Word/PowerPoint | c, E-O1 |
| E12 | Schriftgrösse: Word-Feld mit A▲/A▼, Drehregler als Zweitdarstellung | ja | c, E-O2 |
| E13 | Reiter «Sendungen» und «Zeichnen» zeigen; Felder in Einfügen, Fassungen in Überprüfen | ja | c, E-O3/E-O4 |
| E14 | Schnellzugriffsleiste in der Kopfleiste links | ja | c, E-O5 |
| E15 | Knopfform: rund bleibt, grosse Knöpfe als Karte | ja | c, E-O6 |
| E16 | Tabelle in zwei Kontextreiter teilen wie PowerPoint | ja, mit der Sitzung «Hybrid-Vorschläge» absprechen | c, E-O7 |
| E17 | «Änderungen nachverfolgen» bleibt weg (Entscheid vom 26.11.) | bleibt weg | c, E-O8 |
| E18 | Reiter bei Lernpfad-Dokumenten | wie Dokument plus Kontextreiter Lernpfad (NO-02) | c, E-O9 |
| E19 | M-02: alte Dokumente mit überschriebenem Optionswert reparieren? | nein, nur neue Eingaben richtig | b, M-02 |
| E20 | M-05: Hinweis «zu voll» auch bei freien Rahmen (lockert die Regel aus Runde 6) | ja, still und mit Schwelle | b, M-05 |
| E21 | M-10: neuer Wortlaut der Panel-Hinweise | Text in b, M-10 | b |
| E22 | Neue Schritte aus den Anhängen aufnehmen? NF-01 Nummerierung, NF-02 verankerte Objekte, NF-03 Objekt- und Tabellenformate, NF-04 Druckbogen; NO-02 Kontextreiter Lernpfad, NO-03 Tastenhinweise, NO-04 fehlende Zeichenbefehle, NO-05 Seitenfarbe/Wasserzeichen; NK-01 Anker am Absatz, NK-02 Satzqualität, NK-03 Verlaufsbereich; NX-01 Hauptrahmen zu Textstrom verbinden, NX-02 Zeichenvorlagen in Vorlagenpaketen, NX-03 Übergangszugriff auf Blöcke (gehört zu K-01), NX-04 Speicherbedarf | NO-02, NO-04, NF-01, NF-02, NX-03, NX-04: ja. Übrige: später | a, c, d, e |

### Davids Entscheide vom 28.11.2026 (gelten; wo sie von der Empfehlung abweichen, **fett**)

| # | Entscheid |
|---|---|
| E1 | ganze Absätze zuerst, zeilenweise später |
| E2 | Tippen je Rahmen wie heute |
| E3 | Rückgängig gemischt |
| E4 | **nur aktuelles Safari** (neueste Browserfunktionen erlaubt) |
| E5 | Fluss bei neuen Dokumenten an |
| E6 | Musteransicht wie PowerPoint |
| E7 | bestehende Rahmen = eigene Story, Aussehen gleich |
| E8 | Word-Verkettung mit Schalter, zuerst aus |
| E9 | PowerPoint-Gruppen durch Nachbearbeiten |
| E10 | **IDML später; David lässt InDesign gerade noch auswerten.** X-03 wartet auf dieses Ergebnis. |
| E11 | **Nein, M21 bleibt:** Bilder, Formen, Piktogramme, SmartArt und Diagramm nur links in der Werkzeugleiste, nicht im Reiter Einfügen |
| E12 | Word-Feld für die Schriftgrösse mit A▲/A▼, der Drehregler bleibt dazu |
| E13 | **Ohne eigene Reiter «Sendungen» und «Zeichnen»:** ihr Inhalt kommt in andere Reiter. Ausfüllfelder in Einfügen, Fassungen in Überprüfen, Reiter «Felder» entfällt. |
| E14 | Schnellzugriff in der Kopfleiste links |
| E15 | runde Symbolknöpfe, grosse Knöpfe als Karte |
| E16 | zwei Tabellen-Kontextreiter, «Tabellenentwurf» und «Tabellenlayout» |
| E17 | Nachverfolgen bleibt weg |
| E18 | Lernpfad: wie Dokument plus Reiter Lernpfad |
| E19 | Radio: nur künftig richtig, alte Werte nicht reparieren |
| E20 | Freie Rahmen: stiller Hinweis mit Schwelle |
| E21 | Wortlaut M-10 «Die Werkzeuge dazu findest du im Menuband im Reiter «Tabellenlayout» oder mit Rechtsklick.» bzw. «… im Reiter «Objekt» oder mit Rechtsklick.» |
| E22 | **Alle neuen Schritte drin:** NF-01–04, NM-01, NO-02–05, NK-01–04, NX-01–04. NO-01 (Rückbau altes Band) war schon drin. |

Folgen für die Anhänge (beim Ausführen beachten; die Anhänge selbst sind nicht umgeschrieben):
- c: In O-02 ohne Reiter «Sendungen» und «Zeichnen». Ihre Befehle kommen in andere Reiter; der Ausführende schlägt vor, in welche. Einfügen ohne Bilder/Formen/Piktogramme/SmartArt/Diagramm (E11). Tabelle in zwei Kontextreiter (E16).
- d, e: Mindestbrowser ist aktuelles Safari (E4). Moderne Laufzeitfunktionen sind erlaubt, Schreibweise wie im Bestand.
- Die neuen Schritte aus E22 sind noch nicht im Format des BRIEF ausgearbeitet; sie stehen nur kurz in a, c, d und e. Ausgearbeitet werden sie, bevor ihre Welle beginnt. Einordnung: NO-02 bis NO-05 in Welle O Runde 2; NF-01 und NF-02 nach K-05 bzw. K-07; NF-03 nach K-05; NF-04 nach K-09; NK-01 bis NK-03 in Welle 3; NK-04 und NM-01 in Welle 0 (Mitarbeiter); NX-01 bis NX-04 in Welle X (Mitarbeiter, NX-03 zusammen mit K-01).

## 7. Drin / nicht drin

**Drin:** Welle M (alle 10 Mängel), Welle O (Oberfläche wie Word/PowerPoint, alle heutigen Befehle bleiben erreichbar), Welle K (Story, Kette, Fluss, Umbruchregeln, Formatvorlagen-Kaskade, Transaktionen, Umfluss, Ebenen, Muster, Hilfslinien/Raster, Spiegeln/Gruppen, AutoFit, Abschnitte), Welle X (Word, PowerPoint, Lernpfad/HTML, Vorlagen, Erhalt aller Dokumente), Q-01; dazu die 265 + 38 F-Nummern aus Anhang a.

**Nicht drin** (Vorschlag, David kann umentscheiden):
- 130 F-Nummern, die in Anhang a mit Grund als «nicht drin» stehen (reine Format- oder API-Aussagen, Liquid Layout, Setzerwahl, Voreinstellungen)
- IDML (später, nach der Auswertung von InDesign, E10)
- Bild-, Form- und Materialknöpfe im Reiter Einfügen (E11, M21 bleibt)
- eigene Reiter «Sendungen» und «Zeichnen» (E13)
- Änderungen nachverfolgen
- Lernpfad-Seiten im Fluss: Sie bleiben feste Seiten, `seite.fest`.
- echte zeilenweise Teilung, bis die Probe K-04b gelaufen ist
- Hochladen ins Artifact
- Zusammenführen ohne Davids Wort

## 8. Abnahme je Schritt und gesamt
- Je Schritt: der Prüffall im Anhang, vorher und nachher im Browser gemessen, dazu die goldenen Testdokumente (aus X-06a). Rückweg ist im Anhang beschrieben.
- Je Welle: alle goldenen Dokumente öffnen, speichern und neu laden. Invarianten gleich, keine Konsolenfehler.
- Q-01: die 75 Nummern «vorhanden» aus Anhang a im Browser nachprüfen; alle Reiter und Befehle mit `LW.bandAbdeckung()` = 0 fehlend; Word- und PowerPoint-Export in den Programmen öffnen.

## 9. Was die Leitung nachgeprüft hat und was nicht
- **Nachgeprüft [gelesen]:**
  - Anhang a hat 529 Zeilen, F001–F529 je einmal [gemessen].
  - `10-editor.js:570` überspringt Lernpfad-Seiten.
  - `59-lp-einfuegen.js:365` Kapitel ohne `lead`.
  - `97-schutz.js:313` ohne Radio-Eingabe.
  - `17-panel.js:74,80` Rechtsklick-Hinweise.
  - `06-modell.js:5` `MODELL_V = 2`, Migration bei jedem Laden.
  - `79-lineal.js` vorhanden; Einzüge an der Vorlage (`06-modell.js:418`).
  - Rückgängig nimmt Abbilder (`00-kern.js:327`).
- **Nicht nachgeprüft:**
  - die übrigen Zeilenangaben der Anhänge
  - die Code-Skizzen
  - die neuen Zuordnungen in Anhang a (127 umgestufte)
  - die Lernpfad-Regeln
  - die Knopfmasse aus den Fotos (geschätzt)
- **Lücken der Anhänge:**
  - Der Kern-Subagent hat Gesamttabelle, Lernpfad-Test und Gegenprüfung nicht gelesen (d, Abschnitt 0). Die Mängel deckt Anhang b ab.
  - In Anhang c sind die Zitat-Module als «offen» vermerkt.
  - Testdokument «Probe Folien» fehlt im Repository; David muss es als Projektdatei exportieren.
- Die Code-Skizzen in b–e sind Ausgangspunkt. Der endgültige Code entsteht je Schritt nach dem Prüffall am echten Stand und wird erst danach abgenommen.
