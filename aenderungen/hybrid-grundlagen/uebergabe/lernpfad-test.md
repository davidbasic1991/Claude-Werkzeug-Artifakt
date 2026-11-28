# Lernpfad-Seiten im Editor «Lernwerkzeug»: Test mit Kopie des Dossiers, 28.11.2026

Stand: site-lp/neu/index.html (Zweig hybrid-bau laut Auftrag). Eigener Tab, Port 8833. Jede Zeile ist [gemessen] oder [nicht geprüft]; Code-Stellen sind als Erklärung zu einer Messung genannt.

## Einlesen
Der Dateidialog wurde nicht bedient: test-dossier.html per fetch als File in das echte Datei-Feld von «Datei übernehmen > HTML-Dossier» gegeben (change-Ereignis, Funktion waehle in 48-import-html.js); die Wahl im Dialog per Klick. Beim ersten Import wurde der Befehl import.html per Skript statt per Menü ausgelöst. [gemessen]
Andere Menüeinträge (Word, PowerPoint, Projektdatei) wurden nicht probiert. [nicht geprüft]

| Weg | Ergebnis [gemessen] |
|---|---|
| Bearbeitbar übernehmen | 155 Lernpfad-Seiten, je ein ganzseitiger Hauptrahmen, 1004 Bausteine; Aussehen mit Register und Fussleiste; längste Blockade 847 ms |
| Frei gestalten (empfohlen) | 155 Seiten, 16004 freie Rahmen (S. 8: 63); keine Lernpfad-Seiten, normales Dokument; angesehene Seiten 1 und 8 sehen dem Dossier sehr ähnlich; 1256 Hinweise (davon 607 «bf-feld-ohne», 607 «feld-leer», Rest u. a. Kontrast); längste Blockade 628 ms; fertig innert weniger Sekunden |
| Original 1:1 | Ansicht in eigenem Rahmen, 155 Seiten; keine bearbeitbaren Lernpfad-Seiten, nur «Text ändern», Speichern, Drucken, HTML |
| In Bausteine umwandeln | normales Dokument, 209 Seiten, 2326 Blöcke, Gestaltung weg; Bericht nennt u. a. 361 Symbole und 14 SVG nicht übernommen; 5 Seiten als zu voll markiert; eine Blockade von 7,6 s |

## Fehler (zuerst)
1. Original 1:1, Datenverlust [gemessen]: Text geändert («Ungespeicherte Änderungen»), nicht gespeichert, ⌘K > «Neues Dokument» > Anlegen (Fokus auf der Kopfleiste). Keine Rückfrage, Ansicht weg; nach erneutem Öffnen ist die Änderung weg. Passt zu 16-rahmen.js setzeDoc -> htmlDossier.wegnehmen().
2. Original 1:1 [gemessen]: Neuladen mit ungespeicherter Änderung: Änderung weg, kein Warndialog gemeldet. Nach «Speichern» bleibt sie auch nach Neuladen. («Schliessen» mit ungespeicherter Änderung: [nicht geprüft]; laut Code speichert es.)
3. Bearbeitbar, Textmarker [gemessen]: Gelb erscheint auf der Seite, steht aber nicht im Modell; nach Neuzeichnen weg. Code: leseAbsatz (59-lernpfad.js) liest nur b/i/u, nicht mark.
4. Bearbeitbar, Überlauf [gemessen]: Seiteninhalt 1415 px in 1123 px hohem Rahmen, overflow hidden: unten abgeschnitten bzw. unter der Fussleiste; kein Streifen, kein Hinweis. Code: pruefeUeberlauf überspringt Lernpfad-Seiten (if (s.lp) return).
5. Bearbeitbar, «Neue Seite > Kapitel» [gemessen]: Seite zeigt «Baustein nicht darstellbar (paragraph)», Grund «kein Textwert bei /lead». Vorlage «Einstieg/Auftrag» wird ohne Defekt gezeichnet. Die übrigen 13 Vorlagen: [nicht geprüft].
6. Bearbeitbar, tut still nichts [gemessen, Modell unverändert, keine Meldung]: Schriftgrösse + (legt dabei den Rückgängig-Eintrag «Schriftgrösse 12 pt» an), Schriftart, Formatvorlage «Überschrift 1», Aufzählung, Ausrichtung «Zentriert». Schriftfarbe meldet trotz Markierung «Setze zuerst die Schreibmarke in einen Text». Fett und Kursiv gehen.
7. Auswahlrechteck auf Lernpfad-Seiten und bei «Frei gestalten» ohne Wirkung [gemessen]. Bearbeitbar: Hauptrahmen deckt die Seite. Frei: Textrahmen «Seitenhintergrund» 210 x 297 mm deckt die Seite (0 von 1462 Messpunkten auf freier Seitenfläche). Code: Gummiband startet nur auf der leeren Seitenfläche. Die Gruppieren-Meldung empfiehlt trotzdem das Gummiband.
8. Frei, Überlauf [gemessen]: Text läuft aus dem Rahmen hinter die nächste Fläche, kein Hinweis (Code: freie Rahmen sind ausgenommen).

## Je Punkt
B = Bearbeitbar (Lernpfad-Seiten), F = Frei gestalten

| Punkt | B | F |
|---|---|---|
| Text ändern | geht (Tippen, Fett, Kursiv); Formate teilweise, siehe 3 und 6 [gemessen] | geht (Tippen); Grösse + geht, ändert aber die Formatvorlage und damit alle 10 Absätze «Titel 2», mit Meldung [gemessen] |
| Überlauf | geht nicht [gemessen] | geht nicht (keine Warnung) [gemessen] |
| Objekte wählen | Bausteine: geht nicht als Objekt (Klick, Ziehen, Esc). Selbst eingefügter freier Textrahmen: geht [gemessen] | teilweise: Klick geht in den Text, Esc wählt den Rahmen; Esc wirkte in einem Versuch nicht [gemessen] |
| Verschieben / Grösse / Drehen | Bausteine: nur Reihenfolge (⌥⇧↓ geht), kein freies Verschieben (Ziehen ohne Wirkung); Grösse und Drehen an Bausteinen: keine Griffe. Freier Rahmen: alle drei gehen [gemessen] | alle drei gehen [gemessen] |
| Auswahlrechteck | geht nicht [gemessen] | geht nicht [gemessen] |
| Mehrfachauswahl | freie Rahmen: Umschalt+Klick auf zweiten Textrahmen ging nicht; ⌘A bei gewähltem Objekt geht (2 eigene Rahmen) [gemessen] | Umschalt+Klick Text auf Bild geht; Umschalt+Klick von Textbearbeitung auf Fläche wählte nichts [gemessen] |
| Gruppieren | nur freie Objekte: geht; Gruppe verschieben geht; Bausteine nicht [gemessen] | geht, Aufheben ⌘⇧G geht [gemessen] |
| Ausrichten | nur freie Objekte: «Links» geht [gemessen]; übrige Knöpfe [nicht geprüft] | «Links» geht [gemessen]; übrige [nicht geprüft] |
| Einrasten | freie Gruppe rastet auf Seitenmitte (x = 58,0 bei Breite 94) [gemessen]; Hilfslinien während des Ziehens [nicht geprüft] | rastet auf Seitenmitte (x = 38,0 bei Breite 134) [gemessen] |
| Kontextreiter | «Objekt» nur bei freien Objekten; für Bausteine keiner [gemessen] | «Objekt» geht [gemessen] |
| Formatvorlagen | Auswahlliste ohne Wirkung; Dialog «Formatvorlagen» [nicht geprüft] | Vorlage wird angezeigt, Grössenänderung wirkt auf die Vorlage; Wechsel per Liste und Dialog [nicht geprüft] |
| Rückgängig | geht (Tippen, Kursiv, Wiederholen, neue Seite) [gemessen]; leerer Eintrag siehe 6 | geht (Tippen/Grösse, Drehen) [gemessen] |
| Seiten umordnen | geht (Ziehen der Seitenkarte) [gemessen] | geht [gemessen] |
| Neue Seite | teilweise: 15 Vorlagen angeboten, Kapitel defekt, Auftrag ok [gemessen] | geht, aber leere Seite ohne Kopf, Register, Fussleiste [gemessen] |
| Nach Neuladen | geht: 156 Seiten, gleiche Datenlänge, Text, Baustein-Reihenfolge, Rahmen, Gruppe; Textmarker fehlt [gemessen] | geht: gleiche Datenlänge, Position, Text (geprüft vor dem späteren Einfügen/Umordnen; diese nach Neuladen nicht einzeln) [gemessen] |
| Konsolenfehler | keine Skriptfehler erfasst (eigener Mitschnitt, beginnt erst nach dem Laden); Konsole am Ende: 6 mal 404, siehe unten [gemessen] | ebenso [gemessen] |
| Tempo | 358 lange Aufgaben in der ersten Sitzung (Import und viele Aktionen), Median 65 ms, Maximum 847 ms; eine Texteingabe (am Stück) bis zum Bild 25 ms [gemessen]; Tempo je Tastendruck [nicht geprüft] | beim Arbeiten auf S. 8 lange Aufgaben meist 55 bis 220 ms [gemessen] |

404 laut Serverprotokoll [gemessen]: je 3 mal neu/schriften/centurygothic.ttf und centurygothic_bold.ttf (fehlen im Testordner), dazu favicon.ico. Ob das im echten Stand auch fehlt und das Aussehen ändert: [nicht geprüft].

Weiter [nicht geprüft]: Baustein duplizieren, löschen, einfügen; Teile und Zonen; Bilder; Exporte und PDF; Vorschau Lernende; Verteilen; in Original 1:1 Felder ausfüllen, Rückgängig, Drucken; in «Bausteine» das Bearbeiten.

## Zum Vorgehen
- javascript_tool diente nicht nur zum Einlesen und Messen: Beim ersten Import Befehl per Skript ausgelöst; mehrmals LW.rueckgaengig() per Skript; einmal Schreibmarke per Skript ans Absatzende gesetzt; einmal zur Seite gescrollt; Helfer für das Datei-Feld und Fehler-/Zeitmitschnitt in der Seite. Die Fehler 1 bis 5, 7, 8 entstanden durch Bedienung über die Oberfläche (Klick, Tasten); bei Fehler 6 ebenso (Auswahllisten per form_input).
- Ein Sammeltest aller Seitenvorlagen per Skript wurde von der Berechtigungsprüfung abgelehnt und nicht auf anderem Weg nachgeholt.
- Die Fenstergrösse wechselte während des Tests (1440x900, dann ca. 1206x1155).
- Aufgeräumt: Tab zu, Server beendet. Im Browserspeicher von http://127.0.0.1:8833 des eingebauten Browsers liegen noch die Testdokumente (Kopien des Dossiers, nur lokal); nicht gelöscht. Nichts hochgeladen, keine Projektdateien geändert.
