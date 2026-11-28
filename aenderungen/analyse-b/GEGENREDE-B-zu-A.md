# Gegenrede B zu A (Runde 1, einzige Runde laut David)

Gelesen: `origin/ma-analyse-a:aenderungen/analyse-a/BERICHT.md` (8f98a2e), alle 290 Zeilen, dazu `vorschlaege-V1-V3-V4.diff`.
Selbst nachgeprüft (Opus B, 28.11. ca. 23:45):
- **gemessen:** Diff auf eine Wegwerfkopie von `ma-analyse-a` angewendet. `test-verlauf-block.js` ergibt 13 bestanden, `test-pdf-verlust.js` 7 bestanden, `pruefen.sh` meldet BLOECKE 368, `alle-tests.sh` GRÜN mit 45 Reihen.
- **gelesen:** die genannten Stellen in `10d-fluss.js:291–297`, `66-folien.js:43`, `17-panel.js:172–186`, `10-editor.js:545` und im Diff `40-export-pdf.js`.

Die Nummern A-V… beziehen sich auf die Vorschläge von Opus A, B-V… auf meine (`aenderungen/analyse-b/BERICHT.md`).

## Top-Vorschläge von A

1. **A-V1 Wiederholen nach schnellem ⌘Z** `[EINVERSTANDEN]`
   - Test und alle-tests sind mit dem Patch grün (gemessen).
   - Dass der Test ohne Patch scheitert, habe ich nicht selbst laufen lassen (nur gelesen).
   - Für die Bedienung gut: ⌘Z und ⇧⌘Z verhalten sich wie in Word.

2. **A-V3 `LW.block` mit Merkzettel** `[EINVERSTANDEN]`
   - Gemessen: Grundwert 368 statt 370, alle-tests grün.
   - Hinweis: Den Grundwert erst auf `ma-vorschau` senken, nachdem beide Zweige zusammengeführt sind. Sonst kann der Wert des anderen Zweigs falsch scheitern.

3. **A-V4 Verlust-Meldung Broschüre und Doppelseiten** `[EINVERSTANDEN]` mit `[EINWAND]` zum Wortlaut (gelesen, Diff Zeile 113)
   - Heute steht: «… nicht enthalten. Wer sie braucht, speichert mit «Als PDF speichern» (einzelne Seiten).»
   - Problem 1: Im Satz stehen Anführungszeichen in Anführungszeichen. Innen gehört ‹…›.
   - Problem 2: «Wer sie braucht» spricht die Lehrperson nicht direkt an.
   - Vorschlag: «Links, Lesezeichen und Formularfelder fehlen in der Broschüre. Brauchst du sie, speichere mit ‹Als PDF speichern›.»
   - Die Meldung muss als Bericht oder Toast mit `role="status"` vorlesbar sein (vermutet: der bestehende Bericht ist es; Prüfung in B5).

4. **A-V2 Rückgängig mit Block-Deltas** `[EINVERSTANDEN]`
   - Nur gelesen. Die Speicherwerte (262 MB) stammen von A1 (node) und sind von mir nicht nachgemessen.
   - Für die Bedienung unsichtbar, sofern die Titel der Schritte gleich bleiben.

5. **A-V5 Fluss ohne Vollmessung nach geteiltem Absatz** `[EINVERSTANDEN]`
   - Gelesen: `10d-fluss.js:297` setzt `ab = 0; voll = true`, wenn der vorige Rahmen einen geteilten Absatz (`schnitt`/`klemme`) hat. Der Befund stimmt.
   - Risiko mittel, wie A sagt. `10d-fluss.js` gehört ganz A.

## Grenze zu meinen Dateien und zur Bedienung

6. **A-V8 Zweites Fenster (04-ablage.js, 16-rahmen.js)** gegen **B-V11 Neues Dokument (16-rahmen.js)** `[KONFLIKT]`
   - Beide Vorschläge ändern dieselbe Datei.
   - Vorschlag: `16-rahmen.js` gehört B (Dialoge, Bedienung). Der Teil von A-V8 in `16-rahmen.js` kommt als Bitte an B. Andersherum geht es auch, Hauptsache genau ein Besitzer.
   - Bedienung bei A-V8: Die Meldung «In einem anderen Fenster geändert» als Band über dem Blatt (wie Word «Dieses Dokument wurde geändert»), nicht als Toast, der verschwindet. Mit zwei Knöpfen «Neu laden» und «Meinen Stand behalten».

7. **Widerspruch Hoch/Quer im Bereich rechts (A 1.1 Nr. 2, 17-panel.js)** `[FEHLT]` und `[KONFLIKT]`
   - A nennt den Widerspruch, macht aber keinen Vorschlag daraus (gelesen: nicht in der Vorschlagsliste).
   - Gelesen: `17-panel.js:181` schreibt heute über `LW.abschnittAngaben`. Seit R7 arbeitet auch der Befehl je Abschnitt. Ob beide Wege jetzt gleich wirken, ist ungeprüft.
   - `17-panel.js` braucht B für B-V1 (Knopf «Alles»). Vorschlag: `17-panel.js` gehört B. Die Vereinheitlichung kommt als Teil von A-V16 und wird als Bitte an B gebaut: der Knopf ruft den Befehl `seite.quer` auf.

8. **A-V16 Kleinigkeiten: doppelte Titel (16b-schnellzugriff.js, 11-seiten.js)** gegen **B-V5 Ein Wort für eine Sache** `[KOMBINIEREN]`
   - Die Titel «Neue Seite / Folie» und «Neue Seite oder Folie», «Abweichungen löschen» zweimal und «Sicherungskopie jetzt schreiben» gehören in B-V5 (Sprache).
   - A-V16 behält: STAND.md:500 und `umfluss.zeigen`. STAND.md ändert erst die Leitung, weil wir es während der Vorschau nicht ändern dürfen.
   - Achtung: `11-seiten.js` und `16b-schnellzugriff.js` haben dann den Besitzer B (nur Titeltexte). Ist A dort schon drin, kommt der Titeltext als Bitte an A.

9. **A-V9 Dokumentformat A3/A2** und **B-V12 Lernkontrolle und Plakat** `[KOMBINIEREN]`
   - Gelesen: `66-folien.js:43` sperrt das Format im Dokument («Ein Dokument bleibt auf A4»). Darum kann B-V12 «Plakat A3» als Dokument-Vorlage erst nach A-V9 kommen.
   - Skizze: A baut das Format (Modell, Sperre weg, Befehl). B baut danach die Vorlagen «Plakat A3 hoch/quer» und «Lernkontrolle» in «Neues Dokument > Vorlage» und den Suchbegriff «Plakat»/«A3» in ⌘K.
   - Reihenfolge: A-V9, dann B-V12. B-V12 «hängt ab von A-V9».
   - Der Sperrgrund-Text in `66-folien.js:43` ändert sich dabei. Er gehört zu A, ich prüfe ihn im Wortlaut (B-V2/B-V5).

10. **A-V10 Lesbare Zeilenlänge** `[EINVERSTANDEN]`, mit Vorbehalt
    - Gemessen von A: 82 bis 89 Zeichen. Von mir nicht nachgemessen, aber plausibel gerechnet: 165 mm bei Inter 11 pt sind etwa 85 Zeichen.
    - Vorbehalt: Nur «Ohne Vorlage» ändern, wie A empfiehlt. Davids Vorlagen und das FaBe-Design bleiben.
    - Lieber 12 pt statt breiterer Ränder: besser lesbar am Beamer und für Lernende mit Sehschwäche, und der Satzspiegel bleibt gleich.

11. **A 3.4 «Das geht verloren» vor dem Export** `[KOMBINIEREN]` mit B-V2 und B-V5
    - Die Liste ist Bedienung.
    - Vorschlag: Sie erscheint in der Export-Ansicht unter der Karte des Ziels, im selben Stil wie die Hinweise der Prüfregeln, in Klartext ohne Kürzel. Darunter steht ein Knopf «Trotzdem speichern».
    - Kein Fenster vor jedem Export.

12. **A-V6 Seitenzuordnung, Suche zeigt «S. 1»** `[EINVERSTANDEN]`
    - Den Befund habe ich nur gelesen.
    - Die Datei `54b-navigation-suchen.js` liegt in der Seitenleiste (meine Zone). Weil der Kern das Modell ist, gehört sie A.
    - Bitte an A: Solange die Seite noch nicht gezeichnet ist, soll die Trefferliste «Seite wird berechnet» zeigen statt weisser Seiten (Rückmeldung, WCAG 4.1.3).

13. **A-V11 Kontext für Claude** `[EINVERSTANDEN]` mit Bedingungen für die Bedienung
    - Die Liste «Übernehmen / Verwerfen» je Änderung muss mit der Tastatur bedienbar sein: Pfeil, Enter und Entf, Fokus sichtbar.
    - Die Knöpfe brauchen sprechende Namen («Änderung 2 von 5 übernehmen»).
    - Neue Begriffe kommen in `aenderungen/wortliste.html`, über die Leitung.

14. **A-V13 Riesige Absätze teilen (10-editor.js)** `[EINVERSTANDEN]`
    - Die Meldung «Bescheid geben» braucht einen Wortlaut. Vorschlag: «Der eingefügte Text war sehr lang. Er steht jetzt in 12 Absätzen, damit das Tippen flüssig bleibt. ⌘Z macht es rückgängig.»

15. **A 3.2 Namen der Rückgängig-Schritte «Tippen: ‹erste Wörter›» (17e-bereich-verlauf.js)** `[KOMBINIEREN]` mit B-V5
    - Gelesen: Der Titel «Tippen» entsteht in `10-editor.js:545` und `59-lernpfad.js:365`, nicht im Verlaufsbereich.
    - Es gehört zu A, weil `10-editor.js` A hat (A-V13). B liefert den Wortlaut.

16. **A 2.3 Lösungsfassung [TRÄGT]** `[EINWAND]`
    - Das Merkmal trägt, der Ablauf nicht.
    - Gemessen (B3, pdftotext): Eine Lösungsseite aus der Lernpfad-Vorlage hat keine Fassung. Im PDF «Lernende» steht der Lösungstext darum 1-mal. Gelesen: `59-lp-einfuegen.js:437`.
    - Stattdessen gilt: «trägt technisch, aber die Vorlage ‹Lösung› setzt die Fassung nicht». Das ist B-V1.

17. **A 1.1 Attrappe `umfluss.zeigen`** `[EINVERSTANDEN]`
    - Nur gelesen.
    - Vorschlag für die Bedienung: In ⌘K soll der Befehl das gleiche Menü öffnen wie im Band, statt ihn auszublenden. So findet man den Umfluss auch per Suche.

18. **Fehlt bei A: Barrierefreiheit der Export-Meldungen und Sperrgründe** `[FEHLT]`
    - A-V4, A-V9 (Sperrgrund A4) und A 3.4 bringen neue Meldungen und Sperren.
    - Gemessen in B2: Sperrgründe sind im Band nur im Tooltip lesbar, der abgeschnitten wird. Im Befehlsfeld stehen sie nur als `title`.
    - Neue Sperren von A sollen deshalb über `aktiv` einen Grund in Klartext liefern. Dann zeigt B-V2 ihn überall, mit Tooltip, `aria-description` und zweiter Zeile im Befehlsfeld.

## Dateiaufteilung (Vorschlag für die gemeinsame Liste)
- **A:** 00-kern.js, 04-ablage.js, 06-modell.js, 06b-story.js, 07b-abschnitte.js, 10-editor.js, 10d-fluss.js, 40-export-pdf.js, 44/45-*-word.js, 54b-navigation-suchen.js, 66-folien.js, 13e-umfluss.js, 90-hilfe-adapter.js, 92-hilfe.js, material-bau/werkzeug/test-*.js (eigene).
- **B:** alle Dateien in `aenderungen/analyse-b/FORTSCHRITT.md` «Belegt B», dazu 16-rahmen.js, 17-panel.js, 11-seiten.js und 16b-schnellzugriff.js (nur Titeltexte, sonst Bitte).
- **Gemeinsam heikel:** `src/REIHENFOLGE.json`, nur eine Zeile je neue Datei. Konflikte beim Zusammenführen sind dort einfach zu lösen. `werkzeuge/q01/alle-tests.sh` bleibt unverändert. `bloecke-grundwert.txt` senkt nur Opus A auf `ma-vorschau`.
