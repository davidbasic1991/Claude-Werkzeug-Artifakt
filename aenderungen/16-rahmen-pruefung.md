# Gegenprüfung: Reparatur in `src/js/16-rahmen.js` (Commit 1c38e33)

Stand: 28.11.2026, Zweig `pruefung-16-rahmen`, Grundlage main d7a3c6f.

**Geprüft:** der Diff `git show 1c38e33 -- src/js/16-rahmen.js` und die Stellen, die er berührt:
- `16-rahmen.js` Z. 221–286 und 426–518
- `02-ui.js` Z. 88–153 (`ui.toast`, `ui.fehler`)
- `00-kern.js` Z. 89–99 (`LW.fehlerText`)
- `35-htmldossier.js` Z. 100–183
- die Aufrufer von `LW.oeffne` in anderen Modulen

Seit dem Commit hat sich keine dieser Dateien geändert (`git diff 1c38e33 HEAD` ist leer). Die Zeilenangaben gelten darum für den Commit und für main.

**Belegstand:** Alles ist **nur gelesen**. Es gibt keinen Browser in dieser Sitzung, nichts ist im Browser geprüft. «gelesen» heisst: im Code gesehen. «vermutet» heisst: abgeleitet, nicht vorgeführt. Code ist nicht geändert.

## Was die Reparatur richtig macht (gelesen)

- **Beim Öffnen und bei «Neu» wird zuerst gespeichert.** Geht das nicht, bleibt das alte Dokument offen. Das macht `allesGespeichert` (Z. 233–241), das wiederholt, bis nichts Ungespeichertes mehr da ist. Erst danach folgt `setzeDoc`.
- **Änderungen während des Ladens werden gesichert.** Wird während `A.laden` weiter getippt, sichert der zweite Durchlauf `allesGespeichert` (Z. 261) das vor dem Wechsel.
- **Kein leeres Dokument bleibt liegen.** Lässt sich das alte Dokument beim Anlegen nicht speichern, wird das neue, leere wieder gelöscht (Z. 279).
- **Nur eine Fehlermeldung steht da.** `bleibtOffen` nimmt die B4-Meldung weg (Z. 244). `setzeDoc` räumt beim Wechsel alle Meldungen ab (Z. 222).
- **Die Meldungen bleiben stehen, bis man sie schliesst.** `ui.toast` lässt Fehler und Meldungen mit Knöpfen stehen (02-ui.js Z. 99). Ein Klick auf den Knopf nimmt die Meldung sofort weg, dann läuft die Aktion (02-ui.js Z. 134). Ein «Öffnen» oder «Anlegen» stapelt also keine Meldungen.

## Mängel

Sortiert nach Gewicht: hoch, mittel, niedrig. Bei jedem Mangel steht, ob er mit dem Commit kam oder schon vorher da war.

### M1 (hoch, schon vorher da): Geänderte HTML-Dossiers gehen beim Öffnen und bei «Neu» verloren

- **Stelle:** `16-rahmen.js` Z. 223. `setzeDoc` ruft `LW.htmlDossier.wegnehmen()` auf, sobald ein Dossier offen ist.
- **Gelesen:**
  - `wegnehmen` verwirft ungespeicherte Änderungen ohne Rückfrage. Das sagt der Kommentar in `35-htmldossier.js` Z. 138 selbst: «nur aufrufen, wenn nichts offen ist oder es gewollt ist».
  - `allesGespeichert` (Z. 233–241) sichert nur `LW.zustand.doc`, nie das offene Dossier. Dessen Änderungen stehen in `offen.geaendert` (35-htmldossier.js Z. 172).
  - Das Dossier liegt als eigene Hülle über der Seite (35-htmldossier.js Z. 181). `LW.oeffne` und `LW.neu` sind trotzdem erreichbar, etwa über «Neues Dokument» im App-Menü mit Cmd/Strg+N (`20-app.js` Z. 386) oder über Importe, die am Schluss `LW.oeffne` aufrufen (`44-import-word.js` Z. 647, `46-import-pptx.js` Z. 413, `48-import-html.js` Z. 662).
- **Folge (vermutet, im Browser ungeprüft):** Bei einem Dossier mit «Text ändern» und ungespeicherten Änderungen genügt Cmd+N → Anlegen, oder ein Import. Die Änderungen sind ohne Meldung weg.
- **Vorschlag:** In `LW.oeffne` und `LW.neu` vor dem Wechsel zuerst `LW.htmlDossier.schliessen(false)` abwarten. Das speichert ein geändertes Dossier, und `ok === false` lässt es offen (35-htmldossier.js Z. 127–136). Bei `false` `bleibtOffen` melden. `35-htmldossier.js` Z. 146 macht es beim Wechsel von Dossier zu Dossier schon so.

  Achtung: `schliessen` wechselt am Ende in die Bibliothek (Z. 134). Darum braucht es entweder eine Variante ohne Ansichtswechsel, oder `setzeDoc` zeigt danach wie heute den Editor. Das muss man im Browser prüfen.

### M2 (mittel, mit dem Commit): Zwei Fehlermeldungen hintereinander beim ersten Scheitern

- **Stelle:** `16-rahmen.js` Z. 504 (`zeigeSpeicherFehler`) zusammen mit Z. 244 (`bleibtOffen`).
- **Gelesen:**
  - Scheitert in `allesGespeichert` das Speichern zum ersten Mal (`fehlerPhase` ist noch `false`), zeigt `jetztSpeichern` zuerst die B4-Meldung «Das Dokument liess sich nicht speichern …».
  - Gleich danach entfernt `bleibtOffen` sie mit `.remove()` und zeigt «Das Dokument bleibt offen …».
  - Beide Meldungen haben `role="alert"` (02-ui.js Z. 101).
  - Der Fehler landet dreimal in der Konsole: Z. 471, `LW.fehlerText` in `ui.fehler` für B4 und noch einmal in `bleibtOffen` (00-kern.js Z. 90).
- **Folge (vermutet):** Ein Bildschirmleser liest unter Umständen beide Alarme. Sichtbar blitzt die erste Meldung kurz auf, weil sie mit Einfahr-Animation erscheint.
- **Vorschlag:** `allesGespeichert` einen Merker an `jetztSpeichern` geben lassen, zum Beispiel einen dritten Parameter `stumm`. Damit unterbleibt `zeigeSpeicherFehler`, und nur `letzterSpeicherFehler` wird gesetzt. Dann bleibt nur die Meldung von `bleibtOffen`.

### M3 (mittel, mit dem Commit): Nach «Lösen» oder «Erneut versuchen» ist der Wechsel vergessen

- **Stelle:** `16-rahmen.js` Z. 247 (Konfliktfall), Z. 495 (`speicherFehlerVorbei` nach gelungenem Speichern), Z. 447 (Knopf in der Statuszeile).
- **Gelesen:**
  - Im Konfliktfall bietet die Meldung nur «Lösen» an (Z. 247). Der Dialog speichert oder lädt das **offene** Dokument neu (Z. 482–483). Das gewünschte Öffnen oder Anlegen wird nicht wieder aufgenommen.
  - Klickt man im Fehlerfall in der Statuszeile auf «Erneut versuchen» und gelingt das Speichern, entfernt `speicherFehlerVorbei` auch die Meldung mit dem Knopf «Öffnen» bzw. «Anlegen».
- **Folge (vermutet):** Kein Datenverlust, aber es sieht aus, als sei der Klick verpufft. Man muss die Karte oder «Neues Dokument» erneut wählen.
- **Vorschlag:** Den letzten gescheiterten Wechsel merken (`var wechsel = nochmal`). Gelingt das Speichern danach (Z. 495) oder ist der Konflikt mit «Meinen Stand behalten» gelöst, eine kurze Meldung «Gespeichert. Jetzt öffnen?» mit dem Knopf `wechsel` zeigen. Ob das gewünscht ist, entscheidet David.

### M4 (mittel, schon vorher da): Die Ausnahme «gleiches Dokument» gilt für jedes erneute Öffnen

- **Stelle:** `16-rahmen.js` Z. 260–261.
- **Gelesen:**
  - Ist das zu öffnende Dokument schon offen (`gleich`), unterbleibt der zweite Speicherdurchlauf. Laut Kommentar ist das für «Anderen Stand laden» im Konfliktdialog gedacht (Z. 482).
  - Die Bedingung prüft aber nur die Id. Sie greift auch bei jedem anderen `LW.oeffne` auf das offene Dokument, etwa `49-beamer.js` Z. 296 oder die eigene Karte in der Bibliothek.
  - Was zwischen dem ersten Speichern (Z. 257) und dem Ende von `A.laden` geändert wurde, überschreibt dann `setzeDoc` mit dem geladenen Stand.
- **Folge (vermutet):** Das Zeitfenster ist kurz, nur die Dauer des Ladens. In der Bibliothek tippt man kaum. Bei langsamer Ablage (Konto) kann aber eine Änderung verloren gehen.
- **Vorschlag:** Die Ausnahme nur bei ausdrücklichem Wunsch zulassen. Der Konfliktdialog ruft `LW.oeffne(id, { andererStand: true })` auf, und Z. 260 prüft diesen Merker statt der Id.

### M5 (niedrig, mit dem Commit): Neues Dokument bleibt liegen, wenn das Wegräumen scheitert

- **Stelle:** `16-rahmen.js` Z. 279.
- **Gelesen:** Scheitert `A.loeschen(doc.id)`, steht der Fehler nur in der Konsole. Danach erscheint «bleibt offen» mit «Anlegen». Ein Klick legt ein **weiteres** neues Dokument an (`LW.neu` erzeugt eine neue Id, Z. 273).
- **Folge (vermutet):** In der Bibliothek liegen dann zwei leere Dokumente mit demselben Titel, ohne Hinweis.
- **Vorschlag:** Bei gescheitertem Wegräumen das schon angelegte Dokument wiederverwenden. `nochmal` öffnet dann `doc.id` mit `LW.oeffne`, statt neu anzulegen. Oder die Meldung sagt, dass «Ohne Titel» in der Bibliothek liegt.

### M6 (niedrig, schon vorher da): Fehler nach dem Wechsel bleiben ohne Meldung

- **Stelle:** `16-rahmen.js` Z. 257/267 und 263–265.
- **Gelesen:** Der Fehlerzweig in Z. 267 ist das zweite Argument desselben `.then`. Er fängt nur Fehler aus `allesGespeichert` und `A.laden`, nicht aus dem Erfolgszweig Z. 258–266. Wirft dort `setzeDoc`, `LW.setzeModus` oder `LW.zeigeAnsicht`, endet `LW.oeffne` mit einem abgelehnten Promise. Die meisten Aufrufer fangen das nicht, etwa die Karte in Z. 339 und `41-bibliothek-plus.js` Z. 166.
- **Folge (vermutet):** Keine Meldung, und der Zustand ist halb gewechselt. `LW.zustand.doc` ist schon neu, die Ansicht nicht.
- **Vorschlag:** Am Ende von `LW.oeffne` ein `.catch(function (e) { meldeFehler('Das Dokument liess sich nicht öffnen', e); return null; })` anhängen, wie `LW.neu` es in Z. 285 hat.

### M7 (niedrig, mit dem Commit): Aufrufer melden Erfolg, obwohl nichts geöffnet wurde

- **Stelle:** `46-import-pptx.js` Z. 413–416 (die Ursache liegt im Rückgabewert `null` von `bleibtOffen`, `16-rahmen.js` Z. 253).
- **Gelesen:**
  - Gibt `LW.oeffne` `null` zurück (bleibt offen), zeigt der PowerPoint-Import trotzdem «PowerPoint-Datei übernommen». Nur den Bericht lässt er weg.
  - `34-fassungen.js` Z. 277 und `37-serie.js` Z. 414 prüfen den Rückgabewert richtig.
- **Folge (vermutet):** Zwei Meldungen, die sich widersprechen. Die Datei liegt aber tatsächlich in der Bibliothek, also kein Verlust.
- **Vorschlag:** In `46-import-pptx.js` die Erfolgsmeldung nur bei `d` zeigen. Sonst «Übernommen, liegt in der Bibliothek. Öffnen ging nicht, siehe Meldung.» Das ist ausserhalb von 16-rahmen.js und betrifft 46-import-pptx.js.

### M8 (niedrig, schon vorher da): `.remove()` statt `lwWeg` beim Wegnehmen der Meldung

- **Stelle:** `16-rahmen.js` Z. 244 und Z. 475.
- **Gelesen:** `ui.toast` gibt jeder Meldung `t.lwWeg` mit. Das bringt den Fokus dorthin zurück, wo er vor der Meldung war (02-ui.js Z. 115–124). `bleibtOffen` und `speicherFehlerVorbei` nehmen die Meldung mit `.remove()` weg.
- **Folge (vermutet):** Stand der Tastaturfokus in der Meldung, etwa auf «Meldung schliessen», und speichert es dann im Hintergrund erfolgreich, fällt der Fokus auf `body`.
- **Vorschlag:** `fehlerMeldung.lwWeg ? fehlerMeldung.lwWeg(true) : fehlerMeldung.remove()`.

## Nicht geprüft

- **Browser:** Nichts ist im Browser vorgeführt. Der Commit sagt selbst «nur Testkopie geprüft».
  - Am wichtigsten ist eine Vorführung von M1: Dossier öffnen → «Text ändern» → tippen → Cmd+N → Anlegen.
  - Danach eine Vorführung von M2 und M3 mit einer Ablage, die das Speichern verweigert.
- **Andere Ablagen:** Das Verhalten von `A.speichern` und `A.laden` in den Ablagen «Konto», «Datei» und «Browser» (04-ablage.js) ist nicht gelesen. Wann `e.konflikt` gesetzt wird, ist darum nur aus 16-rahmen.js abgeleitet.
- **Bibliothek-Plus:** `41-bibliothek-plus.js` (Papierkorb, Schliessen über `LW.bibliothekKern.schliesse`) ist nur auf Aufrufe von `LW.oeffne` durchsucht.
