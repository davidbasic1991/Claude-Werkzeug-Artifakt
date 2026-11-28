# Runde 6: Objekt-Grundfunktionen (gebaut, ungeprüft im Browser)

Geändert: src/js/13-objekte.js, src/js/63-ausrichten.js (13b-fuehrungslinien.js unverändert: nötig war nichts). Neu: src/css/13d-objekte-plus.css, material-bau/werkzeug/test-objekte.js.
REIHENFOLGE.json: `css/13d-objekte-plus.css` eintragen NACH `css/60-kern.css` (überschreibt dessen Griff-Regeln).

## Änderungen (13-objekte.js)
- Reine Logik `LW.objekte.logik` (Z. 86–215): mitGruppen, einheiten, beruehrt, skaliere, winkel, ausrichte, verteile, setze, klone, ablageKlone, drehe90.
- 1 Gruppieren: `O.gruppieren/gruppeAufheben` (Z. 688ff), Feld `rahmen.gruppe`; `O.waehle` wählt Gruppen immer ganz (Z. 249), Option `{einzeln:true}`. Klick auf Textrahmen-Mitglied wählt die Gruppe (beiMausAb, Z. 411); Doppelklick = einzeln; weiterer Klick in einen einzeln gewählten Textrahmen setzt die Schreibmarke (schreibeAn). Ausrichten/Verteilen/Lage/90° rechnen Gruppen als Ganzes (63-ausrichten.js: anzahl() zählt Einheiten). Duplizieren/Einfügen vergeben neue Gruppen-Ids.
- 2 Sperren: `O.sperren`, `O.alleEntsperren`, `rahmen.gesperrt`; Schloss und gestrichelter Rahmen beim Wählen; verweigert (Hinweis «Gesperrt …») Ziehen, Anfasser, Pfeiltasten, Löschen, Ausrichten, Lage, 90°; Text bleibt bearbeitbar (Klick auf gesperrten, gewählten Textrahmen schreibt).
- 3 Ablage: `O.kopieren(ausschneiden)`, `O.einfuegenAblage(original)` (Z. 721ff), eigene Ablage mit Medien-Ids (anderes Dokument: `LW.ablage.medienVerknuepfen`), Stapelfolge bleibt. Gleiche Seite +5 mm, andere Seite gleiche Stelle, nach Ausschneiden kein Versatz. Text-Kopieren bleibt unberührt: Objekt-Tasten greifen nur bei Fokus auf einem Objekt-Rahmen (capture in 13-objekte.js) oder, global (`beiTasteGlobal`), wenn der Fokus nicht im Text/Eingabefeld ist und der Befehl gerade geht; ein Text-`copy`/`cut` leert die Objekt-Ablage.
- 4 Gummiband: `starteGummi` (Z. 468) auf leerer Seitenfläche, Umschalt fügt hinzu; `O.alleWaehlen` (⌘A nur ausserhalb von Text).
- 5 Mehrfachauswahl: gemeinsamer Rahmen mit 4 Eckgriffen, proportional (`L.skaliere`); Drehgriff `starteDreh` (Z. 504), Umschalt = 15°.
- 6 Rechtsklick (`O.menue`, `beiKontext`), auch auf leerer Seitenfläche (Einfügen, Alles wählen, Alle entsperren). Lage-Dialog: Gruppe als Ganzes.
- Befehle (mit titel, kuerzel): objekt.gruppieren ⌘G, objekt.gruppe-aufheben ⇧⌘G, objekt.sperren ⌘L, objekt.entsperren ⌥⌘L (ohne Auswahl: alle der Seite), objekt.alle-entsperren, objekt.kopieren ⌘C, objekt.ausschneiden ⌘X, objekt.einfuegen ⌘V, objekt.einfuegen-original ⇧⌥⌘V, objekt.alles-waehlen ⌘A.
- Alles über LW.aendern mit `seiten:[…]`. Hauptrahmen bleiben unbeweglich und unwählbar.

## Tests
`node material-bau/werkzeug/test-objekte.js` -> «Alles in Ordnung (83 Prüfungen)»; `node material-bau/werkzeug/export_test.js` -> «Alles in Ordnung (72 Prüfungen bestanden)»; node --check ok (13-objekte.js, 63-ausrichten.js, test-objekte.js). Nicht geprüft: Maus, Anzeige, Tasten im Browser.

## Prüfanweisung Browser
1. Dokument mit 4 freien Objekten (Formen, 1 Textrahmen). Umschalt+Klick auf 3, ⌘G: Toast, gestrichelte Rahmen. Klick auf ein Mitglied wählt alle; ziehen, Entf, ⌘D (Kopie ist eigene Gruppe), ⌘Z wirken auf alle. Doppelklick auf ein Mitglied wählt nur dieses; beim Textrahmen ein weiterer Klick setzt die Schreibmarke. ⇧⌘G löst auf.
2. Objekt wählen, ⌘L: Schloss oben links; Ziehen/Anfasser/Pfeile/Entf geben Hinweis «Gesperrt». Gesperrten Textrahmen anklicken: Text tippen geht. ⌥⌘L entsperrt; ohne Auswahl entsperrt es die ganze Seite.
3. Objekte wählen, ⌘C, Seite wechseln, ⌘V: gleiche Stelle; auf gleicher Seite +5 mm; ⇧⌥⌘V ohne Versatz; ⌘X entfernt. Im Text markieren und ⌘C/⌘V: Text wie bisher.
4. Auf leere Seitenfläche ziehen: Gummiband wählt berührte Objekte (Umschalt: dazu). Klick ins Leere hebt auf. ⌘A (ohne Schreibmarke) wählt alles auf der Seite, nicht den Hauptrahmen.
5. 2+ Objekte gewählt: gestrichelter Gesamtrahmen, Eckgriff skaliert proportional. Ein Objekt: Drehgriff über der Oberkante, Winkelanzeige, Umschalt rastet 15°.
6. Rechtsklick auf Objekt und auf leere Seite: neue Einträge; Befehlssuche (⌘K) findet «gruppieren», «sperren», «Originalposition».
Achtung: Browser-eigene Tasten ⌘L/⌘G können je nach Browser nicht abfangbar sein.

Offen/ausserhalb: Animations-Ids beim Einfügen nicht nachgeführt (LW.animationenNachfuehren); verschachtelte Gruppen gibt es nicht (Gruppieren verbindet zu einer flachen Gruppe); Ebenenliste/Sichtbarkeit (17-panel.js) zeigt Schloss/Gruppe noch nicht; Drehen einer Gruppe mit dem Drehgriff nicht gebaut.
