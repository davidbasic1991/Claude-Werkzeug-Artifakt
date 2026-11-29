# Auftrag: Vorschau-Muster für den Plan (nur Ansicht, nichts ins Projekt)

Ziel: David soll im Plan SEHEN, welche Varianten eines Bauteils er bekommt. Du baust ein statisches HTML-Stück (nur HTML+CSS, kein JS, keine externen Dateien) mit Mustern.

Quellen (lesen): Teilkataloge /tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/dossier-katalog/*.md (ls105-* = LS 1.05, ls206-* = LS 2.06, ls205, ls207-208). Seitenbilder zum Abgucken: .../scratchpad/dossier/*.png (z. B. ls105-040.png, ls206-18.png, ls207-10.png). Schau dir zu deinen Bauteilen mindestens 4 Seitenbilder an.

Drei Stilfamilien (gemessene Leitfarben):
- A «Lernpfad 1.05»: Auftrag #391809, Wissen #8b4303, Einstieg Sand #b99268, Ergebnissicherung/Lerncheck #eca204, K-Balken #70330d, Creme #fbf5e9, Schlüsselverb hellorange.
- B «Lernpfad 2.06»: Auftrag #5b3726, Wissen oliv #6e7347, Lerncheck #94643f, Nachschlagen #7d4b33, Chip terrakotta #a4502c, K-Balken #653f2d, Schritt-Kreis.
- C «Arbeitsdossier»: eckig, Linien #c49a6c, Tabellenkopf beige #eadfd2, Band #5b3a29, Fertig-wenn grün #2f5228 / Rand #c9d6b8, Schneller-fertig blau #2e4a66.
Schrift: font-family:"Century Gothic","TeX Gyre Adventor",sans-serif.

Für jedes Bauteil deines Bereichs: zuerst die Originalform je Familie (A, B, C – soweit im Dossier vorhanden, sonst sinngemäss übertragen), dann 2–4 freie Abwandlungen im selben Stil (z. B. gefüllt / nur umrandet / nur Balken links / eckig vs. rund / hell vs. dunkel / kompakt). Jedes Muster mit kleiner Beschriftung darunter: «A original», «B original», «C original», «Abwandlung: umrandet» usw. Kurzer echter Beispieltext aus den Dossiers.

Format: Ausgabe ist EIN HTML-Fragment (kein <html>/<head>), alles CSS in einem <style> am Anfang, alle Klassen mit deinem Präfix (z. B. .b1-…), damit nichts mit anderen Fragmenten kollidiert. Muster in einem Raster (grid, auto-fill, minmax(260px,1fr)), helle Seite (#fff Papier) – es sind Dokument-Bausteine. Überschrift <h2> je Bauteil-Gruppe, Zähler «N Varianten» daneben.
Datei: /tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/dossier-plan/<bereich>.html
Prüfe dein Fragment selbst: in eine Hülle setzen und mit Playwright (require('playwright'), chromium.launch()) eine Bildschirmaufnahme 1200px breit machen, ansehen, Fehler korrigieren. Playwright NUR über: flock /tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/playwright.lock node DEINSKRIPT.js (Skript im Scratchpad ablegen). Nichts installieren, kein npx, nichts im Projektordner ändern, nichts ins Git.
Antwort: max. 8 Zeilen: Datei, Anzahl Bauteile, Anzahl Varianten gesamt, Pfad der Bildschirmaufnahme.
