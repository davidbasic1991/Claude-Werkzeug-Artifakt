# Prüfbericht zum Bauplan «HTML-Original bearbeiten» (Stand 02.12.2026)

Geprüft: `Bauplan-HTML-Original-2026-12-02.md` (496 Zeilen) mit Beleg-Ordner, Lernwerkzeug-Repo (`origin/main` 90ad087), Studio-Export (`kette.py`, `chrome.py`, `auswahl.py`, `pruefungen.py`), `pdf-felder/` (`schreiben.py`, `geraetetest.md`), Craft-Anything-Projekte, Davids Dateien unter `~/Desktop/BFS` (nur gelesen, Kopien im Scratchpad).

Gearbeitet haben 2 Haiku-Agenten (Belege, Repo-Zeilen) und 4 Sonnet-Agenten (Etappen 0–1, 2/4/7, 3/6, 5). Ein dritter Haiku-Agent (Inventar) wurde von der Sicherheitsprüfung abgelehnt; die Zählung habe ich teilweise selbst gemacht. Die Leitung (ich) hat die schweren Befunde selbst nachgemessen oder nachgelesen.

**Kennzeichnung:** **[gemessen]** = ausgeführt/gezählt · **[gelesen]** = in Datei/Code nachgesehen · **[vermutet]** = nicht belegt · «L» = von der Leitung selbst nachgeprüft · «A» = nur vom Agenten, nicht nachgeprüft.

---

## 1. Kurzurteil

1. **Das Grundgerüst trägt.** Datei als Zeichenkette + parse5-Positionen + Rahmen mit eigenem Skript + Chrome headless + pdf-lib ist richtig gewählt. Die Messungen 1–3 lassen sich bestätigen (siehe 2).
2. **Der Bauplan ist nicht baufertig.** Es gibt **6 kritische Fehler**, davon 3 mit **Datenverlust in Davids Originaldatei** (Befunde K1–K3). Sie betreffen genau die Dateien, die der Plan als Beispiel nimmt (Modelllektion).
3. **Mehrere Zusagen sind still nicht gedeckt:** Element verschieben, Bild ersetzen (keine Funktion), Umbruch beim Kürzen (fehlt ganz), Felder für ~90 % der Dateien (keine Seiten → keine Felder), Element-Panel (wäre unsichtbar).
4. **Viele Aussagen sind nur behauptet**, nicht belegt (Abschnitt 2.2). Die Belege laufen nicht aus eigener Kraft.
5. **Craft Anything kann bauen, direkt im Lernwerkzeug-Repo.** Die Lücke 1 des Plans (Z.486) ist beantwortet: ja (Abschnitt 6).
6. **Opus A und B** sind Mitarbeiter 1 und 2 und arbeiten in der Cloud ohne Mac-App (Abschnitt 7).

---

## 2. Was die Belege tragen

### 2.1 Bestätigt

| Aussage im Plan | Ergebnis | Art |
|---|---|---|
| Byte-genau: 0 Bytes ausserhalb (Modelllektion, LS 2.06, je 20 Änderungen) | Neu gelaufen, Summe 0 | [gemessen] A |
| Gegenprobe 13 Bytes → 9 | bestätigt | [gemessen] A |
| Kern-Code 22/22 grün | bestätigt, auch mit echt gebündeltem parse5 (176 117 B) | [gemessen] A, L (eigener Kurztest lief mit dem Bündel) |
| 1651 / 2917 / 17 933 Elemente; 92 041 / 1 553 210 / 5 401 662 Bytes; Stempel umkehrbar | bestätigt; Zeiten 12–35 / 82–89 ms | [gemessen] A |
| Mac-App-Kopie byte-gleich, PDF 27 Seiten mit AcroForm | bestätigt (sha, Objektzählung) | [gemessen] A |
| Umbruch LS 2.08: 38 Seiten, 0 Überlauf | steht so in `umbruch-ergebnis.json` | [gelesen] A |
| Feldregeln 0,75 / 3–2 pt / 10 pt / Helv / NeedAppearances / `/Tabs /R` | stehen in `kette.py:44-46`, `schreiben.py:35-36,71-74` | [gelesen] A |
| Integrationsstellen 90ad087 | alle Zeilen stimmen (Ausnahmen 2.3) | [gelesen] A, L (Stichproben) |
| parse5 8.1.1 existiert, MIT | bestätigt | [gemessen] A, L |
| Artifacts af41421b, 8cf47c89, eba58d91, fa05d02c | existieren | [gelesen] L |

### 2.2 Ohne Beleg-Datei (nur behauptet)

Dreamweaver-Vergleich («nur Wort + Zeilenumbruch»), Acrobat-Fehler, «0,8 s», «alle 7 Zeilen ja» (Messung 1), «Seite 2 als Bild angesehen», Paged.js-Seitenzahl, «läuft im Artefakt-Rahmen» (nur Vorlage mit Platzhalter `__B64__`). [gelesen] A

### 2.3 Fehler in den Angaben

| Stelle | Plan | Tatsächlich | Art |
|---|---|---|---|
| Z.50 | Modul «in `browser-rundgang.js` eintragen» | Liste wird erzeugt: `node werkzeuge/q01/liste-pruefen.js --schreiben` | [gelesen] L |
| Z.55 | `00-kern.js:713-740` | `LW.ladeSkript` endet Z.725 | [gelesen] A |
| Z.329 | alte Karte `16-rahmen.js:450` | Z.454 | [gelesen] A |
| Z.9 | pdf-lib 1.17.1 | Version nur im Kommentar `40-export-pdf.js:14` | [gelesen] A |
| Z.199 | Fehlermeldung `lib/parse5.js` | Plan legt `lib-neu/parse5.js` an | [gelesen] A |
| Z.30 | «Paged.js zerstört Design» | 3 Läufe ohne angepasstes CSS; 1 Bild unauffällig. Genauer: «Rahmen (Fuss, Schiene) wird nicht pro Seite wiederholt» | [gelesen] A |
| Z.447 | «Seite = 210×297 mm» | Chrome: 594,96 × 841,92 pt; Modelllektion hat 6 Querseiten | [gemessen] A |
| Z.35 | 1734 Dateien > 20 KB | 1678 (> 20 480 B) bzw. 1718 (> 20 000 B) | [gemessen] L |
| Z.39 | 138 Lernpfad-Dateien | 139 Dateien mit `faden2`; davon viele nur im CSS (Lösungsdateien, Wissen-Seiten) oder Kopien | [gemessen] L / [gelesen] A |

### 2.4 Schwächen der Belege

- `test-ho-quelle.js` und `echt.js` laden parse5 aus dem **Temp-Ordner einer anderen Sitzung** (`/private/tmp/…sFgMlG/…/node_modules/parse5`). Wird der geleert, sind die Belege nicht mehr nachrechenbar. [gelesen] L
- `m2-bytegenau/test.mjs:54`: `Math.max(0, …)` zählt Fehler mit negativem Wert weg. [gelesen] L
- Eingabedateien, `paged.polyfill.js`, puppeteer fehlen im Beleg-Ordner. [gelesen] A

---

## 3. Kritische Befunde (vor dem Bau beheben)

**K1 – Skript-Text wird in die Originaldatei geschrieben.** [gemessen] L
`ersetzeTexte` vergleicht die Textliste aus dem Rahmen (nach dem Skript) mit der Quelle (vor dem Skript). Was das Skript gesetzt hat, wird beim Bearbeiten eines Nachbartexts mitgespeichert. Kurztest: `<span>0</span>` → `<span>5</span>`. Die Modelllektion setzt Texte per Skript (`textContent`, Zeile 391).
→ Brücke merkt sich beim Start jeden Textknoten und sendet nur geänderte Knoten `{q, i, vorher, nachher}`; das Modul prüft `vorher` = Quelle, sonst Abbruch mit Meldung.

**K2 – Rückfall `ersetzeInnen` löscht Inhalte.** [gemessen] L
Bei Tabellen, die das Skript auf Seiten verteilt (`cloneNode`, Modelllektion Z.406–455), trägt jedes Stück dieselbe Kennung. Speichert man ein Stück: Kurztest `<tr>1</tr><tr>2</tr>` → nur Zeile 1 bleibt.
→ Rückfall aus Rahmen-HTML nie automatisch; nur wenn die Kennung genau einmal im DOM steht und kein Skript den Teilbaum verändert hat; für Bauart B ganz aus.

**K3 – Fremde Botschaften aus dem Rahmen.** [gemessen] A
Das Skript der Datei läuft im selben Rahmen wie die Brücke und kann `{lw:'ho', art:'texte'|'taste', …}` fälschen. Die Prüfung `e.source` + `lw==='ho'` lässt das durch. Folgen: beliebiges HTML in die Quelle, `taste:'s'` speichert in die Originaldatei, in der Mac-App mit vollem Dateizugriff.
→ `MessageChannel`-Port mit Nonce je Ladevorgang, Brücke zuerst im `<head>`; alle Werte prüfen (q ganzzahlig im Bereich, `tag` per Regex, Längen begrenzen); `s`/`p` nur Rückfrage; nie `innerHTML` mit Rahmen-Daten.

**K4 – Element-Panel (Etappe 4) wäre unsichtbar.** [gelesen] L
`.lw-hd` ist `position:fixed; inset:10px; z-index:45` und deckt alles ab; `#lw-zone-rechts` ist ausserhalb der Ansicht «editor» `display:none` (`10-rahmen.css:82`).
→ Panel als eigene Spalte in der Hülle von `hoOriginal`.

**K5 – Feldlage wird im falschen Fenster gemessen.** [gelesen] L
Der Plan misst im Rahmen des Werkzeugs (Breite schwankt, Bildschirm-CSS). Das Studio misst in einem eigenen Chrome-Lauf (`--dump-dom`, `--window-size=1400,2000`, `<pre id="BSLAGE">`) und druckt in einem zweiten Lauf (`chrome.py:128,188`, `kette.py:203-209`).
→ Studio-Weg übernehmen; Seitengrösse je Seite aus der MediaBox.

**K6 – Kästchen und Auswahlfelder nach bekannter Falle.** [gelesen] L
`geraetetest.md:32`: Kästchen ohne `/MK` und `/DA` liessen sich in Davids App nicht anklicken. `:23`: Apple Vorschau verliert gespeicherte Auswahl bei Radio-Feldern; **Entscheid David 7.11.2026: Kästchen statt Auswahlfelder.** Der Plan nimmt Radio auf und nennt `/MK`/`/DA` nicht. pdf-lib-Standard erzeugt genau die fehlerhafte Form [gemessen] A.
→ Widgets direkt nach `schreiben.py`/`auswahl.py` bauen; Radio nur nach neuem Entscheid von David.

---

## 4. Mittlere Befunde

| Nr | Befund | Art |
|---|---|---|
| M1 | Ganzer Textknoten wird neu geschrieben: `&auml;` → `ä`, Zeichen U+00A0 → `&nbsp;`, CRLF → LF im Knoten | [gemessen] L |
| M2 | Formatierungs-Klone (`<p><b>x<p>y</b>z</p>`) → doppeltes `data-lw-q` | [gemessen] L |
| M3 | 33 Kennungen doppelt in der Modelllektion (Chrome-Dump); Brücke darf nicht `querySelector` nutzen | [gemessen] A |
| M4 | `ohneStempel`-Regex trifft auch Text und schon vorhandenes `data-lw-q` | [gemessen] A |
| M5 | `esc` in `script`/`noscript` zerstört JS; `setzeAttribut` ändert Schreibweise (`viewBox` → `viewbox`) und Anführungszeichen; Void-Elemente bei `ersetzeInnen` | [gemessen] A |
| M6 | Keine Funktion für «Element verschieben» und «Bild ersetzen» (Plan: drin) | [gelesen] A |
| M7 | Umbruch-Prototyp arbeitet im DOM, Plan will Planung aus Zahlen + Quelle: Neubau, nicht Port | [gelesen] L |
| M8 | Seiten-Ids falsch: `glossar` → `glossas`, `t1s`/`t1sb`, `lit` → `liu` | [gelesen] L |
| M9 | Rollen-Liste im Plan kürzer als im Prototyp (`.lzbar`, `.kopf`, `.ww-top`, `.opener`, `h1` fehlen) | [gelesen] L |
| M10 | Kürzen/Löschen: nichts zieht zurück, leere Seiten bleiben – weder «drin» noch «nicht drin» | [gelesen] A |
| M11 | Lösungsdateien: kein `.faden2` → Überlauf nie erkannt; Seitenzahlen im Fliesstext der Lösung veralten | [gelesen] A |
| M12 | D5 «automatisch» widerspricht Risiko Z.446; «2 ms» misst nur die Schleife | [gelesen] A |
| M13 | 200 Rückgängig-Schritte × 5,3 MB = rund 2,1 GB (nicht 1 GB) | [gemessen] A |
| M14 | Ablage: 5,3 MB als ein Stück → bei jeder Änderung ~15 Teile neu schreiben; Browser-Speicher reicht vermutlich nicht | [gelesen]/[vermutet] A |
| M15 | Einbau fehlt an `16-rahmen.js:234` (wegnehmen), `:663` (Stand-Anzeige), `16c-tabs.js:6,42,252,297` (würde Tab anlegen) | [gelesen] L |
| M16 | `doc.quelle` heisst bei `htmldossier` der Dateiname; im Plan der 5-MB-Text → Namenskollision | [gelesen] A |
| M17 | Sandbox ohne `allow-same-origin`: `localStorage`, `history.pushState`, `window.print`, `confirm` verhalten sich anders. Zahlen: 1310 Dateien mit `localStorage` [gemessen] L; fast alle in try/catch [gemessen] A; 1067 mit `window.print`, 1082 mit `pushState` [gemessen] A | |
| M18 | Sandbox ist nicht «ohne Netz»: `fetch` und Bilder gehen hinaus; `35-htmldossier.js` hat eine CSP, `htmloriginal` nicht | [gemessen] A |
| M19 | Relative Bilder/CSS/Skripte brechen im `srcdoc` (24 CSS-Links, 22 Skripte, 9 Bilder relativ); `<base>` nur beim PDF | [gemessen] A |
| M20 | `<base href>` in der PDF-Arbeitsdatei kann `#`-Links (Inhaltsverzeichnis) im PDF zerstören | [vermutet] A |
| M21 | Feldnamen «wie Studio» stimmen nicht: Studio `feld_<baustein>_<feld>`, `data-feld` = Name | [gelesen] A |
| M22 | Tab-Reihenfolge: Studio-Regel nutzt Anker und grössere Höhe (`pruefungen.py:560-583`) | [gelesen] A |
| M23 | Von den Studio-Prüfungen übernimmt der Plan nur die Seitenzahl | [gelesen] A |
| M24 | ~90 % der Dateien (Bauart D/E/F) haben keine Seiten → nach Z.394 keine Felder; steht nicht im «nicht drin» | [gelesen] A |
| M25 | Chrome: Studio nutzt 30 000 ms (`chrome.py:31`), Plan 10 000; Profil je Lauf frisch; Netz-Sperre `--host-resolver-rules` fehlt | [gelesen] L |
| M26 | Mac-App-Schreiben nicht atomar; `TextDecoder` ohne `fatal:true`; Import im Browser (`48-import-html.js`) entfernt BOM und fällt auf windows-1252 zurück | [gelesen] A |
| M27 | `48-import-html.js:726` setzt den Hauptknopf über Index 2; fällt «Original 1:1» weg, trifft es den falschen Knopf | [gelesen] A |

Kleinere Punkte (sucheText ohne Leerraum-Abgleich, Shell-Quoting `q()` nennen, osascript-Abbruch, Schriftprüfung Type3, `TU` für Barrierefreiheit, Felder-Index im Lernenden-Speicher, Schrift-Abhängigkeit des Umbruchs, Tastaturbedienung, `<style>`-Regeln nicht bearbeitbar): im überarbeiteten Plan eingearbeitet.

---

## 5. Was Davids Entscheid braucht (neu)

| Nr | Frage | Empfehlung |
|---|---|---|
| D7 | Auswahlfelder (Radio) trotz Entscheid 7.11. («Kästchen statt Auswahl»)? | Nein, Kästchen; Radio erst nach neuem Gerätetest |
| D8 | Dateien ohne Seiten (~90 %): PDF ohne Felder, oder später Markierungslauf? | Jetzt ohne Felder, mit Hinweis; Markierungslauf als eigene Etappe |
| D9 | Umbruch beim Kürzen: vom Werkzeug angelegte Seiten zurückbauen? | Ja, nur Seiten mit Marke `data-lw-auto` |
| D10 | D5 präzisieren: Umbruch «bei Fertig» (Esc/Klick daneben) statt bei jeder Änderung | Ja |
| D11 | Dateien mit Netz (Google Fonts, CDN) in der Ansicht: Netz sperren mit Schalter «Netz erlauben» | Ja |
| D12 | Bestehende Entscheide D1: esbuild ist im npx-Cache schon da; trotzdem `npm i` im Scratchpad für Nachvollziehbarkeit | Ja |

---

## 6. Craft Anything (gelesen am 02.12.2026)

- **Kann bauen.** Werkzeuggruppe «Building»: `build_file_write/edit`, `build_command_run`, `build_checklist`; `rebuild_start` mit `existing: "edit"` bearbeitet einen bestehenden Ordner direkt. [gelesen] L
- **Hat schon im Lernwerkzeug gebaut.** Zweige `craft-word` und `craft-praesentation` in `.craft/`, Bericht `CRAFT-BERICHT.md` mit `sh pruefen.sh`, Headless-Chrome-Prüfung und Liste der Dateien; beide in `main` übernommen. Regeln in `.craft/gemeinsam.md` (kein npm, kein push, nur eigener Zweig, Fragen in die Inbox). [gelesen] L
- **Der Dreamweaver-Nachbau (WebWerk, Rust + egui) ist als Code nicht übertragbar:** Die Live-Ansicht ist ein eigener vereinfachter Zeichner ohne Skripte (`preview.rs:1-2`), beim Laden wird CRLF zu LF (`doc.rs:127`) – nicht byte-genau. Übertragbar ist das **Vorbild im Verhalten** (Code/Live, Eigenschaften, DOM-Baum, CSS-Designer) und Craft als Bauer. [gelesen] L
- Gleichzeitig höchstens 2 Craft-Bauten (`build.parallel`, Werkzeugbeschreibung). [gelesen] L

## 7. Opus A und B

- Opus A = Mitarbeiter 1, Opus B = Mitarbeiter 2 (`aenderungen/PROMPT-VORSCHAU.md` Z.19). `STAND.md` (Arbeitsbaum) Z.1222 widerspricht («Mitarbeiter 2 als Opus A») → mit David klären. [gelesen] L
- Sie arbeiten in der Cloud: kein eingebauter Browser, Chromium ohne Fenster, **keine Mac-App**, kein Zugriff auf Davids Dateien in `~/Desktop/BFS`. [gelesen] L
- Ihre letzten Stände: «Analyse A/B bereit, Halt 1, Belegt: nichts». Sie sind frei. [gelesen] A

## 8. Vorgeschlagene Verteilung

| Wer | Was | Warum |
|---|---|---|
| **Opus A** (Cloud) | Etappe 1 neu: `35b-ho-quelle.js` mit allen Korrekturen K1/K2/M1–M6 + Tests | reine Logik, Node-Tests, kein Browser nötig; braucht nur Musterdateien im Repo |
| **Opus B** (Cloud) | Etappe 5 Logik: `35g-ho-umbruch.js` (Planung, Ids, Rollen, Zurückziehen) + Tests mit erfundenen Messungen | reine Logik; Chromium ohne Fenster reicht für Messläufe an Musterdateien |
| **Craft Anything** (Mac, Arbeitsbaum, `existing: edit`) | Etappe 2 Ansicht + Brücke und Etappe 4 Panel, Vorbild Dreamweaver-Verhalten | Oberfläche, im Browser prüfen; hat das im Repo schon zweimal gemacht |
| **Sonnet-Agenten** (lokal) | Etappe 6.1 Felder (1:1-Port `schreiben.py`/`auswahl.py` + Prüfungen), 6.2 Chrome-Lauf, 3.1 Datei | klar umrissene Module mit Studio-Vorlage |
| **Haiku-Agenten** | Inventare (Feldarten, Zeichensatz-Roundtrip aller Dateien, Seiten-Ids), Listen für Prüfungen | Auflisten und Zählen |
| **Leitung** | Etappe 0, Einbinden in gemeinsame Dateien, alle Gates, Mac-App-Proben mit David, Nachprüfen jedes Ergebnisses | wie bisher |
| **David** | Entscheide D1–D12, Mac-App-Gates, Abnahme | |

Gleichzeitig: Opus A ∥ Opus B ∥ Sonnet 6.1 (getrennte Dateien). Craft startet nach Etappe 1 (braucht `LW.hoQuelle`). Zwei Agenten nie an derselben Datei.

---

## 9. Was ich nicht prüfen konnte

- Verhalten im echten Artifact und in der Mac-App (CSP, `#`-Links im `srcdoc`, Fokus/Tastatur im Rahmen): nur Chrome headless mit `file://`. [offen]
- Volles Nachzählen der Bauarten über `~/Desktop/BFS` und wie die 1310 `localStorage`-Dateien es nutzen: zwei breite Durchsuchungen hat die Sicherheitsprüfung abgelehnt; ein Sonnet-Agent hat Teile davon gezählt (A). [offen]
- Remote-Stand nach `git fetch` (nicht gemacht). [offen]
