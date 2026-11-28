# Änderungsliste Opus B (Einträge für die gemeinsame Liste)

Felder nach `aenderungen/PROMPT-VORSCHAU.md` Abschnitt 5. Bilder in `aenderungen/analyse-b/bilder/`.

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
