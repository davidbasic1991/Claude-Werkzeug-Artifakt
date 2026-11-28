# Gegenprüfung hybrid-bau d7a3c6f..f884178 (28.11.2026)

Geprüft im eingebauten Browser (eigener Tab, Server 127.0.0.1:8832, site-bau), echte Klicks/Tasten, Zustand per JS nur gelesen. Code nicht verändert.

## Urteil
- 30d19ed Auswahlrechteck (gummiRechteck(g, e)): **hält.** [gemessen] Über 10 Aufziehen (A4 94/110 %, Präsentation 52 %), kein Absturz, keine Konsolenfehler, ⌘Z danach wirkt auf die letzte Dokumentänderung.
- f884178 Kontextreiter: **hält mit Mängeln.** Objekt- und Tabellenreiter tragen; der Bildreiter verliert bei Bild im Text nach jedem Befehl die Auswahl (Mangel 1).

## Mängel nach Schwere
1. HOCH: Bild im Text, Bildreiter verschwindet nach jedem Befehl, das Band springt auf «Start», unter der Maus liegt ein fremder Knopf. [gemessen] Schritte: Foto «Im Text» einfügen, Bild anklicken, «Bild», «Nach rechts drehen» → Reiter weg, Start aktiv, Maus über «Schrift kleiner». Ein zweiter Klick an derselben Stelle (Drehen nochmals) änderte die **Formatvorlage «Standard»** (Verlauf: «Schriftgrösse der Formatvorlage «Standard»»). Gleich bei Drehen links, Alternativtext, Beschriftung, «In den Text setzen» (frei→Text), Zuschneiden mit Maus (dabei schon beim Start). Ursache [gelesen]: liesKontext src/js/14-band.js:430 hängt an E.festGewaehlt(); nach dem Befehl ist fest=null und der Fokus auf BODY [gemessen], Z. 436 hält den Stand nur bei Fokus im Band/Dialog. Freies Bild und Objekte behalten Auswahl und Reiter [gemessen].
2. MITTEL: Gesperrtes Objekt: Drehen, Löschen, Lage und Grösse, Ebenen bleiben im Objektreiter aktiv aussehend; Klick gibt nur einen Hinweis «Entsperren: Rechtsklick oder ⌥⌘L», obwohl «Entsperren» daneben steht. [gemessen] Sperren/Entsperren selbst richtig gesperrt.
3. MITTEL: «Kopfzeile» ist ein Umschalter ohne sichtbaren Ein/Aus-Zustand (kein aria-pressed). [gemessen] 14-band.js:366.
4. MITTEL: «Kopfzeile wiederholen (Tabelle auf neue Seite teilen)» führt tabelle.teilen aus; Antwort «Die Tabelle passt auf die Seite. Es gibt nichts zu teilen.» Name und Wirkung passen nicht zusammen. [gemessen] 14-band.js:367.
5. NIEDRIG: Symbol «Ganz nach hinten» zeigt das gefüllte Objekt vorne über dem gestrichelten (wirkt wie «nach vorn») 14-band.js:377; «Zuschneiden mit Prozentwerten» nur «%», ohne Zuschneide-Hinweis :392. [gemessen, Symbole auf 56 px angesehen; Wirkung auf Nutzer vermutet]
6. NIEDRIG: Menüs «Tabellenstil» und «Ampel» öffnen an der Schreibmarke statt am Knopf; Menü «Fassung» zeigt die aktuelle Fassung nicht an. [gemessen]
7. NIEDRIG: Eigenschaften-Panel verweist weiter auf Rechtsklick («Ausrichten und Verteilen findest du mit Rechtsklick», «Werkzeuge … mit Rechtsklick in der Tabelle») src/js/17-panel.js:74 und :80, obwohl das Band sie jetzt zeigt. [gemessen; nicht im Diff]
8. NIEDRIG: Bei Form im Objektreiter stehen vier gesperrte Knöpfe (Rahmen gestalten, Gestaltung kopieren/einfügen/entfernen) statt ausgeblendet. [gemessen]
9. HINWEIS: Gesperrte Objekte werden vom Auswahlrechteck mitgewählt. [gemessen] Ob gewollt, offen.
10. HINWEIS: Bei 720 px (Mindestbreite der Seite) passt «Objekt» noch in die Reiterzeile, «Start» und «Einfügen» berühren sich fast. Die Werkzeugzeile «Start» überlappt bei 720 px (Gruppen Schrift/Absatz/Formatvorlagen übereinander, mit und ohne Auswahl). [gemessen] Ob vorbestehend, nicht verglichen [vermutet: vorbestehend].

## Bestanden [gemessen]
- Objektreiter (Textrahmen, Form, Mehrfachauswahl, Präsentation): alle 20 Knöpfe einmal mit Wirkung im Dokument und ⌘Z zurück (Ebenen 4×, Ausrichten-Dialog, Gruppieren/Aufheben, Sperren/Entsperren, Lage und Grösse, 90°, Drehung zurücksetzen, Form bearbeiten, Rahmen gestalten, Gestaltung kopieren/einfügen/entfernen, Link-Dialog, Fassung «Nur für Lernende», Duplizieren, Löschen).
- Tabellenreiter: alle 14 Knöpfe mit Wirkung und ⌘Z; Schreibmarke bleibt in der Zelle beim Reiterklick und bei Knopf per Tastatur (Tab, Enter); Reiter bleibt dabei stehen.
- Bild frei: Drehen, Prozent-Zuschnitt, Löschen, «In den Text setzen» mit ⌘Z; «Vom Text lösen» wechselt sauber auf den Frei-Reiter.
- Erscheinen wechselt den aktiven Reiter nie; fällt er weg, kommt der vorher gewählte zurück. Pfeiltasten/Ende laufen über sichtbare Reiter inkl. Kontextreiter.
- Vorschau Lernende: Band und Kontextreiter weg, Auswahlrechteck wirkt nicht. Andere Reiter (Start bis Ansicht) zeichnen. Keine Konsolenfehler, keine Fehlerereignisse.
- Umschalt-Auswahlrechteck addiert [gemessen nur mit erzeugten Mausereignissen: das Werkzeug gibt Umschalt beim Ziehen nicht weiter].

## Nicht geprüft
- Lernpfad-Seite (keine Lernpfad-Vorlage im Dialog gefunden; Befehl meldet «gibt es nur im Lernpfad-Dossier»).
- Schreibgeschütztes Dokument (nurLesen/Schutz), Präsentationsmodus (Ansicht «Präsentation»), Auswahlrechteck über mehrere Seiten.
- «Bild ersetzen» (öffnet vermutlich Dateiwahl), Umschalt-Ziehen mit echter Maus, Bildschirmleser.
- Vergleich mit dem Stand vor d7a3c6f (nicht gebaut).
Nebenwirkung: Testdokumente «Pruefdok» und «Pruefpraes» liegen im Browserspeicher der Testadresse 127.0.0.1:8832.

## Nachprüfung (Korrekturen auf f884178, nicht committet; Build auf 127.0.0.1:8831)
Geprüft im eigenen Tab mit echten Klicks und Tasten, Zustand nur per JS gelesen. Zum Vergleich habe ich scratchpad/site-lp auf einem eigenen Port (8833) bereitgestellt: Kontextreiter vorhanden, kein `B.haelt` – also der Stand von f884178 [gelesen an diesen Merkmalen]. Den Server habe ich danach beendet. 8831 lief unverändert weiter.

### Urteil je Mangel
- **1 Bild im Text: hält.** [gemessen] Zweimal «Nach rechts drehen» hintereinander drehte das Bild zweimal; Formatvorlage unberührt. Reiter Bild und Bildauswahl bleiben bei: Drehen, Alternativtext (Übernehmen), Beschriftung (Übernehmen und Esc), Prozent-Zuschnitt, Maus-Zuschnitt (währenddessen und nach «Abbrechen»), «Vom Text lösen» → Frei-Reiter, «In den Text setzen» → wieder Bild im Text gewählt. Per Tastatur (Enter auf «Nach rechts drehen») bleibt der Fokus auf dem Knopf und das Bild gewählt. Keine Konsolenfehler.
- **2 Gesperrtes Objekt: hält mit Mängeln.** [gemessen] Lage und Grösse, 90° drehen, Drehung zurücksetzen und Löschen sind sichtbar gesperrt; der Hinweis nennt den Knopf «Entsperren». Weiter aktiv bleiben Ebenen, Ausrichten, Form bearbeiten (öffnet den Dialog), Duplizieren, Link und Fassung. «Ganz nach hinten» verschiebt die gesperrte Form tatsächlich [gemessen].
- **3 Kopfzeile: hält.** [gemessen] aria-pressed folgt dem Zustand (true / nach Klick false / nach ⌘Z true). Hintergrund gedrückt sandfarben, sonst durchsichtig (nach Ablauf des Übergangs gemessen).
- **4 Teilen: hält mit Mängeln.** [gemessen] Name und Tipp im Band lauten jetzt «Zu lange Tabelle auf neue Seite teilen (Kopfzeile wird wiederholt)». Der alte Name steht noch im Befehlsfeld und im Rechtsklick-Menü: src/js/30-tabellen.js:307 und :557 [gelesen].
- **5 Symbole: hält.** [gemessen bei 96 px] «Ganz nach hinten» zeigt das gefüllte Objekt jetzt hinten, passend zu «Ganz nach vorn». «Prozent» ist jetzt ein Zuschneide-Rahmen mit %.
- **6 Menüs: hält.** [gemessen] Tabellenstil, Ampel und Fassung öffnen am Knopf, der jetzige Stand ist abgehakt; nach «Fast erreicht» ist dieser Eintrag abgehakt. Steht die Schreibmarke in der Kopfzeile, sagt die Ampel «Setze die Schreibmarke in eine Zeile unter der Kopfzeile».
- **8 Form: hält.** [gemessen] Bei einer Form fehlen Rahmen gestalten und Gestaltung kopieren/einfügen/entfernen.

### Neue Fehler aus «Auswahl halten» (60-bilder.js)
- **MITTEL – Halt bleibt hängen, wenn die Dateiwahl nicht antwortet.** [gemessen mit einer Dateiwahl, die ich im Test stummgeschaltet habe]
  - Schritte: «Ersetzen» klicken, die Wahl kommt nie zurück. haelt() bleibt true, und liesKontext gibt null zurück (14-band.js:461).
  - Folge: Der Reiter Bild blieb über Bibliothek und Neuanlage eines **anderen Dokuments** stehen. Dort meldet «Drehen» nur «Wähle zuerst ein Bild».
  - Der Halt endet erst mit einem Klick in die Seiten oder einer echten Taste im Textrahmen. Eingefügter Text ohne keydown (Werkzeug-«type») beendete ihn nicht [gemessen].
  - Mit echter Dateiwahl kam im eingebauten Browser sofort «cancel», haelt() war danach false [gemessen]. Ob Browser ohne cancel-Ereignis (ältere Safari) vorkommen, habe ich nicht geprüft [vermutet].
  - Ursache [gelesen]: bleibt() zählt laeuft hoch, setInterval (60-bilder.js:76) läuft ohne Zeitlimit. Dokumentwechsel und Vorschau beenden den Halt nicht.
- **NIEDRIG:** Ein Klick in den Text während des Maus-Zuschnitts beendet nur den Zuschnitt; das Bild bleibt gewählt, erst der zweite Klick setzt die Schreibmarke [gemessen]. Ob das schon vorher so war, habe ich nicht verglichen.
- Unerwünschtes Wiederwählen habe ich nicht beobachtet [gemessen]: «Vom Text lösen» wählt das freie Bild, Abbrechen in Dialogen wählt das Bild wieder, die Tastaturfokus-Regel hielt. Vorschau hin und zurück ohne Fehler.

### ⌘Z verliert die Bildauswahl – das war schon vorher so
[gemessen] Gleicher Ablauf in beiden Builds: x tippen, Foto im Text einfügen, z tippen, Bild anklicken (Reiter Bild erscheint), ⌘Z (macht das Tippen rückgängig) → Bildauswahl weg, Band auf «Start». Das trat **in f884178 (8833) genauso auf wie im korrigierten Build (8831)**. Nach «Alternativtext übernehmen» + ⌘Z ebenso [gemessen in 8831]. Für d7a3c6f nicht gemessen; dort gab es keinen Kontextreiter, die Neuzeichnung beim Rückgängigmachen ist nicht im Diff [vermutet: gleich].

### Meldungen des Bauenden
- **Ebenen ändern gesperrte Objekte: vorbestehend.** [gelesen] O.reihenfolge (13-objekte.js:370) prüft keine Sperre; die Datei ist seit 3aa87fa nur in 30d19ed (Auswahlrechteck) geändert. Wirkung gemessen.
- **Gesperrtes freies Bild zeigt «Objekt» statt «Bild»:** [gemessen] B.fremd meldet «gesperrt». RAHMEN_BEKANNT (60-bilder.js:11) kennt weder «gesperrt» noch «gruppe»; das stammt aus 3aa87fa, ist also vorbestehend. Die Wirkung auf den Kontextreiter kam mit f884178. Nach dem Sperren sprang das Band dabei vom Reiter Bild auf «Start».

### Nicht geprüft
Lernpfad-Seite, schreibgeschütztes Dokument, Präsentationsmodus, echte Dateiwahl mit Bild, Safari, Bildschirmleser, d7a3c6f im Browser.

Testdokumente: «Nachpruef» und «Zweitdok» im Browserspeicher von 8831, «Altvergleich» in dem von 8833. Dort lagen schon fremde Dokumente; die habe ich nicht angefasst.

### Nachprüfung 2: Halt mit Dokument-ID und paste (60-bilder.js, nicht committet, Build auf 8831)
**Urteil: hält.** Mangel 1 bleibt behoben. Gemessen im eigenen Tab, Dateiwahl für den Hängefall im Test stummgeschaltet; der Tab ist geschlossen.
- **Diff [gelesen]:** Der Halt merkt sich `doc.id` (vorhanden, z. B. «d_mx0ax…» [gemessen]). Bei anderem Dokument oder `ansicht` ≠ «editor» endet er ohne Wiederwahl. Das Einfügen («paste») im Textrahmen beendet den Halt ebenfalls.
- **Hängefall Bibliothek [gemessen]:** Halt beim Wechsel in die Bibliothek beendet (haelt = false). Ein anderes Dokument zeigt «Start» ohne «Bild». Auch die Rückkehr ins selbe Dokument zeigt «Start» ohne Wiederwahl.
- **Hängefall Vorschau [gemessen]:** Die Vorschau ändert die Ansicht nicht (bleibt «editor», nur der Modus wird «lernende»). Der Halt bleibt darum über Vorschau und Rückkehr bestehen (haelt = true). Sichtbar ist das nicht: Das Band zeigt «Start», der Reiter «Bild» erscheint nicht, und es gibt keine Wiederwahl. Der Halt endet erst mit dem nächsten Klick auf die Seite. Folgenlos beobachtet; **NIEDRIG**.
- **Mangel 1 erneut [gemessen]:**
  - Halten Auswahl und Reiter: zweimal Drehen, Alternativtext (Übernehmen), Prozent-Zuschnitt, Maus-Zuschnitt (währenddessen), Drehen links nach der Rückkehr ins Dokument.
  - Vorschau während des Maus-Zuschnitts beendet Zuschnitt und Halt sauber.
  - Keine Konsolenfehler.
- **Nicht geprüft:** paste mit echter Zwischenablage (nur gelesen), Rückgängig im Hängefall, Safari.
