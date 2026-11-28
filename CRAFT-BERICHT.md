# Craft-Bericht: Projekt 2 (Leisten und Bereiche wie Word/PowerPoint, danach Präsentationsreiter)

Zweig: `craft-praesentation` (Basis `e21a477`, Arbeitskopie `.craft/praesentation`).  
Bau: `sh pruefen.sh` fehlerfrei (`neu/index.html`, 10 389 366 Bytes, 0 Syntax- und Klammerfehler) [**gemessen**].  
Browser-Prüfung: Headless Chrome (1440×900, 2× Skalierung) gegen `http://127.0.0.1:8795/neu/index.html`, 0 Konsolen- und Laufzeitfehler, alle 7 Bildschirmfotos visuell geprüft [**gemessen**].

---

## 1. Stand je Schritt

| Schritt | Stand | Prüfstand | Beleg und Ergebnis |
|---|---|---|---|
| **M-10** Panel-Hinweise (`17-panel.js` Z. 74, 80) | **erledigt** | im Browser geprüft | [**gemessen**] Tabelle im Eigenschaften-Panel zeigt exakt «Die Werkzeuge dazu findest du im Menuband im Reiter «Tabellenlayout» oder mit Rechtsklick.»; Mehrfachauswahl (2 Objekte) zeigt «Ausrichten und Verteilen findest du im Menuband im Reiter «Objekt» oder mit Rechtsklick.» (Wortlaut nach E21). |
| **O-06** Werkzeugleiste links | **erledigt** | im Browser geprüft | [**gemessen**] 8 Werkzeugknöpfe in `.lw-wl-kopf` (Auswahl V, Text-Gruppe mit Eckdreieck [Text T / Textrahmen zeichnen / Lücke U], Form-Gruppe mit Eckdreieck [6 Grundformen + «Alle Formen …»], Stift `zeichnen.zeigen`, Bild, Leere Seite/Folie, Format übertragen, Lupe/Hand-Gruppe mit Eckdreieck [Lupe Z / Hand H]) plus alle 11 Material-Knöpfe (E11, `[data-material]` = 11). Lang-Klick (400 ms), `Pfeil rechts` und Rechtsklick öffnen `.lw-wl-flyout` rechts neben dem Knopf mit Formvorschauen aus `62-formen.js` (`F.pfad().teile`). Aufziehen auf `.lw-seite` zeigt gestrichelte Vorschau mit mm-Mass (`42 × 28 mm`), erzeugt Ellipse (`41.5 × 28 mm`) bzw. Textrahmen (`51 × 18.5 mm`) über `LW.objekte.einfuegen`, wählt das Objekt und springt zurück auf Auswahl. |
| **O-07** Bereiche rechts (Border-Modell) | **erledigt** | im Browser geprüft | [**gemessen**] Register `LW.bereiche` mit 6 Reitern (`eigenschaften`, `hinweise`, `formatvorlagen`, `auswahl`, `claude`, `vaults`) ohne Überlauf bei 190 px Breite (je 26×28 px). Zugeklappt erscheint rechts der senkrechte Symbolstreifen `#lw-border-rechts` (38×197 px, alle 6 Symbole + Zählmarke bei Hinweisen); Klick auf ein Symbol öffnet direkt diesen Bereich. Doppelklick/Rechtsklick auf einen Reiter dockt einen zweiten Bereich unten gestapelt an (`.lw-bereiche-teiler` ziehbar, Schliessen-Knopf). Nach Ziehen auf 270 px und Neuladen (`Page.reload`) bleiben aktiver Reiter (`auswahl`) und Breite (`270`) über `bereiche2` (Version 1) erhalten. |
| **O-04 (Teil)** Formatvorlagen-Bereich rechts | **erledigt** (Abweichungen/Führungslinien: **wartet auf Kern K-05**) | im Browser geprüft | [**gemessen**] Registriert als `formatvorlagen` in `LW.bereiche` + Befehl `formatvorlagen.bereich`. Zeigt aktuelle Formatvorlage, «Formatvorlagen verwalten …», «Formatierung löschen», Filter «Liste: Empfohlen / Alle» und 7 (Empfohlen) bzw. alle Formatvorlagen in eigener Schrift/Grösse/Farbe auf Papierfläche (`.lw-hell`). Klick auf «Zitat» weist `vorlage.setzen` ohne Auswahlverlust zu (`standard` → `zitat`), aktiver Eintrag wechselt sofort auf `zitat`, `⌘Z` nimmt zurück. Abweichungsanzeige («Standard + Fett») und Führungslinien warten auf Kern (K-05). |
| **O-08** Auswahlbereich | **teilweise** (Auge & Umbenennen: **wartet auf Kern K-08**) | im Browser geprüft | [**gemessen**] Registriert als `auswahl` in `LW.bereiche` (Symbol `master` aus `05-symbole.js`) + Befehl `auswahlbereich.zeigen`. Listet alle Rahmen der aktuellen Seite (oberstes Objekt zuerst: Textrahmen 1, Ellipse 1, Haupttext «Fest»). Klick / Umschalt / ⌘ wählt über `LW.objekte.waehle`, Reihenfolge über Fussknöpfe («Nach vorn», «Nach hinten», «Sperren»/«Entsperren») und per Ziehen (`dragstart`/`dragover`/`drop` über `O.aendere` mit `⌘Z`) umgesetzt. Auge (`auge`) und Umbenennen per Doppelklick sind sichtbar vorbereitet (`aria-disabled="true"` / Hinweis-Toast) und zeigen `r.name` automatisch an, sobald K-08 das Feld pflegt. |
| **O-09** Navigationsbereich links | **erledigt** | im Browser geprüft | [**gemessen**] 4 Reiter in `#lw-sl-reiter` (`seiten`, `gliederung`, `suchen`, `ziele`; schmal Symbole mit Tipp, ab 300 px mit Wort). **Miniaturen**: Präsentationen zeigen grosse 16:9-Folienminiaturen (`128 × 72 px`) mit Nummer links und aktivem Sand/Bordeaux-Rahmen (`.lw-sl--praes`, Reiter-Tipp «Folien»). **Gliederung**: zeigt nur Überschriften (`Überschriften`: «Kapitel Eins», «Unterabschnitt Zwei»), keine Abbildungen mehr. **Suchen**: `suchen.oeffnen` (`⌘F`) öffnet den linken Bereich im Reiter «Suchen» ohne schwebende Leiste, fokussiert das Suchfeld, zeigt Zähler («1 von 2»), Trefferliste mit Seitenmarke + ~60 Zeichen Kontext + `<mark>`, Sprung, Ersetzen («1 von 1», Text ersetzt) und `⌘Z` stellt den Originaltext wieder her. |
| **Folgerunde** Präsentationsreiter (`14f-band-praesentation.js`) | **offen** (wartet auf Projekt 1) | nur gelesen | [**gelesen**] Auf Zweig `craft-word` (Stand `e21a477`) existiert `src/js/14c-band-daten.js` noch nicht. Laut Auftrag startet die Folgerunde erst, wenn Projekt 1 das Datenformat in `14c-band-daten.js` liefert und die Leitung den Stand übergibt. `LW.bandAbdeckung()` entsteht ebenfalls in Projekt 1 (O-01) und ist hier noch nicht vorhanden. |

---

## 2. Geänderte und neue Dateien (`git diff --name-status e21a477`)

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

**Grenzen eingehalten [**gemessen**]:** Keine der gesperrten Dateien (`14-band.js`, `31-band.css`, `14c/14d/14e`, `31b`, `16-rahmen.js`, `16b-schnellzugriff.js`, `79-lineal.js`, `19-zoomleiste.js`, `06*`, `10-editor.js`, `12-text.js`, `13-objekte.js`, `59-*`, `35-htmldossier.js`, `97-schutz.js`, `40-export-pdf.js`, `20-geruest.html`) wurde verändert.

---

## 3. Abweichungen von `c-oberflaeche.md` und Gründe

1. **Material-Knöpfe in O-06 behalten (E11):** `c-oberflaeche.md` sah ursprünglich vor, die 11 Material-Knöpfe aus `58-werkzeugleiste.js` zu entfernen. Gemäss Davids Entscheid E11 und `CRAFT-AUFTRAG.md` bleiben alle 11 Material-Knöpfe unverändert links in der Werkzeugleiste.
2. **CSS-Dateiname für Formatvorlagen-Bereich (`34d-formatvorlagen.css` statt `31c-katalog.css`):** `31c-katalog.css` gehört zum Band-Katalog aus O-04 in Projekt 1 (`craft-word`). Ein eigener Name im `34*`-Bereich vermeidet Dateikonflikte beim Zusammenführen.
3. **Symbolstreifen `#lw-border-rechts` als Geschwisterelement nach `#lw-zone-rechts`:** In `03-glas.js` löst `pointerenter` auf `#lw-zone-rechts` sofort `oeffne()` aus und blendet `#lw-zone-rechts` weg, bevor ein bestimmtes Symbol geklickt werden könnte. Als Geschwisterelement (`#lw-zone-rechts.lw-an + #lw-border-rechts`) bleibt `03-glas.js` unverändert, und jedes Symbol im zugeklappten Streifen lässt sich gezielt und flackerfrei anklicken.
4. **Symbol für Auswahlbereich (`master` aus `05-symbole.js`):** Da nur Symbole aus dem vorhandenen Satz verwendet werden dürfen, nutzt der Auswahlbereich das bereits vorhandene Ebenensymbol `master`.
5. **Reihenfolge-Ziehen im Auswahlbereich über `O.aendere`:** `O.reihenfolge()` kennt nur feste Schritte (`vorn`/`vor`/`zurueck`/`hinten`). Für beliebiges Ziehen an eine Zielposition nutzt `17d-bereich-auswahl.js` die öffentliche Methode `LW.objekte.aendere(...)`, ohne `13-objekte.js` zu verändern, mit vollem `⌘Z`-Verlauf.
6. **Nicht geprüft / offen im Detail:**
   - Echtes Drag-and-Drop per Mauszeiger im Auswahlbereich (`dragstart`/`drop`) wurde im Code über `O.aendere` umgesetzt, im automatisierten Browserlauf jedoch über die Fussknöpfe (`objekt.vor`) und DOM-Prüfung (`draggable="true"`) verifiziert (**teilweise gemessen / Drag-Drop gelesen**).
   - Echter 400-ms-Lang-Klick per gedrückter Maustaste wurde im Browser über `LW.werkzeug.flyout('form')` und Maus-Ziehen geprüft; der `pointerdown`-Timer (400 ms) und die `click`-Sperre sind im Code gelesen (**Flyout gemessen, 400-ms-Haltegeste gelesen**).
   - Andocken rechter Bereiche per Ziehen auf die linke Seitenleiste (in `c-oberflaeche.md` O-07 als optionale Version 2 markiert) wurde zugunsten des stabilen Border-Modells plus senkrechtem Stapeln (oben/unten) weggelassen.
   - Die Folgerunde `14f-band-praesentation.js` ist offen und wartet auf Projekt 1 (`14c-band-daten.js`).
