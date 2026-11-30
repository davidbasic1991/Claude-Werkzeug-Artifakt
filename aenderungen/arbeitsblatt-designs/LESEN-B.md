# Lesebefunde Opus B: Arbeitsblatt-Designs, Etappe 1

Stand: `main` 25c8736 (30.11.2026). Gelesen haben vier Haiku-Subagenten und ich. Die Belege habe ich stichprobenweise selbst nachgelesen; ein Befund, den ich nicht selbst geprüft habe, ist als «Subagent» markiert.

Jede Aussage trägt eine Kennzeichnung:
- **gelesen**: im Code oder in einer Datei gesehen
- **gemessen**: selbst im Browser oder per Befehl gesehen
- **vermutet**: nicht belegt

Im Browser ist für diese Datei noch nichts geprüft.

## 0. Vorbilder: welche Dateien geöffnet

Alle diese Dateien konnte ich öffnen (gelesen):
- `ANLEITUNG.md`
- `blatt-basis.html`
- `themes/01…10.css`, alle zehn
- `bilder/07-vektor-blatt.png`, `bilder/01-bauhaus-blatt.png` und `bilder/02-retro-blatt.png`, angesehen
- `blatt/*.html` und `studio-ansichten/*.png`: vorhanden (ls)

Nur `studio-ansichten/` habe ich nicht angesehen. Diese Bilder sind nicht Teil des Auftrags.

### Aufbau des Musterblatts

`blatt-basis.html` zeigt, welche Teile das Musterblatt hat (gelesen):

| Teil im Musterblatt | Was es ist | Entspricht in der App (gelesen, siehe 2) |
|---|---|---|
| `.kopf` | Reihe «Arbeitsblatt 1 / Thema», Felder Name und Datum als Schreiblinie | kein eigener Baustein; Schreiblinie als Feld vorhanden |
| `h1` | Titel | Formatvorlage Titel |
| `.lead` | Einleitung | Formatvorlage (Standard bzw. Einleitung) |
| `h2` | Überschrift | Formatvorlage Überschrift 2 |
| `.info` | Infokasten: Fläche, Linie links, Liste in 2 Spalten | Kasten (`typ:'kasten'`) bzw. Variante «Info-Leiste» |
| `.auftrag` | Nummer im Kreis oder Quadrat, Überschrift, Zeitangabe rechts, Text, Schreiblinien | teils Kasten `band` «Auftrag», Lernpfad-Auftrag; Zeit als Feld im Kasten `meta` |
| `.check` | Selbsteinschätzung: Tabelle mit Kästchen sicher / teilweise / noch nicht | Kasten `ticktable` ist nur eine Ankreuz-Liste ohne Spalten (Korrektur, siehe 1); Tabelle mit Spalten nur im Lernpfad-Baustein |
| `.fusszeile` | Fusszeile mit «Seite 1 von 1» | Kopf/Fuss mit Feldern (51-kopffuss.js) |
| `.deko d1–d3`, `::before`, `::after` | Seitenschmuck | Musterobjekte (doc.master) bzw. Ebene |

### Gestaltungsmittel der drei ersten Designs

| Design | Farben | Schrift | Schmuck | Besonderes in den Bausteinen |
|---|---|---|---|---|
| 07-vektor | Dunkelblau #0F3D5E, Amber #E8A317, Koralle #E0604E, Fläche #F2F5F8 | Century Gothic | 4 Eckwinkel 22 px bei 20 px vom Rand; Dreieck unten links bis an den Blattrand | Titel mit Amber-Balken darunter (64×6 px); Auftrag mit Linie oben, Nummer als dunkles Quadrat; Infokasten mit Linie links 10 px; Selbsteinschätzung mit Amber-Linie oben 8 px |
| 01-bauhaus | Schwarz #161616, Rot #c52d19, Blau #1f4e9c, Gelb #f2b705 | Titel Futura (sonst Century Gothic) | Dreieck in der Ecke oben links, gelber Kreis oben rechts, Fussbalken blau/schwarz bis an den Blattrand | Kopf mit Balken 5 px, blauer Anfang; Titel mit roter Marke und Linie; Überschrift 2 mit gelbem Kreis davor; Infokasten mit Linien oben und unten und Spaltenlinie; Nummer 1 als rotes Quadrat, 2 als blauer Bogen (je Auftrag verschieden); Zeit als schwarzes bzw. umrandetes Schild; Selbsteinschätzung mit Balken oben (rot/schwarz), Spaltenlinien |
| 02-retro | Petrol #1F5C5C, Senf #E8A41C, Orange #E2622B/#B44521, Braun #5A2E1A, Fläche #FBF3E4 | Century Gothic | Streifenband (4 Farben) oben und unten über die ganze Breite am Blattrand; halbe Sonne mit Streifen oben rechts | Nummer als Kreis mit doppeltem Ring (box-shadow); Infokasten mit Linie links in Orange |

### Gestaltungsmittel aller zehn Designs

Diese Mittel kommen in den zehn Themes vor (gemessen per grep):
- linear-gradient
- repeating-linear-gradient (02, 03)
- radial-gradient und conic-gradient (04, 05, 06, 10)
- box-shadow (02, 04, 05, 06, 08, 09, 10)
- text-shadow und filter (05)
- clip-path (01, 07)
- Bilder über `url(` (04, 06, 08, 09, meist SVG-Muster)

## 1. Bausteine

> Nachtrag nach dem Sonnet-Prüfdurchgang: `stil.kaesten` kann Fläche, Rand, Randstil (auch nur links), Randbreite, Titel- und Textfarbe (06-modell.js:626–637), aber keine Linien nur oben/unten, keinen Balken oben, keine Spalten.

### Wie ein Block entsteht und gezeichnet wird
- Ein Blocktyp wird mit `LW.blocktyp(typ, def)` registriert (`00-kern.js:703`; gelesen, Subagent). Typen: absatz, tabelle, bild, feld, verzeichnis, kasten, lp.
- **Kasten:** `{ id, typ:'kasten', art, titel?, text, eintraege?, loesung? }` (`59-kasten.js:3`). Je Art gibt es Symbol, Farbgruppe, Teile und Startinhalt (`59-kasten-daten.js:8–57`). Gezeichnet wird er als `div.lw-kasten[data-art][data-farbe]`, ohne Inline-Style (`59-kasten.js:89–129`; gelesen, Subagent).
- **Farben des Kastens:** CSS-Variablen in `59-kasten.css:3–8`. Die Werte für `.lw-seite` sind fest hell (`00-werte.css:131`, gelesen). Damit hängt das Blatt schon heute nicht vom dunklen App-Look ab (Ziel 7).
- **Je Dokument änderbar:** über `doc.stil.kaesten[art]` bzw. `'*'`. Gesetzt werden Fläche, Rand, Randstil, Randbreite, Titel- und Textfarbe. Das wirkt in drei Stellen (alle gelesen):
  - Editor: `06-modell.js:602`, stilCss
  - Word: `45-export-word.js:1209–1223`
  - Vorlagenpaket: `68b:440`, kastenArt

  **Ein Kasten kann also schon heute je Dokument anders aussehen, ohne dass der Block geändert wird.** Das ist der Weg für «Inhalt bleibt, Aussehen wechselt».
- **Varianten-Bausteine** (`17g`, `17h`, `17i`, `17j`, `17k`, gelesen, Subagent):
  - Sie erzeugen absatz- und tabelle-Blöcke mit eigener Formatvorlage und einer Marke `b.bs` (`17g:116–122`).
  - Die Schrift ist dort fest «Century Gothic» (`17g:107–117`).
  - Die Palette kommt aus `17g-varianten.js:30–36`: A, B, C, sowie `frei` für die Design-Farben des Dokuments.
  - Das Aussehen steckt also in `doc.vorlagen` der jeweiligen Variante. Das ist ein anderer Weg als bei den Kästen.
- **Bausteine-Sammlung** (`57-bausteine.js`): eigene Bausteine sind gespeicherte Blockkopien in der Ablage. Mitgeliefert sind wenige, nur Absätze, Überschriften und ein Antwortfeld (`57:140–152`; gelesen, Subagent).

### Die fünf Bausteine des Auftrags: was es schon gibt
Gelesen, Subagent; die Stichproben habe ich selbst nachgelesen.

| Baustein | vorhanden | fehlt für das Design |
|---|---|---|
| Kopf mit Name/Datum | Schreiblinie als Feld (Band, Menü «Schreiblinie», `14c-band-daten.js:147`); Steckbrief-Felder (`17j`) | ein Baustein «Kopf»: Reihe und Thema links, Name und Datum rechts mit Linie |
| Infokasten | Kasten-Arten, Variante «Info-Leiste» (`17h:346`); Kasten `meta` «Auftragskopf» | Liste in 2 Spalten im Kasten (vermutet: im Kasten heute nicht vorgesehen) |
| Auftrag mit Nummer | Kasten `band` «Auftrag» (`59-kasten-daten.js:41`); Lernpfad-Auftrag mit A1/A2 (`59-lp-zeichner.js:35–63`); Nummerierung über `LW.nummerierung` | Nummer als Form (Kreis, Quadrat, Bogen) je Design; Zeitangabe rechts in derselben Zeile |
| Zeitangabe | Feld `zeit` im Kasten `meta`; Kasten `agenda` | eigene Formatvorlage «Zeitangabe» (Auftrag Ziel 2) |
| Schreiblinien | Feld «Schreiblinie», mehrzeiliges Antwortfeld (`57:148`), Variante «Frage mit Notizlinien» (`17h:714`) | Linienfarbe und Abstand aus dem Design |
| Selbsteinschätzung | Kasten `ticktable` (Ankreuz-**Liste**, keine Spalten: 59-kasten-daten.js:55–56, Korrektur nach Sonnet-Prüfung), Tabelle mit Spalten nur im Lernpfad (59-lp-einfuegen.js:118, 476), Skala `scale` (SICHER/MEISTENS/UNSICHER/NOCH NICHT), Lernpfad-Vorlage | genau «sicher / teilweise / noch nicht» (das Wort «teilweise» fehlt, gelesen); Rahmen und Balken oben je Design |

**Folgerung (vermutet, für den Plan):** Die fünf Bausteine sollten keine neuen Blocktypen werden. Sie entstehen aus bestehenden Blöcken mit festen Namen:
- Kasten-Art bzw. `stil.kaesten`
- Formatvorlagen-Id
- Tabellenformat

Ein Design liefert dann nur das Aussehen für diese Namen. So bleibt beim Wechsel alles am Inhalt unberührt.

## 2. Ebenen, Muster, Schmuck

Die Angaben dieses Abschnitts sind gelesen; Kopf von 13f, Zeichnen in 10-editor und `60-kern.css` habe ich selbst gelesen.

### Ebenen
- **Modell:** `doc.ebenen = [{id, name, sichtbar, gesperrt, druck}]`, `rahmen.ebene` (`13f-ebenen.js:2`). Ohne `doc.ebenen` gibt es eine gedachte «Ebene 1», und es wird nichts geschrieben (`13f:3`).
- **Gesperrt:** nicht anklickbar, nicht verschiebbar, nicht im Gummiband (`13f:7`, `13-objekte.js:679`).
- **Lücke:** Die Tab-Taste wechselt zum nächsten Objekt, ohne die Sperre zu prüfen (`13-objekte.js:1084–1092` mit `O.beweglich`, `:87`). Gelesen; ob das Objekt danach verschiebbar ist, ist vermutet bzw. ungeprüft.
- **Ausgabe:** `LW.ebenen.ausgabe` lässt Ebenen ohne «Druckbar» weg (`13f:9–10`). Das PDF beachtet das (`40-export-pdf.js:554–558`; gelesen, Subagent).

### Muster (Master) für Dokumente
- Es gibt sie, nicht nur für Präsentationen: `doc.master = {hintergrund, elemente}` als Muster «standard» und weitere unter `doc.muster[id]` mit Basis; `seite.muster` und `seite.ohneMaster` (`67b-muster.js:3–6`).
- Der Editor zeichnet die Musterobjekte bei jedem Dokument hinter den Inhalt (`10-editor.js:192`, gelesen).
- Sie tragen `.lw-master{pointer-events:none}` (`60-kern.css:112`, gelesen). Damit sind sie **nicht anklickbar**, auch nicht per Tab, weil sie nicht in `seite.rahmen` liegen (gelesen).
- Bearbeiten geht nur in der Musteransicht (`67b-musteransicht.js`).
- Das Vorlagenpaket ersetzt `doc.master` heute nur bei Präsentationen (`68b-vorlagenpakete.js:295`, gelesen).
- **Folgerung:**
  - Seitenschmuck = Musterobjekte. Sie sind nicht versehentlich anklickbar und erscheinen auf jeder Seite, auch bei mehrseitigen Dokumenten.
  - Eine eigene Ebene «Schmuck» (gesperrt) wäre eine zweite Möglichkeit. Ihre Objekte liegen aber je Seite in `seite.rahmen` und müssten auf jeder neuen Seite neu entstehen (vermutet).
  - Das ist eine Entscheidung für den Plan bzw. für David.

### Formen für den Schmuck
- `62-formen.js:14–46` (gelesen, Subagent; Kopf `62:4` selbst gelesen): Dreieck, rechtwinkliges Dreieck, Kreis, Viertelkreis, Halbkreis, Rechteck, Ring, Linie und weitere.
- **Nicht gebaut: Verlauf und Schatten** (`62-formen.js:4`).
- Streifen (Retro-Band, Sonne mit Streifen) gehen also nur als mehrere schmale Rechtecke oder als Bild (SVG).

### Blattrand
- Es gibt keinen Beschnitt- bzw. Anschnitt-Begriff (grep ohne Treffer; gelesen, Subagent).
- Objekte bis an den Blattrand sind möglich (x = 0).
- Im Editor wird am Blattrand abgeschnitten: `60-kern.css:32` setzt `#lw-seiten .lw-seite{overflow:clip}` und überschreibt damit `40-seite.css:5` (beides selbst gelesen).
- Einen Hinweis «Schmuck liegt im nicht bedruckbaren Bereich» gibt es nicht (gelesen: kein Treffer).
- Viele Drucker drucken nicht bis an den Rand, sondern lassen etwa 3–5 mm frei (vermutet). Schmuck am Blattrand würde dort ohne Hinweis abgeschnitten.

## 3. Export und Import

### PDF (40-export-pdf.js)
Gelesen, Subagent; selbst nachgelesen sind der grep nach gradient und shadow sowie die SVG-Ausschlussliste.
- **Verfahren:** Vektor-PDF mit pdf-lib. Die Seite wird frisch gezeichnet, Wort für Wort vermessen und als Text gesetzt. Schriften werden eingebettet.
- **Übernommen:**
  - Hintergrundfarbe
  - Rahmenlinien und Ecken (border-radius)
  - Listenzeichen und Trennlinien aus `::before`
  - Musterobjekte, nach Ebene
  - Formen als Vektor
- **Nicht übernommen** (grep ohne Treffer): CSS-Verläufe (linear, repeating, radial, conic), box-shadow, text-shadow und clip-path. Andere `::before`/`::after`-Inhalte werden auch nicht übernommen (vermutet).
- **Bei SVG** (`40:959`, selbst gelesen): `lineargradient`, `radialgradient`, `clippath`, `mask`, `pattern` und `filter` stehen in der Ausschlussliste. Ein solches SVG wird gerastert (PNG) statt vektorisiert (Subagent).
- **Folgerung:** Schmuck und Bausteine eines Designs müssen aus Mitteln bestehen, die der PDF-Weg kann:
  - Flächen, Linien, Formen, Ecken
  - Kreise als Form, nicht als Text-Pseudoelement
  - sonst als PNG

  Dann sind Editor und PDF gleich (vermutet, in Etappe 2 je Design messen).

### Word-Export (45-export-word.js)
Gelesen, Subagent; selbst nachgelesen sind Z. 18–22 und 2006–2010.
- **Schrift:** Inter wird zu Arial (`45:21–22`). Jede andere Schrift wird nur **benannt**, nicht eingebettet. Fehlt sie auf dem Rechner, ersetzt Word sie.
- **Formatvorlagen** gehen nach `styles.xml`: Grösse, Farbe, Abstände, Schattierung (`w:shd`), Linien oben/unten/links (`w:pBdr`) und Tabstopps (`45:456–484`, `602–641`).
- **Kästen** werden zu einspaltigen Tabellen mit Farben aus `doc.stil.kaesten` (`45:1209–1305`).
- **Musterobjekte** werden je Seite als Anker hinter dem Text ausgegeben (`45:2006–2010`, selbst gelesen):
  - Formen und Bilder als PNG (`objektBild`)
  - Textrahmen als Textfeld
- **Seitenschmuck kommt also als Bild in Word an.** Er ist dort an der Seite verankert und kann verrutschen, wenn der Text anders umbricht (vermutet, in echtem Word nicht prüfbar hier).
- Kein Design-Name in der Datei: kein customXml, kein docProps/custom (grep).

### Word-Import (44-import-word.js)
Gelesen, Subagent; selbst nachgelesen sind Z. 173–178 und der grep nach rFonts (0 Treffer).
- **Formatvorlagen:** zurück kommen Grösse, Fett, Kursiv, Farbe, Abstände, Einzüge und Tabstopps.
- **Schriftart: geht immer verloren**: `vorlageAusStil` (`44:173–178`) liest nur Grösse, Fett, Kursiv und Farbe; `rFonts` kommt in 44 nicht vor. (Der Hinweistext `44:1347` gilt nur ohne Formatvorlagen; Korrektur nach Sonnet-Prüfung.)
- **Schattierung (`w:shd`) und Linie links** werden nicht gelesen. Linien oben und unten (`w:pBdr`) kommen zurück (`44:614–616`).
- **Frei platzierte Bilder** kommen als gewöhnliche Bilder zurück, **nicht als Schmuck bzw. Muster**.
- **Kästen** kommen als Tabelle zurück, nicht als Kasten (vermutet).
- **Das Design ist nach dem Import nicht wiedererkennbar.** Eine Kennung wäre neu zu bauen, zum Beispiel ein Eintrag in docProps/custom (vermutet: machbar mit der docx-Bibliothek).

### Zentrale Stellen, an denen ein Design ansetzen müsste
- `LW.vorlageWerte` (Kaskade der Formatvorlagen): Word liest so. Das PDF liest nur das DOM bzw. CSS. Ein Design, das im Editor über Vorlagen, `doc.stil` und CSS wirkt, erscheint im PDF also von selbst.
- `doc.stil.kaesten`, `doc.stil.tabelle`, `doc.stil.liste`, `doc.stil.kopfFuss` (`06-modell.js:182`, `602`): Editor, Word und PowerPoint lesen sie.
- `68b-vorlagenpakete.js` setzt `schriftTitel` beim Anwenden in die Überschriften-Vorlagen (`68b:250`, `273`, `282`, selbst gelesen). Damit sehen Word und PDF die Titelschrift über die Vorlagen.

## 4. Schriften

### Welche Schriften die App mitbringt
- **Dateien** (gemessen, `ls schriften-neu`):
  - Century Gothic, Regular und Bold
  - 27 freie Familien, darunter TeX Gyre Adventor, Questrial, Didact Gothic, Comfortaa, Lexend, Nunito, Quicksand, Mulish, Poppins, Lato, Open Sans, Work Sans, Lora, Merriweather, Playfair Display, Fraunces, Abril Fatface und Atkinson Hyperlegible
  - Inter als WOFF2
- **Keine Datei** für Futura, Arial Rounded, Avenir Next, Optima oder Copperplate (gemessen, ls und grep). Diese Namen stehen auch nirgends im Code (gelesen, Subagent).
- **Wählbare Schriften:** `LW.SCHRIFTEN` (`12-text.js:273`). Die Dateizuordnung für Bildschirm und PDF steht in `LW.SCHRIFT_DATEIEN` (`12-text.js:277 ff.`; gelesen, Subagent).

### Was mit einer Schrift ohne Datei geschieht, zum Beispiel `vorlage.schrift = 'Futura'`
- **Editor** (gelesen, `06-modell.js:596–598`):
  - Er schreibt `font-family:"Futura",system-ui,sans-serif`. Einen Ersatz gibt es nur für die Namen in `LW.SCHRIFT_ERSATZ` (`06-modell.js:567`): Century Gothic, Source Serif 4, Zilla Slab und IBM Plex Mono.
  - Auf dem Mac mit Futura erscheint Futura. Auf anderen Geräten erscheint die **Systemschrift**, nicht Century Gothic, wie es das Vorbild mit `Futura,"Century Gothic"` vorsieht.
  - Auf diesem Linux-Rechner ergibt `fc-match` für alle fünf Mac-Namen «Inter» (gemessen). Die Anzeige im Browser habe ich nicht gemessen.
- **PDF** (gelesen, `40-export-pdf.js:295–323`):
  - Massgebend ist nur die erste Familie. «Futura» hat keine Datei, darum steht der Text **in Inter**, auch auf dem Mac.
  - Editor (Futura auf dem Mac) und PDF (Inter) weichen damit voneinander ab.
- **Word** (gelesen, `45-export-word.js:22`):
  - Der Name «Futura» steht in der Datei, die Schrift wird nicht eingebettet.
  - Word ohne Futura ersetzt sie selbst (vermutet: meist durch eine ähnliche Sans-Schrift).
  - Century Gothic geht als Name mit. Auf Windows mit Office ist Century Gothic meist installiert (vermutet).
- **Word-Import:** Die Schriftart geht immer verloren (`44-import-word.js:173–178`, kein `rFonts`).
- **Warnung:** Nur das Vorlagenpaket prüft, ob es eine Schrift gibt («Schrift … gibt es im Werkzeug nicht», `68b-vorlagenpakete.js:121`; gelesen, Subagent).

### Was das für die Designs heisst

Das ist eine Folgerung, vermutet; die Entscheidung liegt bei David.

| Design | Schrift im Vorbild | heute ohne Änderung: Editor ohne Mac-Schrift / PDF / Word |
|---|---|---|
| 07-vektor | Century Gothic | Century Gothic / Century Gothic (eingebettet) / Name Century Gothic |
| 02-retro | Century Gothic | wie 07 |
| 01-bauhaus | Titel Futura | Systemschrift / Inter / Name Futura (Ersatz durch Word) |
| 05-3d | Titel Arial Rounded MT Bold | wie 01 |
| 06-liquid | Titel Avenir Next | wie 01 |
| 08-mandala | Titel Optima | wie 01 |
| 09-neodeco | Titel Copperplate | wie 01 |

**Möglichkeiten** (neutral, für die offenen Entscheidungen):
- a) Den Mac-Namen behalten und eine Ersatzkette eintragen (`LW.SCHRIFT_ERSATZ`, z. B. Futura → Century Gothic). Das PDF müsste dann den Ersatz statt Inter nehmen.
- b) Statt der Mac-Schrift gleich eine mitgelieferte freie Schrift wählen, die ähnlich wirkt.
- c) Eine weitere freie Schrift als Datei ins Repository aufnehmen, wie die 27 bestehenden. Das braucht Davids OK, weil es eine neue Datei bzw. Schrift ist.
- d) Titel in Century Gothic. Das Design unterscheidet sich dann nur über Farbe, Grösse und Sperrung.

## 5. Entwurf für PLAN.md: erwartete Abweichungen je Design

Das ist vermutet und folgt aus den Abschnitten 1 bis 4. In Etappe 2 wird es je Design gemessen. Die Spalten nennen, was im Editor und im PDF gleich ist und was im Word-Export und beim Word-Import anders wird.

**Annahme dahinter:** Der Schmuck wird aus Formen gebaut, also Rechteck, Dreieck, Kreis, Viertel- oder Halbkreis und Linie. Er liegt als Musterobjekte vor und nutzt keine CSS-Verläufe.

| Design | Editor = PDF? | Word-Export | Word-Import |
|---|---|---|---|
| 07-vektor | ja. Eckwinkel als 2 Linien, Dreieck als Form, Titelbalken als Absatzlinie oder Form | Schmuck als PNG-Anker hinter dem Text; Titelbalken als Absatzlinie unten (kürzer als die Zeile geht in Word nicht, vermutet); Nummer im Quadrat als Tabellenzelle mit Fläche; Kasten als Tabelle | Schmuck kommt als gewöhnliches Bild zurück, nicht als Muster. Linie links und Fläche des Infokastens gehen verloren. Schrift wird Standard. Design nicht erkennbar |
| 01-bauhaus | Schrift: Titel Futura → im PDF Inter, wenn nichts entschieden wird (siehe 4). Sonst ja: Balken, Kreis und Dreieck als Formen | wie 07. Dazu: «Nummer 2 als Bogen» und «Zeit als schwarzes Schild» nur als Zelle bzw. Fläche. Der Bogen wird eckig oder ein Bild (vermutet). Spaltenlinie im Infokasten als Tabelle mit 2 Spalten | wie 07. Kreis vor Überschrift 2 geht verloren, wenn er ein Symbol der Vorlage ist; bleibt als Bild, wenn er ein Inline-Bild ist |
| 02-retro | Streifenband: im Vorbild ein CSS-Verlauf. Wird nötig als 4 Rechtecke je Band, die Sonne mit Streifen als Halbkreis plus Streifen oder als Bild. Doppelter Ring um die Nummer (box-shadow) als 2 Kreise bzw. Kreis mit Rand | Bänder als PNG-Anker; Ring um die Nummer nur als einfacher Rand (vermutet) | wie 07 |
| 03–10 (Etappe 3) | Verläufe (06, 10 conic), Schatten (05, 06) und SVG-Muster (04, 08, 09) gehen im PDF nicht als Vektor. Sie brauchen ein Bild (PNG) oder eine Vereinfachung, die mit David vorher abzusprechen ist | Schatten und Verläufe nur im Bild | wie 07 |

**Allen Designs gemeinsam** (gelesen):
- Word bettet keine Schrift ein.
- Der Import liest Schriftart, Schattierung und Linie links nicht.
- Schmuck kommt beim Import als freies Bild zurück, nicht als Muster.
- Das Design ist nicht wiedererkennbar.
