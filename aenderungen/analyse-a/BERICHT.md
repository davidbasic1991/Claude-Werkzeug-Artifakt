# Analyse A: Systemarchitektur, Layout und Arbeitsabläufe (Halt 1)

Stand 28.11.2026, Zweig `ma-analyse-a` ab main a2c32af. Bearbeitet von Mitarbeiter 2 als «Opus A» nach `aenderungen/PROMPT-OPUS-A.md`.
**Am Programm ist nichts geändert.** Die Code-Vorschläge V1, V3 und V4 liegen nur als Diff in `vorschlaege-V1-V3-V4.diff`, geprüft in einer Scratch-Kopie.

Kennzeichnung: **gemessen** (Browser oder Befehl selbst gesehen), **gelesen** (Code), **vermutet**. Befundarten: [TRÄGT] [NUR MOCKUP] [LÜCKE] [WIDERSPRUCH] [SYSTEMBRUCH] [GIBT ES NICHT].
Anhänge in `anhang/`: A1 Datenmodell (Sonnet), A2 Tempo/Rückgängig/Speichern (Sonnet, Browser), A3 Grafik/Export (Sonnet, node), H1 Bestand (Haiku), H2 Widersprüche (Haiku), R Nutzerwünsche (Sonnet, Web). Dazu meine Prüfskripte (`p*.js`) und die Rohwerte (`p*-ergebnis.json`). Bildschirmfotos in `bilder/`.

## Kurzfassung für David
1. Das Grundgerüst trägt. Text fliesst über 160 Seiten, Speichern und Wiederöffnen klappen, und die Anzeige «Gespeichert» stimmt.
2. Ein echter Fehler: Drückst du ⌘Z direkt nach dem Tippen, geht «Wiederholen» verloren. Die Korrektur ist klein und geprüft (V1).
3. Lange Dokumente kosten viel Speicher. Jeder Rückgängig-Schritt merkt sich den ganzen Text, bei 150 Seiten bis etwa 260 MB.
4. Bei 160 Seiten ruckelt das Tippen am Anfang manchmal: 9 von 97 Tasten brauchen über 0,1 s.
5. Die Suche findet den Treffer, zeigt aber «Seite 1» statt der richtigen Seite. Die Seiten an der Fundstelle sind zuerst leer.
6. Ein Plakat (A3, A2) geht nur als Präsentation mit eigenem Format, nicht als Dokument.
7. Die Zeilen im leeren Dokument sind mit 82 bis 89 Zeichen zu lang. Gut lesbar sind 50 bis 65.
8. Beim Export bleiben PDF-Text, Schrift, Lesezeichen und Formularfelder erhalten. Es fehlen Strukturmarken für Vorleseprogramme, und die Broschüre verschweigt, was verloren geht (V4).
9. Word hin und zurück: Text, Listen, Tabellen und Abschnitte kommen zurück. Freie Bilder gehen verloren.
10. Ich schlage 12 Umbauten vor. Die ersten drei (V1, V3, V4) sind fertig geschrieben und getestet; die Fragen an dich stehen am Schluss.

## 0. Durchführung
- **Subagenten** (alle wirklich gestartet): Sonnet-A1, A2, A3; Haiku-A1, A2; ein Sonnet für die Recherche; ein Web-Abruf zur Stichprobe. Nur A2 hatte einen Browser (Playwright, Port 8862). Was ich selbst nachgeprüft habe, steht bei jedem Befund («nachgeprüft»).
- **Meine Messungen**: Playwright, Ports 8861, 8862, 8863 (nach A2), 8864 (Scratch-Kopie mit Patches). Fenster 1440×900, echte Klicks und Tasten. Lesend per `page.evaluate`. Die Konsole war bei allen Läufen leer (gemessen, `fehler: []` in den Rohwerten).
- **Abweichungen**:
  - Den eingebauten Browser gibt es in dieser Cloud-Sitzung nicht. Ich habe darum Playwright benutzt.
  - `sh werkzeuge/testserver.sh` bricht hier ab, weil `rsync` fehlt (gemessen). Ich habe die Testkopie mit `cp` angelegt.
  - Die Belastungsproben liefen zum Teil gleichzeitig mit A2. Dessen Zeitwerte können darum etwas schlechter sein (vermutet).
  - Die Foren von Adobe und Microsoft Tech Community sind im Netz dieser Sitzung gesperrt (gemessen, DNS-Fehler). Die Nutzerwünsche beruhen darum meist auf Suchtreffern.
  - Haiku-A2 hat kurz eine Hilfsdatei in `src/js/` geschrieben und sie wieder gelöscht. `git status` war danach leer (gemessen).
  - Haiku-A1 meldet einen versehentlichen Aufruf eines falschen Werkzeugs. Laut seinem Bericht wurde er abgelehnt; ich konnte das nicht selbst nachprüfen.
- **Abgleich mit Opus B**: Ich habe dessen Bericht gelesen (`origin/ma-analyse-b`, 0323f12). Keine Datei kommt in beiden Vorschlagslisten vor (Abschnitt 4.2).

## Etappe 1: Bestand, Inventar, Röntgenbild des Datenmodells

### 1.1 Inventar (H1, H2; Stichproben nachgeprüft)
| Zahl | Wert | Art |
|---|---|---|
| Befehle (`LW.befehl`) | 372 eindeutige Ids, keine doppelt, 63 davon dynamisch | gelesen (Skript H1) |
| im Menüband | 164 | gelesen |
| im Kontextmenü oder in einem Menü | 119 | vermutet (Wortsuche) |
| nur über ⌘K | 64 | gelesen |
| Knöpfe ohne Befehl | 0 | gelesen |
| Attrappen | 1: `umfluss.zeigen` (13e-umfluss.js:331) tut über ⌘K nichts. Im Band ist er ein Menüknopf mit `oeffne: menuUmbruch` (14e-band-kontext.js:119). [WIDERSPRUCH], klein | gelesen, nachgeprüft |

Konkurrierende Wege und Namen (H2, nachgeprüft: Nr. 1, 3, 4, 6):
1. «Abweichungen löschen» gibt es zweimal: `vorlage.abweichungen-loeschen` (12-text.js:246) und `objektformat.abweichungenLoeschen` (13i-objektformate.js:170). [WIDERSPRUCH]
2. Hoch/Quer im Bereich rechts ändert die Seite mit eigenem `LW.aendern` (17-panel.js:176-184) statt über den Befehl `seite.quer` (69-seitenvorlagen.js:156). Damit gibt es zwei Wege mit getrennter Logik. [WIDERSPRUCH]
3. «Drucken» im PDF-Dialog ruft `LW.app.drucken()` direkt auf (40-export-pdf.js:1963), nicht über einen Befehl.
4. «Neue Seite / Folie» (16b-schnellzugriff.js:21) und «Neue Seite oder Folie» (11-seiten.js:390): gleiche Sache, zwei Titel.
5. «Sicherungskopie jetzt schreiben» (20-app.js:327) ist ein drittes Verb neben «Speichern» und «Sichern». Die Wörterliste (UMBAU-REGELN.md) kennt nur die zwei.
6. ⌘S ist doppelt belegt (16-rahmen.js:634, 35-htmldossier.js:194). Esc ist an drei Befehlen (13-objekte.js:1211, 15-schau.js:303, 95-vorlesen.js:520). Die Wirkung ist ungeprüft.
Die Sprachseite davon (Wörter, Titel) gehört zu Opus B V5; hier nur die Wege.

### 1.2 Datenmodell heute (A1, Baum vollständig in `anhang/A1-datenmodell.md` §1)
- `doc` (v2/v3; `LW.MODELL_V`). `doc.seiten[]` → `seite.rahmen[]` → entweder eigenes `rahmen.bloecke[]` oder `rahmen.story`. Die Hauptstory liegt in `doc.stories[id].bloecke`, und `rahmen.bloecke` ist dann nur ein Getter auf den Anteil (06b-story.js:59-81). Dazu kommen Abschnitte als Marke am Block (`block.abschnitt`, 07b-abschnitte.js), freie Objekte als Rahmen mit `typ`, Lernpfad als eigenes Teilmodell (`doc.lernpfad`, `seite.lp`, Blocktyp `lp`) und das HTML-Dossier als `doc.html` mit `seiten: []` (35-htmldossier.js:71).

Was trägt und was bricht (A1; die mit * habe ich selbst nachgeprüft):
| Nr | Befund | Art | Beleg |
|---|---|---|---|
| B01 | Eine Wahrheit für den Fliesstext (Story), Rahmen sind Ansicht. test-story 103, test-fluss 84 grün | [TRÄGT] gemessen | 06b-story.js |
| B08* | Umbruch inkrementell ab dem frühesten geänderten Rahmen, in Zeitscheiben von 30 ms (`requestIdleCallback`) | [TRÄGT] gelesen | 10d-fluss.js:288-317, 372-373, 545-570 |
| B14 | Ids eindeutig (200 000 erzeugt) und stabil über Speichern und Rückgängig | [TRÄGT] gemessen | |
| B03 | Welcher Block auf welcher Seite steht, ist nicht im Modell, sondern Messung im Browser (`F.stand`, «nie gespeichert»). Vor der ersten Messung zeigt Seite 1 alles. Daran hängen Verzeichnis, Abschnitte, Fussnoten und Seitenzahlen. Im Modus «Lernende» wird nicht gemessen | [SYSTEMBRUCH] gemessen | 10d-fluss.js:2-4, 16, 285 |
| B05* | Rückgängig speichert je Schritt die ganze Story als Text, vorher und nachher. Bei 200 Schritten: 87 MB (50 Seiten), 262 MB (150), 1054 MB (600) | [LÜCKE] gemessen (node) | 00-kern.js:333-344, 298 |
| B06 | Die Ablage teilt die Story nach Zeichen. Ein Zeichen am Anfang schreibt 6 von 8 Teilen neu. Auto-Fassungen sind volle Kopien, bis 20 Stück | [LÜCKE] gemessen | 04-ablage.js:68-75, 166, 6 |
| B07* | `LW.block(id)` läuft über alle Rahmen, und jeder Flussrahmen rechnet seinen Anteil neu: quadratisch. Gemessen 2,4 ms je Aufruf bei 150 Seiten (meine Messung: 1000 Aufrufe 2370 ms); läuft bei jeder Auswahländerung | [LÜCKE] gemessen | 00-kern.js:270-280, 16-rahmen.js:578 |
| B02 | Es gibt 370 direkte `.bloecke`-Zugriffe in 60 Dateien. Schreiben auf die Ansicht wirft; eine offene Fehlstelle wurde nicht gefunden | [WIDERSPRUCH] gemessen | Grundwert werkzeuge/q01/bloecke-grundwert.txt |
| B04 | `doc.fluss` doppelt zu `stories[..].art === 'haupt'` | [WIDERSPRUCH] gelesen | |
| B09/B15 | Flussseiten sind gespeicherte, aber abgeleitete Objekte. Entfernt `leerBar` eine leere Seite, gehen deren Muster, Fassung und Hilfslinien mit | [LÜCKE] gelesen | 10d-fluss.js:424 |
| B10 | Es gibt zwei «Abschnitte»: `seite.abschnitt` (Seriendruck) und `block.abschnitt` (Fluss). Ohne Fluss ist der Befehl gesperrt | [WIDERSPRUCH] gelesen | 07b-abschnitte.js:174 |
| B11 | Der Lernpfad ist ein zweites Modell. Fluss, Ketten und Anker sind dort gesperrt; Mischdokumente gehen nicht | [SYSTEMBRUCH] gelesen | 10d-fluss.js:469, 13i-anker.js:115 |
| B12 | Drei Tabellen der Lernpfad-Bausteinarten mit 31, 28 und 30 Einträgen. `textfield` fehlt im Export | [LÜCKE] gelesen | 59-lp-zeichner.js:928, 59-lp-einfuegen.js:123, 59-lp-export.js:192 |
| B13 | Die Gold-Dokumente sind alle v2 ohne Stories. Der Normalfall «Fluss an» ist dort nicht abgedeckt; I3 vergleicht nur Klartext | [LÜCKE] gemessen | 06d-migrationen.js:57, 64 |

Seitenformat (selbst gelesen und gemessen):
- Ein Dokument ist fest A4. Der Sperrgrund sagt das auch so: «Ein Dokument bleibt auf A4» (66-folien.js:43). [LÜCKE] für Plakate.
- `LW.formatSetzen` (06-modell.js:136) kann 50 bis 1500 mm, wird aber nur für Präsentationen angeboten.

### 1.3 Behauptungen aus alten Prompts (A1, Stichprobe nachgeprüft)
| Behauptung | Ergebnis |
|---|---|
| OPFS, SQLite WASM, File System Access API | [GIBT ES NICHT]. Die Ablage ist Konto-Datenbank, `localStorage` oder `desktop.fs` (04-ablage.js:20-58, nachgeprüft). WebAssembly gibt es nur für die Rechtschreibung (89-sprache-rechtschreibung.js) |
| Schichten «Erstellen / Lernende / Lösung» | [GIBT ES NICHT] als drei Schichten. Es gibt zwei Modi (Bearbeiten, Vorschau Lernende), das Merkmal `fassung` (lehr/lern, 56-fassung.js) und `block.loesung` |
| «34 Bausteine» | [GIBT ES NICHT]. Gezählt: 31 (Zeichner), 28 (Einfügen), 30 (Export), 24 Kasten-Arten |
| «9 Werkzeuge» | [GIBT ES NICHT] als umgesetzte Zahl. Sie steht nur in einem Kommentar (58-werkzeugleiste.js:2) |
| «Claude-Sidecar» | [GIBT ES NICHT] als Kontext-Export. Echt ist `LW.faehigkeit('sample')` mit Vorschau und Übernehmen/Verwerfen für Grammatik, Synonyme und Übersetzen (90-hilfe-adapter.js; A3) |
| Dossier «LS 1.05» mit 155 Seiten | liegt nicht im Repository (werkzeuge/lp-vorlagen-pruefen.js:13). Ersatz: ein selbst erzeugtes Dossier mit 160 Seiten |

### 1.4 Ziel-Datenmodell
- Das vollständige JSON-Schema (draft 2020-12) mit den heutigen Feldnamen steht in `anhang/A1-datenmodell.md` §3.2. Die Migrationsliste steht in §3.3.
- **Grundsatz:** kein neues Modell. Der Druck kommt von Verlauf, Ablage und Seitenzuordnung, nicht vom Aufbau.
  - `story.verteilung` (+ `verteilungStempel`): optionaler Zwischenspeicher der Seitenzuordnung. Behebt B03 und die falsche Seitenzahl der Suche; nie im Rückgängig.
  - `seite.abschnitt` als Objekt: optional, `true` bleibt gültig (B10).
  - `seite.art` `'fluss'` oder `'fest'`: nur falls du Mischdokumente willst (B11, Frage F3).
  - `doc.fluss` wird abgeleitet; das Feld bleibt (B04).
- **Migration** (06d-migrationen.js, Tabelle heute leer, gemessen):
  - M4a heilt die Flussflagge (S).
  - M4b braucht keine Umschreibung.
  - M4c gibt es nur bei Mischdokumenten (M).
  - Vorher müssen die Invarianten HTML-Gleichheit prüfen (B13).

## Etappe 2: Vier Belastungsproben (im Browser gemessen)

### 2.1 HTML-Dossier mit 160 Seiten
Testdatei: `anhang/erzeuge-dossier.js` erzeugt 432 KB mit 160 `section.page`, Überschriften, Listen, Tabellen und Bildern. Übernommen über ⌘K «HTML-Dossier übernehmen».

| Messung | Wert | Art |
|---|---|---|
| «In Bausteine umwandeln» | 4,6 bis 4,8 s, 160 Seiten, alle gezeichnet; Story 578 146 Zeichen, Dokument 612 595 Zeichen | gemessen (3 Läufe) |
| Tippen Seite 1 (Event Timing, Taste bis Bild) | Median 24 bis 32 ms, 8 bis 9 von ~97 Tasten über 100 ms, max. 296 bis 304 ms | gemessen (2 Läufe). [LÜCKE] |
| Tippen letzte Seite | Median 16 ms, max. 88 bis 192 ms | gemessen |
| Verzeichnis einfügen (Dialog, Vorschau, Knopf) | 2,9 s, eine Seite mehr | gemessen [TRÄGT] |
| Rückgängig des Verzeichnisses | 1,9 s, Seitenzahl wieder 160 | gemessen [TRÄGT] |
| Suche «Aufgabe 150» (Bereich links) | 2,0 s, «1 von 1». Die Trefferliste zeigt **«S. 1»**, die Statuszeile «Seite 1 von 160», die Ansicht springt nach hinten, die Seiten dort sind nach 1,5 s noch **weiss** (`bilder/p1-suche-160.png`) | gemessen [WIDERSPRUCH], Ursache vermutet B03 und 10c-ferne-seiten.js |
| Speichern | 15 Schreibvorgänge, 9 Teile übersprungen; zuletzt 2 von 6 Teilen geschrieben. `localStorage` 652 822 Zeichen | gemessen [TRÄGT] |
| Neu laden und öffnen | 0,62 s, 160 Seiten, letzte Eingabe vorhanden | gemessen [TRÄGT] |
| «Original 1:1» | 84 bis 135 ms, 1 Rahmen ohne Skripte, darin 160 `section.page` | gemessen [TRÄGT] |
| Speicher je Rückgängig-Schritt | Mein Wert aus `performance.memory` blieb bei 22 MB (in diesem Chrome gerundet, **nicht aussagekräftig**). Belastbar sind A1 (node, 262 MB bei 150 Seiten und 200 Schritten) und A2 (Browser, ca. 430 KB je Schritt bei 60 Seiten) | gemessen (A1, A2) |

Tempo bei 1, 20 und 60 Seiten (A2, Browser):
- 1 und 20 Seiten: Median 15 bis 16 ms. [TRÄGT]
- 60 Seiten mit der Schreibmarke am Ende: Median 30 ms, max. 139 ms. Ursache: Hinter einem geteilten Absatz misst der Fluss alles neu (`ab = 0`, 10d-fluss.js:297, gelesen).
- Nach dem Einfügen von 327 Absätzen: 14 bis 16 s Nachlauf.
- Ein einzelner Absatz mit 400 000 Zeichen blockiert über 5 Minuten. [LÜCKE] gemessen

### 2.2 Leeres Dokument und leere Plakatseite
| Messung | Wert | Art |
|---|---|---|
| Neues Dokument | Dialog «Neues Dokument» mit Art und Vorlagenliste (über 25 Einträge), «Anlegen». Leere Seite mit Hinweis «Hier schreiben», gestrichelter Satzspiegel, Ränder 20/20/20/25 mm (`bilder/p2-leeres-dokument.png`) | gemessen [TRÄGT] |
| Zeilenlänge Standardtext | **82, 89 Zeichen** je Zeile (Inter 11 pt, Satzspiegel 165 mm). Gut lesbar wären 50 bis 65 | gemessen [LÜCKE] |
| Einrasten | ein (Vorgabe); Raster ohne Vorgabe | gemessen |
| Fluss und freie Platzierung | Freier Rahmen mit Umfluss geht (13e-umfluss.js). Wechsel «Textfluss ein» behält die Umbrüche (Entscheid David) | gelesen |
| Plakat | Kein Dokumentformat A3 oder A2. Weg heute: Präsentation, «Folienformat», «Eigenes Format», 100 bis 1400 mm (`bilder/p2-folienformat.png`). Gemessen mit 420 × 594 mm: Das Layout «Titelfolie» wird gestreckt (Titel bei y 181 mm, 358 × 131 mm; `bilder/p2-plakat.png`). Es gibt kein Plakat-Raster und keine Plakat-Vorgaben | gemessen [LÜCKE], schliesst an Opus B V12 an |

### 2.3 Grafik und Export-Wirklichkeit
| Messung | Wert | Art |
|---|---|---|
| Scan 6000 × 4200 px, JPEG 22,9 MB, frei eingefügt | 6,0 s; im Speicher 2,43 Mio. Zeichen in 18 Teilen (auf 2400 px verkleinert, 08-medien.js:43). Das Dokument selbst bleibt klein (4 302 Zeichen) | gemessen [TRÄGT] |
| Grenze beim Einfügen | 25 MB; über 2400 px wird verkleinert, JPEG mit Qualität 0,88. SVG, GIF und WebP werden gerastert; ein SVG ohne Grösse wird nur 300 × 150 px | gelesen (A3) [LÜCKE] |
| Word-Export | 1,83 MB, 3,3 s, Meldung «Einiges wurde vereinfacht», Bericht | gemessen |
| PDF-Export | 663 KB, 1,8 s. Text echt, Schrift eingebettet, Lesezeichen, Links, Formularfelder (auch Radio) | gemessen (A3 node; ich: Datei) [TRÄGT] |
| PDF Strukturmarken (Tagged PDF) | keine `StructTreeRoot` (gemessen). Der Bericht Barrierefreiheit sagt es selbst (38-barrierefrei.js:85, nachgeprüft) | [GIBT ES NICHT] |
| Beschnitt, Schnittmarken, CMYK, PDF/X | keine | gelesen (A3) [GIBT ES NICHT] |
| Broschüre | verliert Links, Lesezeichen und Felder **ohne Meldung** (gemessen: «Die Broschüre ist gespeichert», kein Bericht). Doppelseiten melden es | [WIDERSPRUCH] → V4 |
| Word hin und zurück (im Browser) | 8 Absätze → 9 (vorne ein leerer Absatz); der freie Bildrahmen **fehlt** nach dem Einlesen | gemessen [LÜCKE] |
| Word hin und zurück (node, A3) | Es bleiben: Text, Listen, Tabellen, Textrahmen (Lage, Füllung), Abschnitte quer, Ränder, Kopf/Fuss, Notizen. Verloren gehen: freie Objekte, Textmarker, Formularfelder. Formen werden im Word-Export PNG (ca. 305 dpi), ein SVG-Medium wird «[Bild fehlt]» | gemessen (A3) |
| PowerPoint hin und zurück (A3) | 21 Formen echt; Formen ohne Text werden beim Einlesen verworfen; Tabellenkopf fest 1 Zeile (46-import-pptx.js:357, nachgeprüft) | gemessen und gelesen |
| InDesign/IDML | Nur Recherche und Entscheid «später, nur Export». Ein Export braucht Stories, Spreads, Styles, Ketten und Pfade. Spike M, Vollausbau XL, prüfbar nur in echtem InDesign | [GIBT ES NICHT] gelesen (A3) |
| STAND.md:500 «Radio kommt nicht ins PDF» | veraltet: Code (40-export-pdf.js:1430, nachgeprüft) und node-Lauf zeigen gewählte Option im PDF | [WIDERSPRUCH] in der Doku |

### 2.4 Neustart und Synchronisation (A2, Browser; Kernaussagen von mir am Code nachgelesen)
- Neustart (persistentes Profil): Dokument, Name und Text kommen zurück. [TRÄGT]
  - Danach öffnet die Bibliothek, nicht das letzte Dokument.
  - Wird Chrome hart beendet, sind die letzten ~1,9 s verloren (400 ms Übernahme + 1500 ms Speichern; 16-rahmen.js:563, nachgeprüft).
  - Normales Schliessen speichert dank `beforeunload`.
- Anzeige «Gespeichert»: erscheint 1 ms nach dem erfolgreichen Schreiben. Bei vollem Speicher erscheint eine Fehlermeldung mit «Erneut versuchen», der alte Stand bleibt intakt. [TRÄGT] gemessen (A2)
- Auto-Fassungen sind volle Kopien. 17 Fassungen eines 60-Seiten-Dokuments füllen 5 MB; danach scheitert das Speichern, und der Fehler der Auto-Fassung erscheint nur in der Konsole. [LÜCKE] gemessen (A2)
- Zwei Fenster auf dasselbe Dokument: Der Konflikt wird erst beim Speichern erkannt (`geladenGen`, 04-ablage.js:348; kein `storage`-Listener). «Meinen Stand behalten» überschreibt den anderen Stand ohne Fassung. [LÜCKE] gemessen (A2)
- Rückgängig fasst Tippen nach Zeit zusammen (1 s Pause, höchstens 3 s; 00-kern.js:299, nachgeprüft), nicht nach Wörtern. Alle Schritte heissen «Tippen».
- **Fehler «Wiederholen verloren»** [WIDERSPRUCH]:
  - Gemessen von A2 und von mir: «Eins zwei», ⌘Z innerhalb von 400 ms, dann ⇧⌘Z ergibt «Nichts zu wiederholen».
  - Ursache (gelesen): `schritt(von, nach)` bekommt `verlauf.vor`, danach ruft `syncAusDom` `LW.aendern` auf, und das setzt `verlauf.vor = []` (00-kern.js:463, 471-478, 503).
- Dauertippen ohne Pause: A2 meldet 0 Speichervorgänge in 20 s. **Nicht bestätigt**: Ich habe 10 s mit 150 bis 200 ms Abstand getippt (1 Seite) und 7 Schreibvorgänge gemessen. Unklar, unter welchen Bedingungen A2 0 sah. Kein Vorschlag daraus.
- Konto-Ablage und Datei-Ablage der Mac-App: hier nicht messbar.

## Etappe 3: Architektur und Abläufe

### 3.1 Schnelle Reaktion
1. **Seitenzuordnung merken statt messen.** `story.verteilung` gemäss A1-Schema: Index → Seite. Behebt B03, die falsche Seitenzahl der Suche und den Modus «Lernende». Die Messung bleibt Quelle, der Merker ist Zwischenspeicher.
2. **`LW.block` mit Merkzettel** (V3, fertig): Jeder Treffer wird geprüft, bei Abweichung wird einmal neu gelesen. Das ist kein Abmelden und kein Risiko innerhalb von `LW.aendern`.
3. **Kein Vollumbruch nach einem geteilten Absatz** (10d-fluss.js:297): Die Messung soll beim Rahmen mit dem geteilten Absatz beginnen, nicht bei 0. Aufwand M, Risiko mittel (Fluss ist Kernstück), Gegenprobe A2-Messung 60 Seiten Ende.
4. **Riesige Absätze** (400 000 Zeichen): Beim Einfügen ab 20 000 Zeichen an Absatzgrenzen oder Sätzen teilen und Bescheid geben. Aufwand S bis M.

### 3.2 Rückgängig mit sichtbarem Verlauf
- Der Verlauf-Bereich ist da, ein Klick springt dorthin, und «Seite gelöscht. [Rückgängig]» funktioniert (A2 gemessen). [TRÄGT]
- **Speicher (B05):** Der Schritt soll statt der ganzen Story nur geänderte Blöcke speichern (Id → JSON) plus die Reihenfolge der Ids. Das Aufklappen zur ganzen Story geschieht erst beim Rückgängig, aus dem aktuellen Stand (`setzeStories` bleibt). Das Zusammenfassen beim Tippen braucht dann das Verketten zweier Deltas. Aufwand M, Risiko mittel. Gegenprobe: A1 `mess.js` 150 Seiten, 200 Schritte: Ziel unter 20 MB.
- Namen der Schritte: «Tippen: ‹erste Wörter›» statt nur «Tippen» (17e-bereich-verlauf.js). Klein, gehört zur Sprache (Opus B V5).

### 3.3 Verlässliches Offline-Speichern
1. **Teile nach Blöcken statt nach Zeichen** (04-ablage.js `teile`, `teileNachSeiten`): Die Grenzen bleiben stabil, ein Tippen am Anfang schreibt 1 Teil statt 6. Aufwand M, Risiko mittel (Speicherformat; alte Köpfe werden weiter gelesen).
2. **Auto-Fassungen nach Grösse begrenzen** (z. B. höchstens 30 % des freien Speichers). Schlägt eine Auto-Fassung fehl, erscheint eine sichtbare Meldung statt nur Konsole. Aufwand S.
3. **Zweites Fenster sofort erkennen**: `storage`-Ereignis abhören (nur bei Browser-Ablage) und gleich «In einem anderen Fenster geändert» zeigen. Vor «Meinen Stand behalten» automatisch eine Fassung des anderen Stands anlegen. Aufwand S bis M.
4. Nach dem Neustart das zuletzt offene Dokument anbieten (Knopf «Weiter mit ‹Titel›» in der Bibliothek), nicht automatisch öffnen. Aufwand S.

### 3.4 Automatische Routinen
| Routine | Heute | Weg |
|---|---|---|
| Nummerierung | bis 9 Ebenen, Neu beginnen (12c-nummerierung.js) [TRÄGT] gelesen | bleibt |
| Verzeichnisse | Inhalt, Stichwort, Abbildung, mit Vorschau; 2,9 s bei 160 Seiten [TRÄGT] gemessen | Seitenzahlen aus `story.verteilung` statt Messung (B03) |
| Lösungsfassung | Merkmal `fassung` lehr/lern, `block.loesung`, Vorschau Lehrfassung (56-fassung.js:203-350) [TRÄGT] gelesen | Didaktik dazu: Opus B V1 |
| Prüfung vor dem Export | Prüfregeln, Zeitbilanz, Lernziele (80-pruefregeln.js:757-759); Barrierefreiheit (38-barrierefrei.js) | Vor dem Export eine Liste «Das geht verloren» je Ziel (Word, PowerPoint, Broschüre) aus denselben Funktionen wie V4. Aufwand M |

### 3.5 Austausch mit Claude daneben
- **Heute** (A3, gelesen): `LW.faehigkeit('sample')` (90-hilfe-adapter.js). Der Text wird vor dem Senden gezeigt, die Antwort ist JSON, dazu «Übernehmen / Verwerfen» über `LW.aendern` (also rückgängig machbar). Das gibt es nur für Grammatik, Synonyme und Übersetzen. [TRÄGT], im Artifact ungeprüft.
- **Vorschlag «Kontext für Claude»** [GIBT ES NICHT] heute:
  - Ein Befehl erzeugt geordneten Text: Titel, Gliederung mit Block-Ids, gewählter Ausschnitt, Formatvorlagen, Lernziele.
  - Diesen Text kann man kopieren oder an die Hilfe senden.
  - Die Antwort kommt als Liste von Änderungen `{blockId, alt, neu}`. Jede Änderung ist einzeln mit Übernehmen oder Verwerfen anwendbar. «alt» muss stimmen, sonst wird die Änderung abgelehnt (kein Blindschreiben).
  - Jede übernommene Änderung ist ein eigener Rückgängig-Schritt.
  - Aufwand M, Risiko gering, weil es nur über `LW.aendern` läuft.

## Etappe 4: Umbauplan

### 4.1 Vier Stufen (jede Stufe: `alle-tests.sh` grün, Browserprobe, eigene Abnahme)
1. **Fehler und Ehrlichkeit** (S): V1 Wiederholen, V4 Meldung Broschüre, STAND.md:500 berichtigen, `umfluss.zeigen` in ⌘K ausblenden oder ein Menü öffnen lassen.
2. **Tempo ohne Formatänderung** (S–M): V3 `LW.block`, Fluss ohne Vollmessung nach geteiltem Absatz (V5), Teilen riesiger Absätze.
3. **Speicher** (M): Rückgängig mit Block-Deltas (V2), Ablage nach Blöcken teilen, Auto-Fassungen begrenzen, zweites Fenster erkennen.
4. **Modell** (M, nach deinem Entscheid): `story.verteilung`, Seitenformat A3/A2 für Dokumente (Unterbau für Opus B V12), Kontext für Claude, Strukturmarken im PDF (L).
Schutz: Neue Tests kommen zu `material-bau/werkzeug/test-*.js` (werden automatisch mitgeprüft). Gold-Dokumente bleiben unverändert, und Migrationen laufen nur mit Sicherung (04-ablage.js:305-345).

### 4.2 Die fünf wichtigsten Umbauten
Wirkung geteilt durch Aufwand. Abgleich mit Opus B: Dessen Dateien (14d, 31b, 18, 02-ui, 00-werte.css, 05-glas.css, 59-lp-einfuegen, 80-pruefregeln*, 13-objekte, 14c, 14e, 19c neu) kommen hier nicht vor. Ein Widerspruch zu Opus B ist nicht bekannt.

| Nr | Umbau | Wirkung | Aufwand | Dateien | Risiko |
|---|---|---|---|---|---|
| V1 | Wiederholen nach schnellem ⌘Z | Fehler weg, Vertrauen in ⌘Z | S (fertig) | 00-kern.js | gering |
| V3 | `LW.block` mit Merkzettel | Auswahl und Statuszeile bei langen Dokumenten flüssig; zählt 2 `.bloecke`-Zugriffe weniger (370 → 368) | S (fertig) | 00-kern.js | gering |
| V4 | Broschüre (und Doppelseiten) melden Verlust von Links, Lesezeichen, Formularfeldern | ehrlicher Export | S (fertig) | 40-export-pdf.js | gering |
| V2 | Rückgängig mit Block-Deltas | 262 MB → wenige MB bei 150 Seiten (Ziel, vermutet) | M | 00-kern.js | mittel |
| V5 | Fluss ohne Vollmessung nach geteiltem Absatz | Tippen bei 60+ Seiten unter 100 ms | M | 10d-fluss.js | mittel |

### 4.3 Code für V1, V3, V4 (einsetzbar, geprüft)
- Datei: `vorschlaege-V1-V3-V4.diff` (251 Zeilen). Er enthält `src/js/00-kern.js`, `src/js/40-export-pdf.js` und zwei neue Tests: `material-bau/werkzeug/test-verlauf-block.js` (13 Prüfungen) und `test-pdf-verlust.js` (7 Prüfungen).
- `git apply --check` auf `ma-analyse-a` geht (gemessen).
- **V1** (00-kern.js): `schritt(richtung)` holt `verlauf.rueck/vor` erst nach `syncAusDom`. Alle drei Aufrufer sind angepasst (rueckgaengig, wiederholen, verlaufSpringe).
- **V3** (00-kern.js): Merkzettel `blockOrt`, Prüfung je Treffer (`blockOrtGilt`: gleiches Dokument, Seite an Stelle si, Rahmen an Stelle ri, Block an index), sonst einmal neu lesen. Gelesen wird über `LW.rahmenBloecke` (NX-03).
- **V4** (40-export-pdf.js): `PDF.verlustBeimEinbetten(quelle, L)` erkennt Link-Anmerkungen (Subtype Link, Widgets zählen nicht), Outlines und AcroForm. `PDF.verlustSatz(liste, wo)` bildet den Satz. Die Broschüre meldet jetzt, und die Doppelseiten nennen zusätzlich Formularfelder.

Prüfung (alles gemessen, Scratch-Kopie):
| Prüfung | ohne Patch | mit Patch |
|---|---|---|
| test-verlauf-block.js | 3 Fehler (Wiederholen, 2 Schritte, 1000 × `LW.block` = 2370 ms) | 13 bestanden |
| test-pdf-verlust.js | Funktionen fehlen | 7 bestanden |
| `alle-tests.sh` (mit Bau) | | GRÜN: 44 Reihen, 0 Fehler; NX-03: 368 statt 370 |
| Browser V1 (`anhang/p5-patch.js`): «Eins zwei», ⌘Z sofort, ⇧⌘Z | «Eins», «Nichts zu wiederholen.» | «Eins zwei» |
| Browser V4 (`anhang/p6-broschuere.js`): Überschrift 1, Als Broschüre speichern | «Die Broschüre ist gespeichert», kein Bericht | Bericht: «Lesezeichen sind im PDF als Broschüre nicht enthalten. Wer sie braucht, speichert mit «Als PDF speichern» (einzelne Seiten).» |
| Konsole | leer | leer |

Wird das übernommen: Grundwert mit `BLOECKE_GRUNDWERT_SCHREIBEN=1 sh pruefen.sh` auf 368 senken.

## Nutzerwünsche an Word, PowerPoint und InDesign (Schwerpunkt Layout, Fluss, Export, Austausch)
- Die vollständige Liste mit Links steht in `anhang/R-nutzerwuensche.md` (27 Einträge).
- **Belegstand:** Selbst geöffnet ist nur Nr. 1. Die Microsoft-Q&A-Seite von 2016 bestätigt in der Antwort: «Linking Text Boxes isn't supported in the program.» Sie hat über 30 und über 20 «hilfreich»-Stimmen und ist ungelöst (gemessen über den Web-Abruf).
- Die Seiten von Adobe und der Tech Community sind hier gesperrt. Die übrigen Angaben stammen aus Suchtreffern (vermutet). Stimmenzahlen fehlen meist.

| Nr | Programm | Wunsch | Jahr | Passt? | Aufwand |
|---|---|---|---|---|---|
| 1 | PowerPoint | Verkettete Textfelder | 2016 (gelesen) | Ja: gibt es schon (13d-ketten.js); ob auch in Präsentationen: vermutet, nicht geprüft | – |
| 3/4/25 | Word | Bilder verrutschen nicht, gleiches Layout überall | 2019 bis 2026 | Ja: freie Rahmen mit fester Lage gibt es; Anker optional (13i-anker.js) | – |
| 5/27 | Word | Gleicher Umbruch auf allen Rechnern | unbekannt | Ja: Schriften eingebettet, Layout im Browser; Century Gothic fehlt (Ersatzschrift) | – |
| 6 | Word | Klickbare Verzeichnis-Links im PDF | 2021 | Ja: Links und Lesezeichen sind da (A3 gemessen) | – |
| 7/8 | Word, PowerPoint | Barrierefreies PDF mit Tags | 2017 bis 2025 | Ja, aber gross: [GIBT ES NICHT] hier | L |
| 9/10 | Word | Einfügen ohne Formatvorlagen-Konflikt | 2026 | Ja: Zuordnungsdialog beim Einfügen aus anderem Dokument | M |
| 11 | PowerPoint | Master-Vererbung ohne Layout-Zerfall | unbekannt | Ja: Musterseiten (67-master.js) | – |
| 12/13 | InDesign | Word-Import mit sauberer Stilzuordnung, Fussnoten im Fluss | 2022 bis 2024 | Ja: Word-Import trägt Vorlagen (X-01); Fussnoten prüfen | M |
| 16 | InDesign | Umfluss um verankerte Objekte auch vor dem Anker | seit ca. 2010 | Ja, klein: Anker und Umfluss gibt es; Probe nötig | S |
| 19 | InDesign | Ganzes Dokument nach Word exportieren | 2017 bis 2024 | Ja: Word-Export gibt es | – |
| 21/22 | InDesign | PowerPoint und PDF zurück ins Bearbeitbare | 2022 bis 2025 | PowerPoint ja (46-import-pptx.js); PDF-Werkstatt bearbeitet PDFs (43-*), kein Rückweg ins Dokument | L |
| 23 | InDesign | Text fliesst beim Import selbst über neue Seiten | 2025 | Ja: Fluss mit automatischen Seiten gibt es | – |

Austausch mit Opus B: dessen Liste (Oberfläche, 25 Einträge) überschneidet sich nicht mit dieser.

## Vorschlagsliste
| Nr | Vorschlag | Wirkung | Aufwand | Dateien | Risiko |
|---|---|---|---|---|---|
| V1 | Wiederholen nach schnellem ⌘Z (Code fertig) | hoch | S | 00-kern.js, Test neu | gering |
| V2 | Rückgängig mit Block-Deltas | hoch bei langen Dokumenten | M | 00-kern.js | mittel |
| V3 | `LW.block` mit Merkzettel (Code fertig) | mittel | S | 00-kern.js, Test neu | gering |
| V4 | Verlust-Meldung Broschüre/Doppelseiten (Code fertig) | mittel | S | 40-export-pdf.js, Test neu | gering |
| V5 | Fluss: keine Vollmessung nach geteiltem Absatz | hoch ab 60 Seiten | M | 10d-fluss.js | mittel |
| V6 | Seitenzuordnung `story.verteilung`; Suche und Statuszeile zeigen richtige Seite | hoch | M | 10d-fluss.js, 06b-story.js, 54b-navigation-suchen.js | mittel |
| V7 | Ablage: Teile nach Blöcken, Auto-Fassungen nach Grösse, sichtbarer Fehler | mittel | M | 04-ablage.js | mittel |
| V8 | Zweites Fenster sofort erkennen, Fassung vor «Meinen Stand behalten» | mittel | S–M | 04-ablage.js, 16-rahmen.js | gering |
| V9 | Dokumentformat A3/A2 hoch/quer (Unterbau für Opus B V12 «Plakat») | hoch für Plakate | M | 06-modell.js, 66-folien.js, 07b-abschnitte.js | mittel |
| V10 | Lesbare Zeilenlänge als Vorgabe neuer Dokumente (z. B. Satzspiegel oder Schrift so, dass 55–65 Zeichen) | mittel | S | 06-modell.js (Ränder), Vorlagen | Gestaltungsentscheid |
| V11 | «Kontext für Claude» mit prüfbaren Änderungen | mittel | M | 90-hilfe-adapter.js, 92-hilfe.js | gering |
| V12 | Word-Rückweg: freie Bilder und SVG behalten, kein leerer Absatz vorne | mittel | M | 44-import-word.js, 45-export-word.js | mittel |
| V13 | Riesige Absätze beim Einfügen teilen | klein | S–M | 10-editor.js | gering |
| V14 | Tagged PDF (Struktur für Vorleseprogramme) | hoch für Barrierefreiheit | L | 40-export-pdf.js | hoch |
| V15 | IDML-Export als Spike (eine Story, ein Spread, Absatzformate) | klein bis mittel | M (Spike) | neu | mittel, nur mit InDesign prüfbar |
| V16 | Kleinigkeiten: STAND.md:500 berichtigen, `umfluss.zeigen` in ⌘K, doppelte Titel (H2) zusammenführen | klein | S | STAND.md, 13e-umfluss.js, 16b-schnellzugriff.js | gering |

## Fragen an David
1. **V1, V3, V4 übernehmen?** Der Code ist fertig und geprüft. *Empfehlung:* ja, als Stufe 1.
2. **Plakat (V9 mit Opus B V12):** Soll ein Dokument A3/A2 hoch und quer können, oder reicht die Präsentation mit eigenem Format? *Empfehlung:* Dokumentformat A3/A2, weil Plakate Textfluss, Raster und Druck als Dokument brauchen.
3. **Mischdokumente:** Sollen Lernpfad-Seiten und Fliesstext in einem Dokument stehen dürfen (A1 B11, `seite.art`)? *Empfehlung:* vorerst nein. Erst V2, V5, V6, dann neu entscheiden.
4. **Zeilenlänge (V10):** Neue Dokumente mit kürzeren Zeilen (z. B. Schrift 12 pt oder breitere Ränder)? Das ändert das Aussehen neuer Dokumente, alte bleiben. *Empfehlung:* ja, nur für «Ohne Vorlage»; die Vorlagen bleiben, wie sie sind (deine Originale).
5. **Tagged PDF (V14):** Ist barrierefreies PDF für dich Pflicht (Schule, Behörde)? *Empfehlung:* erst nach Stufe 3, Aufwand gross.
6. **IDML (V15):** Brauchst du den Weg nach InDesign wirklich, oder reicht PDF und Word? *Empfehlung:* zuerst nicht; wenn ja, nur als Spike mit Prüfung in echtem InDesign.
7. **Recherche:** Sollen die Foren von Microsoft und Adobe für diese Umgebung freigegeben werden, damit die Wünsche mit Stimmen belegt werden? *Empfehlung:* nur wenn die Liste für Entscheide gebraucht wird (gleiche Frage wie bei Opus B).
