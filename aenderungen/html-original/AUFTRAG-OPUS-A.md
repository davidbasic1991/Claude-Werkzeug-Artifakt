# Auftrag Opus A (Mitarbeiter 1): Etappe 1 «Quelle» (03.12.2026)

Von der Leitung, auf Davids Ja (Gate 0 freigegeben, Entscheid D12: Opus A = Mitarbeiter 1). Aufteilung: Opus A = Etappe 1 (dieser Auftrag), Opus B = Etappe 5 Umbruch-Logik (`AUFTRAG-OPUS-B.md`), Leitung = Einbinden, Browserprüfungen, Gates.

## Zuerst lesen
- `aenderungen/html-original/BAUPLAN.md` – Ziel, Architektur, **Task 1.1** (Schnittstellen, Steps 1–6), Tasks 4.2–4.4 (wer was von dir braucht).
- `aenderungen/html-original/PRUEFBERICHT.md` – Befunde **K1, K2, M1–M6** (alle betreffen dein Modul) und Abschnitt 2.4.
- `aenderungen/html-original/BAUPLAN-fassung1.md` Z.110–284 – Vorlage-Code und 22 Tests (Stand «kern-probe», 22/22 grün mit `lib-neu/parse5.js`, Beleg `belege/0.1-parse5.md`).
- `CLAUDE.md`, `MITARBEITEN.md`.

## Zweig und Dateien
- Zweig **`ho-quelle` ab `origin/html-original`** (022a4c3 oder neuer). Nie auf `main` oder `html-original` direkt.
- Belegt (steht schon in STAND.md): `src/js/35b-ho-quelle.js`, `material-bau/werkzeug/test-ho-quelle.js`, `material-bau/werkzeug/ho-proben/*`.
- **Nicht ändern:** `src/REIHENFOLGE.json`, `werkzeuge/q01/browser-rundgang.js`, alle anderen `src/`-Dateien (macht die Leitung beim Einbinden).
- Keine Dossiers mit Davids Inhalten ins Repo. Musterdateien selbst schreiben (Umlaute, `&amp;`, `&nbsp;`, `&auml;`, Zeichen U+00A0, Emoji, `<p>` ohne `</p>`, Tabelle ohne `<tbody>`, `<template>`, SVG mit `viewBox`, `<script>`, `<noscript>`, verstecktes `#src`, Skript mit `cloneNode` und `textContent`, CRLF-Datei, BOM-Datei).

## Was gebaut wird
`LW.hoQuelle` nach BAUPLAN Task 1.1 (Schnittstellen dort), mit allen Korrekturen:
1. **K1** `ersetzeText(a, q, i, vorher, nachher)`: nur ein Textknoten; `vorher` ≠ Quellwert → `{ fehler: 'skript' }`.
2. **K2** kein automatischer Rückfall aus Rahmen-HTML; `ersetzeInnen` nur über ausdrückliche Aufrufe.
3. **M1** im Knoten nur den geänderten Abschnitt ersetzen; Entitäten, U+00A0 und CRLF ausserhalb bleiben wörtlich.
4. **M2** gleiche `startOffset` nur einmal in `el`.
5. **M4** Attribut mit Zufallspräfix (`data-lw-q-<praefix>`); kein `ohneStempel` auf die Quelle; vorhandenes Muster im Text bleibt.
6. **M5** Rohtext-Elemente (`script`, `style`, `xmp`, `noscript`, `iframe`, `noembed`, `noframes`, `plaintext`) → `{ fehler: 'rohtext' }`; Void/selbstschliessend bei `anfang`/`ende`/`ersetzeInnen` → `{ fehler: 'void' }`; `setzeAttribut` ersetzt nur den Wert, Quellname und Anführungszeichen bleiben.
7. **M6** `ausschnitt`, `verschiebe`.
8. **Für Tasks 4.2/4.4 (D13):** `rohtext(a, q)`, `ersetzeBereich(a, s, e, neu)`, `suche(a, muster, { gross, ganzesWort, nurText })` (Arten text/attribut/css/code; Entität `&amp;` findet «&»).
9. **M13** `patch(alt, neu)` und `wendePatch(src, p, rueckwaerts)`.
10. Fehlermeldung, wenn parse5 fehlt: «parse5 fehlt (lib/parse5.js)».

## Prüfen (Pflicht, alles mit Ausgabe in deinen Bericht)
- `test-ho-quelle.js` lädt `lib-neu/parse5.js` (kein Pfad in fremde Ordner): erst ROT, dann GRÜN. Enthält die 22 alten Fälle (angepasst) **und** die 16 fehlenden Tests aus dem Gutachten (PRUEFBERICHT verweist darauf; Liste in BAUPLAN Task 1.1 Step 1).
- Zufallstest in Node mit deinen Musterdateien: je 200 Änderungen aller Arten, Bytes ausserhalb der Stelle = 0, **ohne** `Math.max(0, …)`.
- `sh pruefen.sh` und `sh werkzeuge/q01/alle-tests.sh` GRÜN (nur die Liste `rundgang-liste` darf rot sein, weil sie die Leitung schreibt).
- Kein Browser nötig. Echte Dossiers prüft die Leitung lokal (Step 5).
- Jede Aussage gemessen / gelesen / vermutet.

## Abgabe
- STAND.md-Eintrag unter «Belegt» (erledigt, was gemessen, was offen), Commit auf `ho-quelle`, Push. Kein Pull Request, kein Merge.
- Frage oder Abweichung vom Plan: nicht selbst entscheiden, in STAND.md als «Frage an die Leitung» und anhalten.
