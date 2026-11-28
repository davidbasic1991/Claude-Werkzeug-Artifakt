# Aufteilung Runde 3: Rest des Bauplans ohne Craft (David, 28.11. spät freigegeben)

Zwei Leitungen, beide Claude, beide setzen Subagenten ein: **Leitung** (Mac, Kern) und **Mitarbeiter** (claude.ai/code, Erhalt, Austausch, Objekte). Craft macht in dieser Runde nichts mehr; was Craft zugeteilt war (Band-Einträge, K-08–K-12), ist unten neu verteilt.

Massgeblich bleiben `BAUPLAN.md`, `d-kern.md`, `e-austausch.md` (Schrittinhalt, Prüfpunkte) und `CLAUDE.md` (Arbeitsregeln). Diese Datei regelt nur **wer, wann, mit welchen Helfern**.

## Regeln für beide (zusätzlich zu CLAUDE.md)
1. **Dateigrenzen:** Jede Datei gehört zu jedem Zeitpunkt genau einer Spur. Vor dem Ändern in `STAND.md` unter «Belegt» eintragen, nach der Übernahme wieder freigeben. Eine Datei der anderen Leitung nur nach Absprache über STAND.md.
2. **06-modell.js** ändern beide: nur nacheinander, Reihenfolge unten (Leitung K-05a zuerst, dann Mitarbeiter K-12a, dann Leitung K-10d).
3. **Subagenten orchestrieren:** Haiku für Auflisten, Suchen, Abschreiben, Tabellen; Sonnet für Code und Fehlersuche. Jeder Subagent bekommt: einen Schritt, die Dateien, die er ändern darf (alle anderen nur lesen), eine eigene Arbeitskopie/Zweig, einen eigenen Testserver-Port, eigenen Browser-Tab. Zwei Subagenten nie an derselben Datei. Die Leitung der Spur prüft jedes Ergebnis selbst (Diff lesen, bauen, alle Tests, Browser mit echten Klicks) und trägt die Verantwortung.
4. **Fertig heisst geprüft:** bauen (`sh pruefen.sh`), alle Tests (test-fluss, test-story, test-kaskade, test-objekte, test-lpfrei, test-kern, `node werkzeuge/gold/invarianten.js selbsttest`), Browser. Erst dann STAND.md, Commit, Push.
5. **Übernahme in main:** Die Leitung übernimmt Zweige des Mitarbeiters nach eigener Browserprüfung (stehende Erlaubnis Davids). Der Mitarbeiter pusht seine Zweige und meldet «bereit» in STAND.md.
6. **Davids Entscheide** (K-09c Musteransicht, X-03 IDML, Seiten im Fluss ziehbar, Schwelle 24 px, Vorgabe-Radio, Mac-App Speichern beim Schliessen, M7-Import, 5 Entwürfe, doppelte «… 2.json»): nicht bauen, Schritt überspringen, in STAND.md als «wartet auf David» führen.

## Spur Mitarbeiter (Erhalt, Austausch, Lernpfad, Objekte, PowerPoint, Word)

Offen zur Abnahme durch die Leitung (gepusht): `ma-austausch` (Story-sichere Kopien, X-06b/K-01d, X-04b), `ma-lernpfad` (M-04-Nachtrag). Neue Schritte als eigene Commits auf denselben Zweigen aufsetzen ist erlaubt; die Leitung nimmt bis zum jeweils gemeldeten Commit ab (jetzt: ma-austausch bis bb97510, ma-lernpfad bis 9b2f605).

| Welle | Schritt | Zweig | Dateien (Beispiele, Bauplan massgeblich) | Helfer |
|---|---|---|---|---|
| 1 | 59-*-Schreibstellen auf Story-sicher umstellen (Liste unten) | ma-lernpfad | 59-kasten.js, 59-lp-einfuegen.js | 1 Sonnet |
| 1 | X-06c alle Leser und Schreiber nachführen (Rest nach 73df6ec) | ma-austausch | 07-dossier.js, 37-serie.js, 93-vergleich.js, 55-verweise.js, 80-pruefregeln-lp.js | 1 Sonnet; vorher 1 Haiku: alle `JSON.parse(JSON.stringify(` und `.bloecke` Schreibstellen auflisten |
| 1 | K-11a Spiegeln, dann K-11b Gruppe mit eigenem Koordinatenraum | ma-objekte (neu) | 13-objekte.js (belegt bis Übernahme), neue Datei bei Bedarf | 1 Sonnet je Teilschritt, nacheinander |
| 2 | X-06d Lernpfad/«Frei»/Seitenvorlagen in der Migration + X-04b-Rest (ein Subagent für beide, Bauplan) | ma-lernpfad | 06d-migrationen.js, 59-* | 1 Sonnet |
| 2 | X-06e Rückweg für Benutzer und Entwickler | ma-austausch | 04-ablage.js, 34-fassungen.js | 1 Sonnet |
| 2 | X-04a HTML-Dossier-Import auf das Story-Modell | ma-austausch | 48-import-html.js | 1 Sonnet |
| 3 | K-12a Text verkleinern, K-12b Form an Text (**erst wenn K-05a der Leitung in main ist**, 06-modell.js) | ma-objekte | 06-modell.js (kurz), Rahmen-Messung | 1 Sonnet |
| 3 | X-02a Gruppen als p:grpSp, X-02b AutoFit, X-02c PPTX-Import Gruppen (nach K-11, K-12; K-08 für Ebenenfolge: sonst Stapelfolge) | ma-objekte | 42-export-pptx.js, 46-import-pptx.js | 1 Sonnet nacheinander (gleiche Dateien) |
| 4 | X-05 Vorlagenpakete (nach K-05, K-09a/b, K-11 in main) | ma-austausch | Vorlagenpakete, 67-master.js nur lesen | 1 Sonnet |
| 4 | X-01a Word-Export, X-01b linkedTxbx, X-01c Word-Import (nach K-03, K-04, K-05, K-13 in main) | ma-word (neu) | 45-export-word.js, Word-Import | 1 Sonnet je Teilschritt, nacheinander |
| – | X-06f Freigabe-Probe auf Davids Ablage | – | braucht Davids Mac: macht die Leitung mit David | – |

Parallel möglich: Welle-1-Schritte untereinander (verschiedene Zweige, verschiedene Dateien). Die Mitarbeiter-Leitung prüft und pusht jeden Schritt einzeln.

**Für X-06c zusätzlich (grep der Leitung, gelesen, nicht geprüft):** 07-dossier.js:301 (push auf r.bloecke), 93-vergleich.js:217, 608, 668, 40-export-pdf.js:487–494 (splice auf r.bloecke; harmlos, falls dort schon auf LW.story.kopie gearbeitet wird). 69-seitenvorlagen.js:71/74 betrifft nur neue Seiten ohne Kette.

**59-*-Stellen** (Liste der Leitung, K-01e): 59-kasten.js:193–195, 323–324; 59-lp-einfuegen.js:194, 250, 271, 279. Muster: `var n = r.bloecke.slice(); n.splice(…); r.bloecke = n;` (bei verketteten Rahmen ist `r.bloecke` eingefroren; Zuweisung ersetzt den Anteil). Kein `push`/`splice` auf `r.bloecke` nach der Zuweisung, sondern auf `n`. Dazu 13-objekte.js:205 (L.klone: Story wird vermutlich ohne Blöcke vererbt) prüfen, gehört zu K-11 (gleiche Datei).

## Spur Leitung (Kern)

| Welle | Schritt | Wer | Dateien |
|---|---|---|---|
| 1 | K-01e Schreibstellen (ohne 59-*), `seite.ueberlauf` und «Tabelle teilen» bei Kette sperren | Leitung | 08, 10-editor, 30, 36, 53, 57, 60, 64, 83, 92 |
| 1 | Abnahme ma-austausch, ma-lernpfad; danach MODELL_V 3 (K-01d Teil 2) | Leitung | 06-modell.js |
| 1 | K-05a–d Formatvorlagen-Kaskade | Sonnet-Subagent (eigene Kopie) | 06-modell.js nach K-01d, 12-text.js nach ma-lernpfad-Übernahme |
| 1 | K-06c Prüfung «alles über LW.aendern» (nur lesen) | Haiku-Subagent | – |
| 2 | K-03a/b prüfen und übernehmen, K-03c, K-03d, dann E5 (Fluss bei neuen Dokumenten) | Leitung | 06b, 10d |
| 2 | Band-Einträge der neuen Befehle (kette.*, absatz.*, fluss.*) | Sonnet-Subagent | 14-band.js, 14c/14d |
| 2 | K-04b zeilenweises Teilen (Probelauf), K-04c Witwen/Waisen | Leitung | 10d |
| 3 | K-06a Transaktionen, K-06b Tipp-Zusammenfassung | Leitung | 00-kern.js |
| 3 | K-08a/b Ebenen (nach K-01d und K-11 in main) | Sonnet-Subagent | 13-objekte.js, Ebenen-Bereich |
| 3 | K-09a/b Muster mit Basis, Überschreiben | Sonnet-Subagent | 67-master.js |
| 3 | K-10a–c Hilfslinien, Lineal, Raster (nach K-11 in main; K-10d nach K-12a) | Sonnet-Subagent | neue Datei, 13-objekte.js (einrasten), Lineal |
| 3 | K-07a–c Textumfluss (nach K-08a) | Leitung | 10-editor, 10d |
| 4 | K-13a–d Abschnitte | Leitung + 1 Sonnet für K-13c | 06b, 10d, Seiteneinrichtung |
| 5 | Q-01 Gesamtprüfung | beide, Haiku-Helfer zum Auflisten | – |

## Wartepunkte zwischen den Spuren
- Leitung wartet auf: Abnahme-fähige Zweige (jetzt vorhanden), K-11 in main (vor K-08, K-10).
- Mitarbeiter wartet auf: K-05a in main (vor K-12a), K-03/K-04/K-05/K-13 in main (vor X-01), K-09a/b (vor X-05).
- Wer wartet, nimmt den nächsten Schritt seiner Spur, der nicht wartet.
