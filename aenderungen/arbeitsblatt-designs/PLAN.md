# Plan: wählbare Arbeitsblatt-Designs (Etappe 1, gemeinsam Opus A und Opus B)

Stand: `main` ab 25c8736, 30.11.2026. Grundlagen: `LESEN-A.md`, `LESEN-B.md` (Belege mit Datei:Zeile), Vorbilder in `vorbilder/arbeitsblatt-designs/` (nur gelesen).
Gebaut ist noch nichts. Etappe 2 beginnt erst nach Davids OK zu diesem Plan.
Kennzeichnung: **gelesen** = im Code gesehen, **vermutet** = Schluss oder Absicht, noch nicht gebaut oder gemessen.

## 1. Kurz
Ein Blatt-Design wird ein **Vorlagenpaket** in einer neuen Fassung 3 von Vertrag 3 (VORLAGEN-REGELN.md).
- Das Paket bringt heute schon mit: Farben, Schriften, Formatvorlagen, Tabellen-, Listen-, Kasten- und Kopf/Fuss-Stil, Ränder, Galerie mit echten Miniaturen und Anwenden in einem Rückgängig-Schritt (gelesen, LESEN-A).
- Neu dazu kommen:
  - das Aussehen der fünf Bausteine
  - Seitenschmuck auf einer eigenen, gesperrten Ebene, auch bei Dokumenten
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
| Schmuck | Ort: Abschnitt 4 (Opus B) | Eigene Ebene, gesperrt, nicht anklickbar, gehört zum Design und nicht zum Inhalt. |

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
- Ersetzt werden die Formatvorlagen des Designs, `doc.stil` und `doc.farben`. Den Schmuck tauscht der Wechsel, sobald die Lösung aus Abschnitt 4 steht.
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

## 4. Bausteine und Seitenschmuck (Umsetzung): **Opus B ergänzt**
_(Platzhalter. Opus B schreibt hier: wie die fünf Bausteine ihr Aussehen aus `stil.bausteine` ziehen, wo der Schmuck liegt (Muster/Master, Ebene, gesperrt, nicht druckbar oder druckbar), wie er am Blattrand bleibt.)_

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
- Das Design liefert die Formatvorlagen: Titel, Überschrift 1–3, Standard, Hinweis, **Zeitangabe** (neu, Id `zeitangabe`). Als Zeichenvorlage wäre die Zeitangabe rechtsbündig im Auftragskopf, sonst ist sie ein eigener Absatz (Opus B legt das mit dem Baustein «Auftrag» fest).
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

## 9. Erwartete Abweichungen je Design in Word-Export, Word-Import und PDF: **Opus B ergänzt**
_(Platzhalter, je Design 07-vektor, 01-bauhaus, 02-retro: was gleich bleibt, was abweicht, welche Vereinfachungen David vorher bespricht.)_

## 10. Schriften: **Opus B ergänzt**
_(Platzhalter: Futura (01-bauhaus), später Arial Rounded, Avenir Next, Optima, Copperplate. Aussehen auf Geräten ohne diese Schriften, im PDF und in Word; welcher Ersatz greift.)_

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
- _(Opus B ergänzt Entscheidungen zu Schmuck am Blattrand, Schriften und Export.)_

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
| `04-ablage.js` nur falls nötig (vermutet: nicht nötig) | |
| `VORLAGEN-REGELN.md` (Vertrag 3, Fassung 3) | Tests Export je Design |
| Tests Modell, Wechsel, Rückgängig, goldenes Dokument | |

- Schnittstelle zwischen A und B ist der Paket-Vertrag Fassung 3. A schreibt ihn vor dem Bauen in VORLAGEN-REGELN.md, B bestätigt ihn. Danach ändert niemand Feldnamen einseitig.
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
