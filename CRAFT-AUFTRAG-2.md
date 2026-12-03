# Craft-Auftrag 2: Brücke 35c nachbessern (03.12.2026, Leitung, auf Davids Ja)

**Ziel des Ganzen:** David öffnet seine Lernpfad-Dossiers (HTML) im Lernwerkzeug, bearbeitet sie direkt im gleichen Layout, speichert byte-genau. Du hast die Brücke gebaut; jetzt behebst du ihre Befunde, damit Opus A sich auf Panel, Einfügen und Suchen konzentrieren kann.

**Arbeitsbaum:** dieser Ordner (`.craft/html-original`), **Zweig `craft-ho-bruecke`** (ab `origin/html-original` f45a102+, enthält dein Ergebnis + PDF-Befehl + Fixes der Leitung). Commit auf diesem Zweig, **kein Push, kein PR, kein Merge** – die Leitung holt ab.

**Nur diese Dateien ändern:** `src/js/35c-ho-bruecke.js`, `material-bau/werkzeug/test-ho-bruecke.js`. **Nicht:** 35d/35d-ho.css (Opus B), 35b/35f/35k/35l (Opus A), gemeinsame Dateien, STAND.md. Braucht ein Befund eine Änderung ausserhalb von 35c: nicht machen, im Bericht melden (Datei:Zeile, Vorschlag).

Regeln: CLAUDE.md des Repos, kein npm/npx, nichts installieren, `python3 -I`, Schweizer Schreibweise. Je Befund **zuerst Test rot**, dann Fix, dann grün. Kennzeichnung gemessen/gelesen/vermutet.

## Befunde (aus `aenderungen/html-original/PRUEFLISTE-CRAFT-1.md`, Zeilen am heutigen Stand prüfen)
| Nr | Befund | Erwartet |
|---|---|---|
| 6 | ⌘Z/Y/S/P werden auch in `input`/`textarea`/`[contenteditable]` **der Datei** abgefangen → natives Rückgängig in Notizfeldern geht verloren | In Feldern der Datei ⌘Z/⌘Y bleiben beim Browser; ⌘S/⌘P weiter abfangen (Rückfrage/Hinweis wie heute) |
| 7 | Flut-Grenze 50/s verwirft echte `text`-Botschaften still (Markieren + Löschen über > 50 Knoten) | Keine echte Änderung geht verloren: Textänderungen bündeln (eine Botschaft je Bearbeitung) statt verwerfen; Grenze nur für Botschaften ohne Inhalt. Teil 35d (Toast) meldet B – nur melden, nicht ändern |
| 8 | `wende style` greift nie, weil 35b `<style>` nicht stempelt → Stil lädt immer neu | `<style>`-Elemente in 35c ohne Stempel zuordnen (z. B. n-tes `<style>` in Quelle = n-tes im DOM, nur wenn Anzahl gleich), sonst wie heute neu laden. Test: Stil-Regel ändern → kein Neuladen |
| 12 | Rahmen navigiert weg (Link mit `target=_self`, `location=`) → Verbindung tot, wird nicht erkannt | Erkennen (Port antwortet nicht / `pagehide` meldet sich ab) und an 35d melden (`weg`-Botschaft, die es schon gibt, nutzen); kein stilles Hängen |
| 20 | `document.cookie`, `indexedDB` im Rahmen werfen (sandbox ohne same-origin) | Wie localStorage einen Ersatz im Kompatibilitätsblock: cookie = leerer String, Schreiben ohne Wirkung; indexedDB.open → Fehler-Ereignis statt Ausnahme. Test mit einer Probe, die beides benutzt |

Dazu prüfen (aus AUFTRAG-OPUS-A-2, Teil 35c): K1 (Skript-Text nicht bearbeitbar), K3 (fremde Botschaften, Nonce) – im Browser mit deinem CDP-Weg (Testserver `sh werkzeuge/testserver.sh 8941`, nur dieser Port) an allen `ho-proben/*` und den neuen `ho-proben/schwer-*`, **falls** schon auf dem Zweig (sonst nur ho-proben). Konsole leer.

## Fertig
- `node material-bau/werkzeug/test-ho-bruecke.js` GRÜN, `sh pruefen.sh` OK, `sh werkzeuge/q01/alle-tests.sh` GRÜN (W4 im Rundgang ist alt, nicht beheben).
- Bericht `aenderungen/html-original/CRAFT-BERICHT-2.md`: je Befund rot→grün mit Beleg, geänderte Zeilen, Gemeldetes für andere Dateien. Dann Commit auf `craft-ho-bruecke`.
