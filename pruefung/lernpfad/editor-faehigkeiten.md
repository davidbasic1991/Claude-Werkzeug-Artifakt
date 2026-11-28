# Bestandsaufnahme Editor: Was kann das Lernwerkzeug heute als «InDesign»?

Stand: 28.11.2026. Nur gelesen, kein Code geändert, nichts im Browser gestartet.
Alle Pfade unter `src/js/`. Kennzeichnung: **gelesen** = Datei:Zeile angeschaut; **vermutet** = aus dem Code geschlossen, nicht geprüft/gemessen.

## 0. Kurzbefund (für das Gesamtvorhaben)

1. Das Grundgerüst für freie Objekte steht: Seite -> `rahmen[]` (Stapelfolge = Array-Reihenfolge), Typregister `LW.rahmentyp` (13-objekte.js:13-14), Ziehen, 8 Anfasser, Einrasten, Ausrichten, Duplizieren, Ebenenreihenfolge, Drehung (nur per Dialog/90°).
2. Ein importiertes Lernpfad-Dossier ist NICHT in diesem Sinne frei: jede Seite hat einen Hauptrahmen (`rolle:'haupt'`) mit Blöcken `typ:'lp'` (59-lp-einfuegen.js:2-5; 59-lernpfad.js:6-9). Der Hauptrahmen einer Dokumentseite ist per Definition nicht beweglich (`O.beweglich`, 13-objekte.js:75) und folgt den Seitenrändern (06-modell.js:297-305). Für «frei wie InDesign» braucht es eine Zerlegung lp-Block -> eigene Rahmen (Text/Form/Bild). Die gibt es nicht (gelesen: kein Code dafür in 48-lp-import*.js / 59-lp-*.js).
3. Es fehlen die InDesign-Basics, ohne die ein 115-Seiten-Dossier mit hunderten Objekten nicht handhabbar ist: Gruppieren, Sperren, Ebenen-Palette, Objekt kopieren/einfügen, Gummiband-Auswahl, Deckkraft/Eckenradius/Innenabstand, Eigenschaften direkt im Panel.
4. Leistung: alle Seiten stehen gleichzeitig im DOM, bei jeder Dokument-Kopfänderung werden alle neu gezeichnet; nach jeder Änderung läuft eine Überlaufmessung über alle Seiten (siehe 5). Für 115 Seiten mit vielen Objekten ein echtes Risiko (vermutet, nicht gemessen).

## 1. Objektmodell

Rahmen = `{ id, typ, platzhalter, rolle ('haupt'|'frei'|'titel'|'inhalt'|'zusatz'), x, y, b, h (mm, von links oben), bloecke[], drehung?, link?, fassung?, alt? }` (13-objekte.js:1-3; 06-modell.js:270-272; gelesen).
Gemeinsam für alle Typen, gelesen in `zeichneRahmen` (10-editor.js:75-95): Lage/Grösse in mm, `drehung` (Grad, CSS `rotate`, Mitte als Drehpunkt; 10-editor.js:83, 60-kern.css:106), `link` (84), `fassung` (lehr/lern/alle; 82; 13-objekte.js:497-507). `overflow:visible` am Rahmen (40-seite.css:13).

| Typ | Register / Datei:Zeile | Eigenschaften im Modell | Anmerkung |
|---|---|---|---|
| Textrahmen `text` | Kern; neu: `LW.neuerRahmen` 06-modell.js:270, Befehl `textrahmen.neu` 13-objekte.js:600 | x,y,b,h,drehung,link,fassung,`bloecke[]` (Absätze/Tabellen/Bilder/Felder/Kästen) | KEINE Füllung, Kontur, Deckkraft, Eckenradius, Innenabstand, Spalten, Verkettung, vertikale Ausrichtung (gelesen: nichts davon in 10-editor.js:75-95, 06-modell.js:270). Textfluss: ein Rahmen hat keinen Nachfolger; Überlauf wird nur gemeldet (10-editor.js:456-490) und per Knopf «Rest auf neue Seite» (`seite.ueberlauf`, 10-editor.js:493, nur Dokument) verschoben. |
| Bild `bild` | 13-objekte.js:17-30, `LW.neuerBildrahmen` | medienId, alt, dekorativ; Zusatzfelder `symbol`, `schaubild`, `diagramm`, `formel`, `mermaid` (64-symbole.js:1-8; 65-schaubild.js:1-4; 84-diagramme.js:3; 85-formeln.js:3; 84b-mermaid.js:5-6) | Darstellung `object-fit: fill` (60-kern.css:108): kein «Einpassen/Füllen». Zuschneiden rechnet ein NEUES Bild (60-bilder.js:5). |
| Form `form` | 62-formen.js:602 | form (ca. 100 Namen, 62-formen.js:15-60), fuellung, linie, linienbreite (pt), text, textfarbe, textgroesse, fett (62-formen.js:111-112) | Farbe als `#RRGGBB`, `@rolle`, `~ton`. Keine Deckkraft, kein Eckenradius (nur feste Form «Abgerundetes Rechteck»), kein Verlauf/Schatten/Strichart/Pfeilspitzen wählbar; «Punkte ziehen, Verlauf, Schatten» ausdrücklich nicht gebaut (62-formen.js:4). Linie = Form `linie` mit Drehung. |
| Video/Ton `medium` | 74-medien.js:226 | medienId, art, mime, posterId, start, schleife, stumm, dauer, alt | Grenze 4 MB (Ton) / 20 MB (mp4/webm) (04-ablage.js:243). |
| Zeichnung `zeichnung` | 75-zeichnen.js:86 | striche[{farbe,breite,deck,punkte}] | entsteht aus Vorführ-Tinte, nicht frei zeichenbar im Editor. |
| Tabelle | KEIN Rahmentyp: Block `typ:'tabelle'` in einem Textrahmen (30-tabellen.js:91) | zeilen, spalten (Gewichte), kopfzeilen | Max. 100 Zeilen x 12 Spalten (30-tabellen.js:7). |
| Ausfüllfeld | KEIN Rahmentyp: Block `typ:'feld'` im Textrahmen (09-feld.js:1-6) | art text/mehrzeilig/ankreuz, name, beschriftung, zeilen, pflicht | Keine Auswahllisten, keine Lücken im Satz, keine Felder in Tabellen (36-felder.js:3-4). |
| Kasten, Verzeichnis, Fussnote, lp-Block | Blöcke im Textrahmen (59-kasten.js:1-9; 59-lernpfad.js:6) | je Art | nicht einzeln als Objekt verschiebbar. |
| Gruppe | **fehlt** (gelesen: kein Typ, kein `kinder[]`; Suche nach «gruppier» ohne Treffer ausser Bibliothek) | | |
| Master-Element | `doc.master.elemente[]` = gewöhnliche Rahmen (67-master.js:1-3) | wie Rahmen | nur Präsentationen (67-master.js:19). |

Eigenschaftsliste (ja/nein, gelesen):
- Lage x/y, Grösse b/h: ja (alle Typen). Drehung: ja (alle Typen; nur Dialog, Ausrichten-Befehle, Bild 90°; keine Maus-Drehung).
- Füllung/Kontur: nur Form (fuellung, linie, linienbreite). Eckenradius: nein. Deckkraft: nein (nur `deck` in Zeichnungsstrichen, 75-zeichnen.js:66).
- Ebene/z: ja als Array-Reihenfolge (13-objekte.js:194-209); keine Namen, kein Sichtbar/Sperren.
- Innenabstand: nein (Formtext hat festen `PAD = 1.5` mm, 62-formen.js:11). Spalten im Textrahmen: nein. Verkettung: nein. Sperren: nein (nur Dokument-Schutz `doc.schutz`, 00-kern.js:285-293).

## 2. Bedienung heute

Legende: **V** vorhanden, **T** teilweise, **F** fehlt.

| Funktion | Stand | Beleg (Datei:Zeile, Befehls-ID) |
|---|---|---|
| Objekt wählen (Klick) | V | 13-objekte.js:260-277; Textrahmen: Esc oder Anfasser ⠿ (`objekt.waehlen`, 13-objekte.js:580; 130-139, 620-625) |
| Mehrfachauswahl | T | nur Umschalt+Klick (271); KEIN Gummiband, KEIN «alles auf der Seite wählen»; nur Objekte derselben Seite (91) |
| Ziehen | V | 284-308, 402-428; rundet auf 0,5 mm (142) |
| Grösse per 8 Anfassern | T | nur bei EINEM gewählten Objekt (123); Ecke: Bild behält Verhältnis, Umschalt kehrt um (294); gedrehte Objekte werden korrekt berechnet (287-305) |
| Drehen | T | Feld «Drehung» im Dialog (524), `ausrichten.drehen90`, `ausrichten.drehung-null` (63-ausrichten.js:49-59); KEIN Drehgriff, kein Spiegeln |
| Pfeiltasten | V | 1 mm, Umschalt 10 mm, Alt+Pfeil = Grösse (431-441) |
| Felder «Lage und Grösse» im rechten Panel | T | Panel zeigt nur eine Textzeile + Knopf «Lage und Grösse …» (17-panel.js:78-91); Eingabe in Dialog `objekt.lage` (13-objekte.js:510-535, 594): x, y, b, h, Drehung, klemmt auf ≥ 2 mm sichtbar (248-249). Keine Live-Felder im Panel, keine Füllung/Kontur/Deckkraft im Panel (Form: eigener Dialog `form.eigenschaften`, 62-formen.js:868) |
| Ausrichten/Verteilen | V | `ausrichten.links/mitte/rechts/oben/zentrum/unten`, `ausrichten.verteilen-h/-v` (≥ 3 Objekte), `ausrichten.gleich-breite/-hoehe/-groesse` (63-ausrichten.js:26-47; 13-objekte.js:211-241); Bezug nur Seite oder Auswahl (nicht Satzspiegel/Rand, nicht Schlüsselobjekt-Abstand) |
| Gruppieren | F | – |
| Ebenen nach vorn/hinten | V | `objekt.vorn`, `objekt.vor`, `objekt.zurueck`, `objekt.hinten` (13-objekte.js:597-599; Rechtsklick 482-485). Keine Ebenen-Palette |
| Sperren/Entsperren | F | – |
| Kopieren/Ausschneiden/Einfügen von Objekten | F | `bearbeiten.kopieren` braucht Textmarkierung (12-text.js:284-286); nur Kästen haben eigene Ablage (`kasten.kopieren`, 59-kasten.js:363-365). Kein Objekt über Seiten hinweg kopieren |
| Duplizieren | V | `objekt.duplizieren`, ⌘D, +5 mm Versatz, Mehrfachauswahl (13-objekte.js:179-192, 444, 595) |
| Löschen | V | Entf/Rückschritt, `objekt.loeschen` (169-178, 442, 596) |
| Raster | F | kein Dokumentraster, keine Spaltenraster (kein `doc.raster`) |
| Hilfslinien (fest, vom Lineal gezogen) | F | Lineal ist nur Anzeige (79-lineal.js:4-5, 105). «Hilfslinien» = nur flüchtige Einrastlinien beim Ziehen |
| Einrasten / intelligente Führungen | V | Kanten/Mitten Seite, Satzspiegel, andere Objekte, gleicher Abstand/gleiche Breite mit Mass in mm; Alt = frei; Ein/Aus `objekt.einrasten` (13-objekte.js:314-400, 590; 13b-fuehrungslinien.js:1-6). Nur 6 px Fang, nur eine Auswahlseite |
| Musterseiten | T | Folienmaster nur Präsentation (`master.zeigen`, 67-master.js:19, 248); Dokument: Ränder + Kopf-/Fusszeile (`kopffuss.zeigen`, 51-kopffuss.js:138), 16 Seitenvorlagen als Startinhalt, nicht als Muster (`seitenvorlage.zeigen`, 69-seitenvorlagen.js:104). Lernpfad-Seiten bekommen Register/Fussleiste automatisch (10-editor.js:130-131, `schmueckeSeite`) |
| Seiten hinzufügen | V | `seite.neu` (11-seiten.js:282), `lp.seite.neu` (59-lp-einfuegen.js:447) |
| Seiten löschen / duplizieren | V | `seite.loeschen` (302), `seite.duplizieren` (291), auch mehrere (312) |
| Seiten umstellen | V | `seite.hoch/runter` (324-325), `seiten.sortieren` Dialog (328), Ziehen in der Seitenleiste (37, 51, 123) |
| Seitenformat | T | ein Format je Dokument (`doc.format`), `seite.quer` für ALLE Seiten (69-seitenvorlagen.js:146), `LW.formatSetzen` (06-modell.js:125-137) |
| Formatvorlagen Absatz | V | doc.vorlagen, `vorlagen.verwalten` (12-text.js:336), `vorlage.setzen` (165); Felder Schrift, Grösse, Farbe, Zeilenhöhe, davor/danach, Ebene (06-modell.js:~190) |
| Formatvorlagen Zeichen | F | alle Vorlagen `art:'absatz'`; Direktformat `text.schrift/groesse/farbe/zeilenabstand/format-weg` (47-direktformat.js:114-138); `format.uebertragen` (12-text.js:482) |
| Objektformate | F | – |
| Farbfelder des Dokuments | T | nur 6 Rollen `doc.farben` (hintergrund, text, ueberschrift, akzent, flaeche, linie; 06-modell.js:146-162) plus benannte Töne `doc.stil.toene` (`~name`) via Vorlagenpaket (68b-vorlagenpakete.js:112); KEIN Farbfelder-Panel zum Anlegen/Umbenennen beliebiger Felder |
| Bild ersetzen | V | `bild.ersetzen` (60-bilder.js:548) |
| Bild zuschneiden | T | `bild.zuschneiden` (Maus), `bild.zuschneiden-prozent` (549-550); zerstörend (neues Medium; 60-bilder.js:5). Kein nicht-destruktiver Bildausschnitt im Rahmen |
| Bild einpassen/füllen | F | `bild.verhaeltnis` stellt nur das Originalverhältnis her (553); Rahmen = `object-fit: fill` |
| Bild lösen / in Text setzen | V | `bild.loesen`, `bild.einsetzen` (554-555) |
| Alt-Text | V | `bild.alttext`, `bild.alt` (60-bilder.js:556; 38-barrierefrei.js:366); Panel-Feld für Objekte (17-panel.js:82-85) |
| Link/Sprung am Objekt | V | `objekt.link`, `sprungknopf.einfuegen` (61-spruenge.js:313-314) |
| Rückgängig/Wiederholen | V | 200 Schritte, siehe 5 |
| Rechtsklick-Menü am Objekt | V | 13-objekte.js:466-494 |

## 3. Abgleich mit InDesign-Grundfunktionen: Lücken

**A = nötig, damit ein übernommenes Dossier frei gestaltbar ist**

| Nr | Lücke | Grob: wo einbauen |
|---|---|---|
| A1 | Zerlegung lp-Block -> freie Rahmen (Text/Form/Bild) beim Übernehmen; `haupt`-Rahmen soll entfallen oder beweglich werden | neues Modul neben 48-lp-import*.js / 59-lernpfad.js (`ausStudio`); `O.beweglich` 13-objekte.js:75 anpassen; `s.lp`-Sonderfälle in 10-editor.js:466 und 59-lernpfad.js `schmueckeSeite` |
| A2 | Gruppieren/Gruppe auflösen (Kasten aus Hintergrund + Texte + Symbol wandert als eine Einheit) | neuer Rahmentyp `gruppe` mit `kinder[]` in 13-objekte.js (Register 13-14), Wahl/Ziehen/Anfasser, PDF: `drehMatrix` verschachteln (40-export-pdf.js:724) |
| A3 | Objekte kopieren/ausschneiden/einfügen (auch auf andere Seite, mit neuen IDs) | 13-objekte.js `beiTaste` (431), interne Ablage wie `kasten.kopieren` (59-kasten.js:363); Animations-IDs `LW.animationenNachfuehren` (06-modell.js:256) |
| A4 | Gummiband-Auswahl, «alle Objekte der Seite wählen», Mehrfach-Anfasser (gemeinsam skalieren) | `beiMausAb` (260), `zeichneGriffe` (108-128; Anfasser nur bei 1 Objekt: 123) |
| A5 | Eigenschaften im rechten Panel: x, y, b, h, Drehung live; Füllung, Kontur, Deckkraft, Eckenradius | 17-panel.js:78-91 (heute nur Text + Knopf); Werte über `O.setze` (13-objekte.js:243) |
| A6 | Rahmen-Eigenschaften für ALLE Typen: Füllung, Kontur, Deckkraft, Eckenradius, Innenabstand (Textrahmen), Schatten optional | Modellfelder am Rahmen (`fuellung`, `kontur`, `deckkraft`, `radius`, `innen`), Darstellung 10-editor.js:75-95, PDF `flaechen`/`objekt()` (40-export-pdf.js:734, 799-803), Word/PPTX-Export prüfen |
| A7 | Sperren + Sichtbarkeit + Ebenen-Palette mit Namen | `r.gesperrt`, `r.versteckt`, `r.name`; `O.beweglich`/`beiMausAb`; neues Panel; PDF ignoriert Versteckte |
| A8 | Drehen mit der Maus (Drehgriff), Umschalt = 15°-Schritte; Spiegeln | `zeichneGriffe`/`starteZug` (13-objekte.js:108, 278), `rechne` (284) |
| A9 | Wiederkehrende Elemente für Dokumente (Musterseite): Register, Fussleiste, Seitenkopf als bearbeitbares Master-Objekt statt feste `schmueckeSeite`-Logik | `doc.master` für `art:'dokument'` zulassen (67-master.js:19 Sperre; Renderer 10-editor.js:120 kann es schon) |
| A10 | Leistung bei 115 Seiten x viele Objekte (siehe 5): Seiten erst bei Sichtbarkeit zeichnen, Überlaufmessung nur für sichtbare/geänderte Seiten | 10-editor.js:173-184, 450-490 |
| A11 | Bild-Rahmen: Einpassen/Füllen/Anpassen + nicht-destruktiver Ausschnitt (Bild im Rahmen verschieben/skalieren) | Rahmentyp `bild` (13-objekte.js:17), Felder `ausschnitt {x,y,s}`, 60-bilder.js, PDF `objekt()` |
| A12 | PDF: Objekte mit Deckkraft/Eckenradius/Gruppen korrekt und Formen als Vektor (heute Raster, siehe 4) | 40-export-pdf.js:799-803, 1010-1016 |

**B = nützlich**

- Persistente Hilfslinien (vom Lineal ziehen) und Dokumentraster/Spaltenraster; Einrasten daran (`rastZiele`, 13-objekte.js:321).
- Verkettete Textrahmen (Textfluss über Rahmen/Seiten) und Spalten im Textrahmen; Überlauf-Anzeige je Rahmen (heute nur je Seite).
- Zeichenformatvorlagen, Objektformate, benannte Farbfelder (Panel «Farbfelder» mit Anlegen/Umbenennen, Nachführen wie `symbol.farbenNachfuehren`, 64-symbole.js:338).
- Ausrichten am Satzspiegel/Seitenrand, feste Abstände verteilen, Schlüsselobjekt.
- Verlauf, Schatten, Strichart/Pfeilspitzen wählbar, Punkte der Form bearbeiten (62-formen.js:4).
- Objekt auf andere Seite ziehen/verschieben; Seitenformate je Seite; Seiten in der Seitenleiste mehrfach verschieben.
- Tabellen-Zellformat (Füllung/Kontur je Zelle); Tabelle/Feld als eigenständiges Objekt (heute nur in Textrahmen).
- Pipette/Format übertragen für Objekte (heute nur Text, 12-text.js:482).
- Einzüge, Tabulatoren (nicht im Modell, 79-lineal.js:4-5).

**C = später**: Text auf Pfad, Pathfinder/boolesche Formen, Beschneidungspfade, Textumfluss um Objekte, Bibliotheken/Snippets, Preflight, Überdrucken/Farbseparation, Index, Verknüpfte Bilder mit Aktualisieren, Ebenen (echte Layer) pro Seite.

## 4. PDF-Export (40-export-pdf.js): was kommt heute heraus

Gelesen. Prinzip: jede Seite wird im DOM gerendert, jedes Wort vermessen und als echter Text gesetzt (40-export-pdf.js:1-5).
- **Text**: echter Text, eingebettete Schriften (Inter, weitere eingebettete Familien, 191-197), Fett/Kursiv/Unterstreichen/Durchstreichen/Versalien/Kapitälchen/Laufweite (350-356, 796-797). Farben mit Alpha für Flächen/Linien (734, 741).
- **Reihenfolge/Ebenen**: Hintergrund, Master, Rahmen in Stapelfolge, Foliennummer, Kopf/Fuss (Kopfkommentar 6-8, Schleife 805-821).
- **Drehung**: alle Rahmen (auch Textrahmen) werden um die Mitte gedreht (`drehMatrix`, 724-727; Anwendung 811-823).
- **Objekte** (Form, freies Bild, Symbole, Schaubild, Video-Poster, Zeichnung): als PNG mit 12 Pixel je mm (~305 dpi) über `LW.objekte.alsPng` (1010-1016), eingesetzt über die ganze Rahmenfläche (799-803). Folgen: Formen sind KEIN Vektor; Text in Formen ist im PDF nicht als Text auswählbar (Objekte sind vom Textsatz ausgenommen, 402); Datei wächst mit der Zahl der Formen (vermutet).
- **Links/Sprünge**: URL, mailto, Seite, Block, nächste/vorherige/erste/letzte, auch Objekt-Links über die Objektfläche, gedreht korrekt (852-902).
- **Lesezeichen** aus Überschriften (906-930). **Formularfelder**: nur Blöcke `feld` (Text, mehrzeilig, Ankreuzfeld) als echte AcroForm im Befehl `export.pdf-formular` (934-960, 1297); freie Objekte können keine Felder sein.
- **Broschüre** (`export.broschuere`, 1289) nur Dokument.
- **Fehlt**: Deckkraft/Transparenz je Objekt (Modell kennt sie nicht), Eckenradius, Verlauf/Schatten, Gruppen, Vektorformen, Beschnitt/Schnittmarken, PDF/X/Farbraum (kein Treffer in der Datei, vermutet nicht vorhanden), Ebenen/OCG, getaggtes PDF (Tags): nur Alt-Texte im Modell (38-barrierefrei.js).

## 5. Grenzen bei Leistung und Speicher

| Punkt | Befund | Beleg |
|---|---|---|
| Zeichnen | **gelesen**: alle Seiten stehen gleichzeitig im DOM (`E.zeichne` baut jede Seite, 10-editor.js:173-184); keine Virtualisierung, kein IntersectionObserver. Eine Änderung an einer Seite zeichnet nur diese neu (`zeichneSeiteNeu` 186-192, Aufruf 824-830); jede Änderung mit `kopf` (z. B. Vorlage, Design, Seitenzahl, Ränder) oder ohne `seitenIds` zeichnet ALLE Seiten neu (827) |
| Überlaufmessung | **gelesen**: 120 ms nach jeder Änderung `schmueckeAlle` (alle Seiten: Kopf/Fuss, Verweise, Verzeichnisse) und `pruefeUeberlauf` (je Rahmen `scrollHeight`/`clientHeight` über alle Seiten, erzwingt Layout; 10-editor.js:450-490). Skaliert linear mit Seiten x Rahmen. Lernpfad-Seiten werden bei der Messung übersprungen (466). Wirkung bei 115 Seiten x viele Objekte: **vermutet** spürbar (nicht gemessen) |
| Bilder im DOM | **gelesen**: jedes Bild als `data:`-URL aus der Ablage (`M.hole(..).dataUrl`, 08-medien.js:136; 13-objekte.js:22), grösste Kante 2400 px (08-medien.js:5). Viele Bilder x 115 Seiten: Speicher **vermutet** kritisch |
| Rückgängig | **gelesen**: nicht Kopie des ganzen Dokuments. Je Schritt JSON-Text nur der betroffenen Seiten (vorher/nachher) plus Kopf (`aufnahme`/`LW.aendern`, 00-kern.js:330-430), höchstens 200 Schritte (297-298, 402). Objekt-Änderungen laufen mit `seiten:[sid]` (13-objekte.js:143-152): günstig. ABER: jeder `LW.aendern` ohne `seiten`-Angabe serialisiert ALLE Seiten zweimal (00-kern.js:336-342, 366, 377); ebenso der Kopf (alles ausser `seiten`, inkl. `master`, `stil`, `vorlagen`) bei jedem Schritt. Bei 115 Seiten mit je mehreren hundert Objekten kann ein Seitenschritt grösser werden (Speicher je Schritt = 2 x JSON der Seite, **vermutet** MB-Bereich bei 200 Schritten) |
| Speichern | **gelesen**: ganzes Dokument `JSON.stringify(doc)` bei jedem Speichern (04-ablage.js:149), in Teile zu 190 000 Byte (`MAX_BYTES` 04-ablage.js:7; Grenze 256 KiB je Eintrag der Konto-Datenbank), danach alle Teile neu geschrieben, alte gelöscht (149-170). Autospeichern 1,5 s nach der letzten Änderung (16-rahmen.js:481). Ablageart: `konto` (Datenbank des Artefakts), `browser` = **localStorage** (04-ablage.js:28-35; NICHT IndexedDB; Browser-Limit meist ca. 5 MB: **vermutet**), oder `datei` in der installierten App (04-ablage.js:56-66). Medien liegen separat (4/20 MB je Datei, 04-ablage.js:243). Modell hat keine Obergrenze für Objekte je Seite (gelesen: keine Prüfung in `O.einfuegen`, 13-objekte.js:154-168) |
| Export | PDF rastert jedes Objekt (12 px/mm), jede Seite wird frisch im DOM gebaut und vermessen: Dauer/Speicher bei 115 Seiten mit vielen Formen **vermutet** hoch, nicht gemessen |

Empfehlung für die nächste Runde (kein Auftrag, nur Vorschlag): erst Messung (115 Seiten, 300 Objekte je Seite, Zeit für Tippen, Ziehen, Speichern, PDF), dann A10 entscheiden.

## 6. Offene Punkte / nicht geprüft

- Keine Messung, kein Browserlauf (Vorgabe). Alle Leistungsaussagen sind aus dem Code geschlossen.
- Nicht geprüft: Word/PowerPoint-Export für freie Objekte (45-export-word.js, 42-export-pptx.js), Handzettel/Beamer; ob Blöcke `feld`/`tabelle` in freien Textrahmen vollständig funktionieren (vermutet ja: Befehle arbeiten am Block unter der Schreibmarke).
- Nicht geprüft: Form-Dialog im Detail (`eigenschaften`, 62-formen.js ab ca. 700), Kontrast-/Barrierefreiheitsprüfung für Objekte.
