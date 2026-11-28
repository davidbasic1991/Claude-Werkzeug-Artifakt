# Craft-Berichte

## Projekt 1 (Word-Oberfläche, Zweig craft-word)

## Craft-Bericht: Projekt 1 — Oberfläche wie Word (Zweig `craft-word`)

Stand: 28.11.2026 · Arbeitskopie: `.craft/word` (Zweig `craft-word`) · Gebaut mit `sh pruefen.sh` (`10 478 585 Bytes`, 0 JS-Syntaxfehler, 0 CSS-Klammerfehler, 0 neue Hex-Farbwerte in der Oberfläche) **[gemessen]**.

Geprüft im lokalen Headless-Chrome (Chromium, eigene Testkopie unter `http://127.0.0.1:8847/neu/index.html`, 1440×900 bis 720×900 px, 0 Konsolenfehler, Bildschirmfotos von Start, Entwurf, Layout, Einfügen, Tabellenlayout und 760 px angesehen) **[gemessen]**. Hinweis: Der eingebaute Webview-Browser-Subagent meldete `ISOLATED_WORLD_UNAVAILABLE`; die Prüfung erfolgte daher direkt gegen den lokalen Testserver im Headless-Chrome (isoliertes Profil, ohne Installation).

---

### 1. Stand je Schritt

| Schritt | Stand | Belegart | Gemessene / geprüfte Punkte und offene Kernthemen |
|---|---|---|---|
| **O-01** Band-Gestaltung, `LW.bandAbdeckung()`, Schalter `band-gestalt` | **erledigt** | gemessen | `#lw-band.lw-band--office` aktiv; drei Knopfgrössen (`g` Karte mit `--r-karte` nach E15, `k` klein gestapelt, `s` rund nach E15); Gruppen durch senkrechte Trennlinien getrennt (`.lw-bo-trenner`); geteilte Knöpfe, Menüpfeile, Grauzustand mit Grund im Tipp, Schalter (`aria-pressed`). `LW.bandAbdeckung()` liefert `[]` (**0 fehlende Befehle**). Schalter `LW.bandO.gestalt('alt')` ↔ `'office'` (sowie Befehl `band.gestalt`) im Browser geprüft: altes Band bleibt vollständig erhalten. E12: Word-Schriftgrössenfeld mit Auswahlliste + `A▲`/`A▼`, klassischer Drehregler als zweite Darstellung direkt per Knopf/Popover (`.lw-bo-dreh-pop .lw-dreh`) geprüft. |
| **O-02** Reiter wie Word (7 Dokumentreiter) + Kontextreiter (`14e-band-kontext.js`) | **erledigt** | gemessen | Dokument zeigt die 7 Reiter `Start`, `Einfügen`, `Entwurf`, `Layout`, `Referenzen`, `Überprüfen`, `Ansicht` (ohne `Sendungen`, `Zeichnen`, `Felder` nach E13; `Einfügen` ohne Bilder/Formen/Piktogramme/SmartArt/Diagramme nach E11; `Überprüfen` ohne «Änderungen nachverfolgen» nach E17 und mit «Fassungen» W28 nach E13). Kontextreiter im Browser geprüft: `Tabellenentwurf` + `Tabellenlayout` (E16, zwei getrennte Reiter; erscheinen ohne Reiterwechsel), `Objekt` (bei Textrahmen), `Lernpfad` (NO-02 / E18 bei `doc.lernpfad`); `Bild` (`k-bild`) im Code umgesetzt **[gelesen]** (analog `14-band.js`, im Browser noch nicht mit echtem eingefügtem Bild durchgeklickt). Zahlenfelder in `Layout` (`Einzug` Links/Rechts in cm, `Abstand` Davor/Danach in Pt.) vorhanden und bedienbar. Kontextreiter «Kopf- und Fusszeile» per Rand-Doppelklick **wartet auf Kern** (Rand-Doppelklick-Erkennung im Editor fehlt). Seitenränder/Grösse/Spalten/Umbrüche in `Layout` **warten auf Kern** (K-13 / K-04). |
| **O-03** Schnellzugriffsleiste in Kopfleiste links (`16b-schnellzugriff.js`) | **erledigt** | gemessen | `#lw-schnell` per JS direkt vor `#lw-pfad` in `.lw-kopf-links` eingefügt (`16-rahmen.js` unberührt). Enthält Speichern (`dokument.speichern`), Rückgängig (verschobener `[data-verlauf="rueck"]` + Verlaufspfeil `▾`), Wiederholen (verschobener `[data-verlauf="vor"]`), Drucken (`app.drucken`, grau mit Grund im Browser), und Anpassen-Menü `▾` (Auswahl in `LW.ablage` unter `schnell`). `#lw-band-verlauf` ist danach leer (`children.length === 0`). |
| **O-04** Formatvorlagen-Katalog mit Vorschau im Band (`14f-band-katalog.js`, `31c-katalog.css`) | **erledigt** (Band-Teil) | gemessen | Katalog im Reiter `Start` zeigt 9 Formatvorlagen als Papier-Vorschaukacheln (`AaBbCc` in Schrift/Grösse/Fett/Kursiv/Farbe der Vorlage, Name darunter; bei 1440 px 5 Kacheln + `⌄` sichtbar, kein Abschneiden). Klick auf «Überschrift 1» setzt `LW.aktuelleVorlage() === 'u1'`. Aufklappgalerie `.lw-katalog-galerie` öffnet alle Vorlagen + «Formatvorlagen verwalten …». Zusätzlicher Design-Katalog (`{ katalog: 'designs' }`) im Reiter `Entwurf` geprüft. Rechter Bereich Formatvorlagen gehört Projekt 2 (bewusst nicht gebaut); Abweichungs-`+` **wartet auf Kern** (K-05). |
| **O-05a/b** Lineal mit Einzugsmarken (`79-lineal.js`, `79b-lineal-marken.css`) | **erledigt** | gemessen | Bei eingeschaltetem Lineal erscheinen 4 bedienbare Einzugsmarken für die aktuelle Formatvorlage: `einzug-erste` (▽), `einzug-haengend` (△), `einzug-links` (□, zieht Erstzeile + hängend zusammen), `einzug-rechts` (△). Ziehen mit Hilfslinie und Live-cm-Tipp sowie Tastatursteuerung (`ArrowLeft`/`ArrowRight`, Shift = 5 mm) über Befehl `vorlage.einzug` (mit `zusammen`-Bündelung für 1 Rückgängig-Schritt). Im Browser gemessen: `einzugErste` `0 -> 5 mm`, nach `LW.rueckgaengig()` wieder `0 mm`. **O-05c Tabstopps warten auf Kern** (K-05: Modellfeld `tabs` fehlt); **O-05d senkrechtes Lineal** nicht im Auftrag. |
| **O-10** Statusleiste mit Seitenzahl und Zoom (`19b-statusleiste.js`, `11c-statusleiste.css`) | **erledigt** | gemessen | `body.lw-status-neu` blendet die schwebende Pille `#lw-zoomleiste` aus (`display: none`; `19-zoomleiste.js` bleibt als Rückweg unberührt). `#lw-status` zeigt links Speicherstand + «Seite 1 von 1 · Überschrift 1», Mitte Wortzahl (`21 Wörter`) + `Deutsch (CH)` + `Barrierefreiheit`, rechts 3 Ansichtsknöpfe + Zoomregler (`−`, Range 40–200 %, `+`, Prozentknopf Klick = 100 %, Einpassen, Stimmung). Im Browser gemessen: Regler auf 125 → Anzeige sofort `125 %`; Klick auf Prozent → `100 %`; bei 1440 px und 760 px **0 px Überlappung** zwischen links/Mitte/rechts. |
| **O-11** Band-Überlauf bei schmalem Fenster mit Priorität (`14g-band-ueberlauf.js`) | **erledigt** | gemessen | Gemessen bei `1440`, `1100`, `900`, `760` und `720 px`: überall `scrollWidth <= clientWidth` (`passt: true`) und **0 Überlappungen** zwischen Gruppen. Katalog reduziert schrittweise Kacheln (`5 -> 1 -> 0`), danach Gruppen nach Priorität in Stufe 1 (kompakt) und Stufe 2 (Menüknopf). Bei 760 px bleiben Zwischenablage und Schriftart direkt bedienbar, Absatz/Formatvorlagen/Bearbeiten klappen in Menüknöpfe ein. Klick auf Gruppen-Menüknopf bei 720 px öffnet `.lw-bo-gruppe-pop` mit den echten Steuerelementen (`popOpened: true`). Reiter-Überlauf (`⋯`) implementiert **[gelesen]** (bei 7 Reitern bis 720 px passten alle Reiter noch ohne `⋯`). |
| **NO-02** Kontextreiter «Lernpfad» (E18) | **erledigt** | gemessen | In `14e-band-kontext.js` als `k-lernpfad` (Gruppen `Baustein` und `Seite` mit allen `lp.*`-Befehlen aus `59-lp-einfuegen.js`). Erscheint automatisch zusätzlich zu den 7 Dokumentreitern, sobald `doc.lernpfad` gesetzt ist (im Browser geprüft). |
| **NO-03** Tastenhinweise (`14h-band-tastenhinweise.js`) | **erledigt** | gemessen | Alt (drücken und loslassen) oder Befehl `band.tastenhinweise` blendet 7 Keytip-Badges über den Reitern ein; Druck auf `N` wechselt zu «Einfügen» und zeigt 20 Knopf-Badges; `Esc` oder Klick schliesst sauber (im Browser gemessen). |
| **NO-04** Fehlende Zeichen- und Absatzbefehle (`14i-band-befehle.js`) | **teilweise** (Kernbefehle erledigt, 3 warten auf Kern) | gemessen | **Umgesetzt und im Browser gemessen** (ohne Eingriff in `12-text.js` / `06-modell.js`, da `data-aus="block"` und `<s>`/`<sup>`/`<sub>` bereits im Kern/Sanitizer unterstützt werden): `text.aus-block` (Blocksatz, `ausrichtung: 'block'`), `text.durchgestrichen` (`<s>`), `text.hoch` (`<sup>`), `text.tief` (`<sub>`), `text.grossklein` (5 Varianten, geprüft mit `'gross'`), dazu `text.groesse-plus`/`-minus` und `vorlage.abstand`. **Wartet auf Kern (K-05):** direkte Absatzschattierung, Absatzrahmen und Absatz-Sortieren am einzelnen Absatz (fehlen im Datenmodell/Renderer). |

---

### 2. Geänderte und neue Dateien

#### Geänderte Dateien (3)
- `src/js/14-band.js` — ausschliesslich am Dateiende (vor `})();`) die Ausgabe `LW.bandHilfen = { ... };` ergänzt (+10 Zeilen); Rest unberührt.
- `src/js/79-lineal.js` — Einzugsmarken anzeigen und ziehen (O-05a/b) sowie Befehl `vorlage.einzug` ergänzt.
- `src/REIHENFOLGE.json` — alle neuen CSS- und JS-Dateien in korrekter Ladereihenfolge eingetragen.

#### Neue Dateien (14)
- `src/js/14i-band-befehle.js` — NO-04 (`text.aus-block`, `text.durchgestrichen`, `text.tief`, `text.hoch`, `text.grossklein`), `text.groesse-plus`/`-minus`, `vorlage.abstand`, `zoom.100`, `zoom.einpassen`.
- `src/js/14c-band-daten.js` — dokumentiertes Reiter-Datenformat (Kommentar am Dateianfang für Projekt 2), 7 Dokumentreiter, Präsentations-Grundgerüst, `LW.bandAbdeckung()`.
- `src/js/14d-band-zeichner.js` — Office-Band-Zeichner, Schalter `band-gestalt`, 3 Knopfgrössen, Schriftart-/Grössenfeld + E12 Drehregler-Popover, `zahl`/`haken`-Sonderarten, `LW.BAND`-Synchronisation für `18-befehlsfeld.js`.
- `src/js/14e-band-kontext.js` — Kontext-Erkennung und Kontextreiter `Objekt`, `Bild`, `Tabellenentwurf`, `Tabellenlayout` (E16), `Lernpfad` (NO-02 / E18).
- `src/js/14f-band-katalog.js` — Vorschau-Kataloge (`formatvorlagen`, `designs`) mit Aufklappgalerie.
- `src/js/14g-band-ueberlauf.js` — Prioritäts-Überlauf für Gruppen, Kataloge und Reiterzeile.
- `src/js/14h-band-tastenhinweise.js` — Alt-Tastenhinweise (Keytips).
- `src/js/16b-schnellzugriff.js` — Schnellzugriffsleiste in `.lw-kopf-links` vor `#lw-pfad`.
- `src/js/19b-statusleiste.js` — Statusleiste mit Ansichten, Sprache, Barrierefreiheit und Zoomregler.
- `src/css/31b-band-office.css` — Gestaltung des Office-Menübands, Überlaufstufen, Keytips.
- `src/css/31c-katalog.css` — Gestaltung der Vorschau-Kataloge und Aufklappgalerie.
- `src/css/11b-schnellzugriff.css` — Gestaltung der Schnellzugriffsleiste.
- `src/css/11c-statusleiste.css` — Gestaltung der neuen Statusleiste (Flex-Layout, Responsive).
- `src/css/79b-lineal-marken.css` — Einzugsmarken, Hilfslinie und Live-Tipp im Lineal.

#### Verbotene Dateien
Keine der gesperrten Dateien (`17-panel.js`, `34-panel.css`, `58-werkzeugleiste.*`, `54-navigation.js`, `32-seitenleiste.css`, `06*`, `10-editor.js`, `12-text.js`, `59-*`, `16-rahmen.js`, `35-htmldossier.js`, `97-schutz.js`, `40-export-pdf.js`) wurde verändert **[gemessen via `git diff --name-only`]**.

---

### 3. Abweichungen von `aenderungen/hybrid-bauplan/c-oberflaeche.md` und Gründe

1. **Entscheide E11, E13, E16, E17, E18 umgesetzt (statt der älteren Vorschläge in `c-oberflaeche.md`):**
   - **E11:** Bilder, Formen, Piktogramme, SmartArt und Diagramme stehen **nicht** im Reiter `Einfügen`, sondern bleiben links in der Werkzeugleiste (in `LW.bandAbdeckungAusnahmen` dokumentiert).
   - **E13 (Vorschlag für Sendungen & Zeichnen):** Kein eigener Reiter `Sendungen` und kein eigener Reiter `Zeichnen`; Reiter `Felder` entfällt. **Vorschlag:** `W31` Seriendruck liegt in **Einfügen / Felder** direkt neben `W29` Ausfüllfelder; `P22` Zeichnen und `P23` Aufzeichnen liegen in **Ansicht / Zeichnen und Aufzeichnen** (dort waren sie bereits im alten Band); `W28` Lehr- und Lernendenfassung liegt in **Überprüfen / Schützen**.
   - **E12:** Der Drehregler bleibt als zweite Darstellung direkt neben dem Word-Grössenfeld über einen runden Knopf (öffnet ein Drehregler-Popover) und als Menüeintrag in der Grössenliste erreichbar, ohne den rechten Bereich (Projekt 2) anzufassen.
2. **Standardwert von `band-gestalt`:** Auf dem Zweig `craft-word` ist `office` als Standard voreingestellt (in `c-oberflaeche.md` war `alt` für Teil-Merges auf `main` vorgesehen), damit die neue Word-Oberfläche beim Öffnen direkt sichtbar und prüfbar ist. Der Schalter `LW.bandO.gestalt('alt')` bzw. Befehl `band.gestalt` stellt das alte Band jederzeit ohne Datenverlust wieder her.
3. **Lernpfad-Erkennung (`doc.lernpfad`):** `c-oberflaeche.md` vermutete `doc.art === 'lernpfad'`; im Code (`59-lp-einfuegen.js:29`) wird ein Lernpfad-Dossier über `!!doc.lernpfad` erkannt **[gelesen]**. `14e-band-kontext.js` prüft beides (`doc.lernpfad || doc.art === 'lernpfad'`).
4. **NO-04 in eigener Datei `14i-band-befehle.js`:** Laut Bauplan sollten `12-text.js` und `06-modell.js` geändert werden; beide sind in diesem Auftrag gesperrt. Da `06-modell.js:509`, `10-editor.js:47` und `00-kern.js:124` Blocksatz (`data-aus="block"`) sowie `S`/`SUB`/`SUP` bereits unterstützen **[gelesen]**, konnten die Befehle sauber in `14i-band-befehle.js` ohne Kernänderung umgesetzt werden.
5. **O-04 ohne `17c-bereich-formatvorlagen.js`:** Gemäss Auftrag gehört der rechte Bereich Projekt 2; hier wurde ausschliesslich der Katalog im Band gebaut.
6. **O-10 in `19b-statusleiste.js` + Flex-Layout:** Statt `19-zoomleiste.js` zu ändern, liegt die neue Statusleiste in `19b-statusleiste.js` + `11c-statusleiste.css` (Rückweg über `body.lw-status-neu`). Zudem stellt `11c-statusleiste.css` `#lw-status` im neuen Modus auf Flex-Layout um, weil das bisherige `1fr auto 1fr`-Grid aus `10-rahmen.css` bei längeren rechten Werkzeugen mit `.lw-status-mitte` überlappte (im Browser zuerst gemessen, danach behoben und mit 0 px Überlappung nachgemessen).
7. **NO-03 auf macOS:** Weil `Alt+Buchstabe` auf dem Mac Sonderzeichen tippt, aktiviert `14h-band-tastenhinweise.js` die Hinweise beim **Loslassen** von einzeln gedrücktem `Alt` (oder über den Befehl `band.tastenhinweise`), sodass die nachfolgenden Buchstaben ohne gedrücktes `Alt` getippt werden.
8. **Symbole:** Es wurden ausschliesslich vorhandene Symbole aus `05-symbole.js`, `20-geruest.html` und `14-band.js` (`k-*`) verwendet; typografische Schaltflächen (`A▲`, `A▼`, `Aa`, `ab`, `x₂`, `x²`) sowie der Blocksatz-Strichblock werden als reines CSS/Text-Glyph gerendert.

## Projekt 2 (Präsentation, Zweig craft-praesentation)

## Craft-Bericht: Projekt 2 (Leisten und Bereiche wie Word/PowerPoint, danach Präsentationsreiter)

Zweig: `craft-praesentation` (Basis `e21a477`, Arbeitskopie `.craft/praesentation`).  
Bau: `sh pruefen.sh` fehlerfrei (`neu/index.html`, 10 389 366 Bytes, 0 Syntax- und Klammerfehler) [**gemessen**].  
Browser-Prüfung: Headless Chrome (1440×900, 2× Skalierung) gegen `http://127.0.0.1:8795/neu/index.html`, 0 Konsolen- und Laufzeitfehler, alle 7 Bildschirmfotos visuell geprüft [**gemessen**].

---

### 1. Stand je Schritt

| Schritt | Stand | Prüfstand | Beleg und Ergebnis |
|---|---|---|---|
| **M-10** Panel-Hinweise (`17-panel.js` Z. 74, 80) | **erledigt** | im Browser geprüft | [**gemessen**] Tabelle im Eigenschaften-Panel zeigt exakt «Die Werkzeuge dazu findest du im Menuband im Reiter «Tabellenlayout» oder mit Rechtsklick.»; Mehrfachauswahl (2 Objekte) zeigt «Ausrichten und Verteilen findest du im Menuband im Reiter «Objekt» oder mit Rechtsklick.» (Wortlaut nach E21). |
| **O-06** Werkzeugleiste links | **erledigt** | im Browser geprüft | [**gemessen**] 8 Werkzeugknöpfe in `.lw-wl-kopf` (Auswahl V, Text-Gruppe mit Eckdreieck [Text T / Textrahmen zeichnen / Lücke U], Form-Gruppe mit Eckdreieck [6 Grundformen + «Alle Formen …»], Stift `zeichnen.zeigen`, Bild, Leere Seite/Folie, Format übertragen, Lupe/Hand-Gruppe mit Eckdreieck [Lupe Z / Hand H]) plus alle 11 Material-Knöpfe (E11, `[data-material]` = 11). Lang-Klick (400 ms), `Pfeil rechts` und Rechtsklick öffnen `.lw-wl-flyout` rechts neben dem Knopf mit Formvorschauen aus `62-formen.js` (`F.pfad().teile`). Aufziehen auf `.lw-seite` zeigt gestrichelte Vorschau mit mm-Mass (`42 × 28 mm`), erzeugt Ellipse (`41.5 × 28 mm`) bzw. Textrahmen (`51 × 18.5 mm`) über `LW.objekte.einfuegen`, wählt das Objekt und springt zurück auf Auswahl. |
| **O-07** Bereiche rechts (Border-Modell) | **erledigt** | im Browser geprüft | [**gemessen**] Register `LW.bereiche` mit 6 Reitern (`eigenschaften`, `hinweise`, `formatvorlagen`, `auswahl`, `claude`, `vaults`) ohne Überlauf bei 190 px Breite (je 26×28 px). Alle 6 Reiter-Knöpfe in `#lw-panel-reiter` tragen zusätzlich direkt ein `aria-label` (`Eigenschaften`, `Hinweise`, `Formatvorlagen`, `Auswahl`, `Claude-Hilfen`, `Vaults`) für Bildschirmleser (Folgerunde). Zugeklappt erscheint rechts der senkrechte Symbolstreifen `#lw-border-rechts` (38×197 px, alle 6 Symbole + Zählmarke bei Hinweisen); Klick auf ein Symbol öffnet direkt diesen Bereich. Doppelklick/Rechtsklick auf einen Reiter dockt einen zweiten Bereich unten gestapelt an (`.lw-bereiche-teiler` ziehbar, Schliessen-Knopf). Nach Ziehen auf 270 px und Neuladen (`Page.reload`) bleiben aktiver Reiter (`auswahl`) und Breite (`270`) über `bereiche2` (Version 1) erhalten. |
| **O-04 (Teil)** Formatvorlagen-Bereich rechts | **erledigt** (Abweichungen/Führungslinien: **wartet auf Kern K-05**) | im Browser geprüft | [**gemessen**] Registriert als `formatvorlagen` in `LW.bereiche` + Befehl `formatvorlagen.bereich`. Zeigt aktuelle Formatvorlage, «Formatvorlagen verwalten …», «Formatierung löschen», Filter «Liste: Empfohlen / Alle» und 7 (Empfohlen) bzw. alle Formatvorlagen in eigener Schrift/Grösse/Farbe auf Papierfläche (`.lw-hell`). Klick auf «Zitat» weist `vorlage.setzen` ohne Auswahlverlust zu (`standard` → `zitat`), aktiver Eintrag wechselt sofort auf `zitat`, `⌘Z` nimmt zurück. Abweichungsanzeige («Standard + Fett») und Führungslinien warten auf Kern (K-05). |
| **O-08** Auswahlbereich | **teilweise** (Auge & Umbenennen: **wartet auf Kern K-08**) | im Browser geprüft | [**gemessen**] Registriert als `auswahl` in `LW.bereiche` (Symbol `master` aus `05-symbole.js`) + Befehl `auswahlbereich.zeigen`. Listet alle Rahmen der aktuellen Seite (oberstes Objekt zuerst: Textrahmen 1, Ellipse 1, Haupttext «Fest»). Klick / Umschalt / ⌘ wählt über `LW.objekte.waehle`, Reihenfolge über Fussknöpfe («Nach vorn», «Nach hinten», «Sperren»/«Entsperren») und per Ziehen (`dragstart`/`dragover`/`drop` über `O.aendere` mit `⌘Z`) umgesetzt. Auge (`auge`) und Umbenennen per Doppelklick sind sichtbar vorbereitet (`aria-disabled="true"` / Hinweis-Toast) und zeigen `r.name` automatisch an, sobald K-08 das Feld pflegt. |
| **O-09** Navigationsbereich links | **erledigt** | im Browser geprüft | [**gemessen**] 4 Reiter in `#lw-sl-reiter` (`seiten`, `gliederung`, `suchen`, `ziele`; schmal Symbole mit Tipp, ab 300 px mit Wort). **Miniaturen**: Präsentationen zeigen grosse 16:9-Folienminiaturen (`128 × 72 px`) mit Nummer links und aktivem Sand/Bordeaux-Rahmen (`.lw-sl--praes`, Reiter-Tipp «Folien»). **Gliederung**: zeigt nur Überschriften (`Überschriften`: «Kapitel Eins», «Unterabschnitt Zwei»), keine Abbildungen mehr. **Suchen**: `suchen.oeffnen` (`⌘F`) öffnet den linken Bereich im Reiter «Suchen» ohne schwebende Leiste, fokussiert das Suchfeld, zeigt Zähler («1 von 2»), Trefferliste mit Seitenmarke + ~60 Zeichen Kontext + `<mark>`, Sprung, Ersetzen («1 von 1», Text ersetzt) und `⌘Z` stellt den Originaltext wieder her. |
| **Folgerunde** Präsentationsreiter (`14f-band-praesentation.js`) + `aria-label` für 6 Reiter rechts | **erledigt** (Folienmaster-Ansicht: **Kern K-09c**) | im Browser geprüft | [**gemessen**] Nach `git merge main` (bis `15c1bb3`, inkl. `14c-band-daten.js` und Welle 1) umgesetzt und mit `sh pruefen.sh` gebaut (`10 645 005 Bytes`, 0 JS-/CSS-Fehler). Unabhängig im Headless-Chrome mit zwei Subagenten auf eigenen Ports geprüft (Port `8861`/CDP `9241` und Port `8862`/CDP `9242`, 1440×900 und 900×900, 0 Konsolenfehler, 0 Laufzeitfehler, zusätzlich 9 Bildschirmfotos visuell geprüft): Präsentationen zeigen exakt die 8 PowerPoint-Reiter `Start`, `Einfügen`, `Entwurf`, `Übergänge`, `Animationen`, `Bildschirmpräsentation`, `Überprüfen`, `Ansicht`; `LW.bandAbdeckung()` liefert `[]` (**0 fehlende Befehle**); 0 fehlende SVG-Symbole, 0 horizontaler Überlauf (`scrollWidth === clientWidth` bei 1440 px und 900 px). **Start:** «Neue Folie ▾» (7 Einträge), «Layout ▾» (7 Einträge) und «Anordnen ▾» (9 Einträge) geprüft. **Einfügen:** E11-konform ohne Bild/Form/Piktogramm/SmartArt/Diagramm, mit Ausfüllfeldern (E13), Foliennummer, Video & Audio, Audio aufnehmen, Vault; 0 eingeklappte Gruppen bei 1440 px. **Entwurf:** Design-Katalog (7 Kacheln) + «Folien-grösse ▾» (16:9 / 4:3 / Einrichten). **Übergänge (echte CDP-Mausklicks):** 8 Direktknöpfe (`Ohne` bis `Schwarzblende`) mit `aria-pressed`, «Effekt-Optionen ▾» nur aktiv bei richtungsfähigen Übergängen (`Schieben` → `Von oben`), «Dauer ▾» (`1,0 s`), Kontrollkästchen «Automatisch weiter» (`aria-checked` → `auto: 5`), «Auf alle anwenden» auf Folie 2 + `⌘Z` Rückgängig geprüft. **Animationen (echte CDP-Mausklicks):** ohne Objektauswahl ausgegraut (`aria-disabled="true"`), mit gewählter Form aktiv, «Einblenden» legt Eintrag (`ziel`, `effekt`, `start: 'klick'`) an, «Start ▾» (`Mit vorherigem`), «Vorschau» (fehlerfrei über 1,4 s Ablauf), «Entfernen» + `⌘Z` Rückgängig geprüft. Schalter `band-gestalt` (`alt` ↔ `office`) und Dokument-Reiter (7 Reiter) unverändert intakt. Alle 6 Reiter in `#lw-panel-reiter` tragen direkt ihr `aria-label`. |

---

### 2. Geänderte und neue Dateien

#### Runde 1 (`e21a477..f36c492`, bereits in `main` abgenommen)

**Geändert (9 Dateien):**
- `src/REIHENFOLGE.json` (Einträge für neue JS- und CSS-Dateien)
- `src/js/17-panel.js` (M-10 Wortlaut nach E21; O-07 Anbindung an `LW.bereiche`, Stapeln per Doppelklick/Rechtsklick, `LW.panelAktuell`/`LW.panelSetzeReiter`/`LW.panelZeichneIn`/`LW.panelSofort`)
- `src/css/34-panel.css` (kompakte Symbol-Reiter für 6 Bereiche ab 190 px)
- `src/js/58-werkzeugleiste.js` (O-06 Gruppen Text/Form/Lupe-Hand, Stift, `MODI` um `textrahmen`/`form`, Lang-Klick 400 ms, `Pfeil rechts`, Rechtsklick, E11 Material-Knöpfe unverändert)
- `src/css/58-werkzeugleiste.css` (`crosshair`-Zeiger für `textrahmen`/`form`, Eckdreieck `.lw-wl-ecke`, `position: relative` an `.lw-wl-mat`)
- `src/js/54-navigation.js` (O-09 Gliederung nur Überschriften, ohne Abbildungen)
- `src/js/11-seiten.js` (O-09 4. Reiter `suchen`, `#lw-suchen` per JS in `#lw-sl-rolle`, grosse Folienminiaturen 128 px / Dokumentminiaturen 42 px, Klasse `lw-sl--praes`)
- `src/js/32-suchen.js` (O-09 Such-/Ersetzen-Kern öffentlich über `LW.suchen` mit Kontextschnipseln und Ereignis `suchen-aktualisiert`, Weiterleitung von `suchen.oeffnen` an `LW.navigationSuchen.oeffne`)
- `src/css/32-seitenleiste.css` (O-09 4-Reiter-Leiste schmal als Symbole / ab 300 px mit Wort, PowerPoint-Folienminiaturen `.lw-sl--praes`)

**Neu (10 Dateien + dieser Bericht):**
- `src/js/17b-bereiche.js`, `src/css/34b-bereiche.css` (O-07 Border-Register, Symbolstreifen rechts `#lw-border-rechts`, Stapeln unten, Zustand `bereiche2`)
- `src/js/17c-bereich-formatvorlagen.js`, `src/css/34d-formatvorlagen.css` (O-04 Formatvorlagen-Bereich rechts)
- `src/js/17d-bereich-auswahl.js`, `src/css/34c-auswahlbereich.css` (O-08 Auswahlbereich)
- `src/js/58c-zeichenwerkzeuge.js`, `src/css/58c-flyout.css` (O-06 Flyout-Untermenü und Zieh-Werkzeuge Textrahmen/Form mit 6-px-Einrasten)
- `src/js/54b-navigation-suchen.js`, `src/css/32b-navigation-suchen.css` (O-09 Reiter «Suchen» im Navigationsbereich links)
- `CRAFT-BERICHT.md`

#### Folgerunde (`git diff --name-status main`, Stand nach Merge `15c1bb3`, ausschliesslich Auftragsdateien)

**Neu (1 Datei):**
- `src/js/14f-band-praesentation.js` (8 Präsentationsreiter für `LW.BAND_O.praesentation` auf Basis von `14c-band-daten.js`, plus Übergangs- und Animations-Schnellbefehle kompatibel zu `72-uebergaenge.js` und `73-animationen.js`)

**Geändert (3 Dateien):**
- `src/REIHENFOLGE.json` (Eintrag `"js/14f-band-praesentation.js"` direkt nach `"js/14f-band-katalog.js"`)
- `src/js/17-panel.js` (`'aria-label': x[1]` direkt an jedem der 6 Reiter-Knöpfe in `#lw-panel-reiter`)
- `CRAFT-BERICHT.md` (dieser Bericht)

**Grenzen eingehalten [**gemessen**]:** Keine der gesperrten Dateien (`14-band.js`, `31-band.css`, `14c/14d/14e`, `14f-band-katalog.js`, `31b`, `16-rahmen.js`, `16b-schnellzugriff.js`, `79-lineal.js`, `19-zoomleiste.js`, `06*`, `10-editor.js`, `12-text.js`, `13-objekte.js`, `59-*`, `35-htmldossier.js`, `97-schutz.js`, `40-export-pdf.js`, `20-geruest.html`) und in der Folgerunde keine Datei ausserhalb des Auftrags wurde verändert.

---

### 3. Abweichungen von `c-oberflaeche.md` und Gründe

1. **Material-Knöpfe in O-06 behalten (E11):** `c-oberflaeche.md` sah ursprünglich vor, die 11 Material-Knöpfe aus `58-werkzeugleiste.js` zu entfernen. Gemäss Davids Entscheid E11 und `CRAFT-AUFTRAG.md` bleiben alle 11 Material-Knöpfe unverändert links in der Werkzeugleiste; im Präsentations-Reiter `Einfügen` fehlen sie entsprechend ebenfalls.
2. **CSS-Dateiname für Formatvorlagen-Bereich (`34d-formatvorlagen.css` statt `31c-katalog.css`):** `31c-katalog.css` gehört zum Band-Katalog aus O-04 in Projekt 1 (`craft-word`). Ein eigener Name im `34*`-Bereich vermeidet Dateikonflikte beim Zusammenführen.
3. **Symbolstreifen `#lw-border-rechts` als Geschwisterelement nach `#lw-zone-rechts`:** In `03-glas.js` löst `pointerenter` auf `#lw-zone-rechts` sofort `oeffne()` aus und blendet `#lw-zone-rechts` weg, bevor ein bestimmtes Symbol geklickt werden könnte. Als Geschwisterelement (`#lw-zone-rechts.lw-an + #lw-border-rechts`) bleibt `03-glas.js` unverändert, und jedes Symbol im zugeklappten Streifen lässt sich gezielt und flackerfrei anklicken.
4. **Symbol für Auswahlbereich (`master` aus `05-symbole.js`):** Da nur Symbole aus dem vorhandenen Satz verwendet werden dürfen, nutzt der Auswahlbereich das bereits vorhandene Ebenensymbol `master`.
5. **Reihenfolge-Ziehen im Auswahlbereich über `O.aendere`:** `O.reihenfolge()` kennt nur feste Schritte (`vorn`/`vor`/`zurueck`/`hinten`). Für beliebiges Ziehen an eine Zielposition nutzt `17d-bereich-auswahl.js` die öffentliche Methode `LW.objekte.aendere(...)`, ohne `13-objekte.js` zu verändern, mit vollem `⌘Z`-Verlauf.
6. **Anzeigedauer in `Übergänge` als Menüknopf + Kontrollkästchen statt `typen.zahl`:** In `14d-band-zeichner.js` (Z. 419) aktiviert `typen.zahl` Eingabefelder nur bei aktivem Textcursor (`LW.zielVorlage()`). Da auf einer Folie meist kein Textcursor steht und `14d-band-zeichner.js` gesperrt ist, nutzt `14f-band-praesentation.js` Menüknöpfe («Dauer ▾», «Zeit wählen ▾») plus Kontrollkästchen «Automatisch weiter» (`{ haken: 'uebergang.auto-an' }`) — damit funktionieren alle Zeitsteuerungen auf Folien sofort ohne Textcursor und ohne Eingriff in `14d-band-zeichner.js`.
7. **Zweizeilige Kurzbeschriftungen an grossen Kartenknöpfen:** Weil `.lw-bo-knopf--g .lw-bo-wort` bei `max-width: 82px` einzelne lange Wörter mit `…` abschneidet, nutzen lange zusammengesetzte Beschriftungen klare Kurzformen oder Trennstriche (`Folien-grösse`, `Effekt-Optionen`, `Referenten-Ansicht`, `Audio aufnehmen`, `Folien sortieren`, `Ablauf zeigen`, `Stilbereich`, `Zeichen`, `Auswahl`), während `name` und `tipp` den vollen Wortlaut behalten.
8. **Nicht geprüft / offen im Detail:**
   - Echtes Drag-and-Drop per Mauszeiger im Auswahlbereich (`dragstart`/`drop`) wurde im Code über `O.aendere` umgesetzt, im automatisierten Browserlauf jedoch über die Fussknöpfe (`objekt.vor`) und DOM-Prüfung (`draggable="true"`) verifiziert (**teilweise gemessen / Drag-Drop gelesen**).
   - Echter 400-ms-Lang-Klick per gedrückter Maustaste wurde im Browser über `LW.werkzeug.flyout('form')` und Maus-Ziehen geprüft; der `pointerdown`-Timer (400 ms) und die `click`-Sperre sind im Code gelesen (**Flyout gemessen, 400-ms-Haltegeste gelesen**).
   - Andocken rechter Bereiche per Ziehen auf die linke Seitenleiste (in `c-oberflaeche.md` O-07 als optionale Version 2 markiert) wurde zugunsten des stabilen Border-Modells plus senkrechtem Stapeln (oben/unten) weggelassen.
   - Die Folienmaster-Ansicht selbst gehört dem Kern (K-09c); der Knopf «Folienmaster» im Reiter `Ansicht` ruft die bestehende Funktion `P2` auf.

---

## Projekt 1 — Folgerunde NO-01: Altes Band zurückbauen (Zweig `craft-word`)

Stand: 28.11.2026 · Arbeitskopie: `.craft/word` (Zweig `craft-word`, `main` bis `66f10fd` gemergt in `a43de93`, Code-Commit `6c74c1d` «NO-01: Altes Band entfernt») · Gebaut mit `sh pruefen.sh` (`10 546 453 Bytes`, 0 JS-Syntaxfehler, 0 CSS-Klammerfehler, 0 neue Hex-Farbwerte) **[gemessen]**.

### 1. Stand NO-01

| Punkt | Stand | Belegart | Gemessene / geprüfte Ergebnisse |
|---|---|---|---|
| **Alter Zeichner & Reiterleiste entfernt** (`14-band.js`) | **erledigt** | gemessen | Alter Band-Zeichner, alte Reiterleiste (`#lw-band-reiter`), `KONTEXT`, `ordne` und `aktualisiere` entfernt (−554 Zeilen netto in `14-band.js`). Im Browser gemessen: `#lw-band-reiter` hat `0` `[role="tab"]`-Elemente (`display: none`), `#lw-band-inhalt` hat `0` Kinder (`display: none`). |
| **Befehlsdaten & Helfer erhalten** (`14-band.js`) | **erledigt** | gemessen | `LW.FUNKTIONEN`, `LW.auskunft`, `LW.BAND_TEILE` (Datenbasis für `LW.bandO_T`), `KSYMBOLE` (`k-*`), `LW.bandKlappe`, `[data-verlauf]`-Knöpfe für `16b-schnellzugriff.js`, E12-Drehregler (`drehregler`/`fuelleDreh`) und `LW.bandHilfen` (für `14d`, `14e`, `14f`, `14g`, `16b`) beibehalten; `tabelleHier()` liest den aktuellen Tabellenblock aus `LW.bandKontext.stand().blockId`. |
| **Veraltete Stile entfernt** (`31-band.css`) | **erledigt** | gemessen | Nur noch die aktiv genutzten Stile für `.lw-band-kopf`, `#lw-band-klappe`, `#lw-band-verlauf`, `.lw-band-rund*`, `.lw-band-farbe*`, `.lw-dreh*`, `.lw-band-menu*` und Band-Tipps behalten; alte Reiter-, Zeilen- und Knopfstile entfernt; `#lw-band-reiter, #lw-band-inhalt { display: none; }` gesetzt. |
| **Schalter `band-gestalt` & `'alt'` entfernt** (`14d-band-zeichner.js`) | **erledigt** | gemessen | `LW.bandO.gestalt === undefined`, `!LW.befehle['band.gestalt']`, `BAND_ALT` und `synceBefehlsfeld()` entfernt. `#lw-band` erhält dauerhaft `lw-band--office`; `LW.bandO.istOffice()` bleibt als Kompatibilitätsfunktion (`return true`) für die nicht bearbeiteten Module `14e`, `14g`, `14h` erhalten. Bei `doc-geladen` wird synchron neu gezeichnet, damit beim Wechsel Dokument ↔ Präsentation keine veralteten Reiter hängenbleiben. |
| **`LW.BAND` auf neue Struktur umgestellt** (`14c-band-daten.js`, `18-befehlsfeld.js`) | **erledigt** | gemessen | `LW.BAND === LW.BAND_O` (Objekt mit `dokument`, `praesentation`, `kontext`, `verborgen`, kein Array). `LW.bandAbdeckung()` gibt `[]` zurück (**0 fehlende Befehle**). `18-befehlsfeld.js` durchläuft alle vier Bereiche inkl. verschachtelter `gruppen`/`stapel`/`zeilen` sowie `LW.BAND_TEILE` (M21-verborgene Befehle) und zeigt den Reiternamen (`Reiter …`) als Unterzeile. |

### 2. Geänderte Dateien (`git diff --name-status 66f10fd..HEAD`, nur die 5 erlaubten Code-Dateien + Bericht)

- `src/js/14-band.js` — alter Zeichner, Reiterleiste und Kontext-Logik entfernt; Befehlsdaten (`LW.BAND_TEILE`), `LW.FUNKTIONEN`, `LW.auskunft`, `k-*`-Symbole, `LW.bandKlappe`, `[data-verlauf]`, E12-Drehregler und `LW.bandHilfen` erhalten.
- `src/css/31-band.css` — nicht mehr gebrauchte Altband-Stile entfernt; gemeinsame Basisstile für Kopf, Klappe, Verlauf, Farbfelder, Drehregler, Menüs und Tipps behalten.
- `src/js/14c-band-daten.js` — liest `LW.BAND_TEILE`, führt `verborgen` in `LW.BAND_O`, setzt `LW.BAND = LW.BAND_O`.
- `src/js/14d-band-zeichner.js` — `band-gestalt`, `'alt'`, `BAND_ALT` und `synceBefehlsfeld()` entfernt; dauerhaft Office-Band, synchrones Neuzeichnen bei `doc-geladen`.
- `src/js/18-befehlsfeld.js` — auf die neue Objektstruktur von `LW.BAND` umgestellt (`dokument`, `praesentation`, `kontext`, `verborgen` + Fallback `LW.BAND_TEILE`).
- `CRAFT-BERICHT.md` — dieser Abschnitt.

Keine weiteren Projektdateien wurden verändert **[gemessen via `git diff --name-status 66f10fd..HEAD`]**.

### 3. Browser-Prüfung (eigener Lauf + 2 unabhängige Subagenten auf eigenen Ports)

Hinweis: Der eingebaute Webview-Browser-Subagent ist weiterhin durch `ISOLATED_WORLD_UNAVAILABLE` blockiert; die Prüfungen liefen daher in Headless-Chrome (isoliertes Profil, ohne Installationen) gegen lokale Testserver auf drei getrennten Ports **[gemessen]**:

1. **Eigener Gesamtlauf (`http://127.0.0.1:8849/neu/index.html`)** **[gemessen]**:
   - `0` Konsolenfehler, `0` Laufzeitfehler, `LW.bandAbdeckung()` = `[]`.
   - Dokument (7 Reiter), Präsentation (8 Reiter), Lernpfad (7+1 Reiter), alle 4 Kontextreiter (Tabelle + Stil-Menü, Objekt, Bild, Lernpfad) und `⌘K` (17 Suchbegriffe) bestanden.
2. **Subagent 1 (`http://127.0.0.1:8851/neu/index.html`, Chrome-Debug-Port `9251`)** **[gemessen durch Subagent 1]**:
   - `0` Konsolenfehler, `0` Page-Exceptions.
   - Rückbau bestätigt: `LW.bandAbdeckung()` = `[]`, `LW.bandO.gestalt === undefined`, `!LW.befehle['band.gestalt']`, `#lw-band-reiter` (`0` Tabs, `display: none`), `#lw-band-inhalt` (`0` Kinder, `display: none`), `LW.BAND` hat Schlüssel `dokument`, `praesentation`, `kontext`, `verborgen`.
   - **Dokument** (7 Reiter durchgeklickt): `Start` (47 Bedienelemente), `Einfügen` (32), `Entwurf` (11), `Layout` (23), `Referenzen` (10), `Überprüfen` (23), `Ansicht` (10). E12-Drehregler-Popover öffnet `.lw-dreh`; `LW.bandKlappe(true/false)` schaltet `lw-band--zu` (Bandhöhe `124 px` ↔ `40.8 px`); Schnellzugriffsleiste `#lw-schnell` sichtbar mit 6 Knöpfen.
   - **Alle 4 Kontextreiter** geprüft:
     - **Tabelle**: `k-tabellenentwurf` (3 Knöpfe, Klick auf `Tabellenstil▾` öffnet `#lw-menues .lw-menu` mit 5 Einträgen) und `k-tabellenlayout` (11 Knöpfe).
     - **Objekt** (Textrahmen gewählt): `k-objekt` sichtbar (20 Knöpfe).
     - **Bild** (1×1-PNG via `LW.bilder.freiEinfuegen` gewählt): `k-bild` sichtbar (17 Knöpfe).
     - **Lernpfad** (`doc.lernpfad` gesetzt und wieder entfernt): `k-lernpfad` sichtbar (8 Knöpfe) und danach wieder ausgeblendet.
3. **Subagent 2 (`http://127.0.0.1:8852/neu/index.html`, Chrome-Debug-Port `9252`)** **[gemessen durch Subagent 2]**:
   - `0` Konsolenfehler, `0` Page-Exceptions, `0` Log-Fehler.
   - **Präsentation** (alle 8 Reiter durchgeklickt, `#lw-band-inhalt` überall `0` Kinder): `Start` (37), `Einfügen` (21), `Entwurf` (12), `Übergänge` (1), `Animationen` (1), `Bildschirmpräsentation` (4), `Überprüfen` (23), `Ansicht` (11).
   - **Lernpfad-Dokument** (alle 7 Dokumentreiter + Kontextreiter `Lernpfad` durchgeklickt): `Start` (44), `Einfügen` (22), `Entwurf` (11), `Layout` (23), `Referenzen` (10), `Überprüfen` (23), `Ansicht` (10), `Lernpfad` (8).
   - **Befehlsfeld `⌘K`**: alle 17 Suchbegriffe aus Dokument (`Formatvorlagen`, `Ausfüllfelder`, `Designs`, `Silbentrennung`, `Inhaltsverzeichnis`, `Rechtschreibung`, `Lineal`), Präsentation (`Übergänge`, `Animationen`, `Referentenansicht`), Kontext (`Gruppieren`, `Zuschneiden`, `Tabellenstil`, `Tabelle teilen`, `Baustein einfügen`) und M21-verborgen (`Bilder`, `Als Word-Datei speichern`) lieferten passende Treffer mit korrektem Reiternamen.
   - **Überlauf-Stichprobe bei `760×900 px`**: `document.documentElement` `760/760 px`, `#lw-band-o-inhalt` `738/738 px`, `#lw-band-o-reiter` `688/688 px`, **0 Überlappungen** bei sichtbaren Reitern und Bedienelementen (Hinweis: `.lw-band-kopf` meldet `scrollWidth 801 px` nur wegen des ausgeblendeten CSS-Tipps `::after` an `#lw-band-klappe` am rechten Rand, nicht wegen Überlauf im Band).

### 4. Offene Punkte (unverändert, warten auf Kern)

- Tabstopps (`O-05c`), Absatzschattierung, Absatzrahmen und Absatz sortieren warten unverändert auf den Kern (nicht Teil von NO-01).
