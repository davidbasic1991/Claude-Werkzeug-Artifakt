# A2: Tempo, Rückgängig, Speichern (Sonnet-A2)

Umfang: nur Messen und Lesen, keine Projektdatei geändert. Testserver http://127.0.0.1:8862/neu/index.html (gebaute Fassung `neu/index.html`; Zeilen aus dem Profil sind Zeilen dieser Datei, hier auf `src/js/…` übertragen). Playwright/Chromium headless (Software-Rendering, also eher langsamer als ein Mac), Fenster 1440×900, DSF 1. Ablage im Test: `browser` (localStorage, Präfix `lw1:`), gemessen über `LW.ablage.art`.
Kennzeichnung: **gemessen** = selbst im Browser gesehen, **gelesen** = im Code gesehen. Rohdaten und Skripte: `/tmp/claude-0/-home-user-lernwerkzeug/74c18dec-35a4-5bf2-8824-b291d4dd57ff/scratchpad/analyse-a/a2/` (`t4c.js` Tippmessung, `res3-*.json` Ergebnisse, `t8`–`t20b.js` übrige).

## 0. Messaufbau Tippen
- Neues Dokument A4 über «Neues Dokument» → Titel tippen → «Anlegen». Text echt mit Ctrl+V eingefügt (Zwischenablage per `navigator.clipboard.writeText` gefüllt, dann `keyboard.press('Control+V')`, geht durch `beiEinfuegen` in 10-editor.js:1019). 1 Seite = 3 Absätze; 20 Seiten = 109 Absätze à ca. 720 Zeichen; «60 Seiten» = 327 Absätze, ergab nach dem ersten Eingriff **60 Seiten** (Einfügen zeigte erst 51, siehe Befund T3).
- Tippen: 8 Wörter (66 Tasten), Takt 90 ms je Taste, nach jedem Wort 550 ms Pause (so läuft die 400-ms-Übernahme ins Modell und der Textfluss mitten im Tippen). Je Taste: `keydown`-Zeitstempel bis zum nächsten Frame (rAF) und bis nach dem Zeichnen (rAF + MessageChannel) = «paint». Dazu longtask-Beobachter, CDP-Profiler (200 µs), Heap (`Runtime.getHeapUsage` nach GC).
- Je Grösse zwei Stellen: **Ende** (Schreibmarke im letzten Rahmen) und **Anfang** (Seite 1). «Warmlauf»: vor der Messung ein Zeichen tippen und warten, bis Seitenzahl und Fluss ruhen (sonst messen wir das Nachführen der Seiten, Befund T3).

## 1. Tabelle der Messwerte

### Tippen: keydown bis Frame, Ziel < 100 ms (gemessen)
| Seiten | Stelle | paint Median | paint p95 | paint max | Tasten > 50 ms | Tasten > 100 ms | longtasks (>50 ms) |
|---|---|---|---|---|---|---|---|
| 1 | Ende | 15,7 ms | 51 ms | 63 ms | 5 von 65 | 0 | keine |
| 1 | Anfang | 16,7 | 54 | 60 | 6 | 0 | keine |
| 20 | Ende | 14,7 | 57 | 97 | 12 | 0 | keine |
| 20 | Anfang | 14,6 | 54 | 61 | 8 | 0 | 1 (88 ms) |
| 60 | Ende | **29,7** | **81** | **139** | 15 | **2** | 4 (51–81 ms) |
| 60 | Anfang | 13,1 | 63 | 79 | 5 | 0 | 2 (51, 58 ms) |
| 60 (ohne Warmlauf, erste Eingabe nach Einfügen) | Ende | 39–56 | 177–223 | 220–302 | 25 | **14** | 6–13 (51–215 ms) |

Event-Timing-API (1 Seite, 80 Tasten, Takt 70 ms): `keydown`/`input` meist 16–48 ms Dauer (8-ms-Raster), einzelne 64–80 ms; Verarbeitungszeit in den Handlern 0,2–4,6 ms, Ausreisser 9,5–13,6 ms.

### Kosten je Übernahme ins Modell und Fluss (gemessen, Mittel je Aufruf, ms)
| Seiten | `syncAusDom` | `LW.aendern` | `F.verteile` (eine Zeitscheibe) | Fluss misst bei Tippen am Ende |
|---|---|---|---|---|
| 1 | 1,1 | 2,3 | 4,1 | 1 von 1 Rahmen |
| 20 | 1,7 | 3,5 | 24 | 2 von 20 (`ab`=18) |
| 60 | 2,8 | 5,1 | 37 (156 Zeitscheiben à 30 ms in ca. 14 s) | **52 von 60 (`ab`=0)** |

### Verlauf-Speicher je Schritt (gemessen, Heap nach GC)
| Seiten | Grösse Story-JSON | Heap je Tippschritt | Schritte bis Grenze `MAX_SCHRITTE`=200 (gerechnet) |
|---|---|---|---|
| 1 | 0,3 KB | 41 KB | 8 MB |
| 20 | 89 KB | 186 KB | 37 MB |
| 60 | 275 KB | ca. 430 KB (4,3 MB / 10 Schritte) | **ca. 86 MB** |

### Speichern (gemessen)
| Messung | Wert |
|---|---|
| letzte Taste → Modell (`doc-geaendert`) | 350 ms (400-ms-Timer ab letzter Eingabe, 10-editor.js:999) |
| `doc-geaendert` → Schreiben | 1500 ms (16-rahmen.js:563) |
| letzte Taste → «Gespeichert» | ca. 1,85 s |
| «Speichert …» → «Gespeichert» | 1 ms (localStorage synchron) |
| Dauertippen 100 Zeichen im Abstand 200 ms (20,6 s) | **0 Schreibvorgänge, 0 Modelländerungen, 0 Verlaufsschritte** |
| Doc 60 Seiten (281 KB JSON) → Teile | 4 Teile: 16,9 / 153,8 / 119,6 / 0,04 Tsd. Zeichen |
| Tippen am Ende: neu geschrieben | 2 von 4 Teilen, 137 000 Zeichen |
| Tippen am Anfang: neu geschrieben | 3 von 4 Teilen, 291 000 Zeichen (fast das ganze Dokument) |
| Umlaut-Dokument (210 KB JSON, 2-Byte-Zeichen) | Teile 177 843 und 189 852 Byte, Grenze 190 000: eingehalten; Laden ergibt gleiche Länge |
| Speicher voll (5 242 017 Zeichen belegt) | Zustand «Nicht gespeichert», stehende Meldung mit «Erneut versuchen» |
| Auto-Fassungen auf 60-Seiten-Dokument | 17 Kopien füllen den Browserspeicher (5,23 Mio. Zeichen); danach scheitert das Speichern des Dokuments |
| Auto-Fassungen auf 20-Seiten-Dokument | 20 Kopien = 2,09 Mio. Zeichen (Deckel `MAX_AUTO_FASSUNGEN`=20 greift) |

## 2. Befunde Tippen (Aufgabe 1)

### T1 [TRÄGT] Pro Taste wird nichts umbrochen (gelesen + gemessen)
- Aufbau: Code gelesen, dazu Profil und Aufrufzähler im Browser.
- Je Taste läuft nur `beiEingabe` (10-editor.js:980): `schmutzig` markieren, `nummeriereDom`, `setzeLeer`, Ereignis `tippt`, dann den 400-ms-Timer neu starten (999). Die Übernahme ins Modell (`E.syncAusDom`, 536) und der Fluss (`text-gelesen` → `F.plane` → `F.jetzt`, 10d-fluss.js:545/591) laufen erst nach 400 ms Pause und nur für geänderte Seite und Story.
- Gemessen: bei 66 Tasten nur 9–10 `LW.aendern` und `F.verteile`-Anläufe, nicht 66. Das Ziel < 100 ms wird bei 1 und 20 Seiten an allen Tasten erreicht (max 97 ms).
- Die Gesamtlast am Rand: Band-Zustand (`aktualisiere` in 14d-band-zeichner.js:594 mit `queryCommandState`, 14i-band-befehle.js:64) etwa 1,5–2 ms je Taste, bei 1 Seite grösster Einzelposten im Profil, aber unkritisch.

### T2 [LÜCKE] Tippen am Ende langer Dokumente misst den Fluss ab Seite 1 neu (gemessen, Ursache gelesen)
- Aufbau: 60 Seiten, Warmlauf, Schreibmarke im letzten Rahmen, 8 Wörter. Aufrufprotokoll von `F.plane`/`F.verteile`: erster Aufruf mit `{frist:30, ab:50, schmutzAb:50}` (also nur ab Rahmen 50 gewollt), danach 20–150 Folgeaufrufe `{frist:30}`; `F.letzterLauf` = `{ab:0, gemessen:51–55, rahmen:51–55}`.
- Zahl: Profil `messe` (10d-fluss.js:125) **5,0 s Eigenzeit von 13,2 s**; 156 Zeitscheiben à 30 ms. Tasten, die in eine Zeitscheibe fallen: Median 29,7 ms, p95 81 ms, 2 Tasten > 100 ms (max 139 ms), 4 longtasks 51–81 ms. Tippen am Anfang desselben Dokuments: Median 13 ms (misst 1 Rahmen).
- Ursache (gelesen): 10d-fluss.js:297: «vor einem geteilten Absatz: vorne beginnen». Endet der Rahmen vor dem geänderten (`ab-1`) mit einem über die Seitengrenze geteilten Absatz (`alt.teile[...].schnitt` oder `.klemme`), wird `ab = 0` gesetzt und alles gemessen. Bei 20 Seiten traf es nicht zu (`ab`=18, 2 Rahmen gemessen), bei 60 Seiten schon. Bei Fliesstext mit langen Absätzen ist das an etwa jeder zweiten Seitengrenze der Fall (vermutet, nicht je Grenze gemessen).
- Folgefehler: Rechenzeit wächst linear mit der Seitenzahl, weil jeder Seitenwechsel im Mittelfeld gleichzeitig den Fluss und `ueberlaufMesse` (10-editor.js:691, `misseSeite` 630, Zeitscheibe 8 ms) bedient. `schmueckeAlle(null)` nach `neuZeichnen` geht über alle Seiten (10d-fluss.js:368ff).
- Randfälle: Anfang des Dokuments immer voller Lauf (`ab`=0), aber dort nur 1 Rahmen betroffen weil `Abbruch`-Zweig greift (Zeile ~308, «gleicher Anfang wie beim letzten Lauf»): Medianer Tipp 13 ms. Am Ende gibt es keinen frühen Abbruch, weil `i > L.schmutzAb` nie eintritt.
- Gegenprobe: gleiches Dokument, Schreibmarke auf Seite 1: `gemessen=1`, Tipp Median 13 ms.
- Lösung: den Lauf nicht bei `ab=0` neu beginnen, sondern ab dem Rahmen `ab-1` mit gespeichertem `vorlauf`/Schnitt des geteilten Absatzes (die Daten stehen in `alt.teile`). Aufwand **M**, Risiko mittel (Textfluss ist der Kern; Pflicht: Vergleich «voller Lauf = inkrementeller Lauf» über viele Dokumente). Billiger Zwischenschritt (**S**, geringes Risiko): Zeitscheibe bei Tasteneingabe verkleinern, `FRIST` 30 → 8–10 ms (10d-fluss.js:380), solange `tippTimer` oder Eingabe jüngst war.

### T3 [LÜCKE] Eingefügter langer Text erzeugt nicht alle Seiten, der Rest kommt bei der nächsten Eingabe nacheinander (gemessen)
- Aufbau: 327 Absätze einfügen, 1,5 s warten, `LW.fluss.beschaeftigt()`=false; Seitenzahl 51. Danach ein Zeichen tippen: Seitenzahl wächst im Sekundentakt auf 60 («Seiten nachgeführt», je mit `kopf:true`, damit voller Fluss mit `plane(null)`), insgesamt 14–16 s, der Cursor reagiert währenddessen mit p95 177–223 ms.
- Ursache: Einfügen erzeugt Seiten nur bis zur Messung; `nachfuehren` (10d-fluss.js, Aufruf bei `doc.fluss==='an'`) hängt je Lauf Seiten an und löst jedes Mal einen vollen Lauf aus (gelesen: 10d-fluss.js:368 Aufruf, :425 `nachfuehren`; gemessen: je Seite ca. 1 s).
- Randfall: Übersatz-Hinweis (Warndreieck bei Seite 1 im Seitenbereich) bleibt bis dahin stehen.
- Lösung: `nachfuehren` im Einfügen-Lauf bis zum Ende wiederholen (eine Transaktion), oder Seiten in einem Zug anlegen. **M**, Risiko mittel.
- Einfügen selbst (gemessen): 1 Seite 1,5 s, 20 Seiten 6,4 s, 51 Seiten 32–36 s, 11 Seiten 3 s (also schneller als linear wachsend: ca. n^1,5). Ein einziger Absatz von 400 000 Zeichen blockierte die Seite so lange, dass die Messung nach über 5 Minuten abgebrochen wurde (nicht zu Ende gemessen, gemessen bis Abbruch) [LÜCKE: kein Schutz gegen riesige Einzelabsätze].

### T4 Hotspots im Profil (gemessen, CDP)
| Seiten/Stelle | Eigenzeit oben | Gesamtzeit oben |
|---|---|---|
| 1 / Ende | `queryCommandState` 51 ms, `querySelectorAll` 38, `messe` 16 | Band `aktualisiere` 120 ms, `LW.melde` 72, Panel `zeichnePanel` 37 |
| 20 / Ende | `misseSeite`-Rumpf 176, `messe` 155, `misseSeite` 104 | `ueberlaufScheibe` 298, `F.jetzt` 232 |
| 60 / Ende | **`messe` 5702 ms**, `misseSeite` 488, `F.verteile` 433, `F.teil` 328 | `F.verteile` 7084, `messe` 6188, `ueberlaufScheibe` 956 |
| 60 / Anfang | `misseSeite` 648, `messe` 592 | `ueberlaufScheibe` 1253 |
Der Überlauf-Messer (`planeUeberlauf` 10-editor.js:586, 120 ms Wartezeit, dann `E.schmueckeAlle`) nimmt bei Tippen am Anfang eines 60-Seiten-Dokuments 1,2 s Eigenlast, in Scheiben à 8 ms.

## 3. Befunde Rückgängig (Aufgabe 2)

### R1 [TRÄGT, aber nicht wie Word] Zusammenfassen nach Zeit, nicht nach Wort (gemessen + gelesen)
- Aufbau: neues Dokument, 30 Zeichen verschieden schnell; Schritte aus `LW.verlaufListe()`.
- 30 Zeichen im Takt 40 ms (1,2 s): **1 Schritt**. 30 Zeichen im Takt 150 ms (4,5 s): **+3 Schritte**. 3 Wörter mit 1,2 s Pause: +3 Schritte (7 insgesamt).
- Gelesen: 00-kern.js:447: zusammengefasst, wenn `opt.tippen`, letzter Schritt war Tippen, Pause < `LW.TIPP_PAUSE` (1000 ms, 299), Schritt höchstens `LW.TIPP_DAUER` (3000 ms) alt, gleiche Einheit (Seite oder Story). Enter (`insertParagraph`) ist ein eigener Schritt «Absatz» (10-editor.js:991).
- Ergebnis: ein Schritt ist 1–3 s Tippen, nicht «ein Wort». Wörter lassen sich nicht einzeln zurücknehmen, ein flüssiger Schreiber verliert mit Ctrl+Z ca. 3 s oder ca. 5–10 Wörter. Alle Schritte heissen «Tippen» (in der Liste nicht zu unterscheiden), Zeit nur HH:MM.
- Lösung: Schrittgrenze zusätzlich an Wortende (Leerzeichen/Satzzeichen nach Buchstaben) setzen und `TIPP_DAUER` entkoppeln. **S**, Risiko gering (nur Heuristik in `LW.aendern`). Titel mit Textanfang, z. B. «Tippen: Die Pflegefa…» (**S**).

### R2 [WIDERSPRUCH / FEHLER] Ctrl+Z kurz nach dem Tippen verliert «Wiederholen» (gemessen, Ursache gelesen)
- Aufbau: «AAA», 1,5 s warten, «BBB», 1,5 s, «QQQ», sofort Ctrl+Z (echte Taste), dann Ctrl+Umschalt+Z. Aufrufprotokoll um `LW.aendern`/`LW.rueckgaengig`.
- Zahl: Ctrl+Z innerhalb der 400-ms-Frist: Text wird zurückgenommen (QQQ weg), Verlauf `{rueck:2, vor:0}` statt `{rueck:2, vor:1}`; Ctrl+Umschalt+Z meldet «Nichts zu wiederholen.», QQQ ist unwiederbringlich weg. Mit Pause > 400 ms: `{rueck:1, vor:1}`, Wiederholen geht.
- Ursache (gelesen): 00-kern.js:502 `LW.rueckgaengig` ruft `schritt(verlauf.rueck, verlauf.vor, 0)`; die Argumente (Array-Verweise) werden vor dem Aufruf ausgewertet. In `schritt` löst `LW.editor.syncAusDom()` (Zeile ~482) den noch nicht übernommenen Text als neuen Schritt aus; `LW.aendern` setzt dabei `verlauf.vor = []` (Zeile 463) und ersetzt das Array. Danach schiebt `nach.push(s)` den Schritt in das **alte, nicht mehr verwendete** Array.
- Folgefehler: der Verlauf-Bereich zeigt den Schritt nicht als «rückgängig gemacht»; ⌘⇧Z/⌘Y tut nichts; die zurückgenommene Eingabe ist verloren. Tritt bei jedem schnellen «tippen, merken, ⌘Z, doch nicht» auf, also im Alltag.
- Randfälle: gleiches Muster bei `LW.wiederholen` (dort aber `vor` meist leer), bei `LW.verlaufSpringe` (nutzt `schritt` ebenfalls).
- Gegenprobe: gleiche Folge mit Pause > 400 ms: Wiederholen funktioniert.
- Lösung: in `LW.rueckgaengig`/`LW.wiederholen` zuerst `LW.editor.syncAusDom()` aufrufen und erst danach `verlauf.rueck`/`verlauf.vor` übergeben (oder in `schritt` innerhalb die Arrays neu lesen). **S**, Risiko gering; Gegenprobe-Test: «tippen, ⌘Z, ⌘⇧Z» in <400 ms.

### R3 [TRÄGT] Ctrl+Z echt, Verlauf-Bereich, Hinweis nach Löschen (gemessen)
- Ctrl+Z / Ctrl+Umschalt+Z funktionieren (16-rahmen.js:632, `preventDefault`, eigener Verlauf statt Browser-Undo). Stand nach 3×Ctrl+Z: 7 → 4 Schritte, Text bis «…1234» zurück; Schreibmarke nach Undo am Ende der Änderung (`Anker "AAA", Offset 3`).
- Bereich «Verlauf» (17e-bereich-verlauf.js) ist über Befehl `verlauf.zeigen` und das Uhr-Symbol rechts sichtbar (Foto `…/a2/s8-verlauf.png`): «7 von 7 Schritten», Liste «Ursprung» + 7 × «Tippen» mit Uhrzeit, aktueller Stand hervorgehoben, rückgängig gemachte blass; Klick springt (`LW.verlaufSpringe`, 00-kern.js:529).
- «Rückgängig»-Hinweis nach Löschen: Seite löschen (⋯ → Löschen → Bestätigung) zeigt Toast «Seite gelöscht. [Rückgängig]» (`ui.geloescht`, 02-ui.js:206). Klick auf «Rückgängig»: 5 → 6 Seiten, Verlauf `{rueck:1, vor:1}`. Der Toast verschwindet bei jeder neuen Änderung (02-ui.js:~214), damit der Knopf nichts Falsches zurücknimmt. Er blieb mindestens 8 s sichtbar.

### R4 [LÜCKE] Verlauf speichert ganze Seiten bzw. ganze Geschichten, keine Deltas (gemessen + gelesen)
- Gelesen: 00-kern.js:310 `aufnahme()` serialisiert Kopf, die geänderten Seiten und alle Stories, die auf diesen Seiten liegen, als JSON-Zeichenketten; `LW.aendern` (390) legt je Schritt `[vorher, nachher]` ab (zwei vollständige Zeichenketten je Einheit). `MAX_SCHRITTE` = 200 (298).
- Gemessen: 41 KB / 186 KB / ca. 430 KB je Schritt bei 1 / 20 / 60 Seiten (Tabelle oben), weil bei Dokumenten mit einer Hauptgeschichte (`doc.stories`, entsteht schon beim ersten Einfügen) die **ganze Story** zweimal pro Schritt im Speicher liegt. 200 Schritte bei 60 Seiten ca. 86 MB (gerechnet).
- Folgen: Speicherdruck und GC-Pausen bei langen Dokumenten; Verlauf ist nur im Arbeitsspeicher, beim Öffnen eines Dokuments geleert (16-rahmen.js:232), nach Neustart weg.
- Lösung: Story zeilenweise nach Absatz (`b.id`) aufteilen und je Schritt nur geänderte Absätze speichern (Delta auf Blockebene); `vor` des nächsten Schritts mit `nach` des vorigen teilen (heute zwei getrennte Zeichenketten). **M–L**, Risiko mittel (Rückgängig ist zentral; viel Testbedarf). Zwischenschritt (**S**): `MAX_SCHRITTE` nach Speicherbudget (z. B. 20 MB Summe der Zeichenlängen) statt fest 200.

## 4. Befunde Speichern (Aufgabe 3)

### S1 [TRÄGT] Ziel, Zeitpunkt und Ehrlichkeit der Anzeige (gelesen + gemessen)
- Ziel: `A.art` aus `kontoStand` (04-ablage.js:48–55): Konto-Datenbank wenn `db` und `user.id` verfügbar, sonst `browserKv` (localStorage, Präfix `lw1:`, 33–37), in der App `datei` (03-ablage-datei.js). Hier im Test: `browser`; Statuszeile rechts «Nur in diesem Browser gespeichert» (16-rahmen.js:499 `zeichneOrt`).
- Zeitpunkt: `LW.an('doc-geaendert')` setzt «Nicht gespeichert» (`offen`) und startet 1500 ms (16-rahmen.js:560–565), nach 400 ms Tipp-Pause; ausserdem Ctrl+S, Wechsel in die Bibliothek, `beforeunload` und `visibilitychange` (693/697).
- Ehrlichkeit: `setzeSpeicher('gespeichert')` steht nur im `then` von `A.speichern` (16-rahmen.js:543) und nur wenn zwischenzeitlich nichts Neues kam (`if (!ungespeichert)`); `tippt` schaltet «Gespeichert» sofort wieder auf «Nicht gespeichert» (566). Gemessen: Folge «Nicht gespeichert» (7 ms) → «Speichert …» (2021 ms) → «Gespeichert 21:47» (2022 ms), `localStorage.setItem` der drei Einträge (Teil, Kopf `d-<id>`, `index`) liegen bei 2022 ms, also **vor** der Anzeige. Reihenfolge im Code: Teile → Kopf → alte Teile löschen → Index (04-ablage.js:362–398).
- Gegenprobe Quota (S3) und Konflikt (S5) zeigen jeweils «Nicht gespeichert», nicht «Gespeichert».

### S2 [LÜCKE] Dauertippen ohne 400-ms-Pause wird nie gespeichert (gemessen, Ursache gelesen)
- Aufbau: 100 Zeichen im Abstand 200 ms (20,6 s) ohne Pause.
- Zahl: 0 `setItem`-Aufrufe, 0 `doc-geaendert`, 0 Verlaufsschritte; Status «Nicht gespeichert» blieb (richtig), aber nichts wurde gesichert.
- Ursache (gelesen): 10-editor.js:998–999 `clearTimeout(tippTimer); tippTimer = setTimeout(syncAusDom, 400)`: jeder Tastendruck startet den Timer neu, es gibt keine Höchstfrist.
- Folgefehler: Absturz, Strom, Tab-Kill während längerem Schreiben ohne Atempause vernichtet alles seit der letzten Pause. Nach einer Pause Enter oder Wortwechsel gilt ohnehin 1,85 s.
- Randfälle: Abstand 90 ms bei schnellen Schreibern, Einfügen aus Diktat; `beforeunload` rettet (siehe N2), `kill` nicht.
- Gegenprobe: Takt 90 ms mit Pausen von 550 ms nach jedem Wort speichert normal.
- Lösung: Höchstfrist (z. B. 5 s seit erster ungeprüfter Eingabe) neben dem 400-ms-Timer. **S**, Risiko gering.

### S3 [TRÄGT] Voller Speicher (gemessen)
- Aufbau: localStorage per Skript bis zum Fehler gefüllt (5 242 017 Zeichen), 8 Einträge à 100 Zeichen freigegeben, dann getippt.
- Ergebnis: Zustand `fehler`, Statuszeile «Nicht gespeichert [Erneut versuchen]», stehende Meldung «Das Dokument liess sich nicht speichern. Der Speicher im Browser ist voll. Lösche alte Dokumente oder leere den Papierkorb …» (Foto `s18-voll.png`). Aufräumen funktioniert (`raeumeNeueAuf`, 04-ablage.js:212): vorheriger Stand bleibt les- und ladbar («Vorher gespeichert.»), keine Waisen-Teile (3 `lw1:`-Schlüssel). `beforeunload` warnt (defaultPrevented = true). Nach Platz schaffen und «Erneut versuchen»: «Gespeichert 21:51».
- Schönheitsfehler: Knopf «Erneut versuchen» überlappt das Schliessen-Kreuz der Meldung (Foto); keine Vorwarnung bei knappem Platz.

### S4 [LÜCKE] Automatische Fassungen füllen den Browserspeicher still (gemessen)
- Aufbau: 60-Seiten-Dokument (281 KB), dann `LW.ablage.fassungSpeichern(id, '', true)` wiederholt (derselbe Aufruf wie 16-rahmen.js:547, alle 10 Minuten bei Änderung, höchstens 20 je Dokument, 04-ablage.js:19/:~452).
- Zahl: **17 Kopien** passen, die 18. scheitert (Quota). Danach scheitert das normale Speichern: «Das Dokument liess sich nicht speichern. Der Speicher im Browser ist voll». Bei 20 Seiten: 20 Kopien = 2,09 Mio. Zeichen (40 % des Speichers), also mit 3 Dokumenten dieser Grösse voll.
- Ursache (gelesen): `fassungSpeichern` schreibt immer eine volle Kopie (`schreibeTeile(JSON.stringify(doc))`, 04-ablage.js:411ff); der Fehler der Auto-Fassung geht nur in `console.error` (16-rahmen.js:547). Keine Reihenfolge «erst Nutzdaten, Fassung nur wenn Platz».
- Folgefehler: Der Nutzer sieht keine Ursache, bis das Dokument selbst nicht mehr speichert. Papierkorb/andere Dokumente belegen denselben Topf.
- Lösung: Auto-Fassung nur bei freiem Platz (Vorab-Schätzung Dokumentgrösse × 2 plus Reserve; `A.speicherbedarf` existiert, 04-ablage.js:270), Deckel nach Bytes statt nach Anzahl, Fassungen zwischen Teilen teilen (nur geänderte Teile neu, Mechanismus `tg` existiert schon). **M**, Risiko mittel.

### S5 [TRÄGT] Grosse Dokumente und Eintrag > `MAX_BYTES` 190 000 (gemessen + gelesen)
- Gelesen: `teileNachSeiten` (04-ablage.js:166): Kopf, je Seite eine Einheit, je Story eine Einheit; zusammengesetzt genau `JSON.stringify(doc)`. Einheit > 150 000 Zeichen oder > 190 000 Byte wird mit `teile()` in Stücke geschnitten (Zeilen ~72–81, 5 mal 0,8-Schrumpfung bis die UTF-8-Grösse passt). Unveränderte Teile werden per Fingerabdruck übersprungen (`fpMerke`, `tg`).
- Gemessen: 60 Seiten → 4 Teile (16,9 / 153,8 / 119,6 / 0,04 Tsd. Zeichen); Umlauttext 51 Seiten → 177 843 und 189 852 Byte (Grenze 190 000 eingehalten, Teile nach Zeichen unterschiedlich lang), Laden liefert dieselbe Länge. 
- [LÜCKE-Teil] Eine Haupt-Story ist **eine** Einheit, darum schneidet `teile()` sie nach festen 150 000 Zeichen. Eine Änderung vorne verschiebt alle Grenzen dahinter: Tippen am Anfang schrieb 3 von 4 Teilen (291 000 Zeichen), am Ende 2 von 4 (137 000). Auf localStorage 1 ms, auf der Konto-Datenbank (Netz, 15–20 s Frist `mitFrist`, 04-ablage.js:12) aber je Speichern 120–290 KB: bei 400 Seiten Text Megabytes pro Taste-Pause (vermutet, im Test nicht messbar, da kein Konto).
- Lösung: Story in Absatz-Gruppen schneiden (z. B. 50 Absätze je Teil, Grenzen an Block-Ids) statt nach Zeichenzahl: so ändert sich nur ein Teil. **M**, Risiko mittel (Format `tg` kompatibel; ältere Programmfassungen können ohnehin kein `tg`).

## 5. Befunde Neustart und mehrere Fenster (Aufgabe 4)

### N1 [TRÄGT] Normaler Neustart (gemessen)
- Aufbau: `launchPersistentContext(prof1)`, Dokument «Neustart» anlegen, «Erster Satz. Zweiter Satz mit Umlaut äöü.» tippen, 3 s warten, Browser schliessen, neu öffnen.
- Ergebnis: Bibliothek zeigt Dokument mit gleichem Namen, Datum, 1 Seite; Text vollständig inkl. Umlaute. Das Programm öffnet nach dem Start die **Bibliothek**, nicht das zuletzt bearbeitete Dokument [LÜCKE gering, Wunsch möglich].

### N2 [LÜCKE / TRÄGT] Sofort nach dem Tippen schliessen (gemessen)
- Prozess/Kontext ohne `beforeunload` geschlossen (Absturz-Simulation, `context.close()`), unmittelbar nach dem Tippen von « LETZTE EINGABE»: nach dem Neustart fehlt sie (Stand: «…äöü.»). Verlustfenster 1,85 s (Entprellung) oder länger (S2).
- Tab-Schliessen mit `beforeunload` (`page.close({runBeforeUnload:true})`) nach « ZWEITE»: Browser zeigt die Rückfrage (16-rahmen.js:689), der Text ist nach dem Neustart **vorhanden**: `E.syncAusDom` (10-editor.js:1121) und `jetztSpeichern` (16-rahmen.js:693) laufen in der Rückfrage; localStorage schreibt synchron.
- Gegenprobe: Takt und Wartezeit wie N1 ergibt Stand ohne Verlust.
- Lösung für Absturzfall: S2 (Höchstfrist) und kürzere Entprellung bei kleinen Dokumenten (z. B. 600 ms für localStorage). **S**, Risiko gering.

### N3 [TRÄGT, mit Lücke] Zwei Fenster, gleiches Dokument (gemessen)
- Aufbau: Fenster A und B im selben Kontext (gleicher localStorage), beide öffnen dasselbe Dokument. A tippt « A-Text.» und speichert (Gespeichert 21:49). B tippt « B-Text.».
- Ergebnis: B zeigt nach Speicherversuch «Nicht gespeichert: in einem anderen Fenster geändert [Lösen]» und eine Meldung im Alarmfeld (`geladenGen[id] !== alt.gen`, 04-ablage.js:348, Fehler mit `konflikt = true`; 16-rahmen.js:484–521). Die Ablage bleibt bei A («Ausgang. A-Text.»). B tippt weiter: Status bleibt Konflikt, kein neuer Speicherversuch, nichts geht verloren. «Lösen» öffnet den Dialog «Zwei Stände dieses Dokuments» mit «Anderen Stand laden» / «Meinen Stand behalten». «Meinen Stand behalten» (`erzwingen`) überschreibt: Ablage «Ausgang. B-Text. mehr B.», **A-Text ist weg**. A bekommt beim nächsten Tippen seinerseits den Konflikt.
- Lücken: (1) Warnung erst nach der Speicherfrist (hier erst nach ca. 2,3 s), es gibt keinen `storage`-Listener (gelesen: kein `'storage'` im Code, Befund per grep). (2) Kein Zusammenführen (nur «A oder B»); der Dialog verweist auf Fassungen, bietet aber keinen Knopf «Meinen Stand als Fassung sichern, dann Anderen laden». (3) Prüfung und Schreiben sind nicht atomar (`kv.get('d-id')` → Teile → Kopf), also bleibt bei echter Gleichzeitigkeit zweier Prozesse ein winziges Fenster (vermutet, nicht messbar).
- Lösung: `storage`-Ereignis auswerten und sofort «Dokument anderswo geändert» zeigen; im Dialog den eigenen Stand vor dem Überschreiben automatisch als Fassung (`A.fassungSpeichern(id, 'Vor Überschreiben', false)`) ablegen. **S–M**, Risiko gering.

## 6. Zusammenfassung nach Gewicht
1. **R2** (Wiederholen verloren bei schnellem ⌘Z), **S**, Risiko gering: eindeutiger Programmfehler, 00-kern.js:502/463.
2. **S4** (Auto-Fassungen füllen den Speicher, danach Speichern scheitert), **M**.
3. **T2/T3** (Tippen am Ende bzw. erste Eingabe nach Einfügen bei 50+ Seiten bis 300 ms Verzögerung, 14 s Nachlauf), **M**.
4. **S2** (Dauertippen ohne Pause nie gespeichert), **S**.
5. **R1/R4** (Schritte nach Zeit, 3 s; Verlauf als Voll-Schnappschuss, ca. 430 KB je Schritt bei 60 Seiten), **S bis L**.
6. **N3** (Konflikt erst beim Speichern, überschreiben ohne Sicherung), **S–M**.
7. **S5** (Story als eine Einheit: Tippen vorne schreibt fast alles neu), **M**.

Nicht messbar: Konto-Ablage (`kontoKv`, kein `db`/`user` im Test), Mac-Datei-Ablage (`03-ablage-datei.js`, nur installierte App), echte Mac-Hardware-Zeiten. Zeitwerte stammen aus Headless-Chromium mit Software-Rendering. Alle Browser sind geschlossen.
