# Runde 6: Übernahme «Frei gestalten» (src/js/49-lp-frei.js)

Stand: **gebaut, ungeprüft** (kein Browser, kein Bauen). Geprüft sind nur Syntax, reine Hilfsfunktionen und `export_test.js`.

## Geändert
- NEU `src/js/49-lp-frei.js` (`LW.lpFrei.uebernimm(htmlText, dateiname, opt)` -> `{ docId, bericht, doc }`; `opt.fortschritt(text, anteil)`, `opt.oeffnen === false`)
- `src/js/48-import-html.js`: dritte Wahl «Frei gestalten» (Hauptknopf, empfohlen), Erklärtext, Aufruf mit Fortschritt, Berichtsknopf. «Bearbeitbar», «Original 1:1» und «In Bausteine umwandeln» bleiben.
- NEU `material-bau/werkzeug/test-lpfrei.js` (93 Prüfungen)
- Für die Leitung: `src/REIHENFOLGE.json` -> `"js/49-lp-frei.js"` nach `"js/48-lp-import.js"` (vor `js/49-beamer.js`).

## Aufbau (Ablauf)
1. Bereinigen mit `LW.htmlDossier.bereinige` (Notbehelf gleichwertig, falls 35 fehlt).
2. Unsichtbarer iframe (sandbox `allow-same-origin`, 1000 px breit), davor `@font-face` Century Gothic (normal, bold als data-URL aus `LW.holeDatei`), Messregeln (Schatten/Zoom/Animation aus), warten auf Schriften und Bilder.
3. Je `.page` (Etappen mit `setTimeout`, Fortschritt je Seite): Pseudo-Elemente `::before/::after` mit Inhalt werden zuerst in echte `<span>` umgesetzt (Zähler, ➜, Linien, Balken; Zähler `counter()` wird selbst gerechnet), dann Baum in Malreihenfolge (z-index, positioniert vor statisch) durchlaufen.
4. Umsetzung: Fläche/Rand/Radius/Verlauf -> leerer Textrahmen mit `stil`; Text mit eigener Fläche (Pillen, Tabellenzellen) -> **ein** Textrahmen mit `stil` und `innen` (= Padding), `vertikal` aus gemessenem Abstand; Textstücke -> Textrahmen (einzeilig: eng um die Zeile, mehrzeilig: Inhaltsbreite +1 mm); Absatz mit `b/i/u/sub/sup` und `data-fmt`-Spans (Farbe, Grösse, Schrift); Zeilenabstand der Halbleitung wird eingerechnet. Seitenlinien einzeln -> `form linie` (senkrecht gedreht 90°). Hintergrundbilder und `img` -> Bildrahmen (`einpassen`, `bildlage` aus `object-fit/-position`, abgerundete Ecken vom Elternelement). Inline-SVG -> SVG-Medium (Stile eingerechnet, currentColor ersetzt), `img.sym` (SVG-data-URL) ebenso; Medien per Hash einmalig.
5. Felder: `textarea` -> `mehrzeilig` (unter 10,5 mm Höhe `text`), checkbox -> `ankreuz`, radio -> `auswahl` mit `gruppe` (`<seite>_<name>`) und `wert`; Name `<seite>_tfN/cbN/rbN` dokumentweit eindeutig; `aria-label` -> `rahmen.alt`; Rand/Füllung/Radius des Felds als `stil`.
6. Links: `a href="#id"` -> `rahmen.link = '@<seitenId>'` für alle Rahmen im Element; Links mitten im Fliesstext -> unsichtbare Fläche über dem Wort mit `link`. Externe Links (http, mailto) werden direkt gesetzt.
7. Gruppen: `div.thumbs` «Daumenregister», `div.faden2` «Fussleiste», `div.kopf` «Kopf», je Seite `gruppe: g_<seite>_<art>` plus `name`.
8. Seitenhintergrund (z. B. beige Wissensseiten) = erster Rahmen «Seitenhintergrund», `gesperrt: true`.
9. Formatvorlagen: jede Kombination (Schrift, Grösse, Gewicht, Farbe, Zeilenhöhe, Laufweite, Versal) -> `doc.vorlagen['lp-…']` mit Namen aus Klasse/Tag («Seitentitel», «Bandtitel», «Tabellentext», «Fliesstext» …), Doppelte mit Grösse/Zahl; davor/danach 0.

## Entscheidungen
- **Kein Hauptrahmen.** Seiten tragen `layout: 'text'` ohne `haupt`-Rahmen. Gelesen: 10-editor.js:547 und 07-dossier.js:386 filtern nach `haupt` und kommen ohne zurecht; `LW.layoutAnwenden` würde bei einem Layoutwechsel einen Hauptrahmen anlegen (nicht geprüft).
- Ränder: `doc.raender = { o:16, r:12, u:25, l:12 }` (inventar.md). Zusatz `doc.herkunft` (Datei, Art).
- SVG-Medien werden **als `image/svg+xml`** gespeichert (Auftrag). `LW.medien.ausBlob` würde sie in ein winziges PNG verrechnen, darum direkt über `LW.medien.speichere`.
- `RAND_IN_INNEN = false` (Konstante oben in der Datei): Annahme, die Kontur zeichnet in den Rahmen hinein; falls Texte in Rahmen mit Rand zu eng sitzen, auf `true` stellen.
- Hartkantige Verläufe (Fortschrittsbalken `--prog`) werden in Farbstreifen zerlegt, alle anderen auf eine Farbe verkürzt (erste, bei 3+ die mittlere sichtbare; Alpha -> `deckkraft`).

## Nicht übernommen / vereinfacht (alles im Bericht mit Anzahl und Beispiel)
- Schatten (`box-shadow`), Aussenlinie (`outline`, gestrichelter Innenrand der Cover-Box): kennt das Modell nicht.
- Linienpapier-Muster (`repeating-linear-gradient`) als Einzelfarbe; gestrichelte/gepunktete **einzelne** Seitenlinien als durchgezogen (Strichart gibt es nur bei der Kontur rundum).
- Aufzählungszeichen `::marker` (nur gezählt); Pseudo-Elemente mit Bild; `select`, `button`, `canvas`; Hintergrund eines umbrochenen Inline-Texts; angekreuzter Zustand (Dossier hat keinen).
- Text in SVG-Grafiken (`wc-svg`) nutzt als Bild die Ersatzschrift, nicht Century Gothic.
- Elemente ausserhalb der Seite/des `overflow`-Bereichs, `display:none`, Deckkraft 0: übersprungen und gezählt.
- Seitenzahlen und Verweisnummern bleiben feste Texte (wie im Dossier).

## Was ich anderswo bräuchte (nicht geändert)
1. **PDF/13-objekte.js:** `O.alsPng` gibt für Bildrahmen das Medium roh zurück; bei `image/svg+xml` muss der PDF-Export es über `O.svgZuPng` rastern oder als Vektor setzen, sonst fehlen die 257 Symbole im PDF.
2. **10-editor.js (stilAnwenden):** muss `stil.vertikal`, `innen`, `radius` als Array, `deckkraft`, `einpassen/bildlage` auch bei Textrahmen mit Feldblock zeichnen; `rahmen.gesperrt` und `rahmen.gruppe` brauchen 13-objekte.js.
3. **09-feld.js:** `art 'auswahl'` mit `gruppe`/`wert` (Vertrag), sonst zeigt der Editor Radios als unbekannt; `feldName`-Prüfung kennt nur Blöcke, nicht die Namen dieses Moduls (bei Konflikt in Doppelnamen: unsere Namen beginnen mit der Seitenkennung).
4. **Umfang:** geschätzt 15 000 bis 30 000 Rahmen (JSON 10 bis 20 MB, nicht gemessen). `LW.ablage.speichern` schreibt in 190-KB-Teilen; Ablageart `browser` (localStorage) reicht dafür nicht. Bearbeiten, Rückgängig und Überlaufmessung (10-editor.js:450 ff.) sind bei dieser Zahl ein echtes Risiko (siehe editor-faehigkeiten.md, A10).

## Tests (wörtlich)
```
$ node material-bau/werkzeug/test-lpfrei.js
Alles in Ordnung (93 Prüfungen bestanden)
$ node --check src/js/49-lp-frei.js     (ohne Meldung)
$ node --check src/js/48-import-html.js (ohne Meldung)
$ node material-bau/werkzeug/export_test.js
Alles in Ordnung (72 Prüfungen bestanden)
```

## Prüfanweisung für den Browser (Leitung)
1. 49-lp-frei.js in REIHENFOLGE.json eintragen, bauen. Konsole offen lassen.
2. Import HTML, `ls105.html` wählen: im Dialog erscheint «Frei gestalten» als Hauptknopf. Fortschritt «Seite n von 115 …» muss laufen, die Oberfläche darf nie länger als 1 s stehen (Performance-Panel). Zeit und Speicher notieren.
3. Nach dem Öffnen: 115 Seiten, kein Hauptrahmen. Stichproben: Cover (Bild + Box), Landkarte (Stationen, Linien), ein Wegweiser (Hintergrundbild mit runden Ecken), ein Auftrag (Band, Pille «AUFTRAG A1», Schrittzähler, Felder), Lerncheck (Radios), Wissen (beiger Hintergrund, SVG-Grafik), Daumenreiter rechts (senkrecht, gedreht, Ecken rechts rund). Vergleich mit dem Original: Textumbrüche und Höhen.
4. Ebenenliste/Auswahl: Daumenregister, Fussleiste und Kopf einer Seite sind je eine Gruppe; jedes andere Element einzeln wählbar; Seitenhintergrund gesperrt.
5. Link-Klick (Schau/Vorschau) auf einen Reiter und auf eine Seitenzahl in der Landkarte: springt zur Zielseite.
6. «Bericht zeigen»: Zahlen, «Nicht übernommen» und «Vereinfacht» lesen; die Zahlen mit dem Inventar vergleichen (456 Felder, 271 SVG, 176 img, 20 Hintergründe, 115 Seiten).
7. Formatvorlagen-Dialog: Namen `lp-…` plausibel, Zahl im Bereich 40 bis 150. Als PDF exportieren (nach PDF-Runde) und Text, Felder, Links, Symbole prüfen.
8. Bei zu engen Rahmen mit Rand: `RAND_IN_INNEN` umstellen. Bei kaputten Umbrüchen: Schriftmeldung im Bericht («Century Gothic liess sich nicht laden») beachten.

## Bekannte Schwachstellen (vermutet, nicht geprüft)
- Textumbruch kann im Editor leicht abweichen (Silbentrennung `hyphens:auto` und Soft-Hyphen); Rahmen haben deshalb 1 bis 1,5 mm Luft.
- Pseudo-Umsetzung kopiert ca. 70 Eigenschaften; ein Pseudo-Element mit exotischem Layout kann um wenige Pixel abweichen.
- Zähler-Auswertung `counter()` nur für Geschwister-Zähler (`ol.steps li`), wie im Dossier.

## Nachtrag nach Browsermessung (nur 49-lp-frei.js, ungeprüft im Browser)
1. Felder: `mehrzeilig` erst ab 14 mm Höhe (sonst einzeilig), Zeilenzahl abgerundet (Feldkasten kann nicht mehr höher als sein Rahmen werden). Felder werden in der Stapelfolge unter Beschriftungen geschoben, die sich mit ihnen überdecken (bis zur ersten Fläche/zum Bild darunter).
2. Felder in `td/th`: Rechteck wird auf die Zelle (minus 0,6 mm) begrenzt.
3. Nummer-Pille vor mehrzeiligem Text: Erste Zeile wird mit Geviertstrichen (U+2003/2002) um die gemessene Einrückung verschoben (Annäherung, Abweichung bis ca. 0,25 em).
4. Schrittkreise: Pseudo-Elemente kopieren jetzt auch `justify-content`, `align-items`, `flex-*`, `gap`, `text-indent`; Flex-Zentrierung wird zu Absatz-Ausrichtung «mitte/rechts». Ob die Kreise damit exakt sitzen, ist nicht geprüft (Ursache vermutet: fehlende Flex-Zentrierung).
5. Seitenhintergrund: jetzt auf JEDER Seite (weiss oder Farbe) als gesperrter Rahmen (vorher nur bei Nicht-Weiss, darum 0 auf Seite 17).
6. Schatten: erster `box-shadow` wird als halbtransparente Fläche dahinter angedeutet (Versatz, Unschärfe als Vergrösserung, Alpha x 0,8); im Bericht unter «Vereinfacht».
7. Gliederung: Vorlagen mit Etikett `h1` oder Bandtitel (`.ti`) bekommen `ebene: 1`, `h2` Ebene 2. Kopf, Fussleiste, Register nie. Teil-Opener-Titel (`h3` im Opener) bleiben Zwischentitel ohne Ebene, weil `h3` im Dossier 96-mal als Zwischenüberschrift vorkommt; bei Bedarf Opener-Etikett ergänzen.
Tests: test-lpfrei.js «Alles in Ordnung (99 Prüfungen bestanden)», export_test.js «Alles in Ordnung (72 Prüfungen bestanden)», node --check ohne Meldung.
