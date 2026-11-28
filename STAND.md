# Stand für die Weiterarbeit (28.11.2026, vor dem Komprimieren)

Zuerst lesen: `AUFTRAG.md` (Davids Wünsche im Wortlaut, Stand je Punkt), `MATERIAL-REGELN.md`, `VORLAGEN-REGELN.md`, Berichte in `aenderungen/runde2-*.md` und `runde3-*.md`.

## Belegt (wer arbeitet gerade an welchen Dateien)
- **K-13a der Leitung (28.11. spät), in main:** neu `07b-abschnitte.js`: `LW.abschnitte(doc)`, `LW.abschnittJeSeite(doc)`; im Flussdokument Marke `block.abschnitt` (wirkt wie Seitenumbruch davor, LW.umbruch), sonst wie bisher `seite.abschnitt` (Seriendruck). Zählung in 07-dossier D.index über LW.abschnittJeSeite. Befehl `absatz.abschnitt` «Abschnittsumbruch davor» im Rechtsklick (nur Fluss, Haupttext); noch kein Knopf im Band. Im Browser gemessen (echter Rechtsklick): «Absatz 8» → neue Seite 2, Abschnitt 2, Seitenzahl wieder 1, ein Schritt; ⌘Z → 1 Seite, 1 Abschnitt. Seriendruck-Dokument nur gelesen (beginn() liefert {} für seite.abschnitt). K-13d (Format je Abschnitt) wartet auf Entscheid (Bauplan: gross, nach Welle X). Als Nächstes K-13b/c.
- **Bitte an den Mitarbeiter (Leitung, 28.11. spät):** K-11 ist in main. Brauchst du `13-objekte.js` für K-12? Wenn nein, bitte hier freigeben. Die Leitung braucht dort für K-10a nur einen kleinen Haken (`LW.objekte.rastQuellen`, 13-objekte.js:571–582). Leitung belegt jetzt: K-08 (Sonnet-Subagent, Zweig w2-k08): neu `13f-ebenen.js`, `10-editor.js` (Zeichenfolge), Auswahlbereich; K-04b Probelauf nur im Scratchpad.
- **Abnahme Leitung, 3. Runde (28.11. spät), in main:** `ma-austausch` bis 11939fe (X-06e Rückweg: projekt.speichern-v2, Sicherungskopie mit Zielversion), `ma-objekte` bis 3ef0083 (K-11b Gruppen drehen/skalieren als Ganzes, verschachtelt, neue Datei 13h-gruppen.js, Feld seite.gruppen; L.klone: verketteter Textrahmen wird Einzelrahmen mit sichtbarem Text). Bau, 6 Tests (test-objekte 129), Selbsttest grün. Leitung gemessen: zwei gruppierte Formen nebeneinander, Klick, ⌘K «Um 90° drehen» → übereinander, je 90°, ein Schritt. Befund F.jetzt (Story nach Trennen) von der Leitung behoben (10d-fluss.js), gemessen ohne Fehler. Mitarbeiter: K-12a/b belegt 06-modell.js.
- **K-06a/K-06b der Leitung (28.11. spät), in main:** `LW.transaktion(titel, fn)`: alle LW.aendern darin = ein Schritt mit dem äusseren Titel, verschachtelt zählt die äusserste, Fehler → alles zurück (test-story 103). Bisherige Aufrufer (Fluss einschalten, Verketten, Seitenvorlage) sind schon je ein LW.aendern (gelesen). K-06b: Seiten, die der Fluss beim Tippen anfügt/entfernt (`flussAnhang`), sprengen den Tipp-Schritt nicht mehr; Rückgängig setzt die Schreibmarke auch in einer Story an die geänderte Stelle. Im Browser gemessen (echte Tasten): 40× Enter nach «Zeile 9» → Seite 3 entsteht, ein Schritt «Tippen»; ⌘Z → 45 Absätze, 2 Seiten, Schreibmarke am Ende von «Zeile 10» (Absatz nach der Einfügestelle). K-06c-Fund 30-tabellen (Kopf der Fortsetzungstabelle) bleibt bewusst so: abgeleitete Daten, nach jedem Schritt neu abgeleitet (Begründung im Code 30-tabellen.js:355).
- **E5 der Leitung (28.11. spät), in main:** Neue Dokumente aus dem Dialog «Neues Dokument» (LW.neu, 16-rahmen.js) haben den Textfluss an (Hauptstory); Präsentationen, Lernpfade und Importe nicht. Folge: neue Dokumente werden als v3 gespeichert (ältere Programmfassungen öffnen sie nicht). Im Browser gemessen (echte Klicks/Tasten): Dialog → Anlegen → fluss an, gespeichert v3, Schreibmarke im Rahmen; Text + 45× Enter + Text → Seite 2 entsteht, Text dort, Schreibmarke folgt. Offen: «Textfluss ein/aus» nur über ⌘K (kein Knopf im Band); «Neue Seite» im Flussdokument legt eine Seite ausserhalb der Kette an (wie bisher) – Verhalten mit David klären.
- **K-03d (Sonnet-Subagent, von der Leitung geprüft), in main:** Im Textfluss: «Rest auf neue Seite» = Seitenumbruch davor; Seite duplizieren = Anteil als neue Blöcke mit Umbruch; Seite löschen = Anteil aus der Story, mit Rückfrage; Seiten ziehen/«Nach oben/unten»/Sortieren/Gliederung «Abschnitt nach oben/unten» gesperrt mit «Im Textfluss folgt die Seite dem Text. Verschiebe Absätze in der Gliederung.» (**vorläufig, Entscheid David offen**). Seitenliste zeichnet nach `fluss-fertig` neu. Leitung gemessen (echte Klicks): Rechtsklick Seite 2 → «Nach oben/unten» ausgegraut → Löschen → Dialog → Löschen → 2 Seiten, Text von S2 weg; ⌘Z → alles zurück. Offen (Leitung): Hinweis «Seite ist zu voll» im Fluss, Aufräumen entfernter Rahmen in F.stand, Sprung nach «Rest auf neue Seite».
- **K-05b–d (Sonnet-Subagent, von der Leitung geprüft), in main:** Folgevorlage (Titel/Ü1–3 → Standard nach Enter; Hörer in 12-text über E.taste), Zeichenvorlagen mit XOR (`art: zeichen`, `<span data-zv>`, Befehl `zeichenvorlage.setzen` noch ohne Oberfläche, Betont/Hervorgehoben virtuell in 06c ohne Migration), Abweichung «+» im Bereich Formatvorlagen (17c) mit «Abweichungen löschen» und «Neu definieren». test-kaskade 96. Leitung gemessen: Tests grün; echter Klick im Bereich Formatvorlagen → «Abweichungen löschen» entfernt `<b>`, ein Schritt, «+» weg. **Für David (Wortlaut Entwurf):** «Der Absatz folgt schon seiner Formatvorlage.», Verlaufstitel «Formatvorlage «X» neu definieren». Offen: «+» im Eigenschaften-Panel/Statusleiste, Bedienung «Basiert auf» (O-04), Word-Export rStyle (X-01).
- **Abnahme Leitung, 2. Runde (28.11. spät), in main:** `ma-austausch` bis d12a491 (X-06c Projektdatei/Serie/Kopien/Vergleich auf Story-Modell, X-06d Version mind. Migrationsstufe, A.zielVersion), `ma-lernpfad` bis 1ab3a01, `ma-objekte` bis a6298bc (K-11a Spiegeln). Bau, 6 Tests, Selbsttest grün. Im Browser gemessen: Form wählen (echter Klick), ⌘K «Waagrecht spiegeln» + Enter → `spiegelH`, sichtbar `scale: -1 1`, Schritt «Waagrecht spiegeln». Gelesen: Projektdatei bekommt `v` nach A.zielVersion, ältere Fassungen lehnen v>2 ab (34-fassungen.js main:192). Nur vom Mitarbeiter geprüft: Serie, Vergleich, Prüfskripte Modellversion.
- **Zweig `ma-export` (Mitarbeiter 2) — alle Schritte bereit zur Abnahme (bis fe5357c):** Spiegeln in PDF/PowerPoint/Word, X-02c (Stufe 1+2), X-02a (Stufe 1+2), X-02b. Enthält ma-objekte bis K-12a/b. Belegt bis zur Übernahme: 40-export-pdf.js, 42-export-pptx.js, 46-import-pptx.js (45-export-word.js wieder frei, Spiegeln erledigt), neue Testdatei material-bau/werkzeug/test-export-spiegeln.js. Inhalt: Spiegeln (spiegelH/V aus K-11a) in PDF, PowerPoint, Word; X-02c PowerPoint-Import behält Gruppen; X-02a Stufe 1 (p:grpSp ohne Gruppendrehung, auf `rahmen.gruppe`); X-02b wartet auf K-12. `ma-objekte` (K-11a, ae014c1) ist in `ma-export` hineingeführt. **An Mitarbeiter 1 (13-objekte.js):** Das Spiegeln im PDF macht `ma-export` in 40-export-pdf.js um das fertige Bild herum. `O.alsPng` bitte NICHT spiegeln lassen, sonst wird doppelt gespiegelt. Eine Änderung an `O.svg`/`O.alsPng` bitte vorher hier melden. Die `LW.story.kopie`-Zeilen in 40/42/45 (73df6ec) bleiben (gelesen: in ma-export vorhanden).
- **K-03c der Leitung (28.11. spät), in main:** Der Fluss misst ab dem Rahmen vor der ersten Änderung und hört auf, sobald ein Rahmen wieder mit demselben Absatz beginnt wie beim letzten Lauf und danach nichts geändert ist; lange Läufe in Zeitscheiben (30 ms, requestIdleCallback). `doc-geaendert` meldet zusätzlich `seitenGeaendert`/`storiesGeaendert` (00-kern.js). Rückweg `LW.fluss.immerVoll = true`. Im Browser gemessen (400 Absätze, 22 Seiten): einschalten 3,7 s, 3 lange Aufgaben (max. 62 ms); ein Zeichen auf Seite 2 (echte Taste) → 2 von 22 Rahmen gemessen, keine lange Aufgabe, Ergebnis gleich wie voller Lauf; längerer Zusatz, der Absätze verschiebt → alle Rahmen (nötig), in Zeitscheiben, keine lange Aufgabe; ⌘Z → voller Lauf, richtig. Schwelle 50 ms aus dem Bauplan ist vermutet (mit David abstimmen).
- **K-03a/K-03b der Leitung (28.11. spät), in main:** Befehle `fluss.einschalten` «Textfluss einschalten» / `fluss.ausschalten` (nur Dokumente; Lernpfad und Präsentation gesperrt mit Grund). Hauptstory aus den Hauptrahmen aller Seiten; nicht volle Seiten behalten ihren Seitenanfang (Umbruch davor), nach einer übervollen Seite fliesst der Text weiter. Übersatz erzeugt neue Seiten, leere Endseiten verschwinden. test-fluss 52. Im Browser gemessen: 3 Seiten (kurz, 30 Absätze übervoll, kurz) → einschalten: 5 Seiten, kein Text verloren, ein Schritt; ⌘Z → genau wie vorher; 40× Enter (echte Tasten) am Ende → neue Seite 6; 40× Rückschritt → Seite weg; ausschalten → jede Seite behält ihren Anteil, Stories 0. Noch nicht im Band (kommt mit K-03d/E5). Als Nächstes: K-03c, K-03d, dann E5.
- **Band für Ketten und Umbrüche (Sonnet-Subagent, von der Leitung geprüft), in main:** Kontextreiter «Objekt» → Gruppe «Verknüpfen» (Verknüpfung erstellen/aufheben, Verkettungen zeigen; nur bei gewähltem Textrahmen, 14e). Reiter «Layout» → Gruppe «Umbrüche» (Seitenumbruch davor, Nicht vom nächsten Absatz trennen; Umschalter mit Zustand, 14c). Suchwörter im Befehlsfeld. Neue Symbole in 14-band.js: k-rahmen-verkettet, k-rahmen-getrennt, k-seitenumbruch, k-absaetze-halten (Bild: scratchpad/symbole-band.jpg; «aufheben» bei 24 px knapp lesbar, David beurteilt). Leitung gemessen: Tests grün, echter Klick Layout → Seitenumbruch davor → Modell + aria-pressed. Subagent gemessen: Verknüpfen per Kontextreiter + Klick auf Ziel, aufheben, ⌘Z, ⌘K. **K-06c Befund** (Sonnet, nur gelesen; Fund 1 von der Leitung gelesen und bestätigt): 30-tabellen.js:380–407 führt den Kopf von Fortsetzungstabellen ausserhalb von LW.aendern nach → Umbau mit K-06a. Unsicher: 10-editor.js:488, 35-htmldossier.js:102, 06b-story.js S.rahmenEntfernt ohne Aufrufer. Bericht: aenderungen/hybrid-bauplan/befunde/k06c-befund.md.
- **K-01d Teil 2 der Leitung (28.11. spät), in main:** `LW.MODELL_V = 3`. Neue Dokumente und HTML-Dossiers starten mit v 2; v 3 erst beim Speichern mit Stories (04-ablage zielVersion des Mitarbeiters). Im Browser gemessen: goldenes Dokument «Gold Alles» (v2) öffnen, ändern, speichern → Kopf v 2; neues Dokument ohne Kette → v 2; mit Kette → v 3 und Sicherung «Vor Umstellung auf Modell 3»; Neuladen → Kette da, nicht nur lesend; `LW.alsV2` → v 2 ohne Stories, Text im ersten Rahmen. **Für den Mitarbeiter (X-06c/X-06e):** Dateiexporte schreiben `doc.v` aus dem Speicher (34-fassungen.js:34 und :144, 20-app.js:187). Ein frisch verkettetes, noch nicht gespeichertes Dokument hat dort v 2 mit Stories → beim Export bitte dieselbe Zielversion wie 04-ablage (zielVersion) setzen, z. B. als `LW.ablage.zielVersion` freigeben. «Als v2 sichern» in der Oberfläche gehört zu X-06e.
- **Abnahme Leitung (28.11. spät), in main:** `ma-austausch` bis f0f35ea und `ma-lernpfad` bis 6037536 übernommen (Story-sichere Kopien, X-06b/K-01d-Teil, X-04b, X-04a ohne Fluss, X-05 K-01-Teil, 59-*-Schreibstellen, M-04/M-06/M-07). Bau, 6 Tests, Invarianten-Selbsttest, SHA256 gold: grün. Im Browser geprüft (echte Klicks): Lernpfad-Wissensseite, Doppelklick auf «WISSEN» im Feld ausserhalb von `<p>`, Band > Textmarker > Gelb → `marken.marker: gelb` im Modell, eigener Schritt «Textmarker», ⌘Z entfernt ihn; Dokument mit Kette speichern → v2 (richtig, solange MODELL_V 2). Nur vom Mitarbeiter geprüft: X-04a, X-05-Prüfskript (Playwright fehlt auf dem Mac). LS 1.05 als echter Lernpfad lag nicht vor (Lernpfad-Seite aus Vorlage verwendet). Mitarbeiter: weiter auf denselben Zweigen.
- **K-01e der Leitung (28.11. spät), in main:** Schreibstellen auf verkettete Rahmen umgestellt (Kopie ändern, dann `r.bloecke = n`): 08-medien, 10-editor (Rest auf neue Seite), 30-tabellen (einfügen, löschen, teilen), 36-felder, 53-verzeichnis, 57-bausteine, 60-bilder, 64-symbole, 83-grafik, 92-hilfe. «Rest auf neue Seite» und «Tabelle teilen» melden bei verketteten Rahmen einen Hinweis statt zu zerbrechen. Alle Tests grün. Im Browser geprüft (verketteter Rahmen über 2 Seiten): Tabelle einfügen (echter Klick im Dialog), löschen, ⌘Z; Ausfüllfeld einfügen und per Rechtsklick löschen; Verzeichnis einfügen (echter Klick), per Rechtsklick entfernen, ⌘Z; beide Sperren mit Hinweis; 0 Fehler des Werkzeugs. Nur gelesen, nicht im Browser: 08 Bild, 57 Baustein, 60 Bild lösen/einbetten, 64 Symbol löschen, 83 Grafik, 92 Übersetzung (gleiches Muster). **Wieder frei, auch für den Mitarbeiter (X-06c): 08-medien.js** und die übrigen Dateien dieser Liste.
- **Runde 3, Aufteilung ohne Craft (David, 28.11. spät):** siehe `aenderungen/hybrid-bauplan/AUFTEILUNG-RUNDE3.md`. Leitung belegt jetzt: 08-medien.js, 10-editor.js, 30-tabellen.js, 36-felder.js, 53-verzeichnis.js, 57-bausteine.js, 60-bilder.js, 64-symbole.js, 83-grafik.js, 92-hilfe.js (K-01e, Zweig w2-k01e), weiter 06b-story.js, 10d-fluss.js, 13d-ketten.*. Mitarbeiter: Spur laut Datei, Welle 1 (59-*-Stellen, X-06c, K-11 mit 13-objekte.js). Craft: diese Runde nichts.
- **K-04a der Leitung (28.11. spät), in main:** Umbruchregeln im Fluss. LW.umbruch(doc, block) (direkt vor Vorlage vor Vorgabe), LW.fluss.grenze, Schalter LW.fluss.regeln. Standardvorlagen Titel/Ü1–Ü3: umbruch.keepNext/keepLines (06-modell.js); alte Dokumente bekommen die Vorgabe der gleichnamigen Standardvorlage. Befehle absatz.seitenumbruch «Seitenumbruch davor», absatz.zusammenhalten «Nicht vom nächsten Absatz trennen», im Rechtsklick des Textes. Test test-fluss.js jetzt 39. Im Browser geprüft: Überschrift am Rahmenende wandert mit (Regel aus: bleibt), drei Überschriften zusammen, zu lange Kette = Regel aufgegeben, Seitenumbruch davor per echtem Rechtsklick (gewinnt über nicht trennen) + ⌘Z, 0 Konsolenfehler. keepLines wirkt erst mit zeilenweisem Fluss (K-04b). Als Nächstes K-03a (Textfluss einschalten, E5: neue Dokumente mit Fluss).
- **K-02c/K-02d der Leitung (28.11. spät), in main:** Neu src/js/13d-ketten.js, src/css/13d-ketten.css. Ports (Eingang oben links, Ausgang unten rechts) am Textrahmen mit Schreibmarke oder Auswahl; Klick auf Ausgang oder rotes Plus → Zeiger «Kette», Klick auf Textrahmen verknüpft (Text des Ziels wird angehängt), Esc bricht ab; Befehle kette.verknuepfen «Verknüpfung erstellen», kette.trennen «Verknüpfung aufheben», kette.zeigen; Einträge im Rechtsklick (Text und gewähltes Objekt); gestrichelte Linie zwischen Kettenrahmen derselben Seite. Tasten: Pfeile über die Grenze, Rückschritt/Entfernen führen Absätze an der Grenze zusammen, ⌘A-Hinweis, IME greift nicht ein. K-02b-Reste: Listen zählen über die Kette, Plus in Vorschau Lernende aus. Im Browser geprüft (echte Klicks/Tasten): A→B, Plus→C mit Text, über zwei Seiten (C→D, Text fliesst nach D), ungültige Ziele (Form, Kreis) mit Grund, Esc, Aufheben per Rechtsklick + ⌘Z, 4 Pfeile, Pfeil ab mitten im Rahmen normal, Rückschritt/Entfernen + Tippen an der Naht + ⌘Z, 0 neue Fehler. Nicht prüfbar im Testbrowser: was ⌘A markiert (auch im normalen Rahmen nicht), echte IME-Eingabe. Band-Kontextreiter «Textfeld» hat die Befehle noch nicht (gehört zu O-02/O-04). Wieder frei: nichts Neues belegt ausser 13d-ketten.* (Leitung).
- **K-02b der Leitung (28.11. spät), in main:** Text fliesst absatzweise durch verkettete Rahmen. Neu: src/js/10d-fluss.js (LW.fluss: teil, ungueltig, verteile, uebersatz, plane, jetzt; Ereignis fluss-fertig), src/css/40b-fluss.css, material-bau/werkzeug/test-fluss.js (25 Prüfungen). Geändert: 06b-story.js (teil mit Story, Setter meldet die neue Anzahl), 10-editor.js (Ereignis text-gelesen, E.zeichneBlock/E.zeichneSeiteNeu, «zu voll» überspringt verkettete Rahmen). Verteilung = Anzahl Blöcke je Rahmen, nur Bildschirmzustand, nie gespeichert. Im Browser geprüft (echte Tasten): Absatz in Rahmen 1 dazu, verlängert → wandert mit Schreibmarke in Rahmen 2; Löschen → zurück; Übersatz ausgeblendet + Plus (Bordeaux) am letzten Rahmen + Hinweis; ⌘Z zweimal: Text und Verteilung je Schritt richtig, keine Doppel; Speichern/Neuladen; Vorschau Lernende; normaler «zu voll»-Hinweis wirkt weiter; 0 Konsolenfehler. Offen: Listen-Nummerierung beginnt in jedem Rahmen neu; Plus auch in der Vorschau Lernende sichtbar; Verketten nur über die Konsole (Bedienung = K-02c). Wieder frei: 10-editor.js. Leitung behält 06b-story.js, 10d-fluss.js.
- **Welle 0 der Leitung erledigt (28.11. abends), in main:** M-01, M-02, M-03, M-05, M-08, Reste der Nachprüfung (Halt bei stummer Dateiwahl, Klick beim Zuschneiden), K-01a–c (Story-Modell: 06b-story.js neu, 00-kern.js Rückgängig mit Einheit Story; Test material-bau/werkzeug/test-story.js). Wieder frei: 16-rahmen.js, 35-htmldossier.js, 46-import-pptx.js, 97-schutz.js, 40-export-pdf.js, 09-feld.js, 88-schutz.css, 10-editor.js, 13-objekte.js, 60-bilder.js, 14-band.js. Leitung behält: 06b-story.js, 00-kern.js (K-01). K-01d (v3 nur bei Bedarf) braucht 06-modell.js und 04-ablage.js: erst nach Absprache mit dem Mitarbeiter.
- **Craft-Projekt 1 (Word-Oberfläche) in main (28.11. abends):** neues Menüband (Schalter band-gestalt, Start «office»), Schnellzugriff, Katalog, Lineal-Einzüge, Statusleiste, Überlauf, Tastenhinweise, NO-04. Von der Leitung im Browser abgenommen: Reiter, Abdeckung 0, Fett, Rückgängig, Tabellen-Kontextreiter, Hochstellen, Umschalten alt/office, 720 px. Nur von Craft geprüft: Lineal, Tastenhinweise, Katalog, Statusleiste, Lernpfad-Reiter. Offen (warten auf Kern): Tabstopps, Absatzschattierung, -rahmen, Sortieren.
- **Craft-Projekt 2 (Präsentation, erste Runde) in main (28.11. abends):** M-10, O-06 Werkzeugleiste mit Flyout, O-07 Bereiche rechts mit Formatvorlagen-Bereich, O-08 Auswahlbereich (Auge/Umbenennen warten auf K-08), O-09 Navigation links mit Reiter Suchen. Hat zusätzlich 11-seiten.js und 32-suchen.js ergänzt (nicht im Auftrag, nur Ergänzungen). Von der Leitung im Browser abgenommen: Miniaturen, Suchen/Ersetzen/Rückgängig, Auswahlbereich, Flyout/Ellipse. Befund: Reiter rechts ohne Namen für Bildschirmleser. Folgerunde 14f-band-praesentation.js darf starten (14c ist in main).
- **Craft-Projekt 1 NO-01 und Craft-Projekt 2 Folgerunde in main (28.11. spät, Leitung, stehende Erlaubnis):** Altes Band zurückgebaut (Schalter band-gestalt und 'alt' entfernt, LW.BAND = LW.BAND_O, Befehlsfeld auf neue Struktur), 14f-band-praesentation.js (8 PowerPoint-Reiter), aria-label an den 6 Reitern rechts. Von der Leitung zusammen im Browser abgenommen: Bau und alle Tests grün, bandAbdeckung 0, 8 Präsentationsreiter und 7 Dokumentreiter mit Inhalt, kein Überlauf, Übergang Schieben + Rückgängig, Fett + Rückgängig, Befehlsfeld ⌘K → Tabelle einfügen, Kontextreiter Tabellenentwurf/-layout, «Darunter einfügen», 0 Konsolenfehler. Nur von Craft geprüft: Animationen, Kontextreiter Objekt/Bild/Lernpfad, 17 Suchbegriffe ⌘K. Wieder frei: 14-band.js, 31-band.css, 14c, 14d, 18-befehlsfeld.js, 14f-band-praesentation.js, 17-panel.js. Befund (nicht aus dieser Runde): Mini-Formatleiste (B I U) liegt über dem offenen Befehlsfeld.
- **28.11. abends, Leitung (stehende Erlaubnis Davids):** ma-erhalt in main übernommen (Bau, Tests, Invarianten-Selbsttest, SHA256 gold ok; Speichern im Browser ok). **ma-lernpfad NICHT übernommen:** M-07 am echten LS 1.05 bestanden (16/16 Vorlagen, 0 Defekte), aber M-04 Textmarker wirkt am echten LS 1.05 nicht (Seite 4, Feld «Mehr Wissen», Wort markiert, Band > Textmarker > Gelb: kein Marker, nichts im Modell, kein Verlaufseintrag; gemessen mit echten Klicks). M-06 von der Leitung nicht geprüft. Zurück an den Mitarbeiter.
- **Craft Anything** (Zweige craft-word, craft-praesentation): 14c/14d/14e/14f-band-*.js, 14i-band-befehle.js, 31b-band-office.css, 16b-schnellzugriff.js, 79-lineal.js, 19-zoomleiste.js, 17-panel.js, 34-panel.css, 58-werkzeugleiste.*, 54-navigation.js, 32-seitenleiste.css.
- Mitarbeiter (claude.ai/code, ab 28.11.), Bauplan Hybrid-Editor:
  - Zweig `ma-lernpfad`: in main (PR #4, 28.11.). **Frei:** 59-lp-zeichner.js, 59-lp-einfuegen.js, 59-kasten.js, 47-direktformat.js, 12-text.js, werkzeuge/lp-vorlagen-pruefen.js. 59-lernpfad.js bleibt beim Mitarbeiter (ma-austausch).
  - Zweig `ma-erhalt`: in main (e2fb65b).
  - **Belegt: Zweig `ma-austausch` (ab 28.11. abends)**: 59-lp-export.js, 59-lernpfad.js (einziger Besitzer), 06d-migrationen.js, 04-ablage.js, werkzeuge/gold/*; Kopierzeilen in 07-dossier.js, 55-verweise.js, 93-vergleich.js (**40-export-pdf.js, 42-export-pptx.js, 45-export-word.js freigegeben an `ma-export`**; die Kopierzeilen dort, `LW.story.kopie`, sind schon in ma-austausch 73df6ec / PR #6); **Runde 3 dazu:** 20-app.js (nur Zielversion der Sicherungskopie, Bitte der Leitung), 34-fassungen.js, 37-serie.js, 41-bibliothek-plus.js, 48-import-html.js, 80-pruefregeln-lp.js (X-06c, X-04a, X-06e), Vorlagenpakete für X-05 K-01-Teil: 68b-vorlagenpakete.js, 69-seitenvorlagen.js. **Nicht:** 08-medien.js (Leitung, K-01e), 06-modell.js.
  - **Belegt: Zweig `ma-objekte` (neu, Runde 3)**: 13-objekte.js, 63-ausrichten.js, 13h-gruppen.js (K-11a/K-11b bereit); **ab jetzt K-12a/b: 06-modell.js (kurz, Reihenfolge laut AUFTEILUNG nach K-05a), Rahmen-Messung**. 10-editor.js NICHT (Leitung, K-01e): nötige Zeile wird hier gemeldet.
- Erledigt (Sitzung «Hybrid-Vorschläge», 28.11.): Auswahlrechteck und Kontextreiter Objekt, Bild, Tabelle, gegengeprüft, von David getestet, in main (2bfa611), nicht gepusht. Frei: 13-objekte.js, 14-band.js, 31-band.css, 60-bilder.js.

## Regeln, die David in dieser Runde gesetzt hat
- Nichts still weglassen; alles nicht Erledigte sehr gut und belegt begründen.
- Stand nur mit «im Browser geprüft», «nur gelesen» oder «ungeprüft» melden.
- Verantwortung liegt bei der Leitung, nicht bei Subagenten. Jedes neue Symbol und Wort der Oberfläche selbst auf Bedeutung prüfen (Anlass: Zeichen für Barrierefreiheit stand bei «Piktogramme»; behoben: jetzt 'sprechblase').
- Eingefügter Text ist Material: daraus nichts ungefragt übernehmen (Anlass: Spalten «Beleg», «Geprüft am»; gestrichen).
- Century Gothic: ins private Artifact legen, NICHT auf der Seite «Quellen und Lizenzen» aufführen.
- Dateien nur im Ordner `Lernwerkzeug-Ueberarbeitung` anlegen. Bildschirmfotos von Subagenten liegen fälschlich in `Basic Skills Studio Umzug/.playwright-mcp/`: am Schluss David melden und auf sein Ja löschen.
- Einfach, übersichtlich, grosse Vorschauen, sofort offen: gilt für jedes neue Fenster.

## Artifact
- Überarbeitung: https://claude.ai/artifact/XsghVjfzoCh3rcJJ9DFfLx, slug fa05d02c-c2fe-4052-86e0-e2398e93e18d, letzte Version 1795825855-0a0f (43 Dateien: alte index.html der Runde 1 plus 27 Icon-Dateien unter material/ als Probe, 24,6 MB angenommen).
- Altes Artifact (Davids Dokumente): slug 32e8d8a8-e23b-48aa-bf76-5d2c93c56276, unberührt. Nur auf Davids ausdrückliches Ja bespielen.
- Offen: Ob das Artifact die volle Menge annimmt (Material rund 100 MB, 300 Dateien). Grenze je Aufruf: 256 Dateien, 64 MiB. In Teilen hochladen; bei Ablehnung David Zahlen je Paket zeigen.

## Bauen und testen
- `sh pruefen.sh` (prüft Syntax, baut `neu/`), dann `rsync -a --delete neu/ <scratchpad>/site/neu/`.
- Testserver: Python-http.server auf 127.0.0.1:8791 aus `<scratchpad>/site` (Hintergrund-Bash; falls weg, neu starten). Browser: eigener Tab, Seite http://127.0.0.1:8791/neu/index.html, Fenster 1440×900. David schaut im Browser-Fenster mit: nicht seinen Tab steuern.
- scratchpad = /private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/634c49d0-f7bd-4d97-9808-ee6f45ead3a2/scratchpad
- `bauen.py` nimmt `lib-neu/`, `schriften-neu/`, `material/` mit und setzt `material/verzeichnis.json` aus `material-bau/verzeichnis/*.json` zusammen.
- Sicherungen: `src-original` (vor Runde 1), `src-runde1`, `src-runde2`.

## Subagenten (Stand beim Schreiben)
| Aufgabe | Modell | Id | Stand |
|---|---|---|---|
| Kern Material-Fenster | Opus | a6781571d0f925a3c | läuft: «Nachbesserung 2» (Umbau: bildschirmfüllend, grosse Kacheln, Abschnitte, Farbkarte) |
| Piktogramme und Emojis | Sonnet | a46bae3410f05cbf9 | läuft |
| Figuren, Cliparts, Muster | Sonnet | a7d1052ff8f451052 | läuft |
| Vorlagen Editor (Modell, Dialog, Schriften) | Opus | a610de29f78b3078f | läuft |
| Vorlagen Exporte | Opus | a6a4c97f5feee1ee2 | läuft |
| Vorlagen Daten (Pakete, Varianten) | Opus | a1d0e0bb7b2b8a08b | läuft |
| Icons, eigenes Material, Beigaben, Diagramme, Formen, Vorlagen-Auswertung | | | fertig, Berichte liegen vor |

## Im Browser geprüft (Leitung, Chromium, lokale Testkopie)
- Material-Fenster öffnet, Reiter Icons zeigt 40 030 Treffer, Suche «Haus» → 819 Treffer, Icon einfügen setzt das Bild auf die Seite, Schwebe-Auswahl «Fotos» zeigt 10 Bilder, Reiter Formen zeigt 101 Einträge (nach meinem CSS-Fix), keine Konsolenfehler.
- Noch NICHT geprüft: alles nach «Nachbesserung 1 und 2» des Kerns, Diagramme/Mermaid/Schaubilder im gebauten Werkzeug, neue Formen einfügen, Exporte (PDF, Word, PowerPoint) mit Material und neuen Formen, Farben anwenden, «Im Web suchen», Quellenzeile, Seite «Quellen und Lizenzen», Tempo beim Start, Piktogramme, Emojis, Figuren, Muster, alle Vorlagen.

## Nächste Schritte
1. Ergebnisse der Subagenten abnehmen: Berichte lesen, bauen, im Browser selbst prüfen (auch Bedeutung von Symbolen und Wörtern), Fehler beheben lassen.
2. Neue Dateien in `src/REIHENFOLGE.json` eintragen (68b-vorlagenpakete.js, 68c-vorlagenpakete-daten.js, zugehöriges CSS), Schriften der Varianten in die Lizenzliste des Material-Moduls.
3. Stufe 1 veröffentlichen: Material mit umgebautem Fenster. David testen lassen.
4. Stufe 2: Vorlagen. Jede Miniatur ansehen, schwache Varianten neu bauen lassen, Exporte der drei Originale prüfen.
5. Zwei unabhängige Gegenprüfungen (Opus): bekommen nur `AUFTRAG.md` und den Code, nicht die Berichte; Ergebnis ungekürzt als Datei an David.
6. `AUFTRAG.md` Stand je Punkt eintragen, `AENDERUNGEN.md` um Runden 2 und 3 ergänzen, Merkzettel im Memory aktualisieren.
7. Begründet offen (bisher): gestrichelte Linie als Form (Datenmodell ohne Strichart, `42-export-pptx.js:577`), Material Symbols «rounded» (6,4 MB), Simple Icons (Markenrecht, nicht geladen), Mermaid-Mengenfluss (Parserfehler bei Umlauten), Live-Fotosuche (Artifact blockt fremde Server), Schriften/Karten/Ton/Video/Animation aus Davids Liste (im Plan «nicht drin», David nochmals vorlegen), Text-Ordner aus `inhalte` (Karteikarten usw.: David fragen).

## Nachtrag 28.11.2026, ca. 01:42 (nach dem Komprimieren, Uhrzeit geschätzt)
- Artifact Überarbeitung: Version 1795826561-20db, 320 Dateien. Das ganze Material (JSON, Lizenzen, 177 eigene Bilder) ist hochgeladen und angenommen (gemessen). index.html dort ist noch die alte der Runde 1.
- Fertig gemeldet: Piktogramme/Emojis (a46bae3410f05cbf9), Figuren/Muster (a7d1052ff8f451052), Vorlagen-Daten (a1d0e0bb7b2b8a08b, 55 Pakete, im Werkzeug ungeprüft).
- Läuft: Kern Nachbesserung 2 (a6781571d0f925a3c), Vorlagen Editor (a610de29f78b3078f, hat zwei Punkte vom Daten-Paket erhalten), Vorlagen Exporte (a6a4c97f5feee1ee2), Vorprüfer Diagramme/Formen/Exporte (a4756bc2dfc068af4, Bericht nach pruefung/vorpruefung/bericht.md), Mulberry eindeutschen (a9727a544fd53cf72), Muster/Clipart/Bioicons eindeutschen (a0806c27d7290da59). Nach den Übersetzungen: material neu bauen und die geänderten JSON nochmals hochladen.
- REIHENFOLGE.json: 68b-vorlagenpakete.js, 68c-vorlagenpakete-daten.js und css/68b eingetragen; Bau läuft durch (9,99 MB).
- Im Browser gesehen (Leitung, 1440×900): umgebautes Material-Fenster füllt den Bildschirm, Fotos nach Lernsituation in Abschnitten mit grossen Kacheln, Farbkarte mit Dokumentfarben, Basix und einer Palette, Piktogramme und Muster werden gezeigt, keine Konsolenfehler.
- Eigene Befunde für den Kern (noch nicht gemeldet, erst nach dessen Bericht): Reiterleiste links ist mittig statt linksbündig gesetzt (unruhig); Fenster blendet sichtbar langsam ein (Davids Wunsch: springt direkt auf, Zeit messen); Text der Farbkarte ohne Dokument holprig («Gilt für: nichts …»); Muster «Architect» wirkt leer.
- David vorlegen: Im Paket eigene Bilder liegen auch als «verworfen» benannte Bilder (6 Stück) und «muster-kand»: drin lassen oder raus?
- Neuer Massstab M14 (AUFTRAG.md): «klar, verständlich, logisch, bedacht und selbstdenkend, damit es nicht stört».

## Nachtrag (ca. 01:50, Uhrzeit geschätzt)
- Neue Wünsche M15 (elf Material-Knöpfe in der Werkzeugleiste links), M16 (Lizenzen generell aus der Oberfläche), M17 (verworfene Bilder bleiben drin): in AUFTRAG.md.
- Leitung hat selbst gebaut: 58-werkzeugleiste.js/.css (Kopf in Dreierreihen, darunter elf Zeilen Symbol + Wort, Breite 146 px, unter 1100 px Fensterbreite nur Symbole), Lizenz-Knöpfe aus 14-band.js und 16-rahmen.js entfernt, Befehl lizenzen.zeigen aus 58-vorrat.js entfernt. Abweichung von der Absprache: Wort NEBEN statt unter dem Symbol (unter dem Symbol wären es 831 px Höhe, passt nicht in ein 900er-Fenster). David gemeldet.
- Im Browser gesehen: Leiste steht, alle Wörter ganz lesbar. NICHT in Ordnung: Schwebe-Auswahl öffnet unter statt rechts vom Knopf, zeigte «Farben» beim Überfahren von «Fotos» (unklar), Kacheln leer, dazu Meldung «Öffne zuerst ein Dokument …» obwohl eines offen ist. Nach dem Bericht des Kerns erneut prüfen (Auftrag B an den Kern ist gesendet).
- Achtung Browser: Subagenten übernehmen fremde Tabs (tab-5 wurde von einem Übersetzer umgeleitet). Eigener Tab der Leitung: tab-6; vor jeder Prüfung URL kontrollieren. Hintergrund-Tabs drosseln Animationen: «langsames Einblenden» kann ein Messfehler sein.

## Nachtrag (ca. 01:53, Uhrzeit geschätzt)
- M15 geändert auf Davids Wunsch («einzeiliger … nur die symbole … damit es schmal bleibt»): Werkzeugleiste ist wieder eine Spalte, 40 px breit, 20 Knöpfe zu 28 px, nur Symbole; im Browser gemessen: Inhalt 646 px, Platz 648 px bei 1440×900, nichts abgeschnitten. Bei niedrigerem Fenster rollt die Leiste (ungeprüft).
- Offen: Die elf Material-Knöpfe haben keinen sichtbaren Namen ausser dem Titel der Schwebe-Auswahl. Wenn die Schwebe nicht kommt, fehlt ein Tipp: nach Abnahme der Schwebe entscheiden (Tipp rechts mit 600 ms oder Titelzeile der Schwebe).
- Offen: Beim Laden der Seite erscheint in der Bibliothek die Meldung «Öffne zuerst ein Dokument oder lege ein neues an.» (16-rahmen.js:19 oder 17-panel.js:289). Ursache ungeklärt; kann auch von Tastendrücken eines Subagenten im selben Tab kommen. Nachprüfen, wenn keine Subagenten mehr im Browser arbeiten.

## Nachtrag (ca. 01:57, Uhrzeit geschätzt)
- M19/M20 gebaut (Leitung): rechte Leiste 190 px (Gerüst --b, 03-glas.js min 190, alte gemerkte 230/240 werden nicht übernommen), drei Symbol-Reiter (regler, warnung, funken) mit Überschrift im Blatt, Reiter «Claude-Hilfen» (LW.hilfePanel in 92-hilfe.js), Befehl hilfe.fenster öffnet den Reiter statt des Fensters. Im Browser gesehen: Breite 190 gemessen, Reiter Claude zeigt drei Hilfen + Schalter, Knopf oben öffnet den Reiter, kein Dialog, keine Konsolenfehler. Lokal ist Claude nicht verfügbar: das Starten einer Hilfe ist UNGEPRÜFT (geht nur im Artifact).
- Seitenränder jetzt untereinander (CSS mit höherer Spezifität, nach dem Bau noch nicht angesehen).
- Mulberry eingedeutscht (a9727a544fd53cf72 fertig; 30 unsichere in material-bau/werkzeug/mulberry-unsicher.txt; rund 3250 Namen ohne Bildvergleich). Geänderte Dateien mulberry-01..08, mulberry.index, verzeichnis.json müssen neu hochgeladen werden.

## Nachtrag 02:02 (gemessen mit date)
- Davids Rüge: Leitung muss die Subagenten beaufsichtigen, nicht nur warten. Gemessen 02:01: Kern, Vorlagen-Editor, Vorlagen-Exporte ohne Dateiänderung seit 01:34–01:37; Vorprüfer ohne Datei im Ordner pruefung/vorpruefung; nur der Übersetzer (a0806c27d7290da59) schreibt. Statusabfrage an alle vier gesendet (02:01). Wächter läuft (Hintergrund-Bash, 4 Minuten). Kommt bis dahin keine Antwort und keine Dateiänderung: Subagent als hängend behandeln, Arbeit aus dem Dateistand übernehmen oder neu vergeben (dabei den Auftrag aus MATERIAL-REGELN.md / VORLAGEN-REGELN.md und die offenen Punkte A, B, C mitgeben).
- M21 (Oberfläche als Ganzes): Analyse und Vorschlag liegen bei David (Schiene weg, Reiter Material und Export weg, doppelte Knöpfe in Einfügen weg, Knopf Claude-Hilfen oben weg). Noch kein OK, nichts gebaut.

## Nachtrag 02:05 (gemessen): SCHWERER FEHLER in den Daten
- Gemessen mit material-bau/werkzeug/namen_pfadpruefung.py über alle Material-Dateien (54 645 Einträge mit Pfaden): 1280 echte defekte Pfade. bioicons 817, openclipart 127, patternmonster 116, lucide 115, bootstrap-icons 88, heroicons-solid 12, heroicons-outline 5. (Die 177 Treffer bei eigene-fotos/-illustrationen sind falscher Alarm: Feld d ist dort ein Dateipfad.) Piktogramme, Emojis, übrige Icon-Pakete, Kenney, Hero Patterns, Peeps, Doodles, Natural Earth: 0.
- Ursache: Rundner zerstört Bogen-Flags bzw. verschluckt Zahlen. Diese kaputten Daten liegen auch schon im Artifact (Version 1795826561-20db).
- Reparatur vergeben: Figuren-Bauer a7d1052ff8f451052 (wieder aufgenommen: bioicons, openclipart, patternmonster; dazu Openclipart 579 berichtigen, 599 und 328 entfernen) und neuer Subagent acc611477899cddf8 (alle Icon-Pakete). Danach: selbst nachmessen (0 Defekte), Stichprobe ansehen, alle geänderten JSON neu hochladen.
- Übersetzer a0806c27d7290da59 fertig: Namen/Kategorien deutsch (Pattern Monster 77 → 16 Kategorien, Bioicons 35 → 28). David vorlegen: politische Aufkleber in Openclipart («No TERFs», «Mansplaining», «Anti-KI», «Banned books») drin lassen oder raus; englischer Text in Gefahrenzeichen (Bioicons 1158–1200).
- Lehre für die Abnahme: Die Selbstprüfungen der Bauer («0 Probleme», «alle s wohlgeformt») haben den Fehler nicht gefunden. Leitung muss nach jedem Datenpaket selbst mit einem unabhängigen Leser messen und Bilder ansehen.

## Nachtrag 02:15 (ungefähr; gemessen zuletzt 02:05)
- Vier hängende Subagenten gestoppt (Kern a6781571…, Vorlagen-Editor a610de29…, Vorlagen-Exporte a6a4c97f…, Vorprüfer a4756bc2…): 30 Minuten ohne Dateiänderung, keine Antwort auf Statusabfrage.
- Neu vergeben: Material-Fenster fertigstellen aa1103602b4372175 (Opus; A Lizenzen raus, B Schwebe rechts vom Anker, C Befunde), Vorlagen-Dialog a24c44968e8844d09 (Opus), Vorlagen-Exporte a946eb49e5f9465c9 (Opus), Prüfer Bedienung/Zahlenfelder a757df4d001c479f0 (Sonnet, Bericht laufend nach pruefung/vorpruefung/bericht.md). Alle neuen arbeiten mit Playwright, nicht mit dem Browser-Pane. Reparatur der Daten: a7d1052ff8f451052 (Figuren, Muster, Cliparts) und acc611477899cddf8 (Icons) laufen.
- Aufsicht: alle 6 Minuten Dateistände messen (Wächter im Hintergrund). Wer 12 Minuten nichts schreibt und nicht antwortet: stoppen, neu vergeben.
- M21: Spezifikation geschrieben (OBERFLAECHE-SPEZIFIKATION.md, nach screenspec, Vorlage und Schreibweise gelesen). David hat den Umbau freigegeben. Abweichung A5 (Importe gehören in die Bibliothek statt in die Ansicht Export) David vorlegen. Bau durch die Leitung: 14-band.js, 16-rahmen.js, Gerüst, CSS.
- M22: Ursache Seitenränder: zeichnePanel baute das Blatt nach jeder Änderung neu, Schutz galt nur für Felder mit id. Behoben (kein Neuzeichnen, solange ein Feld des Blatts den Fokus hat; Nachzeichnen beim Verlassen). Im Browser geprüft: 3× hoch, 2× runter, Tab ins nächste Feld, Wert im Dokument 21.

## Nachtrag (nach 02:15): M21 gebaut, Icons repariert
- M21 gebaut (Leitung): Schiene aus dem Gerüst entfernt (16-rahmen.js toleriert das), Reiter Material und Export und fünf doppelte Knöpfe in Einfügen nicht mehr im Band (14-band.js: LW.BAND bleibt vollständig für die Befehlssuche, r.verborgen/t.verborgen), Knopf Claude-Hilfen im Kopf weg, Pfad im Funktionsverzeichnis mit Rückweg, neuer Knopf «Zurück zu «Titel»» in Bibliothek und Funktionsverzeichnis.
- Im Browser geprüft (1440×900): Bibliothek ohne Schiene; Editor mit 7 Reitern (Start, Einfügen, Gestaltung, Verweise, Felder, Prüfen, Ansicht); Einfügen zeigt 13 Knöpfe; «Bibliothek» im Pfad → Bibliothek; «Zurück zu «Leistentest»» → Editor; «Exportieren» → Export, Pfad «Bibliothek › Leistentest › Export», Titel → Editor; Funktionsverzeichnis: Pfad «Bibliothek › Funktionsverzeichnis», Rückweg geht; LW.BAND hat weiter 9 Reiter; 248 Befehle; keine Konsolenfehler.
- UNGEPRÜFT bei M21: ob «Befehle suchen» die entfernten Knöpfe (SmartArt, Bilder, Export-Befehle) im Fenster wirklich listet; schmale Fenster; Präsentation; Modus Vorschau Lernende; gemerkter alter Zustand (Reiter «Material» gemerkt, Bereich «links» gemerkt).
- Icons repariert (acc611477899cddf8): Ursache Regex-Rundung ohne Pfadzerlegung (icons_bauen_alt_defekt.py Z. 29–63); gegen Rohdaten 652 statt 220 betroffene Icons (viele lesbar, aber falsch); alle 39 980 neu gebaut, Beweis gegen Rohdaten 0 Fehler. Leitung selbst nachgemessen: 54 418 Einträge mit Pfaden, 0 unlesbar (alle Pakete). ABER: «lesbar» heisst nicht «richtig»; darum Piktogramme/Emojis gegen Rohdaten: Subagent ac36a704ecd498415. Figuren/Muster/Cliparts: a7d1052ff8f451052 (Vergleich gegen Rohdaten im Auftrag).
- Danach neu hochladen: alle Icon-JSON (22 Dateien), mulberry-*, bioicons-*, openclipart-*, patternmonster, heropatterns, verzeichnis.json.

## Nachtrag 02:16 (gemessen), vor dem zweiten Komprimieren: WAS JETZT ZU TUN IST
Laufende Subagenten (alle mit Playwright, nicht mit dem Browser-Pane):
- aa1103602b4372175 Material-Fenster fertig (Lizenzen raus, Schwebe rechts vom Anker, Befunde); schrieb zuletzt 02:12.
- a24c44968e8844d09 Vorlagen-Dialog; Bestandsaufnahme in aenderungen/runde3-editor.md (02:08).
- a946eb49e5f9465c9 Vorlagen-Exporte; aenderungen/runde3-exporte.md (02:11), 42-export-pptx.js 02:13.
- a757df4d001c479f0 Prüfer Bedienung/Zahlenfelder; um 02:15 noch KEINE Datei in pruefung/vorpruefung: beim nächsten Wächter ohne Datei stoppen und neu vergeben.
- a7d1052ff8f451052 Reparatur bioicons/openclipart/patternmonster gegen Rohdaten (schreibt Vergleichsbilder).
- ac36a704ecd498415 Prüfung mulberry/openmoji/fluent/twemoji gegen Rohdaten (material-bau/roh/pikto-pruefung/bericht.md).
- Wächter: Hintergrund-Bash bztueay5p (7 Minuten). Danach jeweils neuen Wächter starten, solange Subagenten laufen.
Eigener Browser-Tab der Leitung: tab-6 (Claude Browser), 1440×900, URL vor jeder Prüfung kontrollieren.
Reihenfolge danach:
1. Je Bericht: lesen, `sh pruefen.sh`, rsync, SELBST im Browser prüfen (auch Bedeutung jedes Symbols und Worts), SELBST Daten nachmessen (namen_pfadpruefung.py über alle Pakete; Vergleich gegen Rohdaten verlangen).
2. Geänderte Daten neu hochladen (Icons 22 Dateien, mulberry-*, bioicons-*, openclipart-*, patternmonster, heropatterns, verzeichnis.json), dann index.html und lib/, schriften/ (Stufe 1). Artifact fa05d02c-c2fe-4052-86e0-e2398e93e18d, letzte Version 1795826561-20db, vorher list_files.
3. David im Artifact testen lassen (Claude-Hilfen aus der rechten Leiste gehen nur dort).
4. Vorlagen: jede Miniatur selbst ansehen, Exporte der drei Originale.
5. Zwei unabhängige Gegenprüfungen (Opus, nur AUFTRAG.md und Code), Bericht ungekürzt als Datei.
6. AUFTRAG.md je Punkt mit Stand-Wort füllen (M1–M22, V1–V12), AENDERUNGEN.md, Memory-Merkzettel.
Offene Fragen an David: politische Aufkleber in Openclipart drin oder raus; Importe nur in der Bibliothek in Ordnung (Abweichung A5); «Punkte/Nummern» in der rechten Leiste eng; Bildschirmfotos in Basic Skills Studio Umzug/.playwright-mcp/ löschen (nur auf sein Ja); altes Artifact (R1) nur auf sein Ja.

## Nachtrag 02:22 (gemessen): URSACHE der hängenden Subagenten gefunden
- Gemessen: alle vier Subagenten mit Playwright standen 6 bis 12 Minuten in einem Playwright-Aufruf; der ohne Browser lief. Es gab EINEN gemeinsamen Test-Browser (ms-playwright-mcp). Nach dem Schliessen dieses Browsers liefen alle vier innert Sekunden weiter.
- NEUE REGEL: Subagenten nutzen KEINEN Browser mehr (weder Playwright noch Pane). Sie bauen, schreiben Berichte mit «gebaut, ungeprüft» und Prüfanweisung. Im Browser prüft nur die Leitung (tab-6), nacheinander. Nicht mehr abbrechen, bevor die Ursache gemessen ist (letzter Zeitstempel und letzter Werkzeugaufruf in tasks/<id>.output).
- Prüfer a757df4d001c479f0 gestoppt (vor dem Fund). M22-Prüfung (Zahlenfelder/Fokus in allen Fenstern) macht die Leitung selbst: Sonde window.lwProbe (stepUp + input/change, prüft ob Feld Fokus behält). Rechte Leiste Seitenränder: 4 Felder ok.
- Piktogramme/Emojis Zahlenvergleich gegen Rohdaten (Bericht material-bau/roh/pikto-pruefung/bericht.md, nur gelesen): 11 480 Einträge, 0 Abweichungen; Bildvergleich offen.

## Nachtrag 02:28 (gemessen): Abnahme durch die Leitung nach Fertigmeldungen
Fertig gemeldet (alle ohne Browser, «gebaut, ungeprüft»): Material-Fenster aa11… (aenderungen/runde2-kern.md, Nachbesserung 3), Vorlagen-Dialog a24c… (runde3-editor.md), Vorlagen-Exporte a946… (runde3-exporte.md, Abschnitt 4 = Sollwerte für meine Prüfung), Figuren-Reparatur a7d1… (runde2-figuren.md). Läuft noch: ac36a704ecd498415 (Bildvergleich Piktogramme/Emojis, ohne Browser).
IM BROWSER GEPRÜFT (Leitung, tab-6, 1440×900, Bau 10 007 182 Bytes):
- Schwebe an der Werkzeugleiste: alle 11 Arten rechts der Leiste, Titel «<Art>: häufig genutzt», je 10 gefüllte Kacheln, Fuss «Alle <Art> zeigen …», kein Toast. Echtes Überfahren bei Formen und Farben gesehen. Klick auf Stern fügt Form ein (42 × 40 mm).
- Material-Fenster: öffnet per Klick auf Leistenknopf; in allen 12 Reitern kein Lizenz-/Quellenwort; Reiter «Im Web suchen» zeigt 30 Plattformen ohne Lizenzsätze.
- Vorlagen-Fenster: 55 Karten; 3 Original, 12 ähnlich, 12 kontrastierend, 12 «anderes Design», 16 «eigenes Design» (Freie Designs); alle Miniaturen durchgescrollt und gesehen (klein, 342 px), alle gefüllt und unterscheidbar. «FaBe Arbeitsdossier» (Original) angewendet: Toast mit «Rückgängig», Schrift Century Gothic, Ü1 20 pt #5B3A29, Linie 3 pt #976B3F, Einzug 7,62 mm.
- M22 Zahlenfelder (Sonde stepUp + input/change): rechte Leiste Seitenränder 4/4, Formatvorlagen-Fenster 11/11, Schaubild-Fenster 1/1 halten den Fokus.
- Kein Toast «Öffne zuerst ein Dokument …» beim Laden (zweimal geladen).
DATEN SELBST GEMESSEN: 92 828 Einträge, 269 588 Pfade, 0 defekt (6 Treffer in *.index.json sind Namen, kein Pfad); ungültige Hexfarben 0 in 54 974 Einträgen mit s. Vergleichsbögen roh/neu je 40 für bioicons, openclipart, patternmonster selbst angesehen: gleich (Bioicons: Achsenbeschriftung fehlt, weil <text> nicht übernommen wird).
BEFUNDE / OFFEN:
- Icons: Reiter sagt 40 030, Zeile im Fenster «22 426 Einträge in 97 Abschnitten»: Widerspruch, Ursache ungeprüft.
- Präsentations-Karten im Vorlagen-Fenster sind bei einem Dokument abgeblendet («Nur für Präsentationen»); Miniatur dadurch schwer zu sehen. David zeigen.
- UNGEPRÜFT: Exporte (Word/PDF/PowerPoint) der drei Originale; Zeiten beim Aufspringen des Material-Fensters; Rückgängig der Vorlage; Präsentations-Vorlage anwenden; Zahlenfelder in Tabelle, Bild, Form, Diagramm, Übergänge, Animationen, Kopf-/Fusszeile, Beamer, PDF-Werkstatt; Befehlssuche; schmale Fenster.
- material-bau/werkzeug/test-kern.js erwartet noch die entfernten Lizenz-Befehle (angepasste Kopie im Scratchpad test-kern-n3.js).
- Entscheid David: Vertragsfeld «Vorlage je Layout» (Titelfolie 48 pt, Abschnittsfolie 60 pt + Kicker fehlen); politische Aufkleber Openclipart (346252, 345755, 355222, 355518, 355223, 355239, 355398) und fünf Kinderfiguren (348532, 348534–348537); Hinweis: im Reiter «Im Web suchen» steht nichts mehr zu Nutzungsbedingungen.
- Openclipart: 267196 (Firmenlogo) und 314125 (reale Person) entfernt, jetzt 635.
NÄCHSTE SCHRITTE: Exporte prüfen (Blob abfangen statt herunterladen), restliche Zahlenfelder, dann Daten + index.html ins Artifact fa05d02c… hochladen (vorher list_files), dann zwei Gegenprüfungen (ohne Browser).

## Nachtrag 02:29 (gemessen): Exporte, erster Durchgang
Im Browser geprüft (Leistentest mit Paket «FaBe Arbeitsdossier», ein Absatz + Stern; LW.herunterladen abgefangen, mit JSZip gelesen): export.pptx, export.docx, export.pdf liefern je eine Datei, Toast «… ist gespeichert», keine Fehlermeldung. PPTX: 41 Teile, Themenschrift Century Gothic (major/minor), Stern als prst="star5", kein x-lwm. DOCX: Heading1 = Century Gothic, sz 40, Farbe 5B3A29, pBdr bottom sz 24 976B3F, ind left 432 hanging 432, numPr (entspricht Soll in runde3-exporte.md Abschnitt 4).
UNGEPRÜFT: PDF-Inhalt (16 380 Bytes, Schriften komprimiert, nicht lesbar ohne Entpacken; Seitenbild nicht angesehen); Exporte mit vollem Testdokument (Ü1–Ü3, Tabelle, Kästen, Zitat, Fusszeile), Pakete basix-pro und ls101-praesentation; Lage der Linien/Flächen in PowerPoint (laut Bauer nur geschätzt); Öffnen in Word/PowerPoint.
Hinweis zur Sonde: Stub für LW.herunterladen muss ein Promise zurückgeben, sonst melden die Exporte fälschlich «konnte nicht erstellt werden».

## Nachtrag 02:33 (gemessen): Davids Entscheide E1–E3, weitere Zahlenfelder
- David: «1 RAUS 2 OK3 JA» (in AUFTRAG.md als E1–E3). Frage «jetzt ins Artifact hochladen?» ist NICHT beantwortet: nicht hochladen, bevor er Ja sagt oder die Prüfung fertig ist.
- E1 erledigt: 12 Einträge aus material/openclipart-01/-02.json, openclipart.index.json entfernt, material-bau/verzeichnis/figuren.json auf 623 (351 + 272). Gemessen: keine der 12 Nummern mehr in material/ und src/; Index stimmt mit Teilen überein. Im Browser geprüft: Reiter Illustrationen 2841 (vorher 2853); Suche «Mansplaining», «non-binary», «Pronomen» je 0 Treffer. (Suche «TERF» gibt 84 Treffer: Teilwort in anderen Namen, kein entfernter Eintrag.)
- E2 vergeben: Subagent a36f64a51c0cd93c4 (Opus, OHNE Browser) baut Vertragsfeld «Vorlage je Layout»; Bericht als «Nachtrag: Vorlage je Layout» in aenderungen/runde3-editor.md. Danach: pruefen.sh, rsync, selbst im Browser prüfen (Präsentation anlegen, ls101-praesentation anwenden, Titelfolie 48 pt, Abschnittsfolie 60 pt + Zusatzzeile, PPTX-Export lesen).
- M22 weiter im Browser geprüft: Diagramm einfügen (1 Feld), Lage und Grösse (5 Felder), Form bearbeiten (2 Felder) halten den Fokus. Ohne Zahlenfelder: Kopf-/Fusszeile, Form einfügen, PDF und Drucken, Vorführen, Beamer, PDF-Werkstatt, Band. UNGEPRÜFT: Tabelle einfügen und Zeilenabstand (Sonde bekommt keine Schreibmarke in den Text: Befehl meldet «Setze zuerst die Schreibmarke in einen Text»; von Hand mit Tastatur prüfen), Übergänge und Animationen (nur in Präsentationen).
- Schmale Fenster: bei 800 px Breite öffnet das Material-Fenster sauber (Reiter als Symbole); der Editor ist bei 800 px links abgeschnitten (gesehen, nicht weiter untersucht).

## Nachtrag 02:35 (gemessen): Upload freigegeben, aber ANGEHALTEN
- David: «Ja, dann hochladen» (nach Prüfung von «Vorlage je Layout»).
- list_files Artifact fa05d02c… Version 1795826561-20db: 320 Dateien. Vergleich mit neu/: 29 neu (Schriften inkl. Century Gothic, lib/mermaid.min.js), 47 geändert (index.html + 46 Material-Dateien), 0 nur im Artifact. Stapellisten: scratchpad/upload-1.json, upload-2.json (je 36,2 MiB, ohne index.html); VOR dem Hochladen neu erzeugen (pruefen.sh, dann Vergleich), weil sich Daten noch ändern.
- ANGEHALTEN: Subagent ac36a704ecd498415 (Piktogramm-Prüfung) hat um 02:32 material/mulberry-*, openmoji-*, fluent-*, twemoji-* neu geschrieben, ohne Bericht (letzter Bericht 02:15). Nachfrage gesendet. Erst wenn sein Bericht da ist: alle Pakete selbst neu messen (Pfade, Hexfarben, Anzahl je Paket gegen verzeichnis), dann hochladen.
- Läuft: a36f64a51c0cd93c4 («Vorlage je Layout»). Wächter im Hintergrund (9 Minuten).

## Nachtrag 02:40 (gemessen): Daten hochgeladen, Seite noch nicht
- Piktogramm-Prüfung ac36… fertig: echte Defekte gefunden und repariert (nur Feld s: mulberry 53, openmoji 395, fluent 5, twemoji 2 Einträge; Ursachen in pikto_lib.py: vererbter Strich verworfen, fast geschlossene Bögen weggerundet, Fettschrift verloren, Transformationen zu grob gerundet). Bericht material-bau/roh/pikto-pruefung/bericht.md. Leitung selbst gemessen nach Neubau: 54 912 Einträge, 269 457 Pfade, 0 defekt, 0 ungültige Hexfarben, Verzeichnis = Teile (39 Pakete), grösste Datei 2,97 MB. Kontaktbögen openmoji und mulberry (je 60 Paare grösster Abweichung) selbst angesehen: gleich. Fluent/Twemoji-Bögen nicht angesehen.
- OFFEN für David: Mulberry ist auf ganze Einheiten gerundet; bei 2- bis 3-facher Vergrösserung kleine Knicke sichtbar (gross-mulberry-1..4.png). Feiner runden kostet +4,9 MB und sprengt das Budget von 40 MB für diese vier Pakete; ginge nur mit Verzicht (z. B. Emoji-Hauttöne) oder mehr Budget. 28 Mulberry-Textsymbole in Arial statt Originalschrift.
- HOCHGELADEN ins Artifact fa05d02c… (2 Stapel, 80 Dateien, je 40,4 MiB): Version jetzt 1795830035-7e87, 349 Dateien. Enthalten: alle geänderten Material-Dateien, verzeichnis.json, schriften/ (inkl. Century Gothic), lib/mermaid.min.js. NICHT hochgeladen: index.html (dort liegt noch die alte Seite aus Runde 1). Soll-Hashes: scratchpad/upload-soll.json.
- Nächstes: Meldung von a36f64a51c0cd93c4 («Vorlage je Layout») abwarten → pruefen.sh, rsync, im Browser prüfen → index.html hochladen (base_version 1795830035-7e87; falls Material sich nochmals ändert, Vergleich neu) → list_files und Hashes vergleichen → Artifact im Browser öffnen.

## Nachtrag 02:50 (gemessen): E2 abgenommen, ALLES IM ARTIFACT
- E2 «Vorlage je Layout» (Subagent a36f…, Bericht: aenderungen/runde3-editor.md «Nachtrag: Vorlage je Layout»). Im Browser geprüft (lokal): grosse Vorschau zeigt Titelfolie gross und nicht versal sowie «Zusatzzeile»; «Neues Dokument mit dieser Vorlage» legt Präsentation an; Titelfolie Titel = Vorlage titel, 48 pt fett #5B3A29; Layout «Abschnittstitel» auf Folie 2: dunkler Grund, abschnitt-titel 60 pt fett versal #F4EEE7, abschnitt-kicker 25 pt versal gesperrt #C49A6C über dem Titel. PPTX-Export gelesen: sz 4800 b / sz 6000 b cap all F4EEE7 / sz 2500 cap all spc 280 C49A6C, Century Gothic. export_test.js: 72 Prüfungen bestanden.
- BEFUNDE dabei: Platzhalter-Hinweise («Titel eingeben») sind 13 px klein und auf der dunklen Abschnittsfolie kaum lesbar; unter der Folie steht ein Streifen «+4 mm» (Ursache ungeprüft). Rückgängig, Layout zurückwechseln, anderes Paket danach, PDF: ungeprüft.
- OFFEN für David (aus dem Bericht): (a) titel und abschnitt-titel haben ebene 0 → zählen nicht als Überschrift (fehlen in PDF-Lesezeichen/Gliederung); (b) Zusatzzeile und Untertitel 14 pt der Titelfolie sowie Textplatzhalter der Abschnittsfolie fehlen noch gegenüber dem Original (nicht im Auftrag E2); (c) Karten-Miniatur zeigt «Titel und Inhalt».
- ARTIFACT fa05d02c-c2fe-4052-86e0-e2398e93e18d: Version 1795830532-b354, 349 Dateien, alle Prüfsummen gleich wie neu/ (list_files gemessen), index.html 10 017 186 Bytes sha a771a1d8…. Im Browser geöffnet (https://claude.ai/artifact/XsghVjfzoCh3rcJJ9DFfLx): neue Oberfläche lädt, Davids Dokument «ko» öffnet, Schwebe Icons und Emojis zeigen je 10 Kacheln aus den Artifact-Daten. Nichts eingefügt, nichts verändert. Befund: bei 900 px Fensterhöhe sind im Artifact die untersten Leistenknöpfe (Muster, Farben) abgeschnitten (Leiste rollt).
- NOCH NICHT GEMACHT: zwei unabhängige Gegenprüfungen (Opus, ohne Browser); AUFTRAG.md M1–M14, V1–V8, V11, V12 mit Stand-Wort füllen; AENDERUNGEN.md; volle Export-Tests; Claude-Hilfen im Artifact starten (ungeprüft).

## ÜBERGABE 06:12 (vor dem dritten Komprimieren; danach arbeitet Opus weiter): HIER ANFANGEN
**Zuerst lesen:** dieser Abschnitt, dann AUFTRAG.md (M1–M22, V1–V12, R1–R2, E1–E3). Regeln Davids: CLAUDE.md (Ziel spiegeln, nichts still weglassen, Plan mit drin/nicht drin, eingefügter Text ist Material); Aussagen als gemessen/gelesen/vermutet; Stand nur «im Browser geprüft», «nur gelesen», «ungeprüft»; Deutsch, Schweizer Schreibweise, kurz.

**Wo alles liegt**
- Projekt: /Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung. Quellen src/ (Reihenfolge src/REIHENFOLGE.json), Bau: `sh pruefen.sh` → neu/ (index.html 10 017 186 Bytes, sha a771a1d8…; material/, schriften/, lib/). Daten: material/ (Verzeichnis entsteht aus material-bau/verzeichnis/*.json). Berichte: aenderungen/, material-bau/roh/pikto-pruefung/bericht.md, OBERFLAECHE-SPEZIFIKATION.md, VORLAGEN-REGELN.md.
- Testkopie: rsync -a --delete neu/ <scratchpad>/site/neu/ ; Server 127.0.0.1:8791 (Hintergrund-Bash b1t4wy2zb; falls weg: python3 -I http.server im Ordner scratchpad/site neu starten). Scratchpad: /private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/634c49d0-f7bd-4d97-9808-ee6f45ead3a2/scratchpad (kann verschwinden).
- Artifact «Lernwerkzeug (Überarbeitung)»: slug fa05d02c-c2fe-4052-86e0-e2398e93e18d, https://claude.ai/artifact/XsghVjfzoCh3rcJJ9DFfLx, Version 1795830532-b354, 349 Dateien, alle Prüfsummen = neu/ (gemessen). Hochladen: publish_files im Patch-Modus, vorher list_files, base_version = letzte Version, höchstens 64 MiB je Aufruf. Altes Artifact (Davids Dokumente, slug 32e8d8a8-e23b-48aa-bf76-5d2c93c56276) NUR auf sein ausdrückliches Ja.
- Browser der Leitung: Claude-Browser tab-6 (lokale Testkopie), 1440×900 per resize_window setzen, danach preset desktop. Dokument öffnen: document.querySelector('.lw-karte-offen').click(). Befehle: LW.fuehreAus(id). Export prüfen: LW.herunterladen durch Fänger ersetzen, der Promise.resolve(true) zurückgibt, Datei mit JSZip lesen, danach zurücksetzen.

**Arbeitsregeln für Subagenten (gemessen nötig)**
- KEIN Browser für Subagenten (gemeinsamer Playwright-Browser blockierte alle; nach Schliessen liefen sie weiter). Sie bauen und berichten «gebaut, ungeprüft» mit Prüfanweisung; im Browser prüft nur die Leitung.
- Nicht abbrechen, bevor die Ursache gemessen ist (letzter Zeitstempel und letzter Werkzeugaufruf in tasks/<id>.output).
- Jedes Datenpaket nach Fertigmeldung SELBST messen (Pfadleser material-bau/werkzeug/namen_pfadpruefung.py, Hexfarben, Anzahl gegen Verzeichnis) und Vergleichsbilder ansehen. «Lesbar» heisst nicht «richtig»: heute zweimal echte Fehler erst durch Vergleich gegen Rohdaten und Bildvergleich gefunden.
- Keine Lizenz-/Quellenangaben in der sichtbaren Oberfläche. Dateien nur in diesem Projektordner. Kein npx, nichts installieren, python3 -I.
- Es läuft KEIN Subagent und KEIN Wächter mehr.

**Erledigt und geprüft (Kurzfassung; Einzelheiten in den Nachträgen oben)**
- M21 neue Oberfläche, M15/M18 Werkzeugleiste mit 11 Materialknöpfen und Schwebe, M19/M20 rechte Leiste mit Claude-Reiter, M16 Lizenzen raus, Material-Fenster, Vorlagen-Fenster (55 Karten), E1 (Openclipart 623), E2 (Vorlage je Layout), E3. Daten: 54 912 Einträge, 269 457 Pfade, 0 defekt. Exporte Word/PDF/PowerPoint liefern Dateien ohne Fehler.
- M22 Zahlenfelder: 24 Felder in 6 Fenstern halten den Fokus (Seitenränder, Formatvorlagen, Schaubild, Diagramm, Lage und Grösse, Form bearbeiten).

**Offen, in dieser Reihenfolge (Davids letzte Frage: «wielange würde all das dauern?» → geschätzt 1,5 bis 2,5 Stunden; er hat NOCH NICHT gesagt, dass ich starten soll)**
1. Auf Davids Ja: zwei unabhängige Gegenprüfungen (ohne Browser, nur AUFTRAG.md + Code/Daten), Bericht ungekürzt als Datei nach pruefung/.
2. Selbst im Browser: Exporte mit vollem Testdokument (Sollwerte: aenderungen/runde3-exporte.md Abschnitt 4) für basix-pro, fabe-arbeitsdossier, ls101-praesentation; PDF-Inhalt (Schriften, Seitenbild); Zahlenfelder «Tabelle einfügen», «Zeilenabstand» (Sonde bekam keine Schreibmarke), Übergänge, Animationen; Rückgängig einer Vorlage; Befehlssuche; Vorschau Lernende.
3. Befunde beheben: Werkzeugleiste im Artifact bei 900 px Höhe unten abgeschnitten (Muster, Farben); Platzhalter-Hinweise 13 px und auf dunkler Abschnittsfolie kaum lesbar; Streifen «+4 mm» unter der Folie; Icons: Reiter 40 030, Fenster «22 426 Einträge»; Editor bei 800 px Breite links abgeschnitten; Präsentations-Karten bei offenem Dokument abgeblendet; material-bau/werkzeug/test-kern.js erwartet noch Lizenz-Befehle (angepasste Kopie scratchpad/test-kern-n3.js).
4. AUFTRAG.md: M1–M5, M7–M14, M17, M19, M20, V1–V8, V11, V12 mit Stand-Wort und Beleg füllen (10 Punkte haben schon eines); AENDERUNGEN.md ergänzen; neu bauen und hochladen.
5. Claude-Hilfen in der rechten Leiste gehen nur im Artifact: David gebeten, eine zu starten und zu melden (ungeprüft).

**Entscheide, die bei David liegen (noch keine Antwort)**
- Gegenprüfungen jetzt starten?
- titel/abschnitt-titel wieder als Überschrift führen (heute ebene 0, fehlen in Gliederung und PDF-Lesezeichen)?
- Zusatzzeile und Untertitel 14 pt der Titelfolie, Textfeld der Abschnittsfolie auch bauen?
- Mulberry feiner runden (+ rund 5 MB, sprengt 40-MB-Budget der vier Pakete; nur mit Verzicht, z. B. Emoji-Hauttöne)?
- Importe nur in der Bibliothek in Ordnung (Abweichung A5 der Spezifikation)? «Punkte/Nummern» in der rechten Leiste eng. Bildschirmfotos in Basic Skills Studio Umzug/.playwright-mcp/ löschen (nur auf sein Ja). R1 altes Artifact (nur auf sein Ja). Früher offen: Schriften/Karten/Ton/Video aus seiner Liste, Textordner in inhalte.

## Nachtrag Runde 4 (Opus, 28.11.): Prüfung und Korrekturen
- Gegenprüfungen: pruefung/gegenpruefung-1.md, -2.md (Sonnet, ohne Browser). Korrekturen P1–P9 siehe AUFTRAG.md, alle im Browser geprüft (lokale Kopie).
- Im Browser geprüft: Exporte der 3 Originale (Word, PowerPoint, PDF) gegen Sollwerte; Rückgängig/Wiederholen einer Vorlage; Befehlssuche; Vorschau Lernende; Zahlenfelder Tabelle einfügen, Übergang (Sekunden), Animation (Dauer, Verzögerung); Zeilenabstand 1,5 und zurück.
- Offen bei David: Knopf «Claude» oben (M20, beim Umbau M21 entfernt); Titelfolie Zusatzzeile/Untertitel; Überschriften-Ebene titel/abschnitt-titel; Mulberry feiner runden; ein fehlendes Bild t1-f07-1.png; Textordner aus inhalte; .playwright-mcp löschen; R1.

- Entscheid David 28.11.: Claude-Knopf oben bleibt weg («Nein, Reiter reicht»), AUFTRAG.md E4.

## Runde 5 (28.11., Opus): Davids Antworten und Befunde Lernpfad
- David: 2 Titelfolie bauen (Subagent läuft), 3 fehlendes Bild rein (Subagent läuft), 4 Textordner nein; Idee Karteikarten «eher nicht», 5 löschen: erledigt, in ~/.Trash/lernwerkzeug-aufraeumen-0636 (5 Bildschirmfotos vom 28.11. aus .playwright-mcp, 145 Doppel aus neu/; Logs/yml und Dateien vom 25.11. in .playwright-mcp nicht angefasst).
- Lernpfad LS 1.05 (Desktop/BFS/B Unterricht SJ 2026-27/vG MmB 1A/vG LS 1.05/lernpfad/lernpfad-ls105-dossier.html, 5,2 MB, 115 Seiten, 176 img, 271 svg, 456 Felder) im Browser GEMESSEN: «bearbeitbar» (LW.lernpfad.uebernimm) bricht ab: «Seite 2 («karte»): Fussleiste fehlt (div.faden2) …»; «im Original» (35-htmldossier.js) lädt, aber nur «Text ändern» (designMode), keine Gestaltung.
- Vaults: 31-vault-suche.js kann EINEN Ordner (Standard ~/Desktop/BFS/BFS), nur lesen, «Als Zitat einfügen», nur in installierter Mac-App (desktop.fs), nie in echter App geprüft. Vaults gefunden: ~/Desktop/BFS/BFS, ~/Desktop/BFS/Didaktik, ~/Desktop/BFS/BKU1 (hat Ordner Aufgaben); «Vault Aufgaben» unklar → David fragen.
- Plan für «alles bearbeiten wie InDesign» David vorgelegt, wartet auf OK.
- Antworten David: Vault «Aufgaben» = ~/Desktop/BFS/BKU1. Ausgabe des bearbeiteten Lernpfad-Dossiers: PDF (nur PDF gewählt, nicht HTML für Lernende, nicht InDesign).
- Runde 5 erledigt (im Browser geprüft, lokale Kopie): Titelfolie ls101 mit Kicker 10 pt gesperrt / Titel 48 pt / Untertitel 14 pt (PPTX sz 1000 spc 280 cap all / 4800 b / 1400); Bild lernweg-206-t1-f07-1 (Fotos 159, Suche «Gehirn Blitze» findet es). Hochgeladen: Artifact-Version 1795844599-6a6b, 351 Dateien.
- iCloud-Schreibtisch erzeugt Kopien «… 2.jpg» beim Überschreiben (262 in material/eigene, 11 in neu/): byte-gleich geprüft, nach ~/.Trash/lernwerkzeug-aufraeumen-0636/ verschoben. Vor jedem Hochladen: find neu -name "* [0-9].*" löschen, nie hochladen.
- David 28.11.: «Ja, so umsetzen» (Plan Lernpfad frei gestalten + 3 Vaults). Welle 1 gestartet (Sonnet, ohne Browser): Inventar Dossier → pruefung/lernpfad/inventar.md; Editor-Fähigkeiten → pruefung/lernpfad/editor-faehigkeiten.md; Vaults (31-vault-suche.js, 17-panel.js, neue 31-vaults.css) → aenderungen/runde6-vaults.md. Welle 2 danach: Übernahme «frei», fehlende Werkzeuge, PDF mit Feldern; dann Seitenvergleich im Browser (Leitung).
- Runde 6 Stand (Leitung): Welle 1 fertig (pruefung/lernpfad/inventar.md, editor-faehigkeiten.md, pdf-export.md). Vertrag: pruefung/lernpfad/VERTRAG.md (Datei-Besitz!). Welle 2 läuft: Objekt-Grundfunktionen (13-objekte.js …), Rahmen-Gestaltung (10-editor.js zeichneRahmen, 13c-rahmenstil.*), Übernahme frei (49-lp-frei.js, 48-import-html.js), PDF (40-export-pdf.js, 09-feld.js); Vaults läuft noch. REIHENFOLGE.json trägt die Leitung ein.
- Querrollen 800 px: im Browser neu gemessen scrollWidth 800 (A4 und Präsentation mit Abschnittsfolie) → nicht mehr reproduzierbar; keine Änderung.
- Nebensitzung «nicht-eingebaut» (Sonnet + Haiku, nur lesen) auf Davids Wunsch: Bericht kommt nach pruefung/nicht-eingebaut.md.
- Nebensitzung fertig: pruefung/nicht-eingebaut.md (22 nicht, 14 teilweise, 18 eingebaut; Stichprobe .bsdoc bestätigt). David: «zuerst schliesst du deine dinge ab, danach prüfen wir, wie wir das alle aus dem nebengespräch einbauen sollen» → erst Runde 6 fertig machen, dann gemeinsam planen.
- Runde 6 im Browser (Leitung, lokale Kopie): Übernahme «Frei gestalten» LS 1.05: 115 Seiten, ~11 270 Rahmen, 456 Felder, 467 Bilder, Gliederung mit Seitentiteln, 115 gesperrte Seitenhintergründe; Verschieben 95 ms, Rückgängig 82 ms; PDF ganzes Dossier 6 s / 6,9 MB, 64 Checkboxen + 291 Felder (erwartet 360, PDF-Subagent klärt). Von der Leitung behoben: 49-lp-frei.js (srcdoc vor appendChild; neuerRahmen), 10-editor.js (kein Schreib-Hinweis auf benannten freien Rahmen; freie Rahmen lösen keinen «zu voll»-Streifen aus), 13-objekte.js (Rechtsklick «Rahmen gestalten», Schutz LW.befehle), 17-panel.js (panelTeil Rahmenstil). Offen: PDF gedrehter Registertext, Doppelkreise Radio, Radius 4 Werte, gepunktete Kontur blass (PDF-Subagent läuft).
- Offene Entscheide David: Feldwerte ins PDF (heute nein, 97-schutz.js sagt Lernenden «leer»); Opener-Titel als Gliederungsebene 2?

## ÜBERGABE vor dem vierten Komprimieren (Runde 6, 28.11.): HIER ANFANGEN
**Lage:** Runde 6 (Lernpfad frei gestalten + 3 Vaults) ist gebaut und grösstenteils im Browser geprüft, NOCH NICHT hochgeladen. Artifact steht auf Version 1795844599-6a6b (Runde 5). neu/ ist auf dem neuesten Stand gebaut (sh pruefen.sh), Testkopie unter scratchpad/site/neu, Dossier-Kopie scratchpad/site/ls105.html, Server 127.0.0.1:8791 (Bash b1t4wy2zb), Empfänger für Testdateien 127.0.0.1:8792 (Bash bu8lxh7tw, schreibt nach scratchpad/ablage/; PDF-Seite → PNG mit sips).
**Verträge/Berichte:** pruefung/lernpfad/VERTRAG.md (Datei-Besitz), inventar.md, editor-faehigkeiten.md, pdf-export.md; aenderungen/runde6-{vaults,objekte,rahmenstil,lpfrei,pdf,querrollen}.md.
**Im Browser geprüft (lokal):** Übernahme «Frei gestalten» LS 1.05 (115 Seiten, ~11 270 Rahmen, 456 Felder, 467 Bilder, Gliederung, Deckblatt/Wegweiser/Auftrag/Lerncheck optisch nah am Original), Verschieben 95 ms, Rückgängig 82 ms; PDF ganzes Dossier 6 s, 6,9 MB, Felder ausfüllbar, Radiogruppen, Schrittkreise/Nummern/Tabellenfelder richtig; Rahmenstil (Füllung, gestrichelt, Radius, Deckkraft) Editor+PDF; Dialog «Rahmen gestalten» Zahlenfelder behalten Fokus, Abbrechen stellt zurück (einmal blieb Vorschau sichtbar, zweiter Test ok).
**Noch offen (gemessen):**
1. PDF: Daumenregister-Reiter (Textrahmen drehung -90, stil vertikal mitte) ohne Text im PDF; Konsole meldet NICHT «gedrehter Textrahmen ohne gemessene Wörter» → Wörter werden gemessen, aber nicht sichtbar gezeichnet (Inhaltsstrom hat keine gedrehte Matrix). PDF-Subagent (40-export-pdf.js) fand Ursache nicht → selbst in 40-export-pdf.js zeichneSeite den Weg für drehung prüfen.
2. Übernahme: «UNSER BEISPIEL …» und «HEP-SATZ …» (S. 17): Feldkasten-Oberkante schneidet Legende im PDF (Felder liegen im PDF immer oben). Kürzung in 49-lp-frei.js greift nicht.
3. Radiogruppen: Original 41, Modell 36 (5 Gruppen fallen bei der Übernahme zusammen), PDF = Modell (64 + 255 + 36 = 355).
4. Objekte (Gruppen/Sperren/Kopieren/Gummiband/Drehgriff) nur per Logiktest (83/83) und Esc-Auswahl geprüft; Klick auf Gruppenmitglied wählt nicht die Gruppe, wenn per Esc aus dem Text.
5. Vaults: Reiter gebaut (Test 70/70, echte Vaults nur gelesen), im Browser ohne Dateizugriff noch nicht angesehen; in der Mac-App prüft David.
6. Testbrowser: localStorage lief nach vielen Übernahmen voll (geleert). Im Artifact (Konto-Ablage) sammeln wiederholte Übernahmen ebenfalls Kopien an → David informieren.
**Danach:** Befunde 1–3 beheben, neu bauen, list_files, nur geänderte Dateien hochladen (vorher «* [0-9].*»-Doppel in neu/ löschen), AUFTRAG.md E9 nachführen, AENDERUNGEN.md Runde 6. Dann mit David den Bericht pruefung/nicht-eingebaut.md durchgehen (Davids Reihenfolge).
**Offene Entscheide David:** Feldwerte ins PDF (heute nein); Opener-Titel als Gliederungsebene 2.

## ÜBERGABE vor dem fünften Komprimieren (28.11., nach Runde 6b): HIER ANFANGEN

**Live:** Artifact fa05d02c-c2fe-4052-86e0-e2398e93e18d, Version **1795848044-aaca** (Runde 6 + Fixes Register/Feldkästen + E11/E12). Alles in AENDERUNGEN.md «Runde 6» und «Runde 6b».
**Entscheide:** E10 Feldwerte leer, E11 Opener Ebene 1 / Seitentitel Ebene 2 (gebaut), E12 titel/abschnitt-titel Ebene 1 (gebaut), E13 Mulberry bleibt, E14 = 16 Punkte aus pruefung/nicht-eingebaut.md: Nr. 1+4, 2, 25, 13 (Vaults), 3, 9, 27, 16 (Dateien/PDF/Zwischenablage), 6, 7, 8, 32 Arbeitsphasen+Lektionsuhr (Vorführen), 5, 12, 11, 15 (Lernweg/Zeit, Abschnitte/Kolumnentitel/Farbmarken, Schreibweisen, QR).
**NÄCHSTER SCHRITT (David hat OK gegeben):** KEIN echter Bau. Zuerst klickbarer INTERFACE-ENTWURF der 16 Punkte in einer KOPIE des Lernwerkzeugs: Oberfläche an der Stelle, wo sie hin soll (Reiter, Menüband, Dialoge, Leisten), mit Probedaten, ohne echte Funktion, neue Stellen mit kleinem Punkt markiert. Dazu kurze Liste «Punkt → Ort im Interface».
- Ort: NICHT in Davids Ordnern (er will keine zusätzlichen Dateien auf dem Computer). Bauen im Scratchpad, veröffentlichen als EIGENES privates Artifact (neues Artifact, nicht das Lernwerkzeug überschreiben). Dateien des Lernwerkzeugs möglichst per copy_file aus dem bestehenden Artifact übernehmen statt 134 MB hochzuladen; Entwurf = eigene index.html (Kopie von neu/index.html + Zusatz-Skript/CSS für die Attrappen).
- Danach David zeigen, er entscheidet, dann erst Bau nach Plan (5 Pakete A Vaults, B Dateien/PDF, C Vorführen, D Schreiben, E Gliederung).
**Noch offen/ungeprüft:** Vaults nur in Mac-App; Gruppieren/Sperren nur Logiktest; Wegweiser-Titel doppelt in Gliederung (David: so lassen); «S»-Hochstellung bei «Ergebnis Sicherung» Seite 2 nicht untersucht; Übernahmen häufen Kopien im Speicher.
**Testumgebung:** Server 127.0.0.1:8791 (bash b1t4wy2zb), Empfänger 8792 (bu8lxh7tw), Browser-Tab tab-6 = neu/index.html, tab-13 = ls105.html.

## Nachtrag 28.11. (nach dem fünften Komprimieren)
- Interface-Entwurf E14 als EIGENES privates Artifact: a4befae8-b9d5-4f3e-a647-d05eb6fa3f3e (https://claude.ai/artifact/MLvfriuVsZLuhB7KJi3VBB), Version 1795849284-36fd. Nur index.html + lib/ hochgeladen, kein Material. Bausteine im Scratchpad (entwurf/: gemeinsam.js, beispieldaten.js, attrappen-abd.js, attrappen-ce.js, liste.js, bauen.py). Lokal im Browser geprüft (alle 16 Punkte, keine Konsolenfehler); im Artifact selbst ungeprüft.
- Langsamkeit Lernpfad gemessen: je Änderung ~150 ms sofort + 0,8–2 s Nacharbeiten (rund 30 Hörer auf doc-geaendert rechnen das ganze Dossier: 03-glas planePflege, 17-panel, 14-band, 97-schutz zeichneFelder, 10-editor pruefeUeberlauf/schmueckeAlle, 38-barrierefrei, 33-zaehlen). Speichern im Artifact schreibt vermutlich das ganze Dossier (3,7 MB, ~25 Teile). Behebung wartet auf Davids Ja.

## ÜBERGABE vor dem sechsten Komprimieren (28.11.): HIER ANFANGEN
**Davids Auftrag (Wortlaut):** «zuerst komprimieren, danach machen wir weiter und wir müssen das beheben und danach noch das ganze interface anschauen».
1. **Beheben = Bremse beim Bearbeiten (Ja von David).** Gemessene Ursache siehe Nachtrag oben. Vorschlag, den David gesehen hat:
   (1) Nacharbeiten nach doc-geaendert nur für die geänderten Seiten (10-editor pruefeUeberlauf/schmueckeAlle, 97-schutz zeichneFelder, 38-barrierefrei, 33-zaehlen, 17-panel, 14-band, 13-objekte);
   (2) 03-glas.js: MutationObserver planePflege (Zeile ~365, body subtree) nicht auf #lw-seiten reagieren lassen;
   (3) Seiten ausserhalb des Bildschirms mit content-visibility:auto;
   (4) Speichern: nur geänderte Seiten schreiben (04-ablage.js, Teile 150 KB; heute ganzes Dossier 3,7 MB je Speichern, Artifact = Konto-DB, vermutet);
   (5) alte Dossier-Kopien im Speicher aufräumen (lokal 31,8 MB, 1141 Schlüssel).
   Messmethode: Tab mit Server 127.0.0.1:8793 (Bash b2fn9gsop, sendet Document-Policy js-profiling) → new Profiler({sampleInterval:1}); dort ist LS 1.05 schon übernommen. Vorher/Nachher messen: LW.aendern auf seiten[3] Rahmen x+=0.1, PerformanceObserver longtask 3 s. Vorher (tab-6, 8791): 150 ms sofort + Long Tasks 70–180 ms, zusammen 0,8–2 s.
   Danach: sh pruefen.sh, Testkopie rsync, im Browser prüfen, «* [0-9].*» löschen, list_files + publish_files (patch) aufs Lernwerkzeug-Artifact fa05d02c… (Basis 1795848044-aaca).
2. **Danach «das ganze Interface anschauen»:** UNKLAR, ob das ganze Lernwerkzeug oder der Entwurf (Artifact a4befae8…, MLvfriuVsZLuhB7KJi3VBB). Vor Beginn Ziel spiegeln und fragen.
**Subagenten:** David will Haiku/Sonnet orchestriert (ohne Browser); Leitung prüft im Browser. Keine Zusatzdateien in Davids Ordnern (Scratchpad nutzen).

## Bremse beim Bearbeiten behoben (28.11., hochgeladen als 1795851925-2e58)
- Gemessen, LS 1.05, 115 Seiten (lokal, Browser):
  - Verschieben: vorher 133–157 ms, jetzt 42–55 ms.
  - Tippen: vorher Blockaden von 85–93 ms, jetzt 51–63 ms.
  - Speichern: 2 von 29 Teilen statt aller.
  - Speichern und Laden ergeben dasselbe Dossier (gleicher Fingerabdruck).
- Gebaut:
  - (1) Nacharbeit nur für die geänderten Seiten: 10-editor, 97-schutz, 33-zaehlen, 38-barrierefrei, 96-kommentare, 17-panel, 14-band, 13-objekte, 58-werkzeugleiste.
  - (2) 03-glas: Beobachter ignoriert #lw-seiten; Gleit-Markierung gebündelt.
  - (3) neu 10c-ferne-seiten.js: content-visibility für ferne Seiten (in REIHENFOLGE.json).
  - (4) 04-ablage: Teile an Seitengrenzen, unveränderte Teile werden nicht neu geschrieben (Kopffeld tg); 03-ablage-datei liest tg.
  - Dazu von mir:
    - 10-editor setzeLeer schreibt nur bei Änderung.
    - 11-seiten aria-label nur bei Änderung.
    - 32-seitenleiste: :has()-Regeln durch ~ ersetzt; das war die grösste Einzelbremse (10 → 2,7 ms je kleiner DOM-Änderung).
- Im Browser geprüft: Überlauf-Anzeige, Wortzähler, Rückgängig, Druck (beforeprint), Klick und Werkzeugleiste, Speichern und Laden.
- Nicht geprüft: im Artifact selbst (Konto-DB); Export-Ansicht; Schutz-Felder; Kommentar-Duplikat; Werkzeugleiste im Modus «Abstand».
- Risiko: Alter Code (anderes offenes Fenster mit Vorfassung) kann neu gespeicherte Dossiers mit tg nicht laden («unvollständig»), ohne Datenverlust.
- Offen: einmaliger Block von ca. 540 ms beim ersten Tippen nach dem Öffnen (Überlauf aller Seiten einmal gemessen). Punkt (5) alte Kopien löschen: wartet auf Davids Ja.

## ÜBERGABE vor dem siebten Komprimieren (28.11.): HIER ANFANGEN
**Davids Wortlaut:** «zuerst komprimieren wir das gespräch, danach machen wir den plan, was du tun wirst … obwohl du hier nicht mal fertig warst, unsaubere arbeit wie immer ablieferst und schon das nächste machen willst. ich sage dir immer was du zu tun hast».
**Davids Kritik:** Ich habe die Bremsen-Arbeit als fertig gemeldet, obwohl Prüfungen fehlten, und dann schon das Nächste angeboten.
**Nach dem Komprimieren:** KEINE neue Aufgabe anfangen. Zuerst mit David den Plan machen. Er sagt, was zu tun ist.

**Unfertig bei der Bremse (hochgeladen als 1795851925-2e58):**
1. Nicht im Artifact selbst geprüft, also nicht das Speichern über die Konto-DB mit dem neuen Teile-Format (tg).
2. Nicht geprüft:
   - Export-Ansicht und Export-Fenster
   - Ausfüllfelder bei geschütztem Dossier
   - Kommentar beim Seite-Duplizieren
   - Werkzeugleiste im Modus «Abstand»
   - Panel «Eigenschaften» bei zugeklapptem rechtem Bereich
   - Sprung zu einer fernen Seite und Suchtreffer
   - Lineal
   - PDF-Export (sichtbar)
3. Einmaliger Block von ca. 540 ms beim ersten Tippen nach dem Öffnen (pruefeUeberlauf über alle 115 Seiten): nicht behoben.
4. Tippen blockiert weiter 51–63 ms je Eingabe. Gemessen sind davon etwa 10 ms Layout je kleiner DOM-Änderung ausserhalb der Seiten, der Rest ist nicht aufgeschlüsselt. Weitere :has()-Regeln (u. a. 99c-material body:has, 95-notizen, 10-rahmen) sind nicht untersucht.
5. Ein Code-Review der Subagenten-Änderungen (10 Dateien) habe ich nicht gemacht. Nur Funktionsproben im Browser.
6. Die Testkopie (127.0.0.1:8791/8793) enthält Testtext («Probe Wort …») im LS 1.05. Das ist nur die Testumgebung.

**Erledigt (gemessen):**
- Punkt 5 Aufräumen: Testumgebung 8791 von 1141 auf 400 Schlüssel. Artifact-DB nur gelesen: 7 Einträge, 193 KB, keine Kopien, nichts gelöscht.

**Weiter offen von früher:**
- «Ganzes Interface anschauen»: unklar, ob Lernwerkzeug oder Entwurf (Artifact a4befae8…).
- R1 wartet auf Davids Ja.
- E14 echter Bau nach Durchsicht des Entwurfs.
- Vaults nur Mac-App.
- Claude-Hilfen im Artifact ungeprüft.
- «S» hochgestellt auf Seite 2.

## Nachtrag 28.11. ca. 09:30 (gemessen): Plan «Bremse fertig prüfen» läuft, David hat OK gegeben
- Plan: Welle 1 (7 Subagenten lesen/prüfen) → ich prüfe nach und messe → Fehlerliste an David → Welle 2 Reparaturen nur nach Freigabe → echtes Artifact → Probetext weg, Abschluss.
- Getestet: Subagenten können im eingebauten Browser in EIGENEM Tab arbeiten (tabId immer angeben, nie tabs_select). Neuer Tab wird «aktiv».
- Eigene Testserver je Subagent: 8801 (G Klickfolgen), 8802 (A Speichern), 8803 (F Exporte); Hintergrund-Bash bw0uurkzq, Skript scratchpad/server-88xx.py. Test-Dossier per scratchpad/site/einspielen.html aus lw-dump.json (397 Schlüssel, 115 Seiten, 162 Medien geprüft auf 8803).
- Mein Tab: tab-6 auf 8791 (397 lw1-Schlüssel; vor dem Komprimieren 400 notiert, Ursache unklar).
- Berichte kommen nach scratchpad/welle1/{A,B,C,D,E,F,G}-bericht.md. Messungen erst, wenn keine Subagenten mehr laufen.

## Nachtrag 28.11. ca. 10:00 (gemessen): Welle 1 fertig ausser H, eigene Prüfungen
- Berichte: scratchpad/welle1/ (A, C, D, E, G als Datei; B und F nur als Antwort im Gespräch).
- Speichern (A, von mir nachgemessen): kein Datenverlust; B1 Datenmüll nach abgebrochenem Speichern (28–58 Schlüssel, bleibt auch nach Löschen); B2 neues Format nicht rückwärts lesbar; B3 tg immer schreiben (Absicherung).
- Exporte (F, von mir nachgezählt mit PDFKit): PDF 115/115, Formular 115/115, Broschüre 58, PPTX 115 Folien, keine leeren Seiten.
- Funktionen (G, Fall 4 von mir nachgeprüft): Schutzfelder, Kommentar beim Duplizieren, Panel nach Aufklappen, Sprung, Suche, Lineal ok. Fall 3 Modus «Lücke» offen.
- :has()-Regeln: gemessen 0,15 ms zusammen → kein Handlungsbedarf.
- 540 ms: Ursache schmuckSig=null nach zeichne (10-editor.js:249), Patch D-vorschlag.diff (Teil A 3 Zeilen).
- Tippen (gemessen tab-22, 8793): 1 Buchstabe = 4 lange Aufgaben à ~70 ms; Enter = 6 (~550 ms). Gleiter stelle() 12× je ~29 ms pro Buchstabe; jede DOM-Einfügung irgendwo kostet ~10 ms Stil+Layout (Ursache offen, contain auf #lw-seiten hilft nicht); Panel zeichnet je Taste neu (~14 ms); G.pflege 4–10 ms; Autospeichern 44 ms einmal.
- Andere Sitzung «Bestandsaufnahme»: will nur 16-rahmen.js ändern (Datenverlust beim Dokumentwechsel), wartet auf David; Testserver 8820; Sicherung sicherung-20261128-0938 (3,1 GB) im Projektordner.
- Offen: H (opt.seiten aller LW.aendern-Aufrufe), Fall 3, Fehlerliste an David.

## ÜBERGABE vor dem achten Komprimieren (28.11., ca. 11:00): HIER ANFANGEN
- Bremse fertig geprüft. Fehlerliste: `aenderungen/bremse-fehlerliste.md` (F1–F8). David hat entschieden: «Alle kleinen zuerst» = F1, F4, F5, F6, F7.
- F1 erledigt (von mir, 2 Zeilen in src/js/10-editor.js nach `if (!LW.seite(...))` in E.zeichne: `schmuckSig = gezeigt === doc ? schmuckStand(doc) : null;`). Noch NICHT gebaut, NICHT im Browser geprüft.
- Laufen (Sonnet, nur je eine Datei): F4–F6 in src/js/04-ablage.js (Müll nach abgebrochenem Speichern aufräumen, tg immer schreiben, Kommentar «rückwärtskompatibel» korrigieren); F7 in src/js/11-seiten.js (Vorschaubilder bei geändertem Index alle neu).
- Sicherung vor diesen Reparaturen: scratchpad/src-vor-klein.
- Danach: Diffs selbst lesen → `sh pruefen.sh` → rsync neu/ nach scratchpad/site/neu/ → im Browser prüfen: (1) erstes Tippen nach Öffnen ohne ~540-ms-Block (longtask-Observer, tab auf 8793, Dokument d_mx0219kf1bymn), (2) Speichern mit simuliertem Fehler hinterlässt keinen Müll (werkzeuge/pruefe-speichern.js, PR.f4 auf 8802), (3) Vorschau Seite 1 nach Überschrift-Änderung auf Seite 3 aktuell. Dann David melden. Mittlere Punkte F2, F3, F8 erst nach Davids Freigabe.
- Zusammenarbeit: GitHub privat davidbasic91-coder/lernwerkzeug (SSH-Schlüssel ~/.ssh/id_ed25519_github), davidbasic1991 ist Collaborator, arbeitet über claude.ai/code mit Pull Requests (MITARBEITEN.md). Nicht hochgeladen: Änderungen der Sitzung «Bestandsaufnahme» (16-rahmen.js, NOTIZ-Hybrid-Editor.md) — erst auf Davids Wort. Alter Token stand im Chat: David soll ihn auf GitHub löschen.
- Testserver laufen: 8791, 8793 (Profil), 8792 (Empfang), 8801–8803 (Hintergrund-Bash bw0uurkzq). Mein Test-Tab: tab-22.

## Mitarbeiter (claude.ai/code), 28.11.: F8 auf Zweig `f8-zeitscheiben`
- F8 Teil B von Hand in `src/js/10-editor.js` und `src/css/40-seite.css` eingebaut (Teil A war mit F1 schon da). `sh pruefen.sh` läuft durch.
- In headless Chromium mit Playwright gegen main verglichen (80 und 115 Seiten, mit fernen Seiten): Hinweise und Streifen gleich. Die Blockade sinkt von 63–198 ms am Stück auf höchstens 24 ms je Scheibe; bis alle Seiten gemessen sind 2,8–3,1 s. Nicht geprüft im echten Fenster, im Artifact und in der Mac-App. Einzelheiten in `aenderungen/bremse-fehlerliste.md` (Zeile F8).
- Aufgabe 1 (Prüfung 16-rahmen.js) liegt auf Zweig `pruefung-16-rahmen`, PR davidbasic91-coder/lernwerkzeug#2.

## Leitung, 28.11. Mittag: zusammengeführt und hochgeladen (GitHub)
- Commit 343e7b8: F2 behoben (17-panel.js), Feldwerte ins PDF (E10 neu), Claude-Knopf oben (E4 neu, 16-rahmen.js), Mulberry 1 Nachkommastelle (E13 neu, 10 Teile, 27,3 MB), Feldhinweis nicht mehr unter der Werkzeugleiste (88-schutz.css). Alle in der Testkopie im Browser geprüft.
- Die alten Befunde (Werkzeugleiste 900 px, Editor 800 px, Platzhalter, «+4 mm», Präsentations-Karten, PDF-Register/Radio, Meldung «Öffne zuerst») sind behoben (im Browser geprüft). Gepunktete Kontur im PDF: in LS 1.05 nicht vorhanden, ungeprüft.
- PR #2 (Prüfung 16-rahmen.js) und PR #3 (F8) zusammengeführt.
- M2–M4 behoben (16-rahmen.js), im Browser geprüft: M2 beim gescheiterten Wechsel nur eine Meldung (vorher B4 + «bleibt offen»); M3 nach gelungenem Speichern («Erneut versuchen», «Meinen Stand behalten») Meldung «Gespeichert. Du kannst jetzt weiter.» mit dem Knopf des Wechsels («Öffnen»/«Anlegen»); M4 Ausnahme nur bei «Anderen Stand laden» (LW.oeffne(id, { andererStand: true })), Änderungen während des Ladens desselben Dokuments bleiben im Werkzeug und in der Ablage. «Meinen Stand behalten» und «Anderen Stand laden» selbst nicht vorgeführt (Konflikt nicht nachgestellt). M5–M8 offen.
- M1 behoben: vor «Öffnen» und «Neu» wird ein geändertes HTML-Dossier gespeichert (35-htmldossier.js D.sichern, 16-rahmen.js allesGespeichert). Im Browser geprüft: Speichern gelingt → Dossier mit Änderung gespeichert, dann Wechsel; Speichern scheitert → Dossier bleibt offen mit Text, kein neues Dokument, eine Meldung; Öffnen eines anderen Dokuments ebenso; Wechsel ohne Dossier unverändert.
- Offen: ausgefüllte Auswahlknöpfe (Radio) werden im Werkzeug wie Textfelder geschrieben und kommen nicht ins PDF. Nichts davon ist im Artifact (Live weiter 1795851925-2e58).

## Mitarbeiter, 28.11.: Spur Erhalt (Zweig `ma-erhalt`), Bauplan X-06a mit goldenen Dokumenten und NK-04
Stand: **im Browser geprüft (Chromium ohne Fenster)**. Die Leitung nimmt auf dem Mac ab.

**Für die Leitung (K-01):** `06-modell.js` ist **nicht** geändert. `06d-migrationen.js` hängt sich an `LW.migriere` an (Umhüllung, lädt direkt nach 06-modell.js). K-01 hebt nur `LW.MODELL_V` auf 3 und trägt seine Umstellung ein: `LW.migriereSchritt(3, function (doc) { … })`. Wollt ihr den Aufruf lieber als eine Zeile in `LW.migriere`, sagt es: dann ändere ich das.

- **Goldene Dokumente** `werkzeuge/gold/` (2e216a8, Sonnet-Subagent, von mir nachgeprüft: `sha256sum -c` OK, Selbsttest Node und Browser selbst laufen lassen: bestanden):
  - `gold-60-seiten`: 60 Seiten, Seiten 5/40/58 zu voll
  - `gold-alles`: 16 Seitenvorlagen und alle Blocktypen, Kommentare, Schutz, Serie
  - `gold-praesentation`: 7 Layouts, Gruppe, Animationen, Übergänge, Master
  - `gold-lernpfad-probe`: **Ersatz** für LS 1.05

  Dazu: Kennzahlen (Node = Browser), Invarianten I1–I10 (`invarianten.js`), Seitenbild-Vergleich NK-04 (`seitenbilder.js`), Anleitung in `LIESMICH.md`. «Probe Folien» und LS 1.05 fehlen (Platzhalter).
- **X-06a** (082b940): `LW.MIGRATIONEN`/`LW.migriereSchritt`, Spurenfeld `doc.migration`. Sicherung: `A.laden` merkt den Rohtext, `A.speichern` schreibt vorher die Fassung «Vor Umstellung auf Modell N» (`sicherung: true, v`). Löschen nur nach zweiter Rückfrage. `einheiten` teilt auch `doc.stories`. Befehl «Umstellung der Dokumente prüfen» (`ablage.migration-pruefen`), dazu `LW.migrationInvarianten`.
  - Geprüft (gemessen), Modell 3 nur in der Testseite simuliert (Testumstellung):
    - Trockenlauf über 4 goldene Dokumente: 4/4 in Ordnung, 0 Schreibvorgänge (Modell 2 und 3).
    - Erstes Speichern: genau eine Sicherung (v 2). Zweites Speichern und nach dem Neuladen: keine zweite.
    - Auf der Platte bleibt v 2 bis zum Speichern.
    - Sicherung wiederherstellen: alter Inhalt, migriert.
    - Programm mit Modell 2 öffnet v 3 nur lesend.
    - Löschen ohne Bestätigung abgelehnt; im Fassungsfenster zwei Rückfragen, Abbrechen lässt die Sicherung stehen.
    - Stücke = JSON des Dokuments, auch mit `stories`.
  - **Nicht drin / offen:** Messung «Tippen schreibt ≤ 2 Teile» ist am 60-Seiten-Dokument nicht aussagekräftig (175 KB = 1 Teil; gemessen 1 geschrieben). Grenze der Konto-Datenbank nicht gemessen (NX-04, später). Rückweg X-06e später. I6 (Zeichnung) nur im Browser-Werkzeug `werkzeuge/gold`, nicht im Trockenlauf. Nicht im echten Artifact (Konto-Datenbank) geprüft.

**Befunde des Subagenten (nicht geändert):** `ausStudio` mit `seiten: []` legt eine leere Textseite an (59-lernpfad.js); Ids der Lernpfad-Vorlagen nicht reproduzierbar (Math.random); Projektdatei öffnen vergibt neue Dokument- und Medien-Ids; volles Inhaltsverzeichnis über 58 Überschriften macht Seite 2 zu voll.

## Mitarbeiter, 28.11.: Spur Lernpfad (Zweig `ma-lernpfad`), Bauplan M-04, M-06, M-07, NM-01
Stand: **im Browser geprüft (Chromium ohne Fenster, Playwright, 1440×900)**. Die Leitung nimmt im Browser auf dem Mac ab.
Geprüft an **selbst angelegten Lernpfad-Dossiers** (`LW.lernpfad.ausStudio`, ohne Design-CSS). LS 1.05 liegt nicht im Repository: das Aussehen der Seiten ist darum nicht beurteilt.
Prüfabläufe (Playwright) im Scratchpad der Sitzung; das Vorlagen-Prüfskript liegt im Repository: `node werkzeuge/lp-vorlagen-pruefen.js [URL]`.

- **M-04 Textmarker** (2c90511). Vorher gemessen: `<mark>` nur im DOM, kein Verlaufseintrag, nach Neuzeichnen weg. Nachher gemessen: `marken.marker` im Modell, Verlauf «Textmarker», bleibt nach Neuzeichnen und Neuladen, ⌘Z/⌘⇧Z, Grün, Entfernen, Fett+Marker, Ansicht Lernende zeigt Gelb.
- **M-06 Formatbefehle** (03d68b3, Stufen 1–3 in einem Commit). Vorher gemessen: Grösse/Schrift/Farbe = leerer Verlaufseintrag ohne Wirkung; Formatvorlage, Liste, Ausrichtung, Zeilenabstand = still nichts. Nachher gemessen:
  - wirken (Modell, Neuzeichnen, Neuladen, ⌘Z): Schriftgrösse, Schriftart, Schriftfarbe (`marken.groesse/schrift/farbe`), Ausrichtung (`format.ausrichtung`, auch über 2 Absätze), Aufzählung/Nummerierung (`format.liste`, zweiter Klick schaltet aus), «Formatierung entfernen» und «Farbe automatisch» (neu: `data-fmt-weg`).
  - gesperrt mit Grund (Knopf grau, Meldung, kein Verlaufseintrag): Formatvorlage, Zeilenabstand, Liste ein-/ausrücken, Formatvorlagen-Werte ohne Markierung.
  - Ursache der Meldung «Setze zuerst die Schreibmarke …» bei Schriftfarbe gefunden: Farbknopf im Band prüft `vorlage.farbe`; im Lernpfad gibt es keine Formatvorlage. Behoben in 12-text.js (zielAktiv). Mit echten Klicks geprüft: Knopf frei, Menü wirkt.
  - Normales Dokument unverändert (Grösse, Zentriert, Aufzählung, Formatvorlage, Zeilenabstand, Marker je ein Verlaufseintrag, gemessen).
- **M-07 Vorlagen + NM-01** (fee897b). Vorher gemessen mit NM-01: 7 Vorlagen defekt (Landkarte, Kapitel, Wegweiser, Wissen, Zusammenfassung, Nachschlagen, Literatur), im leeren Dossier zusätzlich Kernfrage bei «Wissen». Nachher: 16/16 Vorlagen in beiden Dossiers 0 Defekte, auch nach Neuladen; ⌘Z entfernt jede neue Seite; Dialog bietet 16 Vorlagen (Titel ist dabei). Zusätzlicher, vorher verdeckter Defekt: «Nachschlagen» ohne Überzeile (`ueber`), behoben.

**Für David zur Freigabe (Entwürfe):** Feldname `marken.marker`; Sperrtext «Im Lernpfad-Dossier hat jede Seite ihre eigene Gestaltung. Formatvorlagen, Zeilenabstand und Listenebenen des Werkzeugs gelten dort nicht.»; Vorgabe-Symbole `dossier/pencil` (Überzeile, Merksatz, Legende) und `dossier/target` (Kernfrage); Legenden-Kopf der Landkarte (Ton `w`, «Wissen»); Überzeile von «Nachschlagen» leer.

**Befunde ausserhalb meiner Dateien (nicht geändert):**
- Word-/PowerPoint-Export eines Lernpfads verliert Marker, Schriftgrösse/-art/-farbe: `laufHtml` in 59-lp-export.js kennt nur fett/kursiv/unterstrichen (gemessen: `flach()` liefert «Ein Wort …» ohne `<mark>`). Gehört zu X-04b (59-lp-export.js) oder eigenem Schritt: David entscheidet.
- Band: Feld «Formatvorlage des Absatzes» wird nie grau (14-band.js, gilt auch für normale Dokumente); im Lernpfad kommt bei Wahl die Sperrmeldung. Knopfzustand (gedrückt) von Ausrichtung/Liste zeigt im Lernpfad nichts Richtiges (Lücke laut Bauplan).
- Zeilenabstand: der Lernpfad-Zeichner kennt `format.zeilenabstand` schon; er liesse sich wie die Ausrichtung freischalten statt sperren. Bauplan sagt «gesperrt»: David entscheidet.

**Nachtrag (Befund der Leitung an LS 1.05, Seite 4 «Mehr Wissen»):** Textmarker und Direktformat wirkten nur in Feldern innerhalb von `<p>`/Tabellenzelle. Gemessen an 10 Feldarten: vorher 2 von 10, nachher 10 von 10 (Marker im Modell, Schriftgrösse, Rückgängig). Ursache und Behebung: `12-text.js`/`47-direktformat.js` nehmen `[data-lp-edit]` als Hülle (`LW.TEXT_HUELLE`). Mit echten Klicks im neuen Band (main 0528624 + dieser Zweig) an `thfoot` «Mehr Wissen» geprüft; M-04, M-06, normales Dokument und NM-01 dort unverändert grün.

**Ungeprüft:** echtes Dossier LS 1.05 und dessen Aussehen (Listenzeichen, Symbole, Seitenbilder der 16 Vorlagen); Eingabe in leere Felder (ohne Design-CSS 0 px breit, nicht klickbar: Titelseite, leere Kopfzeile, Lead); Lernpfad-PDF; Safari; Mac-App.

## Mitarbeiter, 28.11. abends: Zweig `ma-austausch` (erste Runde)
Stand: **im Browser geprüft (Chromium ohne Fenster)**. Enthält `ma-lernpfad` (hineingeführt).
- **Story-sichere Kopien** (73df6ec): 8 Stellen auf `LW.story.kopie` (07-dossier 213/275, 40-export-pdf 450, 42-export-pptx 1653, 45-export-word 1184, 55-verweise 523, 59-lp-export flach, 93-vergleich 688). Vorher gemessen: Dokument mit Kette → Word, PowerPoint, Ansicht Lernende, Verweise ohne den Text der Kette. Nachher: Text genau einmal; PDF-Export läuft. Goldene Dokumente: Word/PowerPoint-XML gleich wie auf main (8/8).
  - **Nicht geändert, Befund:** `37-serie.js` (Serie): `kopiere()` (Z. 180–185) kopiert jede Seite per JSON und ersetzt in `r.bloecke`; bei verketteten Rahmen fehlt dort der Text (Ansicht nicht in der Kopie), und `neu.stories` (Z. 218) zeigt auf alte Rahmen-Ids. Berichtigt nach Befund des Haiku-Subagenten (Zeile 218 allein war falsch angegeben). Braucht Ersetzen in `doc.stories`, eigener Schritt (Datei nicht belegt). `80-pruefregeln-lp.js:481` kopiert ein Studio-Dokument: nicht betroffen.
- **X-06b/K-01d** (b868c30): 06d `weiter()` hebt `doc.v` nur bei eingetragener Stufe; 04-ablage setzt beim Speichern `doc.v = braucheV3 ? 3 : 2`, **nie über `LW.MODELL_V`** (sonst öffnet das Programm das Dokument nur lesend); vor dem ersten Speichern mit höherer Version Sicherung des Plattenstands. Invarianten/Kennzahlen über `rahmen.story`. Gemessen (Modell 3 nur in der Testseite): ohne Kette v2, nach Verketten v3 + eine Sicherung (v2), getrennt wieder v2; alte Dokumente bleiben v2 ohne `migration`; Trockenlauf 0 Schreibvorgänge.
  - **Hinweis Leitung:** In REIHENFOLGE lädt 06b-story vor 06d: eine künftige Migrationsstufe läuft nach dem Anbringen der Story-Ansicht. Unproblematisch, solange eine Stufe Stories nicht umbaut.
- **X-04b Export** (bb97510): Lernpfad nach Word/PowerPoint übernimmt Marker, Schriftgrösse, -farbe, -art (vorher nur Fett; gemessen am XML).
- Rückfallproben grün: Invarianten-Selbsttest Browser, NM-01 16/16, M-06 unverändert, Marker in 10 Lernpfad-Feldarten.
- **Offen, wartet auf Antwort:** X-04a (HTML-Dossier-Import, Umfang mit Fluss?), X-05 (nur K-01-Teil?), X-06c-Dateien (34-fassungen, 37-serie, 41-bibliothek-plus, 08-medien, 48-import-html: übernehmen?).

## Mitarbeiter, Runde 3: `ma-austausch` zweite Runde – **bereit**
Stand: **im Browser geprüft (Chromium ohne Fenster)**.
- **X-04a** (86ab205): HTML-Dossier-Import Story-sicher (nur Zuweisungen); eine Stelle `LW.importHtml.fertigstellen(doc)` vor dem Speichern, Schalter `LW.importHtml.MIT_FLUSS = false`. **Leitung:** sobald K-03/E5 in main, Schalter auf true → ruft `LW.story.hauptstoryBilden(doc)`. Gemessen: Ergebnis gleich wie main; Schalter an = 1 Aufruf.
- **X-05, K-01-Teil** (e2fb65a): keine Codeänderung nötig. Gemessen: 55/55 Pakete auf Dokument mit Kette, Kette unverändert, Rückgängig stellt her; 16/16 Seitenvorlagen. Prüfskript `werkzeuge/pruefe-vorlagen-kette.js`. Rest von X-05 wartet auf K-05/K-09/K-11.
- **X-06d** (50712eb): Version beim Speichern mindestens die der eingetragenen Migrationsstufe (vorher gemessen: Teststufe 3 hob Lernpfad auf v3, gespeichert wurde v2 mit den Änderungen). Prüfskripte `werkzeuge/pruefe-modellversion.js`, `…-stufe.js` (für das Heben von MODELL_V).
- **X-06c** (7b7035a, Sonnet-Subagent; Diff von mir gelesen, Probe selbst wiederholt): Serie mit Ketten (je Zeile eigene Story, Felder ersetzt; vorher leere Seiten und kaputte Story), Projektdatei mit Kette (vorher «Rahmen beschädigt» beim Öffnen), Klassenkopie, Vergleich, `F.filtere` (Stories folgen den gefilterten Rahmen). Neu `LW.dossier.jederBlockAlle`, `LW.dossier.storiesAusRahmen`. Projektdatei und Ablage nutzen eine Versionsregel (`LW.ablage.zielVersion`).
- Rückfall: 6 Tests, Invarianten, NM-01 16/16, goldene Exporte 8/8 gleich wie main, Kettentext in Word/PowerPoint/PDF.
- **Für die Leitung, 06-modell.js `LW.medienIds`:** Story-Blöcke ohne sichtbaren Rahmenanteil fehlen. Vor dem `return` einfügen: `(doc.stories ? Object.keys(doc.stories) : []).forEach(function (k) { (doc.stories[k].bloecke || []).forEach(function (b) { if (b && b.medienId) ids[b.medienId] = 1; }); });` (im Normalfall gleiches Ergebnis, gemessen).
- **Wartet auf David/Leitung:** Serie mit Hauptstory (`art: 'haupt'`) wird je Zeile eine eigene Story (vermutet, nicht gemessen) – passt das, sobald E5 da ist?
## Mitarbeiter, Runde 3 Welle 1: 59-*-Schreibstellen Story-sicher (Zweig `ma-lernpfad`, dbb29e0) – **bereit**
- 59-kasten.js `setzeEin` (193–195) und `entferne` (323–324), 59-lp-einfuegen.js Einfügen (194), Verschieben (250), Duplizieren (271), Löschen (279): Kopie ändern, dann `r.bloecke = nb` (Muster AUFTEILUNG-RUNDE3). Weitere verändernde Zugriffe in 59-*.js: keine (gelesen); 59-lp-export.js:346 liest nur.
- Gemessen (Sonnet-Subagent, Diff von mir gelesen): Kasten einfügen/ausschneiden in einem verketteten Rahmen: vorher `false`, nichts eingefügt (eingefrorenes Array); nachher 3 bzw. 2 Blöcke, Story richtig. NM-01 16/16, test-fluss 39, test-story 97, test-kaskade 29, test-objekte 83, test-lpfrei 99, test-kern 24, Invarianten-Selbsttest: alle grün.
- Ungeprüft: Verschieben/Duplizieren/Löschen von Lernpfad-Bausteinen einzeln im Browser (greifen nur im Lernpfad, dort gibt es keine Ketten).
## Mitarbeiter, Runde 3 Welle 1: K-11a Spiegeln (Zweig `ma-objekte`, ae014c1) – **bereit**
- Belegt: 13-objekte.js, 63-ausrichten.js (bis Übernahme; danach K-11b). 10-editor.js nicht nötig.
- Befehle `ausrichten.spiegeln-h` «Waagrecht spiegeln», `ausrichten.spiegeln-v` «Senkrecht spiegeln», im Menü «Ausrichten …» (Grösse und Drehung). Felder `spiegelH`/`spiegelV`; Darstellung über CSS `scale` am inneren Element (Rahmen dreht 10-editor.js danach); gedrehtes Objekt: Drehung d → 360−d (sichtbar echte Spiegelung, wie PowerPoint). Nur Bild und Form; Textrahmen gesperrt mit Grund.
- Gemessen (Sonnet-Subagent, von mir nachgeprüft: Diff gelesen, Fotos angesehen, alle 6 Tests + Invarianten selbst laufen lassen): h/v, zweimal = Ausgang, 30° gespiegelt, mehrere Objekte, ⌘Z/⌘⇧Z, Speichern/Neuladen, Lernende, Textrahmen gesperrt. Selbst mit echtem Rechtsklick → «Ausrichten …» → «Waagrecht spiegeln» geprüft.
- **Befunde:** Exporte (PDF, PPTX, DOCX) kennen spiegelH/V nicht → X-02. `L.klone` (13-objekte.js ~205): Klon eines verketteten Textrahmens verliert den Text (JSON ohne Ansicht, `ansichtAnbringen` löscht `story`) → mit K-11b zu beheben (gleiche Datei), Entscheid Leitung, wie die Kopie aussehen soll (eigener Einzelrahmen mit Text vorgeschlagen).

## Mitarbeiter, Runde 3: X-06e Rückweg (`ma-austausch`, 0064711 + Sperre) – **bereit**
Stand: **im Browser geprüft (Chromium ohne Fenster)**; Sonnet-Subagent, Diff von mir gelesen, Probe selbst wiederholt.
- `LW.ablage.sicherungAlsDatei(id, fid)` (Rohtext, nicht migriert, alte Version, Medien), `LW.ablage.neuesteSicherung(id)`; im Fassungsfenster bei der Sicherung Knopf «Als Datei für ältere Fassung»; Befehle `ablage.sicherung-datei` und `projekt.speichern-v2` (mit `LW.alsV2`), beide nur im Befehlsfeld.
- Gemessen (Modell 3 nachgestellt): Sicherung als Datei = v2 ohne Stories, Text wie vor dem Verketten; öffnet in der alten Fassung `original/index.html` (Modell 2) mit Text; `projekt.speichern-v2` eines v3-Dokuments = v2, Kettentext in einem Rahmen, alte Fassung öffnet ihn; ohne Sicherung Meldung mit Grund; echter Klick auf den Knopf.
- Sperre (von mir dazu): Hat eine Migrationsstufe das Dokument umgebaut, gibt es keine Datei «Modell 2», Meldung verweist auf die Sicherung (gemessen mit Teststufe 3).
- **Wortlaut-Entwürfe (David):** «Als Datei für ältere Fassung», «Sicherung vor der Umstellung als Datei speichern», «Projektdatei für ältere Fassung speichern (Modell 2)», Dateinamen «… (vor Umstellung)», «… (Modell 2)», Meldungen wie oben.
- Nicht gebaut: `werkzeuge/migration-zurueck.js` (optional, E3).
- Abgesprochen mit Mitarbeiter 2 (ma-export): `O.alsPng`/`O.svg` spiegeln NICHT (PDF spiegelt um das fertige Bild).

## Mitarbeiter, Runde 3: main (MODELL_V 3, K-05b–d) in `ma-austausch` geholt; Sicherungskopie der App – **bereit**
- `20-app.js` Sicherungskopie (snapshot): schreibt jetzt `LW.ablage.zielVersion(doc)` statt fest `v: 1` (Bitte der Leitung; Projektdatei und Ablage nutzten die Regel schon, 34-fassungen.js über `LW.ablage.zielVersion`). Nur in der Desktop-App wirksam: **ungeprüft** (hier keine App).
- Mit echtem MODELL_V 3 erneut gemessen: 6 Tests (test-kaskade jetzt 96), Invarianten, NM-01 16/16, Kettentext in Word/PowerPoint, Serie/Projektdatei/Vergleich konsistent, `pruefe-modellversion.js` (Kette → v3 + Sicherung, getrennt → v2, alte Dokumente v2).
- **Befund für die Leitung, 10d-fluss.js `F.jetzt`:** Wird die einzige Kette getrennt (`LW.story.entkettenNach`), löscht 06b-story `doc.stories`; eine schon geplante Verteilung läuft danach mit der alten Story-Id und wirft `TypeError: Cannot read properties of undefined (reading 'st_…')` (gemessen im Prüfskript, Schritt «getrennt»; Ergebnis im Modell trotzdem richtig). Vorschlag: `var st = doc.stories && doc.stories[id]` und in `F.verteile` bei fehlender Story nichts tun.
## Mitarbeiter, Runde 3: K-11b Gruppen als Ganzes + L.klone (`ma-objekte`, bf68166, 4900e6b) – **bereit**
Stand: **im Browser geprüft (Chromium ohne Fenster)**. Sonnet-Subagent; von mir nachgeprüft: Diff (Rechnung 13h-gruppen.js) gelesen, nach Merge mit main (E5) gebaut, 6 Tests (test-objekte jetzt 129) + Invarianten grün, selbst mit echter Maus: Gruppe auf Folie 8 der Gold-Präsentation am Drehgriff 45° gedreht → beide Kinder um die gemeinsame Mitte, je 44,6°, ein Verlaufseintrag «Gruppe drehen», ⌘Z stellt her; Foto angesehen.
- **Neues Feld (für `ma-export`, X-02a):** `seite.gruppen[g] = { id, eltern, drehung, spiegelH, spiegelV }`. `rahmen.gruppe` bleibt die **unmittelbare** Gruppe des Kindes; `eltern` = Gruppe darüber (null = oberste). Kinder tragen Seitenlage und eigene Drehung schon fertig (Gruppendrehung ist in den Kindern enthalten; `gruppen[g].drehung` = Drehung der Gruppe als Ganzes, für den gedrehten Gruppenrahmen bzw. `p:grpSp`-`rot`). Alte Dokumente ohne `seite.gruppen`: Eintrag entsteht erst beim ersten Drehen, Spiegeln oder Verschachteln; fehlt er, gilt drehung 0, oberste.
- Gruppe: Drehgriff (Umschalt 15°), 8 Griffe (Ecken proportional, Seiten einachsig im Gruppensystem), Spiegeln als Ganzes, «Um 90° drehen», «Drehung zurücksetzen»; verschachtelt (Gruppieren mit Gruppe → `eltern`), Aufheben je eine Ebene; Duplizieren/Kopieren mit neuen Gruppen-Ids.
- **L.klone:** Kopie eines verketteten Textrahmens = Einzelrahmen mit seinem sichtbaren Text, ohne `story` (Duplizieren, Kopieren/Einfügen); Original-Kette unverändert (gemessen).
- O.alsPng/O.svg: kein Spiegeln (abgesprochen mit ma-export).
- **Offen:** Mehrfachauswahl Gruppe + Einzelobjekt ohne Drehgriff; Dialog «Lage und Grösse» und Pfeiltasten wirken auf Gruppen in Seitenachsen; Lernpfad-Seiten nicht gemessen; Exporte kennen `seite.gruppen` noch nicht (ma-export).

## Mitarbeiter, Runde 3: K-12a Text verkleinern, K-12b Form an Text (`ma-objekte`, a039120, 2fef4f8) – **bereit**
Stand: **im Browser geprüft (Chromium ohne Fenster)**. Sonnet-Subagent; von mir nachgeprüft: Diff gelesen, 6 Tests + Invarianten grün, Tipptest (echte Tasten) selbst wiederholt, Fotos angesehen.
- Neu `12b-autofit.js`; Feld `rahmen.autofit` ('text' | 'form', fehlt = aus); Befehl `rahmen.autofit` (nur Befehlsfeld, Wortlaut ENTWURF «Textanpassung», «Text bei Überlauf verkleinern», «Form an Text anpassen», «Nicht automatisch anpassen»). Faktor nur im Speicher (`--lw-fs` am Rahmen), Binärsuche 0,5–1, nicht während IME. `LW.autofit.faktor(rahmenId)` für Exporte (**ma-export, X-02b:** PPTX `<a:normAutofit fontScale="faktor·100000">` selbst schreiben; bei 'form' ist `r.h` schon richtig).
- Gemessen: Überlauf → Faktor 0,70, Text passt; beim Tippen nur fallend (kein Hin- und Herspringen); Löschen → steigt bis 1; ⌘Z; Neuladen berechnet neu; Lernende gleich; gold-alles und gold-praesentation Seitenbilder pixelgleich (Subagent, 0 Pixel).
- **06-modell.js** (nur Formatvorlagen-CSS): Grösse, Abstände, Laufweite als `calc(Xpt * var(--lw-fs,1))`. **Wieder frei** für die Leitung (K-10d).
- **Für die Leitung:** `material-bau/werkzeug/test-kaskade.js` (euer K-05-Test) angepasst: vergleicht CSS nach Entfernen der calc-Hülle; der alte Prüfwert (8262 Zeichen, sha256) gilt unverändert, eine Prüfung dazu (jetzt 97).
- **Entscheide (wartet auf David/Leitung):** (1) Platzhalter neuer Folien sofort mit AutoFit? Vorgabe aus. (2) K-12b: Rahmen wächst UND schrumpft bis eine Zeile (wie PowerPoint «Form an Text anpassen»); nur wachsen = eine Zeile in `messeSeite` (`Math.max(r.h, …)`).
- Gesperrt mit Grund: verkettete Rahmen, Lernpfad-Seiten, Nicht-Textrahmen, Haupttext eines Dokuments. Grenzen: direkt formatierte Schriftgrössen (`span[data-fmt]`), Tabellen-Text (40-seite.css) skalieren nicht mit.
## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: X-02c PowerPoint-Import behält Gruppen — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, Playwright, 1440×900).
- 46-import-pptx.js: `sammle` rechnet umgebende Gruppen in die Teile ein (erst spiegeln, dann um die Gruppenmitte drehen; Drehung addiert, bei einer Spiegelachse negiert); `gruppeVergeben` gibt je äusserster Gruppe eine gemeinsame `rahmen.gruppe` (nur bei ≥ 2 übernommenen Rahmen; Titel/Inhalt-Platzhalter nie). Drehung der Elemente wird jetzt übernommen (vorher «geht verloren»). Spiegelungen werden nicht übernommen (Rahmen des Imports sind Textrahmen, fürs Spiegeln gesperrt), sondern unter «Nicht übernommen» gemeldet. Verschachtelte Gruppen werden zu einer Gruppe (Hinweis im Bericht).
- Neu `material-bau/werkzeug/test-import-pptx-gruppen.js` (38 Prüfungen, echte pptxtojson, PPTX im Speicher): vorher rot, nachher grün.
- Browser: selbst gebaute PPTX (skalierte Gruppe, um 90° gedrehte Gruppe, Form flipH + 30°, Einzelform) über Befehlsfeld «PowerPoint-Datei übernehmen» mit echtem Klick: Lagen und Drehungen wie gerechnet (A 35/35 mm, B 71/53, C/D gedreht 90° um die Gruppenmitte, F 30°), zwei Gruppen-Ids, Bericht mit neuen Hinweisen, Wahl eines Teils umfasst die Gruppe (2 Griffkästen «ist-gruppe»), ⇧⌘G hebt auf, ⌘Z stellt her, 0 Konsolenfehler.
- **Befund (nicht von X-02c, auch bei im Werkzeug gruppierten Textrahmen gemessen):** echter Klick auf den Text eines gruppierten Textrahmens wählt die Gruppe nicht (Schreibmarke statt Gruppenwahl), obwohl 13-objekte.js:463 das vorsieht. Für den Besitzer von 13-objekte.js.
- Alle Tests grün: fluss 52, story 97, kaskade 29, objekte 83, lpfrei 99, kern 24, import-pptx-gruppen 38, Invarianten-Selbsttest.

## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: Spiegeln (K-11a) in PDF, PowerPoint, Word — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Klicks), PowerPoint/Word nur am XML und in LibreOffice (vom Subagenten), nicht in PowerPoint/Word selbst.
- 40-export-pdf.js: Spiegelmatrix um die Rahmenmitte nach der Drehmatrix (erst spiegeln, dann drehen), nur Bild und Form; Form mit Text: Form und Text als zwei Bilder, nur die Form gespiegelt. `O.alsPng` (13-objekte.js) bleibt unverändert und darf NICHT spiegeln.
- 42-export-pptx.js: `flipH`/`flipV` an Bild und Form (PptxGenJS schreibt sie ins `<a:xfrm>`), `rot` unverändert.
- 45-export-word.js: `transformation.flip` an Bild und Form; Form mit Text wird selbst gemalt (Form gespiegelt, Text lesbar) und bekommt kein flip. **45-export-word.js ist damit wieder frei (X-01).**
- Neu `material-bau/werkzeug/test-export-spiegeln.js` (14 Prüfungen, Matrix-Reihenfolge mit Gegenprobe).
- Browser (Leitung selbst): Präsentation mit Bild 30° und Pfeilform mit Text; echter Rechtsklick › «Ausrichten …» › «Waagrecht spiegeln» (Bild → 330°, Form spiegelH); «Exportieren» › «Als PDF/PowerPoint/Word-Datei speichern»: PDF-Seite (pdftoppm) gleich wie Editor, Pfeil nach links, «Weiter» lesbar; PPTX `<a:xfrm flipH="1" rot="19800000">`, `<a:xfrm flipH="1">`; DOCX `<a:xfrm flipV="false" flipH="true" rot="19800000">`; 0 Konsolenfehler. Ohne Spiegel: PPTX-/DOCX-XML und PDF-Inhaltsströme von gold-alles, gold-praesentation gleich wie vorher (Subagent, gemessen).
- Alle Tests grün: fluss 52, story 97, kaskade 29, objekte 83, lpfrei 99, kern 24, import-pptx-gruppen 38, export-spiegeln 14, export_test 72, Invarianten-Selbsttest.
- **Bekannte Abweichungen:** (1) **Editor (13-objekte.js, Mitarbeiter 1):** `spiegelAnwenden` spiegelt das ganze `.lw-form` samt `.lw-form-text`, der Formtext steht im Editor spiegelverkehrt («retieW», gemessen); die Exporte halten ihn lesbar (Vorgabe «Formtext nicht spiegeln»). (2) PDF und Word: der Formtext bleibt an der Stelle der ungespiegelten Form (bei asymmetrischen Formen wie Pfeil sitzt er dann über der Spitze statt im Körper; PowerPoint verschiebt das Textfeld mit). (3) PowerPoint, Form mit Text und flipV: Text steht dort vermutlich auf dem Kopf (nicht gemessen).

## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: X-02a Stufe 1, PowerPoint-Gruppen als `p:grpSp` — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Klicks); in PowerPoint selbst **ungeprüft** (David: Gruppe anklicken, keine Reparaturmeldung).
- 42-export-pptx.js: `objNamen[n].gruppe` aus `rahmen.gruppe` (nur Folien, nicht Master); `gruppenNachziehen` hüllt in `folieNachziehen` die Formen einer Gruppe in `<p:grpSp>` (off = chOff, ext = chExt = Umhüllende in EMU, bei gedrehten Kindern die gedrehte Fläche); neue Gruppen-Id über der höchsten Form-Id; Kinder-Ids bleiben. Gruppe mit 1 Form und Platzhalter: nicht eingehüllt. Schalter `LW.pptx.ohneGruppen = true` = altes Verhalten.
- Stapelfolge: die Gruppe steht an der Stelle ihres untersten Kinds; liegt ein ungruppiertes Objekt zwischen Gruppenmitgliedern, kommt es über die ganze Gruppe (in OOXML nicht anders abbildbar).
- **Entscheid für David (wartet auf David, vorläufig so gebaut):** Gruppe mit animiertem Mitglied oder mit Video/Ton bleibt in PowerPoint einzelne Formen, mit Meldung «Auf Folie N bleibt eine Gruppe in PowerPoint einzelne Formen, weil …». Alternative: Animation auf die ganze Gruppe.
- Neu `material-bau/werkzeug/test-pptx-gruppen.js` (18 Prüfungen, vorher rot).
- Browser (Leitung selbst): drei Formen, zwei per Shift-Klick gewählt, ⌘G; «Exportieren» › «Als PowerPoint speichern»: genau ein `<p:grpSp>` «Gruppe 1», off 1440000/1440000, chExt 4680000×1800000 (= 130×50 mm, stimmt), XML wohlgeformt, keine Meldung; Rundreise über «PowerPoint-Datei übernehmen»: F1/F2 gleiche Gruppe, F3 ohne, Lagen gleich (40/40, 120/60, 200/80 mm). 0 Konsolenfehler.
- Subagent (gemessen): ohne Gruppen PPTX-Teile von gold-alles gleich wie vorher; gold-praesentation nur Folie 8 (die Gruppenfolie) anders; LibreOffice wandelt ohne Fehler.
- Nicht gebaut: Stufe 2 (Gruppendrehung/-spiegelung/-skalierung, verschachtelt; braucht K-11b), Gruppen im Master/Layout.
- Alle Tests grün: fluss 52, story 97, kaskade 29, objekte 83, lpfrei 99, kern 24, import-pptx-gruppen 38, export-spiegeln 14, export_test 72, pptx-gruppen 18, Invarianten-Selbsttest.

## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: X-02a Stufe 2, verschachtelte und gedrehte Gruppen — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Maus) und mit LibreOffice angezeigt; in PowerPoint selbst **ungeprüft**. main (K-11b) ist hineingeführt (ce720c1).
- 42-export-pptx.js `gruppenNachziehen`: Gruppenpfad aus `seite.gruppen[g].eltern` (oberste … unmittelbare), innere `<p:grpSp>` in äusseren; Gruppe mit Drehung: `rot` am grpSp, Kinder um die Gruppenmitte zurückgedreht (Kind-rot = Kinddrehung − Gruppendrehung), off/ext = Umhüllende im Gruppenraum; verschachtelt relativ zur umgebenden Gruppe. Kein flip am grpSp (die Kinder tragen die Spiegelung schon). Rückfall nur bei gedrehter Gruppe mit Tabelle: ohne Gruppendrehung, mit Meldung. Sperre wegen Animation/Medium gilt für die ganze Gruppenkette.
- test-pptx-gruppen.js: 62 Prüfungen (45°, 90°, 30°, 180°, verschachtelt mit/ohne Drehung, Tabelle, Vorwärtsrechnung aller Kindlagen ±1,5 EMU); gegen den alten Code 21 rot.
- Browser (Leitung selbst): zwei Formen per Shift-Klick + ⌘G gruppiert, am Drehgriff mit der Maus gedreht (Gruppe 350,5°, Kinder 351°), «Exportieren» › «Als PowerPoint speichern»: `<a:xfrm rot="21030000">` an «Gruppe 1», Kinder ohne rot an der Ausgangslage; LibreOffice-PDF (pdftoppm) gleich wie Editor; 0 Konsolenfehler. Subagent (gemessen): verschachtelt 90°/45° wie Editor, Rundreise über den Import auf 0,01 mm/0,0°, gold-alles/gold-praesentation gleich wie Stufe 1.
- Nicht im Browser gemessen: gespiegelte Gruppe, Tabellen-Rückfall (nur Node-Test/gelesen).
- Alle Tests grün: fluss 52, story 103, kaskade 96, objekte 129, lpfrei 99, kern 24, import-pptx-gruppen 38, export-spiegeln 14, export_test 72, pptx-gruppen 62, Invarianten-Selbsttest.

## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: X-02c Stufe 2, Import verschachtelter und gedrehter Gruppen — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, Import über das Befehlsfeld mit echtem Klick).
- 46-import-pptx.js: jede `p:grpSp` mit ≥ 2 übernommenen Rahmen wird eine eigene Gruppe; `rahmen.gruppe` = unmittelbare Gruppe, `seite.gruppen[g] = { id, eltern, drehung (absolut wie K-11b), spiegelH:false, spiegelV:false }`; innere Gruppe mit 1 Rahmen löst sich in die äussere auf. Ohne Verschachtelung/Drehung kein `seite.gruppen` (wie Stufe 1). Hinweis im Bericht angepasst.
- test-import-pptx-gruppen.js: 51 Prüfungen (verschachtelt 90°/45°, eine Gruppe 45°, Einzelkind innen), vorher 12 rot.
- Browser (Leitung selbst): mit echter Maus gedrehte Gruppe (350,5°) exportiert, über «PowerPoint-Datei übernehmen» zurück: `seite.gruppen` eine Gruppe, drehung 351, eltern null, Wahl eines Kinds umfasst die Gruppe; 0 Konsolenfehler. Subagent (gemessen): verschachtelt (aussen 90°, innen absolut 135°) Rundreise exakt, Gruppenkasten an gleicher Stelle (Fotos verglichen).
- **Befund (Bibliothek, vorbestehend):** pptxtojson rundet jede Drehung auf ganze Grad (`Math.round(t/6e4)`, gelesen); 350,5° kommt als 351° zurück. Gilt für alle importierten Drehungen.
- Offen: Gruppen-Flip aus PowerPoint setzt Drehung d (nicht 360−d), nicht gegen PowerPoint gemessen; importierte Formen kommen weiter als Textrahmen ohne Füllung (vorbestehend).
- Alle Tests grün: fluss 52, story 103, kaskade 96, objekte 129, lpfrei 99, kern 24, import-pptx-gruppen 51, export-spiegeln 14, export_test 72, pptx-gruppen 62, Invarianten-Selbsttest.

## Mitarbeiter 2, Runde 3 (28.11.), Zweig `ma-export`: X-02b AutoFit im PowerPoint-Export — **bereit**
Stand: **im Browser geprüft** (Chromium ohne Fenster, echte Tasten); in PowerPoint selbst **ungeprüft**. `ma-objekte` (K-12a/b) ist hineingeführt (120405e); K-12 ist noch nicht in main.
- 42-export-pptx.js: Rahmen mit `autofit 'text'`: `<a:normAutofit fontScale="Faktor·100000" lnSpcReduction="min(20000, (1−Faktor)·100000)"/>` (Faktor aus `LW.autofit.faktor`, ganze Prozent, 0,5…1; ohne Überlauf `<a:normAutofit/>`), Läufe behalten die ursprüngliche Schriftgrösse; `'form'`: `<a:spAutoFit/>` (Höhe ist schon r.h). Auch für den Titel-Platzhalter. Rahmen mit autofit, die nicht ein reines Textfeld sind (Tabelle, Bild, Bausteine): Meldung je Folie «… wird «Text verkleinern» bzw. «Form an Text» … nicht nach PowerPoint übernommen.» Meldung bei verkleinertem Text (Hinweis Arial statt Inter, stimmt: 42:9).
- Neu `material-bau/werkzeug/test-pptx-autofit.js` (32 Prüfungen, vorher rot).
- Browser (Leitung selbst): Textrahmen, ⌘K «Textanpassung» › «Text bei Überlauf verkleinern» (echte Tasten/Klick), Text mit der Tastatur verlängert → Faktor 0,78; «Exportieren» › «Als PowerPoint speichern»: `<a:normAutofit fontScale="78000" lnSpcReduction="20000"/>`, Läufe sz="1100" unverändert, Meldung «… auf 78 % verkleinert …»; 0 Konsolenfehler. Subagent (gemessen): ohne autofit gold-alles/gold-praesentation unverändert; 'form' → `<a:spAutoFit/>`; LibreOffice beachtet den fontScale-Wert nicht (rechnet selbst), also kein Beleg für PowerPoint.
- Offen: lnSpcReduction bei festen Zeilenabständen (`spcPts`) in PowerPoint (vermutet wirksam/harmlos); Faktor ist der letzte Editor-Messwert (ohne Messung 1 → `<a:normAutofit/>`); Word-Export ohne AutoFit (nicht Teil von X-02b).
- Alle Tests grün: fluss 52, story 103, kaskade 97, objekte 129, lpfrei 99, kern 24, import-pptx-gruppen 51, export-spiegeln 14, export_test 72, pptx-gruppen 62, pptx-autofit 32, Invarianten-Selbsttest.
