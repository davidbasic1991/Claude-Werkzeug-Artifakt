# Vorbereitung X-01a (Word-Export) und X-02a (PowerPoint-Gruppen)

Stand 28.11.2026. Nur gelesen und im Scratchpad gemessen; im Repository nichts geändert, nichts committet, nichts installiert, kein Browser.
Arbeitszweig der Lesekopie: `ma-lernpfad` (`git branch`, gelesen). Alle Pfade unter `/home/user/lernwerkzeug/`; `src/js/` heisst unten kurz `45` bzw. `42`.

Kennzeichen: **[gelesen Datei:Zeile]** im Code oder in der Bauplan-Datei gesehen. **[gemessen]** selbst per Befehl gesehen (Probeskripte im Scratchpad, siehe Abschnitt 6). **[vermutet]** Schluss ohne Beleg. **[nicht gefunden]** gesucht, nicht da.

Gelesen: `e-austausch.md` 1.2, 1.3, X-01a, X-01b (nur zur Abgrenzung), X-02a, X-02b (Abgrenzung), Abschnitt 3 und 4; `d-kern.md` 1 bis 2.4, K-01a/b/d, K-03a, K-04a, K-05a bis d, K-08a/b, K-11, K-12, K-13a/b; `BAUPLAN.md` Abschnitt 5 und 6; `45-export-word.js` und `42-export-pptx.js` vollständig; Bibliotheken `neu/lib/docx.iife.js`, `pptxgen.bundle.js`, `pptxtojson.umd.js` nur zum Nachschlagen.

---

## 0. Die wichtigsten Befunde in Kürze

1. **`ShapeGroupRun` gibt es in der eingebauten docx 9.16.0 nicht.** Der Bauplan sagt «in docx 9.16.0 vorhanden [gemessen]» (e-austausch.md, X-01a Umsetzung 5). Tatsächlich steht der Name nur in einem Hinweis im Quelltext (`neu/lib/docx.iife.js:7693`, «Use `ShapeGroupRun` from `docx/shapes`»), `typeof docx.ShapeGroupRun` ist `undefined` [gemessen]. Vorhanden und benutzbar ist die als veraltet markierte `D.WpgGroupRun` [gemessen, Funktion].
2. **Bilder in einer `WpgGroupRun` lassen sich nicht positionieren**, ausser man setzt nach dem Bauen von Hand `imageData.transformation.offset` (`createImageData` verwirft `offset`, `docx.iife.js:7534-7549`). Mit dem Handgriff stehen `a:off` des Kindes und `a:chOff/a:chExt` der Gruppe richtig [gemessen, Probe unten]. Textfelder (`WpsShapeRun.wpsShapeData`) nehmen `offset` an.
3. **`basedOn: 'Normal'` ist gültig**: docx schreibt selbst einen Stil `Normal` [gemessen]. Der Bauplan-Prüffall «alle eigenen Stile `basedOn Normal`» stimmt, der Befund ist aber harmlos. Der eigentliche Mangel: alle eigenen Stile tragen ALLE Werte (Schrift, Grösse, fett, kursiv, Farbe, Abstände) und erben nichts [gelesen 45:301-309, 364].
4. **`keepNext` steht heute nicht in den Formatvorlagen**, auch nicht bei Überschriften. Der Bauplan vermutet «nur bei Überschriften» [vermutet, e-austausch.md 1.2]. Gelesen: `baueStile` setzt weder `keepNext` noch `keepLines`, `widowControl` oder `pageBreakBefore` (`grep` in 45: nur direkte Absatzoptionen an Z. 511, 527, 551, 612, 623, 694, 697, 714, 717 und `pageBreakBefore` an Z. 1097 und 1111). Der Prüffall «keepNext nur bei Überschriften» ist deshalb falsch: erwartet wird 0 `w:keepNext` in `styles.xml`.
5. **Totes Stück in `baueStile`**: `if (id !== 'standard' && ids[id] === f && f) s.next = ids.standard || 'Normal';` (45:371). `ids[id]` ist ein String, `f` ein Array (`FEST[id]`), der Vergleich ist nie wahr. Folge: `next` ist heute für ALLE Stile `'Normal'`, auch für Überschriften [gelesen; String gegen Array ist in JS immer ungleich]. Der Bauplan sagt «`next:'Normal'` ausser Überschriften, Zeile 363 und 372»: stimmt so nicht.
6. **Die Exporte klonen das Dokument per JSON** (45:1184, 42:1653, 07-dossier.js:213 `D.aufloesen`, 59-lp-export.js:17). K-01b macht `rahmen.bloecke` bei verketteten Rahmen zu einem **nicht aufzählbaren Getter** (d-kern.md K-01b). Ein JSON-Klon hat diesen Getter nicht. Ohne `LW.story.ansichtAnbringen(kopie)` nach jedem Klonen lesen beide Exporte leere Rahmen. Das ist die wichtigste Schnittstellenfalle [gelesen; Folge vermutet, aber zwingend].
7. **Feldnamen widersprechen sich zwischen e-austausch.md und d-kern.md** (Abschnitt 3.1). e-austausch benutzt `basedOn`, `next`, `LW.story(rahmen)`, `LW.vorlage(doc,id)`, `fest:false`, `LW.stilAufloesen`; d-kern legt `basis`, `folge`, `LW.story.von(doc, r)`, `LW.vorlageWerte(doc,id)`, `doc.fluss`, `umbruch{…}` fest. `LW.stilAufloesen` und `wordErgebnis` kommen in d-kern.md **nicht** vor [nicht gefunden].
8. **Nummerierung der Entscheide**: BAUPLAN.md E8 (Word-Verkettung) = e-austausch.md E6; BAUPLAN.md E9 (PPTX-Gruppen) = e-austausch.md E7; BAUPLAN.md E5 («Fluss bei neuen Dokumenten an») ist etwas anderes als e-austausch.md E5 («Word-Export bei Fluss nur bei `fest:false`»). Beim Bau die Nummern nicht verwechseln.
9. **Gold-Dokumente liegen nur auf `ma-erhalt`**, nicht auf dem aktuellen Zweig (`ls werkzeuge` hat kein `gold/`) [gemessen]. Für die neuen Funktionen (Vererbung, Umbruchregeln, Zeichenvorlagen, Gruppen mit Drehung) gibt es kein goldenes Dokument; nur `gold-praesentation` Folie 8 passt für PPTX-Gruppen Stufe 1.

---

## 1. X-01a Word-Export: Story, Umbruchregeln, Vererbung, Gruppen als Gruppe

### 1.1 Was der Bauplan verlangt (kurz)
In vier Commits (Story+Regeln, Vererbung+XOR, Gruppen, Ebenen+Abschnitte), Modell Opus, Grösse XL [gelesen e-austausch.md:197-216]:
1. **Story statt Seiten:** Hauptkette eines Flussdokuments als ein durchlaufender Absatzstrom; nur wenn der Fluss an ist, sonst bleibt «jede Seite ein Behälter» mit `pageBreakBefore: i > 0`.
2. **Umbruchregeln:** `keepNext`, `keepLines`, `widowControl:false`, `pageBreakBefore` aus der aufgelösten Regel an Vorlage und Absatz; `pageBreakBefore` übersteuert `keepNext`; direkt am Absatz gewinnt.
3. **Vererbung:** `basedOn`/`next` aus dem Modell statt `'Normal'`; nur die Abweichung zum Elternstil schreiben; Eltern vor Kindern; Zeichenvorlagen als `characterStyles`, Läufe tragen `style`.
4. **XOR und direkte Formatierung:** Word-Regel (direkt gewinnt, sonst XOR Absatzstil/Zeichenstil); der Export schreibt dort den aufgelösten Wert direkt, wo er vom Stilergebnis abweicht.
5. **Gruppen:** `ShapeGroupRun` für K-11-Gruppen, Kinder als Bild oder Textfeld, `chOff/chExt` aus dem Gruppenraum; Rückfall «Kinder einzeln» mit Meldung.
6. **Ebenen und Master:** `zIndex` aus Ebenenfolge; unsichtbare/nicht druckbare Ebenen nicht schreiben; Master-Elemente je Seite ihres Masters.
7. **Abschnitte (K-13):** ein `sections`-Eintrag je Abschnitt; erbende Kopf-/Fusszeile weglassen; Seitenformat je Abschnitt.
Rückweg laut Bauplan: Schalter `LW.docxExport.alt = true`; ein solcher Schalter existiert noch nicht [nicht gefunden: `grep 'docxExport\.' 45` zeigt nur `meldungen`, `felder`, `objekte`, `ueberarbeiten`, `dossier`, `intern`, `erzeuge`]. Vorbild im PowerPoint-Export: `LW.pptx.animationenSchreiben = true` (42:1311).

### 1.2 Stellen im heutigen Code (`src/js/45-export-word.js`)
Spalte «Bauplan» = Angabe in e-austausch.md X-01a; «Ist» = geprüfter Ort.

| Nr | Funktion | Bauplan sagt | Ist (geprüft) | Zu ändern / Zitat |
|---|---|---|---|---|
| A1 | `vorlagenIds(doc)` | 351 bis 378 (zusammen mit baueStile) | 351-359 | Eltern vor Kindern sortieren; Id-Zuordnung bleibt: `else ids[id] = styleId(id);` (356). `styleId` streicht Nicht-Buchstaben (77): zwei Vorlagen `u_1` und `u1` ergäben dieselbe Id `LWu1` [gelesen 45:77, vermutet als Risiko]. |
| A2 | `baueStile(doc, ids, D, numbering)` | 351 bis 378 | 360-375 (endet 375) | `var s = { id: ids[id], name: …, basedOn: 'Normal', next: 'Normal', quickFormat: true, run: e.run, paragraph: Object.assign({}, e.paragraph) };` (364). Ersetzen durch `basedOn: ids[v.basis]`, `next: ids[v.folge]`, nur Abweichungen. Totes Stück Z. 371 (siehe 0.5). |
| A3 | `vorlageEigenschaften(v, D, doc)` | 301 bis 335 | 301-309 | Schreibt IMMER alles: `run: { font, size, bold: !!v.fett, italics: !!v.kursiv, color, language }`, `paragraph.spacing` (304-305). Für Vererbung braucht es eine Variante, die gegen die aufgelöste Elternvorlage vergleicht. Wird auch für `docDefaults` benutzt (1126, 1133) und von `export_test.js` (Z. 55-65, 67). |
| A4 | `neueFelder(D, doc, v, e)` | 301 bis 335 | 311-333 | Hier gehören `keepNext/keepLines/widowControl/pageBreakBefore` hin: `if (v.unterstrichen === true) r.underline = {};` (332) ist der letzte Eintrag. |
| A5 | `laeufe(D, html, basis, ctx)` | 138 bis 190 | 138-191 | Zeichenvorlage: `o.style = 'LWZ…'` im `TextRun`-Aufbau 168-181 (`var lauf = new D.TextRun(o);` Z. 181). `zerlege` (81-134) muss `span[data-zv]` lesen: heute nur `data-fmt`, `data-tf`, `data-lw-*` (106-127). Direkte Abweichung steht in `data-fmt` (112-118). |
| A6 | `absatz(D, ctx, block, liste, extra)` | 432 bis 442 | 432-441 | `var o = { style: ctx.ids[block.vorlage] || ctx.ids.standard || undefined, children: … };` (434). Direkte Regel `block.umbruch` ergänzen (`o.keepNext`, `o.pageBreakBefore` …), analog zu `zeilenhoehe` (439). |
| A7 | `rahmenInhalt(D, ctx, rahmen)` | 740 bis 783 | 740-778 (780-784 ist schon der Kommentar zu Etappe 4) | `var bloecke = rahmen.bloecke || [];` (741). Bei verketteten Rahmen liefert der K-01b-Getter den Anteil des Rahmens; für den Fluss-Strom braucht es die ganze Story: `LW.story.von(doc, r).bloecke`. |
| A8 | `textfeldGeht(r)` | nicht genannt | 857-863 | Liest ebenfalls `r.bloecke` (858). Mitziehen. |
| A9 | `textfeld(D, ctx, r, si, opt)` | 864 | 864-876 | `return new D.WpsShapeRun({ type: 'wps', children: kinder, transformation: {…}, floating: floating(D, r, opt.hinten, opt.z), … noAutoFit: true …` (869-873; Bauplan nennt 872 für `noAutoFit`, tatsächlich 873). Für Gruppenkinder wird `.wpsShapeData` des Laufs gebraucht, nicht der Lauf. |
| A10 | `objektBild(D, ctx, r, si, opt)` | nicht genannt | 834-854 | Gibt `new D.ImageRun(o)` zurück (849). Für Gruppenkinder wird `.imageData` gebraucht und die Lage muss von Hand eingetragen werden (Befund 0.2). `o.altText` und `o.link` (840-845) gehen in Gruppenkindern verloren [gemessen: `pic:cNvPr name="" descr=""`]. |
| A11 | `floating(D, r, hinten, z)` | nicht genannt | 798-803 | `zIndex: z` und `behindDocument: !!hinten` (801); für die Gruppe gelten sie am Gruppenanker. |
| A12 | `seiteInhalt(D, ctx, seite, si)` | 884 bis 934 | 884-933 | Hier laufen die freien Objekte vorbei: `var hinten = hi >= 0 && i < hi, z = 1000 + i;` (911), `anker.push(objektBild(D, ctx, r, si, { anker: true, hinten: hinten, z: z }).then(umgeben(r)));` (918). Gruppen: Rahmen mit gleicher `r.gruppe` sammeln und als ein `WpgGroupRun` an `anker` hängen. Bauplan nennt für `zIndex` «45:910»: tatsächlich 911. Masterelemente `905 bis 908`: tatsächlich 904-908. |
| A13 | `bauen(doc)`: Seitenfolge | 1075 | 1075-1077 (`seiten.forEach` … `seiteInhalt`) | `proSeite.forEach` (Bauplan: «statt `proSeite.forEach`», 1075) steht tatsächlich an 1101 (Präsentation) und 1107 (Dokument). |
| A14 | `bauen`: Seitenwechsel | 1100 bis 1107 | 1105-1115 | `kinder.push(new D.Paragraph({ style: ids.standard, pageBreakBefore: i > 0, spacing: { before: 0, after: 0, line: 20, lineRule: 'exact' }, children: el.anker }));` (1111). Hier fällt im Fluss-Zweig das `i > 0` weg. |
| A15 | `bauen`: Abschnitt | 1092 bis 1130 und 1109 bis 1115 | Seiteneinrichtung 1094-1096; Abschnitt «ab» 1117-1124 (`var ab = { properties: eig, children: … }; … abschnitte.push(ab);` 1121, 1124); Präsentation je Folie 1099-1103 | Genau **ein** Abschnitt für Dokumente [gelesen 1124]. K-13: Schleife über `LW.abschnitte(doc)` statt `abschnitte.push(ab)`. |
| A16 | `bauen`: Stile in `D.Document` | `characterStyles` «Zeile 1135» | `paragraphStyles` 1134, `characterStyles: [{ id: 'IndexLink', name: 'Index Link' }]` **1139** | Zeichenvorlagen als zusätzliche Einträge dieser Liste; `Header/Footer/TOCHeading` (1135-1138) haben ebenfalls `basedOn: 'Normal'` (989, 1137) und bleiben so. |
| A17 | `D.Packer.toBlob` | 1151 bis 1165 | 1151-1165 | stimmt. Nur für X-01b relevant. |
| A18 | `LW.docxExport.intern` | nicht genannt | 1170 | `{ vorlageEigenschaften, nummerListe, tabStil, listenEbenen, kopfFussStile, farbHex }`. Für Node-Tests `baueStile`, `vorlagenIds` und die neuen Funktionen dazu eintragen (siehe 4.1). |
| A19 | Befehl und Klon | nicht genannt | `export.docx` 1179-1229; Klon an 1184 `LW.fassung.fuerExport(JSON.parse(JSON.stringify(LW.zustand.doc)))`; `erzeuge` 1172-1177 mit `lpExport.flach` (1175) | Nach Klon `LW.story.ansichtAnbringen(kopie)` (Befund 0.6). |

### 1.3 Weitere Abweichungen Bauplan gegen Code (X-01a und Abschnitt 1.2)
- «Bibliothek … `lib/docx.iife.js` … lädt erst beim Export (`ladeBibliothek` 936) [gelesen 45:14]»: `ladeBibliothek` steht an 936 (stimmt); die Quelle ist `BIB = 'lib/docx.iife.js'` an **Z. 22**, nicht 14 (14 ist `LW.docxExport.meldungen = []`).
- «Anker hängt am ersten Absatz der Seite (1100 bis 1107)»: 1105-1111 (siehe A14).
- «`Zeile 363 und 372`» (`basedOn`/`next`): `basedOn/next` stehen an **364**; die Ausnahmezeile ist 371 (tot).
- «`keepNext` nur über Überschriften der Vorlagen [vermutet]»: widerlegt (0.4).
- «docx 9.16.0 mit `linkedTxbx`/`LinkedTextBox`: 0 [gemessen]»: bestätigt (`typeof docx.LinkedTextBox` = undefined [gemessen]).
- «`wpg:grpSp`, `ShapeGroupRun`, `keepNext`, … in docx enthalten»: `grep -o` zählt `wpg:grpSp` 1, `ShapeGroupRun` 1 (nur im Kommentar), `keepNext` 15, `keepLines` 4, `widowControl` 4, `pageBreakBefore` 4, `characterStyles` 5, `basedOn` 28, `WpgGroupRun` 3 [gemessen]. Die Gruppe heisst im XML `wpg:wgp` (nicht `wpg:grpSp`).

### 1.4 Was die Bibliothek tatsächlich kann (gemessen mit `probe-docx.js`, Scratchpad)
- `paragraphStyles` mit `basedOn:'LWstandard'`, `next`, `paragraph:{ keepNext, keepLines, pageBreakBefore, widowControl:false, outlineLevel }` ergibt `<w:basedOn w:val="LWstandard"/><w:next …/><w:pPr><w:keepNext/><w:keepLines/><w:pageBreakBefore/><w:widowControl w:val="false"/><w:outlineLvl w:val="0"/></w:pPr>`.
- `characterStyles: [{ id, name, run:{bold:true} }]` und `new D.TextRun({ text, style: 'LWZbetont' })` funktionieren (Datei lässt sich packen).
- Reihenfolge: Das Probe-Dokument hat Eltern vor Kind aufgelistet; ob die Bibliothek die Listenreihenfolge in `styles.xml` beibehält, ist laut Bauplan «`styles.ts` Z. 34 bis 53 laut Teilbericht 10» [vermutet, hier nicht nachgesehen]. Word selbst verlangt keine Reihenfolge [vermutet].
- Gruppe: `new D.WpgGroupRun({ type:'wpg', transformation:{width,height}, floating, children:[ txt.wpsShapeData, bild.imageData ] })`. XML: `<wpg:wgp><wpg:cNvGrpSpPr/><wpg:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="1428750" cy="476250"/><a:chOff x="0" y="0"/><a:chExt cx="1428750" cy="476250"/></a:xfrm></wpg:grpSpPr><wps:wsp>…</wps:wsp><pic:pic>…</pic:pic></wpg:wgp>`. `chOff` ist fest 0/0 und `chExt` = `ext` (`docx.iife.js:6258-6296`): **nur Verschiebung, keine Skalierung** der Gruppe; `rot` und `flipH/flipV` der Gruppe gibt es (`createGroupTransform`, 6258-6276).
- Kinder: `wps`-Kind übernimmt `transformation.offset` (Probe: `off x=47625 y=28575`), Bildkind nur nach Handgriff (`bild.imageData.transformation.offset = { pixels:{x,y}, emus:{x,y} }`, dann `off x="1047750" y="0"`). Positionen sind in Pixel zu 96 dpi gerundet (`createTransformation`, 7638-7662: `Math.round(options.width)`); Gruppengrösse und Kinder werden ganzzahlig in px, also bis 0,26 mm Rundung [gelesen].
- Im Kindbild steht `<pic:cNvPr id="0" name="" descr=""/>`: keine Id, kein Alternativtext, kein Link, kein «dekorativ» [gemessen]. Ob Word die Id 0 (mehrfach) akzeptiert, ist [nicht geprüft].

### 1.5 Empfohlene Einhängestellen (damit der Bau klein bleibt)
- Zwei reine Funktionen, in Node mit `export_test.js`-Vorlage testbar: `stilEigenschaften(v, eltern)` (Abweichung zum Elternstil) und `umbruchOptionen(doc, block)`. Beide über `LW.docxExport.intern` zugänglich machen.
- Alles Neue hinter einem Schalter `LW.docxExport.alt` (Standard `false` = neuer Weg), im Stil von `LW.pptx.animationenSchreiben`.
- Gruppen als eigene Funktion `gruppeLauf(D, ctx, seite, kinderRahmen, opt)` in der Nähe von `textfeld`/`objektBild` (nach 876), aufgerufen aus `seiteInhalt` bei 910-919.

---

## 2. X-02a PowerPoint-Export: Gruppen als echte `p:grpSp`

### 2.1 Was der Bauplan verlangt (kurz)
Weg A «PptxGenJS-Datei nachbearbeiten» (BAUPLAN.md E9 / e-austausch.md E7) [gelesen e-austausch.md:252-267]:
- Prüffall zuerst: Folie mit 3 gruppierten Rahmen, `grep -c '<p:grpSp>'` = 0 (nur Wurzel `p:grpSpPr`).
- `objNamen[n]` bekommt `gruppe: <Pfad>`; in `folieNachziehen` nach der Id-Neunummerierung die Formen einer Gruppe in `<p:grpSp>` einhüllen; Gruppe steht an der Stelle ihres untersten Kinds.
- **Stufe 1:** Gruppe ohne Drehung/Spiegelung/Skalierung, `off = chOff`, `ext = chExt` = Umhüllende der Kinder; verschachtelt: innere zuerst.
- **Stufe 2** (nur wenn K-11b Drehung/Spiegelung/Skalierung anbietet): Kinder in lokalen Raum, `rot`, `flipH`, `flipV`; Rückfall «Kinder einzeln, Meldung».
- Animationen: Ids der Kinder bleiben, Animation auf die Gruppe selbst bekommt die Id der Gruppe.
- Rückweg: Schalter `LW.pptx.ohneGruppen = true`, Funktion `gruppenNachziehen`.

### 2.2 Stellen im heutigen Code (`src/js/42-export-pptx.js`)

| Nr | Funktion | Bauplan sagt | Ist (geprüft) | Zu ändern / Zitat |
|---|---|---|---|---|
| B1 | `folieNachziehen(t, si)` | 1472 bis 1503 | 1472-1503 (stimmt) | Einhängen zwischen Zeile 1498 (`tausch.forEach(function (p) { t = t.split(p[0]).join(p[1]); });`) und 1499 (`var zus = uebergangXml(seite) + timingXml(seite, formen, si);`). Danach läuft `timingXml` mit den Ids; Gruppen-Ids müssen dort eindeutig bleiben (siehe B6). |
| B2 | Id-Neunummerierung | «nach der Neu-Nummerierung (1476)» | 1476: `t = t.replace(/<p:cNvPr id="\d+"/g, function () { return '<p:cNvPr id="' + (++n) + '"'; });` | Pflicht vor dem Einhüllen: PptxGenJS vergibt doppelte Ids [gemessen: Tabelle `p:graphicFrame` bekam `id="2"`, gleich wie die erste Form]. Die Gruppe braucht neue Ids ab `n + 1`. |
| B3 | Formen sammeln | Zuordnung «1483 bis 1495» | 1477-1497 (Regex `re` 1477; Titel-Sonderfall 1481-1489; `formen[o.rahmen].push` 1491) | Hier steht schon `(formen[o.rahmen] = … ).push({ id: +m[1], sp: …, text: …, absaetze: … })`. Man kann zusätzlich `gruppe` aus `seite.rahmen[].gruppe` ziehen: `folieNachziehen` kennt `seite = FOLIEN[si]` (1473) und `o.rahmen` ist die Rahmen-Id. |
| B4 | `objMarke(name, alt, deko, behalte)` | 673 bis 695: «zusätzlich Gruppen-Id und Gruppenpfad» | 673-676 (`objMarke`), 681-693 (`markiert`); `rahmen: AKT_RAHMEN` (674) | Eine Änderung hier ist nicht nötig, wenn `folieNachziehen` die Gruppe über `seite.rahmen` nachschlägt [vermutet; spart eine Änderung]. |
| B5 | `rahmenAufFolie` | 870 bis 880 | `rahmenAufFolie` 869-874 (setzt `AKT_RAHMEN`), `rahmenAufFolie2` 875-883 | Nur nötig, falls man die Gruppe vor dem Zeichnen auswerten will. |
| B6 | `baueFolie(pptx, doc, seite, masterNr)` | 885 bis 907 | 885-907 (stimmt) | `seite.rahmen.forEach(function (r) { rahmenAufFolie(pptx, folie, doc, r, info); });` (902). Reihenfolge der Aufrufe = Reihenfolge im `spTree`. Titelrahmen: `TITEL[masterNr - 1] = titelRahmen ? titelRahmen.id : null;` (901). |
| B7 | `textRahmen(pptx, folie, doc, r, info, link)` | nicht genannt | 910-976 | **Ein** Modell-Rahmen erzeugt mehrere Formen (Textfeld je Segment, Tabelle als `p:graphicFrame`, Bild, Kasten-Formen, Deko-Flächen/-Linien). Alle bekommen über `markiert` dieselbe `rahmen`-Id. Eine Gruppe muss deshalb alle Formen aller Mitglieder einhüllen (B3, `formen[rahmenId]` ist eine Liste). |
| B8 | Hilfsfolien für Master/Layouts | nicht genannt | `masterNachziehen` 1115-1187, `layoutsNachziehen` 1192-1244: lesen `/<p:(sp\|pic\|cxnSp\|graphicFrame)>[\s\S]*?<\/p:\1>/g` (1140, 1209) | Ein `<p:grpSp>` würde dort nicht mitgenommen. `folieNachziehen` läuft für Hilfsfolien nicht (`FOLIEN[si]` fehlt, 1473-1474, Rückgabe `t`), Gruppen aus Master-Elementen blieben also flach [vermutet, so lassen und melden]. |
| B9 | `timingXml(seite, formen, si)` | 1359 | 1359-1468 (stimmt) | `formen[a.ziel]` ist die Liste der Form-Ids je Rahmen. Absatzziele (`a.absatz`, 1380-1387) treffen `p:txEl` in einer Form; innerhalb einer Gruppe nicht zulässig [vermutet]. |
| B10 | `spracheNachziehen` | 1519 | 1519-1555 | Reihenfolge der Nachbearbeitung je Teil: `folieNachziehen` (1535) → `markenNachziehen` (1536) → `objekteBenennen` (1539). Die Gruppe wird vor `objekteBenennen` geschrieben; die `LWOBJ_n`-Namen der Kinder werden danach ersetzt (Regex `<p:cNvPr ([^>]*?)name="LWOBJ_(\d+)"`, 1096): funktioniert auch in der Gruppe. |
| B11 | Schalter/Erzeugen | `LW.pptx.ohneGruppen` | nicht vorhanden [nicht gefunden]; Vorbild `LW.pptx.animationenSchreiben = true;` (1311, ausgewertet 1362) | Neuer Schalter oben beim Block «Etappe 5» (1307-1311) oder bei `LW.pptx.meldungen` (1585). |
| B12 | `LW.pptx.intern` | nicht genannt | 1582-1583: `tabStil, zeichenCode, marke, markenNachziehen, layoutStil, dekoVon, einzugNachziehen` | Neue reine Funktion (z. B. `gruppenNachziehen(xml, gruppenKarte)`) hier eintragen; dann in Node testbar (4.2). |
| B13 | Befehl und Klon | nicht genannt | `export.pptx` 1648-1691; Klon an 1653 `JSON.parse(JSON.stringify(LW.zustand.doc))`; `erzeuge` 1586; `lpExport.flach` 1589; `D.aufloesen` 1591 | `LW.story.ansichtAnbringen(kopie)` nach dem Klon (Befund 0.6). |
| B14 | `textOpt` | 654 | 653-655 | Gehört zu X-02b, nicht zu X-02a. |

Weitere Zeilenangaben aus e-austausch.md 1.3, geprüft: `masterNachziehen` 1115 ✓, `layoutsNachziehen` 1192 ✓, `markenNachziehen` 1269 ✓ (Funktion beginnt 1269), `notizenNachziehen` 1505 ✓, `spracheNachziehen` 1519 ✓, `uebergangXml` 1324 ✓, `timingXml` 1359 ✓. «`SCHRIFT` 42:8»: tatsächlich Z. 9. «Meldung 1593» (Kommentare): tatsächlich Z. 1596. «`objNamen[n].rahmen` 673 bis 680» ✓ (674). «`.write` »: `pptx.write` Z. 1640.

### 2.3 Technische Feststellungen (gemessen mit `probe-pptx.js`, Scratchpad)
- PptxGenJS 3.12.0 läuft unter Node in einem `vm`-Kontext (`new PptxGenJS()` → `write({outputType:'arraybuffer'})` → JSZip) [gemessen]. Damit lässt sich das Folien-XML ohne Browser erzeugen und die neue Funktion an echten Eingaben testen.
- Ausgabe: `<p:cNvPr id="1" name=""/>` (Wurzel), dann `<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff …/>` (leere Wurzelgruppe), Formen `<p:sp><p:nvSpPr><p:cNvPr id="2" name="LWOBJ_0">`, Drehung als `<a:xfrm rot="1800000">` (30° × 60000), Tabellen als `<p:graphicFrame>` mit `<p:xfrm><a:off/><a:ext/></p:xfrm>` (nicht `a:xfrm`). Die Umhüllende muss beide Schreibweisen lesen.
- Zahlenbeispiel: 1 mm = 36000 EMU; `mmZuIn(mm) × 914400` ergibt für 30 mm genau 1 080 000 [gelesen 42:34, 68; gerechnet].
- PowerPoint-Regeln, die der Bau beachten muss [vermutet, nicht in dieser Umgebung prüfbar]: Titel-/Platzhalterformen (`<p:ph>`) lassen sich nicht gruppieren; Medienobjekte (`a:videoFile`) in Gruppen sind ein Sonderfall; eine Animation auf ein Gruppenmitglied gibt es in PowerPoint nicht.
- `pptxtojson` liest Gruppen mit `chOff/chExt` und rechnet Kinder nach `(child.off − chOff) × (ext/chExt)` in den Gruppenraum (minifizierter Code in `neu/lib/pptxtojson.umd.js`, Treffer `a:chOff`, `a:chExt`, `type:"group"`; genauer Ablauf [vermutet], nur gelesen); `46-import-pptx.js:173-184` (`sammle`) addiert `left/top` der Gruppe auf die Kinder. Damit ist die Rundreise Export → `LW.pptxImport.ausBytes` bei Stufe 1 (`chOff = off`) prüfbar.

---

## 3. Abhängigkeiten: was genau gebraucht wird, was fehlt

### 3.1 Namensabgleich e-austausch.md ↔ d-kern.md (Entscheid nötig, bevor gebaut wird)
| e-austausch.md benutzt | d-kern.md legt fest | Folge |
|---|---|---|
| `LW.story(rahmen)` | `LW.story.von(doc, rahmen)` → `{ id, bloecke, rahmen:[ids] }` (K-01a) | Der Export muss `doc` mitgeben. Beim Fluss-Strom braucht er zusätzlich `LW.story.rahmenListe(doc, storyId)`. |
| `LW.vorlage(doc, id)` mit `basedOn`/`next` | `LW.vorlageWerte(doc, id)` (aufgelöst); Felder `basis`, `folge`, `art:'absatz'\|'zeichen'` (K-05a) | Für den Export braucht es **beides**: die aufgelöste Vorlage (für Vergleich) und die rohe (Vorlage selbst, nur gesetzte Felder) für die Abweichung. d-kern liefert nur die aufgelöste Funktion; ein Zugriff auf `doc.vorlagen[id]` roh geht (`LW.vorlageWerte` überschreibt `basis`, nicht die Rohdaten). |
| `LW.stilAufloesen(doc, absatz, lauf)` und `wordErgebnis(stile)` | nicht definiert [nicht gefunden in d-kern.md]; K-05c löst XOR nur als **CSS-Paare** im Editor | Der Export muss die Word-XOR-Regel selbst nachrechnen. Ohne definierte Funktion wäre der Editor-Wert und der Word-Wert zwei getrennte Implementierungen. Vorschlag: K-05c liefert die reine Funktion, CSS und Export lesen sie beide. |
| `fest:false` an der Seite (Fluss-Seiten) | `doc.fluss: 'an'\|'aus'`; Hauptstory `art:'haupt'`, Rahmenfolge `story.rahmen` (K-03a, 2.2) | Die Bedingung «Hauptkette fliesst» heisst im Modell `doc.fluss === 'an'` plus Story mit `art:'haupt'`; `fest` kommt in d-kern.md nur als Idee vor (E9, X-05) [nicht gefunden als Feld]. |
| Absatzregeln `keepNext, keepLines, widowControl, pageBreakBefore` | `umbruch: { keepNext, keepLines, seiteVorher, witwen, waisen }` an Vorlage und Block; `LW.umbruch(doc, block)` (K-04a) | Abbildung: `seiteVorher` → `pageBreakBefore`; `witwen/waisen` (Anzahl Zeilen, Standard 2) → `widowControl` an/aus (Word kennt nur ein/aus); `witwen !== waisen` nicht abbildbar [vermutet]. |
| Zeichenvorlage am Lauf (`TextRun.style 'LWZ<id>'`) | `<span data-zv="id">`; Vorlage `art:'zeichen'` (K-05c) | `zerlege` muss `data-zv` auslesen und `st.zv` führen; Verschachtelung mehrerer Zeichenvorlagen: Word kennt pro Lauf **eine** `rStyle` [vermutet, Frage offen, 5]. |
| Gruppen «aus K-11 (`chOff/chExt` aus dem Gruppenraum)» | `rahmen.gruppe` bleibt, `seite.gruppen[g] = { id, eltern, drehung, spiegelH, spiegelV }`; Kinder in **Seitenkoordinaten**; kein Rahmen für die Gruppe selbst | Die Umhüllende muss der Export aus den Kindern berechnen (`off/ext`, mit gedrehten Kindern deren umschliessendes Rechteck). Das Modell hat **keine** Felder für Gruppenposition/-grösse [gelesen d-kern.md:154, 867]. |

### 3.2 Pro K-Schritt
**K-01 (Story)** — gebraucht:
- `LW.story.von(doc, rahmen)` (X-01a Umsetzung 1, A7, A8) und `LW.story.rahmenListe(doc, id)`; `LW.story.ansichtAnbringen(kopie)` nach jedem JSON-Klon (45:1184, 42:1653, 07-dossier.js:213, 59-lp-export.js:17) und `rahmen.bloecke` als Ansicht für alle anderen Leser (Kommentare `ctx.kom.plane`, `sammleMarken`, `LW.dossier.jederBlock`).
- `doc.fluss`, `story.art === 'haupt'`, Ordnung der Seiten (Fluss-Strom ohne Seitenumbruch an Seitengrenzen).
- Für die Anker der freien Objekte im Fluss-Strom: **welcher Absatz steht am Anfang welcher Seite**. Quelle `LW.fluss.stand[storyId].teile[rahmenId] = [von, bis]` (d-kern.md 2.2 und K-01b). Das ist laut d-kern nur im Speicher, wird vom Editor beim Messen berechnet (`LW.fluss.stand`, K-02b); beim Export muss es frisch sein [nicht gefunden, wie/ob garantiert].
- Unklar: E7 von David («bestehende Rahmen = eigene Story») gegen d-kern.md («nur verkettete oder fliessende Texte haben eine Story, sonst implizit»). Der Export muss beides lesen können: `LW.story.von` deckt es ab, solange nie direkt `doc.stories[…]` gelesen wird.
- Nicht gefunden: eine Aussage, wie `LW.docxExport.erzeuge(doc)` mit einem **nicht** geklonten Dokument umgeht, falls ein Dritter es aufruft (`59-lp-export.js` ruft intern `flach`, das selbst klont).

**K-04 (Umbruchregeln)** — gebraucht: `LW.umbruch(doc, block)` oder die rohen Felder `vorlage.umbruch`/`block.umbruch`; Vorgabe der Überschriften (`keepNext = true, keepLines = true`, 06-modell.js:197-212 laut K-04a). Heute nicht vorhanden [nicht gefunden: `grep umbruch src/js/06-modell.js` = 0].
- Wichtig für Word: Word wendet `keepNext` auch in Tabellen und Textfeldern an; im Fluss-Zweig mit `seiteVorher` aus K-03a (jeder erste Block ab Seite 2 hat `seiteVorher=true`) würde Word nach dem Einschalten des Flusses an jeder alten Seitengrenze umbrechen — gewollt (E5/E7).

**K-05 (Kaskade)** — gebraucht: `basis`, `folge`, `art` an `doc.vorlagen[id]`; `LW.vorlageWerte(doc, id)`; `LW.vorlageBasisMoeglich`; Zeichenvorlagen und `data-zv`; für XOR `LW.stilAufloesen`-Ersatz (3.1). Heute nichts davon vorhanden [nicht gefunden: `grep` über `src/js` nach `vorlageWerte`, `data-zv`, `LW.story` = 0 Treffer ausser Kommentaren]. K-05a ist unabhängig von K-01 und kann zuerst gebaut werden; X-01a Teil Vererbung braucht nur K-05a/b/c.
- Fest eingebaute Word-Stile: Nur `titel`, `u1`, `u2`, `u3` werden auf `Title`/`Heading1..3` abgebildet (`FEST`, 350); wenn eine Basis auf `Heading1` zeigt, muss `ids[v.basis]` das Word-Id (`Heading1`) liefern, nicht `LWu1` (A1). Gelesen: `vorlagenIds` gibt dies bereits so zurück [gelesen 351-358].

**K-08 (Ebenen)** — gebraucht: `LW.ebenen.ausgabe(doc, r)` (sichtbar und druckbar) und die Zeichenfolge; Feld `rahmen.ebene`. `zIndex` heute `1000 + i` aus der Position in `seite.rahmen` (45:911). Offen: Reihenfolge Ebene-vor-Position (K-08a: «Rahmen nach Ebene, dann nach Stapelfolge») muss in `seiteInhalt` und in `rahmenAufFolie`-Schleife (42:902) gleich sein. K-08b ist ausdrücklich Teil von X-01/X-02 [gelesen d-kern.md:782-786]. Nicht Teil von «X-01a Gruppen»; für die ersten Schritte genügt der Platz im Plan.

**K-11 (Gruppen)** — gebraucht (für X-02a Stufe 1):
- `rahmen.gruppe` (existiert heute, nur auf einer Seite gültig [gelesen 13-objekte.js:83-84]); Seitenkoordinaten der Kinder in `r.x, r.y, r.b, r.h`, Drehung `r.drehung`.
- Für Stufe 2 und Verschachtelung: `seite.gruppen[g] = { eltern, drehung, spiegelH, spiegelV }` (K-11b) und `rahmen.spiegelH/spiegelV` (K-11a). Beides gibt es heute nicht [nicht gefunden].
- **Nicht zugesichert**: dass die Mitglieder einer Gruppe in `seite.rahmen` **nebeneinander** stehen. `L.gruppieren` (13-objekte.js:146) setzt nur `r.gruppe`; `O.reihenfolge('vorn')` verschiebt die Auswahl als Block (13-objekte.js:375), Mitglieder dazwischenliegender Objekte bleiben getrennt [gelesen]. Der Export muss damit umgehen (Risiko R4).
- Die Drehung einer Gruppe wird heute **nicht** als Gruppendrehung gespeichert: `L.drehe90` dreht jedes Kind einzeln und verschiebt es um die Gruppenmitte (13-objekte.js:149-157). Stufe 1 deckt deshalb alle heute vorhandenen Gruppen vollständig ab; die Umhüllende wird mit `L.kasten`-Logik (ohne Drehung der Kinder, 13-objekte.js:104-108) nicht ganz richtig, wenn Kinder einzeln gedreht sind.
- Animationen: In d-kern.md nichts über Gruppen als Animationsziel [nicht gefunden]; `a.ziel` ist heute eine Rahmen-Id (73-animationen.js nicht gelesen; aus `timingXml` 1360-1365, 1377-1390 abgeleitet).

**K-13 (Abschnitte)** — gebraucht für X-01a Umsetzung 7: `LW.abschnitte(doc)` → `[{ nr, vonSeite, bisSeite, angaben }]`, `block.abschnitt{ raender, kopf, fuss, ersteAnders, geradeAnders, nummerStart, muster }`, `null` = erbt. Heute: nur `seite.abschnitt === true` und eine einzige Kopf-/Fusszeile (`doc.kopfzeile`, `doc.fusszeile`) [gelesen d-kern.md:88-92; 45:1004-1024]. Umsetzung 7 und 1.4 sind darum zeitlich getrennt von 1 bis 5.

### 3.3 Reihenfolge der Abhängigkeiten (aus e-austausch.md 4.1, gegengeprüft)
- X-01a Teil «Zeichenvorlagen und Regeln» braucht K-05 (a bis c) und K-04a. Der Teil Gruppen braucht nur K-11 (Stufe 1 sogar nur das heutige `rahmen.gruppe`), kann also **schon heute** gebaut werden. Das gilt auch für X-02a Stufe 1: Das Modell ist heute schon ausreichend (`rahmen.gruppe`, flach, Seitenkoordinaten). e-austausch.md 4.1 nennt K-11 und K-08 als Voraussetzung und «Stufe 1 gleich nach K-11»; für Stufe 1 braucht es K-11 **nicht** [gelesen/geschlossen aus 13-objekte.js:83-84, 146-147]. K-08 nur für die Ebenenreihenfolge.
- Das ist ein Vorschlag, den David bestätigen sollte (Abschnitt 5, Frage 1).

---

## 4. Prüfdateien und Testfälle

### 4.1 Wie geprüft wird (Werkzeuge, die schon da sind)
- **Node ohne Browser:** `material-bau/werkzeug/export_test.js` lädt `45-export-word.js`, `42-export-pptx.js` und `neu/lib/docx.iife.js` in ein `vm`-Kontext mit Attrappen und liest das XML mit JSZip [gelesen export_test.js:1-40, 120-140]. Dasselbe geht mit `neu/lib/pptxgen.bundle.js` [gemessen, `probe-pptx.js`]. Neue Prüfungen am besten als reine Funktionen auf XML-Texten (Eingabe: Zeichenkette + Karte; Ausgabe: Zeichenkette), dann braucht der Test weder Browser noch PptxGenJS: z. B. `gruppenNachziehen(slideXml, gruppen)`.
- **Struktur der Dateien:** `python3 -I` mit `zipfile` und `xml.etree` (Wohlgeformtheit, eindeutige `cNvPr id`, Zählen von `w:basedOn`, `p:grpSp`). Pakete `python-docx`, `python-pptx`, `lxml` sind in dieser Umgebung bereits installiert (`import` gelingt) [gemessen]; sie lesen die Dateien, ersetzen aber Word/PowerPoint nicht.
- **LibreOffice** (`/usr/bin/soffice`) ist da [gemessen: `which`]. Er kann DOCX/PPTX headless nach PDF drucken; als Plausibilitätsprobe für Seitenumbrüche und Gruppenlage brauchbar, aber **kein Ersatz** für Word/PowerPoint (eigene Interpretation von `linkedTxbx`, Gruppen, `keepNext`) [vermutet]. Aufruf nur auf Kopien im Scratchpad.
- **Browser** (Playwright-Skripte unter `werkzeuge/gold/` auf `ma-erhalt`): erzeugen und öffnen die goldenen Dokumente; der Export selbst muss im Browser laufen (braucht `document`, `LW.medien`). Einschränkung heute: `export_test.js` baut `baueStile` nicht selbst nach (eigene Kopie in Z. 67, `basedOn:'Normal'`); darum `baueStile`/`vorlagenIds` in `LW.docxExport.intern` aufnehmen, sonst prüft der Test die falsche Funktion.

### 4.2 Testfälle X-01a (Word)
**Vorher (Basis festhalten, mit dem heutigen Stand):** Aus `gold-alles`, `gold-60-seiten`, `gold-praesentation` und `gold-lernpfad-probe` je eine Word-Datei im Browser exportieren und `word/document.xml`, `word/styles.xml`, `word/numbering.xml` ablegen. Für den Byte-Vergleich (Prüfpunkt (d) im Bauplan) Zufallsanteile normalisieren: Bildnamen (Hash-Datei, `hashedId`), Lesezeichen- und Kommentar-Ids, `docProps/core.xml` (Datum) [vermutet; Liste vor dem Bau am echten Export ermitteln: `docx` schreibt die Zeit in `core.xml`, Ids an `wp:docPr`].

**Neues Testdokument «gold-word-regeln»** (muss noch gebaut werden, nach K-05 und K-04a; im Modell als Datei, nicht von Hand):
1. Vorlagen: `standard`; `u1` (basis `standard`, folge `standard`, `umbruch.keepNext`, `keepLines`); `u2` (basis `u1`, nur Grösse anders); `kapitel` (basis `u1`, `umbruch.seiteVorher`); `zitat2` (basis `standard`, kursiv); Zeichenvorlagen `betont` (fett) und `hervor` (kursiv). Randfälle: Vorlage mit `basis` auf nicht vorhandene Id (darf nicht abstürzen, Basis weglassen); Vorlage mit Basis auf Zeichenvorlage (Art verschieden, ignorieren); Zyklus `a`→`b`→`a` (Bibliothek darf nicht hängen).
2. Fliesstext: Überschrift `u1` genau am Seitenende (keepNext), drei Überschriften hintereinander, Absatz mit `block.umbruch.seiteVorher`, Absatz mit `keepLines` über mehrere Zeilen, Absatz mit `witwen/waisen` 1 (→ `widowControl false`), Überschrift (fett) mit Wort in `betont` (XOR → in Word **nicht** fett), `kapitel` direkt nach `u1`-Überschrift (`seiteVorher` gewinnt über `keepNext`), Absatz mit direkter Formatierung `data-fmt` (Schrift/Grösse/Farbe) in einem Absatz mit Zeichenvorlage.
3. Aufbau: (a) `doc.fluss === 'aus'`, 3 Seiten (wie früher: Behälter, `pageBreakBefore` an Seitenanfängen); (b) `doc.fluss === 'an'`, Hauptstory über 3 Seiten mit 1 Seite mit `seiteVorher`; (c) Dokument mit 2 Abschnitten (zweiter quer, eigene Kopfzeile) und einem dritten, der erbt (Umsetzung 7).
4. Freie Objekte: Textrahmen frei; Bild frei; Gruppe aus (Textrahmen + Bild + Form), ohne Drehung; Gruppe mit einem einzeln gedrehten Kind; Gruppe, deren Mitglieder in der Stapelfolge nicht nebeneinander stehen; Gruppe mit Mitgliedern vor und hinter dem Satzspiegel (`hinten` je Kind uneinheitlich); verschachtelte Gruppe nur wenn K-11b da ist.
5. Ebenen (K-08): eine ausgeblendete Ebene mit Textrahmen (darf nicht in der Datei stehen, Meldung), eine nicht druckbare.

**Was im XML stehen muss (`unzip -p datei.docx …`, `python3 -I` zum Zählen):**
- `word/styles.xml`: je eigene Vorlage `<w:style w:styleId="LW…">` mit `<w:basedOn w:val="<Id der Basis>"/>` (Eltern-Id, nicht `Normal`, ausser `standard`: `Normal`); `<w:next w:val="<Id der Folge>"/>`; `w:keepNext` und `w:keepLines` bei `u1` und den davon abgeleiteten **nur** an `u1` (Kinder erben), bei `kapitel` zusätzlich `w:pageBreakBefore`; `w:widowControl w:val="false"` nur dort, wo `witwen/waisen` 1 sind; Kind trägt **nur** abweichende `w:rPr`/`w:pPr` (z. B. `u2`: nur `w:sz`, kein `w:b`, kein `w:color`). Zeichenvorlagen: `<w:style w:type="character" w:styleId="LWZ…">` mit `w:rPr/w:b`; `w:basedOn` für Zeichenvorlagen nur, wenn das Modell es hat.
- `word/document.xml`: `<w:pStyle w:val="LW…"/>` an den Absätzen; `<w:rStyle w:val="LWZbetont"/>` am Lauf; im XOR-Fall entweder `rStyle` plus `<w:b w:val="0"/>`/`<w:b/>` wie Word es selbst ergibt (Datei von David in Word speichern lassen und vergleichen, 4.5); direkte Absatzoption `<w:pageBreakBefore/>` nur am Absatz mit `block.umbruch.seiteVorher` oder an Seitengrenzen im Behälter-Zweig; im Fluss-Zweig **kein** `w:pageBreakBefore` an Seitengrenzen ohne `seiteVorher`, also weniger als im Behälter-Zweig; `<wp:anchor behindDocument="1|0" …>` mit `relativeHeight` aus der Ebenenfolge; Gruppe als `<wpg:wgp>` mit `<a:chOff x="0" y="0"/>` und `<a:chExt>` gleich `<a:ext>` der Gruppe, Kinder `<wps:wsp>`/`<pic:pic>` mit `<a:off>` relativ zur Gruppe (Summe der Kinder-Offsets + Grösse = Gruppengrösse).
- Mehrere Abschnitte: `<w:sectPr>` je Abschnitt; erbender Abschnitt ohne `w:headerReference`; `<w:pgSz w:orient="landscape" …>` beim Querformat.
- Keine Reparaturmeldung in Word; im Formatvorlagenbereich zeigt Word «basiert auf» wie im Werkzeug.
- Regression: Datei aus `gold-alles`/`gold-60-seiten` mit `LW.docxExport.alt = true` ist **gleich** wie vor dem Umbau (Normalisierung siehe oben).

### 4.3 Testfälle X-02a (PowerPoint)
**Passende Gold-Datei:** `gold-praesentation` (auf `ma-erhalt`), **Folie 8** (`s_g00017`): zwei Formen in einer Gruppe `g_gold1` (`r_g0001a` Rechteck x 30 y 60 b 80 h 50; `r_g0001b` Rund-Rechteck x 120 y 60 b 80 h 50), dahinter ein nicht gruppiertes Rechteck und ein Bild; Titelrahmen daneben [gelesen aus `gold-praesentation.lernwerk.json`]. Erwartet für Stufe 1: ein `<p:grpSp>` mit `off = chOff = (1080000, 2160000)` und `ext = chExt = (6120000, 1800000)` EMU (30 mm, 60 mm; Breite 170 mm, Höhe 50 mm; gerechnet, nicht gemessen).
Ausserdem passt `gold-praesentation` als Regression: Folie 3 (Animationen, Absatzziele), Folien 2 bis 8 (7 Übergänge), Master, Foliennummer, Notizen, Objektkommentar.

**Was fehlt:** Gruppe mit Textrahmen und Bild im selben Verbund; Gruppen nicht nebeneinander in der Stapelfolge; Gruppe mit gedrehtem Kind; Gruppe mit Tabelle; Gruppe mit Animation; Gruppe mit Titelplatzhalter; Gruppe in Master-Elementen; verschachtelte Gruppe; Gruppe auf mehreren Folien; Folie ohne Gruppe (Regression).

**Neues Testdokument «gold-pptx-gruppen»** (nach `gold-praesentation` aufgebaut, Folien):
1. Gruppe aus Rechteck + Textrahmen (mehrere Absätze) + Bild, keine Drehung.
2. Gruppe A–B mit einem fremden Objekt X dazwischen (Stapel: A, X, B).
3. Zwei Gruppen auf einer Folie plus ein freier Rahmen davor und dahinter (Stapelfolge sichtbar).
4. Gruppe mit einem einzeln gedrehten Kind (30°) und einem gedrehten Bild (Handschrift `rot` an `p:pic`, 42:1495).
5. Gruppe, die den Titelrahmen enthält (Platzhalter; erwartet: nicht gruppiert, Meldung).
6. Gruppe mit Textrahmen, der eine Tabelle enthält (→ `p:graphicFrame` im `p:grpSp`) und einem Text mit Fläche/Linie (Deko-Formen, 42:241-246).
7. Animation (`einblenden`) auf **einem Gruppenmitglied** und eine zweite auf einem freien Rahmen; ausserdem Absatzziel auf ein Gruppenmitglied.
8. Gruppe mit Hyperlink (Sprung auf Folie) und mit Video (Medium).
9. Verschachtelte Gruppe (erst nach K-11b) und gedrehte/skalierte Gruppe (Stufe 2).

**Was im XML stehen muss (`unzip -p datei.pptx ppt/slides/slideN.xml`):**
- `grep -c '<p:grpSp>'` je Folie = Zahl der Gruppen auf der Folie (Prüffall vorher: 0 [gemessen für die Wurzel: nur `p:grpSpPr`; der Befehl `grep -c` zählt Zeilen, deshalb besser `grep -o '<p:grpSp>' | wc -l`]).
- Je Gruppe: `<p:grpSp><p:nvGrpSpPr><p:cNvPr id="…" name="…"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x y/><a:ext cx cy/><a:chOff x y/><a:chExt cx cy/></a:xfrm></p:grpSpPr> …Kinder… </p:grpSp>`; Stufe 1: `off == chOff`, `ext == chExt`, beide gleich der Umhüllenden (bei gedrehten Kindern deren umschliessendes Rechteck, nicht nur `off/ext` der Kinder).
- Kinder in Stapelfolge, Gruppe an Stelle ihres ersten Kinds; Folien ohne Gruppe: Datei **bytegleich** zum Stand vor dem Umbau (nach Normalisierung der `cNvPr id`-Reihenfolge, die ist stabil; Prüfen, dass das Einhüllen nichts anderes ändert).
- Alle `<p:cNvPr id>` der Folie eindeutig (Gruppen-Ids eingeschlossen) [Prüfung mit `python3 -I`]; `spTgt spid` in `p:timing` zeigen auf vorhandene Ids; kein `<p:ph>` innerhalb `p:grpSp`.
- `r:embed`/`r:id`/`hlinkClick` der Kinder weiter gültig (Beziehungen unverändert).
- Rundreise: `LW.pptxImport.ausBytes` (46-import-pptx.js) liest die Datei zurück; `info.gruppen` = Zahl der Gruppen, Lagen der Kinder gleich wie im Quelldokument (Toleranz ≤ 0,1 mm). Im Browser geprüft, nicht in Node (pptxtojson braucht `DOMParser` [vermutet]).
- PowerPoint öffnet ohne Reparaturmeldung; Klick auf die Gruppe wählt sie als **ein** Objekt; Verschieben bewegt alle Kinder.
- Mit `LW.pptx.ohneGruppen = true`: gleiche Datei wie heute.

### 4.4 Passen die goldenen Dokumente? (Zweig `ma-erhalt`, `werkzeuge/gold/dokumente/`)
`git show ma-erhalt:werkzeuge/gold/LIESMICH.md` gelesen; Kennzahlen und Befund der vier Dateien gelesen; `gold-praesentation` und `gold-alles` im Modell (JSON) ausgewertet.
| Datei | X-01a (Word) | X-02a (PPTX) |
|---|---|---|
| `gold-alles` | Regression für alles heutige Verhalten (alle Blocktypen, freier Textrahmen, Bild, Form, Fussnoten, Kommentare, Schutz, Kopf/Fuss). Hat **keine** Gruppe, **keine** gedrehten Rahmen, keine Zeichenvorlagen, keine `basis`-Vorlagen [gelesen: 9 Standardvorlagen, nur `rahmenJeTyp` text/bild/form]. | nicht anwendbar (Dokument) |
| `gold-60-seiten` | Regression für den Behälter-Zweig (60 Seiten, 3 «zu volle»). Für den neuen Fluss-Zweig erst nach K-03a als Eingabe für `fluss.einschalten` brauchbar. | – |
| `gold-lernpfad-probe` | Regression `lp` → `flach` (nur lesen); Fluss darf nie greifen. | `export.pptx` mit `lpExport.flach` (42:1589) nur Regression |
| `gold-praesentation` | Wort-Export einer Präsentation (Pfad `ctx.praes`, 45:886-899), Regression | **Folie 8 = die einzige vorhandene Gruppe** (Stufe 1); Rest Regression (Animationen, Übergänge, Master) |
| `probe-folien` | – | **fehlt** (nur Platzhalter-Datei) |
| echtes LS-1.05-DOCX / Dossier | **fehlt** | – |

### 4.5 Dateien, die David aus Word und PowerPoint speichern sollte
Hinweis: Word 16.115.2 auf dem Mac [gelesen e-austausch.md, GRUNDLAGEN Frage 8 laut Bauplan]. Jede Datei kurz benennen (z. B. `ref-word-…`), im Format `.docx`/`.pptx` («Speichern unter»), **ohne** nachträgliche Umformatierung. Zusätzlich je Datei in einem Satz notieren, was David getan hat. Alles ohne Hyperlinks und Fremdbilder.

**Word (für X-01a):**
- **W1 `ref-word-vererbung.docx`**: Neue Dokumentvorlage «Normal»-Basis; Absatzvorlagen «LW-A» (basiert auf *Standard*, Arial 11), «LW-B» (basiert auf «LW-A», fett 18, nächste Vorlage «LW-A», «Mit nächstem Absatz zusammen», «Absatz nicht trennen»), «LW-C» (basiert auf «LW-B», nur Grösse 14, nächste Vorlage «LW-C» selbst), «LW-D» (basiert auf «LW-B» + «Seitenumbruch davor»), «LW-E» (basiert auf «LW-A», **nur** kursiv). Je ein Absatz in jeder Vorlage. Drei Zeichenvorlagen: «LW-Fett» (fett), «LW-Kursiv» (kursiv), «LW-Rot» (Schriftfarbe). Zusätzlich: Ein Absatz in «LW-B» (fett) mit einem Wort in «LW-Fett» (**Word-Ergebnis für XOR**: ob das Wort fett oder normal erscheint, Bildschirmfoto), ein Wort in «LW-Fett» **und** direkt fett markiert, ein Wort in «LW-Fett» **und** «LW-Kursiv» nacheinander verschachtelt.
- **W2 `ref-word-umbruch.docx`**: eine Überschrift der Vorlage «LW-B» (keepNext) so, dass sie genau am Seitenende stünde; Absatz mit «Zeilen nicht trennen»; Absatz mit «Absatzkontrolle» (Witwen/Waisen) **aus**; Absatz «Seitenumbruch davor»; Absatz mit «Seitenumbruch davor» **und** «Mit nächstem zusammen» gleichzeitig. Dazu `Datei` → `Optionen` → keine Änderung.
- **W3 `ref-word-gruppe.docx`**: eine Seite (A4) mit einem Textfeld («Hallo»), einem Bild und einem Rechteck, **gruppiert** (Verankerung «Mit Seite», Textumbruch «Vor den Text» und, in einer zweiten Gruppe, «Hinter den Text»); eine Gruppe mit einem einzeln gedrehten Kind (30°); eine **verschachtelte** Gruppe (Gruppe in Gruppe); eine Gruppe, die in der Grösse nachträglich **gezogen** wurde (damit `chExt ≠ ext` sichtbar wird). Dazu eine Datei mit dem Bild mit Alternativtext («Bild A») im Gruppenkind. Zweck: sehen, wie Word `wp:anchor`, `wpg:wgp`, `a:chOff/a:chExt`, `mc:AlternateContent`, `relativeHeight` und die Kind-Ids selbst schreibt.
- **W4 `ref-word-abschnitte.docx`**: drei Abschnitte («Abschnittsumbruch nächste Seite»); der zweite im Querformat und mit eigener Kopfzeile («Teil 2»), der dritte mit «Mit vorheriger verknüpfen» (erbt); dazu «Erste Seite anders» im ersten. Zweck: `w:sectPr`, `w:headerReference`, `w:titlePg`.
- **W5 `ref-word-ebenen-z.docx`**: drei überlappende Formen/Bilder, die mit «Eine Ebene nach vorn/hinten» und «hinter den Text» in einer bekannten Stapelfolge stehen. Zweck: `relativeHeight` gegen unsere `zIndex 1000 + i` (45:911).
- Wenn möglich zusätzlich: **W6** dieselbe Datei, **aus dem Lernwerkzeug exportiert** und von David in Word geöffnet und **neu gespeichert**: zeigt, was Word beim Öffnen ergänzt oder repariert (Gegenüber zu W1 bis W3).

**PowerPoint (für X-02a):** 16:9 (13,333 × 7,5 Zoll = 338,67 × 190,5 mm), Standardlayout «Leer».
- **P1 `ref-pptx-gruppe-einfach.pptx`**: Folie 1: Rechteck, Textfeld (mit 2 Absätzen) und Bild, **gruppiert**, nicht gedreht, nicht skaliert. Folie 2: zwei Gruppen nebeneinander und davor/dahinter je ein freies Rechteck. Folie 3: Gruppe A–B mit einem Objekt X **dazwischen** in der Stapelfolge, vor und nach dem Gruppieren speichern (zwei Dateien) — zeigt, wie PowerPoint die Stapelfolge beim Gruppieren umordnet.
- **P2 `ref-pptx-gruppe-gedreht.pptx`**: Gruppe um 30° gedreht; Gruppe mit gedrehtem Kind; Gruppe mit gespiegeltem Kind (horizontal); Gruppe, deren Grösse mit der Maus **geändert** wurde (Schrift bleibt gross, damit `chExt ≠ ext`); verschachtelte Gruppe (Gruppe in Gruppe), die äussere gedreht. Zweck: Werte von `rot`, `flipH`, `off/ext/chOff/chExt` bei Stufe 2.
- **P3 `ref-pptx-gruppe-sonderfaelle.pptx`**: Gruppe mit **Tabelle** (PowerPoint erlaubt das nicht immer; wenn nicht: Hinweis aufschreiben), Gruppe mit Video oder Ton, Versuch, den **Titelplatzhalter** mit einem Rechteck zu gruppieren (Fehlermeldung abschreiben), Gruppe mit Hyperlink (Sprung auf Folie 1), Gruppe mit Alternativtext («Gruppe A») und «Als dekorativ markieren», Gruppe mit Animation «Einblenden» **auf der Gruppe**, danach ein Kind der Gruppe anklicken: ob eine eigene Animation möglich ist (Hinweis aufschreiben).
- **P4 `ref-pptx-aus-lernwerkzeug.pptx`**: die vom Werkzeug exportierte Datei (nach X-02a) in PowerPoint **öffnen** (Reparaturmeldung ja/nein, Bildschirmfoto), dann unverändert **neu speichern**; zeigt, was PowerPoint am `p:grpSp` korrigiert.
- Alle Dateien mit **«Datei → Speichern unter»** (nicht Exportieren), damit die Standard-XML-Schreibweise entsteht.

### 4.6 Wer vergleicht und wie
- `python3 -I` Skript im Scratchpad: Zählt in David-Dateien und Werkzeug-Dateien die Elemente (`w:basedOn`, `w:next`, `w:keepNext`, `w:keepLines`, `w:pageBreakBefore`, `w:widowControl`, `w:rStyle`, `wpg:wgp`, `a:chOff`, `p:grpSp`) und listet die Attribute von `a:xfrm`. Ausgabe als Tabelle «Referenz | Werkzeug | gleich?». Nur Struktur und Zahlen, keine Schönheit.

---

## 5. Risiken und offene Fragen für David

**Fragen (Entscheid nötig):**
1. **Reihenfolge:** X-02a Stufe 1 und der Gruppenteil von X-01a brauchen **kein** K-11 (das heutige `rahmen.gruppe` reicht, s. 3.3). Soll das **vor** K-11 gebaut werden (Vorteil: früh brauchbar; Nachteil: Datenmodell der Gruppen ändert sich später mit K-11b, die Exporte müssen dann nachgeführt werden)? Empfehlung: ja, mit Hinweis im Schritt.
2. **Gruppe und Animation:** Darf eine Animation, die auf ein einzelnes Gruppenmitglied zeigt, in PowerPoint die Gruppe als ganze animieren (Verhalten ändert sich), oder soll diese Gruppe **aufgelöst** exportiert werden (Meldung «Gruppe in PowerPoint aufgelöst, weil ein Mitglied eine eigene Animation hat»)? Absatzziele (`a.absatz`) in Gruppenkindern gehen sicher nicht.
3. **Titelplatzhalter in Gruppen:** Gruppen, die den Titelrahmen enthalten, flach lassen (Meldung)? Empfehlung ja.
4. **Gruppen im Word-Export bei Präsentationen:** Folien erscheinen in Word heute als Bilder in Lesereihenfolge (45:886-899); Gruppen dort flach lassen (heutiges Verhalten)? Empfehlung ja.
5. **Gruppen mit Mitgliedern auf beiden Seiten des Satzspiegels (Word):** Eine Gruppe kann in Word nur **hinter** oder **vor** dem Text stehen (`behindDocument`), nicht beides. Welche Regel? Empfehlung: Stellung des untersten Kinds, Meldung.
6. **Mehrere Zeichenvorlagen am selben Lauf (K-05c):** Word kennt `w:rStyle` einmal je Lauf. Soll das Werkzeug die zweite Vorlage als direkte Formatierung ausschreiben (Eigenschaften der zweiten ausgelöst), oder verbietet K-05c die Verschachtelung? Entscheid gehört in K-05c, nicht X-01a.
7. **Zeichenabbildung der Optionen:** `umbruch.witwen` und `umbruch.waisen` mit unterschiedlichen Zahlen sind in Word nur als «Absatzkontrolle» an/aus abbildbar (Mindestens bei beiden ≥ 2: an; bei 1: aus). Reicht das?
8. **Dokumentschalter für den Rückweg:** `LW.docxExport.alt` und `LW.pptx.ohneGruppen` nur im Code (Konsole), oder als sichtbarer Schalter im Exportdialog? Empfehlung: nur Code, wie `animationenSchreiben`.
9. **David soll die Dateien W1 bis W5 und P1 bis P4 (4.5) liefern.** Ohne sie bleibt die Abnahme «in Word/PowerPoint geöffnet» **ungeprüft** [nicht geprüft] (X-01a Prüfpunkte (a), (b); X-02a Prüfpunkte (c), (d)).

**Risiken:**
- **R1 (hoch, Schnittstelle K-01b):** Die JSON-Klone in den Exporten verlieren den Getter `rahmen.bloecke` (0.6). Fehlerbild: leere Rahmen, aber **kein** Fehler. Gegenmassnahme: nach jedem Klon `ansichtAnbringen`, und je ein Test, der ein Story-Dokument exportiert und die Absatzzahl in `document.xml` zählt. Gilt für beide Exporte.
- **R2 (hoch, Word Gruppen):** Bildkinder verlieren Position (Handgriff nötig), Alternativtext, Link, «dekorativ» und `cNvPr id`; für die Barrierefreiheit ist das ein Rückschritt gegenüber dem heutigen Einzelbild (`objektBild` schreibt `altText`, `decorative`, `link`, 45:840-845). Gegenmassnahme: Alternativtext der Kinder am Gruppenanker sammeln («Gruppe: …») und in einer Meldung nennen, oder Gruppen mit Bildern mit Alt-Text vorerst aufgelöst exportieren (David entscheiden lassen).
- **R3 (mittel, Word):** `WpgGroupRun` ist von der Bibliothek als veraltet markiert (`docx.iife.js:7693`); der empfohlene Ersatz `ShapeGroupRun` ist im eingebauten Bundle nicht enthalten (0.1). Aktualisieren der Bibliothek ist nicht vorgesehen und erfordert Rückfrage (CLAUDE.md: nichts installieren). Gruppe in Word skaliert nie (`chExt = ext`), Stufe 2 für Word nicht erreichbar; nur Drehung/Spiegelung der Gruppe (`rot`, `flip` vorhanden).
- **R4 (mittel, beide):** Gruppenmitglieder können in `seite.rahmen` nicht benachbart stehen (3.2 K-11). Das Einhüllen verändert dann die Stapelfolge fremder Objekte (Objekt X zwischen A und B wandert hinter/vor die Gruppe). Gegenmassnahme: vor dem Einhüllen prüfen und bei Lücke «Gruppe aufgelöst, weil Objekte dazwischenliegen» melden, oder K-11 sorgt dafür, dass Gruppen in der Stapelfolge zusammenhängen.
- **R5 (mittel, PPTX):** Umhüllende aus XML-Regex: Kinder mit `rot` (Rahmen und Pics), Tabellen als `p:graphicFrame` mit `p:xfrm` (nicht `a:xfrm`), Linien (`h=0`, 42:743), Medien. Rotierte Kinder: umschliessendes Rechteck nötig (R. 4.3). Abweichungen von wenigen EMU sind unproblematisch, weil `chOff=off` und `chExt=ext` die Abbildung zur Identität machen; PowerPoint rechnet die Gruppe beim Bearbeiten neu [vermutet].
- **R6 (mittel, PPTX):** Die Gruppe verändert die Zuordnung `formen[rahmenId]`: Animationen auf Mitglieder (B9) und die Absatzziele (1380-1387) zeigen auf Kind-Ids. PowerPoint kann bei `spTgt` auf ein Gruppenkind die Datei als beschädigt melden [vermutet]. Regel aus Frage 2 vor dem Bau festlegen.
- **R7 (mittel, Word Vererbung):** Wenn nur die Abweichung zum Elternstil geschrieben wird, hängt das Aussehen der Datei von der **Auflösung** in K-05a ab. Jede Abweichung zwischen `LW.vorlageWerte` und Word-Vererbung (z. B. `fett:false` beim Kind gegen `fett:true` beim Elternstil muss als `<w:b w:val="0"/>` geschrieben werden, nicht weggelassen) bricht die Darstellung. Test: Kind-Vorlage setzt fett ab (`fett:false` gegen `true` im Eltern): `<w:b w:val="0"/>` muss im Kind stehen. Heute schreibt `vorlageEigenschaften` immer `bold: !!v.fett` (45:304), daher gäbe der Vergleich gegen die Elternwerte bei **jedem** Kind ein `bold`/`italics`, wenn man nicht vergleicht [gelesen].
- **R8 (mittel, Fluss-Strom):** Freie Objekte in Word sind an den ersten Absatz «ihrer Seite» gebunden (45:1111). Im Fluss-Strom gibt es diese Seitengrenze in Word nicht mehr (Word bricht selbst um, Arial statt Inter, andere Zeilenlängen); Anker auf den Absatz, der im Werkzeug am Seitenanfang steht, steht in Word auf einer anderen Seite. Kopf-/Fusszeile und Seitenzahlen verschieben sich analog. Ohne Lösung nur Behälter-Zweig verwenden und den Fluss-Strom als «später» ausweisen, oder nur Dokumente **ohne freie Objekte** im Fluss-Zweig exportieren.
- **R9 (niedrig, Word):** `styleId` kann kollidieren (`u_1`/`u1` → `LWu1`, 45:77). Bei `basedOn` auf eine kollidierende Id entsteht ein falscher Elternstil. Test mit zwei solchen Ids.
- **R10 (niedrig):** Bauplan `e-austausch.md` X-01a Prüffall verlangt `w:keepNext` «nur bei Überschriften» im Ist-Stand; das ist falsch (0.4). Beim Prüffall «vorher» also: 0 `w:keepNext` in `styles.xml`.
- **R11 (niedrig):** Konfliktdateien: X-01a und X-02a berühren nur `45-export-word.js` und `42-export-pptx.js`; `59-lp-export.js` (`flach`) liefert die Eingabe und ist durch M-04 bis M-07 belegt (e-austausch.md 4.2).

---

## 6. Wo ich nachgemessen habe (Probeskripte im Scratchpad, nicht im Repository)
- `/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/d/probe-docx.js` und `probe-docx2.js`: laden `neu/lib/docx.iife.js` in ein `vm`, bauen ein Dokument mit Stilen (`basedOn`, `next`, `keepNext`, …), Zeichenvorlage und einer `WpgGroupRun` mit Textfeld- und Bildkind, packen mit `D.Packer.toBuffer`, lesen `styles.xml` und `document.xml`. Ergebnisse: `ShapeGroupRun` und `LinkedTextBox` nicht vorhanden; `Normal` vorhanden; `wpg:wgp`-Aufbau; Offset-Verhalten (Bild nur nach Handgriff).
- `/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/d/probe-pptx.js`: lädt `neu/lib/jszip.min.js` und `pptxgen.bundle.js` in ein `vm`, baut eine Folie mit Form (gedreht), Textfeld und Tabelle, liest `slide1.xml`. Ergebnis: doppelte `cNvPr id` bei Tabellen, `p:xfrm` bei Tabellen, `rot` in 60000stel Grad.
- Ausgabedateien: `…/scratchpad/d/probe/styles.xml`, `document.xml`, `slide1.xml`.
- Weitere Nachprüfungen mit `grep`: Zeilenangaben in den Tabellen 1.2 und 2.2; Zählung der Bibliothekstreffer in 1.3.
- **Nicht** gemessen und nicht geprüft: ob Word oder PowerPoint die erzeugten Konstrukte akzeptieren (Reparaturmeldung), Verhalten von `wpg:wgp` mit Textfeldern in Word, Reihenfolge der Stile in `styles.xml`, `pptxtojson`-Verhalten bei Gruppen (nur Quelltext), Verhalten von LibreOffice. Nichts wurde im Browser ausgeführt.
- Die Gold-Dokumente wurden mit `git show ma-erhalt:…` gelesen (nicht ausgecheckt); `SHA256SUMS` und Skripte nicht ausgeführt.
