# Bericht Paket fach-b

Alle neuen Kern-Bausteine (ui.fehler, ui.fortschritt, ui.bericht, ui.leer, LW.einmal, LW.fehlerText) sind mit Rückfall abgesichert. Fehlen sie, gilt das bisherige Verhalten. `node --check` ist für alle 13 JS-Dateien fehlerfrei.

Nr | Stand | Dateien | was und warum
---|---|---|---
A1/A2 | umgesetzt | 40-export-pdf, 49-beamer | PDF-Dialog: «Als PDF speichern», «Als Broschüre speichern». «Artefakt» in sichtbaren Texten ersetzt («hier nicht verfügbar», «das Werkzeug»). «echten Formularfeldern» zu «Formularfeldern». Befehlstitel der Word-, PowerPoint- und Import-Befehle stimmten schon.
A1/A2 (Werkstatt) | umgesetzt | 43-pdfwerkstatt | Knopf und Tipp «Speichern» (Datei nach aussen) zu «Als PDF speichern». Der «Speichern» der Eigenschaften bleibt.
B1 | umgesetzt | 40, 42, 44, 45, 46, 48-import-html, 43-pdfwerkstatt | Kein e.message mehr in Meldungen: ui.fehler / fort.fehler (Rückfall: fester Satz mit «Versuche es noch einmal»). Bekannte deutsche Meldungen (e.klar, e.de, e.satz, Verlust) bleiben. Das PDF-Modul behält seine Übersetzung, deutsch() nutzt LW.fehlerText, wo sie nichts findet (Rohtext nur in die Konsole). Word-Export: Rohtext aus den Berichtszeilen (Block, Bild) entfernt.
B2 | umgesetzt | 40, 42, 45, 44, 46, 48-import-html, 43-pdfwerkstatt | ui.fortschritt statt fester Toasts, am Ende fertig(«… gespeichert: Dateiname»). PDF-Werkstatt: «Datei x von y», anteil(). LW.einmal neu bei Word-Export, PowerPoint-Export, Word-Import, HTML-Import. PDF-Export und PowerPoint-Import behalten ihre Merker (PDF.laeuft, laeuft). Kein feiner Zwischenstand bei Export/Import: die Module melden keinen Fortschritt nach aussen, das hätte Logik verändert.
B7 | umgesetzt | 40, 42, 45, 48-import-html | Erfolgstoast mit Knopf «Bericht zeigen» öffnet ui.bericht mit allen Hinweisen, nichts gekürzt (PDF, PowerPoint, Word). HTML-/Lernpfad-Import: «Dossier übernommen» hat den Knopf «Bericht zeigen» (Text von LW.lpImport.textBericht, Zeile für Zeile). Ohne ui.bericht bleibt der alte Hinweistoast. Word-/PowerPoint-/HTML-Berichtsdialoge: Knopf «Schliessen» jetzt ghost.
B8 | umgesetzt | 43-pdfwerkstatt | Leerzustand über ui.leer({klein:true}), in der Seitenfläche mit Knopf «PDF öffnen …». Ohne ui.leer: alter Absatz.
B9 | umgesetzt | 48-import-html | Lernpfad-Wahldialog bekommt «Abbrechen» (links). Keiner meiner Dialoge hat Eingabefelder, darum kein eingabe: true.
B10 | umgesetzt | 43-pdfwerkstatt, 48-import-html | «höchstens 64 MB» und «über 40 MB» werden aus MAX_BYTES gerechnet. Word-/PowerPoint-Import hatten schon 40 MB = Wert im Code. Direktformat (6 bis 96, 1 bis 2,5) stimmte schon mit dem Code.
B11 | umgesetzt, Befund anders | 45-export-word, 42-export-pptx | Das Rätsel: Gemessen im gebauten neu/index.html sind nur fontkit, jszip, pdf-lib, pptxgen und Schriften eingebettet. docx.iife.js (Word-Export), mammoth, pdfjs, pptxtojson sind NICHT eingebettet, sie werden als Nebendatei lib/… geholt. Word-Text darum: «Lade die Seite neu … Hilft das nicht, fehlt «docx.iife.js» im Ordner «lib» neben dem Werkzeug.» PowerPoint (pptxgen ist eingebettet): nur «Lade die Seite neu und versuche es noch einmal.» Internetverbindung steht in keinem von beiden mehr.
C11 | umgesetzt | css/43-pdfwerkstatt, css/49-beamer | font-size:var(--fs-klein) wird zu max(var(--fs-klein),var(--fs-mini,12px)) (--fs-klein ist 11.5px im kompakten Modus). 
D5 | umgesetzt | css/43-pdfwerkstatt | .ist-gezogen: opacity:var(--aus,.5). (Das opacity:.85 bei Info-Text ist kein «aus».)

## Nicht geändert, kurz begründet
- 43-pdfwerkstatt-kern, -renderer, 48-lp-import, 48-lp-import-arten: keine Oberfläche, nur Logik. Die Meldungen im Kern sind schon ganze deutsche Sätze.
- 47-direktformat: Hinweise sind bereits kurze Sätze mit den richtigen Grenzen.
- 49-beamer: nur der Text mit «Artefakt». Dialog hat schon «Schliessen» (ghost).
- Handzettel-Aufrufe: in meinen Dateien keiner (nur ein Kommentar).

## Offen / nicht geprüft
- Nichts im Browser gelaufen (kein bauen.py). Die Kern-Bausteine standen beim Schreiben noch nicht in 02-ui.js; die Aufrufe folgen den Signaturen aus UMBAU-REGELN.md.
- Doppelte Meldung möglich: LW.herunterladen (00-kern.js) zeigt selbst «… wurde übergeben», danach kommt fort.fertig(…). Fremde Datei, Kern könnte das vereinheitlichen.
- Kern: docx.iife.js (und mammoth, pdfjs, pptxtojson) sind nicht eingebettet. Wenn «Werkzeug ohne Nebendateien» gilt, müsste bauen-einbetten.py sie aufnehmen. Gilt für Word-Export und Word-Import.
- 48-import-html: der Fortschritt startet erst nach der Wahl im Lernpfad-Dialog, damit er nicht hinter dem Dialog läuft.
- Keine neuen Dateien.
