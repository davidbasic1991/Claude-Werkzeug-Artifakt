# Runde 5: Titelfolie der Vorlage «ls101-praesentation»

Stand: gebaut, ungeprüft (kein Browser, kein bauen.py).

## Werte
Gelesen (potx `slideLayout1.xml`, selbst entpackt; Theme dk2 = 5B3A29):
- Kicker: Platzhalter `body idx 10`, 10,58/52,92 mm, 317,5 x 9,17; 10 pt, nicht fett, Versal, Laufweite 2,8 pt (spc 280), Farbe tx2 = 5B3A29, ohne Aufzählung.
- Titel `ctrTitle`: 10,58/64,2, 317,5 x 46,6; 48 pt fett, 5B3A29, Zeile 105 % (unverändert, Vorlage `titel`).
- Untertitel `subTitle idx 1`: 10,58/118,5, 317,5 x 28,2; 14 pt, nicht fett, 5B3A29, ohne Aufzählung.
Angenommen: Zeilenabstand 140 % für Kicker und Untertitel (Master bodyStyle, geerbt; so schon in den Vorlagen). Die Annahme «Kicker 25 pt» aus dem Auftrag trifft nicht zu: im Original sind es 10 pt (25 pt hat nur der Abschnitt-Kicker).

## Änderungen
- `material-bau/werkzeug/vorlagen_bauen.py` ca. 314–325: `D3['vorlagen']` ist jetzt eine eigene Kopie von `D3_V`; `folien-kicker` bekommt nur dort Laufweite 2,8; Titellayout: `vorlagen = {titel: titel, kicker: folien-kicker, inhalt: folien-untertitel}`, `platzhalter.kicker`. Die Vorlagen `folien-kicker` und `folien-untertitel` gab es schon (waren nur nicht verdrahtet), darum keine neuen Ids.
- `src/js/68c-vorlagenpakete-daten.js`: mit `python3 -I material-bau/werkzeug/vorlagen_bauen.py` neu erzeugt (156 245 -> 156 416 Bytes).
- `VORLAGEN-REGELN.md` Zeile 56: Titelfolie ergänzt.
- `06-modell.js`, `10-editor.js`, `68b-vorlagenpakete.js`, `42-export-pptx.js`: keine Änderung nötig; der Mechanismus von Runde 3 trägt alles (neue Folien, Layoutwechsel, Anwenden, Export).
- Varianten: nicht geändert (gemessen: alle 54 anderen Pakete nach Auflösung gleich wie vorher).

## Gemessen (Node)
- Neue Folie «titel» und Anwenden des Pakets auf bestehende Titelfolie: Titel `titel`, Untertitel `folien-untertitel`, leerer Kicker `folien-kicker` bei 52,92; vorhandener Text bleibt (auch mit anderer Vorlage im zweiten Absatz); Layoutwechsel «Titel und Inhalt» -> «Titelfolie» behält den Text.
- PowerPoint-XML: Kicker `sz=1000 cap=all spc=280` 5B3A29; Untertitel `sz=1400` 5B3A29; Titel `sz=4800 b=1`.
- `node --check` für die fünf JS-Dateien: ok. `node material-bau/werkzeug/export_test.js`: «Alles in Ordnung (72 Prüfungen bestanden)». `vorlagen_pruefen.js`: «Alle Regeln erfüllt.»

## Prüfung im Browser
Neue Präsentation, Vorlage «Präsentation LS 1.01» anwenden: Titelfolie zeigt oben die kleine gesperrte Zeile (Hinweis «Zusatzzeile eingeben»), darunter Titel 48 pt fett, Untertitel 14 pt. Neue Folie mit Layout «Titelfolie» hinzufügen, Text in alle drei Felder schreiben, nach PowerPoint exportieren und Grössen vergleichen.
