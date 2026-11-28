# Recherchebericht: Wie funktionieren Word, PowerPoint und InDesign bei Architektur, Code und Oberfläche?

Stand: 28.11.2026. Nur Recherche: nichts gebaut und am Editor nichts geändert.
Zweck: Grundlage für einen Bauplan, mit dem ein bestehender ES5-Browser-Editor zu einem Hybrid aus Word, PowerPoint und InDesign wird.

## Lesehilfe

**Zeichen** (gelten für jede Aussage):
- **[gemessen]**: selbst ausgeführt und das Ergebnis gesehen.
- **[gelesen]**: mit Adresse belegt (URL; beim PDF Abschnitt und Seite; beim Code Datei und Zeile).
- **[vermutet]**: Schlussfolgerung, mit Grund.
- **[nicht geprüft]**: weder gelesen noch gemessen.

**Wer hat was gelesen.** Gelesen haben elf Subagenten. Ich, der Orchestrator, habe die Teilberichte zusammengeführt und die wichtigsten Stellen selbst nachgeprüft. Diese Stellen tragen den Zusatz **(nachgeprüft)**. Alle übrigen [gelesen] stammen von einem Subagenten und sind von mir nicht einzeln nachgelesen. Die Teilberichte mit allen Einzelheiten liegen im Repository unter `aenderungen/recherche-teilberichte/` (Abschnitt 1.6).

**Seitenzahlen ECMA-376 Teil 1:** Angegeben ist immer die **gedruckte** Seitenzahl. Die PDF-Seite ist um 10 höher [gemessen vom Word-Agenten; von mir bei §20.4.2.34 bestätigt: gedruckt 3146].

**Adresskürzel:**
- `RAW:owner/repo/branch/pfad` = `https://raw.githubusercontent.com/owner/repo/branch/pfad`
- `ML:` = `https://learn.microsoft.com/en-us/`
- `SMS:` = `https://support.microsoft.com/en-us/`
- `UXP:` = `https://developer.adobe.com/indesign/uxp/dom/api/`
- `HX:` = `https://helpx.adobe.com/indesign/`

**Fachwörter** werden beim ersten Vorkommen kurz erklärt.

---

## 1. Fehlgeschlagen, übersprungen, ungelesen

### 1.1 Fehlgeschlagen

1. **Die IDML-Spezifikation und das IDML Cookbook von Adobe sind nicht erhältlich.** Alle bekannten adobe.com-Adressen geben HTTP 404 [gemessen, InDesign-Agent]:
   - `wwwimages.adobe.com/.../sdk/cs6/idml/idml-specification.pdf`, `.../idml-cookbook.pdf`
   - die Variante `cs55-docs`
   - die Umleitung auf `wwwimages2.adobe.com/content/dam/cc/en/devnet/indesign/...`

   Kein PDF geladen. Teil 4C (Dateiformat IDML) stützt sich deshalb auf **zusätzliche** Quellen: den IDML-Importer von Scribus und echte IDML-Dateien aus offenen Projekten, siehe 4C.
2. **Die Plug-in-SDK-Dokumentation von InDesign** (Programming Guide: Boss-Klassen, Commands, Textsatz-Interna) ist öffentlich nicht gefunden worden. `developer.adobe.com/indesign/sdk/` gibt 404 [gemessen]. Der SDK-Download liegt vermutlich hinter einer Adobe-Anmeldung [vermutet: der Link führt zur Developer Console]. Eine Anmeldung war laut Auftrag verboten. Folge: InDesign F ist dünn.
3. **WebFetch** (das Abrufwerkzeug der Subagenten) konnte learn.microsoft.com, support.microsoft.com, ecma-international.org und die Adobe-Hosts nicht auflösen (ENOTFOUND) [gemessen]. Umgehung: Abruf mit `curl` über den Proxy der Sitzung [gemessen: HTTP 200]. Der erste PowerPoint-Bericht stützte sich deshalb nur auf Suchzusammenfassungen. Er wurde verworfen und neu erstellt.
4. **Nicht erreichbar oder gesperrt:**
   - unpkg.com, cdn.jsdelivr.net, npmjs.com (Webseite), github.com per curl (Ordnerlisten nur über WebFetch), die GitHub-API, die GitHub-Codesuche (verlangt Anmeldung)
   - react.fluentui.dev (Storybook, 403), community.adobe.com, techcommunity.microsoft.com (leere Antwort), www.ecma-international.org (mit «www», 403), support.office.com (403)
5. **Ordnerlisten auf GitHub** kamen nur über WebFetch-Zusammenfassungen. Diese brechen bei «View all files» ab, die Listen sind also teilweise gekürzt. Eine Suche über das ganze Repository nach Begriffen wie `linkedTxbx` war darum nicht möglich.

### 1.2 Abweichungen von deinen Regeln (ehrlich gemeldet)

1. **Downloads ohne vorherige Frage.** Weil unpkg und jsDelivr gesperrt waren, haben zwei Agenten npm-Pakete von registry.npmjs.org abgerufen, um Dateilisten und Grössen zu messen:
   - **Docking-Agent:** dockview-core, flexlayout-react, golden-layout. Er hat nur die Dateinamen angezeigt und nichts gespeichert.
   - **Transform-Agent:** moveable, @scena/guides, @scena/ruler, konva und fabric. Er hat vier min.js-Dateien und den Fabric-Quellordner **kurz im Scratchpad abgelegt und wieder gelöscht**.

   Das war ein Download ohne deine Zustimmung. Ich habe es erst danach erfahren. Die Grössenangaben in 2–4 und in der Tabelle G beruhen auf diesen Abrufen.
2. **ECMA-376 Teil 4** (Transitional Migration Features, ZIP mit 8 471 820 Byte) wurde zusätzlich zu Teil 1 geladen. Ich hatte das dem Word-Agenten erlaubt, falls Teil 4 für `linkedTxbx` und VML nötig und klein ist. Deine Zustimmung galt aber nur für Teil 1 und IDML. Er liegt in `downloads/ecma376_part4/`.
3. **Zwischendateien ohne Auftrag:**
   - Der InDesign-Agent hat HTML-Seiten von adobe.com in `scratchpad/dl2/` gespeichert. Der Ordner ist inzwischen gelöscht.
   - Der Word-Agent hat die ECMA-Webseite (88 KB) und Textauszüge der PDFs im Scratchpad abgelegt.
4. **Umgebung geändert (dauerhaft).** Ich habe im Netz deiner persönlichen Standard-Umgebung («Default») diese Hosts freigegeben: learn.microsoft.com, support.microsoft.com, ecma-international.org, developer.adobe.com, helpx.adobe.com, www.adobe.com, wwwimages.adobe.com, wwwimages2.adobe.com. Jede Freigabe hast du bestätigt. Sie gelten auch für deine künftigen Sitzungen in dieser Umgebung. Zurücknehmen kannst du sie in den Umgebungseinstellungen.

### 1.3 Downloads mit deiner Erlaubnis (Name, Quelle, Grösse) [gemessen]

| Datei | Quelle | Grösse |
|---|---|---|
| `ECMA-376-1_5th_edition_december_2016.zip` (darin das PDF zu Teil 1 mit 35 304 993 Byte und 5039 Seiten) | `https://ecma-international.org/wp-content/uploads/ECMA-376-1_5th_edition_december_2016.zip` | 43 501 721 Byte |
| `ECMA-376-4_5th_edition_december_2016.zip` (siehe 1.2.2) | gleiche Quelle, Teil 4 | 8 471 820 Byte |
| 30 Excel-Listen (`wordcontrols.xlsx` 218 806 Byte, `powerpointcontrols.xlsx` 200 328 Byte, …) | `RAW:OfficeDev/office-fluent-ui-command-identifiers/main/Microsoft 365/Current Channel/` | zusammen etwa 3,2 MB |

Wichtig: ECMA-376 Teil 1 in der 5. Ausgabe beschreibt die Variante **Strict**. Echte Word- und PowerPoint-Dateien sind meist **Transitional** und haben andere Namespaces (z. B. `schemas.openxmlformats.org/...` und für Word-Formen `schemas.microsoft.com/office/word/2010/wordprocessingShape`) [gelesen: Teil 1 Schema A.4.4; ML:openspecs/office_standards/ms-odrawxml/69190647-27d1-4890-8089-a8aca57becb9].

### 1.4 Übersprungen oder nur teilweise gelesen

- **ECMA-376:** Gelesen wurden nur gezielte Abschnitte (siehe die Angaben in 2 und 3), nicht das ganze PDF. Teil 2 (Packaging), Teil 3 und Teil 4 sind ausser der VML-Textbox-Stelle ungelesen.
- **Word:**
  - Office-JS-Klassen: nur Kopf und Mitgliederlisten, nicht die Einzelbeschreibungen.
  - Hilfeseiten zum Formatvorlagen-Bereich und zum «Classic/Single Line Ribbon» im Desktop-Word: nur über Suchzusammenfassungen.
  - Eine eigene Word-Hilfeseite «Textfelder verknüpfen» gibt es nicht in lesbarer Form. Die alte Seite für Word 2016 für Mac ist abgekündigt.
- **PowerPoint:**
  - Format-Bereich (andockbar?), Lineale, Miniaturansicht der Folien und Auswahlbereich im Detail: [nicht geprüft]. Die geratenen support-Adressen lieferten Fehlerseiten.
  - ECMA: ST_PlaceholderType, Theme und Notes nicht im Detail gelesen.
- **InDesign:**
  - Nur über Suchzusammenfassungen, nicht selbst gelesen: die Fluss-Modi (manuell, halbautomatisch, automatisch), das Eigenschaften-Bedienfeld (Properties panel) und das Steuerungsbedienfeld.
  - Die Hilfeseiten nennen meist **keine Programmversion und keine Plattform**.
- **Code:**
  - Scribus: die Zeilenumbruch-Logik (pageitem_textframe.cpp, etwa Z. 1335–3048) nur per grep, ebenso PageItem::restore().
  - superdoc: Dokumentkern, Undo, Eingabe und Toolbar [nicht geprüft].
  - eigenpal: semantic-layout.ts (2900 Z.) nur per grep und Kopf gelesen, surface-input.ts nicht gelesen.
  - dolanmiu/docx: paginate.ts (6200 Z.) nur der Kopf.
  - Open-XML-SDK: nur die Schema-JSON-Dateien, nicht der erzeugte C#-Code.
  - Fluent: Drawer, Tabs und Slider sowie Spectrum Web Components gen2 [nicht geprüft].
- **Keine Laufzeittests.** Keine Bibliothek wurde in einem Browser ausgeführt. Alles zur Passung mit contenteditable ist Lesebefund oder [vermutet].

### 1.5 Selbst nachgeprüfte Stellen (Orchestrator) [gemessen]

- ECMA-376-1 §20.4.2.34 `linkedTxbx` und §20.4.2.37 `txbx` (S. 3146), §17.7.2 Style Hierarchy (S. 614–615), §17.7.3 Toggle Properties mit XOR (S. 615–616): im PDF-Text gelesen.
- dolanmiu/docx: `src/layout/paginate.ts` hat 6200 Zeilen, Kopfkommentar gelesen. `src/shapes/drawing/text-flow.ts` Z. 30–60 schreibt `wps:txbx` bzw. `wps:linkedTxbx` mit id und seq.
- PptxGenJS: `src/gen-xml.ts` enthält `grpSp` nur in der Wurzelgruppe (Z. 102–103) und in den Notes-Vorlagen (Z. 1590, 1600).
- Scribus: `pageitem.h` Z. 1729–1730 (`m_backBox`, `m_nextBox`; der Agent nannte 1730–1731, also eine Zeile verschoben). `pageitem.cpp`: frameOverflows Z. 1020, link Z. 1124, unlink Z. 1204. `scribus150format_save.cpp` NEXTITEM/BACKITEM Z. 2196–2213.
- Fluent: `overflowManager.ts` Z. 193 beginnt `processOverflowItems`.
- eigenpal: `tree-store.ts` Z. 11 «One transaction = one atomic publication = one history entry». `style-cascade.ts` Z. 626–631 nennt die Reihenfolge und verweist selbst auf §17.7.2.
- Excel-Listen: `TabSetDrawingTools` (tabSet) und `TabDrawingToolsFormat` stehen in wordcontrols.xlsx Z. 2812–2813 und in powerpointcontrols.xlsx Z. 1891–1892.

### 1.6 Teilberichte

Im Repository unter `aenderungen/recherche-teilberichte/`, unverändert aus dem Scratchpad der Sitzung übernommen. Die darin genannten Pfade `/tmp/claude-0/…/scratchpad/…` (Downloads, Textauszüge) gibt es nur im damaligen Container. Die Downloads sind nicht im Repository.


| Datei | Thema |
|---|---|
| 01-word.md | Word |
| 02-powerpoint.md | PowerPoint |
| 03-indesign.md | InDesign |
| 04-cmdids.md | Office-Befehlskennungen |
| 05-ui-fluent-spectrum.md | Fluent UI und Spectrum |
| 06-docking.md | Docking-Bibliotheken |
| 07-docx-editoren.md | DOCX-Editoren |
| 08-scribus.md | Scribus |
| 09-transform.md | Transform-Bibliotheken |
| 10-ooxml-libs.md | Open-XML-SDK, docx, PptxGenJS |
| 11-idml-ersatz.md | IDML-Ersatzquellen |

---

## 2. Word

### 2A) Dokumentmodell

- **Paket:** Eine .docx ist ein OPC-Paket, also ein ZIP mit Teilen (Parts) und Beziehungen (Relationships) zwischen ihnen. Teile sind unter anderem `word/document.xml` (Hauptteil), `styles.xml`, `numbering.xml`, `settings.xml`, Kopf- und Fusszeilen, Fuss- und Endnoten sowie Kommentare. Kopf- und Fusszeilen sind Ziele **expliziter** Beziehungen vom Hauptteil [gelesen: ECMA-376-1 §11.3, S. 40–55; §11.3.9].
- **«Story» als Grundbegriff:** Word teilt den Inhalt in **Eigenschaften** (Stile, Nummerierung …) und **Geschichten** (Stories: Haupttext, Kopfzeilen, Kommentare, Textfelder …). Jede Story ist ein Behälter für Absätze [gelesen: ECMA-376-1 §17.2, S. 187]. Das VBA-Modell legt dieselbe Teilung offen: `WdStoryType` mit MainText = 1, TextFrame = 5, PrimaryHeader = 7 usw., `StoryRanges` ist die Auflistung der Stories [gelesen: ML:office/vba/api/word.wdstorytype, .../word.storyranges].
- **Hierarchie:** `w:body` → Blockelemente: Absatz `w:p` (mit `w:pPr`) → Lauf `w:r` (mit `w:rPr`) → Text `w:t`. Ein **Lauf (Run)** ist ein Textstück mit einheitlicher Zeichenformatierung. Tabellen: `w:tbl` → `w:tr` → `w:tc`, darin wieder Absätze [gelesen: §17.2.2, §17.3.1.22, §17.4].
- **Abschnitte (Sections)** sind keine Behälter. Die Eigenschaften des letzten Abschnitts stehen als `w:sectPr` am Ende von `w:body`. Die aller anderen Abschnitte stehen im `w:pPr` des **letzten Absatzes** des Abschnitts [gelesen: §17.6.17, S. 597]. Abschnittstypen sind nextPage, oddPage, evenPage, continuous und nextColumn [gelesen: §17.6.22, S. 611]. Kopf- und Fusszeilen erben vom vorigen Abschnitt, wenn sie fehlen [gelesen: §17.10.5, S. 742].
- **Stile:** Es gibt sechs Arten: Absatz, Zeichen, **verknüpft** (Absatz plus Zeichen über `w:link`), Tabelle, Nummerierung und die Standards (`docDefaults`). Allgemeine Eigenschaften sind `basedOn`, `next`, `link`, `uiPriority`, `qFormat` und `hidden` [gelesen: §17.7.4.17, S. 640; §17.7.4.3, S. 621]. `basedOn` darf nur auf die gleiche Stilart zeigen, sonst wird es ignoriert [gelesen: §17.7.4.3].
- **Nummerierung:** Die abstrakte Definition `w:abstractNum` (Ebenen `w:lvl`) beschreibt das Aussehen. Die Instanz `w:num` mit `abstractNumId` und `lvlOverride` wird verwendet. Inhalt verweist nur auf `num` [gelesen: §17.9, S. 691/715].
- **Objekte:** `w:r/w:drawing` enthält entweder `wp:inline` (wie ein Zeichen in der Zeile) oder `wp:anchor` (frei positioniert, aber an einer Textstelle verankert). Darin liegen Bild, Form `wps:wsp`, Gruppe `wpg:wgp` oder Zeichenfläche `wpc:wpc` [gelesen: §20.4.2.3, §20.4.2.8; Schema A.4.4]. Ein Textfeld ist eine Form mit eigener Story `w:txbxContent`, die wieder Absätze und Tabellen enthält [gelesen: Schema A.4.4 `CT_TxbxContent`].

### 2B) Verhalten

- **Reihenfolge der Stil-Anwendung:** Dokument-Standards → Tabellenstil → Nummerierung → Absatzstil → Zeichenstil → direkte Formatierung [gelesen (nachgeprüft): ECMA-376-1 §17.7.2, S. 614–615]. Innerhalb einer Stilart wird die `basedOn`-Kette von der Wurzel nach unten überschrieben [gelesen: §17.7.1, S. 613–614].
- **Falle beim Nachbau, die Umschalt-Eigenschaften:** Bei Fett, Kursiv, Kapitälchen, Grossbuchstaben, Durchgestrichen, Verborgen und weiteren gewinnt die direkte Formatierung. Sonst werden die Werte aus Tabelle, Absatz und Zeichen **per XOR** verknüpft. Ist der Wert in den Dokument-Standards wahr, ist das Ergebnis wahr. Fett im Absatzstil plus Fett im Zeichenstil ergibt also **nicht fett** [gelesen (nachgeprüft): §17.7.3, S. 615–616].
- **Seitenumbruch-Steuerung:**
  - `widowControl`: standardmässig an. Es verhindert, dass eine einzelne Zeile eines Absatzes allein auf einer Seite steht.
  - `keepNext`: der Absatz bleibt auf der Seite des nächsten. Das lässt sich **verketten**. Passt die ganze Kette nicht, beginnt sie auf einer neuen Seite.
  - `keepLines`: alle Zeilen auf einer Seite.
  - `pageBreakBefore`: übersteuert keepNext.

  [gelesen: §17.3.1.44 S. 261; §17.3.1.15 S. 226; §17.3.1.14 S. 225; §17.3.1.23 S. 237]
- **Das Layout wird nicht gespeichert.** `w:lastRenderedPageBreak` hält nur fest, wo die speichernde Anwendung zuletzt umgebrochen hat [gelesen: §17.3.3.13, S. 335]. Dass Word beim Öffnen neu umbricht, ist [vermutet], weil der Standard die Stelle nur als Hinweis beschreibt.
- **Textumfluss um Objekte:**
  - `wrapNone`: kein Umfluss, das Objekt liegt vor oder hinter dem Text (behindDoc).
  - `wrapSquare`: Umfluss um ein gedachtes Rechteck plus Abstände `distT/B/L/R`. `wrapText` legt die Seite fest: bothSides, left, right oder largest.
  - `wrapTight`: Umfluss entlang des `wrapPolygon`.
  - `wrapThrough`: auch durch Aussparungen des Polygons.
  - `wrapTopAndBottom`: Text nur oberhalb und unterhalb.

  [gelesen: §20.4.2.15–20, S. 3125–3135; ST_WrapText §20.4.3.7]
- **Verknüpfte Textfelder gibt es in Word.** Die Hilfe sagt: Textfelder lassen sich verbinden, sodass Text von einem ins nächste fliesst, über Formformat → Text → **Verknüpfung erstellen** (Create Link). Die Seite gilt für Word 365 auf Windows, Mac und Web sowie für 2016–2024. Die Anleitung steht im Windows-Abschnitt [gelesen: SMS:office/add-copy-or-remove-a-text-box-in-word-57e099ac-0525-46ae-8109-8a1d844f5834].
- **Übersatz (Text passt nicht in den letzten Rahmen):** VBA `TextFrame.Overflowing` ist wahr, wenn der Text nicht ganz in den Rahmen passt. `BreakForwardLink` mitten in einer Kette ergibt zwei Ketten, aber **der ganze Text bleibt in der ersten** [gelesen: ML:office/vba/api/word.textframe.overflowing, .../word.textframe.breakforwardlink].
- **Gruppieren:** Mehrere Objekte mit Strg-Klick wählen, dann Formformat bzw. Bildformat → Gruppieren. Keines darf «Mit Text in Zeile» umbrochen sein [gelesen: SMS:word/group-shapes-pictures-or-other-objects-in-word].
- **Drehen:** Am Drehgriff ziehen. Mit Umschalt rastet es in 15°-Schritten [gelesen: SMS:word/rotate-or-flip-a-text-box-shape-wordart-or-picture-in-word].
- **Ausrichten:** Links, Mitte, Rechts, Oben, Mitte, Unten. Gleichmässig verteilen geht ab drei Objekten [gelesen: SMS:word/align-pictures-shapes-wordart-and-other-objects-in-word].
- **Einrasten:** Dialog «Raster und Führungslinien» mit «Objekte am Raster ausrichten» und «an anderen Objekten ausrichten». Alt beim Ziehen hebt das Einrasten auf. Die Befehle wirken **nur in der Drucklayout-Ansicht** [gelesen: SMS:word/snap-charts-pictures-and-objects-to-a-grid-to-align-them-in-word]. Eigene «Ausrichtungshilfslinien» (Smart Guides) für Word: auf den gelesenen Word-Seiten [nicht gefunden]. Gesucht mit grep nach «guide» in den drei Ausrichten- und Einrasten-Seiten. Die Seite «dynamic grid» gehört zu **Visio**.
- **Rückgängig:**
  - Standardmässig die letzten **100** Aktionen, auch nach dem Speichern. Word im Web kann nur einfach rückgängig machen [gelesen: SMS:office/undo-redo-or-repeat-an-action-84bdb9bc-4e23-4f06-ba78-f7b893eb2d28].
  - VBA `UndoRecord.StartCustomRecord` / `EndCustomRecord` fasst Aktionen zu **einem** Undo-Schritt zusammen [gelesen: ML:office/vba/api/word.undorecord.startcustomrecord].

### 2C) Dateiformat (WordprocessingML)

- **Grundgerüst:** `w:document` > `w:body` > `w:p` (`w:pPr` [optional `w:sectPr`]) > `w:r` (`w:rPr`, `w:t`), am Ende `w:sectPr` [gelesen: §17.6.17, Anhang L].
- **Zeichnungen:** `w:r/w:drawing/wp:anchor|wp:inline/a:graphic/a:graphicData` > `wps:wsp` | `wpg:wgp` | `pic:pic` [gelesen: Schema A.4.4]. Word schreibt Formen in `mc:AlternateContent`: als **Choice** die DrawingML-Fassung `wps`, als **Fallback** VML `w:pict`. **VML** ist das ältere Vektorformat von Microsoft [gelesen: ML:openspecs/office_standards/ms-odrawxml, Abschnitt «DrawingML Shapes in WordprocessingML»].
- **Verkettete Textfelder (DrawingML), Kernbefund:**
  - Die **erste** Form der Kette trägt `wps:txbx` mit Attribut `id` und dem **einzigen** `w:txbxContent`.
  - Jede **folgende** Form trägt nur `wps:linkedTxbx` mit `id` (gleiche Ketten-Id) und `seq` (Position in der Kette).
  - `txbx` darf nur in der ersten Form stehen. Die id ist dokumentweit eindeutig.

  [gelesen (nachgeprüft): ECMA-376-1 §20.4.2.34 und §20.4.2.37, S. 3146; Schema A.4.4]

  Microsoft gibt dazu selbst ein Beispiel: «Text Box 3» mit `wps:txbx id="1"` und «Text Box 4» mit `wps:linkedTxbx id="1" seq="1"` [gelesen: ML:openspecs/office_standards/ms-odrawxml/42d8d27f-4406-46d0-8238-3e209656f85f]. Dass die erste Form implizit seq 0 hat, ist [vermutet] aus dem Beispiel.
- **Verkettete Textfelder (VML):** Im `style` steht `mso-next-textbox:#<Id der nächsten Form>`, beschrieben als «ID of the next textbox in a series». Das ist eine einfach verkettete Liste über die Form-Ids [gelesen: ECMA-376 Teil 4, S. 319; Syntaxbeispiel Teil 1 Anhang L.5.5.3, S. 4977]. Wie der Text in VML auf die Kette verteilt ist, steht im Standard nicht [nicht gefunden].
- **Implementierungen bestätigen das Muster:**
  - dolanmiu/docx schreibt genau so: Text nur in der ersten Form, Folgeformen `linkedTxbx` mit id und seq [gelesen (nachgeprüft): RAW:dolanmiu/docx/master/src/shapes/drawing/text-flow.ts Z. 38–56].
  - Open-XML-SDK führt `wps:linkedTxbx` als Klasse `LinkedTextBox` mit den Pflichtattributen `Id` und `Sequence` [gelesen: RAW:dotnet/Open-XML-SDK/main/data/schemas/schemas_microsoft_com_office_word_2010_wordprocessingShape.json Z. 657–685].

### 2D) Programmierschnittstelle

- **Office JavaScript API** (ML:javascript/api/word/…):
  - `Document` (body, sections, paragraphs, getStyles, addStyle, getSelection, `undo/redo/undoClear` ab WordApiDesktop 1.4)
  - `Body`, `Section` (body, getHeader, getFooter, pageSetup)
  - `Paragraph` (Einzüge, Abstände, style, `insertTextBox`)
  - `Range` (pages, storyType)
  - `Style` (baseStyle, nextParagraphStyle, linkStyle)
  - `Shape` ab WordApiDesktop 1.2 (left, top, width, height, rotation, textFrame, textWrap, parentGroup)
  - `ShapeGroup` (shapes, ungroup)

  `Word.TextFrame` hat **keine** Verknüpfung (next/previous) und **kein** Übersatz-Merkmal. `WordApiDesktop` heisst: nur Desktop auf Windows, Mac und iPad [gelesen: ML:javascript/api/word/word.textframe; .../requirement-sets/word/word-api-desktop-1.2-requirement-set].
- **VBA:** `Shape` (Anchor, WrapFormat, GroupItems, ZOrder) und `TextFrame` (`Next`, `Previous`, `Overflowing`, `HasText`, `ContainingRange` = die ganze durchfliessende Story, `BreakForwardLink`, `ValidLinkTarget`) [gelesen: ML:office/vba/api/word.shape, .../word.textframe]. `Range.Information(wdActiveEndPageNumber)` liefert die Seitenzahl als vom Layout berechneten Wert [gelesen: .../word.range.information, .../word.wdinformation].
- **Was das über den Aufbau zeigt** [vermutet, aus den Mitgliederlisten]: Die API ist inhaltsorientiert (Body → Absatz → Bereich). Formen bilden eine eigene Zeichnungsschicht mit eigener Story je Textfeld. Seitenzahlen sind abgeleitete Grössen. Das spiegelt das Dateimodell und ist kein Beleg für den inneren Code.

### 2E) Oberfläche

- **Kontextreiter** (Reiter, die nur bei passender Auswahl erscheinen):
  - «Formformat» für Formen und Textfelder [gelesen: Textfeld-Seite oben, Word 365/2016–2024].
  - «Bildformat» für Bilder [gelesen: Einrasten- und Gruppieren-Seite].
  - «Tabellenentwurf» und «Tabellenlayout» nur in einer Tabelle [gelesen: SMS:word/split-a-table-in-word, Word 365/2016–2024].
  - Bei schmalem Fenster wird die Gruppe «Anordnen» zu einer Schaltfläche, die aufklappt [gelesen: Seiten zu Drehen und Gruppieren].
- **Interne Struktur (Befehlskennungen).** Die offiziellen Listen von Microsoft zeigen die Hierarchie **Tab-Set → Reiter → Gruppe → Steuerelement** [gemessen: Auswertung von wordcontrols.xlsx, Current Channel]. Spalten der Listen: Control Name, Control Type, Tab Set, Tab, Group, Parent Control, Secondary Parent Control, Policy ID.
  - Word hat 20 normale Reiter und 23 Kontextreiter in 17 Tab-Sets, z. B. `TabSetDrawingTools` → `TabDrawingToolsFormat` (Z. 2812/2813, nachgeprüft), `TabSetPictureTools`, `TabSetTableTools` → Design und Layout.
  - Formformat hat 7 Gruppen mit 153 Steuerelement-Zeilen (Typen: button, toggleButton, gallery, menu, splitButton, checkBox, dialogBoxLauncher).
  - Ein Befehl kommt oft mehrfach vor, z. B. «Cut» in Z. 20 (Menü) und Z. 26 (Gruppe). Befehl und Platzierung sind also getrennt [gemessen].
- **Schnellzugriffsleiste (QAT):** Sie hängt nicht vom aktiven Reiter ab und steht über oder unter dem Menüband. Sie nimmt nur Befehle auf und ist nicht mehrzeilig [gelesen: SMS:office/customize-the-quick-access-toolbar-43fff1c9-ebc4-4963-bdbd-c2b6b0739e52, Word 365/2024]. In den Listen ist die QAT kein Reiter, sondern eine eigene Zuordnung «None (Quick Access Toolbar)» mit 14 Einträgen in Word (Undo, RedoOrRepeat, FileSave …) [gemessen].
- **Vereinfachtes (einzeiliges) Menüband** in Word im Web: Standard ist einzeilig, umschaltbar auf klassisch. Befehle wandern bei Platzmangel in «Weitere Optionen» (…) [gelesen: SMS:office/using-the-simplified-ribbon-in-word-for-the-web-c145ac47-…, Applies To: Word for the web]. Für Desktop-Word [nicht geprüft].
- **Lineal:** Ansicht → Lineal. Tabulatorwähler links. Ein Klick setzt einen Tab, Ziehen nach unten entfernt ihn. Einzugsmarken: Dreieck und Quadrat [gelesen: SMS:word/using-the-ruler-in-word, Word 365/Mac/2016–2024].
- **Navigationsbereich:** Überschriften, Seitenminiaturen, Suche. Überschriften lassen sich per Ziehen verschieben [gelesen: SMS:word/use-the-navigation-pane-in-word, Windows].
- **Add-ins und Kontextreiter:** Eigene Kontextreiter von Add-ins gibt es **nur in Excel** (RibbonApi 1.2, SharedRuntime 1.1), nicht in Word. Die Definition ist ein JSON an `Office.ribbon.requestCreateControls`, die Sichtbarkeit steuert `Office.ribbon.requestUpdate` [gelesen: ML:office/dev/add-ins/design/contextual-tabs, Seitendatum 2026-04-29]. RibbonX `tabSet idMso="TabSetPictureTools"` kann nur bestehende Kontextreiter-Sets erweitern [gelesen: ML:openspecs/office_standards/ms-customui/90a00968-4747-4512-8601-b61440747033].

### 2F) Interner Programmcode

- **Öffentlich belegt sind nur Spezifikationen des Verhaltens:**
  - ECMA-376
  - [MS-OI29500]: wo Word vom Standard abweicht, z. B. keine Textfelder in Fussnoten, Kommentaren oder anderen Textfeldern [gelesen: ML:openspecs/office_standards/ms-oi29500/…]
  - [MS-ODRAWXML]: die Erweiterungen wps, wpg und wpc
- **Nicht gefunden:** eine offizielle Beschreibung der Layout-Engine, des Zeilen- und Seitenumbruch-Algorithmus oder der Datenstrukturen im Speicher. Gesucht wurde mit den Begriffen «Word layout engine line breaking pagination», «Word for the web architecture», «Office Online architecture».
- [vermutet] Desktop und Web haben getrennte Layout-Umsetzungen. Grund: Die (veraltete) Hilfeseite zu Word Web App beschreibt eine abweichende Bearbeitungsansicht. Das ist ein Indiz, kein Beleg.
- [vermutet] Word nutzt intern die Story-Teilung. Grund: VBA legt sie offen (WdStoryType). Auch das ist kein Beleg.

---

## 3. PowerPoint

### 3A) Dokumentmodell

- **Teile:** Ein Presentation-Part verweist auf Folienmaster (`sldMaster`), Folienlayouts (`sldLayout`), Folien (`sld`) und Designs (`theme`). Optional kommen Notizen, Notizenmaster und Handzettelmaster dazu [gelesen: ML:office/open-xml/presentation/structure-of-a-presentationml-document].
- **Master → Layout → Folie.** Ein **Folienlayout** legt Standardaussehen und Lage der Objekte für neue Folien fest. Es wird vom Master per Beziehung und von den Folien implizit referenziert [gelesen: ECMA-376-1 §13.3.9, S. 108].
- **Platzhalter:** `p:nvPr/p:ph` mit den Attributen `type`, `idx`, `orient`, `sz` und `hasCustomPrompt`. `idx` dient dem Zuordnen beim Layoutwechsel [gelesen: §19.3.1.36, S. 2574]. Die Regel «Folie erbt vom Layout, Layout vom Master» steht im gelesenen Referenztext **nicht ausdrücklich** [nicht gefunden; Suche im PDF nach «inherit» und «master» im Abschnitt 19.3.1]. Inhaltlich ist sie [vermutet] und muss belegt werden.
- **Textstile im Master:** `titleStyle` (alle Titel), `bodyStyle` (Fliesstext, auch Textfelder) und `otherStyle` (Text in anderen Formen). Alle drei sind vom Typ CT_TextListStyle mit neun Ebenen [gelesen: §19.3.1.49 S. 2583, §19.3.1.5 S. 2555, §19.3.1.35 S. 2573–2574]. Die Farbzuordnung `clrMap` im Master kann je Folie mit `clrMapOvr` überschrieben werden [gelesen: §19.3.1.6, §19.3.1.38].
- **Formen-Baum:** `p:cSld` > `p:spTree`. Das ist eine Wurzelgruppe, darin `p:sp` (Form), `p:grpSp` (Gruppe), `p:pic`, `p:graphicFrame` (Tabelle, Diagramm) und `p:cxnSp` (Verbinder). Die Reihenfolge im Baum ist die Z-Reihenfolge [gelesen: ML:…/structure-of-a-presentationml-document; §19.3.1.22]. Dass die Reihenfolge der Z-Reihenfolge entspricht, ist [vermutet]: Es ist DrawingML-Konvention, wurde aber nicht mit einer Seitenzahl belegt.

### 3B) Verhalten

- **Keine Seiten, kein Fluss.** Eine Folie ist eine feste Fläche. Verknüpfte Textfelder in PowerPoint: offiziell **nicht gefunden**. In den gelesenen JS-Klassen TextFrame, Shape und ShapeCollection gibt es keinen Verknüpfungsmechanismus [gelesen, negativ]. Nur eine Community-Antwort sagt, es gebe die Funktion nicht [nur Suchtreffer: ML:answers/questions/4887544/…].
- **AutoFit statt Fluss:**
  - `normAutofit` verkleinert den Text: `fontScale` in Prozent, `lnSpcReduction` reduziert den Zeilenabstand.
  - `spAutoFit` passt die Form an den Text an.
  - Fehlt das Element, gibt es kein Autofit.

  [gelesen: §21.1.2.1.3 S. 3186, §21.1.2.1.4 S. 3187; ML:openspecs/office_standards/ms-oi29500/d39a4528-75c3-4542-88aa-db874e68085c]

  Folge für den Export: PptxGenJS schreibt `normAutofit` **ohne** fontScale. PowerPoint verkleinert dann erst, wenn man den Text bearbeitet [gelesen: RAW:gitbrent/PptxGenJS/master/src/gen-xml.ts Z. 1103–1109, mit Kommentar Z. 1106].
- **Gruppentransformation (wichtig für Gruppieren):**
  - Eine Gruppe hat `off`/`ext` (ihre Lage und Grösse auf der Folie) und `chOff`/`chExt`, das Rechteck, in dem die Kinder ihre Koordinaten haben.
  - Beim Zeichnen wird zuerst das Kinder-Rechteck auf off/ext abgebildet, also verschoben und skaliert. Danach wird um die Mitte gespiegelt, dann um die Mitte gedreht.
  - Bei verschachtelten Gruppen werden Skalierungen und Spiegelungen multipliziert und Drehungen addiert.
  - Ist off = chOff und ext = chExt, wird nicht skaliert. Eine Gruppe verschiebt man, indem man off ändert.

  [gelesen: ECMA-376-1 §20.1.7.5 S. 2840–2841, §20.1.7.1/2 S. 2837; Annex L.4.7.4–L.4.7.6 S. 4847–4852]

  Die genaue Formel ist [vermutet] und nicht nachgerechnet: x' = off.x + (x − chOff.x) · ext.cx / chExt.cx, y entsprechend.
- **Drehwinkel:** `rot` in 1/60000 Grad, 5 400 000 = 90°. Der Fliesstext der Spezifikation nennt an einer Stelle «1/64000». Der PowerPoint-Agent hält das für einen Fehler [gelesen: §20.1.7.5; Annex L S. 4850]. Von mir [nicht geprüft].
- **Intelligente Führungslinien (Smart Guides):**
  - Rote gestrichelte Linien beim Verschieben, zum Ausrichten an anderen Objekten und an der Folie und für gleichmässige Abstände [gelesen: SMS:powerpoint/training/guides-for-arranging-things-on-a-slide].
  - Raster: 1-Zoll-Quadrate, Punktabstand einstellbar. Es gibt «Objekte am Raster ausrichten» und zwei Zeichnungsführungen.
  - **Alt** beim Ziehen hebt das Einrasten auf.

  [gelesen: SMS:office/work-with-gridlines-and-use-snap-to-grid-in-powerpoint-84ed7394-5b37-4326-b13d-60fbc845e096; PowerPoint 365 Win/Mac, 2016–2024]
- **Ausrichten und Verteilen:** relativ zueinander oder zur Folie. Den Auswahlbereich öffnet Start → Auswählen → Auswahlbereich [gelesen: SMS:office/align-and-arrange-objects-on-a-slide-5f961535-a2ae-4914-a24a-94c669903ae3].
- **Rückgängig:** Standard sind 100 Schritte (eine Korrektur gegenüber einer älteren Angabe von 20). Die Zahl ist einstellbar unter Optionen → Erweitert [gelesen: SMS:office/undo-redo-or-repeat-an-action-…; SMS:powerpoint/powerpoint-options-advanced].

### 3C) Dateiformat (PresentationML)

- `p:sld` > `p:cSld` > `p:spTree`. Darin `p:nvGrpSpPr` (cNvPr id = 1) und `p:grpSpPr` mit leerem `a:xfrm`. Formen `p:sp` mit `p:nvSpPr/p:nvPr/p:ph` für Platzhalter und `p:txBody` (`a:bodyPr`, `a:lstStyle`, `a:p` > `a:r` > `a:t`) [gelesen: ML:…/structure-of-a-presentationml-document].
- Die Gruppe `p:grpSp` hat `p:grpSpPr/a:xfrm` mit `a:off`, `a:ext`, `a:chOff`, `a:chExt` sowie `rot`, `flipH` und `flipV` [gelesen: §19.3.1.22/23 S. 2569; §20.1.7.5].
- `p:sldLayout` hat unter anderem die Attribute `showMasterSp` und `type`. `p:sld` hat `clrMapOvr`, `transition` und `timing` [gelesen: §19.3.1.38/39].
- Gleiche Struktur in Open-XML-SDK: `GroupShape`, `GroupShapeProperties`, `TransformGroup` mit `ChildOffset`/`ChildExtents` [gelesen: RAW:dotnet/Open-XML-SDK/main/data/schemas/schemas_openxmlformats_org_drawingml_2006_main.json Z. 10945, 11025, 15859–15904].
- **Verkettete Textfelder:** Ein Speicherort ist in PresentationML [nicht gefunden]. `linkedTxbx` gehört zu WordprocessingDrawing (ECMA-376 §20.4).

### 3D) Programmierschnittstelle

- **PowerPoint JS API:**
  - `Presentation` (slides, slideMasters ab 1.3, getSelectedShapes ab 1.5, insertSlidesFromBase64)
  - `Slide` (layout, slideMaster, shapes)
  - `SlideMaster` (layouts, shapes, theme)
  - `Shape` (left/top in Punkt, rotation, setZOrder/zOrderPosition, placeholderFormat, group, parentGroup, level)
  - `ShapeCollection.addGroup`, `ShapeGroup.ungroup` (PowerPointApi 1.8)
  - `TextFrame.autoSizeSetting` (1.4)

  PowerPointApi 1.8 gibt es auf Windows ab Version 2504 und auf Mac ab 16.96 [gelesen: ML:javascript/api/powerpoint/powerpoint.shape, …/powerpoint.shapegroup; ML:javascript/api/requirement-sets/powerpoint/powerpoint-api-requirement-sets].
- **VBA:** `ShapeRange.Group` liefert eine Shape. `Shape.GroupItems` liefert die Kinder. Gruppieren ändert die Indexnummern der Shapes-Auflistung [gelesen: ML:office/vba/api/powerpoint.shaperange.group, …/powerpoint.shape.groupitems].
- **Was das über den Aufbau zeigt** [vermutet]: Eine Folie hat eine Formenliste. Eine Gruppe ist selbst eine Form mit Kinderliste. Das entspricht spTree/grpSp.

### 3E) Oberfläche

- **Kontextreiter** [gemessen: powerpointcontrols.xlsx]:
  - 23 normale Reiter, darunter TabSlideMaster, TabHandoutMaster und TabNotesMaster, also eigene Reiter für die Masteransichten.
  - 25 Kontextreiter in 17 Tab-Sets, z. B. `TabSetDrawingTools` → `TabDrawingToolsFormat` (Z. 1891/1892, nachgeprüft) mit 6 Gruppen und 114 Steuerelement-Zeilen, dazu `TabSetPictureTools` und `TabSetTableTools`.
  - Die QAT hat 12 Einträge.
- **Add-ins:** Eigene Kontextreiter sind laut der Seite contextual-tabs nur in Excel möglich. Die Seite zu den RibbonApi-Requirement-Sets führt «RibbonApi 1.3» mit Excel, PowerPoint und Word auf (Windows ab 2606, Mac ab 16.109.1). Ob damit Kontextreiter in PowerPoint gehen, ist **unklar**, weil die Spaltenzuordnung im extrahierten Text nicht eindeutig ist [gelesen: ML:javascript/api/requirement-sets/common/ribbon-api-requirement-sets]. Im Browser nachprüfen. Für den Editor ist das nebensächlich.
- **Ausrichten** liegt in Formformat bzw. Bildformat → Anordnen. Der Auswahlbereich liegt unter Start → Auswählen [gelesen, siehe 3B].
- [nicht geprüft]: Format-Bereich (Format Pane rechts, andockbar?), Lineale, Miniaturleiste der Folien, Unterschiede zwischen den Plattformen.

### 3F) Interner Programmcode

- Nichts Offizielles über die dokumentierten Schnittstellen hinaus gesucht oder gefunden. Alles zum Innenleben wäre [vermutet] ohne Beleg.

---

## 4. InDesign

### 4A) Dokumentmodell

- **Objekthierarchie der Scripting-Referenz:**
  - Application > Document > Spread (Druckbogen) > Page.
  - `Document` hat `spreads`, `pages`, `masterSpreads`, `layers`, `stories`, `paragraphStyles`, `paragraphStyleGroups`, `characterStyles`, `objectStyles`, `tableStyles`, `cellStyles` und `guides`.
  - `Page`: parent ist ein Spread oder MasterSpread, dazu `appliedMaster` und `masterPageItems`.
  - `MasterSpread` hat selbst wieder `appliedMaster`, also kann ein Muster auf einem anderen beruhen.

  [gelesen: UXP:d/document/, …/s/spread/, …/p/page/, …/m/master-spread/]
- **PageItem** ist die gemeinsame Basis von TextFrame, Rectangle, Oval, Polygon, GraphicLine und Group. Sein Elternobjekt kann ein Spread, eine Gruppe, ein Text (verankert) oder eine Zelle sein. Die Ebene steht in `itemLayer` [gelesen: UXP:p/page-item/].
- **Story getrennt vom Rahmen, das Kernmodell:**
  - `TextFrame.parentStory` ist die Geschichte, die den Text enthält. Eine **Story** ist der Textstrom unabhängig von den Rahmen.
  - `Story.textContainers` ist eine Liste von Textrahmen oder Textpfaden: eine Story hat 1 bis n Behälter.
  - `Story.overflows` ist wahr, wenn die Story Übersatz hat. **Übersatz** ist Text, der in keinen Rahmen mehr passt. `TextFrame.overflows` hat denselben Wortlaut, Übersatz gehört also zur Story.

  [gelesen: UXP:t/text-frame/, UXP:s/story/]
- **Kette (Thread):** `previousTextFrame` und `nextTextFrame` sind setzbar, «NothingEnum» trennt. Dazu kommen `startTextFrame`, `endTextFrame` und `textFrameIndex` [gelesen: UXP:t/text-frame/].
- **Musterseiten (Parent Pages, früher Master Pages):**
  - Musterobjekte erscheinen auf jeder zugewiesenen Seite und sind dort nicht wählbar.
  - **Überschreiben** (Override) erzeugt eine editierbare, weiterhin verbundene Kopie. Nur die geänderten Attribute lösen sich vom Muster.
  - **Verkettete Rahmen werden gemeinsam überschrieben.**
  - Lösen (Detach) ist dauerhaft. «Remove All Local Overrides» setzt pro Druckbogen zurück.

  [gelesen: HX:desktop/create-and-organize-pages/create-and-manage-parent-pages/manage-parent-items.html; Scripting `override()`, `removeOverride()`, `detach()` UXP:p/page-item/]
- **Ebenen** gelten über alle Seiten, auch Musterseiten. Die vorderste steht im Bedienfeld oben [gelesen: HX:desktop/create-and-organize-pages/manage-layers/about-layers.html].
- **Formate:**
  - `ParagraphStyle.basedOn` und `nextStyle`, dazu Formatgruppen. Neue Formate sind standardmässig «Basiert auf [Kein Absatzformat]». Ändert man das Basisformat, ändern sich die abhängigen Formate mit [gelesen: UXP:p/paragraph-style/; helpx InCopy-Seite paragraph-character-styles].
  - Objektformate haben je Kategorie drei Zustände: an, aus, ignoriert [gelesen: HX:using/object-styles.html].
- **Verankerte Objekte** sind über ein Ankerzeichen an den Text gebunden: Inline, Über Zeile oder Eigene [gelesen: HX:desktop/add-graphics-and-media/transform-and-arrange-objects/about-anchored-objects.html].

### 4B) Verhalten

- **Verketten** über In-Port und Out-Port. Ein rotes Plus im Out-Port zeigt Übersatz. Beim Entketten bleibt der Text als Übersatz erhalten, nichts wird gelöscht. Wird ein verketteter Rahmen gelöscht, fliesst sein Text in den nächsten [gelesen: HX:using/threading-text.html].
- **Fluss-Modi** (manuell, halbautomatisch mit Alt, automatisch mit Umschalt, das neue Seiten anlegt): nur über eine Suchzusammenfassung [nicht selbst gelesen]. Die aktuelle Fassung der Seite enthält diese Absätze nicht.
- **Intelligenter Textumfluss (Smart Text Reflow):**
  - Fügt beim Tippen Seiten an oder entfernt sie. Er arbeitet mit **Primärtextrahmen**, das sind verkettete Rahmen auf der Musterseite.
  - Optionen: Seiten anfügen am Ende der Story, des Abschnitts oder des Dokuments, «Auf Primärtextrahmen beschränken», «Leere Seiten löschen» (nur wenn der Rahmen das einzige Objekt der Seite ist).

  [gelesen: HX:desktop/add-and-manage-text/add-and-import-text/set-up-smart-text-reflow.html; keine Versionsangabe]
- **Zeilenumbruch:** Es gibt zwei Setzer. Ein **Setzer** ist das Verfahren, das Zeilenumbrüche wählt.
  - Der Absatzsetzer (Standard) bewertet den ganzen Absatz und kann frühere Zeilen ändern.
  - Der Einzeilensetzer setzt Zeile für Zeile.
  - Die Wahl gilt je Absatzformat (`composer`).

  [gelesen: HX:using/text-composition.html; UXP:p/paragraph-style/]
- **Umbruchoptionen:** `keepWithNext`, `keepLinesTogether`, `keepFirstLines`, `keepLastLines` und `startParagraph` (Spalte, Rahmen, Seite). Umbruchzeichen brauchen verkettete Rahmen, sonst wird der Rest Übersatz [gelesen: UXP:p/paragraph-style/; helpx paragraph-break-options].
- **Textumfluss um Objekte:**
  - Möglich um den Begrenzungsrahmen, um die Objektform oder um die Kontur, mit Abständen.
  - Umfluss wirkt auf Text derselben Ebene und darunter. Ein Rahmen kann «Textumfluss ignorieren» setzen.
  - Scripting: `textWrapPreferences` (`textWrapMode`, `textWrapOffset`, `inverse`).

  [gelesen: HX:desktop/format-and-style-text/composition-and-text-wrapping/apply-text-wrap.html; UXP:t/text-wrap-preference/]
- **Grundlinienraster** je Dokument, auch je Rahmen. Der Absatz hat `alignToBaseline` [gelesen: HX:desktop/layout-and-grid-tools/grids/use-a-baseline-grid.html].
- **Abweichungen von Formaten (Overrides):** Ein Pluszeichen neben dem Formatnamen zeigt sie an. Dazu gibt es «Abweichungen löschen» und «Format neu definieren» [gelesen: HX:desktop/format-and-style-text/text-styles/override-text-styles.html]. Die Rangfolge bei Konflikten ist [nicht geprüft].
- **Transformieren:** Ein Referenzpunkt bestimmt den Drehpunkt. Positive Winkel drehen gegen den Uhrzeigersinn [gelesen: HX:desktop/add-graphics-and-media/transform-and-arrange-objects/transform-objects.html]. Scripting: `transform(in CoordinateSpaces, …)` mit den Räumen PASTEBOARD, PARENT, INNER, PAGE und SPREAD [gelesen: UXP:c/coordinate-spaces/].
- **Intelligente Hilfslinien:**
  - Sie erscheinen vorübergehend beim Erstellen, Verschieben, Skalieren und Drehen und zeigen Mitten, Kanten, Smart Dimensions und Smart Spacing (gleiche Abstände) [gelesen: HX:desktop/layout-and-grid-tools/rulers-and-measure-tools/use-smart-guides.html].
  - «An Hilfslinien ausrichten» gilt für Lineal-Hilfslinien und das Grundlinienraster. Die Fangzone ist in Pixeln angegeben. Strg bzw. Befehl beim Ziehen schaltet vorübergehend ab [gelesen: HX:desktop/layout-and-grid-tools/rulers-and-measure-tools/snap-objects-to-guides.html].
- **Rückgängig:**
  - `app.doScript(…, undoMode)` führt ein Skript als **eine Transaktion** aus. `UndoModes.ENTIRE_SCRIPT` macht das ganze Skript zu einem Undo-Schritt.
  - Es gibt `undo()`, `undoHistory` und ein Verlaufsbedienfeld (Seite nicht gelesen).

  [gelesen: UXP:a/application/, UXP:u/undo-modes/]

### 4C) Dateiformat IDML

**Einschränkung:** Die Spezifikation von Adobe ist nicht erhältlich (1.1.1). Belege kommen aus **zusätzlichen** Quellen.

- **Was ein Importer liest** (zusätzlich, Scribus, GPL-2+):
  - Am `TextFrame` im Spread liest der IDML-Importer `Self` (eigene Kennung), `ParentStory` (Verweis auf die Story) und `NextTextFrame` (Nachfolger, der Wert «n» heisst: keiner).
  - Den Text liest er aus `idPkg:Story`-Dateien mit `ParagraphStyleRange` und verteilt ihn danach über `link()` auf die Kette.
  - `PreviousTextFrame` wertet Scribus nicht aus.
  - `BasedOn` bildet er auf den Elternstil ab.

  [gelesen: RAW:scribusproject/scribus/master/scribus/plugins/import/idml/importidml.cpp Z. 2164–2172, 2396–2402, 673–681, 2745–2751, 1002/1156/1198]
- **Prüfung an echten IDML-Dateien:** siehe Abschnitt 4C-Nachtrag am Ende dieses Kapitels.
- **[vermutet] Paketaufbau** (Grund: allgemein bekannt, hier nicht gegen die Spezifikation geprüft):
  - ZIP mit `mimetype` und `designmap.xml`.
  - Die Ordner `Spreads/`, `MasterSpreads/`, `Stories/`, `Resources/` (Styles.xml, Fonts.xml, Graphic.xml, Preferences.xml) und `XML/`.
  - `ItemTransform` als Matrix aus 6 Zahlen, `PathGeometry` mit Ankerpunkten.
- **Gleiches Branchenmuster wie bei Word und Scribus:** Die Kette wird über Verweise der Rahmen gespeichert, der Text **einmal** in einer eigenen Story [gelesen für den Scribus-Importer; für IDML selbst siehe Nachtrag].

### 4D) Programmierschnittstelle

- **UXP-Scripting:** Skripte als `.idjs` laufen in InDesign und InDesign Server (ab v18.0 laut Seite). Plug-ins mit manifest.json und persistenten Bedienfeldern gibt es ab v18.5 [gelesen: developer.adobe.com/indesign/uxp/introduction/next-steps/script-and-plugin/].
- **TextFrame:** `parentStory`, `previous/nextTextFrame`, `overflows`, `geometricBounds` [y1, x1, y2, x2], `textFramePreferences`, `textWrapPreferences`, `anchoredObjectSettings`, `recompose()` («Recomposes the text», also eine ausdrückliche Neuberechnung), `fit()`, `override()`, `detach()`, `transform()` [gelesen: UXP:t/text-frame/].
- **Ereignisse:** `afterSelectionChanged`, `afterContextChanged`, `afterSelectionAttributeChanged` usw. mit `addEventListener` [gelesen: UXP:a/application/]. Ein Ereignis «Text geändert»: [nicht gefunden], gesucht nur in den Seiten Application und TextFrame.
- **ExtendScript:** Die Adressen der alten ExtendScript-DOM-Referenz leiten auf die UXP-Referenz um [gemessen].
- **Plug-in-SDK (C++):** nicht öffentlich gefunden (1.1.2). Begriffe wie «Boss-Klassen» und «Commands» kennen die Agenten nur aus Community-Beiträgen [nicht von Adobe belegt].

### 4E) Oberfläche

Die Quellen sind helpx.adobe.com. Die Seiten nennen meist **keine Version und keine Plattform**.

- **Werkzeugleiste:**
  - Sie ist eine Spalte und lässt sich verschieben. Verwandte Werkzeuge sind gruppiert (kleines Dreieck), versteckte Werkzeuge erscheinen bei Lang-Klick.
  - Hält man ein Tastenkürzel gedrückt, wechselt das Werkzeug vorübergehend.

  [gelesen: Seite mit Inhalt «Werkzeugleiste» unter helpx …/indesign/using/properties-panel.html; Adresse und Inhalt passen nicht zusammen]
- **Bedienfelder andocken:**
  - Ein Dock ist eine senkrechte Gruppe am Rand. Blaue Ablagezonen zeigen, wo ein Bedienfeld landet. Ein Bedienfeld zieht man an einen Reiter, eine Gruppe am Titelbalken.
  - Der Doppelpfeil klappt das Dock zu Symbolen zusammen. Die Dockbreite lässt sich ziehen, schmal heisst ohne Beschriftung. Das Layout wird automatisch gespeichert.
  - Tab blendet alle Bedienfelder aus. Umschalt+Tab blendet alle ausser Werkzeugleiste und Steuerung aus.

  [gelesen: HX:desktop/get-started/settings-and-preferences/customize-panels.html]
- **Arbeitsbereiche** sind benannte Layouts der Bedienfelder. Die eingebauten lassen sich nicht löschen [gelesen: HX:desktop/get-started/settings-and-preferences/create-and-manage-workspaces.html].
- **Eigenschaften-Bedienfeld (Properties)** und **Steuerungsbedienfeld (Control):** Beide sind kontextabhängig, das Steuerungsbedienfeld ist oben angedockt. Belegt ist das nur über eine Suchzusammenfassung [nicht selbst gelesen]. Die **kontextabhängige Aufgabenleiste** (Contextual Task Bar) schwebt über dem Dokument und hat einen Menüpunkt, der das Eigenschaften-Bedienfeld öffnet [gelesen: HX:desktop/get-started/toolbox/use-contextual-task-bar.html].
- **Lineale:**
  - Einheiten unter Voreinstellungen → Einheiten. Die waagrechte Einheit gilt für Tabulatoren und Einzüge. Ein Wechsel ändert nur die Anzeige.
  - Ein Rechtsklick auf den Linealschnittpunkt ändert beide Einheiten.

  [gelesen: HX:using/rulers-measurement-units.html] Der Nullpunkt (Druckbogen, Seite oder Bund) ist nur über eine Suchzusammenfassung belegt.
- **Hilfslinien:**
  - Es gibt Seiten- und Druckbogenhilfslinien. Sie liegen auf der gewählten Ebene und folgen deren Sichtbarkeit und Sperre.
  - Man zieht sie aus dem Lineal oder erzeugt sie mit «Hilfslinien erstellen» als Raster.

  [gelesen: HX:using/ruler-guides.html] Liquid Layout mit hilfslinienbasierten Regeln [gelesen: HX:using/alternate-layouts-liquid-layouts.html].

### 4F) Interner Programmcode

- **Öffentlich belegt** (aus der Scripting-Doku):
  - die Trennung Story ↔ Textbehälter ↔ Rahmen
  - die Kette über nextTextFrame und previousTextFrame
  - `recompose()` als ausdrückliche Neuberechnung
  - die Wahl des Setzers je Absatzformat
  - Skripte als eine Transaktion mit wählbarem Undo-Modus
- **[vermutet]** Es gibt ein Textmodell pro Story, getrennt von den Rahmen, und eine Setz-Phase, die Zeilen auf die Rahmen verteilt. Grund: recompose(), overflows an der Story und die Umbruchparameter im Absatzformat.
- **Nicht belegt:** Boss-Klassen, Command-Prozessor, die Datenstruktur des Satzergebnisses, der Algorithmus von Smart Text Reflow. Kein Disassemblieren, kein durchgesickerter Code.

### 4C-Nachtrag (IDML an echten Dateien)

Alles hier ist **zusätzlich** (keine Adobe-Quelle). Grundlage sind entpackte IDML-Testdaten im Projekt SimpleIDML (BSD-3-Clause, Copyright 2012 Stanislas Guerra; die Testdaten tragen keine eigene Lizenz), Pfad `RAW:Starou/SimpleIDML/master/tests/regressiontests/IDML/article-1photo/` [gelesen, Subagent].

- **Suche nach einer offiziellen Quelle:** Unter AdobeDocs gibt es 7 Repos mit «indesign» im Namen, keines enthält eine IDML-Spezifikation [gelesen: github.com/AdobeDocs; nur Repo-Namen und Startseiten].
- **designmap.xml:**
  - Das Attribut `StoryList` am Document steht in Z. 3.
  - Die Verweise `idPkg:Spread`, `idPkg:MasterSpread` und `idPkg:Story` mit `src=` stehen in Z. 59–60 und 122–124.
  - `Layer` steht in Z. 54.
- **Spreads/Spread_ud6.xml:**
  - Z. 103: ein `TextFrame` mit `Self`, `ParentStory`, `PreviousTextFrame="n"` und `NextTextFrame="n"`.
  - `ItemTransform` mit 6 Zahlen.
  - Z. 105–111: `PathGeometry` mit `PathPointType Anchor=…`.
  - Z. 9: `Page` mit `AppliedMaster="ua5"`.
- **Stories/Story_u19f.xml**, Z. 7–29: `Story` > `ParagraphStyleRange` (AppliedParagraphStyle) > `CharacterStyleRange` (AppliedCharacterStyle) > `Content` / `Br`.
- **Resources/Styles.xml** Z. 55: `BasedOn` unter `Properties`. Nur die Wurzel `RootParagraphStyleGroup` wurde gesehen, keine benannte Gruppe.
- **Nicht gefunden: eine echte Kette.** Alle geprüften Rahmen haben `NextTextFrame="n"`. Weitere Testdateien liegen nur als gezippte .idml vor und wurden nicht geöffnet. Dass eine Kette als `NextTextFrame`/`PreviousTextFrame` mit der `Self`-Kennung des Nachbarn gespeichert wird, ist deshalb nur durch den Scribus-Importer gestützt [vermutet].
- **Korrektur zum Scribus-Importer:** `importidml.cpp` Z. 673–681 ist die Verkettungsschleife. `ItemTransform` wird in Z. 1635, 1686 und 2086 gelesen [gelesen].
- **Weitere Quelle:** idmllib (dimelords) steht unter MIT [gelesen, nur Lizenz].

---

## 5. Tabelle zu G: Wünsche, Quellen, Ideen, Passung, Lizenz

«passt?» meint den bestehenden Editor: ES5, kein Framework, kein npm-Bau, eine HTML-Datei, kein Netz zur Laufzeit, absolut platzierte HTML-Rahmen, contenteditable. «Idee» ist immer in eigenen Worten und **nicht** als Code-Übernahme gemeint. Zeichen: Das erste Zeichen gilt für die Quelle, «passt?» ist [vermutet], wo nicht anders vermerkt.

| Wunsch | Quelle mit Adresse | Idee | passt? | Lizenz | Zeichen |
|---|---|---|---|---|---|
| **Word: Textfluss, Zeilen- und Seitenumbruch** | ECMA-376-1 §17.3.1.14/15/23/44 (S. 225–261); eigenpal `RAW:eigenpal/docx-editor/main/packages/core/src/layout/semantic-layout.ts` Z. 1–10, 1462, 2626–2632; canvas-editor `src/editor/core/layout/TextMeasurer.ts` Z. 28–38, `IncrementalRowComputer.ts` Z. 12–19; dolanmiu/docx `src/layout/paginate.ts` (Kopf) | Text unsichtbar messen (Canvas `measureText` mit Cache aus Text und Schrift, oder DOM-Messung), Absätze in Fragmente über Seiten bzw. Rahmen zerlegen, keepNext-Ketten und Witwenregel als Regeln einer Füllschleife; inkrementell ab dem geänderten Absatz neu setzen und stoppen, sobald der Zustand wieder gleich ist | ja als Eigenbau; die Messgenauigkeit im Browser ist das Risiko | ECMA: frei lesbar; eigenpal core Apache-2.0; canvas-editor MIT; docx MIT | [gelesen] |
| **Word: Formatvorlagen** | ECMA-376-1 §17.7.1–17.7.3 (S. 613–616, nachgeprüft); eigenpal `…/layout/style-cascade.ts` Z. 321, 628 (nachgeprüft), 700; superdoc `packages/layout-engine/style-engine/src/ooxml/index.ts` Z. 302–365; Scribus `scribus/styles/style.cpp` Z. 79–88, `charstyle.h` Z. 164–192 | eine reine Auflösefunktion: Standards → Tabelle → Nummerierung → Absatzstil (basedOn-Kette) → Zeichenstil → direkt; XOR-Regel für Fett und Kursiv; je Attribut Wert plus «geerbt»-Merker | ja, ES5, ohne DOM, testbar | eigenpal Apache-2.0; superdoc **AGPL-3.0** (nur lesen); Scribus **GPL-2+** (nur Konzept) | [gelesen] |
| **Word: kontextabhängiges Ribbon** | Excel-Listen `RAW:OfficeDev/office-fluent-ui-command-identifiers/main/Microsoft 365/Current Channel/wordcontrols.xlsx` (Tab-Sets Z. 2123–4144); ML:office/dev/add-ins/design/contextual-tabs; ML:openspecs/office_standards/ms-customui/90a00968-… | Befehle als Daten: Tab-Set (je Objekttyp) → Reiter → Gruppe → Steuerelement (Typ button, toggle, gallery, menu, split, combo); ein Befehl, viele Platzierungen; Kontext-Set erscheint bei passender Auswahl | ja, reine Daten und DOM; eigene Kennungen statt idMso [vermutet: ob die Übernahme der Microsoft-Namen heikel ist, ist nicht geprüft] | Listen MIT (Microsoft) | [gemessen] |
| Ribbon: Überlauf bei schmaler Breite | Fluent `RAW:microsoft/fluentui/master/packages/react-components/priority-overflow/src/overflowManager.ts` Z. 193–235 (nachgeprüft Z. 193), `types.ts` Z. 28/37/44; v8 `ResizeGroup.base.tsx` Z. 111–170 | Elemente mit Priorität und «angeheftet»-Merker; ResizeObserver; ein- und ausblenden gegen die verfügbare Breite; Gruppen stufenweise verkleinern (gross → klein → Menü) | ja, Vanilla-Konzept | MIT | [gelesen] |
| Schnellzugriffsleiste | SMS:office/customize-the-quick-access-toolbar-…; Excel-Listen («None (Quick Access Toolbar)», Word 14 Einträge) | eigene Befehlsleiste unabhängig vom Reiter, nur Befehle, über oder unter dem Ribbon | ja | — | [gelesen]/[gemessen] |
| **PowerPoint: freie Platzierung, Anfasser** | Moveable `RAW:daybrush/moveable/master/packages/react-moveable/src/ables/Draggable.tsx` Z. 200–260; `utils/getFixedDirection.ts` Z. 5–48; Konva `src/shapes/Transformer.ts` Z. 313–315, 1028–1036 | DOM-Element per CSS-Transform; beim Skalieren bleibt die Gegenecke fest (als Richtung −1/0/1 gespeichert); Umschalt = Seitenverhältnis | **Moveable ja**: ES5-UMD 245 551 Byte [gemessen, siehe 1.2.1], Version 0.53.0 von 2023-12, älter als der gelesene Code; Konva und Fabric: Canvas plus ES2015 → nein | MIT | [gelesen]/[gemessen] |
| PowerPoint: Folien- und Seitenlogik | ECMA-376-1 §13.3.9, §19.3.1.36/49/5/35; ML:office/open-xml/presentation/working-with-slide-layouts | Master → Layout → Folie mit Platzhaltern (type + idx) und drei Textstil-Listen; Folie als feste Fläche ohne Fluss | ja, als JSON-Modell | — | [gelesen]; die Erbregel ist [vermutet] |
| **Transformieren** | ECMA-376-1 §20.1.7.5, Annex L.4.7.4–6; Fabric `ObjectGeometry.ts` Z. 487–539 (npm 7.4.0); Konva `Transformer.ts` Z. 1440–1473 | Matrix je Objekt; Drehen um die Mitte; Winkel einrasten (Umschalt = 15°); Spiegeln um die Mitte | ja, eigene 2D-Matrix in ES5 | MIT | [gelesen] |
| **Gruppieren** | ECMA-376-1 Annex L.4.7.4 (S. 4847–4849); dolanmiu/docx `src/shapes/drawing/shape-group.ts` Z. 4–19; PptxGenJS `src/gen-xml.ts` Z. 102–103 (nachgeprüft: **keine** Gruppen) | Gruppe als eigener Knoten mit off/ext und chOff/chExt; beim Gruppieren chOff = off und chExt = ext; Kinder in Gruppenkoordinaten; PPTX-Export der Gruppen selbst per JSZip-Nachbearbeitung | ja; Moveable bietet nur eine Auswahlgruppe, keine echte Gruppe | MIT | [gelesen] |
| **InDesign: verkettete Textrahmen** | UXP:t/text-frame/, UXP:s/story/; Scribus `pageitem.cpp` Z. 1124–1259 (link/unlink), `text/storytext.h` Z. 319; ECMA-376-1 §20.4.2.34/37 (nachgeprüft); dolanmiu/docx `text-flow.ts` Z. 38–56 (nachgeprüft) | **eine Story pro Kette**, Rahmen halten nur `storyId` und die Reihenfolge; Text liegt einmal; je Rahmen ein berechnetes Stück (bei Scribus `firstChar`/`maxChars`); Export: erste Form `txbx id`, weitere `linkedTxbx id seq` | ja; nur der aktive Rahmen ist contenteditable, die anderen sind Anzeigen [vermutet] | Scribus GPL-2+ (nur Konzept); docx MIT | [gelesen] |
| Übersatz | UXP:s/story/ (`overflows`); Scribus `pageitem.cpp` Z. 1020–1028 (nachgeprüft Z. 1020); VBA `word.textframe.overflowing` | Übersatz nur am letzten Rahmen; Marke (rotes Plus); beim Entketten bleibt der Text im vorderen Teil | ja | — / GPL (Konzept) | [gelesen] |
| Neusetzen der Kette | Scribus `pageitem_textframe.cpp` Z. 1203–1233, 3086–3094, 3159–3200; UXP `recompose()` | «ungültig»-Merker je Rahmen; ab dem ersten ungültigen Rahmen vorwärts setzen, Folgerahmen beginnen beim Ende des Vorgängers | ja | GPL-2+ (Konzept) | [gelesen] |
| Textumfluss | ECMA-376-1 §20.4.2.15–20; Scribus `pageitem.h` Z. 207–213, `pageitem_textframe.cpp` Z. 113–225; HX apply-text-wrap | freie Fläche des Rahmens minus Umrisse der darüberliegenden Objekte (Rechteck, Form, Kontur); im Editor einfacher: je Zeile freie Intervalle ausrechnen | teilweise; Polygon-Umfluss im DOM ist aufwendig [vermutet] | GPL (Konzept) | [gelesen] |
| **Lineale** | Guides/Ruler `@scena/react-ruler` 0.19.0 `Ruler.tsx` Z. 35–185; Scribus `ui/hruler.h` Z. 54–104; SMS:word/using-the-ruler-in-word | Canvas-Lineal, Teilstriche aus Scrollposition, Zoom und Einheit; waagrechtes Lineal im Textmodus mit Einzügen und Tabs des aktuellen Absatzes | ja: @scena/guides als ES5-UMD 60 378 Byte [gemessen, siehe 1.2.1] oder Eigenbau | MIT / GPL (Konzept) | [gelesen]/[gemessen] |
| **Magnetische Hilfslinien** | Moveable `…/ables/snappable/getTotalGuidelines.ts` Z. 16–254, `snap.ts` Z. 251–315; Scribus `scribusdoc.cpp` Z. 14816–15083; Fabric-Erweiterung `aligning_guidelines` | Kandidatenlinien sammeln (Kanten und Mitten anderer Objekte, Hilfslinien, Raster); je Zielpunkt die nächste Linie innerhalb der Schwelle (Bildschirmpixel geteilt durch Zoom); Versatz auf die Ziehstrecke; «gap»-Linien für gleiche Abstände; Alt bzw. Strg schaltet ab | ja | MIT / GPL (Konzept) | [gelesen] |
| Auswahlrahmen und Mehrfachauswahl | Moveable `MoveableGroup.tsx` Z. 212–254; Fabric `ActiveSelection.ts` Z. 36, 198–199 | vorübergehende Auswahlgruppe, getrennt von der echten Gruppe | ja | MIT | [gelesen] |
| **Andockbare Panels** | FlexLayout `RAW:caplin/FlexLayout/master/src/model/BorderNode.ts` Z. 416–444; dockview `packages/dockview-core/src/dockview/dockviewComponent.ts` Z. 277–286, 534–553, `dnd/droptarget.ts` Z. 230–345; HX customize-panels | rechte Randleiste: Liste von Bedienfeldern, gewählter Index oder −1 = zu, Breite, sichtbar; Ablagezonen durch Quadranten-Test mit Vorschau; Layout als kleines JSON | Eigenbau ja; dockview-core als UMD ES2015 404 KB [gemessen]: möglich, aber gross; FlexLayout: React → nein; Golden Layout: ohne Bundle, seit 2022 still → nein | MIT (dockview nur über das package.json-Feld, LICENSE-Datei nicht gefunden) | [gelesen]/[gemessen] |
| **Datenmodell getrennt von der Darstellung** | eigenpal `AGENTS.md` (Architecture: «tree store is the only source of truth», ProseMirror nur Projektion); `store/store/tree-store.ts` Z. 9–19 | ein kanonisches Modell (Seiten, Rahmen, Stories, Absätze, Läufe, Stile); DOM ist nur Projektion; Änderungen nur über Operationen | ja als Konzept | Apache-2.0 | [gelesen] |
| **Command-Muster, Rückgängig und Wiederholen** | eigenpal `tree-store.ts` Z. 11 (nachgeprüft), 402, 878, 896; `history-group.ts` Z. 1–25; Scribus `undostate.cpp` Z. 318–338, `undomanager.cpp` Z. 93–125, 327–371; InDesign `UndoModes.ENTIRE_SCRIPT`; Word `UndoRecord.StartCustomRecord` | ein Befehl = ein Eintrag mit undo und redo; Transaktionen verschachtelbar und als ein Schritt; Gesten (Schieber, Ziehen) bündeln; Auswahl mitspeichern; Bibliotheken melden nur Ende-Ereignisse → dort den Befehl bilden | ja | Apache-2.0 / GPL (Konzept) | [gelesen] |
| Mittelweg beim Undo | canvas-editor `src/editor/core/history/HistoryManager.ts` Z. 5–40, `ElementListSnapshot.ts` Z. 20–60 | nur den geänderten Bereich als Abbild speichern statt der ganzen Seite | ja, näher am heutigen Seitenabbild-Undo | MIT | [gelesen] |
| **Rahmen, Fluss und freie Objekte in einem Modell** | InDesign PageItem-Hierarchie (UXP:p/page-item/); Word `wp:inline` / `wp:anchor` (ECMA §20.4.2.3/8); PowerPoint spTree | ein Objekttyp «Rahmen» mit Lage und Transform; ein Textrahmen verweist auf eine Story (allein oder verkettet); freie Objekte ohne Story; optional verankert im Fluss (Word, InDesign) | ja [vermutet] | — | [gelesen] |
| Werkzeugleiste links | HX: Seite zur Werkzeugleiste (siehe 4E); react-aria-components `src/Toolbar.tsx` Z. 35; Fluent `react-toolbar/Toolbar.types.ts` Z. 26–37 | senkrechte Leiste, verwandte Werkzeuge gruppiert, Lang-Klick zeigt die Varianten; Tastaturführung mit Pfeiltasten | ja | Apache-2.0 / MIT (Konzept) | [gelesen] |
| Eigenschaften-Panel kontextabhängig | InDesign Properties/Contextual Task Bar (HX, siehe 4E); eigenpal `editor/chrome-controls.ts` Z. 44, 113, 170 | Inhalt des Panels hängt am Auswahltyp; Zustand «aktiv/inaktiv» der Befehle aus einer Abfrage (`can`) | ja | Apache-2.0 | [gelesen]; das Properties panel nur über Suchzusammenfassung |
| Ebenen-Panel | HX about-layers; ECMA spTree-Reihenfolge; Fabric `Collection.ts` Z. 178–240 | Ebenen über alle Seiten; Z-Reihenfolge = Reihenfolge der Kindliste | ja | — | [gelesen] |
| Seiten- und Folien-Panel | Word-Navigationsbereich (SMS); InDesign Seitenbedienfeld und Musterseiten (HX) | Miniaturen, Ziehen zum Umordnen, Muster zuweisen | ja | — | [gelesen]; das Seitenbedienfeld im Detail ist [nicht geprüft] |
| Absatz- und Zeichenformate-Panel | HX override-text-styles; SMS customize-or-create-new-styles | Liste der Formate mit «basiert auf», Plus bei Abweichung, «Abweichungen löschen», «Neu definieren» | ja | — | [gelesen] |
| Optik der Bedienelemente | spectrum-css `components/actiongroup/index.css` Z. 17–60; Fluent-README Z. 42–46 (Assets-Lizenz) | Grössen S–XL und dichte Darstellung als CSS-Variablen; Systemschrift verwenden; Icons selbst gestalten oder mit MIT-Lizenz | ja, nur CSS-Ideen | Apache-2.0; Fluent-Schriften und -Icons: eigene Assets-Lizenz; Adobe Clean: keine Freigabe gefunden | [gelesen] |
| Web-Komponenten Spectrum oder Fluent | spectrum-web-components `1st-gen/package.json` Z. 167 (Lit), `.browserslistrc`; Fluent `packages/web-components/package.json` | — | nein ohne Bundler (ES-Module, Lit/FAST, Shadow DOM) | Apache-2.0 / MIT | [gelesen] |

---

## 6. Korrekturen an den Vorbefunden

1. **Vorbefund: «Rahmenverkettung als Code nur bei Scribus gefunden (scribus/pageitem_textframe.cpp und pageitem.h)»: widerlegt.**
   - Bei Scribus stimmt der Ort nur halb. Die Zeiger stehen in `pageitem.h` (Z. 1729–1730). Die Logik mit link, unlink, frameOverflows und firstInChain steht aber in **`scribus/pageitem.cpp`** (Z. 1020, 1124, 1204), nicht in pageitem_textframe.cpp. Dort stehen das Layout und die Weitergabe an Folgerahmen [gelesen (nachgeprüft)].
   - Verkettung als Code gibt es auch anderswo: **dolanmiu/docx** schreibt verkettete Word-Textfelder (`src/shapes/drawing/text-flow.ts` Z. 38–56, nachgeprüft), und **Open-XML-SDK** hat die Klasse `LinkedTextBox` (Schema-JSON Z. 657–685) [gelesen]. Beides betrifft nur das Dateiformat, nicht das Layout.
   - Der **IDML-Importer** von Scribus liest Ketten (`importidml.cpp` Z. 2164–2172, 673–681) [gelesen].
   - In eigenpal und superdoc wurde **keine** Verkettung gefunden. Ihre Textfelder haben eine feste Höhe, Überlauf wird abgeschnitten (eigenpal `layout/textbox-story-layout.ts` Z. 3–17, 70) [gelesen]. Gesucht wurde nur in wenigen Dateien, siehe 1.1.5.
2. **Vorbefund: «Ein kontextabhängiges Ribbon in den gelesenen Seiten nicht gefunden»: teilweise widerlegt.**
   - Belegt ist die **Struktur** der Office-Kontextreiter über die offiziellen Listen: 17 Tab-Sets in Word und 17 in PowerPoint [gemessen].
   - Belegt ist auch das **Add-in-Verfahren** (requestCreateControls/requestUpdate, nur Excel) und RibbonX `tabSet` [gelesen].
   - Eine fertige, quelloffene **Ribbon-Komponente** gibt es weiterhin nicht. Fluent UI hat keine; vorhanden sind nur Toolbar, Overflow, CommandBar und ResizeGroup [gelesen: Ordnerlisten]. In den UI-Bibliotheken wurden keine Kontextreiter gefunden. Die Codesuche war gesperrt.
3. **Vorbefund: «Nur angelesen: dolanmiu/docx, src/layout/ (paginate.ts, read-docx.ts)»: Die Pfade stimmen.** paginate.ts hat 6200 Zeilen (nachgeprüft), read-docx.ts 286. Neu ist der Zweck laut Kopfkommentar: Seiten «wie Word» legen, um Seitenzahlen von Textmarken und Inhaltsverzeichnissen zu finden, mit Spalten, Witwen- und keep-Regeln und Fussnoten. Das ist kein Editor-Renderer [gelesen (nachgeprüft)]. Die Annahme «docx ist nur ein Generator» stimmt für den aktuellen master also nicht. Ob das Layout in einer npm-Version enthalten ist, ist [nicht geprüft].
4. **Vorbefund: «eigenpal packages/core/src/layout/semantic-layout.ts und store/»: stimmt.** semantic-layout.ts hat 2900 Zeilen, `store/store/tree-store.ts` 988 [gemessen]. Weiterhin nur per grep gelesen.
5. **Vorbefund: «superdoc packages/layout-engine/»: stimmt** [gelesen: Ordnerliste]. Neu: Die Lizenz ist **AGPL-3.0** (packages/superdoc/package.json Z. 15). Code ist also nicht übernehmbar.
6. **Vorbefund: «Einrast-Berechnung von Moveable nur angelesen»: jetzt gelesen.** Die Datei heisst `Snappable.tsx`, nicht `.ts` (das gab 404). Dazu kommt der Ordner `ables/snappable/`. Der Mechanismus steht in 5 (Zeile «Magnetische Hilfslinien») [gelesen].
7. **Vorbefund: «Nicht geöffnet: die Excel-Listen»: jetzt geöffnet** und ausgewertet (30 Dateien) [gemessen]. Vollständigkeit der Dateiliste: [nicht geprüft], weil die Ordnerliste gekürzt sein kann.
8. **Korrekturen am Auftrag selbst:**
   - **VBA `TextFrame.ContainsText` gibt es nicht** (Seite 404). Richtig ist `TextFrame.HasText` [gemessen/gelesen].
   - **«Ausrichtungshilfslinien» in Word:** als Word-Funktion nicht gefunden, siehe 2B. Smart Guides sind für PowerPoint und InDesign belegt.
   - **PowerPoint kennt keine verketteten Textfelder** (offiziell nicht gefunden). Word kennt sie: Formformat → Verknüpfung erstellen.
   - **Standard für Rückgängig in Office:** 100 Schritte, nicht 20, wie ältere Quellen sagen [gelesen].

---

## 7. Offene Fragen

1. **Zielbrowser:** Darf der Code zur Laufzeit ES2015 und neuere Browser-Funktionen nutzen (ResizeObserver, Object.assign …)? Moveable und Guides sind ES5-Syntax, brauchen aber solche Laufzeit-APIs [gemessen]. dockview und docx sind ES2015.
2. **Lizenz des Editors:** Unter welcher Lizenz steht er? Davon hängt ab, ob nur Konzepte übernommen werden dürfen (Scribus GPL-2+, superdoc AGPL-3.0) oder auch Code aus MIT- bzw. Apache-Projekten. Bei Apache-2.0 müssen Lizenztext und NOTICE beiliegen.
3. **Wie fein soll der Fluss zwischen Rahmen sein?** Nur ganze Absätze, oder Absätze, die mitten in einer Zeile auf den nächsten Rahmen umbrechen? Das zweite braucht Zeilenmessung, das erste ist deutlich einfacher [vermutet].
4. **Bearbeitung über eine Kette:** Ein contenteditable-Element je Rahmen, mit Rückschreiben in die Story und Neuverteilen, oder eine versteckte Eingabefläche wie bei canvas-editor? Das zweite würde den heutigen Ansatz (contenteditable, HTML je Absatz) aufgeben.
5. **Datei-Austausch:** Soll IDML gelesen oder geschrieben werden? Wenn ja, fehlt die offizielle Spezifikation. Soll der Word-Export verkettete Textfelder als `linkedTxbx` schreiben (DrawingML plus VML-Fallback)?
6. **PPTX-Gruppen:** Soll PptxGenJS 3.12.0 weiter genutzt und um eine XML-Nachbearbeitung ergänzt werden, oder soll der eigene PowerPoint-Export die Gruppen schreiben?
7. **Undo:** Ganz auf Befehle umstellen, oder als Übergang ein Hybrid mit Abbildern nur des geänderten Bereichs?
8. **Vorbild-Version und Plattform:** Welche Word-, PowerPoint- und InDesign-Version (Windows oder Mac) soll die Oberfläche nachahmen? Die Hilfeseiten unterscheiden sich, die von Adobe nennen meist keine Version.
9. **Netzfreigaben:** Sollen unpkg.com und cdn.jsdelivr.net freigegeben werden? Dann liessen sich Paketgrössen ohne Download prüfen. Ausserdem: Sollen die in 1.2.4 genannten Freigaben bestehen bleiben?
10. **Vorbefund «nur bei Scribus gefunden»:** Wo und mit welchen Begriffen wurde damals gesucht? Ich kann die frühere Suche nicht nachvollziehen.

---

## 8. Die 20 Aussagen, von denen der Bauplan am stärksten abhängt

| # | Aussage | Adresse | Zeichen |
|---|---|---|---|
| 1 | In Word liegt der Text einer Textfeld-Kette **einmal** in der ersten Form (`wps:txbx id`). Die Folgeformen tragen nur `wps:linkedTxbx id seq`. | ECMA-376-1 §20.4.2.34, §20.4.2.37 (S. 3146); ML:openspecs/office_standards/ms-odrawxml/42d8d27f-4406-46d0-8238-3e209656f85f | [gelesen (nachgeprüft)] |
| 2 | In InDesign hat eine Story 1 bis n Textbehälter. Übersatz gehört zur Story. Die Kette läuft über `nextTextFrame` und `previousTextFrame`. | UXP:s/story/, UXP:t/text-frame/ | [gelesen] |
| 3 | Scribus: Der Text gehört der Kette (gemeinsamer, referenzgezählter Textblock). Jeder Rahmen kennt nur sein erstes Zeichen und das Ende. | RAW:scribusproject/scribus/master/scribus/text/storytext.h Z. 319; scribus/pageitem.cpp Z. 1096–1103, 1187–1192 | [gelesen] |
| 4 | Übersatz gibt es nur am letzten Rahmen der Kette. Neu gesetzt wird vom ersten ungültigen Rahmen vorwärts. | scribus/pageitem.cpp Z. 1020–1028 (nachgeprüft Z. 1020); scribus/pageitem_textframe.cpp Z. 1203–1233, 3086–3094 | [gelesen] |
| 5 | Beim Entketten bleibt der Text im vorderen Teil, nichts wird gelöscht (InDesign). Word: `BreakForwardLink` behält den Text in der ersten Kette. | HX:using/threading-text.html; ML:office/vba/api/word.textframe.breakforwardlink | [gelesen] |
| 6 | Reihenfolge der Stil-Anwendung in Word: Standards → Tabelle → Nummerierung → Absatz → Zeichen → direkt. | ECMA-376-1 §17.7.2 (S. 614–615) | [gelesen (nachgeprüft)] |
| 7 | Fett, Kursiv und weitere werden über die Stilebenen per XOR verknüpft. Direkt gewinnt, Standards «wahr» ergeben wahr. | ECMA-376-1 §17.7.3 (S. 615–616) | [gelesen (nachgeprüft)] |
| 8 | Umbruchregeln: widowControl ist standardmässig an, keepNext ist kettbar, keepLines, pageBreakBefore übersteuert keepNext. | ECMA-376-1 §17.3.1.44, §17.3.1.15, §17.3.1.14, §17.3.1.23 | [gelesen] |
| 9 | Word-Abschnitte sind keine Behälter. `sectPr` steht im letzten Absatz eines Abschnitts bzw. am Ende von body. | ECMA-376-1 §17.6.17 (S. 597) | [gelesen] |
| 10 | Gruppentransformation: Das Kinder-Rechteck (chOff/chExt) wird auf off/ext abgebildet, dann wird gespiegelt und gedreht. Verschachtelt: Skalierung multipliziert, Drehung addiert. | ECMA-376-1 §20.1.7.5 (S. 2840); Annex L.4.7.4 (S. 4847–4849) | [gelesen] |
| 11 | PptxGenJS (auch 4.0.1) kann keine Gruppen schreiben. `grpSp` gibt es nur als leere Wurzelgruppe. | RAW:gitbrent/PptxGenJS/master/src/gen-xml.ts Z. 102–103; CHANGELOG.md Z. 8–55 | [gemessen (nachgeprüft)] |
| 12 | PptxGenJS schreibt bei `fit: 'shrink'` ein `normAutofit` ohne fontScale. Das Verkleinern müsste der Editor selbst berechnen. | RAW:gitbrent/PptxGenJS/master/src/gen-xml.ts Z. 1103–1109 | [gelesen] |
| 13 | Platzhalter in PowerPoint: `ph` mit type und idx. idx ordnet beim Layoutwechsel zu. Die Erbregel Folie → Layout → Master ist nicht wörtlich belegt. | ECMA-376-1 §19.3.1.36 (S. 2574) | [gelesen]; Erbregel [vermutet] |
| 14 | Office-Ribbon-Aufbau: Tab-Set (je Objekttyp) → Reiter → Gruppe → Steuerelement. Word hat 17 Kontext-Tab-Sets. Befehle kommen mehrfach vor. | wordcontrols.xlsx Z. 2123–4144 (TabSetDrawingTools Z. 2812, nachgeprüft); RAW:OfficeDev/office-fluent-ui-command-identifiers/main/ | [gemessen] |
| 15 | Eigene Kontextreiter von Add-ins sind nur in Excel unterstützt (nicht Word, PowerPoint laut dieser Seite). Die Definition ist ein JSON. | ML:office/dev/add-ins/design/contextual-tabs | [gelesen] |
| 16 | Fluent UI hat keine Ribbon-Komponente. Der Überlauf-Algorithmus `priority-overflow` (Vanilla, MIT) arbeitet mit Priorität, «pinned» und ResizeObserver. | RAW:microsoft/fluentui/master/packages/react-components/priority-overflow/src/overflowManager.ts Z. 193–235; package.json Z. 2–18 | [gelesen] |
| 17 | Moveable arbeitet auf DOM und CSS-Transform. Das Vanilla-Bundle ist ES5-Syntax mit 245 551 Byte. Es gibt keine echte Gruppe, kein Undo und keine Z-Reihenfolge. | RAW:daybrush/moveable/master/packages/react-moveable/src/ables/Draggable.tsx Z. 243–260; MoveableGroup.tsx Z. 212–254; npm moveable 0.53.0 | [gelesen]/[gemessen] |
| 18 | Moveable rastet ein: Kanten- und Mittellinien anderer Objekte, Raster, Hilfslinien und Abstandslinien. Je Zielpunkt gewinnt die nächste Linie innerhalb von 5 px. Der Versatz wird auf die Ziehstrecke addiert. | …/ables/snappable/getTotalGuidelines.ts Z. 16–254; snap.ts Z. 251–315; Draggable.tsx Z. 200–204 | [gelesen] |
| 19 | Transaktions-Undo: eine Transaktion = ein Verlaufseintrag. Gesten werden gebündelt, die Auswahl wird mitgespeichert. Scribus: Transaktionen als Zustand aus Zuständen, verschachtelbar. | RAW:eigenpal/docx-editor/main/packages/core/src/store/store/tree-store.ts Z. 11 (nachgeprüft), 402, 878, 896; history-group.ts Z. 1–25; scribus/undomanager.cpp Z. 93–125, 327–371 | [gelesen] |
| 20 | Andock-Leiste: Das FlexLayout-Modell «Border» (gewählter Index oder −1 = zu, Grösse, sichtbar, Auto-Verstecken) passt zu einer InDesign-Leiste. FlexLayout selbst braucht React. dockview-core ist das einzige einbettbare UMD (ES2015, 404 KB). | RAW:caplin/FlexLayout/master/src/model/BorderNode.ts Z. 416–444; dockview-core 8.10.0 dist/ | [gelesen]/[gemessen] |
