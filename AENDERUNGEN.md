# Lernwerkzeug: Änderungsliste der Überarbeitung (28.11.2026)

- **Ausgang:** Live-Fassung 1795804750-fa41 (bytegenau in `original/`).
- **Ergebnis:** `neu/index.html`, veröffentlicht als neues privates Artifact «Lernwerkzeug (Überarbeitung)»: https://claude.ai/artifact/XsghVjfzoCh3rcJJ9DFfLx
- **Umfang:** 103 von 169 Quelldateien geändert, eine neue (`src/css/99b-kontrast.css`). Dein bisheriges Artifact ist unverändert.
- **Einzelberichte je Paket:** Ordner `aenderungen/` (kern, rahmen, band, fach-a bis fach-d, pruefung-kern, pruefung-fach).

Kennzeichnung: **geprüft** = selbst im Browser an der lokalen Kopie ausprobiert. **gelesen** = im Code gegengelesen (zwei unabhängige Prüfer), nicht im Browser ausprobiert.

## A. Orientierung, Abläufe, Wörter

| Nr. | Stand | Was sich geändert hat | Warum | Prüfung |
|---|---|---|---|---|
| A1 | umgesetzt | Ansicht heisst überall «Export», Hauptknopf «Exportieren»; «Als PDF / Word-Datei / PowerPoint speichern»; hereinholen heisst «übernehmen» | Eine Sache, ein Wort | geprüft |
| A1 | nicht geändert | «Fassung» (zwei Bedeutungen) bleibt | Dein Fachwort; Umbenennen wäre dein Entscheid | – |
| A2 | umgesetzt | «noch gespielt», «Etappe», «Artefakt», «Basic Skills Studio» aus sichtbaren Texten entfernt. Der Ordnername «Lernwerkzeug-Artefakt» der App bleibt (wäre eine Datenänderung) | Innensprache verwirrt | gelesen |
| A3 | umgesetzt | Feld «Befehle suchen ⌘K» im Kopf, in jeder Ansicht | 43 Befehle waren nur über ⌘K erreichbar | geprüft |
| A4 | umgesetzt | «⋯»-Knopf an jeder Seitenkarte (Neue Seite danach, Duplizieren, Nach oben/unten, Löschen) | Vorher nur Rechtsklick | geprüft |
| A5 | umgesetzt | Knopf «Neue Seite» bzw. «Neue Folie» im Reiter «Einfügen» | Fehlte im Menüband | geprüft |
| A6 | umgesetzt | Toter Knopf «Änderungen» entfernt; immer gesperrter Eintrag «Einfügen» im Rechtsklick-Menü entfernt | Knöpfe ohne Wirkung | geprüft (Band), gelesen (Menü) |
| A7 | umgesetzt | Umschalter heisst «Vorschau Lernende»; Hinweisstreifen mit «Zurück zum Bearbeiten» | Modus war unerklärt | geprüft |
| A8 | umgesetzt | Titel im Kopf ist ein Menü «Dokument»: Umbenennen, Kopie für neue Klasse, Lernsituation setzen, Sichern und Fassungen, In den Papierkorb | Dokumentbefehle standen im Reiter «Export» | geprüft |
| A9 | umgesetzt | Reiter «Export»: Gruppe «Speichern als» (PDF, Word, PowerPoint, Projektdatei) und «Übernehmen» (Word, PowerPoint, HTML-Dossier, Projektdatei) | Speichern und Übernehmen waren gemischt | geprüft |
| A10 | umgesetzt | Band zeigt nur Werkzeuge der Dokumentart (A4: keine Folienformate, Master, Layouts, Foliennummern; Präsentation: kein Quer/Hoch, keine Kopf- und Fusszeile) | Graue Knöpfe ohne Nutzen | geprüft (A4) |
| A11 | umgesetzt | Hauptknöpfe mit Beschriftung (z. B. Tabelle, Bild, Form, Bausteine, PDF, Word, PowerPoint). Reiter «Start» ohne, die Zeile ist voll | Symbole allein waren schwer zu finden | geprüft |
| A12 | umgesetzt | Kopfknopf, ⇧⌘E, Schiene und Befehlssuche öffnen dieselbe Ansicht «Export»; Karten dort und Band-Knöpfe rufen dieselben Befehle | Fünf Eingänge mit fünf Verhalten | geprüft |
| A13 | umgesetzt | Seitenleiste, Panel, Schiene und Band-Klappe merken ihren Zustand; Griffe und Laschen 24 px breit | Zustand ging beim Neuladen verloren | gelesen |
| A14 | umgesetzt | «Funktionen» steht als «Funktionsverzeichnis» im Hilfe-Menü, nicht mehr in der Schiene | Bau-Verzeichnis, kein Arbeitsort | geprüft |
| A15 | umgesetzt | «Editor» und «Export» sind ohne offenes Dokument gesperrt, mit Grund | Führten ins Leere | geprüft |
| A16 | umgesetzt | Nur noch ein «?» (im Kopf); Seitenzahl bleibt in Status- und Zoomleiste | Doppelte Zugänge | geprüft |

## B. Zustände und Rückmeldung

| Nr. | Stand | Was sich geändert hat | Warum | Prüfung |
|---|---|---|---|---|
| B1 | umgesetzt | Neuer Baustein für Fehlertexte: was ging nicht, Grund in einfachen Worten, was tun. Kein technischer Rohtext mehr in Meldungen | Rohtexte halfen nicht weiter | geprüft (Baustein), gelesen (Module) |
| B2 | teilweise | Fortschrittsmeldung bei PDF, Broschüre, Word, PowerPoint, Importen, PDF-Werkstatt, Seriendruck, Projektdatei, Handzettel, Rechtschreibung, Vergleich. Doppelstart-Schutz, wo er fehlte. Ohne Prozentanzeige beim Export (die Module melden keinen Zwischenstand) und ohne Abbrechen | Vorher feste Texte ohne Ende | geprüft (PDF, Word, PowerPoint) |
| B3 | teilweise | Nach Löschen kommt eine Meldung mit «Rückgängig»: Seite, Objekt, Tabelle, Zeile, Spalte, Formatvorlage, Fussnote, Baustein, Kommentar und weitere. Nicht bei Medien, Übergang, Textbaustein (laufen nicht über den Verlauf) | Vorher teils still, teils nur «⌘Z» | geprüft (Seite) |
| B4 | umgesetzt | Speicherfehler als stehende Meldung mit «Erneut versuchen»; Warnung beim Schliessen des Tabs bei ungespeichertem Stand (nicht in der installierten App) | Fehler blieben leise | gelesen |
| B5 | umgesetzt | Leertext der Hinweise sagt, was geprüft wurde; «Du kannst exportieren» entfällt | Falsche Sicherheit | geprüft |
| B6 | zurückgestellt | Weitere Prüfer als Hinweisquellen | Greift in die Prüflogik ein | – |
| B7 | umgesetzt | Nach Export und Import Knopf «Bericht zeigen» mit allen Hinweisen; der Lernpfad-Import zeigt seinen Bericht | Hinweise wurden gekürzt oder verworfen | gelesen |
| B8 | teilweise | Einheitlicher kleiner Leerzustand in rund 15 Listen und Dialogen. Nicht in Gliederung, Linkliste, Verweiszielen | Zehn verschiedene Formen | gelesen |
| B9 | umgesetzt | Dialoge: Anzeige = «Schliessen»; Eingabe = «Abbrechen» + Verb. Rund 45 Eingabedialoge fragen vor dem Verwerfen. Bei endgültigem Löschen steht der Fokus auf «Abbrechen» | Uneinheitlich, Eingaben gingen verloren | gelesen |
| B10 | umgesetzt | Meldungen nennen die Grenze, die der Code prüft (Projektdatei 54 MB, ohne Kennwort 40 MB) | Text und Prüfung stimmten nicht | gelesen |
| B11 | umgesetzt | Word-Export rät nicht mehr zur Internetverbindung, sondern zum Neuladen | Der Rat war falsch | gelesen |
| B12 | zurückgestellt | Auto-Speichern im HTML-Dossier «Original» | Ändert das Speicherverhalten deiner Daten | – |

## C. Barrierefreiheit

| Nr. | Stand | Was sich geändert hat | Prüfung |
|---|---|---|---|
| C1 | umgesetzt | Kleines Fenster scrollt vertikal statt abzuschneiden | gelesen |
| C2 | umgesetzt | Kontrastmodus (neue Datei `99b-kontrast.css`) | gelesen |
| C3 | umgesetzt | Befehlssuche sagt Auswahl und Trefferzahl an | geprüft (Attribute) |
| C4 | umgesetzt | Fokus nach Ansichtswechsel auf Überschrift bzw. Arbeitsfläche | geprüft |
| C5 | umgesetzt | Sprungmarke «Zum Inhalt springen» führt in jeder Ansicht zum Inhalt | gelesen |
| C6 | umgesetzt | Meldungen bleiben länger (5 s plus Lesezeit), pausieren bei Maus und Fokus; Fehler bleiben stehen | geprüft |
| C7 | umgesetzt | Speicherstatus wird nicht mehr bei jeder Tipppause angesagt | gelesen |
| C8 | umgesetzt | Namensschilder schliessen mit Esc | gelesen |
| C9 | umgesetzt | Reiter sind mit ihrem Inhalt verbunden | geprüft |
| C10 | umgesetzt | Aktiver Werkzeugknopf in Sand, Linien kräftiger | gelesen |
| C11 | umgesetzt | Keine Schrift unter 12 px in der Oberfläche; Statuszeile 28 px; Schiene 76 statt 70 px breit | geprüft (gemessen) |
| C12 | umgesetzt | Schalter «Ruhiger Modus» und «Deckende Flächen» im Hilfe-Menü | geprüft (Menü) |
| C13 | umgesetzt | Editor hat eine Hauptüberschrift, Panel-Kacheln die richtige Ebene | geprüft |
| C14 | zurückgestellt | Umstellung auf `rem` | – |

## D. Aussehen und Geschmeidigkeit

| Nr. | Stand | Was sich geändert hat | Prüfung |
|---|---|---|---|
| D1 | umgesetzt | Ansichten, Menüs und Reiter der Seitenleiste blenden weich | geprüft (Menü) |
| D2 | umgesetzt | Hover 180 ms ohne Nachschwingen, Gleiter und Dialog 450 ms, Zeilen und Karten wachsen nicht mehr | Geschmack: bitte ansehen |
| D3 | teilweise | Auswahlkarten in Dialogen reagieren einheitlich. Nicht bei den kleinen Knöpfen für Formelbausteine und Sonderzeichen (wurden dadurch zu gross) | gelesen |
| D4 | umgesetzt | Werkzeugleiste: runde Knöpfe, aktiv in Sand | gelesen |
| D5 | umgesetzt | «Aus» mit einem Wert, Fokus-Abstand vereinheitlicht | gelesen |
| D6 | teilweise | Neue Tokens für Dauern, Ebenen, Symbolgrössen, Schatten. `--r-m` bleibt ungesetzt, sonst hätte sich der Kasten auf dem Papier verändert | gelesen |
| D7 | umgesetzt | Inter steht vor der Systemschrift; kleinste Stufe 12 px | geprüft |
| D8 | teilweise | Abweichende Regeln einzelner Module an den Kern angeglichen, wo sie dasselbe taten | gelesen |
| D9 | teilweise | `--x/--y` erben nicht mehr. `--lx/--ly` bleiben, sonst wäre das Kantenlicht aus | gelesen |
| D10 | umgesetzt | Dokumentfläche ohne Unschärfe und Brechung; Hintergrund pausiert nach 60 s Ruhe | gelesen |
| D11 | nur geprüft | Der Dialog dunkelt per Filter ab. Umbau auf einen Schleier ist nicht gemacht, weil er das Zurückweichen der Oberfläche verändert | – |
| D12 | umgesetzt | Baustein «lädt» (mit B2) | geprüft |
| D13–D15 | zurückgestellt | Zoom-Umbau, Brechungskarte, Farbe des Nebentexts | – |

## Von den Gegenprüfern gefunden und behoben (14)

Rückgängig nahm nach einem gescheiterten Löschen einen fremden Schritt zurück (Seite, Formatvorlage). Erfolgsmeldung trotz abgebrochenem Speichern (Projektdatei, Seriendruck). Doppelte Sätze in Fehlertexten. Kasten auf dem Papier 8 statt 6 px rund. Druck mit abgeschnittener Dokumentfläche. Werkzeugtasten V/T/U/H/Z nach Klick auf eine leere Stelle ohne Wirkung. Falscher Zustand am Menüknopf bei schnellem Neuöffnen. Zu grosse Knöpfe bei Formelbausteinen und Sonderzeichen. Doppelte Erfolgsmeldung beim Speichern. Abgeschnittene Beschriftung «Bibliothek» in der Schiene. Lineal-Text 11 px.

## Offen und nicht geprüft

- Nicht geprüft: Bildschirmleser, Kontrastmodus, Druck, Vorführung, installierte App, Import von Word/PowerPoint/HTML, Lernpfad-Dossiers, Claude-Hilfen im echten Artifact.
- Vermutet, nicht bestätigt: Im Symbole-Dialog fragt Esc nach blossem Suchen «Eingaben verwerfen?». Bei mehr als 5 Meldungen verschwindet eine stehende Speicherfehler-Meldung (die Statuszeile zeigt den Fehler weiter).
- Der Dialog «Neues Dokument» fragt nicht vor dem Verwerfen (ein Feld, bewusst gelassen).
- Befehle ohne sichtbaren Zugang (nur Befehlssuche oder Doppelklick): u. a. Video aufnehmen, schwebendes Fenster, Laserpunkt, Silbentrennung einzeln, eigene Wörter, Bild ersetzen/drehen.
- Deine Quelle (src mit Bauskript) liegt nicht auf diesem Mac. Die Änderungen stehen in `src/` dieses Ordners und müssen dorthin zurückgetragen werden; `diff -ru src-original src` zeigt sie vollständig.

## Weitere Ideen (nicht umgesetzt)

Vorschaubilder und Sortierwahl in der Bibliothek, Dateien per Ziehen übernehmen, Panel unter 1280 px automatisch schwebend, Dialog «Wo wird gespeichert?» mit allen Grenzen, gemeinsamer «Zeigen»-Sprung für alle Prüfer, Tastenkürzel je nach System, Ursache bei kaputter Folie in der Vorführung.

## Runde 4 (28.11.2026): Prüfung und Korrekturen

- Werkzeugleiste: Bei niedrigem Fenster werden Knöpfe kleiner, zuletzt lässt sich die Leiste rollen; alle elf Materialknöpfe bleiben erreichbar (`58-werkzeugleiste.css`).
- Schmales Fenster: Bei 800 px Breite ist die Seite ganz sichtbar, die Seitenleisten werden schmaler (`10-rahmen.css`, `33-flaeche.css`, `60-kern.css`).
- Vorlagen-Fenster: Präsentationskarten sind bei offenem Dokument nicht mehr blass; der Hinweis «passt nicht» und die Sperre beim Anwenden bleiben (`68b-vorlagenpakete.css`).
- Folien: Platzhalter-Hinweise in Grösse und Farbe des Feldes, gedämpft; der Streifen «zu voll» erscheint nicht mehr bei leeren Feldern (`10-editor.js`, `40-seite.css`, `94-master.css`, `40-export-pdf.js`).
- Tabellen, Kästen, Kopf- und Fusszeile stehen in der Schrift der Vorlage, im Editor und im PDF (`06-modell.js`).
- Icons: Die Zahl am Reiter zählt wie das Fenster (22 426) (`98b-material.js`).
- Bioicons, Openclipart, Open Peeps: Teilnummern der Suchdateien korrigiert, Bauprogramm `figuren_lib.py` ebenso.
- Testdatei `material-bau/werkzeug/test-kern.js` an die entfernten Lizenz-Befehle angepasst.

## Runde 6 (28.11.2026): Lernpfad frei gestalten, Vaults, Objekte

Hochgeladen als Version 1795847583-c3d1 (nur index.html geändert).

- Übernahme «Frei gestalten» (49-lp-frei.js): Dossier wird in einzelne Rahmen zerlegt (Text, Bilder, Felder, Flächen, Gruppen, gesperrter Seitenhintergrund). Im Browser geprüft mit LS 1.05 (115 Seiten).
- Rahmen gestalten (13c-rahmenstil.js): Füllung, Kontur, Ecken, Deckkraft, Innenabstand, senkrechte Lage; Gestaltung kopieren/einfügen. Im Browser geprüft.
- Objekte (13-objekte.js): Gruppieren, Sperren, Kopieren/Einfügen, Auswahlrechteck, Drehgriff. Nur Logiktest (83/83) und kurz mit der Maus.
- Vaults-Reiter (31-vault-suche.js): BFS, Didaktik, Aufgaben (BKU1). Logiktest 70/70; funktioniert nur in der Mac-App, ungeprüft.
- PDF (40-export-pdf.js): Rahmenstil, Bildlage, SVG als Vektor, Auswahlknöpfe, Felder. Logiktest 45/45, im Browser geprüft.
- Korrektur: Daumenregister ohne Schrift im PDF. Ursache: Die Übernahme legte die Fläche eines gedrehten Reiters nochmals ungedreht über den Text. Behoben in 49-lp-frei.js (Seite 2 und 17 im PDF geprüft).
- Korrektur: Feldkästen schnitten ihre Legende an (Seite 17). Ursache: Legende wurde erst nach dem Feld übernommen. Neuer Nachlauf je Seite kürzt das Feld bis unter die Legende (im PDF geprüft).
- Befund geklärt: Das Original hat 36 Gruppen von Auswahlknöpfen, das Modell auch 36 (gemessen). Die frühere Zahl 41 war falsch.

## Runde 6b (28.11.2026): Entscheide E10 bis E13

Hochgeladen als Version 1795848044-aaca (nur index.html geändert).

- E11 (49-lp-frei.js): Gliederung nach Teilen. Eine Seite gehört zu einem Teil, wenn ihr aktiver Registerreiter auf eine Opener-Seite zeigt. Opener-Titel Ebene 1, Seitentitel im Teil Ebene 2 (eigene Vorlage «… (im Teil)»). LS 1.05: 5 Opener, 93 Seitentitel darunter; PDF-Lesezeichen verschachtelt (im Browser geprüft). Die Wegweiser-Seiten wiederholen den Teiltitel und stehen darum zusätzlich als Unterpunkt da.
- E12 (vorlagen_bauen.py, 68c-vorlagenpakete-daten.js): «titel» und «abschnitt-titel» der Präsentationsvorlage LS 1.01 haben Ebene 1; gilt für alle 17 abgeleiteten Präsentationsvorlagen. Bereits angelegte Dokumente behalten ihre alten Vorlagen.
- E10 Feldwerte bleiben leer im PDF; E13 Mulberry bleibt gerundet (keine Änderung).
