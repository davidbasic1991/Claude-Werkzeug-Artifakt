# Runde 3, Paket «editor»: Vorlagen und Designsysteme

Stand 28.11.2026. Übernahme der unfertigen Arbeit des Vorgängers. Stand-Wörter: **im Browser gesehen** · **nur gelesen** · **ungeprüft**.

## 0. Bestandsaufnahme beim Übernehmen (nur gelesen, per grep und Lesen)

| Teil | da / fehlt | Beleg |
|---|---|---|
| `LW.stilFarbe`, `LW.farbe` mit `~ton` | da | 06-modell.js:87–100 |
| `LW.stil`, `LW.layoutStil`, `LW.layoutElemente`, `LW.hintergrund(doc, seite)` | da | 06-modell.js:102–127 |
| Vorlagen-CSS für neue Felder (ausrichtung, linieUnten/Oben/Links, flaeche, innen, einzug*, versal, laufweite, unterstrichen) | da | 06-modell.js:332–355 |
| Schrift je Vorlage mit Ersatzschrift | da | 06-modell.js:331, 356–359 |
| `nummer` (Überschriften-Nummern) | da | 06-modell.js:295–316, 10-editor.js:129–142 |
| `doc.stil.tabelle/liste/kopfFuss/kaesten` als CSS | da | 06-modell.js:361–406 |
| Listenzeichen aus `doc.stil.liste.zeichen` | da | 06-modell.js:262–265 |
| Layout-Elemente und Layout-Hintergrund auf Folien | da | 10-editor.js:110–117 |
| `stil.folie.layouts.<id>.titelFarbe` / `textFarbe` (Bitte 1 von «daten») | **fehlt** | grep `titelFarbe` nur in Exporten |
| Paketfeld `layouts` nach `doc.layouts` (Bitte 2 von «daten») | **fehlt** | 68b-vorlagenpakete.js `aufDoc` liest `p.layouts` nicht |
| `LW.SCHRIFTEN`, `LW.SCHRIFT_DATEIEN` (9 Schriften) | da | 12-text.js:179–195 |
| `@font-face` (lädt erst bei Gebrauch, Browser-Regel) | da | rest/00-kopf.html:11–31 |
| Schriftdateien | da (8 Familien) | schriften-neu/ |
| Dialog-Felder für neue Merkmale in «Formatvorlagen» | da (CSS `.lw-vorlagen-mehr`), Inhalt ungeprüft | 68b-vorlagenpakete.css:57–62 |
| Befehle `vorlagenpaket.zeigen`, `vorlagenpaket.anwenden` | da | 68b-vorlagenpakete.js:457–458 |
| Knopf im Band «Gestaltung» | da | 14-band.js:240 |
| Zeile «Vorlage» in «Neues Dokument» | da | 16-rahmen.js:265–289 |
| `VP.aufDoc` (Farben, Vorlagen, stil, Ränder, Master, doc.vorlagenpaket) | da, ungeprüft | 68b-vorlagenpakete.js:97–144 |
| Dialog mit Filtern, Gruppen je Stamm, Karten, Plakette, Vorschau rechts | da, ungeprüft | 68b-vorlagenpakete.js:290–446 |
| Miniatur (Probeseite mit Editor-Zeichnung) | da, ungeprüft | 68b-vorlagenpakete.js:197–272 |
| Abnahme im Browser | **fehlt** | |

## 1. Was ich in dieser Sitzung gebaut habe

Browser: Die Leitung hat den Test-Browser während meiner Arbeit gesperrt («KEIN Browser mehr»). Ich habe die Seite einmal geladen, aber **nichts im Browser gesehen** (kein Dialog, kein Bildschirmfoto). Darum ist **jeder Punkt unten «ungeprüft» im Browser**. Was «in Node gerechnet» heisst: Modell-Code (06-modell.js, 68c, 68b) in Node geladen und `VP.aufDoc` auf leere Dokumente angewendet (Skript `scratchpad/vp-test.js`, ausserhalb des Projekts); das prüft das Datenmodell und das erzeugte CSS, nicht das Bild.

| # | Gebaut | Datei:Stelle | Stand |
|---|---|---|---|
| G1 | Titel- und Textfarbe je Folienlayout (`stil.folie.layouts.<id>.titelFarbe` / `textFarbe`, Bitte 1 von «daten»): CSS-Regel auf Platzhalter Rolle `titel` bzw. `inhalt` der Folien mit diesem Layout | 06-modell.js `stilCss` (Ende); 10-editor.js `rendereSeite` setzt `data-layout` an Folien | gebaut, CSS in Node gerechnet, im Browser ungeprüft |
| G2 | Paketfeld `layouts` → `doc.layouts` (Bitte 2 von «daten»), umgerechnet auf das Folienformat, nur bekannte Layouts/Platzhalter; Platzhalter vorhandener Folien, die noch an der alten Layout-Stelle stehen, ziehen mit, von Hand verschobene bleiben; Paket ohne `layouts` setzt auf Werkzeug-Vorgabe zurück | 68b-vorlagenpakete.js `layoutsAufDoc`, Aufruf in `VP.aufDoc` | gebaut, in Node gerechnet (s. u.), im Browser ungeprüft |
| G3 | Hinweis im Anwenden-Dialog: «Titel- und Textfelder rücken an die Stellen der Vorlage; was du von Hand verschoben hast, bleibt.» | 68b `planText` | gebaut, ungeprüft |
| G4 | Grosse Vorschau bei Präsentationen: 4 Folien (Titelfolie, Titel und Inhalt mit 3 Ebenen, Zwei Inhalte mit Kasten und Tabelle, Abschnittstitel). Vorher fehlten Kasten, Tabelle und Abschnitt bei Folien. Karten zeigen weiter Folie «Titel und Inhalt» | 68b `probeDokument`, `kastenArt`, `probeTabelle` | gebaut, ungeprüft |

Vom Vorgänger übernommen und **nicht** verändert (nur gelesen, siehe Abschnitt 0): Dialog, Filter, Gruppen, Plakette, Miniatur, Vorlagen-CSS der neuen Felder, Nummern, Listenzeichen, Kästen-, Tabellen-, Kopf-/Fusszeilen-CSS, Schriften und `@font-face`, Band-Knopf, «Neues Dokument».

## 2. In Node gerechnet (nicht im Browser)

- Alle **55** Pakete gültig (`VP.liste().length` = 55), `VP.pruefe` meldet bei keinem ein Problem (alle Schriften in `LW.SCHRIFTEN`, Ids `[a-z0-9-]`).
- `VP.aufDoc` + `LW.vorlagenCss` läuft für alle 55 ohne Ausnahme; kein `undefined`/`NaN` im CSS.
- Wechsel von «Präsentation LS 1.01» auf «Vortrag Hell»: von Hand verschobener Inhaltsrahmen (x = 50) bleibt bei 50; Titel bleibt korrekt.

### Soll/Ist der Originale (Soll: analyse/5-vorlagen.md bzw. runde3-daten.md; Ist: Modell nach `VP.aufDoc`, in Node gerechnet)

**D1 Basix Pro**
| Merkmal | Soll | Ist (Modell) |
|---|---|---|
| Ränder | 12,7 mm rundum | 12,7 / 12,7 / 12,7 / 12,7 (mit Schalter) |
| Standard | TeX Gyre Adventor 10 pt, 241812, 1,5, nach 6, Blocksatz | gleich |
| Titel | 34 pt nicht fett 241812, 1,08 | gleich |
| Überschrift 1 | 22 pt nicht fett 241812, vor 36, 1,05 | gleich |
| Überschrift 2 | 13 pt fett 5B3A29, 16/4, 1,25 | gleich |
| Überschrift 3 | 11 pt fett 241812, 12/3, 1,25 | gleich |
| Zitat | 12 pt kursiv F4EEE7 auf Fläche 241812, Einzug 8,47 mm, 18/18 | gleich (Einzug links; rechts laut Daten auch 8,47) |
| Akzentstrich | Linie unten 3 pt C49A6C | gleich; Zeilenhöhe «exakt 4 pt» angenähert als Faktor 2 × 2 pt (Grund bei «daten») |
| Kicker / Untertitel | 11 pt 976B3F / 14 pt 5B3A29 | gleich |
| Tabelle | Kopf 5B3A29 weiss, Band F4EEE7, nur waagrecht DCDAD9 0,5 pt | gleich |
| Liste | ▪ in 5B3A29, Nummern fett | gleich |

**D2 FaBe Arbeitsdossier**
| Merkmal | Soll | Ist (Modell) |
|---|---|---|
| Standard | Century Gothic 11 pt 241812, 1,08, nach 2 | gleich |
| Titel | 45 pt fett C49A6C, Laufweite −0,5 | gleich |
| Überschrift 1 | 20 pt fett 5B3A29, Linie unten 3 pt 976B3F, nummeriert | gleich (Nummer «1», hängend 7,62 mm) |
| Überschrift 2 | 14 pt fett 6F4833, Linie 1,5 pt C49A6C, «1.1», hängend 12,51 mm | gleich |
| Überschrift 3 | 12 pt fett 5B3A29, Linie 1 pt C49A6C, 3/4, 1,15 | gleich |
| Zitat | kursiv 704A38, zentriert, 8/8 | gleich |
| Untertitel | 20 pt weiss, +0,75 pt | gleich |
| Tabelle | Kopf 5B3A29 weiss, Haarlinie E3D8CA | gleich |
| Liste | ▪ ◦ ▪ • in 5B3A29 | gleich |

**D3 Präsentation LS 1.01**
| Merkmal | Soll | Ist (Modell) |
|---|---|---|
| Hintergrund Master | F4EEE7 | F4EEE7 |
| Master-Elemente | Topbar C49A6C, ProgressTrack DCD0C2, Fusszeile «BKU1 | BaD» | 3 Elemente |
| Folientitel (Layouts) | 40 pt fett versal 5B3A29, 1,05 | gleich |
| Folientext | 18 pt 241812, 1,4, nach 8 | gleich |
| Titelfolie Titel | 48 pt fett 5B3A29 | gleich (Vorlage `titel`; der Platzhalter der Titelfolie nutzt aber `folientitel`, siehe offene Punkte) |
| Platzhalter Titel und Inhalt | Titel 10,58/19,76 317,5×18,34, Inhalt 10,58/46,57 317,5×127 | gleich (vorher 20/12) |
| Abschnittsfolie | Grund 241812, Titel F4EEE7, Text C7B8A8 | Grund 241812; CSS-Regel Titel F4EEE7, Text C7B8A8 erzeugt |

## 3. Prüfanweisung für die Leitung (alles ungeprüft im Browser)

1. Band «Gestaltung» → «Vorlagen». Soll: Dialog öffnet sofort, fast bildschirmfüllend; links/oben Filter «Für», «Vorlage», «Kennzeichnung»; Gruppen «Basix Pro», «FaBe Arbeitsdossier», «Präsentation LS 1.01», «Freie Designs». Zählen: `document.querySelectorAll('.lw-vp-karte').length` = 55 bei allen Filtern «Alle». Jede Karte trägt das Wort Original / Ähnlich / Kontrastierend (bei Varianten mit Zusatz «· anderes Design» / «· eigenes Design»). Nach Scrollen: `document.querySelectorAll('.lw-vp-karte-bild:not([data-gezeichnet])').length` = 0 und jede Miniatur zeigt Titel, Überschrift mit Linie, Text, Aufzählung, Zitat, Kasten, Tabelle (Dokument) bzw. Folie mit Topbar und Titelakzent (Präsentation). Schwache Miniaturen mit Id notieren.
2. Karte «Präsentation LS 1.01» anklicken. Soll rechts: 4 Folien; Folie 4 dunkel (241812) mit hellem Titel «ABSCHNITT» (F4EEE7) und Ringen oben rechts; Folie 3 mit Kasten und Tabelle (Kopf Espresso, weisse Schrift).
3. Neue Präsentation, «Vorlage anwenden» mit «Präsentation LS 1.01»: Titel der Folie «Titel und Inhalt» steht bei x ≈ 10,6 mm (vorher 20). Neue Abschnittsfolie: Titel hell lesbar. Strg+Z: Platzhalter wieder bei 20 mm, Master leer.
4. Testdokument (Titel, Ü1–Ü3, Text, Liste, Tabelle, Kasten) mit «Basix Pro» und «FaBe Arbeitsdossier» anwenden, Werte mit Tabelle Abschnitt 2 vergleichen (`getComputedStyle` an `[data-vorlage="u1"]` usw.); je eine ähnliche und eine kontrastierende Variante anwenden; Rückgängig; Konsole ohne Fehler.
5. Netzwerk: beim Start keine Datei aus `schriften/` ausser Inter; erst beim Öffnen des Dialogs bzw. Anwenden.

## 4. Offen / nicht gebaut (mit Grund)

- **Abnahme im Browser**: nicht gemacht, weil die Leitung den Browser für Subagenten gesperrt hat (Nachricht der Leitung während der Arbeit).
- Abschnittsfolie: Titelgrösse 60 pt und Kicker/Text des Originals: das Werkzeug-Layout `abschnitt` hat nur einen Titel-Platzhalter mit Vorlage `folientitel` (06-modell.js:26–27); die Vorlage `abschnitt-titel` (60 pt) liegt im Dokument, wird aber nicht automatisch benutzt. Gebaut ist nur die Farbe (Bitte 1). Eine eigene Vorlage je Layout bräuchte ein neues Vertragsfeld.
- Titelfolie: Platzhalter nutzt `folientitel` (40 pt), nicht `titel` (48 pt), aus demselben Grund (06-modell.js:15).
- Exporte werten `titelFarbe`/`textFarbe` und `data-layout` nur aus, wenn sie `LW.vorlagenCss` samt `rendereSeite` nutzen (PDF) bzw. selbst lesen (PPTX, Word): Sache von Paket «exporte», nicht geprüft.
- `stil.tabelle.glossar` (Hinweis von «daten») bewusst nicht ausgewertet (darf laut runde3-daten.md:373 ignoriert werden).

## Nachtrag: Vorlage je Layout

Stand 28.11.2026. Auftrag der Leitung (vom Nutzer freigegeben): Im Original-Paket `ls101-praesentation` soll die Titelfolie den Titel in der Vorlage `titel` (48 pt) zeigen und die Abschnittsfolie den Titel in 60 pt mit der Zusatzzeile («Kicker») darüber. Kein Browser benutzt (Sperre der Leitung). Stand-Wörter: **gemessen** = in Node gerechnet oder in einer in Node erzeugten Datei gelesen · **gelesen** = nur im Code oder in der Quelle gelesen · **ungeprüft** = nicht im Browser gesehen.

### Vertrag (kleinste Lösung)
Zwei freiwillige Felder je Folienlayout in `stil.folie.layouts.<layoutId>` (Paket und `doc.stil`), neben den schon vorhandenen `hintergrund`, `elemente`, `titelFarbe`, `textFarbe`:
- `vorlagen: { <platzhalterId>: <vorlagenId> }`: Formatvorlage des Platzhalters auf Folien mit diesem Layout.
- `platzhalter: { <platzhalterId>: { x, y, b, h } }`: weitere Platzhalter dieses Layouts (Rolle `zusatz`, mm auf 338,67 × 190,5). Der Kicker braucht das, weil das eingebaute Layout `abschnitt` nur einen Titel hat (06-modell.js:26–27 vorher) und neue Layouts laut Ergänzung §2 ausgeschlossen sind.

Die Lage steht bewusst im Stil und nicht im Paketfeld `layouts`: `LW.layout` rechnet sie wie die eingebauten Lagen auf das Folienformat um (auch nach «Folienformat ändern»), und eine von Hand übernommene Lage (`doc.layouts[id].kicker`, Dialog «Folienmaster») gewinnt wie bei Titel und Inhalt. Wortlaut im Vertrag: VORLAGEN-REGELN.md:48–57.

### Geänderte Dateien und Zeilen
| Datei | Zeilen (neu) | Was |
|---|---|---|
| `VORLAGEN-REGELN.md` | 48–57 | Vertrag 2: Nachtrag mit beiden Feldern, Regeln, Wirkung |
| `src/js/06-modell.js` | 32–102 | `LW.layout` liest `vorlagen` und hängt Zusatz-Platzhalter an (32–55); `layoutVorgaben` (57–75, prüft Ids `[a-z0-9-]`, nur vorhandene Vorlagen, Zahlen); `LW.layoutVorlagenNachfuehren` (76–102) für das Anwenden eines Pakets |
| `src/js/06-modell.js` | 114–118, 123 | `LW.layoutAnwenden`: Absätze mit der Vorlage des alten Layouts bekommen die des neuen; von Hand gewählte bleiben |
| `src/js/06-modell.js` | 279–292 | `LW.rahmenVorlage`: Vorlage für neue Absätze (Enter, Einfügen) in einem Platzhalter aus dem Layout; nur wenn ein Layout des Dokuments eines der Felder hat |
| `src/js/10-editor.js` | 102 | Leerer Zusatz-Platzhalter zeigt «Zusatzzeile eingeben» |
| `src/js/10-editor.js` | 740 | Einfügen ohne Absatz: Rahmen-Id an `LW.rahmenVorlage` (sonst fände es den Platzhalter nicht) |
| `src/js/68b-vorlagenpakete.js` | 40–55 | `VP.pruefe`: genannte Vorlage fehlt → Hinweis |
| `src/js/68b-vorlagenpakete.js` | 89–104 | `VP.plan`: Feld `layoutVorlagen` (nur wenn das Paket die Felder hat, sonst bleibt der Plan wie bisher) |
| `src/js/68b-vorlagenpakete.js` | 110, 156–157, 161–184 | `VP.aufDoc` merkt Layouts vorher (Z. 110, `alleLayouts` Z. 172) und ruft nach den Lagen `LW.layoutVorlagenNachfuehren` (Z. 157); `layoutsAufDoc` übernimmt auch Lagen von Zusatz-Platzhaltern (Z. 184); Satz für die Rückfrage (`layoutVorlagenText`, Z. 162) |
| `src/js/68b-vorlagenpakete.js` | 230, 276–309 (`phVorlage` Z. 277) | Rückfrage-Satz; Probefolien der Vorschau nehmen die Vorlage des Layouts (`phVorlage`), Zusatz-Platzhalter zeigen «Zusatzzeile» |
| `material-bau/werkzeug/vorlagen_bauen.py` | 314–319, 1242–1243 | Felder nur im Original D3 gesetzt, mit Beleg im Kommentar; Kopfkommentar der Datendatei |
| `src/js/68c-vorlagenpakete-daten.js` | neu erzeugt mit `python3 -I material-bau/werkzeug/vorlagen_bauen.py` | 155 866 → 156 245 Bytes; vorher geprüft: der unveränderte Erzeuger gab die alte Datei bytegleich aus |
| `material-bau/werkzeug/vorlagen_pruefen.js` | 173–183 | prüft `vorlagen` (Vorlage vorhanden) und `platzhalter` (Id, nicht eingebaut, x/y/b/h) |
| `material-bau/werkzeug/export_test.js` | 150, 172–265 | neuer Teil «Vorlage je Layout» (eigene Umgebung mit Modell, Paketen und PowerPoint-Export samt PptxGenJS aus `neu/lib`) |

Nicht geändert, mit Grund:
- `src/js/42-export-pptx.js` und `src/js/40-export-pdf.js`: Beide lesen die Formatvorlage aus dem Absatz (`block.vorlage`): PowerPoint in `absatz()` (42-export-pptx.js:148–214, Grösse, fett, Farbe, Schrift, `versal` → `cap`, `laufweite` → `spc`), PDF zeichnet die mit `LW.editor.rendereSeite` gerenderte Folie mit dem CSS aus `LW.vorlagenCss` (40-export-pdf.js:506, 1042). Weil das Modell die neue Vorlage in die Absätze schreibt und der Kicker ein gewöhnlicher Textrahmen ist, geben beide sie ohne Codeänderung aus. Für PowerPoint gemessen (unten), für PDF ungeprüft.
- Word (`45-export-word.js`): liest ebenfalls `block.vorlage`; keine eigene Stelle für Folien-Platzhalter (grep `folientitel|rolle` in 45: nur `haupt`). Nicht geändert, nicht geprüft.

### Daten: nur das Original, Varianten nicht
Gesetzt in `ls101-praesentation`: `stil.folie.layouts.titel.vorlagen = { titel: 'titel' }`, `stil.folie.layouts.abschnitt.vorlagen = { titel: 'abschnitt-titel', kicker: 'abschnitt-kicker' }`, `stil.folie.layouts.abschnitt.platzhalter = { kicker: { x: 10.58, y: 46.57, b: 317.5, h: 9.17 } }`.
Varianten bekommen es nicht. Begründung nach dem bestehenden Muster: Im Erzeuger baut jede Folienvariante ihre Layouts selbst (`folien_paket(…, std_layouts(akz(…), lay(…)))`, vorlagen_bauen.py:783–822); sie erben vom Original nur die Lage der Platzhalter (`layouts=copy.deepcopy(D3['layouts'])`, Z. 810) und den Vorlagensatz `D3_V`, nicht `stil.folie.layouts` (keine Variante hat dort `titel`, alle haben eigene Abschnitts-Elemente und -Farben). Die Ableitung in der JS-Datei (`basis`/`setze`/`weg`) ist nur Kompression; `ls101-weiss` trägt jetzt zwei `weg`-Pfade für die neuen Felder, die anderen sind unverändert. Damit gilt auch die Vorgabe «alle anderen 54 Pakete wie bisher» (gemessen, unten). Wenn David die Felder auch in Varianten will: in `folien_paket` bzw. `lay()` ergänzen, neu erzeugen; die Vorlagen `abschnitt-titel` und `abschnitt-kicker` haben alle 16 Varianten schon mit eigenen Farben.

### Soll/Ist (Ist = Modell nach `VP.aufDoc` in Node gerechnet, CSS aus `LW.vorlagenCss`, PowerPoint-XML aus einer in Node erzeugten Datei)
| Merkmal | Soll | Quelle des Solls | Ist Modell | Ist PowerPoint-XML |
|---|---|---|---|---|
| Titelfolie: Vorlage des Titels | `titel` | Auftrag; runde3-daten.md:296 (Layout 1 `ctrTitle` → `titel`) | `titel` (neue und vorhandene Titelfolien) | – |
| Titelfolie Titel: Grösse, fett, Farbe, Zeile | 48 pt fett 5B3A29, 105 % | runde3-daten.md:296; selbst gelesen in der potx `slideLayout1.xml` ctrTitle `sz="4800" b="1"` tx2, `lnSpc 105000` | Century Gothic 48 pt fett #5B3A29, Zeile 1,05; CSS `font-size:48pt;font-weight:700;color:#5B3A29;line-height:1.05` | slide1.xml Titel-Platzhalter `type="title"`: `sz="4800" b="1"`, `srgbClr 5B3A29`, `latin typeface="Century Gothic"`, kein `cap` (vorher `sz="4000" cap="all"`) |
| Titelfolie Titel: Lage | 10,6/64,2, 317,5 × 46,6 mm | analyse/5-vorlagen.md:170 | 10,58/64,2, 317,5 × 46,6 (unverändert aus `layouts`) | `a:off 380880/2311200`, `a:ext 11430000 × 1677600` EMU |
| Abschnittsfolie: Vorlage des Titels | `abschnitt-titel` | Auftrag; runde3-daten.md:300 | `abschnitt-titel` | – |
| Abschnittstitel: Grösse, fett, Versal, Farbe | 60 pt fett, cap all, F4EEE7, 105 % | runde3-daten.md:300; potx `slideLayout5.xml` title `sz="6000" b="1" cap="all"` F4EEE7 | 60 pt fett versal #F4EEE7, 1,05; CSS `font-size:60pt;…;color:#F4EEE7;…;text-transform:uppercase` | slide3.xml `type="title"`: `sz="6000" b="1" cap="all"`, `srgbClr F4EEE7` (vorher `sz="4000"`, 5B3A29) |
| Abschnittstitel: Lage | 10,6/62,8, 255,1 × 70,6 mm | analyse/5-vorlagen.md:174 | 10,58/62,8, 255,1 × 70,6 | `a:off 380880/2260800`, `a:ext 9183600 × 2541600` |
| Kicker: da, über dem Titel | Platzhalter «Kicker» über dem Titel | analyse/5-vorlagen.md:174 | Rahmen Rolle `zusatz`, Platzhalter `kicker`, auf neuen und vorhandenen Abschnittsfolien | eigenes Textfeld («Textrahmen»), kein Platzhalter |
| Kicker: Lage | 10,6/46,6 mm | analyse/5-vorlagen.md:174 | 10,58/46,57 | `a:off 380880/1676520` (Original 381000/1676401 EMU: Rundung auf 0,01 mm, Abweichung ≤ 120 EMU = 0,003 mm) |
| Kicker: Grösse des Rahmens | **fehlt in analyse/5-vorlagen.md** (nur Lage) | selbst gelesen: potx `slideLayout5.xml`, `name="kicker"` `<p:ph type="body" idx="10"/>` `a:ext cx="11430000" cy="330200"` = 317,5 × 9,17 mm | 317,5 × 9,17 | `a:ext 11430000 × 330120` |
| Kicker: Schrift | 25 pt, nicht fett, cap all, `spc="280"`, C49A6C | runde3-daten.md:299; potx Layout 5 kicker `sz="2500" b="0" cap="all" spc="280"` C49A6C | Vorlage `abschnitt-kicker`: Century Gothic 25 pt #C49A6C versal, Laufweite 2,8 pt, Zeile 1,4; CSS `font-size:25pt;font-weight:400;color:#C49A6C;line-height:1.4;text-transform:uppercase;letter-spacing:2.8pt` | `sz="2500" cap="all" spc="280"`, `srgbClr C49A6C`, Century Gothic, kein `b="1"` |
| Kicker: Wortlaut | Original: kein eigener Text (Aufforderung «Mastertextformat bearbeiten», kein `hasCustomPrompt`); auf der einzigen Abschnittsfolie (Folie 24) ist der Kicker leer | potx `slideLayout5.xml`, `slide24.xml` | leerer Platzhalter mit Hinweis «Zusatzzeile eingeben»; in der Vorschau Probetext «Zusatzzeile» | leer, bis jemand schreibt |
| Hintergrund Abschnittsfolie | 241812 | analyse/5-vorlagen.md:174 | #241812 (unverändert) | unverändert |
| Folien «Titel und Inhalt» u. a. | Folientitel 40 pt | runde3-daten.md:292 | `folientitel` (unverändert) | unverändert |

### Gemessen (Node, ohne Browser)
- Vergleich alt (Sicherung des Codes vor dieser Arbeit) gegen neu, Skript `/private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/634c49d0-f7bd-4d97-9808-ee6f45ead3a2/scratchpad/vjl-test.js`: neue Präsentation mit allen sechs Layouts, jedes der 55 Pakete angewendet, verglichen werden ganzes Modell, CSS, `LW.layout` aller Layouts, `LW.rahmenVorlage` jedes Rahmens, neue Folien je Layout und `VP.plan`: **54 gleich, nur `ls101-praesentation` anders**. Ohne Paket: gleich. 39 Dokumente (ohne Paket und mit jedem Dokumentpaket): gleich. Layoutwechsel (alle 36 Paare) ohne Paket und mit jedem der 16 anderen Präsentationspakete: 612 von 612 gleich.
- Probedokumente der Vorschau (`probeDokument`, Skript `vjl-probe.js` im selben Scratchpad): 54 gleich, nur `ls101-praesentation` anders. Dort: Folie 1 Titel `titel`, Folie 4 `abschnitt-titel` «Abschnitt» und `abschnitt-kicker` «Zusatzzeile»; Folien 2 und 3 unverändert.
- PowerPoint-Datei in Node erzeugt (echter Export `LW.pptx.erzeuge` mit `neu/lib/pptxgen.bundle.js`, DOM-Attrappe nur für reinen Text; Skript `vjl-pptx.js`): XML-Werte siehe Tabelle. Alle XML-Dateien der Datei alt gegen neu für «ohne Paket», `basix-pro` und alle 16 anderen Präsentationspakete: gleich (nur Zeitstempel in `docProps/core.xml` ausgenommen); bei `ls101-praesentation` anders nur `slide1.xml` und `slide3.xml`.
- Weiter gemessen: von Hand gewählte Vorlage im Untertitel bleibt beim Anwenden; Layoutwechsel «Titel und Inhalt» → «Abschnittstitel» gibt `abschnitt-titel` + leeren Kicker, zurück gibt `folientitel` und der leere Kicker fällt weg; Kicker mit Text wird beim Wechsel ein freier Rahmen; Anwenden von «Vortrag Hell» danach setzt `folientitel` zurück, leere Kicker weg; erneutes Anwenden von LS 1.01 ergibt dieselben Folien wie beim ersten Mal; Folienformat 4:3: Kicker-Breite umgerechnet (238,12 mm); `VP.pruefe` meldet eine fehlende Vorlage.
- `node material-bau/werkzeug/export_test.js`: «Alles in Ordnung (72 Prüfungen bestanden)», darin «Nachtrag Vorlage je Layout: in Ordnung» (15 neue Prüfungen inklusive PowerPoint-XML). `node material-bau/werkzeug/vorlagen_pruefen.js`: «Alle Regeln erfüllt.» `sh pruefen.sh`: ohne Fehler, `neu/index.html` 10 017 186 Bytes. `node --check` für alle geänderten Module ohne Fehler.

### Prüfanweisung für die Leitung (alles gebaut, im Browser ungeprüft)
1. **Grosse Vorschau** — gebaut, ungeprüft. Band «Gestaltung» → «Vorlagen», Karte «Präsentation LS 1.01» anklicken. Soll rechts: Folie 1 «Titel der Präsentation» grösser als «FOLIENTITEL» auf Folie 2 und nicht in Versalien; Folie 4 dunkel, über «ABSCHNITT» (hell, gross) eine gesperrte Zeile «ZUSATZZEILE» in Tan. Konsole: `getComputedStyle(document.querySelector('.lw-vp-gross [data-vorlage="titel"]')).fontSize` = `64px`; `…[data-vorlage="abschnitt-titel"]` = `80px`; `…[data-vorlage="abschnitt-kicker"]`: `fontSize` `33.3333px`, `letterSpacing` `3.73333px`, `color` `rgb(196, 154, 108)`. Gegenprobe «LS Folien weiss»: Folie 1 Titel `data-vorlage="folientitel"`, Folie 4 ohne Zusatzzeile.
2. **Miniatur der Karte** — keine sichtbare Änderung erwartet: Die Karten zeigen Folie 2 «Titel und Inhalt» (68b `zeichneMini`, `folie: 1`), die sich nicht ändert. Siehe «offen».
3. **Anwenden** — gebaut, ungeprüft. Neue Präsentation (startet mit Titelfolie), Titel tippen, Folie mit Layout «Abschnittstitel» anlegen, dann «Vorlage anwenden» mit «Präsentation LS 1.01». Soll: Rückfrage enthält «Auf Folien mit dem Layout «Abschnittstitel» und «Titelfolie» bekommen Titel und Text die Formatvorlagen der Vorlage; dazu kommt eine leere Zusatzzeile über dem Titel.»; danach Titel der Titelfolie `data-vorlage="titel"`, 48 pt; Abschnittsfolie mit zwei Rahmen, oben leer mit Hinweis «Zusatzzeile eingeben» (bei x ≈ 10,6, y ≈ 46,6 mm), Titel `data-vorlage="abschnitt-titel"`. Strg+Z: ein Schritt zurück, Kicker weg, Titel wieder `folientitel`. Konsole ohne Fehler.
4. **Neue Folien und Schreiben** — gebaut, ungeprüft. Nach dem Anwenden neue Folie «Abschnittstitel»: Kicker da. In den Kicker «Teil 2» tippen, Enter: neuer Absatz bleibt `abschnitt-kicker`. Im Titel der Titelfolie Enter: neuer Absatz `titel`. Text mit mehreren Absätzen in einen leeren Platzhalter einfügen: Absätze in der Vorlage des Platzhalters.
5. **Layout wechseln** — gebaut, ungeprüft. Eine «Titel und Inhalt»-Folie auf «Abschnittstitel» umstellen: Titel wird 60 pt hell, Kicker kommt dazu, Inhalt bleibt als freier Rahmen. Zurück: Titel 40 pt, leerer Kicker weg.
6. **Anderes Paket danach** — gebaut, ungeprüft. «Vortrag Hell» anwenden: Titel der Titelfolie und der Abschnittsfolie wieder `folientitel`; leerer Kicker weg, Kicker mit Text bleibt als freier Rahmen.
7. **PowerPoint-Export** — gemessen in Node, in PowerPoint ungeprüft. Datei aus Schritt 3 (mit Titeltext und Kickertext) exportieren, entpacken. In `ppt/slides/slide1.xml` (Titelfolie), Form mit `<p:ph type="title" …>`: `<a:rPr … sz="4800" b="1" …>`, `<a:srgbClr val="5B3A29"/>`, `<a:latin typeface="Century Gothic" …/>`, kein `cap="all"`. In der Datei der Abschnittsfolie (`slideN.xml`, N = Folienposition): Titel-Platzhalter `sz="6000" b="1"`, `cap="all"`, `srgbClr val="F4EEE7"`; zweites Textfeld mit dem Kickertext: `sz="2500"`, `cap="all"`, `spc="280"`, `srgbClr val="C49A6C"`, ohne `b="1"`, `<a:off x="380880" y="1676520"/>`, `<a:ext cx="11430000" cy="330120"/>`. In PowerPoint ansehen: Kicker über dem Titel, Tan, gesperrt.
8. **PDF-Export** — gebaut (ohne Codeänderung), ungeprüft. Dieselbe Datei als PDF: Titel der Titelfolie gleich gross wie am Bildschirm (48 pt, nicht versal), Abschnittstitel 60 pt hell auf dunkel, Kicker 25 pt Tan gesperrt in Versalien über dem Titel.
9. **Rückfrage-Text bei anderen Paketen** — Gegenprobe: «Vortrag Hell» auf ein Dokument mit Inhalt anwenden: Rückfrage ohne den neuen Satz.

### Offen / nicht gebaut (mit Grund)
- **Abnahme im Browser**: nicht gemacht (Browser-Sperre der Leitung). Alles oben ist in Node gemessen oder gelesen.
- **Überschrift-Ebene geht verloren**: `folientitel` hat `ebene: 1`, die Vorlagen `titel` und `abschnitt-titel` im Paket haben `ebene: 0` (68c, Daten von «daten»). Folge [gelesen, 07-dossier.js:66–74]: Titel der Titelfolie und Abschnittstitel zählen nicht mehr als Überschrift, fehlen also in den PDF-Lesezeichen, in Verzeichnissen und in der Gliederung. Die Prüfung «Folie ohne Titel» (38-barrierefrei.js:118) geht nach der Rolle und ist nicht betroffen. Ich habe die Ebene nicht geändert, weil das ein Datenwert ist, den der Auftrag nicht nennt. Vorschlag: in vorlagen_bauen.py `D3_V['titel']` und `D3_V['abschnitt-titel']` `ebene=1` geben (die Varianten erben `D3_V`; das würde sie auch ändern) oder nur im Original. Entscheid bei David.
- **Kicker der Titelfolie und Untertitel**: Das Original-Layout 1 hat auch einen Kicker (10 pt versal, 10,6/52,9 317,5 × 9,2 mm, analyse/5-vorlagen.md:170; Vorlage `folien-kicker` liegt im Paket) und einen Untertitel in 14 pt (`folien-untertitel`, runde3-daten.md:298); der Platzhalter `inhalt` der Titelfolie nutzt weiter `folientext` (18 pt). Nicht gebaut, weil der Auftrag nur Titel 48 pt nennt. Mit dem neuen Feld wären es drei Einträge in vorlagen_bauen.py (`vorlagen.inhalt = 'folien-untertitel'`, `vorlagen.kicker = 'folien-kicker'`, `platzhalter.kicker`).
- **Textplatzhalter der Abschnittsfolie** (30 pt C7B8A8 unter der Trennlinie, 10,6/146,8 317,5 × 25,4 mm, analyse/5-vorlagen.md:174; Vorlage `abschnitt-text` liegt im Paket): nicht gebaut, nicht Teil des Auftrags; ginge gleich wie der Kicker.
- **Miniatur der Karten**: zeigt Folie «Titel und Inhalt» und damit keine der beiden geänderten Folien. Ob die Karte eine andere Folie zeigen soll, ist eine Entscheidung über alle 17 Präsentationskarten; nicht geändert.
- **Reihenfolge**: Der Kicker steht in der Rahmenliste hinter dem Titel (Lesereihenfolge und Ebene in PowerPoint: Titel, dann Kicker; im Original: Kicker, Titel, Text). Grund: 10-editor.js:496 und 30-tabellen.js:328 nehmen bei Überlauf den ersten Rahmen einer neuen Folie (`neu.rahmen[0]`) als Ziel; der soll der Titel bleiben.
- **Kicker in PowerPoint als Textfeld, nicht als Layout-Platzhalter**: wie heute der Inhalt (der Export legt nur den Titel als Platzhalter an, 42-export-pptx.js:1074). Nicht geändert.
- **Kicker höher als sein Rahmen**: 25 pt × 1,4 = 12,3 mm Zeile in 9,17 mm Rahmen; das ist auch im Original so (Zeilenabstand 140 % aus dem Master). Rahmen zeigen Überlauf (40-seite.css:13 `overflow:visible`); bis zum Titel bei 62,8 mm bleibt Platz. In PowerPoint ungeprüft.
- **Word-Export** von Präsentationen: nicht geändert, nicht geprüft (liest `block.vorlage` wie die anderen).
