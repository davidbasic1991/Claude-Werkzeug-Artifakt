# Änderungsliste

Punkte insgesamt: 34

## Je Art

- NEU: 12
- GEÄNDERT: 12
- ENTFERNT: 0
- BEHOBEN: 3
- STUFE 1 VON N: 3
- NICHT GEBAUT: 4

## Je Herkunft

- A: 18
- B: 16

## Einträge

### A1 · BEHOBEN · Wiederholen nach schnellem Rückgängig
Was du merkst: Tippst du etwas und drückst sofort ⌘Z, holt ⇧⌘Z den Text wieder zurück. Vorher kam «Nichts zu wiederholen».
Wo ansehen: «Vorschau Dokument», Seite 1: ein Wort tippen, sofort ⌘Z, dann ⇧⌘Z.
Vorher / nachher: bilder/A1-vorher.png · bilder/A1-nachher.png
Herkunft: A (Etappe 2.4, Fehler «Wiederholen verloren», gemessen von Subagent A2 und von Opus A)
Hängt ab von: –
Risiko: klein. Rückgängig und Wiederholen holen das wartende Tippen jetzt zuerst ins Dokument; sonst ist alles gleich.
Stand: gebaut, Tests grün (test-verlauf.js 4), im Browser geprüft (gemessen: vorher «Eins» und «Nichts zu wiederholen.», nachher «Eins zwei»)
Dateien: src/js/00-kern.js, material-bau/werkzeug/test-verlauf.js
Commits: 989a50d
STRITTIG: nein

### A2 · GEÄNDERT · Rückgängig braucht viel weniger Speicher
Was du merkst: Bei langen Dokumenten bleibt das Werkzeug auch nach vielen Änderungen leicht. Rückgängig und Wiederholen wirken gleich wie vorher.
Wo ansehen: «Vorschau Langes Dossier» (160 Seiten): auf mehreren Seiten tippen, dann im Bereich «Verlauf» zurück- und vorspringen.
Vorher / nachher: bilder/A2-vorher.png · bilder/A2-nachher.png
Herkunft: A (Etappe 1, Befund B05: 262 MB bei 150 Seiten und 200 Schritten)
Hängt ab von: – (Streichprobe: einzeln zurücknehmbar)
Risiko: mittel. Der Kern von Rückgängig ist umgebaut (je Schritt nur geänderte Absätze). Änderungen an einer Story, die nicht über `LW.aendern` laufen, nimmt Rückgängig nicht mehr mit.
Stand: gebaut, Tests grün (test-verlauf-speicher.js 25: 125 Mio. → 105 718 Zeichen bei 200 Schritten), im Browser geprüft (gemessen, 160 Seiten, 18 Schritte mit Tippen, neuem Absatz und Löschen: alles zurück = Ausgangsstand, alles vor = Endstand; Verlauf 57 090 Zeichen; Speicher der Seite 43 statt 73 MB)
Dateien: src/js/00-kern.js, material-bau/werkzeug/test-verlauf-speicher.js
Commits: f82b187
STRITTIG: nein

### A3 · GEÄNDERT · Absätze werden schneller gefunden
Was du merkst: Kaum etwas. Bei sehr langen Dokumenten reagieren Auswahl und Statuszeile etwas schneller.
Wo ansehen: «Vorschau Langes Dossier»: in Absätze auf verschiedenen Seiten klicken, die Statuszeile zeigt Seite und Formatvorlage.
Vorher / nachher: bilder/A3-vorher.png · bilder/A3-nachher.png
Herkunft: A (Etappe 1, Befund B07: `LW.block` wächst quadratisch mit der Seitenzahl)
Hängt ab von: –
Risiko: klein. Jeder gemerkte Fundort wird vor dem Gebrauch geprüft.
Stand: gebaut, Tests grün (test-block.js 9: 1000 Aufrufe vorher 1982 ms in node, nachher unter 200 ms), im Browser geprüft (gemessen: 0,51 ms → unter 0,01 ms je Aufruf bei 160 Seiten; im Browser ist die Wirkung kleiner als in node)
Dateien: src/js/00-kern.js, material-bau/werkzeug/test-block.js
Commits: 7e21c23
STRITTIG: nein

### A4 · NEU · Broschüre sagt, was fehlt
Was du merkst: Speicherst du eine Broschüre (oder Doppelseiten), sagt der Bericht, dass Links, Lesezeichen oder Formularfelder darin fehlen.
Wo ansehen: «Vorschau Dokument»: Exportieren > PDF > «Als Broschüre speichern», dann «Bericht zeigen».
Vorher / nachher: bilder/A4-vorher.png · bilder/A4-nachher.png
Herkunft: A (Etappe 2.3, Broschüre verliert Links, Lesezeichen, Felder ohne Meldung); Wortlaut von Opus B
Hängt ab von: –
Risiko: klein. Nur eine zusätzliche Meldung.
Stand: gebaut, Tests grün (test-pdf-verlust.js 7), im Browser geprüft (gemessen: vorher keine Meldung, nachher «Lesezeichen fehlen in der Broschüre. Brauchst du sie, speichere mit ‹Als PDF speichern›.»)
Dateien: src/js/40-export-pdf.js, material-bau/werkzeug/test-pdf-verlust.js
Commits: fd4fcdc
STRITTIG: nein

### A5 · GEÄNDERT · Tippen in langen Dokumenten flüssiger
Was du merkst: Am Ende langer Dokumente hakt das Tippen seltener.
Wo ansehen: «Vorschau Langes Dossier»: auf der vorletzten Seite am Ende eines Absatzes tippen.
Vorher / nachher: bilder/A5-vorher.png · bilder/A5-nachher.png
Herkunft: A (Etappe 2.1, Subagent A2: Vollmessung nach geteiltem Absatz)
Hängt ab von: –
Risiko: mittel. Der Textfluss ist ein Kernstück. Das Ergebnis ist gleich wie bei voller Messung (im Browser verglichen).
Stand: gebaut, Tests grün (test-fluss-start.js 19, test-fluss.js 84), im Browser geprüft (gemessen, 160 Seiten: langsamste Taste 240 → 104 ms, Tasten über 100 ms 8 → 1; Ergebnis gleich wie mit `immerVoll`). Ob dabei geteilte Absätze vorkamen, konnte das Skript nicht auslesen (offen).
Dateien: src/js/10d-fluss.js, material-bau/werkzeug/test-fluss-start.js
Commits: 13516d8
STRITTIG: nein

### A6 · BEHOBEN · Suche zeigt die richtige Seite
Was du merkst: Die Trefferliste der Suche nennt die richtige Seite (kurz «Seite wird berechnet», solange das Werkzeug noch misst). Ein Klick springt dorthin, die Seite ist gleich sichtbar, und die Statuszeile zeigt die richtige Seite.
Wo ansehen: «Vorschau Langes Dossier»: Seitenleiste links, Lupe, «Aufgabe 150».
Vorher / nachher: bilder/A6-vorher.png · bilder/A6-nachher.png
Herkunft: A (Etappe 2.1, Suche zeigt «S. 1»; Befund B03); «Seite wird berechnet» auf Wunsch von Opus B
Hängt ab von: – (Streichprobe: einzeln zurücknehmbar)
Risiko: klein. Notbehelf: Die Zielseite wird vor dem Sprung sichtbar gemacht (Bitte an Opus B für eine eigene Funktion in 10c).
Stand: gebaut, Tests grün (test-seite-von-block.js 24), im Browser geprüft (gemessen: vorher «S. 1», Sprung auf Seite 110, Statuszeile «Seite 1 von 160»; nachher «S. 150», Seite 150, «Seite 150 von 160»). Befund dabei: Nach dem Übernehmen von 160 Seiten misst der Textfluss 9,4 s (gemessen).
Dateien: src/js/10d-fluss.js, src/js/54b-navigation-suchen.js, material-bau/werkzeug/test-seite-von-block.js
Commits: 8f0ff05
STRITTIG: nein

### A7 · GEÄNDERT · Speichern langer Dokumente schreibt weniger
Was du merkst: Kaum etwas. Lange Dokumente speichern schneller, und automatische Fassungen füllen den Speicher nicht mehr.
Wo ansehen: «Vorschau Langes Dossier»: am Anfang tippen, Statuszeile «Gespeichert».
Vorher / nachher: bilder/A7-vorher.png · bilder/A7-nachher.png
Herkunft: A (Etappe 1, Befund B06; Subagent A2: 17 Auto-Fassungen füllen 5 MB)
Hängt ab von: –
Risiko: mittel. Das Speicherformat bleibt lesbar (alte Dokumente werden gelesen, gemessen im Test). Alte automatische Fassungen werden gelöscht, bevor die neue geschrieben ist.
Stand: gebaut, Tests grün (test-ablage-teile.js 35), im Browser geprüft (gemessen, 160 Seiten, Tippen am Anfang: vorher 5 von 6 Teilen neu geschrieben, nachher 1 von 7; nach Neuladen alles da)
Dateien: src/js/04-ablage.js, material-bau/werkzeug/test-ablage-teile.js
Commits: 5f6881e
STRITTIG: nein

### A8 · NEU · Zweites Fenster wird sofort erkannt
Was du merkst: Hast du dasselbe Dokument in zwei Fenstern offen, merkt das andere Fenster eine Änderung sofort. Wählst du «Meinen Stand behalten», wird der andere Stand vorher als Fassung «Stand aus anderem Fenster, hh:mm» gesichert.
Wo ansehen: «Vorschau Dokument» in zwei Tabs öffnen, in einem tippen.
Vorher / nachher: bilder/A8-vorher.png · bilder/A8-nachher.png (Band von Opus B: bilder/A8-vorher-band.png · bilder/A8-nachher-band.png)
Herkunft: A (Etappe 2.4, Subagent A2)
Hängt ab von: – (Streichprobe: einzeln zurücknehmbar). Das Band über dem Blatt mit «Neu laden» und «Meinen Stand behalten» hat Opus B gebaut (Commit 7cd82d3, eigener Test werkzeuge/test-a8-band.js auf ma-vorschau grün).
Risiko: klein.
Stand: gebaut, Tests grün (test-ablage-fenster.js 16), im Browser geprüft (gemessen: Meldung `ablage-fremd` kommt im zweiten Fenster; nach «Meinen Stand behalten» gibt es die Fassung «Stand aus anderem Fenster, 22:43»)
Dateien: src/js/04-ablage.js, material-bau/werkzeug/test-ablage-fenster.js
Commits: c7590ce (A, Erkennung); 7cd82d3 (B, Band über dem Blatt in 16-rahmen.js)
STRITTIG: nein

### A9 · NEU · Papierformat A3 und A2 für Dokumente
Was du merkst: ⌘K «Papierformat»: A4, A3 oder A2, je hoch oder quer. Grundlage für das Plakat (B12).
Wo ansehen: «Vorschau Dokument»: ⌘K «Papierformat», A3 quer, «Übernehmen».
Vorher / nachher: bilder/A9-vorher.png · bilder/A9-nachher.png (dazu bilder/A9-nachher-dialog.png)
Herkunft: A (Etappe 2.2, Plakat nur als Präsentation); Entscheid David 1
Hängt ab von: –
Risiko: klein. Im Lernpfad- und HTML-Dossier gesperrt, mit Grund in Klartext.
Stand: gebaut, Tests grün (test-papierformat.js 30), im Browser geprüft (gemessen: vorher findet ⌘K nichts; nachher 420 × 297 mm, Haupttextrahmen 375 mm breit, ⌘Z zurück auf 210 × 297)
Dateien: src/js/06-modell.js, src/js/66-folien.js, material-bau/werkzeug/test-papierformat.js
Commits: a0d8569 (A); 62826fd (B, Bereich rechts nennt das Format nach Grösse)
STRITTIG: nein

### A10 · GEÄNDERT · Kürzere Zeilen bei «Ohne Vorlage»
Was du merkst: Ein neues Dokument ohne Vorlage hat Schrift 12 pt und breitere Seitenränder (35 mm): etwa 65 Zeichen je Zeile statt 85. Dokumente mit Vorlage bleiben, wie sie sind.
Wo ansehen: «Neues Dokument» > Ohne Vorlage > Anlegen, einen langen Absatz tippen.
Vorher / nachher: bilder/A10-vorher.png · bilder/A10-nachher.png
Herkunft: A (Etappe 2.2, gemessen 82 und 89 Zeichen); Entscheid David 6; 12 pt auf Rat von Opus B
Hängt ab von: – (Streichprobe: einzeln zurücknehmbar). Der Aufruf in «Neues Dokument» kommt von Opus B (05f6563).
Risiko: klein.
Stand: gebaut, Tests grün (test-zeilenlaenge.js 11, vorher 4 Fehler), im Browser geprüft (gemessen über `LW.neuesDokument(…, { ohneVorlage: true })`: 82/89 → 67/65 Zeichen; der Weg über «Neues Dokument» ist auf ma-vorschau mit dem Commit von Opus B möglich, von A nicht eigens nachgemessen)
Dateien: src/js/06-modell.js, material-bau/werkzeug/test-zeilenlaenge.js
Commits: a8b455b (A, Vorgabe); 05f6563 (B, Aufruf in 16-rahmen.js)
STRITTIG: nein

### A11 · NEU · Kontext für Claude
Was du merkst: ⌘K «Kontext für Claude kopieren» legt das Dokument geordnet in die Zwischenablage. Mit ⌘K «Änderungen von Claude prüfen» fügst du die Antwort ein und übernimmst oder verwirfst jede Änderung einzeln (auch mit Tastatur). Jede Übernahme lässt sich mit ⌘Z zurücknehmen.
Wo ansehen: «Vorschau Dokument»: ⌘K «Kontext für Claude».
Vorher / nachher: bilder/A11-vorher.png · bilder/A11-nachher.png (dazu bilder/A11-nachher-liste.png)
Herkunft: A (Etappe 3.5)
Hängt ab von: –
Risiko: klein. Änderungen gelten nur, wenn der alte Text genau so im Absatz steht.
Stand: gebaut, Tests grün (test-kontext-claude.js 46), im Browser geprüft (gemessen: Kontext in der Zwischenablage; «lessen» → «lesen» mit Enter übernommen; ⌘Z zurück; Verlauf «Claude: «lessen» ersetzen»)
Dateien: src/js/90-hilfe-adapter.js, src/js/92-hilfe.js, material-bau/werkzeug/test-kontext-claude.js
Commits: bec8a9d
STRITTIG: nein

### A12 · STUFE 1 VON 2 · Word hin und zurück ohne Bildverlust
Was du merkst: Speicherst du als Word und holst die Datei wieder herein, bleiben frei platzierte Bilder als Bilder an ihrer Stelle, und vorne entsteht kein leerer Absatz mehr. SVG-Bilder kommen in Word als Bild an statt «[Bild fehlt]».
Wo ansehen: «Vorschau Dokument»: Exportieren > Word, dann «Datei übernehmen» mit dieser Datei.
Vorher / nachher: bilder/A12-vorher.png · bilder/A12-nachher.png
Herkunft: A (Etappe 2.3, gemessen: Bild weg, ein Absatz zu viel)
Hängt ab von: –
Risiko: mittel. Stufe 1: nur Bilder mit Lage relativ zur Seite. Bilder relativ zu Spalte oder Absatz, Drehung, Umfluss und Gruppen fehlen noch (Stufe 2).
Stand: gebaut, Tests grün (test-word-rueckweg.js 26), im Browser geprüft (gemessen: vorher 9 Absätze ohne Bild, nachher 8 Absätze mit freiem Bildrahmen)
Dateien: src/js/44-import-word.js, src/js/45-export-word.js, material-bau/werkzeug/test-word-rueckweg.js
Commits: 6931fc3
STRITTIG: nein

### A13 · NEU · Sehr lange Absätze beim Einfügen teilen
Was du merkst: Fügst du einen riesigen Absatz ein, teilt das Werkzeug ihn an Satzgrenzen und sagt es dir. Das Tippen bleibt flüssig.
Wo ansehen: «Vorschau Dokument»: einen sehr langen Text (über 20 000 Zeichen) einfügen.
Vorher / nachher: bilder/A13-vorher.png · bilder/A13-nachher.png
Herkunft: A (Etappe 2.1, Subagent A2: 400 000 Zeichen blockierten über 5 Minuten)
Hängt ab von: –
Risiko: klein. Nur beim Einfügen, nicht in Tabellenzellen.
Stand: gebaut, Tests grün (test-einfuegen-teilen.js 20 für A13), im Browser geprüft (gemessen, 100 000 Zeichen: ruhig nach 12,4 → 5,1 s; 21 Absätze; Meldung erscheint; ein ⌘Z nimmt alles zurück)
Dateien: src/js/10-editor.js, material-bau/werkzeug/test-einfuegen-teilen.js
Commits: 9026b08
STRITTIG: nein

### A14 · NICHT GEBAUT · Barrierefreies PDF mit Struktur
Was du merkst: Nichts. Das PDF bleibt ohne Strukturmarken für Vorleseprogramme.
Wo ansehen: –
Vorher / nachher: –
Herkunft: A (Etappe 2.3, gemessen: kein StructTreeRoot)
Hängt ab von: –
Risiko: –
Stand: nicht gebaut, Entscheid David 8 («barrierefreies PDF später»)
Dateien: –
Commits: –
STRITTIG: nein

### A15 · NICHT GEBAUT · Export nach InDesign (IDML)
Was du merkst: Nichts.
Wo ansehen: –
Vorher / nachher: –
Herkunft: A (Etappe 2.3, IDML gibt es nicht)
Hängt ab von: –
Risiko: –
Stand: nicht gebaut, Entscheid David 9 («IDML vorerst nicht»)
Dateien: –
Commits: –
STRITTIG: nein

### A16 · BEHOBEN · «Textumbruch» über ⌘K öffnet das Menü
Was du merkst: ⌘K «Textumbruch» öffnet dasselbe Menü wie im Band (Quadrat, Passend, Oben und unten, Kein Umfluss, Abstände). Vorher passierte nichts.
Wo ansehen: «Vorschau Dokument»: Form wählen, ⌘K «Textumbruch».
Vorher / nachher: bilder/A16-vorher.png · bilder/A16-nachher.png
Herkunft: A (Etappe 1, Haiku-A1: einzige Attrappe); Menü statt Ausblenden auf Wunsch von Opus B
Hängt ab von: –
Risiko: klein.
Stand: gebaut, Tests grün (test-umfluss-menu.js 5), im Browser geprüft (gemessen: vorher kein Menü, nachher Menü mit allen Einträgen)
Dateien: src/js/13e-umfluss.js, material-bau/werkzeug/test-umfluss-menu.js
Commits: c25ca7b
STRITTIG: nein

### A17 · GEÄNDERT · Verlauf zeigt, was getippt wurde
Was du merkst: Im Bereich «Verlauf» heissen Tipp-Schritte «Tippen: ‹die ersten Wörter›» statt nur «Tippen».
Wo ansehen: «Vorschau Dokument»: tippen, dann ⌘K «Verlauf».
Vorher / nachher: bilder/A17-vorher.png · bilder/A17-nachher.png
Herkunft: A (Etappe 3.2) und B (Gegenrede Punkt 15)
Hängt ab von: A13 (Streichprobe: A13 lässt sich nicht allein zurücknehmen, weil A17 denselben Test ändert). Der Teil in 59-lernpfad.js gehört Opus B.
Risiko: klein.
Stand: gebaut, Tests grün (test-einfuegen-teilen.js 9 für A17), im Browser geprüft (gemessen: vorher «Tippen», «Absatz», «Tippen»; nachher «Tippen: ‹Wasser im Alltag…›», «Absatz», «Tippen: ‹Zweiter Absatz folgt…›»)
Dateien: src/js/10-editor.js, material-bau/werkzeug/test-einfuegen-teilen.js
Commits: df9359c
STRITTIG: nein

### A18 · NEU · Vor dem Export: was verloren geht (Daten)
Was du merkst: In der Export-Ansicht steht unter jedem Ziel (PDF, Broschüre, Doppelseiten, Word, PowerPoint), was dort verloren geht. Die Daten liefert A, die Anzeige hat Opus B gebaut (K1 mit B5).
Wo ansehen: «Vorschau Dokument»: Knopf «Exportieren».
Vorher / nachher: bilder/A18-vorher-karte.png · bilder/A18-nachher-karte.png (Bilder von Opus B)
Herkunft: A (Etappe 3.4) und B (K1)
Hängt ab von: A4 (Streichprobe: A4 lässt sich nicht allein zurücknehmen, weil A18 dieselbe Stelle in 40-export-pdf.js ändert)
Risiko: klein. Nur lesen.
Stand: gebaut, Tests grün (test-export-verlust.js 37), im Browser geprüft (gemessen: Dokument mit Überschrift → Broschüre «Lesezeichen fehlen in der Broschüre …»; vorher gab es die Funktion nicht). Den Test hat der Subagent nach dem Code geschrieben.
Dateien: src/js/40-export-pdf.js, src/js/42-export-pptx.js, src/js/45-export-word.js, material-bau/werkzeug/test-export-verlust.js
Commits: 1b448fb (A, Daten); fbbb707 (B, Anzeige in der Export-Ansicht)
STRITTIG: nein

### B1 · NICHT GEBAUT · Lösungsseite im Lernpfad automatisch «Nur Lehrperson»
Was du merkst: Nichts. Lösungsseiten im Lernpfad bleiben für alle sichtbar, auch für die Lernenden.
Wo ansehen: –
Vorher / nachher: –
Herkunft: B (Etappe 2, Befund B3: Vorlage «Lösung» ohne Fassung)
Hängt ab von: –
Risiko: –
Stand: nicht gebaut, Entscheid David (28.11.: «Lösungsseiten im Lernpfad gehen an die Lernenden»)
Dateien: –
Commits: –
STRITTIG: nein

### B2 · NEU · Sperrgrund sichtbar und vorlesbar
Was du merkst: Fährst du mit der Maus oder der Tab-Taste auf einen gesperrten Knopf im Band, erscheint ein Schild «Geht hier nicht: …» mit dem Grund. Es wird nicht mehr abgeschnitten. Im Befehlsfeld (⌘K) steht der Grund als zweite Zeile unter dem Befehl.
Wo ansehen: Lernpfad-Dossier öffnen, Reiter «Layout», Maus auf «Doppelseiten». Dann ⌘K und «Doppelseiten» tippen.
Vorher / nachher: bilder/B2-vorher.png · bilder/B2-nachher.png (dazu -2: Befehlsfeld)
Herkunft: B (Etappe 1, Sperrgrund nur im abgeschnittenen Tooltip); Grundlage von A gemessen: jeder gesperrte Befehl liefert einen Grund
Hängt ab von: – (Streichprobe grün, gemessen)
Risiko: mittel. Das Schild im Band ist neu gebaut (ein Element für alle Knöpfe). Windows-Kontrastmodus ungeprüft.
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (Subagent gemessen; Opus B: werkzeuge/test-b2.js selbst laufen lassen, GRÜN, Text «Geht hier nicht: Im Lernpfad-Dossier bleiben die Seiten einzeln.», Kontrast etwa 10:1, Konsole leer)
Dateien: src/js/14d-band-zeichner.js, src/css/31b-band-office.css, src/js/18-befehlsfeld.js, src/js/02-ui.js, neu werkzeuge/test-b2.js
Commits: a624941
STRITTIG: nein

### B3 · GEÄNDERT · Kontrast-Paket
Was du merkst: Menüs über dem Papier, Ränder und gesperrte Knöpfe sind besser lesbar. Der aktive Ansicht-Knopf unten rechts ist wieder sichtbar. Der Fokusring im Band und in der Statusleiste wird nicht mehr abgeschnitten.
Wo ansehen: Rechtsklick auf das Papier und mit der Maus über die Einträge fahren; mit Tab durch Band und Statusleiste gehen; Ansicht-Knopf unten rechts.
Vorher / nachher: bilder/B3-vorher.png · bilder/B3-nachher.png (Menü; dazu -2 gesperrte Knöpfe, -3 Statusleiste, -4 Fokus Band, -5 Fokus Werkzeugzeile, -6 Fokus Statusleiste)
Herkunft: B (Etappe 1, Kontrasttabelle 92 Zeilen)
Hängt ab von: – (Streichprobe grün, gemessen)
Risiko: klein bis mittel. Das Glas der Menüs ist etwas deckender, gesperrte Knöpfe etwas kräftiger, Ränder etwas deutlicher. Lernpfad-Design unverändert (Entscheid David).
Stand: gebaut, Tests grün (43 Reihen), im Browser gemessen. Kontrastmessung (werkzeuge/q01/kontrast.js, 95 Zeilen): vorher 4 NICHT OK, nachher 0 (Subagent, ruhig und Glas voll; Opus B selbst nachgemessen: 0 NICHT OK, Konsole leer). Zwei gesperrte Elemente bleiben unter 4,5 (von WCAG ausgenommen).
Dateien: src/css/00-werte.css, src/css/11c-statusleiste.css, src/css/13f-ebenen.css, src/css/31b-band-office.css, neu werkzeuge/q01/kontrast.js, neu werkzeuge/q01/css-variablen.js
Commits: 0be9136
STRITTIG: nein

### B4 · NEU · Tastatur: F6-Bereichssprung, Band als Werkzeugleiste, Tab verlässt Objekte
Was du merkst: Mit F6 springst du wie in Word von Bereich zu Bereich (Kopf, Band, Seiten, Blatt, Bereich rechts, Statusleiste), mit Umschalt+F6 zurück. Ein feiner Ring zeigt kurz, wo du bist. Im Blatt steht die Schreibmarke wieder dort, wo sie war. Sind Objekte gewählt, kommst du mit Tab wieder aus dem Blatt heraus. Das Menüband ist ein einziger Tab-Stopp; darin wählst du den Knopf mit den Pfeiltasten, Pos1 und Ende (wie Word).
Wo ansehen: Dokument öffnen, in den Text klicken, F6 mehrmals drücken. Zwei Textrahmen einfügen, einen wählen, Tab drücken.
Vorher / nachher: bilder/B4-vorher.png · bilder/B4-nachher.png (dazu -2: Seitenleiste; B4-vorher-band.png · B4-nachher-band.png: Pfeiltasten im Band)
Herkunft: B (Etappe 1, 72 Tab-Drücke bis zum Blatt; Tab-Falle bei Objekten, von A bestätigt)
Hängt ab von: – (Streichprobe grün, gemessen)
Risiko: mittel. F6 war vorher nicht belegt (gelesen). In der Liste der Tastenkürzel steht F6 noch nicht.
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (Subagent gemessen: 4 × F6 statt 72 × Tab bis zum Blatt; Opus B: werkzeuge/test-b4.js selbst laufen lassen, GRÜN, Konsole leer). Teil 2 Band (Subagent gemessen: Tab-Drücke vom Kopf bis zum Blatt 67 → 27, Stopps im Band-Inhalt 41 → 1; Opus B: werkzeuge/test-b4b.js selbst laufen lassen, GRÜN). Offen für dich: In der Schriftart-Liste gehören die Pfeiltasten der Liste (wechseln die Schrift), weiter geht es dort mit Ende oder Tab.
Dateien: neu src/js/19c-bereichssprung.js, src/js/14d-band-zeichner.js, src/js/13-objekte.js (nur Tab), src/REIHENFOLGE.json (eine Zeile), neu werkzeuge/test-b4.js, neu werkzeuge/test-b4b.js
Commits: 475a880, 639c519
STRITTIG: nein

### B5 · GEÄNDERT · Ein Wort für eine Sache, Klartext, Prüfung vor dem Export (mit K1)
Was du merkst: Ein neues leeres Dokument warnt nicht mehr sofort wegen «Ohne Titel». Das kommt erst im Export. Der Export zeigt die Hinweise in Gruppen («Prüfregeln», «Barrierefreiheit», «Geht verloren»). Die Meldungen der Prüfregeln sind in ganzen Sätzen ohne Kürzel, zum Beispiel «Auftrag 1, Schritt 2: Der Schritt beginnt mit «Die». Beginne mit einem Verb aus der Liste in der Grundform …». Im Band steht «und» statt «&», gleiche Befehle heissen gleich («Ganz nach vorn», «Eine Ebene nach vorn»). Im Rückgängig-Verlauf eines Lernpfads steht «Tippen: «die ersten Wörter»».
Wo ansehen: Neues Dokument, rechts «Hinweise» (leer); dann «Exportieren». Lernpfad-Dossier: Überprüfen > Prüfregeln und «Exportieren».
Vorher / nachher: bilder/B5-vorher.png · bilder/B5-nachher.png (dazu -2 Export, -3 Prüfregeln-Dialog, -4 Band Objekt)
Herkunft: B (Etappe 3, Regel 2; Etappe 2, Titel-Warnung zur falschen Zeit) und A (K1: «Geht verloren»; A liefert die Daten über LW.exportVerluste)
Hängt ab von: – (Streichprobe grün, gemessen)
Risiko: mittel. Viele Texte sind neu. Die Gruppe «Prüfregeln» erscheint nur im Lernpfad-Dossier oder wenn du die Prüfregeln beim Schreiben eingeschaltet hast. Offen für dich: «Schriftgrad» oder «Schriftgrösse»; Verben auch in Befehlsform («Zeichne») erlauben? Nicht gebaut.
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (Opus B: werkzeuge/test-b5.js selbst laufen lassen, GRÜN 13 Prüfungen, Konsole leer; einen falschen Satz bei «Zeichne» selbst korrigiert)
Dateien: src/js/14c-band-daten.js, 14e-band-kontext.js, 17-panel.js, 38-barrierefrei.js, 59-lernpfad.js, 80-pruefregeln.js, 80-pruefregeln-daten.js, 80-pruefregeln-lp.js, neu werkzeuge/test-b5.js
Commits: bc591c2
STRITTIG: nein

### B6 · NICHT GEBAUT · Menüs und Befehlsfeld deckend
Was du merkst: Nichts. Das Glas der Menüs und des Befehlsfelds bleibt, wie es ist.
Wo ansehen: –
Vorher / nachher: –
Herkunft: B (Etappe 1, Glas über Glas)
Hängt ab von: –
Risiko: –
Stand: nicht gebaut, Entscheid David (28.11.: «Glas bleibt, nur das Kontrast-Paket V3»)
Dateien: –
Commits: –
STRITTIG: nein

### B7 · NEU · Zahlenfeld neben jedem Schieberegler
Was du merkst: Neben dem Zoom, dem Vorlesetempo, der Deckkraft des Wasserzeichens und dem Bildausschnitt steht ein Zahlenfeld. Du kannst den Wert genau eintippen und mit Enter übernehmen.
Wo ansehen: Statusleiste unten rechts (Zoom); Fenster «Vorlesen»; Entwurf > Wasserzeichen; Bildrahmen > Rahmen gestalten, Einpassen «Füllen».
Vorher / nachher: bilder/B7-vorher.png · bilder/B7-nachher.png (Zoom; dazu -2 Vorlesen, -3 Wasserzeichen, -4 Rahmen gestalten)
Herkunft: B (Etappe 1, Tastatur und genaue Eingabe)
Hängt ab von: – (Streichprobe grün, gemessen)
Risiko: klein. Der Zoom-Wert ist jetzt ein Eingabefeld, «auf 100 % setzen» liegt auf dem kleinen Knopf «%» daneben.
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (Subagent gemessen an allen vier Stellen, mit Rückgängig; Opus B gemessen: Zoom 150 getippt + Enter, Regler 150, Konsole leer)
Dateien: src/js/13c-rahmenstil.js, src/js/19b-statusleiste.js, src/js/21b-seitengestalt.js, src/js/95-vorlesen.js (dazu die erzeugte Liste werkzeuge/q01/browser-rundgang.js)
Commits: c6304e0
STRITTIG: nein

### B8 · GEÄNDERT · Klickziele mindestens 24 px
Was du merkst: Kleine Knöpfe und Griffe lassen sich leichter treffen. Sie sehen gleich aus, nur die Trefferfläche ist grösser. Bei niedrigem Fenster sind die Werkzeugknöpfe links 24 statt 22 px.
Wo ansehen: Fenster niedrig machen (unter 740 px Höhe), Werkzeugleiste links. Textrahmen wählen und an einer Ecke ziehen.
Vorher / nachher: bilder/B8-vorher-werkzeugleiste-niedrig.png · bilder/B8-nachher-werkzeugleiste-niedrig.png (dazu Objekt, Kette)
Herkunft: B (Etappe 1, WCAG 2.5.8)
Hängt ab von: – (Streichprobe grün, gemessen)
Risiko: klein. Die grössere Trefferfläche der Griffe kann den Kettenport überdecken (war schon vorher so).
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (Subagent gemessen: Griffe 5 → 23 px, Kettenport 11 → 24 px; Opus B gemessen: Werkzeugknöpfe bei 700 px Höhe 24 × 24, Konsole leer). Die kleinen Bandknöpfe sind schon 24 × 24 (gemessen in der Analyse), dort war nichts nötig.
Dateien: src/css/58-werkzeugleiste.css, src/css/13d-ketten.css, src/css/13d-objekte-plus.css
Commits: a016b65
STRITTIG: nein

### B9 · GEÄNDERT · Hilfe-Knopf «?» immer am gleichen Ort
Was du merkst: Das «?» steht in jeder Ansicht oben rechts an derselben Stelle. Die Knöpfe der Ansicht (zum Beispiel «Exportieren») stehen links davon.
Wo ansehen: Zwischen Bibliothek, Dokument, Präsentation und Lernpfad-Dossier wechseln und auf das «?» oben rechts achten.
Vorher / nachher: bilder/B9-vorher-dokument.png · bilder/B9-nachher-dokument.png (dazu B9-vorher-praesentation.png · B9-nachher-praesentation.png)
Herkunft: B (Etappe 1, WCAG 3.2.6 Konsistente Hilfe)
Hängt ab von: – (Streichprobe: ohne B9 pruefen.sh und alle-tests GRÜN, gemessen)
Risiko: klein. Nur CSS; «Exportieren» und «Neues Dokument» rücken in der Kopfleiste nach links.
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (gemessen von Opus B: «?» bei 1390/15 px in Bibliothek, Dokument, Präsentation und Lernpfad bei 1440 px Breite, bei 850/15 px bei 900 px Breite, 32 × 32 px, Konsole leer)
Dateien: src/css/11-kopf.css
Commits: be1a743
STRITTIG: nein

### B10 · GEÄNDERT · Leeres Dokument ruhiger
Was du merkst: Unten in der Seitenleiste steht der Hinweis «Seite verschieben …» nur noch, wenn du mit der Maus darüber fährst. Unten rechts steht kurz «Nur Browser» statt «Nur in diesem Browser gespeichert» (der volle Text bleibt im Tooltip und für Vorleseprogramme).
Wo ansehen: Neues Dokument; Seitenleiste links unten, Statusleiste rechts unten.
Vorher / nachher: bilder/B10-vorher.png · bilder/B10-nachher.png (dazu -hover, -900)
Herkunft: B (Etappe 2, Rundgang müde Lehrperson)
Hängt ab von: – (Streichprobe grün, gemessen)
Risiko: klein, nur CSS. Auf Geräten ohne Maus erscheint der Seitenleisten-Hinweis nicht (vermutet).
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (Subagent gemessen; Opus B Bild angesehen)
Dateien: src/css/32-seitenleiste.css, src/css/11c-statusleiste.css
Commits: f4767e0
STRITTIG: nein

### B11 · STUFE 1 VON 2 · Lernpfad-Dossier in «Neues Dokument», Vorlagen gruppiert
Was du merkst: Im Fenster «Neues Dokument» gibt es die Art «Lernpfad-Dossier». Sie fragt nach der HTML-Datei deines Dossiers («Datei wählen …»). Die Vorlagenliste ist nach «Original», «Ähnlich» und «Kontrastierend» gruppiert.
Wo ansehen: Bibliothek > «Neues Dokument» > «Lernpfad-Dossier» wählen; bei «Dokument (A4)» die Liste «Vorlage» öffnen.
Vorher / nachher: bilder/B11-vorher.png · bilder/B11-nachher.png (dazu B11-nachher-2.png: gruppierte Liste)
Herkunft: B (Etappe 2, Rundgang: Lernpfad-Dossier nicht über «Neues Dokument» zu finden)
Hängt ab von: – (Streichprobe grün, gemessen)
Risiko: klein. Das Übernehmen selbst ist der bestehende Weg «HTML-Dossier übernehmen».
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (gemessen von Opus B: Hinweis sichtbar, Titelfeld weg, Knopf «Datei wählen …», Klick öffnet die Dateiauswahl, Konsole leer). Fehlt (Stufe 2): ein leeres Lernpfad-Dossier mit eingebautem Design. Es gibt heute kein eingebautes Design, das Aussehen kommt nur aus der Datei (gelesen, 48-import-html.js, 59-lp-zeichner.js). Dafür braucht es ein echtes Dossier als Vorlage und deinen Entscheid, ob das Design ins Werkzeug darf. Entscheid David 28.11.: Stufe 1 so bauen.
Dateien: src/js/16-rahmen.js
Commits: 272d91a
STRITTIG: nein

### B12 · NEU · Vorlagen «Plakat A3/A2» und «Lernkontrolle»
Was du merkst: Im Fenster «Neues Dokument» gibt es in der Gruppe «Original» neue Vorlagen: Plakat A3 hoch, A3 quer, A2 hoch, A2 quer (grosser Titel, Untertitel, Bildplatz, zwei Textfelder) und eine Lernkontrolle (Name, Klasse, Datum, Tabelle mit Punktespalte, Fusszeile mit Gesamtpunkten und Note). ⌘K findet «Plakat», «A3», «Poster», «Lernkontrolle», «Prüfung», «Test».
Wo ansehen: Bibliothek > «Neues Dokument» > Art «Dokument» > Vorlage wählen > «Anlegen».
Vorher / nachher: bilder/B12-vorher.png · bilder/B12-nachher.png (Plakat A3 quer; dazu -2 Lernkontrolle, -3 Vorlagenliste)
Herkunft: B (Etappe 2, ⌘K «Plakat» und «A3» fanden nichts) mit K2; Entscheid David 28.11. (Plakat als Dokument-Vorlage A3/A2 hoch und quer, Lernkontrolle ja)
Hängt ab von: A9 (Dokumentformat). Ohne A9 erscheinen die Plakate nicht, die Lernkontrolle schon (gemessen auf ma-analyse-b allein). Streichprobe grün.
Risiko: klein. Vermutet: Ändert man später die Seitenränder eines Plakats, kann der Titelrahmen über die anderen Rahmen wachsen.
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (Subagent gemessen im Stand A+B: alle vier Plakatformate richtig, ohne Überlauf, Lernkontrolle mit 4 Punktezellen, ⌘K, Konsole leer, 22 Prüfungen; Opus B: Bild angesehen, auf B allein Lernkontrolle da, Plakate richtig ausgeblendet). Dazu Commit 62826fd [A9]: Der Bereich rechts nennt das Format nach der Grösse («Dokument A3, 420 × 297 mm» statt fest «A4»), gemessen.
Dateien: src/js/68b-vorlagenpakete.js, src/js/18-befehlsfeld.js (eine Zeile Suchwörter), neu werkzeuge/test-b12.js
Commits: baadeb3
STRITTIG: nein

### B13 · STUFE 1 VON 2 · Hoch/Quer im Bereich rechts wie im Band
Was du merkst: Der Knopf «Hoch / Quer» rechts macht dasselbe wie Layout > Ausrichtung im Band, mit demselben Namen beim Rückgängig («Querformat (Abschnitt)») und derselben Meldung.
Wo ansehen: Dokument mit zwei Abschnitten, Seite 2 wählen, rechts «Wie vorheriger Abschnitt» ausschalten, «Quer».
Vorher / nachher: bilder/B13-vorher.png · bilder/B13-nachher.png (dazu -quer)
Herkunft: A (Befund 1.1 Nr. 2, zwei Wege mit getrennter Logik), gebaut von B
Hängt ab von: – (Streichprobe grün, gemessen)
Risiko: klein. Fehlt (Stufe 2): Ist rechts ein anderer Abschnitt gewählt als der der aktuellen Seite, gilt noch der alte Weg. Dafür bräuchte der Befehl eine Abschnittsnummer (Datei 69-seitenvorlagen.js, Bitte an A).
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (Opus B: werkzeuge/test-b13.js selbst laufen lassen, beide Wege gleich, Konsole leer)
Dateien: src/js/17-panel.js, neu werkzeuge/test-b13.js
Commits: 18fe0b5
STRITTIG: nein

### B14 · GEÄNDERT · Lösungsvorlage im Lernpfad richtig beschrieben
Was du merkst: Im Fenster «Neue Seite aus Vorlage» steht bei «Lösung» jetzt «Lösung zu einem Auftrag, für Lernende und Lehrperson» statt «nur Lehrperson und Anhang».
Wo ansehen: Lernpfad-Dossier öffnen, Lernpfad > Neue Seite aus Vorlage, Kachel «Lösung».
Vorher / nachher: bilder/B14-vorher.png · bilder/B14-nachher.png
Herkunft: B (Folge aus Entscheid David zu B1: Lösungsseiten gehen an die Lernenden)
Hängt ab von: – (Streichprobe grün, gemessen)
Risiko: klein, nur ein Text.
Stand: gebaut, Tests grün (43 Reihen), im Browser geprüft (gemessen: Kachel zeigt den neuen Text, Konsole leer)
Dateien: src/js/59-lp-einfuegen.js
Commits: e66520b
STRITTIG: nein

### B15 · NEU · Stimmung «Warmgrau» (Farbmuster 11c) als Vorgabe
Was du merkst: Die Oberfläche ist ruhig warmgrau statt braun. Es gibt nur noch einen Braunton, #8C5832: Hauptknöpfe wie «Exportieren» und alles, was gewählt ist (Reiter, Seite, Segment, Werkzeug, Ansicht), sind in diesem Braun mit heller Schrift; beim Überfahren wird es dunkler (#7A4A29). Normale Knöpfe sind durchsichtig mit feinem Rand. Der Fokusring ist hell kupfern. Die alten Stimmungen Abend, Kamin und Nebel bleiben über den Stimmungsknopf unten rechts wählbar.
Wo ansehen: Jedes Dokument; zum Vergleich unten rechts auf das Stimmungs-Symbol klicken (Warmgrau → Abend → Kamin → Nebel).
Vorher / nachher: bilder/B15-vorher.png · bilder/B15-nachher.png (dazu B15-zwischen-flaechen.png, B15-zwischen-knoepfe.png, -2 Dialog). Vorlage: farbmuster/muster-11c-rostbraune-auswahl.png
Herkunft: Entscheid David 28.11. nach HALT V («muster 11c soll es sein»)
Hängt ab von: –
Risiko: mittel. Ändert das ganze Aussehen; Glas bleibt, darum etwas wärmer als das flache Muster. Nicht angepasst (behalten die alte Optik): Mehrfachauswahl in der Seitenliste, Vorlagen-/Katalog-Kacheln, Kasten- und Folienkacheln. Seitenleisten-Hinweis und Fokus «Neue Seite» melden im Kontrasttest «NICHT OK»: Messfehler (Hinweis absichtlich unsichtbar; der Ring ist im Bild voll sichtbar, angesehen).
Stand: gebaut, im Browser geprüft (Opus B angesehen, Kontrasttest gemessen: Schrift auf #8C5832 5,0, beim Überfahren 5,7; Konsole leer). Zwischenstufen (Cognac, Kupfer, Rostbraun) auf Wunsch David «zu viele Brauntöne» durch den einen Ton ersetzt. alle-tests: 42 von 43, rot nur «rundgang-liste» (wegen der zwei neuen CSS-Dateien; Opus A schreibt die Liste auf ma-vorschau neu).
Dateien: src/js/03-glas.js, neu src/css/96a-warmgrau-flaechen.css, neu src/css/96b-warmgrau-knoepfe.css, src/REIHENFOLGE.json (zwei Zeilen)
Commits: 37c0f3e, a6982d8, b1ff1fb, 60c1370 (ruhiger), 7921760 (ein Braun), 4c097a0 (Auswahl), e22296d (Überfahren)
STRITTIG: nein

### B16 · NEU · Neues Logo
Was du merkst: Oben links in der Kopfleiste, im leeren Zustand der Bibliothek, im Browser-Tab und als App-Symbol steht dein neues Logo (Feder mit Buch im goldenen Ring). Sein Braun ist dasselbe wie im Programm (Verlauf #8C5832 → #2A1810).
Wo ansehen: Kopfleiste oben links; Bibliothek ohne Dokumente.
Vorher / nachher: bilder/B16-vorher.png · bilder/B16-nachher.png (dazu B16-nachher-kopf.png)
Herkunft: Entscheid David 28.11. (Logo geliefert als app-icon.svg, Ring golden lassen)
Hängt ab von: – (Favicon und App-Symbol baut Opus A in src/rest/00-kopf.html und 90-ende.html, gleiche Nummer)
Risiko: klein.
Stand: gebaut, im Browser angesehen (Kopfleiste, 32 px, Konsole leer).
Dateien: src/rest/20-geruest.html (Symbol #s-logo), aenderungen/analyse-b/logo/app-icon.svg
Commits: c4b6b79, eb65e06, dc5c4ba (B); auf ma-analyse-a von Opus A: 47eaf9d, f63bf05, f90a8f6, bc372dc (Favicon in src/rest/00-kopf.html, App-Symbol in src/js/20-app.js, Test material-bau/werkzeug/test-logo.js)
STRITTIG: nein
