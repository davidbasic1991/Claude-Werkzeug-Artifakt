# Alle Punkte: Bericht gegen Editor-Code (Commit-Stand Zweig hybrid-bau)

Ergebnisse der Sonnet-Subagenten aus statischem Lesen; von der Leitung nicht zeilenweise nachgeprüft.

| Nr | Bereich | Punkt | normale Seiten | Lernpfad | Beleg | Bemerkung |
|---|---|---|---|---|---|---|
| F001 | Format | Echte Word- und PowerPoint-Dateien sind meist Transitional mit anderen Namespaces, ECMA Teil 1 beschreibt Strict | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage zu Namespaces |
| F002 | Format | Word-Formen-Namespace schemas.microsoft.com/office/word/2010/wordprocessingShape | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: Word-Namespace |
| F003 | Word | Formatvorlagen-Bereich (unklar, nur über Suchzusammenfassung) | teilweise | ungeprüft | 12-text.js:336,471 | Formatvorlagen nur als Dialog, kein angedockter Bereich |
| F004 | Oberfläche | Classic und Single Line Ribbon im Desktop-Word (unklar) | teilweise | ungeprüft | 14-band.js:1 | Nur einzeilige Werkzeugzeile; kein Wechsel zu klassisch |
| F005 | Format | ECMA ST_PlaceholderType (unklar, nicht im Detail gelesen) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu ECMA |
| F006 | Format | ECMA Theme (unklar, nicht im Detail gelesen) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu ECMA |
| F007 | Format | ECMA Notizen / Notes (unklar, nicht im Detail gelesen) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu ECMA |
| F008 | Oberfläche | Auswahlbereich im Detail (PowerPoint, unklar) | fehlt | fehlt | S: auswahlbereich, ebenenliste, objektliste, Ebenenfenster; 17-panel.js:80 | Keine Objektliste gefunden |
| F009 | Technik | Zeilenumbruch-Logik in Scribus pageitem_textframe.cpp (unklar, nur per grep) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu Scribus |
| F010 | Technik | Scribus PageItem::restore() (unklar, nur per grep) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu Scribus |
| F011 | Technik | superdoc Dokumentkern, Undo, Eingabe und Toolbar (unklar) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu superdoc |
| F012 | Oberfläche | Fluent UI Drawer (unklar) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu Fluent UI |
| F013 | Oberfläche | Fluent UI Tabs (unklar) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu Fluent UI |
| F014 | Oberfläche | Fluent UI Slider (unklar) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu Fluent UI |
| F015 | Oberfläche | Spectrum Web Components gen2 (unklar) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu Spectrum |
| F016 | Format | Datei ist OPC-Paket: ZIP aus Teilen (Parts) und Beziehungen (Relationships) | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: OPC |
| F017 | Format | Teil word/document.xml als Hauptteil | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F018 | Format | Teile styles.xml, numbering.xml, settings.xml | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F019 | Format | Teile für Kopf- und Fusszeilen, Fuss- und Endnoten, Kommentare | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F020 | Format | Kopf- und Fusszeilen als Ziele expliziter Beziehungen vom Hauptteil | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F021 | Word | Trennung von Eigenschaften (Stile, Nummerierung) und Stories | vorhanden | vorhanden | 06-modell.js:480ff (doc.vorlagen); 49-lp-frei.js:9 | Vorlagen getrennt vom Inhalt; LP: lp-Vorlagen |
| F022 | Word | Story als Behälter für Absätze | vorhanden | vorhanden | 07-dossier.js (r.bloecke); 59-lernpfad.js:85 | Rahmen enthalten Blöcke |
| F023 | Technik | Story-Typen (MainText 1, TextFrame 5, PrimaryHeader 7 u. a., VBA WdStoryType) | nicht anwendbar | nicht anwendbar | - | VBA-API-Aussage |
| F024 | Technik | Auflistung StoryRanges aller Stories | nicht anwendbar | nicht anwendbar | - | VBA-API-Aussage |
| F025 | Format | Hierarchie body, Absatz (pPr), Lauf (rPr), Text (t) | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F026 | Word | Lauf ist Textstück mit einheitlicher Zeichenformatierung | vorhanden | vorhanden | 12-text.js:66ff; 59-lp-export.js:72 | LP-Modell führt Läufe; normal Inline-HTML |
| F027 | Format | Tabelle tbl, Zeile tr, Zelle tc, Zellen enthalten Absätze | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F028 | Format | Abschnittseigenschaften des letzten Abschnitts als sectPr am Body-Ende | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: sectPr |
| F029 | Format | Abschnittseigenschaften der übrigen Abschnitte im pPr des letzten Absatzes | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: sectPr |
| F030 | Word | Abschnittstypen nextPage, oddPage, evenPage, continuous, nextColumn | teilweise | ungeprüft | 07-dossier.js:54 | Nur Abschnitt ab neuer Seite (Seriendruck) |
| F031 | Word | Kopf- und Fusszeilen erben vom vorigen Abschnitt, wenn sie fehlen | fehlt | ungeprüft | 45-export-word.js kopfFuss; S: vorigen, wie vorherige, erbt Kopf | Kopf/Fuss nur dokumentweit |
| F032 | Format | Sechs Stilarten: Absatz, Zeichen, verknüpft, Tabelle, Nummerierung, Standards (docDefaults) | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: Stilarten |
| F033 | Format | Stil-Eigenschaften basedOn, next, link, uiPriority, qFormat, hidden | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: Stilattribute |
| F034 | Word | basedOn wirkt nur auf die gleiche Stilart, sonst wird es ignoriert | fehlt | ungeprüft | S: basedOn, basiertAuf, erbtVon; 45-export-word.js:364 | Keine Vorlagenvererbung; Export setzt fest Normal |
| F035 | Format | Nummerierung abstractNum mit Ebenen lvl (Aussehen) | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: abstractNum |
| F036 | Format | Nummerierungsinstanz num mit abstractNumId und lvlOverride | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: num |
| F037 | Format | Inhalt verweist nur auf num | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F038 | Format | Zeichnung inline, wie ein Zeichen in der Zeile | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: inline |
| F039 | Format | Zeichnung anchor, frei positioniert und an einer Textstelle verankert | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: anchor |
| F040 | Format | Zeichnungsinhalt: Bild, Form wps, Gruppe wpg, Zeichenfläche wpc | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F041 | Word | Textfeld als Form mit eigener Story txbxContent (Absätze und Tabellen) | vorhanden | vorhanden | 13-objekte.js:3; 49-lp-frei.js:8-9 | Freie Textrahmen mit eigenen Blöcken |
| F042 | Word | Stil-Reihenfolge: Standards, Tabelle, Nummerierung, Absatz, Zeichen, direkt | teilweise | ungeprüft | 06-modell.js:499; 47-direktformat.js | Nur Absatzvorlage und Direktformat belegt |
| F043 | Word | Innerhalb einer Stilart überschreibt die basedOn-Kette von der Wurzel nach unten | fehlt | ungeprüft | S: basedOn, basiertAuf, erbtVon | Keine Vererbungskette |
| F044 | Word | Direkte Formatierung gewinnt bei Umschalt-Eigenschaften (Fett, Kursiv, Kapitälchen, Grossbuchstaben, Durchgestrichen, Verborgen u. a.) | teilweise | ungeprüft | 12-text.js:78 | Fette/kursive Vorlage lässt sich so nicht abschalten |
| F045 | Word | Umschalt-Eigenschaften sonst per XOR über Tabelle, Absatz und Zeichen verknüpft | fehlt | ungeprüft | S: XOR-Umfeld zeichenvorlage, zeichenformat | Keine Zeichen-/Tabellenstile zum Verknüpfen gefunden |
| F046 | Word | XOR-Regel: ist der Standardwert wahr, ergibt die Verknüpfung wahr | fehlt | ungeprüft | S: zeichenvorlage, basedOn | Keine XOR-Logik gefunden |
| F047 | Word | Fett im Absatzstil plus Fett im Zeichenstil ergibt nicht fett | fehlt | ungeprüft | S: zeichenvorlage; 12-text.js:78 | Keine Zeichenvorlagen gefunden |
| F048 | Word | widowControl standardmässig an: keine einzelne Zeile allein auf einer Seite | fehlt | ungeprüft | S: widow, orphan, schusterjunge, hurenkind, witwen (js, css) | Keine Absatzkontrolle |
| F049 | Word | keepNext: Absatz bleibt auf der Seite des nächsten | teilweise | ungeprüft | 45-export-word.js:551,612,714 | keepNext nur im Word-Export |
| F050 | Word | keepNext-Ketten: passt die Kette nicht, beginnt sie auf einer neuen Seite | fehlt | ungeprüft | S: keepWithNext, mitNaechst, zusammenhalt | Keine Kettenlogik im Editor |
| F051 | Word | keepLines: alle Zeilen eines Absatzes auf einer Seite | fehlt | ungeprüft | S: keepLines, keepTogether, nichtTrennen, breakInside | Nur Tabellenzeilen im Export (45:480) |
| F052 | Word | pageBreakBefore übersteuert keepNext | fehlt | ungeprüft | S: pageBreakBefore, umbruchVor, seiteVor; 45:1111 | Keine Vorrangregel |
| F053 | Format | Layout wird nicht gespeichert, lastRenderedPageBreak ist nur ein Hinweis | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F054 | Word | Beim Öffnen wird neu umbrochen | teilweise | ungeprüft | 10-editor.js:562-660 | Seiten fest; Rest verschieben nur per Klick |
| F055 | Word | wrapNone: kein Umfluss, Objekt vor oder hinter dem Text (behindDoc) | vorhanden | vorhanden | 45-export-word.js:781-802; 49-lp-frei.js:15 | Freie Objekte ohne Umfluss, gestapelt |
| F056 | Word | wrapSquare: Umfluss um ein gedachtes Rechteck | fehlt | fehlt | S: umfluss, wrapSquare, textumbruch | Kein Rechteck-Umfluss |
| F057 | Word | Abstände distT, distB, distL, distR beim Umfluss | fehlt | fehlt | S: umfluss, wrapSquare, textumbruch | Keine Umflussabstände |
| F058 | Word | wrapText legt die Seite fest: bothSides, left, right, largest | fehlt | fehlt | S: umfluss, textumbruch, wrapText | Keine Seitenwahl |
| F059 | Word | wrapTight: Umfluss entlang des wrapPolygon | fehlt | fehlt | S: wrapTight, umfluss | Kein Konturumfluss |
| F060 | Word | wrapThrough: Umfluss auch durch Aussparungen des Polygons | fehlt | fehlt | S: wrapThrough, umfluss | Kein Durchfluss |
| F061 | Word | wrapTopAndBottom: Text nur oberhalb und unterhalb | teilweise | ungeprüft | 14-band.js:348-350 (bild.einsetzen) | Nur Bild als Block im Text |
| F062 | Word | Verknüpfte Textfelder: Text fliesst von einem ins nächste | fehlt | fehlt | S: verkett, textkette, naechsterRahmen, textfluss | Keine verknüpften Textrahmen |
| F063 | Oberfläche | Verknüpfung erstellen über Formformat, Text, Verknüpfung erstellen | fehlt | fehlt | S: verknüpfung erstellen, verkett, linkedTxbx | Kein Befehl |
| F064 | Word | Verknüpfung gilt für Word 365 (Windows, Mac, Web) und 2016 bis 2024 | nicht anwendbar | nicht anwendbar | - | Aussage zu Word-Versionen |
| F065 | Technik | VBA TextFrame.Overflowing: Text passt nicht ganz in den Rahmen | nicht anwendbar | nicht anwendbar | - | VBA-API-Aussage |
| F066 | Technik | VBA BreakForwardLink: Kette wird geteilt, der ganze Text bleibt in der ersten Kette | nicht anwendbar | nicht anwendbar | - | VBA-API-Aussage |
| F067 | Oberfläche | Gruppieren: mehrere Objekte per Strg-Klick wählen, dann Formformat oder Bildformat, Gruppieren | vorhanden | ungeprüft | 13-objekte.js:693-697,999 | Umschalt-Klick; LP-Import setzt Gruppen (49:481) |
| F068 | Word | Objekt mit «Mit Text in Zeile» lässt sich nicht gruppieren | vorhanden | ungeprüft | 14-band.js:321-358 | Bild im Text hat keine Gruppierbefehle |
| F069 | Oberfläche | Drehgriff zum Drehen eines Objekts | vorhanden | ungeprüft | 13-objekte.js:289,507 | LP-Import setzt nur Drehwerte (49:498) |
| F070 | Oberfläche | Umschalt beim Drehen rastet in 15°-Schritten | vorhanden | ungeprüft | 13-objekte.js:139,519 | Umschalt rastet 15° |
| F071 | Oberfläche | Ausrichten: Links, Mitte, Rechts, Oben, Mitte, Unten | vorhanden | ungeprüft | 63-ausrichten.js:27-31 | Sechs Ausrichtungen |
| F072 | Oberfläche | Gleichmässig verteilen erst ab drei Objekten | vorhanden | ungeprüft | 13-objekte.js:397-398 | Ab drei Einheiten |
| F073 | Oberfläche | Dialog «Raster und Führungslinien» | teilweise | ungeprüft | 13-objekte.js:987 | Nur Ein/Aus-Befehl, kein Dialog |
| F074 | Oberfläche | Objekte am Raster ausrichten | fehlt | fehlt | S: gitter, am raster, rasterweite | Treffer betreffen nur Tabellen/Übersichten |
| F075 | Oberfläche | An anderen Objekten ausrichten (Einrasten) | vorhanden | ungeprüft | 13-objekte.js:559-640 | Kanten und Mitten rasten |
| F076 | Oberfläche | Alt beim Ziehen hebt das Einrasten auf | vorhanden | ungeprüft | 13-objekte.js:561,630 | Alt zieht frei |
| F077 | Word | Raster- und Einrastbefehle wirken nur in der Drucklayout-Ansicht | nicht anwendbar | nicht anwendbar | - | Regel zu Words Ansichten |
| F078 | Word | Ausrichtungshilfslinien (Smart Guides) in Word (unklar) | vorhanden | ungeprüft | 13b-fuehrungslinien.js:140,262 | Intelligente Führungslinien |
| F079 | Word | Standard-Rückgängig: letzte 100 Aktionen, auch nach dem Speichern | vorhanden | vorhanden | 00-kern.js:298,402; 59-lernpfad.js:346 | 200 Schritte; Verhalten nach Speichern ungetestet |
| F080 | Word | Word im Web kann nur einfach rückgängig machen | nicht anwendbar | nicht anwendbar | - | Aussage zu Word im Web |
| F081 | Technik | VBA UndoRecord.StartCustomRecord und EndCustomRecord fassen Aktionen zu einem Undo-Schritt zusammen | nicht anwendbar | nicht anwendbar | - | VBA-API-Aussage |
| F082 | Format | Grundgerüst: document, body, p (pPr, optional sectPr), r (rPr, t), am Ende sectPr | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F083 | Format | Zeichnung: r/drawing, anchor oder inline, a:graphic, graphicData, wps oder wpg oder pic | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F084 | Format | mc:AlternateContent: Choice mit wps (DrawingML), Fallback mit VML (w:pict) | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F085 | Format | VML ist das ältere Vektorformat von Microsoft | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: VML |
| F086 | Format | Verkettete Textfelder DrawingML: erste Form trägt wps:txbx mit id und dem einzigen txbxContent | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F087 | Format | Folgeformen tragen nur wps:linkedTxbx mit id (Kettenkennung) und seq (Position) | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F088 | Format | txbx nur in der ersten Form, id dokumentweit eindeutig | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F089 | Format | Microsoft-Beispiel: Text Box 3 (txbx id 1), Text Box 4 (linkedTxbx id 1, seq 1) | nicht anwendbar | nicht anwendbar | - | Fremdes Formatbeispiel |
| F090 | Format | Erste Form der Kette hat implizit seq 0 | nicht anwendbar | nicht anwendbar | - | Vermutung zum Fremdformat |
| F091 | Format | VML-Verkettung über style mso-next-textbox:#Id, einfach verkettete Liste | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: VML |
| F092 | Format | Verteilung des VML-Texts auf die Kette (unklar) | nicht anwendbar | nicht anwendbar | - | Quellenaussage, nicht gefunden |
| F093 | Technik | dolanmiu/docx: Text nur in erster Form, Folgeformen linkedTxbx mit id und seq | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu dolanmiu/docx |
| F094 | Technik | Open-XML-SDK: LinkedTextBox mit Pflichtattributen Id und Sequence | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu Open-XML-SDK |
| F095 | Technik | Office-JS Document: body, sections, paragraphs | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F096 | Technik | Office-JS Document: getStyles und addStyle | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F097 | Technik | Office-JS Document: getSelection | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F098 | Technik | Office-JS Document: undo, redo, undoClear (ab WordApiDesktop 1.4) | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F099 | Technik | Office-JS Body und Section: getHeader, getFooter, pageSetup | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F100 | Technik | Office-JS Paragraph: Einzüge, Abstände, style | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F101 | Technik | Office-JS Paragraph: insertTextBox | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F102 | Technik | Office-JS Range: pages, storyType | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F103 | Technik | Office-JS Style: baseStyle, nextParagraphStyle, linkStyle | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F104 | Technik | Office-JS Shape (ab WordApiDesktop 1.2): left, top, width, height, rotation | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F105 | Technik | Office-JS Shape: textFrame, textWrap, parentGroup | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F106 | Technik | Office-JS ShapeGroup: shapes, ungroup | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F107 | Technik | Word.TextFrame ohne Verknüpfung (next, previous) | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F108 | Technik | Word.TextFrame ohne Übersatz-Merkmal | nicht anwendbar | nicht anwendbar | - | Office-JS-API |
| F109 | Technik | WordApiDesktop nur auf Desktop (Windows, Mac, iPad) | nicht anwendbar | nicht anwendbar | - | Aussage zur API-Verfügbarkeit |
| F110 | Technik | VBA Shape: Anchor, WrapFormat, GroupItems, ZOrder | nicht anwendbar | nicht anwendbar | - | VBA-API |
| F111 | Technik | VBA TextFrame.Next und TextFrame.Previous | nicht anwendbar | nicht anwendbar | - | VBA-API |
| F112 | Technik | VBA TextFrame.HasText | nicht anwendbar | nicht anwendbar | - | VBA-API |
| F113 | Technik | VBA TextFrame.ContainingRange (ganze durchfliessende Story) | nicht anwendbar | nicht anwendbar | - | VBA-API |
| F114 | Technik | VBA TextFrame.ValidLinkTarget | nicht anwendbar | nicht anwendbar | - | VBA-API |
| F115 | Technik | VBA TextFrame.Overflowing (Wiederholung von F065) | nicht anwendbar | nicht anwendbar | - | VBA-API |
| F116 | Technik | VBA TextFrame.BreakForwardLink (Wiederholung von F066) | nicht anwendbar | nicht anwendbar | - | VBA-API |
| F117 | Technik | Seitenzahl über Range.Information(wdActiveEndPageNumber) als vom Layout berechneter Wert | nicht anwendbar | nicht anwendbar | - | VBA-API |
| F118 | Technik | API ist inhaltsorientiert (Body, Absatz, Bereich), Formen als eigene Zeichnungsschicht mit eigener Story je Textfeld | nicht anwendbar | nicht anwendbar | - | Vermutung zur Word-API |
| F119 | Technik | Seitenzahlen als abgeleitete Grössen | nicht anwendbar | nicht anwendbar | - | Vermutung zur Word-API |
| F120 | Oberfläche | Kontextreiter Formformat für Formen und Textfelder | vorhanden | ungeprüft | 14-band.js:321 | Kontextreiter "Objekt" statt Formformat |
| F121 | Oberfläche | Kontextreiter Bildformat für Bilder | vorhanden | ungeprüft | 14-band.js:339 | Kontextreiter "Bild" |
| F122 | Oberfläche | Kontextreiter Tabellenentwurf und Tabellenlayout nur bei einer Tabelle | teilweise | ungeprüft | 14-band.js:359 | Ein Reiter "Tabelle" statt zwei |
| F123 | Oberfläche | Bei schmalem Fenster wird die Gruppe «Anordnen» zu einer aufklappbaren Schaltfläche | teilweise | ungeprüft | 14-band.js:707-762 | Allgemeines "Mehr", keine eigene Anordnen-Schaltfläche |
| F124 | Oberfläche | Befehlskennungen: Hierarchie Tab-Set, Reiter, Gruppe, Steuerelement | nicht anwendbar | nicht anwendbar | - | Messung an Microsoft-Befehlsliste |
| F125 | Oberfläche | Listenspalten: Control Name, Control Type, Tab Set, Tab, Group, Parent Control, Secondary Parent Control, Policy ID | nicht anwendbar | nicht anwendbar | - | Spalten der Microsoft-Liste |
| F126 | Oberfläche | Word hat 20 normale Reiter | nicht anwendbar | nicht anwendbar | - | Quellenzählung Word |
| F127 | Oberfläche | Word hat 23 Kontextreiter in 17 Tab-Sets | nicht anwendbar | nicht anwendbar | - | Quellenzählung Word |
| F128 | Oberfläche | Tab-Set TabSetDrawingTools mit Reiter TabDrawingToolsFormat | nicht anwendbar | nicht anwendbar | - | Microsoft-Kennungen |
| F129 | Oberfläche | Tab-Sets TabSetPictureTools und TabSetTableTools, Tabellen mit Reitern Design und Layout | nicht anwendbar | nicht anwendbar | - | Microsoft-Kennungen |
| F130 | Oberfläche | Formformat: 7 Gruppen mit 153 Steuerelement-Zeilen | nicht anwendbar | nicht anwendbar | - | Quellenzählung Word |
| F131 | Oberfläche | Steuerelementtypen: button, toggleButton, gallery, menu, splitButton, checkBox, dialogBoxLauncher | nicht anwendbar | nicht anwendbar | - | Typenliste der Microsoft-Quelle |
| F132 | Oberfläche | Ein Befehl kommt mehrfach vor (Menü und Gruppe) | vorhanden | ungeprüft | 14-band.js:323; 13-objekte.js:880 | Befehle in Band und Menü |
| F133 | Technik | Befehl und Platzierung sind getrennt | vorhanden | ungeprüft | 14-band.js B(); 13-objekte.js:999 (LW.befehl) | Befehl getrennt von Platzierung |
| F134 | Oberfläche | Schnellzugriffsleiste hängt nicht vom aktiven Reiter ab | fehlt | fehlt | S: schnellzugriff, quickAccess, favorit, schnellstart | Keine Schnellzugriffsleiste |
| F135 | Oberfläche | Schnellzugriffsleiste steht über oder unter dem Menüband | fehlt | fehlt | S: schnellzugriff, quickAccess, schnellstart | Keine Schnellzugriffsleiste |
| F136 | Oberfläche | Schnellzugriffsleiste nimmt nur Befehle auf und ist nicht mehrzeilig | fehlt | fehlt | S: schnellzugriff, quickAccess, angeheftete Befehle | Keine Schnellzugriffsleiste |
| F137 | Oberfläche | Schnellzugriffsleiste als eigene Zuordnung «None (Quick Access Toolbar)» mit 14 Einträgen in Word | nicht anwendbar | nicht anwendbar | - | Quellenzählung Word |
| F138 | Oberfläche | Vereinfachtes einzeiliges Menüband als Standard in Word im Web, umschaltbar auf klassisch | teilweise | ungeprüft | 14-band.js:1,834 | Einzeilig, einklappbar; kein klassischer Modus belegt |
| F139 | Oberfläche | Befehle wandern bei Platzmangel in «Weitere Optionen» | vorhanden | ungeprüft | 14-band.js:707-762 | Überzählige Werkzeuge wandern in "Mehr" |
| F140 | Oberfläche | Einzeiliges Menüband in Desktop-Word (unklar) | teilweise | ungeprüft | 14-band.js:1 | App einzeilig; Word-Desktop-Vorbild ungeklärt |
| F141 | Oberfläche | Lineal ein- und ausblenden über Ansicht, Lineal | vorhanden | ungeprüft | 79-lineal.js:1-12; 14-band.js:255 | Lineal schaltbar |
| F142 | Oberfläche | Tabulatorwähler links, Klick setzt einen Tab | fehlt | fehlt | 79-lineal.js:4; S: tabstopp, tabulator | Kein Tabulatorwähler |
| F143 | Oberfläche | Tab entfernen durch Ziehen nach unten | fehlt | fehlt | 79-lineal.js:4; S: tabstopp | Keine setzbaren Tabs |
| F144 | Oberfläche | Einzugsmarken als Dreieck und Quadrat | fehlt | fehlt | 79-lineal.js:4; S: einzugsmarke | Keine Einzugsmarken |
| F145 | Oberfläche | Navigationsbereich mit Überschriften, Seitenminiaturen und Suche | vorhanden | teilweise | 54-navigation.js:1,21; 11-seiten.js:14,116; 07-dossier.js D.index | LP-Seitennamen belegt; Index erfasst keine lp-Blöcke |
| F146 | Oberfläche | Überschriften im Navigationsbereich per Ziehen verschieben | teilweise | ungeprüft | 54-navigation.js:226; S: dragstart | Abschnitte per Knopf/Taste, Ziehen nicht gefunden |
| F147 | Oberfläche | Kontextreiter von Add-ins gibt es nur in Excel (RibbonApi 1.2, SharedRuntime 1.1), nicht in Word | nicht anwendbar | nicht anwendbar | - | Add-in-API-Aussage |
| F148 | Technik | Add-in-Kontextreiter-Definition als JSON an Office.ribbon.requestCreateControls | nicht anwendbar | nicht anwendbar | - | Add-in-API |
| F149 | Technik | Sichtbarkeit der Add-in-Kontextreiter über Office.ribbon.requestUpdate | nicht anwendbar | nicht anwendbar | - | Add-in-API |
| F150 | Format | RibbonX tabSet idMso=TabSetPictureTools erweitert nur bestehende Kontextreiter-Sets | nicht anwendbar | nicht anwendbar | - | RibbonX-Fremdformat |
| F151 | Format | [MS-OI29500]: Abweichungen von Word vom Standard, z. B. keine Textfelder in Fussnoten, Kommentaren oder anderen Textfeldern | nicht anwendbar | nicht anwendbar | - | Spezifikationsaussage; Export beachtet Fussnotenfall (45:854) |
| F152 | Format | [MS-ODRAWXML]: Erweiterungen wps, wpg und wpc | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu Spezifikation |
| F153 | Technik | Layout-Engine, Umbruch-Algorithmus und Speicherdatenstrukturen von Word (unklar, nicht öffentlich beschrieben) | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu Word-Interna |
| F154 | Technik | Desktop und Web haben getrennte Layout-Umsetzungen | nicht anwendbar | nicht anwendbar | - | Vermutung zu Word-Interna |
| F155 | Technik | Word nutzt intern eine Story-Teilung | nicht anwendbar | nicht anwendbar | - | Vermutung zu Word-Interna |
| F156 | Format | Presentation-Teil verweist auf Folienmaster, Folienlayouts, Folien und Designs (theme) | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F157 | Format | Optional Notizen, Notizenmaster und Handzettelmaster | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F158 | PowerPoint | Folienlayout legt Standardaussehen und Lage der Objekte für neue Folien fest | vorhanden | ungeprüft | 06-modell.js:14-45 | Layouts bestimmen Platzhalter und Lage |
| F159 | Format | Layout ist per Beziehung vom Master verknüpft, Folien referenzieren es implizit | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F160 | Format | Platzhalter p:nvPr/p:ph mit type, idx, orient, sz, hasCustomPrompt | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: p:ph |
| F161 | PowerPoint | idx ordnet Platzhalter beim Layoutwechsel zu | vorhanden | ungeprüft | 06-modell.js:111-135 | Zuordnung über Platzhaltername/Rolle statt idx |
| F162 | PowerPoint | Erbregel Folie, Layout, Master (im Referenztext nicht ausdrücklich gefunden) | teilweise | ungeprüft | 06-modell.js:28-45,189ff; 67-master.js:2 | Lage und Hintergrund erben; volle Kette unbelegt |
| F163 | Format | Textstil-Listen titleStyle, bodyStyle, otherStyle mit je neun Ebenen (CT_TextListStyle) | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F164 | Format | clrMap im Master, je Folie überschreibbar mit clrMapOvr | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: clrMap |
| F165 | Format | Formen-Baum p:cSld > p:spTree mit sp, grpSp, pic, graphicFrame, cxnSp | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage: spTree |
| F166 | PowerPoint | Reihenfolge im Baum ist die Z-Reihenfolge | vorhanden | vorhanden | 13-objekte.js:3; 49-lp-frei.js:15 | Reihenfolge ist Stapelfolge |
| F167 | PowerPoint | Keine Seiten und kein Textfluss, die Folie ist eine feste Fläche | vorhanden | ungeprüft | 06-modell.js:9-12; 10-editor.js:602 | Feste Folie; Restverschieben nur bei Dokumenten |
| F168 | PowerPoint | Verknüpfte Textfelder in PowerPoint (unklar, offiziell nicht gefunden) | nicht anwendbar | nicht anwendbar | - | Quellenaussage, offiziell ungeklärt |
| F169 | PowerPoint | Keine Verknüpfungsfunktion in den gelesenen JS-Klassen TextFrame, Shape, ShapeCollection | nicht anwendbar | nicht anwendbar | - | API-Aussage |
| F170 | PowerPoint | Verknüpfte Textfelder laut einer Community-Antwort nicht vorhanden (unklar, nur Suchtreffer) | nicht anwendbar | nicht anwendbar | - | Quellenaussage aus Community |
| F171 | PowerPoint | normAutofit verkleinert Text über fontScale | fehlt | ungeprüft | S: autofit, fontScale, normAutofit, Text verkleinern | Kein Schrumpfen; Export setzt autoFit false |
| F172 | PowerPoint | normAutofit reduziert den Zeilenabstand über lnSpcReduction | fehlt | ungeprüft | S: lnSpcReduction, autofit | Keine automatische Zeilenabstandsreduktion |
| F173 | PowerPoint | spAutoFit passt die Form an den Text an | fehlt | ungeprüft | S: spAutoFit, autoHoehe, Höhe anpassen, wächst mit; 10-editor.js:579 | Rahmen wächst nicht mit |
| F174 | Format | Fehlt das Autofit-Element, gibt es kein Autofit | nicht anwendbar | nicht anwendbar | - | Reine Fremdformat-Aussage |
| F175 | Technik | PptxGenJS schreibt normAutofit ohne fontScale, PowerPoint verkleinert erst bei Bearbeitung | nicht anwendbar | nicht anwendbar | - | Quellenaussage zu PptxGenJS |
| F176 | Technik | Gruppe hat off und ext (Lage und Grösse) sowie chOff und chExt (Rechteck der Kinder) | nicht anwendbar | nicht anwendbar | - | Fremdformat-Aussage zu Gruppenkoordinaten |
| F177 | Technik | Beim Zeichnen wird das Kinder-Rechteck auf off und ext abgebildet (verschoben und skaliert) | nicht anwendbar | nicht anwendbar | 46-import-pptx.js:171-186 | Fremdformat: PPTX-Gruppenabbildung |
| F178 | Technik | Danach Spiegelung um die Mitte, dann Drehung um die Mitte | nicht anwendbar | nicht anwendbar | 46-import-pptx.js:171-186 | Fremdformat: PPTX-Spiegelung und Drehung |
| F179 | Technik | Verschachtelte Gruppen: Skalierungen und Spiegelungen werden multipliziert, Drehungen addiert | nicht anwendbar | nicht anwendbar | 46-import-pptx.js:171-186 | Fremdformat: verschachtelte PPTX-Gruppen |
| F180 | Technik | Ist off gleich chOff und ext gleich chExt, keine Skalierung; Gruppe verschieben über off | nicht anwendbar | nicht anwendbar | 46-import-pptx.js:171-186 | Fremdformat: PPTX-Gruppenkoordinaten |
| F181 | Technik | Umrechnungsformel x' = off.x + (x - chOff.x) * ext.cx / chExt.cx (unklar, nicht nachgerechnet) | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: vermutete Umrechnungsformel |
| F182 | Format | rot in 1/60000 Grad, 5 400 000 entspricht 90 Grad | nicht anwendbar | nicht anwendbar | 42-export-pptx.js:1495 | Fremdformat: Winkeleinheit |
| F183 | Format | Spezifikationstext nennt an einer Stelle 1/64000 (Fehler laut PowerPoint-Agent, vom Orchestrator nicht geprüft) | nicht anwendbar | nicht anwendbar | Listentext | Quellenaussage über Spezifikationsfehler |
| F184 | PowerPoint | Smart Guides: rote gestrichelte Linien beim Verschieben zum Ausrichten an anderen Objekten | vorhanden | teilweise | 13-objekte.js:559-598; 13b-fuehrungslinien.css; 49-lp-frei.js:12 | Andere Linienfarbe; Lernpfad nur Frei-Rahmen |
| F185 | PowerPoint | Smart Guides zum Ausrichten an den Folienkanten | vorhanden | teilweise | 13-objekte.js:570-573; 49-lp-frei.js:12 | Lernpfad nur Frei-Rahmen belegt |
| F186 | PowerPoint | Smart Guides für gleichmässige Abstände | vorhanden | teilweise | 13b-fuehrungslinien.js:2; 49-lp-frei.js:12 | Lernpfad nur Frei-Rahmen belegt |
| F187 | PowerPoint | Raster aus 1-Zoll-Quadraten mit einstellbarem Punktabstand | fehlt | fehlt | S: rasterweite, punktraster, gitter, Rasterlinie, gridSize | Kein Zeichenraster gefunden |
| F188 | PowerPoint | Objekte am Raster ausrichten | fehlt | fehlt | S: amRaster, snapToGrid, gridSnap, raster | Kein Rasterfang gefunden |
| F189 | PowerPoint | Zwei Zeichnungsführungen | fehlt | fehlt | S: Hilfslinie setzen/ziehen, doc.hilfslinien, zeichnungsführung | Keine setzbaren Führungen |
| F190 | PowerPoint | Alt beim Ziehen hebt das Einrasten auf | vorhanden | teilweise | 13-objekte.js:630; 49-lp-frei.js:12 | Lernpfad nur Frei-Rahmen belegt |
| F191 | PowerPoint | Ausrichten und Verteilen relativ zueinander oder zur Folie | vorhanden | teilweise | 63-ausrichten.js:28-35, 45; 49-lp-frei.js:12 | Lernpfad nur Frei-Rahmen belegt |
| F192 | Oberfläche | Auswahlbereich über Start, Auswählen, Auswahlbereich | fehlt | fehlt | S: auswahlbereich, Objektliste, Ebenenliste | Keine Objektliste gefunden |
| F193 | PowerPoint | Rückgängig: Standard sind 100 Schritte | vorhanden | vorhanden | 00-kern.js:298, 402; 59-lernpfad.js:346; 59-lp-einfuegen.js:187 | 200 Schritte statt 100 |
| F194 | PowerPoint | Anzahl der Rückgängig-Schritte einstellbar unter Optionen, Erweitert | fehlt | fehlt | S: MAX_SCHRITTE, undo.max, Rückgängig-Schritte | Anzahl ist fest |
| F195 | Format | p:sld > p:cSld > p:spTree mit nvGrpSpPr (cNvPr id 1) und grpSpPr mit leerem xfrm | nicht anwendbar | nicht anwendbar | 42-export-pptx.js:1233 | Fremdformat: PPTX-Folienbaum |
| F196 | Format | Formen p:sp mit p:nvSpPr/p:nvPr/p:ph für Platzhalter | nicht anwendbar | nicht anwendbar | 42-export-pptx.js:1141 | Fremdformat: PPTX-Platzhalter |
| F197 | Format | Textkörper p:txBody mit bodyPr, lstStyle, a:p > a:r > a:t | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: PPTX-Textkörper |
| F198 | Format | Gruppe p:grpSp mit grpSpPr/xfrm: off, ext, chOff, chExt | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: PPTX-Gruppe |
| F199 | Format | Gruppen-Transform mit rot, flipH, flipV | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: PPTX-Gruppentransformation |
| F200 | Format | sldLayout mit Attributen showMasterSp und type | nicht anwendbar | nicht anwendbar | 42-export-pptx.js:1050, 1134 | Fremdformat: Layoutattribute |
| F201 | Format | sld mit clrMapOvr, transition und timing | nicht anwendbar | nicht anwendbar | 42-export-pptx.js:1309 | Fremdformat: Folienelemente |
| F202 | Technik | Open-XML-SDK: GroupShape, GroupShapeProperties, TransformGroup mit ChildOffset und ChildExtents | nicht anwendbar | nicht anwendbar | Listentext | API: Open-XML-SDK |
| F203 | Format | In PresentationML kein Speicherort für verkettete Textfelder (unklar) | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: unklare PresentationML-Aussage |
| F204 | Format | linkedTxbx gehört zu WordprocessingDrawing, nicht zu PresentationML | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: WordprocessingDrawing |
| F205 | Technik | Presentation: slides | nicht anwendbar | nicht anwendbar | Listentext | API: PowerPoint Presentation |
| F206 | Technik | Presentation: slideMasters (ab 1.3) | nicht anwendbar | nicht anwendbar | Listentext | API: slideMasters |
| F207 | Technik | Presentation: getSelectedShapes (ab 1.5) | nicht anwendbar | nicht anwendbar | Listentext | API: getSelectedShapes |
| F208 | Technik | Presentation: insertSlidesFromBase64 | nicht anwendbar | nicht anwendbar | Listentext | API: insertSlidesFromBase64 |
| F209 | Technik | Slide: layout, slideMaster, shapes | nicht anwendbar | nicht anwendbar | Listentext | API: Slide |
| F210 | Technik | SlideMaster: layouts, shapes, theme | nicht anwendbar | nicht anwendbar | Listentext | API: SlideMaster |
| F211 | Technik | Shape: left und top in Punkt, rotation | nicht anwendbar | nicht anwendbar | Listentext | API: Shape-Lage |
| F212 | Technik | Shape: setZOrder und zOrderPosition | nicht anwendbar | nicht anwendbar | Listentext | API: Z-Reihenfolge |
| F213 | Technik | Shape: placeholderFormat, group, parentGroup, level | nicht anwendbar | nicht anwendbar | Listentext | API: Shape-Eigenschaften |
| F214 | Technik | ShapeCollection.addGroup und ShapeGroup.ungroup (PowerPointApi 1.8) | nicht anwendbar | nicht anwendbar | Listentext | API: Gruppieren |
| F215 | Technik | TextFrame.autoSizeSetting (ab 1.4) | nicht anwendbar | nicht anwendbar | Listentext | API: autoSizeSetting |
| F216 | Technik | PowerPointApi 1.8 verfügbar auf Windows ab 2504 und auf Mac ab 16.96 | nicht anwendbar | nicht anwendbar | Listentext | API-Verfügbarkeit |
| F217 | Technik | VBA ShapeRange.Group liefert eine Shape | nicht anwendbar | nicht anwendbar | Listentext | API: VBA Group |
| F218 | Technik | VBA Shape.GroupItems liefert die Kinder | nicht anwendbar | nicht anwendbar | Listentext | API: VBA GroupItems |
| F219 | Technik | Gruppieren ändert die Indexnummern der Shapes-Auflistung | nicht anwendbar | nicht anwendbar | Listentext | API: VBA-Indexnummern |
| F220 | Technik | Folie als Formenliste, Gruppe als Form mit Kinderliste (entspricht spTree und grpSp) | nicht anwendbar | nicht anwendbar | Listentext | Vermutetes API-Modell |
| F221 | Oberfläche | 23 normale Reiter, darunter TabSlideMaster, TabHandoutMaster und TabNotesMaster | nicht anwendbar | nicht anwendbar | Listentext | Quellenmessung: PowerPoint-Reiter |
| F222 | Oberfläche | 25 Kontextreiter in 17 Tab-Sets | nicht anwendbar | nicht anwendbar | Listentext | Quellenmessung: PowerPoint-Kontextreiter |
| F223 | Oberfläche | Tab-Set TabSetDrawingTools mit Reiter TabDrawingToolsFormat, 6 Gruppen und 114 Steuerelement-Zeilen | teilweise | ungeprüft | 14-band.js:321 | Kontextreiter «Objekt», deutlich kleinerer Umfang |
| F224 | Oberfläche | Kontext-Sets TabSetPictureTools und TabSetTableTools | vorhanden | ungeprüft | 14-band.js:339, 359 | Reiter Bild und Tabelle |
| F225 | Oberfläche | Schnellzugriffsleiste mit 12 Einträgen | teilweise | ungeprüft | 14-band.js:873; S: Schnellzugriff | Rückgängig-Knöpfe belegt, keine Schnellzugriffsleiste gefunden |
| F226 | Technik | Eigene Kontextreiter von Add-ins laut Seite contextual-tabs nur in Excel | nicht anwendbar | nicht anwendbar | Listentext | API: Add-in-Reiter |
| F227 | Technik | RibbonApi 1.3 führt Excel, PowerPoint und Word auf (Windows ab 2606, Mac ab 16.109.1) | nicht anwendbar | nicht anwendbar | Listentext | API: RibbonApi-Verfügbarkeit |
| F228 | Technik | Ob Kontextreiter in PowerPoint über RibbonApi möglich sind (unklar) | nicht anwendbar | nicht anwendbar | Listentext | Offene API-Frage |
| F229 | Oberfläche | Ausrichten in Formformat bzw. Bildformat unter Anordnen | vorhanden | ungeprüft | 14-band.js:325, 354 | In Kontextreitern Objekt und Bild |
| F230 | Oberfläche | Format-Bereich rechts, andockbar (unklar) | vorhanden | ungeprüft | 17-panel.js:1 | Panel rechts; Andockbarkeit nicht geprüft |
| F231 | Oberfläche | Lineale (unklar) | teilweise | ungeprüft | 79-lineal.js:1-6 | Nur Lineal oben, reine Anzeige |
| F232 | Oberfläche | Miniaturleiste der Folien (unklar) | vorhanden | ungeprüft | 11-seiten.js:12-31, 139 | Vorschaubilder in der Seitenleiste |
| F233 | Oberfläche | Unterschiede zwischen den Plattformen (unklar) | nicht anwendbar | nicht anwendbar | Listentext | Offene Quellenfrage zu Plattformen |
| F234 | InDesign | Objekthierarchie: Application, Document, Spread (Druckbogen), Page | teilweise | teilweise | 11-seiten.js:1-4; 59-lernpfad.js:85 | Dokument und Seiten, kein Druckbogen |
| F235 | Technik | Document: Sammlung spreads | nicht anwendbar | nicht anwendbar | Listentext | API: spreads |
| F236 | Technik | Document: Sammlung pages | nicht anwendbar | nicht anwendbar | Listentext | API: pages |
| F237 | Technik | Document: Sammlung masterSpreads | nicht anwendbar | nicht anwendbar | Listentext | API: masterSpreads |
| F238 | Technik | Document: Sammlung layers | nicht anwendbar | nicht anwendbar | Listentext | API: layers |
| F239 | Technik | Document: Sammlung stories | nicht anwendbar | nicht anwendbar | Listentext | API: stories |
| F240 | Technik | Document: Sammlung paragraphStyles | nicht anwendbar | nicht anwendbar | Listentext | API: paragraphStyles |
| F241 | Technik | Document: Sammlung paragraphStyleGroups | nicht anwendbar | nicht anwendbar | Listentext | API: paragraphStyleGroups |
| F242 | Technik | Document: Sammlung characterStyles | nicht anwendbar | nicht anwendbar | Listentext | API: characterStyles |
| F243 | Technik | Document: Sammlung objectStyles | nicht anwendbar | nicht anwendbar | Listentext | API: objectStyles |
| F244 | Technik | Document: Sammlung tableStyles | nicht anwendbar | nicht anwendbar | Listentext | API: tableStyles |
| F245 | Technik | Document: Sammlung cellStyles | nicht anwendbar | nicht anwendbar | Listentext | API: cellStyles |
| F246 | Technik | Document: Sammlung guides | nicht anwendbar | nicht anwendbar | Listentext | API: guides |
| F247 | InDesign | Page: Elternobjekt ist Spread oder MasterSpread | teilweise | ungeprüft | 67-master.js:1-4 | Ein Master nur in Präsentationen |
| F248 | InDesign | Page: appliedMaster | teilweise | ungeprüft | 10-editor.js:173; 67-master.js:2 | Master je Folie nur abschaltbar |
| F249 | InDesign | Page: masterPageItems | teilweise | teilweise | 10-editor.js:173-178; 59-lernpfad.js:188-195 | Nur Präsentationsmaster; Lernpfad Register und Fuss |
| F250 | InDesign | MasterSpread hat selbst appliedMaster, ein Muster kann auf einem anderen beruhen | fehlt | fehlt | 67-master.js:4; S: master | Keine Master-Vererbung |
| F251 | InDesign | PageItem ist gemeinsame Basis von TextFrame, Rectangle, Oval, Polygon, GraphicLine, Group | vorhanden | teilweise | 13-objekte.js:2-4; 49-lp-frei.js:12 | Lernpfad nur Frei-Rahmen belegt |
| F252 | InDesign | PageItem-Eltern: Spread, Gruppe, Text (verankert) oder Zelle | teilweise | ungeprüft | 13-objekte.js:2; 64-symbole.js:3 | Seite, Gruppe, Textfluss; Zelle nicht belegt |
| F253 | InDesign | Ebene eines PageItem über itemLayer | fehlt | fehlt | S: itemLayer, doc.ebenen, doc.layers | Nur Stapelfolge, keine Ebenen |
| F254 | InDesign | Story getrennt vom Rahmen, TextFrame.parentStory verweist auf sie | fehlt | fehlt | 46-import-pptx.js, 10-editor.js:618-632; S: story, parentStory-Ketten (verkett, nextFrame) | Blöcke gehören direkt zum Rahmen |
| F255 | InDesign | Story.textContainers: 1 bis n Textbehälter (Rahmen oder Textpfade) | fehlt | fehlt | S: verkett, nextFrame, naechsterRahmen | Kein Text über mehrere Rahmen |
| F256 | InDesign | Story.overflows: Übersatz gehört zur Story | teilweise | ungeprüft | 10-editor.js:524-607 | Überlauf je Seite statt Story |
| F257 | InDesign | TextFrame.overflows mit gleichem Wortlaut wie Story | teilweise | ungeprüft | 10-editor.js:562-607 | Hinweis «Seite zu voll» |
| F258 | InDesign | Übersatz ist Text, der in keinen Rahmen mehr passt | teilweise | ungeprüft | 10-editor.js:592, 601 | Überlauf wird in Millimetern gemeldet |
| F259 | InDesign | Kette über previousTextFrame und nextTextFrame setzbar, NothingEnum trennt | fehlt | fehlt | S: verkett, nextFrame, naechsterRahmen, kette | Keine Rahmenkette |
| F260 | Technik | startTextFrame, endTextFrame, textFrameIndex | nicht anwendbar | nicht anwendbar | Listentext | API: Textrahmen-Eigenschaften |
| F261 | InDesign | Musterobjekte erscheinen auf jeder zugewiesenen Seite und sind dort nicht wählbar | teilweise | teilweise | 10-editor.js:173-178; 13-objekte.js:421; 59-lernpfad.js:188 | Nur Präsentationsmaster; Lernpfad-Gerüst nicht beschreibbar |
| F262 | InDesign | Überschreiben (Override) erzeugt eine editierbare, weiterhin verbundene Kopie | fehlt | fehlt | 67-master.js:4; S: override, verbund, überschrieben | Zurückholen entfernt aus Master, keine Verbindung |
| F263 | InDesign | Nur geänderte Attribute lösen sich vom Muster | fehlt | fehlt | S: override, eigeneWerte, verknuepf, verbund | Kein attributweises Lösen |
| F264 | InDesign | Verkettete Rahmen werden gemeinsam überschrieben | fehlt | fehlt | S: verkett, override | Weder Ketten noch Überschreiben |
| F265 | InDesign | Lösen (Detach) ist dauerhaft | fehlt | fehlt | 67-master.js:100-110 | Kein Lösen je Seite |
| F266 | InDesign | «Remove All Local Overrides» setzt pro Druckbogen zurück | teilweise | ungeprüft | 66-folien.js:143-158, 270 | Nur Folienlayout zurücksetzen |
| F267 | InDesign | Ebenen gelten über alle Seiten, auch Musterseiten | fehlt | fehlt | S: doc.ebenen, doc.layers, Ebene anlegen | Keine dokumentweiten Ebenen |
| F268 | Oberfläche | Vorderste Ebene steht oben im Ebenen-Bedienfeld | fehlt | fehlt | S: Ebenen-Panel, ebenenfeld, Ebenenliste | Kein Ebenen-Bedienfeld |
| F269 | InDesign | ParagraphStyle: basedOn | fehlt | fehlt | 12-text.js:465-468; S: basiertAuf, basedOn | Neue Vorlage ist Kopie |
| F270 | InDesign | ParagraphStyle: nextStyle | teilweise | ungeprüft | 10-editor.js:808-816 | Nur fest: nach Überschrift Standard |
| F271 | InDesign | Formatgruppen (paragraphStyleGroups) | fehlt | fehlt | S: formatgruppe, vorlagengruppe | Keine Formatgruppen |
| F272 | InDesign | Neue Formate sind standardmässig «Basiert auf [Kein Absatzformat]» | teilweise | ungeprüft | 12-text.js:465-468 | Neue Vorlage eigenständig, keine Basis-Option |
| F273 | InDesign | Änderung des Basisformats ändert die abhängigen Formate mit | fehlt | fehlt | 12-text.js:465-468; S: basiertAuf | Keine Vererbung zwischen Vorlagen |
| F274 | InDesign | Objektformate: je Kategorie drei Zustände an, aus, ignoriert | fehlt | fehlt | 14-band.js:~330; S: objektformat, objektvorlage | Nur Gestaltung kopieren gefunden |
| F275 | InDesign | Verankerte Objekte über Ankerzeichen: Inline, Über Zeile, Eigene | teilweise | ungeprüft | 64-symbole.js:3; 14-band.js:~350 | Bild im Textfluss; keine drei Ankerarten |
| F276 | InDesign | Verketten über In-Port und Out-Port | fehlt | fehlt | S: verkett, nextFrame, kette | Keine Ports |
| F277 | Oberfläche | Rotes Plus im Out-Port zeigt Übersatz | teilweise | ungeprüft | 10-editor.js:583-592 | Überlaufstreifen statt rotem Plus |
| F278 | InDesign | Entketten: Text bleibt als Übersatz erhalten, nichts wird gelöscht | fehlt | fehlt | S: verkett, uebersatz, overset | Kein Entketten |
| F279 | InDesign | Wird ein verketteter Rahmen gelöscht, fliesst sein Text in den nächsten | fehlt | fehlt | S: verkett, nextFrame, naechsterRahmen | Kein Weiterfluss beim Löschen |
| F280 | InDesign | Fluss-Modus manuell (unklar, nur Suchzusammenfassung) | fehlt | fehlt | S: verkett, fliess | Kein manueller Rahmenfluss |
| F281 | InDesign | Fluss-Modus halbautomatisch mit Alt (unklar, nur Suchzusammenfassung) | fehlt | fehlt | S: verkett, fliess | Kein halbautomatischer Rahmenfluss |
| F282 | InDesign | Fluss-Modus automatisch mit Umschalt, legt neue Seiten an (unklar, nur Suchzusammenfassung) | teilweise | ungeprüft | 44-import-word.js:476-509; 48-import-html.js:601-634 | Neue Seiten nur beim Import belegt |
| F283 | InDesign | Smart Text Reflow fügt beim Tippen Seiten an oder entfernt sie | fehlt | fehlt | 10-editor.js:602-632; S: automatisch neue Seite | Beim Tippen nur Hinweis, manueller Befehl |
| F284 | InDesign | Smart Text Reflow arbeitet mit Primärtextrahmen (verkettete Rahmen auf der Musterseite) | fehlt | fehlt | S: primär, verkett (verkett gesucht) | Keine Primärtextrahmen-Kette |
| F285 | InDesign | Seiten anfügen am Ende der Story, des Abschnitts oder des Dokuments | fehlt | fehlt | 10-editor.js:624-628 | Neue Seite folgt direkt, nicht wählbar |
| F286 | InDesign | Option «Auf Primärtextrahmen beschränken» | fehlt | fehlt | S: verkett; 10-editor.js:611-632 | Option fehlt |
| F287 | InDesign | Option «Leere Seiten löschen» nur, wenn der Rahmen das einzige Objekt der Seite ist | fehlt | fehlt | S: leere Seiten, ueberlauf | Kein automatisches Löschen gefunden |
| F288 | InDesign | Absatzsetzer (Standard) bewertet den ganzen Absatz und kann frühere Zeilen ändern | fehlt | fehlt | S: absatzsetzer, composer, text-wrap pretty | Kein Absatzsetzer |
| F289 | InDesign | Einzeilensetzer setzt Zeile für Zeile | ungeprüft | ungeprüft | S: composer, text-wrap | Browser-Zeilenumbruch nicht nachgewiesen |
| F290 | InDesign | Wahl des Setzers je Absatzformat (composer) | fehlt | fehlt | S: composer, absatzsetzer, textWrapStil | Keine Wahl je Vorlage |
| F291 | InDesign | Umbruchoption keepWithNext | teilweise | ungeprüft | 45-export-word.js:511, 612-623 | Nur keepNext im Word-Export |
| F292 | InDesign | Umbruchoption keepLinesTogether | teilweise | ungeprüft | 40-export-pdf.js:445-520; ../css/59-kasten.css:4 | Nur für Kästen |
| F293 | InDesign | Umbruchoption keepFirstLines | fehlt | fehlt | S: keepFirst, orphan, schusterjunge, widowControl | Keine Option |
| F294 | InDesign | Umbruchoption keepLastLines | fehlt | fehlt | S: keepLast, widow, hurenkind, widowControl | Keine Option |
| F295 | InDesign | Umbruchoption startParagraph (Spalte, Rahmen, Seite) | fehlt | fehlt | 45-export-word.js:1097; S: umbruchDavor, seiteDavor | pageBreakBefore nur intern im Export |
| F296 | InDesign | Umbruchzeichen brauchen verkettete Rahmen, sonst wird der Rest Übersatz | fehlt | fehlt | S: Seitenumbruch-Befehl, Seitenumbruch einfügen, verkett | Keine Umbruchzeichen mit Rahmenkette |
| F297 | InDesign | Textumfluss um Begrenzungsrahmen, Objektform oder Kontur, mit Abständen | fehlt | fehlt | S: textumfluss, umfliess, shape-outside, textWrap, float | Kein Textumfluss |
| F298 | InDesign | Textumfluss wirkt auf Text derselben Ebene und darunter | fehlt | fehlt | S: textumfluss, umfliess, textWrap | Kein Textumfluss |
| F299 | InDesign | Rahmen kann «Textumfluss ignorieren» setzen | fehlt | fehlt | S: textumfluss, textWrap | Option fehlt |
| F300 | Technik | Scripting: textWrapPreferences mit textWrapMode, textWrapOffset, inverse | nicht anwendbar | nicht anwendbar | Listentext | API: textWrapPreferences |
| F301 | InDesign | Grundlinienraster je Dokument, auch je Rahmen | fehlt | fehlt | S: grundlinien, baseline.?grid, registerhaltig | Kein Grundlinienraster |
| F302 | Format | Absatzeigenschaft alignToBaseline | fehlt | fehlt | S: alignToBaseline, grundlinien, baseline | Keine Absatzeigenschaft |
| F303 | InDesign | Abweichungen von Formaten werden mit einem Pluszeichen neben dem Formatnamen angezeigt | fehlt | fehlt | S: abweichung, vorlage-abweich | Kein Pluszeichen gefunden |
| F304 | Oberfläche | «Abweichungen löschen» | vorhanden | ungeprüft | 47-direktformat.js:138-155; 14-band.js:205 | Direkte Formatierung entfernen |
| F305 | Oberfläche | «Format neu definieren» | fehlt | fehlt | S: neu definieren, vorlage aktualisieren, aus Auswahl | Nur Anwenden, kein Neudefinieren |
| F306 | InDesign | Rangfolge bei Konflikten von Abweichungen (unklar) | nicht anwendbar | nicht anwendbar | Listentext | Offene InDesign-Quellenfrage |
| F307 | InDesign | Transformieren: ein Referenzpunkt bestimmt den Drehpunkt | teilweise | teilweise | 13-objekte.js:507-512; 49-lp-frei.js:12 | Nur Mitte; Lernpfad nur Frei-Rahmen |
| F308 | InDesign | Positive Winkel drehen gegen den Uhrzeigersinn | fehlt | fehlt | 13-objekte.js:148, 286; S: Gegenuhrzeigersinn | Positive Winkel drehen im Uhrzeigersinn |
| F309 | Technik | Scripting: transform(in CoordinateSpaces, ...) | nicht anwendbar | nicht anwendbar | Listentext | API: transform |
| F310 | Technik | Koordinatenräume PASTEBOARD, PARENT, INNER, PAGE, SPREAD | nicht anwendbar | nicht anwendbar | Listentext | API: Koordinatenräume |
| F311 | Oberfläche | Intelligente Hilfslinien erscheinen vorübergehend beim Erstellen | fehlt | fehlt | S: hilfslinie, smartguide; fuehrung/einrasten in 58-werkzeugleiste.js | Beim Erstellen keine Linien gefunden |
| F312 | Oberfläche | Intelligente Hilfslinien erscheinen vorübergehend beim Verschieben, Skalieren und Drehen | teilweise | teilweise | 13-objekte.js:507-512, 600-630; 49-lp-frei.js:12 | Drehen ohne Linien; Lernpfad nur Frei-Rahmen |
| F313 | Oberfläche | Smart Guides zeigen Mitten und Kanten | vorhanden | teilweise | 13-objekte.js:559-578; 49-lp-frei.js:12 | Lernpfad nur Frei-Rahmen belegt |
| F314 | Oberfläche | Smart Dimensions | vorhanden | teilweise | 13b-fuehrungslinien.js:2; 49-lp-frei.js:12 | Lernpfad nur Frei-Rahmen belegt |
| F315 | Oberfläche | Smart Spacing (gleiche Abstände) | vorhanden | teilweise | 13b-fuehrungslinien.js:2; 49-lp-frei.js:12 | Lernpfad nur Frei-Rahmen belegt |
| F316 | InDesign | «An Hilfslinien ausrichten» gilt für Lineal-Hilfslinien und das Grundlinienraster | fehlt | fehlt | S: doc.hilfslinien, grundlinien, Hilfslinie setzen | Weder Lineal-Führungen noch Grundlinienraster |
| F317 | InDesign | Fangzone wird in Pixeln angegeben | vorhanden | teilweise | 13-objekte.js:610, 632; 49-lp-frei.js:12 | Fest 6 px; Lernpfad nur Frei-Rahmen |
| F318 | Oberfläche | Strg bzw. Befehl beim Ziehen schaltet das Einrasten vorübergehend ab | vorhanden | teilweise | 13-objekte.js:610, 630; 49-lp-frei.js:12 | Alt statt Befehl; Lernpfad Frei-Rahmen |
| F319 | Technik | app.doScript(..., undoMode) führt ein Skript als eine Transaktion aus | nicht anwendbar | nicht anwendbar | Listentext | API: doScript |
| F320 | Technik | UndoModes.ENTIRE_SCRIPT macht das ganze Skript zu einem Undo-Schritt | nicht anwendbar | nicht anwendbar | Listentext | API: UndoModes |
| F321 | Technik | Scripting: undo() | nicht anwendbar | nicht anwendbar | Listentext | API: undo() |
| F322 | Technik | Scripting: undoHistory | nicht anwendbar | nicht anwendbar | Listentext | API: undoHistory |
| F323 | Oberfläche | Verlaufsbedienfeld (Seite nicht gelesen) | fehlt | fehlt | 00-kern.js:443; S: Verlaufspanel, Verlaufsliste, undoHistory | Kein Verlaufsbedienfeld |
| F324 | Format | IDML-Importer von Scribus liest am TextFrame Self, ParentStory und NextTextFrame | nicht anwendbar | nicht anwendbar | Listentext | Quellenaussage: Scribus-IDML-Importer |
| F325 | Format | NextTextFrame mit dem Wert «n» bedeutet: kein Nachfolger | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: NextTextFrame |
| F326 | Format | Text aus idPkg:Story-Dateien mit ParagraphStyleRange | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: IDML-Story |
| F327 | Technik | Text wird über link() auf die Kette verteilt | nicht anwendbar | nicht anwendbar | Listentext | Quellenaussage: Scribus link() |
| F328 | Technik | Scribus wertet PreviousTextFrame nicht aus | nicht anwendbar | nicht anwendbar | Listentext | Quellenaussage: Scribus |
| F329 | Format | BasedOn wird auf den Elternstil abgebildet | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: BasedOn-Abbildung |
| F330 | Format | IDML-Paket: ZIP mit mimetype und designmap.xml | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: IDML-Paket |
| F331 | Format | Ordner Spreads, MasterSpreads, Stories, Resources (Styles.xml, Fonts.xml, Graphic.xml, Preferences.xml), XML | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: IDML-Ordner |
| F332 | Format | ItemTransform als Matrix aus 6 Zahlen | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: ItemTransform |
| F333 | Format | PathGeometry mit Ankerpunkten | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: PathGeometry |
| F334 | Technik | Kette über Verweise der Rahmen gespeichert, Text einmal in einer eigenen Story | nicht anwendbar | nicht anwendbar | Listentext | Quellenaussage: Kettenspeicherung |
| F335 | Format | designmap.xml: Attribut StoryList am Document | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: StoryList |
| F336 | Format | designmap.xml: Verweise idPkg:Spread, idPkg:MasterSpread, idPkg:Story mit src | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: designmap-Verweise |
| F337 | Format | designmap.xml: Layer | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: Layer |
| F338 | Format | Spread: TextFrame mit Self, ParentStory, PreviousTextFrame="n", NextTextFrame="n" | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: TextFrame |
| F339 | Format | Spread: ItemTransform mit 6 Zahlen | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: ItemTransform |
| F340 | Format | Spread: PathGeometry mit PathPointType Anchor | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: PathPointType |
| F341 | Format | Spread: Page mit AppliedMaster | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: AppliedMaster |
| F342 | Format | Story: ParagraphStyleRange mit AppliedParagraphStyle | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: ParagraphStyleRange |
| F343 | Format | Story: CharacterStyleRange mit AppliedCharacterStyle | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: CharacterStyleRange |
| F344 | Format | Story: Content und Br | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: Content und Br |
| F345 | Format | Styles.xml: BasedOn unter Properties | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: BasedOn |
| F346 | Format | Styles.xml: Wurzel RootParagraphStyleGroup | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: RootParagraphStyleGroup |
| F347 | Format | Kette als NextTextFrame und PreviousTextFrame mit der Self-Kennung des Nachbarn gespeichert (Annahme) | nicht anwendbar | nicht anwendbar | Listentext | Fremdformat: vermutete Kettenspeicherung |
| F348 | Technik | UXP-Skripte (.idjs) laufen in InDesign und InDesign Server ab v18.0 | nicht anwendbar | nicht anwendbar | Listentext | API: UXP-Skripte |
| F349 | Technik | Plug-ins mit manifest.json und persistenten Bedienfeldern ab v18.5 | nicht anwendbar | nicht anwendbar | Listentext | API: UXP-Plug-ins |
| F350 | Technik | TextFrame.parentStory | nicht anwendbar | nicht anwendbar | Listentext | API: parentStory |
| F351 | Technik | TextFrame.previousTextFrame und nextTextFrame | nicht anwendbar | nicht anwendbar | Listentext | API: Rahmenkette |
| F352 | Technik | TextFrame.overflows | nicht anwendbar | nicht anwendbar | Listentext | API: overflows |
| F353 | Technik | TextFrame.geometricBounds [y1, x1, y2, x2] | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API: geometricBounds |
| F354 | Technik | TextFrame.textFramePreferences | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API: textFramePreferences |
| F355 | Technik | TextFrame.textWrapPreferences | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API: textWrapPreferences |
| F356 | Technik | TextFrame.anchoredObjectSettings | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API: anchoredObjectSettings |
| F357 | Technik | TextFrame.recompose(): Text wird ausdrücklich neu berechnet | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API: recompose |
| F358 | Technik | TextFrame.fit() | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API: fit |
| F359 | Technik | TextFrame.override() | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API: override |
| F360 | Technik | TextFrame.detach() | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API: detach |
| F361 | Technik | TextFrame.transform() | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API: transform |
| F362 | Technik | Ereignisse afterSelectionChanged, afterContextChanged, afterSelectionAttributeChanged mit addEventListener | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API: Ereignisse |
| F363 | Technik | Ereignis «Text geändert» (unklar, nicht gefunden) | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-API, laut Bericht nicht gefunden |
| F364 | Oberfläche | Werkzeugleiste als Spalte, verschiebbar | teilweise | ungeprüft | 58-werkzeugleiste.js:146-188; Suche andock, dock | Senkrechte Leiste da, Verschieben nicht gefunden |
| F365 | Oberfläche | Verwandte Werkzeuge gruppiert (kleines Dreieck) | teilweise | ungeprüft | 58-werkzeugleiste.js:92-106 | Gruppen durch Striche, kein Dreieck |
| F366 | Oberfläche | Versteckte Werkzeuge erscheinen bei Lang-Klick | fehlt | ungeprüft | 58-werkzeugleiste.js:117-143; Suche langklick, longpress, halten | Nur Material-Vorschau beim Darüberfahren |
| F367 | Oberfläche | Tastenkürzel gedrückt halten wechselt das Werkzeug vorübergehend | teilweise | ungeprüft | 58-werkzeugleiste.js:497-523 | Nur Leertaste wechselt vorübergehend zur Hand |
| F368 | Oberfläche | Dock ist eine senkrechte Gruppe am Rand | teilweise | ungeprüft | 17-panel.js:149-165; 03-glas.js:362 | Rechter Randbereich, keine Bedienfeldgruppen |
| F369 | Oberfläche | Blaue Ablagezonen zeigen, wo ein Bedienfeld landet | fehlt | ungeprüft | Suche andock, dock, ablagezone | Keine Ablagezonen gefunden |
| F370 | Oberfläche | Bedienfeld an einen Reiter oder an eine Gruppe am Titelbalken ziehen | fehlt | ungeprüft | Suche andock, dock; 17-panel.js:149-170 | Reiter fest, nicht ziehbar |
| F371 | Oberfläche | Doppelpfeil klappt das Dock zu Symbolen zusammen | teilweise | ungeprüft | 03-glas.js:242-300 | Zuklappen, kein Zusammenklappen zu Symbolen |
| F372 | Oberfläche | Dockbreite ziehbar, schmal heisst ohne Beschriftung | teilweise | ungeprüft | 03-glas.js:319-326,362 | Breite ziehbar; Reiter stets als Symbole |
| F373 | Oberfläche | Layout wird automatisch gespeichert | vorhanden | ungeprüft | 03-glas.js:375-406 | Fixierung und Breite werden gemerkt |
| F374 | Oberfläche | Tab blendet alle Bedienfelder aus | fehlt | ungeprüft | Suche key 'Tab', alle Bereiche ausblenden, fokusmodus | Tab dient Fokus, Text, Objekten |
| F375 | Oberfläche | Umschalt+Tab blendet alle ausser Werkzeugleiste und Steuerung aus | fehlt | ungeprüft | wie F374 | Kein Umschalt+Tab zum Ausblenden |
| F376 | Oberfläche | Arbeitsbereiche sind benannte Layouts der Bedienfelder | fehlt | ungeprüft | Suche arbeitsbereich, workspace | Keine benannten Layouts gefunden |
| F377 | Oberfläche | Eingebaute Arbeitsbereiche lassen sich nicht löschen | fehlt | ungeprüft | wie F376 | Keine Arbeitsbereiche vorhanden |
| F378 | Oberfläche | Eigenschaften-Bedienfeld (Properties) ist kontextabhängig (unklar) | vorhanden | ungeprüft | 17-panel.js:35-90,203-210 | Eigenschaften folgen Auswahl |
| F379 | Oberfläche | Steuerungsbedienfeld ist kontextabhängig und oben angedockt (unklar) | teilweise | ungeprüft | 14-band.js:304-365,439 | Kontextreiter oben, kein eigenes Steuerungsfeld |
| F380 | Oberfläche | Kontextabhängige Aufgabenleiste schwebt über dem Dokument | vorhanden | ungeprüft | 17-panel.js:374-395 | Schwebeleiste an Textmarkierung |
| F381 | Oberfläche | Aufgabenleiste hat einen Menüpunkt, der das Eigenschaften-Bedienfeld öffnet | fehlt | ungeprüft | 17-panel.js:383-389 | Schwebeleiste ohne Eintrag zum Eigenschaften-Panel |
| F382 | Oberfläche | Lineal-Einheiten unter Voreinstellungen, Einheiten | fehlt | ungeprüft | 79-lineal.js:1,19; Suche einheit | Lineal nur cm |
| F383 | Oberfläche | Die waagrechte Einheit gilt für Tabulatoren und Einzüge | fehlt | ungeprüft | 79-lineal.js:4 | Weder Einheitenwahl noch Tabulatoren oder Einzüge |
| F384 | Oberfläche | Ein Wechsel der Einheit ändert nur die Anzeige | fehlt | ungeprüft | 79-lineal.js:19; Suche einheit | Kein Einheitenwechsel |
| F385 | Oberfläche | Rechtsklick auf den Linealschnittpunkt ändert beide Einheiten | fehlt | ungeprüft | 79-lineal.js:5; Suche nullpunkt, einheit | Lineal ohne Rechtsklick-Einheiten |
| F386 | InDesign | Nullpunkt (Druckbogen, Seite oder Bund) (unklar, nur Suchzusammenfassung) | fehlt | ungeprüft | 79-lineal.js:2,109 | Null fest am Seitenrand |
| F387 | Oberfläche | Seiten- und Druckbogenhilfslinien liegen auf der gewählten Ebene und folgen deren Sichtbarkeit und Sperre | fehlt | ungeprüft | Suche Ebene, Layer, Hilfslinie | Keine Ebenen, keine bleibenden Hilfslinien |
| F388 | Oberfläche | Hilfslinien aus dem Lineal ziehen | fehlt | ungeprüft | 79-lineal.js:3-5 | Lineal nur Anzeige |
| F389 | Oberfläche | «Hilfslinien erstellen» erzeugt Hilfslinien als Raster | fehlt | ungeprüft | Suche Hilfslinie; 13-objekte.js:588-594 | Nur temporäre Einrastlinien |
| F390 | InDesign | Liquid Layout mit hilfslinienbasierten Regeln | fehlt | ungeprüft | Suche liquid layout, layoutanpassung | Nicht gefunden |
| F391 | Technik | Trennung Story, Textbehälter, Rahmen (öffentlich belegt) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage zur InDesign-Architektur |
| F392 | Technik | Kette über nextTextFrame und previousTextFrame (öffentlich belegt) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage zur InDesign-Kette |
| F393 | Technik | recompose() als ausdrückliche Neuberechnung (öffentlich belegt) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage zu recompose |
| F394 | Technik | Wahl des Setzers je Absatzformat (öffentlich belegt) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage zum InDesign-Setzer |
| F395 | Technik | Skripte als eine Transaktion mit wählbarem Undo-Modus (öffentlich belegt) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage zu InDesign-Skripten |
| F396 | Technik | Textmodell pro Story getrennt von den Rahmen, eine Setz-Phase verteilt die Zeilen auf die Rahmen | fehlt | fehlt | Suche verkett, storyId, story (auch 59-*, 48-lp*, 49) | Kein Story-Modell; LP-Treffer «story» ist Bausteinart |
| F397 | Technik | Boss-Klassen (unklar, nicht belegt) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Unbelegte InDesign-Interna |
| F398 | Technik | Command-Prozessor (unklar, nicht belegt) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Unbelegte InDesign-Interna |
| F399 | Technik | Datenstruktur des Satzergebnisses (unklar, nicht belegt) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Unbelegte InDesign-Interna |
| F400 | Technik | Algorithmus von Smart Text Reflow (unklar, nicht belegt) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Unbelegte InDesign-Interna |
| F401 | Technik | Text unsichtbar messen (Canvas measureText mit Cache aus Text und Schrift, oder DOM-Messung) | vorhanden | vorhanden | 44-import-word.js:482-499; 65-schaubild.js:189; 49-lp-frei.js:6 | Unsichtbare DOM- und Canvas-Messung, Cache ungeprüft |
| F402 | Technik | Absätze in Fragmente über Seiten bzw. Rahmen zerlegen | fehlt | ungeprüft | 10-editor.js:611-630; 44-import-word.js:500-512 | Nur ganze Blöcke umverteilt |
| F403 | Technik | keepNext-Ketten und Witwenregel als Regeln einer Füllschleife | teilweise | ungeprüft | 44-import-word.js:488-512; Suche keepNext, witwe | Importschleife hält Überschrift; keine Witwenregel |
| F404 | Technik | Inkrementell ab dem geänderten Absatz neu setzen und stoppen, sobald der Zustand gleich ist | fehlt | ungeprüft | 10-editor.js:529-575 | Nur Überlaufprüfung inkrementell, kein Neusatz |
| F405 | Oberfläche | Ribbon-Befehle als Daten: Tab-Set, Reiter, Gruppe, Steuerelement | vorhanden | ungeprüft | 14-band.js:70-78,193-365 | Reiter, Gruppen, Teile als Daten |
| F406 | Oberfläche | Steuerelement-Typen button, toggle, gallery, menu, split, combo | teilweise | ungeprüft | 14-band.js:70-78,521,692-700 | Knopf, Menü, Schalter, Felder; kein Split |
| F407 | Oberfläche | Ein Befehl mit vielen Platzierungen | vorhanden | ungeprüft | 00-kern.js:447; 14-band.js:70-78; 13-objekte.js:855 | Befehls-ID mehrfach platziert |
| F408 | Oberfläche | Kontext-Set erscheint bei passender Auswahl | vorhanden | ungeprüft | 14-band.js:304-365,439 | Kontextreiter Objekt, Bild, Tabelle |
| F409 | Format | Eigene Befehlskennungen statt Microsoft-idMso | vorhanden | vorhanden | 00-kern.js:447; 59-lp-einfuegen.js:284-287 | Eigene Befehlskennungen |
| F410 | Oberfläche | Elemente mit Priorität und «angeheftet»-Merker | teilweise | ungeprüft | 14-band.js:760-762; Suche angeheftet | Rang vorhanden, kein Angeheftet-Merker |
| F411 | Technik | ResizeObserver zur Breitenmessung | vorhanden | ungeprüft | 14-band.js:897 | ResizeObserver |
| F412 | Oberfläche | Elemente ein- und ausblenden gegen die verfügbare Breite | vorhanden | ungeprüft | 14-band.js:729-765 | Überzähliges wandert in «Mehr» |
| F413 | Oberfläche | Gruppen stufenweise verkleinern: gross, klein, Menü | teilweise | ungeprüft | 14-band.js:757-762 | Zwei Stufen: ohne Beschriftung, dann «Mehr» |
| F414 | Oberfläche | Schnellzugriffsleiste unabhängig vom Reiter, nur mit Befehlen | fehlt | ungeprüft | Suche schnellzugriff, quickaccess, angeheftet | Nur Rückgängig/Wiederholen fest (14-band.js) |
| F415 | Oberfläche | Schnellzugriffsleiste über oder unter dem Ribbon | fehlt | ungeprüft | wie F414 | Keine wählbare Lage |
| F416 | PowerPoint | Freie Platzierung als DOM-Element per CSS-Transform | vorhanden | ungeprüft | 13-objekte.js:279-296,670-680 | Position in mm, Drehung per CSS-Transform |
| F417 | Oberfläche | Beim Skalieren bleibt die Gegenecke fest (Richtung −1/0/1 gespeichert) | vorhanden | ungeprüft | 13-objekte.js:534-562 | Gegenseite fest, Richtung aus Griffname |
| F418 | Oberfläche | Umschalt beim Skalieren hält das Seitenverhältnis | vorhanden | ungeprüft | 13-objekte.js:544-550 | Bei Bildern kehrt Umschalt um |
| F419 | PowerPoint | Master, Layout, Folie mit Platzhaltern (type und idx) | teilweise | ungeprüft | 06-modell.js:13-30; 67-master.js:2; 42-export-pptx.js:1074; Suche idx | Platzhalternamen, eigenes idx nicht gefunden |
| F420 | PowerPoint | Drei Textstil-Listen je Master | fehlt | ungeprüft | Suche titleStyle, bodyStyle, otherStyle | Nur gemeinsame Formatvorlagen |
| F421 | PowerPoint | Folie als feste Fläche ohne Fluss | vorhanden | nicht anwendbar | 06-modell.js:9-30 | Feste Folienfläche; LP ist keine Folie |
| F422 | Format | Folien- und Seitenmodell als JSON | vorhanden | vorhanden | 06-modell.js:246-290; 59-lernpfad.js:5-8 | JSON-Modell |
| F423 | Technik | Transformationsmatrix je Objekt | fehlt | ungeprüft | 13-objekte.js:2; Suche matrix( | x, y, b, h, drehung statt Matrix |
| F424 | Oberfläche | Drehen um die Mitte | vorhanden | ungeprüft | 13-objekte.js:509-532 | Drehen um Mitte |
| F425 | Oberfläche | Winkel einrasten, Umschalt = 15° | vorhanden | ungeprüft | 13-objekte.js:140-145 | Umschalt rastet 15° |
| F426 | Oberfläche | Spiegeln um die Mitte | fehlt | ungeprüft | Suche flipH, flipV, spiegeln, scale(-1 | Kein Objektspiegeln; Treffer betreffen anderes |
| F427 | PowerPoint | Gruppe als Knoten mit off, ext, chOff, chExt | fehlt | ungeprüft | 13-objekte.js:146; Suche chOff | Gruppe nur Merkmal rahmen.gruppe |
| F428 | Technik | Beim Gruppieren chOff = off und chExt = ext setzen | fehlt | ungeprüft | Suche chOff, chExt | Keine Treffer |
| F429 | Technik | Kinder in Gruppenkoordinaten | fehlt | ungeprüft | 13-objekte.js:146 | Kinder behalten Seitenkoordinaten |
| F430 | Technik | PPTX-Export der Gruppen per JSZip-Nachbearbeitung | fehlt | ungeprüft | 42-export-pptx.js:1232; Suche grpSp, gruppe | Kein Erzeugen von Objektgruppen gefunden |
| F431 | InDesign | Eine Story pro Kette | fehlt | fehlt | Suche verkett, storyId, story (inkl. LP-Dateien) | Keine Rahmenketten |
| F432 | Technik | Rahmen halten nur storyId und Reihenfolge | fehlt | fehlt | wie F431; 06-modell.js:260 | Rahmen halten Blöcke direkt |
| F433 | Technik | Text liegt einmal, je Rahmen ein berechnetes Stück (bei Scribus firstChar und maxChars) | fehlt | fehlt | wie F431 | Keine berechneten Textstücke je Rahmen |
| F434 | Format | Export: erste Form txbx id, weitere Formen linkedTxbx id seq | fehlt | fehlt | 45-export-word.js:855-875; Suche linkedTxbx (inkl. 59-lp-export) | Textfelder unverkettet bzw. kein Kettenexport |
| F435 | Oberfläche | Nur der aktive Rahmen ist contenteditable, die anderen sind Anzeigen | fehlt | fehlt | wie F431 | Ohne Ketten keine passiven Kettenanzeigen |
| F436 | InDesign | Übersatz nur am letzten Rahmen der Kette | fehlt | fehlt | 10-editor.js:562-580 | Überlauf je Seite; LP-Seiten ausgenommen (576) |
| F437 | Oberfläche | Marke für Übersatz (rotes Plus) | teilweise | fehlt | 10-editor.js:576,583-593 | Streifen «+mm» statt Plus; LP ohne Prüfung |
| F438 | InDesign | Beim Entketten bleibt der Text im vorderen Teil (Wiederholung von Z. 337) | fehlt | fehlt | wie F431 | Kein Entketten |
| F439 | Technik | ungültig-Merker je Rahmen | fehlt | fehlt | wie F431; 10-editor.js:526 | Merker nur je Seite, keine Kette |
| F440 | Technik | Neusetzen ab dem ersten ungültigen Rahmen vorwärts | fehlt | fehlt | wie F431 | Kein Neusetzen entlang Rahmen |
| F441 | Technik | Folgerahmen beginnen beim Ende des Vorgängers | fehlt | fehlt | wie F431 | Keine Folgerahmen |
| F442 | InDesign | Freie Fläche des Rahmens minus Umrisse darüberliegender Objekte | fehlt | ungeprüft | Suche umfluss, wrapSquare, textWrap, shape-outside; 45-export-word.js:802 | Kein Textumfluss um Objekte |
| F443 | Technik | Je Zeile freie Intervalle berechnen (vereinfachte Variante) | fehlt | ungeprüft | wie F442 | Keine freien Zeilenintervalle |
| F444 | Oberfläche | Canvas-Lineal mit Teilstrichen aus Scrollposition, Zoom und Einheit | teilweise | ungeprüft | 79-lineal.js:55-110 | DOM statt Canvas; Zoom und Scroll, nur cm |
| F445 | Oberfläche | Waagrechtes Lineal im Textmodus mit Einzügen und Tabs des aktuellen Absatzes | fehlt | ungeprüft | 79-lineal.js:3-5 | Ausdrücklich keine Einzüge oder Tabs |
| F446 | Oberfläche | Kandidatenlinien aus Kanten, Mitten, Hilfslinien und Raster | teilweise | ungeprüft | 13-objekte.js:571-582 | Kanten, Mitten, Ränder; keine Hilfslinien, Raster |
| F447 | Technik | Je Zielpunkt die nächste Linie innerhalb der Schwelle (Bildschirmpixel geteilt durch Zoom) | vorhanden | ungeprüft | 13-objekte.js:583-587,631 | Nächste Linie, 6 px durch Zoom |
| F448 | Technik | Versatz wird auf die Ziehstrecke addiert | vorhanden | ungeprüft | 13-objekte.js:647-649 | Korrektur auf Zugstrecke addiert |
| F449 | Oberfläche | Gap-Linien für gleiche Abstände | vorhanden | ungeprüft | 13-objekte.js:561-563,601-626; 13b-fuehrungslinien.js | Gleiche Abstände rasten ein |
| F450 | Oberfläche | Alt bzw. Strg schaltet das Einrasten ab (Wiederholung von Z. 159 und Z. 362) | vorhanden | ungeprüft | 13-objekte.js:629 | Alt schaltet ab; Strg nicht |
| F451 | Oberfläche | Vorübergehende Auswahlgruppe, getrennt von der echten Gruppe | vorhanden | ungeprüft | 13-objekte.js:274-300,693 | Auswahlliste getrennt von rahmen.gruppe |
| F452 | Oberfläche | Rechte Randleiste mit Liste der Bedienfelder | vorhanden | ungeprüft | 17-panel.js:157-165 | Vier Reiter im rechten Panel |
| F453 | Technik | Gewählter Index, oder -1 für geschlossen | teilweise | ungeprüft | 17-panel.js:6,157-170; 03-glas.js:389 | Reiterwahl und Zuklappen getrennt, kein -1 |
| F454 | Oberfläche | Breite und Sichtbarkeit der Randleiste | vorhanden | ungeprüft | 03-glas.js:242-300,375-406 | Breite und Sichtbarkeit |
| F455 | Oberfläche | Ablagezonen per Quadranten-Test mit Vorschau | fehlt | ungeprüft | Suche andock, dock, ablagezone | Kein Quadrantentest |
| F456 | Format | Dock-Layout als kleines JSON | teilweise | ungeprüft | 03-glas.js:14,389 | JSON nur für Fixierung, Breite, Band |
| F457 | Technik | Kanonisches Datenmodell: Seiten, Rahmen, Stories, Absätze, Läufe, Stile | teilweise | teilweise | 06-modell.js:246-290; 59-lp-einfuegen.js:400 | Seiten, Rahmen, Blöcke; keine Stories, Läufe normal als HTML |
| F458 | Technik | DOM ist nur Projektion des Modells | teilweise | vorhanden | 00-kern.js:354-367 (syncAusDom); 59-lernpfad.js:5-8,343-348 | Normal: DOM wird zurückgelesen; LP: Modell gezeichnet |
| F459 | Technik | Änderungen nur über Operationen | teilweise | vorhanden | 00-kern.js:354-405; 59-lernpfad.js:346 | LW.aendern; normales Tippen kommt aus DOM |
| F460 | Technik | Ein Befehl ergibt einen Eintrag mit undo und redo | vorhanden | vorhanden | 00-kern.js:354-445; 59-lernpfad.js:346 | Ein Verlaufsschritt mit beiden Ständen |
| F461 | Technik | Transaktionen verschachtelbar und als ein Schritt | teilweise | ungeprüft | 00-kern.js:361-398 | Nur opt.anhaengen, keine echte Verschachtelung |
| F462 | Technik | Gesten (Schieber, Ziehen) bündeln | vorhanden | vorhanden | 00-kern.js:390-398; 13-objekte.js:679-690; 59-lernpfad.js:348 | Tippen und Gesten gebündelt |
| F463 | Technik | Auswahl mitspeichern | teilweise | ungeprüft | 00-kern.js:297-317 | Schreibmarke wird hergeleitet, Auswahl nicht gespeichert |
| F464 | Technik | Bibliotheken melden nur Ende-Ereignisse, dann den Befehl bilden | vorhanden | ungeprüft | 13-objekte.js:679-690 | Befehl erst beim Loslassen (eigener Code) |
| F465 | Technik | Undo speichert nur den geänderten Bereich als Abbild | vorhanden | vorhanden | 00-kern.js:319-327,373-386; 59-lernpfad.js:348 | Abbilder nur geänderter Seiten plus Kopf |
| F466 | InDesign | Ein Objekttyp Rahmen mit Lage und Transform | vorhanden | ungeprüft | 13-objekte.js:1-3 | Rahmen mit Lage und Drehung |
| F467 | InDesign | Textrahmen verweist auf eine Story, allein oder verkettet | fehlt | fehlt | wie F431 | Kein Story-Verweis |
| F468 | InDesign | Freie Objekte ohne Story | vorhanden | vorhanden | 13-objekte.js:1-30; 49-lp-frei.js:8-14 | Freie Rahmen ohne Story |
| F469 | InDesign | Optional im Fluss verankert | teilweise | ungeprüft | 60-bilder.js:214-232,520-521 | Bilder in Text setzbar, nicht beliebige Objekte |
| F470 | Oberfläche | Senkrechte Werkzeugleiste, verwandte Werkzeuge gruppiert, Lang-Klick zeigt Varianten | teilweise | ungeprüft | 58-werkzeugleiste.js:92-106,146-188 | Gruppiert senkrecht; kein Lang-Klick |
| F471 | Oberfläche | Tastaturführung mit Pfeiltasten | vorhanden | ungeprüft | 58-werkzeugleiste.js:168-173 | Pfeiltasten in Werkzeugleiste |
| F472 | Oberfläche | Inhalt des Panels hängt am Auswahltyp | vorhanden | ungeprüft | 17-panel.js:35-95 | Panelinhalt nach Auswahl |
| F473 | Oberfläche | Befehle aktiv oder inaktiv über eine Abfrage (can) | vorhanden | vorhanden | 00-kern.js:448-460; 59-lp-einfuegen.js:284 | aktiv()-Abfrage |
| F474 | Oberfläche | Ebenen gelten über alle Seiten | fehlt | ungeprüft | Suche Ebene, Layer | Treffer meinen Gliederungsebenen u. a. |
| F475 | Oberfläche | Z-Reihenfolge = Reihenfolge der Kindliste | vorhanden | ungeprüft | 13-objekte.js:3 | Listenreihenfolge ist Stapelfolge |
| F476 | Oberfläche | Seiten- und Folienminiaturen | vorhanden | vorhanden | 11-seiten.js:12-33,116,161-192 | Miniaturen; LP-Beschriftung aus seite.lp |
| F477 | Oberfläche | Ziehen zum Umordnen | vorhanden | ungeprüft | 11-seiten.js:35-72; 59-lp-einfuegen.js:23,540 | Ziehen; LP-Verschieben vorhanden, Ziehen unbelegt |
| F478 | Oberfläche | Muster zuweisen | vorhanden | ungeprüft | 66-folien.js:269; 11-seiten.js:255; 17-panel.js:94-98 | Folienlayouts zuweisbar; Dokumentmuster nicht belegt |
| F479 | Oberfläche | Seitenbedienfeld im Detail (unklar) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Ungeprüfte Quellenaussage ohne konkrete Funktion |
| F480 | Oberfläche | Formatliste mit «basiert auf» | fehlt | ungeprüft | 06-modell.js:192-196; Suche basiert, basis, erbt | Formatvorlagen ohne Vererbung |
| F481 | Oberfläche | Plus bei Abweichung | fehlt | ungeprüft | Suche Abweichung | Kein Plus-Kennzeichen gefunden |
| F482 | Oberfläche | «Abweichungen löschen» (Wiederholung von Z. 358) | vorhanden | ungeprüft | 47-direktformat.js:138-150 | «Direkte Formatierung entfernen» |
| F483 | Oberfläche | «Neu definieren» (Wiederholung von Z. 358) | fehlt | ungeprüft | Suche aus Auswahl, Vorlage angleichen/aktualisieren; 12-text.js:336 | Neu definieren aus Auswahl nicht gefunden |
| F484 | Oberfläche | Grössen S bis XL und dichte Darstellung als CSS-Variablen | fehlt | ungeprüft | Suche data-dichte, dichte, kompakt (CSS) | Keine wählbaren UI-Grössen gefunden |
| F485 | Oberfläche | Systemschrift verwenden | teilweise | ungeprüft | ../css/00-werte.css:65 | Inter zuerst, Systemschrift als Ersatz |
| F486 | Oberfläche | Icons selbst gestalten oder mit MIT-Lizenz verwenden | vorhanden | ungeprüft | 05-symbole.js:3-6 | Eigene Icons und Lucide (ISC statt MIT) |
| F487 | Technik | Scribus: Verkettung im Code über link, unlink, frameOverflows, firstInChain in pageitem.cpp | nicht anwendbar | nicht anwendbar | Berichtspunkt | Scribus-Quellenaussage |
| F488 | Technik | Scribus: Layout und Weitergabe an Folgerahmen in pageitem.cpp | nicht anwendbar | nicht anwendbar | Berichtspunkt | Scribus-Quellenaussage |
| F489 | Oberfläche | Textfelder mit fester Höhe; Überlauf wird abgeschnitten (eigenpal, superdoc) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Aussage über eigenpal, superdoc |
| F490 | Technik | Keine Textfeld-Verkettung in eigenpal und superdoc gefunden | nicht anwendbar | nicht anwendbar | Berichtspunkt | Aussage über eigenpal, superdoc |
| F491 | Format | Wiederholung: dolanmiu/docx schreibt verkettete Word-Textfelder (Z. 178) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Fremdbibliothek docx |
| F492 | Format | Wiederholung: Open-XML-SDK LinkedTextBox (Z. 179) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Fremd-SDK |
| F493 | Technik | Wiederholung: IDML-Importer liest Ketten (Z. 307 bis 317) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage zu IDML-Importer |
| F494 | Oberfläche | Wiederholung: 17 Tab-Sets in Word und 17 in PowerPoint (Z. 204, 291) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Messung an Word/PowerPoint |
| F495 | Technik | Wiederholung: Add-in-Verfahren requestCreateControls und requestUpdate, RibbonX tabSet (Z. 148, 149, 150) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Office-Add-in-API |
| F496 | Technik | dolanmiu/docx paginate.ts legt Seiten wie Word, um Seitenzahlen von Textmarken und Inhaltsverzeichnissen zu finden | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage paginate.ts |
| F497 | Technik | paginate.ts: Spalten | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage paginate.ts |
| F498 | Technik | paginate.ts: Witwen- und keep-Regeln | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage paginate.ts |
| F499 | Technik | paginate.ts: Fussnoten | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage paginate.ts |
| F500 | Technik | Layout-Code in der npm-Version von docx enthalten (unklar) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Aussage über npm-Paket |
| F501 | Technik | Wiederholung: Magnetische Hilfslinien, Mechanismus wie Z. 476 (Moveable snappable) | vorhanden | ungeprüft | 13-objekte.js:559-660 | Magnetische Hilfslinien, eigener Code |
| F502 | Technik | VBA TextFrame.HasText (ContainsText gibt es nicht) | nicht anwendbar | nicht anwendbar | Berichtspunkt | VBA-API |
| F503 | Word | Wiederholung: Ausrichtungshilfslinien in Word nicht gefunden (Z. 159) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Quellenaussage über Word |
| F504 | PowerPoint | Wiederholung: keine verketteten Textfelder in PowerPoint (Z. 237) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Aussage über PowerPoint |
| F505 | PowerPoint | Wiederholung: Standard 100 Rückgängig-Schritte (Z. 263) | nicht anwendbar | nicht anwendbar | 00-kern.js:295 | PowerPoint-Aussage; Werkzeug hat 200 Schritte |
| F506 | Format | Wiederholung Aussage 1: Textfeld-Kette in Word, Text einmal in der ersten Form (Z. 169 bis 173) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Word-Format-Aussage |
| F507 | InDesign | Wiederholung Aussage 2: Story hat 1 bis n Behälter, Kette über nextTextFrame und previousTextFrame (Z. 255, 259) | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-Quellenaussage |
| F508 | Technik | Scribus: Text gehört der Kette als gemeinsamer, referenzgezählter Textblock (neu) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Scribus-Quellenaussage |
| F509 | Technik | Scribus: Jeder Rahmen kennt nur sein erstes Zeichen und das Ende (neu) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Scribus-Quellenaussage |
| F510 | InDesign | Wiederholung Aussage 4: Übersatz nur am letzten Rahmen, Neusetzen vorwärts ab dem ersten ungültigen Rahmen (Z. 436, 440) | nicht anwendbar | nicht anwendbar | Berichtspunkt | InDesign-Wiederholung, siehe F436/F440 |
| F511 | InDesign | Wiederholung Aussage 5: Entketten lässt den Text im vorderen Teil, BreakForwardLink behält den Text in der ersten Kette (Z. 278, 66) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Fremdverhalten, siehe F438 |
| F512 | Word | Wiederholung Aussage 6: Reihenfolge der Stil-Anwendung (Z. 42) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Word-Aussage, siehe F529 |
| F513 | Word | Wiederholung Aussage 7: XOR-Verknüpfung, direkt gewinnt, Standard wahr ergibt wahr (Z. 44 bis 47) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Word-Aussage, siehe F529 |
| F514 | Word | Wiederholung Aussage 8: Umbruchregeln widowControl, keepNext, keepLines, pageBreakBefore (Z. 48 bis 52) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Word-Quellenaussage |
| F515 | Word | Wiederholung Aussage 9: Abschnitte sind keine Behälter, sectPr-Lage (Z. 28, 29) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Word-Format-Aussage |
| F516 | PowerPoint | Wiederholung Aussage 10: Gruppentransformation, Kinder-Rechteck, Spiegelung, Drehung, Verschachtelung (Z. 176 bis 179) | nicht anwendbar | nicht anwendbar | Berichtspunkt | PowerPoint-Format-Aussage |
| F517 | Format | PptxGenJS schreibt keine Gruppen, grpSp nur als leere Wurzelgruppe (neu) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Aussage über PptxGenJS |
| F518 | Format | Wiederholung Aussage 12: normAutofit ohne fontScale bei PptxGenJS (Z. 175) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Aussage über PptxGenJS |
| F519 | Format | Wiederholung Aussage 13: Platzhalter mit type und idx (Z. 160, 161, 162) | nicht anwendbar | nicht anwendbar | Berichtspunkt | PPTX-Format-Aussage, siehe F419 |
| F520 | Oberfläche | Wiederholung Aussage 14: Ribbon-Aufbau Tab-Set, Reiter, Gruppe, Steuerelement, 17 Kontext-Tab-Sets in Word (Z. 124, 127) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Messung am Word-Ribbon |
| F521 | Technik | Wiederholung Aussage 15: Add-in-Kontextreiter nur in Excel (Z. 147) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Add-in-API |
| F522 | Technik | Wiederholung Aussage 16: priority-overflow mit Priorität, Anheftung und ResizeObserver (Z. 393 bis 396) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Fremdbibliothek priority-overflow |
| F523 | Technik | Moveable ist DOM und CSS-Transform (Wiederholung von Z. 416) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Fremdbibliothek Moveable |
| F524 | Technik | Moveable hat keine echte Gruppe, kein Undo und keine Z-Reihenfolge (Befund) | nicht anwendbar | nicht anwendbar | Berichtspunkt | Befund über Moveable |
| F525 | Technik | Einrastschwelle 5 px je Zielpunkt (Moveable) | nicht anwendbar | nicht anwendbar | 13-objekte.js:631 | Moveable-Wert; Werkzeug nutzt 6 px |
| F526 | Technik | Wiederholung Aussage 18: Einrasten über Kanten, Mitten, Raster, Hilfslinien, Abstandslinien (Z. 429 bis 432) | teilweise | ungeprüft | 13-objekte.js:571-626 | Kanten, Mitten, Abstände; Raster, Nutzerhilfslinien fehlen |
| F527 | Technik | Wiederholung Aussage 19: Transaktions-Undo, eine Transaktion ist ein Verlaufseintrag, Gesten gebündelt (Z. 408 bis 412) | vorhanden | vorhanden | 00-kern.js:354-405; 59-lernpfad.js:346-348 | Ein Verlaufseintrag, Gesten gebündelt |
| F528 | Oberfläche | Wiederholung Aussage 20: Andock-Leiste mit Border-Modell, gewählter Index oder -1, FlexLayout (Z. 400 bis 404) | nicht anwendbar | nicht anwendbar | Berichtspunkt | FlexLayout-Quellenaussage, siehe F452-F456 |
| F529 | Technik | Formatvorlagen als reine Auflösefunktion: Standards → Tabelle → Nummerierung → Absatzvorlage (basiert-auf-Kette) → Zeichenvorlage → direkt; Sonderregel (XOR) für Fett und Kursiv; je Attribut Wert plus Merker «geerbt» | teilweise | ungeprüft | 06-modell.js:192-196,429-470; 47-direktformat.js:2-8; Suche XOR, basiert, geerbt | Vorlagen plus direkt; keine Kette, XOR, Erbmerker |
