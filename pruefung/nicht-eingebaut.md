# Was im Ordner liegt und noch nicht im Lernwerkzeug ist

Stand 28.11.2026, etwa 07:00. Nur gelesen, nichts gestartet, nichts im Browser geprüft.

## Zusammenfassung

1. Die grössten Lücken liegen beim Unterrichtsbezug: Lernziele mit K-Stufe aus dem Vault, Aufgaben aus dem Vault als fertige Seite, Filter in der Vault-Suche.
2. Drei Studio-Dossiers (LS 1.05, 2.05, 2.06) liegen als `.bsdoc` im Ordner. Beim Laden einer Projektdatei bietet das Werkzeug diese Endung nicht an.
3. Beim Vorführen fehlen: Bildschirm wach halten, Probelauf, Notizen im Referentenfenster schreiben, Hinweis bei getrenntem Beamer.
4. Beim PDF fehlen die Nachprüfung der fertigen Datei und der Vergleich mit dem letzten Export.
5. Zitat-Einfügen, Absatzmarken und Führungslinien sind eingebaut. In den fünf geprüften älteren Studio-Ordnern liegt kein Dateipfad, den «Studio» nicht hat (Inhalte nicht verglichen).
6. Lernpfad frei gestalten, Auswahlknöpfe im PDF und die drei Vaults sind gerade in Arbeit. Dort kann dieser Bericht schon überholt sein.

Anzahl Zeilen: **22 nicht eingebaut, 14 teilweise, 18 eingebaut.** Eine Zeile fasst oft mehrere kleine Funktionen zusammen. Die Zahlen hängen also vom Zuschnitt ab.

## So liest du die Tabellen

- **gelesen**: Ich oder ein Agent hat die Stelle gelesen. Bei «nicht eingebaut» heisst es: Eine Textsuche in `src/` fand nichts. Das schliesst eine Lösung unter anderem Namen nicht aus.
- **gelesen (Agent)**: nur vom Haiku-Agenten gelesen, von mir nicht nachgeprüft.
- **vermutet**: aus Namen oder Dateiköpfen geschlossen.
- «Eingebaut» heisst: Der Code ist da. Ob er läuft, ist hier nicht geprüft.
- **Aufwand und Nutzen sind immer meine Schätzung (vermutet).**
- Abkürzungen: **S** = `Studio/05 App/studio`, **N** = `Lernwerkzeug-Ueberarbeitung/src/js`. Zeilennummern gelten für den Stand von heute früh. `src/` wird gerade geändert.

## Nicht eingebaut (22), nach Nutzen sortiert

| Nr | Bestandteil | Pfad | was es kann | Stand im Artifact | Aufwand | Nutzen für David |
|---|---|---|---|---|---|---|
| 1 | Reiter «Lernsituation» | S/web/ui/lernsituation.js | Zeigt die Lernziele der Lernsituation aus dem Vault BFS mit K-Stufe (Schullehrplan, Bildungsplan), Zusammenfassung, Fachtexte und Abdeckung. | nicht eingebaut. «Leistungsziel», «Lehrplan», «Bildungsplan» ohne Treffer. Lernziele werden von Hand gepflegt (N/11-seiten.js:421). gelesen | mittel bis gross | **sehr hoch** |
| 2 | Vault-Aufgabe wird Dossierseite | S/web/ui/wissen.js; `Studio/05 App/vault-probe/vault_zu_seite.py` | Zerlegt eine Aufgaben-Notiz in Bausteine, ersetzt einen Auftrag, merkt die Herkunft. | nicht eingebaut. N/31-vault-suche.js:888 fügt nur Text oder Zitat ein. gelesen | mittel | **sehr hoch** |
| 3 | Eigene Studio-Dossiers `.bsdoc` | `Bau/uebernahme-2026-11-25/sicherung-ablage/Dokumente/` | LS 1.05, 2.05 und 2.06 mit Bildern und Änderungsjournal. Vermutlich stecken deine Bearbeitungen aus dem Studio darin. | nicht eingebaut. Projektdatei laden bietet nur `.json` an (N/34-fassungen.js:261). Der HTML-Import erzeugt intern dasselbe Format (N/48-lp-import.js:6). gelesen | klein bis mittel (vermutet) | **hoch** |
| 4 | GB/vG-Übersetzung und Vault-Felder | S/dienst/vault/uebersetzung.py, index.py | Übersetzt Lernsituationen zwischen GB und vG über die Konkordanz. Liest K-Stufe, Sozialform, Zeit, AVIVA, Status. | nicht eingebaut. «Konkordanz» ohne Treffer. gelesen | mittel | **hoch** (Voraussetzung für 1) |
| 5 | Lernweg- und Zeitansicht mit Lektionsplan | KONZEPT Stufe 2 (`Studio/03 Plan/`); Entwurf `Studio/05 App/interface-entwurf/index.html` | Überblick über Teile und Zeit, Lektionsplan nur für dich. | nicht eingebaut. «Verlaufsplan», «Lektionsplan» ohne Treffer. Vorhanden ist nur die Zeitbilanz. gelesen | mittel bis gross | **hoch** |
| 6 | Bildschirm wach halten, Probelauf | S/web/referent/bildschirm.js | Verhindert den Ruhezustand beim Vorführen. Probelauf vor der Lektion. | nicht eingebaut. «wakeLock», «Probelauf» ohne Treffer. gelesen | klein (Wachhalten), mittel (Probelauf) | hoch |
| 7 | Rückfälle beim Beamer | S/web/referent/rueckfall.js, kanal.js | Meldet getrennten Beamer und verlorene Verbindung. Fenster senden ein Lebenszeichen. | nicht eingebaut. «getrennt», «Verbindung», «screenschange» in N/49 und N/71 ohne Treffer. Abgleich geänderter Folien laut N/71-referent.js:10 nicht gebaut. gelesen | mittel | mittel bis hoch |
| 8 | Notizen im Referentenfenster schreiben, verstellbare Trennlinie | S/web/referent/notizen_panel.js, teiler.js | Notizen während der Lektion ergänzen, Bereiche in der Breite ziehen. | nicht eingebaut. Kein Textfeld und kein Teiler in N/71. Schreiben geht im Editor (N/70-notizen.js:54). gelesen | klein bis mittel | mittel |
| 9 | PDF-Nachprüfung | S/dienst/export/pruefungen.py; `Studio/01 Dossier LS 2.05/werkzeuge/check_pdf.py` | Prüft das fertige PDF: Seiten, A4, Felder, Feldnamen, Links, Schriften. | nicht eingebaut. Beim Export gibt es nur Hinweise, zum Beispiel zu fehlenden Bildern (N/40-export-pdf.js:1135). gelesen | mittel | hoch |
| 10 | PDF-Vergleich mit dem letzten Export | S/dienst/export/vorversion.py, vergleich.py; `compare_pages.py` | Vergleicht Seite für Seite als Bild. | nicht eingebaut. «Vorversion» ohne Treffer. N/93-vergleich.js vergleicht Dokumente, nicht PDF-Seiten. gelesen | mittel bis gross | mittel |
| 11 | Schreibweisen vereinheitlichen | S/web/funktionen/schreibweisen.js | Findet ein Wort in mehreren Schreibweisen und setzt eine durch. | nicht eingebaut. «Schreibvariante», «Schreibweisen vereinheitlich» ohne Treffer. gelesen | klein | mittel |
| 12 | Abschnitte, Seitenzahlformate, Kolumnentitel, Farbmarken | S/web/funktionen/seiten.js | Römische Zahlen je Abschnitt, laufende Kopfzeilen, sieben Farbmarken für Seiten. | nicht eingebaut. Suche ohne Treffer; N/51-kopffuss.js hat Kopf, Fuss, Seitenzahl. gelesen | mittel | mittel (lange Dossiers) |
| 13 | Glossar und Literatur automatisch | KONZEPT Stufe 2; Vault `BFS/40 Begriffe` | Glossar aus den Begriffsnotizen, Literaturverzeichnis. | nicht eingebaut. «40 Begriffe» ohne Treffer. Vorlagen «Glossar» und «Literatur» sind leer zum Ausfüllen (N/69-seitenvorlagen-daten.js:66, :68). gelesen | mittel | hoch |
| 14 | Careum-Seitenbilder und QV-Aufgaben | KONZEPT Stufe 2; Vault `BFS/30 QV-Aufgaben` | Buchseiten als Bildquelle, QV-Bezug zu Aufträgen. | nicht eingebaut. Suche ohne Treffer. gelesen | mittel bis gross | mittel (Rechte an Buchbildern selbst klären) |
| 15 | QR-Codes | KONZEPT Stufe 2 | QR-Code ins Blatt setzen. | nicht eingebaut. «QR-Code» ohne Treffer. gelesen | klein | mittel |
| 16 | Bild aus der Zwischenablage einfügen | S/dienst/assets_schreiben.py | Kopiertes Bild direkt einfügen. | nicht eingebaut (vermutet). Keine Stelle liest Bilddateien aus der Zwischenablage; N/10-editor.js liest Text und HTML. | klein | hoch (Alltag) |
| 17 | Breite eines Bausteins ziehen | S/web/ui/bausteingroesse.js | Griff und Menü für Breite und Grösse im Textfluss. | nicht eingebaut. «breite_pct», «baustein.masse» ohne Treffer. Freie Rahmen und Bilder haben eigene Griffe. gelesen | mittel | mittel (die laufende freie Gestaltung kann das teils ersetzen) |
| 18 | Datum einfügen | S/web/funktionen/sonderzeichen.js | Heutiges Datum als Text. | nicht eingebaut, steht so im Dateikopf (N/94-sonderzeichen.js:5). gelesen | klein | klein |
| 19 | Einführung beim ersten Start | S/web/ui/einfuehrung.js | Sechs Schritte «Willkommen». | nicht eingebaut. «Willkommen», «Erste Schritte» ohne Treffer. gelesen | klein | klein |
| 20 | Dateien in die Bibliothek ziehen, Vorschaubilder, Sortierwahl | `analyse/0-vorschlagsliste.md` «Weitere Ideen» | Bequemere Bibliothek. | nicht eingebaut. Kein «drop» in N/16 und N/41. gelesen (Vorschaubilder und Sortierung: gelesen (Agent)) | mittel | mittel |
| 21 | Messskripte zum Referentenmodus und Prototyp V5b | `Bau/craft-lesekopie/p3_messlauf.py`, `z12_probe_*.py`; `Referentenmodus/V5b-entwurf/` | Messen den Bildwechsel in Chrome. V5b ist ein Wegwerf-Prototyp mit zwei Fenstern. | nicht eingebaut. gelesen (Agent) | – | klein |
| 22 | Craft-Weg: FigCraft, VectorCraft, PhotoCraft, figcraft-cli, InDesign-Server | `Basic Skills Studio Programm/`, `mcp-servers/adobe-indesign-mcp/` | Pläne für ein Studio auf DesignCraft, ein Befehlszeilen-Programm, ein Server zur Fernsteuerung von InDesign. | nicht eingebaut, kein IDML- oder InDesign-Export. Der InDesign-Server ist laut LICENSE ein fremdes Projekt (gelesen (Agent)). Den DesignCraft-Weg hast du laut Merkzettel am 25.11. gestoppt. gelesen | gross | klein |

## Teilweise (14)

| Nr | Bestandteil | Pfad | was es kann | Stand im Artifact (was fehlt) | Aufwand | Nutzen für David |
|---|---|---|---|---|---|---|
| 23 | Lernpfad-Dossier frei gestalten **(in Arbeit)** | `pruefung/lernpfad/VERTRAG.md`; `Studio/01 Dossier LS 1.05`, `LS 1.05 Lernpfad-Dossier.html` | Jedes Element eines Dossiers verschieben und gestalten, PDF mit Feldern. | teilweise. Import (N/48-lp-import.js:1) und Original-Ansicht (N/35-htmldossier.js) da. «Frei» wird gebaut (STAND.md, Runde 6). gelesen | läuft | sehr hoch |
| 24 | Auswahlknöpfe im PDF **(in Arbeit)** | S/dienst/export/auswahl.py | Pro Gruppe nur eine Antwort. | teilweise: laut VERTRAG.md geplant als Feldart «auswahl». In N/40 beim Lesen noch kein `createRadioGroup`. gelesen | läuft | hoch |
| 25 | Wissensleiste: Filter und Ziehen | S/web/ui/wissen.js, ui/basis/lesefenster.js; KONZEPT Stufe 1 | Filter nach Art, Lernsituation, K-Stufe. Ersetzen per Ziehen. Lesefenster. | teilweise: Suche in drei Vaults mit Vorschau und Einfügen (N/31-vault-suche.js:1, :888). Filter nach Feldern und Ziehen nicht gefunden. gelesen | mittel | sehr hoch |
| 26 | Kasten-Bibliothek: «Bild mit Text», «Wegbild», «Karten» | S/web/zeichnen/bausteine/ | Weitere Bausteine zum freien Einfügen. | teilweise: 24 Kasten-Arten (N/59-kasten-daten.js). «story» und «wegbild» gibt es nur über den Import (N/59-lp-einfuegen.js:122). gelesen | mittel | hoch |
| 27 | Druckfassung mit Schreiblinien | S/dienst/export/druck.py | PDF ohne Felder, in jedem Antwortfeld Linien. | teilweise: Linien für Kästen (N/40-export-pdf.js:420). Für einzelne Ausfüllfelder nicht gefunden. vermutet | klein | hoch |
| 28 | Prüfregeln und Export-Sperre | S/web/regeln/; `UI-Entwurf-C4-2026-11-25/PLAN-UI-C4-INS-STUDIO-2026-11-25.md` | 28 Regeln, Export gesperrt bei Fehlern, Rückfrage «Trotzdem exportieren». | teilweise: Regeln da (N/80-pruefregeln.js, -lp.js, -daten.js; laut Agent alle 28 Kennungen vorhanden, Logik nicht verglichen). Die Wortlaute der Rückfrage fehlen, Verhalten nicht geprüft. gelesen (Agent) | klein bis mittel | mittel |
| 29 | Lösungen je Baustein, Fassungen Kind/MmB, Niveaus | S/web/ui/loesung_editor.js; KONZEPT Stufe 2 | Eigener Lösungseditor, Varianten je Baustein, Gerüst aus der Lernsituation. | teilweise: Lösung im Kasten, Lehr- und Lernendenfassung (N/56-fassung.js, N/71). Varianten je Baustein nicht belegt. vermutet | mittel | hoch |
| 30 | Sicherung und Verlauf | S/dienst/sicherung.py, journal.py; S/web/ui/ablagehinweise.js | Sicherung mit Bildern, Schutz vor Überschreiben mit kaputter Kopie, Journal je Änderung, Warnung bei iCloud-Platzhaltern und Konfliktkopien. | teilweise: automatisches Speichern (N/16-rahmen.js:482), Fassungen (N/34-fassungen.js:333), Sicherungskopie in der App (N/20-app.js:183). Journal und iCloud-Warnung nicht gefunden. gelesen | mittel | mittel bis hoch |
| 31 | Beamer, Publikumsfenster | S/web/publikum/, referent/ | Zweites Fenster nur mit der Folie. | teilweise: Kanal und Beamer-Modul da (N/71-referent.js:1, N/49-beamer.js:1). Laut Dateikopf nur gegen Attrappen geprüft, nie mit zwei echten Bildschirmen. gelesen | mittel (Test am Gerät) | hoch |
| 32 | Weitere Referenten-Bausteine aus dem Katalog | `Referentenmodus/BAUSTEINKATALOG.md` | Lupe, Notizen umkehren, Klassentafel, Arbeitsphasen, Lektionsuhr, Drehbuch, Generalprobe, Fernbedienung. Einstufung (jetzt, später, nie) steht im Katalog. | teilweise: Grundfunktionen da, diese nicht gefunden («Lupe» nur als Zoom im Editor, N/58-werkzeugleiste.js). gelesen (Agent) | gross | mittel (Arbeitsphasen, Lektionsuhr eher hoch) |
| 33 | Offene Punkte der Oberflächen-Prüfung | `AENDERUNGEN.md`, `analyse/0-vorschlagsliste.md` | Fortschritt mit Prozent, Rückgängig überall, einheitliche Leeransichten, gemeinsames «Zeigen», Prüfer an einem Ort, Design-Werte. | teilweise: B2, B3, B8, D3, D6, D8, D9 «teilweise»; B6, B12, C14, D13 bis D15 zurückgestellt (AENDERUNGEN.md). gelesen | je klein bis mittel | mittel |
| 34 | Ideen aus den UI-Entwürfen C3/C4 | `UI-Entwurf-C3-2026-11-25/UI-Baukasten-UX.md`, `UI-Entwurf-C4-2026-11-25/UI-C3-Pruefrunde-Skills.md` | 20 Vorschläge zu Wegen, Wörtern, Rückfragen. Zielte auf das alte Studio. | teilweise: Rückgängig, Fassungen, Ansicht «Lernende» da. Mehrere Wortlaute ohne Treffer. gelesen (Agent) | klein je Punkt | klein bis mittel |
| 35 | PowerPoint-Vorlage vollständig | `analyse/5-vorlagen.md` | Alle 13 Folienlayouts der Vorlage. | teilweise: 5 von 13 (AUFTRAG.md V4). gelesen | mittel | mittel |
| 36 | Kleine Reste: Symbole aus eigenen Ordnern, Schriftliste mit Installationsstand, fremde HTML-Dossiers | S/dienst/symbole.py, schriften.py, import_html/legacy.py | Eigene Symbolordner einlesen, fehlende Schriften melden, Unbekanntes als Original behalten. | teilweise: fester Vorrat (N/64-symbole.js), feste Schriftliste (N/47-direktformat.js:15), vereinfachter HTML-Import (N/48-import-html.js). gelesen (Agent) | mittel | klein bis mittel |

## Eingebaut (18)

| Nr | Bestandteil | Pfad der Herkunft | was es kann | Beleg im Artifact | Aufwand | Nutzen für David |
|---|---|---|---|---|---|---|
| 37 | Zitat einfügen | `Editor-Zitat-Einfuegen/` | Zitat sauber an der Schreibmarke. | N/00b-zitat-einfuegen.js:876, N/10b-zitat-anbindung.js:28 (bis auf den Kopf gleich, gelesen (Agent)). Tests nicht übernommen. | – | hoch |
| 38 | Absatzmarken | `Editor-Zusatzfunktionen/` | Zeigt ¶ und Leerzeichen. | N/60-absatzmarken.js:668. gelesen | – | mittel |
| 39 | Führungslinien | `Editor-Zusatzfunktionen/` | Gleiche Abstände und Grössen einrasten. | N/13b-fuehrungslinien.js:262, :333. gelesen. Die Anleitung nennt noch die alte Schnittstelle (gelesen (Agent)). | – | mittel |
| 40 | Stilsuche inklusive unsichtbarer Zeichen | S/web/funktionen/abfragen.js, unsichtbares.js | ß, Anführungszeichen, Leerzeichen, verborgene Zeichen, Du-Form. | N/81-stilsuche.js:18–26. gelesen. Die Art «leerer Absatz» steht nicht in der Liste. | – | hoch |
| 41 | Rechtschreibung, Autokorrektur, Silbentrennung | S/web/ui/autokorrektur.js | Prüfen beim Schreiben, de-CH. | N/89-sprache-rechtschreibung.js:321, N/88-sprache.js:165. gelesen (Regelumfang nicht verglichen) | – | hoch |
| 42 | AutoText, Sonderzeichen, Zählen | S/web/funktionen/ | Textbausteine mit Kürzel, Zeichenpalette. | N/82-autotext.js:1, N/94-sonderzeichen.js:1, N/33-zaehlen.js:1. gelesen (Kopf) | – | mittel |
| 43 | Gliederung, Verzeichnisse, Verweise, Suchen und Ersetzen | S/web/funktionen/gliederung.js, nummern.js | Lange Dokumente ordnen. | N/54-navigation.js:1, N/32-suchen.js:1, N/53, N/55. vermutet (Neuberechnung nicht geprüft) | – | hoch |
| 44 | Bibliothek mit Papierkorb und «Kopie für neue Klasse» | S/web/ui/bibliothek.js | Gruppieren, filtern, kopieren. | N/41-bibliothek-plus.js:1, :84. gelesen | – | hoch |
| 45 | Lernziele-Abdeckung und Zeitbilanz | S/web/regeln/ | Prüft Ziele und Minuten. | N/80-pruefregeln.js:759, N/11-seiten.js:421. gelesen. Ziele von Hand (siehe Nr. 1). | – | hoch |
| 46 | PDF mit Ausfüllfeldern, Broschüre, Lesezeichen | S/dienst/export/kette.py | PDF für Lernende. | N/40-export-pdf.js:906 und Befehle `export.pdf-formular`, `export.broschuere`. gelesen | – | sehr hoch |
| 47 | Drei Obsidian-Vaults durchsuchen **(in Arbeit)** | S/dienst/vault/ | BFS, Didaktik, BKU1, nur lesen. | N/31-vault-suche.js:1. Laut Dateikopf nie in der echten App geprüft. gelesen | – | sehr hoch |
| 48 | Import Lernpfad-HTML in Bausteine | S/dienst/import_html/ | Port des Studio-Imports. | N/48-lp-import.js:1, N/48-lp-import-arten.js. gelesen (Kopf). Bei LS 1.05 brach «bearbeitbar» ab (STAND.md, Runde 5); Behebung ist Teil von Nr. 23. | – | sehr hoch |
| 49 | PDF-Werkstatt | S/dienst/pdf/ | Fremde PDF ordnen, Felder füllen. | N/43-pdfwerkstatt.js:1. gelesen (Agent) | – | mittel |
| 50 | Referentenansicht, Folienübersicht, Zahlsprung, Lösung auf Klick | S/web/referent/ | Vorführen mit Notizen, Uhr, Stoppuhr. | N/71-referent.js:1, N/15-schau.js:258, :322. gelesen | – | hoch |
| 51 | Word-Import und -Export | KONZEPT Stufe 2 | Word rein und raus (eigener Code statt WordCraft). | N/44-import-word.js:1, N/45-export-word.js. gelesen (Kopf) | – | hoch |
| 52 | Dokumente vergleichen, wiederverwendbare Bausteine | KONZEPT Stufe 2 | Unterschiede zeigen, Bausteine sammeln. | N/93-vergleich.js:1, N/57-bausteine.js:1. gelesen (Kopf) | – | mittel |
| 53 | Formen, Symbole, Diagramme, Schaubilder, Designs, Seitenvorlagen | S/web/design/, zeichnen/ | Gestalten. | N/62, N/64, N/65, N/68, N/69-seitenvorlagen-daten.js, N/84. vermutet (Dateien da; die 36 Formatvorlagen des Studios nicht einzeln verglichen) | – | hoch |
| 54 | Material-Pakete, Bibliotheken, Schriften im Projekt | `Lernwerkzeug-Ueberarbeitung/material`, `lib-neu`, `schriften-neu` | 39 Pakete, eingebettete Bibliotheken. | N/98b-material.js. gelesen (Agent): alle Verweise und Bibliotheken belegt | – | hoch |

## Zum Entscheiden

- **Plan gegen Code:** Der Referentenmodus-Katalog stuft Stift und Laser als «nie» ein, das Werkzeug hat beides (N/75-zeichnen.js, N/78-schwebe.js). Das Studio-Konzept schliesst PowerPoint und Notizen-Kommentare aus, das Werkzeug hat PowerPoint und Kommentare. Das sind frühere Pläne. Ich habe nicht geprüft, ob du sie später geändert hast.
- **Schon entschieden, darum nicht gezählt:** Textordner aus `inhalte` und Karteikarten («eher nicht»), Lernpfad-Ausgabe als HTML oder InDesign (du hast nur PDF gewählt), Lizenzseite (entfernt).
- **Material bewusst weggelassen (STAND.md):** Material Symbols «rounded», Simple Icons, feiner gerundete Mulberry-Bilder.

## Nicht als Bestandteil gezählt

- ZIP-Dateien und ältere Studio-Ordner, `Bau/Basic Skills App` (laut Agent inhaltsgleich mit S, bis auf `.DS_Store`), `craft-lesekopie` ausser den Messskripten, `Bau/Basic Skills Studio App` (leeres Gerüst), Umzugs-Sicherung ausser den `.bsdoc`.
- `Studio 2`: gegenüber «Studio» nur 13 zusätzliche Farbentwürfe (gemessen mit `diff -rq`).
- Alte Oberflächen-Entwürfe, Berichte, Übergaben, Prüfsummen, Einspiel-Anleitungen, Recherche, `04 Logo` (ob die Logos im Werkzeug sind: nicht geprüft).
- Altskripte zum Bauen der Dossiers LS 1.05 und 2.05 (laut Konzept nur noch Quelle).
- Entwickler-Werkzeuge und Tests des alten Studios, Server-Teile des Python-Dienstes.

## Korrigierte Befunde der Haiku-Agenten

Diese Aussagen haben nicht gestimmt und stehen **nicht** so in den Tabellen:

- «Automatisches Speichern fehlt»: falsch, N/16-rahmen.js:482.
- «Unsichtbare Zeichen prüfen fehlt»: falsch, N/81-stilsuche.js:22–25.
- «Kopie für neue Klasse fehlt»: falsch, N/41-bibliothek-plus.js:84.
- «Zahlsprung und Folienübersicht fehlen»: falsch, N/15-schau.js:258, :322.
- «Abdeckung der Lernziele fehlt»: falsch, N/80-pruefregeln.js:759.
- «Nur ein Vault»: überholt, jetzt drei (N/31-vault-suche.js:1).
- «Studio 2 hat die neuere Oberfläche»: nicht bestätigt, `diff -rq` zeigt nur die 13 Entwürfe.
- «Open Peeps zeigt leere Kacheln»: laut AUFTRAG.md P8 behoben.

## Grenzen dieser Prüfung

- Acht Haiku-Agenten haben je einen Bereich gelesen, oft nur Dateiköpfe und Suchtreffer. Ich habe die wichtigen «fehlt»-Aussagen selbst nachgesucht, aber nicht jede Zeile. Was «gelesen (Agent)» heisst, ist nicht nachgeprüft.
- Nicht gelesen: grosse Teile von UEBERGABE.md, Datenmodell-Papiere und Recherche zum Referentenmodus, die HTML-Entwürfe (nur Suchtreffer), Inhalt der `.bsdoc`, `.indd`, `.idml`, ZIP und tar, das Git-Bundle, fast alle Tests.
- Kein Browser, kein Programmlauf. «Eingebaut» sagt nichts darüber, ob es funktioniert.
- In `src/`, `neu/` und `material/` arbeiten gerade andere Agenten.
