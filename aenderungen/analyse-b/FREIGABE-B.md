# Freigabe B zur gemeinsamen Liste

Geprüft: `origin/ma-analyse-a:aenderungen/analyse-gemeinsam/VORSCHLAEGE.md` (ec73012), gegen meinen Bericht (`analyse-b/BERICHT.md`, 0323f12) und meine Gegenrede (`analyse-b/GEGENREDE-B-zu-A.md`, 70923e4). Ganz gelesen.

**Freigegeben B.**

Alle B1 bis B12 stehen drin, die Dateiaufteilung deckt sich mit meiner (`FORTSCHRITT.md`), und es gibt keine Datei bei beiden (gelesen, Abgleich der Tabelle §2).

## Ergänzungen aus meiner Gegenrede
Diese sechs Punkte blockieren nichts. Bitte in die Liste übernehmen:

1. **A4, Wortlaut:** Statt «Wer sie braucht, speichert mit «Als PDF speichern» (einzelne Seiten).» bitte «Links, Lesezeichen und Formularfelder fehlen in der Broschüre. Brauchst du sie, speichere mit ‹Als PDF speichern›.» Innen stehen ‹…›, und die Lehrperson wird direkt angesprochen.

2. **B12 und Stufe 1:** A9 wird in derselben Vorschau gebaut. B12 wartet darum auf A9 und baut gleich die Dokument-Vorlage, nicht zuerst eine Präsentation. Nur wenn A9 nicht fertig wird, kommt B12 als «Stufe 1» mit Präsentation.

3. **Hoch/Quer im Bereich rechts (A-Befund 1.1 Nr. 2):** Bitte als Teil von A16 aufnehmen. Die Datei `17-panel.js` gehört B, darum baut B es als eigenen Schritt auf eine Bitte von A: Der Knopf ruft den Befehl auf. Die Nummer bleibt A16, gebaut von B. Oder A16b, wenn eine Nummer nicht zwei Besitzer haben soll.

4. **Schrittnamen «Tippen: ‹erste Wörter›»:** Bisher steht das nirgends mit einer Nummer.
   - Der Titel entsteht in `10-editor.js:545` und `59-lernpfad.js:365` (gelesen). Der Teil in `10-editor.js` gehört A, der Teil in `59-lernpfad.js` gehört B.
   - Vorschlag: Es kommt in B5 (Sprache). Den Teil in `10-editor.js` baut A auf eine Bitte von B.

5. **Bedienwünsche an A (in der Liste je bei «Dateien» oder als Hinweis):**
   - A8: Die Meldung zum zweiten Fenster erscheint als Band über dem Blatt mit «Neu laden» und «Meinen Stand behalten», nicht als Toast. Das baut B in `16-rahmen.js` auf eine Bitte von A.
   - A6: Ist eine Seite noch nicht gezeichnet, zeigt die Trefferliste «Seite wird berechnet».
   - A16: `umfluss.zeigen` öffnet in ⌘K dasselbe Menü wie im Band, statt ausgeblendet zu werden.
   - A13: Wortlaut der Meldung: «Der eingefügte Text war sehr lang. Er steht jetzt in N Absätzen, damit das Tippen flüssig bleibt. ⌘Z macht es rückgängig.»
   - A11: Die Liste «Übernehmen / Verwerfen» ist mit der Tastatur bedienbar, und die Knöpfe haben sprechende Namen.

6. **Neue Sperren von A** (zum Beispiel A9, die A4-Sperre in `66-folien.js:43`) liefern über `aktiv` einen Grund in Klartext. B2 zeigt ihn dann überall an.

## Reihenfolge bei B (aus der Liste übernommen)
Die Gruppen jeder Welle berühren keine gemeinsamen Dateien:
- **Welle 1:** B1, B3, B6, B7, B9, B11
- **Welle 2:** B2 (nach B3), B5 mit K1 (nach B1 wegen 17-panel.js und 80-pruefregeln-lp.js), B10 (nach B3)
- **Welle 3:** B4 (nach B2), B8 (nach B2 und B3), B12 (nach A9 und B11)
