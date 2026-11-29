# Bestand der Bedienelemente: Leisten des Lernwerkzeugs

Stand: 29.11.2026. Reine Bestandsliste: nichts im Projekt geändert, nichts committet. Datei: `/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/knoepfe/bestand-leisten.md`.

**Belege je Zeile:** **gemessen** = in `rahmen.tsv` im Browser gesehen (nur der offene Reiter und die Ansicht, in der gemessen wurde). **gelesen** = im Quelltext gefunden, nicht im Browser gesehen (Zeilenangaben aus dem Quelltext des Stands 29.11.2026). Ein Eintrag ohne Zeile ist **vermutet**.

**Spalten:** Element (Id aus `rahmen.tsv` bzw. Quelle), Art (Knopf, Textfeld, Zahlenfeld, Schieberegler, Auswahlliste, Schalter), Name/Tooltip (Aria-Name bzw. Tooltip wie gemessen), Position grob (Pixel aus der Messung: x links nach rechts, y von oben), Sichtbar in (Ansichten aus `rahmen.tsv`), Quelle (Datei:Zeile, relativ zu `/home/user/lernwerkzeug`).

**Hinweis zur Messung:** Die Namen aus `rahmen.tsv` sind so gespeichert, wie sie gemessen wurden; zwei Namen sind dort gekürzt (Lupe-Tooltip) und wurden hier aus dem Quelltext ergänzt. Die Zeilen von `Seite` und `Folie` gehören je zur selben Funktion (Präsentation statt Dokument).


## 1. Kopfleiste (oben)

### Gemessen (rahmen.tsv)

| Element (Id) | Art | Name / Tooltip | Position grob (px) | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| lw-kopf-suche | Knopf | Befehle suchen | oben, Mitte (x 1142, y 15) | alle Ansichten (24) | src/js/16-rahmen.js:169 |
| lw-kopf-claude | Knopf | Claude-Hilfen | oben, rechts (x 1350, y 15) | alle Ansichten (24) | src/js/16-rahmen.js:178 |
| lw-kopf-hilfe | Knopf | Hilfe und Optionen | oben, rechts (x 1390, y 15) | alle Ansichten (24) | src/js/16-rahmen.js:164 |
| lw-neu-kopf | Knopf | Neues Dokument | oben, Mitte (x 649, y 15) | nur Bibliothek | src/js/16-rahmen.js:197 |
| lw-kopf-aktion | Knopf | Datei übernehmen | oben, Mitte (x 816, y 15) | nur Bibliothek | src/js/16-rahmen.js:199 |
| lw-pdfwerkstatt-kopf | Knopf | PDF-Werkstatt | oben, Mitte (x 991, y 15) | nur Bibliothek | src/js/16-rahmen.js:209 |
| lw-kopf | Knopf | Speichern | oben, links (x 63, y 17) | alle Editor-Ansichten (23) | src/js/16b-schnellzugriff.js:14-24 |
| lw-kopf | Knopf | Rückgängig | oben, links (x 93, y 17) | alle Editor-Ansichten (23) | src/js/16b-schnellzugriff.js:14-24 |
| lw-kopf | Knopf | Rückgängig-Verlauf öffnen | oben, links (x 121, y 19) | alle Editor-Ansichten (23) | src/js/16b-schnellzugriff.js:167 |
| lw-kopf | Knopf | Wiederholen | oben, links (x 139, y 17) | alle Editor-Ansichten (23) | src/js/16b-schnellzugriff.js:14-24 |
| lw-kopf | Knopf | Drucken | oben, links (x 169, y 17) | alle Editor-Ansichten (23) | src/js/16b-schnellzugriff.js:14-24 |
| lw-kopf | Knopf | Schnellzugriffsleiste anpassen | oben, links (x 201, y 17) | alle Editor-Ansichten (23) | src/js/16b-schnellzugriff.js:187 |
| lw-kopf | Knopf | Bibliothek | oben, Mitte (x 241, y 18) | alle Editor-Ansichten (23) | src/js/16-rahmen.js:95-98 (Pfad) |
| lw-kopf | Knopf | Dokument «Probe Dok» | oben, Mitte (x 319, y 18) | nur Dokument (7) | src/js/16-rahmen.js:120 (dokumentKnopf) |
| lw-kopf | Knopf | Bearbeiten | oben, Mitte (x 588, y 18) | alle Editor-Ansichten (23) | src/rest/20-geruest.html:67 |
| lw-kopf | Knopf | Vorschau Lernende | oben, Mitte (x 695, y 18) | alle Editor-Ansichten (23) | src/rest/20-geruest.html:68 |
| lw-kopf-export | Knopf | Exportieren | oben, Mitte (x 1030, y 15) | alle Editor-Ansichten (23) | src/js/16-rahmen.js:214 |
| lw-kopf | Knopf | Dokument «Probe Pres» | oben, Mitte (x 319, y 18) | Präsentation oder Lernpfad (8) | src/js/16-rahmen.js:120 (dokumentKnopf) |
| lw-kopf | Knopf | Dokument «Probe LP» | oben, Mitte (x 319, y 18) | Präsentation oder Lernpfad (8) | src/js/16-rahmen.js:120 (dokumentKnopf) |

### Nur gelesen (nicht gemessen)

| Element (Id) | Art | Name / Tooltip | Position grob | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| lw-kopf-zurueck | Knopf | Zurück zu «Dokumentname» (gekürzt auf 28 Zeichen) | Kopf, Mitte | Bibliothek, Funktionsverzeichnis, Export | src/js/16-rahmen.js:193 |
| lw-vorlesen-kopf | Knopf | Vorlesen | Kopf, rechts neben Exportieren (nur wenn Befehl da) | Editor (Bearbeiten und Lernende) | src/js/16-rahmen.js:212 |
| lw-uebernehmen-Menü | Knopf mit Menü | Datei übernehmen: Word-Datei (.docx), PowerPoint-Datei (.pptx), HTML-Dossier (.html), Projektdatei des Lernwerkzeugs | Kopf, Mitte | Bibliothek | src/js/16-rahmen.js:199-207 (Menü 200-204) |
| lw-kopf-hilfe-Menü | Menü | Hilfe und Optionen (Inhalt des Menüs nicht gelesen) | Kopf, rechts | alle | src/js/16-rahmen.js:164 |
| lw-pfad-Bibliothek | Knopf | Bibliothek (Pfad, nur ausserhalb der Bibliothek) | Kopf, links | Editor, Export, Funktionsverzeichnis | src/js/16-rahmen.js:95-102 |
| lw-pfad-Dokument | Knopf | Dokumentname (Pfad, Titel gekürzt) | Kopf, links | Editor | src/js/16-rahmen.js:120 (dokumentKnopf) |
| lw-modus-Lernende | Schalter (Segment) | Vorschau Lernende | Kopf, Mitte | Editor | src/rest/20-geruest.html:66-68 (gemessen als Zeile «Vorschau Lernende») |
| lw-vorschau-zurueck | Knopf | Zurück zum Bearbeiten | Streifen unter dem Band | nur Modus Lernende | src/rest/20-geruest.html:91-94 |
| Schnellzugriff-Wahl (optional) | Knöpfe, nur wenn im Menü gewählt | Als PDF speichern; Sichern und Fassungen; Projektdatei speichern; Neue Seite / Folie; Suchen und Ersetzen | Kopf, links (Schnellzugriffsleiste) | Editor | src/js/16b-schnellzugriff.js:12-22 |


## 2. Seitenleiste (links)

### Gemessen (rahmen.tsv)

| Element (Id) | Art | Name / Tooltip | Position grob (px) | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| lw-seitenleiste | Knopf | Seitenbereich fixieren | mittlere Höhe, links (x 160, y 200) | alle Editor-Ansichten (23) | src/rest/20-geruest.html:98 |
| lw-seitenleiste | Knopf | Seitenbereich zuklappen | mittlere Höhe, links (x 188, y 200) | alle Editor-Ansichten (23) | src/rest/20-geruest.html:99 |
| lw-seitenleiste | Knopf | Seiten | mittlere Höhe, links (x 21, y 233) | Dokument und Lernpfad (15) | src/js/11-seiten.js:483; src/rest/20-geruest.html:101 |
| lw-seitenleiste | Knopf | Gliederung | mittlere Höhe, links (x 69, y 233) | alle Editor-Ansichten (23) | src/js/11-seiten.js:484; src/js/54-navigation.js:9-31 |
| lw-seitenleiste | Knopf | Suchen | mittlere Höhe, links (x 116, y 233) | alle Editor-Ansichten (23) | src/js/11-seiten.js:485; src/js/54b-navigation-suchen.js:67-124 |
| lw-seitenleiste | Knopf | Ziele | mittlere Höhe, links (x 164, y 233) | alle Editor-Ansichten (23) | src/js/11-seiten.js:486, 561-563 |
| lw-seitenleiste | Knopf | Seite 1, Textseite | mittlere Höhe, links (x 20, y 272) | nur Dokument (7) | src/js/11-seiten.js (Seitenkarte, Liste) |
| lw-seitenleiste | Knopf | Aktionen für Seite 1 | mittlere Höhe, links (x 178, y 292) | Dokument und Lernpfad (15) | src/js/11-seiten.js:169 |
| lw-seitenleiste-fuss | Knopf | Neue Seite | mittlere Höhe, links (x 18, y 781) | Dokument und Lernpfad (15) | src/js/11-seiten.js:637 |
| lw-seitenleiste-fuss | Knopf | Aus Vorlage | unten, links (x 18, y 816) | Dokument und Lernpfad (15) | src/js/11-seiten.js:641 |
| lw-seitenleiste-fuss | Knopf | Sortieren | unten, links (x 135, y 816) | alle Editor-Ansichten (23) | src/js/11-seiten.js:644 |
| lw-seitenleiste | Knopf | Folien | mittlere Höhe, links (x 21, y 233) | Präsentation oder Lernpfad (8) | src/js/11-seiten.js:483 (Seiten/Folien-Reiter); src/rest/20-geruest.html:101 |
| lw-seitenleiste | Knopf | Folie 1, Titelfolie, mit Hinweis | mittlere Höhe, links (x 20, y 272) | Präsentation oder Lernpfad (8) | src/js/11-seiten.js (Seitenkarte, Liste) |
| lw-seitenleiste | Knopf | Aktionen für Folie 1 | mittlere Höhe, links (x 180, y 282) | Präsentation oder Lernpfad (8) | src/js/11-seiten.js:169 |
| lw-seitenleiste-fuss | Knopf | Neue Folie | unten, links (x 18, y 816) | Präsentation oder Lernpfad (8) | src/js/11-seiten.js:637 |
| lw-seitenleiste | Knopf | Seite 1: Start, Start | mittlere Höhe, links (x 20, y 272) | Präsentation oder Lernpfad (8) | src/js/11-seiten.js (Seitenkarte, Liste) |

### Nur gelesen (nicht gemessen)

| Element (Id) | Art | Name / Tooltip | Position grob | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| Zone «Seiten» (zugeklappt) | Knopf | Seiten, Gliederung und Ziele öffnen (Text «Seiten») | links am Rand, wenn Seitenleiste zu | Editor | src/rest/20-geruest.html:110 |
| Gliederung: Suchfeld | Textfeld (Suche) | Überschriften suchen / Überschriften filtern | oben in der Gliederung | Gliederung (Dokument, Präsentation) | src/js/54-navigation.js:21 |
| Gliederung: Abschnitt nach oben | Knopf | Abschnitt nach oben | unten in der Gliederung | Gliederung | src/js/54-navigation.js:24 |
| Gliederung: Abschnitt nach unten | Knopf | Abschnitt nach unten | unten in der Gliederung | Gliederung | src/js/54-navigation.js:25 |
| Gliederung: Eintrag | Knopf (Baum) | Überschriftentext, Seite N | Liste | Gliederung | src/js/54-navigation.js:160-162 |
| Suchen: Suchfeld | Textfeld | Im Dokument suchen | oben im Reiter Suchen | Editor | src/js/54b-navigation-suchen.js:75-79 |
| Suchen: Ersetzen durch | Textfeld | Ersetzen durch | Reiter Suchen | Editor | src/js/54b-navigation-suchen.js:84-88 |
| Suchen: Vorheriger Treffer | Knopf | Vorheriger Treffer | Reiter Suchen | Editor | src/js/54b-navigation-suchen.js:94 |
| Suchen: Nächster Treffer | Knopf | Nächster Treffer | Reiter Suchen | Editor | src/js/54b-navigation-suchen.js:95 |
| Suchen: Ersetzen | Knopf | Ersetzen | Reiter Suchen | Editor | src/js/54b-navigation-suchen.js:96 |
| Suchen: Alle ersetzen | Knopf | Alle ersetzen | Reiter Suchen | Editor | src/js/54b-navigation-suchen.js:97 |
| Suchen: Gross-/Kleinschreibung | Schalter | Gross-/Kleinschreibung | Reiter Suchen | Editor | src/js/54b-navigation-suchen.js:99-102 |
| Suchen: Ganzes Wort | Schalter | Ganzes Wort | Reiter Suchen | Editor | src/js/54b-navigation-suchen.js:100-103 |
| Suchen: Trefferliste | Liste (Knöpfe je Treffer) | Treffer mit Seitenzahl | Reiter Suchen, unten | Editor | src/js/54b-navigation-suchen.js:224-230 |
| Ziele: Lernziele | Liste (Text) | Lernziele des Dokuments (Knöpfe im Dialog nicht gelesen) | Reiter Ziele | Editor | src/js/11-seiten.js:561-563 |
| Seitenkarte: Aktionen | Knopf mit Menü | Aktionen für Seite N / Folie N (Menü nicht gelesen) | in jeder Seitenkarte | Editor | src/js/11-seiten.js:169 |
| Reiter Seiten/Gliederung/Suchen/Ziele | Reiter (role tab, Tastatur) | Seiten, Gliederung, Suchen, Ziele (Präsentation: Folien) | oben in der Seitenleiste | Editor | src/js/11-seiten.js:481-503 |


## 3. Werkzeugleiste (links neben der Blattfläche)

### Gemessen (rahmen.tsv)

| Element (Id) | Art | Name / Tooltip | Position grob (px) | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| lw-werkzeugleiste | Knopf | Auswahl (V) | mittlere Höhe, Mitte (x 246, y 208) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:138 |
| lw-werkzeugleiste | Knopf | Text bearbeiten (T) · Gedrückt halten für Untermenü | mittlere Höhe, Mitte (x 246, y 235) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:119, 139 |
| lw-werkzeugleiste | Knopf | Form zeichnen: Rechteck · Gedrückt halten für Untermenü | mittlere Höhe, Mitte (x 246, y 262) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:111-116, 140; src/js/58c-zeichenwerkzeuge.js:75-100 |
| lw-werkzeugleiste | Knopf | Stift: Vorführung mit Stift starten | mittlere Höhe, Mitte (x 246, y 289) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:141 |
| lw-werkzeugleiste | Knopf | Bild einfügen | mittlere Höhe, Mitte (x 246, y 322) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:143 |
| lw-werkzeugleiste | Knopf | Leere Seite einfügen: Umschalt öffnet die Seitenvorlagen | mittlere Höhe, Mitte (x 246, y 349) | Dokument und Lernpfad (15) | src/js/58-werkzeugleiste.js:144 |
| lw-werkzeugleiste | Knopf | Format übertragen | mittlere Höhe, Mitte (x 246, y 382) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:146 |
| lw-werkzeugleiste | Knopf | Lupe (Z): Klick vergrössert, Alt-Klick verkleinert · Gedrückt halten für Untermenü | mittlere Höhe, Mitte (x 246, y 415) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:124, 148 |
| lw-werkzeugleiste | Knopf | Fotos zeigen | mittlere Höhe, Mitte (x 246, y 448) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Illustrationen zeigen | mittlere Höhe, Mitte (x 246, y 475) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Icons zeigen | mittlere Höhe, Mitte (x 246, y 502) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Piktogramme zeigen | mittlere Höhe, Mitte (x 246, y 529) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Emojis zeigen | mittlere Höhe, Mitte (x 246, y 556) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Figuren zeigen | mittlere Höhe, Mitte (x 246, y 583) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Formen zeigen | mittlere Höhe, Mitte (x 246, y 610) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Schaubilder zeigen | mittlere Höhe, Mitte (x 246, y 637) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Diagramme zeigen | mittlere Höhe, Mitte (x 246, y 664) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Muster zeigen | mittlere Höhe, Mitte (x 246, y 691) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Farben zeigen | mittlere Höhe, Mitte (x 246, y 718) | alle Editor-Ansichten (23) | src/js/58-werkzeugleiste.js:154-157, 162-163 |
| lw-werkzeugleiste | Knopf | Leere Folie einfügen | mittlere Höhe, Mitte (x 246, y 349) | Präsentation oder Lernpfad (8) | src/js/58-werkzeugleiste.js:144 |

### Nur gelesen (nicht gemessen)

Die Werkzeuge sind eine Liste (`58-werkzeugleiste.js`). Die Unterwerkzeuge erscheinen beim Gedrückt-Halten als Menü (Flyout, `58c-zeichenwerkzeuge.js`).

| Element (Id) | Art | Name / Tooltip | Position grob | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| Text (Gruppe, Untermenü) | Knopf mit Menü | Text bearbeiten (T), Textrahmen zeichnen, Lücke (U) | Werkzeugzeile, wie «Text» | Editor | src/js/58-werkzeugleiste.js:119-121, 139 |
| Form (Gruppe, Untermenü) | Knopf mit Menü | Rechteck, Abgerundetes Rechteck, Dreieck, Ellipse, Linie, Linie mit Pfeil; «Alle Formen …» | Werkzeugzeile | Editor | src/js/58-werkzeugleiste.js:111-116, 140, 215 |
| Lupe (Gruppe, Untermenü) | Knopf mit Menü | Lupe (Z), Hand (H) | Werkzeugzeile | Editor | src/js/58-werkzeugleiste.js:124-125, 148 |
| Abstandsgriff | Griff (Zieh- und Pfeilsteuerung) | Abstand zum nächsten Block | erscheint bei Lücke | Editor | src/js/58-werkzeugleiste.js:525-527 |


## 4. Bereich rechts (Reiter)

### Gemessen (rahmen.tsv)

| Element (Id) | Art | Name / Tooltip | Position grob (px) | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| lw-panel | Knopf | Rechten Bereich fixieren | mittlere Höhe, rechts (x 1370, y 200) | alle Editor-Ansichten (23) | src/rest/20-geruest.html:125-126 |
| lw-panel | Knopf | Rechten Bereich zuklappen | mittlere Höhe, rechts (x 1398, y 200) | alle Editor-Ansichten (23) | src/rest/20-geruest.html:125-126 |
| lw-panel-reiter-eigenschaften | Knopf | Eigenschaften | mittlere Höhe, rechts (x 1251, y 233) | alle Editor-Ansichten (23) | src/js/17b-bereiche.js:55; src/js/17-panel.js:282-283 |
| lw-panel-reiter-hinweise | Knopf | Hinweise | mittlere Höhe, rechts (x 1277, y 233) | alle Editor-Ansichten (23) | src/js/17b-bereiche.js:56; src/js/17-panel.js:282-283 |
| lw-panel-reiter-formatvorlagen | Knopf | Formatvorlagen | mittlere Höhe, rechts (x 1303, y 233) | alle Editor-Ansichten (23) | src/js/17c-bereich-formatvorlagen.js:197-205 |
| lw-panel-reiter-auswahl | Knopf | Auswahl | mittlere Höhe, rechts (x 1329, y 233) | alle Editor-Ansichten (23) | src/js/17d-bereich-auswahl.js:403-411 |
| lw-panel-reiter-verlauf | Knopf | Verlauf | mittlere Höhe, rechts (x 1355, y 233) | alle Editor-Ansichten (23) | src/js/17e-bereich-verlauf.js:76-84 |
| lw-panel-reiter-claude | Knopf | Claude-Hilfen | mittlere Höhe, rechts (x 1381, y 233) | alle Editor-Ansichten (23) | src/js/17b-bereiche.js:57; src/js/92-hilfe.js:518 |
| lw-panel-reiter-vaults | Knopf | Vaults | mittlere Höhe, rechts (x 1407, y 233) | alle Editor-Ansichten (23) | src/js/17b-bereiche.js:58; src/js/31-vault-suche.js:859 |
| lw-panel-vorlage | Auswahlliste | Auswahlliste; Optionen: Titel, Überschrift 1-3, Standard, Hinweis, Zitat, Folien | mittlere Höhe, rechts (x 1258, y 432) | Dokument und Lernpfad (15) | src/js/17-panel.js:64 |
| lw-panel-inhalt | Knopf | Keine | mittlere Höhe, rechts (x 1261, y 492) | Dokument und Lernpfad (15) | src/js/17-panel.js:68 |
| lw-panel-inhalt | Knopf | Punkte | mittlere Höhe, rechts (x 1311, y 492) | Dokument und Lernpfad (15) | src/js/17-panel.js:68 |
| lw-panel-inhalt | Knopf | Nummern | mittlere Höhe, rechts (x 1361, y 492) | Dokument und Lernpfad (15) | src/js/17-panel.js:68 |
| lw-panel-inhalt | Knopf | Links | mittlere Höhe, rechts (x 1261, y 551) | Dokument und Lernpfad (15) | src/js/17-panel.js:79 |
| lw-panel-inhalt | Knopf | Mitte | mittlere Höhe, rechts (x 1311, y 551) | Dokument und Lernpfad (15) | src/js/17-panel.js:79 |
| lw-panel-inhalt | Knopf | Rechts | mittlere Höhe, rechts (x 1361, y 551) | Dokument und Lernpfad (15) | src/js/17-panel.js:79 |
| lw-panel-titel | Textfeld | Probe Dok | mittlere Höhe, rechts (x 1258, y 649) | nur Dokument (7) | src/js/17-panel.js:122 |
| lw-panel-inhalt | Zahlenfeld | 20 | unten, rechts (x 1258, y 814) | nur Dokument (7) | src/js/17-panel.js:140-148 (Seitenränder) bzw. nicht zugeordnet |
| lw-panel-layout | Auswahlliste | Auswahlliste; Optionen: Titelfolie, Titel und Inhalt, Nur Titel, Zwei Inhalte, Abschnittstitel, Leer | mittlere Höhe, rechts (x 1258, y 649) | Präsentation oder Lernpfad (8) | src/js/17-panel.js:117 |
| lw-panel-titel | Textfeld | Probe Pres | mittlere Höhe, rechts (x 1258, y 748) | Präsentation oder Lernpfad (8) | src/js/17-panel.js:122 |
| lw-panel-titel | Textfeld | Probe LP | mittlere Höhe, rechts (x 1258, y 432) | Präsentation oder Lernpfad (8) | src/js/17-panel.js:122 |
| lw-panel-inhalt | Zahlenfeld | 0 | mittlere Höhe, rechts (x 1258, y 597) | Präsentation oder Lernpfad (8) | src/js/17-panel.js:140-148 (Seitenränder) bzw. nicht zugeordnet |

### Nur gelesen (nicht gemessen)

Die sieben Reiter sind in `17b-bereiche.js` registriert (Reihenfolge nach Priorität). Gemessen war nur der Reiter «Eigenschaften» (bei Dokument, Lernpfad und Präsentation). Die übrigen sechs Reiter sind hier gelesen.

**Reiterinhalte (gelesen):**

| Element (Id) | Art | Name / Tooltip | Position grob | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| Hinweis: Zeigen | Knopf (je Hinweis) | Zeigen | Hinweiskachel | Hinweise, Export | src/js/17-panel.js:16 |
| Hinweis: Abhilfe | Knopf (je Hinweis, wenn es eine gibt) | Text der Abhilfe | Hinweiskachel | Hinweise, Export | src/js/17-panel.js:20 |
| Formatvorlagen: verwalten | Knopf | Formatvorlagen verwalten … | Aktionszeile | Editor (Absatz) | src/js/17c-bereich-formatvorlagen.js:100-107 |
| Formatvorlagen: Formatierung löschen | Knopf | Formatierung löschen | Aktionszeile | Editor (Absatz) | src/js/17c-bereich-formatvorlagen.js:110-121 |
| Formatvorlagen: Abweichungen löschen | Knopf (nur bei Abweichung) | Abweichungen löschen | Aktionszeile | Editor (Absatz) | src/js/17c-bereich-formatvorlagen.js:126 |
| Formatvorlagen: Neu definieren | Knopf (nur bei Abweichung) | Neu definieren | Aktionszeile | Editor (Absatz) | src/js/17c-bereich-formatvorlagen.js:126 |
| Formatvorlagen: Filter | Auswahlliste | Liste: Empfohlen / Liste: Alle | über der Liste | Editor (Absatz) | src/js/17c-bereich-formatvorlagen.js:137-139 |
| Formatvorlagen: Vorlage | Knopf (je Vorlage) | Vorlagenname (Titel: «zuweisen» oder Hinweis) | Liste | Editor (Absatz) | src/js/17c-bereich-formatvorlagen.js:155-165 |
| Auswahl: Fussleiste | Knöpfe | Eine Ebene nach vorn; Eine Ebene nach hinten; Sperren / Entsperren; Ebene hinzufügen; Auswahl auf die aktive Ebene legen (nur mit Ebenen) | unten im Reiter | Editor | src/js/17d-bereich-auswahl.js:380-387 |
| Auswahl: alle ein- oder ausblenden | Knopf | Alle ein- oder ausblenden | Kopfzeile der Liste | Editor | src/js/17d-bereich-auswahl.js:240-243 |
| Auswahl: Objektzeile Name | Knopf | Name des Objekts (Zusatz: Gruppe, gesperrt, fest, ausgeblendet) | Liste | Editor | src/js/17d-bereich-auswahl.js:314-325 |
| Auswahl: Objektzeile Ausblenden | Knopf (Auge) | Name einblenden / ausblenden | Liste | Editor | src/js/17d-bereich-auswahl.js:185-189 |
| Auswahl: Objektzeile Sperren | Knopf (Schloss) | Name sperren / entsperren | Liste | Editor | src/js/17d-bereich-auswahl.js:327-330 |
| Auswahl: Ebene wählen | Knopf | Zur aktiven Ebene machen (Doppelklick: umbenennen) | Ebenenzeile | Editor | src/js/17d-bereich-auswahl.js:260-262 |
| Auswahl: Ebene sperren | Knopf | Ebene sperren / entsperren | Ebenenzeile | Editor | src/js/17d-bereich-auswahl.js:277-279 |
| Auswahl: Ebene druckbar | Knopf | Ebene druckbar / aus Druck und PDF | Ebenenzeile | Editor | src/js/17d-bereich-auswahl.js:282-284 |
| Auswahl: Name-Eingabe | Textfeld | Neuer Name (beim Umbenennen) | Ebenen- oder Objektzeile | Editor | src/js/17d-bereich-auswahl.js:145 |
| Verlauf: Schritt | Knopf (je Schritt, Ursprung zuerst) | Titel des Schritts, Zeit, aktueller Stand, rückgängig gemacht | Liste | Editor | src/js/17e-bereich-verlauf.js:22-57 |
| Verlauf: Stand | Text | Schritt n von m Schritten | unten | Editor | src/js/17e-bereich-verlauf.js:60 |
| Claude: Grammatik prüfen | Knopf (Kachel) | Grammatik prüfen | Kachel | Editor | src/js/92-hilfe.js:500-502, 524-528 |
| Claude: Synonyme suchen | Knopf (Kachel) | Synonyme suchen | Kachel | Editor | src/js/92-hilfe.js:503-505, 524-528 |
| Claude: Übersetzen | Knopf (Kachel) | Übersetzen | Kachel | Editor | src/js/92-hilfe.js:506-508, 524-528 |
| Claude: Schalter | Schalter (Kästchen) | Claude-Hilfen ein | unten im Reiter | Editor | src/js/92-hilfe.js:535-538 |
| Vaults: Vault wählen | Knöpfe (Pillen) | BFS, Didaktik, Aufgaben, Alle | oben | Editor | src/js/31-vault-suche.js:720, 869-871 |
| Vaults: Suche | Textfeld (Suche) | Im Vault suchen, Suchen … | oben | Editor | src/js/31-vault-suche.js:868 |
| Vaults: Einlesen | Knopf | Einlesen | Statuskachel | Editor | src/js/31-vault-suche.js:883 |
| Vaults: Ordner ändern | Knopf | Ordner ändern | Statuskachel | Editor | src/js/31-vault-suche.js:883 |
| Vaults: Abbrechen | Knopf | Abbrechen | Statuskachel | Editor | src/js/31-vault-suche.js:883 |
| Vaults: An der Schreibmarke einfügen | Knopf (Haupt) | An der Schreibmarke einfügen | unten | Editor | src/js/31-vault-suche.js:888 |
| Vaults: Als Zitat einfügen | Knopf | Als Zitat einfügen | unten | Editor | src/js/31-vault-suche.js:888 |

**Eigenschaften (gelesen, nur die Teile ausserhalb der Messung):**

| Element (Id) | Art | Name / Tooltip | Position grob | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| Absatz: Liste | Knopf (Segment) | Keine, Punkte, Nummern (gemessen als Zeile) | Kachel Absatz | Dokument, Lernpfad | src/js/17-panel.js:67-77 |
| Absatz: Ausrichtung | Knopf (Segment) | Links, Mitte, Rechts (gemessen) | Kachel Absatz | Dokument, Lernpfad | src/js/17-panel.js:78-84 |
| Objekt: Alternativtext | Textfeld | Alternativtext (für Vorleseprogramme) | Kachel Objekt | Editor (nur einzelnes Objekt, kein Text) | src/js/17-panel.js:101-103 |
| Objekt: Lage und Grösse | Knopf | Lage und Grösse … | Kachel Objekt | Editor | src/js/17-panel.js:105 |
| Objektformat | Teil aus anderem Modul | Objektformat (13i-objektformate.js, nicht gelesen) | Kachel Objekt | Editor | src/js/17-panel.js:107-109 |
| Rahmenstil | Teil aus anderem Modul | Füllung, Kontur, Radius, Deckkraft (13c-rahmenstil.js, nicht gelesen) | Kachel Objekt | Editor (Text- und Bildrahmen) | src/js/17-panel.js:110-113 |
| Seitenränder: Oben, Unten, Links, Rechts | Zahlenfelder | Oben (mm) usw. (gemessen: ein Feld «20» und ein Feld «0»; die Zuordnung ist nicht geprüft) | Kachel Dokument | Dokument (mehrere Abschnitte) | src/js/17-panel.js:139-148 |
| Abschnitt | Auswahlliste | Abschnitt N (nur bei mehreren Abschnitten) | Kachel Dokument | Dokument | src/js/17-panel.js:154-155 |
| Wie vorheriger Abschnitt (Ränder) | Schalter | Wie vorheriger Abschnitt | Kachel Dokument | Dokument | src/js/17-panel.js:159-168 |
| Seitenformat: Hoch / Quer | Knopf (Segment) | Hoch, Quer | Kachel Dokument | Dokument (mehrere Abschnitte) | src/js/17-panel.js:177-194 |
| Wie vorheriger Abschnitt (Format) | Schalter | Wie vorheriger Abschnitt | Kachel Dokument | Dokument | src/js/17-panel.js:197-206 |
| Titel | Textfeld | Titel (gemessen) | Kachel Dokument | alle | src/js/17-panel.js:122 |


### Reiter-Struktur und Streifen (gelesen)

| Element (Id) | Art | Name / Tooltip | Position grob | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| Streifen rechts (ein Knopf je Reiter) | Knöpfe (dynamisch, mit Zähler bei Hinweisen) | Eigenschaften öffnen, Hinweise öffnen, Formatvorlagen öffnen, … (je Reiter «NAME öffnen») | senkrecht am rechten Rand, wenn zugeklappt | Editor | src/js/17b-bereiche.js:112-158 |
| Reiterknopf: Doppelklick | Geste | Reiter unten andocken / schliessen (zweiter Bereich) | Reiterzeile | Editor | src/js/17-panel.js:290-295 |
| Reiterknopf: Rechtsklick-Menü | Menü | Oben anzeigen; Unten andocken / Unten schliessen; Bereich zuklappen | Reiterzeile | Editor | src/js/17-panel.js:296-306 |
| Unten-Bereich: Schliessen | Knopf | «NAME unten schliessen» | Kopf des unteren Bereichs | Editor (bei Stapeln) | src/js/17b-bereiche.js:252-258 |
| Teiler (Höhe) | Griff (Trennlinie) | Höhe zwischen oberem und unterem Bereich anpassen | zwischen den Bereichen | Editor (bei Stapeln) | src/js/17b-bereiche.js:181-188 |
| Lasche (zugeklappt) | Knopf | Rechten Bereich öffnen | rechter Rand | Editor, wenn zugeklappt | src/rest/20-geruest.html:153 |


## 5. Statusleiste (unten)

### Gemessen (rahmen.tsv)

| Element (Id) | Art | Name / Tooltip | Position grob (px) | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| lw-status-zaehler | Knopf | Wörter und Zeichen genauer anzeigen | unten, Mitte (x 655, y 866) | alle Editor-Ansichten (23) | src/js/33-zaehlen.js:107 |
| lw-status-pruef | Knopf | Prüfsprache einstellen | unten, Mitte (x 733, y 866) | alle Editor-Ansichten (23) | src/js/19b-statusleiste.js:89-97 |
| lw-status-pruef | Knopf | Barrierefreiheit prüfen | unten, Mitte (x 830, y 866) | alle Editor-Ansichten (23) | src/js/19b-statusleiste.js:89-97 |
| lw-status-ansicht | Knopf | Seitenansicht (Bearbeiten) | unten, Mitte (x 958, y 866) | Dokument und Lernpfad (15) | src/js/19b-statusleiste.js:36-39 (Folie) bzw. 41-43 (Seite) |
| lw-status-ansicht | Knopf | Seiten sortieren | unten, Mitte (x 984, y 866) | Dokument und Lernpfad (15) | src/js/19b-statusleiste.js:36-39 (Folie) bzw. 41-43 (Seite) |
| lw-status-ansicht | Knopf | Navigationsbereich | unten, Mitte (x 1010, y 866) | Dokument und Lernpfad (15) | src/js/19b-statusleiste.js:36-39 (Folie) bzw. 41-43 (Seite) |
| lw-status-zoom | Knopf | Verkleinern | unten, Mitte (x 1051, y 866) | alle Editor-Ansichten (23) | src/js/19b-statusleiste.js:110 |
| lw-status-zoom | Schieberegler | Zoom in Prozent | unten, Mitte (x 1079, y 869) | alle Editor-Ansichten (23) | src/js/19b-statusleiste.js:116-122 |
| lw-status-zoom | Knopf | Vergrössern | unten, Mitte (x 1167, y 866) | alle Editor-Ansichten (23) | src/js/19b-statusleiste.js:129 |
| lw-status-zoom-wert | Zahlenfeld | Zoom in Prozent | unten, Mitte (x 1193, y 866) | alle Editor-Ansichten (23) | src/js/19b-statusleiste.js:135 |
| lw-status-zoom | Knopf | Zoom auf 100 % setzen | unten, rechts (x 1255, y 866) | alle Editor-Ansichten (23) | src/js/19b-statusleiste.js:151 |
| lw-status-zoom | Knopf | Seite einpassen | unten, rechts (x 1281, y 866) | alle Editor-Ansichten (23) | src/js/19b-statusleiste.js:157 |
| lw-status-zoom | Knopf | Hintergrundstimmung wechseln, jetzt Abend | unten, rechts (x 1307, y 866) | alle Editor-Ansichten (23) | src/js/19b-statusleiste.js:163 |
| lw-status-ansicht | Knopf | Normalansicht | unten, Mitte (x 958, y 866) | Präsentation oder Lernpfad (8) | src/js/19b-statusleiste.js:36-39 (Folie) bzw. 41-43 (Seite) |
| lw-status-ansicht | Knopf | Foliensortierung | unten, Mitte (x 984, y 866) | Präsentation oder Lernpfad (8) | src/js/19b-statusleiste.js:36-39 (Folie) bzw. 41-43 (Seite) |
| lw-status-ansicht | Knopf | Bildschirmpräsentation starten | unten, Mitte (x 1010, y 866) | Präsentation oder Lernpfad (8) | src/js/19b-statusleiste.js:36-39 (Folie) bzw. 41-43 (Seite) |

### Nur gelesen (nicht gemessen)

Keine weiteren Knöpfe im Code. Die Statusleiste hat drei Textfelder ohne Bedienung (`lw-status-speicher`, `lw-status-auswahl`, `lw-status-ort`; `src/rest/20-geruest.html:141-148`) und die Zählung «Wörter und Zeichen» als Knopf (gemessen). Die Ansichtsknöpfe wechseln je nach Dokumentart (gemessen: Seite bzw. Präsentation).

Verborgen, aber im Code: die Zoomleiste aus `19-zoomleiste.js` (siehe unten).

### Verborgene Zoomleiste (19-zoomleiste.js): nicht sichtbar

Die schwebende Zoom-Pille `#lw-zoomleiste` ist per CSS ausgeblendet, sobald `body.lw-status-neu` gesetzt ist (`src/css/11c-statusleiste.css:5`, gesetzt in `19b-statusleiste.js:183`). Die Knöpfe existieren noch und doppeln die Statusleiste:

| Element (Id) | Art | Name / Tooltip | Position grob | Sichtbar in | Quelle (Datei:Zeile) |
|---|---|---|---|---|---|
| lw-zoom-minus | Knopf | Verkleinern | (verborgen) | keine | src/js/19-zoomleiste.js:23 |
| lw-zoom-wert | Knopf | Zoomwert, Tooltip «Auf 100 % setzen» | (verborgen) | keine | src/js/19-zoomleiste.js:24 |
| lw-zoom-plus | Knopf | Vergrössern | (verborgen) | keine | src/js/19-zoomleiste.js:25 |
| lw-zoom-einpassen | Knopf | Einpassen: ganzes Blatt zeigen | (verborgen) | keine | src/js/19-zoomleiste.js:26, 29 |
| lw-zoom-stimmung | Knopf | Stimmung | (verborgen) | keine | src/js/19-zoomleiste.js:27 |


---

## Zählung je Bereich

Zeilen = Zeilen in `rahmen.tsv` (ohne Band). «Funktionen» fasst Zeilen zusammen, die dieselbe Funktion sind (Seite/Folie, Ansichtsvarianten, Dokument/Lernpfad).

| Bereich | Zeilen gemessen | Funktionen gemessen (ca.) | Nur gelesen (ca. Knöpfe und Felder) |
|---|---|---|---|
| Kopfleiste | 19 | 17 | 9 |
| Seitenleiste | 16 | 11 | 16 (Gliederung 3, Suchen 11, Ziele 1, Seitenkarte/Reiter 2) |
| Werkzeugleiste | 20 | 19 | 11 (Flyouts Text 3, Form 6 plus «Alle Formen», Lupe 2; Material-Menüs nicht gelesen) |
| Bereich rechts | 22 | 16 | 42 (Reiter-Inhalte der 6 nicht offenen Reiter und Streifen; Eigenschaften-Teile) |
| Statusleiste | 16 | 13 | 0 sichtbar (verborgene Zoomleiste: 5 Knöpfe) |
| Bibliothek (Startbildschirm) | nicht gemessen | - | ca. 26 (Filter 7, Karte 9, Papierkorb 4, Dialoge 2, Leerzustand 1, Kopf 3) |
| **Summe** | **93** | **76** | **ca. 110** |

Band (`lw-band-*`, 12 Zeilen) ist nicht gezählt, weil es nicht im Auftrag liegt.

---

## Nur auflisten (nicht bewertet)

### A. Dasselbe tut ein anderes Element

| Funktion | Stellen (Element, Ort, Quelle) |
|---|---|
| Suchen | Befehle suchen (Kopf, `16-rahmen.js:169`); Suchen und Ersetzen (Schnellzugriff optional, `16b-schnellzugriff.js:22`; Band «Suchen», `14c-band-daten.js:349`, `14f-band-praesentation.js:480`); Reiter «Suchen» (Seitenleiste, `11-seiten.js:485`, `54b-navigation-suchen.js`); Suchfeld im Funktionsverzeichnis (`50-funktionen.js:114`); alte Such-Leiste (`32-suchen.js:311`, die laut Kommentar `344` der Navigationsbereich übernimmt, wenn geladen); Bibliothek-Suche (`41-bibliothek-plus.js:278`); Vault-Suche (`31-vault-suche.js:868`); Gliederungsfilter (`54-navigation.js:21`) |
| Zoom | Statusleiste (`19b-statusleiste.js:109-166`) und verborgene Zoomleiste (`19-zoomleiste.js:23-27`, per CSS ausgeblendet, `11c-statusleiste.css:5`); Lupe-Werkzeug (`58-werkzeugleiste.js:124, 148`) |
| Einpassen | Statusleiste «Seite einpassen» (`19b-statusleiste.js:157`); verborgene Zoomleiste «Einpassen» (`19-zoomleiste.js:26`) |
| Stimmung | Statusleiste (`19b-statusleiste.js:163`); verborgene Zoomleiste (`19-zoomleiste.js:27`) |
| Seiten sortieren | Seitenleiste «Sortieren» (`11-seiten.js:644`); Statusleiste «Seiten sortieren» (`19b-statusleiste.js:42`) bzw. «Foliensortierung» (`19b-statusleiste.js:38`) |
| Navigation (Gliederung) | Reiter «Gliederung» (`11-seiten.js:484`); Statusleiste «Navigationsbereich» (`19b-statusleiste.js:43`, gleicher Befehl `navigation.zeigen`) |
| Bearbeiten-Ansicht | Statusleiste «Seitenansicht (Bearbeiten)» (`19b-statusleiste.js:41`); Kopf-Segment «Bearbeiten» (`20-geruest.html:67`); Normalansicht (`19b-statusleiste.js:37`, nur Präsentation) |
| Neue Seite / Folie | Seitenleiste «Neue Seite» (`11-seiten.js:637`); Werkzeugleiste «Leere Seite einfügen» (`58-werkzeugleiste.js:144`); Band «Neue Seite» (`14-band.js:203`, `14c-band-daten.js:358`, `14e-band-kontext.js:308` für Lernpfad); Schnellzugriff optional (`16b-schnellzugriff.js:21`) |
| Aus Vorlage | Seitenleiste (`11-seiten.js:641`); Band (`14-band.js:220`) |
| Neues Dokument | Kopf (`16-rahmen.js:197`); Bibliothek-Leerzustand (`41-bibliothek-plus.js:285`); Funktionsverzeichnis (`50-funktionen.js:134`) |
| Rückgängig und Verlauf | Kopf «Rückgängig» (`16b-schnellzugriff.js:15`); Kopf «Rückgängig-Verlauf öffnen» (`16b-schnellzugriff.js:167`); Reiter «Verlauf» (`17e-bereich-verlauf.js`); Schnellzugriff optional «Sichern und Fassungen» (`16b-schnellzugriff.js:19`) |
| PDF speichern | Export-Karte «Als PDF speichern» (`17-panel.js:508`); Schnellzugriff optional «Als PDF speichern» (`16b-schnellzugriff.js:18`); Kopf «Exportieren» (`16-rahmen.js:214`) öffnet dieselbe Export-Ansicht |
| Drucken | Kopf «Drucken» (`16b-schnellzugriff.js:17`); Export-Karte «Drucken» (`17-panel.js:517`) |
| Projektdatei | Export-Karte «Projektdatei speichern» (`17-panel.js:515`); Schnellzugriff optional «Projektdatei speichern» (`16b-schnellzugriff.js:20`); Datei übernehmen → «Projektdatei des Lernwerkzeugs» (`16-rahmen.js:204`) |
| Hinweise | Reiter «Hinweise» (`17b-bereiche.js:56`); Export-Fenster «Vor dem Export prüfen» mit derselben Liste (`17-panel.js:471-504`) |
| Barrierefreiheit | Statusleiste «Barrierefreiheit prüfen» (`19b-statusleiste.js:96`); Export-Gruppe «Barrierefreiheit» (`17-panel.js:453-456`) |
| Hilfe und Claude | Kopf «Claude-Hilfen» (`16-rahmen.js:178`); Reiter «Claude-Hilfen» (`17b-bereiche.js:57`, `92-hilfe.js:518`); Kopf «Hilfe und Optionen» (`16-rahmen.js:164`); Symbolstreifen rechts (`17b-bereiche.js:116-158`) |
| Rechter Bereich zu/auf | Knöpfe fixieren/zuklappen in der Seitenleiste (`20-geruest.html:98-99`) und rechts (`20-geruest.html:125-126`); Lasche (`20-geruest.html:153`); Reiter-Doppelklick und Streifen (`17b-bereiche.js`) |
| Reiter-Auswahl | Reiter «Auswahl» (`17d-bereich-auswahl.js:403-411`) und Befehl «Auswahlbereich» (`17d-bereich-auswahl.js`) |
| Dokument-Rückweg | Pfad «Dokumentname» (`16-rahmen.js:120`) und «Zurück zu «…»» (`16-rahmen.js:193`) |
| Bibliothek-Rückweg | Pfad «Bibliothek» (`16-rahmen.js:95-98`), Kopf-Knopf «Zurück zu …» (`16-rahmen.js:193`) |
| Bibliothek-Karte | Neue Bibliothek-Karte in `41-bibliothek-plus.js:163-186`; alte Fassung in `16-rahmen.js:398-483` (nur Ausweichfall) |
| Stimmung-Knopf | Statusleiste (`19b-statusleiste.js:163`) und verborgene Zoomleiste (`19-zoomleiste.js:27`) |
| Papierkorb | Bibliothek-Kopf «Papierkorb (n)» (`41-bibliothek-plus.js:252`); Befehl «Papierkorb der Bibliothek öffnen» (`41-bibliothek-plus.js:347`) |
| Bearbeiten (Wort) | Kopf-Segment «Bearbeiten» (`20-geruest.html:67`); Band-Reiter «Bearbeiten» (`14c-band-daten.js:350`); anderer Sinn, gleiches Wort |

### B. Ähnliche Namen (unterschiedlich oder gleich benannt)

- **Suchen** (Reiter, Knopf, Feld, Befehl): «Suchen», «Suchen und Ersetzen», «Befehle suchen», «Im Dokument suchen», «In der Bibliothek suchen», «Im Vault suchen», «Überschriften suchen», «Synonyme suchen».
- **Auswahl**: Reiter «Auswahl» (Objekte), Werkzeug «Auswahl (V)» (Zeiger), Befehl «Auswahlbereich», Knopf «Auswahl auf die aktive Ebene legen».
- **Zoom in Prozent**: gleicher Aria-Name für Schieberegler und Zahlenfeld in der Statusleiste (`19b-statusleiste.js:122`, `:138`).
- **Gliederung** (Reiter) und **Navigationsbereich** (Statusknopf) meinen dasselbe; **Seiten** (Reiter) und **Seiten** (Zone links zugeklappt, `20-geruest.html:110`) auch.
- **Verlauf** (Reiter) und **Rückgängig-Verlauf öffnen** (Kopf) und **Sichern und Fassungen** (Schnellzugriff).
- **Hilfe**: «Claude-Hilfen» (Kopf, Reiter), «Hilfe und Optionen» (`?` im Kopf).
- **Hinweise** (Reiter) gegen «Hinweis» (einzelne Meldung) und «Vor dem Export prüfen» (Export).
- **Bibliothek** (Pfadknopf, Kopfknopf in Band `14c-band-daten.js:410`, Ansicht): dreifach.
- **Bearbeiten** (Kopf-Modus) und Band-Reiter «Bearbeiten» (`14c-band-daten.js:350`).
- **Export** (Kopf-Knopf «Exportieren», Ansicht «Export», Export-Karten «Als PDF speichern» usw.).
- **Formatvorlagen**: Reiter «Formatvorlagen» (`17c`), Feld «Formatvorlage» im Eigenschaften-Reiter (`17-panel.js:64`), Befehl «Formatierung löschen» gegen «Formatvorlagen verwalten …».
- **Lupe** (Werkzeug) und Zoom (Statusleiste): beide vergrössern.
- **Bild einfügen** (Werkzeug) gegen «Fotos zeigen», «Illustrationen zeigen» usw. (Material-Menüs).
- **Ein Stück Code doppelt**: `16-rahmen.js:398-483` (alte Bibliothek) und `41-bibliothek-plus.js` (neue Bibliothek, mit Ausweichfall in 16-rahmen).

---

*Nicht geprüft:* Die Menüs hinter «Mehr», «Aktionen für Seite N», «Hilfe und Optionen», «Material»-Knöpfe, das Befehlsfeld und die Dialoge (Ausnahme: Bibliothek-Dialoge sind gelesen). Die Präsentations- und Lernpfad-Varianten sind nur gemessen, wo `rahmen.tsv` sie hat.
