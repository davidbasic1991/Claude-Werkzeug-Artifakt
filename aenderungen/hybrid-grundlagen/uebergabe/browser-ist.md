# Lernwerkzeug: Ist-Stand im Browser (Testkopie Commit d7a3c6f laut Auftrag)

Rahmen: eingebauter Browser, eigener Tab, 1440x900, http://127.0.0.1:8830/neu/index.html. Eigene Testdokumente «Pruefdok A» (A4) und «Pruefdeck B» (16:9).
Der eigene Tab war nicht der aktive im Bereich (visibilityState «visible»): alle Zeitmessungen unter diesem Vorbehalt.
Werkzeuggrenze [gemessen]: Beim Ziehen liefert das Browserwerkzeug Umschalt/Alt NICHT mit (Ereignisprotokoll shiftKey/altKey = false). Beim Klick kommt Umschalt an.
Marken: [gemessen] / [nicht geprüft]. Wo «Code gelesen» steht, stammt die Angabe aus der Testkopie index.html.

## Fehler
1. [gemessen] Auswahlrechteck: Absturz BESTÄTIGT. Schritte: Seite mit Rahmen, vom Seitenrand (ausserhalb Satzspiegel) ein Rechteck über die Objekte ziehen, loslassen. Nichts wird gewählt. Konsole:
   `Uncaught TypeError: Cannot read properties of null (reading 'sEl') at gummiRechteck (index.html:10941:26) at beiGummiAuf (index.html:10961:43)`
   Code gelesen: beiGummiAuf setzt `gummi = null` und ruft danach gummiRechteck(e), das `gummi` liest. Zweimal in der Konsole.
2. [gemessen] Menüband bei 760 px Breite: Knöpfe überlappen. Fett/Aufzählung 31 px, Kursiv/Nummerierung 31 px, Schriftfarbe/Vorlagenliste 20 px, Textmarker/Vorlagenliste 32 px (auch im Bildausschnitt sichtbar). Bei 1000 px keine sichtbare Überlappung (nur Bildschirmfoto).
3. [gemessen] Rechte Leiste zeigt nach freiem Drehen «gedreht um 145.10000000000002°».
4. [gemessen] Textrahmen lassen sich nicht per Umschalt-Klick zur Auswahl addieren: Umschalt-Klick ins Innere eines zweiten Textrahmens führt in den Textmodus, die Objektauswahl ist weg; ein Versuch am linken Rand des Rahmens traf den Haupttext dahinter. Cmd+A (bei gewähltem Objekt) wählte alle 5 Objekte inkl. 2 Textrahmen.
5. [gemessen] Fusszeile zeigte «Keine Auswahl», während 3 Formen gewählt waren.

## Punkte
| Punkt | Urteil | Schritte und Messung [gemessen] |
|---|---|---|
| Text tippen | geht | Zwei Absätze mit Umlauten getippt. |
| Überlauf / «Rest auf neue Seite» | geht | 55 Zeilen dazu: Anzeige «+179 mm», Warnzeichen. Rechts «Hinweise» > «Rest auf neue Seite»: 34 + 24 Absätze auf 2 Seiten. Cmd+Z = 58 auf einer Seite, Cmd+Shift+Z = wieder 34/24. Automatisches Umfliessen wurde nicht beobachtet. |
| Textrahmen einfügen | geht | Werkzeugleiste «Textfeld einfügen»: 120 x 30 mm. |
| verschieben | geht | Ziehen 45/133.5 -> 70/168 mm. Text schreiben: nach Drehen reichte ein Einfachklick nicht, Doppelklick ging. |
| skalieren ohne Umschalt | geht | Eckgriff: 120x30 -> 102.5x56 mm. |
| skalieren mit Umschalt | nicht prüfbar | Umschalt kommt beim Ziehen nicht an. [nicht geprüft] |
| drehen (Textrahmen, Form) | geht | Drehgriff: 62.6°, 35.8° (Rahmen), 145.1° (Form). Im 35.8°-Rahmen nach Doppelklick getippt, Text steht gedreht. 15°-Schritte mit Umschalt [nicht geprüft]. |
| Mehrfachauswahl Umschalt-Klick | geht teilweise | 3 Formen: geht, gemeinsamer Rahmen. Textrahmen: siehe Fehler 4. |
| Mehrfachauswahl Rechteck | geht nicht | Fehler 1. |
| gruppieren | geht | Cmd+G, Meldung; Klick wählt Gruppe, Doppelklick Einzelobjekt. Aufheben [nicht geprüft] (Menüeintrag sichtbar). |
| Gruppe verschieben | geht | Alle drei um +8.5/-16 mm. |
| Gruppe skalieren | geht | Eckgriff, proportional 50x32 -> 38x24.5 mm je Form. Nur 4 Eckgriffe. |
| Gruppe drehen | geht teilweise | Rechtsklick > Ausrichten > «Um 90° drehen» dreht um die gemeinsame Mitte. Kein freier Drehgriff bei Gruppenauswahl. |
| ausrichten / verteilen | geht | Rechtsklick > Ausrichten. Senkrecht verteilen: Lücken je 54.5 mm. Links ausrichten: alle x=25 mm. Cmd+Z stellt zurück. Waagrecht verteilen, übrige Ausrichtungen, gleiche Grösse [nicht geprüft]. |
| Einrasten | geht | Verschieben rastet: Seitenmitte (x=86 bei Breite 38), x=26 passt zur Mitte eines Textrahmens (45 mm). Code gelesen: Toleranz 6 px; Ziele Seite, Satzspiegel, Objektkanten und -mitten. Hilfslinien während des Ziehens und Rand-Einrasten einzeln [nicht geprüft]. |
| Alt beim Ziehen | nicht prüfbar | Alt kommt nicht an. [nicht geprüft] |
| Lineal | geht (nur Anzeige) | Ansicht > Lineal: cm-Skala, Ränder 2.5/2.0 cm. Meldung «nur ansehen». Ziehen vom Lineal-Bereich erzeugte keine Hilfslinie. |
| Formatvorlagen | geht | «Überschrift 1» auf Absatz: 24 px fett. Dialog: Grösse 18 -> 24 pt wirkt sofort (32 px). Gliederung listet die Überschrift. Neue Vorlage [nicht geprüft]. |
| Rückgängig / Wiederholen | geht | Tasten bei Aufteilen, Ausrichten, Drehen, Tippen (18 Zeichen in einem Schritt) geprüft. Wiederholen bei Aufteilen und Tippen. Die Knöpfe oben [nicht geprüft]. |
| rechte Leiste | geht | Eigenschaften, Hinweise, Claude-Hilfen (meldet: hier nicht verfügbar), Vaults (nur Mac-App), Zuklappen. Fixieren und erneutes Öffnen [nicht geprüft]. |
| schmales Fenster | geht teilweise | Fehler 2. Bei 760 px rechte Leiste ausserhalb des Fensters (Zustand zugeklappt); Aufklappen dort [nicht geprüft]. |
| Folienmaster | geht teilweise | Gestaltung > Folienmaster ist ein Dialog: Hintergrund, feste Elemente, Platzhalter übernehmen. Im Dialog keine eigene Master-Bearbeitungsansicht. Hintergrund «Fläche» wirkte auf Folie 1 und neue Folie 2. Feste Elemente und Platzhalter übernehmen [nicht geprüft]. |
| Folienlayouts | geht | 6 Layouts; «Zwei Inhalte» auf Folie 2: 3 Rahmen. |
| Lernpfad-Seiten | nicht prüfbar | In «Neues Dokument» nur Dokument/Präsentation, Vorlagenliste ohne Lernpfad-Eintrag. «Datei übernehmen» bietet «HTML-Dossier (.html)» (braucht Hochladen). Code gelesen: art 'lernpfad' entsteht im HTML-Import (Wahl: Frei gestalten / Bearbeitbar / Original 1:1 / In Bausteine), lp.*-Befehle sind an lpAktiv gebunden. Was von den oberen Funktionen dort geht: [nicht geprüft]. |
| Export PDF / Word / PowerPoint | nicht prüfbar (nur Erzeugung gemessen) | Exportseite zeigt PDF, Handzettel, Word, PowerPoint, Projektdatei (Knöpfe NICHT geklickt). Erzeugung nur im Speicher (LW.pdf/docxExport/pptx.erzeuge): gültiger Dateikopf %PDF- bzw. ZIP. Inhalt, Öffnen in Office, Download [nicht geprüft]. |
| Importe | nicht prüfbar | Menü: .docx, .pptx, .html, Projektdatei. Einlesen [nicht geprüft]. |
| Vorführen | geht | Ansicht > Präsentation, «Ganzer Bildschirm» ausgeschaltet, Vorführen; Pfeil rechts/links, Esc. Vollbild, Referentenansicht, Beamerfenster, Stift [nicht geprüft]. |

## Tempo [gemessen, Tab nicht aktiv im Bereich]
Dokument mit 100 bis 104 Seiten, per Klick auf «Neue Seite» angelegt. Die grosse Mehrheit ist LEER (nur wenige Seiten mit Text/Formen): kein Mass für ein volles 100-Seiten-Dossier.
Messart: performance.now vom Ereignis bis nach dem nächsten Frame (rAF + setTimeout 0).
| Vorgang | n | Median | Max |
|---|---|---|---|
| Tastendruck auf Seite 1 (Textseite) | 30 | 37 ms | 73 ms |
| Cmd+Z (neue Seite zurücknehmen) | 3 | 62 ms | 92 ms |
| Klick auf Seite in der Seitenleiste | 5 | 11 ms | 21 ms |
| Neue Seite | 3 | 31 ms | 35 ms |
Dokument (101 S.) öffnen nach Neuladen: 140 ms und 113 ms (bis 101 Seitenelemente + Frame); erneut ohne Neuladen 68 ms. loadEventEnd der App: 140 und 83 ms (lokaler Server). Longtask-Beobachter meldete in den Klick-/Tastenfenstern keinen Eintrag.
Export im Speicher, 101 S.: PDF 689 ms, DOCX 17 ms, PPTX 8134 ms. Präsentation 2 Folien: PDF 175 ms, DOCX 21 ms, PPTX 769 ms.
Dokument war nach Neuladen mit 101 Seiten noch da.

## Konsole
Ausser Fehler 1 wurden keine Einträge gesehen.

## Aufräumen
Viewport zurückgesetzt, eigener Tab geschlossen, eigener Server beendet. Die Testdokumente liegen noch im Browserspeicher des Ursprungs 127.0.0.1:8830 (nicht gelöscht). Keine Projektdatei geändert, kein Download, kein Hochladen.
