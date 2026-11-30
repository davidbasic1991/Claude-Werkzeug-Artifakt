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
| Inhalt | `doc.seiten[].rahmen[].bloecke[]`, `doc.stories` | Text, Reihenfolge, Eingaben, Bausteine. Ein Block nennt sein Aussehen nur über Verweise: `block.vorlage` (Formatvorlage), Art des Kastens/Bausteins. **Keine Designfarben im Block.** |
| Merker | `doc.blattDesign = { id, fassung }` (neu, freiwillig) | Welches Blatt-Design gilt. Eigener Name, weil `doc.design` heute schon der Name des Farbdesigns ist (68-designs.js:68, gelesen). Fehlt das Feld, gilt «kein Blatt-Design» und alles bleibt wie heute. |
| Design-Werte | `doc.farben`, `doc.vorlagen` (Design-Teil), `doc.stil` (inkl. neu `stil.bausteine`), `doc.designFarben`, `doc.vorlagenpaket` | So wie heute bei Vorlagenpaketen. Wie diese Werte zustande kommen (kopiert oder geerbt), entscheidet David: **E1**. |
| Schmuck | Bei E9 M: `doc.master.elemente` mit Marke `rahmen.schmuck = '<design-id>'`. Bei E9 E: Ebene «Schmuck» in `doc.ebenen` (siehe 4.3) | Hinter dem Inhalt, nicht anklickbar, gehört zum Design und nicht zum Inhalt. Eigene Musterobjekte ohne Marke zählen zum Inhalt und bleiben. |

### 2.2 Gespeichert oder geerbt (E1, offen für David)
- **Möglichkeit K (kopieren, wie die Pakete heute)**
  - Beim Anwenden werden die Werte des Designs ins Dokument geschrieben.
  - Das Dokument trägt alles selbst und sieht überall gleich aus, auch wenn sich die Design-Daten in der App später ändern.
  - Word- und PDF-Export lesen wie heute `doc.vorlagen` und `doc.stil`.
  - Eine spätere Verbesserung an einem Design erreicht bestehende Dokumente erst, wenn man das Design neu anwendet.
- **Möglichkeit V (Verweis, Werte geerbt)**
  - Das Dokument speichert nur `doc.blattDesign` und die eigenen Abweichungen.
  - Die Design-Werte kommen beim Öffnen aus den Design-Daten der App: eine unterste Schicht unter `doc.vorlagen`, über die vorhandene Kaskade `basis` (06c-kaskade.js:29).
  - Verbesserungen an einem Design wirken sofort in allen Dokumenten mit diesem Design, ändern also deren Aussehen ohne Zutun.
  - Exporte und Kaskade müssen die geerbte Schicht kennen.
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
- «Kein Blatt-Design» ist wählbar: Es stellt die Vorgaben wieder her wie «Design entfernen» (68-designs.js:88) und entfernt den Schmuck.

### 2.4 Bestehende Dokumente (Ziel 6)
- Ohne `doc.blattDesign` geschieht nichts: keine Migration, kein `MODELL_V`-Sprung. Optionale Felder sind erlaubt (06-modell.js:326–330, gelesen).
- Speichern übernimmt neue Felder ohne Positivliste (04-ablage.js, gelesen).
- Prüfung in Etappe 2: Ein goldenes Dokument muss vor und nach dem Umbau gleich aussehen und gleiche Exporte liefern (`document.xml` byte-gleich wie bei test-word-masse.js).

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

Die Belege stehen in LESEN-B.md, Abschnitte 1–3. Was hier über die Umsetzung steht, ist **vermutet**: Das ist die Absicht, noch nichts ist gebaut.

### 4.1 Grundsatz: keine neuen Blocktypen
- Die fünf Bausteine bestehen aus Blöcken, die es schon gibt: Absatz mit Formatvorlage, Kasten mit Art, Tabelle mit Tabellenformat und Feld.
- Ein Block trägt nur **Namen**: die Id der Formatvorlage, die Kastenart und die Feldart.
- Das Design liefert das Aussehen zu diesen Namen. Dafür gibt es drei Wege, die heute schon im Editor und in Word wirken (gelesen):
  - `doc.vorlagen[id]`
  - `doc.stil.kaesten[art]` (06-modell.js:602, 45-export-word.js:1209)
  - `doc.stil.tabelle`
- Daraus folgt beim Wechsel: Es ändert sich nichts an den Blöcken, also bleiben Text, Reihenfolge und Eingaben in Feldern erhalten (Ziel 1).
- Nur wo die bestehenden Felder nicht reichen, kommt `stil.bausteine` dazu: Form der Nummer und Marke am Titel (siehe 4.2). Die Feldnamen legt Opus A im Vertrag Fassung 3 fest, Opus B bestätigt sie.

### 4.2 Die fünf Bausteine

| Baustein | besteht aus | Aussehen aus dem Design | Wiederverwendet |
|---|---|---|---|
| Kopf mit Name/Datum | Absatz mit Formatvorlage `kopf-blatt`: links «Arbeitsblatt 1 / Thema»; rechts «Name» und «Datum» als **Tabstopps mit Füllzeichen Linie** | Schrift, Grösse, Farbe der Linie; Bauhaus zusätzlich mit Linie unten (Absatzlinie) | Tabulatoren mit Füllzeichen (12-text.js), gehen nach Word als echte Tabstopps |
| Infokasten | Kasten der Art `merken` (oder eine neue Art `info`, siehe E9) | Fläche, Linie links, Linien oben und unten: `stil.kaesten[art]` | 59-kasten.js, Export als Tabelle (45) |
| Auftrag mit Nummer | Überschrift mit Formatvorlage `auftrag` und gezählter Nummer (`LW.nummerierung`); die Zeitangabe steht in derselben Zeile, rechts über einen **rechten Tabstopp**, mit der Zeichen- oder Absatzvorlage `zeitangabe`. Darunter Text (Standard) und Schreiblinien | Form der Nummer (Kreis, Quadrat, Bogen), Fläche, Ring, Linie über dem Auftrag: `stil.bausteine.nummer`, Vorlage `auftrag` | Nummerierung, Tabstopps, Absatzlinie |
| Schreiblinien | Feld «Schreiblinie» bzw. mehrzeiliges Antwortfeld | Farbe und Abstand der Linien aus `@linie` | 09-feld.js, 57-bausteine.js:148 |
| Selbsteinschätzung | Kasten `ticktable` mit den Spalten «sicher / teilweise / noch nicht» als Startinhalt | Rahmen, Balken oben, Spaltenlinien: `stil.kaesten.ticktable` | 59-kasten-daten.js:55 |

- **Einfügen:** Die fünf Bausteine erscheinen im Einfügepanel in der Gruppe «Arbeitsblatt» (58b-einfuegepanel.js). Sie werden immer im Aussehen des aktuellen Designs gezeigt.
- **Nicht gebaut wird** eine Nummer, die je Auftrag eine andere Form hat (Bauhaus: Auftrag 1 Quadrat rot, Auftrag 2 Bogen blau). Das geht nur, wenn die Form nach der Nummer wechselt, zum Beispiel ungerade/gerade. Die Entscheidung liegt bei David: **E10**.
- **PDF:** Nummern aus `::before` übernimmt das PDF heute nur als Text. Farbe, Schrift und Lage gehen mit, Fläche, Rand und Rundung nicht (40-export-pdf.js:568–580, gelesen). Für die Nummernform ergänzt Opus B diese Stelle in 40.

### 4.3 Seitenschmuck
**Wo er liegt** (gelesen, LESEN-B 2): Für Dokumente gibt es schon **Musterobjekte**:
- `doc.master.elemente`
- Sie werden auf jeder Seite hinter dem Inhalt gezeichnet.
- Sie tragen `pointer-events:none`, sind also nicht anklickbar, auch nicht per Tab und nicht im Gummiband.
- Man bearbeitet sie nur in der Musteransicht.
- Sie gehen nach PDF (Vektor) und Word (Anker hinter dem Text).

Für die «eigene Ebene» des Auftrags gibt es zwei Möglichkeiten, die David entscheidet (**E9**, neutral):
- **M (Muster)**
  - Der Schmuck sind Musterobjekte mit der Marke `rahmen.schmuck = '<design-id>'`.
  - Sie wirken als eigene Ebene hinter dem Inhalt, wie heute alle Musterobjekte.
  - Sie stehen auf jeder Seite, auch auf neuen Seiten, ohne dass etwas kopiert wird.
  - Eigene Musterobjekte bleiben beim Wechsel, ersetzt wird nur der Schmuck mit Marke.
  - In der Liste «Ebenen» erscheint der Schmuck nicht als eigene Zeile.
- **E (Ebene)**
  - Die Objekte liegen auf einer Ebene «Schmuck» (`doc.ebenen`), die gesperrt und hinten ist.
  - Sie erscheint im Ebenenbereich und ist dort ein- und ausblendbar.
  - Die Objekte liegen je Seite in `seite.rahmen`. Bei jeder neuen Seite müsste der Schmuck neu entstehen.
  - Tab wählt heute auch Objekte gesperrter Ebenen (gelesen, 13-objekte.js:1084). Das wäre zu schliessen, in einer Datei von Opus A.
- **Schnittstelle zu Opus A:**
  - Bei M bringt das Paket `schmuck: [rahmen …]` mit.
  - `VP.aufDoc` (68b) setzt sie heute nur bei Präsentationen in `doc.master` (68b:295, gelesen) und muss das für Dokumente mit Blatt-Design auch tun. Dabei entfernt es zuerst den alten Schmuck mit Marke.
  - Die Rahmen selbst und ihre Formen liefert Opus B in den Design-Daten.

**Woraus der Schmuck besteht**
- Er besteht nur aus Formen, die PDF und Word schon können (62-formen.js): Rechteck, Dreieck, rechtwinkliges Dreieck, Kreis, Halb- und Viertelkreis, Ring, Linie.
- CSS-Verläufe, Schatten und clip-path der Vorbilder werden übersetzt:
  - Das Retro-Streifenband wird zu vier schmalen Rechtecken.
  - Die Streifensonne lässt sich nicht genau nachbauen, weil Formen keine Masken haben und die Streifen den Halbkreis nicht beschneiden können. Darum wird sie vereinfacht oder als Bild gebaut. Das ist **E11**.
  - Eckwinkel werden zu zwei Linien.
- Verläufe und Schatten gibt es bei Formen nicht (62-formen.js:4, gelesen). Sie wären neu zu bauen, in einer Datei von Opus A, und gehören nicht zu Etappe 2.

**Druckbar:** Der Schmuck gehört zum Blatt und wird mitgedruckt.

**Blattrand** (Prüfpunkt «nicht unbemerkt abgeschnitten»):
- Der Editor schneidet am Blattrand ab (60-kern.css:32, gelesen).
- Viele Drucker lassen etwa 3–5 mm frei (vermutet).
- Alle drei Vorbilder haben Schmuck **bis an den Blattrand**:
  - Vektor: Dreieck unten links, Eckwinkel 20 px ≈ 5 mm
  - Bauhaus: Dreieck und Fussbalken
  - Retro: Bänder oben und unten
- Möglichkeiten in **E12**.

**App-Logo:** Kein Schmuck enthält das App-Logo (Ziel 8).

## 5. Auswahl beim Anlegen und Wechsel im Dokument (Opus A)
- **Anlegen**
  - Im Dialog «Neues Dokument» steht bei Art «Dokument» eine Reihe Karten mit Miniatur: «Kein Design» plus die Blatt-Designs (in Etappe 2: 07-vektor, 01-bauhaus, 02-retro).
  - Die Miniatur zeigt das Musterblatt im jeweiligen Design, gezeichnet mit `VP.miniatur` (echter Editor, gleiche Regeln). Sie erscheint erst, wenn sie sichtbar wird.
  - Die bisherige Zeile «Vorlage» bleibt für die übrigen Pakete. Ob Blatt-Designs auch dort erscheinen: **E5**.
- **Wechsel**
  - Ein Befehl «Blatt-Design …» im Band öffnet dieselben Karten. Der Ort im Band ist eine Frage der Gestaltung (Reiter «Gestaltung», neben «Designs»).
  - Ein Klick wendet das Design an, in einem Schritt mit Rückgängig.
  - Hat das Dokument Inhalt, kommt die Rückfrage wie bei `VP.anwenden` («Text und Eingaben bleiben, es ändert sich nur das Aussehen»).
- **Neues Dokument mit Design**: Ob es leer beginnt oder mit dem Musterblatt-Gerüst (Kopf, Titel, Infokasten, Auftrag, Selbsteinschätzung als bearbeitbare Bausteine), entscheidet David: **E6**.

## 6. Formatvorlagen-Galerie (Ziel 4)
- Das Design liefert die Formatvorlagen:
  - aus dem Auftrag: Titel, Überschrift 1–3, Standard, Hinweis, **Zeitangabe** (neu, Id `zeitangabe`, rechts im Auftragskopf über einen rechten Tabstopp, siehe 4.2)
  - für die Bausteine: `kopf-blatt` und `auftrag` (4.2)
- Im Bereich «Formatvorlagen» (17c) zeigt der Filter «Empfohlen» bei einem Dokument mit Blatt-Design zuerst die Vorlagen des Designs, danach genutzte andere. «Alle» bleibt.
- Jede Vorlage erscheint in ihrer eigenen Darstellung (heute schon: Schrift, Farbe, Grösse).
- Neu ist eine Zeile «Design: Vektor» über der Liste.

## 7. Mehrseitige und frei geschriebene Dokumente (Ziel 5)
- Die Formatvorlagen wirken auf jeden Absatz, auch ohne Bausteine. Ein frei geschriebenes Dokument bekommt so Titel, Überschriften und Standard im Design.
- Der Schmuck gilt für jede Seite über das Standard-Muster.
- Offen für David, **E7**: Soll die erste Seite anders aussehen als die Folgeseiten (zum Beispiel Kopf mit Name/Datum und grosser Schmuck nur auf Seite 1)?
- Textfluss über mehrere Seiten (Story) bleibt unberührt; der Schmuck liegt nicht im Textfluss.

## 8. Drin / nicht drin

**Drin (Etappe 2, nur 07-vektor, 01-bauhaus, 02-retro)**
- Modell: `doc.blattDesign` und Paket-Vertrag Fassung 3 (Bausteine, Schmuck, Zeitangabe, Schriftersatz), festgehalten in VORLAGEN-REGELN.md.
- Auswahl beim Anlegen mit Miniaturen, «Kein Design».
- Wechsel im Dokument mit Rückgängig und Rückfrage.
- Formatvorlagen-Galerie mit den Vorlagen des Designs.
- Die fünf Bausteine im Design, Schmuck auf eigener gesperrter Ebene.
- Speichern und Öffnen behalten das Design.
- Word-Export und -Import sowie PDF-Export mit belegten Abweichungen je Design (Abschnitt 9).
- Schriftersatz (Abschnitt 10).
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
- **Word-Export**
  - Formatvorlagen werden zu echten Word-Formatvorlagen mit Farbe, Grösse, Abständen, Schattierung, Linien oben/unten/links und Tabstopps.
  - Ein Kasten wird zur Tabelle mit Farben.
  - Musterobjekte werden je Seite zu **Bildern (PNG) hinter dem Text**, an der Seite verankert.
  - Schriften werden nur benannt, nicht eingebettet.
- **Word-Import**
  - Zurück kommen Formatvorlagen mit Grösse, Farbe, Abständen und Tabstopps.
  - **Es geht verloren:**
    - die Schriftart (44-import-word.js:1347)
    - die Schattierung, also die Fläche
    - die Linie links
    - die Musterobjekte: Sie kommen als gewöhnliche frei platzierte Bilder zurück, nicht als Schmuck. Damit sind sie wieder anklickbar.
    - das Design selbst: Die Datei trägt keinen Design-Namen.
  - Eine Kennung (zum Beispiel in docProps/custom) und das Wiedererkennen des Schmucks wären neu zu bauen. Die Entscheidung liegt bei David: **E13**.

| | 07-vektor | 01-bauhaus | 02-retro |
|---|---|---|---|
| **PDF gleich wie Editor** | Farben, Titel, Infokasten mit Linie links, Linie über dem Auftrag, Selbsteinschätzung mit Amber-Linie oben, Eckwinkel, Dreieck | Balken, Linien, Kreis und Dreieck als Formen, Zeit-Schild als Fläche | Farben, Infokasten, Rahmen der Selbsteinschätzung, Bänder als 4 Rechtecke |
| **PDF abweichend** | Nummer im Quadrat, bis 40-export-pdf.js ergänzt ist (4.2) | Titelschrift Futura: im PDF heute Inter (Abschnitt 10). Bogen-Nummer nur nach E10 | Doppelter Ring um die Nummer (im Vorbild box-shadow): als Kreis mit Rand plus Ring-Form, sonst einfacher Ring. Sonne mit Streifen nach E11 |
| **Word-Export gleich** | Farben, Vorlagen, Linien, Tabstopps (Kopf, Zeitangabe), Kasten als Tabelle | wie 07 | wie 07 |
| **Word-Export abweichend** | Schmuck als Bild hinter dem Text. Amber-Balken unter dem Titel (64×6 px): in Word nur als Absatzlinie über die ganze Breite oder als Bild. Nummer im Quadrat als Text mit Schattierung (vermutet: nicht genau quadratisch) | wie 07. Titel-Marke (rotes Quadrat und Linie) als Bild oder Absatzlinie. Kreis vor Überschrift 2 als kleines Bild. Futura nur, wenn installiert | wie 07. Ring um die Nummer fällt weg oder wird ein Bild |
| **Word-Import** | wie «gemeinsam» | wie «gemeinsam» | wie «gemeinsam» |

**Vereinfachungen, die David vorher bespricht:** E10 (Nummernform je Auftrag), E11 (Streifensonne), E12 (Blattrand), E13 (Design im Word-Import) und E14 (Titelmarken in Word).

## 10. Schriften (Opus B)

Die Belege stehen in LESEN-B 4.
- **Century Gothic**, die Schrift von 07, 02 und 03, 04 und 10:
  - Sie liegt als Datei bei (Regular und Bold) und erscheint auf jedem Gerät gleich (gelesen).
  - Im PDF wird sie eingebettet (gelesen).
  - In Word steht nur der Name. Ob sie auf Windows mit Office meist installiert ist, ist vermutet.
- **Mac-Schriften** ohne Datei in der App (gemessen: keine Datei, kein Treffer im Code): Futura (01), Arial Rounded MT Bold (05), Avenir Next (06), Optima (08) und Copperplate (09).
  - **Editor auf dem Mac:** Die Schrift erscheint, falls installiert.
  - **Editor auf anderen Geräten:** Es erscheint die Systemschrift, nicht Century Gothic. Die Ersatzkette kennt nur Century Gothic, Source Serif 4, Zilla Slab und IBM Plex Mono (06-modell.js:567, gelesen). Auf diesem Linux-Rechner ergibt `fc-match` für alle fünf Namen «Inter» (gemessen).
  - **PDF:** Es erscheint **Inter**, auch auf dem Mac, weil nur Schriften mit Datei eingebettet werden (40-export-pdf.js:295–323, gelesen). Editor auf dem Mac und PDF weichen damit voneinander ab.
  - **Word:** Der Name steht in der Datei. Ohne die Schrift ersetzt Word sie selbst (vermutet).
  - **Word-Import:** Die Schriftart geht immer verloren (gelesen).
- **Möglichkeiten für den Ersatz** (E15, neutral):
  - a) Den Mac-Namen behalten und eine Ersatzkette eintragen (Futura → Century Gothic usw.). Das PDF nimmt dann den Ersatz statt Inter. Editor und PDF sind dann auf Nicht-Mac-Geräten gleich, auf dem Mac nicht.
  - b) Im Design gleich eine mitgelieferte freie Schrift setzen, die ähnlich wirkt (z. B. aus Questrial, Didact Gothic, Comfortaa, Nunito, Quicksand, Lexend, Poppins, Playfair Display, Fraunces). Dann sieht es überall gleich aus, aber anders als im Vorbild.
  - c) Eine weitere freie Schrift als Datei ins Repository aufnehmen, wie die 27 bestehenden. Dafür braucht es Davids OK.
  - d) Die Titel in Century Gothic setzen. Das Design unterscheidet sich dann nur über Farbe, Grösse und Sperrung.
- **Zeigen in Etappe 2:**
  - für 01-bauhaus ein Bild des Editors ohne Futura (Testrechner, Linux)
  - das PDF mit der gewählten Lösung
  - `fonts` und `styles.xml` des Word-Exports mit dem gesetzten Namen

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
- **E9 Ort des Seitenschmucks** (4.3):
  - M) Musterobjekte mit Marke. Sie stehen auf jeder Seite, sind nicht anklickbar und erscheinen nicht in der Ebenenliste.
  - E) Eine eigene Ebene «Schmuck», gesperrt, in der Ebenenliste. Die Objekte liegen je Seite.
- **E10 Nummer im Auftrag**:
  - a) Eine Form für alle Nummern je Design.
  - b) Die Form wechselt nach einer Regel, zum Beispiel ungerade/gerade wie im Bauhaus-Vorbild.
  - c) Die Form ist je Auftrag wählbar.
- **E11 Schmuck, den Formen nicht genau nachbilden** (Retro-Sonne mit Streifen, später Verläufe und Schatten in 03–10):
  - a) vereinfacht aus Formen
  - b) als Bild (PNG/SVG); im PDF dann gerastert bzw. in Word ein Bild
  - c) Verläufe und Schatten für Formen neu bauen (eigene Arbeit, nicht in Etappe 2)
- **E12 Schmuck am Blattrand**:
  - a) bis an den Rand wie im Vorbild, mit Hinweis beim Drucken bzw. beim PDF, dass Teile im nicht bedruckbaren Rand liegen
  - b) jeder Schmuck mindestens 5 mm vom Blattrand entfernt (die Vorbilder werden dafür verschoben)
  - c) ein Schalter je Dokument: «randlos» oder «mit Abstand»
- **E13 Design im Word-Import**:
  - a) Wie heute: Nach dem Import gilt kein Blatt-Design, der Schmuck ist ein gewöhnliches Bild.
  - b) Der Export schreibt eine Kennung. Der Import erkennt das Design, setzt es neu und lässt die Schmuckbilder weg.
- **E14 Feine Titelmarken in Word** (Amber-Balken bei Vektor, rote Marke bei Bauhaus):
  - a) als Absatzlinie über die ganze Breite
  - b) als kleines Bild am Absatz
  - c) in Word weglassen
- **E15 Mac-Schriften** (Abschnitt 10): a) Ersatzkette, b) freie Schrift im Design, c) weitere Schriftdatei aufnehmen, d) Century Gothic.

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

- Schnittstelle zwischen A und B ist der Paket-Vertrag Fassung 3. A schreibt ihn vor dem Bauen in VORLAGEN-REGELN.md, B bestätigt ihn. Danach ändert niemand Feldnamen einseitig.
- CSS aus `stil.bausteine` (Form der Nummer, Titelmarke):
  - Das CSS von `doc.stil` entsteht heute in `06-modell.js` (stilCss, 06-modell.js:602, gelesen), einer Datei von A.
  - Damit B dort nichts ändern muss, ruft A an dieser Stelle eine Funktion von B auf, z. B. `LW.blattDesign.stilCss(doc)` aus `68d-…`.
  - Der Name wird im Vertrag Fassung 3 festgelegt.
- Kopf mit Name/Datum braucht Tabstopps mit Füllzeichen Linie (4.2):
  - Gelesen ist, dass es Tabulatoren gibt (12-text.js); ob sie ein Füllzeichen haben, ist ungeprüft.
  - Fehlt es, ändert B `12-text.js` (Tabulatoren sind sein Bau). A fasst die Datei nicht an.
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
