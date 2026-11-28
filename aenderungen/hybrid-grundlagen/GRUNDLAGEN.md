# Grundlagen für den Bauplan Hybrid-Editor (Etappe 3)

Angelegt am 28.11.2026 auf Davids Wunsch («danach speicherst du dir das alles ab»). Leitung: Sitzung «Werkzeug analysieren und überarbeiten» (Opus).
Zweck: Alles, was vor dem Bauplan gelesen wurde, an einem Ort, damit es ein Komprimieren übersteht.
Zeichen: [gemessen] selbst gesehen · [gelesen] in der genannten Datei gelesen · [vermutet] · [nicht geprüft]
**Wichtig:** «gelesen» heisst hier: in den Berichten gelesen. Die Primärquellen (ECMA, Microsoft-, Adobe-Seiten, fremder Code) hat die Leitung **nicht** selbst aufgerufen, ausser es steht «nachgeprüft» (vom Recherche-Orchestrator selbst gelesen).

## 1. Was in diesem Ordner liegt

| Datei | Inhalt | Herkunft |
|---|---|---|
| `uebergabe/UEBERGABE.md` | Freigaben und Stand der Sitzung «Hybrid-Vorschläge» | Sonnet-Sitzung |
| `uebergabe/funktionsliste.md` | F001–F529: **jede Aussage des Rechercheberichts** als eine Nummer (nicht Funktionen des Werkzeugs!) | Haiku-Subagent, F529 nachgetragen |
| `uebergabe/gesamttabelle.md` | F001–F529 gegen den Code (Zweig `hybrid-bau`): vorhanden / teilweise / fehlt / nicht anwendbar, je normale Seiten und Lernpfad | Sonnet-Subagenten, nur gelesen, **nicht nachgeprüft** |
| `uebergabe/browser-ist.md` | Ist-Stand des Werkzeugs im Browser (Commit d7a3c6f) | Subagent, gemessen |
| `uebergabe/gegenpruefung.md` | Gegenprüfung der Bauschritte auf `hybrid-bau` | Opus-Subagent |
| `uebergabe/programm-word.md`, `programm-powerpoint.md`, `programm-indesign.md` | Beobachtungen an den Programmen auf Davids Mac | Subagenten, gemessen |
| `uebergabe/recherche.md` | Recherchebericht (gleich wie PR #1, `aenderungen/recherche-word-powerpoint-indesign.md`) | Mitarbeiter |
| `uebergabe/*.sdef.xml` | Skript-Verzeichnisse von Word (183 Klassen, 423 Befehle), PowerPoint (121/134), InDesign | aus den Programmen |
| `teilberichte/01…11` | Teilberichte der Recherche (Word, PowerPoint, InDesign, Befehlskennungen, Fluent/Spectrum, Docking, DOCX-Editoren, Scribus, Transform, OOXML-Bibliotheken, IDML) | Mitarbeiter, Zweig `recherche-word-powerpoint-indesign` |
| Bildschirmfotos | 7× Word, 7× PowerPoint (Menüband je Reiter) | David, Ordner `Basic Skills Studio Umzug/Bedienoberflächen/` (nicht hierher kopiert) |

Ebenfalls Grundlage, liegt schon im Projekt: `NOTIZ-Hybrid-Editor.md` (Davids Auftrag im Wortlaut, Etappen 1–4), `aenderungen/hybrid-etappe2-bericht.md` (Referenztabelle, nichts freigegeben).

## 2. Davids Auftrag (Kurzfassung, Wortlaut in NOTIZ-Hybrid-Editor.md)
- Ziel: Hybrid aus Word (Textfluss, Formatvorlagen, Kontext-Ribbon), PowerPoint (freie Platzierung, Folien-/Seitenlogik, Transformieren, Gruppieren) und InDesign (verkettete Textrahmen, Lineale, Hilfslinien, andockbare Panels).
- Architektur: Datenmodell (Seiten, verkettete Rahmen, Textläufe, Stile) getrennt von der Darstellung; durchgängiges Command-Muster mit lückenlosem Rückgängig; Rahmen, Textfluss und freie Objekte in einem Modell.
- Oberfläche: oben Kontext-Ribbon mit Schnellzugriffsleiste; links Werkzeugleiste (Auswahl, Textrahmen, Form, Stift, Zoom); Mitte Arbeitsfläche mit Linealen, magnetischen Hilfslinien, Anfassern; rechts einklappbare, andockbare Panels (Eigenschaften, Ebenen, Seiten/Folien, Absatz-/Zeichenformate).
- Etappe 3 = Bauplan a–i (Zielarchitektur/Datenmodell, Wireframe, bleibt/umgebaut/ersetzt, Verzeichnis + Code-Gerüst, Erhalt der Dokumente, Import/Export/Vorlagen, Entscheide mit Empfehlung, kleine Bauschritte mit Abnahme und Rückweg, drin/nicht drin). Danach Halt.

## 3. Word: Aufbau und Verhalten

**Dokumentmodell** [gelesen, ECMA-376 laut Bericht]
- Inhalt in **Stories** (Haupttext, Kopf-/Fusszeilen, Fussnoten, Kommentare, **jedes Textfeld eine eigene Story**); Story = Liste von Absätzen.
- Absatz (pPr) → Lauf (rPr, einheitliche Zeichenformatierung) → Text. Tabellen enthalten Absätze.
- **Abschnitte sind keine Behälter**, sondern eine Marke am letzten Absatz; tragen Seiteneinrichtung (Ränder, Ausrichtung, Spalten, Kopf/Fuss, erste Seite anders, gerade/ungerade). Kopf/Fuss erben vom vorigen Abschnitt.
- Formatvorlagen: 6 Arten (Absatz, Zeichen, verknüpft, Tabelle, Nummerierung, docDefaults); `basedOn`, `next`, `link`. basedOn nur innerhalb derselben Art.
- **Reihenfolge (nachgeprüft):** docDefaults → Tabelle → Nummerierung → Absatzvorlage (basedOn-Kette von der Wurzel) → Zeichenvorlage → direkt.
- **XOR-Falle (nachgeprüft):** Fett/Kursiv u. a.: direkt gewinnt; sonst XOR über die Ebenen; Fett im Absatz- und im Zeichenstil = nicht fett.
- Nummerierung: abstrakte Definition (Ebenen) + Instanz; Inhalt verweist nur auf die Instanz.
- Objekte: inline (wie ein Zeichen) oder verankert (frei, an Textstelle gebunden). Umfluss: none (vor/hinter), square (+Abstände, Seite), tight, through, topAndBottom.
- **Verkettete Textfelder (nachgeprüft):** Text liegt **einmal** in der ersten Form (`txbx id`), Folgeformen nur `linkedTxbx id seq`. Overflowing = passt nicht; BreakForwardLink: Text bleibt in der ersten Kette.
- Layout wird nicht gespeichert (`lastRenderedPageBreak` nur Hinweis); Neuumbruch beim Öffnen [vermutet].

**Textfluss** [gelesen] widowControl (Standard an), keepNext (kettbar), keepLines, pageBreakBefore (übersteuert keepNext). [gemessen am Programm] Text zu gross → Seite 2 entsteht von selbst, **Absatz wird zeilenweise geteilt**.

**Oberfläche** [gemessen am Programm und Davids Fotos]
- 9 Reiter: Start, Einfügen, Zeichnen, Entwurf, Layout, Referenzen, Sendungen, Überprüfen, Ansicht. Inhalt je Reiter: siehe `programm-word.md`.
- Gestaltung (Fotos): drei Knopfgrössen (gross mit Beschriftung; klein gestapelt 2–3 übereinander; nur Symbol in Reihen); Gruppen nur durch Linien getrennt, ohne Titel (Ausnahme Layout: «Einzug», «Abstand»); Pfeilchen = Menü; Kataloge mit echter Vorschau (Formatvorlagen, Entwurf); Zahlenfelder mit Pfeilen im Band; Häkchen im Band; grau = jetzt nicht möglich, bleibt stehen; Lineal direkt unter dem Band; Tipp beim Überfahren.
- Kontextreiter «Kopf- und Fusszeile» bei Doppelklick in den Rand (Haupttext blass). Bereiche: Formatvorlagen rechts (Blatt rückt), Navigation links (Miniaturen, Gliederung nur Überschriften, Suchen), Auswahlbereich.
- Dialog «Neue Formatvorlage»: Name, Typ, basiert auf, Folgevorlage, Schnellformat, Vorschau, automatisch aktualisieren.
- Lineal: drei Marken links; oberes Dreieck = Erstzeileneinzug.
- Befehle als Daten (Microsoft-Listen, gemessen): Kontext-Set → Reiter → Gruppe → Steuerelement; 20 normale + 23 Kontextreiter in 17 Sets; Befehl getrennt von Platzierung; Schnellzugriffsleiste eigene Liste (14 Einträge).
- **Nicht gesehen:** Kontextreiter Textfeld/Bild/Tabelle, Verketten, Umfluss, Gruppieren, Tabstopps, mehrere Abschnitte, schmales Fenster.

## 4. PowerPoint: Aufbau und Verhalten
- **Master → Layout → Folie**; Platzhalter mit type + idx (idx ordnet beim Layoutwechsel zu). Erbregel nicht wörtlich belegt [vermutet].
- Master-Textstile: Titel, Textkörper, Sonstiges (je 9 Ebenen); Farbzuordnung je Folie überschreibbar.
- Folie = feste Fläche, **kein Fluss, keine verketteten Textfelder**; stattdessen AutoFit (Text verkleinern / Form an Text).
- Formen in Baumliste (Reihenfolge = Stapelung [vermutet]); **Gruppe mit eigenem Koordinatenraum** (off/ext + chOff/chExt; spiegeln, dann drehen um die Mitte; verschachtelt Skalierung multipliziert, Drehung addiert).
- [gemessen] Titelfolie mit 2 gestrichelten Platzhaltern; Form entsteht durch Ziehen; 8 Anfasser + Drehgriff; Kontextreiter «Formformat», «Tabellenentwurf/-layout»; Tabelle ohne Dialog 2×4; Folienmaster-Ansicht mit eigenem Reiter, Master + 11 Layouts; **Titel im Layout ausgeschaltet → Folie behält Platzhalter, erst «Zurücksetzen» gleicht ab**; Führungslinien durch die Mitte, Raster 2 cm; Bereiche docken rechts an; Foliensortierung.
- [gelesen] Smart Guides rot gestrichelt; Alt = kein Einrasten; Umschalt = 15°; Rückgängig 100 Schritte.
- Befehle: 23 normale Reiter (u. a. eigene für Masteransichten), 25 Kontextreiter in 17 Sets.
- **Nicht gesehen:** Verschieben/Skalieren, Smart Guides live, Gruppieren, Ausrichten, Format-/Auswahlbereich, Layoutwechsel, AutoFit an der Oberfläche.

## 5. InDesign: Aufbau und Verhalten [gelesen, Teilbericht 03; am Programm kaum beobachtet]
- Dokument → Druckbogen → Seite; Musterseiten (können auf anderen beruhen); **PageItem** gemeinsame Basis aller Objekte; Ebenen über alle Seiten.
- **Story getrennt vom Rahmen:** Story hat 1..n Textbehälter; Übersatz gehört zur Story; Kette über next/previousTextFrame (im Skript-Verzeichnis bestätigt: parent story, next/previous text frame, start/end text frame, text frame index, overflows [gemessen per grep]).
- Verketten über In-/Out-Port, rotes Plus = Übersatz; Entketten lässt Text als Übersatz; gelöschter Rahmen → Text fliesst weiter.
- Smart Text Reflow: legt beim Tippen Seiten an/entfernt sie (Primärtextrahmen auf der Musterseite).
- Absatzsetzer vs. Einzeilensetzer je Absatzformat; Umbruchoptionen keepWithNext, keepLinesTogether, keepFirst/LastLines, startParagraph (Skript-Verzeichnis bestätigt [gemessen]).
- Musterobjekt überschreiben = verbundene Kopie, nur geänderte Attribute lösen sich; Lösen dauerhaft.
- Formate basedOn, nextStyle, Gruppen; Abweichung mit «+», «Abweichungen löschen», «Neu definieren»; Objektformate mit 3 Zuständen je Kategorie.
- Transformieren mit Referenzpunkt, positive Winkel gegen den Uhrzeigersinn; Smart Guides inkl. Abstände; Hilfslinien aus dem Lineal, auf Ebenen; Grundlinienraster.
- Oberfläche: Werkzeugleiste (2-spaltig gesehen, Kürzel), Docks mit Symbolspalten rechts, Arbeitsbereiche, Eigenschaften-Bedienfeld, Steuerungsbedienfeld, kontextabhängige Taskleiste.
- Undo: Skript als eine Transaktion (`ENTIRE_SCRIPT`).
- IDML-Spezifikation nicht erhältlich; Aufbau nur aus Testdateien und Scribus-Importer.

## 6. Bibliotheken und Vorbilder (Teilberichte 05–11)
- **Moveable** (MIT, ES5-UMD 245 KB): Ziehen/Skalieren/Drehen/Einrasten inkl. «gleiche Abstände»; keine echte Gruppe, kein Undo, keine Z-Reihenfolge. Werkzeug hat das meiste schon selbst (s. 7).
- **Guides** (MIT, ES5-UMD 60 KB): Canvas-Lineal + ziehbare Hilfslinien.
- Konva, Fabric: Canvas, ES2015 → für contenteditable-Rahmen nicht passend; Gruppenmodell als Idee.
- **Fluent priority-overflow** (MIT, Vanilla): Band-Überlauf mit Priorität und «angeheftet». Kein Ribbon in Fluent; Kontextreiter selbst bauen.
- Docking: FlexLayout-Konzept «Border» (Liste, gewählter Index/−1, Breite, sichtbar) passt; dockview einzig einbettbar (404–565 KB, ES2015) → Empfehlung Eigenbau.
- eigenpal (Apache): Baum als einzige Wahrheit, Transaktions-Undo, Stilkaskade; canvas-editor (MIT): Messung mit Cache, inkrementeller Neusatz, Teilabbild-Undo; superdoc AGPL → nur lesen.
- Scribus (GPL, nur Konzept): Text gehört der Kette, Rahmen kennt nur erstes Zeichen/Ende; Neusetzen ab erstem ungültigem Rahmen; Übersatz nur am letzten; Undo als Transaktionen; Lineal mit Textmodus (Einzüge, Tabs).
- OOXML: dolanmiu/docx schreibt verkettete Textfelder und Gruppen (Konzept); PptxGenJS (eingebaut 3.12.0) kann **keine Gruppen** und kein fontScale.

## 7. Ist-Stand des Werkzeugs (Gesamttabelle + browser-ist, NICHT selbst nachgeprüft)
- **Vorhanden:** Freie Rahmen mit eigenen Blöcken; Drehen (15° mit Umschalt), Skalieren (Gegenecke fix), Ausrichten/Verteilen, Einrasten an Kanten/Mitten/Abständen mit Linien (6 px), Alt = frei; Gruppieren (Merkmal, Kinder in Seitenkoordinaten); Befehle getrennt von Platzierung (LW.befehl), aktiv()-Abfrage; Band als Daten mit Überlauf «Mehr» (ResizeObserver); Kontextreiter Objekt/Bild/Tabelle (nur Zweig `hybrid-bau`); Undo 200 Schritte, Teilabbilder geänderter Seiten, Gesten gebündelt; Seitenleiste mit Miniaturen, Ziehen; Navigation; Folienlayouts; Panel rechts folgt der Auswahl, Breite/Fixierung gemerkt; Schwebeleiste; Lineal oben (nur Anzeige, cm).
- **Teilweise:** Formatvorlagen (nur Absatz + direkt, Dialog statt Bereich, Folgevorlage nur fest); Master (einer, nur Präsentation); Überlauf je Seite statt Story («+mm»-Streifen, «Rest auf neue Seite» per Klick, nur ganze Blöcke); keepNext nur im Word-Export; Werkzeugleiste ohne Lang-Klick; Andocken nur Ein-/Zuklappen; DOM ist teils Quelle (Tippen wird zurückgelesen).
- **Fehlt:** Story-Modell und verkettete Rahmen; automatischer Textfluss; Witwen/Waisen, keepLines, Umbruchregeln im Editor; Zeichenvorlagen, basedOn-Vererbung, XOR, Abweichungs-«+», «Neu definieren»; Textumfluss; Ebenen und Ebenen-Panel; Auswahlbereich; Schnellzugriffsleiste; Raster, setzbare Hilfslinien, Hilfslinien aus dem Lineal; Lineal mit Einzügen/Tabs; Spiegeln; Gruppe mit eigenem Koordinatenraum; PPTX-Gruppen; AutoFit; Musterseiten mit Überschreiben; Grundlinienraster; Absatzsetzer; Verlaufsbedienfeld.
- Rund 256 von 529 Nummern sind «nicht anwendbar» (Dateiformat-, API- und Quellenaussagen). Stichprobe dazu offen.
- Lernpfad-Spalte grösstenteils «ungeprüft».

## 8. Offene Mängel auf `hybrid-bau` (Gegenprüfung, nicht nachgeprüft)
1. HOCH: Bild im Text verliert nach jedem Befehl Auswahl und Bildreiter; zweiter Klick änderte Formatvorlage «Standard» (14-band.js ~430–436).
2. MITTEL: gesperrtes Objekt – Knöpfe sehen aktiv aus; «Kopfzeile» ohne Ein/Aus-Zustand; «Kopfzeile wiederholen» führt «Tabelle teilen» aus.
3. NIEDRIG: Symbol «Ganz nach hinten», Menüs öffnen an der Schreibmarke, Panel verweist noch auf Rechtsklick, gesperrte Knöpfe statt ausgeblendet; Band bei 720 px eng.

## 9. Offene Fragen aus der Recherche (für Entscheide im Bauplan)
1. Zielbrowser: ES2015-Laufzeit-APIs erlaubt? 2. Lizenz des Editors (Konzept vs. Code aus MIT/Apache)? 3. **Fluss-Feinheit: ganze Absätze oder zeilenweise (Word teilt zeilenweise, gemessen)?** 4. Bearbeitung über eine Kette: contenteditable je Rahmen oder versteckte Eingabefläche? 5. IDML lesen/schreiben? Word-Export mit linkedTxbx? 6. PPTX-Gruppen: PptxGenJS nachbearbeiten oder eigener Export? 7. Undo ganz auf Befehle oder Hybrid? 8. Vorbild-Version/Plattform (Mac, Version 16.115.2 laut Auftrag)? 9. Netzfreigaben? 10. Vorbefund «nur Scribus».

## 10. Was die Leitung noch nicht selbst geprüft hat
- Keine Primärquelle selbst gelesen; Gesamttabelle nicht zeilenweise nachgeprüft (insb. «nicht anwendbar» und Lernpfad); Gegenprüfungsmängel nicht nachgestellt; `hybrid-bau` nicht gebaut/gesehen.
- Nichts davon ist ins Gedächtnis geschrieben (Davids Auftrag: kein Memory).

## 11. Nachtrag 28.11. (vor dem Komprimieren): HIER WEITERMACHEN
- Neu gesichert: `uebergabe/lernpfad-test.md` (Subagent, nicht nachgeprüft). Kernbefunde: Original 1:1 verliert Ungespeichertes bei «Neues Dokument» (mit Commit 0410a5a behoben, im Browser geprüft) und beim Neuladen (offen); «Bearbeitbar»: Überlauf ohne Warnung abgeschnitten, Textmarker geht beim Neuzeichnen verloren, Schriftgrösse/-art/Überschrift/Liste/Zentrieren tun still nichts, neue Seite «Kapitel» defekt, Auswahlrechteck wirkungslos; «Frei»: Überlauf ohne Hinweis.
- Die Sitzung «Hybrid-Vorschläge» behebt die Kontextreiter-Mängel selbst und belegt 14-band.js, 31-band.css, 13-objekte.js, 60-bilder.js: NICHT anfassen. Zweig `hybrid-bau` nicht zusammenführen ohne Davids Wort.
- Nächster Schritt: David entscheidet, ob zuerst committen oder Bauplan. Bauplan = Etappe 3 a–i (siehe Abschnitt 2), alle F001–F529 sichtbar (F-Nummern sind Aussagen des Rechercheberichts, siehe Abschnitt 1), lernpfad-test.md und gegenpruefung.md einbeziehen, danach Halt.
- Stand main auf GitHub: f7fef59 (M2–M4). Nicht committet: dieser Ordner, eine Belegt-Zeile der Hybrid-Sitzung in STAND.md.
