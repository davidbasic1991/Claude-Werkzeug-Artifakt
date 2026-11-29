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

## Stand 29.11.2026 ca. 09:40 – Pause bis 11:30 (Kontingent 90 %, Entscheid David: «sichere alles»)
Auftrag: Davids 5 Dossiers (LS 1.05, 2.05, 2.06, 2.07, 2.08) → alle Bauteile mit Varianten ins Artefakt, ALLES (alle 373 Muster + neue Varianten), vollständig bearbeitbar (G1), Century Gothic Standard (G2), sofort bauen, parallel mit Opus A. Plan: ma-bedienung-a aenderungen/analyse-a/dossier/PLAN.md.

Fertig und gepusht (ma-analyse-b):
- a70fc89 KATALOG.md (139 Bauteile, Farbwelten A/B/C) – aenderungen/analyse-b/dossier/
- 9f6cd54 Century Gothic ins private Repo (CLAUDE.md angepasst)
- 0a330de [S1] 20 Google-Schriften (57 TTF), im Browser geprüft; Artifact V22 (Opus A) enthält sie
- 2906bb1 + f18d171 [V0] LW.varianten (src/js/17g-varianten.js, css/34g), Galerie (Werkzeugleiste «Bausteine», Befehl varianten.zeigen), Schalter in Eigenschaften (17-panel Hook), Teiltyp «objekte» für Opus A, Baustein «Merken» (17h). Im Browser geprüft: einfügen, tippen, fett, Enter erbt Kasten, umschalten, Ctrl+Z, Objekte ersetzen.
- 8544e8c Rundgang-Liste ohne Konfliktmarken (255 Dateien)
- Muster-Seite: https://claude.ai/artifact/Drz4BXyXuMsf7scRNaML28 (V3, 373 Varianten; Quellen in zwischenstand/vorschau/, Bau: python3 -I bau.py mit huelle.html)

Unterbrochen (Subagenten gestoppt, Zwischenstand in aenderungen/analyse-b/zwischenstand/):
- B1 Kästen (17h-bs-kaesten.js): Teile in wt-b1/b1-teil1..4.js (410 Zeilen, ungeprüft) – zusammenführen, prüfen, Rest der 14 Bauteile fertig.
- B2 Lernpfad (17i-bs-lernpfad.js): wt-b2/aenderungen.diff (409 Zeilen, ungeprüft).
- B3/B4 Felder+Tabellen (17j-bs-felder.js): wt-b34/aenderungen.diff (568 Zeilen, ungeprüft).
- Noch nicht begonnen (gestoppt nach Start): echte Auswahl-/Zahl-/Datumsfelder (36-felder.js, 09-feld.js – belegt von B, Opus A einverstanden), Zellen verbinden/teilen ohne Sperre (30-tabellen.js, gehört B), Bildrahmen/Masken (60-bilder.js + neu 60b-bildstil.js).
- Briefe der Subagenten: zwischenstand/briefe/ (bau-brief.md gilt für B1/B2/B34; Aufträge der drei neuen stehen unten in dieser Datei nicht – Kurzform: siehe PLAN.md B3/B4/B5).

Weitermachen um 11:30:
1. git pull; Diffs/Teile in Worktrees anwenden (Worktrees scratchpad/wt-b1, wt-b2, wt-b34 liegen evtl. noch; sonst neu aus HEAD: git worktree add --detach) und je einen Sonnet-Subagenten mit bau-brief.md + «setze fort, Zwischenstand liegt bei» starten; Ports 8881–8883.
2. Danach die drei neuen (Felder-Arten 8884, Zellen 8885, Bild 8886) starten.
3. Jedes Ergebnis selbst prüfen (Galerie-Bild ansehen, var-test-artig), zusammenführen, alle-tests, push, Opus A melden (er lädt ins Artifact).
Belegt von B: 17g/h/i/j, 34g, 17-panel (Hook), 58-werkzeugleiste, 00-kopf (@font-face), 12-text (Schriftliste+Vorlagenformular), 30-tabellen, 36-felder, 09-feld, 60-bilder, 60b neu; additiv vorlageZusatzCss in 06-modell (NICHT standardVorlagen = Opus A); Export 40/45 für neue Vorlagenfelder.
