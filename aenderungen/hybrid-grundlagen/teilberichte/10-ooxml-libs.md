# Bericht 10: OOXML-Bibliotheken (Open-XML-SDK, dolanmiu/docx, PptxGenJS)

Stand der Recherche: 2026-11-28. Nur lesend (curl auf raw.githubusercontent.com, WebFetch auf github.com). Nichts gespeichert, nichts installiert, kein Code kopiert.

## Fehlgeschlagen / übersprungen / ungelesen
- unpkg.com: Host nicht aufloesbar (WebFetch ENOTFOUND; curl: 403 Proxy). cdn.jsdelivr.net und data.jsdelivr.com: curl Code 000. npmjs.com: WebFetch 403. Folge: Dateiliste und Grösse von docx/dist sowie die Frage, ob die veröffentlichte npm-Version (nicht nur master) `layout`, `shapes` und die Textfluss-Datei enthält, sind [nicht geprüft]. unpkg.com müsste in den Netz-Einstellungen freigegeben werden.
- github.com/.../tree/... per curl gesperrt; Ordnerlisten nur über WebFetch (Zusammenfassung durch Hilfsmodell, jeweils mit Hinweis «View all files», also evtl. unvollständig).
- Open-XML-SDK: C#-Dateien unter `generated/` nicht einzeln gelesen (Verzeichnis nur teilweise sichtbar). Stattdessen die Schema-JSON unter `data/schemas/` gelesen, aus denen der Code erzeugt wird. [nicht geprüft]: die erzeugten .cs-Dateien selbst.
- Nicht gelesen: gesamte Testsuiten, Docs/Wiki aller drei Projekte, PptxGenJS-Demos.
- dolanmiu/docx: nur master (Version laut package.json 9.16.1) gelesen, keine Tags/Releases; nicht geprüft, ob 9.16.1 auf npm liegt.
- Nur stichprobenartig gelesen: dolanmiu/docx `src/layout/paginate.ts` (6200 Zeilen, nur Kopf Z. 1-40), `read-docx.ts` (286 Zeilen, nur Z. 1-40).

## Prüfung des Vorbefunds «dolanmiu/docx, src/layout/ (paginate.ts, read-docx.ts)»
**Der Vorbefund stimmt, und die Vermutung «Generator ohne Layout» ist für master widerlegt.**
- Default-Branch ist `master` [gelesen: github.com/dolanmiu/docx, Code-Seite; raw `.../master/package.json` = 200, `.../main/...` = 404].
- `src/` enthält die Ordner bibliography, charts, compound-file, embedded-files, export, file, html, layout, macros, math, patcher, shapes, tests, text-layout, util, watermarks [gelesen: github.com/dolanmiu/docx/tree/master/src, via WebFetch].
- `src/layout/` enthält u. a. paginate.ts, read-docx.ts, layout-document.ts, estimate-page-numbers.ts, floating-drawings.ts, text-frames.ts, vml-drawings.ts, measure-width.ts, column-widths.ts (40 Einträge) [gelesen: .../tree/master/src/layout]. Alle abgerufen mit HTTP 200: raw .../master/src/layout/paginate.ts (6200 Zeilen), read-docx.ts (286 Zeilen) [gemessen: curl + wc -l].
- `src/layout/paginate.ts` Z. 1-19: Kopfkommentar «Lays out a document's pages as Word does, to find the page each bookmark starts on», mit Spalten, Zeilenumbruch, Widow/Orphan, Fussnoten, Tabellenzeilen über Seiten [gelesen: raw master].
- `src/layout/read-docx.ts` Z. 1-7: liest eine .docx (geparst) in die Struktur, aus der Seiten gelegt werden [gelesen]. `src/layout/index.ts` Z. 1-8: Modul `docx/layout`, «lays out a document's pages as Word does, to write the page numbers of its tables of contents...» [gelesen].
- package.json Z. 60-69 und 125-127: eigener Export `./layout` (dist/layout.mjs / .cjs); Z. 146 Build-Schritt `--mode layout` [gelesen].
- Einschränkung: Das ist ein Layout zur Seitenzahl-/TOC-Berechnung (liefert Zeilen mit x, y, Breite, Höhe: `layout-document.ts` Z. 12-55 [gelesen]), kein Editor-Renderer. Das Layout ist neu und liegt auf master; ob es in einer npm-Version liegt: [nicht geprüft].

## 1. dotnet/Open-XML-SDK
- Default-Branch `main`; Lizenz MIT [gelesen: raw main/README.md Z. 114-116; main/LICENSE Z. 1 «The MIT License (MIT)»]. CHANGELOG: neueste gesehene Version 3.4.1 vom 2026-01-06 [gelesen: raw main/CHANGELOG.md Z. 8].
- Top-Ordner: data, docs, gen, generated, samples, src, test [gelesen: WebFetch github.com/dotnet/Open-XML-SDK].
- Klassen entstehen aus JSON-Schemas in `data/schemas/` (Quellgenerator `gen/`, Ausgabe `generated/` [gelesen, Ordnerlisting teilweise]).
- Verkettete Textfelder: `data/schemas/schemas_microsoft_com_office_word_2010_wordprocessingShape.json` Z. 657-659: Klasse `LinkedTextBox` für `wps:linkedTxbx`, Office2010; Attribute `id` (Property `Id`, UInt16, Pflicht) und `seq` (Property `Sequence`, UInt16, Pflicht) Z. ~665-685 [gelesen, main]. Das ist Word-2010-Wordprocessing-Shape, nicht das alte VML-`w10:`; zum VML-Weg `v:textbox` mit `inset`-Verkettung (`next`/`previous`-Attribute) [nicht geprüft].
- Textfeldinhalt: `schemas_openxmlformats_org_wordprocessingml_2006_main.json` Z. 23005: Klasse `TextBoxContent` für `w:txbxContent`, «Rich Text Box Content Container» [gelesen, main].
- Gruppen Word: `schemas_microsoft_com_office_word_2010_wordprocessingGroup.json` Z. 18-22: `wpg:cNvGrpSpPr`, `wpg:grpSpPr` [gelesen].
- Gruppen DrawingML: `schemas_openxmlformats_org_drawingml_2006_main.json` Z. 10945 `ChildOffset` (`a:chOff`), Z. 11025 `ChildExtents` (`a:chExt`), Z. 15859 `TransformGroup` (`a:xfrm` mit Offset, Extents, ChildOffset, ChildExtents als Properties, Z. 15885-15904) [gelesen, main].
- Gruppen PowerPoint: `schemas_openxmlformats_org_presentationml_2006_main.json` Z. 10337 `GroupShape`, Z. 10596 `GroupShapeProperties` (`p:grpSpPr`), Z. 10262 Verweis `a:CT_GroupShapeProperties/p:grpSpPr` [gelesen; Zuordnung der Zeile 10596 zur p- statt a-Datei [vermutet]: die beiden grep-Treffer waren nicht eindeutig getrennt].
- Pakete (WordprocessingDocument/PresentationDocument): [nicht geprüft] (nur .cs, nicht gelesen).
- Nutzen für den Editor: Referenz (Elementnamen, Attribute, Pflichtfelder, Reihenfolge der Kinder) als Schema-Nachschlagewerk; als Code unbrauchbar (C#/.NET, nicht ES5, nicht einbettbar) [vermutet, aus Sprache].

## 2. dolanmiu/docx (master, package.json Version 9.16.1, Lizenz MIT [gelesen: package.json Z. 3, 189])
- Bauweise: TypeScript, `"type": "module"`, `main` = `dist/index.umd.cjs`, `module` = `dist/index.mjs` (package.json Z. 5-7); vite.config.ts Z. 53: `target: "es2015"`, Z. 76: Formate `iife, es, cjs, umd`, `minify: false` (Z. 52) [gelesen]. Es gibt also ein UMD/IIFE-Bündel, aber **nicht ES5**; ein Einbetten als Skript in eine Datei würde ES2015+ Syntax enthalten (in modernen Browsern ok, mit ES5-Editorcode mischbar, sofern Zielbrowser modern) [vermutet]. Laufzeit-Abhängigkeiten: u. a. `nanoid` (package.json Z. 186, Rest nicht gesehen); Grösse des Bündels [nicht geprüft] (unpkg gesperrt).
- Dokumentmodell: `src/index.ts` Z. 39 `export { File as Document }`; Section/Paragraph/TextRun/Table/Numbering/Styles unter `src/file/index.ts` Z. 13-39 [gelesen]. Schreiben als Baum von XmlComponent-Objekten, Ausgabe via Packer (Z. 31 Beispiel).
- Textfelder: `src/file/textbox/textbox.ts` Z. 1-60: `Textbox` baut `w:pict` + `v:shape` + `v:textbox` + `w:txbxContent` (VML), mit Stil für Position/Grösse/Umfluss (`wrapStyle: "square"`, Z. 84) [gelesen]. `shape/shape.ts` Z. 106: `mso-fit-shape-to-text:t` [gelesen].
- Verkettete Textfelder: **ja, in master**. `src/shapes/drawing/text-flow.ts` Z. 1-5: «Text that flows from one shape to the next (`wps:txbx` with an `id`, and `wps:linkedTxbx`)»; Z. 38-39 Id = Index des Flusses (ab 1), Sequence = Position; Z. 41-52 erste Form schreibt `wps:txbx id=` mit `w:txbxContent`; Z. 53-56 weitere Formen schreiben `wps:linkedTxbx id= seq=` (seq ab 1, da die erste Form 0 hat) [gelesen: raw master]. Die Zuordnung Text zu Form 1 ist also: Text nur in der ersten Form, Folgeformen ohne Inhalt.
- Gruppen (Word): `src/shapes/shape-group-run.ts` Z. 95 `ShapeGroupRun` (Z. 16-17 childOffset/childExtent aus Bounding Box in EMU, Z. 31-36 `createShapeGroup`, Kinder als `wpg:grpSp`); `src/shapes/drawing/shape-group.ts` Z. 4-19: `a:chOff`/`a:chExt` in `a:xfrm`, Kommentar Z. 9 «children are positioned in the rectangle chOff/chExt, which Word scales to fit the group's extent» [gelesen].
- Rotation/Spiegelung: `src/shapes/shape-drawing.ts` Z. 63, 93, 205-206 (rotation in Grad, flip) [gelesen].
- Ankerobjekte mit Umfluss: `src/file/drawing/anchor/anchor.ts` Z. 7-21 (Wrap square/tight/through/topAndBottom/none; Aufzählung in `text-wrap/text-wrapping.ts` Z. 13-27) [gelesen].
- Stile: `src/file/styles/style/style.ts` Z. 86 `basedOn`, Z. 173-174 schreibt `w:basedOn` (nicht wenn gleich der eigenen Id), Z. 178 `w:next`; `styles.ts` Z. 34-42 Absatz- und Zeichenstile, Z. 48-53 Schreibreihenfolge docDefaults, latentStyles, Stile; Z. 116 Wurzel `w:styles` [gelesen].
- Ausserdem: patcher (Vorlagen patchen), compound-file, html, math, charts (`src/` Ordnerliste) [gelesen: nur Namen].
- Layout/Seitenzahlen: siehe Prüfung des Vorbefunds.
- Passt zum Editor? Nur als Referenz für XML-Struktur (Elementfolge, Attributnamen, Textfluss-Id/Seq-Logik, chOff/chExt). Als Einbettung: gross (viele Module), ES2015+, Browser-/Node-Build vorhanden, aber Editor hat schon eigenen Word-Export; ein zweites Schreibsystem brächte Doppelpflege [vermutet]. Konzept «Textfluss: Text nur in erster Form, Folgeformen mit id+seq» ist direkt übertragbar.

## 3. gitbrent/PptxGenJS (master)
- Version auf master: 4.0.1, Lizenz MIT [gelesen: package.json Z. 3, 10]. Eingebaut im Editor: 3.12.0 (vom 2023-03-19, CHANGELOG Z. 56). Dazwischen nur 4.0.0 (2025-05-04) und 4.0.1 (2025-06-25) [gelesen: CHANGELOG.md Z. 8, 21]. Änderungen: `textDirection` (vertikaler Text), `exports`-Feld, jszip ^3.10.1, Fix defineSlideMaster-Wiederverwendung (#406), Auto-Paging-Fixes. Keine Gruppen-Funktion erwähnt (Suche «group|grpSp» in CHANGELOG-Zeilen 1-75 und README: kein Treffer).
- **Gruppen (grpSp): nein.** `src/gen-xml.ts` enthält `grpSp` nur Z. 101-103 (leere Wurzelgruppe `p:nvGrpSpPr/p:grpSpPr` mit chOff/chExt 0 im spTree) und in den Notes-Vorlagen (Z. 1590, 1600) [gelesen/gemessen: grep]. Kein Objekt-Typ «Gruppe» in `core-interfaces.ts`/`gen-objects.ts` (Suche grpSp: kein Treffer dort) [gemessen: grep]. Gilt für 4.0.1; für 3.12.0 [vermutet] identisch (Wurzelgruppe war schon in 3.x üblich), nicht geprüft.
- Platzhalter/Folienmaster: `src/pptxgen.ts` Z. 742 `defineSlideMaster(props)` (Titel Pflicht); `gen-xml.ts` Z. 390, 423, 572, 681 Platzhalter (`genXmlPlaceholder`); `gen-objects.ts` Z. 455, 1021, 1127 [gelesen].
- Textautofit: `core-interfaces.ts` Z. 1014 `fit?: 'none' | 'shrink' | 'resize'`; `gen-xml.ts` Z. 1103-1109: shrink erzeugt `<a:normAutofit/>` ohne fontScale (Kommentar Z. 1106: PowerPoint rechne fontScale erst beim Ändern der Grösse selbst), resize erzeugt `<a:spAutoFit/>`, none nichts. Veraltete Optionen `shrinkText`, `_bodyProp.autoFit` Z. 1113-1118 [gelesen].
- Rotation/Spiegelung: `gen-xml.ts` Z. 153-155: `flipH="1"`, `flipV="1"`, `rot=` aus `rotate` [gelesen].
- Verkettung gibt es in PPTX nicht [vermutet, ohne Beleg im Code; bekannt aus der Spezifikation `linkedTxbx` nur in Word]. PptxGenJS hat keinen Ansatz dafür.
- Was fehlt für das Ziel: Gruppen (p:grpSp mit eigener xfrm/chOff/chExt, geschachtelt), Z-Reihenfolge und Gruppen-IDs, verknüpfte Rahmen; berechnetes fontScale bei Autofit [belegt: Kommentar Z. 1106].
- Passt zum Editor? Der Editor hat 3.12.0 eingebettet; ein Update auf 4.0.1 ist klein (Änderungen siehe oben) und bringt keine Gruppen. Gruppen müssten selbst erzeugt werden: entweder XML-Nachbearbeitung der erzeugten Folien-XML mit JSZip (das ist ohnehin eingebaut) oder eigener Export [vermutet].

## Tabelle

| Wunsch | Quelle mit Adresse | Idee | passt? | Lizenz | Zeichen |
|---|---|---|---|---|---|
| Verkettete Textrahmen nach Word schreiben | docx `src/shapes/drawing/text-flow.ts` Z. 38-56 (master); SDK `data/schemas/schemas_microsoft_com_office_word_2010_wordprocessingShape.json` Z. 657-685 | Text nur in Form 1 (`wps:txbx id`), Folgeformen `wps:linkedTxbx id seq`; Id pro Fluss ab 1 | ja (Konzept), Code nicht übernehmen | MIT / MIT | [gelesen] |
| Gruppen nach pptx | SDK `presentationml_2006_main.json` Z. 10337, 10596; `drawingml_2006_main.json` Z. 10945, 11025, 15859 | `p:grpSp` mit `grpSpPr/xfrm` und `chOff`/`chExt` = Bounding Box der Kinder (docx macht es für Word genauso, `shape-group.ts` Z. 9, `shape-group-run.ts` Z. 16-17) | ja | MIT | [gelesen] |
| Gruppen in PptxGenJS | `src/gen-xml.ts` Z. 101-103 (nur Wurzel) | fehlt; nachrüsten per XML-Nachbearbeitung | Lücke | MIT | [gemessen] |
| Formatvorlagen mit basedOn | docx `src/file/styles/style/style.ts` Z. 86, 173-178; `styles.ts` Z. 34-53 | `w:basedOn`, `w:next` schreiben; Reihenfolge docDefaults, latentStyles, Stile | ja (Konzept) | MIT | [gelesen] |
| Ankerobjekte mit Umfluss | docx `src/file/drawing/anchor/anchor.ts` Z. 7-21, `text-wrap/text-wrapping.ts` Z. 13-27 | `wp:anchor` + wrapSquare/Tight/Through/TopAndBottom/None | ja (Konzept) | MIT | [gelesen] |
| Word-Textfeld klassisch | docx `src/file/textbox/textbox.ts` Z. 42-55 (VML) | VML-Weg nur für alte Leser; DrawingML (`wps`) für Textfluss nötig | teils | MIT | [gelesen] |
| Seitenlayout/Umbruch als Referenz | docx `src/layout/paginate.ts` Z. 1-19, `layout-document.ts` Z. 12-55 | nur Konzepte (Spalten, Widow/Orphan, Fussnoten); 6200 Zeilen TS, kein ES5 | nein (Einbetten), ja (Nachlesen) | MIT | [gelesen, Kopf] |
| Folienmaster/Platzhalter | PptxGenJS `src/pptxgen.ts` Z. 742; `gen-xml.ts` Z. 390 ff. | schon in 3.12.0 vorhanden | ja | MIT | [gelesen] |
| Text-Autofit | PptxGenJS `gen-xml.ts` Z. 1103-1109 | `normAutofit` ohne fontScale: Editor sollte eigenes fontScale berechnen und schreiben, sonst schrumpft nur PowerPoint beim Bearbeiten | Lücke | MIT | [gelesen] |
| Drehen/Spiegeln | PptxGenJS `gen-xml.ts` Z. 153-155 | vorhanden | ja | MIT | [gelesen] |
| PptxGenJS-Update 3.12.0 auf 4.0.1 | CHANGELOG.md Z. 8-55 | nur Fehlerbehebungen, `textDirection`; keine Gruppen | optional | MIT | [gelesen] |
| docx als Bibliothek einbetten | package.json Z. 5-7; vite.config.ts Z. 52-76 | UMD vorhanden, aber ES2015, Grösse unbekannt | eher nein | MIT | [gelesen]; Grösse [nicht geprüft] |

## Die 6 wichtigsten Aussagen
1. Der Vorbefund stimmt: `src/layout/` mit `paginate.ts` (6200 Z.) und `read-docx.ts` (286 Z.) existiert auf dem Default-Branch `master` von dolanmiu/docx (raw master/src/layout/..., HTTP 200; Ordnerliste github.com/dolanmiu/docx/tree/master/src/layout). [gelesen/gemessen]
2. dolanmiu/docx schreibt verkettete Textfelder: `src/shapes/drawing/text-flow.ts` Z. 41-56, Text nur in der ersten Form, Folgeformen `wps:linkedTxbx` mit `id` und `seq`. [gelesen, master]
3. Open-XML-SDK kennt `LinkedTextBox` (`wps:linkedTxbx`, Attribute `Id`, `Sequence`, beide Pflicht): `data/schemas/schemas_microsoft_com_office_word_2010_wordprocessingShape.json` Z. 657-685; Gruppen: `TransformGroup` mit `ChildOffset`/`ChildExtents` in `schemas_openxmlformats_org_drawingml_2006_main.json` Z. 15859, 15896-15904. Lizenz MIT. [gelesen, main]
4. PptxGenJS hat keine Gruppen: `grpSp` kommt in `src/gen-xml.ts` nur in der leeren Wurzelgruppe Z. 101-103 vor; master ist 4.0.1, Eingebettetes 3.12.0, die Änderungen dazwischen (CHANGELOG Z. 8-55) betreffen keine Gruppen. [gemessen/gelesen]
5. PptxGenJS-Autofit `shrink` schreibt `<a:normAutofit/>` ohne `fontScale` (`gen-xml.ts` Z. 1106-1108), `resize` schreibt `<a:spAutoFit/>`; ein berechnetes Schrumpfen müsste der Editor selbst schreiben. [gelesen]
6. docx baut als ES2015-Bündel (UMD/IIFE/ES/CJS, vite.config.ts Z. 53, 76), nicht ES5, mit vielen Modulen; Grösse nicht prüfbar (unpkg/jsDelivr/npm gesperrt). Für den Editor sinnvoll als Konzept-Vorlage (basedOn, Wrap-Typen, chOff/chExt, Textfluss-Id/Seq), nicht als Einbettung. [gelesen; Grösse nicht geprüft]
