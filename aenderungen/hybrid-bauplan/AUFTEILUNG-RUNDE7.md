# Aufteilung Runde 7: alle offenen Punkte (David, 28.11.2026: «heute bauen»)

## Zusammenfassung (5 Zeilen)
1. Gebaut wird: NO-05, NF-01 bis NF-04, NK-01 bis NK-03, NX-01 bis NX-03, X-04a (Schalter `MIT_FLUSS`) und 4 von 51 F-Nummern. **NK-01 und NF-02 sind derselbe Punkt** (verankerte Objekte), ein Paket. X-03 (IDML) ist nicht eingeplant.
2. Im Code schon vorhanden (gelesen): **NO-02** (Kontextreiter «Lernpfad», 14e-band-kontext.js:284, alle 8 `lp.*`-Befehle platziert), **NO-03** (14h-band-tastenhinweise.js, 158 Zeilen) und 47 der 51 F-Nummern: «vermutlich erledigt – nur Browserprüfung» (Leitung, Paket L2). Nur 4 F-Nummern sind «zu bauen» (F161, F418, F450, F451); F477 nur falls die Browserprüfung auf Lernpfad-Seiten fehlschlägt.
3. **Mitarbeiter 1** (Fluss, Seiten, Objekte, Austausch; 6 Pakete) und **Mitarbeiter 2** (Formate, Modell, Seitenfarbe, Verlauf, Exporte; 6 Pakete) tragen fast alles; je Datei gibt es **genau einen Besitzer für die ganze Runde** (Tabelle in Abschnitt 4, mechanisch auf Doppelbesitz geprüft).
4. Die **Leitung** baut nur `14c-band-daten.js` und `18-befehlsfeld.js` (bis zur Übernahme von `w3-band-knoepfe` belegt; Paket L1), prüft im Browser (L2) und nimmt ab; alle anderen Leitungs-Dateien sind an die Mitarbeiter freigegeben.
5. Reihenfolge nach Abhängigkeit: Stufe 0 Modellfelder (M2-A) und unabhängige Pakete, Stufe 1 Formate und Anker, Stufe 2 Druckbogen und Exporte, Stufe 3 Band-Anbindung und Abnahme.

## Texte zum Weiterschicken

**An Mitarbeiter 1:**
```
Runde 7: Deine Pakete stehen in aenderungen/hybrid-bauplan/AUFTEILUNG-RUNDE7.md (Abschnitt 5, M1-1 bis M1-6; Besitz der Dateien: Abschnitt 4).
Zweige ma-austausch, ma-lernpfad, ma-objekte; arbeite die Pakete in der angegebenen Reihenfolge ab.
Ohne Halt durcharbeiten: Bau (sh pruefen.sh), alle Tests, Browser mit echten Klicks, dann pro Schritt in STAND.md «bereit» eintragen.
Nur auf eigene Zweige pushen, nie auf main. Nur Dateien ändern, die in deinen «Belegt: Dateien» stehen.
Wartepunkt: M1-3 und M1-5 brauchen M2-A (Modellfelder) in ma-export; bis dahin das nächste Paket ohne Wartepunkt nehmen.
```

**An Mitarbeiter 2:**
```
Runde 7: Deine Pakete stehen in aenderungen/hybrid-bauplan/AUFTEILUNG-RUNDE7.md (Abschnitt 5, M2-A bis M2-F; Besitz der Dateien: Abschnitt 4).
Zweig ma-export; fange mit M2-A (Modellfelder in 06-modell.js) an, es ist klein und Mitarbeiter 1 wartet darauf.
Ohne Halt durcharbeiten: Bau (sh pruefen.sh), alle Tests, Browser mit echten Klicks, dann pro Schritt in STAND.md «bereit» eintragen.
Nur auf eigene Zweige pushen, nie auf main. Nur Dateien ändern, die in deinen «Belegt: Dateien» stehen.
X-01a bis X-01c und X-02-Rest (früherer Auftrag) bleiben deine; die neuen Pakete gehen in dieser Datei vor, wo sie dieselben Dateien berühren.
```

## 1. Regeln (zusätzlich zu CLAUDE.md)
1. **Ein Besitzer je Datei für die ganze Runde.** Wer eine Datei ändern muss, die ihm nicht gehört, schreibt den Wunsch in STAND.md («Wunsch an Besitzer: Datei, Stelle, Zweck»); der Besitzer baut ihn im passenden Paket. Neue Dateien gehören dem Paket, das sie anlegt.
2. **Ausnahmen mit klarer Regel:** `src/REIHENFOLGE.json` (jedes Paket fügt nur die eigenen neuen Dateien als Zeilen an; Zusammenführen und `node werkzeuge/q01/liste-pruefen.js --schreiben` macht die Leitung bei der Übernahme) und `STAND.md` (nur die eigenen Zeilen anhängen, nichts fremdes ändern).
3. **Freigabe der Leitung:** Die in Abschnitt 4 aufgeführten ehemaligen Leitungs-Dateien sind für diese Runde frei, ausser `14c-band-daten.js` und `18-befehlsfeld.js` (belegt bis zur Übernahme von `w3-band-knoepfe`; danach Paket L1). **Die Band-Einträge aller neuen Befehle trägt die Leitung ein (L1):** Die Pakete melden die Befehls-IDs in STAND.md.
4. **Fertig heisst geprüft:** `sh pruefen.sh`, `sh werkzeuge/q01/alle-tests.sh` (GRÜN), neuer Test je Paket, Klickfolge im eingebauten Browser (eigener Tab, eigener Port), erst dann «bereit» in STAND.md. Mitarbeiter pushen nur auf ihre Zweige; die Leitung übernimmt nach eigener Prüfung.
5. Modelländerungen nur als **optionale Felder** (Standard = altes Verhalten), kein `MODELL_V`-Sprung, sonst Rückfrage (Gold-Dokumente `werkzeuge/gold` müssen unverändert bleiben; SHA256 grün).

## 2. Punkte einzeln (Wortlaut kurz, Dateien per grep, Aufwand, Prüfung)
Aufwand: S bis ½ Tag, M bis 1 Tag, L mehr. Dateien sind **gelesen** (grep in `src/js`), Aufwand ist **vermutet**.

| Punkt | Wortlaut kurz | Stand im Code | Betroffene Dateien | Aufwand | Prüfung |
|---|---|---|---|---|---|
| NO-02 | Kontextreiter «Lernpfad» für die `lp.*`-Befehle | **vermutlich erledigt** (14e-band-kontext.js:284 `k-lernpfad`, 8 von 8 `lp.*` platziert) | 14e-band-kontext.js (nur Prüfung) | S | Lernpfad-Dokument öffnen, Reiter «Lernpfad» erscheint, Baustein einfügen/duplizieren/hoch/runter/löschen; nur Craft geprüft |
| NO-03 | Tastenhinweise (Alt-Buchstaben wie Word-Keytips) | **vermutlich erledigt** (14h-band-tastenhinweise.js, in REIHENFOLGE) | 14h-band-tastenhinweise.js (nur Prüfung) | S | Alt loslassen, Reiterbuchstabe, Knopfbuchstabe, Esc; ⌘K «Tastenhinweise» |
| NO-05 | Seitenfarbe und Wasserzeichen für Dokumente | **fehlt** (nur PDF-Werkstatt-Idee; `Seitenhintergrund` in 49-lp-frei.js betrifft nur «Frei») | 06-modell.js (Felder `doc.seitenfarbe`, `doc.wasserzeichen`), neu `21b-seitengestalt.js` + `css/41-seitengestalt.css`, 40-export-pdf.js, 42-export-pptx.js (Folienhintergrund bestehend :1155), 45-export-word.js (`background` :1228), Band 14c (L1) | M | Test `test-seitengestalt.js` (neu); Klick: Entwurf > Seitenfarbe/Wasserzeichen, ⌘Z, PDF, PPTX, DOCX ansehen |
| NF-01 | Nummerierung als Definition mit Ebenen + Instanz (Word abstractNum/num, F032, F035–F037) | **fehlt** (grep abstractNum/numId ohne Treffer; nur Überschriften-Nummer 45-export-word.js:334) | 06-modell.js, 06c-kaskade.js, 12-text.js, 10-editor.js, 17c-bereich-formatvorlagen.js, 45-export-word.js (numbering.xml), 44-import-word.js | L | `test-kaskade.js` erweitert + neu `test-nummerierung.js`; Klick: Liste mit 3 Ebenen, Definition ändern, alle Instanzen folgen; DOCX in Word öffnen |
| NF-02 = NK-01 | Verankerte Objekte: Anker an einer Textstelle (Inline, Über Zeile, Eigene), folgt dem Text im Fluss (F039, F252, F275, F469) | **fehlt** (Bilder im Text bestehen, 60-bilder.js; sonstige Objekte nicht) | 06-modell.js (Feld `rahmen.anker`, optional), 06b-story.js, 10d-fluss.js, 10-editor.js, 11-seiten.js, 13-objekte.js, 16-rahmen.js, 45-export-word.js (`wp:anchor`) | L | `test-fluss.js`, `test-objekte.js` erweitert; Klick: Form an Absatz verankern, Text davor einfügen, Form wandert mit auf die nächste Seite; ⌘Z |
| NF-03 | Objekt-, Tabellen-, Zellenformate (F032, F274) | **fehlt** (nur Tabellenformatvorlagen-Menü 14e:229–234 ohne Datenmodell) | 06-modell.js, 06c-kaskade.js, 13c-rahmenstil.js, 30-tabellen.js, 17c-bereich-formatvorlagen.js, 17-panel.js | L | `test-kaskade.js` erweitert; Klick: Objektformat anlegen, auf zwei Formen anwenden, ändern, beide folgen; Tabellenformat ebenso |
| NF-04 | Druckbogen (Doppelseiten) im Modell, Entscheid «bauen» (F234) | **fehlt** (grep Spread/Druckbogen ohne Treffer) | 06-modell.js (optionales Feld `doc.bogen`), 10-editor.js, 11-seiten.js, 07b-abschnitte.js, 51-kopffuss.js, 40-export-pdf.js (Seitenpaar) | L | `test-fluss.js`/`test-abschnitte.js` erweitert; Klick: Ansicht «Doppelseiten», Seite 2/3 nebeneinander, Fluss läuft über den Bogen; PDF mit Paar |
| NK-02 | Satzqualität: `hyphens:auto` und `text-wrap: pretty` je Vorlage | **teilweise** (`hyphens:auto` bei «block» css/40-seite.css:36, Silbentrennung css/79-wellen.css:9; `text-wrap` fehlt) | 06-modell.js (:407), 06c-kaskade.js, css/40-seite.css, 17c (Schalter je Vorlage) | S | Klick: Vorlage «Satzqualität» an, Absatz mit langem Text, Zeilenumbruch ändert sich, im PDF gleich; Safari-Verhalten notieren (vermutet: Unterstützung prüfen) |
| NK-03 | Verlaufsbereich (Liste der Rückgängig-Schritte, Klick springt) | **fehlt** (`LW.verlaufStand` liefert nur Zähler, 00-kern.js:509) | 00-kern.js (neu `LW.verlaufListe`, `LW.verlaufSpringe`), neu `17e-bereich-verlauf.js` (registriert über `LW.bereiche.registriere` wie 17d), Befehl im Befehlsfeld (L1) | M | Test in `test-kern.js` erweitert; Klick: 5 Änderungen, Bereich «Verlauf», dritten Eintrag anklicken, Zustand springt, ⌘⇧Z geht vor |
| NX-01 | Befehl «Hauptrahmen zu einem Textstrom verbinden» für migrierte Dokumente, mit Vorschau und Rückgängig | **fehlt** (nur `fluss.einschalten/ausschalten` 10d-fluss.js:464/475; `S.hauptstoryBilden` 06b-story.js:209 ist da) | 10d-fluss.js (neuer Befehl `fluss.verbinden`), 06b-story.js, Band/Befehlsfeld (L1) | M | `test-fluss.js` erweitert (altes Dokument ohne Kette, 3 Seiten); Klick: ⌘K «Hauptrahmen verbinden», Vorschau, Bestätigen, ⌘Z; Gold-SHA unverändert |
| NX-02 | Zeichenvorlagen und `basedOn` im Datenformat der Vorlagenpakete | **fehlt** (`NEUFELDER` 68b-vorlagenpakete.js:24 kennt beides nicht; Kaskade/Zeichenvorlagen gibt es in 06c-kaskade.js) | 68b-vorlagenpakete.js, 68c-vorlagenpakete-daten.js, 69-seitenvorlagen.js (+daten), `material-bau/werkzeug/vorlagen_bauen.py`, `VORLAGEN-REGELN.md` | M | `node werkzeuge/pruefe-vorlagen-kette.js` oder Browser; Klick: Neues Dokument mit Vorlage, Bereich Formatvorlagen zeigt «Basiert auf» und eine Zeichenvorlage |
| NX-03 | Übergangszugriff auf Blöcke (`LW.rahmenBloecke`); 415 `.bloecke`-Stellen in 61 Dateien dürfen nicht alle auf einmal umgeschrieben werden | **fehlt** (`LW.rahmenBloecke` ohne Definition, nur `D.jederBlock` 07-dossier.js:10) | 06b-story.js (Zugriffsfunktion), `pruefen.sh` (Prüfregel: Zahl direkter Zugriffe ausserhalb darf nie steigen, Grundwert in `werkzeuge/q01/bloecke-grundwert.txt`), nur eigene Dateien umschreiben | M | `sh pruefen.sh` meldet Zahl; Probe: Zugriff in Testdatei einfügen, Prüfregel schlägt an; `test-story.js` |
| X-04a | HTML-Import mit Textfluss: `LW.importHtml.MIT_FLUSS = false` auf `true` | in main mit Schalter aus (PRUEFLISTE.md:47) | 48-import-html.js | S/M | HTML-Dossier importieren, Text fliesst über Seiten (`LW.story.hauptstoryBilden`), ⌘Z, Gold-SHA grün |
| X-03 | IDML | **wartet auf InDesign**, nicht eingeplant | – | – | – |

### 2a. Exporte der neuen Strukturen (Folge der Punkte oben)
| Schritt | Inhalt | Dateien | Aufwand | Prüfung |
|---|---|---|---|---|
| EX-NF01 | Word: `numbering.xml` aus Definition + Instanz; Import liest sie | 45-export-word.js, 44-import-word.js | M | `unzip -p datei.docx word/numbering.xml`, in Word öffnen |
| EX-NF02 | Word: `wp:anchor` für verankerte Objekte | 45-export-word.js | M | XML ansehen, in Word öffnen; PDF folgt dem DOM |
| EX-NF03/04 | Tabellen-/Objektformate als Stile (Word), Druckbogen als Seitenpaar im PDF | 45-export-word.js, 40-export-pdf.js | M | PDF mit Paar, DOCX-Stile ansehen |
| EX-NO05 | Seitenfarbe und Wasserzeichen in PDF/PPTX/DOCX | 40, 42, 45 | M | je Datei öffnen |

## 3. F-Nummern: Prüfung im Code (51 mit Stand «ungeprüft»)
**Herkunft (gemessen per awk):** In `a-zuordnung-f001-f529.md` haben 75 Zeilen den Bauschritt Q-01; bei 51 davon steht «Ist Lernpfad = ungeprüft». Diese 51 sind unten. Der Code wurde **gelesen** (grep, kein Browser): bei 47 steht die Funktion im Code, bei 4 weicht der Code ab oder fehlt.

### 3a. Zu bauen (4, Paket M1-2)
| Nr | Punkt | Befund im Code (gelesen) | Datei | Aufwand |
|---|---|---|---|---|
| F450 | Alt bzw. Strg schaltet das Einrasten ab | `13-objekte.js:819` prüft nur `e.altKey`; Strg fehlt (Bericht: «Strg nicht») | 13-objekte.js | S |
| F418 | Umschalt beim Skalieren hält das Seitenverhältnis | Bericht: bei Bildern kehrt Umschalt um (13-objekte.js:588–590 prüfen); Verhalten an Word/PowerPoint angleichen | 13-objekte.js | S |
| F451 | Vorübergehende Auswahlgruppe, getrennt von der echten Gruppe | grep «Auswahlgruppe» in `src/js` ohne Treffer (nur Mehrfachauswahl `wahl[]`); erst im Browser klären, was fehlt | 13-objekte.js, 13h-gruppen.js | M |
| F161 | `idx` ordnet Platzhalter beim Layoutwechsel zu | Werkzeug ordnet über Rolle zu (66-folien.js:135), nicht über `idx`; Prüfen, ob Layoutwechsel Inhalte verliert; falls ja, Zuordnung nachbessern | 66-folien.js | S |
Bedingt: **F477** (Ziehen zum Umordnen): in 17d-bereich-auswahl.js vorhanden (`draggable`, `dragstart`); auf Lernpfad-Seiten laut Bericht «Ziehen unbelegt». Nur bauen, wenn die Browserprüfung (L2) es bestätigt (59-lp-*, Besitzer M1).

### 3b. Vermutlich erledigt – nur Browserprüfung (47, Paket L2)
Gruppiert nach Klickfolge; Beleg jeweils der Fund im Code (gelesen).
- **Gesten, Drehen, Ausrichten, Einrasten (19):** F067, F068 (Bild im Text nicht gruppierbar: so gewollt), F069, F070 (`13-objekte.js:168` rastet 15°), F071, F072 (Verteilen ab drei, 13-objekte.js:268), F075, F076 (Alt, :819), F078 (Befehl `objekt.einrasten` «Intelligente Führungslinien», 13b), F416, F417 (Gegenseite fest, :737), F424, F425, F447, F448, F449 (Gap-Linien 13b), F464 (Ende-Ereignisse `mouseup` :628–678), F466, F501.
- **Band und Kontextreiter (11):** F120, F121, F224, F408 (14e-band-kontext.js), F132, F133, F405, F407 (Daten in 14c), F139 (Mehr), F411 (`ResizeObserver` 14g-band-ueberlauf.js:243), F412.
- **Ansicht, Bereiche, Panel (12):** F141 (79-lineal.js), F229, F232 (Seitenvorschau 11-seiten.js), F373, F378, F472 (Panel folgt Auswahl), F380 (Mini-Formatleiste; Befund aus PRUEFLISTE: liegt über dem offenen Befehlsfeld), F452, F454 (17b-bereiche.js), F471 (Pfeiltasten 58-werkzeugleiste.js), F475, F477 (17d, siehe oben).
- **Vorlagen, Folien, sonstiges (4):** F158, F167 (66-folien.js), F304, F482 (`vorlage.abweichungen-loeschen` 12-text.js:246, Knopf 17c:122).
- **Hinweis F486** (Icons): eigene Icons und Lucide (Lizenz ISC); keine Änderung, nur Hinweis in der Abnahme.
(19 + 11 + 12 + 4 = 46, dazu F486 (Hinweis) = 47; F477 steht in 3a bedingt und in 3b. 47 + 4 aus 3a = 51.)

## 4. Dateibesitz (ein Besitzer je Datei, gilt die ganze Runde)
**Mitarbeiter 1** (Zweige ma-austausch, ma-lernpfad, ma-objekte): `59-*` (alle), `06d-migrationen.js`, `04-ablage.js`, `48-import-html.js`, `48-lp-*`, `68b-vorlagenpakete.js`, `68c-vorlagenpakete-daten.js`, `69-seitenvorlagen.js`, `69-seitenvorlagen-daten.js`, `13-objekte.js`, `13h-gruppen.js`, `12b-autofit.js`, `11-seiten.js`, `16-rahmen.js`; **freigegeben von der Leitung:** `10-editor.js`, `10d-fluss.js`, `06b-story.js`, `07-dossier.js`, `07b-abschnitte.js`, `13b-fuehrungslinien.js`, `13e-umfluss.js`, `13f-ebenen.js`, `13g-hilfslinien.js`, `51-kopffuss.js`, `66-folien.js`, `pruefen.sh`, `material-bau/werkzeug/vorlagen_bauen.py`, `VORLAGEN-REGELN.md`.

**Mitarbeiter 2** (Zweig ma-export): `40-export-pdf.js`, `42-export-pptx.js`, `45-export-word.js`, `46-import-pptx.js`; **freigegeben von der Leitung:** `06-modell.js`, `06c-kaskade.js`, `00-kern.js`, `12-text.js`, `13c-rahmenstil.js`, `30-tabellen.js`, `17-panel.js`, `17c-bereich-formatvorlagen.js`, `44-import-word.js`, `css/40-seite.css`.

**Leitung** (L1/L2, mit Subagenten): `14c-band-daten.js`, `18-befehlsfeld.js` (erst nach Übernahme von `w3-band-knoepfe`), dazu `14-band.js`, `14d`–`14i` (nur falls L1 sie braucht), `werkzeuge/q01/PRUEFLISTE.md`, `STAND.md` (Übernahmen). Neue Dateien der Pakete gehören dem anlegenden Paket.

Nicht genannte Dateien ändert niemand ohne Eintrag in STAND.md (Wunsch an Besitzer). Cross-Wünsche, die schon absehbar sind: M1 braucht Felder in `06-modell.js` (M2-A, Stufe 0, früh); M2 braucht für `21b-seitengestalt.js` einen Ereignishaken zum Zeichnen der Seite (vorhandenes `LW.an(...)`; falls keiner reicht: Wunsch an M1 für `10-editor.js`).

## 5. Pakete (Reihenfolge nach Abhängigkeit)

### Mitarbeiter 1
| Paket | Zweig | Inhalt | Belegt: Dateien | Von der Leitung freigegeben | Abhängig von | Aufwand |
|---|---|---|---|---|---|---|
| M1-1 Austausch | ma-austausch | X-04a: `MIT_FLUSS` auf `true`, Import baut Hauptstory, Test mit Beispiel-HTML-Dossier; NX-02: Zeichenvorlagen und `basedOn` ins Paketformat und in den Generator | 48-import-html.js, 68b, 68c, 69-seitenvorlagen(.js/-daten.js), 04-ablage.js, material-bau/werkzeug/vorlagen_bauen.py, VORLAGEN-REGELN.md | vorlagen_bauen.py, VORLAGEN-REGELN.md | – | M+M |
| M1-2 F-Bau | ma-objekte | F450 Strg, F418 Seitenverhältnis, F451 Auswahlgruppe, F161 Layoutwechsel; danach F477 nur auf Wunsch von L2 | 13-objekte.js, 13h-gruppen.js, 13b-fuehrungslinien.js, 66-folien.js (59-lp-* nur für F477) | 13b, 66-folien | – | S+S+M+S |
| M1-3 Anker | ma-objekte | NF-02/NK-01: `rahmen.anker` (Inline, Über Zeile, Eigene), Verteilung im Fluss, Ziehen löst oder verschiebt Anker, Befehle `objekt.anker-*` | 10d-fluss.js, 10-editor.js, 11-seiten.js, 16-rahmen.js, 13-objekte.js (nach M1-2) | 10d, 10-editor | M2-A (Feld), M1-2 (gleiche Datei) | L |
| M1-4 Textstrom | ma-objekte | NX-01 `fluss.verbinden` mit Vorschau; NX-03 `LW.rahmenBloecke` und Prüfregel in `pruefen.sh` mit Grundwert | 06b-story.js, 07-dossier.js, 07b-abschnitte.js, pruefen.sh | 06b, 07, 07b, pruefen.sh | – (10d-fluss.js gehört M1-3: Befehl dort nur nach M1-3) | M+M |
| M1-5 Druckbogen | ma-objekte | NF-04: `doc.bogen`, Ansicht und Fluss über den Bogen, Kopf/Fuss, Abschnitte; PDF-Seite liefert M2-F | 51-kopffuss.js, 13e-umfluss.js, 13f-ebenen.js, 13g-hilfslinien.js (nur falls der Bogen sie berührt), 10-editor.js, 11-seiten.js (nach M1-3) | 51, 13e/f/g | M1-3, M2-A | L |
| M1-6 Lernpfad-Nachlauf | ma-lernpfad | Folgen der Modellfelder für Lernpfad/Frei (59-*, 06d: Felder bleiben bei Migration erhalten, Gold unverändert); F477 falls bestätigt | 59-* (alle), 06d-migrationen.js, 48-lp-* | – | M1-3, M1-5 | S/M |

### Mitarbeiter 2
| Paket | Zweig | Inhalt | Belegt: Dateien | Von der Leitung freigegeben | Abhängig von | Aufwand |
|---|---|---|---|---|---|---|
| M2-A Modellfelder | ma-export | Optionale Felder und Normalisierung: `doc.nummerierungen`, `doc.objektformate`, `rahmen.anker`, `doc.bogen`, `doc.seitenfarbe`, `doc.wasserzeichen`; Gold-SHA unverändert; **zuerst, früh melden** | 06-modell.js | 06-modell.js | – | S |
| M2-B Formate | ma-export | NF-01 Nummerierung (Definition, Ebenen, Instanz), NF-03 Objekt-/Tabellen-/Zellenformate, Bedienung im Formatvorlagen-Bereich; NK-02 Satzqualität je Vorlage | 06c-kaskade.js, 12-text.js, 13c-rahmenstil.js, 30-tabellen.js, 17-panel.js, 17c-bereich-formatvorlagen.js, css/40-seite.css | alle genannten | M2-A | L+L+S |
| M2-C Seitengestalt | ma-export | NO-05 Seitenfarbe und Wasserzeichen: Anzeige (neue Datei, CSS), Befehle `seite.farbe`, `seite.wasserzeichen`; Export in PDF, PPTX, DOCX | neu 21b-seitengestalt.js, css/41-seitengestalt.css, 40-export-pdf.js, 42-export-pptx.js, 45-export-word.js | – | M2-A | M |
| M2-D Verlauf | ma-export | NK-03 Verlaufsbereich: Liste, Springen, Beschriftung der Schritte | 00-kern.js, neu 17e-bereich-verlauf.js | 00-kern.js | – | M |
| M2-E Word-Formate | ma-export | EX-NF01 (numbering.xml, Import), EX-NF03 (Stile), danach EX-NF02 (`wp:anchor`) | 45-export-word.js, 44-import-word.js | 44 | M2-B; EX-NF02 nach M1-3 | M+S+M |
| M2-F PDF/PPTX-Folgen | ma-export | Druckbogen als Seitenpaar im PDF (EX-NF04), Seitenfarbe/Wasserzeichen-Reste in PPTX; X-01a–c und X-02-Rest (früherer Auftrag) laufen im selben Zweig weiter | 40-export-pdf.js, 42-export-pptx.js, 46-import-pptx.js | – | M1-5, M2-C | M |

### Leitung (mit Subagenten, je Paket ein Zweig w3-…)
| Paket | Zweig | Inhalt | Belegt: Dateien | Abhängig von | Aufwand |
|---|---|---|---|---|---|
| L1 Band-Anbindung | w3-band-anbindung | Nach Übernahme von `w3-band-knoepfe`: Band-Einträge und Befehlsfeld für `seite.farbe`, `seite.wasserzeichen`, Nummerierung, Objekt-/Tabellenformate, `objekt.anker-*`, `fluss.verbinden`, Verlauf, Doppelseiten; `LW.bandAbdeckung()` = 0 | 14c-band-daten.js, 18-befehlsfeld.js (nach Übernahme von w3-band-knoepfe), bei Bedarf 14d–14i | w3-band-knoepfe in main; Befehls-IDs aus M1/M2 | M |
| L2 Browserprüfung | w3-pruefung | Die 47 F-Nummern (3b), NO-02, NO-03 im eingebauten Browser (Subagenten, je eigener Tab und Port); Ergebnis je Nummer «im Browser geprüft/Abweichung»; Rückgabe der Abweichungen an M1-2 (F477) | werkzeuge/q01/PRUEFLISTE.md (nur Spalte «Stand»), keine Quelldateien | – (sofort startbar) | M |
| L3 Abnahme | – | Übernimmt Zweige in Stufen, `alle-tests.sh`, Gold-SHA, Rundgang, Klickproben je Paket, trägt REIHENFOLGE.json zusammen | STAND.md, REIHENFOLGE.json, werkzeuge/q01/ | laufend | laufend |

## 6. Reihenfolge (Stufen)
- **Stufe 0 (sofort, parallel):** M2-A, M2-D, M1-1, M1-2, M1-4, L2.
- **Stufe 1:** M2-B, M2-C (nach M2-A), M1-3 (nach M2-A und M1-2).
- **Stufe 2:** M1-5 (nach M1-3, M2-A), M2-E (nach M2-B; `wp:anchor` nach M1-3), M2-F (nach M1-5, M2-C).
- **Stufe 3:** L1 (nach `w3-band-knoepfe` in main und den Befehls-IDs), M1-6, L3 Gesamtabnahme.
- Wer wartet, nimmt das nächste Paket ohne Wartepunkt.

## 7. Offen und nicht belegt
- Aufwand und Dateilisten sind aus grep abgeleitet, nicht durch Bauen gemessen. Wo das Paket eine weitere Datei braucht, gilt Regel 1 (Wunsch in STAND.md).
- NK-02: Browserunterstützung von `text-wrap: pretty` ist **vermutet** und im Paket zu prüfen.
- NF-04 ist der grösste Einschnitt (Doppelseiten); Voraussetzung ist ein rein optionales Feld, sonst Rückfrage an David (Modellversion).
- X-03 IDML wartet auf InDesign und ist nicht Teil dieser Runde.
