# Vorschau bereit (HALT V)

Stand 29.11.2026, Zweig `ma-vorschau` (db1b8a2), Artifact Version 11. Er enthält `ma-analyse-a` (Opus A, Mitarbeiter 2) und `ma-analyse-b` (Opus B, Mitarbeiter 1). `main` und das Artifact sind unverändert.

## So siehst du die Vorschau
**Am einfachsten (Wunsch David, 28.11.):** Opus A hat die Vorschau als neues, privates Artifact «Lernwerkzeug» hochgeladen: https://claude.ai/artifact/A7pyEbDi21TzcYSu1Lfayh
- Unten links steht eine kleine Leiste «Vorschau» mit «Beispiele laden» (lädt die vier Beispiel-Dokumente) und «Änderungsliste» (Liste zum Ankreuzen).
- Der Stand entspricht `ma-vorschau` db1b8a2 (Bau mit BLOECKE 364). Darin: Stimmung Warmgrau (B15) mit einem einzigen Braunton #8C5832 für alle Knöpfe und die Auswahl, Hover #7A4A29, Fokusring kupfern; Logo, Favicon und App-Symbol im selben Braun (#8C5832 → #2A1810, B16).
- **Für die Leitung:** Das Artifact ist privat. Sehen kann es nur, wem David es über «Teilen» freigibt. Ohne Freigabe: Zweig `ma-vorschau` holen und wie unten «Alternativ auf dem Mac» starten. In der Upload-Kopie wurden vier Bibliotheken (fontkit, pdf-lib, pptxtojson, pdfjs-worker) und zwei Material-Dateien gleichwertig umgeschrieben: Steuerzeichen ESC und U+FFFD als `\x1b` bzw. `\ufffd`, weil der Upload rohe Zeichen ablehnt.
- Die Fähigkeit «downloads» ist angemeldet (Exporte), die Konto-Datenbank bewusst nicht (die Vorschau speichert im Browser).
- Das echte Artifact «Lernwerkzeug (Überarbeitung)» und das alte Artifact sind unverändert.

**Alternativ auf dem Mac:**
Die Vorschau lief zum Prüfen in der Cloud-Umgebung von Opus A (Port 8890). Von deinem Mac aus ist sie dort nicht erreichbar. Auf deinem Mac im Projektordner geht es so:
1. `git fetch` und `git checkout ma-vorschau`
2. `sh werkzeuge/testserver.sh 8890` (baut, legt die Testkopie an und startet den Server)
3. In einem zweiten Fenster einmal: `cp aenderungen/analyse-gemeinsam/lw-dump.json aenderungen/analyse-gemeinsam/aenderungsliste.html werkzeuge/site/` und `cp -R aenderungen/analyse-gemeinsam/bilder werkzeuge/site/`

Dann in dieser Reihenfolge öffnen:
1. **Einspielen:** http://127.0.0.1:8890/einspielen.html (zeigt «fertig 20»; lädt die vier Beispiel-Dokumente)
2. **Vorschau:** http://127.0.0.1:8890/neu/index.html
3. **Liste:** http://127.0.0.1:8890/aenderungsliste.html (Ja / Streichen / Ändern, unten «Auswahl kopieren»)

## Zahlen
- 34 Punkte: 18 von A, 16 von B.
- Je Art: 10 neu, 12 geändert, 3 behoben, 3 «Stufe 1 von N», 4 nicht gebaut.
- Beispiel-Dokumente:
  - «Vorschau Dokument» (3 Seiten)
  - «Vorschau Langes Dossier» (160 Seiten)
  - «Vorschau Präsentation» (4 Folien)
  - «Vorschau Lernpfad» (10 Seiten)

## Nicht gebaut (Entscheid David)
| Nr | Was |
|---|---|
| B1 | Lösungsseite im Lernpfad nicht «Nur Lehrperson» (Entscheid 3). Dazu kommt neu B14: Die Lösungsvorlage heisst «für Lernende und Lehrperson». |
| B6 | Glas bleibt (Entscheid 5) |
| A14 | Barrierefreies PDF: später (Entscheid 8) |
| A15 | IDML: vorerst nicht (Entscheid 9) |

Ebenfalls nach Entscheid: kein Hell-Modus (später), keine Mischdokumente, keine weitere Recherche in Foren, Lernpfad-Design unverändert.

## Teilweise (Stufe 1)
- **A12:** Word-Rückweg nur für Bilder mit Lage relativ zur Seite.
- **B11:** «Neues Dokument» mit Lernpfad. Die Einzelheiten stehen im Eintrag.
- **B13:** Hoch/Quer im Bereich rechts. Offen ist Stufe 2: `seite.quer` mit Abschnittsnummer in 69-seitenvorlagen.js.

## Geprüft (gemessen)
- Jeder A-Punkt im Browser mit echten Klicks und Tasten, vorher (main) gegen nachher. Die Konsole war jedes Mal leer, die Bilder und Skripte stehen in `aenderungen/analyse-a/`.
- B-Punkte: von Opus B geprüft (siehe `aenderungen/analyse-b/AENDERUNGEN-B.md`). Auf `ma-vorschau` hat Opus A die Browser-Tests von B laufen lassen. Alle 8 sind grün: test-b2, test-b4, test-b4b, test-b5, test-b12, test-b13, test-a8-band, test-a18-anzeige.
- Auf `ma-vorschau`:
  - `sh pruefen.sh`: BLOECKE 364, Grundwert 364 (von 370 gesenkt).
  - `sh werkzeuge/q01/alle-tests.sh`: GRÜN, 58 Reihen.
- Streichprobe A:
  - Jeder A-Punkt allein zurückgenommen, danach Bau und alle Tests grün.
  - Ausnahmen: A4 hängt mit A18 zusammen, A13 mit A17.
  - Die Liste zeigt das beim «Streichen» an.
- Über Port 8890:
  - Einspielen «fertig 20»; alle vier Beispiele öffnen sich mit richtiger Seitenzahl.
  - Liste: 34 Einträge, keines der Bilder kaputt (gemessen im Artifact-Abbild, Version 11).
  - «Streichen» bei A4 zeigt «A18»; «Auswahl kopieren» ergibt `Auswahl David: Ja A1 · Streichen A4 · Ändern B5: «Knopf grösser»`.
  - Die Auswahl bleibt beim Neuladen.

## Ungeprüft oder offen
- **Beispiel «Vorschau Lernpfad»:** Es entstand nicht aus «LS 1.05 Lernpfad-Dossier.html», weil die Datei in der Cloud nicht vorlag. Es ist ein Ersatz aus den eingebauten Seitenvorlagen mit eigenem Text. Ohne das Design-CSS des Dossiers sehen die Lernpfad-Seiten schlicht aus.
- **Konto- und Datei-Ablage (Mac-App):** A7 und A8 sind nur mit der Browser-Ablage gemessen.
- **Echtes Word, PowerPoint und Safari:** nicht geprüft.
- **A5:** Ob beim Messen geteilte Absätze vorkamen, konnte das Skript nicht auslesen. Das Ergebnis war gleich wie bei voller Messung.
- **Befund (gemessen):** Nach dem Übernehmen von 160 Seiten braucht der Textfluss 9,4 s, bis alles gemessen ist. Die Suche zeigt so lange «Seite wird berechnet».
- **Bitte an die Leitung:**
  - eine Funktion in 10c-ferne-seiten.js, die eine Seite sofort zeichnet (A6 nutzt einen Notbehelf);
  - STAND.md Zeile 500 berichtigen (Radio-Felder kommen ins PDF);
  - Grundwert bei der Übernahme 364.
- **Werkzeug:** `werkzeuge/testserver.sh` braucht `rsync`. In der Cloud fehlt es, auf dem Mac ist es da.
- In STAND.md stehen jetzt beide Einträge «Analyse A bereit» und «Analyse B bereit». Die Leitung trägt die Vorschau ein.

Opus A und Opus B warten jetzt auf «Auswahl David: …».
