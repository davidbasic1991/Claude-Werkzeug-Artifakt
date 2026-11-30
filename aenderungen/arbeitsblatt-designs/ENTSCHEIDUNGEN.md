# Davids Entscheidungen zum PLAN.md (Arbeitsblatt-Designs), E1–E22

Entschieden am 30.11.2026, über die Leitung. Gilt für Etappe 2 und 3. Nummern wie in PLAN.md, Abschnitt 11.

| Nr. | Entscheidung | Bedeutung |
|---|---|---|
| E1 | **K** | Werte des Designs werden beim Anwenden ins Dokument kopiert (wie Vorlagenpakete heute). Kein Verweis, ein Dokument ändert sich nie von selbst. |
| E2 | **b** | Von Hand geänderte Formatvorlagen bleiben beim Wechsel; die Meldung nach dem Wechsel nennt sie. |
| E3 | **b** | Vorlagen des alten Designs, die im neuen fehlen: unbenutzte werden entfernt, benutzte bleiben. |
| E4 | **c** | Schalter beim Anwenden/Wechsel «Seitenränder des Designs übernehmen». **Vorgabe: aus** (Ränder bleiben). |
| E5 | **a** | Blatt-Designs nur als eigene Kartenreihe im Dialog «Neues Dokument», nicht zusätzlich in der Liste «Vorlage». |
| E6 | **c** | Beim Anlegen wählbar: leeres Blatt im Design oder Blatt mit dem Musterblatt-Gerüst (Kopf, Titel, Infokasten, Auftrag, Selbsteinschätzung) als bearbeitbare Bausteine. |
| E7 | **b** | Seite 1 mit vollem Schmuck, Folgeseiten schlichter (je Design festgelegt). |
| E8 | **a** | Blatt-Designs nur für Dokumente (A4), nicht für Präsentationen. |
| E9 | **M** | Seitenschmuck als Musterobjekte mit Marke `rahmen.schmuck` (nicht anklickbar, auf jeder Seite, Bearbeiten nur in der Musteransicht). Keine Ebene «Schmuck». |
| E10 | **a** | Eine Form der Auftragsnummer je Design. |
| E11 | **b** | Schmuck, den Formen nicht nachbilden (z. B. Retro-Streifensonne, später Verläufe/Schatten), kommt als Bild. |
| E12 | **b** | Jeder Schmuck mindestens 5 mm vom Blattrand; die Vorbilder werden dafür nach innen verschoben. |
| E13 | **b** | Word-Export schreibt eine Kennung des Designs; der Import erkennt sie, setzt das Design neu und lässt die Schmuckbilder weg. |
| E14 | **a** | Feine Titelmarken in Word als Absatzlinie. |
| E15 | **c** | Für Mac-Schriften ohne Datei eine weitere freie Schrift als Datei aufnehmen, die dem Vorbild nahekommt (Etappe 2: Ersatz für Futura bei 01-bauhaus). Editor, PDF und andere Geräte zeigen dann dieselbe Schrift. |
| E16 | **a** | Bausteine aus bestehenden Blöcken (Absatz, Kasten, Tabelle, Feld), Aussehen aus dem Design. Keine neuen Blocktypen. |
| E17 | **b** | Neue Kastenart `info` nur für den Infokasten; «Merken»-Kästen bleiben unberührt. |
| E18 | **a** | Schmuck hängt an Seitenecken bzw. -kanten und rückt bei anderem Format oder Querformat mit; Bänder werden so breit wie die Seite. |
| E19 | **a** | Blöcke mit eigener Farbe (Varianten-Tabellen, Verzeichnis mit `block.farbe`, Direktformat) behalten ihre Farben beim Wechsel. |
| E20 | **a** | Ein gewöhnliches Vorlagenpaket oder Farbdesign, das man danach wählt, beendet das Blatt-Design: `doc.blattDesign` und Schmuck mit Marke fallen weg (mit Rückfrage, ⌘Z holt alles zurück). |
| E21 | **b** | Schmuck auf allen Seiten ausser bei `seite.ohneMaster`, also auch auf Seiten mit anderem Muster. |
| E22 | **a** | Blatt-Designs nur für Art «Dokument», nicht für Lernpfad-Dossiers. |
| E23 | — | (David, 30.11.2026, nach Etappe 2) Ein **neues** Dokument mit Design bekommt die Ränder des Designs, wie heute (z. B. Vektor 1,6 cm). E4 gilt weiter nur für den Wechsel. |
| E24 | — | (David, 30.11.2026) Im Fenster «Formatvorlagen verwalten» stehen die Vorlagen des Designs **zuerst**, wie in der Galerie im Band. |

## Bereinigungen im Plan
Die beiden Widersprüche (Tabstopps «ungeprüft», «Schmuck auf eigener Ebene» unter «Drin») haben Opus A und B in 9edd09a selbst bereinigt. Mit E9 M wird `13-objekte.js` nicht geändert.
