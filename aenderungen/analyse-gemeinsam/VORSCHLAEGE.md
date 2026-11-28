# Gemeinsame Vorschlagsliste Opus A und Opus B

Geschrieben von Opus A (Mitarbeiter 2, Zweig `ma-analyse-a`), Stand 28.11.2026.
Grundlagen:
- `aenderungen/analyse-a/BERICHT.md` (8f98a2e) und `aenderungen/analyse-b/BERICHT.md` (0323f12)
- `aenderungen/analyse-a/GEGENREDE-A-zu-B.md`
- Gegenrede B zu A: bei Erstellung noch nicht auf GitHub; wird eingearbeitet, sobald sie da ist.

Nach Davids Vorgabe gab es nur eine Runde Gegenrede, ohne Antwortrunde. Freigabe durch Opus B in `aenderungen/analyse-b/FREIGABE-B.md`.

**Nummern:**
- A1–A16 sind die Vorschläge V1–V16 aus dem Bericht A, B1–B12 die Vorschläge V1–V12 aus dem Bericht B.
- In Commits und Änderungsliste gelten nur noch A… und B….
- Es gibt keine Doppel: Wo beide dasselbe meinen, ist es als Kombination (K1, K2) mit beiden Nummern verbunden.

## 1. Geordnete Vorschlagsliste
Reihenfolge nach Wirkung geteilt durch Aufwand. Abkürzungen für den Aufwand: S = klein (bis 2 h), M = mittel (bis 1 Tag), L = gross.

| Rang | Nr | Vorschlag | Herkunft | Wirkung | Aufwand | Dateien | baut | hängt ab von |
|---|---|---|---|---|---|---|---|---|
| 1 | A1 | Wiederholen nach schnellem ⌘Z (Code fertig, `analyse-a/vorschlaege-V1-V3-V4.diff`) | A | hoch | S | 00-kern.js, test-verlauf-block.js neu | A | – |
| 2 | B1 | Lösungsseite im Lernpfad automatisch «Nur Lehrperson», Export-Hinweis, «Alles» → «Lehrperson und Lernende» | B (A einverstanden) | hoch | S | 59-lp-einfuegen.js, 80-pruefregeln-lp.js, 17-panel.js, werkzeuge/lp-vorlagen-pruefen.js | B | – |
| 3 | A4 | Broschüre und Doppelseiten melden verlorene Links, Lesezeichen, Formularfelder (Code fertig) | A | mittel | S | 40-export-pdf.js, test-pdf-verlust.js neu | A | – |
| 4 | A3 | `LW.block` mit Merkzettel (Code fertig) | A | mittel | S | 00-kern.js, test-verlauf-block.js | A | A1 (gleiche Datei, nacheinander) |
| 5 | B3 | Kontrast-Paket in den Werten, Fokusring, Kontrasttest | B | mittel | S | 00-werte.css, 11c-statusleiste.css, 31b-band-office.css, 13f-ebenen.css, werkzeuge/q01/kontrast.js neu | B | – |
| 6 | B2 | Sperrgrund sichtbar (Tooltip ausserhalb des Bands, zweite Zeile im Befehlsfeld, Menü) | B (A: Grundlage gemessen, 0 Befehle ohne Grund) | hoch | M | 14d-band-zeichner.js, 31b-band-office.css, 18-befehlsfeld.js, 02-ui.js | B | B3 (31b) |
| 7 | A2 | Rückgängig mit Block-Deltas (262 MB → Ziel unter 20 MB bei 150 Seiten) | A | hoch bei langen Dokumenten | M | 00-kern.js | A | A1, A3 |
| 8 | A5 | Fluss ohne Vollmessung nach geteiltem Absatz | A | hoch ab 60 Seiten | M | 10d-fluss.js | A | – |
| 9 | A6 | Seitenzuordnung `story.verteilung`; Suche und Statuszeile zeigen die richtige Seite | A | hoch | M | 10d-fluss.js, 06b-story.js, 54b-navigation-suchen.js | A | A5 (gleiche Datei) |
| 10 | B5 + K1 | Ein Wort für eine Sache, Klartext in Prüfregeln, Titel-Warnung erst beim Export; dazu Export-Prüfung mit drei Gruppen (Prüfregeln laufen mit, Barrierefreiheit, «Geht verloren» je Ziel) | B und A | mittel bis hoch | M | B: 14c-band-daten.js, 14e-band-kontext.js, 80-pruefregeln*.js, 38-barrierefrei.js, 17-panel.js (Anzeige); A: 40-export-pdf.js, 42-export-pptx.js, 45-export-word.js (Funktionen «geht verloren») | B (Anzeige), A (Daten) | B1 (80-pruefregeln-lp, 17-panel), A4 |
| 11 | A9 + B12 = K2 | Plakat: Dokumentformat A3/A2 hoch und quer (A9), dazu Vorlagen «Plakat A3» und «Lernkontrolle», ⌘K findet «Plakat» und «A3» (B12) | A und B | hoch für Plakate | M | A: 06-modell.js, 66-folien.js, 07b-abschnitte.js; B: 68b-vorlagenpakete.js | A9 zuerst, dann B12 | B12 hängt von A9 und B11 ab |
| 12 | B4 | F6-Bereichssprung, Band als Werkzeugleiste, Tab verlässt die Objektfläche | B | mittel | M–L | 19c-bereichssprung.js neu, 14d-band-zeichner.js, 13-objekte.js (nur Tab), REIHENFOLGE.json (eine Zeile) | B | B2 (14d) |
| 13 | A7 | Ablage: Teile nach Blöcken, Auto-Fassungen nach Grösse begrenzen, Fehler sichtbar | A | mittel | M | 04-ablage.js | A | – |
| 14 | A8 | Zweites Fenster sofort erkennen, Fassung vor «Meinen Stand behalten» | A | mittel | S–M | 04-ablage.js; Anzeige über Bitte an B (16-rahmen.js) | A | A7 (gleiche Datei) |
| 15 | B6 | Menüs und Befehlsfeld deckend, höchstens eine Glasebene | B | klein bis mittel | S | 05-glas.css | B | – |
| 16 | B7 | Zahlenfeld neben jedem Schieberegler | B | klein | S | 13c-rahmenstil.js, 21b-seitengestalt.js, 95-vorlesen.js, 19b-statusleiste.js | B | – |
| 17 | B8 | Klickziele unter 24 px vergrössern | B | klein | S | 58-werkzeugleiste.css, 13d-ketten.css, 13d-objekte-plus.css, 31b-band-office.css | B | B2, B3 (31b) |
| 18 | B9 | «?» immer am gleichen Ort, auch in der Präsentation | B | klein | S | 11-kopf.css (und CSS der Schau) | B | – |
| 19 | B10 | Leeres Dokument ruhiger | B | klein | S | 32-seitenleiste.css, 11c-statusleiste.css | B | B3 (11c) |
| 20 | B11 | Lernpfad-Dossier in «Neues Dokument», Designliste gruppiert | B | mittel | M | 16-rahmen.js (Dialog «Neues Dokument»), 59-lernpfad.js | B | – |
| 21 | A10 | Lesbare Zeilenlänge (55–65 Zeichen) als Vorgabe für «Ohne Vorlage» | A | mittel | S | 06-modell.js | A | A9 (gleiche Datei) |
| 22 | A11 | «Kontext für Claude» mit prüfbaren Änderungen (Übernehmen/Verwerfen je Absatz) | A | mittel | M | 90-hilfe-adapter.js, 92-hilfe.js | A | – |
| 23 | A12 | Word-Rückweg: freie Bilder und SVG behalten, kein leerer Absatz vorne | A | mittel | M | 44-import-word.js, 45-export-word.js | A | – |
| 24 | A13 | Riesige Absätze beim Einfügen teilen (ab 20 000 Zeichen) | A | klein | S–M | 10-editor.js | A | – |
| 25 | A16 | Kleinigkeiten: STAND-Zeile 500 (Radio) berichtigen, `umfluss.zeigen` in ⌘K, doppelte Titel (H2 Nr. 1, 4) zusammenführen | A | klein | S | 13e-umfluss.js, 16b-schnellzugriff.js, 12-text.js oder 13i-objektformate.js; STAND.md nur durch die Leitung | A | – |
| 26 | A14 | Tagged PDF (Struktur für Vorleseprogramme) | A | hoch für Barrierefreiheit | L | 40-export-pdf.js | A (Stufe 1 von N) | A4 (gleiche Datei) |
| 27 | A15 | IDML-Export als Spike (eine Story, ein Spread, Absatzformate) | A | klein bis mittel | M | neu 45b-export-idml.js, REIHENFOLGE.json (eine Zeile) | A (Stufe 1 von N) | – |

Nicht in der Liste:
- «Dauertippen wird nie gespeichert» (A2-Befund des Subagenten): von A nachgemessen und **nicht bestätigt** (7 Speichervorgänge in 10 s), darum kein Vorschlag (Bericht A §2.4).

## 2. Dateiaufteilung (jede Datei genau ein Besitzer)
| Besitzer | Dateien |
|---|---|
| **A** | src/js/00-kern.js, 04-ablage.js, 06-modell.js, 06b-story.js, 07b-abschnitte.js, 10d-fluss.js, 10-editor.js, 12-text.js (nur A16), 13e-umfluss.js, 16b-schnellzugriff.js, 40-export-pdf.js, 42-export-pptx.js, 44-import-word.js, 45-export-word.js, 54b-navigation-suchen.js, 66-folien.js, 90-hilfe-adapter.js, 92-hilfe.js, neu 45b-export-idml.js; Tests material-bau/werkzeug/test-verlauf-block.js, test-pdf-verlust.js und weitere neue test-*.js von A; werkzeuge/q01/bloecke-grundwert.txt; aenderungen/analyse-a/*, aenderungen/analyse-gemeinsam/* |
| **B** | src/js/02-ui.js, 13-objekte.js, 13c-rahmenstil.js, 14c-band-daten.js, 14d-band-zeichner.js, 14e-band-kontext.js, 16-rahmen.js, 17-panel.js, 17e-bereich-verlauf.js, 18-befehlsfeld.js, 19b-statusleiste.js, neu 19c-bereichssprung.js, 21b-seitengestalt.js, 38-barrierefrei.js, 59-lernpfad.js, 59-lp-einfuegen.js, 68b-vorlagenpakete.js, 80-pruefregeln.js, 80-pruefregeln-daten.js, 80-pruefregeln-lp.js, 95-vorlesen.js; src/css/00-werte.css, 05-glas.css, 11-kopf.css, 11c-statusleiste.css, 13d-ketten.css, 13d-objekte-plus.css, 13f-ebenen.css, 31b-band-office.css, 32-seitenleiste.css, 58-werkzeugleiste.css; werkzeuge/lp-vorlagen-pruefen.js, neu werkzeuge/q01/kontrast.js; aenderungen/analyse-b/* |
| **gemeinsam, nur eine Zeile je Person** | src/REIHENFOLGE.json: A trägt 45b ein, B trägt 19c ein; jeweils als eigener Commit. Beim Zusammenführen auf `ma-vorschau` prüft A die Datei auf Doppel. |
| **niemand (Leitung)** | STAND.md (während der Vorschau nicht ändern), aenderungen/wortliste.html (B5 nur als Bitte an die Leitung) |

**Dateien, die in STAND.md unter «Belegt (Leitung, ab 20:10)» stehen:**
- bei A: 10d-fluss.js (A5, A6), 10-editor.js (A13), 44-import-word.js und 45-export-word.js (A12, K1), 42-export-pptx.js (K1)
- bei B: 16-rahmen.js (B11)

Die Vorschau ändert sie nur auf unseren Zweigen. main bleibt unberührt, und die Leitung entscheidet bei der Übernahme. In der Änderungsliste steht das bei diesen Punkten unter «Risiko».

## 3. Nutzerwünsche (zusammengeführt)
- Die vollständigen Listen stehen in `analyse-a/anhang/R-nutzerwuensche.md` (27, Layout, Fluss, Export) und `analyse-b/anhang/nutzerwuensche.md` (25, Oberfläche). Sie überschneiden sich nicht.
- Beide sind weitgehend aus Suchtreffern (Foren in diesem Netz gesperrt). Selbst geöffnet ist nur A Nr. 1.

| Herkunft | Wunsch | Programm | Passt? | zu Vorschlag |
|---|---|---|---|---|
| A 1 | Verkettete Textfelder | PowerPoint (2016, gelesen) | gibt es (13d-ketten.js) | – |
| A 3/4/25 | Bilder verrutschen nicht, gleiches Layout überall | Word | gibt es (freie Rahmen, Anker) | A12 (Rückweg) |
| A 7/8 | Barrierefreies PDF mit Tags | Word, PowerPoint | gibt es nicht | A14 |
| A 9/10 | Einfügen ohne Formatvorlagen-Konflikt | Word | ja, M | später |
| A 16 | Umfluss auch vor dem Anker | InDesign | Probe nötig | später |
| B 17/18/16 | Vollständiger Dunkelmodus | InDesign | erfüllt; Hell-Modus fehlt | Frage F9 |
| B 6/7 | Schwebeleiste anpassbar und abschaltbar | Word | nur falls eine Schwebeleiste kommt | – |
| B 2 | Formatvorlagen-Bereich springt nicht | Word | prüfen | – |
| B 13/14/15 | Eigenschaften-Bedienfeld anpassbar | InDesign | ja | später |
| B 22/23 | Tastenkürzel vollständig zeigen | InDesign | ja | B4 |

## 4. Strittige Punkte (beide Positionen, gemeinsame Empfehlung)
| Punkt | Position A | Position B | Empfehlung |
|---|---|---|---|
| Plakat (A9/B12) | Ein Dokument ist fest A4 (06-modell.js:8, 66-folien.js:43, 68b-vorlagenpakete.js:96). Ohne Dokumentformat A3/A2 ist eine Plakat-Vorlage ein A4-Dokument oder eine Präsentation. | Plakat zuerst als Vorlage, keine neue Dokumentart (B Frage 5). | K2: keine neue Dokumentart, aber das Dokumentformat A3/A2 (A9) als Grundlage, darauf die Vorlage (B12). Bis A9 steht, baut B12 «Stufe 1» als Präsentation mit eigenem Format. In der Änderungsliste als STRITTIG markiert, bis B freigibt. |
| Sperrgrund im Befehlsfeld (B2) | Der Grund ist schon vorlesbar (`title`, `aria-description`, 18-befehlsfeld.js:164); es fehlt nur die sichtbare Zeile. | Der Grund ist im Befehlsfeld nicht angezeigt. | Kein echter Streit: B2 baut die sichtbare zweite Zeile; die vorhandene Vorlesbarkeit bleibt. |
| Export-Prüfung (B5) | B5 behebt nur Texte; das Mitlaufen der Prüfregeln fehlt. | Befund «Prüfregeln laufen nicht mit» steht im Bericht B. | K1: B5 erweitert um das Mitlaufen; A liefert «Geht verloren». |

## 5. Fragen an David (zusammengeführt, ohne Doppel)
1. **A1, A3, A4** sind fertig und geprüft. Sollen sie in die Vorschau? *Empfehlung:* ja.
2. **Plakat (K2):** Soll ein Dokument A3/A2 hoch und quer können? *Empfehlung:* ja, als Format, keine eigene Dokumentart.
3. **Lösungen im Lernpfad (B1):** Neue Lösungsseiten automatisch «Nur Lehrperson»? *Empfehlung:* ja, alte über einen Hinweis.
4. **Mischdokumente** (Lernpfad und Fliesstext in einem Dokument)? *Empfehlung:* vorerst nein.
5. **Zeilenlänge (A10)** für neue Dokumente ohne Vorlage kürzer? *Empfehlung:* ja, nur «Ohne Vorlage».
6. **Markenfarben im Lernpfad-Design** (Gold-Titel 2,57:1, Mittelbraun 4,06:1)? *Empfehlung B:* Gold nur ab 24 pt fett, Mittelbraun-Überschriften auf Braun.
7. **Glas (B6):** Menüs und Befehlsfeld deckend? *Empfehlung:* ja.
8. **Tagged PDF (A14) und IDML (A15):** Pflicht oder später? *Empfehlung:* beide nur als Stufe 1 in der Vorschau; ganz erst nach Bedarf.
9. **Hell-Modus** für helle Schulzimmer? *Empfehlung:* später, nach B3.
10. **Recherche:** Foren von Microsoft und Adobe freigeben, damit die Wünsche mit Stimmen belegt werden? *Empfehlung:* nur wenn die Liste für Entscheide gebraucht wird.
11. **Belegung der Leitung:** Dürfen A und B in der Vorschau die Dateien aus «Belegt (Leitung, ab 20:10)» auf ihren Zweigen ändern (siehe §2)? *Empfehlung:* ja, nur auf den Zweigen; die Leitung entscheidet bei der Übernahme.
12. **Rollen im Vorschau-Auftrag:** Die Tabelle in `PROMPT-VORSCHAU.md` §2 nennt «Opus A (Mitarbeiter 1)». Es gilt Davids Regel, dass Opus A ist, wer analyse-a geschrieben hat, also Mitarbeiter 2 (keine Frage, nur zur Kenntnis).

## 6. Freigabe
- [ ] Freigegeben B (in `aenderungen/analyse-b/FREIGABE-B.md`, eine Runde Einwände möglich)
