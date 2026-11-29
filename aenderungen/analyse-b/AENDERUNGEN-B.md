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

### D1 · NEU · Rechte Leiste ohne «Formatvorlagen»
Was du merkst: Rechts gibt es den Reiter «Formatvorlagen» nicht mehr. Die Formatvorlagen stehen oben im Band; «Abweichungen löschen» und «Neu definieren» stehen im Fuss der Galerie (Opus A, d3c2b85). Wo bisher der Reiter aufging (Band, ⌘K), öffnet sich das Fenster «Formatvorlagen».
Wo ansehen: rechte Leiste; Band Start › Formatvorlagen.
Vorher / nachher: bedienung/d/d13-vorher.png · bilder/D1-D3-nachher.png
Herkunft: Wunsch David 29.11. (D1)
Hängt ab von: –
Risiko: klein.
Stand: gebaut, im Browser geprüft (werkzeuge/test-d1-d3.js grün, Konsole leer), Streichprobe grün.
Dateien: src/js/17c-bereich-formatvorlagen.js
Commits: 53534a8
STRITTIG: nein

### D2 · NEU · «Auswahl» nur bei Aufruf
Was du merkst: Der Reiter «Auswahl» (Objekte und Ebenen der Seite) steht nicht mehr dauernd rechts. Er erscheint, wenn du «Auswahlbereich» wählst (Band Layout › Anordnen, Präsentation, ⌘K), und verschwindet beim Wechsel auf einen anderen Reiter wieder, wie in PowerPoint.
Wo ansehen: Band Layout › Anordnen › Auswahlbereich.
Vorher / nachher: bedienung/d/d13-vorher.png · bilder/D2-nachher-aufgerufen.png
Herkunft: Wunsch David 29.11. (D2), Empfehlung Opus B
Hängt ab von: Knopf im Dokument- und Lernpfad-Band baut Opus A (cbf1645)
Risiko: klein.
Stand: gebaut, im Browser geprüft (test-d1-d3.js grün), Streichprobe grün.
Dateien: src/js/17d-bereich-auswahl.js
Commits: 0c3791b
STRITTIG: nein

### D3 · NEU · Verlauf als Knopf im Kopf
Was du merkst: Neben der Suche oben steht ein Verlauf-Knopf. Er öffnet die Liste aller Schritte mit Uhrzeit; ein Klick springt zu diesem Stand. Rechts gibt es keinen Reiter «Verlauf» mehr.
Wo ansehen: Kopf, links neben der Suche.
Vorher / nachher: bedienung/d/d13-vorher.png · bilder/D3-nachher-offen.png
Herkunft: Wunsch David 29.11. (D3)
Hängt ab von: Opus A setzt den Knopf in den Kopf (D7, 16-rahmen.js)
Risiko: klein.
Stand: gebaut, im Browser geprüft (test-d1-d3.js 16/16 grün, Tastatur: Fokus in der Liste, Esc zurück auf den Knopf), Streichprobe grün.
Dateien: src/js/17e-bereich-verlauf.js, src/css/34e-verlauf.css, werkzeuge/test-d1-d3.js
Commits: 620c2c0
STRITTIG: nein

### D4 · NEU · Werkzeugleiste mit «Bilder»
Was du merkst: Links stehen 8 statt 19 Knöpfe. «Bilder» öffnet eine Liste mit «Eigenes Bild aus Datei …» und den 11 Arten (Fotos, Icons, Piktogramme …); beim Darüberfahren über eine Art erscheinen die häufig genutzten. «Leere Seite» und «Form zeichnen» bleiben.
Wo ansehen: Werkzeugleiste links.
Vorher / nachher: bilder/D4-vorher.png · bilder/D4-nachher.png
Herkunft: Wunsch David 29.11. (D4)
Hängt ab von: –
Risiko: klein bis mittel (die alten Material-Knöpfe sind weg; ihre CSS-Regeln stehen noch als ungenutzter Rest in 58-werkzeugleiste.css).
Stand: gebaut (Sonnet-Subagent), von Opus B durchgesehen und im Browser nachgeprüft (werkzeuge/test-d4.js grün), Streichprobe grün.
Dateien: src/js/58-werkzeugleiste.js, src/css/58-werkzeugleiste.css, werkzeuge/test-d4.js
Commits: 1fec9e5
STRITTIG: nein

### D10 · NEU · Schwarz mit einem Braun
Was du merkst: Die Oberfläche ist schwarz (schwarz getöntes Glas). Es gibt nur noch ein Braun, #321E06: das Band als durchgehender Balken, «Bearbeiten», «Exportieren», gewählte Reiter und Knöpfe, Meldungen und das Logo. Schrift, Symbole und Linien sind fast weiss. Braune Knöpfe tragen einen hellen Rand, damit sie auf Schwarz erkennbar sind; gewählte Knöpfe im Band sind hell mit brauner Schrift. Der Fokusring ist weiss.
Wo ansehen: überall; Band, Kopf, ⌘K, Verlauf.
Vorher / nachher: bilder/D10-vorher.png · bilder/D10-nachher.png (dazu -verlauf, -befehle); Vergleich der Brauntöne: bedienung/d/D10-vergleich-band.png, D10-vergleich-dunkel.png
Herkunft: Wunsch David 29.11. (Bild Word dunkel, Variante S7, «alles im gleichen Braun»)
Hängt ab von: D7 von Opus A (Reiter im Kopf); Favicon und App-Symbol stellt Opus A auf #321E06 (f7c8708)
Risiko: mittel (ganzes Aussehen). Das Lernpfad-Design in den Dokumenten (Gold, Mittelbraun) bleibt.
Stand: gebaut, im Browser geprüft (Kontrast 95 Zeilen: Schrift auf Braun 14,8:1; nur die zwei bekannten Messfehler «SL: Hinweis» und «Fokus Neue Seite»), Streichprobe grün.
Dateien: src/css/96a-warmgrau-flaechen.css, src/css/96b-warmgrau-knoepfe.css, src/rest/20-geruest.html (Symbol #s-logo)
Commits: d421663
STRITTIG: nein

### D11a · NEU · Fotos im Material-Fenster scharf
Was du merkst: Fotos und Illustrationen im Material-Fenster sind auf Retina scharf. Das Fenster «Fotos» lädt dafür etwa 1 MB mehr (gemessen +57 %).
Vorher / nachher: bilder/D11a-vorher.png · bilder/D11a-nachher.png
Herkunft: Wunsch David 29.11. (Schärfe Retina)
Stand: gebaut (Sonnet-Subagent), von Opus B durchgesehen, werkzeuge/test-d11a.js grün, Streichprobe grün.
Dateien: src/js/98b-material.js, werkzeuge/test-d11a.js
Commits: 9404efb
STRITTIG: nein

### D11b · NEU · Diagramm-Vorschau scharf
Was du merkst: Die Vorschau im Diagramm-Fenster ist auf Retina scharf. Das Diagramm im Dokument war schon scharf (1600 px) und bleibt gleich gross.
Vorher / nachher: bilder/D11b-vorher.png · bilder/D11b-nachher.png
Herkunft: Wunsch David 29.11.
Stand: gebaut (Sonnet-Subagent), von Opus B durchgesehen, werkzeuge/test-d11b.js grün, Streichprobe grün.
Dateien: src/js/84-diagramme.js, werkzeuge/test-d11b.js
Commits: 687ae96
STRITTIG: nein

### D11c · NEU · Abdunkeln ohne Filter
Was du merkst: Wenn ein Fenster vorne ist, wird der Hintergrund über eine dunkle Ebene abgedunkelt statt über einen Filter auf der ganzen Oberfläche (weniger Arbeit für den Grafikchip). Das Glas sieht dabei minim anders aus. Das Ein- und Ausklappen des Bands ist unverändert (würde sonst das Verhalten ändern).
Vorher / nachher: bilder/D11c-vorher-vorn.png · bilder/D11c-nachher-vorn.png
Herkunft: Wunsch David 29.11. (120 Hz); Gewinn im Test nicht messbar (headless 60 Hz), vermutet auf dem MacBook
Stand: gebaut (Sonnet-Subagent), von Opus B durchgesehen, werkzeuge/test-d11c.js grün.
Dateien: src/css/05-glas.css, werkzeuge/test-d11c.js
Commits: cedd712
STRITTIG: nein

### D11d · NEU · P3-Farben
Was du merkst: Auf Bildschirmen mit grossem Farbraum (MacBook XDR) sind das Braun und das Gold im Logo etwas satter; andere Bildschirme sehen gleich aus wie vorher.
Wo ansehen: Vergleichsseite https://claude.ai/artifact/JGWphjJ6XL48hKaEKYwtpo auf dem MacBook
Herkunft: Wunsch David 29.11.
Stand: gebaut, im Browser geprüft (ohne P3 unverändert, mit nachgespieltem P3-Bildschirm der P3-Wert).
Dateien: src/css/96a-warmgrau-flaechen.css, src/css/96b-warmgrau-knoepfe.css
Commits: 1a509fe
STRITTIG: nein

### D12 · NEU · Rechte Leiste in einer Zeile
Was du merkst: Rechts stehen Eigenschaften, Claude und Hinweise in dieser Reihenfolge; Reiter und die Knöpfe Fixieren und Zuklappen sind in einer Zeile, der Inhalt hat mehr Platz. Vaults steht links (Opus A).
Vorher / nachher: bilder/D12-vorher.png · bilder/D12-nachher.png
Herkunft: Wunsch David 29.11. (über Opus A, von David bestätigt)
Hängt ab von: linke Leiste von Opus A (Vaults links, LW.seitenReiter)
Stand: gebaut, im Browser geprüft (werkzeuge/test-d12.js 6/6, test-d1-d3 19/19).
Dateien: src/js/17b-bereiche.js, src/js/17-panel.js, src/css/34-panel.css, src/rest/20-geruest.html (Kopf rechts), werkzeuge/test-d12.js
Commits: 39c8712
STRITTIG: nein

### E1 · NEU · Einstellungen
Was du merkst: Das Zahnrad im Kopf (statt «?», baut Opus A) öffnet das Fenster «Einstellungen». Gruppen: Farbe der Oberfläche (10 Farben von Opus A), Bewegung und Barrierefreiheit (Ruhiger Modus, Deckende Flächen), Schreiben (Autokorrektur), Speichern und Sicherung, Claude und Hilfe (beide von Opus A). Der Farbknopf ◐ in der Statusleiste ist weg. Alles andere bleibt sichtbar (Entscheid David nach Gegenprüfung).
Wo ansehen: Zahnrad oben rechts; ⌘K «Einstellungen».
Vorher / nachher: bedienung/einst/E-vorher.png · bilder/E1-zahnrad-farbe.png (dazu E1-fenster-*.png); Vorschlag: bedienung/einst/VORSCHLAG-EINSTELLUNGEN.md
Herkunft: Wunsch David 29.11. (Einstellungen, Oberfläche luftiger), Aufteilung mit Opus A
Hängt ab von: Opus A (Zahnrad D14, LW.farben D13, Gruppen Claude und Hilfe)
Stand: gebaut (Fenster: Sonnet-Subagent, von Opus B durchgesehen), im Browser geprüft (Zahnrad öffnet, alle Gruppen, Esc, Fokus zurück, Konsole leer; werkzeuge/test-einstellungen.js).
Dateien: src/js/17f-einstellungen.js (neu), src/css/34f-einstellungen.css (neu), src/REIHENFOLGE.json, src/js/19b-statusleiste.js, werkzeuge/test-einstellungen.js
Commits: 7e5e152, 695dd45
STRITTIG: nein

## S1 Schriften: 20 freie Google-Schriften (29.11.2026, Wunsch David «ich möchte bitte alle»)
- Belegt (Absprache Opus A, STAND.md bleibt während der Vorschau unverändert): src/rest/00-kopf.html (nur @font-face), src/js/12-text.js (nur LW.SCHRIFTEN, LW.SCHRIFT_DATEIEN), schriften-neu/<name>/.
- Neu: Questrial, Didact Gothic, Mulish, Nunito, Quicksand, Comfortaa, Lexend, Lato, Open Sans, Source Sans 3, Work Sans, Lora, Merriweather, Crimson Pro, Caveat, Patrick Hand, Schoolbell, Fraunces, Playfair Display, Abril Fatface. Statische TTF von fonts.googleapis.com, 57 Schnitte, ca. 8,3 MB. OFL.txt je Ordner; Schoolbell steht unter Apache 2.0 (LICENSE.txt).
- Gemessen: keine Datei variabel (kein fvar); äöüÄÖÜß«»–€ in allen Dateien (cmap). Im Browser (Port 8874): LW.SCHRIFTEN 29 Einträge, jeder Schnitt mit document.fonts.load geladen = ok, Schriftfeld zeigt 29 Optionen, keine Konsolenfehler. alle-tests: 62/63 grün, rot nur «rundgang-liste» (Liste erneuert Opus A beim Zusammenführen).
- Century Gothic bleibt Standardschrift (Davids Lizenz).

## Dossier-Bausteine und Einfüge-Panel (29.11.2026, Hälfte B, alles mit Davids OK)
- V0 LW.varianten (17g, 34g): Schalter Stil A/B/C/frei, Form, Füllung, Farbe, Icon, Grösse; Galerie; Eigenschaften-Abschnitt; Teiltyp «objekte» für Opus A.
- B1 Kästen (17h): 20 Bauteile, 133 Varianten (inkl. 6 Ersatzarten für den alten festen Kasten: Quelle, Kopfzeile-Kasten, Liste, Agenda, Kette, Reflexion).
- B2 Lernpfad (17i): 12 Bauteile, 89 Varianten. B3/B4 Felder und Tabellen (17j): 20 Bauteile, 147 Varianten.
- B3 neue Feldarten (09-feld, 36-felder, css/60b-felder): Auswahlliste, Zahl, Datum, Schreiblinie, Lücke; Export PDF/Word/PPTX (40/42/45 Feld-Zweige); 00-kern Rückgängig beim Ausfüllen ohne Schutz; 97-schutz ohne doppeltes Eingabefeld.
- B4 Zellen verbinden/teilen ohne Sperre (30-tabellen). B5 Bildstil (60-bilder, 60b-bildstil): Masken, Linie, Schatten, Titelbild-Karte, feine Unterschrift.
- P1 Einfüge-Panel (58b): Häufig genutzt, 12 Kategorien, Suche, Sprungmarken, Klick/Ziehen; Werkzeugleiste «Einfügen»/«Bilder»; Vault im Panel.
- Übersicht «Links, Sprünge und Verweise» (55, 61): ein Dialog für beide Befehle. Export-Seite: Karte PDF-Werkstatt (17-panel).
- Schriften: 20 Google-Schriften + Century Gothic (S1).
- Endprüfung auf ma-bedienung-a 7008122 (Version 27): 549/549 Varianten einfügbar, 15/15 Stichproben (tippen, umstellen, Rückgängig, PDF), Panel 965 Kacheln, 0 Konsolenfehler; alle-tests GRÜN.
