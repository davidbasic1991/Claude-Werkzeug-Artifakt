# Runde 3, Paket «exporte»: PDF, Word, PowerPoint geben die Vorlagenpakete wieder

Stand 28.11.2026. Kennzeichnung: **[gemessen]** = in der exportierten Datei gezählt/gelesen, **[gesehen]** = im Browser angesehen, **[gelesen]** = nur im Code gelesen, **[ungeprüft]**.

## 1. Stand bei Übernahme (vom Vorgänger «exporte», vor meinen Änderungen) [gelesen]

Vergleich `diff src-runde2/js/<datei> src/js/<datei>`. Zeilen beziehen sich auf den Stand bei Übernahme.
Der Vermerk «Now PowerPoint. Helpers first.» traf nicht zu: Auch in 42-export-pptx.js war schon vieles gebaut (276 Diff-Zeilen), es fehlten aber Absatzrahmen, Fläche, Einzüge und die Schrift ausserhalb der Absätze.

Der PDF-Export zeichnet, was der Browser zeigt (Flächen und Rahmen aller Elemente aus `getComputedStyle`, 40:625–651). Was der Editor (Paket «editor», `LW.vorlagenCss`, 06-modell.js) per CSS darstellt, kommt darum ohne eigenen Code ins PDF; eigener Code war nötig für Text-Umwandlungen, Schriften und Nummern.

| Feld | PDF (40-export-pdf.js) | Word (45-export-word.js) | PowerPoint (42-export-pptx.js) |
|---|---|---|---|
| `ausrichtung` | da (DOM, 40:625) | da 45:313 | da 42:176 |
| `linieUnten/Oben/Links` | da (DOM-Rahmen, gestrichelt 40:736–741) | da 45:316, `wordLinie` 45:60 | **fehlt** |
| `flaeche` | da (DOM-Fläche 40:633) | da 45:318 | **fehlt** |
| `innen` | da (DOM) | da 45:320 (unsichtbare Linien in Flächenfarbe) | **fehlt** |
| `einzugLinks/Rechts/Erste` | da (DOM) | da 45:323–328 | **fehlt** |
| `versal` gross / kapitälchen | da 40:354–356, 765, 773 | da 45:330 | da (Marke `cap`) 42:59, 1170ff. |
| `laufweite` | da 40:357, 776–778 | da 45:331 | da 42:155 |
| `unterstrichen` | da (DOM, 40:360–363) | da 45:332 | da 42:154 |
| `nummer` | da 40:550–565 | da 45:336–348, 369 | da (Text vor der Überschrift) 42:146 |
| `schrift` | da: Einbettung 40:168–215, 293–325, 1047, 1110–1132 | da (Name) 45:304 | **halb**: Absätze ja 42:151; Tabellen, Kästen, Kopf-/Fusszeile, Fussnoten, Felder, Verzeichnis, Foliennummer fest «Arial» (42:235–250, 320–364, 379–403, 442–543, 953); Themenschrift der Datei nicht gesetzt |
| `stil.toene` (`~ton`) | da (über `LW.farbe`) | da 45:42–51 | da 42:39–48 |
| `stil.tabelle` | da (DOM) | da 45:490–504 | da 42:208–220, 257–265 |
| `stil.liste` | da (DOM, ::before 40:544) | da 45:387–397 | da 42:187, Farbe 42:1167 |
| `stil.kopfFuss` | da (DOM) | da 45:949–965, 986–1001 | **halb**: Grösse und Farbe 42:345; Linie und Seitenzahl-Kasten fehlen; Schrift Arial |
| `stil.kaesten` | da (DOM) | da 45:647–726 | da 42:467–539 (Schrift Arial) |
| `stil.folie` (Hintergrund, Layout-Elemente) | da 40:571–576 | – (Word hat keine Folien) | da 42:958–984, 1081–1171 |
| Leitung: `FORMEN[r.form] ? formAufFolie : pngObjekt`, Filter in `holeObjekte` | – | – | vorhanden 42:786, 911 (nicht angetastet) |

Test des Vorgängers: `node material-bau/werkzeug/export_test.js` → «Alles in Ordnung (52 Prüfungen bestanden)» [gemessen, bei Übernahme].

## 2. Was ich gebaut habe (nur 42-export-pptx.js; PDF und Word unverändert gegenüber dem Vorgänger)

Keine Änderung an den zwei Stellen der Leitung (42:`FORMEN[r.form] ? formAufFolie(...) : pngObjekt(...)` und Filter in `holeObjekte`).

| Punkt | Wo (42-export-pptx.js) | Wie | Stand |
|---|---|---|---|
| Schrift ausserhalb der Absätze | `TEXT_SCHRIFT` Z. 12, gesetzt Z. 1609; alle 28 Stellen `fontFace: SCHRIFT` → `TEXT_SCHRIFT` | Tabellen, Kästen, Kopf-/Fusszeile, Fussnoten, Felder, Verzeichnis, Formtext, Foliennummer in der Schrift der Vorlage «Standard». Inter bleibt Arial (alte Dokumente gleich). | gebaut, ungeprüft |
| Themenschriften der Datei | Z. 1615 | `pptx.theme = { headFontFace, bodyFontFace }` (Titel: `folientitel` bzw. `u1`, Text: `standard`), nur wenn nicht Inter | gebaut, ungeprüft |
| `einzugLinks/Rechts/Erste` | `absatz` Z. 153–163, Nachziehen Z. 1275ff. | Marke `e<n>` im `lang` des Laufs, beim Nachziehen `marL`/`marR`/`indent` (EMU = mm × 36000) im `<a:pPr>`; in Listen wird der linke Einzug zum Listeneinzug addiert. Hängend und gezählt: Tabulator nach der Nummer (wie Word). | gebaut, Node-Test bestanden (export_test.js, Nachtrag), in Datei ungeprüft |
| `flaeche`, `innen`, `linieOben/Unten/Links` | `dekoVon` 227, `dekoFormen` 235, `dekoAbsatz` 250, Segment `deko` 916ff. | **Angenähert** (PowerPoint kennt keine Absatzrahmen/-schattierung): Der Absatz steht in eigenem Textfeld zwischen den Einzügen; dahinter Rechteck «Absatz Fläche», Linien als Linienformen «Absatz Linie oben/unten/links» (gestrichelt = `dash`). Höhe geschätzt (0,5 × Schriftgrösse je Zeichen, Versalien 0,62) wie bei Tabellen. Im Titel-Platzhalter wird nicht getrennt: Formen an geschätzter Stelle hinter dem Feld. In gedrehten Rahmen: weggelassen mit Meldung. | gebaut, ungeprüft |
| `stil.kopfFuss.linie` | Z. 403ff. | Linienform über der Fusszeile (`wo` ≠ 'unten') bzw. unter der Kopfzeile | gebaut, ungeprüft |
| `stil.kopfFuss.seitenzahl` | Z. 403ff. | Seitenzahl als eigener Lauf (`LW.dossier.kopfFussTeile`): Farbe, fett; **Kasten angenähert** als Hervorhebung (`a:highlight`) mit je einem geschützten Leerzeichen davor und danach (PowerPoint hat keinen Zeichenkasten) | gebaut, ungeprüft |
| Test | `material-bau/werkzeug/export_test.js` (Nachtrag), `LW.pptx.intern.dekoVon`, `.einzugNachziehen` | `node material-bau/werkzeug/export_test.js` → «Alles in Ordnung (57 Prüfungen bestanden)» | [gemessen in Node] |
| Syntax/Bau | `sh pruefen.sh` | ohne SYNTAX-Fehler, neu/index.html gebaut | [gemessen] |

Bytegleichheit alter Dokumente [gelesen, nicht gemessen]: alle neuen Wege hängen an neuen Feldern bzw. `doc.stil`; `nurText` ist jetzt `segmente.length === 1 && abs` (vorher «alle Segmente sind Absätze»: bei alten Dokumenten dasselbe, weil aufeinanderfolgende Absätze ein Segment bilden). Ausnahme: Ein altes Dokument, dessen Vorlage «Standard» schon «Century Gothic» hatte, bekommt jetzt auch in Tabellen/Kästen Century Gothic statt Arial und die Themenschrift.

## 3. Was nicht gebaut ist (mit Grund)

| Punkt | Grund / Beleg |
|---|---|
| `stil.folie.layouts.abschnitt.titelFarbe/textFarbe` (Zusatzfeld von «daten», kein Vertragsfeld) | Der Editor wertet es nicht aus (grep `titelFarbe` in src/js: nur 68c-Daten und Variablennamen in 42/45). Export soll zeigen, was der Bildschirm zeigt; sonst wichen PDF und PowerPoint voneinander ab. Erst nach «editor». |
| Word: nichts neu | Alle Vertragsfelder waren schon da (Tabelle in Abschnitt 1). |
| PDF: nichts neu | Zeichnet aus dem DOM; Felder sind da, sobald der Editor sie per CSS zeigt (`LW.vorlagenCss`). |
| Browser-Prüfung mit echten Dateien, Bildschirmfotos, Soll/Ist-Tabellen je Original-Paket, Prüfung Icon/Form/Diagramm/Schaubild | **nicht gemacht**: Die Leitung hat den Browser während meiner Arbeit gesperrt (gemeinsamer Test-Browser blockiert), bevor ich ein Testdokument erzeugen konnte. Kein Export wurde im Browser erzeugt, `pruefung/exporte/` ist leer. |
| Einbettung TeX Gyre Adventor (OTF) in Node vorab prüfen | Versuch, pdf-lib/fontkit in Node-vm zu laden, scheiterte an der Umgebung (fontkit-UMD); nicht weiter verfolgt. |

## 4. Prüfanweisung für die Leitung (alles «ungeprüft»)

Je Original-Paket (`basix-pro`, `fabe-arbeitsdossier`: Dokument A4; `ls101-praesentation`: Präsentation) ein Testdokument mit Titel, Ü1–Ü3, Standardtext, Aufzählung (2 Ebenen), nummerierter Liste, Tabelle (Kopfzeile + 3 Zeilen), Kasten (`hilfe`, `ankerfall`, bei Basix `keyline`), Zitat; bei Dokumenten Fusszeile mit `{seite}`. `LW.befehl`/`vorlagenpaket.anwenden(<id>)`, dann `LW.pdf`/`export.pdf`, `export.docx`, `LW.pptx.erzeuge(doc)` bzw. `export.pptx`. Dateien nach `pruefung/exporte/`. Lesen mit `python3 -I` + `zipfile`.

**PowerPoint (ppt/slides/slideN.xml, ppt/theme/theme1.xml):**
- theme1.xml: `<a:majorFont><a:latin typeface="Century Gothic"` (D2, D3) bzw. `"TeX Gyre Adventor"` (D1); minorFont ebenso.
- Alle `<a:latin typeface=…>` in Tabellen- und Kastentext = Schrift des Pakets (nicht «Arial»).
- D2: Ü1-Absatz `<a:pPr … marL="274320" … indent="-274320">` (7,62 mm), Text beginnt mit «1» + Tabulator; Ü2 `marL="450360"` (12,51 mm). Unter Ü1 eine Form «Absatz Linie unten» `<a:ln w="38100">` (3 pt) Farbe `976B3F`; Ü2 `w="19050"` `C49A6C`; Ü3 `w="12700"`. Kein `lang="x-lwm-` mehr in der Datei.
- D1: Zitat: Form «Absatz Fläche» Füllung `241812`, Textfeld um 8,47 mm (304920 EMU) eingerückt beidseitig; Text F4EEE7 kursiv. Akzentstrich (falls im Test): kurze Linie 3 pt `C49A6C`, Breite ≈ 8,5 mm.
- D1 Fusszeile: Linienform «Fusszeile Linie» 0,5 pt (`w="6350"`) `C49A6C`; Seitenzahl-Lauf `<a:highlight><a:srgbClr val="976B3F"/>`, `b="1"`, Farbe FFFFFF, Grösse 8 pt (`sz="800"`). D2: Seitenzahl fett 10 pt `5B3A29`, ohne Hervorhebung.
- Tabelle D1: Kopf `5B3A29` mit Text FFFFFF fett, jede zweite Zeile `F4EEE7`, linke/rechte Zellränder `noFill`, Linie `DCDAD9` 0,5 pt.
- Kästen D2: `hilfe` `FBF8F3` mit Linie `prstDash val="dash"` `C49A6C` 0,75 pt; `ankerfall` Rechteck ohne Linie + Form «Kasten Rand links» 3 pt `C49A6C`.
- D3: Folienlayouts in ppt/slideLayouts: TitelAkzent-Rechteck `C49A6C` in «Titel und Inhalt»; Abschnitt-Layout Hintergrund `241812` mit 3 Ellipsen Linie `473526`; Master: Topbar `C49A6C`, Track `DCD0C2`; Folientitel `cap="all"` 40 pt (`sz="4000"`) `5B3A29` fett; Aufzählung `buChar char="▪"` mit `<a:buClr>` `C49A6C`.
- In PowerPoint/Keynote öffnen: Lage der Linien/Flächen unter den Überschriften ansehen (geschätzt, kann um eine Zeile abweichen).

**Word (word/styles.xml, document.xml, footer*.xml, numbering.xml):** (Code vom Vorgänger, von mir nur gelesen)
- styles.xml Heading1 (D2): `<w:rFonts w:ascii="Century Gothic"`, `w:sz w:val="40"`, `<w:pBdr><w:bottom w:val="single" w:sz="24" … w:color="976B3F"`, `w:ind w:left="432" w:hanging="432"`, `numPr` auf Liste `lw-ueberschrift`. D1 Zitat: `<w:shd w:fill="241812"`, `w:ind left/right="480"`. Titel D2: `<w:spacing w:val="-10"/>`. Praxissituation: `w:spacing 34`, `<w:u`. Verzeichnis1 D2: `<w:caps/>`, Verzeichnis2 `<w:smallCaps/>`.
- footer: D1 Footer-Stil mit `pBdr top` `C49A6C` sz 4, Seitenzahl-Lauf `w:shd fill="976B3F"`, weiss fett.
- numbering.xml: Aufzählung `▪`, Farbe `5B3A29`; Nummern D1 fett.

**PDF:** Seiten als Bild ansehen (Linien unter Ü1–Ü3, Zitatfläche, Kästen gestrichelt, Seitenzahl-Kasten). Schriften aus der Datei lesen: `/BaseFont` muss `…+CenturyGothic`/`CenturyGothic-Bold` (D2, D3) bzw. `TeXGyreAdventor-Regular` (D1, ganz eingebettet, `/FontFile3` oder OTF) enthalten. Meldet der Export «Die Schrift … liess sich nicht laden», fehlen die Dateien unter `neu/schriften/`. Kursiv in Century Gothic: geneigte Textmatrix (`… 0.2126 1 … Tm`).

**Zusatzprüfung (Punkt 5 des Auftrags):** Dokument mit Icon aus dem Material, Form «stern» und «herz», Diagramm, Schaubild; Export nach PDF, Word, PowerPoint ohne Fehlermeldung. PowerPoint: `prstGeom prst="star5"` und `"heart"` in slide1.xml, Icon/Diagramm/Schaubild als `<p:pic>` (ppt/media/*.png zählen). Word: word/media Anzahl = Zahl der Bildobjekte. PDF: Zahl der `/Subtype /Image`.
