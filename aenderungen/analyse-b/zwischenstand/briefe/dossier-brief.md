# Auftrag: Design-Katalog aus Lern-Dossiers (nur lesen und beschreiben, nichts bauen)

Die Seitenbilder liegen als PNG in
/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/dossier/
Name: <dossier>-<seite>.png (z. B. ls105-007.png, ls206-12.png – Nummern mit führenden Nullen je nach Dossier; mit `ls` prüfen).
Die Original-PDFs (für Text mit `pdftotext -f N -l N -layout DATEI -`) liegen in /root/.claude/uploads/ac233f00-4b45-5b64-8058-5daf20483b27/
(73636bc3-Claude.pdf = LS 1.05, e0bd0ba3-…ls206… = LS 2.06, e6b03bfc-… = LS 2.05, 517da4c3-… = LS 2.07, eee8d8c3-… = LS 2.08).
Schrift ist gemessen: Century Gothic (Regular/Bold/Italic). Nicht weiter untersuchen.

Schau JEDE Seite deines Bereichs mit dem Read-Werkzeug an (Bild). Erfasse jedes grafische Bauteil, das ein Autor beim Gestalten einsetzen würde:
- Seitenaufbau: Titelseite, Kopfzeile, Fusszeile, Seitenzahl, Rand-Reiter, Ränder, Spalten
- Überschriften-Ebenen, Absatz-Stile, Hervorhebungen, Listen (Aufzählungszeichen/Nummern)
- Kästen/Kasteneinsätze (Wegweiser, Wissen, Auftrag, Lösung, Merke, Tipp …): Rahmen, Ecken, Kopfband, Symbol, Hintergrund
- Lernpfad-Leiste, Kompetenz-Balken (K2/K3), Pillen/Etiketten, Datums-Chips, Knöpfe
- Tabellen (Kopfzeile, Linien, Zebra, Breiten), Ausfüllfelder (Linien, Kästchen, Ankreuzfelder), Auswahllisten, Lückentexte, Zuordnungen
- Icons/Piktogramme (welches Motiv, Strich oder Fläche, im Kreis?), Figuren, Illustrationen (Stil), Formen, Pfeile
- Schaubilder/Diagramme (Typ, Farben, Beschriftung), Zeitstrahlen, Modelle (Kreise, Pyramiden …)
- Inhaltsverzeichnis, Glossar, Quellenangaben, Lernziele/«Ich kann»-Listen, Lerncheck, Ergebnissicherung
- Alles Weitere, das dir auffällt

Für jedes Bauteil: Name (dein Vorschlag), Seiten, wo es vorkommt, genaue Beschreibung (Farbe als ungefährer Hex-Wert vom Bild, Grösse relativ zur Seite, Rahmen, Rundung, Schriftgrösse/-schnitt, Abstände), Varianten (z. B. gleiche Box in 4 Farben). Neue Bauteile bitte gründlich; schon erfasste nur mit Seitennummer ergänzen.

Ausgabe: Schreibe eine Markdown-Datei nach /tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/dossier-katalog/<dein-bereich>.md
Gliederung: 1. Bauteile (Tabelle oder Abschnitte), 2. Farben (Liste Hex + wofür), 3. Besonderheiten. Kennzeichne: gemessen (Pixel gemessen) oder geschätzt (vom Auge).
Optional Farben messen: python3 -I mit PIL (Image.open(...).getpixel((x,y))). Nichts installieren, kein npx, keine Dateien ausserhalb des Scratchpads ändern, nichts ins Git.
Antwort an mich am Ende: höchstens 15 Zeilen Zusammenfassung (wichtigste Bauteile, Anzahl, Auffälliges).
