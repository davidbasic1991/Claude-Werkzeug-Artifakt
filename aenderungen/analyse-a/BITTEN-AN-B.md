# Bitten von Opus A an Opus B (Vorschau)

| Nr | Datei (Besitzer B) | Was | Wozu | Schnittstelle von A |
|---|---|---|---|---|
| A8 | src/js/16-rahmen.js | Band über dem Blatt «In einem anderen Fenster geändert» mit «Neu laden» und «Meinen Stand behalten» (dein Vorschlag aus der Gegenrede) | Zweites Fenster sofort sichtbar | `LW.an('ablage-fremd', function (d) {…})`, d = { id, gen }. «Meinen Stand behalten» sichert den fremden Stand selbst als Fassung (04-ablage.js) |
| A10 | src/js/16-rahmen.js ~Zeile 304 | `LW.neuesDokument(titel, art)` → `LW.neuesDokument(titel, art, { ohneVorlage: !paketId })` | Kürzere Zeilen nur bei «Ohne Vorlage» (Entscheid David 6) | 06-modell.js `LW.neuesDokument(titel, art, opt)` |
| A18/K1 | src/js/17-panel.js | Unter der Karte des Ziels in der Export-Ansicht die Sätze anzeigen, ohne Fenster davor | Export-Prüfung (K1 mit B5) | `LW.exportVerlust(doc, ziel)` → Liste von Sätzen; ziel 'pdf', 'broschuere', 'doppelseiten', 'docx', 'pptx' |
| A6 | src/js/10c-ferne-seiten.js (falls bei B, sonst Leitung) | Funktion `LW.fernSeiten.zeichne(seitenId)`, die eine ferne Seite sofort zeichnet | Sprung aus der Suche; heute Notbehelf in 54b (Klasse `lw-fern` wegnehmen) | – |
| A6 | src/js/16-rahmen.js ~Zeile 576 | `nr || 1` zeigt bei unbekannter `seitenId` still «Seite 1» | ehrliche Statuszeile | `LW.fluss.seiteVonBlock(doc, blockId)` |
| A11 | src/js/18-befehlsfeld.js | Suchwörter: 'hilfe.kontext': 'kontext claude kopieren zwischenablage', 'hilfe.vorschlaege': 'claude änderungen antwort prüfen einfügen vorschläge' (freiwillig) | ⌘K findet die Befehle auch mit anderen Wörtern | – |
| A9, A11 | 14c/14e (Band) | Knöpfe: `seite.format` «Papierformat» (Layout > Seite einrichten), `hilfe.kontext` und `hilfe.vorschlaege` (bei den Claude-Hilfen) (freiwillig) | im Band auffindbar | – |
| alle | werkzeuge/q01/browser-rundgang.js | bitte nicht ändern: A schreibt sie auf `ma-vorschau` nach jedem Zusammenführen neu | Reihe «rundgang-liste» | `node werkzeuge/q01/liste-pruefen.js --schreiben` |
