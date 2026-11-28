# Goldene Dokumente und Prüfwerkzeuge für den Erhalt bestehender Dokumente

Gehört zu `aenderungen/hybrid-bauplan/e-austausch.md` (X-06a, X-06b: Invarianten I1 bis I10) und NK-04 in `d-kern.md`.
Zweck: Vor jedem Umbau des Modells (K-Schritte, Migration) bestehende Dokumente festhalten und nachher beweisen, dass nichts verloren ging.
Nur Dateien unter `werkzeuge/gold/`; am Werkzeug (`src/`) ändert nichts etwas.

## Voraussetzung
- Gebaut: `sh pruefen.sh` (erzeugt `neu/index.html`).
- Testserver auf einem freien Port, z. B. `python3 -I -m http.server 8795 --bind 127.0.0.1 --directory <Arbeitsbaum>`; Seite `http://127.0.0.1:8795/neu/index.html`. Alle Skripte nehmen `--url=...`, Vorgabe ist Port 8795.
- Playwright ist vorinstalliert (`require('playwright')`). Nur ein Playwright-Lauf gleichzeitig; jeden Lauf mit `flock <Sperrdatei> node ...` starten. Jeder Lauf unten braucht höchstens etwa 1 Minute.

## Die goldenen Dokumente (`dokumente/`)
| Datei | Inhalt |
|---|---|
| `gold-60-seiten` | 60 Seiten Satzspiegel: Titel, Inhaltsverzeichnis (nur Ebene 1), Kapitel- und Abschnittsüberschriften, Absätze, 8 Tabellen, 1 Bild (Seite 12), 6 Fussnoten, Kopf- und Fusszeile; **Seiten 5, 40, 58 «zu voll»** (Bildblock höher als der Satzspiegel; gemessen: auf Seite 5 der Streifen «+82 mm») |
| `gold-alles` | alle 16 Seitenvorlagen hintereinander (Seiten 1 bis 16), Seite 17 mit je einem Block jedes Typs (absatz, tabelle, bild, feld in drei Arten, verzeichnis, kasten), Seite 18 mit freiem Textrahmen, freiem Bild, Form, 2 Fussnoten, 2 Kommentaren (der erste erledigt und mit Antwort, der zweite mit 2 Antworten) und einem Objektkommentar; Schutz «felder», Serie (Spalten Name, Klasse), Kopf- und Fusszeile |
| `gold-praesentation` | alle 7 Layouts aus `LW.LAYOUTS` (davon «text» eigentlich ein Dokumentlayout), eine Folie mit Gruppe (zwei Formen) und freiem Bild, 5 Animationen (Eingang, Betonung, Ausgang, mit Absatzziel), 7 Übergänge (alle Arten), Master (Hintergrund, 2 Elemente, eine Folie ohne Master), Foliennummer, Notizen, 1 Objektkommentar |
| `gold-lernpfad-probe` | **Ersatz, nicht das echte LS-1.05-Dossier.** Selbst angelegt über `LW.lernpfad.ausStudio` (2 Zonen) und je eine Seite jeder der 16 Vorlagen über `LW.lpEinfuegen.neueSeite` |
| `probe-folien.PLATZHALTER.md` | Platz für Davids «Probe Folien» (fehlt, nicht erfunden) |

Zu jeder Datei gehören `<name>.kennzahlen.json` (siehe unten) und `<name>.befund.json` (was beim Erzeugen im Browser gemessen wurde, z. B. welche Seiten «zu voll» sind, welche Lernpfad-Seiten der Zeichner als `.lp-defekt` zeichnet). `SHA256SUMS` hält den sha256 jeder Dokumentdatei fest: `cd werkzeuge/gold && sha256sum -c SHA256SUMS`.

Die Dateien entstehen reproduzierbar: Ids, Zeit und Zufallszahlen sind im Erzeuger fest, zwei Läufe ergeben dieselben Bytes (gemessen: sha256 über alle vier Dateien in zwei Läufen gleich). Eine **neue** Fassung der Dokumente ist nur gewollt, wenn sich das Werkzeug absichtlich so ändert, dass es andere Dateien schreibt; dann SHA256SUMS bewusst neu schreiben und im Commit sagen, warum.

## Skripte
**`erzeuge.js`** legt die Dokumente im Werkzeug an und schreibt sie über den Befehl `projekt.speichern` (34-fassungen.js), nicht über eine Nachbildung des Formats.
`flock <Sperre> node werkzeuge/gold/erzeuge.js [--nur=60|alles|praesentation|lernpfad] [--url=...]`
Benutzt `LW.neu`, `LW.neueSeite`, `LW.neuerRahmen`, `LW.neuerBildrahmen`, `LW.seitenvorlagen.baue`, `LW.kommentare.neu/antworte/erledige` (mit echter Textauswahl), `LW.schutz.setzen`, `LW.animationen.hinzufuegen`, `LW.lernpfad.ausStudio`, `LW.lpEinfuegen.neueSeite`. Fussnoten, Serie, Kopf-/Fusszeile, Gruppe, Übergang, Master, Foliennummer und Objektkommentar werden im Modell gesetzt (so, wie die zugehörigen Dialoge es tun; es gibt dafür keine Funktion ohne Dialog). Nach einem Lauf `node werkzeuge/gold/kennzahlen.js` ausführen.

**`kennzahlen.js`** Kennzahlen eines Dokuments, eine Funktion für beide Wege: Node `node werkzeuge/gold/kennzahlen.js [datei ...]` (ohne Argument alle in `dokumente/`, schreibt auch `SHA256SUMS`), Browser `GoldKennzahlen.kennzahlen(LW.zustand.doc)`.
Inhalt: Seiten, Rahmen (je Typ), Blöcke je Typ, Textlänge je Absatz, Tabellen, Listen aller Seiten-, Rahmen- und Block-Ids, Medien-Ids, Kommentare mit Anker, Ziffernfolge der Fussnoten, Animationsziele (mit Prüfung, ob Rahmen und Absatz da sind), Gruppen, Übergänge, Master, Felder, bei Lernpfad der sha256 von `zuStudio` (kanonisch sortiert). Läuft in Node ohne Browser; der Hash für Lernpfad nutzt dort eine Kopie von `zuStudio`, und der Selbsttest im Browser prüft, dass beide denselben Hash geben (gemessen: gleich).

**`invarianten.js`** `pruefe(vorher, nachher, opt)` gibt je Regel `{ regel, ok, erste_abweichung }` zurück (`ok: null` = nicht prüfbar, mit Grund).
`node werkzeuge/gold/invarianten.js selbsttest` (Node: jedes Dokument gegen sich selbst, absichtlich veränderte Fassungen, falsche Migrationen für I9 und I10)
`flock <Sperre> node werkzeuge/gold/invarianten.js selbsttest --browser` (öffnet jedes Dokument im Werkzeug, misst die Zeichnung für I6, vergleicht zweimal geöffnet, Datei gegen geöffnet, verschoben, verlängert; prüft ausserdem Kennzahlen Browser = Node)
`node werkzeuge/gold/invarianten.js vergleiche vorher.lernwerk.json nachher.lernwerk.json`
Für den späteren Umbau: Dokument vorher als Datei, nachher im Browser migriert (`LW.zustand.doc` plus `{ doc, render: await GOLDH.messeRender() }`). I1 bis I4 und I7 finden Blöcke auch im Story-Modell (`doc.stories[rahmen.story].bloecke`, beim ersten Rahmen der Kette). I9 und I10 laden in Node `LW.migriere` aus `src/js/06-modell.js` und `06d-migrationen.js`; I3 vergleicht in Node den rohen HTML-Text, im Browser nach `LW.saeubern`.

**`seitenbilder.js`** (NK-04) Bildschirmfoto je Seite und Vergleich zweier Stände.
`flock <Sperre> node werkzeuge/gold/seitenbilder.js aufnahme gold-alles vor [--seiten=1,5,40-42]` -> `bilder/gold-alles/vor/s001.png ...` (Ordner `bilder/` ist in `.gitignore`)
`flock <Sperre> node werkzeuge/gold/seitenbilder.js vergleiche gold-alles vor nach [--schwelle=0]` -> Tabelle «abweichende Pixel je Seite», Unterschiedsbilder in `bilder/gold-alles/vor-gegen-nach/`, Exit-Code 1 bei Abweichung. Der Vergleich läuft im Browser per Canvas, ohne neue Pakete.
Die Seiten werden bei Zoom 100 % in einem eigenen Vollbild-Behälter aufgenommen (keine Leisten im Bild). Ein anderer Stand heisst hier: das Werkzeug vorher und nachher bauen und jeweils eine Aufnahme machen (Port wechseln oder neu bauen). Schrift und Zeichnung hängen von Browser und Rechner ab: Vergleiche nur auf demselben Rechner mit demselben Chromium.
Ein Dokument ausserhalb von `dokumente/` geht auch (`aufnahme /pfad/zu/gold-alles.lernwerk.json stand`); der Ordner heisst nach dem Dateinamen.

## Was fehlt oder nicht geht
- **LS 1.05** (Bearbeitbar, Original 1:1, Frei): das Dossier liegt nicht im Repository. Ersatz ist `gold-lernpfad-probe`; echte Dokumente später als `*.lernwerk.json` in `dokumente/` legen, `kennzahlen.js` und der Selbsttest nehmen sie mit.
- **«Probe Folien»**: fehlt (David liefert evtl.), Platz siehe `dokumente/probe-folien.PLATZHALTER.md`.
- **Word-Testdatei** (LS-1.05-DOCX): nicht Teil dieses Teils.
- **Foliennummer im Alles-Dokument**: gibt es nur in Präsentationen (`doc.foliennummer`); sie steckt in `gold-praesentation`.
- **Sprachaufnahme je Folie** (`seite.aufnahme`): braucht eine Audiodatei, nicht erzeugt.
- **Block `lp`** nur im Lernpfad-Dokument, nicht im Alles-Dokument.
- **I6** misst Textlänge, Höhe und scrollHeight je Rahmen sowie Seitenzahl; eine reine Verschiebung eines Rahmens ändert das nicht (dafür I4 und die Seitenbilder).
- Die Seitenbilder prüfen nur die Sicht im Editor (Bearbeiten), nicht PDF, Druck oder Vorführung.
- Die Lernpfad-Probe enthält Seiten, die der Zeichner heute als `.lp-defekt` zeichnet (Bauplan M-07): siehe `dokumente/gold-lernpfad-probe.befund.json`, Feld `defekt`. Sie sind absichtlich drin.
