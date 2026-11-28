# Opus B / B3: Didaktik, Sichten, Texte (nur Analyse)

Stand: 28.11.2026, Sonnet-B3. Nichts im Repository geändert (git status sauber), kein Neubau. Browser: Playwright headless, Server 127.0.0.1:8873 (beendet), Viewport 1440x900.
Kennzeichnung je Aussage: **gemessen** = im Browser gesehen/ausgelesen, **gelesen** = im Code gesehen, **vermutet**.
Eigene Fotos (alle angesehen): f01-start-leer, f02-leeres-dokument, f03-bearbeiten-kasten, f04-vorschau-lernende-kasten, f05-export-fenster, f10-lp-auftrag, f12-lp-vorschau-lernende, f13-band-ueberpruefen, f14-fassungsdialog, f2-pruefregeln, f31-leere-praesentation, f40-lzbar-k6 (alle in diesem Ordner). PDFs: ex-alle/lehr/lern.pdf, lp-ohne-fassung.pdf, lp-fassung-lern/alle.pdf.

Wichtig vorweg: Es gibt ZWEI getrennte Baustein-Systeme, die eine Lehrperson nicht auseinanderhalten kann:
- **Kasten** (block.typ 'kasten', 59-kasten.js, 59-kasten-daten.js): in normalen Dokumenten, Menü Einfügen > Baustein. 24 Arten, davon 7 mit Feld «Lösung».
- **Lernpfad-Baustein** (block.typ 'lp', 59-lp-einfuegen.js): nur in Lernpfad-Dossiers. 28 Arten + 16 Seitenvorlagen. Kein Feld «Lösung» an irgendeinem Baustein; die Lösung ist eine ganze Seite (Vorlage «Lösung»).
Die Lösungs-Trennung funktioniert nur im Kasten-System automatisch. Im Lernpfad nicht.

---

## 1. Die 8 wichtigsten Befunde

### B1 [LÜCKE, schwer] Lernpfad: Lösungsseite geht an die Lernenden (Vorschau UND PDF)
- Wen: jede Lehrperson, die ein Lernpfad-Dossier mit Lösungsseite (Vorlage «Lösung») an Lernende gibt. Folge: Lösungen bei den Schülern.
- Beleg **gemessen**: Dossier mit Seiten Auftrag + Lösung angelegt (Seite «Lösung» mit Text «LOESUNG-LP …»). Echter Klick «Vorschau Lernende»: Lösungstext im DOM = 1 Treffer, 4 von 4 Seiten sichtbar (f12). Export > «Als PDF speichern»: `pdftotext lp-ohne-fassung.pdf` enthält «LÖSUNG» und den Lösungstext. In der Export-Ansicht fehlt der Schalter «Welche Fassung?» ganz (kein Treffer für `#ansicht-export [data-fassung]`), weil `LW.fassung.hat(doc)` false ist.
- Ursache **gelesen**: 59-lp-einfuegen.js:437 beschreibt die Vorlage «Lösung zu einem Auftrag, nur Lehrperson und Anhang», setzt aber nirgends `seite.fassung = 'lehr'` (grep `fassung` in 59-lp-*.js: keine Zuweisung). `F.filtere` (07-dossier.js:363) filtert nur `s.fassung`.
- Kontrolle **gemessen**: Seite von Hand im Dialog «Lehr- und Lernendenfassung» > «Für die ganze Seite» > «Nur Lehrperson»: danach Vorschau Lernende 3 statt 4 Seiten, Lösungstext 0; PDF «(Lernende)» 0 Treffer; PDF «Alles» 1 Treffer.
- Dasselbe Muster sonst: jede Seitenvorlage, die «nur Lehrperson» sein sollte (Lösung); Hilfe-Texte im Baustein «Fertig, wenn» (Schneller fertig/Hilfe) sind für Lernende gedacht und kein Problem.
- Lösung: Beim Einfügen der Vorlage «Lösung» (neueSeite, 59-lp-einfuegen.js) `seite.fassung = 'lehr'` setzen und die Seite im Seitenfeld mit Etikett «Nur Lehrperson» zeigen. Meldung beim Einfügen (Toast): «Lösungsseite angelegt. Lernende sehen sie nicht.» Zusätzlich Prüfhinweis im Export: «Seite 3 «Lösung» ist für Lernende sichtbar. Als «Nur Lehrperson» markieren?» mit Knopf «Markieren». Aufwand: klein (1 Zeile + Etikett + Hinweisquelle, ca. 0,5 Tag). Risiko: gering; bestehende Dossiers bleiben unverändert (nur Hinweis).

### B2 [WIDERSPRUCH] «Alles» heisst bei Kasten und Lernpfad Verschiedenes
- Gemessen: Kasten-Dokument mit 4 Lösungen: PDF «Alles» = 9713 Bytes, 0 Lösungen (identisch zu «Lernende»); PDF «Lehrperson» = 4 Lösungen. Lernpfad-Dossier: PDF «Alles» enthält die Lösungsseite.
- Text im Fenster (gemessen, f05): «Die Dateien enthalten beide Fassungen zusammen, so wie im Modus «Bearbeiten». Die Lösungen der Bausteine kommen nur mit «Lehrperson» in eine Datei.» Der erste Satz stimmt für Kasten nicht (im Bearbeiten sieht man die Lösung, in «Alles» fehlt sie).
- Ursache gelesen: 59-kasten.js:153 (`if (F.wahl() !== 'lehr' …) ohneLoesung`) umhüllt `fuerExport`; Lernpfad hat keine solche Umhüllung.
- Wen: Lehrperson, die «Alles» für «meine Komplettversion» hält und eine Datei ohne Lösungen erhält (Kasten), oder die «Alles» für Lernende nimmt und Lösungen drin hat (Lernpfad). Der Dateiname «Hygiene Test.pdf» (ohne Zusatz) sagt nicht, welche Fassung es ist (gemessen: nur «Lehrperson» und «Lernende» bekommen den Zusatz).
- Lösung: Drei klare Knöpfe mit Folge im Wortlaut: «Für Lernende (ohne Lösungen)», «Für mich (mit Lösungen)», «Alles zusammen (nur zum Prüfen)». Dateiname immer mit Zusatz: «… (Lernende).pdf» / «… (Lehrperson).pdf». «Alles» für Kasten gleich wie Lehrperson machen oder weglassen. Aufwand: mittel (17-panel.js ~ 0,5 Tag, 59-kasten.js Umhüllung angleichen). Risiko: mittel (ändert Exportinhalt von «Alles»; Abnahme mit David).

### B3 [LÜCKE] Platzhalter und leere Beschriftungen stehen in der Lernenden-Sicht und im Lernpfad-PDF
- Gemessen: Kasten-Vorschau Lernende zeigt «Text im Dialog eingeben (Enter oder Doppelklick)» in kursiv (f04, Quelle 59-kasten.js:101). Das ist ein Editor-Hinweis in der Sicht «So sehen Lernende das Dokument». Lernpfad-Export für Lernende (PDF, Fassung «Lernende»): Zeile «Hilfsmittelergänzen» (Platzhalterwort «ergänzen», 59-lp-zeichner.js:212), dazu die leeren Beschriftungen «Schneller fertig?» und «Hilfe:» ohne Inhalt.
- Wen: Lernende sehen unfertige Stellen; Lehrperson merkt es erst im PDF.
- Lösung: In der Sicht «Vorschau Lernende» und beim Export leere Felder ganz weglassen (Beschriftung nur, wenn Text da ist). Im Bearbeiten Platzhalter grau lassen, aber ohne Fachwort: «Hier schreiben» (wie im normalen Dokument, f02) statt «Text im Dialog eingeben (Enter oder Doppelklick)»; «ergänzen» nie als Echttext speichern. Aufwand: klein-mittel. Risiko: gering.

### B4 [GIBT ES NICHT] Lernkontrolle, Plakat, Punkte/Bewertung
- Gemessen im Dialog «Neues Dokument» (f30 und Text): Art nur «Dokument (A4)» und «Präsentation (16:9)». Kein Plakat-Format, kein A3/A2 (grep `A3` in src/js/21b-seitengestalt.js, 14c: keine Treffer; Befehle `seite.quer` nur Quer/Hoch). «Plakativ» ist nur ein Designname (68c-vorlagenpakete-daten.js:27).
- Keine Vorlage «Lernkontrolle»/«Prüfung». Die 55 Vorlagenpakete (38 Dokument, 17 Präsentation, gemessen) sind Designs (Arbeitsblatt Klar, Handout Kompakt, Flyer Kräftig …). Die 16 Seitenvorlagen (gemessen, `LW.seitenvorlagen.liste()`) sind Lernpfad-Seiten (Titel … Lerncheck, Lösung, Glossar). «Lerncheck» ist eine Selbsteinschätzung mit Skala «sicher/meistens/unsicher/noch nicht» (gemessen im Text der Vorschau), keine Lernkontrolle.
- Gelesen: «Lernkontrolle» kommt in src/js genau 1x vor (Treffer nur in Daten); «Bewertung» 3x, nur in Symbolwortlisten; «Punkte» 192x, aber nur als Wort in Daten (58-vorrat.js, Aufzählungspunkte). Kein Feld «Punkte», keine Summe, keine Note.
- Wie kommt man vom Lernpfad zur Lernkontrolle? Nur von Hand: Bibliothek > «Kopie anlegen» / «Klassenkopie» (41-bibliothek-plus.js), Seiten kopieren, Aufträge neu tippen. Es gibt keinen Weg «Aufgaben aus Lernpfad übernehmen». Die Vault-Suche (31-vault-suche.js, Vault «Aufgaben») fügt Text ein, läuft aber nur in der Mac-App (gemessen: Panel «Die Vault-Suche gibt es nur in der installierten App auf dem Mac»; im Code: «Nichts hier ist in der echten App geprüft»).
- Lösung (Vorschlag, Entscheid Auftraggeber): kleine Vorlage «Lernkontrolle» (Kopf mit Name/Datum, Aufgaben mit Feld «Punkte: __ / __», Summenzeile) plus Befehl «Aufgaben in neue Lernkontrolle übernehmen» (Auswahl von Aufträgen im Lernpfad). Aufwand: gross (neues Modell: Punkte, Summe). Risiko: mittel. Erst fragen, ob gewünscht (Regel 2/3 CLAUDE.md).

### B5 [LÜCKE] Prüfregeln: laufen nicht bei Export, melden in Entwicklersprache, Falschalarm bei «Nenne …»
- Gemessen: Export-Ansicht zeigt «Bei den geprüften Punkten gibt es keine Hinweise. Geprüft werden: … Prüfregeln» (f05), obwohl die Prüfregeln 7 Befunde haben (Dialog Prüfregeln, f2). Grund (gelesen): Standard `pruefregeln-laufend` = false (80-pruefregeln.js:~546), Befunde sind ausserdem `art: 'hinweis'`, der Kasten «Vor dem Export beheben» zeigt nur `art: 'sperre'` (17-panel.js:426); keine Prüfregel meldet je `sperre`. «Vor dem Export beheben» kam in meinen Läufen nie vor (Lernpfad-Export zeigte nur «1 Hinweis … keine Überschrift»).
- Gemessen, Wortlaut der Meldungen (alle Deutsch, nicht Englisch, aber Kürzel-Jargon): «Z Teil 1, A1: 12 Min. ist kein 5er-Schritt», «S Teil 1, A1: 5 Schritte», «O Teil 1, A1, Schritt 2: beginnt nicht mit Operator («Nenne»)», «A Teil 1: Reihenfolge ['Erarbeitung']» (Listenschreibweise mit eckigen Klammern), Regeltext «O: Jeder Schritt beginnt mit einem Operator aus der Liste «operatoren»», «K6: «beurteilen» und «bewerten» sind kein Operator …», «… ist ab pruefregeln 3 kein Operator» (80-pruefregeln.js, 80-pruefregeln-lp.js:308). Zeitbilanz: «Je Seite: Seite 2 12 Min..» (doppelter Punkt, 80-pruefregeln.js:674).
- «K6» ist ein Regelbuchstabe (daten: `buchstabe: "K6"`), keine K-Stufe 6, steht aber in Meldungen neben echten K-Stufen. Verwechslungsgefahr.
- Falschalarm: Die Operatorenliste (53 Verben, gemessen) enthält Infinitive («nennen»), nicht «nenne» (`hatNenne:false, hatNennen:true`). Wer in Du-Form schreibt («Nenne drei Regeln», «Erkläre …», «Vergleiche …», «Schreibe …»), bekommt 4 Befunde zu je einem richtigen Satz. Die Meldung sagt nicht, was erwartet wird. Das Werkzeug selbst schreibt «Du hast …» im Baustein «Fertig, wenn», die Regeln stammen aber aus einem Sie-Formular («Nennen Sie …»).
- Ungeklärt (gemessen, nicht erklärt): Schritt 1 «Beurteilen Sie die Regeln im Text.» löste weder K6 noch O aus (Dialog: K6 «in Ordnung»). Vermutet: Regelversion/aktiv()-Schalter. Zum Nachprüfen: 80-pruefregeln-lp.js:303.
- Wen: Lehrperson am Abend liest «O Teil 1, A1, Schritt 2» nicht als «Aufgabe 1, Schritt 2: Beginne mit einem Tätigkeitswort wie «nenne»». 
- Lösung (Wortlaut): «Aufgabe 1, Schritt 2: «Nenne drei Regeln.» beginnt nicht mit einem Auftragswort (z. B. nennen, erklären, vergleichen). Du kannst es so lassen.» Regeln für Du- und Sie-Form beide zulassen (Imperativ-Formen in die Liste oder normalisieren). «Z … ist kein 5er-Schritt» -> «Aufgabe 1: 12 Min. Wir empfehlen 5er-Schritte (10 oder 15).». «K6» ersetzen durch «Regel Bewertungswörter». Prüfregeln im Export-Fenster als eigene Zeile «Prüfregeln: 7 Hinweise, ansehen». Aufwand: mittel. Risiko: gering bis mittel (Regeltexte stammen «Zeichen für Zeichen» aus dem Studio; Änderung nur an Anzeigetexten).

### B6 [LÜCKE] K-Stufen: nur K1 bis K5, ein falscher Wert fällt kaum auf
- Gemessen: `LW.kastenSonder.kStufe('K6') = null`, `'K5' = 5`. Im Baustein «Lernzielleiste» zeigt «K6» ein gestricheltes Abzeichen (f40); die Fehlermeldung steht nur im Tooltip «Die K-Stufe geht von K1 bis K5.» (59-sonderbausteine.js), kein Eintrag im Panel «Hinweise» (`LW.hinweise.alle()` leer). Im Dialog «Lernziele»: `lernzieleLesen('1.1 K6 Ich kann …')` ergibt Text «K6 Ich kann Regeln nennen» ohne Stufe, still, ohne Fehler (80-pruefregeln.js:499, Regex `K([1-5])`).
- K-Stufe hat nirgends Verben als Hilfe in der Oberfläche: die Operator->K-Tabelle (54 Einträge, Stufen 1 bis 5, gemessen) wird nur von den Regeln k-reihenfolge, k-lernziel-teil, k-sicherung-teil gelesen; keine Anzeige «Dein Verb «vergleichen» ist K3».
- Lösung: Beim Eintippen «K6» Hinweis im Hinweise-Panel: «Lernziel 1: K-Stufe «K6» gibt es nicht (K1 bis K5).» Im Lernziele-Dialog neben jedem Verb die Stufe zeigen: «nennen = K1, erklären = K2 …». Aufwand: klein (Hinweisquelle) + mittel (Verbhilfe). Risiko: gering.

### B7 [SYSTEMBRUCH] Zwei Baustein-Systeme mit verschiedenen Namen für dasselbe
- Gelesen, Namen je Art-Id (59-kasten-daten.js vs 59-lp-einfuegen.js ARTEN): keyline «Kernsatz» (Kasten) / «Merksatz» (Lernpfad); goto «Hinweis weiter» / «Verweis»; lzbar «Lernzielleiste» / «Lernziel»; thfoot «Weiter-Leiste» / «Fuss einer Wissensseite»; meta «Auftragskopf» / «Zeit und Sozialform»; band «Band» / «Kopfband».
- Zahlen: Kasten 24 Arten, Lernpfad 28 Arten (gemessen, `LW.kastenDaten.arten.length`, `LW.lpEinfuegen.arten().length`); die Zahl «34 Bausteine» stimmt für keines von beiden (siehe Tabelle).
- Wen: Lehrperson, die zwischen normalem Dokument und Lernpfad wechselt; Hilfetexte und Prüfregel-Texte nennen «Baustein «Teil»», «Ankerfall», «Auftragskopf» (nur Kasten) – im Lernpfad gibt es sie nicht.
- Lösung: Gleiche Namen (ein Wörterbuch für beide Menüs). Aufwand: klein (Textänderung), Risiko: gering, aber Namen stehen in Hilfe/Prüfregeln (grep nötig).

### B8 [LÜCKE] Lernpfad nicht aus der Oberfläche anlegbar; leere Zustände und Dialogtexte
- Gemessen: Der einzige Weg zu einem Lernpfad-Dossier ist «Datei übernehmen» > «HTML-Dossier» (16-rahmen.js:201, 48-import-html.js:742). «Neues Dokument» kennt keinen Lernpfad. Lehrperson ohne HTML-Datei kommt nicht an die 28 Bausteine und die Lösungsseite.
- Leere Zustände (gemessen) siehe Abschnitt 3.

---

## 2. Gemessene Abläufe

### Vorbereitung (per Skript, wie in werkzeuge/lp-vorlagen-pruefen.js)
- Kasten-Dokument: `LW.neu('Hygiene Test','dokument')`, `kasten.einfuegen` für kq, steps, refl, schneller; Lösungstexte «LOESUNG-…» per `LW.aendern` gesetzt.
- Lernpfad-Dossier: `LW.lernpfad.ausStudio(studio)`, dann `lp.seite.neu` für «auftrag», «loesung», «lerncheck»; Texte per `LW.aendern` (lzbar K1, 12 Min., Einzel, 5 Schritte, Fertig-wenn).

### Sichten (echte Klicks)
| Prüfpunkt | Kasten-Dokument | Lernpfad-Dossier |
|---|---|---|
| Sichten im Kopf | «Bearbeiten» / «Vorschau Lernende» (2 Stück). Eine dritte Sicht «Lösung» gibt es nicht [GIBT ES NICHT]; die Lehrfassung nur als Dialog «Vorschau Lehrfassung» (56-fassung.js:350) | gleich |
| Bearbeiten zeigt Lösung | ja (4 von 4), Zeile «Lösung …» unter dem Baustein (f03) | ja, als eigene Seite |
| Vorschau Lernende | Lösung 0 von 4 (f04) | Lösung 1 (sichtbar!) (f12) |
| Export PDF «Alles» | 0 Lösungen | enthält Lösung (kein Fassungsschalter da) |
| Export PDF «Lehrperson» | 4 Lösungen | – (Schalter erst nach Markierung) |
| Export PDF «Lernende» | 0 Lösungen | 0 nach Markierung «Nur Lehrperson», sonst Schalter fehlt |
Exportwege (Export-Ansicht, gemessen): PDF, Broschüre (A5-Heft), Doppelseiten (nur wenn verfügbar), Ausfüllbares PDF (nur bei Feldern), Word (.docx), PowerPoint (.pptx), Projektdatei, Drucken (nur in der Mac-App). Ein HTML-Export für Lernende [GIBT ES NICHT] (kein Befehl `export.html`, gemessen an der Befehlsliste `export.*`: pdf, broschuere, pdf-doppelseiten, pdf-formular, pdf-dialog, pptx, docx). Word-Export und PPTX nicht gemessen (nur gelesen: 45-export-word.js:1023, 59-kasten.js:153 umhüllt `fuerExport` für alle Exporte). Projektdatei enthält immer alles (34-fassungen.js:55, Meldung «Die Projektdatei enthält alles, auch Lösungen und Notizen», in Sicht «Lernende» gesperrt).

### Prüfregeln (Dialog über Band Überprüfen, f13/f2)
- Band «Überprüfen» hat beschriftete Knöpfe «Prüfregeln», «Zeitbilanz», «Lernziele» (gemessen, aria-label vorhanden; im Foto f13 stehen die drei als Symbole mit kleiner Beschriftung rechts im Band, schwer lesbar).
- 24 von 28 Regeln laufen (gemessen), 4 «passen hier nicht» (schneller-sicherung-optional, fassungen-kind-mmb, faelle-erst-ab-version, zeitbudget-teil). Die Dialogzeile sagt «passen hier nicht» ohne Grund in Alltagssprache.
- Meldungen siehe B5. Sprache: Deutsch, kein Englisch ausser den Id-Wörtern in den Daten (nicht sichtbar).
- Zeitbilanz (gemessen): «12 Min. verplant in 1 Auftrag.», Sollzeit optional (`doc.sollMinuten`), «Je Seite». Leer: «Im Dokument steht keine Zeitangabe.»
- Lernziele-Dialog (gemessen): «Noch keine Lernziele. Schreibe oben eine Zeile je Lernziel.» Beschreibung: «Ein Lernziel gilt als abgedeckt, wenn seine Nummer im Text steht oder mindestens die Hälfte seiner Stichwörter. Das ist ein Hinweis und kein Beweis». Ehrlich, gut.

---

## 3. Alltagssprache: Liste mit Fundort und Vorschlag

| # | Fundort | Wortlaut | Problem | Vorschlag |
|---|---|---|---|---|
| 1 | 59-kasten.js:101 (f04) | «Text im Dialog eingeben (Enter oder Doppelklick)» | im Lernenden-Vorschau sichtbar, technisch | «Hier schreiben» (Bearbeiten); in Lernendensicht ausblenden |
| 2 | 17-panel.js:~228/240 (f05) | «Bei den geprüften Punkten gibt es keine Hinweise. Geprüft werden: … Prüfregeln» | Prüfregeln stehen als geprüft, laufen aber nicht (B5) | «Geprüft: … Die Prüfregeln für Aufgaben laufen nur, wenn du sie unter Überprüfen > Prüfregeln anschaltest.» oder wirklich mitlaufen lassen |
| 3 | Export-Fenster (f05) | «Welche Fassung? Alles / Lehrperson / Lernende» + «Die Dateien enthalten beide Fassungen zusammen …» | «Fassung» ist Jargon, «Alles» mehrdeutig (B2) | «Für wen ist die Datei? Für Lernende (ohne Lösungen) / Für mich (mit Lösungen)» |
| 4 | 16-rahmen.js:~366, Dialog «Neues Dokument» | «Basix Pro (Original)», «(Kontrastierend, anderes Design)», «(Ähnlich)», «(eigenes Design)» in 55 Optionen | Fachjargon aus Design-Sicht; 55 Einträge in einer Auswahlliste; Müdigkeit | Gruppen «Arbeitsblatt / Dossier / Brief …» mit Vorschaubild, Wörter «ähnlich/kontrastierend» streichen |
| 5 | Dialog Neues Dokument | «Dokument (A4)» / «Präsentation (16:9)» | kein Plakat, kein Lernpfad, kein Lernkontrolle-Hinweis (B4, B8) | Weitere Arten oder Hinweis «Plakat: gibt es nicht» in Hilfe |
| 6 | Seitenliste (f02, 06-modell.js:14) | «Ohne Titel / Textseite» | «Textseite» ist Layoutname, «Ohne Titel» klingt wie Fehler | «Seite 1» als Titel und kein Layoutname bei Textseite |
| 7 | 10d-fluss.js:184, 404 | «Übersatz: … Absätze passen nicht mehr in die Kette. Rahmen grösser machen oder einen Rahmen anhängen.» / «… in die Rahmenkette (Übersatz)» | Satzer-/Entwicklerwort, «Kette», «Rahmen» | «Auf Seite 2 passt der Text nicht mehr. Mach das Textfeld grösser oder füge eine neue Seite an.» |
| 8 | 31-vault-suche.js, Panel «Vaults» (gemessen) | «Vaults – Die Vault-Suche gibt es nur in der installierten App auf dem Mac.» | «Vault» ist Obsidian-Wort; im Browser tote Leiste | «Notizen-Suche» (Name im Panel), im Browser Panel ausblenden |
| 9 | 17-panel.js (Claude-Hilfen, gemessen) | «Claude ist hier nicht verfügbar. Diese Hilfe braucht das Internet und deine Anmeldung bei Claude.» | ehrlich; wiederholt sich im Panel mit 4 Hilfeblöcken, die man nicht nutzen kann | Hilfeblöcke ausblenden, wenn nicht verfügbar |
| 10 | Statusleiste (f01, f02) und Bibliothek (f01) | «Nur in diesem Browser gespeichert» steht 2x gleichzeitig (Chip oben rechts und Statusleiste) | doppelt; Folge unklar | «Gespeichert nur auf diesem Gerät. Exportiere eine Projektdatei, damit nichts verloren geht.» einmal, mit Knopf |
| 11 | 56-fassung.js:296 (f14) | «Wählst du sie als «Nur Lehrperson», sehen Lernende im Satz nur eine Linie und ganze Absätze gar nicht.» | verständlich, aber «Fassung» und «Satz» (Satzteil vs. Textsatz) | «Wenn du etwas auf «Nur Lehrperson» stellst, sehen Lernende dort eine Lücke (Linie)» |
| 12 | Lernpfad Toasts (gemessen) | «Das gibt es nur im Lernpfad-Dossier.» (in normalem Dokument beim Befehl lp.seite.neu, 2x gestapelt) | doppelter Toast, Lehrperson hat den Befehl nie gerufen (Suche) | Befehle ausblenden statt Toast |
| 13 | 59-kasten.js einfuegen | «Diesen Baustein gibt es nicht.» | wird bei Bedienfehler nie auftreten, bei Skript | ok |
| 14 | Prüfregel-Meldungen (B5) | «O Teil 1, A1, Schritt 2 …», «K6 …», «pruefregeln 3» | Kürzel, Entwicklerwort, Fehlschreibung «pruefregeln» ohne Umlaut sichtbar | siehe B5 |
| 15 | 80-pruefregeln.js:674 | «Je Seite: Seite 2 12 Min..» | Satzfehler | «Je Seite: Seite 2 = 12 Min.» |
| 16 | Kasten-Arten (59-kasten-daten.js) | «Hinweis weiter», «Skala», «Teil», «Ankerfall», «Kette», «Kacheln», «Auftragskopf» | Fachwörter, ohne Erklärung im Menü (kein Hinweistext wie im Lernpfad) | Kurzhinweis je Art im Menü wie beim Lernpfad («hinweis»-Feld) |
| 17 | Lernpfad Lösungs-Vorlage (59-lp-einfuegen.js:437) | «Lösung zu einem Auftrag, nur Lehrperson und Anhang» | verspricht «nur Lehrperson», hält es nicht (B1) | Nach Fix B1 belassen, sonst streichen |
| 18 | Hinweis (gemessen, Export Lernpfad) | «Das Dokument hat 4 Seiten, aber keine Überschrift … Formatvorlage «Überschrift 1»» | passt nicht zum Lernpfad (Überschriften stehen als Bausteine) | im Lernpfad unterdrücken |
| 19 | Leere Präsentation (f31) | «Titel eingeben» / «Text eingeben», 1 Hinweis-Punkt: «Folie 1: Die Folie hat keinen Titel. Schreibe einen kurzen Titel. Lesende mit Vorleseprogramm finden Folien sonst nur durch Durchblättern.» | gut, nur sofort beim Anlegen ein Alarm (Hinweisdot rot «1») | Hinweis erst nach Verlassen der Folie |
| 20 | Rahmen/Block-Wörter | «Rahmen» in 320 Textzeilen, «Block» 154, «Modell» 77 (grep in 1x-, 2x-, 3x-, 5x-, 6x-Dateien, nicht alles sichtbar) | gelesen, nur Stichprobe; Anzeige «Rahmen» für Textfeld/Bild | Stichprobe Auftraggeber: Wörterliste (aenderungen/wortliste.html laut STAND) abgleichen |
Leere Zustände gemessen: Bibliothek leer «Noch kein Dokument – Lege ein Dokument (A4) oder eine Präsentation (16:9) an und schreib direkt los.» (gut, f01). Leeres Dokument «Hier schreiben» (gut). Leere Präsentation «Titel eingeben / Text eingeben» (gut). Lernziele «Noch keine Lernziele» (gut). Zeitbilanz «Im Dokument steht keine Zeitangabe.» (gut). Hinweise-Panel: «Bei den geprüften Punkten gibt es keine Hinweise.» (siehe 2). Leere Plakatseite: nicht prüfbar, Plakat [GIBT ES NICHT]. Englisch in der Oberfläche: nur «Vault», «Basix Pro/Keynote/Workshop/Newsletter/Handout/Flyer/Newsletter» in Vorlagennamen (gemessen), kein englischer Fehlertext gefunden.

---

## 4. Tabelle der Altzahlen

| Altzahl / Behauptung | Befund | Beleg |
|---|---|---|
| «34 Bausteine» | **[GIBT ES NICHT]** als 34. Gemessen: Lernpfad 28 Arten (Text 11, Seitenaufbau 6, Aufgaben 7, Gestaltung 4), Kasten 24 Arten, Vorlagen 16. Keine Summe ergibt 34 (28+24=52, 28+6 Sonderarten=34 ist spekulativ, **vermutet**, nicht belegt) | `LW.lpEinfuegen.arten().length=28`, `LW.kastenDaten.arten.length=24`, `LW.lpEinfuegen.vorlagen().length=16` |
| «9 Werkzeuge» | **[GIBT ES NICHT]** als Zahl im Code oder Doku (grep `9 Werkzeug`, `neun Werkzeug` in *.md und src/js: 0 Treffer). Gemessen: 7 Bereiche in der rechten Leiste (Eigenschaften, Hinweise, Formatvorlagen, Auswahl, Verlauf, Claude-Hilfen, Vaults); Zeichenwerkzeuge links ca. 17 Symbole (f02, nicht gezählt) | `LW.bereiche.liste('rechts')` |
| Schichten «Erstellen / Lernende / Lösung» | **[GIBT ES NICHT]** so. Es gibt 2 Modi «Bearbeiten» und «Vorschau Lernende» (`LW.zustand.modus`) und die Fassungen «lehr/lern/alle» (07-dossier.js F.wahl). «Lösung» ist keine Sicht | 16-rahmen.js:217 `setzeModus`, 07-dossier.js:411 |
| Lernziele (Feld/Baustein) | **[TRÄGT]** teilweise: `doc.lernziele` (Dialog «Lernziele», Abdeckung nach Nummer/Stichwort, 100 max.), Kasten «Lernzielleiste» (Nummer, K-Stufe, Text), Lernpfad «Lernziel» (props.nummer, props.k, props.text) | 80-pruefregeln.js:23, 59-kasten-daten.js, 59-lp-einfuegen.js ANFANG.lzbar |
| K1–K6 | **K6 [GIBT ES NICHT].** Nur K1 bis K5 (Dokumentkopf «K1 bis K5», `K([1-5])`, Tooltip «Die K-Stufe geht von K1 bis K5.»). «K6» ist ein Regelbuchstabe | 59-sonderbausteine.js (kStufe), 80-pruefregeln-lp.js:605, daten `buchstabe: "K6"` |
| K-Stufen mit Verben | **[TRÄGT]** im Regelsystem (Operator -> K-Stufe, 54 Einträge), aber keine Anzeige für die Lehrperson | 80-pruefregeln-daten.js:77 |
| Zeitbedarf / Zeitbilanz | **[TRÄGT]**: Kasten «Auftragskopf» (Feld Zeit), Absatz «<n> Min.», Regel «5-Minuten-Schritte», Dialog «Zeitbilanz» mit `doc.sollMinuten`. Gemessen: «12 Min. verplant in 1 Auftrag». Keine Zeit je Schwierigkeit, keine Summe je Teil sichtbar ausser Regel «Lernzeit minus Reserve» | 80-pruefregeln.js:661ff |
| Lösungsbausteine | **[TRÄGT]** nur für Kasten (7 Arten mit Feld «Lösung»: kq, notes, steps, list, refl, schneller, ticktable). **[LÜCKE]** im Lernpfad (B1) | 59-kasten-daten.js teile.loesung |
| Fassung lehr/lern | **[TRÄGT]** (Seite, Rahmen, Block, Text). Gemessen funktioniert Seitenfassung im Lernpfad nach Zuweisung | 07-dossier.js F.filtere |
| Vorschau Lernende | **[TRÄGT]** für Kasten und Seiten mit Fassung; **[LÜCKE]** bei Lernpfad-Lösungsseite ohne Fassung; Platzhalter sichtbar (B3) | gemessen f04, f12, f15 (nicht angesehen: f15) |
| Prüfung vor dem Export | **[NUR MOCKUP]**: «Vor dem Export beheben» existiert (17-panel.js:435), wird aber von keiner Prüfregel gefüllt; Prüfregeln laufen nur im Dialog, Standard aus | gemessen f05 |
| Vault-Einbindung | **[NUR MOCKUP] (im Browser)**: 3 Vaults BFS/Didaktik/Aufgaben, nur Mac-App, «Nichts hier ist in der echten App geprüft» | 31-vault-suche.js:1-8, gemessen Panel-Text |
| Lernkontrolle | **[GIBT ES NICHT]** | siehe B4 |
| Plakat | **[GIBT ES NICHT]** (nur Design «Plakativ», kein Format) | siehe B4 |
| Schwierigkeit | **[GIBT ES NICHT]** als Feld/Auswahl (Treffer «Schwierigkeit» nur in Wortlisten, 6x in 1 Datei) | grep |
| Zeitbedarf je Aufgabe | **[TRÄGT]** teilweise: Feld «Zeit» im Auftragskopf (Kasten) bzw. «Zeit und Sozialform» (Lernpfad); freie Eingabe, nur Regel prüft Raster | gemessen: «12 Min.» -> Befund Z |
| Schwierigkeit gegen K-Stufe | **[GIBT ES NICHT]** (keine Beziehung; Regeln prüfen nur K-Reihenfolge und Operator-Stufe) | 80-pruefregeln.js:377, daten |

---

## 5. Übergang Lernpfad -> Lernkontrolle -> Plakat (Kurzfassung)
- Lernpfad -> Lernkontrolle: kein Weg ausser Kopieren (Bibliothek «Kopie anlegen», «Klassenkopie») und Neutippen. Kein Aufgabenpool, keine Punkte, keine Summe. [GIBT ES NICHT]
- Lernkontrolle -> Plakat: weder Lernkontrolle noch Plakat als Art; Plakat nur über Seitenformat und freie Rahmen von Hand (A3/A2-Formate fehlen im Code; ob «Seite einrichten» ein freies Mass erlaubt, nicht geprüft: **ungeprüft**).
- Material wiederverwenden: Vorlagenpakete (Design), Seitenvorlagen (Lernpfad-Seiten), Vault-Suche (nur Mac). Textbausteine «Textbaustein einfügen» (82-autotext.js) laut Band vorhanden, nicht gemessen.

## 6. Nicht geprüft / Grenzen
- Word- und PowerPoint-Export auf Lösungen: nur gelesen, nicht gemessen.
- Foto f15 (Vorschau nach Fassung) nicht angesehen; Aussage aus DOM-Messung (0 Lösungstreffer, 3 Seiten).
- Lernpfad-Layout im Test ohne Design-CSS (Texte überlagert, f10/f12); Befund betrifft Inhalt, nicht Layout.
- Mac-App (Vault, Drucken), Claude-Hilfen: nicht prüfbar im Browser.
- Berichte von Subagenten: keine verwendet; alles selbst gemessen oder gelesen.
