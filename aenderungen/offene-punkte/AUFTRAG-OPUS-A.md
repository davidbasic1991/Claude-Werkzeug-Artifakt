# Auftrag Opus A: zwei Fehler in der Bedienung (30.11.2026)

Von der Leitung, auf Davids Ja. Stand: `main` mit Farbeimer (7cbe5b2) und Word-Import (ac67cc5). Aufteilung: Opus A = dieser Auftrag, Opus B = PDF (`AUFTRAG-OPUS-B.md`), Leitung = Datumstest, Pipette, grosses Foto, Duplikate.

## 1. ⌘Z schliesst den rechten Bereich
- Gemeldet: Nach ⌘Z geht der rechte Bereich (Eigenschaften, Claude, Hinweise) zu, obwohl er offen war. Genaue Schritte sind nicht bekannt.
- Zuerst nachstellen: mit verschiedenen Änderungen (Text, Rahmen verschieben, Farbe, Blatt-Design wechseln) und mit offenem Bereich in verschiedenen Reitern.
- Ziel: ⌘Z und ⇧⌘Z ändern nur das Dokument. Ob der rechte Bereich offen ist und welcher Reiter gewählt ist, bleibt wie vorher.
- Lässt es sich nicht nachstellen: nichts ändern, in STAND.md schreiben, was versucht wurde.

## 2. Doppelklick in der Bibliothek öffnet die Kopfzeile
- Gemeldet: Ein Doppelklick auf ein Dokument in der Bibliothek öffnet das Dokument und gleich die Bearbeitung der Kopfzeile.
- Vermutet: Der zweite Klick landet nach dem Öffnen auf der Seite im Bereich der Kopfzeile.
- Ziel: Der Doppelklick öffnet nur das Dokument, mit der Schreibmarke im Haupttext wie beim Öffnen über das Menü. Ein Doppelklick in die Kopfzeile im offenen Dokument geht weiter wie bisher.

## Dateien
- Vor dem Ändern in STAND.md eintragen, welche Dateien du belegst.
- Nicht ändern:
  - `src/js/40-export-pdf.js` (Opus B)
  - `src/js/63f`–`63i`, `src/css/63g`, `63h` (Farbeimer, Leitung)
  - `src/js/59a`–`59d` (Zauberstäbe, Leitung)
  - `material-bau/werkzeug/test-ablage-rueckfall.js` (Leitung)
- `src/REIHENFOLGE.json` und `werkzeuge/q01/browser-rundgang.js` ändert nur die Leitung.

## Prüfen
- Je Fehler ein Test, der vorher rot und nachher grün ist, wo das ohne Browser geht; sonst ein fester Browsertest in `werkzeuge/q01/`.
- Im Browser nachgestellt, Konsole leer.
- `sh pruefen.sh` und `sh werkzeuge/q01/alle-tests.sh` grün. Ausnahme: `test-ablage-rueckfall` repariert die Leitung.
- Jede Aussage als gemessen, gelesen oder vermutet kennzeichnen.

## Nicht drin
Andere Änderungen an Bereichen, Bibliothek oder Rückgängig.

## Melden
Eintrag in STAND.md, Belegung aufheben, Meldung an David.
