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
| A1 | `schritt(richtung)` holt die Listen nach `syncAusDom`; Test test-verlauf-block.js (V1-Teil) | – | – | Code fertig (Diff), wartet auf Freigabe |
| A3 | Merkzettel `blockOrt`, Prüfung je Treffer, Lesen über `LW.rahmenBloecke`; Test (V3-Teil); Grundwert 370 → 368 | – | A1 | Code fertig (Diff) |
| A4 | `PDF.verlustBeimEinbetten`, `PDF.verlustSatz`; Broschüre meldet; Doppelseiten nennen auch Felder; test-pdf-verlust.js | Anzeige im Export-Bereich (das ist K1/B5) | – | Code fertig (Diff) |
| A2 | Rückgängig speichert geänderte Blöcke statt ganzer Story; Zusammenfassen beim Tippen verkettet Deltas | Änderung am Seiten-Abbild (bleibt ganz) | A1, A3 | geplant |
| A5 | Messung nach geteiltem Absatz ab dem Rahmen davor statt ab 0 | – | – | geplant |
| A6 | `story.verteilung` als Zwischenspeicher; Suche und Statuszeile lesen daraus | Modus «Lernende» misst weiterhin nicht | A5 | geplant |
| A7 | Teile nach Blöcken; Auto-Fassungen nach Grösse; sichtbare Meldung | Umbau der Konto-Ablage | – | geplant |
| A8 | `storage`-Ereignis, Meldung `ablage-fremd`, Fassung des anderen Stands vor «Meinen Stand behalten» | Anzeige (Bitte an B, 16-rahmen.js) | A7 | geplant |
| A9 | Dokumentformat A3/A2 hoch/quer: `LW.FORMATE`, Sperre in 66-folien.js für Dokumente lockern, Abschnitte | eigene Dokumentart | – | geplant |
| A10 | Vorgabe «Ohne Vorlage» mit 55–65 Zeichen je Zeile | Vorlagen (Davids Originale) | A9 | geplant |
| A11 | Befehl «Kontext für Claude»; Antwort als Liste `{blockId, alt, neu}`; Übernehmen/Verwerfen je Punkt | Direktzugriff ohne Bestätigung | – | geplant |
| A12 | Word: freie Bilder und SVG im Rückweg, kein leerer Absatz vorne | – | – | geplant |
| A13 | Einfügen: Absätze über 20 000 Zeichen teilen, Meldung | – | – | geplant |
| A14 | Stufe 1: Struktur-Tags für Überschriften und Absätze | Tabellen, Listen, Bilder (Stufen 2 ff.) | A4, K1 | geplant |
| A15 | Stufe 1: IDML mit einer Story, einem Spread, Absatzformaten | Bilder, Ketten, Objekte | – | geplant |
| A16 | `umfluss.zeigen` in ⌘K; doppelte Titel zusammenführen; STAND-Zeile 500 als Hinweis an die Leitung | STAND.md selbst | – | geplant |
| K1 (Daten) | `LW.exportVerlust(ziel)` für PDF, Word, PowerPoint aus den Export-Berichten | Anzeige (B5) | A4, A12 | geplant |

## Offen
- Beispiel-Dokument «Vorschau Lernpfad» nach `../LS 1.05 Lernpfad-Dossier.html`: Die Datei liegt nicht in dieser Umgebung (gemessen). Frage an David.
