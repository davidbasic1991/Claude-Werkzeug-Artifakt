# Inventar Lernpfad-Dossier LS 1.05

Quelle (nur gelesen): `/Users/davidbasic/Desktop/BFS/B Unterricht SJ 2026-27/vG MmB 1A/vG LS 1.05/lernpfad/lernpfad-ls105-dossier.html`
Stand: 28.11.2026. Kein Browser, kein Rendering. Zählungen mit `python3 -I` (Regex), Hilfsskripte im Scratchpad.

Kennzeichnung: **[gemessen]** = per Skript gezählt, **[gelesen]** = im Quelltext/CSS gelesen, **[vermutet]** = Schluss, nicht geprüft.

## 0. Eckdaten

- Datei 5 182 637 Byte; 1 `<style>` = 2 530 150 Byte (davon 2 389 432 Byte als 20 JPEG-data-URLs, übrig 140 798 Byte echtes CSS, ca. 1 930 Regeln) und 1 `<script>` = 2 210 Byte. [gemessen]
- 115 `section.page` (1 davon `.page.cover`). Alle Seiten haben eine `id` (83 verschiedene Ziele werden verlinkt, 1 696 interne Links `href="#id"`, keine hängenden). [gemessen]
- Tags gesamt (ohne SVG): span 2 879, div 2 457, a 1 696, b 1 545, td 579, textarea 255, tr 231, li 217, input 201, img 176, p 149, th 130, i 120, h3 96, label 59, table 40, h1 30, h2 7, h4 6, dl 6, q 6. [gemessen]
- Seitenzahl: Der Text `div.pnr2` in der Fussleiste ist fest eingetippt und entspricht auf allen Seiten 2 bis 115 genau der Position im Dokument; die Seite 1 (Cover) hat keine Nummer. [gemessen]
- 4,54 MB der 5,18 MB sind base64-Bilddaten. [gemessen]

## 1. Seitenarten

**Seitengrösse:** `.page{width:210mm; height:297mm (min-height:297mm); position:relative; overflow:hidden; background:#fff}`, `@page{size:A4;margin:0}`, im Druck `page-break-after:always`. A4 hoch, 210 x 297 mm. [gelesen]
**Ränder** (Endwert der Kaskade): `padding-left/right: 12mm` (ursprünglich 16mm, später überschrieben), `padding-top: 16mm`, `padding-bottom: 25mm` (Platz für die absolut positionierte Fussleiste). Das Kopfband `.band` zieht mit `margin:-16mm -12mm` bis an den Seitenrand. Auf dem Bildschirm sitzen die Seiten mit 28 px Abstand und Schatten auf beigem Grund; bei Fensterbreite unter 830 px skaliert `body{zoom}`. [gelesen]
**Seitenkennung:** Es gibt kein `data-typ`. Die Art ergibt sich nur aus Klassen der Kinder: `div.band` mit Zusatzklasse (a, ei, es, lc, lo, wi, na), `div.opener`, `div.ww-top`, und aus dem aktiven Reiter `div.thumbs a.on` (k0 bis k7). Der Fortschritt steht als Inline-Variable `style="--prog:xx%"` auf den Seiten der Teile 1 bis 5 (Seiten 10 bis 107). [gelesen/gemessen]

Alle Seiten ausser dem Cover tragen ein Daumenregister `div.thumbs` (8 Reiter) und eine Fussleiste `div.faden2.slim` (114 von 114). [gemessen]

| # | Seitenart | Erkennung | Anzahl | Seiten (Beispiele) |
|---|---|---|---|---|
| 1 | Cover | `section.page.cover`, `img` + `div.box` | 1 | 1 |
| 2 | Landkarte | id `karte`, `karte2`; `div.legend`, `div.map > div.part` | 2 | 2, 3 |
| 3 | Inhaltsverzeichnis | id `toc`, `tocb`; `div.toc` mit `tr.l1/.l2` | 2 | 4, 5 |
| 4 | Einführung (Start-Zone) | id `k1`, `k1b`, `k1c`, `k1d`; `div.introflow`, `div.lzlist`, `table.up`, `img.slp` | 4 | 6 bis 9 |
| 5 | Teil-Opener | `div.opener` (Bild + `div.op-txt`), `div.rb` (Roter-Faden-Kasten) | 5 | 10, 29, 51, 72, 91 |
| 6 | Wegweiser | `div.ww-top`, `div.agenda.big`, `div.wwimg.solo > div.bimg.bgN` | 20 | 11, 13, 18, 23, 30 ... 102 |
| 7 | Einstieg | `div.band.a.ei` | 5 | 12, 31, 53, 74, 93 |
| 8 | Auftrag (inkl. Folgeseiten «...b») | `div.band.a` (ohne ei/es) | 23 | 17, 21, 22, 24, 25, 37 ... 104 |
| 9 | Ergebnissicherung | `div.band.a.es` | 9 | 26, 27, 49, 69, 70, 88, 89, 105, 106 |
| 10 | Lerncheck | `div.band.lo.lc` | 5 | 28, 50, 71, 90, 107 |
| 11 | Wissen (Theorie) | `div.band.wi`, Fuss mit `div.thsrc` + `div.thfoot` | 31 | 14 bis 16, 19, 20, 33 ... 100 |
| 12 | Vertiefung | `div.band.wi`, id `v1`, `v2`, `v2b` (Reiter k6) | 3 | 108 bis 110 |
| 13 | Nachschlagen-Start | id `nach`; `div.nachhead`, `div.nachgrid` | 1 | 111 |
| 14 | Glossar / Literatur | `div.band.wi.na`; `table.gl` bzw. `div.lit` | 4 | 112 bis 115 |

Summe 115. [gemessen] Die Zuordnung zu Wegweiser/Opener/Wissen/Auftrag ist meine Ableitung aus den Klassen (das Dossier trägt keine Typkennung). Die Folgeseiten der Aufträge und Ergebnissicherungen (z. B. `t1a2b`, `t3sb`) haben ein eigenes `div.band` mit Tag «AUFTRAG A2» bzw. «ERGEBNISSICHERUNG», aber kein `div.lzbar`. [gelesen]

Reiter-Zuordnung (aktiver Reiter): Start (k0) 8 Seiten (2 bis 9), Teil 1 = 19 (10 bis 28), Teil 2 = 22 (29 bis 50), Teil 3 = 21 (51 bis 71), Teil 4 = 19 (72 bis 90), Teil 5 = 17 (91 bis 107), Vertiefung 3, Nachschlagen 5 (111 bis 115), Cover 0. [gemessen]

## 2. Bausteine je Seitenart

### Auf (fast) jeder Seite
- `div.kopf` (nur auf Seiten ohne Band: Landkarte, TOC, Einführung, Opener, Wegweiser, Nachschlagen-Start): 9 pt, zwei Zeilen «BKU1 | LS 1.05: …» / «HK c2: …». [gelesen]
- `div.thumbs` > 8 x `a.k0..k7` (Start, Teil 1 bis 5, Vertiefung, Nachschlagen); `position:absolute; right:0; top:22mm`, vertikal gestellte Reiter (`writing-mode:vertical-rl` + `rotate(180deg)`), aktiver Reiter `a.on` 8,5 mm breit, Farbe je Reiter (k1/k3/k5 `#391809`, k2/k4/k6 `#5a3d29`, k7 `#8b4303`, k0 `--lo`). Inhalt Text + `href="#id"` des Teil-Openers. [gelesen]
- `div.faden2.slim` (Fussleiste): `position:absolute; left:0; right:0; bottom:0`, Verlauf `#fbf5e9` nach `#e8ded6`, Padding 1mm 12mm. Aufbau `div.row` (Grid 30mm / 1fr / 8mm) mit `div.tabs > div.tab(.on)` (Text «Teil n von 5» oder «LS 1.05 / 5 Teile»), `div.track2` und `div.pnr2` (Seitenzahl, 12,5 pt). Kein `div.cap2`. Zwei Formen von `track2`:
  - Stationen: 6 x `a.sn(.done|.now|.next)` mit `span.d` (Punkt, bei done «✓»), `span.nm` (Name), `span.pg` («S. <b>21</b>», «Sie sind hier», «als Nächstes», «Überblick», «Wissen dazu»). 114 mal `a.sn`; done 191, now 93 gesamt. [gemessen]
  - Zone (Start/Vertiefung/Nachschlagen): `div.track2.zone` mit `svg.ic`, `b`, `span`. [gelesen]
  - Verbindungslinie zwischen Punkten per `.sn:not(:first-child):before` (3 mm bzw. 2 px, `#e8ded6`).

### Cover (1)
`img` (Vollformat, `object-fit:cover`, 2110 x 1460 px JPEG, rund 800 KB) + `div.box` (abs. `left/right/bottom:12mm`, weiss `rgba` 95 %, Radius 10 px, gestrichelter Innenrand per `outline-offset:-5px`): `div.over`, `h1`, `div.sub`, `div.dates > span` (5 Pillen «TEIL 1..5», abwechselnd `#391809`/`#5a3d29`). Kein Reiter, keine Fussleiste. [gelesen]

### Landkarte (2) und Inhaltsverzeichnis (2)
- `div.legend` Grid 4 Spalten, Kacheln `.w/.wi/.a/.lo` mit 4 px Oberkante und `span.ico` (Kreis 17 px mit SVG). [gelesen]
- `div.map > div.part(.t2)` Radius 9 px, `div.part-head` (h3 + Pille `span.date`), `div.lz` (Lernziel-Zeile mit Pille `span.k` «K3»), `div.stations` Grid 6 Spalten mit durchgehender Linie (`:before`, abs., 2 px), je Station `div.st(.a|.s)`: `div.n` (Kreis 27 px), `div.tt`, `div.mm`, `div.pg` mit `a.pl` (Seitenzahl als Link). 30 Stationen auf 2 Seiten. [gemessen]
- `div.toc` Tabelle: `tr.l1`/`tr.l2` (7 / 49), `em.kp` (51 Kürzel) mit Kategorien `.ke .kw .ka .ks .kl` (Farbvariable `--kc`). [gelesen]

### Einführung k1 bis k1d (4)
`div.intro`, `div.introflow` (Schrittkette mit `.tn`), `div.three.ic3` (3 Kacheln mit Icon), `div.lzlist` (Lernziele mit `lzbar`), `table.up` (Tabelle, letzte Spalte in Akzentfarbe), `img.slp` (Bild des Schullehrplans, 1200 x 675 JPEG, k1d). [gelesen]

### Teil-Opener (5)
`div.opener` (Radius 10 px, Schatten `0 4px 18px rgba(44,38,30,.15)`, `img` 78 mm hoch, `object-fit:cover`) mit `div.op-txt` (Text auf Bild, Verlauf `transparent` nach `rgba(255,252,248,.96) 38%`), `h3`, 1 bis 2 x `div.lzbar`, `div.rb` (Kasten mit `div.rbh`, `div.mini`, `.rbk`, `.hte` = Roter Faden). [gelesen]

### Wegweiser (20)
`div.ww-top` (Flex, untere Linie 2 px `#b99268`, `div.over` mit Icon + «WEGWEISER TEIL n», `h1` mit `<b>`), `div.agenda.big` mit 4 x `div.ag(.now|.next|.done)` (`div.num` 24 mm breit, `div.txt > b + span`, `div.state` «Jetzt»/«als Nächstes»), `div.wwimg.solo` 62 mm hoch (Radius 12 px, Schatten) mit `div.bimg.bgN` (Hintergrundbild, `background-size:cover`). 20 Bilder bg0 bis bg19, je 1 pro Seite, 23 bis 273 KB. [gemessen]

### Einstieg (5), Auftrag (23), Ergebnissicherung (9)
- `div.band.a(.ei|.es)`: Flex-Kopfband (Farbe `#391809`, Einstieg `#b99268`, Ergebnissicherung `#ECA204`), `span.bico` (Kreis mit `svg.ic`), `span.tag` (Pille «AUFTRAG A1»), `span.ti` (Titel), teils `span.ref`; `:after` = Fortschrittsbalken (`linear-gradient` mit `var(--prog)`, 4 px, abs.). [gelesen]
- `div.lzbar`: Lernzielbalken `#70330D` (!important), Pille `span.k` «K3» (`#FDD194`), `span.lzt` Text mit `<b>` Operatoren. 54 Stück (Klasse lzbar, alle Seitenarten). [gemessen]
- `div.aintro` (Auftragseinleitung, 4 px Linkskante), `div.meta.m1` (Flex-Zeile: `div.mtz` Zeit, `div.mts` Sozialform mit 1 bis 3 `img.sym`, `div.mtm` Material), `h3 «Schritte»`, `ol.steps` (Zähler per `counter(s)` im `li:before`, Kreis 6 mm, `#8b4303`), `div.notes.nt` (Notizfeld mit Titel + 1 textarea, Höhe `--nh`), `table.fill.gN` (Ausfülltabelle, Zellen `td.tfc > textarea.tf`, Zeilenhöhe `--rh`), `table.tick` (Ankreuztabelle mit `td.cbc > input.cb`), `div.sit`, `div.bsp3`, `div.chips`, `div.fall` (Fallkarte), `div.kfrage` (nummerierte Frage + textarea), `div.pruef`, `div.postkarte` (`pk-l` + `pk-r` mit `span.marke`), `div.goto` («→ Weiter auf der nächsten Seite (Seite <a.pl>)»). [gelesen]
- `div.end` (Grid 2 Spalten): `div.fw` «Fertig, wenn» (2 bis 3 `label.cbl > input.cb + span`, `div.offen` mit textarea «Noch offen»), `div.sf` «Schneller fertig?» (`p.sft` + textarea), `div.help` «Hilfe» (`span.hs`, volle Breite). Titelzeilen mit `img.sym.sm`. [gelesen]

### Lerncheck (5)
`div.band.lo.lc` (`#ECA204`), `ol.lcs` (Lernziele), `div.scale` (Skala), `table.tick.lc` (Ankreuzmatrix, 56 Radio/Checkboxen), `div.refl` (3 Felder «Mein Beleg / Mein nächster Schritt / Offene Fragen», je 46 mm hoch, 15 textareas). [gemessen/gelesen]

### Wissen (31) und Vertiefung (3)
`div.band.wi` (`#8B4303`), Seite insgesamt leicht getönt: `.page:has(> .band.wi){background:#fbf5e9}`. Bausteine (Anzahl Vorkommen auf Wissensseiten, gemessen): `div.kq` (Kernfrage, 13), `div.keyline` (Kernsatz, 15), `div.lzbar` (11), `.grid3/4`, `.two-c` (zweispaltig), `.chips`, `.minis.c2/c3`, `.cmp2`, `.flow4`, `.flowh`, `.wa-*` (Wissens-Grafiken aus Text/CSS), `.wc-t` (Tabellen), `.wc-three`, `.wc-tl`, `.tl.tl3` (Zeitleiste), `.six2` (6 Kästchen mit ➜), `.ba` (Vorher/Nachher), `p.cap` (Bildlegende), 8 Inline-`svg.wc-svg` (Diagramme), 5 `svg.dots` (Personenpunkte). Fuss: `div.thsrc` («Quellen: Careum HKB C, S. 49 bis 53», 35) + `div.thfoot` (26) mit `a.next-a` («→ Weiter mit Wissen W6, Seite 2, S. 15»). [gelesen/gemessen]

### Nachschlagen (5)
`div.nachhead` + `div.nachgrid` (Kacheln, Links), `table.gl` (Glossar, 3 Seiten, `dl/dt/dd` 18), `div.lit` mit `div.wc-lit-sec` (7 Abschnitte, `.tit .kz .bk`). Band `.wi.na` = `#2c261e`. [gelesen]

## 3. CSS-Gestaltungsmittel

**Aufbau:** Das CSS ist eine über Wochen geschichtete Kaskade («Runde 7», «Überarbeitung 20.11.2026»): viele Selektoren stehen mehrfach mit anderen Werten, 291 x `!important`, 168 x `:has()`, 7 Selektoren `[style*="--prog"]`, 536 `var()`, 1 `calc()`. Der wirksame Wert einer Eigenschaft ist nur per Browser-Berechnung (Computed Style) sicher zu ermitteln. [gemessen]

**Schriften:** Keine `@font-face` (0). Überall `font-family:"Century Gothic",Questrial,sans-serif` (212 Deklarationen); die Schrift wird nicht eingebettet und muss auf dem Rechner installiert sein (Ordner `/Users/davidbasic/Desktop/Century Gothic` ist als Arbeitsordner angegeben). Gewichte: 800 (98 x), 700 (56 x), 400 (14 x); Century Gothic hat kein 800, es greift Bold [vermutet]. Zeilenhöhen 1,15 bis 1,42 (body 1,42), Laufweite `.03em` bis `.12em`, `text-transform:uppercase` 19 x. [gemessen]
Schriftgrössen (Häufigkeit): 11pt 258, 9pt 89, 10pt 30, 15pt 21, 12.5pt 19 (+1 !important), 24pt 9, 18pt 5, 7.5pt 2, 8pt 2, 8.5pt 1, 26pt 1, 30pt 1, 9px 2, 7px 1, 13px 1. Basis: body 11pt, h1 24pt/400 (`<b>` 800), h2 15pt, h3 12.5pt (Endwert), Band-Titel 15pt, Meta 10pt, Fusszeile 8pt. [gemessen]

**Farben** (alle Hex im CSS ohne Kommentare; Zählung der Vorkommen, [gemessen]):
`#fff` 200, `#e8ded6` 147 (Beige), `#fbf5e9` 55, `#5a3d29` 49 (Mittelbraun), `#b99268` 32 (Hellbraun), `#9a8670` 31, `#391809` 20 (Dunkelbraun), `#8b4303` 14, `#2c261e` 14 (Text), `#ffffff` 9, `#e3efdc` 3, `#f4d3cf` 3, `#70330d` 2, `#fdd194` 2, `#eca204` 2, sowie je 1 x: `#5e9c4b #e3c241 #e08a2e #c5402f #3d6a2e #9a3329 #eaf3e5 #5f9b4b #fbf5dc #e2c043 #fbeadb #e08a3a #f8e0dd #c7473b #2f5424 #8a2e25`. Das sind 31 verschiedene Werte. Die letzten 16 (Grün/Rot/Gelb/Orange) sind vermutlich Ampel-/Skalenfarben in Wissensgrafiken [vermutet]. Variablen in `:root`: `--d #391809`, `--m #5a3d29`, `--l #b99268`, `--b #e8ded6`, `--b2 #fbf5e9`, `--o #5a3d29` (später), `--g #8b4303`, `--t #2c261e`, `--o2 #8B4303`, `--lo #9a8670`, `--kc` (Kategorie), `--prog`, `--rh`, `--nh`. `rgba(...)` in 20 Varianten (Schatten, Weiss-Transparenzen, Braun-Töne; häufigste `rgba(44,38,30,.15)` 4 x).
Hinweis: `--o` ist an zwei Stellen mit unterschiedlichem Wert definiert (`#5a3d29`; Kommentar nennt es «Schirm-Orange», Wert ist braun). Der Endwert hängt von der Reihenfolge ab. [gelesen]

**Verläufe:** 14 verschiedene `linear-gradient` (Titelbalken `100deg #391809 → #391809`, Fussleiste `#fbf5e9 → #e8ded6`, Fortschrittsbalken mit `var(--prog)`, Opener-Textschleier `transparent → rgba(255,252,248,.96)`, Wiederholungsverläufe als Linienpapier `repeating-linear-gradient(#fff,#fff 7.5mm,#e8ded6 7.5mm,#e8ded6 7.8mm)` und 6.8/7mm für Schreibzeilen in Karten, 135°-Streifen weiss auf weiss). Kein Radial-/Konus-Verlauf. [gemessen]

**Hintergrundbilder:** `background-image` 20 x, nur `.bg0` bis `.bg19` (JPEG, base64, 17 bis 273 KB, je 600x600 / 1200x675 / 1600x900 px), eingesetzt als `div.bimg` in den Wegweisern; `background-size:cover; background-position:center`. [gemessen]

**Eckenradien:** 8px 43 x, 50% 37 x, 9px 26, 10px 20, 20px 20, 6px 20, 7px 13, 5px 6, 11px 4, 12px 2, 4px 3, 3px 3, 2px 3, 2mm 1; einseitige Radien (`0 9px 9px 0`, `8px 8px 0 0` u. a.) 14 x. [gemessen]
**Schatten:** `box-shadow` mit 15 verschiedenen Werten (z. B. `0 4px 18px rgba(44,38,30,.15)`, `0 2px 14px rgba(44,38,30,.18)` Seite, `0 0 0 3px rgba(90,61,41,.22)` Ring um aktiven Punkt, `inset 0 0 0 1.5px …`); kein `text-shadow`, kein `filter`. [gemessen]
**Rahmen/Linien:** durchgezogen 1 bis 2 px (meist `#e8ded6`, `#b99268`), gestrichelt (`dashed`) 19 x, gepunktet 8 x, `outline` 5 x (Cover-Box). Kanten mit 3 bis 5 px Akzentfarbe links (Lernziel, Einleitung, Merken). [gemessen]
**Layout:** `display:flex` 131, `inline-flex` 18, `display:grid` 85 (`grid-template-columns` 112 Deklarationen: `1fr 1fr` 25 x, `repeat(3,1fr)` 17, `repeat(4,1fr)` 10, `repeat(5,1fr)` 6, `repeat(6,1fr)` 4, feste Spalten wie `22mm 1fr 1fr`, `72mm 1fr`), Tabellen als echte `<table>` (40; feste Spaltenbreiten in mm). Keine CSS-Spalten (`column-count` 0), `float` 4, `overflow:hidden` 18, `object-fit` 4, `position:absolute` 26 / `relative` 31, `z-index` 7, `opacity` 22. [gemessen]
**Transformationen:** `rotate(180deg)` 2 (Daumenreiter, in Kombination mit `writing-mode:vertical-rl`, 3 Selektoren), `rotate(45deg)` 1 (Häkchen), `translate(-50%,-50%)`, `translateX/Y(-50%)` (Zentrierung). Keine freie Drehung von Objekten. [gemessen]
**Zähler:** `counter-reset:s` / `counter-increment:s` für `ol.steps` (4 Zähler-Deklarationen). [gemessen]
**Pseudo-Elemente mit `content`** (Wofür, [gelesen]):
- `.steps li:before` `counter(s)` = Nummernkreis der Schritte
- `.stations:before`, `.sn:not(:first-child):before`, `.tl:before`, `.tl>div:before` = Linien/Punkte der Stationenleisten und Zeitleiste
- `.band:after` = Fortschrittsbalken unter dem Kopfband (mehrfach überschrieben, zuletzt `bottom:5px;height:4px;left/right:12mm`)
- `h3:before` = kleiner Akzentbalken vor Zwischenüberschriften (3 px breit)
- `input.cb:checked:after` = Häkchen bzw. Punkt (Radio)
- `.six2>div:after`, `.wa-steps6>div:after`, `.wa-3>div:after` = Zeichen «➜» zwischen Kästchen (Zeichen im CSS, nicht im HTML)
- `.krm b:after` = «: » hinter Zeilentiteln
- `.wa-leg span:before`, `.wa-g span:before` = Legendenpunkte (farbiger Kreis)
- `.dm:before`, `.vs q:before/after` = Flächen/Anführungszeichen
Insgesamt 33 Regeln mit `::before/::after`; Text aus CSS gibt es nur bei «➜», «: » und dem Schrittzähler. [gemessen]
**Medien:** `@media print` 4 x (Hintergrund weiss, Hinweis aus, Schatten aus, `height:297mm`), `@media screen and (max-width:830px)` 1 x. Keine `@keyframes`. [gemessen]

**SVG inline:** 271 `<svg>`, zusammen 77 242 Zeichen. 257 sind Icons `svg.ic` (`viewBox 0 0 24 24`, `fill="none" stroke="currentColor" stroke-width="1.9"` rund; Farbe wird über CSS `color` gesteuert, also **currentColor: ja**); Grösse per CSS (15 bis 22 px). 8 Grafiken `svg.wc-svg` (viewBox z. B. 680x236, 680x84, 680x150; 70 `<text>`-Elemente, 2 `marker`, 1 `linearGradient`, harte Hexfarben `#fff #391809 #5a3d29 #8b4303 #b99268 #e8ded6 #6e7347`), 5 `svg.dots` (98x14, 8 Personenpunkte, `aria-label="n von 8 Personen"`), 1 ohne Klasse. SVG-Elemente gesamt: path 447, circle 135, text 70, rect 48, g 12. Die Grafiken tragen `role="img"` und `aria-label`. [gemessen]

**Bilder:** 176 `<img>`, alle als data-URL, 0 externe. Davon 169 `img.sym`/`img.sym.sm` mit `data:image/svg+xml;base64` (nur 9 verschiedene, je 24x24-viewBox-Piktogramme, Hintergrund `#EADFD2` mit Strich `#5B3A29`, Grösse in CSS 5,5 bis 8 mm, `alt=""`) und 7 `image/jpeg` (Cover 2110x1460, 5 Opener 1200x675 bzw. 1600x900, `img.slp`). Dazu 20 JPEG-Hintergründe im CSS. Total 27 JPEG (Summe rund 2,65 MB reine Bytes, 1 x 800 KB), 16 verschiedene `src`-Werte bei 176 Bildern (Symbole wiederholt, d. h. `src` mehrfach identisch). [gemessen]

## 4. Formularfelder

| Typ | Anzahl | Klasse | Attribute |
|---|---|---|---|
| `textarea` | 255 | `tf` (230) bzw. `tf ` (25) | `data-k="0.."`, `aria-label`; kein `name`, kein `id`, kein `placeholder` |
| `input type="checkbox"` | 64 | `cb` | `aria-label`, in `label.cbl` |
| `input type="radio"` | 137 | `cb` | `name` (41 verschiedene Gruppen, z. B. `t1e-1`), `aria-label` |
Summe 456. [gemessen]

- `data-k` zählt je Seite wieder bei 0 (Seite-lokal, 255 Stück, jedes `textarea` hat eins). Die Checkbox/Radios haben kein `data-k`.
- **Textfelder** liegen in `td.tfc` (Tabellenzellen), `div.notes.nt`, `div.kfrage`, `div.refl > div`, `div.offen`, `div.sf`, `div.pk-l`. Stil: `textarea.tf{width:100%; height:100%; border:0; background:transparent; resize:none; font:11pt; padding:2mm 3mm; overflow:hidden}`; im Fussbereich `.end textarea.tf` mit weissem Hintergrund, 1 px Rand, Höhe 8 bis 9 mm. Zeilenhöhe der Tabellen über `--rh` (inline, 5,6 bis 15 mm), Notizfeldhöhe `--nh`. [gelesen]
- **Checkboxen** gezeichnet per `appearance:none`: 6 mm Quadrat, Radius 4 px, Rand 1,6 px `#5a3d29`, aktiv Füllung `--o` + weisses Häkchen (`:after` mit `rotate(45deg)`); Radios Kreis mit Innenpunkt `--o2`. [gelesen]

**Skript (das einzige, 2 210 Zeichen, gelesen):**
1. `localStorage`-Speicherung mit Präfix `ls105:`: Textfelder unter `ls105:<seiten-id>:<Index>` (Index = Reihenfolge der `textarea.tf` auf der Seite, nicht `data-k`), Checkboxen unter `ls105:<id>:cb<Index>` (`'1'`/`'0'`), bei Radios werden alle Radios derselben Gruppe auf der Seite neu gespeichert. Ohne localStorage (Privatmodus) geht alles, nur nicht dauerhaft.
2. `fit(t)`: Textfeld-Schrift schrumpft in 0,5-pt-Schritten von der Basisgrösse (`data-base` = berechnete Grösse x 0,75 in pt) bis minimal 9 pt, solange `scrollHeight > clientHeight`; setzt die Klasse `shrunk` (im CSS keine Regel dazu, 0 Treffer). Läuft beim Laden, bei Eingabe und bei Fenstergrösse.
3. Prüfhilfe (`load`): berechnet je Seite, ob Inhalt in die Fussleiste ragt (`getBoundingClientRect`), und setzt Attribute `data-fill="Inhaltshöhe/Platz"`, `data-overflow` und `body[data-checked]`. Reines Prüfwerkzeug, kein sichtbarer Effekt.
4. **Nicht vorhanden:** Navigation/Scroll-Skript (Navigation läuft über `href="#id"`), Fortschrittsberechnung (`--prog` ist fest eingetragen), Seitenzahl-Berechnung, Export, Druck-Skript. Es entstehen **keine** DOM-Elemente per Skript. [gelesen]

## 5. Besonderheiten und Risiken für einen Nachbau als freie Objekte

1. **Kein Fliesstext über Seiten.** Jede Seite ist von Hand gefüllt; Folgen sind eigene Seiten (z. B. `t1a2` / `t1a2b`, Tabellen zweigeteilt, Anschluss per `div.goto`-Zeile «Seite 22»). Positive Seite: Texte müssen nicht verkettet werden. Negativ: der vorhandene Platz ist durch den Browser bestimmt (siehe 2.), im Nachbau können Texte anders umbrechen und aus dem Rahmen laufen. Die Prüfhilfe `data-overflow` zeigt, dass der Autor das schon als Problem kannte. [gelesen/vermutet]
2. **Layout entsteht erst im Browser.** Positionen in mm sind nirgends im HTML festgelegt; Flex/Grid/Tabellen/`margin:-12mm` bestimmen die Lage. Eine Zerlegung in Objekte mit mm-Lage braucht gerenderte Geometrie (`getBoundingClientRect` je Element) oder eine eigene Layout-Nachrechnung. Ohne Browser nicht ableitbar [vermutet]. Stationen, Tabellenspalten, `inline`-Fettungen in laufendem Text (`<b>` 1 545, `<i>` 120) müssen als Text-Läufe (Runs) im Textrahmen bleiben.
3. **Text aus CSS:** Schrittnummern (`counter`), «➜», «: » nach `.krm b`, Häkchen/Radiopunkt, Akzentbalken vor `h3`, Verbindungslinien der Stationen und der Fortschrittsbalken (`--prog` im Band) sind keine Objekte im HTML. Sie müssen beim Zerlegen als Textrahmen/Formen neu erzeugt werden. [gelesen]
4. **Wiederkehrender Rahmen:** Daumenregister (8 Reiter x 114 Seiten) und Fussleiste (6 Stationen mit Zustand done/now/next, Seitenzahl, Teilname) sind auf jeder Seite wiederholt, aber je Seite anders (aktiver Reiter, Zustand, «Sie sind hier», `pnr2`). Als freie Objekte also 114 x (8 + ca. 6 + Zusätze) Objekte oder besser ein Rahmen-Baustein. Die Seitennummer ist fest eingetippt (siehe 0.) und müsste beim Einfügen/Verschieben von Seiten neu gezählt werden, ebenso alle Verweiszahlen (112 `a.pl`, 26 «→ Weiter mit …, S. 15»-Texte mit Zahl im Text). [gemessen/gelesen]
5. **Verweise:** 1 696 `<a href="#id">` (83 Ziele). Daumenregister 912 (114 x 8), Stationen 588, `a.pl` 112, Rest `next-a`/`goto`. Im PDF braucht es Link-Annotationen; ob freie Objekte Links tragen, ist offen. [gemessen]
6. **Daumenregister-Logik:** Aktiver Reiter nur über Klasse `on` auf der Einzelseite; keine Skriptlogik. Reiter sind gedreht (`writing-mode` + `rotate(180deg)`) und am rechten Seitenrand abgeschnitten (`right:0`, aktiv 8,5 mm breit statt 5 mm): als freie Objekte rotierter Text mit Eckenradius nur rechts. [gelesen]
7. **Formularfelder:** 456 Felder, sind als Objekt «Formularfeld» nötig; im PDF wären es AcroForm-Felder (Checkbox, Radio mit 41 Gruppen, mehrzeiliges Textfeld). Schrumpfschrift ab 9 pt im Browser, im PDF zeigt `font size 0` (Auto) oder fest. Gespeicherter Zustand (`localStorage`) hängt am Browser/Dateipfad. [gelesen/vermutet]
8. **Schrift:** Century Gothic nicht eingebettet, und Gewicht 800 existiert nicht. Ein PDF-Export ohne installierte Schrift fällt auf Questrial/sans-serif zurück. [gelesen]
9. **CSS-Kaskade mit `!important` und `:has()`** (z. B. Wissensseiten tönen die Seite und färben `lzbar` um): eine Nachbildung der Gestaltung als Objekte muss die Endwerte aus dem Browser lesen, nicht aus einzelnen Regeln. [gelesen]
10. **Bilder:** 7 JPEG-`img` und 20 Hintergrundbilder (2,65 MB Bildbytes, zusammen ca. 3,5 MB base64 in der Datei); als Bildrahmen mit Zuschnitt (`object-fit:cover`, abgerundete Ecken per `overflow:hidden`, Schatten). Beim Opener liegt Text über dem Bild (`div.op-txt` abs. mit Verlauf): Bild und Text getrennte Objekte, Reihenfolge (z-Index) wichtig. 169 Symbole sind kleine SVG-data-URLs (9 verschiedene). [gelesen]
11. **Inline-SVG:** 257 Icons über `currentColor` umfärbbar (eine Farbvariable), 14 Wissensgrafiken mit Text, Pfeilmarkern und festen Farben: Gruppenobjekte mit Text (70 `<text>`). Als freie Formen müssten Pfade, Kreise, Rechtecke und Texte einzeln editierbar werden. [gemessen]
12. **Gedoppelte Hintergründe:** gestapelte Flächen (Band mit Überhang `margin:-16mm -12mm`, Fortschrittsbalken im Band über `:after`, Box mit gestricheltem Innenrand per `outline-offset`). Nicht rechteckig-einfach zerlegbar [vermutet].
13. **Wegweiser-Bilder per CSS-Klasse:** das Bild steckt als `url(data:…)` in `.bgN`, nicht als `<img>`; ein Import, der nur `<img>` sucht, sieht sie nicht (20 von 27 JPEG). [gemessen]
14. **Druck:** Seiten sind im Druck fix 297 mm hoch (`overflow:hidden`): was über den Rand läuft, wird abgeschnitten, ohne Warnung. [gelesen]

## 6. Warum die bestehende Übernahme «bearbeitbar» an Seite 2 scheitert

**Meldung:** «Seite 2 («karte»): Fussleiste fehlt (div.faden2) …». Quelle: `src/js/48-lp-import.js`, Funktion `seitenPruefen`, Zeilen 1550 bis 1556 [gelesen]:

```
var th   = s.elems().some(function (c) { return eq(c.cls, ['thumbs']); }),
    fuss = s.elems().some(function (c) { return eq(c.cls, ['faden2']); });
if (th !== fuss) { ... throw V('Seite ' + (i+1) + ' («' + reihenfolge[i] + '»): ' + fehlt + ' fehlt (' + kl[0] + '), ' + kl[1] + ' ist da. ...');
```

- `cls` liefert die Klassenliste als Array (Zeile 60: `class` an Leerzeichen zerlegt); `eq(a, b)` vergleicht Arrays **vollständig** (gleiche Länge, gleiche Elemente), nicht «enthält». [gelesen]
- Im Dossier hat jede Fussleiste zwei Klassen: `class="faden2 slim"` (114 von 114; `faden2` allein: 0). Der Vergleich `['faden2','slim']` gegen `['faden2']` ist falsch, also `fuss = false`. Das Daumenregister heisst exakt `class="thumbs"` (114 von 114), `th = true`. Damit ist `th !== fuss` und die Meldung «Fussleiste fehlt» erscheint für die erste Seite mit Rahmen, das ist Seite 2 (Seite 1 ist das Cover ohne beides). Die Meldung ist irreführend: die Fussleiste ist da, nur mit Zusatzklasse `slim`. [gemessen/gelesen]
- Dieselbe Ausschlussprüfung `ersterMit(nd, kl)` (Zeile 753) steht bei `liesRahmen`, `liesFrei`, `liesRahmenOderFrei`, `uebernimm`; sie würden `faden2 slim` ebenfalls nicht finden. Das Wort «slim» kommt in `48-lp-import.js` und `59-*.js` nicht vor. [gelesen]

**Weitere Abweichungen**, an denen die Übernahme nach dem Beheben von `slim` voraussichtlich als Nächstes scheitert (Form von LS 2.05 in `liesRahmen`, Zeilen 758 bis 805; **[vermutet]**, weil nicht ausgeführt):
1. `erwarte(f2, ['div.row','div.cap2'])`: das Dossier hat nur `div.row`, kein `div.cap2` (0 Treffer).
2. `titel.length !== ZONEN_IDS.length`: der Import erwartet 6 Reiter (Start, Teil 1, Teil 2, Wissen+, Nachschlagen, Lösungen); das Dossier hat 8 (Start, Teil 1 bis 5, Vertiefung, Nachschlagen).
3. Stationen: der Import erwartet `div.sn`, das Dossier hat `a.sn` (Link); `erwarte(track, ... 'div.sn')` passt nicht.
4. Tabs: Das Dossier hat auf Teilseiten einen einzigen `div.tab.on` («Teil 1 von 5») statt eines Tabs je Zone mit `b + small` (Datum); auf Start-Seiten «LS 1.05 / 5 Teile».
5. `JETZT`-Texte: Der Import kennt «Sie sind hier», «Wissen dazu», «Überblick»; im Dossier steht zusätzlich «als Nächstes» als Zustand auf `.now`/`.next`, das ist bei `.next` gewollt, bei `.now` noch zu prüfen.
6. Weitere Klassen (z. B. `.band.es/.lc`, `div.ww-top`, `div.agenda`, `div.opener`, `div.kq`, `div.thsrc`) sind in der Baustein-Form von LS 2.05 voraussichtlich nicht vorgesehen. Der Rückgriff auf die freie Form (`liesFrei`, `art:'frei'`, Zeile 872 ff.) verlangt wieder `thumbs` und `faden2` mit exakter Klasse (Punkt oben).

**Kurz:** Das Dossier ist eine neuere Variante von LS 2.05 (anderes Fussleisten-Raster, 8 statt 6 Reitern, keine `cap2`, Link-Stationen). Der erste, billig behebbare Anstoss ist der exakte Klassenvergleich; die tiefere Ursache ist, dass die bestehende Übernahme dossier-spezifische Bausteine nur in der festen LS-2.05-Form kennt.
