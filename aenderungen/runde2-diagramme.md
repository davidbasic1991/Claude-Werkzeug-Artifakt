# Runde 2, Paket «diagramme»: Bericht

Stand 28.11.2026. Geändert: `src/js/84-diagramme.js`, `src/js/65-schaubild.js`. Neu: `src/js/84b-mermaid.js`, `src/css/84b-mermaid.css`, `lib-neu/mermaid.min.js`, `material/lizenzen/mermaid.txt`, Testseite `material-bau/werkzeug/mermaid-test.html`. Heruntergeladen nach `material-bau/roh/diagramme/` (npm-Tarballs, entpackt, nichts ausgeführt). `bauen.py` nicht ausgeführt.

## Für die Leitung (REIHENFOLGE.json und Bauen)
- `js/84b-mermaid.js` **nach** `js/84-diagramme.js` eintragen (braucht `LW.grafik` aus 83 beim Laden). `css/84b-mermaid.css` neben `css/83-diagramme-formeln.css`.
- `lib-neu/mermaid.min.js` muss als `lib/mermaid.min.js` neben der Seite liegen (Nebendatei, **nicht** in die index.html einbetten). Das Modul lädt sie über `LW.ladeSkript('lib/mermaid.min.js')`.
- `material/lizenzen/mermaid.txt` in die Liste «Quellen und Lizenzen» aufnehmen (Paket «kern»).

## 1. Mehr Diagrammarten (84-diagramme.js, Chart.js 4.6.2)

| Art (id) | Name im Dialog | umgesetzt | wie |
|---|---|---|---|
| stapelsaeulen | Säulen gestapelt | ja | `bar`, x und y `stacked`; Zahlen mitten im Stück, Schrift nach Kontrast |
| stapelbalken | Balken gestapelt | ja | wie oben, `indexAxis: 'y'` |
| flaeche | Fläche | ja | `line` mit `fill: 'origin'`, Fläche 35 % deckend |
| punkte | Punkte (Streuung) | ja | `scatter`; linke Spalte = Wert nach rechts (Zahl), jede Zahlenspalte = Gruppe, Wert nach oben |
| netz | Netz | ja | `radar`, Skala `r`, mindestens 3 Zeilen |
| polar | Polarfläche | ja | `polarArea`, wie Kreis: erste Zahlenspalte, eine Farbe je Stück |
| kombi | Säulen und Linie | ja | letzte Zahlenspalte als Linie (`type: 'line'`, vorn), die anderen als Säulen; mindestens 2 Spalten |
| blasen | Blasen | ja | `bubble`; linke Spalte = Name, Zahlenspalten 1/2/3 = nach rechts, nach oben, Grösse; Fläche der Blase wächst mit der Zahl; Namen stehen immer neben der Blase |

**Datenfeld, rückwärtsverträglich:** Das Modell `kategorien` + `reihen[].werte` trägt alle Arten, auch Streuung und Blasen, darum gibt es **kein neues Pflichtfeld**:
- Streuung: die Zahl in der linken Spalte ist x (gelesen mit derselben `zahl()` wie alle Zahlen, z. B. «3,5»). Wie in Excel: erste Spalte x, weitere Spalten y-Reihen.
- Blasen: die ersten drei Zahlenspalten (x, y, Grösse), eine Zeile = eine Blase. Wie in Excel.
- Neu und freiwillig: `reihen[i].farbe` (`'@akzent'`, `'@flaeche'`, `'@linie'`, `'@text'`, `'@ueberschrift'` oder `#RRGGBB`). `ordne()` schreibt das Feld nur, wenn es gesetzt ist; alte Dokumente (`diagramm.v:1`, fünf alte Arten, ohne `farbe`) ergeben dieselben Daten wie vorher (geprüft im Browser: `ordne` einer alten Reihe gibt `{"name":"","werte":[1]}`).

**Dialog:** Je Art eigene Spaltennamen und eine Hilfe über dem Gitter (z. B. bei Blasen Platzhalter «Nach rechts», «Nach oben», «Grösse»); beim Wechsel auf Blasen bzw. Säulen und Linie kommen fehlende Zahlenspalten leer dazu. Neue Prüfsätze in `mangel()` (Netz unter 3 Zeilen, Kombi unter 2 Spalten, Punkte ohne Zahl links, Blasen ohne 3 Spalten oder mit negativer Grösse). Beschriftungen der Achsen sind bei Kreis, Ring, Polarfläche und Netz verborgen.

**Farbwahl je Reihe:** umgesetzt. Unter dem Namen jeder Zahlenspalte eine Auswahl «Farbe: automatisch / Akzent / Fläche / Linie / Text / Überschrift» (Rollen aus `LW.FARBROLLEN`, aufgelöst mit `LW.farbe` beim Zeichnen). Bei Kreis, Ring, Polarfläche und Blasen verborgen, weil dort jedes **Stück** eine eigene Farbe hat (eine Farbe je Reihe hätte dort keine Wirkung). Der Kopfkommentar ist angepasst. Hinweis: Das PNG behält die Farbe, mit der es gezeichnet wurde; nach einem Designwechsel ändert sich ein Diagramm erst beim nächsten «Übernehmen» (wie bisher, kein Nachführen wie bei Schaubildern).

**Alternativtext:** `altText()` kennt alle neuen Arten (Streuung als «x / y», Blasen mit «nach rechts, nach oben, Grösse», bei Kombi steht «(Linie)» an der letzten Reihe; Kürzung unter 250 Zeichen wie bisher).

**Befehl:** `diagramm.einfuegen` mit einem Objekt-Argument (`{ art }`) öffnet jetzt immer ein **neues** Diagramm, auch wenn eins gewählt ist (vorher hätte es das gewählte bearbeitet). Ohne `kategorien` im Objekt gilt dasselbe wie ohne Argument (Zahlen aus der Tabelle an der Schreibmarke oder leere Zeilen), nur mit der gewünschten Art. Aufrufer mit Objekt gab es bisher keine (`grep -rn "diagramm.einfuegen" src/js`).

## 2. Mermaid als neue Art (84b-mermaid.js)

**Bibliothek: Mermaid 11.17.2**, Datei `dist/mermaid.min.js` (IIFE, setzt `globalThis.mermaid`), **3 572 661 Bytes**, sha256 `581ed7d7…5390eb8`.
Warum nicht die neueste Fassung (gemessen mit `npm pack`, Grösse von `dist/mermaid.min.js`):

| Fassung | Grösse | |
|---|---|---|
| 12.4.0 (neueste, 27.11.2026) | 5 756 654 Bytes | über 4 MB |
| 12.0.0 (erste 12er) | 5 575 485 Bytes | über 4 MB |
| **11.17.2** (letzte 11er) | **3 572 661 Bytes** | gewählt |
| 10.9.8 | 3 337 857 Bytes | älter, weniger Arten |

Geprüft in 11.17.2: kein `import(`, kein `importScripts`, kein `XMLHttpRequest`, kein `new Worker`, kein `eval(`/`new Function`, kein `createElement("script")`; die 28 Treffer für `fetch(` sind alle die Methode `.fetch()` des KaTeX-Parsers (der einzige Treffer ohne Punkt davor ist die Methodendefinition `fetch(){…}`). Kein `</script` in der Datei. Im Browser lud die Testseite nur eigene Dateien (`performance.getEntriesByType('resource')`: mermaid.min.js, Modul, Schrift; **0 fremde Anfragen**). Lizenz MIT (LICENSE im Paket) nach `material/lizenzen/mermaid.txt`, mit Hinweis auf die mitgebündelten Lizenzen (lodash, DOMPurify 3.4.12 Apache-2.0/MPL-2.0, jQuery-Teile, Underscore).

**Im Dokument:** Bildblock mit `mermaid = { v:1, art, text, altAuto }` (`art` = Vorlagen-Id, wenn der Text zur Vorlage passt, sonst die erste passende, sonst `'eigen'`). `G.art('mermaid', …)` angemeldet: Doppelklick und Rechtsklick öffnen den Dialog (83-grafik.js). `block.b` = gewünschte Breite oder natürliche Breite (16 px im Diagramm = Grundschrift des Dokuments), begrenzt mit `G.passeBreite`; `block.v` = Höhe/Breite des PNG.

**PNG:** SVG von Mermaid, Inter als `@font-face` mit `data:`-URL eingebettet (über `LW.holeDatei('schriften/InterVariable.woff2')`, also auch aus dem Eingebetteten), auf weisse Leinwand, Faktor 2 bis 4 (Ziel rund 2400 Bildpunkte an der längeren Kante, höchstens 8000). Gemessen: 17 Vorlagen ergeben 2214 bis 2640 Bildpunkte breit.
**Sicherheit:** `securityLevel: 'strict'`, `htmlLabels: false` (auch `flowchart`/`class`), Reise mit `textPlacement: 'tspan'` (sonst 3 × `foreignObject`, gemessen). Liste `secure` sperrt, dass `%%{init}%%` im Text Sicherheit, Thema, Farben, Schrift oder `htmlLabels` ändert. Enthält ein SVG trotzdem `foreignObject`, kommt eine verständliche Meldung statt einer gesperrten Leinwand. **Gemessen: 0 `foreignObject` in allen 17 Vorlagen.**
**Farben:** `theme: 'base'`, `themeVariables` aus `LW.farbe` @akzent, @flaeche, @text, @linie (Kästen, Linien, Gantt, Quadranten, Abschnitte als Abstufungen des Akzents, Schrift nach Kontrast 4,5); Kreisstücke: Akzent, dann gut unterscheidbare Farben.

**Vorlagen (17), je mit deutschem Beispiel und zwei Sätzen Anleitung:** Flussdiagramm, Ablauf mit Entscheidung, Mindmap, Zeitstrahl, Ablauf zwischen Personen (Sequenz), Zustände, Zeitplan (Gantt), Organigramm, Kreis aus Text, Quadranten, Erlebnis-Reise (journey), dazu was 11.17.2 sauber kann: Mengen (Venn, `venn-beta`), Ursachen (Fischgräte, `ishikawa`), Aufgabenbrett (`kanban`), Säulen und Linie aus Text (`xychart-beta`), Netz aus Text (`radar-beta`), Flächen nach Grösse (`treemap-beta`).
**Nicht als Vorlage (begründet):**
- Mengenfluss (`sankey-beta`): **nicht umgesetzt**, weil der Leser keine Umlaute kann. Messwert: `sankey-beta` mit «Ausflüge» (auch in Anführungszeichen) ergibt `Parse error on line 2 … Expecting 'DQUOTE', got 'ESCA…'`; ohne Umlaute geht es. Für deutsche Texte untauglich.
- Klassen, ER, gitGraph, C4, Architektur, Paket, Anforderung, Railroad, Wardley, Cynefin, Swimlane, Eventmodeling, treeView, block: technische Arten für Informatik, nicht für Laien. Sie lassen sich trotzdem als eigener Text schreiben (Art `'eigen'`); ungeprüft, ob jede ohne `foreignObject` zeichnet (der Schutz oben fängt das ab).

**Dialog:** links Vorlagen (Auswahlkarten, Pfeiltasten), Mitte Text (Monospace) mit Anleitung der Vorlage, Breite (leer = automatisch), Alternativtext; rechts Live-Vorschau (300 ms nach dem letzten Tastendruck). Wechsel der Vorlage ersetzt geänderten Text nur nach Rückfrage («Text ersetzen?»). Fehler: `LW.fehlerText(new Error(satz), 'Das Diagramm lässt sich so nicht zeichnen')`, z. B. «… In Zeile 2 oder kurz davor stimmt die Schreibweise nicht. Prüfe Pfeile, Klammern, Anführungszeichen und Doppelpunkte und vergleiche mit der Vorlage.»; darunter die betroffene Zeile des eigenen Texts. Kein Rohtext von Mermaid (nur in der Konsole). Knöpfe «Abbrechen», «Einfügen»/«Übernehmen», beim Bearbeiten «Diagramm löschen»; `eingabe: true`.
**Befehle:** `mermaid.einfuegen` (arg: Vorlagen-Id `'fluss'` oder `'mermaid-fluss'`, Block-Id, `{ art, text }` oder nichts) und `mermaid.bearbeiten` (versteckt). Kein Band-Knopf: Das Band gehört Paket «kern» (14-band.js). Vorschlag: neben «Diagramme» ein Eintrag «Diagramm aus Text» mit `mermaid.einfuegen`.

**Export (im Code geprüft):** Der Block ist `typ: 'bild'` mit `medienId`, `b`, `v`, `alt`. PDF: `40-export-pdf.js:932-944` bettet jedes Bild eines Blocks über `blk.medienId` als PNG ein. Word: `45-export-word.js:413-424` nimmt `medienId`, `b`, `v`, `alt` (PNG erlaubt), Aufruf in `:636` für `b.typ === 'bild'`. PowerPoint: `42-export-pptx.js:757` (Segment `bild`), `:832` (Medien sammeln), `:228-236` (`addImage` mit Alternativtext). Kein Exportmodul liest `diagramm`/`formel`/`schaubild` (grep ohne Treffer), darum gilt dasselbe für `mermaid`.

## 3. Anbieter für das Material-Fenster
- Reiter `diagramme` (in 84-diagramme.js, angemeldet bei `'start'` nur `if (LW.material && LW.material.anbieter)`): 13 Chart.js-Arten (gruppe «Aus Zahlen») + 17 Mermaid-Vorlagen (gruppe «Aus Text», Ids `mermaid-…`, geliefert von `LW.mermaid.material`). Ein Reiter, ein Anbieter: Darum sammelt 84-diagramme.js beide Gruppen. `vorschau(id, px)` = eigene kleine SVG je Art in `currentColor`, **ohne** Bibliothek (geprüft: nach Zeichnen aller 30 Vorschauen ist `window.mermaid` nicht geladen). `einfuegen(id)` öffnet `diagramm.einfuegen` mit `{ art }` bzw. `mermaid.einfuegen` mit der Id. `haeufig`: Säulen, Balken, Linien, Kreis, Säulen gestapelt, Flussdiagramm, Ablauf mit Entscheidung, Mindmap, Zeitstrahl, Zeitplan.
- Reiter `schaubilder` (in 65-schaubild.js `init`): 12 Arten, Vorschau = Symbol der Art, `einfuegen(id)` = `schaubild.einfuegen` mit `{ art: id }`. Geprüft, wie der Dialog das liest: `dialog(null, { art })` → `ordne` setzt die Art, ohne `zeilen` kommt der Beispieltext der Art in das Feld (`65-schaubild.js`, Zeile mit `textStart`). Geändert: Mit Objekt-Argument öffnet der Befehl jetzt immer ein **neues** Schaubild (vorher hätte ein gewähltes Schaubild Vorrang gehabt). `haeufig`: 10 Arten.

**Neue Schaubild-Arten (umgesetzt, gleiches Feld `schaubild`, nur neue Werte für `art`):** Matrix 2 × 2 (vier Titel, Punkte eingerückt; zwei Gegenüberstellungen übereinander), Trichter (umgekehrte Pyramide), Stufen (Treppe, Text oben in der Stufe), Venn mit 2 oder 3 Kreisen (halb durchsichtig, eine eingerückte Zeile = Schnittmenge), Mittelpunkt mit Strahlen (erste Zeile Mitte, 2 bis 11 Strahlen). Je mit Symbol, Anleitung, Beispiel, Prüfsätzen in `mangel()` und Alternativtext. «Farbweise» (gefüllt/hell), «Farben ans Design anpassen», PNG und Export bleiben wie bei den alten Arten. Hinweis: Ältere Fassungen des Werkzeugs würden ein Schaubild mit neuer Art beim Bearbeiten als «Liste» öffnen (`artDef` fällt auf die erste Art zurück); das Bild selbst bleibt richtig.

## 4. Tempo
Beim Start wird nichts geladen: Chart.js lädt beim ersten Zeichnen eines Diagramms, Mermaid beim Öffnen des Dialogs «Diagramm aus Text», die Schrift fürs PNG erst beim Einfügen. Beim Start laufen nur das Anmelden der Befehle und der zwei Anbieter.

## Geprüft
- `node --check` ohne Fehler: `84-diagramme.js`, `65-schaubild.js`, `84b-mermaid.js`. Kein `</script`, kein `ß`. CSS: Klammern 23/23, nur vorhandene Tokens (geprüft in `00-werte.css`).
- **Browser (Playwright, Chromium), Server aus einer Kopie im Scratch-Ordner:**
  - Testseite `material-bau/werkzeug/mermaid-test.html` (liest den Teil `TESTBAR` direkt aus `84b-mermaid.js`, also dieselben Vorlagen und Einstellungen): **17 von 17 Vorlagen gezeichnet**, 0 `foreignObject`, je 32 bis 68 ms, 0 fremde Anfragen; 5 Fehlertexte geprüft (4 mit Satz und Zeile, 1 Gantt-Fehler nimmt Mermaid stillschweigend hin). Inter im PNG: Bild mit eingebetteter Schrift unterscheidet sich in 16 658 Bildpunkten vom Bild mit Systemschrift.
  - Gebaute App aus `neu/` (Stand vor dieser Runde) mit eingespieltem `84b-mermaid.js`/CSS: Dialog öffnet mit Vorlage «Ablauf mit Entscheidung», Vorschau erscheint, Fehlermeldung bei kaputter Klammer, «Einfügen» legt einen Bildblock mit `mermaid`-Feld, PNG, `b`, `v` und Alternativtext an; `mermaid.bearbeiten` öffnet «Diagramm aus Text bearbeiten» mit den Knöpfen «Diagramm löschen», «Abbrechen», «Übernehmen». Mit eingespieltem neuen `84-diagramme.js`: Blasen-Dialog zeigt «Name der Blase», «Nach rechts/Nach oben/Grösse», Farbauswahl verborgen; Wechsel auf «Säulen und Linie» zeigt die Farbauswahl und die passende Hilfe.
  - Kleine Prüfseite mit Ersatz-`LW`: alle 13 Chart.js-Arten und alle 12 Schaubild-Arten als PNG gezeichnet und angesehen, Venn mit 3 Kreisen (hell), Strahlen mit 10; Anbieter: Listen, Gruppen, `haeufig` (je 10, alle Ids vorhanden), Vorschau (alle SVG), `einfuegen` ruft die richtigen Befehle.

## Ungeprüft / offen
- Safari und Firefox nicht geprüft (nur Chromium). Safari sperrt Leinwände mit `foreignObject`; das kommt bei den Vorlagen nicht vor, ob die eingebettete Schrift in Safari im SVG-Bild greift, ist ungeprüft (sonst Systemschrift im PNG).
- Die Fassung mit allen Modulen zusammen (nach `bauen.py`) und das Material-Fenster selbst (98b, anderes Paket) konnte ich nicht prüfen; die Anbieter sind nur mit einem Ersatz für `LW.material` geprüft.
- Export nach PDF/Word/PowerPoint nicht ausgeführt, nur im Code nachgewiesen (siehe oben).
- Mermaid-Diagramme passen ihre Farben nach einem Designwechsel nicht von selbst an (Schaubilder schon). Erst «Übernehmen» im Dialog zeichnet neu. Wäre ein eigener Schritt (Feld `farbstand` wie bei Schaubildern).
- Fehlerzeile: Mermaid meldet oft die Zeile **nach** dem Fehler (fehlende `]` in Zeile 2 → «Zeile 3»); darum heisst der Satz «in Zeile N oder kurz davor».
- Nebenwirkung des Browser-Werkzeugs: Playwright legte Bildschirmfotos und Protokolle in `Basic Skills Studio Umzug/.playwright-mcp/` ab (ausserhalb von P, kann gelöscht werden).
