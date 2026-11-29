# H2: Widersprüche in Bedienwegen und Namen (Haiku-A2)

Stand: nur gelesen und per Skript gemessen. Keine Datei im Projektordner geändert.
Hinweis zu Methode: Befehlsliste per Skript aus allen `LW.befehl('id', {titel: …})`-Aufrufen (307 Befehle, gemessen; Skript und Ergebnis liegen in diesem Ordner: `befehle.py`, `befehle.json`, `gruppen.txt`). Die Klick-Handler wurden per grep und Lesen der Stellen geprüft (gelesen). Ein Versehen: Ein Hilfsskript hatte zuerst `befehle.json` in `src/js/` geschrieben. Die Datei ist gelöscht; `git status` war danach leer.

Legende Art: A = gleicher Titel; B = zweiter Weg mit eigener Logik; C = ungleiches Wort; D = doppeltes Tastenkürzel.
Legende Beleg: gemessen (Skript) / gelesen (Code) / vermutet / unklar.

---

## A. Gleicher Titel (1 Gruppe)

| Titel | Befehl | Datei:Zeile | Beleg |
|---|---|---|---|
| Abweichungen löschen | `vorlage.abweichungen-loeschen` | src/js/12-text.js:246 | gemessen |
| Abweichungen löschen | `objektformat.abweichungenLoeschen` | src/js/13i-objektformate.js:170 | gemessen |

Zwei Befehle mit gleichem Titel, aber verschiedenem Gegenstand (Vorlage bzw. Objektformat). Ob die Wirkung gleich ist: unklar. Die Ids mischen zudem Stile (`abweichungen-loeschen` mit Bindestrich, `abweichungenLoeschen` in Camel-Case).

Nicht als Widerspruch gezählt: ähnliche Titel mit unterschiedlichem Sinn (Gleiche Breite/Höhe/Grösse; Waagrecht/Senkrecht verteilen; Textfluss ein/aus; Ebene/Lineal ein- oder ausblenden; Textmarker/Textmarker entfernen). Die Skriptliste dazu steht in `gruppen.txt`.

---

## B. Zweiter Weg mit eigener Logik (5 klar, 2 unklar)

1. **Schrift grösser/kleiner am Band-Regler**: src/js/14-band.js:449 (`rund('−', 'Schrift kleiner', -1)` und `'Schrift grösser', 1`) ruft `drehSchritt(d)` (14-band.js:406-409) auf, nicht `LW.fuehreAus`. Der Befehl `text.groesse-plus/-minus` (src/js/14i-band-befehle.js:155-166) läuft über `naechsteGroesse` und `vorlage.groesse`. Schrittweite und Rundung können verschieden sein. Beleg: gelesen; Gleichheit: unklar.

2. **Seite hoch/quer im Panel**: src/js/17-panel.js:176-184 setzt `an.ausrichtung` direkt per `LW.aendern('Seitenformat …')`. Der Befehl `seite.quer` (src/js/69-seitenvorlagen.js:156-163, Titel «Seite drehen (Querformat und Hochformat)») dreht toggle-artig. Das Band nennt es «Quer / Hoch» (14-band.js:220). Gleiche Wirkung: unklar (Panel nur pro Abschnitt, Befehl auch für Dokument).

3. **Druck-Knopf im PDF-Dialog**: src/js/40-export-pdf.js:1963 `ui.knopf('Drucken', …, function () { dlg.schliessen(); LW.app.drucken(); })`, nicht `LW.fuehreAus('app.drucken')` (Befehl src/js/20-app.js:283). Gleiche Funktion, aber am Befehlsweg vorbei. Beleg: gelesen.

4. **Ansicht «Export» mit eigener Kopf-Logik**: src/js/16-rahmen.js:214 (Kopfknopf «Exportieren» → `LW.zeigeAnsicht('export')`), 16-rahmen.js:636 (⇧⌘E, gleiche Funktion), 17-panel.js:491-503 (eigenes Vordergrundfenster «Export»). Es gibt keinen `LW.befehl` für die Ansicht; Kopf und Tastenkürzel gehen über `zeigeAnsicht`. Das Fenster ist ein zweiter Weg zur Ansicht. Beleg: gelesen; Abweichung nicht gemessen.

5. **«Jetzt speichern» und Strg/⌘S im Tastengriff**: src/js/16-rahmen.js:634 ruft `jetztSpeichern(true)` und zeigt «Gespeichert.» direkt. Der Befehl `dokument.speichern` (src/js/16b-schnellzugriff.js:36-40) ruft dieselbe Funktion ohne Kürzel. Gleiche Funktion, zwei Wege. Beleg: gelesen.

6. Unklar: **Alt+Pfeil (Seite verschieben)** wird an drei Stellen behandelt: src/js/11-seiten.js:618-621 (Tastengriff mit `stopPropagation`-Kommentar), src/js/54-navigation.js:47 und die Befehle `seite.hoch/runter` (11-seiten.js:453-454). Der Kommentar in 11-seiten.js:618 sagt, ein zweites Verschieben werde verhindert. Ob das überall greift: unklar.

7. Unklar: **Band-Schalter «Export»** (src/js/14-band.js:236 `name: 'Export'`, `verborgen: true`) und «Export» in der Schiene (16-rahmen.js:95): Ob ein sichtbarer Weg doppelt läuft, nicht geprüft.

---

## C. Ungleiche Wörter (10 Funde)

| # | Datei:Zeile | Wortlaut | Gegenstück | Regel / Beleg |
|---|---|---|---|---|
| C1 | src/js/35-htmldossier.js:163 | «Als PDF **drucken**» | «Als PDF **speichern**» (src/js/40-export-pdf.js:1931; 16b-schnellzugriff.js:18) | Wörterliste: «Als PDF speichern». gelesen |
| C2 | src/js/16b-schnellzugriff.js:21 | «Neue Seite / Folie» | «Neue Seite oder Folie» (src/js/11-seiten.js:390, Befehl `seite.neu`) | gemessen (Titel), gelesen |
| C3 | src/js/14-band.js:234 | Band-Feld «Präsentation» (`P17`) | Befehl «Vorführen …» (src/js/15-schau.js:453) | Wortpaar uneinheitlich. gelesen |
| C4 | src/js/14-band.js:210 | Band: «Video und Audio» | Kurzform «Medien» (src/js/14c-band-daten.js:368) | gelesen |
| C5 | src/js/14-band.js:220 | Band: «Quer / Hoch» | «Seite drehen (Querformat und Hochformat)» (src/js/69-seitenvorlagen.js:156) | gelesen |
| C6 | src/js/14i-band-befehle.js:161, 166 (Titel; Band-Regler aria-label 14-band.js:449) | «Schriftgrad vergrössern» / «verkleinern» | «Schriftgrösse des markierten Textes» (src/js/47-direktformat.js:128, Befehl `text.groesse`); Band «Schrift grösser» (14-band.js:449) | Zwei Wörter für denselben Begriff: Schriftgrad / Schriftgrösse / Schrift. gemessen (Titel), gelesen |
| C7 | src/js/20-app.js:327 | «Sicherungskopie jetzt **schreiben**» | «Speichern» (16b:37), «Jetzt speichern» (16-rahmen.js:619), «Sichern» (Wörterliste) | drittes Verb für dasselbe. gemessen (Titel) |
| C8 | src/js/03-ablage-datei.js:213 (und Konstante Zeile 9) | «…im Ordner «Bau/Lernwerkzeug-Artefakt/Daten»» | Wörterliste: «Artefakt» nur in Kommentaren | Ordnername ist eventuell ein echter Pfad. Regel verletzt, falls der Ordnername sichtbar bleiben soll: unklar |
| C9 | src/js/14-band.js:341 | Stand-Marke «noch gespielt» (`hidden: true`) | Wörterliste: «noch nicht verfügbar» (14-band.js:50 verwendet das schon) | Sichtbarkeit: unklar. src/js/50-funktionen.js:31 zeigt «noch gespielt» im Verzeichnis «Funktionen», das die Regel erlaubt. gelesen |
| C10 | src/js/13i-objektformate.js:205 | `select` mit «Ja» / «Nein» | Regel «nicht Ja als Knopftext» | Kein Knopf, nur Auswahlfeld: kein Verstoss. gelesen |

Geprüft, ohne Fund: «Export» / «Exportieren» (Schiene, Kopfknopf, Dialogtitel) folgt der Wörterliste. «Übernehmen» für Dateien hereinholen: einheitlich (Word, PowerPoint, HTML, Projektdatei). «Schliessen»: einheitlich mit ss. Kein Knopf «OK», «Fertig» oder «Ja» (gemessen per grep). «Artefakt» und «Etappe» kommen sonst nur in Kommentaren vor. «Paket» in sichtbarem Text: keiner gefunden. ß in sichtbarem Text: nur als Erklärung in src/js/88-sprache.js:248 und 89-sprache-rechtschreibung.js:454 («ß» wird zu «ss»), beabsichtigt.

Wörterliste: `aenderungen/wortliste.html` vorhanden, nicht ausgewertet (nicht verlangt, nur als Quelle genannt). Für den Abgleich wurde nur UMBAU-REGELN.md verwendet.

---

## D. Doppelte Tastenkürzel (gemessen: 54 Kürzel-Angaben in `kuerzel:`; 9 doppelt belegt)

| Kürzel | Stellen | Befund |
|---|---|---|
| ⌘X / ⌘C / ⌘V | 12-text.js:374/376/384; 13-objekte.js:1260-1262; 17-panel.js:518-519; 59-kasten.js:426-428; 14c-band-daten.js:124 | gleiche Aktion, verschiedene Kontexte (Text, Objekt, Panel, Baustein). Unkritisch, wenn der Kontext wechselt. |
| ⇧⌥⌘V | 13-objekte.js:1265; 14c-band-daten.js:129 | Zweck nicht geprüft: unklar |
| Esc | 13-objekte.js:1211 (Rahmen wählen); 15-schau.js:303 (Vorführung beenden); 95-vorlesen.js:520 (Vorlesen beenden) | drei Befehle mit Esc. Kollision, wenn Vorführen und Vorlesen gleichzeitig laufen: unklar, nicht getestet |
| ⌥↑ / ⌥↓ | 11-seiten.js:300-301 (Menü), 11-seiten.js:453-454 (Befehle `seite.hoch/runter`) | gleiche Aktion, zwei Stellen (Menü und Befehl). Dazu Tastengriff 11-seiten.js:618-621 und 54-navigation.js:47 (siehe B6). |
| ⌘Z | 14-band.js:481 (`bearbeiten.rueckgaengig`); 16b-schnellzugriff.js:86 (Menütext) | gleiche Aktion |
| ⌘D | 13-objekte.js:1101 (Menü); 13-objekte.js:1226 (`objekt.duplizieren`) | gleiche Aktion |
| ⌘S | 16-rahmen.js:634 (global); 35-htmldossier.js:194 und 200 (HTML-Dossier offen) | zwei Handler. Ob der globale Handler im Dossier mitläuft: unklar, nicht getestet |

Zusätzlich: Die Tastenhilfe (16-rahmen.js:619) nennt «Ctrl+Y» und «⇧⌘E» und «⌘S» in gemischter Schreibweise. Das ist Notation, kein Doppelbelegung. Gelesen.

---

## Zusammenfassung der Zahlen

- A (gleicher Titel): 1 Gruppe, 2 Befehle
- B (zweiter Weg): 5 klar, 2 unklar
- C (ungleiche Wörter): 10 Funde (davon 1 ohne Verstoss, C10)
- D (doppeltes Kürzel): 9 Gruppen, 3 davon zu prüfen (Esc, ⌘S, ⇧⌥⌘V)

Ungeprüft im Browser. Nur gelesen und per Skript gezählt.
