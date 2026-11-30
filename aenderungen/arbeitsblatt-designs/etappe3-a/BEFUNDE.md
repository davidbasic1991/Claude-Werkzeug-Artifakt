# Etappe 3, Teil Opus A: 03-80er, 04-90er, 05-3d (30.11.2026)

Bilder in diesem Ordner:
- `vergleich-80er.png`, `vergleich-90er.png`, `vergleich-3d.png`: je sieben Ansichten nebeneinander
  - Vorbild
  - Editor Seite 1
  - PDF Seite 1
  - PDF schwarz-weiss
  - Word-Datei (dargestellt mit LibreOffice; Word selbst nicht geprüft)
  - Word-Import Seite 1
  - PDF Folgeseite
- `*-folgeseite.png`: Editor, Seite 2
- `dialog-neues-dokument.png`: Kartenreihe mit allen zehn Designs

Das Dokument ist jeweils das Musterblatt des Designs plus 14 Absätze Folgetext, also 2 Seiten. Alles ist **gemessen** (Playwright, Port 8907, Stand cd26e8b), ausser wo «vermutet» steht.

## Je Design: was gleich bleibt, was abweicht

**03-80er (Synthwave)**
- Gleich in Editor und PDF:
  - Titel und Überschriften kursiv; der Titel gesperrt
  - Farben Violett, Pink und Petrol
  - Infokasten mit Pink-Kante links
  - Nummer als abgerundetes Quadrat mit Petrol-Rand
  - Sonne oben rechts, nur auf Seite 1
  - Verlaufslinie oben links und Gitterband unten, auf jeder Seite
- Abweichungen:
  - Sonne und Gitter haben Abstand zum Blattrand: 5 mm (E12 b), im Vorbild bündig mit dem Rand.
  - Kein Rahmen um die ganze Selbsteinschätzung. Die Tabelle hat waagrechte Linien.
  - Die Zeitangabe steht aufrecht und ungesperrt, wie im Vorbild.
- Word: Nummer nur als Fläche, ohne Form.

**04-90er (Memphis)**
- Gleich in Editor und PDF:
  - Zickzack-Bänder oben (Violett) und unten (Pink) auf jeder Seite
  - Punkte rechts oben, nur auf Seite 1
  - Dreiecke Türkis links und Gelb rechts auf jeder Seite
  - Infokasten eckig mit dunklem Rand und hartem Pink-Schatten
  - Nummer als gelbes Quadrat mit Türkis-Schatten
- Abweichungen:
  - Der Infokasten hat keine dicke violette Kante links, nur den Rand rundum.
  - Kein Rahmen und kein Schatten um die Selbsteinschätzung.
  - Bänder und Dreiecke liegen 5 mm vom Rand.
- Word: Ohne Schatten (Vertrag), Nummer nur als Fläche.

**05-3d**
- Gleich in Editor und PDF:
  - Titel und Überschriften in Nunito fett (Ersatz für Arial Rounded MT Bold, Wahl Opus B)
  - Infokasten gerundet mit fester Unterkante
  - Nummer als Goldkreis mit Unterkante
  - Blaukugel oben links auf jeder Seite
  - zwei Goldkugeln rechts, nur Seite 1
- Abweichungen:
  - Aufträge sind keine Karten mit Rahmen.
  - Name und Datum sind keine Kästen.
  - Die Zeitangabe ist keine Pille.
  - Kein Textschatten am Titel.
  - Die Nummer ist flach, ohne Goldverlauf.
- Word: Ohne Schatten und Rundung, Nummer nur als Fläche.

## Für alle drei
- **Schwarz-weiss:** Im PDF-Graubild sind alle Texte lesbar. Schmuck und Flächen werden zu Grautönen, nichts verdeckt Text.
- **Kontrast:** Jede Textfarbe erreicht mindestens 4.5:1, auf Weiss und auf der Fläche des Infokastens. Ebenso die Nummer auf ihrer Fläche und der Tabellenkopf. Geprüft im Test `material-bau/werkzeug/test-blattdesign-daten-2.js`.
- **Schmuck:** mindestens 5 mm vom Blattrand, auf A4 hoch, A4 quer und A5, Seite 1 und Folgeseiten (gleicher Test). Zahl der Schmuckobjekte im Editor:

  | Design | Seite 1 | Seite 2 |
  |---|---|---|
  | 80er | 3 | 2 |
  | 90er | 5 | 4 |
  | 3D | 3 | 1 |

- **Word-Import:** Das Design wird erkannt (Kennung) und neu angewendet, der Schmuck neu gesetzt: 80er 3, 90er 5, 3D 3.
  - Bis ac67cc5 wurden dabei der Infokasten zur Tabelle und die Schreiblinien zu leeren Absätzen, und die Selbsteinschätzung verlor ihr Tabellenformat. Das galt für alle Designs.
  - Opus B hat den Import erweitert (ac67cc5, Entscheid David).
  - Nachgemessen von Opus A für Vektor, 80er, 90er und 3D: Vor und nach dem Import gleich viele Bausteine (absatz 10, kasten:info 1, feld:linie 9, tabelle 1). Die Bilder «Word-Import» zeigen den neuen Stand.
- **PDF-Hinweis** bei allen Designs: «☐ hat die Schrift Inter nicht, steht als kleines Bild». So war es schon vorher (vermutet, nicht mit dem alten Stand verglichen).

## Selbst entschieden (bitte prüfen)
- Die Namen in der Auswahl lauten «80er», «90er» und «3D», wie die Ordner der Vorbilder.
- Schmuck ist als SVG-Bild gebaut, wo eine Form es nicht kann (E11 b): Sonne, Gitter, Verlaufslinie, Zickzack, Punkte, Dreiecke (statt gedrehter Formen), Kugeln.
- Die Ränder unten für das 80er-Gitter sind 20 mm, sonst wie in Etappe 2.
- Die Kartenreihe im Dialog «Neues Dokument» scrollt waagrecht, damit der Dialog mit zehn Designs gleich hoch bleibt (544 px bei einem 900 px hohen Fenster).
