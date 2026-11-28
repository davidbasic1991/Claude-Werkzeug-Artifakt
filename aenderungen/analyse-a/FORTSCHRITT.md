# Fortschritt Opus A (Vorschau-Fassung, Zweig `ma-analyse-a`, Zusammenführung `ma-vorschau`)

Opus A = Mitarbeiter 2 (Sitzung …m47TRA6d2czyzomk), nach Davids Regel «wer analyse-a/BERICHT.md geschrieben hat». Auftrag: `aenderungen/PROMPT-VORSCHAU.md`. Liste: `aenderungen/analyse-gemeinsam/VORSCHLAEGE.md`. Start erst nach `FREIGABE-B.md`.

## Belegt A
Siehe `VORSCHLAEGE.md` §2 (Besitzer A).

## Wellen (Dateien innerhalb einer Welle überschneiden sich nicht)
- **Welle 1:** A1 → A3 (00-kern.js, nacheinander, ein Bauer), A4 (40-export-pdf.js), A9 (06-modell.js, 66-folien.js, 07b-abschnitte.js), A7 (04-ablage.js), A11 (90/92), A16 (13e, 16b, 12-text)
- **Welle 2:** A2 (00-kern.js, nach A1/A3), A5 (10d-fluss.js), A8 (04-ablage.js, nach A7), A10 (06-modell.js, nach A9), A12 (44/45), A13 (10-editor.js)
- **Welle 3:** A6 (10d-fluss.js, 06b-story.js, 54b; nach A5), K1-Daten (40/42/45; nach A4, A12), A14 Stufe 1 (40; nach K1), A15 Stufe 1 (neu 45b)

## Plan je Vorschlag
| Nr | Drin | Nicht drin | Hängt ab von | Stand |
|---|---|---|---|---|
| A1 | `schritt(richtung)` holt die Listen nach `syncAusDom`; Test test-verlauf-block.js (V1-Teil) | – | – | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A3 | Merkzettel `blockOrt`, Prüfung je Treffer, Lesen über `LW.rahmenBloecke`; Test (V3-Teil); Grundwert 370 → 368 | – | A1 | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A4 | `PDF.verlustBeimEinbetten`, `PDF.verlustSatz`; Broschüre meldet; Doppelseiten nennen auch Felder; test-pdf-verlust.js | Anzeige im Export-Bereich (das ist K1/B5) | – | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A2 | Rückgängig speichert geänderte Blöcke statt ganzer Story; Zusammenfassen beim Tippen verkettet Deltas | Änderung am Seiten-Abbild (bleibt ganz) | A1, A3 | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A5 | Messung nach geteiltem Absatz ab dem Rahmen davor statt ab 0 | – | – | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A6 | `story.verteilung` als Zwischenspeicher; Suche und Statuszeile lesen daraus | Modus «Lernende» misst weiterhin nicht | A5 | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A7 | Teile nach Blöcken; Auto-Fassungen nach Grösse; sichtbare Meldung | Umbau der Konto-Ablage | – | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A8 | `storage`-Ereignis, Meldung `ablage-fremd`, Fassung des anderen Stands vor «Meinen Stand behalten» | Anzeige (Bitte an B, 16-rahmen.js) | A7 | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A9 | Dokumentformat A3/A2 hoch/quer: `LW.FORMATE`, Sperre in 66-folien.js für Dokumente lockern, Abschnitte | eigene Dokumentart | – | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A10 | Vorgabe «Ohne Vorlage» mit 55–65 Zeichen je Zeile | Vorlagen (Davids Originale) | A9 | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A11 | Befehl «Kontext für Claude»; Antwort als Liste `{blockId, alt, neu}`; Übernehmen/Verwerfen je Punkt | Direktzugriff ohne Bestätigung | – | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A12 | Word: freie Bilder und SVG im Rückweg, kein leerer Absatz vorne | – | – | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A13 | Einfügen: Absätze über 20 000 Zeichen teilen, Meldung | – | – | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A14 | – | – | – | nicht gebaut, Entscheid David 8 |
| A15 | – | – | – | nicht gebaut, Entscheid David 9 |
| A16 | `umfluss.zeigen` öffnet in ⌘K das Menü | doppelte Titel (gehen an B5), STAND.md | – | fertig (im Browser geprüft, Eintrag in AENDERUNGEN-A.md) |
| A17 | Tipp-Schritte «Tippen: ‹erste Wörter›» | Teil in 59-lernpfad.js (B) | A13 | fertig (im Browser geprüft) |
| A18 (K1 Daten) | `LW.exportVerlust(doc, ziel)` | Anzeige (B5) | A4 | fertig (im Browser geprüft) |

## Offen
- Beispiel-Dokument «Vorschau Lernpfad» nach `../LS 1.05 Lernpfad-Dossier.html`: Die Datei liegt nicht in dieser Umgebung (gemessen). Frage an David gestellt, keine Antwort: Ersatz aus den eingebauten Lernpfad-Seitenvorlagen mit eigenem Beispieltext.
- Streichprobe A: läuft (Haiku).
- `ma-vorschau`: ma-analyse-b und ma-analyse-a zusammengeführt (e7c4cbe), alle-tests GRÜN 57 Reihen, Grundwert 364 (2c6d811). Vorschau-Server Port 8890 läuft. Beispiel-Dokumente in Arbeit.
