# HTML-Original bearbeiten (wie Dreamweaver) – Bauplan fürs Lernwerkzeug, Fassung 2

> Überarbeitet am 02.12.2026 nach dem Prüfbericht `Pruefbericht-Bauplan-HTML-Original-2026-12-02.md` (Befunde K1–K6, M1–M27). Die Fassung 1 bleibt unverändert daneben. Jede Änderung gegenüber Fassung 1 trägt den Befund in Klammern, z. B. (K1).
>
> **Für die ausführenden Agenten:** Pflicht-Skill `superpowers:subagent-driven-development` oder `superpowers:executing-plans`. Leitung = die Sitzung, die diesen Plan ausführt; sie prüft jedes Ergebnis selbst.

**Ziel (unverändert):** Jede HTML-Datei von David öffnet sich im Lernwerkzeug genau wie im Browser (mit ihrem eigenen Skript), lässt sich direkt bearbeiten, wird byte-genau gespeichert (nur die geänderte Stelle ändert sich) und ergibt in der Mac-App ein PDF mit ausfüllbaren Feldern.

**Architektur:** Die Datei bleibt das Original (Feld `dateitext`, nicht `quelle`, weil `quelle` bei `htmldossier` den Dateinamen meint (M16)). Für die Ansicht bekommt eine Kopie Kennungen `data-lw-q` und läuft in `iframe sandbox="allow-scripts"`. Die Brücke steht als erstes Skript im `<head>`, lässt das Netz offen wie im Browser (D11), setzt einen Kompatibilitätsblock (M17) und spricht mit dem Werkzeug **nur über einen `MessageChannel`-Port mit Nonce** (K3). Änderungen werden **als Unterschied je Textknoten** gemeldet und mit parse5-Positionen in `dateitext` eingesetzt (K1, M1). Rückgängig speichert Unterschiede, nicht ganze Texte (M13). PDF: Die Mac-App misst die Feldlage in einem eigenen Chrome-Lauf (`--dump-dom`, 1400 px) und druckt in einem zweiten (K5); die Felder baut ein 1:1-Port von `schreiben.py`/`auswahl.py` (K6).

**Technik:** Lernwerkzeug-Module (`src/js/*.js`, globales `LW`), parse5 8.1.1 (MIT) als `lib-neu/parse5.js` (IIFE, 176 117 B, Bau gemessen), pdf-lib aus `original/lib` (Version laut Kommentar 1.17.1), `claude.use('desktop')`, Google Chrome headless.

## Grundlage

Siehe Fassung 1 und Prüfbericht Abschnitt 2. Bestätigt: byte-genaues Einsetzen, Kern-Test 22/22 mit echtem Bündel, Chrome-PDF in der Mac-App, Umbruch LS 2.08. Nur behauptet (vor Gate 0 neu belegen, als Datei im Beleg-Ordner): Lauf im Artefakt-Rahmen, Dreamweaver-Vergleich, Messung-1-Zeiten.

## Erwogene Alternativen (geändert)

| Frage | Verworfen | Gewählt |
|---|---|---|
| Botschaften | `postMessage` an `window` + Prüfung `e.source` (Datei-Skript kann fälschen, K3) | `MessageChannel`-Port, Nonce je Ladevorgang, nur Zahlen und geprüfte Texte |
| Wie fein speichern? | Textliste des ganzen Elements (Skript-Text landet in der Datei, K1); ganzer Knoten neu (Entitäten ändern sich, M1) | nur geänderte Textknoten, darin nur der geänderte Abschnitt; Entitäten und Zeilenenden ausserhalb bleiben |
| Rückfall bei geändertem Aufbau | Rahmen-HTML automatisch per `ersetzeInnen` (löscht Tabellenzeilen, K2) | Abbruch mit Meldung; Strukturänderung nur über Code-Feld; bei Bauart B nie |
| Feldlage messen | im Rahmen des Werkzeugs (K5) | eigener Chrome-Lauf wie Studio (`chrome.py`, `kette.py`) |
| Felder bauen | pdf-lib-Form-API mit Standardwerten (K6) | Widget-Einträge direkt wie `schreiben.py`/`auswahl.py` |
| Rückgängig | 200 ganze Texte (≈ 2,1 GB, M13) | Liste `{start, alt, neu}` |
| Paged.js | «zerstört Design» | ohne angepasstes CSS wird der Seitenrahmen nicht pro Seite wiederholt (3 Läufe); eigener Umbruch bleibt |

## Bauarten (korrigiert)

| Bauart | Merkmal | Anzahl | Umbruch | Felder im PDF |
|---|---|---|---|---|
| A Lernpfad | `section.page` mit `.faden2` als **direktem Kind** | ≤ 139 Dateien mit `faden2`, viele Kopien; Zahl echter Dossiers in Task 0.4 | eigener Umbruch (Etappe 5) | ja |
| A-L Lösungsdatei | `section.page` ohne `.faden2` (`*-loesungen.html`) | Task 0.4 | nur Überlauf anzeigen (M11) | ja |
| B Skript-Seiten | Skript baut Seiten (Modelllektion) | 2 | macht die Datei selbst | ja |
| C feste Seiten | `div.page` ohne Skript | 22 | nur Überlauf anzeigen | ja |
| D/E/F ohne Seiten | lange Seiten | ~1570 (≈ 90 %) | keiner | **nein, Hinweis** (D8, M24) |

## Global Constraints (ergänzt)

- Wie Fassung 1 (Arbeitsbaum `.worktrees/html-original` ab frischem `origin/main`, nie im Hauptordner, Repo-Regeln, kein `npx`, `python3 -I`, keine Lizenz in der Oberfläche, Schweizer Schreibweise).
- Neue Module in `src/REIHENFOLGE.json`; danach `sh pruefen.sh` und **`node werkzeuge/q01/liste-pruefen.js --schreiben`** (nicht von Hand in `browser-rundgang.js`).
- Belege jeder Messung als Datei in `aenderungen/html-original/belege/` (Ausgabe, Befehl, sha der Eingabe). Keine Pfade in fremde Temp-Ordner (Prüfbericht 2.4).
- Mitarbeiter: Opus A und Opus B arbeiten auf eigenen Zweigen (`ho-quelle`, `ho-umbruch`), Craft Anything in eigenem Arbeitsbaum (`.craft/html-original`, Zweig `craft-ho-ansicht`) nach `.craft/gemeinsam.md`. Zusammenführen nur durch die Leitung.

## Entscheide von David (03.12.2026, alle getroffen)

| Nr | Frage | Entscheid |
|---|---|---|
| D1 | parse5 bündeln: `npm i parse5@8.1.1 esbuild` im Scratchpad | **Ja, installieren** (nicht im Projekt) |
| D2 | Beim Öffnen einer HTML-Datei immer fragen, «Original bearbeiten» empfohlen | **Ja** |
| D3 | «Original 1:1» aus dem Dialog nehmen (bestehende Dokumente öffnen weiter) | **Ja** |
| D4 | Mac-App: «Speichern» ersetzt die Originaldatei (je Datei einmal bestätigen, Sicherung vorher) | **Ja** |
| D5 | Umbruch **beim Fertigstellen** (Esc, Klick daneben, 1 s Ruhe), Text + Umbruch = ein Rückgängig-Schritt, dazu Knopf «Umbruch prüfen» (M12) | **Ja** |
| D6 | Zweig nach jeder Etappe hochladen, PR am Schluss, `main` nur nach Abnahme | **Ja** |
| D7 | Auswahlfelder (Radio) im PDF? (K6, Entscheid 7.11.) | **Nein, Kästchen statt Auswahl**; `radio` → Kästchen je Option |
| D8 | Dateien ohne Seiten (D/E/F) | **PDF ohne Felder, mit Hinweis**; Markierungslauf später als eigene Etappe |
| D9 | Kürzen/Löschen beim Umbruch (M10) | **Nur Werkzeug-Seiten** (`data-lw-auto="1"`) zurückbauen; Davids eigene Seiten nie |
| D11 | Netz in der Ansicht (M18) | **Immer erlauben** – Ansicht wie im Browser, keine Netz-Sperre |
| D12 | Opus A/B | **Opus A = Mitarbeiter 1, Opus B = Mitarbeiter 2** (wie `aenderungen/PROMPT-VORSCHAU.md`) |
| D13 | Neu auf «nicht drin» vorgeschlagene Punkte | **Drin:** CSS-Regeln in `<style>` bearbeiten, neue Elemente einfügen, Suchen und Ersetzen. **Bleiben draussen:** Kopf-Daten, Mehrfachauswahl, Fassungen, Seitenzahlen in Lösungsdateien (nur Hinweis) |
| D14 | Netz beim PDF-Druck (Chrome) | **Erlaubt** (wie die Ansicht, D11): kein `--host-resolver-rules`; Entscheid David 03.12.2026 |

## Drin / nicht drin (ergänzt, nichts gestrichen)

**Drin:** wie Fassung 1 (Öffnen, Live-Ansicht mit eigenem Skript, Text ändern, Eigenschaften, Code des Elements, Herkunft, löschen/duplizieren/**verschieben**, **Bild ersetzen**, Rückgängig, byte-genau speichern, Sicherung, Umbruch A, Überlauf-Anzeige, PDF mit Feldern in der App, HTML herunterladen) **plus:** Umbruch beim Kürzen für Werkzeug-Seiten (D9), Überlauf-Anzeige für Lösungsdateien, Kompatibilitätsblock (Speicher, `print`, `#`-Links), relative Dateien in der Mac-App als `data:` nur in der Ansicht, Liste «fehlende Dateien» im Browser, Prüfungen des Studios am fertigen PDF, Tastaturweg (Pfeile im Elementpfad, Taste «Text bearbeiten»), **CSS-Regeln in `<style>` bearbeiten (Task 4.2), neue Elemente einfügen (Task 4.3), Suchen und Ersetzen im Quelltext (Task 4.4)** (D13).

**Nicht drin (von David am 03.12.2026 bestätigt):** wie Fassung 1 (PDF im Browser, Lesezeichen aus `data-lz`, Tabellen teilen, Umbruch Bauart C, Word/PowerPoint/InDesign, Prüfregeln, Formatvorlagen, Dokument-Tab, Bildbearbeitung, Safari/Windows, gleichzeitiges Arbeiten, Umbau «Original 1:1») **plus:** Felder für Dateien ohne Seiten (D8, PDF mit Hinweis); Auswahlfelder (D7, dafür Kästchen); Kopf-Daten (`title`, `meta`); Mehrfachauswahl; Fassungen für diese Art; Seitenzahlen in Lösungsdateien nachführen (nur Hinweis); Netz-Sperre in der Ansicht (D11).

---

## Etappe 0: Vorab-Proben (Leitung, Haiku, David)

### Task 0.1: parse5 als eine Datei (Sonnet, nach D1) – wie Fassung 1, ergänzt
- [ ] Bündeln, Prüfen in Node, Gegenprobe gegen npm-Fassung (Modelllektion, LS 2.08, ls105).
- [ ] **Neu:** Ladetest im Lernwerkzeug: `LW.ladeSkript('lib/parse5.js')` in `sh werkzeuge/testserver.sh 8931` → `window.parse5.parse` vorhanden. Fehlermeldung im Modul nennt `lib/parse5.js` (Pfad in `neu/`).
- [ ] Beleg: `aenderungen/html-original/belege/0.1-parse5.md` (Befehle, sha256, Ausgaben).

### Task 0.2: Rahmen mit Skript – im Artifact **und** in der Mac-App (Leitung + David)
- [ ] Probeseite mit `iframe sandbox="allow-scripts"`, `srcdoc` = Musterdatei mit Inline-Skript, `data:`-Bild, relativem Bild, Google-Font-Link, `#`-Link, `localStorage`, `window.print()`, `history.pushState`.
- [ ] Messen und als Datei festhalten: Konsole (CSP-Fehler), läuft das Skript, kommt der `MessageChannel`-Port an, bleibt ein Klick auf `#`-Link im Rahmen, Fokus/Tastatur, Doppelklick, `contenteditable="plaintext-only"`.
- [ ] Dasselbe in der Mac-App (Test-Artifact). Ergebnis entscheidet über den Kompatibilitätsblock in Task 2.1. Sperrt die CSP des Artifacts oder der Mac-App Netz-Inhalte trotz D11 (Schriften, CDN), meldet die Leitung das David, bevor gebaut wird.

### Task 0.3: Mac-App-Probe erweitern (Sonnet baut, David führt aus) – ergänzt
- [ ] wie Fassung 1 (osascript, 5,3 MB lesen/schreiben, Chrome-PDF 149 Seiten mit Zeit).
- [ ] **Neu:** `Object.keys(desktop.fs)`, `Object.keys(desktop.childProcess)` (gibt es `rename`, `execFile`, `spawn`?); Chrome mit `--dump-dom --window-size=1400,2000` liefert DOM; Abbruch bei osascript (Exit 1 → `null`); Dateiname mit `'`, `$`, Leerzeichen.
- [ ] Ergebnisse als Datei speichern, nicht nur melden (Prüfbericht 2.2).

### Task 0.4: Inventar (Haiku; breite Durchsuchung von `~/Desktop/BFS` braucht Davids Freigabe)
- [ ] Bauart je Datei nach den Regeln oben, getrennt: echte Dateien / Kopien (`_test`, `alt`, `Archiv`, gleicher sha).
- [ ] Zeichensatz: `Buffer.from(bytes.toString('utf8')).equals(bytes)` je Datei, BOM, CRLF.
- [ ] Feldarten: `textarea`, `input[type=text|checkbox|radio]`, `div.ampelpick`, `data-feld`, `contenteditable`.
- [ ] Seiten-Ids aller Lernpfad-Dateien (für Task 5.1).
- [ ] Skript-Verhalten: `localStorage` ohne try/catch, `window.print`, `pushState`, `confirm`, relative Dateien, Netz.

**Gate 0:** Leitung legt David die Ergebnisse vor. Weiter nur mit OK.

---

## Etappe 1: Quelle (Opus A, Zweig `ho-quelle`)

### Task 1.1: `35b-ho-quelle.js` – Grundlage `Belege/kern-probe/src/js/35b-ho-quelle.js`, mit diesen Änderungen

**Files:** wie Fassung 1 (Modul, `test-ho-quelle.js`, Musterdateien `ho-proben/*`), dazu `ho-proben/skript-text.html`, `ho-proben/tabelle-geteilt.html`, `ho-proben/crlf.html` (mit CRLF), `ho-proben/bom.html` (mit BOM).

**Interfaces (geändert/neu):**
```
LW.hoQuelle.analysiere(src) -> Analyse { src, el[] }   // el ohne Doppelte: gleiche startOffset nur einmal (M2)
LW.hoQuelle.stempel(a, praefix) -> string              // Attribut 'data-lw-q-<praefix>' (Zufall je Sitzung), nie in script/style/template-Inhalt (M4)
LW.hoQuelle.textknoten(a, q) -> [{ i, wert, s, e }]    // gleiche Regel wie die Brücke: ohne script/style/template (Befund 18)
LW.hoQuelle.ersetzeText(a, q, i, vorher, nachher) -> string | { fehler }
    // fehler 'skript', wenn vorher ≠ Quellwert (K1); ersetzt nur den geänderten Abschnitt,
    // Entitäten und U+00A0 ausserhalb bleiben wörtlich (M1); CRLF bleibt CRLF (M1);
    // in script/style/xmp/noscript/iframe/noembed/noframes/plaintext: { fehler 'rohtext' } (M5)
LW.hoQuelle.ausschnitt(a, q) -> string                 // src.slice(start, ende) – für Duplizieren/Verschieben/Code (M6)
LW.hoQuelle.verschiebe(a, q, zielQ, wo) -> string      // = ausschnitt + entferne + fuegeEin in einem Schritt (M6)
LW.hoQuelle.ersetzeInnen / ersetzeAussen / fuegeEin / entferne   // wie Fassung 1; Void/selbstschliessend: anfang/ende/ersetzeInnen → { fehler 'void' } (M5)
LW.hoQuelle.setzeAttribut(a, q, name, wert)            // ersetzt nur den Wert; Quellname und Anführungszeichen bleiben (M5)
LW.hoQuelle.sucheText(a, text)                         // Leerraum und U+00A0 vereinheitlicht, gleiche Mindestlänge (klein)
LW.hoQuelle.rohtext(a, q) -> { s, e, text }            // Inhalt eines <style> (für Task 4.2), Positionen in src
LW.hoQuelle.ersetzeBereich(a, s, e, neu) -> string     // Ausschnitt innerhalb src ersetzen (CSS-Regel, Suchen/Ersetzen)
LW.hoQuelle.suche(a, muster, { gross, ganzesWort, nurText }) -> [{ s, e, q, art: 'text'|'attribut'|'css'|'code' }]   // Task 4.4
LW.hoQuelle.patch(alt, neu) -> { start, alt, neu }     // für Rückgängig (M13)
LW.hoQuelle.wendePatch(src, p, rueckwaerts) -> string
LW.hoQuelle.ausserhalb(alt, neu)                       // wie Fassung 1
// ohneStempel entfällt für die Quelle: gespeichert wird immer a.src (M4)
```

- [ ] **Step 1 Tests (rot):** alle 22 Fälle aus Fassung 1 (angepasst an die neuen Namen) **plus** die 16 fehlenden Tests aus dem Prüfbericht (Sonnet-Gutachten Etappe 0–1, Abschnitt 19): Entität bleibt im Knoten; Skript-Text → `fehler 'skript'`; geteilte Tabelle löscht nie Zeilen; Formatierungs-Klon eindeutig; vorhandenes `data-lw-q` und Muster im Text bleiben; CRLF/BOM; Rohtext-Elemente; Void; `setzeAttribut` mit `CLASS`, `viewBox`, `'…'`, `<a href=x/>`; `<pre>`/`<textarea>` mit Zeilenumbruch am Anfang; Mehrfachänderungen + Rückgängig = Ursprung byte-gleich; verschiebe.
- [ ] **Step 2–4:** Modul anpassen, `node material-bau/werkzeug/test-ho-quelle.js` GRÜN, `sh werkzeuge/q01/alle-tests.sh` GRÜN.
- [ ] **Step 5 (Leitung lokal):** echte Kopien Modelllektion, LS 2.06, LS 2.08, `ls105-built.html`: je 20 Zufallsänderungen **aller Arten** (`ersetzeText` mit `&`, `<`, U+00A0, Emoji, Entität; `setzeAttribut`; `entferne`; `fuegeEin`; `verschiebe`), Bytes ausserhalb = 0 ohne `Math.max(0,…)` (Prüfbericht 2.4); Analyse 5,3 MB < 300 ms.
- [ ] Beleg-Datei, Commit, Push Zweig.

---

## Etappe 2: Ansicht und Text bearbeiten (Craft Anything, Arbeitsbaum `.craft/html-original`)

Auftrag an Craft über `rebuild_start` mit `project_folder` = Arbeitsbaum, `existing: "edit"`, Regeln aus `.craft/gemeinsam.md`, Vorbild im Verhalten: Dreamweaver (Live-Ansicht, Eigenschaften, Code des Elements), nicht dessen Code (WebWerk zeichnet ohne Skripte, nicht byte-genau). Start erst, wenn Etappe 1 in `main` oder als Zweig bereitsteht.

### Task 2.1: Brücke `35c-ho-bruecke.js` (geändert)
- Liefert `LW.hoBruecke.einsetzen(html, { nonce, praefix })`: als **erstes** in `<head>`: **keine Netz-Sperre** (D11: Ansicht wie im Browser; Schriften und Skripte aus dem Netz laden, die Datei kann auch Daten senden – bewusst so entschieden), Kompatibilitätsblock (Ersatz `localStorage`/`sessionStorage` im Speicher, `pushState`/`replaceState` ohne Wirkung, `window.print` → Botschaft `drucke`, Klick auf `a[href^="#"]` → `scrollIntoView`, andere Links abfangen) (M17), dann das Brückenskript, das seinen eigenen `<script>`-Knoten entfernt.
- **Kanal (K3):** Brücke erzeugt `MessageChannel`, sendet einmal `{lw:'ho', art:'port', nonce}` mit `port2` an `parent`; das Werkzeug nimmt nur den ersten Port mit passender Nonce, danach nichts mehr über `window`.
- **Botschaften (geändert):** `bereit` (Seiten, Überlauf), `wahl` (q, Kette, Tag, Text ≤ 120, Rechteck, `anzahl` = wie oft q im DOM (M3)), **`text` `{ q, i, vorher, nachher }`** statt Textliste (K1), `fertig`, `taste` (nur z/Z direkt; s/p → Rückfrage im Werkzeug), `drucke`, `messung`. Werkzeug → Rahmen: `bearbeite`, `markiere`, `messe`, `wende` (Patch für die Live-Ansicht).
- **Regeln:** Brücke führt den angeklickten Knoten selbst, nicht `querySelector` (M3); Momentaufnahme der Textknoten bei `bearbeite`; bearbeiten nur, wenn `anzahl === 1` und der Teilbaum unverändert vom Skript ist, sonst Meldung «Kopie» / «vom Skript erzeugt»; `contenteditable="plaintext-only"`, Einfügen nur als Text; MutationObserver: verschwindet das Element, erst Unterschied senden, dann `fertig`; 400-ms-Bündelung vor `fertig`/`taste`/Neuladen leeren.
- **Werkzeug prüft:** q ganzzahlig in `1…el.length`, `tag` `/^[a-z][a-z0-9-]*$/`, Längen begrenzt, höchstens 50 Botschaften/s; Daten aus dem Rahmen nur über `ui.el({text})`.
- Tests `test-ho-bruecke.js`: Einsetzen vor allem anderen im `<head>`, Skript gültig, keine CSP-Meta eingefügt (D11), Nonce geprüft, fremde Botschaft ohne Port wird verworfen.

### Task 2.2: Ansicht `35d-ho-ansicht.js` + `src/css/35d-ho.css` (geändert)
- Schnittstellen wie Fassung 1, aber `ausText → Promise<{ doc, stand }>` (wie `htmlDossier`), Feld `dateitext`, Rückgängig als Patch-Liste (M13), `aendere(titel, patch)`.
- **Hülle mit eigener rechter Spalte für das Element-Panel** (K4): Flex `rahmen | aside`, nicht über `#lw-zone-rechts`.
- Ansicht nachführen: Text = schon im Rahmen; Eigenschaften/Löschen/Verschieben/Rückgängig = Botschaft `wende` an die Brücke, bei Bauart B oder Fehler neues `srcdoc` mit Rollposition (M15-Folge).
- Speichern über `LW.ablage` in Stücken an Elementgrenzen mit Inhalts-Hash (M14); bei Dateien über Browser-Grenze schon beim Öffnen melden.
- Relative Dateien: Browser → Liste «fehlende Dateien» im Panel; Mac-App → `LW.hoDatei` liest sie, Ansichtskopie bekommt `data:`-Adressen, `dateitext` bleibt (M19).
- Bauart-Erkennung nach der Tabelle oben.

### Task 2.3: Einbinden (Leitung) – ergänzt
- `16-rahmen.js:292` Weiche, `:252` sichern, `:786` ungespeichert, **`:234` wegnehmen**, **`:663` Stand-Anzeige auch für `ho-stand`** (M15).
- **`16c-tabs.js:6, 42, 252, 297`, `06-modell.js:154`, `13g-hilfslinien.js:81, 135`, `17f-einstellungen.js:90`, `63h-fuellung-menue.js:19`:** `htmloriginal` wie `htmldossier` ausnehmen (M15).
- `41-bibliothek-plus.js:169` Beschriftung, `16-rahmen.js:454` Karte, `REIHENFOLGE.json`, Liste neu schreiben.
- [ ] Browser (Leitung): wie Fassung 1, dazu: Klick auf Tabellen-Kopie → «Kopie», nichts gespeichert; Text in `.toc-p` → «vom Skript erzeugt»; `cmp` nach Speichern: nur die Stelle.

**Gate 2 (David):** wie Fassung 1.

---

## Etappe 3: Mac-App – Datei am Ort (Sonnet)

### Task 3.1: `35e-ho-datei.js` (ergänzt, M26)
- `lese`: `TextDecoder('utf-8', { ignoreBOM: true, fatal: true })`; ungültiges UTF-8 → ablehnen mit Meldung.
- `schreibe`: sha auf der Platte prüfen; Sicherung aus den **Bytes der Platte**, Name mit Zeitstempel + sha, zurücklesen; dann Temp-Datei im selben Ordner, zurücklesen, sha prüfen, `rename` (falls in Task 0.3 vorhanden, sonst `mv` per `execFile`); danach `dateiSha` neu.
- Befehle nur mit `execFile`/Argumentliste oder Funktion `q()` (POSIX-Einfachquote) aus der Probe; Tests mit `a'b`, `$(x)`, Backtick, `"`, `;`, Zeilenumbruch.
- osascript: Ausgabe trimmen, Abbruch → `null`.
- Browser-Weg (`48-import-html.js`, `H.dekodiere`): `ignoreBOM`, bei Rückfall auf windows-1252 warnen (M26).

**Gate 3 (David):** wie Fassung 1.

---

## Etappe 4: Eigenschaften, Code, Herkunft, Elemente (Craft Anything, nach Etappe 2)

### Task 4.1: `35f-ho-panel.js` (geändert)
- Panel in der eigenen Spalte der Hülle (K4). Wird es zusätzlich über `LW.bereiche.registriere` angeboten: `name`, `symbol`, `prio` setzen und `LW.melde('bereiche-neu', { id: 'ho-element' })` senden (wie `17d-bereich-auswahl.js:407`).
- Inhalt wie Fassung 1; Duplizieren/Verschieben über `ausschnitt`/`verschiebe` (M6), Bild ersetzen über `setzeAttribut(src)` mit `data:` (M6), Code-Feld = `ausschnitt` → `ersetzeAussen`.
- **Tastaturweg:** Pfeile im Elementpfad (Vorfahr/Kind/Geschwister), Enter = Text bearbeiten; Live-Region mit dem gewählten Pfad.
- Tests mit Attrappen, Browserprüfung wie Fassung 1.

### Task 4.2: CSS-Regeln in `<style>` bearbeiten (D13) – Logik Sonnet `35j-ho-css.js`, Oberfläche Craft im Panel
- **Logik:** CSS-Leser mit Positionen auf dem Text aus `LW.hoQuelle.rohtext` (Regeln, Selektoren, Eigenschaften, `@media`, `@page`, Kommentare überspringen); `LW.hoCss.regelnFuer(analyse, q)` = Regeln, deren Selektor das gewählte Element trifft (Abgleich im Rahmen per `element.matches(selektor)`, Ergebnis als Liste von Regel-Nummern über die Brücke); `LW.hoCss.setze(analyse, regel, eigenschaft, wert | null)` → nur dieser Ausschnitt über `ersetzeBereich`, Einzug und Zeilenstil der Regel bleiben.
- **Oberfläche:** Abschnitt «Stil-Regeln» im Element-Panel: Regeln, die das Element treffen (Selektor, Herkunft `<style>` Nr. n, Zeile), Eigenschaften ändern/neu/entfernen, neue Regel für die Klasse des Elements anlegen (am Ende des letzten `<style>`).
- Nur `<style>` in der Datei; externe CSS-Dateien und `style`-Attribute nicht hier (Attribut bleibt in Task 4.1).
- Tests: `test-ho-css.js` mit Kommentaren, `@media`, verschachtelten Klammern in Strings, `!important`, Bytes ausserhalb der Regel = 0; Browser: Klasse `.band` ändern → alle Bänder ändern sich, `cmp` = nur die Regel.

### Task 4.3: Neue Elemente einfügen (D13) – Craft (Oberfläche), Quelle über `fuegeEin`
- Menü «Einfügen» im Panel: Absatz, Überschrift (h2–h4), Liste, Bild (Datei → `data:`), Tabelle (Zeilen × Spalten), Trennlinie, Element aus Zwischenablage (nur HTML-Text, geprüft mit parse5).
- Ort: vor / nach / am Anfang / am Ende des gewählten Elements (Void → nur vor/nach).
- Klassen: Vorschlag aus dem Nachbarelement gleicher Art (z. B. `p.ww-p` im Lernpfad), damit das Design der Datei greift.
- Tests: Quelle nach Einfügen enthält genau den neuen Ausschnitt; Ansicht zeigt ihn nach `wende`; bei Bauart A danach Umbruch (D5).

### Task 4.4: Suchen und Ersetzen (D13) – Logik Opus A (`LW.hoQuelle.suche`), Oberfläche Craft
- Felder «Suchen», «Ersetzen durch», Schalter Gross/Klein, ganzes Wort, Bereich: nur sichtbarer Text / auch Attribute / auch CSS / ganzer Quelltext.
- Treffer-Liste mit Ort (Seite, Element, Ausschnitt), Klick springt hin und markiert (`markiere`).
- Ersetzen einzeln oder alle; «alle» = ein Rückgängig-Schritt; Treffer in Skript-Text (vom Skript erzeugt) werden angezeigt, aber nicht ersetzt (K1).
- Tests: Entitäten (`&amp;` findet «&»), U+00A0, Umlaute; Ersetzen in Text ändert nur die Treffer-Bytes.

---

## Etappe 5: Umbruch für Lernpfad-Seiten (Opus B, Zweig `ho-umbruch`)

### Task 5.1: `35g-ho-umbruch.js` (neu gefasst, M7–M12)
- **Ablauf:** messen (Rahmen) → planen → als Patches anwenden → Ansicht nachführen → messen, bis kein Überlauf (höchstens 5 Runden). Schritte absteigend nach Position anwenden oder nach jedem Schritt neu analysieren.
- **Messung erweitert:** je Seite `platz` (Oberkante `.faden2` − Oberkante erster Fluss-Block), je Block `h` **inkl. `margin-bottom`**, Rolle; Überlauf = Unterkante des letzten sichtbaren Elements inkl. Schluss-Blöcke > Oberkante `.faden2` (M9).
- **Rollen wie Prototyp:** fest = `.thumbs .faden2`; Kopf = `.band .lzbar .kopf .ww-top .opener h1`; Schluss = `.thsrc .thfoot .goto` (+ `.key .back` nach Inventar 0.4); Rest Fluss. Beschriftung `p.ww-cap` bleibt bei der Tabelle unmittelbar **davor** (LS 2.08, Seite `w1`: Tabelle → Beschriftung; korrigiert 03.12.), Überschrift beim folgenden Block (M9).
- **Seiten-Ids (M8):** Fortsetzung = folgende `section` mit Id = **Grundname der Kette + genau ein Buchstabe b–z** (z. B. `k1` → `k1b`, `k1c`, `k1d`; auch nicht fortlaufende Buchstaben: `t2w4w` ist Fortsetzung von `t2w4`, Entscheid David 03.12.); neue Id = **Grundname + nächster freier Buchstabe** (`k1` → `k1e`, nicht `k1de`; korrigiert 03.12.); Test mit allen 37 Ids aus LS 2.08 (`glossar/glossarb`, `t1s/t1sb`, `lit`, `toc`, `cover`).
- **Neue Seite:** Quelltext von `.thumbs`/`.faden2` der Vorlage 1:1 (über `ausschnitt`), `.band` mit `.ref` → «Fortsetzung», `section`-Attribute ausser `id/class/data-lz`, Marke `data-lw-auto="1"`.
- **Zurückziehen (D9):** wird Text kürzer, Blöcke von Folgeseiten mit `data-lw-auto` zurückholen; leere Werkzeug-Seiten entfernen; Davids eigene Seiten nie.
- **Nummern:** ein Durchgang; nur Zahl nach «S. »/«Seite » und rein numerische `a.pl`; Familienzähler «Seite n von …» getrennt neu zählen (Befund 4.6).
- **Ohne `.faden2`:** Lösungsdatei/Titelseite = nur Überlauf melden (M11). Nach jedem Umbruch Hinweis «Seitenzahlen in der Lösungsdatei prüfen».
- **Felder:** Warnung, wenn ein verschobenes Feld in einer schon verteilten Datei liegt (Eingaben der Lernenden hängen an Seite + Index).
- **Schrift:** vor dem Schreiben `document.fonts.check`; fehlt die Schrift, nicht umbrechen, Meldung.
- Tests: erfundene Messungen (wandern, neue Seite, Schluss bleibt, Überschrift/Beschriftung wandert mit, Zurückziehen, Ids); **Nullprobe** (unveränderte Datei → keine Schritte); **Wiederholung** (zweiter Lauf → keine Schritte).
- [ ] Browser (Leitung): LS 2.08 Seite 13 ×3 (wie Messung 3), LS 2.06, Kürzen, Fall `glossar`, Fall `t1s`, Seite mit Notizfeld, Bild-Seite; ⌘Z = Ursprung (`cmp`); **Zeitmessung** Messen + Anwenden + Neuaufbau für LS 2.08 und `ls105-built.html` (M12).

---

## Etappe 6: PDF mit Feldern (Mac-App, Sonnet)

### Task 6.1: `35h-ho-felder.js` – 1:1-Port von `schreiben.py` und `auswahl.py` (K6, M21–M23)
- Widget-Einträge direkt bauen (nicht Form-API-Standardwerte):
  - **Textfeld:** `FT Tx`, mehrzeilig (Ff 4096), Rechteck px × 0,75, **dann** Einzug 3/2 pt (nur Textfelder), Runden auf 2 Stellen, Mindesthöhe 4 pt; `DA "/Helv 10 Tf 0 g"`, `Border [0 0 0]`, `MK` leer, leeres Erscheinungsbild `/Tx BMC EMC`, `F 4`.
  - **Kästchen:** `MK << /CA (8) >>`, `DA "/ZaDb 0 Tf 0 g"`, `Border [0 0 0]`, `V /Off`, `AS /Off`, `F 4`; Aussehen `/Yes` = zwei Linien von 0,2·b/h bis 0,8·b/h, 1,3 pt; `/Off` leer; alten `/D`-Zweig entfernen (`schreiben.py:10-11, 29, 45-57`).
  - **Radio:** nur nach D7; sonst `radio` → Kästchen.
  - **AcroForm:** `NeedAppearances true`, `DA "/Helv 10 Tf 0 g"`, `DR << /Font << /Helv … /ZaDb … >> >>` (`schreiben.py:72-75`); je Seite `/Tabs /R`.
- **Namen:** `data-feld` vorhanden → dessen Wert; sonst `<seiten-id>-fNN` (NN je Seite, `.` → `_`); Doppelte vorab melden.
- **Reihenfolge:** Kopie von `pruefungen.py:560-583` (Mitte absteigend, gleiche Zeile mit Anker und grösserer Höhe, dann x0); Widgets in dieser Reihenfolge anlegen.
- **Seitengrösse je Seite** aus der MediaBox des Chrome-PDFs (Ursprung beachten, Querseiten).
- **`LW.hoFelder.pruefe(pdfBytes, feldliste)`:** Port der Studio-Prüfungen: Seitenzahl, Feldzahl, Namen, Textfelder 10 pt + mehrzeilig, Kästchen mit On-Erscheinungsbild, `/Tabs`, Reihenfolge, Lage in der MediaBox ±0,5 pt, A4 hoch/quer ±0,5 mm, keine Type3-Schrift, Links auf echte Seite.
- Tests in Node mit pdf-lib; Gegenprobe: dieselbe Musterdatei mit Studio (`pruefungen.py`, Leitung) und Lernwerkzeug → gleiche Feldliste.

### Task 6.2: `35i-ho-pdf.js` (geändert, K5, M20, M25)
- **Lauf 1 Messung:** Arbeitsdatei mit eingespritztem Messskript (wie Studio-Druckhülle), `--dump-dom --window-size=1400,2000`, Ergebnis aus `<pre id="BSLAGE">`; Koordinaten relativ zum n-ten Seitenelement, `zoom`/Transform herausgerechnet.
- **Lauf 2 Druck:** Arbeitsdatei ohne Messskript, `--headless=new --no-pdf-header-footer --virtual-time-budget=30000 --no-first-run --no-default-browser-check --disable-background-networking --disable-component-update --disable-sync --disable-extensions --host-resolver-rules="MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"`, **frisches Profil je Lauf**, danach löschen; Prozess bei Zeitablauf samt Kindern beenden.
- **Kein `<base>`**: Arbeitsdatei versteckt im Ordner des Originals; Datei-Adresse je Teil kodiert.
- Seitenzahl Messung = Seitenzahl PDF, sonst keine Felder + Meldung. Bauart D/E/F: PDF ohne Felder, Hinweis (D8).
- Nach dem Setzen `LW.hoFelder.pruefe`; Schriftliste (Type3, nicht eingebettet) melden; `TU` je Feld aus Beschriftung/`aria-label`.

**Gate 6 (David + Leitung):** Modelllektion (mit 6 Querseiten) und LS 2.08: Seitenzahl, `pruefe` grün, Felder in Vorschau **anklicken, speichern, neu öffnen** (Kästchen), Tab-Reihenfolge; Bildvergleich Chrome-PDF des unveränderten Originals vs. Pipeline-PDF (`pdftoppm -r 100`, Studio `vergleich.py`), nicht Ansicht vs. PDF; Inhaltsverzeichnis-Links springen.

---

## Etappe 7: Import-Dialog, Abschluss, Abnahme (Leitung)

### Task 7.1: Dialog (nach D2/D3) – ergänzt
- `48-import-html.js:716-746`: Dialog bei jeder HTML-Datei; Hauptknopf nicht über festen Index setzen (Z.726, M27); Erklärtexte anpassen; «Original 1:1» nach D3 weg.
- Alle Eingänge prüfen, die `LW.importHtml.ausText` erreichen (auch Ziehen und Ablegen).
- Browser-Test `werkzeuge/q01/browser-ho.js`.

### Task 7.2: Gesamtprüfung – wie Fassung 1, ergänzt
- [ ] `alle-tests.sh` GRÜN; Sonnet-Gegenlesung (Kanal, Prüfungen, keine Änderung ausser über `LW.hoQuelle`); Leitung prüft jeden Befund.
- [ ] Echte Kopien (Modelllektion, LS 2.06, LS 2.08, ls105, Lernzielkette C, Zusammenfassung E, Datei mit `localStorage`, Datei mit CRLF/BOM falls vorhanden): unverändert speichern = byte-gleich; eine Änderung = nur diese Bytes.
- [ ] STAND.md, Belegt aufheben, Commit, Push, PR; Abnahme David; Artifact fa05d02c nur auf Davids Ja.

## Verteilung

| Wer | Was | Dateien |
|---|---|---|
| Opus A = Mitarbeiter 1 (Cloud, Zweig `ho-quelle`) | Etappe 1 inkl. `rohtext`, `ersetzeBereich`, `suche` | `35b-ho-quelle.js`, `test-ho-quelle.js`, `ho-proben/*` |
| Opus B = Mitarbeiter 2 (Cloud, Zweig `ho-umbruch`) | Etappe 5 Logik + Tests | `35g-ho-umbruch.js`, `test-ho-umbruch.js` |
| Craft Anything (Mac, `.craft/html-original`) | Etappe 2.1, 2.2, 4.1, Oberfläche 4.2–4.4 | `35c`, `35d`, `35d-ho.css`, `35f` |
| Sonnet (lokal) | 0.1, 0.3, 3.1, 4.2 Logik, 6.1, 6.2; Gegenlesung 7.2 | `35e`, `35h`, `35i`, `35j-ho-css.js` |
| Haiku | 0.4, Listen für Prüfungen | keine Repo-Dateien |
| Leitung | 0.2, 2.3, 7.1, alle Browserprüfungen, Gates, Zusammenführen | gemeinsame Dateien |
| David | D1–D12, Mac-App-Proben, Abnahme | |

Gleichzeitig nach Gate 0: Opus A ∥ Opus B ∥ Sonnet 6.1 ∥ Sonnet 3.1. Craft startet nach Etappe 1. 6.2 nach 6.1 und 3.1. Browserprüfungen von Opus A/B macht die Leitung (Cloud hat keinen eingebauten Browser, keine Mac-App, keine Dateien aus `~/Desktop/BFS`).

## Risiken (ergänzt)

| Risiko | Gegenmassnahme |
|---|---|
| Datei-Skript fälscht Botschaften | Port + Nonce, Prüfung jeder Botschaft (K3) |
| Netz offen (D11): fremde Datei kann Daten senden oder nachladen | bewusst entschieden; Port/Prüfung (K3) gilt weiter; Hinweis im Kopf «lädt aus dem Netz», wenn die Datei Netz-Adressen enthält |
| Skript-Text oder Kopien landen in der Datei | Unterschied je Knoten mit `vorher`-Prüfung; Kopien nicht bearbeitbar (K1, K2) |
| Endlosschleife im Datei-Skript friert das Werkzeug ein | Stand vor jedem Neuladen zwischenspeichern [vermutet, in 0.2 messen] |
| Speicher bei 5,3 MB | Patch-Rückgängig, Ablage in Stücken (M13, M14) |
| Feldlage weicht ab | Messung im selben Chrome, Prüfungen am PDF (K5, M23) |
| Craft/Opus ändern gemeinsame Dateien | gemeinsame Dateien nur Leitung; eigene Zweige; zusammenführen nach `git pull` |
| Belege verschwinden mit Temp-Ordnern | Beleg-Dateien im Repo-Ordner `aenderungen/html-original/belege/` |

## Offen (ehrlich gekennzeichnet)

- Verhalten im echten Artifact und in der Mac-App (CSP, `#`-Links, Fokus): Task 0.2. [vermutet]
- Volles Inventar: Task 0.4, braucht Freigabe für `~/Desktop/BFS`. [offen]
- Zeitschätzung: nicht gemessen; Fassung 1 nannte 12–20 Stunden, mit den Ergänzungen eher mehr. [vermutet]
- Code für Etappen 2–7 ist nicht ausgeschrieben, nur Schnittstellen, Regeln und Tests (wie Fassung 1).
