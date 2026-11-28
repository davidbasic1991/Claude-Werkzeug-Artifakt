# TEXTE.md: Oberflächentexte (Befehle und Menüband)

Auftrag «Opus B», Haiku-B2 (Texte). Nur gelesen, nichts im Repository geändert. Stand: Repository /home/user/lernwerkzeug, Dateien so wie sie beim Lesen waren.

**Kennzeichnung:** **gemessen** = per Skript oder Node-Lauf aus dem Quellcode ermittelt (Ladelauf der Menüdaten in Node mit Stub-DOM, Zählung per Python). **gelesen** = Quelltext-Stelle im Editor geprüft. **vermutet** = Heuristik oder Urteil, nicht im Browser geprüft.

## Zählungen

- Befehlstitel gesamt: **372** (davon 65 aus Schleifen oder Helferfunktionen, Spalte «Hinweis»). Quelle: gemessen. Gleiche IDs doppelt: keine.
- Menüband-Einträge: **317** Zeilen, davon **307** Bedienelemente (Knöpfe, Schalter, Auswahlfelder, Zahlenfelder, Katalog), **10** Trennstriche (nicht in Tabelle 2b).
- Reiter: **22** (Dokument 7 Reiter, Präsentation 8, Kontext 5, davon 2 versteckt ohne Gruppen). Gruppen gesamt: **95**. Gemessen.
- Befehls-IDs im Menüband ohne eigenen Befehl (Funktionsknöpfe mit «f:W…»/«f:P…»): **80**. Diese Knöpfe verweisen auf eine Funktions-ID (z. B. W17, P4), nicht auf eine Befehls-ID; in Tabelle 1 tauchen sie nicht auf. Gemessen.
- Auffällige Einträge in Abschnitt 3: siehe dort. Überladung: 7 Gruppen mit mehr als 8 Bedienelementen, 3 Reiter mit mehr als 7 Gruppen (gemessen).

## 1. Befehlstitel (vollständig)

Spalte «Hinweis»: leer = `LW.befehl('id', { titel: '…' })` steht wörtlich in der Datei. «dynamisch» = Titel oder ID kommt aus einer Schleife oder Helferfunktion, Quelle in der Spalte. Zeile = Zeile des `titel:`-Eintrags (bei Helfern die Aufrufzeile).

| id | Titel | Datei:Zeile | Hinweis |
|---|---|---|---|
| `text.aus-links` | Linksbündig | 12-text.js:173 | dynamisch (Schleife, Titel aus Liste) |
| `text.aus-mitte` | Zentriert | 12-text.js:173 | dynamisch (Schleife, Titel aus Liste) |
| `text.aus-rechts` | Rechtsbündig | 12-text.js:173 | dynamisch (Schleife, Titel aus Liste) |
| `rahmen.autofit-text` | Text bei Überlauf verkleinern | 12b-autofit.js:219 | dynamisch (TITEL in 12b-autofit.js:199) |
| `rahmen.autofit-form` | Form an Text anpassen | 12b-autofit.js:219 | dynamisch (TITEL in 12b-autofit.js:199) |
| `rahmen.autofit-aus` | Nicht automatisch anpassen | 12b-autofit.js:219 | dynamisch (TITEL in 12b-autofit.js:199) |
| `objekt.fassung-lehr` | Objekt nur für die Lehrperson | 13-objekte.js:1137 | dynamisch (Schleife) |
| `objekt.fassung-lern` | Objekt nur für Lernende | 13-objekte.js:1137 | dynamisch (Schleife) |
| `objekt.fassung-alle` | Objekt für beide Fassungen | 13-objekte.js:1137 | dynamisch (Schleife) |
| `objekt.anker-inline` | Mit Text in Zeile | 13i-anker.js:457 | dynamisch (V.TITEL in 13i-anker.js:32) |
| `objekt.anker-ueber` | Über dem Text | 13i-anker.js:457 | dynamisch (V.TITEL in 13i-anker.js:32) |
| `objekt.anker-eigen` | An Absatz verankert | 13i-anker.js:457 | dynamisch (V.TITEL in 13i-anker.js:32) |
| `objekt.anker-loesen` | Anker lösen | 13i-anker.js:457 | dynamisch (V.TITEL in 13i-anker.js:32) |
| `felder.einfuegen.text` | Textfeld einfügen | 36-felder.js:236 | dynamisch (KURZ in 36-felder.js:8 + " einfügen") |
| `felder.einfuegen.mehrzeilig` | Textfeld mit mehreren Zeilen einfügen | 36-felder.js:236 | dynamisch (KURZ in 36-felder.js:8 + " einfügen") |
| `felder.einfuegen.ankreuz` | Ankreuzfeld einfügen | 36-felder.js:236 | dynamisch (KURZ in 36-felder.js:8 + " einfügen") |
| `felder.einfuegen.auswahl` | Auswahlfeld (Radio) einfügen | 36-felder.js:236 | dynamisch (KURZ in 36-felder.js:8 + " einfügen") |
| `objekt.vorn` | Ganz nach vorn | 13-objekte.js:1233 | dynamisch (Schleife, Liste in 13-objekte.js:1230) |
| `objekt.vor` | Eine Ebene nach vorn | 13-objekte.js:1233 | dynamisch (Schleife, Liste in 13-objekte.js:1230) |
| `objekt.zurueck` | Eine Ebene nach hinten | 13-objekte.js:1233 | dynamisch (Schleife, Liste in 13-objekte.js:1230) |
| `objekt.hinten` | Ganz nach hinten | 13-objekte.js:1233 | dynamisch (Schleife, Liste in 13-objekte.js:1230) |
| `ausrichten.links` | Links ausrichten | 63-ausrichten.js:31 | dynamisch (Schleife, AUSRICHTEN in 63-ausrichten.js:26) |
| `ausrichten.mitte` | Waagrecht mittig ausrichten | 63-ausrichten.js:31 | dynamisch (Schleife, AUSRICHTEN in 63-ausrichten.js:26) |
| `ausrichten.rechts` | Rechts ausrichten | 63-ausrichten.js:31 | dynamisch (Schleife, AUSRICHTEN in 63-ausrichten.js:26) |
| `ausrichten.oben` | Oben ausrichten | 63-ausrichten.js:31 | dynamisch (Schleife, AUSRICHTEN in 63-ausrichten.js:26) |
| `ausrichten.zentrum` | Senkrecht mittig ausrichten | 63-ausrichten.js:31 | dynamisch (Schleife, AUSRICHTEN in 63-ausrichten.js:26) |
| `ausrichten.unten` | Unten ausrichten | 63-ausrichten.js:31 | dynamisch (Schleife, AUSRICHTEN in 63-ausrichten.js:26) |
| `uebergang.art.keiner` | Übergang: Ohne | 14f-band-praesentation.js:90 | dynamisch (Schleife, UEB_ARTEN Zeile 41; Titel mit Präfix) |
| `uebergang.art.ueberblenden` | Übergang: Überblenden | 14f-band-praesentation.js:90 | dynamisch (Schleife, UEB_ARTEN Zeile 41; Titel mit Präfix) |
| `uebergang.art.schieben` | Übergang: Schieben | 14f-band-praesentation.js:90 | dynamisch (Schleife, UEB_ARTEN Zeile 41; Titel mit Präfix) |
| `uebergang.art.wischen` | Übergang: Wischen | 14f-band-praesentation.js:90 | dynamisch (Schleife, UEB_ARTEN Zeile 41; Titel mit Präfix) |
| `uebergang.art.aufdecken` | Übergang: Aufdecken | 14f-band-praesentation.js:90 | dynamisch (Schleife, UEB_ARTEN Zeile 41; Titel mit Präfix) |
| `uebergang.art.teilen` | Übergang: Teilen | 14f-band-praesentation.js:90 | dynamisch (Schleife, UEB_ARTEN Zeile 41; Titel mit Präfix) |
| `uebergang.art.zoomen` | Übergang: Zoomen | 14f-band-praesentation.js:90 | dynamisch (Schleife, UEB_ARTEN Zeile 41; Titel mit Präfix) |
| `uebergang.art.schwarzblende` | Übergang: Schwarzblende | 14f-band-praesentation.js:90 | dynamisch (Schleife, UEB_ARTEN Zeile 41; Titel mit Präfix) |
| `animation.effekt.erscheinen` | Animation: Erscheinen | 14f-band-praesentation.js:224 | dynamisch (Schleife, ANIM_SCHNELL Zeile 207; Titel mit Präfix) |
| `animation.effekt.einblenden` | Animation: Einblenden | 14f-band-praesentation.js:224 | dynamisch (Schleife, ANIM_SCHNELL Zeile 207; Titel mit Präfix) |
| `animation.effekt.einfliegen` | Animation: Einfliegen | 14f-band-praesentation.js:224 | dynamisch (Schleife, ANIM_SCHNELL Zeile 207; Titel mit Präfix) |
| `animation.effekt.zoomen` | Animation: Zoomen | 14f-band-praesentation.js:224 | dynamisch (Schleife, ANIM_SCHNELL Zeile 207; Titel mit Präfix) |
| `animation.effekt.pulsieren` | Animation: Pulsieren | 14f-band-praesentation.js:224 | dynamisch (Schleife, ANIM_SCHNELL Zeile 207; Titel mit Präfix) |
| `animation.effekt.vergroessern` | Animation: Vergrössern | 14f-band-praesentation.js:224 | dynamisch (Schleife, ANIM_SCHNELL Zeile 207; Titel mit Präfix) |
| `animation.effekt.ausblenden` | Animation: Ausblenden | 14f-band-praesentation.js:224 | dynamisch (Schleife, ANIM_SCHNELL Zeile 207; Titel mit Präfix) |
| `animation.effekt.hinausfliegen` | Animation: Hinausfliegen | 14f-band-praesentation.js:224 | dynamisch (Schleife, ANIM_SCHNELL Zeile 207; Titel mit Präfix) |
| `fluss.verbinden` | Hauptrahmen zu einem Textstrom verbinden | 06b-story.js:331 |  |
| `ablage.migration-pruefen` | Umstellung der Dokumente prüfen (nichts wird gespeichert) | 06d-migrationen.js:151 |  |
| `absatz.abschnitt` | Abschnittsumbruch davor | 07b-abschnitte.js:180 |  |
| `bild.einfuegen` | Bild aus Datei einfügen | 08-medien.js:169 |  |
| `seite.ueberlauf` | Rest auf neue Seite schieben | 10-editor.js:750 |  |
| `fluss.einschalten` | Textfluss einschalten | 10d-fluss.js:487 |  |
| `fluss.ausschalten` | Textfluss ausschalten | 10d-fluss.js:498 |  |
| `absatz.seitenumbruch` | Seitenumbruch davor | 10d-fluss.js:530 |  |
| `absatz.zusammenhalten` | Nicht vom nächsten Absatz trennen | 10d-fluss.js:531 |  |
| `seite.neu` | Neue Seite oder Folie | 11-seiten.js:390 |  |
| `seite.duplizieren` | Seite oder Folie duplizieren | 11-seiten.js:413 |  |
| `seite.loeschen` | Seite oder Folie löschen | 11-seiten.js:427 |  |
| `seite.hoch` | Seite nach oben | 11-seiten.js:453 |  |
| `seite.runter` | Seite nach unten | 11-seiten.js:454 |  |
| `seiten.sortieren` | Seiten sortieren | 11-seiten.js:457 |  |
| `seite.doppelseiten` | Doppelseiten (Druckbogen) | 11b-bogen.js:139 |  |
| `text.marker` | Textmarker | 12-text.js:103 |  |
| `text.marker-weg` | Textmarker entfernen | 12-text.js:113 |  |
| `zeichenvorlage.setzen` | Zeichenvorlage zuweisen | 12-text.js:194 |  |
| `vorlage.setzen` | Formatvorlage zuweisen | 12-text.js:207 |  |
| `vorlage.abweichungen-loeschen` | Abweichungen löschen | 12-text.js:246 |  |
| `vorlage.neu-definieren` | Neu definieren | 12-text.js:251 |  |
| `text.ausrichtung` | Ausrichtung | 12-text.js:363 |  |
| `bearbeiten.ausschneiden` | Ausschneiden | 12-text.js:374 |  |
| `bearbeiten.kopieren` | Kopieren | 12-text.js:376 |  |
| `bearbeiten.einfuegen` | Einfügen | 12-text.js:384 |  |
| `vorlagen.verwalten` | Formatvorlagen | 12-text.js:429 |  |
| `format.uebertragen` | Format übertragen | 12-text.js:596 |  |
| `rahmen.autofit` | Textanpassung umschalten | 12b-autofit.js:202 |  |
| `nummerierung.neu` | Neue Liste aus dieser Liste | 12c-nummerierung.js:276 |  |
| `nummerierung.anwenden` | Liste anwenden | 12c-nummerierung.js:309 |  |
| `nummerierung.neuBeginnen` | Nummerierung neu beginnen | 12c-nummerierung.js:326 |  |
| `nummerierung.bearbeiten` | Liste bearbeiten | 12c-nummerierung.js:397 |  |
| `objekt.waehlen` | Rahmen wählen (verschieben, Grösse) | 13-objekte.js:1211 |  |
| `objekt.zeige` | Objekt zeigen und wählen | 13-objekte.js:1217 |  |
| `objekt.einrasten` | Intelligente Führungslinien ein oder aus | 13-objekte.js:1221 |  |
| `objekt.lage` | Lage und Grösse | 13-objekte.js:1225 |  |
| `objekt.duplizieren` | Objekt duplizieren | 13-objekte.js:1226 |  |
| `objekt.loeschen` | Objekt löschen | 13-objekte.js:1227 |  |
| `objekt.gruppieren` | Objekte gruppieren | 13-objekte.js:1233 |  |
| `objekt.gruppe-aufheben` | Gruppierung aufheben | 13-objekte.js:1239 |  |
| `objekt.sperren` | Objekt sperren | 13-objekte.js:1243 |  |
| `objekt.entsperren` | Objekt entsperren (ohne Auswahl: alle der Seite) | 13-objekte.js:1248 |  |
| `objekt.alle-entsperren` | Alle auf der Seite entsperren | 13-objekte.js:1256 |  |
| `objekt.kopieren` | Objekt kopieren | 13-objekte.js:1260 |  |
| `objekt.ausschneiden` | Objekt ausschneiden | 13-objekte.js:1261 |  |
| `objekt.einfuegen` | Objekt einfügen (aus der Objekt-Ablage) | 13-objekte.js:1262 |  |
| `objekt.einfuegen-original` | Objekt an Originalposition einfügen | 13-objekte.js:1265 |  |
| `objekt.alles-waehlen` | Alles auf der Seite wählen | 13-objekte.js:1268 |  |
| `textrahmen.neu` | Textrahmen einfügen | 13-objekte.js:1269 |  |
| `rahmen.gestalten` | Rahmen gestalten … | 13c-rahmenstil.js:290 |  |
| `rahmen.stil-kopieren` | Gestaltung kopieren (Pipette) | 13c-rahmenstil.js:291 |  |
| `rahmen.stil-einfuegen` | Gestaltung einfügen | 13c-rahmenstil.js:292 |  |
| `rahmen.stil-entfernen` | Gestaltung entfernen | 13c-rahmenstil.js:293 |  |
| `kette.verknuepfen` | Verknüpfung erstellen | 13d-ketten.js:161 |  |
| `kette.trennen` | Verknüpfung aufheben | 13d-ketten.js:166 |  |
| `kette.zeigen` | Verkettungen zeigen | 13d-ketten.js:167 |  |
| `umfluss.keiner` | Kein Umfluss (Text läuft darunter durch) | 13e-umfluss.js:322 |  |
| `umfluss.rechteck` | Umfluss: Quadrat | 13e-umfluss.js:323 |  |
| `umfluss.kontur` | Umfluss: Passend (folgt dem Umriss) | 13e-umfluss.js:324 |  |
| `umfluss.oben-unten` | Umfluss: Oben und unten | 13e-umfluss.js:325 |  |
| `umfluss.abstand` | Abstand zum Text | 13e-umfluss.js:326 |  |
| `umfluss.ignorieren` | Text umfliessen ignorieren | 13e-umfluss.js:327 |  |
| `umfluss.zeigen` | Textumbruch | 13e-umfluss.js:331 |  |
| `ebene.neu` | Ebene hinzufügen | 13f-ebenen.js:230 |  |
| `ebene.umbenennen` | Ebene umbenennen | 13f-ebenen.js:231 |  |
| `ebene.loeschen` | Ebene löschen | 13f-ebenen.js:232 |  |
| `ebene.hoch` | Ebene nach vorn | 13f-ebenen.js:236 |  |
| `ebene.runter` | Ebene nach hinten | 13f-ebenen.js:237 |  |
| `ebene.sichtbar` | Ebene ein- oder ausblenden | 13f-ebenen.js:238 |  |
| `ebene.sperren` | Ebene sperren oder entsperren | 13f-ebenen.js:242 |  |
| `ebene.druck` | Ebene druckbar oder nicht druckbar | 13f-ebenen.js:246 |  |
| `ebene.auswahl-hierher` | Auswahl auf diese Ebene legen | 13f-ebenen.js:250 |  |
| `hilfslinie.neu` | Hilfslinie hinzufügen | 13g-hilfslinien.js:279 |  |
| `hilfslinie.setze` | Hilfslinie verschieben | 13g-hilfslinien.js:309 |  |
| `hilfslinie.loeschen` | Hilfslinie löschen | 13g-hilfslinien.js:310 |  |
| `hilfslinien.zeigen` | Hilfslinien ein- oder ausblenden | 13g-hilfslinien.js:311 |  |
| `hilfslinien.sperren` | Hilfslinien sperren oder entsperren | 13g-hilfslinien.js:318 |  |
| `hilfslinien.loeschen` | Alle Hilfslinien der Seite löschen | 13g-hilfslinien.js:325 |  |
| `raster.zeigen` | Raster anzeigen oder ausblenden | 13g-hilfslinien.js:330 |  |
| `raster.ausrichten` | Am Raster ausrichten | 13g-hilfslinien.js:337 |  |
| `grundlinie.zeigen` | Grundlinienraster anzeigen oder ausblenden | 13g-hilfslinien.js:344 |  |
| `grundlinie.einstellen` | Abstand des Grundlinienrasters einstellen | 13g-hilfslinien.js:351 |  |
| `raster.einstellen` | Rasterabstand einstellen | 13g-hilfslinien.js:368 |  |
| `objektformat.neu` | Neues Format aus Auswahl | 13i-objektformate.js:95 |  |
| `objektformat.anwenden` | Format anwenden | 13i-objektformate.js:139 |  |
| `objektformat.loesen` | Format lösen | 13i-objektformate.js:154 |  |
| `objektformat.abweichungenLoeschen` | Abweichungen löschen | 13i-objektformate.js:171 |  |
| `objektformat.bearbeiten` | Format bearbeiten … | 13i-objektformate.js:246 |  |
| `bearbeiten.rueckgaengig` | Rückgängig | 14-band.js:481 |  |
| `bearbeiten.wiederholen` | Wiederholen | 14-band.js:482 |  |
| `uebergang.richtung` | Effektoptionen (Übergang) | 14f-band-praesentation.js:110 |  |
| `uebergang.dauer` | Übergangsdauer | 14f-band-praesentation.js:127 |  |
| `uebergang.auto-an` | Automatisch weiter nach Zeit | 14f-band-praesentation.js:144 |  |
| `uebergang.alle` | Übergang auf alle Folien anwenden | 14f-band-praesentation.js:163 |  |
| `uebergang.vorschau` | Übergang-Vorschau abspielen | 14f-band-praesentation.js:182 |  |
| `animation.start-wahl` | Startzeitpunkt der Animation | 14f-band-praesentation.js:262 |  |
| `animation.entfernen` | Animationen des Objekts entfernen | 14f-band-praesentation.js:288 |  |
| `animation.vorschau` | Animationsvorschau auf dieser Folie | 14f-band-praesentation.js:310 |  |
| `band.tastenhinweise` | Tastenhinweise im Menüband anzeigen (Alt) | 14h-band-tastenhinweise.js:152 |  |
| `text.aus-block` | Blocksatz | 14i-band-befehle.js:41 |  |
| `text.grossklein` | Gross-/Kleinschreibung ändern | 14i-band-befehle.js:118 |  |
| `text.groesse-plus` | Schriftgrad vergrössern | 14i-band-befehle.js:161 |  |
| `text.groesse-minus` | Schriftgrad verkleinern | 14i-band-befehle.js:165 |  |
| `vorlage.abstand` | Absatzabstand der Formatvorlage | 14i-band-befehle.js:172 |  |
| `zoom.100` | Zoom auf 100 % | 14i-band-befehle.js:195 |  |
| `zoom.einpassen` | Seite einpassen | 14i-band-befehle.js:200 |  |
| `schau.start` | Vorführen: von Anfang an | 15-schau.js:413 |  |
| `schau.start-aktuell` | Vorführen: ab dieser Folie | 15-schau.js:414 |  |
| `schau.zeigen` | Vorführen … | 15-schau.js:453 |  |
| `schau.ende` | Vorführung beenden | 15-schau.js:454 |  |
| `dokument.neu` | Neues Dokument | 16-rahmen.js:342 |  |
| `dokument.speichern` | Speichern | 16b-schnellzugriff.js:37 |  |
| `formatvorlagen.bereich` | Bereich Formatvorlagen | 17c-bereich-formatvorlagen.js:210 |  |
| `auswahlbereich.zeigen` | Auswahlbereich | 17d-bereich-auswahl.js:416 |  |
| `verlauf.zeigen` | Verlauf | 17e-bereich-verlauf.js:89 |  |
| `befehlsfeld` | Befehle und Suche | 18-befehlsfeld.js:204 |  |
| `app.drucken` | Drucken | 20-app.js:284 |  |
| `app.installieren` | Als App installieren | 20-app.js:317 |  |
| `app.sicherung-jetzt` | Sicherungskopie jetzt schreiben | 20-app.js:328 |  |
| `app.zeigen` | App und Dateien | 20-app.js:369 |  |
| `app.menueleiste` | Eintrag in der Menüleiste ein oder aus (nur in der App) | 20-app.js:439 |  |
| `seite.farbe` | Seitenfarbe … | 21b-seitengestalt.js:87 |  |
| `seite.wasserzeichen` | Wasserzeichen … | 21b-seitengestalt.js:102 |  |
| `tabelle.einfuegen` | Tabelle einfügen | 30-tabellen.js:135 |  |
| `tabelle.zeile-loeschen` | Zeile löschen | 30-tabellen.js:169 |  |
| `tabelle.spalte-loeschen` | Spalte löschen | 30-tabellen.js:186 |  |
| `tabelle.kopfzeile` | Kopfzeile ein/aus | 30-tabellen.js:202 |  |
| `tabelle.breiten` | Spaltenbreiten gleichmässig | 30-tabellen.js:213 |  |
| `tabelle.loeschen` | Tabelle löschen | 30-tabellen.js:225 |  |
| `tabelle.teilen` | Kopfzeile wiederholen (Tabelle auf neue Seite teilen) | 30-tabellen.js:309 |  |
| `tabelle.stil` | Tabellenstil | 30-tabellen.js:556 |  |
| `tabelle.ampel` | Ampel der Zeile | 30-tabellen.js:589 |  |
| `tabelle.werkzeug` | Tabelle | 30-tabellen.js:621 |  |
| `vault.suche` | Im Vault suchen | 31-vault-suche.js:915 |  |
| `vault.neu-einlesen` | Vault neu einlesen | 31-vault-suche.js:922 |  |
| `vault.ordner` | Vault-Ordner ändern | 31-vault-suche.js:938 |  |
| `suchen.oeffnen` | Suchen und Ersetzen | 32-suchen.js:338 |  |
| `zaehlen.zeigen` | Wörter und Zeichen zählen | 33-zaehlen.js:125 |  |
| `projekt.speichern` | Projektdatei speichern | 34-fassungen.js:57 |  |
| `projekt.speichern-v2` | Projektdatei für ältere Fassung speichern (Modell 2) | 34-fassungen.js:60 |  |
| `ablage.sicherung-datei` | Sicherung vor der Umstellung als Datei speichern | 34-fassungen.js:69 |  |
| `projekt.speichern-geschuetzt` | Projektdatei mit Kennwort verschlüsselt speichern | 34-fassungen.js:189 |  |
| `projekt.laden` | Projektdatei übernehmen | 34-fassungen.js:332 |  |
| `fassungen.zeigen` | Sichern und Fassungen | 34-fassungen.js:483 |  |
| `felder.zeigen` | Ausfüllfelder | 36-felder.js:233 |  |
| `felder.einfuegen` | Ausfüllfeld einfügen | 36-felder.js:234 |  |
| `serie.zeigen` | Seriendruck | 37-serie.js:476 |  |
| `bild.alt` | Alternativtext für das Bild | 38-barrierefrei.js:400 |  |
| `barrierefrei.pruefen` | Barrierefreiheit prüfen | 38-barrierefrei.js:401 |  |
| `export.pdf` | Als PDF speichern | 40-export-pdf.js:1931 |  |
| `export.broschuere` | Als Broschüre speichern (PDF) | 40-export-pdf.js:1933 |  |
| `export.pdf-doppelseiten` | Als Doppelseiten speichern (PDF) | 40-export-pdf.js:1945 |  |
| `export.pdf-formular` | Ausfüllbares PDF für Lernende speichern | 40-export-pdf.js:1949 |  |
| `export.pdf-dialog` | PDF, Broschüre, Drucken … | 40-export-pdf.js:1953 |  |
| `bibliothek.papierkorb` | Papierkorb der Bibliothek öffnen | 41-bibliothek-plus.js:347 |  |
| `bibliothek.filter-zuruecksetzen` | Filter der Bibliothek zurücksetzen | 41-bibliothek-plus.js:348 |  |
| `dokument.papierkorb` | Dokument in den Papierkorb legen | 41-bibliothek-plus.js:350 |  |
| `dokument.klassenkopie` | Kopie für neue Klasse … | 41-bibliothek-plus.js:351 |  |
| `dokument.lernsituation` | Lernsituation setzen … | 41-bibliothek-plus.js:352 |  |
| `export.pptx` | Als PowerPoint speichern | 42-export-pptx.js:2046 |  |
| `pdfwerkstatt.zeigen` | PDF-Werkstatt öffnen | 43-pdfwerkstatt.js:404 |  |
| `import.docx` | Word-Datei übernehmen | 44-import-word.js:1518 |  |
| `export.docx` | Als Word-Datei speichern | 45-export-word.js:2271 |  |
| `import.pptx` | PowerPoint-Datei übernehmen | 46-import-pptx.js:512 |  |
| `text.schrift` | Schriftart des markierten Textes | 47-direktformat.js:122 |  |
| `text.groesse` | Schriftgrösse des markierten Textes | 47-direktformat.js:128 |  |
| `text.farbe` | Schriftfarbe des markierten Textes | 47-direktformat.js:134 |  |
| `text.zeilenabstand` | Zeilenabstand des Absatzes | 47-direktformat.js:140 |  |
| `text.format-weg` | Direkte Formatierung entfernen | 47-direktformat.js:146 |  |
| `text.zeilenabstand-vorlage` | Zeilenabstand der Formatvorlage | 47-direktformat.js:164 |  |
| `import.html` | HTML-Dossier übernehmen | 48-import-html.js:781 |  |
| `beamer.einrichten` | Beamer einrichten (zweiter Bildschirm) | 49-beamer.js:302 |  |
| `beamer.tauschen` | Referenten- und Beamer-Bildschirm tauschen | 49-beamer.js:303 |  |
| `kopffuss.zeigen` | Kopf- und Fusszeile | 51-kopffuss.js:261 |  |
| `fussnote.einfuegen` | Fussnote einfügen | 52-fussnoten.js:188 |  |
| `fussnote.bearbeiten` | Fussnote bearbeiten | 52-fussnoten.js:189 |  |
| `fussnoten.zeigen` | Fussnoten anzeigen | 52-fussnoten.js:190 |  |
| `fussnote.band` | Fussnote einfügen oder Liste zeigen | 52-fussnoten.js:193 |  |
| `verzeichnis.zeigen` | Inhaltsverzeichnis | 53-verzeichnis.js:174 |  |
| `verzeichnis.einfuegen` | Verzeichnis einfügen | 53-verzeichnis.js:175 |  |
| `navigation.zeigen` | Navigation | 54-navigation.js:80 |  |
| `verweise.zeigen` | Verweise und Links | 55-verweise.js:509 |  |
| `link.einfuegen` | Link einfügen oder ändern | 55-verweise.js:510 |  |
| `verweis.einfuegen` | Querverweis einfügen | 55-verweise.js:511 |  |
| `stichwort.setzen` | Stichwort setzen | 55-verweise.js:512 |  |
| `stichworte.zeigen` | Liste der Stichworte | 55-verweise.js:513 |  |
| `bild.beschriftung` | Bildbeschriftung | 55-verweise.js:590 |  |
| `fassung.setzen` | Fassung zuweisen | 56-fassung.js:204 |  |
| `fassung.seite` | Fassung der ganzen Seite | 56-fassung.js:208 |  |
| `fassung.zeigen` | Lehr- und Lernendenfassung | 56-fassung.js:346 |  |
| `fassung.vorschau-lehr` | Vorschau Lehrfassung | 56-fassung.js:350 |  |
| `bausteine.zeigen` | Bausteine | 57-bausteine.js:344 |  |
| `baustein.speichern` | Auswahl als Baustein sichern | 57-bausteine.js:348 |  |
| `kasten.einfuegen` | Baustein einfügen | 59-kasten.js:211 |  |
| `kasten.kopieren` | Baustein kopieren | 59-kasten.js:366 |  |
| `kasten.ausschneiden` | Baustein ausschneiden | 59-kasten.js:367 |  |
| `kasten.einfuegen-kopie` | Kopierten Baustein einfügen | 59-kasten.js:368 |  |
| `kasten.bearbeiten` | Baustein bearbeiten | 59-kasten.js:406 |  |
| `lp.baustein.hoch` | Baustein nach oben | 59-lp-einfuegen.js:284 |  |
| `lp.baustein.runter` | Baustein nach unten | 59-lp-einfuegen.js:285 |  |
| `lp.baustein.duplizieren` | Baustein duplizieren | 59-lp-einfuegen.js:286 |  |
| `lp.baustein.loeschen` | Baustein löschen | 59-lp-einfuegen.js:287 |  |
| `lp.baustein.einfuegen` | Baustein einfügen (Lernpfad) | 59-lp-einfuegen.js:542 |  |
| `lp.seite.neu` | Neue Seite aus Vorlage (Lernpfad) | 59-lp-einfuegen.js:543 |  |
| `lp.seite.eigenschaften` | Seite im Lernpfad: Zone und Beschriftung | 59-lp-einfuegen.js:546 |  |
| `lp.zonen` | Teile und Zonen bearbeiten | 59-lp-einfuegen.js:630 |  |
| `ansicht.absatzmarken` | Absatzmarken ein- oder ausblenden | 60-absatzmarken.js:669 |  |
| `bild.werkzeug` | Bilder: einfügen, ersetzen, zuschneiden, drehen | 60-bilder.js:636 |  |
| `bild.frei` | Bild frei auf der Seite oder Folie einfügen | 60-bilder.js:637 |  |
| `bild.ersetzen` | Bild ersetzen | 60-bilder.js:642 |  |
| `bild.zuschneiden` | Bild zuschneiden: mit der Maus | 60-bilder.js:643 |  |
| `bild.zuschneiden-prozent` | Bild zuschneiden: mit Prozentwerten | 60-bilder.js:644 |  |
| `bild.drehen` | Bild um 90° drehen (arg: links oder rechts) | 60-bilder.js:645 |  |
| `bild.verhaeltnis` | Originalverhältnis des Bildes wiederherstellen | 60-bilder.js:647 |  |
| `bild.loesen` | Bild vom Text lösen (frei platzieren) | 60-bilder.js:648 |  |
| `bild.einsetzen` | Bild in den Text setzen | 60-bilder.js:649 |  |
| `bild.alttext` | Alternativtext des Bildes | 60-bilder.js:650 |  |
| `objekt.link` | Link oder Sprung an einem Objekt | 61-spruenge.js:313 |  |
| `sprungknopf.einfuegen` | Sprungknopf einfügen | 61-spruenge.js:314 |  |
| `spruenge.zeigen` | Links und Sprünge | 61-spruenge.js:315 |  |
| `form.einfuegen` | Form, Linie oder Pfeil einfügen | 62-formen.js:864 |  |
| `form.eigenschaften` | Form bearbeiten (Text, Farben, Linie) | 62-formen.js:868 |  |
| `ausrichten.verteilen-h` | Waagrecht gleichmässig verteilen | 63-ausrichten.js:33 |  |
| `ausrichten.verteilen-v` | Senkrecht gleichmässig verteilen | 63-ausrichten.js:34 |  |
| `ausrichten.gleich-breite` | Gleiche Breite (wie das zuerst gewählte) | 63-ausrichten.js:45 |  |
| `ausrichten.gleich-hoehe` | Gleiche Höhe (wie das zuerst gewählte) | 63-ausrichten.js:46 |  |
| `ausrichten.gleich-groesse` | Gleiche Grösse (wie das zuerst gewählte) | 63-ausrichten.js:47 |  |
| `ausrichten.drehen90` | Um 90° drehen | 63-ausrichten.js:49 |  |
| `ausrichten.spiegeln-h` | Waagrecht spiegeln | 63-ausrichten.js:64 | Titel als Argument von spiegelnBefehl (63-ausrichten.js:64) |
| `ausrichten.spiegeln-v` | Senkrecht spiegeln | 63-ausrichten.js:65 | Titel als Argument von spiegelnBefehl (63-ausrichten.js:65) |
| `ausrichten.drehung-null` | Drehung zurücksetzen | 63-ausrichten.js:66 |  |
| `ausrichten.zeigen` | Ausrichten, verteilen, anordnen | 63-ausrichten.js:153 |  |
| `symbol.einfuegen` | Symbol einfügen | 64-symbole.js:333 |  |
| `symbol.aendern` | Symbol ändern | 64-symbole.js:334 |  |
| `symbol.farbenNachfuehren` | Symbolfarben ans Design anpassen | 64-symbole.js:339 |  |
| `symbole.zeigen` | Symbole und Bausteine | 64-symbole.js:340 |  |
| `schaubild.einfuegen` | Schaubild einfügen | 65-schaubild.js:746 |  |
| `schaubild.bearbeiten` | Schaubild bearbeiten | 65-schaubild.js:752 |  |
| `schaubild.farbenNachfuehren` | Schaubildfarben ans Design anpassen | 65-schaubild.js:757 |  |
| `folien.format` | Folienformat | 66-folien.js:299 |  |
| `folien.layout` | Folienlayouts | 66-folien.js:300 |  |
| `folien.layout-zuruecksetzen` | Layout der Folie zurücksetzen | 66-folien.js:301 |  |
| `folien.nummern` | Foliennummern | 66-folien.js:302 |  |
| `master.dialog` | Hintergrund und Platzhalter des Musters | 67-master.js:285 |  |
| `muster.ueberschreiben` | Musterobjekt überschreiben | 67b-muster.js:241 |  |
| `muster.loesen` | Vom Muster lösen | 67b-muster.js:247 |  |
| `muster.zuruecksetzen` | Auf Muster zurücksetzen | 67b-muster.js:248 |  |
| `muster.ansicht` | Musteransicht | 67b-musteransicht.js:198 |  |
| `master.zeigen` | Folienmaster | 67b-musteransicht.js:199 |  |
| `muster.anwenden` | Muster anwenden | 67b-musteransicht.js:200 |  |
| `design.zeigen` | Designs | 68-designs.js:242 |  |
| `design.anwenden` | Design anwenden | 68-designs.js:243 |  |
| `design.entfernen` | Design entfernen | 68-designs.js:244 |  |
| `vorlagenpaket.zeigen` | Vorlagen und Designsysteme | 68b-vorlagenpakete.js:650 |  |
| `vorlagenpaket.anwenden` | Vorlage anwenden | 68b-vorlagenpakete.js:651 |  |
| `seitenvorlage.zeigen` | Seitenvorlage wählen | 69-seitenvorlagen.js:104 |  |
| `seite.quer` | Seite drehen (Querformat und Hochformat) | 69-seitenvorlagen.js:156 |  |
| `notizen.zeigen` | Notizen unter der Folie oder Seite | 70-notizen.js:141 |  |
| `referent.zeigen` | Referentenansicht (Notizen, Uhr) | 71-referent.js:304 |  |
| `referent.folgen` | Als Beamer-Fenster folgen (zweites Fenster) | 71-referent.js:308 |  |
| `uebergang.zeigen` | Übergang … | 72-uebergaenge.js:279 |  |
| `animation.zeigen` | Animationen … | 73-animationen.js:440 |  |
| `medium.einfuegen` | Video oder Ton einfügen | 74-medien.js:384 |  |
| `medium.eigenschaften` | Video oder Ton bearbeiten (Start, Schleife, Vorschaubild) | 74-medien.js:385 |  |
| `zeichnen.zeigen` | Zeichnen: Vorführung mit Stift starten | 75-zeichnen.js:340 |  |
| `handzettel.zeigen` | Handzettel (PDF) … | 76-handzettel.js:400 |  |
| `aufnahme.zeigen` | Aufzeichnen: Sprachaufnahme je Folie … | 77-aufnahme.js:510 |  |
| `aufnahme.video` | Video der Vorführung aufnehmen … | 77-aufnahme.js:511 |  |
| `schwebe.fenster` | Schwebendes Fenster mit Notizen, Uhr und Stoppuhr (nur in der App) | 78-schwebe.js:436 |  |
| `schwebe.laser` | Laserpunkt und Stift über dem ganzen Bildschirm (nur in der App) | 78-schwebe.js:438 |  |
| `vorlage.einzug` | Einzug der Formatvorlage ändern | 79-lineal.js:43 |  |
| `lineal.zeigen` | Lineal ein- oder ausblenden | 79-lineal.js:369 |  |
| `pruefregeln.zeigen` | Prüfregeln anzeigen | 80-pruefregeln.js:757 |  |
| `pruefregeln.zeit` | Zeitbilanz anzeigen und Sollzeit festlegen | 80-pruefregeln.js:758 |  |
| `pruefregeln.lernziele` | Lernziele-Abdeckung prüfen | 80-pruefregeln.js:759 |  |
| `stilsuche.zeigen` | Stilsuche (ß, Anführungszeichen, Leerzeichen …) | 81-stilsuche.js:223 |  |
| `autotext.einfuegen` | AutoText einfügen | 82-autotext.js:122 |  |
| `autotext.zeigen` | AutoText verwalten | 82-autotext.js:146 |  |
| `diagramm.einfuegen` | Diagramm aus Zahlen einfügen | 84-diagramme.js:546 |  |
| `diagramm.bearbeiten` | Diagramm bearbeiten | 84-diagramme.js:552 |  |
| `mermaid.einfuegen` | Diagramm aus Text einfügen (Flussdiagramm, Mindmap, Zeitplan …) | 84b-mermaid.js:504 |  |
| `mermaid.bearbeiten` | Diagramm aus Text bearbeiten | 84b-mermaid.js:513 |  |
| `formel.einfuegen` | Formel einfügen | 85-formeln.js:219 |  |
| `formel.bearbeiten` | Formel bearbeiten | 85-formeln.js:224 |  |
| `sprache.lesbarkeit` | Lesbarkeit anzeigen | 88-sprache.js:75 |  |
| `sprache.trennen` | Trennstellen des Wortes zeigen | 88-sprache.js:129 |  |
| `sprache.silbentrennung` | Automatische Silbentrennung | 88-sprache.js:148 |  |
| `sprache.autokorrektur` | Autokorrektur | 88-sprache.js:233 |  |
| `sprache.pruefen` | Rechtschreibung prüfen | 89-sprache-rechtschreibung.js:322 |  |
| `sprache.eigene-woerter` | Eigene Wörter verwalten | 89-sprache-rechtschreibung.js:370 |  |
| `sprache.pruefsprache` | Prüfsprache | 89-sprache-rechtschreibung.js:424 |  |
| `hilfe.schalter` | Claude-Hilfen ein- oder ausschalten | 90-hilfe-adapter.js:176 |  |
| `hilfe.grammatik` | Grammatik prüfen (mit Claude) | 92-hilfe.js:147 |  |
| `hilfe.synonyme` | Synonyme suchen (mit Claude) | 92-hilfe.js:232 |  |
| `hilfe.uebersetzen` | Übersetzen (mit Claude) | 92-hilfe.js:332 |  |
| `hilfe.fenster` | Claude-Hilfen | 92-hilfe.js:416 |  |
| `vergleich.zeigen` | Dokumente vergleichen | 93-vergleich.js:894 |  |
| `sonderzeichen.zeigen` | Sonderzeichen einfügen | 94-sonderzeichen.js:64 |  |
| `vorlesen.zeigen` | Vorlesen | 95-vorlesen.js:491 |  |
| `vorlesen.stopp` | Vorlesen beenden | 95-vorlesen.js:520 |  |
| `kommentar.neu` | Neuer Kommentar | 96-kommentare.js:796 |  |
| `kommentar.zeigen` | Kommentare zeigen oder ausblenden | 96-kommentare.js:798 |  |
| `kommentar.naechster` | Nächster Kommentar | 96-kommentare.js:802 |  |
| `kommentar.vorheriger` | Vorheriger Kommentar | 96-kommentare.js:803 |  |
| `kommentar.band` | Kommentare | 96-kommentare.js:805 |  |
| `schutz.zeigen` | Dokument schützen | 97-schutz.js:216 |  |
| `sprache.wellen` | Rechtschreibung beim Schreiben prüfen (Wellenlinien) | 98-wellen.js:277 |  |
| `material.zeigen` | Material: Fotos, Icons, Formen und mehr | 98b-material.js:1546 |  |
| `text.fett` | Fett | 12-text.js:95 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `text.kursiv` | Kursiv | 12-text.js:96 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `text.unterstrichen` | Unterstrichen | 12-text.js:97 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `liste.punkt` | Aufzählung | 12-text.js:151 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `liste.nummer` | Nummerierung | 12-text.js:152 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `liste.einruecken` | Liste einrücken | 12-text.js:163 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `liste.ausruecken` | Liste ausrücken | 12-text.js:164 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `text.durchgestrichen` | Durchgestrichen | 14i-band-befehle.js:92 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `text.tief` | Tiefgestellt | 14i-band-befehle.js:93 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `text.hoch` | Hochgestellt | 14i-band-befehle.js:94 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `tabelle.zeile-oben` | Zeile darüber einfügen | 30-tabellen.js:165 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `tabelle.zeile-unten` | Zeile darunter einfügen | 30-tabellen.js:166 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `tabelle.sortieren-auf` | Sortieren aufsteigend | 30-tabellen.js:284 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `tabelle.sortieren-ab` | Sortieren absteigend | 30-tabellen.js:285 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `tabelle.spalte-links` | Spalte links einfügen | 30-tabellen.js:304 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `tabelle.spalte-rechts` | Spalte rechts einfügen | 30-tabellen.js:305 | Helferfunktion (Aufruf-Zeile; Titel als Argument) |
| `vorlage.schrift` | Schriftart der Formatvorlage | 12-text.js:353 (FELDER-Name, versteckt) | Schleife (Titel aus FELDER) |
| `vorlage.groesse` | Schriftgrösse der Formatvorlage | 12-text.js:353 (FELDER-Name, versteckt) | Schleife (Titel aus FELDER) |
| `vorlage.farbe` | Schriftfarbe der Formatvorlage | 12-text.js:353 (FELDER-Name, versteckt) | Schleife (Titel aus FELDER) |
| `vorlage.zeilenhoehe` | Zeilenabstand der Formatvorlage | 12-text.js:353 (FELDER-Name, versteckt) | Schleife (Titel aus FELDER) |

## 2. Menüband

### 2a. Reiter und Gruppen (gemessen)

Bedienelemente = Zählung ohne Trennstriche. Überladung bei mehr als 8 Bedienelementen je Gruppe (Markierung **ÜBERLADEN**).

| Reiter (Ebene) | Reiter-ID | Gruppe | Gruppen-ID | Bedienelemente | Bemerkung |
|---|---|---|---|---|---|
| Start (dokument) | `start` | | | 5 Gruppen |  |
| Start (dokument) | | Zwischenablage | `zwischenablage` | 4 |  |
| Start (dokument) | | Schriftart | `schrift` | 14 | **ÜBERLADEN** |
| Start (dokument) | | Absatz | `absatz` | 11 | **ÜBERLADEN** |
| Start (dokument) | | Formatvorlagen | `formatvorlagen` | 3 |  |
| Start (dokument) | | Bearbeiten | `bearbeiten` | 1 |  |
| Einfügen (dokument) | `einfuegen` | | | 10 Gruppen | **ÜBERLADEN** (mehr als 7 Gruppen) |
| Einfügen (dokument) | | Seiten | `seiten` | 2 |  |
| Einfügen (dokument) | | Tabelle | `tabelle` | 1 |  |
| Einfügen (dokument) | | Medien | `medien` | 1 |  |
| Einfügen (dokument) | | Verknüpfungen | `verknuepfungen` | 4 |  |
| Einfügen (dokument) | | Kommentare | `kommentar` | 1 |  |
| Einfügen (dokument) | | Kopf- und Fusszeile | `kopffuss` | 1 |  |
| Einfügen (dokument) | | Text | `text` | 5 |  |
| Einfügen (dokument) | | Felder | `felder` | 2 |  |
| Einfügen (dokument) | | Bibliothek | `bibliothek` | 1 |  |
| Einfügen (dokument) | | Symbole | `symbole` | 2 |  |
| Entwurf (dokument) | `entwurf` | | | 3 Gruppen |  |
| Entwurf (dokument) | | Designs | `designs` | 2 |  |
| Entwurf (dokument) | | Farben und Schriften | `farben` | 2 |  |
| Entwurf (dokument) | | Seitenhintergrund | `seitenhintergrund` | 2 |  |
| Layout (dokument) | `layout` | | | 6 Gruppen |  |
| Layout (dokument) | | Seite einrichten | `seite` | 3 |  |
| Layout (dokument) | | Absatz | `absatz-layout` | 4 |  |
| Layout (dokument) | | Umbrüche | `umbruch` | 3 |  |
| Layout (dokument) | | Textfluss | `textfluss` | 3 |  |
| Layout (dokument) | | Anordnen | `anordnen` | 7 |  |
| Layout (dokument) | | Objektformate | `objektformate` | 3 |  |
| Referenzen (dokument) | `referenzen` | | | 4 Gruppen |  |
| Referenzen (dokument) | | Inhaltsverzeichnis | `inhaltsverzeichnis` | 1 |  |
| Referenzen (dokument) | | Fussnoten | `fussnoten` | 3 |  |
| Referenzen (dokument) | | Beschriftungen | `beschriftungen` | 3 |  |
| Referenzen (dokument) | | Index | `index` | 2 |  |
| Überprüfen (dokument) | `ueberpruefen` | | | 7 Gruppen |  |
| Überprüfen (dokument) | | Dokumentprüfung | `dokumentpruefung` | 6 |  |
| Überprüfen (dokument) | | Vorlesen und Zugang | `sprache-vorlesen` | 2 |  |
| Überprüfen (dokument) | | Sprache | `sprache` | 4 |  |
| Überprüfen (dokument) | | Kommentare | `kommentare` | 5 |  |
| Überprüfen (dokument) | | Prüfregeln | `lernwerkzeug-pruefen` | 3 |  |
| Überprüfen (dokument) | | Vergleichen | `vergleichen` | 1 |  |
| Überprüfen (dokument) | | Schützen und Fassungen | `schuetzen` | 2 |  |
| Ansicht (dokument) | `ansicht` | | | 5 Gruppen |  |
| Ansicht (dokument) | | Ansichten | `ansichten` | 5 |  |
| Ansicht (dokument) | | Anzeigen | `anzeigen` | 9 | **ÜBERLADEN** |
| Ansicht (dokument) | | Bereiche | `bereiche-ansicht` | 1 |  |
| Ansicht (dokument) | | Zoom | `zoom` | 2 |  |
| Ansicht (dokument) | | Zeichnen und Aufzeichnen | `werkzeuge-ansicht` | 2 |  |
| Start (praesentation) | `start` | | | 5 Gruppen |  |
| Start (praesentation) | | Zwischenablage | `zwischenablage` | 4 |  |
| Start (praesentation) | | Folien | `folien` | 3 |  |
| Start (praesentation) | | Schriftart | `schrift` | 14 | **ÜBERLADEN** |
| Start (praesentation) | | Absatz | `absatz` | 11 | **ÜBERLADEN** |
| Start (praesentation) | | Anordnen und Suchen | `anordnen-start` | 2 |  |
| Einfügen (praesentation) | `einfuegen` | | | 11 Gruppen | **ÜBERLADEN** (mehr als 7 Gruppen) |
| Einfügen (praesentation) | | Seiten | `seiten` | 2 |  |
| Einfügen (praesentation) | | Tabelle | `tabelle` | 1 |  |
| Einfügen (praesentation) | | Medien | `medien` | 1 |  |
| Einfügen (praesentation) | | Verknüpfungen | `verknuepfungen` | 4 |  |
| Einfügen (praesentation) | | Kommentare | `kommentar` | 1 |  |
| Einfügen (praesentation) | | Kopf- und Fusszeile | `kopffuss` | 1 |  |
| Einfügen (praesentation) | | Text | `text` | 5 |  |
| Einfügen (praesentation) | | Felder | `felder` | 2 |  |
| Einfügen (praesentation) | | Bibliothek | `bibliothek` | 1 |  |
| Einfügen (praesentation) | | Symbole | `symbole` | 2 |  |
| Einfügen (praesentation) | | Foliennummer | `foliennummer` | 1 |  |
| Entwurf (praesentation) | `entwurf` | | | 4 Gruppen |  |
| Entwurf (praesentation) | | Designs | `designs` | 2 |  |
| Entwurf (praesentation) | | Farben und Schriften | `farben` | 2 |  |
| Entwurf (praesentation) | | Seitenhintergrund | `seitenhintergrund` | 2 |  |
| Entwurf (praesentation) | | Anpassen | `anpassen` | 1 |  |
| Übergänge (praesentation) | `uebergaenge` | | | 1 Gruppen |  |
| Übergänge (praesentation) | | Übergang | `uebergang` | 1 |  |
| Animationen (praesentation) | `animationen` | | | 1 Gruppen |  |
| Animationen (praesentation) | | Animation | `animation` | 1 |  |
| Bildschirmpräsentation (praesentation) | `schau` | | | 1 Gruppen |  |
| Bildschirmpräsentation (praesentation) | | Starten | `starten` | 4 |  |
| Überprüfen (praesentation) | `ueberpruefen` | | | 7 Gruppen |  |
| Überprüfen (praesentation) | | Dokumentprüfung | `dokumentpruefung` | 6 |  |
| Überprüfen (praesentation) | | Vorlesen und Zugang | `sprache-vorlesen` | 2 |  |
| Überprüfen (praesentation) | | Sprache | `sprache` | 4 |  |
| Überprüfen (praesentation) | | Kommentare | `kommentare` | 5 |  |
| Überprüfen (praesentation) | | Prüfregeln | `lernwerkzeug-pruefen` | 3 |  |
| Überprüfen (praesentation) | | Vergleichen | `vergleichen` | 1 |  |
| Überprüfen (praesentation) | | Schützen und Fassungen | `schuetzen` | 2 |  |
| Ansicht (praesentation) | `ansicht` | | | 4 Gruppen |  |
| Ansicht (praesentation) | | Ansichten | `ansichten-pr` | 3 |  |
| Ansicht (praesentation) | | Anzeigen | `anzeigen` | 9 | **ÜBERLADEN** |
| Ansicht (praesentation) | | Bereiche | `bereiche-ansicht` | 1 |  |
| Ansicht (praesentation) | | Zoom | `zoom` | 2 |  |
| Objekt (kontext) | `k-objekt` | | | 8 Gruppen | **ÜBERLADEN** (mehr als 7 Gruppen) |
| Objekt (kontext) | | Gestaltung | `k-obj-form` | 5 |  |
| Objekt (kontext) | | Verknüpfen | `k-obj-verknuepfen` | 3 |  |
| Objekt (kontext) | | Anordnen | `k-obj-anordnen` | 5 |  |
| Objekt (kontext) | | Textumbruch | `k-obj-umbruch` | 1 |  |
| Objekt (kontext) | | Textanpassung | `k-obj-autofit` | 1 |  |
| Objekt (kontext) | | Gruppe und Sperre | `k-obj-gruppe` | 4 |  |
| Objekt (kontext) | | Lage und Drehung | `k-obj-lage` | 3 |  |
| Objekt (kontext) | | Weiteres | `k-obj-weiter` | 4 |  |
| Bild (kontext) | `k-bild` | | | 5 Gruppen |  |
| Bild (kontext) | | Bild | `k-bild-kern` | 6 |  |
| Bild (kontext) | | Beschreiben | `k-bild-beschreiben` | 2 |  |
| Bild (kontext) | | Platzierung | `k-bild-platz` | 2 |  |
| Bild (kontext) | | Textumbruch | `k-bild-umbruch` | 1 |  |
| Bild (kontext) | | Anordnen | `k-bild-anordnen` | 9 | **ÜBERLADEN** |
| Tabellenentwurf (kontext) | `k-tabellenentwurf` | | | 2 Gruppen |  |
| Tabellenentwurf (kontext) | | Tabellenformatoptionen | `k-tab-opt` | 1 |  |
| Tabellenentwurf (kontext) | | Tabellenformatvorlagen | `k-tab-stil` | 2 |  |
| Tabellenlayout (kontext) | `k-tabellenlayout` | | | 4 Gruppen |  |
| Tabellenlayout (kontext) | | Zeilen und Spalten | `k-tab-einfuegen` | 4 |  |
| Tabellenlayout (kontext) | | Löschen | `k-tab-loeschen` | 3 |  |
| Tabellenlayout (kontext) | | Zellgrösse | `k-tab-groesse` | 2 |  |
| Tabellenlayout (kontext) | | Daten | `k-tab-daten` | 2 |  |
| Lernpfad (kontext) | `k-lernpfad` | | | 2 Gruppen |  |
| Lernpfad (kontext) | | Baustein | `k-lp-baustein` | 5 |  |
| Lernpfad (kontext) | | Seite | `k-lp-seite` | 3 |  |
| Material (verborgen) | `material` | | | 0 Gruppen |  |
| Export (verborgen) | `export` | | | 0 Gruppen |  |

### 2b. Knöpfe und Bedienelemente (vollständig, ohne Trennstriche)

Beschriftung = sichtbarer Text (`kurz`); bei Elementen ohne `kurz` der Name aus der Quelle. Bei Sonderarten steht in der Beschriftung der Typ oder Titel. «Befehls-id» mit `f:` = Funktions-ID ohne Befehl. Datei:Zeile = Fundstelle des Knopfs in `14c-band-daten.js` bzw. `14e-band-kontext.js` (bei Kontextreitern zuerst 14e). Kommt ein Element in mehreren Reitern vor, ist die erste Fundstelle der passenden Datei angegeben. Zeilen der Ebene «Zahlenfeld» zeigen den Eintrag im Zahlenblock.

| Reiter | Gruppe | Beschriftung | Befehls-id | Datei:Zeile |
|---|---|---|---|---|
| Start [dokument] | Zwischenablage | Einfügen | `bearbeiten.einfuegen` | 14c-band-daten.js:280 |
| Start [dokument] | Zwischenablage | Ausschneiden | `bearbeiten.ausschneiden` | 14c-band-daten.js:283 |
| Start [dokument] | Zwischenablage | Kopieren | `bearbeiten.kopieren` | 14c-band-daten.js:284 |
| Start [dokument] | Zwischenablage | Format übertragen | `f:W18` | 14c-band-daten.js:285 |
| Start [dokument] | Schriftart | [feld] | `schrift` | 14c-band-daten.js:65 |
| Start [dokument] | Schriftart | [feld] | `groesse` | 14c-band-daten.js:65 |
| Start [dokument] | Schriftart | Schriftgrad vergrössern | `text.groesse-plus` | 14c-band-daten.js:296 |
| Start [dokument] | Schriftart | Schriftgrad verkleinern | `text.groesse-minus` | 14c-band-daten.js:297 |
| Start [dokument] | Schriftart | Gross-/Kleinschreibung | `text.grossklein` | 14c-band-daten.js:299 |
| Start [dokument] | Schriftart | Formatierung löschen | `text.format-weg` | 14c-band-daten.js:300 |
| Start [dokument] | Schriftart | Fett | `text.fett` | 14c-band-daten.js:303 |
| Start [dokument] | Schriftart | Kursiv | `text.kursiv` | 14c-band-daten.js:304 |
| Start [dokument] | Schriftart | Unterstrichen | `text.unterstrichen` | 14c-band-daten.js:305 |
| Start [dokument] | Schriftart | Durchgestrichen | `text.durchgestrichen` | 14c-band-daten.js:306 |
| Start [dokument] | Schriftart | Tiefgestellt | `text.tief` | 14c-band-daten.js:307 |
| Start [dokument] | Schriftart | Hochgestellt | `text.hoch` | 14c-band-daten.js:308 |
| Start [dokument] | Schriftart | Textmarker | `f:W21` | 14c-band-daten.js:310 |
| Start [dokument] | Schriftart | Schriftfarbe | `vorlage.farbe` | 14c-band-daten.js:311 |
| Start [dokument] | Absatz | Aufzählung | `liste.punkt` | 14c-band-daten.js:321 |
| Start [dokument] | Absatz | Nummerierung | `liste.nummer` | 14c-band-daten.js:322 |
| Start [dokument] | Absatz | Listen | `f:W19` | 14c-band-daten.js:323 |
| Start [dokument] | Absatz | Einzug verkleinern | `liste.ausruecken` | 14c-band-daten.js:325 |
| Start [dokument] | Absatz | Einzug vergrössern | `liste.einruecken` | 14c-band-daten.js:326 |
| Start [dokument] | Absatz | Absatzmarken | `ansicht.absatzmarken` | 14c-band-daten.js:328 |
| Start [dokument] | Absatz | Linksbündig | `text.aus-links` | 14c-band-daten.js:331 |
| Start [dokument] | Absatz | Zentriert | `text.aus-mitte` | 14c-band-daten.js:332 |
| Start [dokument] | Absatz | Rechtsbündig | `text.aus-rechts` | 14c-band-daten.js:333 |
| Start [dokument] | Absatz | Blocksatz | `text.aus-block` | 14c-band-daten.js:334 |
| Start [dokument] | Absatz | Zeilenabstand | `vorlage.zeilenhoehe` | 14c-band-daten.js:336 |
| Start [dokument] | Formatvorlagen | [katalog] | `formatvorlagen` | 14c-band-daten.js:66 |
| Start [dokument] | Formatvorlagen | Formatvorlagen | `f:W17` | 14c-band-daten.js:344 |
| Start [dokument] | Formatvorlagen | Zeichen | `zeichenvorlage.setzen` | 14c-band-daten.js:345 |
| Start [dokument] | Bearbeiten | Suchen | `f:W11` | 14c-band-daten.js:349 |
| Einfügen [dokument] | Seiten | Aus Vorlage | `seitenvorlage.zeigen` | 14c-band-daten.js:357 |
| Einfügen [dokument] | Seiten | Neue Seite | `seite.neu` | 14c-band-daten.js:358 |
| Einfügen [dokument] | Tabelle | Tabelle | `f:W20` | 14c-band-daten.js:362 |
| Einfügen [dokument] | Medien | Medien | `f:P14` | 14c-band-daten.js:368 |
| Einfügen [dokument] | Verknüpfungen | Links | `f:P15` | 14c-band-daten.js:372 |
| Einfügen [dokument] | Verknüpfungen | Link einfügen | `link.einfuegen` | 14c-band-daten.js:375 |
| Einfügen [dokument] | Verknüpfungen | Querverweis | `verweis.einfuegen` | 14c-band-daten.js:376 |
| Einfügen [dokument] | Verknüpfungen | Alle Verweise | `f:W26` | 14c-band-daten.js:377 |
| Einfügen [dokument] | Kommentare | Kommentar | `kommentar.neu` | 14c-band-daten.js:383 |
| Einfügen [dokument] | Kopf- und Fusszeile | Kopf- & Fusszeile | `f:W22` | 14c-band-daten.js:387 |
| Einfügen [dokument] | Text | Textfeld | `textrahmen.neu` | 14c-band-daten.js:391 |
| Einfügen [dokument] | Text | Bausteine | `f:W30` | 14c-band-daten.js:392 |
| Einfügen [dokument] | Text | Kasten | `kasten.einfuegen` | 14c-band-daten.js:395 |
| Einfügen [dokument] | Text | Textbaustein | `autotext.einfuegen` | 14c-band-daten.js:396 |
| Einfügen [dokument] | Text | Verwalten | `autotext.zeigen` | 14c-band-daten.js:397 |
| Einfügen [dokument] | Felder | Ausfüllfelder | `f:W29` | 14c-band-daten.js:404 |
| Einfügen [dokument] | Felder | Seriendruck | `f:W31` | 14c-band-daten.js:405 |
| Einfügen [dokument] | Bibliothek | Vault | `vault.suche` | 14c-band-daten.js:409 |
| Einfügen [dokument] | Symbole | Formel | `f:W34` | 14c-band-daten.js:413 |
| Einfügen [dokument] | Symbole | Sonderzeichen | `sonderzeichen.zeigen` | 14c-band-daten.js:414 |
| Entwurf [dokument] | Designs | Vorlagen | `vorlagenpaket.zeigen` | 14c-band-daten.js:422 |
| Entwurf [dokument] | Designs | [katalog] | `designs` | 14c-band-daten.js:66 |
| Entwurf [dokument] | Farben und Schriften | Farben & Design | `f:P4` | 14c-band-daten.js:427 |
| Entwurf [dokument] | Farben und Schriften | Formatvorlagen | `f:W17` | 14c-band-daten.js:344 |
| Entwurf [dokument] | Seitenhintergrund | Seitenfarbe | `seite.farbe` | 14c-band-daten.js:433 |
| Entwurf [dokument] | Seitenhintergrund | Wasserzeichen | `seite.wasserzeichen` | 14c-band-daten.js:434 |
| Layout [dokument] | Seite einrichten | Ausrichtung | `seite.quer` | 14c-band-daten.js:442 |
| Layout [dokument] | Seite einrichten | Doppelseiten | `seite.doppelseiten` | 14c-band-daten.js:444 |
| Layout [dokument] | Seite einrichten | Silbentrennung | `f:W5` | 14c-band-daten.js:447 |
| Layout [dokument] | Absatz | Links: cm [Zahlenfeld] | `einzug-links` | 14c-band-daten.js:63 |
| Layout [dokument] | Absatz | Rechts: cm [Zahlenfeld] | `einzug-rechts` | 14c-band-daten.js:463 |
| Layout [dokument] | Absatz | Davor: Pt. [Zahlenfeld] | `abstand-davor` | 14c-band-daten.js:474 |
| Layout [dokument] | Absatz | Danach: Pt. [Zahlenfeld] | `abstand-danach` | 14c-band-daten.js:480 |
| Layout [dokument] | Umbrüche | Seitenumbruch davor | `absatz.seitenumbruch` | 14c-band-daten.js:490 |
| Layout [dokument] | Umbrüche | Abschnitt davor | `absatz.abschnitt` | 14c-band-daten.js:491 |
| Layout [dokument] | Umbrüche | Nicht vom nächsten Absatz trennen | `absatz.zusammenhalten` | 14c-band-daten.js:492 |
| Layout [dokument] | Textfluss | Textfluss ein | `fluss.einschalten` | 14c-band-daten.js:496 |
| Layout [dokument] | Textfluss | Textfluss aus | `fluss.ausschalten` | 14c-band-daten.js:497 |
| Layout [dokument] | Textfluss | Seiten verbinden | `fluss.verbinden` | 14c-band-daten.js:498 |
| Layout [dokument] | Anordnen | Nach vorn | `objekt.vorn` | 14c-band-daten.js:502 |
| Layout [dokument] | Anordnen | Nach hinten | `objekt.hinten` | 14c-band-daten.js:503 |
| Layout [dokument] | Anordnen | Ausrichten | `f:P8` | 14c-band-daten.js:504 |
| Layout [dokument] | Anordnen | Gruppieren | `objekt.gruppieren` | 14c-band-daten.js:507 |
| Layout [dokument] | Anordnen | Aufheben | `objekt.gruppe-aufheben` | 14c-band-daten.js:508 |
| Layout [dokument] | Anordnen | Drehen | `ausrichten.drehen90` | 14c-band-daten.js:511 |
| Layout [dokument] | Anordnen | Verankern | `objekt.anker-inline` | 14c-band-daten.js:512 |
| Layout [dokument] | Objektformate | Objektformat | `objektformat.neu arg={"art": "objekt"}` | 14c-band-daten.js:516 |
| Layout [dokument] | Objektformate | Tabellenformat | `objektformat.neu arg={"art": "tabelle"}` | 14c-band-daten.js:516 |
| Layout [dokument] | Objektformate | Zellenformat | `objektformat.neu arg={"art": "zelle"}` | 14c-band-daten.js:516 |
| Referenzen [dokument] | Inhaltsverzeichnis | Inhaltsverzeichnis | `f:W23` | 14c-band-daten.js:526 |
| Referenzen [dokument] | Fussnoten | Fussnote einfügen | `f:W25` | 14c-band-daten.js:530 |
| Referenzen [dokument] | Fussnoten | Fussnote setzen | `fussnote.einfuegen` | 14c-band-daten.js:533 |
| Referenzen [dokument] | Fussnoten | Fussnoten anzeigen | `fussnoten.zeigen` | 14c-band-daten.js:534 |
| Referenzen [dokument] | Beschriftungen | Beschriftung | `f:W27` | 14c-band-daten.js:540 |
| Referenzen [dokument] | Beschriftungen | Querverweis | `verweis.einfuegen` | 14c-band-daten.js:376 |
| Referenzen [dokument] | Beschriftungen | Verweise & Links | `f:W26` | 14c-band-daten.js:377 |
| Referenzen [dokument] | Index | Eintrag markieren | `stichwort.setzen` | 14c-band-daten.js:550 |
| Referenzen [dokument] | Index | Stichworte | `stichworte.zeigen` | 14c-band-daten.js:551 |
| Überprüfen [dokument] | Dokumentprüfung | Rechtschreibung | `f:W1` | 14c-band-daten.js:559 |
| Überprüfen [dokument] | Dokumentprüfung | Grammatik | `f:W3` | 14c-band-daten.js:562 |
| Überprüfen [dokument] | Dokumentprüfung | Thesaurus | `f:W6` | 14c-band-daten.js:563 |
| Überprüfen [dokument] | Dokumentprüfung | Wörter zählen | `f:W7` | 14c-band-daten.js:564 |
| Überprüfen [dokument] | Dokumentprüfung | Lesbarkeit | `f:W8` | 14c-band-daten.js:569 |
| Überprüfen [dokument] | Dokumentprüfung | Stilsuche | `stilsuche.zeigen` | 14c-band-daten.js:570 |
| Überprüfen [dokument] | Vorlesen und Zugang | Laut vorlesen | `f:W9` | 14c-band-daten.js:576 |
| Überprüfen [dokument] | Vorlesen und Zugang | Barrierefreiheit | `f:W35` | 14c-band-daten.js:577 |
| Überprüfen [dokument] | Sprache | Übersetzen | `f:W10` | 14c-band-daten.js:581 |
| Überprüfen [dokument] | Sprache | Sprache | `f:W2` | 14c-band-daten.js:582 |
| Überprüfen [dokument] | Sprache | Autokorrektur | `f:W4` | 14c-band-daten.js:585 |
| Überprüfen [dokument] | Sprache | Wellenlinien [haken] | `sprache.wellen` | 14c-band-daten.js:586 |
| Überprüfen [dokument] | Kommentare | Kommentare | `f:W12` | 14c-band-daten.js:592 |
| Überprüfen [dokument] | Kommentare | Neuer Kommentar | `kommentar.neu` | 14c-band-daten.js:383 |
| Überprüfen [dokument] | Kommentare | Zurück | `kommentar.vorheriger` | 14c-band-daten.js:596 |
| Überprüfen [dokument] | Kommentare | Weiter | `kommentar.naechster` | 14c-band-daten.js:597 |
| Überprüfen [dokument] | Kommentare | Anzeigen | `kommentar.zeigen` | 14c-band-daten.js:602 |
| Überprüfen [dokument] | Prüfregeln | Prüfregeln | `pruefregeln.zeigen` | 14c-band-daten.js:608 |
| Überprüfen [dokument] | Prüfregeln | Zeitbilanz | `pruefregeln.zeit` | 14c-band-daten.js:611 |
| Überprüfen [dokument] | Prüfregeln | Lernziele | `pruefregeln.lernziele` | 14c-band-daten.js:612 |
| Überprüfen [dokument] | Vergleichen | Vergleichen | `f:W14` | 14c-band-daten.js:620 |
| Überprüfen [dokument] | Schützen und Fassungen | Schutz | `f:W16` | 14c-band-daten.js:625 |
| Überprüfen [dokument] | Schützen und Fassungen | Fassungen | `f:W28` | 14c-band-daten.js:626 |
| Ansicht [dokument] | Ansichten | Seiten sortieren | `f:P6` | 14c-band-daten.js:634 |
| Ansicht [dokument] | Ansichten | Musteransicht | `muster.ansicht` | 14c-band-daten.js:635 |
| Ansicht [dokument] | Ansichten | Doppelseiten | `seite.doppelseiten` | 14c-band-daten.js:444 |
| Ansicht [dokument] | Ansichten | Doppelseiten-PDF | `export.pdf-doppelseiten` | 14c-band-daten.js:637 |
| Ansicht [dokument] | Ansichten | PDF-Werkstatt | `pdfwerkstatt.zeigen` | 14c-band-daten.js:638 |
| Ansicht [dokument] | Anzeigen | Lineal [haken] | `lineal.zeigen` | 14c-band-daten.js:644 |
| Ansicht [dokument] | Anzeigen | Navigationsbereich [haken] | `navigation.zeigen` | 14c-band-daten.js:645 |
| Ansicht [dokument] | Anzeigen | Intelligente Führungslinien [haken] | `objekt.einrasten` | 14c-band-daten.js:646 |
| Ansicht [dokument] | Anzeigen | Hilfslinien [haken] | `hilfslinien.zeigen` | 14c-band-daten.js:650 |
| Ansicht [dokument] | Anzeigen | Hilfslinien sperren [haken] | `hilfslinien.sperren` | 14c-band-daten.js:651 |
| Ansicht [dokument] | Anzeigen | Raster anzeigen [haken] | `raster.zeigen` | 14c-band-daten.js:654 |
| Ansicht [dokument] | Anzeigen | Am Raster ausrichten [haken] | `raster.ausrichten` | 14c-band-daten.js:655 |
| Ansicht [dokument] | Anzeigen | Grundlinienraster [haken] | `grundlinie.zeigen` | 14c-band-daten.js:656 |
| Ansicht [dokument] | Anzeigen | Notizen | `f:P19` | 14c-band-daten.js:658 |
| Ansicht [dokument] | Bereiche | Verlauf | `verlauf.zeigen` | 14c-band-daten.js:663 |
| Ansicht [dokument] | Zoom | Zoom 100 % | `zoom.100` | 14c-band-daten.js:667 |
| Ansicht [dokument] | Zoom | Einpassen | `zoom.einpassen` | 14c-band-daten.js:668 |
| Ansicht [dokument] | Zeichnen und Aufzeichnen | Zeichnen | `f:P22` | 14c-band-daten.js:673 |
| Ansicht [dokument] | Zeichnen und Aufzeichnen | Aufzeichnen | `f:P23` | 14c-band-daten.js:674 |
| Start [praesentation] | Zwischenablage | Einfügen | `bearbeiten.einfuegen` | 14c-band-daten.js:280 |
| Start [praesentation] | Zwischenablage | Ausschneiden | `bearbeiten.ausschneiden` | 14c-band-daten.js:283 |
| Start [praesentation] | Zwischenablage | Kopieren | `bearbeiten.kopieren` | 14c-band-daten.js:284 |
| Start [praesentation] | Zwischenablage | Format übertragen | `f:W18` | 14c-band-daten.js:285 |
| Start [praesentation] | Folien | Neue Folie | `seite.neu` | 14c-band-daten.js:358 |
| Start [praesentation] | Folien | Layout | `f:P3` | 14c-band-daten.js:692 |
| Start [praesentation] | Folien | Zurücksetzen | `folien.layout-zuruecksetzen` | 14c-band-daten.js:693 |
| Start [praesentation] | Schriftart | [feld] | `schrift` | 14c-band-daten.js:65 |
| Start [praesentation] | Schriftart | [feld] | `groesse` | 14c-band-daten.js:65 |
| Start [praesentation] | Schriftart | Schriftgrad vergrössern | `text.groesse-plus` | 14c-band-daten.js:296 |
| Start [praesentation] | Schriftart | Schriftgrad verkleinern | `text.groesse-minus` | 14c-band-daten.js:297 |
| Start [praesentation] | Schriftart | Gross-/Kleinschreibung | `text.grossklein` | 14c-band-daten.js:299 |
| Start [praesentation] | Schriftart | Formatierung löschen | `text.format-weg` | 14c-band-daten.js:300 |
| Start [praesentation] | Schriftart | Fett | `text.fett` | 14c-band-daten.js:303 |
| Start [praesentation] | Schriftart | Kursiv | `text.kursiv` | 14c-band-daten.js:304 |
| Start [praesentation] | Schriftart | Unterstrichen | `text.unterstrichen` | 14c-band-daten.js:305 |
| Start [praesentation] | Schriftart | Durchgestrichen | `text.durchgestrichen` | 14c-band-daten.js:306 |
| Start [praesentation] | Schriftart | Tiefgestellt | `text.tief` | 14c-band-daten.js:307 |
| Start [praesentation] | Schriftart | Hochgestellt | `text.hoch` | 14c-band-daten.js:308 |
| Start [praesentation] | Schriftart | Textmarker | `f:W21` | 14c-band-daten.js:310 |
| Start [praesentation] | Schriftart | Schriftfarbe | `vorlage.farbe` | 14c-band-daten.js:311 |
| Start [praesentation] | Absatz | Aufzählung | `liste.punkt` | 14c-band-daten.js:321 |
| Start [praesentation] | Absatz | Nummerierung | `liste.nummer` | 14c-band-daten.js:322 |
| Start [praesentation] | Absatz | Listen | `f:W19` | 14c-band-daten.js:323 |
| Start [praesentation] | Absatz | Einzug verkleinern | `liste.ausruecken` | 14c-band-daten.js:325 |
| Start [praesentation] | Absatz | Einzug vergrössern | `liste.einruecken` | 14c-band-daten.js:326 |
| Start [praesentation] | Absatz | Absatzmarken | `ansicht.absatzmarken` | 14c-band-daten.js:328 |
| Start [praesentation] | Absatz | Linksbündig | `text.aus-links` | 14c-band-daten.js:331 |
| Start [praesentation] | Absatz | Zentriert | `text.aus-mitte` | 14c-band-daten.js:332 |
| Start [praesentation] | Absatz | Rechtsbündig | `text.aus-rechts` | 14c-band-daten.js:333 |
| Start [praesentation] | Absatz | Blocksatz | `text.aus-block` | 14c-band-daten.js:334 |
| Start [praesentation] | Absatz | Zeilenabstand | `vorlage.zeilenhoehe` | 14c-band-daten.js:336 |
| Start [praesentation] | Anordnen und Suchen | Anordnen | `f:P8` | 14c-band-daten.js:504 |
| Start [praesentation] | Anordnen und Suchen | Suchen | `f:W11` | 14c-band-daten.js:349 |
| Einfügen [praesentation] | Seiten | Aus Vorlage | `seitenvorlage.zeigen` | 14c-band-daten.js:357 |
| Einfügen [praesentation] | Seiten | Neue Seite | `seite.neu` | 14c-band-daten.js:358 |
| Einfügen [praesentation] | Tabelle | Tabelle | `f:W20` | 14c-band-daten.js:362 |
| Einfügen [praesentation] | Medien | Medien | `f:P14` | 14c-band-daten.js:368 |
| Einfügen [praesentation] | Verknüpfungen | Links | `f:P15` | 14c-band-daten.js:372 |
| Einfügen [praesentation] | Verknüpfungen | Link einfügen | `link.einfuegen` | 14c-band-daten.js:375 |
| Einfügen [praesentation] | Verknüpfungen | Querverweis | `verweis.einfuegen` | 14c-band-daten.js:376 |
| Einfügen [praesentation] | Verknüpfungen | Alle Verweise | `f:W26` | 14c-band-daten.js:377 |
| Einfügen [praesentation] | Kommentare | Kommentar | `kommentar.neu` | 14c-band-daten.js:383 |
| Einfügen [praesentation] | Kopf- und Fusszeile | Kopf- & Fusszeile | `f:W22` | 14c-band-daten.js:387 |
| Einfügen [praesentation] | Text | Textfeld | `textrahmen.neu` | 14c-band-daten.js:391 |
| Einfügen [praesentation] | Text | Bausteine | `f:W30` | 14c-band-daten.js:392 |
| Einfügen [praesentation] | Text | Kasten | `kasten.einfuegen` | 14c-band-daten.js:395 |
| Einfügen [praesentation] | Text | Textbaustein | `autotext.einfuegen` | 14c-band-daten.js:396 |
| Einfügen [praesentation] | Text | Verwalten | `autotext.zeigen` | 14c-band-daten.js:397 |
| Einfügen [praesentation] | Felder | Ausfüllfelder | `f:W29` | 14c-band-daten.js:404 |
| Einfügen [praesentation] | Felder | Seriendruck | `f:W31` | 14c-band-daten.js:405 |
| Einfügen [praesentation] | Bibliothek | Vault | `vault.suche` | 14c-band-daten.js:409 |
| Einfügen [praesentation] | Symbole | Formel | `f:W34` | 14c-band-daten.js:413 |
| Einfügen [praesentation] | Symbole | Sonderzeichen | `sonderzeichen.zeigen` | 14c-band-daten.js:414 |
| Einfügen [praesentation] | Foliennummer | Foliennummer | `f:P5` | 14c-band-daten.js:708 |
| Entwurf [praesentation] | Designs | Vorlagen | `vorlagenpaket.zeigen` | 14c-band-daten.js:422 |
| Entwurf [praesentation] | Designs | [katalog] | `designs` | 14c-band-daten.js:66 |
| Entwurf [praesentation] | Farben und Schriften | Farben & Design | `f:P4` | 14c-band-daten.js:427 |
| Entwurf [praesentation] | Farben und Schriften | Formatvorlagen | `f:W17` | 14c-band-daten.js:344 |
| Entwurf [praesentation] | Seitenhintergrund | Seitenfarbe | `seite.farbe` | 14c-band-daten.js:433 |
| Entwurf [praesentation] | Seitenhintergrund | Wasserzeichen | `seite.wasserzeichen` | 14c-band-daten.js:434 |
| Entwurf [praesentation] | Anpassen | Foliengrösse | `f:P1` | 14c-band-daten.js:715 |
| Übergänge [praesentation] | Übergang | Übergänge | `f:P20` | 14c-band-daten.js:722 |
| Animationen [praesentation] | Animation | Animationen | `f:P21` | 14c-band-daten.js:729 |
| Bildschirmpräsentation [praesentation] | Starten | Vom Anfang | `schau.start` | 14c-band-daten.js:736 |
| Bildschirmpräsentation [praesentation] | Starten | Ab dieser Folie | `schau.start-aktuell` | 14c-band-daten.js:737 |
| Bildschirmpräsentation [praesentation] | Starten | Vorführen … | `f:P17` | 14c-band-daten.js:738 |
| Bildschirmpräsentation [praesentation] | Starten | Referent | `f:P18` | 14c-band-daten.js:739 |
| Überprüfen [praesentation] | Dokumentprüfung | Rechtschreibung | `f:W1` | 14c-band-daten.js:559 |
| Überprüfen [praesentation] | Dokumentprüfung | Grammatik | `f:W3` | 14c-band-daten.js:562 |
| Überprüfen [praesentation] | Dokumentprüfung | Thesaurus | `f:W6` | 14c-band-daten.js:563 |
| Überprüfen [praesentation] | Dokumentprüfung | Wörter zählen | `f:W7` | 14c-band-daten.js:564 |
| Überprüfen [praesentation] | Dokumentprüfung | Lesbarkeit | `f:W8` | 14c-band-daten.js:569 |
| Überprüfen [praesentation] | Dokumentprüfung | Stilsuche | `stilsuche.zeigen` | 14c-band-daten.js:570 |
| Überprüfen [praesentation] | Vorlesen und Zugang | Laut vorlesen | `f:W9` | 14c-band-daten.js:576 |
| Überprüfen [praesentation] | Vorlesen und Zugang | Barrierefreiheit | `f:W35` | 14c-band-daten.js:577 |
| Überprüfen [praesentation] | Sprache | Übersetzen | `f:W10` | 14c-band-daten.js:581 |
| Überprüfen [praesentation] | Sprache | Sprache | `f:W2` | 14c-band-daten.js:582 |
| Überprüfen [praesentation] | Sprache | Autokorrektur | `f:W4` | 14c-band-daten.js:585 |
| Überprüfen [praesentation] | Sprache | Wellenlinien [haken] | `sprache.wellen` | 14c-band-daten.js:586 |
| Überprüfen [praesentation] | Kommentare | Kommentare | `f:W12` | 14c-band-daten.js:592 |
| Überprüfen [praesentation] | Kommentare | Neuer Kommentar | `kommentar.neu` | 14c-band-daten.js:383 |
| Überprüfen [praesentation] | Kommentare | Zurück | `kommentar.vorheriger` | 14c-band-daten.js:596 |
| Überprüfen [praesentation] | Kommentare | Weiter | `kommentar.naechster` | 14c-band-daten.js:597 |
| Überprüfen [praesentation] | Kommentare | Anzeigen | `kommentar.zeigen` | 14c-band-daten.js:602 |
| Überprüfen [praesentation] | Prüfregeln | Prüfregeln | `pruefregeln.zeigen` | 14c-band-daten.js:608 |
| Überprüfen [praesentation] | Prüfregeln | Zeitbilanz | `pruefregeln.zeit` | 14c-band-daten.js:611 |
| Überprüfen [praesentation] | Prüfregeln | Lernziele | `pruefregeln.lernziele` | 14c-band-daten.js:612 |
| Überprüfen [praesentation] | Vergleichen | Vergleichen | `f:W14` | 14c-band-daten.js:620 |
| Überprüfen [praesentation] | Schützen und Fassungen | Schutz | `f:W16` | 14c-band-daten.js:625 |
| Überprüfen [praesentation] | Schützen und Fassungen | Fassungen | `f:W28` | 14c-band-daten.js:626 |
| Ansicht [praesentation] | Ansichten | Foliensortierung | `f:P6` | 14c-band-daten.js:634 |
| Ansicht [praesentation] | Ansichten | Folienmaster | `f:P2` | 14c-band-daten.js:748 |
| Ansicht [praesentation] | Ansichten | PDF-Werkstatt | `pdfwerkstatt.zeigen` | 14c-band-daten.js:638 |
| Ansicht [praesentation] | Anzeigen | Lineal [haken] | `lineal.zeigen` | 14c-band-daten.js:644 |
| Ansicht [praesentation] | Anzeigen | Navigationsbereich [haken] | `navigation.zeigen` | 14c-band-daten.js:645 |
| Ansicht [praesentation] | Anzeigen | Intelligente Führungslinien [haken] | `objekt.einrasten` | 14c-band-daten.js:646 |
| Ansicht [praesentation] | Anzeigen | Hilfslinien [haken] | `hilfslinien.zeigen` | 14c-band-daten.js:650 |
| Ansicht [praesentation] | Anzeigen | Hilfslinien sperren [haken] | `hilfslinien.sperren` | 14c-band-daten.js:651 |
| Ansicht [praesentation] | Anzeigen | Raster anzeigen [haken] | `raster.zeigen` | 14c-band-daten.js:654 |
| Ansicht [praesentation] | Anzeigen | Am Raster ausrichten [haken] | `raster.ausrichten` | 14c-band-daten.js:655 |
| Ansicht [praesentation] | Anzeigen | Grundlinienraster [haken] | `grundlinie.zeigen` | 14c-band-daten.js:656 |
| Ansicht [praesentation] | Anzeigen | Notizen | `f:P19` | 14c-band-daten.js:658 |
| Ansicht [praesentation] | Bereiche | Verlauf | `verlauf.zeigen` | 14c-band-daten.js:663 |
| Ansicht [praesentation] | Zoom | Zoom 100 % | `zoom.100` | 14c-band-daten.js:667 |
| Ansicht [praesentation] | Zoom | Einpassen | `zoom.einpassen` | 14c-band-daten.js:668 |
| Objekt [kontext] | Gestaltung | Form bearbeiten | `form.eigenschaften` | 14e-band-kontext.js:81 |
| Objekt [kontext] | Gestaltung | Rahmen | `rahmen.gestalten` | 14e-band-kontext.js:82 |
| Objekt [kontext] | Gestaltung | Stil kopieren | `rahmen.stil-kopieren` | 14e-band-kontext.js:85 |
| Objekt [kontext] | Gestaltung | Stil einfügen | `rahmen.stil-einfuegen` | 14e-band-kontext.js:86 |
| Objekt [kontext] | Gestaltung | Stil entfernen | `rahmen.stil-entfernen` | 14e-band-kontext.js:87 |
| Objekt [kontext] | Verknüpfen | Verknüpfung erstellen | `kette.verknuepfen` | 14e-band-kontext.js:93 |
| Objekt [kontext] | Verknüpfen | Verknüpfung aufheben | `kette.trennen` | 14e-band-kontext.js:96 |
| Objekt [kontext] | Verknüpfen | Verkettungen zeigen | `kette.zeigen` | 14e-band-kontext.js:97 |
| Objekt [kontext] | Anordnen | Ausrichten | `ausrichten.zeigen` | 14e-band-kontext.js:103 |
| Objekt [kontext] | Anordnen | Ganz nach vorn | `objekt.vorn` | 14e-band-kontext.js:106 |
| Objekt [kontext] | Anordnen | Ebene vor | `objekt.vor` | 14e-band-kontext.js:107 |
| Objekt [kontext] | Anordnen | Ebene zurück | `objekt.zurueck` | 14e-band-kontext.js:112 |
| Objekt [kontext] | Anordnen | Ganz nach hinten | `objekt.hinten` | 14e-band-kontext.js:113 |
| Objekt [kontext] | Textumbruch | Textumbruch | `umfluss.zeigen` | 14e-band-kontext.js:119 |
| Objekt [kontext] | Textanpassung | Textanpassung | `rahmen.autofit-text` | 14e-band-kontext.js:123 |
| Objekt [kontext] | Gruppe und Sperre | Gruppieren | `objekt.gruppieren` | 14e-band-kontext.js:131 |
| Objekt [kontext] | Gruppe und Sperre | Aufheben | `objekt.gruppe-aufheben` | 14e-band-kontext.js:132 |
| Objekt [kontext] | Gruppe und Sperre | Sperren | `objekt.sperren` | 14e-band-kontext.js:137 |
| Objekt [kontext] | Gruppe und Sperre | Entsperren | `objekt.entsperren` | 14e-band-kontext.js:138 |
| Objekt [kontext] | Lage und Drehung | Lage & Grösse | `objekt.lage` | 14e-band-kontext.js:144 |
| Objekt [kontext] | Lage und Drehung | Um 90° drehen | `ausrichten.drehen90` | 14e-band-kontext.js:147 |
| Objekt [kontext] | Lage und Drehung | Drehung 0° | `ausrichten.drehung-null` | 14e-band-kontext.js:148 |
| Objekt [kontext] | Weiteres | Link / Sprung | `objekt.link` | 14e-band-kontext.js:154 |
| Objekt [kontext] | Weiteres | Fassung | `objekt.fassung-alle` | 14e-band-kontext.js:155 |
| Objekt [kontext] | Weiteres | Duplizieren | `objekt.duplizieren` | 14e-band-kontext.js:158 |
| Objekt [kontext] | Weiteres | Löschen | `objekt.loeschen` | 14e-band-kontext.js:159 |
| Bild [kontext] | Bild | Ersetzen | `bild.ersetzen` | 14e-band-kontext.js:172 |
| Bild [kontext] | Bild | Zuschneiden | `bild.zuschneiden` | 14e-band-kontext.js:173 |
| Bild [kontext] | Bild | Prozentwerte | `bild.zuschneiden-prozent` | 14e-band-kontext.js:176 |
| Bild [kontext] | Bild | Links drehen | `bild.drehen arg={"richtung": "links"}` | 14e-band-kontext.js:177 |
| Bild [kontext] | Bild | Rechts drehen | `bild.drehen arg={"richtung": "rechts"}` | 14e-band-kontext.js:177 |
| Bild [kontext] | Bild | Originalmass | `bild.verhaeltnis` | 14e-band-kontext.js:181 |
| Bild [kontext] | Beschreiben | Alternativtext | `bild.alttext` | 14e-band-kontext.js:185 |
| Bild [kontext] | Beschreiben | Beschriftung | `bild.beschriftung` | 14e-band-kontext.js:186 |
| Bild [kontext] | Platzierung | Vom Text lösen | `bild.loesen` | 14e-band-kontext.js:190 |
| Bild [kontext] | Platzierung | In den Text | `bild.einsetzen` | 14e-band-kontext.js:191 |
| Bild [kontext] | Textumbruch | Textumbruch | `umfluss.zeigen` | 14e-band-kontext.js:119 |
| Bild [kontext] | Anordnen | Nach vorn | `objekt.vorn` | 14e-band-kontext.js:106 |
| Bild [kontext] | Anordnen | Nach hinten | `objekt.hinten` | 14e-band-kontext.js:113 |
| Bild [kontext] | Anordnen | Ausrichten | `ausrichten.zeigen` | 14e-band-kontext.js:103 |
| Bild [kontext] | Anordnen | Lage & Grösse | `objekt.lage` | 14e-band-kontext.js:144 |
| Bild [kontext] | Anordnen | Rahmen | `rahmen.gestalten` | 14e-band-kontext.js:82 |
| Bild [kontext] | Anordnen | Link | `objekt.link` | 14e-band-kontext.js:154 |
| Bild [kontext] | Anordnen | Duplizieren | `objekt.duplizieren` | 14e-band-kontext.js:158 |
| Bild [kontext] | Anordnen | Bild löschen | `objekt.loeschen` | 14e-band-kontext.js:159 |
| Bild [kontext] | Anordnen | Bildwerkzeuge | `bild.werkzeug` | 14e-band-kontext.js:219 |
| Tabellenentwurf [kontext] | Tabellenformatoptionen | Überschriftenzeile [haken] | `tabelle.kopfzeile` | 14e-band-kontext.js:232 |
| Tabellenentwurf [kontext] | Tabellenformatvorlagen | Tabellenstil | `tabelle.stil` | 14e-band-kontext.js:238 |
| Tabellenentwurf [kontext] | Tabellenformatvorlagen | Ampel | `tabelle.ampel` | 14e-band-kontext.js:239 |
| Tabellenlayout [kontext] | Zeilen und Spalten | Darüber einfügen | `tabelle.zeile-oben` | 14e-band-kontext.js:252 |
| Tabellenlayout [kontext] | Zeilen und Spalten | Darunter einfügen | `tabelle.zeile-unten` | 14e-band-kontext.js:253 |
| Tabellenlayout [kontext] | Zeilen und Spalten | Links einfügen | `tabelle.spalte-links` | 14e-band-kontext.js:258 |
| Tabellenlayout [kontext] | Zeilen und Spalten | Rechts einfügen | `tabelle.spalte-rechts` | 14e-band-kontext.js:259 |
| Tabellenlayout [kontext] | Löschen | Zeile löschen | `tabelle.zeile-loeschen` | 14e-band-kontext.js:267 |
| Tabellenlayout [kontext] | Löschen | Spalte löschen | `tabelle.spalte-loeschen` | 14e-band-kontext.js:268 |
| Tabellenlayout [kontext] | Löschen | Tabelle löschen | `tabelle.loeschen` | 14e-band-kontext.js:269 |
| Tabellenlayout [kontext] | Zellgrösse | Spalten gleich | `tabelle.breiten` | 14e-band-kontext.js:275 |
| Tabellenlayout [kontext] | Zellgrösse | Tabelle teilen | `tabelle.teilen` | 14e-band-kontext.js:276 |
| Tabellenlayout [kontext] | Daten | Aufsteigend | `tabelle.sortieren-auf` | 14e-band-kontext.js:282 |
| Tabellenlayout [kontext] | Daten | Absteigend | `tabelle.sortieren-ab` | 14e-band-kontext.js:283 |
| Lernpfad [kontext] | Baustein | Baustein einfügen | `lp.baustein.einfuegen` | 14e-band-kontext.js:296 |
| Lernpfad [kontext] | Baustein | Duplizieren | `lp.baustein.duplizieren` | 14e-band-kontext.js:299 |
| Lernpfad [kontext] | Baustein | Nach oben | `lp.baustein.hoch` | 14e-band-kontext.js:300 |
| Lernpfad [kontext] | Baustein | Nach unten | `lp.baustein.runter` | 14e-band-kontext.js:301 |
| Lernpfad [kontext] | Baustein | Löschen | `lp.baustein.loeschen` | 14e-band-kontext.js:304 |
| Lernpfad [kontext] | Seite | Neue Seite | `lp.seite.neu` | 14e-band-kontext.js:308 |
| Lernpfad [kontext] | Seite | Eigenschaften | `lp.seite.eigenschaften` | 14e-band-kontext.js:311 |
| Lernpfad [kontext] | Seite | Teile & Zonen | `lp.zonen` | 14e-band-kontext.js:312 |

## 3. Auffällig

Jeder Punkt hat Kategorie, Text, Datei:Zeile. Die Urteile «Jargon», «Mehrdeutig» usw. sind **vermutet**, außer wo ausdrücklich gelesen oder gemessen steht. Der Text ist im Wortlaut der Quelle.

### 3.1 Überladung (gemessen)

Grenze: Gruppen mit mehr als 8 Bedienelementen, Reiter mit mehr als 7 Gruppen. Zählung ohne Trennstriche.

| Stelle | Gruppe / Reiter | Anzahl | Datei:Zeile (erster Knopf) |
|---|---|---|---|
| Gruppe | Start [dokument] · Schriftart | 14 | 14c-band-daten.js:65 |
| Gruppe | Start [dokument] · Absatz | 11 | 14c-band-daten.js:321 |
| Gruppe | Ansicht [dokument] · Anzeigen | 9 | 14c-band-daten.js:644 |
| Gruppe | Start [praesentation] · Schriftart | 14 | 14c-band-daten.js:65 |
| Gruppe | Start [praesentation] · Absatz | 11 | 14c-band-daten.js:321 |
| Gruppe | Ansicht [praesentation] · Anzeigen | 9 | 14c-band-daten.js:644 |
| Gruppe | Bild [kontext] · Anordnen | 9 | 14e-band-kontext.js:106 |
| Reiter | Einfügen (dokument) | 10 Gruppen | (Gruppen-Liste in 2a) |
| Reiter | Einfügen (praesentation) | 11 Gruppen | (Gruppen-Liste in 2a) |
| Reiter | Objekt (kontext) | 8 Gruppen | (Gruppen-Liste in 2a) |

### 3.2 Fachjargon und Entwicklerwörter in Titeln und Beschriftungen (vermutet, Wörter per Treffer gemessen)

Gemessen: Vorkommen der Wörter in Befehlstiteln und in Menüband-Beschriftungen. Tabelle in 4 gleicht mit der Wortliste ab. Urteile «Jargon» sind vermutet.

| Begriff | Treffer Befehlstitel | Treffer Band-Beschriftung | in Wortliste? (Substring) |
|---|---|---|---|
| Umfluss | 4 | 0 | ja |
| Textumbruch | 1 | 2 | ja |
| Textfluss | 2 | 2 | nein |
| Textstrom | 1 | 0 | nein |
| Fluss | 1 | 0 | ja |
| Rahmen | 2 | 2 | nein |
| Ebene | 11 | 2 | ja |
| Anker | 1 | 0 | nein |
| Verankern | 0 | 1 | nein |
| Fassung | 5 | 3 | ja |
| Fassungen | 2 | 2 | nein |
| Modell | 1 | 0 | ja |
| Dossier | 1 | 0 | ja |
| Kasten | 0 | 2 | nein |
| Baustein | 13 | 3 | nein |
| Bausteine | 2 | 2 | nein |
| Textbaustein | 0 | 2 | nein |
| Muster | 6 | 1 | ja |
| Musteransicht | 1 | 1 | ja |
| Folienmaster | 1 | 1 | ja |
| Formatvorlage | 10 | 3 | ja |
| Vorlage | 3 | 4 | ja |
| Vorlagen | 1 | 2 | ja |
| Zeichenvorlage | 1 | 0 | nein |
| Stil | 1 | 5 | nein |
| Gestaltung | 3 | 0 | ja |
| Format | 16 | 7 | ja |
| Lernpfad | 3 | 0 | ja |
| Zone | 2 | 1 | nein |
| Zonen | 1 | 1 | nein |
| Layout | 1 | 1 | nein |
| Schriftgrad | 2 | 4 | nein |
| Schriftgrösse | 2 | 0 | nein |
| Vault | 3 | 2 | nein |
| Hilfslinie | 6 | 4 | nein |
| Führungslinie | 1 | 2 | nein |
| Raster | 3 | 4 | nein |
| Grundlinienraster | 2 | 2 | nein |
| Verlauf | 1 | 2 | nein |
| Bereich | 1 | 0 | nein |
| Abschnitt | 1 | 1 | nein |
| Textanpassung | 1 | 1 | ja |
| Zeichen | 2 | 1 | nein |
| Lage | 1 | 2 | ja |
| Teile | 2 | 1 | nein |
| Sprung | 2 | 1 | nein |

Nicht gefunden (0 Treffer in Titeln und Beschriftungen, gemessen): Story, Übersatz, Instanz, Kaskade, Cockpit, Autofit (als Wort). «Story» und «Kaskade» stehen nur im Quelltext (z. B. `src/js/06b-story.js`, `06c-kaskade.js`), nicht in der Oberfläche.

### 3.3 Englisch in der Oberfläche (gemessen, Urteil vermutet)

| Text | Datei:Zeile | Einordnung (vermutet) |
|---|---|---|
| Vault (in «Im Vault suchen», «Vault neu einlesen», «Vault-Ordner ändern», Band «Vault») | 31-vault-suche.js:915, 922, 938; 14c-band-daten.js:409 | Eigenname/Fachbegriff aus dem Obsidian-Umfeld; für Nicht-Eingeweihte englisch. |
| AutoText («AutoText einfügen», «AutoText verwalten») | 82-autotext.js:122, 146; Band 14c-band-daten.js:396 | Word-Begriff, wird in der Band-Beschriftung «Textbaustein» anders genannt. |
| Layout («Folienlayouts», «Layout der Folie zurücksetzen», Reiter «Layout») | 66-folien.js:300, 301; 14c-band-daten.js:440 | Lehnwort, gebräuchlich, aber Fachbegriff; in der Wortliste nicht geführt. |
| Folienmaster («Folienmaster») und Master (Befehl master.dialog, Titel «Hintergrund und Platzhalter des Musters») | 67b-musteransicht.js:199; 67-master.js:285 | «Master» ist englisch; die Wortliste führt «Folienmaster». |
| Zoom («Zoom 100 %», «Zoom auf 100 %», Gruppe «Zoom») | 14i-band-befehle.js:195; 14c-band-daten.js:667 | Gebräuchliches Lehnwort. |
| Design / Designs («Design anwenden», «Design entfernen», «Farben & Design») | 68-designs.js:243, 244; 14c-band-daten.js:427 | Gebräuchliches Lehnwort; neben «Vorlagen und Designsysteme». |
| Link / Links («Link einfügen oder ändern», Reiter-Gruppe «Verknüpfungen» mit Knopf «Links») | 55-verweise.js:510; 14c-band-daten.js:372 | Gebräuchlich. Die Gruppe «Verknüpfungen» und der Knopf «Links» meinen dasselbe. |
| Video («Video oder Ton einfügen», «Video der Vorführung aufnehmen …») | 74-medien.js:384; 77-aufnahme.js:511 | Gebräuchlich. |
| Tabelle als Befehl «Tabelle» (Werkzeug) | 30-tabellen.js:621 | Kein Englisch, aber gleichnamig wie die Gruppe; siehe 3.4. |
| Dateiformate und Produktnamen: PDF, HTML, Word, PowerPoint, Docx | z. B. 40-export-pdf.js:1953, 45-export-word.js:2271, 42-export-pptx.js:2046 | Keine Übersetzung nötig; «Word-Datei» und «PowerPoint» sind Eigennamen. |

### 3.4 Mehrdeutig und ungleiche Namen für dasselbe (vermutet, Belege gelesen)

| Begriff A | Begriff B (und C) | Belege | Bewertung |
|---|---|---|---|
| Seite | Folie | «Neue Seite oder Folie» 11-seiten.js:390; «Seite oder Folie duplizieren» 11-seiten.js:413; «Seite oder Folie löschen» 11-seiten.js:427; Band «Neue Seite» 14c-band-daten.js:358 (wird für Präsentationen zu «Neue Folie») | Doppelnamen im Titel mit Schrägstrich-Logik; Band und Titel nutzen für Präsentationen verschiedene Wörter. Wortliste führt das nicht. |
| Formatvorlage | Vorlage, Vorlagenpaket, Stil, Gestaltung, Format | «Formatvorlage zuweisen» 12-text.js:207; «Formatvorlagen» 12-text.js:429; «Vorlagen und Designsysteme» 68b-vorlagenpakete.js:650; «Vorlage anwenden» 68b-vorlagenpakete.js:651; «Zeichenvorlage zuweisen» 12-text.js:194; «Gestaltung kopieren (Pipette)» 13c-rahmenstil.js:291, Band «Stil kopieren» 14e-band-kontext.js:85; «Neues Format aus Auswahl» 13i-objektformate.js:94 | Fünf Wörter für Vorlagen, Stile und Formate. «Vorlage» meint mal eine Formatvorlage, mal ein Vorlagenpaket, mal eine Seitenvorlage (69-seitenvorlagen.js:104). Stärkster Punkt dieses Abschnitts. |
| Gestaltung (Befehl) | Stil (Band-Beschriftung) | 13c-rahmenstil.js:291–293 ↔ 14e-band-kontext.js:85–87 («Stil kopieren», «Stil einfügen», «Stil entfernen») | Gleicher Befehl, zwei Namen. |
| Schriftgrad | Schriftgrösse | Band «Schriftgrad vergrössern / verkleinern» 14i-band-befehle.js:161, 165; Titel «Schriftgrösse des markierten Textes» 47-direktformat.js:128; Feldname «Schriftgrösse» 12-text.js:319 | Gleiche Sache, zwei Wörter. |
| Kasten | Baustein, Textbaustein | Band «Kasten» 14c-band-daten.js:395 ↔ Titel «Baustein einfügen» 59-kasten.js:211; Band «Textbaustein» 14c-band-daten.js:396 ↔ «AutoText einfügen» 82-autotext.js:122; «Bausteine» 57-bausteine.js:344 | Drei Namen. Gleiches Wort «Baustein» steht zugleich für Lernpfad-Bausteine (59-lp-einfuegen.js:284–287, 542). |
| Löschen | Entfernen, Lösen, Weg | «Formatierung löschen» (Band) 14c-band-daten.js:300 ↔ «Direkte Formatierung entfernen» 47-direktformat.js:146; «Textmarker entfernen» 12-text.js:113; «Design entfernen» 68-designs.js:244; «Vom Muster lösen» 67b-muster.js:247; «Anker lösen» 13i-anker.js:457; «Bild vom Text lösen» 60-bilder.js:648 | Vier Wörter für ähnliche Handlungen; Band und Titel sagen beim selben Befehl (text.format-weg) verschiedenes. |
| Exportieren | Speichern, Speichern als, Sichern, Schreiben | «Als PDF speichern» 40-export-pdf.js:1931; «Als Word-Datei speichern» 45-export-word.js:2271; «Projektdatei speichern» 34-fassungen.js:57; «Speichern» (dokument.speichern) 16b-schnellzugriff.js:37; «Auswahl als Baustein sichern» 57-bausteine.js:348; «Sicherungskopie jetzt schreiben» 20-app.js:328 | Das Wort «Speichern als» fehlt ganz. «Speichern» steht für Projekt und für Export, «Sichern» und «schreiben» für Sicherungen. Technisches «schreiben» ist für Nutzer unklar. |
| Textumbruch | Umfluss | Band «Textumbruch» 14e-band-kontext.js:119, 195 ↔ Titel «Umfluss: Quadrat / Passend / Oben und unten» 13e-umfluss.js:323–325, «Textumbruch» 13e-umfluss.js:331 | Band und Titel im selben Befehl (umfluss.zeigen) nennen es verschieden. |
| Ebene (Befehl) | Ebene vor / Ebene zurück (Band) | Titel «Eine Ebene nach vorn» 13-objekte.js:1233 ↔ Band «Ebene vor» 14e-band-kontext.js:107; «Ebene zurück» 14e-band-kontext.js:112; «Nach vorn» 14c-band-daten.js:502 (Ganz nach vorn, Befehl objekt.vorn) | Drei Wortpaare für die Ebenen-Reihenfolge. |
| Textfluss | Textstrom, Seiten verbinden | Titel «Hauptrahmen zu einem Textstrom verbinden» 06b-story.js:331 ↔ Band «Seiten verbinden» 14c-band-daten.js:498; «Textfluss einschalten» 10d-fluss.js:487 | «Textstrom» (Titel) und «Seiten verbinden» (Band) für denselben Befehl fluss.verbinden. |
| Textfeld | Textfeld (Ausfüllfeld) | Band «Textfeld» 14c-band-daten.js:391 für Textrahmen (Titel «Textrahmen einfügen», 13-objekte.js:1269) ↔ «Textfeld einfügen» (Ausfüllfeld, 36-felder.js:8 KURZ) | Gleiches Wort für zwei verschiedene Dinge. Verwechslungsgefahr. |
| Objekt | Rahmen, Form, Bild | «Rahmen wählen (verschieben, Grösse)» 13-objekte.js:1211; «Rahmen gestalten …» 13c-rahmenstil.js:290 (Band «Rahmen» 14e-band-kontext.js:82); «Objekt löschen» 13-objekte.js:1227 ↔ Band «Bild löschen» 14e-band-kontext.js:159 (Bild-Kontext, objekt.loeschen) | Im Objektkontext wechselt das Wort je nach Objekt. Nicht falsch, aber nicht einheitlich. |
| Tabelle (Gruppe/Werkzeug) | Tabelle (Befehl) | Befehl «Tabelle» 30-tabellen.js:621 (tabelle.werkzeug) ↔ Gruppe «Tabelle» 14c-band-daten.js (Einfügen) | Gleichnamig für Befehl und Gruppe; der Befehl heisst nach dem Titel nur «Tabelle». |
| Fassung | Fassungen, Modell 2, Sicherung | «Objekt nur für die Lehrperson» 13-objekte.js:1137; «Sichern und Fassungen» 34-fassungen.js:483; «Fassung zuweisen» 56-fassung.js:204; «Projektdatei für ältere Fassung speichern (Modell 2)» 34-fassungen.js:60 | Gemeinsames Wort «Fassung» mit Modellnummer; Lehrperson/Lernende nur im Objektbefehl. Neu-Begriff, nicht erklärt. |
| Textanpassung | Text bei Überlauf verkleinern, Form an Text anpassen | Band-Gruppe und -Knopf «Textanpassung» 14e-band-kontext.js:123 ↔ Titel 12b-autofit.js:199 (TITEL-Liste) | Gleiches Wort für Gruppe und Knopf im selben Reiter (Gruppen-Name = Knopf-Name); Titel «Textanpassung umschalten» 12b-autofit.js:202 bleibt schwer zu deuten. |
| Entwurf (Reiter) | (Entwurf) im Titel als Status | Reiter «Entwurf» 14c-band-daten.js:420 (Designs, Farben, Seitenhintergrund) | Der Reiter heisst wie der Status «ENTWURF» in der Wortliste und in Kommentaren. Verwechslung für Prüfende möglich. |

### 3.5 Überladung (gemessen)

Siehe Tabelle in 2a (Markierung **ÜBERLADEN**) und Abschnitt 3.1.

### 3.6 Schreibweise (gemessen, Urteil gelesen)

- **ß:** 1 Befehlstitel mit «ß»: `stilsuche.zeigen`, «Stilsuche (ß, Anführungszeichen, Leerzeichen …)», 81-stilsuche.js:223. Inhaltlich richtig, weil das Zeichen ß gesucht wird. Keine ß-Schreibung in Band-Beschriftungen. Gemessen. Schweizer ss ist sonst eingehalten.
- **Auslassungspunkte …:** 13 Befehlstitel enden mit «…» oder «...», keiner mit «...». Gemessen. Band-Beschriftungen mit «…»: 1 (nur «Vorführen …»). Uneinheitlich: Mehrere Dialog-Befehle haben «…» (z. B. «Rahmen gestalten …» 13c-rahmenstil.js:290, «Seitenfarbe …» 21b-seitengestalt.js:87, «Wasserzeichen …» 21b-seitengestalt.js:102, «PDF, Broschüre, Drucken …» 40-export-pdf.js:1953), andere mit gleichem Verhalten nicht. Beispiel gelesen: «Tabelle einfügen» (30-tabellen.js:135) ruft bei fehlendem Argument `einfuegenDialog(ziel)` auf (Zeile 142), hat aber kein «…». Die Band-Beschriftungen dieser Befehle haben dagegen nie «…» (Ausnahme «Vorführen …»). Gewertet als uneinheitlich (gelesen für das Beispiel, Rest vermutet).
- **Gross-/Kleinschreibung:** Keine Befehlstitel beginnen mit Kleinbuchstaben (0 gefunden), keine Band-Beschriftung ebenso. Unauffällig. Gemessen.
- **Und oder &:** Titel nutzen «und» (0 Treffer mit «&» in Titeln); Menüband nutzt 8 Mal «&», z. B. «Kopf- & Fusszeile» (Gruppe «Kopf- und Fusszeile», 14c-band-daten.js), «Farben & Design» (Gruppe «Farben und Schriften»), «Verweise & Links» (Gruppe «Beschriftungen»), «Lage & Grösse» (Gruppe «Lage und Drehung», 14e-band-kontext.js:144), «Teile & Zonen» (14e-band-kontext.js:312). Uneinheitlich. Gemessen.
- **Schriftgrad / Schriftgrösse:** siehe 3.4. Gelesen.
- **Trennstrich-Logik:** «Kein Umfluss (Text läuft darunter durch)» mit Klammer, «Umfluss: Quadrat» mit Doppelpunkt. Zwei Muster für Zusatztext in Titeln (Klammer und Doppelpunkt). Vermutet, unkritisch.

### 3.7 Gleicher Befehl, anderer Name im Menüband (gemessen: 160 Abweichungen, davon hier die inhaltlich wichtigen)

Gemessen: Vergleich Beschriftung (Band) mit Titel (Befehl) für dieselbe Befehls-ID. 160 Fälle. Die übrigen sind Kürzungen («Gross-/Kleinschreibung ändern» → «Gross-/Kleinschreibung») und unkritisch.

| Band (Reiter · Gruppe) | Band-Beschriftung | Befehl-Titel | Befehls-id | Datei:Zeile Band | Urteil |
|---|---|---|---|---|---|
| Start · Absatz | Einzug verkleinern | Liste ausrücken | liste.ausruecken | 14c-band-daten.js:325 | Widerspruch: «Einzug» vs «Liste» |
| Start · Absatz | Einzug vergrössern | Liste einrücken | liste.einruecken | 14c-band-daten.js:326 | Widerspruch (wie oben) |
| Start · Schriftart | Formatierung löschen | Direkte Formatierung entfernen | text.format-weg | 14c-band-daten.js:300 | Widerspruch: löschen vs entfernen |
| Start · Formatvorlagen | Zeichen | Zeichenvorlage zuweisen | zeichenvorlage.setzen | 14c-band-daten.js:345 | Band-Beschriftung zu knapp, «Zeichen» allein unklar |
| Einfügen · Seiten | Aus Vorlage | Seitenvorlage wählen | seitenvorlage.zeigen | 14c-band-daten.js:357 | Band «Aus Vorlage» vs Titel «Seitenvorlage» |
| Einfügen · Text | Kasten | Baustein einfügen | kasten.einfuegen | 14c-band-daten.js:395 | Drei Namen für eines (siehe 3.4) |
| Einfügen · Text | Textbaustein | AutoText einfügen | autotext.einfuegen | 14c-band-daten.js:396 | Textbaustein vs AutoText |
| Einfügen · Text | Textfeld | Textrahmen einfügen | textrahmen.neu | 14c-band-daten.js:391 | Gleiches Wort wie Ausfüllfeld «Textfeld» |
| Einfügen · Bibliothek | Vault | Im Vault suchen | vault.suche | 14c-band-daten.js:409 | Band nur «Vault»; Englisch |
| Objekt (Kontext) · Anordnen | Ebene vor / Ebene zurück | Eine Ebene nach vorn / nach hinten | objekt.vor / objekt.zurueck | 14e-band-kontext.js:107, 112 | Band «vor/zurück» vs Titel «nach vorn/nach hinten» |
| Layout · Anordnen | Nach vorn / Nach hinten | Ganz nach vorn / Ganz nach hinten | objekt.vorn / objekt.hinten | 14c-band-daten.js:502, 503 | Band ohne «Ganz», Titel mit «Ganz» |
| Layout · Textfluss | Seiten verbinden | Hauptrahmen zu einem Textstrom verbinden | fluss.verbinden | 14c-band-daten.js:498 | Widerspruch: Seiten vs Textstrom |
| Layout · Umbrüche | Abschnitt davor | Abschnittsumbruch davor | absatz.abschnitt | 14c-band-daten.js:491 | Kürzung, aber Titel-Wort «Abschnittsumbruch» fehlt in Band |
| Layout · Verankern | Verankern | Mit Text in Zeile (Befehl objekt.anker-inline) | objekt.anker-inline | 14c-band-daten.js:512 | Band «Verankern» vs Titel-Name der Art |
| Überprüfen · Kommentare | Zurück / Weiter | Vorheriger / Nächster Kommentar | kommentar.vorheriger / -naechster | 14c-band-daten.js:596, 597 | Knapp; ohne «Kommentar» im Band unklar |
| Überprüfen · Prüfregeln | Prüfregeln | Prüfregeln anzeigen | pruefregeln.zeigen | 14c-band-daten.js:608 | Unkritisch |
| Ansicht · Zoom | Einpassen | Seite einpassen | zoom.einpassen | 14c-band-daten.js:668 | Kürzung, Band «Einpassen» ohne Gegenstand |
| Ansicht · Anzeigen | Navigationsbereich | Navigation | navigation.zeigen | 14c-band-daten.js:645 | Zwei Namen für eine Ansicht |
| Ansicht · Anzeigen | Hilfslinien sperren | Hilfslinien sperren oder entsperren | hilfslinien.sperren | 14c-band-daten.js:651 | Kürzung |
| Referenzen · Fussnoten | Fussnote setzen | Fussnote einfügen | fussnote.einfuegen | 14c-band-daten.js:533 | Setzen vs einfügen |
| Referenzen · Index | Eintrag markieren | Stichwort setzen | stichwort.setzen | 14c-band-daten.js:550 | Eintrag vs Stichwort |
| Referenzen · Index | Stichworte | Liste der Stichworte | stichworte.zeigen | 14c-band-daten.js:551 | Kürzung |
| Objekt (Kontext) · Gestaltung | Stil kopieren / einfügen / entfernen | Gestaltung kopieren (Pipette) / einfügen / entfernen | rahmen.stil-kopieren u. a. | 14e-band-kontext.js:85–87 | Stil vs Gestaltung |
| Objekt (Kontext) · Gestaltung | Rahmen | Rahmen gestalten … | rahmen.gestalten | 14e-band-kontext.js:82 | Knopf «Rahmen» öffnet Gestaltungsdialog; Name unklar |
| Objekt (Kontext) · Weiteres | Fassung | Objekt für beide Fassungen | objekt.fassung-alle | 14e-band-kontext.js:155 | Knopf «Fassung» ohne Zusatz; Titel präziser |
| Objekt (Kontext) · Lage und Drehung | Lage & Grösse | Lage und Grösse | objekt.lage | 14e-band-kontext.js:144 | & statt und |
| Objekt (Kontext) · Lage und Drehung | Drehung 0° | Drehung zurücksetzen | ausrichten.drehung-null | 14e-band-kontext.js:148 | Gleiches Ergebnis, zwei Wörter |
| Bild (Kontext) · Platzierung | Vom Text lösen | Bild vom Text lösen (frei platzieren) | bild.loesen | 14e-band-kontext.js:190 | Kürzung, unkritisch |
| Tabellenlayout · Zellgrösse | Tabelle teilen | Kopfzeile wiederholen (Tabelle auf neue Seite teilen) | tabelle.teilen | 14e-band-kontext.js:276 | Widerspruch: Knopf sagt teilen, Titel vorrangig Kopfzeile |
| Tabellenlayout · Zellgrösse | Spalten gleich | Spaltenbreiten gleichmässig | tabelle.breiten | 14e-band-kontext.js:275 | Kürzung |
| Lernpfad · Seite | Teile & Zonen | Teile und Zonen bearbeiten | lp.zonen | 14e-band-kontext.js:312 | & statt und; «Zonen» Fachjargon |
| Lernpfad · Seite | Eigenschaften | Seite im Lernpfad: Zone und Beschriftung | lp.seite.eigenschaften | 14e-band-kontext.js:311 | Kürzung |
| Tabellenentwurf · Formatoptionen | Überschriftenzeile | Kopfzeile ein/aus | tabelle.kopfzeile | 14e-band-kontext.js:232 | Überschriftenzeile vs Kopfzeile |
| Tabellenentwurf · Vorlagen | Ampel | Ampel der Zeile | tabelle.ampel | 14e-band-kontext.js:239 | Ampel: Fachbegriff, nicht erklärt |

### 3.8 Sonstige Auffälligkeiten (gelesen)

- **Versteckte Befehle:** Mehrere Befehle mit `versteckt: true` (z. B. «Übergang: …», «Animation: …», Formatvorlagen-Felder in 12-text.js:353). Sie erscheinen in der Befehlsliste nicht. Ihre Titel kommen trotzdem vor (Tabelle 1). Gelesen.
- **Entwurf-Vermerke im Quelltext:** `ENTWURF` steht in mehreren Kommentaren (z. B. 13i-anker.js:32, 34-fassungen.js:62). In der Oberfläche taucht «ENTWURF» nicht auf. Das ist so gewollt («nicht sichtbar»), die Wortliste stellt die Entwürfe zum Abhaken zusammen. Gelesen.
- **Erklärender Text in Tooltips** («tipp»): z. B. «Nummerierung (Pfeil: Zahlenformat, Neu beginnen, Liste bearbeiten)» 14c-band-daten.js:322 und «Objektformat: neu aus Auswahl, anwenden, bearbeiten, lösen» 14c-band-daten.js:516. Gelesen.

## 4. Abgleich mit aenderungen/wortliste.html

Die Wortliste enthält **44 Einträge** (gelesen) mit Häkchen-Status. Erklärungen oder Entscheide stehen **nicht** in der Datei: Die Häkchen werden im Browser je Gerät gespeichert (localStorage «lw-wortliste-v1», gelesen). Der Entscheid «bleibt so» ist also im Repository nicht sichtbar. Ein Abgleich ist nur über den Wortlaut möglich (Substring, gemessen).

### 4.1 Wortlaut-Belege der Wortliste gegen den Quelltext (gemessen)

| Wortliste-Verweis | Befund |
|---|---|
| 13f-ebenen.js:231, 232, 236, 237, 238, 242, 250 | Alle 7 Zeilen stimmen mit dem Befehlstitel überein. |
| 67b-musteransicht.js:199, 200 | Stimmt: «Folienmaster», «Muster anwenden». |
| 67b-muster.js:241, 247, 248 | Stimmt: «Musterobjekt überschreiben», «Vom Muster lösen», «Auf Muster zurücksetzen». |
| 06d-migrationen.js:151 | Stimmt: «Umstellung der Dokumente prüfen (nichts wird gespeichert)». |
| 13-objekte.js:229 | Stimmt: Meldungstext «Text lässt sich nicht spiegeln, er wäre nicht mehr lesbar.» (kein Befehlstitel, eine Meldung). |
| 04-ablage.js:312 | Stimmt für den Namen «Vor Umstellung auf Modell » + Nummer. Das «N» in der Wortliste ist Platzhalter für die Nummer. |
| 67b-musteransicht.js:132 | **Abweichung:** Wortliste «Hintergrund des Musters» ist dort ein aria-label eines Auswahlfeldes. Der Befehl heisst «Hintergrund und Platzhalter des Musters» (67-master.js:285). Der Wortlaut in der Liste ist nicht der Befehlstitel. (gemessen) |

### 4.2 Jargon in Befehlstiteln und Beschriftungen, nicht in der Wortliste (gemessen, Substring)

Begriffe aus 3.2, die im Titel oder in der Band-Beschriftung vorkommen, im Wortlaut der Wortliste aber nicht auftauchen:

**Textfluss**, **Textstrom**, **Rahmen**, **Anker**, **Verankern**, **Fassungen**, **Kasten**, **Baustein**, **Bausteine**, **Textbaustein**, **Zeichenvorlage**, **Stil**, **Zone**, **Zonen**, **Layout**, **Schriftgrad**, **Schriftgrösse**, **Vault**, **Hilfslinie**, **Führungslinie**, **Raster**, **Grundlinienraster**, **Verlauf**, **Bereich**, **Abschnitt**, **Zeichen**, **Teile**, **Sprung**.

Konkrete Titel ohne Wortlisten-Eintrag (Auswahl, gemessen):

| Titel | Datei:Zeile |
|---|---|
| Umfluss: Passend (folgt dem Umriss) | 13e-umfluss.js:324 |
| Eine Ebene nach vorn | 13-objekte.js:1233 |
| Ebene druckbar oder nicht druckbar | 13f-ebenen.js:246 |
| Hintergrund und Platzhalter des Musters | 67-master.js:285 |
| Projektdatei für ältere Fassung speichern (Modell 2) | 34-fassungen.js:60 |
| Objekt nur für die Lehrperson | 13-objekte.js:1137 |
| Fassung zuweisen | 56-fassung.js:204 |
| HTML-Dossier übernehmen | 48-import-html.js:781 |
| Baustein einfügen | 59-kasten.js:211 |
| Gestaltung kopieren (Pipette) | 13c-rahmenstil.js:291 |
| Hauptrahmen zu einem Textstrom verbinden | 06b-story.js:331 |
| Textfluss einschalten | 10d-fluss.js:487 |
| Mit Text in Zeile | 13i-anker.js:457 |
| Über dem Text | 13i-anker.js:457 |
| An Absatz verankert | 13i-anker.js:457 |
| Anker lösen | 13i-anker.js:457 |
| Zeichenvorlage zuweisen | 12-text.js:194 |
| Vorlagen und Designsysteme | 68b-vorlagenpakete.js:650 |
| Schriftart der Formatvorlage | 12-text.js:353 (FELDER-Name, versteckt) |
| Im Vault suchen | 31-vault-suche.js:915 |
| Intelligente Führungslinien ein oder aus | 13-objekte.js:1221 |
| Hilfslinien ein- oder ausblenden | 13g-hilfslinien.js:311 |
| Seitenfarbe … | 21b-seitengestalt.js:87 |
| Wasserzeichen … | 21b-seitengestalt.js:102 |
| Seite im Lernpfad: Zone und Beschriftung | 59-lp-einfuegen.js:546 |
| Verlauf | 17e-bereich-verlauf.js:89 |

Befund: Die Wortliste führt vor allem Ebenen-, Muster- und Umfluss-Befehle und die Textumbruch-Begriffe (K-07 bis K-12). Die Fassungen (Lehrperson/Lernende), Anker-Arten, Textfluss/Textstrom, Vorlagen und Gestaltung/Stil sind nicht erfasst. Ob das Absicht ist, ist aus dem Repository nicht ersichtlich. Entscheidung: Auftraggeber.

### 4.3 Wortliste-Einträge und ihre Spur im Quelltext (gemessen)

Suche jedes Wortlisten-Eintrags als Text in allen Dateien `src/js/*.js` (ohne Befehls- und Band-Bezug). Treffer = Wortlaut steht im Code (auch in Kommentaren möglich, daher nur Befund, kein Urteil).

| Abschnitt der Wortliste | Eintrag | Treffer im Quelltext |
|---|---|---|
| K-07a/b Umfluss | Textumbruch | 13e-umfluss.js:331, 14c-band-daten.js:192, 14e-band-kontext.js:19 |
| K-07a/b Umfluss | Quadrat | 13e-umfluss.js:19, 14e-band-kontext.js:19, 45-export-word.js:1188 |
| K-07a/b Umfluss | Oben und unten | 13e-umfluss.js:19, 13i-anker.js:5, 45-export-word.js:1188 |
| K-07a/b Umfluss | Kein Umfluss | 13e-umfluss.js:322 |
| K-07a/b Umfluss | Mit Text in Zeile | 13e-umfluss.js:341, 13i-anker.js:4, 14c-band-daten.js:512 |
| K-07a/b Umfluss | Text umfliessen ignorieren | 13e-umfluss.js:327 |
| K-08 Ebenen | Ebene hinzufügen | 12c-nummerierung.js:375, 13f-ebenen.js:4, 17d-bereich-auswahl.js:378 |
| K-08 Ebenen | Ebene sperren | 13f-ebenen.js:114, 17d-bereich-auswahl.js:279 |
| K-08 Ebenen | Ebene umbenennen | 13f-ebenen.js:106 |
| K-08 Ebenen | Ebene löschen | 13f-ebenen.js:123, 17d-bereich-auswahl.js:290 |
| K-08 Ebenen | Ebene nach vorn | 13-objekte.js:522, 13f-ebenen.js:119, 14c-band-daten.js:216 |
| K-08 Ebenen | Ebene nach hinten | 13-objekte.js:522, 13f-ebenen.js:119, 14c-band-daten.js:223 |
| K-08 Ebenen | Ebene ein- oder ausblenden | 13f-ebenen.js:238 |
| K-08 Ebenen | Ebene sperren oder entsperren | 13f-ebenen.js:242 |
| K-08 Ebenen | Auswahl auf diese Ebene legen | 13f-ebenen.js:250 |
| K-09 Musterseiten | Musteransicht | 06b-story.js:48, 11-seiten.js:8, 11b-bogen.js:3 |
| K-09 Musterseiten | Neues Muster | 67b-muster.js:113, 67b-musteransicht.js:155 |
| K-09 Musterseiten | Beruht auf | 67b-musteransicht.js:166 |
| K-09 Musterseiten | Folienmaster | 06-modell.js:12, 14-band.js:218, 14c-band-daten.js:748 |
| K-09 Musterseiten | Muster anwenden | 67b-musteransicht.js:127 |
| K-09 Musterseiten | Hintergrund des Musters | 67b-musteransicht.js:132 |
| K-09 Musterseiten | Musterobjekt überschreiben | 67b-muster.js:224 |
| K-09 Musterseiten | Vom Muster lösen | 67b-muster.js:228 |
| K-09 Musterseiten | Auf Muster zurücksetzen | 67b-muster.js:229 |
| K-05b–d Formatvorlagen | Der Absatz folgt schon seiner Formatvorlage | 12-text.js:238 |
| K-05b–d Formatvorlagen | Formatvorlage «X» neu definieren | **kein Treffer** |
| X-06e Rückweg | Als Datei für ältere Fassung | 34-fassungen.js:41 |
| X-06e Rückweg | Sicherung vor der Umstellung als Datei speichern | 34-fassungen.js:69 |
| X-06e Rückweg | Projektdatei für ältere Fassung speichern (Modell 2) | 34-fassungen.js:60 |
| X-06e Rückweg | … (vor Umstellung) | 34-fassungen.js:66 |
| X-06e Rückweg | … (Modell 2) | 34-fassungen.js:51 |
| K-12a Text verkleinern, K-12b Form an Text | Textanpassung | 12b-autofit.js:202, 14e-band-kontext.js:123, 46-import-pptx.js:67 |
| K-12a Text verkleinern, K-12b Form an Text | Text bei Überlauf verkleinern | 12b-autofit.js:199, 14e-band-kontext.js:123 |
| K-12a Text verkleinern, K-12b Form an Text | Form an Text anpassen | 12b-autofit.js:199, 14e-band-kontext.js:123 |
| K-12a Text verkleinern, K-12b Form an Text | Nicht automatisch anpassen | 12b-autofit.js:199 |
| K-09-Rest Seitenzahlen | Muster 1 von 1 | **kein Treffer** |
| K-09-Rest Seitenzahlen | Musterseite | 06b-story.js:48, 11-seiten.js:8, 13i-anker.js:118 |
| Lernpfad (Spur Lernpfad, «Für David zur Freigabe (Entwürfe)») | Im Lernpfad-Dossier hat jede Seite ihre eigene Gestaltung. Formatvorlagen, Zeilenabstand und Listenebenen des Werkzeugs gelten dort nicht. | 12-text.js:13 |
| Lernpfad (Spur Lernpfad, «Für David zur Freigabe (Entwürfe)») | Wissen | 48-import-html.js:526, 48-lp-import.js:749, 59-lp-einfuegen.js:9 |
| Lernpfad (Spur Lernpfad, «Für David zur Freigabe (Entwürfe)») | (leer) Überzeile von «Nachschlagen» | nur mit Platzhalter (Zahl) |
| Sichtbar neu, ohne ENTWURF-Vermerk (Hinweis Mitarbeiter 1) | Vor Umstellung auf Modell N | nur mit Platzhalter (Zahl) |
| Sichtbar neu, ohne ENTWURF-Vermerk (Hinweis Mitarbeiter 1) | Die Musteransicht ist offen. Schliesse sie zuerst … | 68b-vorlagenpakete.js:313 |
| Sichtbar neu, ohne ENTWURF-Vermerk (Hinweis Mitarbeiter 1) | Umstellung der Dokumente prüfen | 06d-migrationen.js:151 |
| Sichtbar neu, ohne ENTWURF-Vermerk (Hinweis Mitarbeiter 1) | Text lässt sich nicht spiegeln, er wäre nicht mehr lesbar. | 13-objekte.js:229 |

Einträge ohne Treffer sind im Code nicht als Wortlaut vorhanden; sie können Entwürfe sein, die erst umgesetzt werden, oder Texte, die im Wortlaut abweichen (siehe 4.1). Das Repository gibt dazu keine Entscheidung her.

## 5. Methode und Grenzen

- Befehlstitel: alle LW.befehl-Aufrufe in src/js/*.js per Regex: 309 mit Textliteral, dazu 9 Schleifenzeilen mit 43 Einträgen (Listen im Quelltext gelesen, Titel aus Liste oder Präfix). Dazu 22 Einträge aus Helferaufrufen (zeichenBefehl, listenBefehl, ebene, schalteTag, zeileBefehl, sortierBefehl, spalteEinfuegenBefehl und die Liste vorlage.* in 12-text.js:353). ausrichten.spiegeln-h/-v (Titel als Argument) von Hand korrigiert. Ergebnis: 372 Einträge (gemessen).
- Titel auf anderer Zeile als `LW.befehl` (mehrzeilige Aufrufe): geprüft, Ausnahme `ausrichten.spiegeln-h/-v` (Titel als Argument, von Hand korrigiert, siehe Datei `befehle-titel.json`).
- Menüband: Node-Lauf der Dateien `14-band.js`, `14c-band-daten.js`, `14e-band-kontext.js` mit Stub-DOM (gemessen). Dadurch ist die Struktur (Reiter, Gruppen, Knöpfe, Beschriftung mit Vererbung aus der alten Band-Datei) real. Datei:Zeile wurde über die Befehls-id bzw. Funktions-ID im Quelltext gesucht (erste Fundstelle).
- Nicht geprüft: Browser-Darstellung, Breite der Knöpfe, Tooltips zur Laufzeit, ausgeblendete Kontextreiter und die Bedingung `wenn`. Kein Browser nötig laut Auftrag.
- Kein Befehl prüfte den Inhalt der Dialoge. Die Dialog-Einschätzung in 3.6 beruht auf dem Lesen des Quelltextes (Beispiel «Tabelle einfügen»), nicht auf Tests.
- Änderungen am Repository: keine. Nur Dateien unter dem Scratchpad angelegt.

