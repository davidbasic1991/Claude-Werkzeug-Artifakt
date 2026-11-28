# Bremse beim Bearbeiten: Fehlerliste nach der Prüfung (28.11.2026)

Geprüft an LS 1.05 (115 Seiten) in der Testkopie. Kennzeichnung: **gemessen** = im Browser gesehen, **gelesen** = im Code gesehen.
Berichte der Subagenten: Scratchpad `welle1/` (A Speichern, B/C Review, D 540 ms, E :has, F Exporte, G Funktionen, H Seitenangaben).

## In Ordnung (keine Arbeit nötig)
| Punkt | Beleg |
|---|---|
| Speichern verliert keine Daten (Neuladen gleich, altes Format lädt, Abbruch lässt vorige Fassung ladbar, Fassungen, Löschen) | gemessen (A, von mir nachgemessen) |
| Exporte vollständig: PDF 115, Formular-PDF 115, Broschüre 58, PowerPoint 115 Folien, Word | gemessen (F, von mir nachgezählt) |
| Ausfüllfelder bei Schutz, Kommentar beim Duplizieren, Panel nach Aufklappen, Sprung zu Seite 110, Suche, Lineal, Modus «Lücke» | gemessen (G; Panel und Lücke von mir) |
| Alle 76 Änderungen mit Seitenangabe melden die richtigen Seiten | gelesen (H) |
| `:has()`-Regeln bremsen nicht (alle zusammen 0,15 ms) | gemessen |

## Fehler und Bremsen, Vorschlag je Punkt
| # | Was | Wirkung | Beleg | Vorschlag | Aufwand |
|---|---|---|---|---|---|
| F1 | Erstes Tippen nach dem Öffnen blockiert ~540 ms: nach dem Öffnen vergisst der Editor den gezeichneten Stand (`10-editor.js:249`) | einmaliges Stocken | gelesen (Ursache), gemessen (685 ms) | Teil A des Patches `D-vorschlag.diff` (3 Zeilen) | klein |
| F2 | Tippen: ~4 Blockaden à ~70 ms je Buchstabe. Hauptanteil: gleitende Reiter-Markierung (`03-glas.js`, `stelle`) läuft 12× je ~29 ms, Panel zeichnet je Taste neu (~14 ms) | Tippen fühlt sich zäh an | gemessen | Ursache weiter eingrenzen (warum jede Einfügung ~10 ms kostet), dann gezielt beheben; Gleiter nur bei echtem Reiterwechsel messen | mittel, Ursache noch offen |
| F3 | Enter (neuer Absatz) löst jedes Mal die volle Runde über alle Seiten aus (~550 ms) | Stocken bei jedem Enter | gemessen (B gelesen) | Vergleich in `schmuckStand` auf das beschränken, was andere Seiten wirklich brauchen | mittel |
| F4 | Abgebrochenes Speichern lässt Datenmüll liegen (28–58 Einträge), wird nie aufgeräumt | Speicher füllt sich, besonders wenn er schon knapp ist | gemessen | im Fehlerfall alle gerade geschriebenen Teile löschen (`04-ablage.js` 170–183, 243–262) | klein |
| F5 | Neues Speicherformat ist mit älteren Fassungen des Werkzeugs nicht lesbar | nur wenn eine alte Fassung dasselbe Konto benutzt | gelesen | Kommentar korrigieren; vor dem Hochladen ins alte Artifact bedenken | klein |
| F6 | Feld `tg` wird nur geschrieben, wenn Teile wiederverwendet werden | Risiko, falls die Konto-Datenbank Einträge zusammenführt statt ersetzt | gelesen | `tg` immer schreiben | klein |
| F7 | Vorschaubilder der Seitenleiste veralten (z. B. Inhaltsverzeichnis auf Seite 1 nach Änderung einer Überschrift auf Seite 3) | nur Vorschau falsch | gelesen (Fehler bestand schon vor der Bremsen-Arbeit) | gleichen Vergleich wie im Editor verwenden (`11-seiten.js:516`) | klein |
| F8 | Volle Überlaufmessung blockiert am Stück | Stocken beim Ansichtswechsel | gelesen | Teil B des Patches `D-vorschlag.diff` (Zeitscheiben) | mittel |

## Stand der kleinen Reparaturen (28.11., gebaut, Testkopie)
| # | Stand | Beleg |
|---|---|---|
| F1 | behoben: erstes Tippen nach dem Öffnen ohne Block über 64 ms (vorher 685 ms) | im Browser geprüft (8793, Browserfenster verborgen) |
| F4 | behoben: Fehler bei Teil 3, Teil 0, Kopf, Verzeichnis lassen 0 Einträge Müll (vorher 28–58); Schlüssel vorher = nachher (400) | im Browser geprüft (8802, PR.f4, PR.f1 ok) und Node-Test |
| F5 | Kommentar korrigiert | gelesen |
| F6 | `tg` wird immer geschrieben | Node-Test |
| F7 | behoben: Vorschau Seite 1 (automatisches Inhaltsverzeichnis) zeigt geänderte Überschrift von Seite 7 | im Browser geprüft (8802) |
| neu | Folge von F7: Jedes Enter baut jetzt die ganze Seitenleiste samt Vorschaubildern neu (0 von 20 Bildern blieben). Gleiche Ursache wie F3, wird mit F3 behoben | im Browser geprüft |
| F3 | behoben: Enter schmückt 1 Seite statt alle (der alte Vergleich hätte die volle Runde ausgelöst, der neue nicht); Vorschaubilder bleiben (20 von 20). Neue Funktion `LW.dossier.stand` (07-dossier.js), benutzt von 10-editor.js und 11-seiten.js. Verzeichnis und Vorschau folgen einer geänderten Überschrift; Querverweis auf einen verschobenen Absatz zeigt die neue Seite (Seite 10 → 12). Nach Enter bleiben 3–6 Blockaden à 60–77 ms: das ist F2 | im Browser geprüft (8802, Fenster verborgen) |
| F8 | gebaut (Zweig `f8-zeitscheiben`): Teil B von Hand eingebaut. Der volle Durchgang läuft in Zeitscheiben (8 ms, erst die aktuelle Seite, Rest per requestIdleCallback). Wenige Seiten (≤ 4, Tippen) werden sofort gemessen. Ferne Seiten werden nur für die Messung kurz sichtbar gestellt (`lw-misst`). Abweichungen vom Diff: (1) Teil A war schon da (F1), (2) die Prüfung auf freie Rahmen (Runde 6) ist übernommen, (3) die Seiten werden mit derselben Suche wie `E.seiteEl` gesucht, (4) ein neuer Teil-Durchgang übernimmt die noch ungemessenen Seiten eines abgebrochenen vollen Durchgangs. Messung mit 115 Seiten: vorher 63–198 ms am Stück, nachher längste Scheibe 18–24 ms; bis alle Seiten gemessen sind 2,8–3,1 s. Mit 80 und 115 Seiten (darunter 78 bzw. 113 ferne) sind Hinweise und Streifen gleich wie vorher, auch beim Tippen und nach einem Ansichtswechsel; keine Konsolenfehler | in headless Chromium mit Playwright geprüft (Vergleich gegen main), nicht im echten Fenster und nicht im Artifact |
| F2 | behoben (28.11., Commit 343e7b8): Die rechte Leiste ersetzte bei jeder Taste ihr ganzes Blatt (Stil, Layout, Gleiter). Jetzt nur, wenn das neue Blatt anders aussieht (`17-panel.js`, blattSig). 5 Buchstaben: vorher 5 Blockaden à ~60 ms, nachher 0; Enter ohne Blockade; Knöpfe der Leiste wirken weiter | im Browser geprüft (8793, Fenster verborgen) |
| F8 nachgeprüft | Leitung, 28.11.: LS 1.05 Ansichtswechsel main 1038 ms am Stück, F8 71 ms; Testdokument 60 Seiten mit 3 zu vollen Seiten (5, 40, 58): gleiche Hinweise und Streifen wie main. Zusammengeführt (PR #3) | im Browser geprüft (8802, Fenster verborgen) |
| Rest | Kopf-Zeitüberschreitung, bei der der Kopf doch ankam: 2 alte Teile bleiben liegen (wenig, nichts gelöscht, was gebraucht wird) | Node-Test |

## Noch nicht geprüft
- Speichern im echten Artifact über die Konto-Datenbank (nur Nachbildung geprüft).
- Lernpfad-Export, Drucken in der Mac-App, Handzettel bei Präsentationen.
- Word und PowerPoint nur als Datei geprüft, nicht im Programm geöffnet.
