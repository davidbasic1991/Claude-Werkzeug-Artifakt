# Teil X: Austausch und Erhalt (Welle X, X-01 bis X-06)

Stand 28.11.2026. Nur gelesen, nichts gebaut, kein Browser. P = `/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung` (main, Arbeitskopie). Dateinamen ohne Pfad meinen `P/src/js/`.
Zeichen: [gelesen Datei:Zeile] selbst im Code gesehen. [gemessen] selbst per grep, ls, python3 -I gezählt. [vermutet] Schluss ohne Beleg. [nicht geprüft] ausdrücklich nicht getestet.

## 0. Annahmen und Leseschlüssel

Annahmen zum Modell der Welle K (so vorgegeben, die Feldnamen sind Platzhalter, K-01 legt sie fest):
- `doc.stories = { <storyId>: { id, bloecke: [Absatz/Lauf, Tabelle, Bild, Feld, Verzeichnis, Kasten, lp …] } }`; Rahmen trägt `storyId` und seine Stelle in der Kette; Rahmen ohne Kette = Story mit genau einem Rahmen.
- Stile mit `basedOn`, `next`, Zeichenvorlagen (K-05); Gruppen als Knoten mit eigenem Koordinatenraum (K-11); Ebenen (K-08); mehrere Master (K-09); Abschnitte mit Seiteneinrichtung und Kopf/Fuss-Vererbung (K-13).
- Heute gilt: `rahmen.bloecke` ist die einzige Textquelle, ein Absatz ist `{ id, typ:'absatz', vorlage, html, liste, ausrichtung }` [gelesen 06-modell.js:~195, LW.neuerBlock]. Gruppe heisst `rahmen.gruppe = 'g_…'`, flach, Seitenkoordinaten [gelesen 13-objekte.js:84, 146].

Wichtigste Messzahl für alle Welle-X-Schritte: `.bloecke` kommt 316-mal in 54 Dateien von `src/js` vor [gemessen: grep -o '\.bloecke' src/js/*.js]. Jede dieser Stellen wird von K-01 berührt, die Austauschmodule (44, 45, 42, 46, 48, 48-lp, 49-lp-frei, 59-lp-export, 68b, 69, 34, 40) liegen alle darunter.

---

## 1. Ist-Stand je Import und Export (gelesen)

### 1.1 Word-Import (`44-import-word.js`, 701 Zeilen)
- Weg: Datei prüfen (`pruefeKopf` 15), ZIP öffnen (`untersuche` 36, JSZip), Inhalt mit mammoth zu HTML (`umwandeln` 206, styleMap `STILE` 183), HTML zu Blöcken (`blockBauen` 344, `teile` 224), Bilder in `LW.medien` (`bilderEinsetzen` 440), Seiten verteilen durch Messen (`verteilen` 476), speichern und öffnen (`W.ausBytes` 595, ab 645).
- Hinein: Absätze, Überschrift 1 bis 6 (nur drei Stufen u1, u2, u3), Titel, Listen mit Ebenen, Tabellen, Bilder, Fuss- und Endnoten, Inhaltsverzeichnis als Verzeichnis-Block, Bildbeschriftungen, interne Links auf Überschriften, harte Seitenumbrüche (`br[type='page'] => hr.lw-umbruch`, 183 f.), Kopf- und Fusszeile als Text in links/Mitte/rechts (`kfAusXml` 76, `kopfFussLesen` 141).
- Geht heute verloren (Bericht `berichtBauen` 542 bis 588): alle Formatvorlagen ausser den im styleMap genannten (unbekannte werden «Standard», Meldung `uebersetzeMeldungen` 518), Schrift, Grösse, Farbe, Ausrichtung, Tabellenrahmen, Ränder («Immer verloren gehen», Zeile 585), Textfelder (nur gezählt, `info.textfelder` 46 und Meldung 569), Formen, Formeln, Diagramme, Spalten, Kommentare, Änderungsverfolgung, Formularfelder, Bilder in Tabellen, `keepNext`, `keepLines`, `widowControl`, `pageBreakBefore` aus den Formatvorlagen, `basedOn`/`next` der Vorlagen.
- Besonderheit für das Modell: Der Import verteilt Seiten selbst durch Messen (`verteilen` 476 bis 516, schreibt `s.rahmen[0].bloecke = bl` in 622 und 631). Das ist heute der einzige «Textfluss» des Werkzeugs und fällt mit K-03 weg.
- Testdatei vorhanden: `/Users/davidbasic/Desktop/BFS/B Unterricht SJ 2026-27/vG MmB 1A/vG LS 1.05/vG LS 1.05 Fachliche Zusammenfassung MmB.docx`, 51 120 Byte [gemessen]: 201 Formatvorlagen, 189 `basedOn`, 24 `next`, 17 `keepNext`, 4 `txbxContent`, 2 `w:drawing`, 8 Tabellen, 2 harte Seitenumbrüche, 2 `pageBreakBefore`, 3 Kopf-, 3 Fusszeilen, 0 `linkedTxbx` [gemessen, python3 -I auf document.xml und styles.xml].

### 1.2 Word-Export (`45-export-word.js`, 1231 Zeilen)
- Bibliothek: docx 9.16.0 als `lib/docx.iife.js` (1 061 739 Byte), lädt erst beim Export (`ladeBibliothek` 936) [gelesen 45:14, gemessen `ls -l neu/lib`]. Enthält `wps:txbx`, `wpg:grpSp`, `ShapeGroupRun`, `keepNext`, `keepLines`, `widowControl`, `pageBreakBefore`, `basedOn`, `characterStyles`, `ImportedXmlComponent`; enthält **kein** `linkedTxbx` und kein `LinkedTextBox` [gemessen: grep -c = 0].
- Hinaus: Absätze mit Läufen (`absatz` 432, `laeufe` 138), echte Word-Formatvorlagen aus `doc.vorlagen` (`baueStile` 360, alle `basedOn:'Normal'`, `next:'Normal'` ausser Überschriften, Zeile 363 und 372), Listen mit eigener Nummerierung (`listenZuordnung` 403), Tabellen (443), Bilder (506), Kasten (657), Felder (597), Verzeichnis als Word-Feld (547), Fussnoten, Textmarken, Querverweise, Kommentare, Dokumentschutz, Kopf-/Fusszeile (`kopfFuss` 1004), Silbentrennung, Hintergrund.
- Freie Rahmen: freie Textrahmen werden verankerte Textfelder (`textfeld` 864, `D.WpsShapeRun` mit `children`), Objekte verankerte Bilder (`objektBild` 834, `floating` 798, `zIndex = 1000 + Index` in 910). Anker hängt am ersten Absatz der Seite (1100 bis 1107).
- Seitenmodell: Jede Seite ist ein fester Behälter, jede Folgeseite beginnt mit `pageBreakBefore: i > 0` (1100 bis 1107). Präsentationen: jede Folie ein Abschnitt, Objekte als Bild in Lesereihenfolge (884 bis 898). Es gibt genau einen Abschnitt für Dokumente (1109 bis 1115).
- Geht heute verloren: Gruppen (kein `gruppe` in 45, gemessen grep), verkettete Rahmen (gibt es noch nicht), Ebenen, Master-Unterschiede, Zeichenvorlagen, `keepNext`/`keepLines`/Witwen als Regel (der Export kennt `keepNext` nur über Überschriften der Vorlagen [vermutet, genau nicht gelesen]), Übergänge, Animationen, Sprachaufnahmen (Meldung 1091), Links an Objekten ausser http/mailto (`objektLink` 791). Schrift ist immer Arial, ausser die Vorlage nennt eine andere (`schrift` 19).

### 1.3 PowerPoint-Export (`42-export-pptx.js`, 1693 Zeilen)
- Bibliothek: PptxGenJS 3.12.0 (Kopfzeile von `lib/pptxgen.bundle.js` [gemessen]), danach Nachbearbeitung der erzeugten Datei mit JSZip: `masterNachziehen` 1115, `layoutsNachziehen` 1192, `markenNachziehen` 1269, `folieNachziehen` 1472, `notizenNachziehen` 1505, `spracheNachziehen` 1519, Übergänge `uebergangXml` 1324, Animationen `timingXml` 1359.
- Jede Form bekommt über `markiert` (681) einen Namen `LWOBJ_<n>`; `objNamen[n].rahmen` gibt die Rahmen-Id (673 bis 680). `folieNachziehen` nummeriert die `p:cNvPr id` neu (1476) und ordnet je Rahmen die Form-Ids zu (1483 bis 1495). Damit gibt es schon heute den Haken, an dem Gruppen später eingefügt werden können.
- Text: `textOpt` setzt `fit:'none'`, `autoFit:false` überall [gelesen 42:654, 358, 503 ff.]. Es gibt keinen AutoFit-Export.
- Gruppen: Weder `gruppe` noch `grpSp` in der Datei [gemessen grep]. PptxGenJS 3.12.0 schreibt nur die leere Wurzelgruppe (Bericht 10, gen-xml.ts Z. 101 bis 103 für 4.0.1 [gelesen im Teilbericht, nicht selbst]).
- Geht heute verloren: Gruppen (flach exportiert, jeder Rahmen einzeln), AutoFit, Ebenen, Kommentare (Meldung 1593), Unterschied mehrere Master, verkettete Rahmen (PowerPoint kennt keine).

### 1.4 PowerPoint-Import (`46-import-pptx.js`, 423 Zeilen)
- pptxtojson (`lib/pptxtojson.umd.js`) liest die Folien, eigenes XML-Lesen für Platzhalter, Alternativtexte, Animationen (`folienInfo` 67).
- Gruppen werden aufgelöst: `sammle` (173 bis 184) addiert Offset der Gruppe zu den Kindern, Hinweistext «Gruppierte Elemente wurden aufgelöst (die Lage der Teile kann leicht abweichen)» (220). Drehung geht verloren (231). Master, Layouts, Hintergründe, Animationen, Übergänge: «Die Folien verwenden die Formatvorlagen des Lernwerkzeugs» (303).
- Schreibt `LW.neuerRahmen(x, y, w, h, bl)` pro Element, eine Story je Rahmen reicht.

### 1.5 HTML-Dossier-Import in Bausteine (`48-import-html.js`, 766 Zeilen)
- `H.lies` und `H.ausText` (Kopf 1 bis 6): DOMParser, Abschnitte (`section`), Blöcke, Bilder, Verweise mit Platzhaltern (`PLATZ`), danach Seiten verteilen durch Messen (602 bis 640, `ueberlauf` 610) wie im Word-Import. Schreibt `s.rahmen[0].bloecke` (479, 581, 640).
- Verlust: Stile und Aufbau des Dossiers (nur b i u s sub sup br a span[data-lw-ref] kommen durch, Kopf Zeile 6).

### 1.6 Lernpfad-Import (`48-lp-import.js` 1668 Zeilen, `48-lp-import-arten.js` 745 Zeilen, `59-lernpfad.js`)
- Zwei andere Modelle als normale Dokumente:
  1. **Studio-Modell** (`doc.lernpfad.studio`): Seiten mit `bausteine` und eigenem Text `{ absaetze:[{ laeufe:[{ text, marken }] }] }` [gelesen 59-lp-export.js:5, 48-lp-import.js:1645 `format:'bsdoc'`]. Es kennt also schon Absatz und Lauf.
  2. **Werkzeug-Hülle**: `L.ausStudio` (59-lernpfad.js:89) baut je Studio-Seite eine Seite mit **einem** Rahmen `rolle:'haupt'`, 210 x 297 mm, Ränder 0, Blöcke `typ:'lp'` (`seiteAusStudio` 74 bis 87). `L.zuStudio` (69) muss die Rundreise «ohne Verlust» schaffen.
- Folge für das neue Modell: Diese Seiten sind **feste Behälter ohne Fluss**. K-03 (Textfluss über Seiten) darf sie nie umbrechen. Heute melden sie Überlauf nur (M-05).

### 1.7 «Original 1:1» (`35-htmldossier.js`) und «Frei gestalten» (`49-lp-frei.js`)
- `htmldossier`: Dokument `{ v: LW.MODELL_V, art:'htmldossier', html, seiten: [], seitenZahl }` (35:71). Hat weder Rahmen noch Blöcke. Betroffen nur durch die Versionszahl.
- `lpFrei`: misst das gerenderte HTML Element für Element und legt je Element einen freien Rahmen an (Kopf 1 bis 18), Dokument `art:'dokument'`, A4, ohne Hauptrahmen. Eine Story je Rahmen genügt, keine Kette.

### 1.8 Lernpfad-Exporte (`59-lp-export.js` 499 Zeilen, `59-lp-pdf.js` 228 Zeilen)
- `X.flach(doc)` (337 bis 356): kopiert das Dokument, wandelt jeden `lp`-Block in gewöhnliche Blöcke, löscht `d.lernpfad`, setzt `d.lpFlach`. Eingehängt am Anfang von `LW.docxExport.erzeuge` und `LW.pptx.erzeuge` (42:1589). Liest und schreibt `r.bloecke` (346).
- `59-lp-pdf.js`: PDF-Treue über DOM-Messung, Unterlage als Bild, Text echter Text; keine Modellfelder ausser dem DOM.

### 1.9 PDF (`40-export-pdf.js`, 1874 Zeilen)
- Misst das DOM (`messeSeite`), keine Modellform nötig. Liest aber `r.bloecke` an mindestens fünf Stellen: 240 (Blockkarte), 443 und 454 (Kästen suchen), 467 bis 497 (Kasten über die Seitengrenze teilen, schreibt `r.bloecke.splice`, legt `LW.neueSeite` an), 1225 (gedrehter Rahmen ohne Messung). Gruppen und Ebenen sind nicht berücksichtigt (gemessen: kein `gruppe`).

### 1.10 Vorlagen, Designs, Seitenvorlagen
- `68b-vorlagenpakete.js` (549 Zeilen) liest `LW.vorlagenpakete.daten`, 12 Pakete [gemessen: 12 «stamm»-Einträge in 68c, 156 416 Byte, erzeugt von `material-bau/werkzeug/vorlagen_bauen.py` (Kopf 68c)]. `VP.aufDoc` (106) setzt `doc.vorlagen`, `doc.stil`, `doc.master = { hintergrund, elemente }` (151), Layout-Elemente (118). Rahmen aus Paketen entstehen in `rahmenAusPaket` (61 bis 88) mit `o.bloecke` = Absatzblöcke mit `html`.
- `06-modell.js`: `LW.layout` (22), `LW.layoutAnwenden` (111), `LW.layoutVorlagenNachfuehren` (80), `LW.neueSeite` (217), `LW.neuerRahmen` (270). Alle schreiben `bloecke`.
- `68-designs.js`: ändert nur `doc.vorlagen[id].farbe`, `doc.farben`, `doc.designFarben` (plan 36 bis 46, anwendenFarben 60 bis 70). Keine Rahmen.
- `67-master.js`: Dialog für `doc.master`, «Vereinfachte Form: kein eigener Master je Layout, keine eigene Master-Ansicht» (Kopf).
- `69-seitenvorlagen.js` und `69-seitenvorlagen-daten.js`: 16 Vorlagen als Daten; `baueBlock` (34) und `SV.baue` (58) hängen Blöcke an `haupt.bloecke` (71) und legen freie Rahmen unten an (68).

### 1.11 Ablage und Speicherformat (`04-ablage.js` 476 Zeilen, `03-ablage-datei.js` 230 Zeilen, `06-modell.js`)
- Versionsfeld gibt es: `LW.MODELL_V = 2` (06-modell.js:5, ebenso in `original/index.html` [gemessen: «MODELL_V = 2»]). `doc.v` steht im Dokument; der Kopf `d-<id>` schreibt `v: doc.v` (04-ablage.js:261) plus `gen`, `teile`, `tg`.
- `LW.migriere(doc)` (06-modell.js:304): läuft bei jedem Laden (`A.laden` 233, `A.fassungLaden` 329, `pruefeProjekt` 34-fassungen.js:210). Ist `doc.v` grösser als `MODELL_V`: `doc.nurLesen = true`, nichts wird geändert (307 [gelesen]). Ältere Fassungen des Werkzeugs lesen ein v3-Dokument also nur und speichern es nicht (04-ablage.js:243 weist `nurLesen` beim Speichern ab). Das ist schon der Schutz gegen Überschreiben durch alte Programmfassungen.
- Speichern: Teile an Seitengrenzen (`einheiten` 129, `teileNachSeiten` 144, Grenze 150 000 Zeichen), Teile mit gleichem Fingerabdruck werden nicht neu geschrieben (`fingerabdruck`, `A.stat` 117). `einheiten` zerlegt **nur** `doc.seiten`; alles andere (auch ein künftiges `doc.stories`) landet im «Rest»-Teil, der `geaendert` enthält und darum bei jedem Speichern neu geschrieben wird [gelesen 04-ablage.js:143 f.].
- Fassungen: volle Kopien `f-<id>-<fid>` in `fl-<id>`, höchstens 20 automatische (`MAX_AUTO_FASSUNGEN` 6, Aufräumen 311 bis 319); manuell festgehaltene bleiben.
- Medien: getrennt, `LW.medienIds(doc)` (06-modell.js:244) liest `r.bloecke[].medienId`; benutzt in `08-medien.js:107`, `16-rahmen.js:387`, `34-fassungen.js:255`, `37-serie.js:411`, `41-bibliothek-plus.js:103`, `93-vergleich.js:876`. Wird die Funktion nicht nachgeführt, fehlen Bilder in Projektdatei, Kopien und Exporten (die Ablage löscht Medien erst, wenn das Dokument gelöscht wird, `medienFreigeben` 408 bis 428 [gelesen]).
- Projektdatei: `.lernwerk.json` mit `format:'lernwerkzeug', v:2, doc, medien` (34-fassungen.js:32); Lesen akzeptiert `v` bis 2 (192) und prüft `r.bloecke` (197 bis 205). Verschlüsselte Datei umhüllt dieselbe Datei (`v:1`-Hülle, 84).
- Dokumentarten in der Ablage heute: `dokument`, `praesentation`, `htmldossier`; Lernpfad-Dokument = `dokument` mit `doc.lernpfad`; «Frei» = `dokument` ohne Hauptrahmen. Weitere Felder auf Dokumentebene, die eine Migration unverändert mitnehmen muss: `master`, `layouts`, `stil`, `farben`, `design`, `designFarben`, `vorlagenpaket`, `fussnoten`, `kommentare`, `serie`, `schutz`, `kopfzeile`, `fusszeile`, `foliennummer`, `silbentrennung`, `sprache`, `klasse`, `lernsituation`, `lernpfad` [gemessen: grep `doc\.<feld>` über src/js, Häufigkeit 52 bis 1].
- Ids als Anker: Kommentare, Querverweise, Animationen und Foliensprünge zeigen auf Block-, Rahmen- und Seiten-Ids (`LW.animationenNachfuehren` 06-modell.js:~252, `kommentare[].anker.rahmenId` 45-export-word.js:281). Die Migration darf **keine Id ändern**.

---

## 2. Bauschritte

Regel für alle: Prüffall zuerst, dann Umsetzung, dann Prüfung im Browser, dann Bau (`sh pruefen.sh`), dann Commit. Grössen und Modelle wie im BRIEF. Testserver je Subagent mit eigenem Port (CLAUDE.md «Subagenten»).

Reihenfolge der Welle X: **X-06a vor allem anderen** (kann jetzt beginnen, hängt nicht von K ab). Danach X-06b mit K-01, der Rest nach den K-Schritten, die er braucht (Abschnitt 4).

### X-06 Erhalt bestehender Dokumente (Speicherformat-Version, Migration, Sicherung, Rückweg)

Grundentscheide (zur Freigabe, Abschnitt 3 E1 bis E4):
- Version: `LW.MODELL_V` steigt mit jedem K-Schritt, der die Struktur ändert (K-01 auf 3, K-11 Gruppen, K-09 Master, K-13 Abschnitte je ein weiterer Schritt oder gebündelt). Eine **Migrationstabelle** `LW.MIGRATIONEN = { 3: fn, 4: fn, … }` und `LW.migriere` lädt der Reihe nach von `doc.v + 1` bis `MODELL_V`. Jeder K-Schritt trägt seine Funktion selbst bei, X-06 liefert das Gerüst und die Prüfung.
- Migration läuft **beim Öffnen im Speicher**, nicht auf der Platte. Ein Dokument, das niemand öffnet, bleibt Byte für Byte v2. Auf der Platte ändert sich erst etwas beim ersten Speichern, und davor entsteht die Sicherung.
- Voreinstellung der Migration: **jeder Rahmen wird eine eigene Story ohne Kette**, Seitenaufbau, Rahmenmasse, Stapelfolge und Absatzumbrüche bleiben genau wie vorher. Verketten und Fliessen ist ein späterer, freiwilliger Schritt des Benutzers (Vorschlag NX-01, Abschnitt 3).

#### X-06a Gerüst, Version, Sicherung, goldene Dokumente, Trockenlauf (hängt nicht von K ab)
- Quelle: Auftrag NOTIZ-Hybrid-Editor Etappe 3 e «Erhalt der Dokumente»; STAND.md:337 «B2 neues Format nicht rückwärts lesbar»; Risiko 316 `.bloecke`-Stellen (Abschnitt 0).
- Dateien: Ändern `06-modell.js:5` (MODELL_V), `06-modell.js:304` (`LW.migriere` auf Schleife über `LW.MIGRATIONEN` umstellen, bestehende v1/v2-Zweige 310 bis 322 unverändert als Stufen 1 und 2 lassen), `04-ablage.js:227 bis 239` (A.laden: Rohtext merken), `04-ablage.js:241 bis 282` (A.speichern: Sicherung davor), `04-ablage.js:306 bis 330` (Fassungen: Feld `sicherung`, `v`). Neu `06b-migration.js` (+ Eintrag `src/REIHENFOLGE.json` hinter `js/06-modell.js`), Neu `material-bau/werkzeug/test-migration.js` (Node), Neu Ordner `material-bau/test/goldene/` mit den Testdokumenten.
- Hängt ab von: nichts. Konflikt-Dateien mit: K-01 (06-modell.js), K-05/K-08/K-09/K-11/K-13 (dürfen die Migrationstabelle nur **ergänzen**, nicht umbauen), K-06 (00-kern.js nicht berührt).
- Schnittstellen: liefert `LW.MIGRATIONEN` (Tabelle), `LW.migriereSchritt(nach, fn)`, `LW.ablage.sicherungen(id)` (Liste der Sicherungsfassungen), `LW.ablage.sicherungAlsDatei(id, fid)` (Text einer v2-Projektdatei, siehe X-06e), `LW.migrationPruefen()` (Trockenlauf, Befehl `ablage.migration-pruefen`). Nutzt `A.laden`, `A.fassungSpeichern`, `schreibeTeile`, `LW.medien.alleVon`.
- Schritte:
  - [ ] Prüffall zuerst (heute, vor jeder K-Änderung): «Goldene Dokumente» anlegen und mit sha256 festhalten. Je Dokument als `.lernwerk.json` v2 über den Befehl `projekt.speichern` (34-fassungen.js:30) plus eine Kennzahlendatei `<name>.kennzahlen.json` (Seiten, Rahmen, Blöcke je Typ, Länge des Texts je Absatz, Liste aller Block-/Rahmen-/Seiten-Ids, Medien-Ids, Kommentar-Anker, Fussnotenziffern, Animationsziele, `zuStudio`-Hash bei Lernpfad). Zu erzeugen:
    1. **LS 1.05 Bearbeitbar**: Import von `.../vG LS 1.05/lernpfad/lernpfad-ls105-dossier.html` (5 182 637 Byte, 115 Seiten [gemessen inventar.md:7]) über `LW.lernpfad.uebernimm` (59-lernpfad.js:12 Kopf).
    2. **LS 1.05 Original 1:1** (`htmldossier`, 35-htmldossier.js:71) und **LS 1.05 Frei** (`LW.lpFrei.uebernimm`, 49-lp-frei.js:2).
    3. **«Probe Folien»**: Davids Präsentation in der Ablage. Das Dokument liegt nicht im Projektordner und der Name steht nur im Auftrag (nirgends sonst gefunden: grep «Probe Folien» in STAND.md, AENDERUNGEN.md, aenderungen/, pruefung/ ohne Treffer [gemessen]). David exportiert es aus seiner Ablage als Projektdatei; ohne das bleibt der Prüffall offen. Ersatz: eine Testpräsentation mit allen 7 Layouts (`LW.LAYOUTS` 06-modell.js:16 bis 36), Gruppen, Animationen, Übergängen, Master-Elementen, Notizen, Aufnahme.
    4. **60-Seiten-Dokument** mit 3 zu vollen Seiten (5, 40, 58) [gelesen aenderungen/bremse-fehlerliste.md:39]. Die Erzeugung ist im Repo nicht gefunden [nicht gefunden]; neu per Skript bauen (60 Seiten Satzspiegel mit Überschriften, Tabellen, Bild, Fussnoten, Verzeichnis; Seiten 5, 40, 58 mit überhohem Block).
    5. **Alles-Dokument**: alle 16 Seitenvorlagen (69-seitenvorlagen-daten.js) hintereinander, je ein Block jedes Typs (`absatz`, `tabelle`, `bild`, `feld`, `verzeichnis`, `kasten`, `lp`), Fussnoten, Kommentare mit Antworten, Schutz, Serie, Kopf-/Fusszeile, Foliennummer.
    6. **Word-Testdatei**: die LS-1.05-DOCX (Abschnitt 1.1) als Quelle für X-01c.
  - [ ] Prüffall zuerst: Dass es heute fehlt, beweist ein Node-Test: v3-Dokument mit `v: 3` wird von heutigem `LW.migriere` mit `nurLesen = true` zurückgegeben (06-modell.js:307). Erwartung heute: bestanden, das ist der Schutz.
  - [ ] Umsetzung 1, Tabelle: In `06b-migration.js` `LW.MIGRATIONEN = {}`; `LW.migriere` nach den bestehenden Stufen: `for (var v = doc.v + 1; v <= LW.MODELL_V; v++) { if (LW.MIGRATIONEN[v]) LW.MIGRATIONEN[v](doc); doc.v = v; }`. Jede Stufe fügt `doc.migration = (doc.migration || []).concat({ von: v - 1, nach: v, zeit: LW.jetzt() })` an (Spurenfeld, damit man später sieht, was passiert ist). Idempotent (zweimal ausführen ändert nichts).
  - [ ] Umsetzung 2, Sicherung: In `A.laden` (04-ablage.js:231 bis 235) vor `LW.migriere` den Rohtext `ts.join('')` und `doc.v` prüfen; ist `v < LW.MODELL_V`, `rohAlt[id] = { text, v, gen: kopf.gen }` (nur im Speicher). In `A.speichern` (241) vor dem ersten `schreibeAuswahl`: wenn `rohAlt[id]`, Sicherung als Fassung schreiben: `schreibeTeile('f-' + id + '-' + fid, text)` und Eintrag `{ fid, zeit, name: 'Vor Umstellung auf Modell ' + LW.MODELL_V, auto: false, sicherung: true, v: alt.v, teile, seiten }` in `fl-<id>`. Schlägt das fehl, wird **nichts** gespeichert (Fehlertext «Die Sicherung vor der Umstellung war nicht möglich. Es wurde nichts verändert.»). Danach `delete rohAlt[id]` (nur ein Mal je geladenem Zustand; bei neuem `A.laden` desselben v2-Dokuments entsteht keine zweite, wenn schon eine Sicherung mit gleichem `gen` existiert: `sicherung.gen` im Eintrag mitschreiben und prüfen).
  - [ ] Umsetzung 3, Schutz der Sicherung: `A.fassungLoeschen` (332) verlangt für `sicherung:true` eine zusätzliche Rückfrage; Aufräumen der automatischen Fassungen (311 bis 319) fasst `sicherung:true` nie an (zählt nur `auto`). In der Fassungsliste (34-fassungen.js:~300 bis 380) wird die Sicherung mit Namen angezeigt; «Wiederherstellen» geht (das Dokument wird in v3 migriert wieder geöffnet).
  - [ ] Umsetzung 4, Speicherteilung: `einheiten(doc)` (04-ablage.js:129) um `doc.stories` erweitern: nach den Seiten je Story (oder Gruppen von Stories bis `LIM`) als eigene Einheit, damit `geaendert` im Rest-Teil nicht den ganzen Text mitschreibt. Messen mit `LW.ablage.stat.letzte` (04-ablage.js:117, 258) am 60-Seiten-Dokument: Tippen in einem Absatz soll `geschrieben ≤ 2` ergeben (Teil der Story plus Rest). Dies ist K-01 und X-06 gemeinsam; die Änderung an `einheiten` gehört hierher.
  - [ ] Umsetzung 5, Trockenlauf: Befehl `ablage.migration-pruefen` (im Befehlsfeld, nicht im Band): für jeden Eintrag von `A.liste({ alle: true })` (04-ablage.js:207, schliesst Papierkorb ein) `A.laden`, danach alle Invarianten aus X-06b prüfen, **nichts speichern**; Ausgabe als Tabelle (Titel, Art, v vorher, Ergebnis, erste Abweichung) im Bericht-Dialog (`ui.bericht`). Optional dasselbe für Fassungen (`A.fassungen(id)` 301).
  - [ ] Prüfung im Browser (Testserver mit Kopie der Ablage von David): (1) Trockenlauf über alle Dokumente, erwartet «alle bestanden, 0 geschrieben» und `A.stat.geschrieben` unverändert; (2) ein Dokument öffnen, ein Zeichen tippen, speichern: in `fl-<id>` erscheint genau eine Sicherung «Vor Umstellung …»; (3) Seite neu laden, erneut ändern und speichern: keine zweite Sicherung; (4) Sicherung wiederherstellen: Dokument öffnet, Text gleich dem Goldenen.
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-06a: Modellversion als Migrationstabelle, Sicherung vor Umstellung, Trockenlauf».
- Rückweg: Dateien `06b-migration.js` und Befehl entfernen, `LW.migriere` auf den alten Stand (nur Stufen 1 und 2). Gespeicherte Sicherungsfassungen bleiben harmlos (normale Fassungen).
- Grösse: L; Modell: Opus für Umsetzung 2 und 4 (Datenverlust-Risiko), Sonnet für Fixtures und Trockenlauf.
- Offen/Entscheid nötig: E1 bis E4 (Abschnitt 3); Davids «Probe Folien» muss er selbst exportieren; Speichergrenze der Konto-Datenbank: eine Sicherung verdoppelt den Platz je Dokument, die Grenze der Konto-Datenbank ist nicht bekannt [nicht geprüft], bekannt ist nur das Limit je Eintrag (256 KiB, 04-ablage.js:5). Vor dem Bau `Summe teile aus A.liste` messen.

#### X-06b Migration v2 nach v3 (Funktion und Invarianten)
- Quelle: K-01 «+ Migration».
- Dateien: Neu/Ändern `06b-migration.js` (Stufe 3), `06-modell.js` (`LW.neuerRahmen` 270, `LW.neueSeite` 217, `LW.layoutAnwenden` 111, `LW.medienIds` 244) wird von K-01 geändert, hier nur die Migration und ihre Prüfung.
- Hängt ab von: K-01 (festgelegte Feldnamen), X-06a. Konflikt-Dateien mit: K-01, K-05, K-08, K-09, K-11, K-13.
- Schnittstellen: nutzt `doc.seiten[].rahmen[].bloecke`, `LW.neueId`; liefert `LW.MIGRATIONEN[3](doc)`, Prüfer `LW.migrationInvarianten(vorher, nachher)` (Node und Browser).
- Schritte:
  - [ ] Prüffall zuerst: `test-migration.js` mit allen goldenen Dokumenten: lädt das v2-JSON, ruft `LW.migriere`, vergleicht. Erwartung vor dem Bau: schlägt bei «Rahmen hat Story» fehl.
  - [ ] Umsetzung: Stufe 3. Je Seite je Rahmen: `story = { id: LW.neueId('st'), bloecke: rahmen.bloecke }`; `doc.stories[story.id] = story`; `rahmen.storyId = story.id`; `delete rahmen.bloecke` (ob K-01 Zugriffsfunktion `LW.rahmenBloecke(rahmen)` für die Übergangszeit behält, entscheidet K-01). Absatz-Blöcke: `html` bleibt Quelle der Wahrheit bis K-01 die Läufe einführt; falls K-01 sofort Läufe will: `html` zu Läufen über denselben Säuberer (`LW.saeubern`), Rundreise `lauf→html` muss `LW.saeubern(html)` gleich sein (Invariante I3). Block-Ids bleiben.
  - [ ] Umsetzung: Gruppe `rahmen.gruppe` bleibt in Stufe 3 unverändert (K-11 macht aus ihr in einer eigenen Stufe einen Gruppenknoten mit Einheitstransformation `chOff = off`, `chExt = ext`, Kinder behalten Seitenkoordinaten, weil beim Gruppieren heute schon alles in Seitenkoordinaten liegt, 13-objekte.js:84).
  - [ ] Umsetzung: Art-Kennzeichnung: `seite.fest = true` für Lernpfad-Seiten (`seite.lp` vorhanden, 59-lernpfad.js:76) und für alle Seiten von `doc.lernpfad`- und «Frei»-Dokumenten; für normale Dokumente und Präsentationen ebenfalls `fest = true` (jede Seite bleibt Behälter, Voreinstellung E1). `htmldossier`: nur `v` anheben, `seiten: []` bleibt.
  - [ ] Umsetzung: Formatvorlagen: je `doc.vorlagen[id]` `basedOn: null`, `next: (id === 'standard' ? 'standard' : (aktuelle Wirkung))`. Heute exportiert Word `next: 'Normal'` (45-export-word.js:363) und setzt bei Überschriften `ids.standard`; als «Folgevorlage» für Überschriften `standard`, für alle anderen die Vorlage selbst, wie bei Word. Alle Felder (Schrift, Grösse, Farbe, Zeilenhöhe, Abstand …) bleiben **voll ausgefüllt**, nichts wird auf Erben umgestellt: Aussehen bleibt gleich (Invariante I6).
  - [ ] Invarianten (Prüfer für jedes goldene Dokument und im Trockenlauf): I1 Seiten-, Rahmen-, Block-Ids als Menge gleich; I2 Anzahl Blöcke je `typ` gleich; I3 Text je Absatz gleich (nach `LW.saeubern`); I4 Rahmengeometrie `x,y,b,h,drehung`, `rolle`, `platzhalter`, `link` gleich; I5 alle Dokumentfelder ausser `seiten`, `stories`, `v`, `migration` tief gleich; I6 gerenderte Textlänge und Seitenzahl gleich (nur Browser: `LW.editor.rendereSeite` je Seite, Höhe des Rahmens, `scrollHeight` gleich); I7 `LW.medienIds` gleich; I8 Lernpfad: `LW.lernpfad.zuStudio(doc)` kanonisch (`sortiert` 59-lernpfad.js:20) gleich vor und nach; I9 zweimal migrieren gleich einmal; I10 Dokument mit `v > MODELL_V` bleibt `nurLesen`.
  - [ ] Prüfung im Browser: «Probe Folien», LS 1.05 (alle drei Wege), 60-Seiten-Dokument, Alles-Dokument öffnen: Seitenbilder (Miniaturen) vor und nach dem Umbau pixelgleich vergleichen (Bildschirmfoto je Seite, `render_page`-ähnlich); Tippen, Rückgängig, Speichern, Neu laden: Zustand gleich.
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-06b: Migration auf Story-Modell, Invarianten».
- Rückweg: Stufe 3 aus der Tabelle nehmen und `MODELL_V` zurück; Dokumente, die schon als v3 gespeichert sind, werden von diesem Stand nur noch gelesen (nurLesen), also vorher X-06e (Rückgabe als v2-Datei) anbieten.
- Grösse: L; Modell: Opus.
- Offen/Entscheid nötig: E1 (nur eigene Story je Rahmen oder Hauptrahmen verketten), Feldnamen von K-01.

#### X-06c Alle Leser und Schreiber des Dokuments nachführen (Projektdatei, Fassungen, Serie, Vergleich, Medien, Bibliothek)
- Quelle: Abschnitt 1.11. Ohne diesen Schritt gehen Bilder in Projektdateien verloren oder Projektdateien aus dem neuen Programm lassen sich nicht öffnen.
- Dateien: Ändern `34-fassungen.js:32` (`v: 2` auf `LW.MODELL_V`), `34-fassungen.js:192` (`o.v > 2` auf `> LW.MODELL_V`, aber Dateien mit `v` kleiner nehmen und migrieren), `34-fassungen.js:197 bis 218` (Prüfung `r.bloecke` und Säubern der Absätze auf Stories umstellen), `06-modell.js:244` (`LW.medienIds` über Stories), `37-serie.js:~210 bis 225, 411`, `93-vergleich.js:594, 871 bis 876`, `41-bibliothek-plus.js:103`, `16-rahmen.js:387`, `08-medien.js:107`.
- Hängt ab von: K-01, X-06b. Konflikt-Dateien mit: K-01 (alle genannten), K-06 (00-kern.js nicht).
- Schritte:
  - [ ] Prüffall zuerst: Projektdatei v2 des Alles-Dokuments im neuen Programm öffnen; erwartet heute (vor Umbau) ok. Dann nach K-01 absichtlich: Projektdatei speichern, wieder laden, Bilder zählen: erwartet gleich viele Bilder (heute würde `medienIds` ohne Anpassung 0 liefern).
  - [ ] Umsetzung: Projektdatei schreibt `v: LW.MODELL_V`; Lesen: Datei `v` grösser als das Programm = «neuere Fassung», sonst `LW.migriere` und danach `doc.nurLesen` prüfen (wie 211). Verschlüsselte Hülle unverändert.
  - [ ] Umsetzung: «Projektdatei als Version 2 speichern» als Rückweg (X-06e).
  - [ ] Umsetzung: `LW.medienIds` und `LW.medien.alleVon` über `doc.stories` und `doc.master`/`doc.stil.folie.layouts[].elemente` (bisher nur `doc.master.elemente`, 06-modell.js:~252; Layout-Elemente fehlen heute schon [gelesen, vermutet als Lücke: Bilder in Layout-Elementen von Paketen würden beim Kopieren nicht mitgenommen]).
  - [ ] Prüfung im Browser: Projektdatei des 60-Seiten-Dokuments speichern, in neuem Browserprofil laden: gleiche Seitenzahl, gleiche Bilder (Medien-Ids), Hinweis «Seite zu voll» auf 5, 40, 58 wie vorher [gelesen bremse-fehlerliste.md:39].
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-06c: Projektdatei, Medien und Kopien auf Story-Modell».
- Rückweg: Dateien auf den vorigen Stand; Projektdateien v3 bleiben von altem Programm als «neuere Fassung» abgelehnt (34:192), also bewusst nicht lesbar, nicht beschädigend.
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: keiner.

#### X-06d Lernpfad, «Original 1:1», «Frei» und Seitenvorlagen in der Migration
- Quelle: Abschnitt 1.6 bis 1.8. Diese Dokumentarten dürfen weder fliessen noch umbrechen.
- Dateien: Ändern `59-lernpfad.js:74 bis 87` (seiteAusStudio: Story je Seite, `fest:true`), `59-lp-export.js:337 bis 356` (flach), `59-lp-einfuegen.js` (14 `.bloecke`-Stellen), `59-lp-suchen.js`, `80-pruefregeln-lp.js`, `49-lp-frei.js` (4), `35-htmldossier.js` (nur `v`).
- Hängt ab von: K-01, K-03 (Flag `fest` muss vom Fluss respektiert werden), X-06b. Konflikt-Dateien mit: X-04, K-01.
- Schritte:
  - [ ] Prüffall zuerst: LS 1.05 über alle drei Wege importieren und die Kennzahlen speichern (X-06a). Prüffall für «Fluss darf nicht eingreifen»: Lernpfad-Seite mit überhohem Block (M-05) vor und nach K-03 gleich (Streifen/Warnung, kein neuer Seitenanfang).
  - [ ] Umsetzung: `seiteAusStudio`: Rahmen mit `storyId`, `fest:true`; Block-Typ `lp` bleibt Block der Story.
  - [ ] Umsetzung: `X.flach` arbeitet über Stories und liefert wieder eine Kopie ohne `lernpfad`.
  - [ ] Prüfung: I8 (Rundreise Studio gleich), PDF-Seitenzahl 115 und Text gleich (Werkzeug `werkzeuge/pdf-seiten.swift` ist da [gemessen ls]), Word- und PowerPoint-Export laufen (Dateien öffnen).
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-06d: Lernpfad-Dokumente im Story-Modell, ohne Fluss».
- Rückweg: Dateien zurück; Dokumente kehren über die Sicherung zurück (X-06e).
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: Ob `fest` ein Feld der Seite (Vorschlag) oder des Dokuments ist, entscheidet K-03.

#### X-06e Rückweg für den Benutzer und für Entwickler
- Quelle: Auftrag «Rückweg» je Bauschritt.
- Dateien: Neu `LW.ablage.sicherungAlsDatei` in `04-ablage.js` (nach 330), Befehl `ablage.sicherung-datei` und Eintrag im Fassungsdialog `34-fassungen.js:~380`, Neu `werkzeuge/migration-zurueck.js` (Node, optional).
- Hängt ab von: X-06a. Konflikt-Dateien mit: keine ausser 04-ablage.js und 34-fassungen.js.
- Schritte:
  - [ ] Prüffall zuerst: Sicherung eines v2-Dokuments als `.lernwerk.json` speichern und im **alten Build** (`original/index.html`, MODELL_V = 2 [gemessen]) öffnen: erwartet fehlerfrei. Gleiche Datei im neuen Build: öffnet und migriert.
  - [ ] Umsetzung: `sicherungAlsDatei(id, fid)` liest den Rohtext aus `f-<id>-<fid>` (`leseTeile` 94), parst, nimmt `doc.v` unverändert, holt die Medien mit der **alten** Medienliste (`LW.medienIdsAlt(doc)`, Kopie der Funktion von 06-modell.js:244, nur im Rückweg benutzt), baut `{ format:'lernwerkzeug', v: doc.v, doc, medien }` und lädt es herunter (`LW.herunterladen`).
  - [ ] Umsetzung (optional, Entscheid E3): `migration-zurueck.js` v3 nach v2 für Dokumente ohne Ketten, Zeichenvorlagen-Nutzung, Gruppenverschachtelung und Ebenen ausser «Ebene 1»; sonst Abbruch mit Liste der verlorenen Eigenschaften.
  - [ ] Prüfung im Browser: Dokument ändern (v3), Sicherung als Datei, in `original/index.html` (Testserver) öffnen.
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-06e: Rückweg: Sicherung als Projektdatei Version 2».
- Rückweg: Befehl entfernen.
- Grösse: M (optional L mit Downmigration); Modell: Sonnet.
- Offen/Entscheid nötig: E3.

#### X-06f Freigabe-Probe auf Davids Ablage
- Dateien: keine.
- Schritte:
  - [ ] David startet im neuen Artifact (eigene Datenbank! «Neues Artifact = neue Datenbank», Memory lernwerkzeug-artifact-arbeitskopie) **nicht** auf seinen echten Dokumenten. Vor einer Übernahme ins alte Artifact (slug 32e8d8a8, nur auf Davids ausdrückliches Ja, CLAUDE.md «Projekt»): Projektdateien aller Dokumente exportieren (Sicherung ausserhalb des Programms), im Testserver einspielen (`werkzeuge/einspielen.html` [gelesen: Datei vorhanden]), Trockenlauf, erst dann Umstellung.
  - [ ] Meldung nach dem Öffnen eines umgestellten Dokuments: einmalig «Dieses Dokument wurde auf das neue Format umgestellt. Die alte Fassung liegt in den Fassungen.» (kein Dialog).
- Rückweg: alte Artifact-Fassung und Projektdateien.
- Grösse: S; Modell: Sonnet.
- Offen/Entscheid nötig: Zeitpunkt der Übernahme entscheidet David.

---

### X-01 Word-Export und Word-Import: Story, linkedTxbx, Umbruchregeln, Vorlagen-Vererbung

#### X-01a Word-Export: Story, Umbruchregeln, Vorlagen-Vererbung, Gruppen als Gruppe
- Quelle: GRUNDLAGEN Abschnitt 3 (Story, keepNext, Reihenfolge der Stilauflösung, XOR-Falle); Recherche 2C; Teilbericht 10 (docx).
- Dateien: Ändern `45-export-word.js:351 bis 378` (`vorlagenIds`, `baueStile`: `basedOn`, `next`, Zeichenvorlagen als `characterStyles` Zeile 1135), `45:301 bis 335` (`vorlageEigenschaften`, `neueFelder`: `keepNext`, `keepLines`, `widowControl`, `pageBreakBefore`), `45:138 bis 190` (`laeufe`: `TextRun.style` für Zeichenvorlage, direkte Abweichung), `45:432 bis 442` (`absatz`), `45:740 bis 783` (`rahmenInhalt`: Absätze aus Story, nicht aus `rahmen.bloecke`), `45:884 bis 934` (`seiteInhalt`: Hauptkette, Ebenen, Reihenfolge), `45:1092 bis 1130` (Abschnitte), `45:864` (`textfeld`).
- Hängt ab von: K-01 (Story), K-05 (Vorlagen), K-04 (Umbruchregeln), K-13 (Abschnitte, nur für den Teil Abschnitte), K-08 (Ebenen, Teil Ebenen), K-11 (Gruppen). Konflikt-Dateien mit: X-04 (59-lp-export `flach` liefert die Eingabe), K-01, K-04, K-05.
- Schnittstellen: nutzt `LW.story(rahmen)`, `LW.vorlage(doc, id)` mit `basedOn`/`next`, aufgelöste Absatzregeln; liefert Word-Datei wie bisher; `LW.docxExport.meldungen`.
- Schritte:
  - [ ] Prüffall zuerst (heute): Alles-Dokument nach Word exportieren, per `unzip -p … word/styles.xml` zählen: `w:basedOn val="Normal"` bei allen eigenen Stilen [gemessen vorzuweisen]; `w:keepNext` nur bei Überschriften; kein `w:keepLines`, kein `w:pageBreakBefore` ausser dem Seitenwechsel-Absatz. Datei im Word öffnen (David hat Word 16.115.2 auf dem Mac [gelesen GRUNDLAGEN Frage 8]): Formatvorlagenbereich zeigt alle Stile «basiert auf Normal».
  - [ ] Umsetzung 1, Story statt Seiten: Hauptkette = ein durchlaufender Absatzstrom im Textkörper. **Nur** wenn die Seiten der Hauptkette `fest:false` sind (K-03, eine Kette über mehrere Seiten); sonst das heutige Verhalten (jede Seite ein Behälter, `pageBreakBefore: i > 0`, 45:1100 bis 1107) bleibt, damit migrierte Dokumente wie früher aussehen. Skizze: in `bauen` (45:1075) statt `proSeite.forEach` ein Zweig `if (kette.fliesst) kinder = alleAbsaetzeDerStory(...)`.
  - [ ] Umsetzung 2, Umbruchregeln: in `neueFelder` bzw. `absatz`: `if (v.keepNext) p.keepNext = true; if (v.keepLines) p.keepLines = true; if (v.widowControl === false) p.widowControl = false; if (v.pageBreakBefore) p.pageBreakBefore = true;` (Optionsnamen in docx 9.16.0 vorhanden [gemessen]). Regel: `pageBreakBefore` übersteuert `keepNext` (Recherche 2B). Direkte Regel am Absatz überschreibt die der Vorlage.
  - [ ] Umsetzung 3, Vererbung: `baueStile`: `basedOn: v.basedOn ? ids[v.basedOn] : undefined` (statt `'Normal'`), `next: v.next ? ids[v.next] : …`; nur die **Abweichung** zum Elternstil in `run`/`paragraph` schreiben (sonst ist die Vererbung in Word nutzlos). Reihenfolge der Stile: Eltern vor Kindern (docx schreibt in Listenreihenfolge, `styles.ts` Z. 34 bis 53 laut Teilbericht 10). Zeichenvorlagen: `characterStyles: […]`, Läufe tragen `style: 'LWZ<id>'`.
  - [ ] Umsetzung 4, XOR und direkte Formatierung: Word-Regel: direkt gewinnt, sonst XOR über Absatz- und Zeichenstil (ECMA, nachgeprüft laut GRUNDLAGEN §3). Der Export schreibt den **aufgelösten** Wert dort, wo er vom Stil-Ergebnis abweicht: Funktion `LW.stilAufloesen(doc, absatz, lauf)` (K-05) und `wordErgebnis(stile)`; Differenz als direktes `bold`/`italics` am Lauf. Prüffall: Überschrift (fett) + Zeichenvorlage «fett» ergibt in Word nicht fett; der Editor muss dasselbe zeigen oder der Export schreibt `bold: true` direkt.
  - [ ] Umsetzung 5, Gruppen: `D.ShapeGroupRun` (in docx 9.16.0 vorhanden [gemessen]) für Gruppen aus K-11; Kinder als Bild oder Textfeld wie heute, `chOff/chExt` aus dem Gruppenraum. Fällt `ShapeGroupRun` mit Textfeldern in Kindern aus, Rückfall: Kinder einzeln, Meldung «Gruppe in Word aufgelöst».
  - [ ] Umsetzung 6, Ebenen und Master: Reihenfolge `zIndex` aus Ebenenfolge plus Stapel (heute `1000 + i`, 45:910); unsichtbare und nicht druckbare Ebenen nicht schreiben, Meldung; Master-Elemente je Seite ihres Masters (heute `doc.master.elemente` für alle, 45:905 bis 908).
  - [ ] Umsetzung 7, Abschnitte (K-13): ein `sections`-Eintrag je Abschnitt (heute einer, 45:1109 bis 1115); Kopf-/Fusszeile eines Abschnitts, der erbt, weglassen (Word erbt vom Vorgänger, Grundlagen §3), Seitenformat je Abschnitt.
  - [ ] Prüfung im Browser/Datei: (a) Alles-Dokument, 60-Seiten-Dokument, LS 1.05 Bearbeitbar nach Word, Datei in Word öffnen: keine Reparaturmeldung; Formatvorlagenbereich zeigt «basiert auf» wie im Werkzeug; (b) Dokument mit `keepNext` auf Überschrift, die am Seitenende stünde: in Word steht sie auf der nächsten Seite; (c) `unzip -p` zählt `w:keepLines`, `w:pageBreakBefore`; (d) migriertes v2-Dokument exportiert so wie vorher (Seiten-Behälter): Byte-Vergleich von `word/document.xml` nach Entfernen der Zufalls-Ids unterscheidet sich nicht (Regressionsschutz).
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-01a: Word-Export mit Story, Umbruchregeln und Stilvererbung».
- Rückweg: Flag `LW.docxExport.alt = true` (ein Schalter) nimmt den alten Pfad (Seiten als Behälter, `basedOn: Normal`); im Notfall Datei zurücksetzen.
- Grösse: XL (in vier Commits: Story+Regeln, Vererbung+XOR, Gruppen, Ebenen+Abschnitte); Modell: Opus.
- Offen/Entscheid nötig: E5 (Fliess-Export nur bei `fest:false`), XOR-Abgleich mit K-05.

#### X-01b Word-Export mit verketteten Textfeldern (linkedTxbx)
- Quelle: Recherche 2C (Kernbefund `wps:txbx id`, `wps:linkedTxbx id seq`), Teilbericht 10 (dolanmiu `text-flow.ts` Z. 38 bis 56 [gelesen im Teilbericht]).
- Dateien: Ändern `45-export-word.js:864 bis 876` (`textfeld`), `45:1151 bis 1165` (nach `D.Packer.toBlob`: Nachbearbeitung mit JSZip), Neu in `45-export-word.js` eine Funktion `ketteNachziehen(blob, ketten)`; JSZip kommt aus `lib/jszip.min.js` (3.10.2 [gemessen]).
- Hängt ab von: K-02 (Ketten), K-03 (Zuteilung des Textes je Rahmen), X-01a. Konflikt-Dateien mit: X-01a (gleiche Datei).
- Schritte:
  - [ ] Prüffall zuerst: Test-Story mit 3 verketteten freien Rahmen (Flugblatt) nach Word exportieren. Heute (ohne K-02) nicht herstellbar; nach K-02: heutiges Ergebnis = ein Textfeld mit dem ganzen Text (Rest abgeschnitten, `noAutoFit`, 45:872). Das ist der Fehlerfall, den der Schritt behebt.
  - [ ] Umsetzung (Weg A, empfohlen): `docx` 9.16.0 hat `linkedTxbx` nicht [gemessen]. Darum Marken: Das erste Textfeld der Kette bekommt `altText.name = 'LWK<n>-0'` (die Rahmenmarke läuft schon so in PowerPoint, `objMarke`), die folgenden `'LWK<n>-<k>'`. Nach `D.Packer.toBlob`: JSZip öffnen, `word/document.xml` lesen, je Kette `n`: im ersten `wps:wsp` `<wps:txbx>` zu `<wps:txbx id="n">`, in jedem folgenden den Block `<wps:txbx>…</wps:txbx>` durch `<wps:linkedTxbx id="n" seq="k"/>` ersetzen (k ab 1; Position wie im Beispiel von Microsoft laut Recherche 2C). Der Text liegt **einmal** im ersten Feld (ganze Story-Absätze, nicht Stücke). Anker: jedes Folgefeld an einem Absatz **seiner** Seite (wie `anker` heute, 45:1100).
  - [ ] Umsetzung (Weg B, Rückfall): Fragmente. Jeder Rahmen bekommt als eigenes Textfeld nur **seinen** Textausschnitt (aus K-03 «von Zeichen, bis Zeichen» je Rahmen), ohne Verkettung. Funktioniert in jedem Leser, aber ein Text, der in Word länger ist (Arial statt Inter), wird abgeschnitten.
  - [ ] Umsetzung: Schalter im Exportdialog (nur sichtbar, wenn es verkettete Rahmen gibt): «Textfelder in Word verketten». Voreinstellung bis zur Prüfung im echten Word **aus** (Weg B), danach an.
  - [ ] Prüfung (nur im echten Programm möglich): Datei in Word (David, Mac) öffnen: Formform «Textfeld»: Reiter «Formformat» zeigt «Verknüpfung unterbrechen» statt «Verknüpfung erstellen»; Text läuft über. Ohne diese Prüfung gilt der Schritt als **ungeprüft** [nicht geprüft]. Zusatzprobe: Datei in Pages/LibreOffice/Google Docs: darf nicht abstürzen, Verhalten nur vermerken [nicht geprüft].
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-01b: Word-Export: verkettete Textfelder (linkedTxbx), Rückfall Fragmente».
- Rückweg: Schalter aus; Nachbearbeitung `ketteNachziehen` entfernen.
- Grösse: L; Modell: Opus.
- Offen/Entscheid nötig: E6 (linkedTxbx ja, hinter Schalter). Fraglich ohne Test: ob Word `linkedTxbx` ohne `mc:AlternateContent` und ohne VML-Fallback akzeptiert [nicht geprüft; Microsofts Beispiel und docx schreiben es ohne VML laut Teilbericht 10, Word-Verhalten nicht beobachtet].

#### X-01c Word-Import: Formatvorlagen, Umbruchregeln, ein Textstrom, Textfelder
- Quelle: Abschnitt 1.1; GRUNDLAGEN §3.
- Dateien: Ändern `44-import-word.js:183 bis 204` (`STILE` wird dynamisch aus `word/styles.xml`), `44:36 bis 66` (`untersuche` liest `word/styles.xml`), `44:476 bis 516` (`verteilen` fällt weg), `44:595 bis 656` (`W.ausBytes`: Story anlegen statt `s.rahmen[0].bloecke = bl`), `44:542 bis 588` (Bericht).
- Hängt ab von: K-01, K-03 (Fluss ersetzt `verteilen`), K-04, K-05. Konflikt-Dateien mit: K-01, X-04 (gleiches Muster in 48-import-html.js).
- Schritte:
  - [ ] Prüffall zuerst: die LS-1.05-DOCX importieren. Heute: Bericht nennt «Formatvorlagen von Word, die das Lernwerkzeug nicht kennt (als «Standard» übernommen)» und «Textfeld: nicht als freier Rahmen übernommen» (44:569), `doc.vorlagen` unverändert (14 Standardvorlagen); `keepNext` der 17 Stellen nirgends.
  - [ ] Umsetzung 1: `styles.xml` lesen (DOMParser): je `w:style type="paragraph"` Name, `basedOn`, `next`, `pPr` (`keepNext`, `keepLines`, `pageBreakBefore`, `widowControl`, `outlineLvl`, Abstand, Ausrichtung, Einzug), `rPr` (Grösse, fett, kursiv, Farbe, Schrift). In `doc.vorlagen[id]` eintragen (`fest:false`, `basedOn`, `next`). Die Schrift bleibt, wie bisher dokumentiert, den Vorlagen des Werkzeugs überlassen, wenn die Schrift nicht installiert ist (Bericht 585). Zuordnung Überschrift 1 bis 3 auf u1 bis u3 bleibt (Namen `Heading n`/`Überschrift n`).
  - [ ] Umsetzung 2: mammoth `styleMap` aus den gelesenen Stilen erzeugen: `p[style-name='<Name>'] => p.lw-v-<id>:fresh`; `blockBauen` liest die Klasse und setzt `block.vorlage`. Zeichenvorlagen (`w:style type="character"`) analog `r[style-name='…'] => span.lw-z-<id>`.
  - [ ] Umsetzung 3: Ein Textstrom: alle Blöcke in **eine** Story der Hauptkette, Seiten legt K-03 an. Harter Umbruch (`hr.lw-umbruch`, 44:183) wird `pageBreakBefore` am folgenden Absatz. `verteilen` und der Hinweis «Die Seiten wurden neu verteilt» (44:583) entfallen. Fussnoten, Verzeichnis, Bilder wie heute.
  - [ ] Umsetzung 4 (teilweise, Entscheid): Textfelder (`w:txbxContent` in `wp:anchor`, 4 in der Testdatei) als freie Rahmen mit eigener Story, Lage aus `wp:positionH/V` (`posOffset` EMU zu mm), nur bei `relativeFrom="page"` sicher; sonst Meldung. Kette `linkedTxbx` (nicht in der Testdatei vorhanden) wird zur Kette K-02. Bei Unklarheit bleibt es bei der heutigen Meldung.
  - [ ] Prüfung im Browser: LS-1.05-DOCX importieren: `doc.vorlagen` enthält die Word-Stile mit `basedOn` (erwartet 189 Beziehungen, soweit Absatzstile), `keepNext`-Absätze stehen nie am Seitenende, 2 harte Umbrüche = `pageBreakBefore`, Bericht ohne «Seiten neu verteilt».
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-01c: Word-Import mit Formatvorlagen, Umbruchregeln und einem Textstrom».
- Rückweg: Schalter `LW.wordImport.alt` für den alten Weg (Messverteilung) bis K-03 stabil ist.
- Grösse: L; Modell: Sonnet (Opus für Stilauflösung).
- Offen/Entscheid nötig: Umfang von Umsetzung 4; ob die ganzen 201 Word-Stile in `doc.vorlagen` landen oder nur die benutzten (Vorschlag: nur benutzte plus ihre `basedOn`-Kette, sonst überfüllt die Formatvorlagenliste).

---

### X-02 PowerPoint-Export: Gruppen und AutoFit (und Gruppen im Import)

#### X-02a Gruppen als echte `p:grpSp`
- Quelle: Recherche 3C (`p:grpSp`, `a:xfrm` mit `off`, `ext`, `chOff`, `chExt`, `rot`, `flipH`, `flipV`); Teilbericht 10 (PptxGenJS 4.0.1 und 3.12.0 ohne Gruppen).
- Dateien: Ändern `42-export-pptx.js:1472 bis 1503` (`folieNachziehen`), `42:673 bis 695` (`objMarke`: zusätzlich Gruppen-Id und Gruppenpfad), `42:870 bis 880` (`rahmenAufFolie`), `42:885 bis 907` (`baueFolie`).
- Hängt ab von: K-11 (Gruppenknoten), K-08 (Ebenenfolge), X-06b. Konflikt-Dateien mit: X-02b (gleiche Datei), K-11.
- Schritte:
  - [ ] Prüffall zuerst: Folie mit 3 gruppierten Rahmen exportieren, `unzip -p … ppt/slides/slide1.xml | grep -c '<p:grpSp>'` ergibt heute 0 (nur die Wurzelgruppe `p:grpSpPr` am Anfang des `spTree`) [vorzuweisen]; in PowerPoint (David) sind die drei Teile einzeln wählbar, nicht als Gruppe.
  - [ ] Umsetzung (Entscheid Abschnitt 3 E7, Weg A «nachbearbeiten»): `objNamen[n]` bekommt `gruppe: <Pfad aus Gruppen-Ids>` (aus dem Modell des Rahmens). In `folieNachziehen` nach der Neu-Nummerierung der `cNvPr id`: die Formen einer Gruppe (alle `<p:sp|p:pic|p:graphicFrame|p:cxnSp>` mit `LWOBJ_n`, deren `objNamen[n].gruppe` gleich ist) in `<p:grpSp><p:nvGrpSpPr><p:cNvPr id="…" name="Gruppe"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off/><a:ext/><a:chOff/><a:chExt/></a:xfrm></p:grpSpPr> … </p:grpSp>` einhüllen. Reihenfolge im `spTree` = Stapelfolge, die Gruppe steht an der Stelle ihres untersten Kinds.
  - [ ] Stufe 1 (nur Verschiebung): Gruppen ohne Drehung, Spiegelung und Skalierung: `off = chOff = linke obere Ecke der Umhüllenden`, `ext = chExt = Umhüllende` aus den gerechneten EMU der Kinder (`mmZuIn` 34, EMU = Zoll x 914400). Kinder behalten die absoluten Koordinaten von PptxGenJS (gleicher Raum). Verschachtelt: innere Gruppe zuerst einhüllen.
  - [ ] Stufe 2 (Drehung, Spiegelung, Skalierung, nur wenn K-11 sie anbietet): Kinder in den **lokalen** Raum rechnen (Werte aus dem Modell statt aus PptxGenJS: `<a:off>`, `<a:ext>` per Regex ersetzen), `rot`, `flipH`, `flipV` an `a:xfrm` der Gruppe. Reihenfolge nach Recherche 3A: spiegeln, dann drehen um die Mitte. Rückfall bei Zweifel: Kinder einzeln drehen und positionieren wie heute, Meldung «Gruppe mit Drehung in PowerPoint aufgelöst».
  - [ ] Umsetzung: Animationen und Notizen zeigen auf Form-Ids (`timingXml` 1359): die Ids der Kinder bleiben; Animation auf die Gruppe selbst bekommt die Id des `p:cNvPr` der Gruppe. Gruppenmitglied mit eigener Animation: bleibt am Kind (PowerPoint erlaubt das nicht innerhalb Gruppen für alle Effekte [vermutet]); sonst Meldung.
  - [ ] Prüfung (Datei und echtes Programm): (a) `grep -c '<p:grpSp>'` je Folie = Zahl der Gruppen; (b) `lib/pptxtojson.umd.js` liest die Datei zurück (`type:'group'` kommt vor [gelesen 46:176]) mit gleichen Kindzahlen: Rundreiseprobe im Browser (Export, dann `LW.pptxImport.ausBytes`); (c) in PowerPoint (David) Gruppe anklicken: ein Rahmen, Verschieben bewegt alle; (d) PowerPoint öffnet ohne Reparaturmeldung.
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-02a: PowerPoint-Export mit echten Gruppen (grpSp), Nachbearbeitung».
- Rückweg: Schalter `LW.pptx.ohneGruppen = true` überspringt das Einhüllen (heutiges Verhalten); Funktion `gruppenNachziehen` entfernen.
- Grösse: L (Stufe 1 M, Stufe 2 L); Modell: Opus.
- Offen/Entscheid nötig: E7 (Weg A oder eigener Export); Stufe 2 nur nach Prüfung von Stufe 1.

#### X-02b AutoFit (Text verkleinern, Form an Text)
- Quelle: K-12; Teilbericht 10 (PptxGenJS schreibt `normAutofit` ohne `fontScale`, `spAutoFit`).
- Dateien: Ändern `42-export-pptx.js:654` (`textOpt`: `fit` je Rahmen), `42:910 bis 976` (`textRahmen`), `42:1472` (`folieNachziehen`: `<a:normAutofit/>` ersetzen), `42:1586 ff.` (Meldungen).
- Hängt ab von: K-12 (Modellfeld `autoFit: 'aus'|'verkleinern'|'formAnText'` und berechneter Faktor), X-02a (gleiche Datei, nacheinander). Konflikt-Dateien mit: X-02a.
- Schritte:
  - [ ] Prüffall zuerst: Rahmen mit zu viel Text exportieren: heute `<a:bodyPr … >` ohne `normAutofit` (`fit:'none'`, 42:654) [`grep normAutofit slide1.xml` = 0, vorzuweisen]; in PowerPoint läuft der Text über den Rahmen hinaus.
  - [ ] Umsetzung: `'verkleinern'`: `fit:'shrink'` setzen, nach der Erzeugung `<a:normAutofit/>` der markierten Form durch `<a:normAutofit fontScale="<Faktor×100000>" lnSpcReduction="<…>"/>` ersetzen. Faktor und Zeilenabstand-Verkleinerung aus K-12 (was am Bildschirm gilt). Die Schriftgrössen in den Läufen bleiben die **ursprünglichen** (PowerPoint wendet `fontScale` an). `'formAnText'`: `fit:'resize'` (`<a:spAutoFit/>`), Höhe des Rahmens auf die gemessene Texthöhe setzen. `'aus'`: wie heute.
  - [ ] Umsetzung: Meldung «Die Verkleinerung (<n> %) rechnet PowerPoint beim Bearbeiten selbst neu; mit Arial statt Inter kann sie abweichen.» (Arial als Ersatzschrift: `SCHRIFT` 42:8).
  - [ ] Prüfung (Datei und Programm): `grep fontScale` zeigt den Wert; in PowerPoint (David) passt der Text ohne Klick auf den Rahmen sichtbar in die Form; beim Hineinklicken ändert sich die Darstellung höchstens leicht.
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-02b: PowerPoint-Export mit AutoFit (fontScale)».
- Rückweg: `fit:'none'` zurück (eine Zeile).
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: ob der Faktor aus dem Editor oder neu gerechnet wird (Vorschlag: aus dem Editor, ein Wert).

#### X-02c PowerPoint-Import: Gruppen behalten
- Quelle: Abschnitt 1.4 (Hinweis 46:220).
- Dateien: Ändern `46-import-pptx.js:173 bis 184` (`sammle`), `46:205 bis 295` (`bauen`), `46:223 bis 231`.
- Hängt ab von: K-11. Konflikt-Dateien mit: K-11.
- Schritte:
  - [ ] Prüffall zuerst: PPTX mit zwei Gruppen importieren: heute Hinweis «Gruppierte Elemente wurden aufgelöst» (46:220) und `sam.gruppen` > 0.
  - [ ] Umsetzung: `sammle` legt statt Auflösen einen Gruppenknoten an und trägt Kinder in den Gruppenraum ein; ob pptxtojson `chOff`/`chExt` liefert, ist **[nicht geprüft]**: Die Bibliothek wird sonst über die Folien-XML (`folienInfo` 67) ergänzt (Elemente `grpSpPr/xfrm`). Skalierte Gruppen (`chExt` ≠ `ext`) rechnet der Import in Seitenkoordinaten um (heutiges Verfahren) und meldet es.
  - [ ] Prüfung: Rundreise mit X-02a.
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-02c: PowerPoint-Import behält Gruppen».
- Rückweg: Schalter zurück auf Auflösen.
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: Drehung der Gruppen (heute geht Drehung verloren, 46:231): mit K-11 mitlösen oder weiter melden.

---

### X-03 IDML (Entscheid)

- Quelle: Recherche 4C und 4C-Nachtrag; Teilbericht 11; offene Frage 5.
- Dateien: keine (Entscheidungsvorlage). Die Entscheidungsbasis steht in Abschnitt 3 E8.
- Hängt ab von: K-02 (Ketten), K-05 (Absatz- und Zeichenformate), X-01 (erst Word). Konflikt-Dateien mit: keine.
- Schritte:
  - [ ] Entscheid von David einholen (Abschnitt 3, Empfehlung «später, nur als Export»).
  - [ ] Falls später doch gebaut (als eigener Schritt, nicht jetzt): Spike mit Mini-Dokument: 1 Seite, 1 Story, 2 verkettete Rahmen; Datei aus `designmap.xml`, `Spreads/Spread_x.xml`, `Stories/Story_x.xml`, `Resources/Styles.xml`; **Prüfung im echten InDesign** (David hat InDesign auf dem Mac: `Adobe_InDesign_2027.sdef.xml` liegt in `uebergabe/` [gemessen ls]; der MCP-Server «indesign» ist in dieser Sitzung nicht verbunden: «Connection closed»).
- Rückweg: entfällt.
- Grösse: S (Entscheid); XL für den Bau.
- Offen/Entscheid nötig: E8.

---

### X-04 HTML-Dossier- und Lernpfad-Import auf das neue Modell

Aufteilung: X-04a (`48-import-html.js`), X-04b (Lernpfad: `48-lp-import*.js`, `59-lernpfad.js`, `49-lp-frei.js`, `59-lp-export.js`). Die Dokumentart `htmldossier` (35-htmldossier.js) bleibt unberührt, nur `v`.

#### X-04a HTML-Dossier-Import (Bausteine)
- Dateien: Ändern `48-import-html.js:433 bis 500` (Seiten bauen), `48-import-html.js:575 bis 650` (Bilder, Verteilen), `48:449 bis 455`.
- Hängt ab von: K-01, K-03. Konflikt-Dateien mit: X-01c (gleiche Verteilung), K-01.
- Schritte:
  - [ ] Prüffall zuerst: `Lernbegleiter LS 1.05.html` (234 011 Byte [gemessen]) und `LS 1.05 — Fachliche Zusammenfassung.html` (63 121 Byte [gemessen]) als HTML-Dossier importieren, Kennzahlen speichern (Seiten, Blöcke je Typ, Textlänge, Verweisziele `zielVonId`).
  - [ ] Umsetzung: Blöcke aller Abschnitte in **eine** Story der Hauptkette (Abschnittswechsel = `pageBreakBefore` am ersten Absatz des Abschnitts, wenn der Abschnitt neue Seite verlangt); `ueberlauf`-Messung (610) und `verteilen` (602 bis 640) entfallen. Block-Ids bleiben (Verweise `PLATZ`, 48:17).
  - [ ] Prüfung im Browser: Verweise auf Seiten (`{seite}`) lösen richtig auf, Seitenzahl nach Fluss plausibel (Abweichung zur heutigen Zahl dokumentieren, kein Fehler).
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-04a: HTML-Dossier-Import in einen Textstrom».
- Rückweg: alter Pfad über Schalter bis K-03 steht.
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: keiner.

#### X-04b Lernpfad-Import, «Frei», Export
- Dateien: Ändern `59-lernpfad.js:74 bis 111` (`seiteAusStudio`, `ausStudio`), `49-lp-frei.js` (Rahmen erzeugen, 4 `.bloecke`), `59-lp-export.js:337 bis 356`, `59-lp-einfuegen.js` (14), `59-lp-suchen.js`, `48-lp-import.js:1645 (format 'bsdoc', version 2)` bleibt unverändert (Studio-Modell ist unabhängig vom Werkzeugmodell).
- Hängt ab von: K-01, X-06d. Konflikt-Dateien mit: X-06d (gleiche Dateien, **ein Subagent für beide**), X-01a (`flach`), K-01.
- Schritte:
  - [ ] Prüffall zuerst: `lernpfad-ls105-dossier.html` (5 182 637 Byte) über `LW.lernpfad.uebernimm` und `LW.lpFrei.uebernimm`: Kennzahlen speichern (115 Seiten, Anzahl `lp`-Blöcke je `art`, Anzahl Rahmen, `zuStudio`-Hash).
  - [ ] Umsetzung: siehe X-06d (Story je Seite, `fest:true`); `lpFrei`: Story je Rahmen, Name und Gruppe von Register, Fussleiste, Kopf (Kopf 49-lp-frei.js:17) bleiben als Rahmenmerkmale.
  - [ ] Prüfung im Browser: alle drei Wege: Seitenzahl 115, Text gleich, PDF-Export Seitenzahl 115, Word-Export und PowerPoint-Export laufen, M-07 («Neue Seite > Kapitel») bleibt wie in Welle M erreicht.
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-04b: Lernpfad-Import und Export im Story-Modell».
- Rückweg: Sicherung (X-06e) und Schalter.
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: keiner.

---

### X-05 Vorlagen und Vorlagenpakete auf das neue Modell

- Quelle: Abschnitt 1.10.
- Dateien: Ändern `68b-vorlagenpakete.js:61 bis 88` (`rahmenAusPaket`), `68b:106 bis 160` (`VP.aufDoc`), `68b:177 bis 206` (`layoutsAufDoc`), `06-modell.js:80 bis 136` (`layoutVorlagenNachfuehren`, `layoutAnwenden`), `06-modell.js:217 bis 229, 270` (`neueSeite`, `neuerRahmen`; Eigentümer K-01, hier nur abnehmen), `67-master.js`, `69-seitenvorlagen.js:34 bis 80`, `68-designs.js:36 bis 70`.
- Nicht ändern: `68c-vorlagenpakete-daten.js` und `69-seitenvorlagen-daten.js` (Daten, erzeugt von `material-bau/werkzeug/vorlagen_bauen.py`; Datenformat bleibt, Anpassung im Leser). Das Format der Daten ist ein Vertrag (Vertrag 3 laut Kopf 68c, `VORLAGEN-REGELN.md`).
- Hängt ab von: K-01, K-05, K-09 (für Master), K-11. Konflikt-Dateien mit: K-01 (06-modell.js), K-05, K-09 (67-master.js), K-13 (Ränder in `VP.aufDoc` 145 bis 150).
- Schritte:
  - [ ] Prüffall zuerst (heute, als Referenz): jedes der 12 Pakete (11 mit Herkunft [gemessen] plus eines ohne) auf das Alles-Dokument und auf «Probe Folien» anwenden; `VP.pruefe(p)` (40) liefert für alle `[]`; je Anwendung `LW.vorlagenCss` und Seitenbild festhalten. Alle 16 Seitenvorlagen als «Neue Seite» einfügen und Seitenbild festhalten.
  - [ ] Umsetzung 1, Pakete: `rahmenAusPaket` erzeugt für `o.bloecke` eine Story und setzt `o.storyId`; `layoutsAufDoc` und Master-Elemente sind Rahmen **mit** Story im jeweiligen Master (K-09). `doc.master` in Pakete bleibt als Datenform, wird beim Anwenden in `doc.master[0]` (ein Master) umgesetzt, dessen Rahmen eigene Stories haben.
  - [ ] Umsetzung 2, Formate: Paketformate setzen die Felder der Formatvorlage wie bisher (`KERNFELDER`, `NEUFELDER` 19 bis 20) und `basedOn: null`, damit das Aussehen genau dem Paket entspricht; neue Formate (`fest:false`, 126) bekommen `basedOn: null`, `next: <Vorlage>`. Zeichenvorlagen kommen in Paketen noch nicht vor (kein Datenfeld) [gelesen 68c Kopf]; Erweiterung des Datenformats ist ein Vorschlag NX-02 (nicht jetzt).
  - [ ] Umsetzung 3, Seitenvorlagen: `baueBlock` (69:34) liefert Blöcke; `SV.baue` hängt sie an die Story des Hauptrahmens der **neuen** Seite (`fest:true`, eigene Story). Unterschied zu Fluss-Dokumenten: «Neue Seite aus Vorlage» in einem Fluss-Dokument legt einen eigenen Abschnitt an (K-13), damit die Vorlage nicht in den Fluss gerät (Entscheid E9).
  - [ ] Umsetzung 4, Layouts: `LW.layoutAnwenden` und `layoutVorlagenNachfuehren` behalten ihr Verhalten (Platzhalter bleiben Rahmen mit je einer eigenen Story, ohne Kette); `umVorlage` und `leer` arbeiten über die Story.
  - [ ] Umsetzung 5, Designs: `plan` (68-designs.js:36) färbt weiter nur Absatzformate (`doc.vorlagen`); ob Zeichenvorlagen mitgefärbt werden, ist eine Folge von K-05 (Zeichenvorlagen haben meist keine Farbe).
  - [ ] Prüfung im Browser: gleiche Reihenfolge wie im Prüffall: Seitenbilder gleich (Pixelvergleich pro Seite) für alle 12 Pakete auf Alles-Dokument und «Probe Folien», alle 16 Seitenvorlagen, Rückgängig nach «Paket anwenden» stellt alles her (ein Schritt: `LW.aendern('Vorlage «…»')` 68b:246).
  - [ ] Bau `sh pruefen.sh`, Commit-Text: «X-05: Vorlagenpakete, Layouts und Seitenvorlagen im Story-Modell».
- Rückweg: Dateien zurück; Daten unverändert, daher kein Datenrückbau.
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: E9 (Seitenvorlage im Fluss-Dokument).

---

## 3. Entscheide mit Empfehlung

**E1 Voreinstellung der Migration.** Optionen: A jeder Rahmen eigene Story, keine Ketten (Layout bleibt bit-gleich); B die Hauptrahmen aufeinanderfolgender Seiten zu einer Kette verbinden (Dokument beginnt zu fliessen, Seitenumbrüche verschieben sich). Empfehlung **A**. Begründung: B ändert Seitenzahlen und Umbrüche bestehender Dokumente (60-Seiten-Dokument hat 3 zu volle Seiten, die so auch umbrechen würden; Lernpfad darf nie fliessen). Zusatz: als freiwilliger Befehl «Hauptrahmen zu einem Textstrom verbinden» (Vorschlag **NX-01**, nach K-03), mit Vorschau «Seiten vorher 60, nachher 57» und Rückgängig.
**E2 Sicherung vor Migration.** Empfehlung: automatisch, still, als geschützte Fassung beim ersten Speichern (X-06a), keine Rückfrage; eine einmalige Meldung nach dem Speichern. Alternativ Rückfrage mit Dateisicherung; Nachteil: stört bei jedem Dokument.
**E3 Rückweg v3 nach v2 als Programm.** Empfehlung: nicht bauen, sondern Sicherung als v2-Datei (X-06e). Eine Rückübersetzung ist nur für Dokumente ohne Ketten möglich und doppelter Pflegeaufwand.
**E4 Anzahl Versionssprünge.** Empfehlung: pro strukturändernden K-Schritt eine Stufe (3 Story, weitere Gruppen, Master, Abschnitte), Sicherung nur einmal je Dokument (bei der ältesten Version). Entwicklungsstände speichern nie auf Davids Ablage (eigene Testserver-Ports, CLAUDE.md).
**E5 Word-Export bei Fluss.** Empfehlung: nur Hauptketten mit `fest:false` als durchlaufenden Text exportieren; alles andere wie heute.
**E6 Word-Export mit linkedTxbx.** Empfehlung: **ja, hinter einem Schalter, Voreinstellung aus**, bis David die Datei in seinem Word geöffnet und die Verknüpfung gesehen hat; Rückfall Fragmente. Gründe: das Format ist durch ECMA und Microsofts Beispiel belegt [gelesen Recherche 2C], die eingebaute docx-Bibliothek kann es nicht [gemessen], die Nachbearbeitung per JSZip ist klein (eine Funktion), das echte Verhalten in Word ist **[nicht geprüft]**. VML-Fallback (`mso-next-textbox`) nicht bauen: ältere Word-Versionen vor 2010 sind keine Zielgruppe [vermutet].
**E7 PPTX-Gruppen: PptxGenJS nachbearbeiten oder eigener Export.** Empfehlung: **nachbearbeiten (Weg A)**. Gründe: (1) Die Nachbearbeitung über JSZip und die Marken `LWOBJ_n` besteht schon (`folieNachziehen` 1472, `masterNachziehen` 1115, `timingXml` 1359), Gruppen sind eine weitere Regex-Stufe auf derselben Struktur [gelesen]. (2) PptxGenJS 4.0.1 hat auch keine Gruppen [Teilbericht 10], ein Update bringt nichts, 3.12.0 bleibt. (3) Ein eigener Export hiesse 1693 Zeilen neu schreiben mit Folienmaster, Layouts, Notizen, Animationen, Sprache, Tabellen. Risiko von A: Regex auf XML; abgesichert durch Rückleseprobe (pptxtojson) und PowerPoint-Öffnen. Grenze: Gruppen mit Drehung/Skalierung erst in Stufe 2. Entscheid für eigenen Export wäre nur sinnvoll, wenn Stufe 2 scheitert.
**E8 IDML.** Empfehlung: **später, und dann nur Export, nie Import**; **jetzt nicht**. Gründe: (1) Adobes Spezifikation ist nicht erhältlich; Aufbau nur aus Beispieldateien und fremdem Importer (Teilbericht 11: «Spezifikation von Adobe nicht erhältlich», Ketten nur durch Scribus-Code gestützt, keine echte Kettendatei gefunden) [gelesen]. (2) Die Zielgruppe nutzt Word und PowerPoint; InDesign-Wege bestehen schon über PDF und den Skill «html-zu-indesign» (nicht Gegenstand). (3) Aufwand XL mit Prüfung nur in echtem InDesign (David); der MCP «indesign» ist derzeit nicht verbunden. (4) Zuerst K-02/K-03/X-01b: dort entsteht dasselbe Kettenwissen. Bedingung für «später»: K-02, K-05, X-01b abgenommen, Spike an einer 2-Rahmen-Kette im echten InDesign. Ein Import wird ausdrücklich nicht empfohlen (Lizenz- und Unsicherheitsrisiko, wenig Nutzen).
**E9 Seitenvorlage in Fluss-Dokumenten.** Empfehlung: eigener Abschnitt mit eigener Story, `fest:true` (X-05).
**E10 Lizenzlage** (nur gelesen; Rechtliches nicht geprüft):
- Eingebaut und im Werkzeug mitgeliefert: docx 9.16.0 MIT [gemessen: Text «license MIT» in `lib/docx.iife.js`], PptxGenJS 3.12.0 MIT [gelesen Teilbericht 10], JSZip 3.10.2 «Dual licenced under the MIT license or GPLv3» [gemessen Kopf `lib/jszip.min.js`], mammoth BSD-2 [vermutet, im Kopf nicht ausgewiesen], pptxtojson [nicht geprüft], pdf-lib MIT (Datei enthält Apache-2.0-Text einer Hilfsbibliothek [gemessen]).
- Nachbearbeitung per JSZip (X-01b, X-02a) und eigener Code brauchen keine zusätzliche Bibliothek.
- Konzepte aus fremdem Code: MIT/Apache-2.0 dürfen auch als Code übernommen werden (dolanmiu/docx MIT, Open-XML-SDK MIT, eigenpal core Apache-2.0 mit NOTICE-Pflicht), **wird hier nicht getan**: nur das Format (ECMA-376) und eigener Code. Scribus GPL-2+ und superdoc AGPL-3.0: nur Konzepte lesen, nichts kopieren (Teilbericht 07 und 08). IDML: SimpleIDML BSD-3, idmllib MIT; Testdaten ohne eigene Lizenz [gelesen Teilbericht 11].
- Projektregel: keine Lizenz- oder Quellenangaben in der sichtbaren Oberfläche (CLAUDE.md, M16). Die Lizenzhinweise bleiben im Kopf der Bibliotheksdateien unter `lib/`; Entscheid für David: ob eine nicht sichtbare Textdatei `lib/LIZENZEN.txt` mitgeliefert wird (MIT verlangt den Hinweis bei Weitergabe von Kopien), Empfehlung **ja**, nicht in der Oberfläche. Century Gothic wird nicht weitergegeben (MITARBEITEN.md:47) und nicht in Exporte eingebettet.

---

## 4. Abhängigkeiten und Dateikonflikte

### 4.1 Welche X-Schritte von welchen K-Schritten abhängen

| X-Schritt | braucht | kann schon früher |
|---|---|---|
| X-06a (Gerüst, Sicherung, Fixtures, Trockenlauf, einheiten) | nichts | **sofort**, vor K-01 |
| X-06b (Migrationsfunktion) | K-01 (Feldnamen) | Gerüst und Test ohne K |
| X-06c (Projektdatei, Medien, Leser) | K-01, X-06b | |
| X-06d (Lernpfad, Frei, Fluss-Flag) | K-01, K-03, X-06b | Prüffall sofort |
| X-06e (Rückweg als Datei) | X-06a | sofort |
| X-06f (Probe auf Ablage) | alles von X-06 | |
| X-01a (Word-Export) | K-01, K-04, K-05; dazu K-08 (Ebenen), K-11 (Gruppen), K-13 (Abschnitte) je für den eigenen Teil | Teil Zeichenvorlagen und Regeln nach K-05/K-04 |
| X-01b (linkedTxbx) | K-02, K-03, X-01a | |
| X-01c (Word-Import) | K-01, K-03, K-04, K-05 | styles.xml-Lesen schon mit K-05 |
| X-02a (PPTX-Gruppen) | K-11, K-08 | Stufe 1 gleich nach K-11 |
| X-02b (AutoFit) | K-12 | |
| X-02c (PPTX-Import Gruppen) | K-11 | |
| X-03 (IDML-Entscheid) | K-02, K-05 für den Bau; Entscheid jetzt | Entscheid sofort |
| X-04a (HTML-Import) | K-01, K-03 | |
| X-04b (Lernpfad) | K-01, X-06d | |
| X-05 (Vorlagen) | K-01, K-05; K-09 für Master | Seitenvorlagen/Pakete schon nach K-01 |

Verhältnis zu M und O: M-04 bis M-07 ändern `59-lernpfad.js`, `59-lp-zeichner.js` (Lernpfad-Mängel) und müssen vor X-04b/X-06d abgenommen sein, sonst werden dieselben Dateien parallel geändert. M-01 (Original 1:1 Sicherung) berührt `35-htmldossier.js` und `16-rahmen.js`, nicht X.

### 4.2 Datei-Konflikte (Parallelarbeit)

| Datei | berührt von |
|---|---|
| `06-modell.js` | K-01 (Eigentümer), K-05 (Vorlagen), K-08, K-09 (Layouts/Master), K-13, X-06a/b, X-05 |
| `04-ablage.js` | X-06a (Sicherung, einheiten); sonst niemand. K-06 darf es nicht anfassen |
| `34-fassungen.js` | X-06c, K-01 (Prüfung `r.bloecke`), M-01 |
| `45-export-word.js` | X-01a, X-01b (nacheinander, **nicht parallel**), K-04/K-05 liefern nur Felder, `59-lp-export.js` ruft es |
| `42-export-pptx.js` | X-02a, X-02b (nacheinander), K-11, K-12 liefern Felder |
| `44-import-word.js` | X-01c, K-01, K-03 |
| `48-import-html.js` | X-04a, K-01 |
| `59-lernpfad.js`, `59-lp-export.js`, `59-lp-einfuegen.js`, `49-lp-frei.js` | X-04b = X-06d (ein Besitzer), M-04 bis M-07, M-05 |
| `68b-vorlagenpakete.js`, `67-master.js`, `69-seitenvorlagen.js` | X-05, K-09 (67-master.js), K-13 (68b Ränder) |
| `40-export-pdf.js` | K-01 (fünf `.bloecke`-Stellen), K-02/K-03 (Kasten-Teilung 467 bis 497 muss mit dem Fluss abgestimmt werden), nicht Welle X |
| `00-kern.js` | K-06 (Undo) hat die Seitenabbilder (`aufnahme` 327); Stories ausserhalb der Seiten müssen in `aufnahme` aufgenommen werden (K-06/K-01), X berührt die Datei nicht |
| `src/REIHENFOLGE.json` | jeder, der eine neue Datei anlegt (06b-migration.js): klein, trotzdem in STAND.md als «Belegt» eintragen |
| `14-band.js`, `31-band.css`, `13-objekte.js`, `60-bilder.js` | **nicht anfassen** (belegt von «Hybrid-Vorschläge», GRUNDLAGEN §11) |

Reihenfolge, die Konflikte vermeidet: X-06a, dann K-01 und X-06b gemeinsam durch **einen** Ausführenden oder streng nacheinander, dann X-06c, X-06d, X-04, X-05 (verschiedene Dateien, parallel möglich), danach X-01 (a, dann b, dann c) und X-02 (a, dann b, dann c) parallel zueinander (verschiedene Dateien).

### 4.3 Vorschläge für neue Schritte (Präfix N-)
- **NX-01 Hauptrahmen zu einem Textstrom verbinden (freiwillig):** Befehl für migrierte Dokumente, mit Vorschau und Rückgängig. Begründung: E1 A lässt alte Dokumente unverändert, ohne diesen Befehl bliebe der Fluss für Altbestand unerreichbar. Hängt von K-02, K-03.
- **NX-02 Zeichenvorlagen und `basedOn` im Datenformat der Vorlagenpakete:** Die Daten (68c) kennen beides nicht [gelesen 68c Kopf und `NEUFELDER` 68b:20]. Erweiterung des Vertrags in `VORLAGEN-REGELN.md` und des Generators `vorlagen_bauen.py`. Hängt von K-05.
- **NX-03 Übergangszugriff auf Blöcke** (`LW.rahmenBloecke(rahmen)` und `LW.jederBlock`-Nutzung): 316 Stellen in 54 Dateien dürfen nicht alle gleichzeitig umgeschrieben werden. Gehört zu K-01; falls K-01 es nicht liefert, hier als eigener Schritt. Empfehlung als Prüfregel in `pruefen.sh`: Anzahl direkter `.bloecke`-Zugriffe ausserhalb der Zugriffsdatei darf nie steigen.
- **NX-04 Speicherbedarf der Ablage messen:** Summe der `teile` aller Dokumente und Fassungen vor der ersten Sicherung (Teil von X-06a, hier getrennt benannt, falls die Konto-Datenbank eine Gesamtgrenze hat [nicht geprüft]).

---

## 5. Offen, mit Grund

1. «Probe Folien»: nicht im Projektordner, nicht im Repo gefunden. David muss es als Projektdatei exportieren.
2. 60-Seiten-Testdokument: Erzeuger nicht gefunden (nur das Ergebnis in `bremse-fehlerliste.md:39` beschrieben). Muss neu per Skript gebaut werden.
3. Verhalten von `wps:linkedTxbx` in Word ohne VML-Fallback: nicht geprüft (kein Word-Test in dieser Sitzung; Prüfung im echten Programm nötig).
4. PowerPoint: Verhalten von Gruppen mit Drehung bei chOff ≠ off und von Gruppenanimationen: nicht geprüft.
5. pptxtojson: ob es `chOff`/`chExt` und `rot` von Gruppen liefert: nicht geprüft (nur die Nutzung in 46:173 bis 184 gelesen).
6. Grösse der Konto-Datenbank und Wirkung doppelter Fassungen: nicht gemessen.
7. Die Hilfsdatei `werkzeuge/einspielen.html` nur als vorhanden vermerkt, Inhalt nicht gelesen.
8. mammoth-Lizenz und pptxtojson-Lizenz nicht aus den Dateien gelesen.
9. Alle Aussagen zu den Gesamtzahlen 316 und 54 sind Zählungen mit `grep -o` über `src/js` (Arbeitskopie main); der Zweig `hybrid-bau` wurde nicht gelesen.
