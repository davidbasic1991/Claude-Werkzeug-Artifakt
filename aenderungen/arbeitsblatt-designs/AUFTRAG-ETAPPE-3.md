# Auftrag Etappe 3: die übrigen sieben Blatt-Designs (Opus A und Opus B)

Von der Leitung, 30.11.2026. Grundlage: PLAN.md, ENTSCHEIDUNGEN.md (E1–E24), VORLAGEN-REGELN.md (Vertrag 3, Fassung 3), Vorbilder in `vorbilder/arbeitsblatt-designs/` (nur lesen).

## Stand
Etappe 2 ist auf `main` und von der Leitung im Browser geprüft (gemessen): Auswahl beim Anlegen mit Vorschaubildern und Musterblatt, Wechsel Vektor → Bauhaus (Text 584 Zeichen gleich, Ränder gleich), ⌘Z zurück, Speichern und neu öffnen behält das Design, Konsole leer, alle-tests 81 Reihen grün. Davids Abnahme im Artifact folgt; findet er etwas, kommt es als Nachtrag.

## Neue Entscheide von David
- **E23:** Ein neues Dokument mit Design bekommt die Ränder des Designs (wie heute). E4 gilt nur für den Wechsel.
- **E24:** Im Fenster «Formatvorlagen verwalten» stehen die Vorlagen des Designs zuerst, wie in der Galerie im Band.

## Ziel
Die Designs 03-80er, 04-90er, 05-3d, 06-liquid, 08-mandala, 09-neodeco und 10-sunburst nach demselben Verfahren wie Etappe 2. Danach sind alle zehn wählbar. Dazu E24.

## Aufteilung (zwei Personen ändern nie dieselbe Datei)
| | Opus A | Opus B |
|---|---|---|
| Designs | 03-80er, 04-90er, 05-3d | 06-liquid, 08-mandala, 09-neodeco, 10-sunburst |
| Daten | `src/js/68f-blattdesigns-daten-2.js` (neu, Platzhalter und Eintrag in REIHENFOLGE.json liegen schon da): hängt seine Pakete mit `LW.blattDesignDaten.push(…)` an | `src/js/68d-blattdesigns-daten.js` |
| Weitere Dateien | E24: Fenster «Formatvorlagen verwalten» (17c-bereich-formatvorlagen.js bzw. 14f, wo das Fenster gebaut wird); eigener Test `material-bau/werkzeug/test-blattdesign-daten-2.js` | Schriften (schriften-neu, 00-kopf, 12-text), Exporte (40, 44, 45), Schmuck-Mechanik (67b), seine Tests |
| Schriften | meldet B, welche Schrift 05-3d braucht | baut alle Ersatzschriften ein |

Braucht A eine Änderung in einer Datei von B (oder umgekehrt), meldet er sie dem anderen; der Besitzer baut sie.

## Schriften (E15 c gilt für alle)
Arial Rounded MT Bold (05-3d), Avenir Next (06-liquid), Optima (08-mandala), Copperplate (09-neodeco): je eine freie Schriftdatei als Ersatz, wie Jost für Futura. Vor dem Einbau je Schrift ein Vergleichsbild (wie `etappe2-b/vergleich-schrift-bauhaus.png`) und ein Satz zur Wahl in STAND.md. Kein Lizenzhinweis in der Oberfläche.

## Gesperrt für euch, bis die Leitung es meldet
Die Leitung baut gerade die Zauberstäbe: `src/js/58-werkzeugleiste.js`, `src/js/59a`–`59d-*`, `src/css/59c-*`, `src/css/59d-*`, `LIZENZEN.md`. Diese Dateien nicht ändern. `src/REIHENFOLGE.json` und `werkzeuge/q01/browser-rundgang.js` ändert nur die Leitung; braucht ihr eine neue Datei darin, meldet ihr es.

## Prüfen (wie Etappe 2, je Design)
- Anlegen mit Design (leer und mit Musterblatt), Wechsel zwischen Designs mit ⌘Z, Speichern und neu öffnen.
- Word-Export und -Import, PDF-Export: je Design ein Bild und ein Satz, was gleich bleibt und was abweicht.
- Schwarz-Weiss-Lesbarkeit, Textkontrast mindestens 4.5:1, Schmuck mindestens 5 mm vom Blattrand (E12 b).
- Ohne Design bleiben Dokumente byte-gleich (Gold-Prüfung wie in Etappe 2).
- `sh pruefen.sh` und `sh werkzeuge/q01/alle-tests.sh` grün, Konsole leer.
- Jede Aussage als gemessen, gelesen oder vermutet kennzeichnen.

## Nicht drin
App-Looks (`studio-ansichten/`), Lernpfad-Dossiers (E22), neue Bausteinarten über die fünf aus Etappe 2 hinaus.

## Melden
Eintrag in STAND.md und Meldung an David, wenn fertig. Die Leitung prüft dann im Browser und lädt hoch.
