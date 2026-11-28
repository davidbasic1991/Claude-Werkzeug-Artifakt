# Gegenprüfung Bereich «kern» (00/02/03/04/11/14/16/17/18/41/50/58, Gerüst, CSS)

Vorgehen: alle Diffs gelesen, Verdachte am Code nachgelaufen, `LW.fehlerText` in node mit 15 Fällen ausprobiert (vorher und nachher). Nichts im Browser geprüft, kein Bildschirmleser. `node --check` nach jeder Änderung fehlerfrei (00-kern, 11-seiten, 16-rahmen, 41-bibliothek-plus), kein `</script`; CSS-Klammern gezählt (00-werte 15/15, 60-kern 169/169).

## Bestätigte Fehler

| Fehler | Datei:Zeile | bestätigt wie | behoben |
|---|---|---|---|
| Druckwelt verändert: Kasten auf dem Papier und in der Vorführung mit 8 px statt 6 px Rundung (`--r-m:var(--r2)` in `.lw-seite,.lw-hell`; `#lw-schau` ist `.lw-hell`); in der Oberfläche 14 px statt 6 px | src/css/00-werte.css:78 und :141 (vorher :78, :140); Verbraucher 59-kasten.css:4, :40 `var(--r-m,6px)` | gelesen: `--r-m` hat nur diesen einen Verbraucher, vorher war es nirgends gesetzt | ja: `--r-m` wieder ungesetzt (beide Stellen), Kasten nutzt wie vorher 6 px. Folge: Token `--r-m` aus D6 gibt es nicht mehr |
| Druckweg verändert: `.lw-ed-mitte` hat jetzt `contain:paint` (05-glas.css:48, D10); die Druckregel setzt es nicht zurück (Paint-Containment schneidet ab und ändert den Bezugsrahmen, auch im Druck) | src/css/60-kern.css:37 | gelesen: Druckblock 60-kern.css:34-41 setzt overflow/position, nicht contain | ja: im Druck `.lw-ed-mitte{contain:none !important}`. Dass `backdrop-filter` im Druck jetzt fehlt, bleibt (vermutlich besser) |
| `<main id="lw-buehne" tabindex="-1">` fängt jeden Klick auf eine leere Stelle (Band, Seitenleiste, Panel): der Fokus geht auf main statt body. `fokusOk()` (58-werkzeugleiste.js:425) lässt dann die Werkzeugtasten V/T/U/H/Z, Leertaste und Esc nicht mehr zu | src/rest/20-geruest.html:90 | Ablauf gelesen: Klick fokussiert den nächsten fokussierbaren Vorfahren; fokusOk prüft auf body bzw. #lw-arbeitsflaeche | ja: tabindex entfernt. Die Sprungmarke setzt den Fokus weiter per JS (16-rahmen.js `fokusZiel`, nie main) |
| `LW.fehlerText` doppelt: Grund mit eigener Handlung bekam noch «Versuch es noch einmal.» (z. B. 04-ablage «… Versuch es noch einmal. Versuch es noch einmal.»); Grund, der schon im Satz steht, kam zweimal (40-export-pdf.js:1123 `was + ': ' + e.message`) | src/js/00-kern.js:93-98 | node: Fälle 2, 6, 7, 9 vorher doppelt, nachher einfach | ja: Grund entfällt, wenn er schon im Satz steht; kein Zusatz, wenn der Grund schon eine Handlung nennt |
| `aria-expanded` falsch «false», solange das Menü offen ist: Wird ein Menü innerhalb von 200 ms neu geöffnet (Klick auf denselben Knopf), meldet der MutationObserver des alten Menüs (erst jetzt entfernt, weiches Schliessen) «zu» | src/js/16-rahmen.js:145 (Hilfe «?», Menü «Dokument»), src/js/41-bibliothek-plus.js:193 | Ablauf: vorher wurde das Menü sofort entfernt (Mikroaufgabe vor dem click), jetzt 200 ms später | ja: Knopf merkt sein Menü (`knopf.lwMenu`), nur das eigene setzt zurück (wie 14-band.js:118) |
| «Rückgängig» nimmt einen fremden Schritt zurück, wenn `LW.aendern` beim Seitenlöschen scheitert (die Meldung mit Knopf kam trotzdem) | src/js/11-seiten.js:312-321 | gelesen: Rückgabe von `LW.aendern` wurde nicht geprüft; neu ist der Knopf «Rückgängig» | ja: `ui.geloescht` nur bei `true` |

## Aufrufer in fremden Modulen (nicht geändert, nur gemeldet)

| Abweichung | Datei:Zeile |
|---|---|
| `fort.fehler(t, e)` mit ganzem Satz samt Handlung; bei «Bibliothek konnte nicht geladen werden» hängt `fehlerText` zusätzlich «Es gibt gerade keine Verbindung zum Internet …» an (widerspricht dem Satz, die Datei liegt lokal). Besser `fort.fertig(t, 'fehler')` wie 44-import-word.js:685 | 42-export-pptx.js:1357, 45-export-word.js:1061 |
| `was + ': ' + e.message` als Satzanfang (Rohtext-Weg); durch die Kern-Korrektur jetzt nicht mehr doppelt, aber gegen die Regel «was = Satzanfang» | 40-export-pdf.js:1123 |
| Sonst stimmen alle Aufrufe von `ui.fehler`, `ui.fortschritt` (nur text/anteil/fertig/fehler/weg), `LW.einmal` (name, was, fn mit Promise), `ui.geloescht`, `ui.leer`, `ui.bericht` mit den Signaturen überein (grep über src/js) | – |

## Unbestätigte Vermutungen (nicht geändert)

- **Ansagen der Meldungen:** `#lw-toasts` hat kein `aria-live` mehr (20-geruest.html:167); jeder Toast trägt `role=status`. Neu eingefügte `role=status`-Elemente sagen viele Bildschirmleser nicht an (`role=alert` schon). Damit wären «Kopie angelegt», «Seite gelöscht», Fortschritt stumm. Nicht mit Bildschirmleser geprüft. Rückweg: `aria-live="polite"` am Behälter (war der alte Stand).
- **Tab aus einem Menü im Dialog:** 02-ui.js:503 schliesst bei Tab und gibt den Fokus zurück, ohne `preventDefault`; der Browser tabbt dann vom Auslöser weiter, am letzten Element des Dialogs aus der Fokusfalle hinaus (Falle hängt an `dlg`, sieht das Ereignis nicht).
- **appFrei-Leck:** Eine Promise-Handlung im Dialog, die nie endet, lässt `appFrei` > 0 (02-ui.js:316); danach macht kein Dialog `#lw-app` mehr inert (fällt auf das alte Verhalten zurück, hängt aber nicht).
- **B4-Meldung verdrängt:** Bei mehr als 5 Meldungen nimmt 02-ui.js:143 die älteste weg, auch die stehende Speicherfehler-Meldung; sie kommt in derselben Fehlerphase nicht wieder (16-rahmen.js `zeigeSpeicherFehler`). Statuszeile zeigt den Fehler weiter.
- **ui.geloescht:** Marke aus Länge und Titel (02-ui.js:203). Bei vollem Verlauf (200 Schritte) und gleichem Titel ändert sie sich nicht; die Meldung bliebe, «Rückgängig» nähme den neueren Schritt.
- **aria-haspopup an fremden Knöpfen:** 02-ui.js:510 setzt es dauerhaft an jedem fokussierten Knopf, auch bei Kontextmenüs (z. B. Seitenkarte nach Rechtsklick).
- **Stapelung:** `.lw-sb:not(.lw-frei){z-index:1}` (05-glas.css:140) macht fixierte Bereiche zu eigenen Ebenen; Namensschilder darin (z-index 60) können unter Elementen der Bühne mit z-index ≥ 2 liegen.
- **Vorführung:** Leiste 60-kern.css:152-153 Fokusabstand 1→2 px, gesperrt .45→.5 (D5). Bühne und Blatt selbst unverändert.
- **Ohne Meldung im Bericht:** linker Bereich und `--schiene-b` 70→76 px (03-glas.js:360, 00-werte.css:81). Vermutlich gewollt (12-px-Schrift).

## Geprüft, ohne Befund
Dialog-Stapel und Dialog aus Dialog (inert erst beim letzten frei, Fokus zurück), Fremd-inert von 15-schau/78-schwebe, Menü und Toasts ausserhalb `#lw-app`, Esc-Reihenfolge Menü/Dialog/Toast, Toast-Timer, Fortschritt-API, `LW.einmal`, localStorage `lw1-ui:` (kaputt, leer, unsinnige Werte: try/catch und Klemmung), keine Dokumentdaten berührt, Befehlsfeld (Pfeile, Enter, Esc, activedescendant), Reiter in Band/Panel/Seitenleiste, Seitenkarten-Hülle (Tastatur, Ziehen), entfernte ids (`lw-status-hilfe`, Schiene «funktionen») ohne weitere Nutzer, `--x/--y` als `<percentage>` (nur am selben Element gelesen), Papier-Tokens (`--schrift`, `--fs-klein` auf `.lw-seite` eigen).
