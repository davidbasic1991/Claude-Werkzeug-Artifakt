# Lernwerkzeug: Vorschlagsliste (Stand 27.11.2026)

Grundlage: Live-Fassung 1795804750-fa41, bytegenau kopiert (sha256 stimmt mit dem Server überein). Vier Analyseberichte in diesem Ordner (1 bis 4), dazu eigene Messungen im Browser an einer lokalen Kopie.

Kennzeichnung: **gemessen** = selbst im Browser geprüft. **gelesen** = im Code belegt (Datei:Zeile steht im jeweiligen Bericht). **vermutet** = aus dem Code geschlossen, nicht bestätigt.

Spalte «Plan»: **U** = wird umgesetzt (Empfehlung). **Z** = zurückgestellt, mit Grund. **E** = braucht Davids Entscheid.

## A. Orientierung, Abläufe, Wörter

| Nr. | Befund | Beleg | Vorschlag | Aufwand | Plan |
|---|---|---|---|---|---|
| A1 | Gleiche Sache, verschiedene Namen: «Export» / «Prüfen und exportieren»; «Speichern» meint Ablage, Datei und Sichern; «Fassung» meint zweierlei | gelesen (1: B2, B25; 4: Nr. 12) | Wörterliste festlegen und in der Oberfläche durchziehen | klein–mittel | U |
| A2 | Innensprache sichtbar: «noch gespielt», «echt», «Etappe», «Artefakt» | gelesen (4: Nr. 13) | Durch Anwendertexte ersetzen | klein | U |
| A3 | Befehlssuche ⌘K hat keinen sichtbaren Zugang; 43 Befehle sind nur dort erreichbar | gelesen (1: B18; 4: Anhang A) | Suchfeld «Befehle suchen» im Kopf | klein | U |
| A4 | Seite duplizieren, löschen, verschieben nur per Rechtsklick oder ⌥-Pfeil | gelesen (1: B4) | «⋯»-Knopf an jeder Seitenkarte (Menü besteht schon) | klein | U |
| A5 | «Neue Seite» an 4 Orten, aber nicht im Menüband | gelesen (1: B3) | Knopf im Reiter «Einfügen» | klein | U |
| A6 | Toter Knopf «Änderungen» (öffnet nur einen Hinweis); «Einfügen» im Rechtsklick-Menü immer gesperrt | gelesen (1: B11) | Ausblenden bzw. mit klarem Grund | klein | U |
| A7 | Modus «Lernende» ohne Erklärung | gelesen (1: B21) | «Vorschau Lernende» mit Hinweisstreifen und Rückweg | klein | U |
| A8 | Dokumentbefehle (Papierkorb, Kopie für neue Klasse, Lernsituation) stehen im Reiter «Export»; Titel nur im Panel änderbar | gelesen (1: B8, B9); gemessen (Reiter «Export» ausgelesen) | Dokument-Menü am Titel im Kopf; Titel dort umbenennbar | mittel | U |
| A9 | Reiter «Export» mischt Speichern und Übernehmen; HTML-Dossier und Projektdatei fehlen dort | gemessen; gelesen (4: Nr. 15) | Zwei Gruppen «Speichern als» und «Übernehmen», fehlende Einträge ergänzen | klein | U |
| A10 | Reiter «Gestaltung» zeigt bei A4-Dokumenten graue Folienwerkzeuge | gemessen (Liste ausgelesen); gelesen (1: B19) | Band richtet sich nach der Dokumentart | mittel | U |
| A11 | Menüband: 88 Symbolknöpfe ohne Text | gelesen (1: B19); gemessen | Kurze Beschriftung bei den Hauptknöpfen je Reiter | mittel | U |
| A12 | Export hat 5 Eingänge mit 5 Verhalten | gelesen (1: B1) | Alle Wege führen in dasselbe Export-Fenster | mittel | U |
| A13 | Bereichszustände (Seitenleiste, Panel, Band-Klappe) werden nicht gemerkt; Rückweg ist eine 5 px breite Lasche | gelesen (1: B20; 2: Nr. 13) | Zustand merken, Lasche und Griffe 24 px breit | klein | U |
| A14 | Ansicht «Funktionen» ist ein Bau-Verzeichnis und steht in der Hauptnavigation | gelesen (1: B10) | Ins Hilfe-Menü verschieben | mittel | E |
| A15 | «Editor» und «Export» in der Schiene klickbar, wenn kein Dokument offen ist | gelesen (1: B14) | Dann gesperrt, mit Grund | klein | U |
| A16 | Zwei «?»-Knöpfe, Seitenzahl an 5 Orten | gelesen (1: B5, B6) | Einen Hilfe-Zugang; Seitenzahl bleibt in Status- und Zoomleiste | klein | U |

## B. Zustände und Rückmeldung

| Nr. | Befund | Beleg | Vorschlag | Aufwand | Plan |
|---|---|---|---|---|---|
| B1 | Fehlermeldungen zeigen technischen Rohtext, in drei Wendungen; 37 Toasts hängen `e.message` an | gelesen/gezählt (4: Nr. 1) | Eine Funktion für Fehlertexte: was ging schief, was tun | mittel | U |
| B2 | Kein einheitlicher Fortschritt bei Import und Export; Doppelstart-Schutz fehlt bei Word/PowerPoint-Export und Word/HTML-Import | gelesen (4: Nr. 4, 5) | Fortschritts-Toast als Baustein, gemeinsamer Merker | mittel | U (ohne echtes Abbrechen) |
| B3 | Löschen uneinheitlich: Toast nur mit «⌘Z», teils gar keine Meldung (Tabelle, Zeile, Baustein) | gelesen (1: B15; 4: Nr. 11) | Überall Toast mit Knopf «Rückgängig» | klein | U |
| B4 | Speichern: Fehler leise, keine Warnung beim Schliessen des Tabs | gelesen (1: B13; 4: Nr. 16) | Fehler als deutliche Meldung mit «Erneut versuchen»; Warnung bei ungespeichertem Stand | mittel | U |
| B5 | «Keine Hinweise. Du kannst exportieren.» gilt nur für 9 Prüfquellen | gelesen (4: Nr. 6) | Text ehrlich machen (was geprüft wurde) | klein | U |
| B6 | Weitere Prüfer (Rechtschreibung, Stilsuche, Kommentare) als Hinweisquellen anschliessen | gelesen (4: Nr. 6) | Quellen aufnehmen | mittel | Z: greift in die Prüflogik ein, nicht in die Oberfläche |
| B7 | Exporthinweise nur als Toast, PowerPoint kürzt bei 4; Lernpfad-Import verwirft seinen Bericht | gelesen (4: Nr. 2, 3) | Ein gemeinsamer Berichtsdialog | mittel | U |
| B8 | Leerzustände in rund 10 Formen | gelesen (3: 4.6; 4: Nr. 8) | Ein kleiner Leer-Baustein (Symbol, Satz, Knopf) | klein | U |
| B9 | Dialoge: «Schliessen» mal Haupt-, mal Nebenknopf; Eingaben gehen bei Klick daneben verloren; Startfokus auf «Endgültig löschen» | gelesen (4: Nr. 9, 10; 2: Nr. 9) | Regel: Anzeige = «Schliessen», Eingabe = «Abbrechen» + «Übernehmen»; Rückfrage bei geänderten Eingaben; Fokus auf «Abbrechen» bei Löschen | klein–mittel | U |
| B10 | Grenzen verstreut; Projektdatei prüft bei 54 MB, meldet aber «40 MB» | gelesen (4: Nr. 17) | Text korrigieren, Grenzen an einem Ort | klein | U |
| B11 | Word-Export rät zur Internetverbindung, obwohl alles eingebettet ist | gelesen (4: Nr. 18) | Text korrigieren | klein | U |
| B12 | HTML-Dossier «Original» speichert nicht automatisch | gelesen (1: B16) | Auto-Speichern wie im Editor | mittel | Z: ändert das Speicherverhalten deiner Daten; eigener Auftrag mit Test am echten Dossier |

## C. Barrierefreiheit

Schon gut (gelesen und gemessen): Sprache, Sprungmarke, Landmarken, sichtbarer Fokus, alle 93 sichtbaren Bedienelemente im Editor haben einen Namen (gemessen), Menüs und Dialoge mit Tastatur, «Bewegung reduzieren» ausgebaut.

| Nr. | Befund | Beleg | Vorschlag | Aufwand | Plan |
|---|---|---|---|---|---|
| C1 | Unter 620 px Fensterhöhe wird abgeschnitten statt gescrollt | gelesen (2: Nr. 1; 3: Abschnitt 8) | Vertikal scrollen erlauben | klein | U |
| C2 | Kein Kontrastmodus (`forced-colors`, `prefers-contrast`) | gelesen (2: Nr. 2) | Aktive Zustände im Kontrastmodus sichtbar machen | mittel | U |
| C3 | Befehlssuche sagt Auswahl und Trefferzahl nicht an | gelesen (2: Nr. 3) | `aria-activedescendant`, Treffer-Status | klein | U |
| C4 | Fokus fällt nach Ansichtswechsel und Zuklappen auf die Seite | vermutet (2: Nr. 4) | Fokus gezielt setzen; vorher im Browser prüfen | klein | U |
| C5 | Sprungmarke führt ausserhalb des Editors ins Leere | gelesen (2: Nr. 5) | Ziel auf die Hauptfläche | klein | U |
| C6 | Toasts verschwinden nach 3,5 s, «Rückgängig» kaum erreichbar | gelesen (2: Nr. 6) | Längere Dauer, Pause bei Maus/Fokus, Fehler bleiben stehen | klein | U |
| C7 | Speicherstatus wird nach jeder Tipppause angesagt | gelesen (2: Nr. 7) | Nur Fehler und ⌘S ansagen | klein | U |
| C8 | Namensschilder nicht mit Esc schliessbar | gelesen (2: Nr. 8) | Esc schliesst | klein | U |
| C9 | Reiter ohne Verbindung zu ihrem Inhalt | gelesen (2: Nr. 10) | `id` und `aria-labelledby` | klein | U |
| C10 | Linien und aktiver Werkzeugknopf unter 3:1 | gerechnet, Schätzung (2: Nr. 11) | Linie und Griff kräftiger, aktiver Knopf in Sand | klein | U |
| C11 | Schrift 10 px, 11 px, 11.5 px; Statusknöpfe 18 px hoch | gemessen (10 px 4×, 11 px, 11.5 px 6×; 63×18 und 18×18) | Mindestens 12 px; Statusleiste und Knöpfe 24 px | klein–mittel | U |
| C12 | Hintergrund bewegt sich dauernd; kein Schalter für ruhigen Modus | gelesen (2: Nr. 14; 3: 5.4) | Schalter «Ruhiger Modus» und «Deckende Flächen» im Hilfe-Menü | klein | U |
| C13 | Überschriften: Editor ohne `h1`, Panel beginnt bei `h3` | gemessen (nur H3 gefunden) | Struktur korrigieren | klein | U |
| C14 | Alles in `px`, feste Höhen | gelesen (2: Nr. 12) | Umstellung auf `rem` | gross | Z: berührt jede Regel, hohes Risiko ohne Tests |

## D. Aussehen und Geschmeidigkeit

Schon gut (gelesen): zwei saubere Welten (Oberfläche dunkel, Papier hell), 2222 Token-Verwendungen, Fokus überall, Zustände nicht nur über Farbe.

| Nr. | Befund | Beleg | Vorschlag | Aufwand | Plan |
|---|---|---|---|---|---|
| D1 | Harte Wechsel: Ansicht, Menü schliessen, Reiter der Seitenleiste | gelesen (3: 5.2) | Weich überblenden wie im Band | klein | U |
| D2 | Hover federt 650 ms nach, Dialog öffnet 750 ms, Gleiter 700 ms | gelesen (3: 5.1, 5.5) | Hover ca. 180 ms, Gleiter und Dialog ca. 450 ms | klein | E (Geschmack) |
| D3 | Rund 25 Auswahlkarten in Dialogen ohne Licht, Übergang und Druckzustand | gelesen (3: 3.3, 4.2) | Eine gemeinsame Regel | mittel | U |
| D4 | Werkzeugleiste: eckige Knöpfe, aktiv in Orangebraun statt Sand | gelesen (3: 3.7) | Rund, aktiv = Sand wie im Band | klein | U |
| D5 | «Aus» in 4 Deckkraftwerten; Fokus-Abstand in 8 Werten | gezählt (3: 4.3, 4.5) | Je ein Wert | klein | U |
| D6 | Token-Lücken: Ebenen, Dauern, Symbolgrössen, Knopfschatten; `--r-m` nirgends definiert | gelesen (3: 1.2) | Tokens ergänzen, Werte gleich lassen | klein | U |
| D7 | Schrift: Systemschrift steht vor Inter; 11/11.5/12/12.5 nebeneinander; Gewicht 650 | gelesen (3: Abschnitt 2); gemessen (8 Grössen im Editor) | Inter zuerst; Skala 12 / 13 / 14 / 15 / 18 | klein | U |
| D8 | Abzeichen in 5 Höhen, Felder doppelt, 3 Reiterformen, Ränder der Vollflächen 26/32 px | gelesen (3: 3.1–3.4, 7.2) | Auf die Kernregeln zurückführen | mittel | U |
| D9 | Mausbewegung: Lichtwerte erben in den ganzen Dokumentbaum | vermutet (3: 6.3) | `@property` ohne Vererbung | klein | U |
| D10 | Dokumentfläche: Unschärfe und Lichtbrechung hinter dem weissen Blatt | vermutet (3: 6.2, 6.4) | Dort abschalten; Raum pausiert nach 60 s Ruhe | klein | U |
| D11 | Dialog dunkelt per `filter` ab, Glas verliert vermutlich den Raum | vermutet (3: 6.5) | Erst im Browser prüfen, dann Schleier statt Filter | klein–mittel | U, wenn bestätigt |
| D12 | Kein Ladezustand als Baustein | gelesen (3: 4.6) | Baustein «lädt» mit `aria-busy` | mittel | U (mit B2) |
| D13 | Zoom animiert Layout | gelesen (3: 5.3) | Umbau auf `transform` | gross | Z: hohes Risiko für die Zoom-Logik, nur nach Messung |
| D14 | Brechungskarte rechnet die ganze Fläche | gelesen (3: 6.4) | 9-teilige Karte | mittel | Z: Optik am Rand muss gleich bleiben, nur nach Messung |
| D15 | Nebentext hat dieselbe Farbe wie Haupttext | gelesen (3: 7.3) | `--text-2` leicht abdunkeln | klein | Z: erst Kontrast messen |

## Weitere Ideen (nicht umgesetzt)

- Bibliothek: echte Vorschaubilder der ersten Seite, Sortierwahl, Dateien per Ziehen übernehmen.
- Panel rechts unter 1280 px Fensterbreite automatisch schwebend.
- «Wo wird gespeichert?» als eigener Dialog mit allen Grenzen.
- «Zeigen»-Sprung als gemeinsamer Baustein für alle Prüfer.
- Tastenkürzel je nach System anzeigen (⌘ oder Strg).
- Kaputte Folie in der Vorführung mit Ursache anzeigen.
