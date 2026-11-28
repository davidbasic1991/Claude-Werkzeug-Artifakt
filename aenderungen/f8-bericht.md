# D: Überlauf-Prüfung (10-editor.js), Bericht

Nichts im Projekt geändert, kein Browser. Patch: D-vorschlag.diff (gleicher Ordner), geprüft mit `patch -p1 --dry-run` (passt) und `node --check` (Syntax ok). Nicht im Browser gelaufen.
Kennzeichen: «gelesen» = im Code gesehen, «vermutet» = nicht belegt.

## 1. Wann und warum der volle Lauf passiert

Aufrufstellen von `pruefeUeberlauf` (alle gelesen):
- 10-editor.js:258, am Ende von `E.zeichne()`. Ohne Argument = alle Seiten. Läuft bei jedem Öffnen/Neuzeichnen (doc-geladen, Modus-Wechsel, Format/Kopf geändert).
- 10-editor.js:534 in `planeUeberlauf` (Timer 120 ms): `pruefeUeberlauf(getan)`, wobei `getan` das Ergebnis von `E.schmueckeAlle(...)` ist. `null` = voller Lauf, sonst die Liste der Seiten.
- 10-editor.js:940, `LW.an('ansicht')`: nach 50 ms `pruefeUeberlauf()` voll beim Wechsel zurück in den Editor.

Warum der erste Tipp-Anschlag voll rechnet (gelesen, Kette):
1. `E.zeichne` setzt `schmuckSig = null` (Zeile 249). `rendereSeite` schmückt zwar jede Seite (Z. 182/184), merkt sich den Stand aber nirgends.
2. Erstes Tippen: `syncAusDom` → `LW.aendern(..., {seiten: ids, ohneRendern:true})` → `doc-geaendert` mit `seitenIds` → `planeUeberlauf(ids)` (Z. 942-943).
3. `E.schmueckeAlle(ids)` (Z. 545-559): `stand === schmuckSig` ist false, weil `schmuckSig` noch null ist. Also `schmuckSig = stand`, `nur` bleibt null: Kopf/Fuss/Fussnoten/Verweise/Objekte werden für ALLE Seiten neu gebaut (`.lw-zusatz` entfernen und anhängen, 07-dossier.js:347ff), Rückgabe null.
4. `pruefeUeberlauf(null)`: misst alle Seiten. Weil der Schritt davor alle Seiten im DOM verändert hat, erzwingt jedes erste `clientHeight/scrollHeight` ein Layout über alle 115 Seiten. Beim zweiten Tippen stimmt `schmuckSig`, es ist nur die eine Seite dran. Das passt zur Beobachtung «einmal ca. 540 ms».
Die 540 ms bestehen vermutlich aus drei Teilen: Schmuck-Umbau aller Seiten, erzwungenes Layout, Messschleife. Das Profil nennt nur die Messung. Das Aufteilen ist nicht belegt.

Was gemessen wird (Z. 561-607, gelesen): je Seite, je Rahmen (alle Rollen ausser `frei`, nicht nur `inhalt`; Seiten mit `s.lp` übersprungen; leere Felder `data-leer` und Rahmen mit `clientHeight` 0 übersprungen): `ueber = scrollHeight - clientHeight`. Ist `ueber > 2`, dann mm = `ueber / sEl.offsetHeight * doc.format.h`; Maximum über die Rahmen. Bei > 0.5 mm: Klasse `ist-voll`, Button `.lw-ueberlauf` mit «+N mm» (aufgerundet) und ein Eintrag in `LW.hinweise` (Quelle `ueberlauf`). Mit Argument werden nur die genannten Seiten gemessen, die anderen behalten `ueberlaufMerk`.
Einwand: Der Export liest dieses Ergebnis nicht (in 40-export-pdf.js, 4x-, 5x-Dateien kein Treffer auf ueberlauf/ist-voll, gelesen). Nur das DOM (Streifen, Rahmenfarbe), das Hinweis-Panel und `11-seiten.js` (hinweiseJeSeite) nutzen es. Im Druck wird der Streifen per CSS ausgeblendet (60-kern.css:35).

Fernseiten (lw-fern, 10c-ferne-seiten.js + 40-seite.css:7): `content-visibility:auto`, gesetzt über IntersectionObserver mit 1500 px Rand, beim Druck überall entfernt. Seiten haben feste Inline-Breite/-Höhe (rendereSeite), die Masse bleiben also gleich. Die Messung kennt `lw-fern` nicht (gelesen). Vermutet: Chrome rechnet das Layout einer übersprungenen Seite bei einer Geometrie-Abfrage doch aus (dann teuer, aber richtig) oder liefert 0 (dann stünde «kein Überlauf» im Merk, und der Hinweis fehlte für ferne Seiten). Welches davon zutrifft, ist nicht belegt; siehe Messung unten, Punkt B.
Zusatzbefund (gelesen): Ist die Editor-Ansicht verborgen, ist `clientHeight` überall 0, die Messung speichert 0 für alle Seiten. Der Lauf bei `ansicht` (Z. 940) korrigiert das. Er darf also nicht ersatzlos entfallen.

## 2. Lösung (im Patch)

Zwei unabhängige Teile.

A. Ursache beseitigen (3 Zeilen, E.zeichne): Nach dem Zeichnen `schmuckSig = gezeigt === doc ? schmuckStand(doc) : null`. Dann ist schon das erste Tippen ein Ein-Seiten-Lauf wie das zweite. Das ist vermutlich die grösste Wirkung. Im Patch, kann aber auch allein eingespielt werden.

B. Voller Lauf in Zeitscheiben (pruefeUeberlauf neu gegliedert, gleicher Hinweistext/gleiche mm):
- `misseSeite` (nur lesen), `zeigeUeberlauf` (nur schreiben), `meldeUeberlauf` (Hinweisliste aus `ueberlaufMerk`, kein DOM-Messen).
- Warteschlange sortiert von der aktuellen Seite (`LW.zustand.seitenId`) nach aussen. Erste Scheibe (ca. 8 ms) läuft sofort, sodass sichtbare Seiten ihren Streifen gleich bekommen; der Rest per `requestIdleCallback` (timeout 300 ms), sonst `setTimeout` 16 ms.
- Je Scheibe erst alle Seiten lesen, dann alle schreiben (kein Hin und Her Lesen/Schreiben).
- Wenige Seiten (<= 4, Tippen) laufen wie bisher sofort, ohne Verzögerung.
- Neuer voller Lauf entwertet den alten (Laufnummer); Seiten werden bei jeder Scheibe neu per Kennung gesucht, ersetzte oder gelöschte Seiten und Dokumentwechsel sind abgefangen.
- Ferne Seiten: nur für die Messung kurz Klasse `lw-misst` (CSS: `content-visibility:visible`), danach wieder weg. So ist die Messung unabhängig vom Chrome-Verhalten richtig, kostet aber das Layout dieser einen Seite (verteilt auf Scheiben).
- Nicht messbare Seiten (Ansicht verborgen, `offsetHeight` 0) werden nicht mehr als «0 mm» gemerkt, sondern beim nächsten Lauf neu gemessen.
- `E.ueberlaufFertig(fn)`: ruft fn, wenn kein Lauf mehr offen ist. `E.pruefeUeberlauf(null, {sofort:true})`: alles am Stück wie früher (für Tests/Export bei Bedarf).

Alternativen (nicht im Patch):
- Ergebnis aus dem Modell statt DOM: nicht zuverlässig, Text-Umbruch, Schrift, Tabellen, Bilder hängen vom Browser ab. Verworfen.
- Nur sichtbare Seiten messen: die Hinweisliste und der «+N mm»-Streifen der fernen Seiten stimmten nicht, widerspricht der Vorgabe. Deshalb «sichtbar zuerst, Rest im Leerlauf».
- Web Worker/OffscreenCanvas: kein DOM, nicht möglich.

Vorteile: keine Blockade am Stück über ca. 8 ms durch die Messung; Ursache (Schmuck für alle Seiten beim ersten Tippen) entfällt; Ergebnis nach dem Durchlauf identisch.
Nachteile / Risiken:
- Ferne Seiten zeigen den Streifen und den Hinweis erst nach einigen Scheiben (bei 115 Seiten vermutlich Sekundenbruchteile bis wenige Sekunden); Hinweisliste füllt sich nach `zeichne` schrittweise (ueberlaufMerk wird dort geleert). Wer genau nach dem Öffnen auf die Liste schaut oder sofort exportiert, sieht kurz eine unvollständige Liste. Dafür `E.ueberlaufFertig`/`sofort`.
- Das erzwungene Layout für ferne Seiten (`lw-misst`) bleibt pro Seite teuer; es ist nur verteilt, nicht eingespart. Layout-Kosten in einer Scheibe können 8 ms überschreiten (Frist wird erst nach einer Seite geprüft).
- Fix A: setzt voraus, dass der Stand beim Zeichnen wirklich für alle Seiten gilt (gelesen: `rendereSeite` ruft Schmuck ohne `ohneSchmuck`). Ändert sich der Index (z. B. Überschrift getippt), fällt es wie bisher auf den vollen Lauf zurück (schmuckStand enthält den Index): beim Tippen in einer Überschrift bleibt es also teuer. Das ist nicht Teil dieses Patches (vermutet: wäre die nächste Baustelle).
- Ähnliche Anlage bei `nummernSig` (E.zeichne setzt null, erste Änderung geht einmal über alle `p.lw-b`). Nur relevant, wenn `LW.hatNummern(doc)` wahr ist; nicht angefasst (vermutet geringe Kosten).
- Das Neuzeichnen einer Seite während einer laufenden Scheibe ist unkritisch (Suche per Kennung bei jeder Scheibe), aber in 10-editor.js sind weitere Stellen mit eigener Logik nicht auf Wechselwirkung geprüft (z. B. 11-seiten.js liest nur Hinweise).
- `performance.now`, `requestIdleCallback` sind in Safari teils nicht vorhanden: Rückfall `setTimeout` im Code (gelesen: dafür gedacht).
- Nicht ausgeführt, nur gelesen: keine Laufzeitprobe.

## 3. Patch
/private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/634c49d0-f7bd-4d97-9808-ee6f45ead3a2/scratchpad/welle1/D-vorschlag.diff
Dateien: src/js/10-editor.js, src/css/40-seite.css. Anwenden (nur auf Davids OK): im Projektordner `patch -p1 < …/D-vorschlag.diff`, danach wie üblich bauen (bauen.py).

## 4. Prüfung im Browser (Konsole des geöffneten 115-Seiten-Dokuments)

Vorher/Nachher mit demselben Dokument, frisch geladen, Seite 1:
1. Längster Block beim ersten Tippen:
   `new PerformanceObserver(l=>l.getEntries().forEach(e=>console.log('long',Math.round(e.duration))) ).observe({type:'longtask',buffered:true})`, dann einen Buchstaben tippen. Vorher: ein Eintrag um 500 ms. Nachher: kein Eintrag > 50 ms (oder nur kurze).
2. Zeit der Prüfung selbst: vor Tippen `var o=LW.editor.pruefeUeberlauf; LW.editor.pruefeUeberlauf=function(a,b){var t=performance.now();o(a,b);console.log('ueberlauf',a?a.length:'alle',(performance.now()-t).toFixed(1),'ms')}` (greift nur bei Aufrufen über E., nicht bei den internen; zusätzlich im DevTools-Performance-Profil «Tippen» ansehen: kein einzelner Block > 50 ms).
3. Wirkt Fix A: `LW.editor.zeichne()`, dann tippen. Im Profil darf `schmueckeAlle` nur noch mit einer Seite arbeiten (Zählen: `document.querySelectorAll('.lw-zusatz').length` ändert sich nicht sprunghaft, oder Haltepunkt in `LW.dossier.schmuecke`, Aufrufzahl 1 statt 115).
4. Gleiches Ergebnis wie vorher: vor dem Patch `JSON.stringify(LW.hinweise.alle().filter(h=>/^voll-/.test(h.id)))` und die Streifen `[...document.querySelectorAll('.lw-seite')].map(s=>[s.dataset.seite,(s.querySelector('.lw-ueberlauf')||{}).textContent])` speichern (Doc mit absichtlich überfüllten Seiten, nah und fern, z. B. Seite 3, 60, 110). Nach dem Patch: `LW.editor.ueberlaufFertig(()=>…)` abwarten, dann dasselbe vergleichen: muss identisch sein.
5. Ferne Seiten: nach `LW.editor.ueberlaufFertig` prüfen, dass Seite 110 (lw-fern) ihren Streifen «+N mm» hat, ohne dorthin zu scrollen; dann hinscrollen und Streifen vergleichen (gleicher Wert). Zusätzlich `document.querySelectorAll('.lw-misst').length === 0` (Klasse bleibt nicht hängen).
6. Ansicht-Wechsel: in eine andere Ansicht und zurück: Streifen bleiben, kein «0 mm»-Verlust.
7. Überlauf erzeugen/aufheben: auf Seite 1 Text einfügen bis «+N mm» erscheint (sofort, ohne Verzögerung), wieder löschen: verschwindet; Hinweis-Panel folgt.
8. Rückgängig/Wiederholen, Seite löschen/einfügen während eines laufenden Durchgangs (direkt nach dem Öffnen), Dokumentwechsel: keine Konsolenfehler (`console.error` 'LW Überlauf').
9. Druck/Export: Druckvorschau (alle lw-fern werden entfernt), PDF-Export: Ergebnis unverändert gegenüber vorher (Seitenzahl, Umbrüche); der Überlauf-Streifen ist im Druck ausgeblendet wie bisher.
