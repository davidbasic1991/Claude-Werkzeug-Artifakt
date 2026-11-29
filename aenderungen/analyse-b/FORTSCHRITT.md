# Fortschritt Opus B (Vorschau-Fassung, Zweig `ma-analyse-b`)

Auftrag: `aenderungen/PROMPT-VORSCHAU.md`. Gebaut werden die Vorschläge V1–V12 aus `aenderungen/analyse-b/BERICHT.md`. In Commits und Änderungsliste heissen sie **B1–B12** (B1 = V1 usw.). Opus B = Mitarbeiter 1 (Sitzung …YLducWYiV4NwdSEa); Opus A = Mitarbeiter 2 (Zweig `ma-analyse-a`, `ma-vorschau`, Port 8890, Änderungsliste).

Hinweis: Eine gemeinsame Liste `aenderungen/analyse-gemeinsam/VORSCHLAEGE.md` gab es beim Start nicht (gemessen: `git fetch` 28.11. 23:20, kein Zweig `ma-analyse-a` auf GitHub). Deshalb gilt bis dahin die Dateiaufteilung unten. Überschneidungen mit A bitte in `BITTEN-AN-B.md` melden.

## Dateien, die Opus B übernimmt (Belegt B)
| Nr | Dateien |
|---|---|
| B1 | `src/js/59-lp-einfuegen.js`, `src/js/80-pruefregeln-lp.js`, `src/js/17-panel.js` (nur Fassungs-Knopf «Alles»), `werkzeuge/lp-vorlagen-pruefen.js` |
| B2 | `src/js/14d-band-zeichner.js`, `src/css/31b-band-office.css`, `src/js/18-befehlsfeld.js`, `src/js/02-ui.js` (Menü) |
| B3 | `src/css/00-werte.css`, `src/css/11c-statusleiste.css`, `src/css/31b-band-office.css`, `src/css/13f-ebenen.css`, neu `werkzeuge/q01/kontrast.js` |
| B4 | neu `src/js/19c-bereichssprung.js`, `src/js/14d-band-zeichner.js`, `src/js/13-objekte.js` (nur Tab-Falle, Bitte an A falls A die Datei hat), `src/REIHENFOLGE.json` (eine Zeile) |
| B5 | `src/js/14c-band-daten.js`, `src/js/14e-band-kontext.js`, `src/js/80-pruefregeln*.js`, `src/js/38-barrierefrei.js` |
| B6 | `src/css/05-glas.css` |
| B7 | `src/js/13c-rahmenstil.js`, `src/js/21b-seitengestalt.js`, `src/js/95-vorlesen.js`, `src/js/19b-statusleiste.js` |
| B8 | `src/css/58-werkzeugleiste.css`, `src/css/13d-ketten.css`, `src/css/13d-objekte-plus.css`, `src/css/31b-band-office.css` |
| B9 | `src/css/11-kopf.css` (und CSS der Schau, falls nötig) |
| B10 | `src/css/32-seitenleiste.css`, `src/css/11c-statusleiste.css` |
| B11 | `src/js/16-rahmen.js` (nur Dialog «Neues Dokument»), `src/js/59-lernpfad.js` |
| B13 | `src/js/17-panel.js` (Hoch/Quer im Bereich rechts über den Befehl, Nummer aus VORSCHLAEGE.md de8c837) |
| Titeltexte | `11-seiten.js`, `12-text.js`, `13i-objektformate.js`, `16b-schnellzugriff.js`, `20-app.js` (nur Titeltexte, laut VORSCHLAEGE.md) |
| B12 | `src/js/68b-vorlagenpakete.js` (Stufe 1: Vorlagen Lernkontrolle und Plakat A3) |

`STAND.md` ändert Opus B während der Vorschau nicht.

## Wellen (Dateien innerhalb einer Welle überschneiden sich nicht)
- **Welle 1:** B1, B3, B6, B7, B9, B11
- **Welle 2:** B2 (nach B3 wegen 31b), B5 (nach B1 wegen 80-pruefregeln-lp), B10 (nach B3 wegen 11c), B12
- **Welle 3:** B4 (nach B2 wegen 14d), B8 (nach B2/B3 wegen 31b)

## Plan je Vorschlag
| Nr | Drin | Nicht drin | Hängt ab von | Stand |
|---|---|---|---|---|
| B1 | ~~Neue Lösungsseite im Lernpfad = «Nur Lehrperson»; Prüfregel; «Alles» umbenennen~~ | Änderung bestehender Dossiers ohne Klick | – | **nicht gebaut, Entscheid David 28.11.** |
| B2 | Grund gesperrter Befehle: fester Tooltip ausserhalb des Bands, `aria-description`, zweite Zeile im Befehlsfeld, Menü | neue Sperrgründe | B3 (Datei 31b) | fertig (siehe AENDERUNGEN-B.md) |
| B3 | Werte `--deck-vorn-innen`, `--aus`, `--linie`, `--text-3`; aktiver Statusknopf; Fokusring innen; `--flaeche`; Kontrasttest | Markenfarben des Lernpfad-Designs (Frage an David 3) | – | fertig (siehe AENDERUNGEN-B.md) |
| B4 | F6 / Umschalt+F6 Bereichssprung; Band-Gruppen als Werkzeugleiste mit Pfeiltasten; Tab verlässt die Objektfläche | – | B2 | fertig (siehe AENDERUNGEN-B.md) |
| B5 | Namenspaare angleichen, «&» → «und», Prüfregel-Meldungen ohne Kürzel, Titel-Hinweis erst beim Export | Wortliste-Seite der Leitung (`aenderungen/wortliste.html`): nur Bitte | B1 | fertig (siehe AENDERUNGEN-B.md) |
| B6 | ~~Menüs und Befehlsfeld deckend~~ | – | – | **nicht gebaut, Entscheid David 28.11.** |
| B7 | Zahlenfeld neben jedem Schieberegler | – | – | fertig (siehe AENDERUNGEN-B.md) |
| B8 | Klickziele unter 24 px auf mindestens 24 px | – | B2, B3 | fertig (siehe AENDERUNGEN-B.md) |
| B9 | «?» immer am gleichen Ort, auch in der Präsentation | – | – | fertig (siehe AENDERUNGEN-B.md) |
| B10 | Leeres Dokument ruhiger: Anleitung nur beim Überfahren, eine Speicheranzeige | – | B3 | fertig (siehe AENDERUNGEN-B.md) |
| B11 | «Lernpfad-Dossier» als Art in «Neues Dokument»; Designliste gruppiert | – | – | fertig (siehe AENDERUNGEN-B.md) |
| B13 | Knopf Hoch/Quer im Bereich rechts ruft den Befehl statt eigenem `LW.aendern` | – | B5 (17-panel.js) | fertig (siehe AENDERUNGEN-B.md) |
| B12 | Dokument-Vorlagen «Plakat A3/A2 hoch und quer» und «Lernkontrolle» in «Neues Dokument > Vorlage»; ⌘K findet «Plakat» und «A3» (Entscheid David 28.11.) | eigene Dokumentart | A9, B11 | fertig (siehe AENDERUNGEN-B.md) |

## Entscheide David (28.11. spät), für B
- B1 nicht bauen (Lösungsseiten gehen an die Lernenden).
- B6 nicht bauen (Glas bleibt). B3 wird gebaut, mit Bildern vorher und nachher.
- Lernpfad-Design bleibt (Gold, Mittelbraun): in B3 nicht drin.
- B12: Plakat als Dokument-Vorlage A3/A2 hoch und quer, Lernkontrolle als Vorlage.
- Hell-Modus später: nicht gebaut.
- Rollen: Mitarbeiter 1 = Opus B, Mitarbeiter 2 = Opus A.

## Stand 29.11. ca. 00:10
Alle B-Punkte fertig: B2, B3, B4 (Teil 1 und 2), B5 (mit K1 und Korrektur 35b3d61), B7, B8, B9, B10, B11 (Stufe 1 von 2), B12, B13 (Stufe 1 von 2), B14. B1 und B6 nicht gebaut (Entscheid David).
Für A gebaut (Bitten, in Dateien von B): [A10] 05f6563, [A8] 7cd82d3, [A18] fbbb707, [A9] 62826fd (Formatname im Bereich rechts).
Streichproben: alle grün (gemessen). werkzeuge/q01/browser-rundgang.js wird ab jetzt nur von A auf ma-vorschau neu geschrieben.
Zusätzlich (kein Programm): aenderungen/analyse-b/farbmuster/ mit 8 Farbkombinationen zum Anschauen (Wunsch David).

## Stand 29.11. ca. 08:50 (vor dem Komprimieren)
Alles gebaut, geprüft, gepusht; nichts offen. Vorschau (Artifact von Opus A) Version 20 = aktueller Stand.
- Gebaut nach Entscheid David (je eigener Commit, Streichprobe grün, Einträge in AENDERUNGEN-B.md): D1–D4 (rechte Leiste ohne Formatvorlagen, «Auswahl» nur bei Aufruf, Verlauf-Knopf LW.verlaufKnopf, Werkzeugleiste «Bilder»), D10 (Schwarz, ein Braun #321E06 als --wg-braun, S7), D11a (Fotos scharf), D11b (Diagramm-Vorschau scharf), D11c (Abdunkeln ohne filter), D11d (P3-Farben), D12 (rechte Leiste Eigenschaften·Claude·Hinweise in einer Zeile, Vaults links), E1 (Fenster Einstellungen 17f/34f, Farbknopf aus Statusleiste).
- Aufteilung mit Opus A nach Dateibesitz. Opus A: Kopf/Band (16-rahmen, 16b, 14*), linke Leiste (11-seiten, 32-*), Farben (03b-farben.js, 97-farbe-*.css), Claude (90/92/93), Zahnrad (D14). Opus B: 17*, 34*, 58-werkzeugleiste, 96a/96b, 19b, 98b, 84, 05-glas.
- Arbeitsweise: Bau im Worktree scratchpad/wb (Zweig ma-analyse-b, Server 8874), Prüfstand scratchpad/wa (ma-bedienung-a + ma-analyse-b, Server 8875); Playwright nur über flock scratchpad/playwright.lock; Streichprobe scratchpad/vb/streich-wb.sh NR. Vor dem Weiterbauen origin/ma-bedienung-a zusammenführen.
- Regel David: zuerst Vorschlag mit Bild vorher/nachher, gebaut wird erst nach seiner Wahl; nichts als «nicht gebaut» eintragen ohne sein ausdrückliches Wort; Wünsche, die Opus A weitergibt, bei David bestätigen lassen.
- Nächster Schritt: David stellt einen letzten Auftrag; Ziel zurückspiegeln, mit Opus A gleichmässig nach Dateibesitz aufteilen, Plan mit drin/nicht drin, nach OK parallel mit Subagenten bauen.
