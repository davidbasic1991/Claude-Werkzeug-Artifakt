# Plan: wählbare Arbeitsblatt-Designs (Etappe 1, gemeinsam Opus A und Opus B)

Stand: `main` ab 25c8736, 30.11.2026. Grundlagen: `LESEN-A.md`, `LESEN-B.md` (Belege mit Datei:Zeile), Vorbilder in `vorbilder/arbeitsblatt-designs/` (nur gelesen).
Gebaut ist noch nichts. Etappe 2 beginnt erst nach Davids OK zu diesem Plan.
Kennzeichnung: **gelesen** = im Code gesehen, **vermutet** = Schluss oder Absicht, noch nicht gebaut oder gemessen.

## 1. Kurz
Ein Blatt-Design wird ein **Vorlagenpaket** in einer neuen Fassung 3 von Vertrag 3 (VORLAGEN-REGELN.md).
- Das Paket bringt heute schon mit: Farben, Schriften, Formatvorlagen, Tabellen-, Listen-, Kasten- und Kopf/Fuss-Stil, Ränder, Galerie mit echten Miniaturen und Anwenden in einem Rückgängig-Schritt (gelesen, LESEN-A).
- Neu dazu kommen:
  - das Aussehen der fünf Bausteine
  - Seitenschmuck hinter dem Inhalt, nicht anklickbar, auch bei Dokumenten (Ort: E9)
  - die Vorlage «Zeitangabe»
  - Schriftersatz
  - ein eigener Merker im Dokument
- Der Inhalt (Blöcke, Text, Eingaben in Feldern) wird beim Wechsel nie angefasst.

## 2. Trennung von Inhalt und Design im Modell

### 2.1 Was im Dokument steht
| Teil | Feld | Rolle |
|---|---|---|
| Inhalt | `doc.seiten[].rahmen[].bloecke[]`, `doc.stories` | Text, Reihenfolge, Eingaben, Bausteine. Ein Block nennt sein Aussehen nur über Verweise: `block.vorlage` (Formatvorlage), Art des Kastens/Bausteins. **Keine Designfarben im Block.** Ausnahmen (gelesen, Opus B): Varianten-Tabellen mit Hex-Farben in den Zellen (17j-bs-felder.js:294–297), Verzeichnis mit eigener Farbe (`block.farbe`, 53-verzeichnis.js:156), Direktformat im Text. Sie bleiben beim Wechsel, wie sie sind: **E19**. |
| Merker | `doc.blattDesign = { id, fassung }` (neu, freiwillig) | Welches Blatt-Design gilt. Eigener Name, weil `doc.design` heute schon der Name des Farbdesigns ist (68-designs.js:68, gelesen). Fehlt das Feld, gilt «kein Blatt-Design» und alles bleibt wie heute. `VP.aufDoc` schreibt daneben wie bei jedem Paket `doc.vorlagenpaket` (68b:306); für das Blatt-Design zählt nur `doc.blattDesign`. Wie beide zusammenspielen, wenn danach ein gewöhnliches Paket oder ein Farbdesign gewählt wird: **E20**. |
| Design-Werte | `doc.farben`, `doc.vorlagen` (Design-Teil; jede Vorlage des Designs trägt die Marke `vorlage.ausDesign = '<design-id>'`, damit die Galerie sie erkennt), `doc.stil` (inkl. `stil.bausteine` und neue Felder in `stil.kaesten`, 4.1), Tabellenformat der Selbsteinschätzung (4.2), `doc.designFarben`, `doc.vorlagenpaket` | So wie heute bei Vorlagenpaketen. Wie diese Werte zustande kommen (kopiert oder geerbt), entscheidet David: **E1**. |
| Schmuck | Bei E9 M: `doc.master.elemente` mit Marke `rahmen.schmuck = '<design-id>'`. Bei E9 E: Ebene «Schmuck» in `doc.ebenen` (siehe 4.3) | Hinter dem Inhalt, nicht anklickbar, gehört zum Design und nicht zum Inhalt. Eigene Musterobjekte ohne Marke zählen zum Inhalt und bleiben. |

### 2.2 Gespeichert oder geerbt (E1, offen für David)
- **Möglichkeit K (kopieren, wie die Pakete heute)**
  - Beim Anwenden werden die Werte des Designs ins Dokument geschrieben.
  - Das Dokument trägt alles selbst und sieht überall gleich aus, auch wenn sich die Design-Daten in der App später ändern.
  - Word- und PDF-Export lesen wie heute `doc.vorlagen` und `doc.stil`.
  - Ändert sich ein Design in der App später, behalten bestehende Dokumente ihr Aussehen; das neue Aussehen bekommen sie, wenn man das Design neu anwendet.
- **Möglichkeit V (Verweis, Werte geerbt)**
  - Das Dokument speichert nur `doc.blattDesign` und die eigenen Abweichungen.
  - Die Design-Werte kommen beim Öffnen aus den Design-Daten der App: eine unterste Schicht unter `doc.vorlagen`, über die vorhandene Kaskade `basis` (06c-kaskade.js:29).
  - Ändert sich ein Design in der App später, ändert sich das Aussehen aller Dokumente mit diesem Design beim nächsten Öffnen mit.
  - Kaskade (`06c-kaskade.js`), `LW.vorlagenCss` (06-modell.js:676) und die Exporte müssen die geerbte Schicht kennen. Bei V gehören 06c und diese Stelle in 06-modell zu A (Abschnitt 12).
- Beide Möglichkeiten erfüllen Ziel 1 und Ziel 6. Der Unterschied liegt in der Frage, ob ein Dokument später von selbst anders aussehen darf.

### 2.3 Wechsel des Designs
- Ein Wechsel ist ein `LW.aendern`-Schritt, also mit ⌘Z rücknehmbar. Der Kopf des Dokuments wird im Verlauf gesichert (00-kern.js:484, gelesen).
- Unverändert bleiben:
  - Blöcke, Text, Reihenfolge und Eingaben in Feldern
  - Direktformatierung im Text (fett, Textmarker, Farbe direkt am Wort; wie heute 68b:4)
- Ersetzt werden:
  - die Formatvorlagen des Designs (darunter `kopf-blatt`, `auftrag`, `zeitangabe` aus 4.2)
  - `doc.stil` (inkl. `stil.kaesten`, `stil.bausteine`)
  - `doc.farben`
  - der Schmuck mit Marke. Bei E9 M entfernt `VP.aufDoc` (68b) zuerst die Musterobjekte mit `rahmen.schmuck` und setzt danach `paket.schmuck` in `doc.master.elemente`. Das gilt neu auch für Dokumente; heute geschieht es nur bei Präsentationen (68b:295, gelesen).
- Offen für David:
  - **E2**: Was passiert mit Formatvorlagen, die man von Hand geändert hat?
  - **E3**: Was passiert mit Vorlagen des alten Designs, die im neuen fehlen?
  - **E4**: Was passiert mit den Seitenrändern?
- «Kein Blatt-Design» ist wählbar: Es stellt die Vorgaben wieder her wie «Design entfernen» (68-designs.js:88), entfernt den Schmuck mit Marke und `doc.blattDesign`.
- Weitere Folgen, die der Wechsel mitbedenkt (vermutet bis gebaut):
  - **Andere Muster:** `VP.aufDoc` ersetzt heute nur das Muster «standard» (68b:5); weitere Muster (`doc.muster`) und `seite.muster` bleiben. Der Wechsel entfernt den Schmuck mit Marke deshalb in **allen** Mustern. Welche Seiten Schmuck tragen, wenn sie ein anderes Muster oder `seite.ohneMaster` haben: **E21**.
  - **Textfluss:** Andere Schriftgrössen oder Ränder (E4) brechen den Text neu um; Seitenzahl und Umbruch der Story (`doc.stories`) können sich ändern. Der Text selbst bleibt. ⌘Z stellt Vorlagen und Ränder zurück; der Umbruch folgt daraus neu (in Etappe 2 im Browser prüfen).
  - **Rückgängig bei E9 E:** Liegt der Schmuck je Seite in `seite.rahmen`, ändert der Wechsel Seiten. Dann muss der Schritt diese Seiten nennen (`LW.aendern(…, {seiten})`), sonst fehlen sie im Verlauf. Bei E9 M liegt alles im Kopf des Dokuments (00-kern.js:350–361, gelesen).
  - **Farbdesign danach:** Wählt man nach dem Blatt-Design im Dialog «Designs» andere Farben, färbt dieser die Formatvorlagen wie heute um (68-designs.js:36–48); Schmuck und `stil.bausteine` behalten ihre Farben, wenn sie Hex sind, oder folgen, wenn sie `@rolle` sind. Was gelten soll: Teil von **E20**.

### 2.4 Bestehende Dokumente (Ziel 6)
- Ohne `doc.blattDesign` geschieht nichts: keine Migration, kein `MODELL_V`-Sprung. Optionale Felder sind erlaubt (06-modell.js:326–330, gelesen).
- Speichern übernimmt neue Felder ohne Positivliste (04-ablage.js, gelesen).
- Prüfung in Etappe 2: Ein goldenes Dokument muss vor und nach dem Umbau gleich aussehen und gleiche Exporte liefern (`document.xml` byte-gleich, Verfahren wie in `material-bau/werkzeug/test-word-masse.js`, gelesen: die Datei gibt es).

### 2.5 App-Aussehen getrennt (Ziel 7) und Logo (Ziel 8)
- Die Design-Variablen `--lw-d-*` wirken nur auf `.lw-seite` (94-master.css:69–86, gelesen). Neue Regeln für Bausteine und Schmuck kommen ebenfalls nur unter `.lw-seite`.
- Die App-Looks in `studio-ansichten/` sind nicht Teil des Auftrags.
- Kein Design und kein Baustein enthält das App-Logo. Der Kopf-Baustein hat Reihe/Titel und Name/Datum, aber keinen Logo-Platz.

## 3. Was schon besteht und wiederverwendet wird
| Bestehend | Datei | Verwendung |
|---|---|---|
| Vorlagenpaket, Anwenden, Rückfrage, ein Rückgängig-Schritt | 68b `VP.aufDoc`, `VP.plan`, `VP.anwenden` | Grundlage des Wechsels; Fassung 3 ergänzt Bausteine und Schmuck |
| Paket-Galerie mit Miniaturen | 68b `VP.miniatur`, `VP.zeigen`, `VP.waehlen` | Vorschaubilder beim Anlegen und beim Wechsel (Miniatur des Musterblatts statt Bilddatei) |
| Dialog «Neues Dokument» mit Zeile «Vorlage» | 16-rahmen.js:341–393 | Auswahl beim Anlegen |
| Farbrollen `@rolle`, Töne `~ton`, `doc.stil` | 06-modell.js:164–188 | Grundwerte des Designs |
| Formatvorlagen mit Linien, Fläche, Einzug, versal, laufweite, Kaskade | Vertrag 1, 06c | Titel, Überschriften, Standard, Hinweis, Zeitangabe |
| Formatvorlagen-Bereich | 17c | Galerie zeigt die Vorlagen des Designs (Abschnitt 6) |
| Seitenvorlage «Einstieg/Auftrag» | 69-seitenvorlagen-daten.js | Ausgangspunkt für ein Musterblatt (E6) |
| Bausteine, Kästen, Ebenen, Muster, Exporte | siehe LESEN-B.md und Abschnitt 4 | Opus B |
Nicht doppelt gebaut werden: eine zweite Galerie, ein zweites Anwenden, ein zweiter Farbmechanismus.

## 4. Bausteine und Seitenschmuck (Umsetzung, Opus B)

Die Belege stehen in LESEN-B.md, Abschnitte 1–3. Was hier über die Umsetzung steht, ist **vermutet**, also eine Absicht; noch ist nichts gebaut. Ein unabhängiger Sonnet-Prüfdurchgang hat diesen Abschnitt gegen den Code gelesen, seine Korrekturen sind eingearbeitet.

### 4.1 Vorschlag: keine neuen Blocktypen (E16)
- Die fünf Bausteine bestehen aus Blöcken, die es schon gibt: Absatz mit Formatvorlage, Kasten mit Art, Tabelle mit Tabellenformat und Feld.
- Ein Block trägt nur **Namen**: die Id der Formatvorlage, die Kastenart und das Tabellenformat.
- Das Aussehen zu diesen Namen liefert das Design. Es kommt aus `doc.vorlagen`, `doc.stil.kaesten` und den Tabellenformaten (wirkt heute in Editor und Word: 06-modell.js:602 ff., 45-export-word.js:1209; gelesen).
- Folge: Beim Wechsel ändert sich nichts an den Blöcken, also bleiben Text, Reihenfolge und Eingaben (Ziel 1).
- Die Gegenmöglichkeit wären eigene Blocktypen je Baustein. Sie steht in E16.
- **`stil.kaesten` reicht heute nicht** (gelesen, 06-modell.js:626–637).
  - Es kann: Fläche, Rand, Randstil (durchgezogen, gestrichelt, keiner, nur links), Randbreite, Titel- und Textfarbe.
  - Es kann nicht:
    - Linien nur oben und unten (Bauhaus-Infokasten)
    - einen Balken oben (Vektor: Amber 8 px; Bauhaus: Rot/Schwarz)
    - eine Liste in zwei Spalten
  - Neu, freiwillig: `stil.kaesten[art].linieOben`, `linieUnten`, `balkenOben` und `spalten`.
  - Dazu `stil.bausteine.nummer` für die Form der Auftragsnummer.
  - Die Feldnamen legt Opus A im Vertrag Fassung 3 fest, Opus B bestätigt.
  - Das CSS dazu erzeugt Opus B über den Haken `LW.blattDesign.stilCss(doc)` (68d), den Opus A in `stilCss` aufruft.
  - Word: 45 (Opus B).

### 4.2 Die fünf Bausteine

| Baustein | besteht aus | Aussehen aus dem Design | Wiederverwendet | noch zu klären (Etappe 2, messen) |
|---|---|---|---|---|
| Kopf mit Name/Datum | Absatz mit Vorlage `kopf-blatt`: links «Arbeitsblatt 1» (Zeilenumbruch, Thema), rechts «Name» und «Datum» je mit **rechtem Tabstopp und Füllzeichen Linie** | Schrift, Grösse, Farbe; Bauhaus mit Absatzlinie unten | Tabstopps mit Füllzeichen `linie` (12-text.js:716). Word schreibt sie als Unterstrich-Leader (45:62–67), der Import liest sie zurück (44:56–68), das PDF zeichnet sie (40:545). Alles gelesen | Ob Editor und PDF die Füllung bis zum Tabstopp zeichnen, wenn danach kein Text folgt. Zwei Linien brauchen zwei rechte Tabstopps |
| Infokasten | Kasten einer Art (Art: **E17**) | Fläche, Linie links bzw. Linien oben/unten, 2 Spalten: `stil.kaesten[art]` mit den neuen Feldern | 59-kasten.js, Export als Tabelle (45) | 2 Spalten in Word: in einer Tabellenzelle gibt es keine Spalten. Möglich wären eine Tabelle mit 2 Spalten oder 1 Spalte (Abschnitt 9) |
| Auftrag mit Nummer | Überschrift mit Vorlage `auftrag` und gezählter Nummer (`LW.nummerierung`). Zeitangabe in derselben Zeile rechts über einen **rechten Tabstopp**, mit Vorlage `zeitangabe` (Zeichen- oder Absatzvorlage, siehe 6). Darunter Text (Standard) und Schreiblinien | Form der Nummer (`stil.bausteine.nummer`: Kreis, Quadrat, Bogen; Fläche, Ring), Linie über dem Auftrag (Absatzlinie der Vorlage `auftrag`) | Nummerierung, Tabstopps, Absatzlinie | Rechter Tabstopp zusammen mit der Nummer (Word: Nummerierung mit eigenem Tab; PDF: Ersatz-Element 40:567–580) |
| Schreiblinien | Feld «Schreiblinie» bzw. mehrzeiliges Antwortfeld | Farbe und Abstand aus `@linie` | 09-feld.js, 57-bausteine.js:148 | |
| Selbsteinschätzung | Überschrift «Wie sicher bist du?» und **Tabelle** (typ `tabelle`) mit Kopfzeile «sicher / teilweise / noch nicht» und Kästchen ☐ in den Zellen, mit dem Tabellenformat des Designs | Rahmen, Spaltenlinien, Balken bzw. Linie oben: Tabellenformat bzw. `stil.tabelle` | Tabelle, Tabellenformate, Word-Tabellenvorlagen (45:935–991) | Ob Tabellenformate einen Aussenrahmen mit dickerer Linie oben können (nicht gelesen) |

- **Korrektur nach dem Prüfdurchgang:**
  - Der Kasten `ticktable` ist keine Tabelle mit Spalten. Er ist eine Ankreuz-Liste (59-kasten-daten.js:55–56, gelesen) und taugt darum nicht für die Selbsteinschätzung.
  - Das Wort «teilweise» kommt im Code nicht vor (grep).
- **Einfügen:** Die fünf Bausteine erscheinen im Einfügepanel in der Gruppe «Arbeitsblatt» (58b-einfuegepanel.js), immer im Aussehen des aktuellen Designs.
- **Nummer je Auftrag:** Ohne Entscheidung zu **E10** wird nur eine Form je Design gebaut. Das Bauhaus-Vorbild hat zwei Formen (Quadrat und Bogen).
- **PDF:** Nummern aus `::before` übernimmt das PDF heute nur als Text mit Farbe, Schrift und Lage. Fläche, Rand, Rundung, Höhe und Innenabstand übernimmt es nicht (40-export-pdf.js:578, gelesen). Opus B ergänzt diese Stelle; das PDF zeichnet Flächen, Rahmen und Ecken sonst schon (vermutet: machbar).
- **Word:** Die Nummer ist ein Nummerierungs-Label (45:564–566, Liste `lw-ueberschrift`; gelesen). Kreis oder Quadrat geht darüber nicht. Vermutet: nur Farbe und Schrift. Siehe Abschnitt 9.

### 4.3 Seitenschmuck
**Was es schon gibt** (gelesen, LESEN-B 2): Musterobjekte (`doc.master.elemente`), auch bei Dokumenten.
- Der Editor zeichnet sie auf jeder Seite hinter dem Inhalt (10-editor.js:192).
- Sie tragen `pointer-events:none` (60-kern.css:112), sind also nicht anklickbar, nicht per Tab und nicht im Gummiband wählbar.
- Word gibt sie je Seite als Anker hinter dem Text aus (45:2007).
- Das PDF kennt sie (40:587–602). Dass es sie zeichnet, ist laut Prüfdurchgang vermutet, weil die Zeichenstelle nicht gelesen ist. In Etappe 2 wird das gemessen.
- Ebenen (`doc.ebenen`) gibt es auch, mit Sperre und «Druckbar».

**Ort: E9**, zwei Möglichkeiten, neutral:

| | M: Musterobjekte mit Marke `rahmen.schmuck` | E: eigene Ebene «Schmuck» |
|---|---|---|
| auf jeder Seite | ja, ohne Kopie; auch neue Seiten | nur wenn je Seite Objekte entstehen (bei neuen Seiten nachziehen) |
| nicht anklickbar | ja (pointer-events) | ja, wenn gesperrt; Tab wählt heute auch Objekte gesperrter Ebenen (13-objekte.js:1084, Lücke, Datei von Opus A) |
| sichtbar in der Ebenenliste, ein-/ausblendbar | nein | ja |
| bearbeiten | nur in der Musteransicht | Ebene entsperren, dann direkt auf der Seite |
| eigene Musterobjekte bzw. Objekte des Nutzers | bleiben beim Wechsel, ersetzt wird nur Schmuck mit Marke | bleiben, ersetzt wird nur die Ebene «Schmuck» |
| Schnittstelle zu Opus A | `VP.aufDoc` setzt `paket.schmuck` auch bei Dokumenten in `doc.master` und entfernt vorher den alten Schmuck mit Marke (heute nur bei Präsentationen, 68b:295; Opus A hat zugesagt) | `VP.aufDoc` legt die Ebene an und füllt sie je Seite |

**Woraus der Schmuck besteht**
- Er besteht nur aus Formen, die PDF und Word schon können (62-formen.js): Rechteck, Dreieck, rechtwinkliges Dreieck, Kreis, Halb- und Viertelkreis, Ring, Linie.
- Eckwinkel werden zu zwei Linien.
- Das Retro-Streifenband wird zu vier schmalen Rechtecken.
- Was Formen nicht nachbilden, ist **E11**:
  - Streifensonne: Formen haben keine Masken.
  - Verläufe und Schatten gibt es bei Formen nicht (62-formen.js:4, gelesen).

**Seitengrösse:**
- Musterobjekte liegen in festen mm.
- Bei Querformat oder einem anderen Format braucht der Schmuck eine Regel. Das ist **E18**.

**Druckbar:**
- Der Schmuck gehört zum Blatt und wird mitgedruckt.
- In Etappe 2 zu prüfen:
  - Lernenden- und Schau-Modus
  - Druck aus dem Browser (`@media print`)

**Blattrand** (Prüfpunkt «nicht unbemerkt abgeschnitten»):
- Der Editor schneidet am Blattrand ab (60-kern.css:32, gelesen).
- Viele Drucker lassen etwa 3–5 mm frei (vermutet; ein Probedruck kann hier nicht gemacht werden, den macht David).
- Alle drei Vorbilder haben Schmuck **bis an den Blattrand**:
  - Vektor: Dreieck unten links, Eckwinkel etwa 5 mm vom Rand
  - Bauhaus: Dreieck und Fussbalken
  - Retro: Bänder oben und unten
- In Word ist der Schmuck an der Seite verankert (45:2006). Druckt Word nicht bis an den Rand, fehlt dort derselbe Streifen (vermutet).
- Möglichkeiten in **E12**.

**App-Logo:** Kein Schmuck und kein Baustein enthält das App-Logo (Ziel 8).

### 4.4 Kontrast und Schwarz-Weiss
**Kontrast:** gerechnet nach WCAG, gegen den jeweiligen Grund (gemessen per Rechnung, nicht im Browser).

| Design | Text (muss ≥ 4.5:1) | nur Schmuck/Linie/Balken |
|---|---|---|
| 07-vektor | Titel/Überschriften #0F3D5E 11.35; Text auf Fläche 14.52; Weiss auf Nummer 11.35 | Amber #E8A317 2.17; Koralle #E0604E 3.53; Linie #5C6F80 5.2 |
| 01-bauhaus | Schwarz 18.1; Weiss auf Rot 5.58, auf Blau 7.99, auf Schwarz 18.1 | Gelb #f2b705 1.82; Rot 5.58; Blau 7.99 |
| 02-retro | Titel Petrol 7.65; Überschrift Braun 11.41; Text auf Creme 14.43; Weiss auf Petrol 7.65 | Orange #E2622B 3.49; Senf #E8A41C 2.15; Linie #8A7560 4.38 |

- **Alle Textfarben der drei Vorbilder liegen über 4.5:1.**
- Amber, Senf und Gelb liegen unter 3:1 und dürfen nur Schmuck sein, nie Text.
- Die Design-Daten halten das als Regel fest, und ein Test prüft es.
- **Schwarz-Weiss:**
  - Je Design kommt ein Bild in Graustufen dazu (die Vorbilder haben `-sw.png`).
  - Rot und Blau (Bauhaus) sehen in Grau fast gleich dunkel aus (vermutet). Für die Bedeutung darf es nur auf die Form ankommen, nicht auf die Farbe.

## 5. Auswahl beim Anlegen und Wechsel im Dokument (Opus A)
- **Anlegen**
  - Im Dialog «Neues Dokument» steht bei Art «Dokument» eine Reihe Karten mit Miniatur: «Kein Design» plus die Blatt-Designs (in Etappe 2: 07-vektor, 01-bauhaus, 02-retro).
  - Die Miniatur zeigt das Musterblatt im jeweiligen Design, gezeichnet mit `VP.miniatur` (echter Editor, gleiche Regeln). Sie erscheint erst, wenn sie sichtbar wird.
  - Die bisherige Zeile «Vorlage» bleibt für die übrigen Pakete. Ob Blatt-Designs auch dort erscheinen: **E5**.
- **Wechsel**
  - Ein Befehl «Blatt-Design …» im Band öffnet dieselben Karten. Der Ort im Band ist eine Frage der Gestaltung (Reiter «Gestaltung», neben «Designs»).
  - Ein Klick wendet das Design an, in einem Schritt mit Rückgängig.
  - Hat das Dokument Inhalt, kommt die Rückfrage wie bei `VP.anwenden` («Text und Eingaben bleiben, es ändert sich nur das Aussehen»).
- **Schnittstelle Miniatur:** `VP.miniatur` (68b:513, A) zeichnet heute mit `ohneSchmuck: true` (68b:526, gelesen) eine Probeseite. Für Blatt-Designs liefert B je Design das Musterblatt als Seitendaten (Feld `paket.muster`, Teile im Format der Seitenvorlagen, 69-seitenvorlagen-daten.js); A zeichnet daraus die Miniatur **mit** Schmuck. Genaues Format im Vertrag Fassung 3.
- **Druckrand:** Liegt Schmuck eines Designs näher als 5 mm am Blattrand und gilt E12 a, zeigt die Karte einen kurzen Hinweis (A, 68e); den Hinweis beim PDF baut B (40).
- **Welche Dokumente:** Art «Dokument». Ob auch Lernpfad-Dossiers ein Blatt-Design bekommen dürfen: **E22**.
- **Neues Dokument mit Design**: Ob es leer beginnt oder mit dem Musterblatt-Gerüst (Kopf, Titel, Infokasten, Auftrag, Selbsteinschätzung als bearbeitbare Bausteine), entscheidet David: **E6**.

## 6. Formatvorlagen-Galerie (Ziel 4)
- Das Design liefert die Formatvorlagen:
  - aus dem Auftrag: Titel, Überschrift 1–3, Standard, Hinweis, **Zeitangabe** (neu, Id `zeitangabe`, rechts im Auftragskopf über einen rechten Tabstopp, siehe 4.2)
  - für die Bausteine: `kopf-blatt` und `auftrag` (4.2), dazu das **Tabellenformat** der Selbsteinschätzung (Liste «Tabellenformate» im selben Bereich)
- Erkannt werden die Vorlagen des Designs an der Marke `vorlage.ausDesign` (2.1).
- Im Bereich «Formatvorlagen» (17c) zeigt der Filter «Empfohlen» bei einem Dokument mit Blatt-Design zuerst die Vorlagen des Designs, danach genutzte andere. «Alle» bleibt.
- Jede Vorlage erscheint in ihrer eigenen Darstellung (heute schon: Schrift, Farbe, Grösse).
- Neu ist eine Zeile «Design: Vektor» über der Liste.
- `LW.vorlagenListe` (12-text.js:182, B) bleibt unverändert; 17c filtert selbst nach der Marke.

## 7. Mehrseitige und frei geschriebene Dokumente (Ziel 5)
- Die Formatvorlagen wirken auf jeden Absatz, auch ohne Bausteine. Ein frei geschriebenes Dokument bekommt so Titel, Überschriften und Standard im Design.
- Der Schmuck gilt für jede Seite über das Standard-Muster. Seiten mit anderem Muster oder `seite.ohneMaster` (67b-muster.js:3–6, gelesen): **E21**.
- Andere Seitengrösse oder Querformat (je Abschnitt möglich, K-13d): **E18**.
- Offen für David, **E7**: Soll die erste Seite anders aussehen als die Folgeseiten (zum Beispiel Kopf mit Name/Datum und grosser Schmuck nur auf Seite 1)?
- Textfluss über mehrere Seiten (Story) bleibt unberührt; der Schmuck liegt nicht im Textfluss.

## 8. Drin / nicht drin

**Drin (Etappe 2, nur 07-vektor, 01-bauhaus, 02-retro)**
- Modell: `doc.blattDesign` und Paket-Vertrag Fassung 3 (Bausteine, neue `stil.kaesten`-Felder, `stil.bausteine`, Schmuck, Musterblatt, Zeitangabe, Schriftersatz), festgehalten in VORLAGEN-REGELN.md.
- Auswahl beim Anlegen mit Miniaturen, «Kein Design».
- Wechsel im Dokument mit Rückgängig und Rückfrage.
- Formatvorlagen-Galerie mit den Vorlagen des Designs.
- Die fünf Bausteine im Design; Seitenschmuck hinter dem Inhalt, nicht anklickbar, am Ort nach **E9**.
- Speichern und Öffnen behalten das Design.
- Word-Export und -Import sowie PDF-Export mit belegten Abweichungen je Design (Abschnitt 9).
- Schrift für Futura (01-bauhaus) nach **E15** (Abschnitt 10).
- Tests: Modell, Wechsel, Rückgängig, unverändertes altes Dokument, Kontrast, Druckrand. Browser-Test mit mehrseitigem und frei geschriebenem Dokument.

**Nicht drin**
- Die übrigen sieben Designs: Etappe 3, nach Davids Abnahme.
- App-Looks (`studio-ansichten/`).
- PowerPoint-Export der Blatt-Designs; die Designs gelten nur für Dokumente (A4). Offen: **E8**.
- Ein Editor, in dem man eigene Blatt-Designs baut.
- Kein Kopieren des CSS der Vorbilder: Die Gestaltung wird in Paketdaten übertragen.

## 9. Erwartete Abweichungen je Design in Word-Export, Word-Import und PDF (Opus B)

Das ist **vermutet**, aus dem Code gelesen (LESEN-B 3). In Etappe 2 wird es je Design mit Bildern gemessen.

**Gemeinsam für alle Designs** (gelesen):
- **PDF**
  - Es ist ein Vektor-PDF. Text, Flächen, Linien, Ecken und Formen gehen über, Schriften mit Datei werden eingebettet.
  - Nicht übernommen werden CSS-Verläufe, Schatten und clip-path. Darum besteht der Schmuck nur aus Formen (4.3).
  - Die Nummernform braucht die Ergänzung in 40 (4.2).
- **Word-Export**
  - Formatvorlagen werden zu echten Word-Formatvorlagen mit Farbe, Grösse, Abständen, Schattierung, Linien oben/unten/links und Tabstopps.
  - Ein Kasten wird zur Tabelle mit Farben.
  - Musterobjekte werden je Seite zu **Bildern (PNG) hinter dem Text**, an der Seite verankert.
  - Die Nummer im Auftrag ist ein Nummerierungs-Label. Es hat **keinen Kreis und kein Quadrat**, nur Farbe und Schrift (vermutet). Das gilt für alle drei Designs.
  - Schriften werden nur benannt.
- **Word-Import**
  - Zurück kommen:
    - Formatvorlagen mit Grösse, Fett, Kursiv, Farbe, Abständen, Einzügen und Tabstopps (44:173–178)
    - Absatzlinien oben und unten (44:614–616)
  - Es geht verloren:
    - die **Schriftart**: `vorlageAusStil` liest sie nicht, `rFonts` kommt in 44 nicht vor (grep 0)
    - die **Schattierung** (Fläche)
    - die **Linie links**
    - die **Musterobjekte**: Sie kommen als gewöhnliche frei platzierte Bilder zurück, wieder anklickbar.
    - das **Design selbst**: Die Datei trägt keinen Design-Namen, das ist **E13**.

| | 07-vektor | 01-bauhaus | 02-retro |
|---|---|---|---|
| **PDF gleich wie Editor** | Farben, Titel, Infokasten mit Linie links, Linie über dem Auftrag, Selbsteinschätzung mit Amber-Linie oben (sobald 4.1 gebaut ist), Eckwinkel, Dreieck | Balken, Linien, Kreis, Dreieck als Formen; Zeit-Schild als Fläche hinter Text (vermutet) | Farben, Infokasten, Rahmen der Selbsteinschätzung, Bänder als 4 Rechtecke |
| **PDF abweichend** | keine erwartet, wenn 4.2 (Nummernform) gebaut ist | Titelschrift Futura: im PDF heute Inter (Abschnitt 10, E15). Zweite Nummernform nur nach E10 | Doppelter Ring um die Nummer (im Vorbild box-shadow): als Kreis mit Rand und eine Ring-Form, sonst ein einfacher Ring. Streifensonne nach E11 |
| **Word-Export gleich** | Farben, Vorlagen, Linien oben/unten/links, Tabstopps (Kopf, Zeitangabe), Kasten und Selbsteinschätzung als Tabelle | wie 07 | wie 07 |
| **Word-Export abweichend** | Schmuck als Bild hinter dem Text. Nummer ohne Quadrat. Amber-Balken unter dem Titel (64×6 px) nach E14. Balken oben am Kasten als dicke Linie oben der Tabelle (vermutet) | wie 07. Titel-Marke nach E14; Kreis vor Überschrift 2 als kleines Bild oder weg (E14); Infokasten mit 2 Spalten als Tabelle mit 2 Spalten oder 1 Spalte; Futura nur, wenn installiert | wie 07. Ring um die Nummer fällt weg |
| **Word-Import** | wie «gemeinsam» | wie «gemeinsam» | wie «gemeinsam» |

**Vereinfachungen, die David vorher bespricht:** E9 bis E18, sofern sie das Aussehen gegenüber dem Vorbild ändern.

## 10. Schriften (Opus B)

Die Belege stehen in LESEN-B 4.
- **Century Gothic**, die Schrift von 07, 02 und 03, 04 und 10:
  - Sie liegt als Datei bei (Regular und Bold) und wird in der App geladen, erscheint also auf jedem Gerät gleich (gelesen).
  - Im PDF wird sie eingebettet (gelesen).
  - In Word steht nur der Name. Ob sie auf Windows mit Office meist installiert ist, ist vermutet.
  - Lädt die Datei nicht, greift im Editor die Ersatzkette «TeX Gyre Adventor» (06-modell.js:567). Das PDF meldet dann, dass Century Gothic nicht geladen wurde, und schreibt Inter (40:1610–1612, gelesen vom Subagenten).
- **Mac-Schriften** ohne Datei in der App (gemessen: keine Datei, kein Treffer im Code): Futura (01), Arial Rounded MT Bold (05), Avenir Next (06), Optima (08) und Copperplate (09).
  - **Editor auf dem Mac:** Die Schrift erscheint, falls installiert.
  - **Editor auf anderen Geräten:** Es erscheint die Systemschrift, nicht Century Gothic. Die Ersatzkette kennt nur Century Gothic, Source Serif 4, Zilla Slab und IBM Plex Mono (06-modell.js:567, 596–598; gelesen). Auf diesem Linux-Rechner ergibt `fc-match` für alle fünf Namen «Inter» (gemessen).
  - **PDF:** Es erscheint **Inter**, auch auf dem Mac. Massgebend ist nur die erste Familie, und nur Schriften mit Datei werden eingebettet (40-export-pdf.js:295–323, gelesen). Editor auf dem Mac und PDF weichen damit voneinander ab.
  - **Word:** Der Name steht in der Datei. Ohne die Schrift ersetzt Word sie selbst (vermutet).
  - **Word-Import:** Die Schriftart geht immer verloren (44:173–178, gelesen).
- **Möglichkeiten für den Ersatz** (E15, neutral, je mit Folgen):
  - **a) Mac-Name plus Ersatzkette** (Futura → Century Gothic usw., auch im PDF statt Inter):
    - Auf dem Mac zeigt der Editor die Mac-Schrift, das PDF den Ersatz.
    - Auf anderen Geräten sind Editor und PDF gleich.
    - Word nennt den Mac-Namen.
  - **b) Eine mitgelieferte freie Schrift im Design** (Kandidaten: Questrial, Didact Gothic, Comfortaa, Nunito, Quicksand, Lexend, Poppins, Playfair Display, Fraunces):
    - Editor und PDF sind auf jedem Gerät gleich.
    - Das Schriftbild weicht vom Vorbild ab.
    - Word nennt die freie Schrift; ohne Installation ersetzt Word sie.
  - **c) Eine weitere freie Schrift als Datei aufnehmen**, wie die 27 bestehenden:
    - Editor und PDF sind auf jedem Gerät gleich.
    - Es ist eine neue Datei im Repository und im Build, dafür braucht es Davids OK.
    - Word wie b.
  - **d) Century Gothic auch für die Titel:**
    - Editor, PDF und Word (wo installiert) sind gleich.
    - Das Design unterscheidet sich nur über Farbe, Grösse und Sperrung.
- **Zeigen in Etappe 2:**
  - für 01-bauhaus ein Bild des Editors ohne Futura (Testrechner, Linux)
  - das PDF mit der gewählten Lösung
  - `fontTable` und `styles.xml` des Word-Exports mit dem gesetzten Namen

## 11. Offene Entscheidungen für David
Jede Frage mit neutral beschriebenen Möglichkeiten, ohne Empfehlung.

- **E1 Werte gespeichert oder geerbt**: K (ins Dokument kopiert, wie Pakete heute) oder V (Verweis, Werte aus der App). Siehe 2.2.
- **E2 Von Hand geänderte Formatvorlagen beim Wechsel**:
  - a) Das neue Design überschreibt alle seine Vorlagen.
  - b) Vorlagen, die man von Hand geändert hat, bleiben (so wie die Farben heute, `doc.designFarben`), und die Meldung nennt sie.
  - c) Beim Wechsel fragen.
- **E3 Vorlagen des alten Designs, die im neuen fehlen**:
  - a) Sie bleiben in der Liste.
  - b) Unbenutzte werden entfernt; benutzte bleiben.
- **E4 Seitenränder beim Wechsel**:
  - a) Das Design setzt seine Ränder (der Text kann neu umbrechen).
  - b) Die Ränder bleiben.
  - c) Ein Schalter wie heute bei den Paketen.
- **E5 Ort der Blatt-Designs in der Auswahl beim Anlegen**:
  - a) Nur als eigene Kartenreihe.
  - b) Zusätzlich in der Liste «Vorlage» und in «Vorlagen und Designsysteme».
- **E6 Neues Dokument mit Design**:
  - a) Es beginnt leer (eine Seite, Titel-Absatz).
  - b) Es beginnt mit dem Musterblatt-Gerüst als Bausteine.
  - c) Beim Anlegen wählbar.
- **E7 Erste Seite und Folgeseiten**:
  - a) Gleicher Schmuck auf allen Seiten.
  - b) Seite 1 mit Kopf und vollem Schmuck, Folgeseiten schlichter.
- **E8 Präsentationen**:
  - a) Blatt-Designs nur für Dokumente.
  - b) Auch für Präsentationen (eigene Gestaltung nötig).
- **E9 Ort des Seitenschmucks** (Tabelle in 4.3):
  - M) Musterobjekte mit Marke: auf jeder Seite ohne Kopie, nicht anklickbar, nicht in der Ebenenliste, Bearbeiten nur in der Musteransicht.
  - E) Eigene Ebene «Schmuck», gesperrt: in der Ebenenliste ein- und ausblendbar, Objekte je Seite (bei neuen Seiten nachziehen), Tab-Lücke schliessen.
- **E10 Nummer im Auftrag**:
  - a) Eine Form für alle Nummern je Design.
  - b) Die Form wechselt nach einer Regel, zum Beispiel ungerade/gerade wie im Bauhaus-Vorbild.
  - c) Die Form ist je Auftrag wählbar.

  In Word hat die Nummer in allen drei Fällen keine Form (Abschnitt 9).
- **E11 Schmuck, den Formen nicht genau nachbilden** (Retro-Sonne mit Streifen, später Verläufe und Schatten in 03–10):
  - a) vereinfacht aus Formen: Vektor in PDF und Word-Bild, sieht anders aus als das Vorbild
  - b) als Bild (PNG/SVG): sieht aus wie das Vorbild, im PDF gerastert
  - c) Verläufe und Schatten für Formen neu bauen: sieht aus wie das Vorbild, Vektor; zusätzliche Arbeit in 62-formen.js (Datei von Opus A), nicht im Umfang von Etappe 2
- **E12 Schmuck am Blattrand**:
  - a) bis an den Rand wie im Vorbild, mit Hinweis beim Drucken bzw. beim PDF, dass Teile im nicht bedruckbaren Rand liegen
  - b) jeder Schmuck mindestens 5 mm vom Blattrand entfernt (die Vorbilder werden dafür verschoben)
  - c) ein Schalter je Dokument: «randlos» oder «mit Abstand»
- **E13 Design im Word-Import**:
  - a) Wie heute: Nach dem Import gilt kein Blatt-Design, der Schmuck ist ein gewöhnliches Bild.
  - b) Der Export schreibt eine Kennung. Der Import erkennt das Design, setzt es neu und lässt die Schmuckbilder weg.
- **E14 Feine Titelmarken in Word** (Amber-Balken bei Vektor, rote Marke und Kreis bei Bauhaus):
  - a) als Absatzlinie über die ganze Breite
  - b) als kleines Bild am Absatz
  - c) in Word weglassen
- **E15 Mac-Schriften** (Abschnitt 10, mit Folgen):
  - a) Ersatzkette
  - b) freie Schrift im Design
  - c) weitere Schriftdatei aufnehmen
  - d) Century Gothic
- **E16 Bausteine als Blöcke** (4.1):
  - a) aus bestehenden Blöcken (Absatz, Kasten, Tabelle, Feld) mit Namen, Aussehen aus dem Design
  - b) je Baustein ein eigener Blocktyp mit eigenem Zeichnen und Export
- **E17 Art des Infokastens**:
  - a) bestehende Art `merken` (im Design umgestaltet; wirkt dann auf alle Merken-Kästen des Dokuments)
  - b) neue Art `info` nur für den Infokasten
- **E18 Schmuck bei anderer Seitengrösse oder Querformat**:
  - a) Der Schmuck hängt an den Seitenecken bzw. -kanten und rückt mit; Bänder werden so breit wie die Seite.
  - b) Der Schmuck gilt nur für A4 hoch; bei anderen Formaten entfällt er.
  - c) Je Format eigene Schmuck-Daten.
- **E19 Blöcke mit eigener Farbe beim Wechsel** (Varianten-Tabellen, Verzeichnis mit Farbe; 2.1):
  - a) Sie behalten ihre Farben.
  - b) Der Wechsel schreibt sie auf die Rollen des neuen Designs um.
- **E20 Blatt-Design, Vorlagenpakete und Farbdesigns** (2.1, 2.3):
  - a) Ein gewöhnliches Vorlagenpaket oder ein Farbdesign, das man danach wählt, beendet das Blatt-Design (`doc.blattDesign` und Schmuck fallen weg).
  - b) Beide wirken zusammen: Das Paket bzw. Farbdesign ändert Farben und Vorlagen, Blatt-Design und Schmuck bleiben.
  - c) Solange ein Blatt-Design gilt, sind Vorlagenpakete und Farbdesigns gesperrt, mit Hinweis.
- **E21 Schmuck auf Seiten mit anderem Muster oder ohne Muster** (2.3, 7):
  - a) Schmuck nur auf Seiten mit dem Standard-Muster.
  - b) Schmuck auf allen Seiten ausser `ohneMaster`.
  - c) Schmuck auf allen Seiten.
- **E22 Lernpfad-Dossiers** (5):
  - a) Blatt-Designs nur für Art «Dokument».
  - b) Auch für Lernpfad-Dossiers.

## 12. Aufteilung der Dateien für Etappe 2
Kein Worker ändert eine Datei des anderen. Vor der Arbeit tragen beide «Belegt» in `STAND.md` ein.

| Opus A: Gerüst | Opus B: Designs, Bausteine, Export |
|---|---|
| `06-modell.js` (nur `doc.blattDesign`, Bereinigung), `06d-migrationen.js` (falls nötig) | neu `68d-blattdesigns-daten.js` (Daten der drei Designs, Fassung 3) |
| `68b-vorlagenpakete.js` (Fassung 3 anwenden, Wechsel, «Kein Design») | `57-bausteine.js`, `59-kasten*.js`, `59-sonderbausteine.js`, `59-lernpfad.js` (nur falls nötig) |
| `68-designs.js` (Zusammenspiel mit Farbdesign) | `13f-ebenen.js`, `67-master.js`, `67b-muster.js` (Schmuck-Ebene) |
| `16-rahmen.js` (nur Dialog «Neues Dokument») | `40-export-pdf.js`, `45-export-word.js`, `44-import-word.js` |
| `17c-bereich-formatvorlagen.js`, `34d-formatvorlagen.css` | Schriften (`schriften-neu/`, @font-face-Stelle) |
| neu `68e-blattdesign.js` + `68e-blattdesign.css` (Karten, Befehl, Band-Eintrag über `LW.BAND_O`, falls ohne Band-Datei möglich) | neu CSS für Bausteine/Schmuck (`68d-…css`) |
| `04-ablage.js` nur falls nötig (vermutet: nicht nötig) | `58b-einfuegepanel.js` (Gruppe «Arbeitsblatt»), `09-feld.js` nur falls nötig (Schreiblinien) |
| `VORLAGEN-REGELN.md` (Vertrag 3, Fassung 3) | Tests Export je Design |
| Tests Modell, Wechsel, Rückgängig, goldenes Dokument | |
| `13-objekte.js` nur bei E9 E (Tab wählt kein Objekt einer gesperrten Ebene, heute 13-objekte.js:1084) | |
| bei E1 V: `06c-kaskade.js` und `LW.vorlagenCss` in 06-modell.js (geerbte Schicht) | Test Kontrast über die Design-Daten (`test-blattdesign-kontrast.js`) |
| bei E15 a: `LW.SCHRIFT_ERSATZ` (06-modell.js:567) nach Angabe der Paare durch B | bei E15: `LW.SCHRIFT_DATEIEN` (12-text.js), Ersatzkette im PDF (40) |
| Druckrand-Hinweis in der Kartenauswahl (68e) | Druckrand-Hinweis beim PDF-Export (40) |
| Miniatur mit Schmuck (68b `VP.miniatur`) | Musterblatt je Design als Daten (`paket.muster`, 68d) |

- Schnittstelle zwischen A und B ist der Paket-Vertrag Fassung 3. A schreibt ihn vor dem Bauen in VORLAGEN-REGELN.md, B bestätigt ihn. Danach ändert niemand Feldnamen einseitig.
- CSS aus `stil.bausteine` (Form der Nummer, Titelmarke):
  - Das CSS von `doc.stil` entsteht heute in `06-modell.js` (stilCss, 06-modell.js:602, gelesen), einer Datei von A.
  - Damit B dort nichts ändern muss, ruft A an dieser Stelle eine Funktion von B auf, z. B. `LW.blattDesign.stilCss(doc)` aus `68d-…`.
  - Der Name wird im Vertrag Fassung 3 festgelegt.
- Kopf mit Name/Datum braucht Tabstopps mit Füllzeichen Linie (4.2): gibt es schon (Füllzeichen `linie`, 06-modell.js:426, 12-text.js:716; Word-Leader 45:62–67; gelesen, Opus B). Muss daran etwas geändert werden, macht das B (`12-text.js`, 45); A fasst die Dateien nicht an.
- Der Haken `LW.blattDesign.stilCss(doc)` wird in 06-modell.js nur aufgerufen, wenn es ihn gibt (sonst wie heute); ein Test prüft, dass ein Dokument ohne Blatt-Design dasselbe CSS bekommt wie vorher.
- `src/REIHENFOLGE.json`: Jeder trägt nur seine eigenen neuen Dateien ein, A zuerst, B danach nach `git pull`.
- Tests: Jeder legt eigene Testdateien an und trägt sie in `werkzeuge/q01/alle-tests.sh` ein (nacheinander, nach `git pull`).
- Eine Band-Datei (`14c-band-daten.js`) braucht vermutlich einen Knopf. Wer sie anfasst, sprechen A und B vor dem Bauen ab (heute frei laut STAND.md, gelesen).

## 13. Prüfen in Etappe 2
Alle Punkte des Auftrags, insbesondere:
- Speichern und neu öffnen behält das Design.
- Wechsel: Text, Reihenfolge und Eingaben bleiben, ⌘Z holt das alte Design zurück.
- Ein altes Dokument sieht unverändert aus.
- Word- und PDF-Export je Design, mit Bildern: was gleich bleibt, was abweicht.
- Schwarz-Weiss lesbar, Kontrast mindestens 4.5:1.
- Druckränder.
- Mehrseitiges und frei geschriebenes Dokument im Browser.
- Schriften auf anderen Geräten und im Export.
- `pruefen.sh` (BLOECKE-Grenze) und `alle-tests.sh` grün, neue Tests.
- Browser auf eigenem Port (A 8905, B eigener; nicht 8847, keine Ports 8853–8890 stoppen).

Danach unabhängiger Prüfdurchgang durch einen Sonnet-Subagenten.
