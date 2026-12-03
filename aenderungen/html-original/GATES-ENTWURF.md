# Abnahme «HTML-Original bearbeiten»: drei Gates für David

Stand 03.12.2026, zweite Fassung. Alle Knopfnamen und Meldungen sind aus dem Code des Zweigs `origin/html-original` (Stand f45a102) gelesen, nicht am laufenden Werkzeug gemessen. Wo etwas im Code fehlt oder unklar ist, steht «[fehlt im Code: …]» oder «[ungeprüft: …]».

## Vorbereitung (einmal, 3 Minuten)

Du arbeitest nie mit dem Original, nur mit Kopien.

1. Lege auf dem Schreibtisch einen Ordner «Gate-Kopien» an.
2. Kopiere aus `~/Desktop/BFS/C Material nach LS/Lernpfad Dossier/LS 2.08/` die Datei **`lernpfad-ls208-dossier.html`** in diesen Ordner. Benenne sie um in **`GATE-LS208-kopie.html`**. Für Gate 3 und Gate 6 machst du je eine weitere Kopie (`GATE3-LS208.html`, `GATE6-LS208.html`), damit jedes Gate bei einer frischen Datei anfängt.
3. Öffne das Original von LS 2.08 einmal im Browser und schau dir Seite 1 und Seite 13 an. So weisst du, wie es «richtig» aussieht.

Wichtig: Bei jeder Meldung, die nicht in dieser Anleitung steht, Bildschirmfoto machen und weitermelden.

---

## Gate 2: Ansicht (im Artifact / Browser)

Zeit: etwa 25 Minuten. Ort: Lernwerkzeug im Browser oder Artifact.

1. Öffne das Lernwerkzeug. Klicke im Band auf **«HTML-Dossier übernehmen»** und wähle `GATE-LS208-kopie.html`.
2. Es erscheint der Dialog **«Lernpfad-Dossier übernehmen»** mit der Frage «Wie soll die Datei ins Basic Skills Studio kommen?». Die Knöpfe heissen: «Abbrechen», «In Bausteine umwandeln», «Bearbeitbar übernehmen», «Frei gestalten», **«Original bearbeiten»**. Der letzte ist hervorgehoben (empfohlen). Klicke ihn. Erwartet: Meldung «HTML-Original geöffnet: GATE-LS208-kopie.html».
3. Es öffnet sich die Hülle «HTML-Original bearbeiten» mit Live-Ansicht links und einer Spalte rechts (Abschnitt «Element», darüber «Suchen und ersetzen» sobald du es öffnest). In der Kopfleiste stehen: **Rückgängig (⌘Z)**, **Wiederholen (⌘⇧Z)**, **Suchen**, **Umbruch prüfen**, **Speichern**, **HTML herunterladen**, **Schliessen**. Neben dem Dateititel steht eine Angabe zur Bauart und die Seitenzahl, zum Beispiel «· Lernpfad · 38 Seiten». Daneben steht «Gespeichert».
   Bei anderen Bauarten heisst der Knopf «Überlauf prüfen» (Lösungsdatei, feste Seiten) oder fehlt (Datei ohne Seiten). LS 2.08 sollte «Umbruch prüfen» zeigen. Wenn nicht: Bildschirmfoto.
   Prüfe: Sieht die Ansicht aus wie das Original im Browser (Schrift, Farben, Daumenregister, Fusszeile, Bilder)? Blättere zu Seite 1 und Seite 13 und vergleiche.
4. Ändere Text: Doppelklicke in der Ansicht in einen normalen Absatz, tippe ein Wort dazu (zum Beispiel «TESTWORT») und drücke **Esc** (Enter geht auch). Der Text bleibt, oben steht «Ungespeicherte Änderungen».
5. Warte etwa eine Sekunde, ohne etwas zu tun. Merke dir, ob eine Meldung «Umbruch angepasst.» erscheint (Umbruch beim Fertigstellen, D5). Wenn nichts erscheint, ist das in Ordnung, solange die Seite nicht überläuft. Notiere beides.
6. Verlängere nun absichtlich einen Absatz auf einer vollen Seite um mehrere Sätze (Text kopieren und einfügen), dann **Esc**. Erwartet: Nach etwa einer Sekunde läuft der Umbruch von selbst, Meldung «Umbruch angepasst.», der überlaufende Block rutscht auf die nächste Seite. Klicke danach einmal **«Umbruch prüfen»**. Erwartet: «Kein Umbruch nötig.»
   [fehlt im Code: Der Satz «Seitenzahlen in der Lösungsdatei prüfen.» aus der ersten Fassung steht nirgends im Code. Wenn er erscheint, ist das neu: Bildschirmfoto.]
7. Klicke **Rückgängig** (oder ⌘Z). Erwartet: Meldung «Rückgängig: …» mit dem Namen des Schritts; Text und Umbruch gehen zusammen mit einem Schritt zurück. Klicke **Wiederholen**. Erwartet: «Wiederholt: …», beides kommt zurück. Nochmals **Rückgängig**. (Gibt es nichts mehr zurückzunehmen, steht «Nichts mehr rückgängig zu machen.»)
8. Skript-Text ablehnen: Gehe zum Inhaltsverzeichnis (Seite mit «Inhalt») und versuche, einen Eintrag zu ändern, den das Skript der Datei erzeugt hat (Doppelklick, tippen). Erwartet eine der zwei Meldungen: «Dieser Text kommt vom Skript der Datei. Er lässt sich hier nicht ändern.» oder «Dieses Element ist eine Kopie, die das Skript der Datei erzeugt hat. Ändern lässt sich nur das Original (im Elementpfad wählen oder im Code).» Es wird nichts geändert.
9. Element-Panel: Klicke in der Ansicht auf eine Überschrift. In der rechten Spalte erscheint der Abschnitt «Element» mit Elementpfad, den Feldern «id», «Klassen», «Stil» und den Knöpfen **«Text bearbeiten»**, **«Duplizieren»**, **«Nach oben»**, **«Nach unten»**, **«Löschen»**, **«Herkunft suchen»** (bei einem Bild zusätzlich «Bild ersetzen»). Darunter stehen «Code des Elements» (Knöpfe «Code übernehmen», «Zurücksetzen») und «Stil-Regeln».
   Ändere im Feld «Stil» zum Beispiel `color: red`. **Wichtig:** Das Feld «Stil» ist mehrzeilig. Enter macht dort nur eine neue Zeile. Die Änderung gilt erst, wenn du das Feld verlässt (Tab-Taste oder in ein anderes Feld klicken). Erwartet: Die Überschrift wird sofort rot. Mit **Rückgängig** wieder weg. (Das Feld «Klassen» und die Attributfelder übernimmst du dagegen mit Enter.)
10. Neue Elemente, Suchen und Ersetzen, neue Regel:
    a) **Einfügen:** Wähle ein Element. In der rechten Spalte steht der Abschnitt **«Einfügen»** mit «Wo» (nach dem Element / vor dem Element / am Anfang darin / am Ende darin), «Klasse», «Tabelle» (Zeilen × Spalten) und den Knöpfen «Absatz», «Überschrift 2», «Überschrift 3», «Überschrift 4», «Liste», «Tabelle», «Bild», «Trennlinie», «HTML aus der Zwischenablage». Probiere «Absatz» mit «nach dem Element». Erwartet: Ein neuer Absatz steht nach dem gewählten Element, Meldung folgt aus dem Verlauf («Einfügen: Absatz»). Ohne gewähltes Element: «Wähle zuerst ein Element, neben oder in dem eingefügt werden soll.» «HTML aus der Zwischenablage» öffnet den Dialog «HTML einfügen» mit dem Knopf «Prüfen und einfügen».
    b) **Suchen und Ersetzen:** Klicke in der Kopfleiste **«Suchen»** (oder ⌘F). Oben in der rechten Spalte steht «Suchen und ersetzen» mit «Suchen», «Ersetzen durch», «Bereich» (nur sichtbarer Text / auch Attribute / auch CSS / ganzer Quelltext), «Gross/Klein», «Ganzes Wort» und den Knöpfen «Suchen», «Ersetzen», «Alle ersetzen», «Schliessen». Suche «TESTWORT», dann ersetze es durch «PROBE». Erwartet: «1 ersetzt.» Bei keinem Treffer: «Keine Treffer.» Treffer im Skript der Datei werden nie ersetzt («Diese Treffer stehen im Skript der Datei und werden nicht ersetzt.»).
    c) **Neue Regel:** Im Abschnitt «Stil-Regeln» steht unten der Knopf **«Neue Regel für …»** (der Name des Elements steht dahinter, zum Beispiel «Neue Regel für h2»). Er legt am Ende des letzten `<style>` eine leere Regel an. Notiere, was passiert.
11. Klicke **«HTML herunterladen»**. Der Browser speichert die Datei mit dem Namen `GATE-LS208-kopie.html` (Download-Ordner oder Dialog des Browsers). Lege sie in «Gate-Kopien» und benenne sie `GATE2-heruntergeladen.html`. Öffne sie per Doppelklick in Safari oder Chrome.
12. Prüfe im Browser: Dein TESTWORT (bzw. «PROBE» nach dem Ersetzen) ist drin, und die Seiten sehen sonst gleich aus wie das Original (Seite 1, Seite 13, Inhaltsverzeichnis, Fusszeilen). Klicke dann **Schliessen**. Das Werkzeug fragt nicht nach Verwerfen: Es speichert zuerst automatisch im Werkzeug (Meldung «Gespeichert.») und schliesst dann.

### Ankreuzliste Gate 2

| Nr. | Was ich prüfe | stimmt | stimmt nicht | Was ich gesehen habe |
|---|---|---|---|---|
| 2 | Dialog «Original bearbeiten» ist der hervorgehobene Knopf | [ ] | [ ] | |
| 3 | Ansicht sieht aus wie im Browser, Kopfleiste vollständig | [ ] | [ ] | |
| 4 | Text ändern klappt, «Ungespeicherte Änderungen» | [ ] | [ ] | |
| 6 | Umbruch beim Fertigstellen («Umbruch angepasst.»), «Umbruch prüfen» = «Kein Umbruch nötig.» | [ ] | [ ] | |
| 7 | Rückgängig / Wiederholen (Text und Umbruch ein Schritt) | [ ] | [ ] | |
| 8 | Skript-Text wird abgelehnt mit Meldung | [ ] | [ ] | |
| 9 | Element-Panel: Auswahl, Stil ändern (Feld verlassen), Rückgängig | [ ] | [ ] | |
| 10a | Einfügen: «Absatz» nach dem Element | [ ] | [ ] | |
| 10b | Suchen und Ersetzen: Treffer, «Ersetzen» | [ ] | [ ] | |
| 10c | «Neue Regel für …» | [ ] | [ ] | |
| 11–12 | Heruntergeladene Datei im Browser: Änderung da, Layout gleich | [ ] | [ ] | |

---

## Gate 3: Mac-App, Datei am Ort

Zeit: etwa 25 Minuten. Ort: installierte Mac-App. Du brauchst `GATE3-LS208.html` im Ordner «Gate-Kopien».

1. Öffne das Lernwerkzeug in der Mac-App. Klicke **«HTML-Dossier übernehmen»**, wähle `GATE3-LS208.html`.
2. Im Dialog **«Lernpfad-Dossier übernehmen»** den Knopf **«Original bearbeiten»** klicken.
3. Es erscheint die Meldung «Wähle «GATE3-LS208.html» jetzt noch einmal, damit «Speichern» die Datei am Ort ersetzen kann.» Dann öffnet sich der System-Dialog zur Dateiwahl. Wähle dieselbe Datei nochmals (D4). Erwartet: «HTML-Original geöffnet: GATE3-LS208.html». Wenn stattdessen «HTML-Original als Kopie im Werkzeug geöffnet: …» steht, ging die Dateiwahl nicht (oder du hast abgebrochen): Bildschirmfoto machen, nicht weitermachen. Steht «Die Datei ist nicht UTF-8. Sie wird als Kopie im Werkzeug geöffnet; die Datei am Ort bleibt unverändert.», ist die Datei nicht UTF-8: Bildschirmfoto.
4. Ändere im Werkzeug einen Absatz (Doppelklick, «GATE3-TEST» einfügen, Esc). Warte eine Sekunde.
5. Klicke **«Speichern»** (oder ⌘S). Es kommt die Frage **«Originaldatei ersetzen?»**: ««Speichern» schreibt ab jetzt direkt in die Datei «…». Vorher legt das Werkzeug eine Sicherung an.» Die Knöpfe heissen «Abbrechen» und **«Ersetzen»**. Klicke «Ersetzen». Das ist die einmalige Bestätigung je Datei (D4). (Wählst du «Abbrechen», steht «Im Werkzeug gespeichert; die Originaldatei blieb unverändert.»: nur zum Ausprobieren, dann Gate neu starten.)
6. Erwartet: Meldung «Gespeichert, auch in der Originaldatei.»
7. Sicherung prüfen: Öffne im Finder den Ordner `~/Bau/Lernwerkzeug-Artefakt/Sicherung`. Dort liegt eine neue `.html`-Datei mit dem Namen deiner Datei, einem Zeitstempel und einem kurzen Code (Aufbau: Name-Zeitstempel-Code.html). Öffne sie im Browser: Sie enthält **kein** «GATE3-TEST» (sie ist der Zustand vor dem Speichern).
8. Ändere im Werkzeug nochmals ein Wort und speichere mit ⌘S. Erwartet: Es kommt **keine** neue Frage (einmal je Datei), Meldung «Gespeichert, auch in der Originaldatei.»
9. Öffne `GATE3-LS208.html` im Ordner «Gate-Kopien» per Rechtsklick «Öffnen mit» in Safari. Prüfe: «GATE3-TEST» ist da, das zweite Wort ist da, Layout gleich wie das Original (Seite 1, Seite 13, Fusszeilen, Schrift, Bilder).
10. Öffne dieselbe Datei auch in Chrome. Gleiche Prüfung.
11. Klicke im Werkzeug **Schliessen**. (Gibt es ungespeicherte Änderungen, speichert das Werkzeug dabei zuerst selbst; es fragt nicht nach Verwerfen.) Öffne die Datei erneut über **«HTML-Dossier übernehmen»** → **«Original bearbeiten»** → System-Dialog (wieder dieselbe Datei wählen). Erwartet: Deine Änderungen stehen in der Ansicht.
12. Zusatzprobe, wenn du magst: Öffne die Datei in einem Texteditor, ändere dort ein Zeichen, speichere. Ändere dann im Werkzeug etwas und klicke «Speichern». Erwartet: Eine Fehlermeldung, die den Satz «Die Datei wurde ausserhalb des Werkzeugs verändert. Gespeichert wurde nichts.» enthält (Schutz vor Überschreiben). [ungeprüft: Der Satz vor diesem Grund lautet laut Code «Die Datei liess sich nicht speichern.», der genaue Gesamtwortlaut hängt von der allgemeinen Fehlertext-Hilfe ab.]

### Ankreuzliste Gate 3

| Nr. | Was ich prüfe | stimmt | stimmt nicht | Was ich gesehen habe |
|---|---|---|---|---|
| 3 | System-Dialog zur Dateiwahl kommt, «HTML-Original geöffnet: …» | [ ] | [ ] | |
| 5 | Frage «Originaldatei ersetzen?», genau einmal | [ ] | [ ] | |
| 6 | «Gespeichert, auch in der Originaldatei.» | [ ] | [ ] | |
| 7 | Sicherung entstanden, ohne meine Änderung | [ ] | [ ] | |
| 8 | Zweites Speichern ohne neue Frage | [ ] | [ ] | |
| 9 | Safari: Änderung da, Layout gleich | [ ] | [ ] | |
| 10 | Chrome: Änderung da, Layout gleich | [ ] | [ ] | |
| 11 | Erneut öffnen: Änderungen sind da | [ ] | [ ] | |
| 12 | Schutz bei ausserhalb geänderter Datei (optional) | [ ] | [ ] | |

---

## Gate 6: PDF mit Feldern in der Mac-App

Zeit: etwa 30 Minuten. Ort: installierte Mac-App, Google Chrome muss installiert sein (das Werkzeug druckt über Chrome). Du brauchst `GATE6-LS208.html`. Falls möglich zusätzlich die Modelllektion (Kopie), sie hat 6 Querseiten.

1. Öffne `GATE6-LS208.html` in der Mac-App wie bei Gate 3 (**«HTML-Dossier übernehmen»** → **«Original bearbeiten»** → Datei nochmals wählen).
2. Starte die PDF-Erzeugung. Der Befehl heisst **«PDF mit Feldern»** (im Band-Menü «PDF» steht er als **«PDF mit Feldern speichern»**, nur sichtbar bei einem HTML-Original). [fehlt im Code: Die Kopfleiste der Hülle «HTML-Original bearbeiten» hat keinen PDF-Knopf. Der Befehl hängt nur im Band-Menü «PDF» und ist damit auch über das Befehlsfeld erreichbar: ⌘K, dann «PDF mit Feldern» tippen und wählen. [ungeprüft: ob das Band bzw. das Befehlsfeld über der Hülle erreichbar ist. Geht es nicht, melde es als Befund.] Im Browser kommt nur der Hinweis «PDF mit Feldern gibt es in der installierten App.»]
3. Warte. Es erscheint eine Fortschrittsmeldung, die nacheinander «Vorbereiten …», «Messen …», «Drucken …» und «Felder einsetzen …» zeigt (zwei Chrome-Läufe: messen, drucken). Das dauert bei LS 2.08 etwa eine halbe Minute. Notiere die Dauer.
4. Es gibt keinen Speicher-Dialog. Das PDF wird automatisch in den Ordner «Ausgabe» geschrieben: `~/Bau/Lernwerkzeug-Artefakt/Ausgabe`. Der Dateiname kommt aus dem Titel der HTML-Datei, bei LS 2.08 also **«LS 2.08 Arbeitsdossier.pdf»** (gelesen im Original: `<title>LS 2.08 Arbeitsdossier</title>`). Er heisst nicht `GATE6-LS208.pdf`. Gibt es die Datei schon, fragt die App «Datei gibt es schon» mit den Knöpfen «Abbrechen», «Ersetzen», «Neuer Name» (hervorgehoben). Wähle «Neuer Name» oder «Ersetzen». Beim ersten Mal kann die App stattdessen das Recht «Dateien und Programme» verlangen: erlaube es. Kopiere das PDF danach per Finder in «Gate-Kopien» und benenne es `GATE6-LS208.pdf`.
5. Es erscheint ein Dialog **«PDF mit Feldern gespeichert»**. Er zeigt eine Liste: «N Seiten», «N Textfelder», «N Kästchen», dazu allfällige Hinweise und den Satz «Gespeichert im Ordner «Ausgabe»: «…»». Knöpfe: «Schliessen» und **«Im Finder zeigen»**. Erwartet: Seitenzahl im Dialog = Seitenzahl in der Ansicht (bei LS 2.08 38 Seiten laut Umbruchprotokoll, gelesen). Ein Hinweis zu «Type-3-Schrift» (er beginnt mit «Hinweis: …», im Code erst «Warnung: …») ist nur ein Hinweis und kein Fehler: weitermachen, aber notieren, ob er erscheint. Diese Meldungen sind dagegen ein Fehler: Der Dialogtitel «PDF ohne Felder gespeichert», der Satz «Im Dossier wurden keine Felder gefunden. Das PDF entsteht ohne Felder.», «Die Felder liessen sich nicht einsetzen …» oder «Das PDF hat X Seiten, die Messung Y: Mindestens eine Seite bricht im PDF anders um. Es werden keine Felder gesetzt.» Dann stehen lassen und Bildschirmfoto machen. Kommt statt des Dialogs eine rote Meldung zu Chrome («Für das PDF mit Feldern braucht die App Google Chrome …», «Google Chrome hat zu lange gebraucht …»), ebenfalls Bildschirmfoto.
6. Öffne das PDF in **Vorschau** (Doppelklick, oder «Im Finder zeigen»). Seitenzahl prüfen, Seite 1 und Seite 13 anschauen: sieht aus wie das Original?
7. Klicke in ein **Textfeld** (die Schreibfelder der Aufträge) und tippe «Test Textfeld». Es ist mehrzeilig, Zeilenumbruch mit Enter geht.
8. Klicke ein **Kästchen** an. Erwartet: Es erscheint ein Kreuz (D7: Es gibt nur Kästchen, keine runden Auswahlknöpfe; wo das Original runde gehabt hätte, sind es jetzt Kästchen). Klicke es nochmals an: Kreuz weg.
9. Tab-Reihenfolge: Klicke in das erste Feld einer Seite und drücke mehrmals **Tab**. Erwartet: Der Cursor springt von Feld zu Feld, oben nach unten, innerhalb einer Zeile links nach rechts, nicht kreuz und quer.
10. Speichere in Vorschau (⌘S). Schliesse das PDF.
11. Öffne das PDF erneut in Vorschau. Erwartet: «Test Textfeld» und das Kreuz sind noch da.
12. Öffne das PDF zusätzlich in Chrome oder Adobe Acrobat und prüfe, dass die Eingaben dort auch sichtbar sind. Klicke im Inhaltsverzeichnis einen Eintrag an: Er springt auf die richtige Seite.

### Ankreuzliste Gate 6

| Nr. | Was ich prüfe | stimmt | stimmt nicht | Was ich gesehen habe |
|---|---|---|---|---|
| 2–3 | Befehl «PDF mit Feldern» gefunden, Erzeugung läuft durch (Dauer notiert) | [ ] | [ ] | |
| 4 | PDF liegt im Ordner «Ausgabe» (Name aus dem HTML-Titel) | [ ] | [ ] | |
| 5 | Dialog «PDF mit Feldern gespeichert», Seitenzahl = Ansicht, keine Fehlermeldung (Type-3: nur Hinweis) | [ ] | [ ] | |
| 6 | Seiten sehen aus wie das Original | [ ] | [ ] | |
| 7 | Textfeld ausfüllbar | [ ] | [ ] | |
| 8 | Kästchen ankreuzbar (Kreuz) | [ ] | [ ] | |
| 9 | Tab-Reihenfolge stimmt | [ ] | [ ] | |
| 11 | Nach Speichern und erneutem Öffnen: Eingaben da | [ ] | [ ] | |
| 12 | Inhaltsverzeichnis-Links springen richtig | [ ] | [ ] | |

---

## Was bei «stimmt nicht» zu tun ist

1. Bildschirmfoto machen, genau in dem Moment, in dem es nicht stimmt (inklusive Meldung, falls eine da ist).
2. Schritt-Nummer und Gate notieren (zum Beispiel «Gate 3, Schritt 5»), dazu in einem Satz, was du erwartet hast und was du gesehen hast.
3. Beides an die Leitung schicken, nicht selbst weiterprobieren und die Kopie nicht löschen (sie ist der Beleg). Das Original in `~/Desktop/BFS` bleibt unberührt.
