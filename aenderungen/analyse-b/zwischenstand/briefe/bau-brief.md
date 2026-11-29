# Auftrag: Bausteine aus Davids Dossiers bauen (Lernwerkzeug, Vanilla JS ES5)

Du baust Bausteine für das Schalter-System `LW.varianten`. Lies zuerst den Kopfkommentar von `src/js/17g-varianten.js` (API) und das Vorbild `src/js/17h-bs-kaesten.js` (Baustein «Merken», fertig und im Browser geprüft). Arbeite NUR in deinem Worktree und NUR in deiner Datei (unten). Andere Dateien nicht ändern; brauchst du etwas in 17g, schreib es in deine Antwort.

## Davids Wünsche (verbindlich)
- «viel Auswahl»: jedes Bauteil zuerst als Original A (Lernpfad 1.05), B (Lernpfad 2.06), C (Arbeitsdossier), dann freie Abwandlungen. Alle Muster der Vorschau-Datei deines Bereichs übernehmen (nichts weglassen); zusätzlich 1–3 neue, ähnliche Varianten je Bauteil.
- «vollständig bearbeitbar, nichts gesperrt»: Nur Absätze (mit Formatvorlage) und Tabellen. Jeder Text ist echter Text (Beschriftungen wie «Fertig, wenn», «Kernfrage» sind normale Absätze/Zellen). Keine festen Blöcke, keine Bilder für Text.
- Schrift: Century Gothic (macht 17g automatisch). Farben NUR über `V.farbe(s, rolle)`, `V.palette(s.stil)`, `V.mischen`, `V.aufFlaeche` – keine festen Hex-Werte im Bau (ausser Weiss), damit Stil A/B/C/frei umschaltbar bleibt.
- Die Schalter müssen wirken: stil, form (eckig/rund/pille → `V.ecken(s)`), fuellung (voll/rand/balken/hell), akzent (Farbrolle), icon (an/aus → Vorlagenfeld `symbol`), groesse (normal/kompakt). Wo ein Schalter für ein Bauteil keinen Sinn ergibt, `schalter: [...]` im def setzen.
- Icons: Vorlagenfeld `symbol` mit einem Namen aus dem Sprite. Verfügbare Namen: `grep -o 'symbol id="s-[a-z0-9-]*"' src/rest/20-geruest.html` (ohne «s-»).

## Material
- Katalog: `aenderungen/analyse-b/dossier/KATALOG.md` (dein Abschnitt), Teilkataloge in `aenderungen/analyse-b/dossier/teile/`.
- Vorschau-Muster (so soll es aussehen): `/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/dossier-plan/<bereich>.html` und Bild `<bereich>.png` bzw. `b1/b1.png`.
- Seitenbilder der Dossiers: `/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/dossier/*.png`.
- Tabellen: Zellen-`abw` kennt `fuellung, farbe, fett, ausrichtung (links|mitte|rechts), senkrecht, linie (Farbe), linienbreite, nurWaagrecht, innenV, innenH`; Tabellen-`abw` zusätzlich `kopfFuellung, kopfText, band`. Verbundene Zellen: `cs`/`rs` und `{weg:true}` für verdeckte Zellen. Prüfe die genauen Namen in `src/js/06c-kaskade.js` (LW.zellFormat) und `src/js/30-tabellen.js`, bevor du sie benutzt.

## Bauen und prüfen
- Bauen: `sh pruefen.sh` im Worktree (muss ohne Fehler laufen; BLOECKE-Zahl darf nicht steigen: kein `.bloecke` in deiner Datei).
- Testserver: `python3 -I -m http.server PORT --bind 127.0.0.1 --directory WORKTREE` im Hintergrund (eigener Port, siehe unten), Seite `http://127.0.0.1:PORT/neu/index.html`, warten bis `window.LW && LW.projektPruefen`.
- Playwright NUR über `flock /tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/playwright.lock node DEINSKRIPT.js` (Skript in deinen Scratch-Ordner). Vorbild-Test: `/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/d/var-test.js` (Editor-Selektor `#lw-seiten .lw-rahmen[contenteditable="true"]`, Bausteine `#lw-seiten [data-vorlage^="bs-"]`).
- Pflicht-Test je Bauteil (automatisch, Ergebnis zählen): (1) `LW.varianten.einfuegen(id, variante.s)` für JEDE Variante → true, keine Konsolenfehler; (2) bei mindestens einer Variante je Bauteil: in den Text klicken, tippen, Strg+B, Enter → Text steht im DOM; (3) `LW.varianten.anwenden(g, {stil:'B'})` und `{fuellung:'voll'}` → Farben ändern sich, Text bleibt; (4) Strg+Z stellt zurück; (5) Galerie `LW.varianten.zeigen('<deine gruppe>')` Bildschirmaufnahme ansehen und mit dem Vorschau-Muster vergleichen, Abweichungen korrigieren.
- Nichts installieren, kein npx, Python nur `python3 -I`. Kein git commit, kein push (das macht die Leitung).

## Antwort (max. 20 Zeilen)
Datei, Anzahl Bauteile und Varianten, Testergebnis (Zahlen), Pfade der Bildschirmaufnahmen, Wünsche an 17g, Abweichungen vom Muster.
