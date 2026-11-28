# Vertrag für das freie Gestalten (Runde 6, 28.11.2026)

Gilt für alle Subagenten der Runde 6. Festgelegt von der Leitung. Wer davon abweichen muss, ändert NICHT selbst, sondern meldet es im Bericht.

## Neue Eigenschaften eines Rahmens (alle freiwillig; fehlen sie, gilt das bisherige Verhalten)

```
rahmen.stil = {
  fuellung:  '#RRGGBB' | null,                 // Hintergrund des Rahmens (Text-, Bild-, Feldrahmen)
  kontur:    { farbe: '#RRGGBB', breite: <pt>, art: 'voll'|'gestrichelt'|'gepunktet' } | null,
  radius:    <mm> | [oL, oR, uR, uL] (mm),     // Eckenradius
  deckkraft: 0..1,                             // ganzer Rahmen
  innen:     [o, r, u, l] (mm),                // Innenabstand Textrahmen
  vertikal:  'oben'|'mitte'|'unten'            // Textausrichtung senkrecht im Textrahmen
}
rahmen.gesperrt = true              // nicht wählbar zum Verschieben/Grösse ändern/Löschen; Text bleibt bearbeitbar
rahmen.gruppe   = 'g…'              // gleiche Id = eine Gruppe; Klick wählt alle Mitglieder
rahmen.name     = 'Kopf links'      // Anzeigename (Ebenenliste), freiwillig
rahmen.einpassen = 'strecken'|'einpassen'|'fuellen'   // nur typ 'bild'; Standard 'strecken' (heute)
rahmen.bildlage  = { x: 0..1, y: 0..1 }               // Ausschnitt bei 'fuellen' (Mitte = 0.5/0.5)
```

- Farben immer `#RRGGBB` (wie Formen). Masse in mm, Linienbreite in pt (wie Formen).
- Änderungen nur über `LW.aendern(titel, fn, { seiten: [seitenId] })` (Rückgängig, Speichern).
- Zeichnen: `zeichneRahmen` in 10-editor.js setzt die Werte als CSS am Rahmen-Element (background, border, border-radius, opacity, padding, Flex für vertikal; Bild: object-fit/object-position).
- PDF: 40-export-pdf.js gibt Füllung, Kontur, Radius, Deckkraft aus (Runde 6, PDF-Subagent).

## Lernpfad «frei» (Übernahme)

- Ergebnis ist ein gewöhnliches Dokument `art: 'dokument'`, Format A4, je Dossierseite eine Seite, OHNE Hauptrahmen-Zwang: alle Inhalte als freie Rahmen (`rolle: 'frei'`) mit den Eigenschaften oben.
- Text: Textrahmen mit Absatz-Blöcken; Formatvorlagen aus den Klassen des Dossiers (`doc.vorlagen`, Ids `lp-…`).
- Bilder: `LW.medien` + Bildrahmen. Inline-SVG-Symbole: als Bild (SVG-Medium) oder Form; Farben bleiben.
- Flächen, Linien, Daumenregister: Rahmen typ `form` (Rechteck/Linie) oder Textrahmen mit `stil.fuellung`.
- Felder: Block `typ:'feld'` (09-feld.js) in einem kleinen Textrahmen an der Stelle des Feldes; Checkbox = `art:'ankreuz'`; Textarea = `art:'mehrzeilig'`; Radio = NEU `art:'auswahl'` mit `gruppe:'<name>'` und `wert:'<value>'` (wird vom PDF-Subagenten in 09-feld.js eingeführt; Übernahme darf es schon so schreiben). Feld-Rahmen bekommen `stil` für Rand/Füllung wie im Original.
- Wiederkehrendes (Register, Fussleiste, Kopf) bekommt `name` und eine gemeinsame `gruppe` je Seite.

## Datei-Besitz in Runde 6 (nie zwei Subagenten an derselben Datei)

| Subagent | Dateien |
|---|---|
| Vaults | 31-vault-suche.js, 17-panel.js, neu 31-vaults.css |
| Objekt-Grundfunktionen | 13-objekte.js, 13b-fuehrungslinien.js, 63-ausrichten.js, neu 13d-objekte-plus.css |
| Rahmen-Gestaltung | 10-editor.js (nur zeichneRahmen und was dazu gehört), neu 13c-rahmenstil.js, neu 13c-rahmenstil.css, 60-kern.css (nur Rahmen-Regeln) |
| Übernahme frei | neu 49-lp-frei.js, 48-import-html.js (nur die Wahl «frei» im Übernahme-Dialog) |
| PDF | 40-export-pdf.js, 09-feld.js (falls nötig) |
| Querrollen | CSS ausser den oben vergebenen |

src/REIHENFOLGE.json NICHT ändern (ausser Vaults, schon vergeben): neue Dateien im Bericht nennen mit gewünschter Stelle (nach welcher Datei); die Leitung trägt sie ein.
