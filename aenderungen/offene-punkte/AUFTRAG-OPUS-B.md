# Auftrag Opus B: Füllungen der Farbeimer im PDF (30.11.2026)

Von der Leitung, auf Davids Ja. Stand: `main` mit Farbeimer (7cbe5b2). Aufteilung: Opus A = ⌘Z und Bibliothek (`AUFTRAG-OPUS-A.md`), Opus B = dieser Auftrag, Leitung = Datumstest, Pipette, grosses Foto, Duplikate.

## Ausgangslage (gelesen)
- Der Farbeimer kennt neben Farben auch Verlauf, Bild und Struktur:
  - Felder `rahmen.stil.fuellungArt`, `zelle.abw.fuellungArt`, `block.flaecheArt`, `vorlage.flaecheArt`.
  - Aufbau: `Farbeimer/ergebnis/LIESMICH.md`, Abschnitt 2, oder `src/js/63f-fuellung-kern.js`.
- Formen zeigen alles schon richtig im PDF (über `male()` in `62-formen.js`).
- Textrahmen, Tabellenzellen und Absätze: `40-export-pdf.js` liest nur `backgroundColor`.
  - Ein Verlauf erscheint darum nur in seiner ersten Farbe.
  - Strukturen und Bilder sind laut Craft Anything nur angenähert.
- Im Editor zeigt `LW.fuellung.anElement(el, doc, wert, art)` die Füllung als CSS-Hintergrund.
- `LW.fuellungExport.alsPngDataUrl(doc, wert, art, wPx, hPx)` malt sie als PNG.

## Ziel
Textrahmen, Tabellenzellen und Absätze sehen im PDF so aus wie im Editor:
- Verlauf: linear und radial, mit Winkel und Deckkraft der Stopps.
- Bild: gestreckt oder gekachelt.
- Struktur: alle 16 Muster.

Entschieden hat David schon: Word bleibt bei der Annäherung (Verlauf = erste Farbe, Bild fällt weg, Struktur als w:shd). Das gilt nur für Word, nicht für PDF.

## Dateien
- Belegt: `src/js/40-export-pdf.js`, ein neuer Test `material-bau/werkzeug/test-fuellung-pdf.js` oder ein Browsertest in `werkzeuge/q01/`.
- Den Farbeimer selbst (`63f`–`63i`) nicht ändern. Fehlt dort eine Hilfe, meldest du sie der Leitung.
- `src/REIHENFOLGE.json` und `werkzeuge/q01/browser-rundgang.js` ändert nur die Leitung.

## Prüfen
- PDF je Art (Verlauf linear und radial, Bild gestreckt und gekachelt, zwei Strukturen) auf Textrahmen, Zelle und Absatz.
- Je Fall ein Bild: Editor neben PDF.
- Text bleibt Text im PDF, nicht als Bild.
- Ohne neue Füllungen bleibt das PDF wie vorher.
- `sh pruefen.sh` und `sh werkzeuge/q01/alle-tests.sh` grün. Ausnahme: `test-ablage-rueckfall` repariert die Leitung.
- Jede Aussage als gemessen, gelesen oder vermutet kennzeichnen.

## Nicht drin
Word- und PowerPoint-Export, Deckkraft für Formen.

## Melden
Eintrag in STAND.md, Belegung aufheben, Meldung an David.
