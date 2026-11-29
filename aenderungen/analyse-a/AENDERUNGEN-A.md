# Änderungsliste Opus A (Einträge für die gemeinsame Liste)

Felder nach `aenderungen/PROMPT-VORSCHAU.md` Abschnitt 5. Bilder in `aenderungen/analyse-a/bilder/`, Prüfskripte in `aenderungen/analyse-a/anhang/bild-*.js`.
Streichprobe (Haiku, gemessen): Jede Nummer einzeln zurückgenommen, danach Bau und alle-tests. GRÜN für A1, A2, A3, A5–A12, A16, A17, A18. A4 und A13 lassen sich nicht allein zurücknehmen (A18 bzw. A17 bauen darauf auf).
Alle Messungen: Playwright (Chromium ohne Fenster), 1440 × 900, vorher = main (Port 8862), nachher = `ma-analyse-a` (Port 8865). Bei jedem Lauf war die Konsole leer (gemessen).
Beispiel-Dokumente: «Vorschau Dokument», «Vorschau Langes Dossier» (160 Seiten), «Vorschau Präsentation», «Vorschau Lernpfad». Sie werden über `einspielen.html` geladen.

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
