# Paket fach-a: Bericht

Stellen = geänderte oder neue Zeilen laut `diff` gegen src-original (grob). Alle geänderten JS-Dateien bestehen `node --check`; die CSS-Datei hat gleich viele { und }.

| Nr | Stand | Dateien | was genau und warum |
|---|---|---|---|
| A1/A2 | teilweise | 34, 35, 37, 31, 36, 20, 38 | «Projektdatei laden» wird «Projektdatei übernehmen» (Knopf, Befehlstitel, Meldung); «HTML herunterladen» wird «Als HTML speichern»; «noch nicht vorhanden/möglich» und «in dieser Version/Fassung noch nicht» werden «noch nicht verfügbar»; «Sicherung jetzt» wird «Jetzt sichern»; «Speichern» im Alternativtext-Dialog wird «Übernehmen». Innensprache (Etappe, Paket, Artefakt, Wnn) stand sichtbar nirgends in meinen Dateien, nur in Kommentaren. |
| B1 | umgesetzt | 08, 20, 31, 34, 35, 37 | Alle Rohfehler (`e.message`, `msg(e)`) durch `ui.fehler(was, e)` bzw. `LW.fehlerText` ersetzt, überall abgesichert (Rückfall: `was + '.'`). Eigene, fertig formulierte Sätze (Prüfmeldungen der Projektdatei, Vault-Ordner, Seriendruck-Liste) bleiben sichtbar: In 34 und 31 sind sie mit `e.satz = true` markiert und werden direkt gezeigt. Nicht geändert: 37-serie.js `uebernimm` (Zeile 290) zeigt die geprüften Listenfehler im Dialog; 34 Kennwort-Dialog zeigt nur eigene Sätze oder «Das Kennwort stimmt nicht …». |
| B2 | teilweise | 37, 34, 31, 20 | Seriendruck-PDF: `ui.fortschritt` plus `LW.einmal('serie-pdf', …)` (Doppelstart-Schutz). Projektdatei speichern, «Vault neu einlesen» (Befehl) und «Sicherung jetzt»: `ui.fortschritt`. HTML-Dossier speichern hat schon Fortschritt in der Statuszeile und `laeuft`-Schutz: unverändert. Projektdatei übernehmen und der Vault-Dialog haben eigene Anzeige: nicht umgebaut. |
| B3 | umgesetzt | 13, 30, 12, 36 | `ui.geloescht` nach Objekt, Zeile, Spalte, Tabelle, Formatvorlage und Ausfüllfeld (Dialog und Rechtsklick) löschen; Rückfall auf gewöhnliche Meldung. Fassung löschen ist nicht rücknehmbar und bleibt `ui.frage` mit `sperre`. |
| B8 | teilweise | 34, 36, 31 | Leerzustände «Noch keine früheren Fassungen», «Keine Ausfüllfelder», Vault-Trefferliste über `ui.leer({klein:true})` (Rückfall: `lw-leer--klein`). Nicht umgesetzt: Vorschau-Leertexte im Vault-Dialog (bleiben Text in der Vorschau). |
| B9 | umgesetzt | 15, 13, 30, 34, 36, 38, 12, 31 | `eingabe: true` bei Vorführen, Lage und Grösse, Tabelle einfügen, Ausfüllfeld, Kennwort (2 Dialoge), Alternativtext. Anzeige-Dialoge mit «Schliessen» (ghost): Formatvorlagen (war «Fertig»), Barrierefreiheit prüfen, Vault ohne Zugang (waren haupt). Nicht gesetzt: Seriendruck und Vault-Suche (Schliessen-Dialoge mit Arbeitsfeldern, eine Verwerfen-Frage wäre störend). |
| B10 | umgesetzt | 34 | Meldung nennt die geprüften Grenzen: höchstens 54 MB, ohne Kennwort höchstens 40 MB. Zweite Meldung ebenso. |
| C11/D5 | umgesetzt | css/13b | Namensschild der Führungslinien 10 px wird `var(--fs-mini,12px)`. Übrige CSS-Dateien haben keine Schrift unter 12 px und keine «aus»-Deckkraft. css/40-seite.css (Papier) unverändert. Inline-CSS im Vault-Dialog (12 px und mehr) ist in Ordnung. |

## Neue Dateien
Keine.

## Offene Punkte / Reste
- Sichtbarer Rest «Lernwerkzeug-Artefakt»: echter Ordnername auf dem Mac (03-ablage-datei.js:9, 20-app.js:9, Text in der Rückfrage Zeile 212 und im Dialog «App und Dateien»). Ein Umbenennen wäre eine Datenänderung: nicht umgesetzt.
- Alle anderen Treffer von «Etappe/Artefakt» stehen in Kommentaren.
- css/35, 72, 76, 78 und die JS-Dateien 05, 06, 07, 09, 10, 10b, 33: keine Änderung nötig.
- Nicht in der Oberfläche geprüft: nur `node --check`. Die Bausteine `ui.fehler`, `ui.fortschritt`, `ui.geloescht`, `ui.leer`, `LW.einmal`, `LW.fehlerText` und `eingabe` kommen aus Paket «kern»; ohne sie greifen die Rückfälle.
