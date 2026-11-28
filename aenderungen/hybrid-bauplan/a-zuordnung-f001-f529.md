# Teil F: Zuordnung aller 529 Nummern F001 bis F529 zu Bauschritten

Stand 28.11.2026. Grundlage: gesamttabelle.md (Ist-Stand gegen Code, von der Leitung nicht nachgeprüft), funktionsliste.md, recherche.md, GRUNDLAGEN.md, lernpfad-test.md. Nur gelesen, nichts im Projekt geändert. Zeichen: [gelesen] Datei:Zeile, [vermutet].

## Lesehilfe
- «Ist normal» und «Ist Lernpfad» stammen aus gesamttabelle.md. Steht bei «nicht anwendbar» **FALSCH**, habe ich die Aussage geprüft: Sie hat eine Folge fürs Werkzeug, der Bauschritt steht daneben.
- «drin» = Bauschritt löst den Punkt. «drin (Entscheid)» = der Schritt muss zuerst einen Entscheid herbeiführen (Davids OK nötig). «bleibt» = vorhanden oder schon vom Export geschrieben, keine Änderung; Q-01 = in der Gesamtabnahme nachprüfen. «nicht drin» ist ein Vorschlag, kein Entscheid: David kann jede Zeile umwerfen.
- Der Zusatz «LP-Seiten: ...» sagt bei Lernpfad «ungeprüft» oder «teilweise», ob der Bauschritt die Lernpfad-Seiten einschliessen muss. «Frei» = Fassung «Frei gestalten» (normale Seiten mit freien Rahmen), «Bearbeitbar» = Lernpfad-Seiten mit Bausteinen (lernpfad-test.md).
- «Folge in Fxxx» heisst: Die Aussage ist nur ein API-Name; die Folge fürs Werkzeug steht in der genannten Nummer.
- Wiederholungs-Nummern (F487 bis F528) tragen dieselben Schritte wie das Original; sie zählen in Abschnitt 2 mit.
- Bauschritte ohne eine einzige F-Nummer: M-01, M-02, M-03, M-07, M-10, X-04, X-05, X-06 (sie ergeben sich aus Mängeln, Etappenplan und dem Modellumbau, nicht aus dem Recherchebericht).

## 1. Tabelle (529 Zeilen)

| Nr | Punkt (kurz) | Ist normal | Ist Lernpfad | Bauschritt-ID(s) | drin / nicht drin | Grund |
|---|---|---|---|---|---|---|
| F001 | Echte Word- und PowerPoint-Dateien sind meist Transitional mit anderen N... | nicht anwendbar **FALSCH** | nicht anwendbar | X-01, X-02 | drin | Import liest Transitional und Strict, Export schreibt Transitional |
| F002 | Word-Formen-Namespace schemas.microsoft.com/office/word/2010/wordprocess... | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | wps-Namespace nötig beim Textfeld- und Gruppen-Export |
| F003 | Formatvorlagen-Bereich (unklar, nur über Suchzusammenfassung) | teilweise | ungeprüft | O-04 | drin | Formatvorlagen-Bereich rechts statt nur Dialog. LP-Seiten: ja (M-06 vorher) |
| F004 | Classic und Single Line Ribbon im Desktop-Word (unklar) | teilweise | ungeprüft | O-01 | drin (Entscheid) | Entscheid: klassisches Band oder einzeilig belassen. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F005 | ECMA ST_PlaceholderType (unklar, nicht im Detail gelesen) | nicht anwendbar **FALSCH** | nicht anwendbar | X-02 | drin | Platzhalter-Typen beim PPTX-Export und -Import prüfen |
| F006 | ECMA Theme (unklar, nicht im Detail gelesen) | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Theme-Teil schreibt der Export bereits (grep 42-export-pptx.js), Öffnen in PowerPoint prüfen |
| F007 | ECMA Notizen / Notes (unklar, nicht im Detail gelesen) | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Notizen-Teile schreibt der Export (notesSlide in 42-export-pptx.js) |
| F008 | Auswahlbereich im Detail (PowerPoint, unklar) | fehlt | fehlt | O-08 | drin | Auswahlbereich fehlt |
| F009 | Zeilenumbruch-Logik in Scribus pageitem_textframe.cpp (unklar, nur per g... | nicht anwendbar | nicht anwendbar | – | nicht drin | unklare Quelle, nur per grep gelesen |
| F010 | Scribus PageItem::restore() (unklar, nur per grep) | nicht anwendbar | nicht anwendbar | – | nicht drin | unklare Quelle, nur per grep gelesen |
| F011 | superdoc Dokumentkern, Undo, Eingabe und Toolbar (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | AGPL-Code, nur als Vorbild gelesen |
| F012 | Fluent UI Drawer (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | Bibliothek, Eigenbau empfohlen |
| F013 | Fluent UI Tabs (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | Bibliothek, Eigenbau empfohlen |
| F014 | Fluent UI Slider (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | Bibliothek, Eigenbau empfohlen |
| F015 | Spectrum Web Components gen2 (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | Bibliothek, Eigenbau empfohlen |
| F016 | Datei ist OPC-Paket: ZIP aus Teilen (Parts) und Beziehungen (Relationships) | nicht anwendbar | nicht anwendbar | – | nicht drin | Paketaufbau schreibt die Export-Bibliothek [vermutet] |
| F017 | Teil word/document.xml als Hauptteil | nicht anwendbar | nicht anwendbar | – | nicht drin | Paketaufbau schreibt die Export-Bibliothek [vermutet] |
| F018 | Teile styles.xml, numbering.xml, settings.xml | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | styles.xml muss basedOn und next aus K-05 tragen |
| F019 | Teile für Kopf- und Fusszeilen, Fuss- und Endnoten, Kommentare | nicht anwendbar **FALSCH** | nicht anwendbar | X-01, Q-01 | drin | Kopf/Fuss-Teile je Abschnitt (K-13); Fussnoten und Kommentare bestehen |
| F020 | Kopf- und Fusszeilen als Ziele expliziter Beziehungen vom Hauptteil | nicht anwendbar **FALSCH** | nicht anwendbar | X-01, K-13 | drin | Kopf/Fuss-Beziehung je Abschnitt |
| F021 | Trennung von Eigenschaften (Stile, Nummerierung) und Stories | vorhanden | vorhanden | – | bleibt | Vorlagen getrennt vom Inhalt; LP: lp-Vorlagen |
| F022 | Story als Behälter für Absätze | vorhanden | vorhanden | – | bleibt | Rahmen enthalten Blöcke |
| F023 | Story-Typen (MainText 1, TextFrame 5, PrimaryHeader 7 u. a., VBA WdStory... | nicht anwendbar | nicht anwendbar | – | nicht drin | VBA-API, Folge in F254 |
| F024 | Auflistung StoryRanges aller Stories | nicht anwendbar | nicht anwendbar | – | nicht drin | VBA-API, Folge in F254 |
| F025 | Hierarchie body, Absatz (pPr), Lauf (rPr), Text (t) | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | Story, Absatz, Lauf müssen auf body, p, r abgebildet werden |
| F026 | Lauf ist Textstück mit einheitlicher Zeichenformatierung | vorhanden | vorhanden | M-04 | bleibt | LP-Lauf verliert Textmarker (leseAbsatz 59-lernpfad.js) |
| F027 | Tabelle tbl, Zeile tr, Zelle tc, Zellen enthalten Absätze | nicht anwendbar | nicht anwendbar | – | nicht drin | Tabellenaufbau bleibt unverändert |
| F028 | Abschnittseigenschaften des letzten Abschnitts als sectPr am Body-Ende | nicht anwendbar **FALSCH** | nicht anwendbar | K-13, X-01 | drin | Abschnittsmarke am letzten Absatz schreiben und lesen |
| F029 | Abschnittseigenschaften der übrigen Abschnitte im pPr des letzten Absatzes | nicht anwendbar **FALSCH** | nicht anwendbar | K-13, X-01 | drin | Abschnittsmarke im Absatz schreiben und lesen |
| F030 | Abschnittstypen nextPage, oddPage, evenPage, continuous, nextColumn | teilweise | ungeprüft | K-13 | drin | Abschnittstypen. LP-Seiten: nein |
| F031 | Kopf- und Fusszeilen erben vom vorigen Abschnitt, wenn sie fehlen | fehlt | ungeprüft | K-13 | drin | Kopf/Fuss-Vererbung. LP-Seiten: nein |
| F032 | Sechs Stilarten: Absatz, Zeichen, verknüpft, Tabelle, Nummerierung, Stan... | nicht anwendbar **FALSCH** | nicht anwendbar | K-05, NF-01, NF-03 | drin | Zeichen-, Tabellen- und Nummerierungsvorlagen fehlen |
| F033 | Stil-Eigenschaften basedOn, next, link, uiPriority, qFormat, hidden | nicht anwendbar **FALSCH** | nicht anwendbar | K-05, O-04, X-01 | drin | Vorlagen-Attribute im Modell, Katalog und Export |
| F034 | basedOn wirkt nur auf die gleiche Stilart, sonst wird es ignoriert | fehlt | ungeprüft | K-05 | drin | basedOn nur gleiche Vorlagenart. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F035 | Nummerierung abstractNum mit Ebenen lvl (Aussehen) | nicht anwendbar **FALSCH** | nicht anwendbar | NF-01, X-01 | drin | Nummerierungsdefinition mit Ebenen |
| F036 | Nummerierungsinstanz num mit abstractNumId und lvlOverride | nicht anwendbar **FALSCH** | nicht anwendbar | NF-01, X-01 | drin | Nummerierungsinstanz mit Überschreibung |
| F037 | Inhalt verweist nur auf num | nicht anwendbar **FALSCH** | nicht anwendbar | NF-01, X-01 | drin | Absatz verweist nur auf die Instanz |
| F038 | Zeichnung inline, wie ein Zeichen in der Zeile | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Bild im Text besteht (60-bilder.js), Export prüfen |
| F039 | Zeichnung anchor, frei positioniert und an einer Textstelle verankert | nicht anwendbar **FALSCH** | nicht anwendbar | NF-02, X-01 | drin | verankertes Objekt, frei positioniert an Textstelle |
| F040 | Zeichnungsinhalt: Bild, Form wps, Gruppe wpg, Zeichenfläche wpc | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | Gruppe und Textfeld im Export (wpg, wps) |
| F041 | Textfeld als Form mit eigener Story txbxContent (Absätze und Tabellen) | vorhanden | vorhanden | – | bleibt | Freie Textrahmen mit eigenen Blöcken |
| F042 | Stil-Reihenfolge: Standards, Tabelle, Nummerierung, Absatz, Zeichen, direkt | teilweise | ungeprüft | K-05, M-06 | drin | Kaskade; Lernpfad: M-06 vorher. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F043 | Innerhalb einer Stilart überschreibt die basedOn-Kette von der Wurzel na... | fehlt | ungeprüft | K-05 | drin | basedOn-Kette. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F044 | Direkte Formatierung gewinnt bei Umschalt-Eigenschaften (Fett, Kursiv, K... | teilweise | ungeprüft | K-05 | drin | Umschalt-Eigenschaften, direkt gewinnt. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F045 | Umschalt-Eigenschaften sonst per XOR über Tabelle, Absatz und Zeichen ve... | fehlt | ungeprüft | K-05 | drin | XOR-Verknüpfung. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F046 | XOR-Regel: ist der Standardwert wahr, ergibt die Verknüpfung wahr | fehlt | ungeprüft | K-05 | drin | XOR-Standardwert. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F047 | Fett im Absatzstil plus Fett im Zeichenstil ergibt nicht fett | fehlt | ungeprüft | K-05 | drin | Fett in Absatz- und Zeichenvorlage. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F048 | widowControl standardmässig an: keine einzelne Zeile allein auf einer Seite | fehlt | ungeprüft | K-04 | drin | widowControl. LP-Seiten: nur Frei-Fassung |
| F049 | keepNext: Absatz bleibt auf der Seite des nächsten | teilweise | ungeprüft | K-04, X-01 | drin | keepNext im Editor, Export besteht. LP-Seiten: nur Frei-Fassung |
| F050 | keepNext-Ketten: passt die Kette nicht, beginnt sie auf einer neuen Seite | fehlt | ungeprüft | K-04 | drin | keepNext-Ketten. LP-Seiten: nur Frei-Fassung |
| F051 | keepLines: alle Zeilen eines Absatzes auf einer Seite | fehlt | ungeprüft | K-04 | drin | keepLines. LP-Seiten: nur Frei-Fassung |
| F052 | pageBreakBefore übersteuert keepNext | fehlt | ungeprüft | K-04 | drin | pageBreakBefore übersteuert keepNext. LP-Seiten: nur Frei-Fassung |
| F053 | Layout wird nicht gespeichert, lastRenderedPageBreak ist nur ein Hinweis | nicht anwendbar **FALSCH** | nicht anwendbar | K-03 | drin | Layout wird nicht gespeichert, Seiten ergeben sich aus dem Fluss |
| F054 | Beim Öffnen wird neu umbrochen | teilweise | ungeprüft | K-03 | drin | Neuumbruch beim Öffnen. LP-Seiten: nur Frei-Fassung |
| F055 | wrapNone: kein Umfluss, Objekt vor oder hinter dem Text (behindDoc) | vorhanden | vorhanden | – | bleibt | Freie Objekte ohne Umfluss, gestapelt |
| F056 | wrapSquare: Umfluss um ein gedachtes Rechteck | fehlt | fehlt | K-07 | drin | wrapSquare |
| F057 | Abstände distT, distB, distL, distR beim Umfluss | fehlt | fehlt | K-07 | drin | Umfluss-Abstände |
| F058 | wrapText legt die Seite fest: bothSides, left, right, largest | fehlt | fehlt | K-07 | drin | Seitenwahl beim Umfluss |
| F059 | wrapTight: Umfluss entlang des wrapPolygon | fehlt | fehlt | K-07 | drin | wrapTight |
| F060 | wrapThrough: Umfluss auch durch Aussparungen des Polygons | fehlt | fehlt | K-07 | drin | wrapThrough |
| F061 | wrapTopAndBottom: Text nur oberhalb und unterhalb | teilweise | ungeprüft | K-07 | drin | wrapTopAndBottom. LP-Seiten: Frei ja |
| F062 | Verknüpfte Textfelder: Text fliesst von einem ins nächste | fehlt | fehlt | K-02 | drin | verknüpfte Textfelder |
| F063 | Verknüpfung erstellen über Formformat, Text, Verknüpfung erstellen | fehlt | fehlt | K-02 | drin | Befehl Verknüpfung erstellen |
| F064 | Verknüpfung gilt für Word 365 (Windows, Mac, Web) und 2016 bis 2024 | nicht anwendbar | nicht anwendbar | – | nicht drin | Aussage zu Word-Versionen |
| F065 | VBA TextFrame.Overflowing: Text passt nicht ganz in den Rahmen | nicht anwendbar | nicht anwendbar | – | nicht drin | VBA-API, Folge in F256 |
| F066 | VBA BreakForwardLink: Kette wird geteilt, der ganze Text bleibt in der e... | nicht anwendbar **FALSCH** | nicht anwendbar | K-02 | drin | Entketten behält den Text im ersten Teil |
| F067 | Gruppieren: mehrere Objekte per Strg-Klick wählen, dann Formformat oder... | vorhanden | ungeprüft | M-08, Q-01 | bleibt | Gruppieren besteht; Mehrfachauswahl auf LP-Seiten prüfen. LP ungeprüft: Q-01 prüft |
| F068 | Objekt mit «Mit Text in Zeile» lässt sich nicht gruppieren | vorhanden | ungeprüft | Q-01 | bleibt | Bild im Text hat keine Gruppierbefehle. LP ungeprüft: Q-01 prüft |
| F069 | Drehgriff zum Drehen eines Objekts | vorhanden | ungeprüft | Q-01 | bleibt | LP-Import setzt nur Drehwerte (49:498). LP ungeprüft: Q-01 prüft |
| F070 | Umschalt beim Drehen rastet in 15°-Schritten | vorhanden | ungeprüft | Q-01 | bleibt | Umschalt rastet 15°. LP ungeprüft: Q-01 prüft |
| F071 | Ausrichten: Links, Mitte, Rechts, Oben, Mitte, Unten | vorhanden | ungeprüft | Q-01 | bleibt | Sechs Ausrichtungen. LP ungeprüft: Q-01 prüft |
| F072 | Gleichmässig verteilen erst ab drei Objekten | vorhanden | ungeprüft | Q-01 | bleibt | Ab drei Einheiten. LP ungeprüft: Q-01 prüft |
| F073 | Dialog «Raster und Führungslinien» | teilweise | ungeprüft | K-10 | drin | Dialog Raster und Führungslinien. LP-Seiten: Frei ja |
| F074 | Objekte am Raster ausrichten | fehlt | fehlt | K-10 | drin | Rasterfang |
| F075 | An anderen Objekten ausrichten (Einrasten) | vorhanden | ungeprüft | Q-01 | bleibt | Kanten und Mitten rasten. LP ungeprüft: Q-01 prüft |
| F076 | Alt beim Ziehen hebt das Einrasten auf | vorhanden | ungeprüft | Q-01 | bleibt | Alt zieht frei. LP ungeprüft: Q-01 prüft |
| F077 | Raster- und Einrastbefehle wirken nur in der Drucklayout-Ansicht | nicht anwendbar | nicht anwendbar | – | nicht drin | Ansichtsregel von Word |
| F078 | Ausrichtungshilfslinien (Smart Guides) in Word (unklar) | vorhanden | ungeprüft | Q-01 | bleibt | Intelligente Führungslinien. LP ungeprüft: Q-01 prüft |
| F079 | Standard-Rückgängig: letzte 100 Aktionen, auch nach dem Speichern | vorhanden | vorhanden | – | bleibt | 200 Schritte; Verhalten nach Speichern ungetestet |
| F080 | Word im Web kann nur einfach rückgängig machen | nicht anwendbar | nicht anwendbar | – | nicht drin | Aussage zu Word im Web |
| F081 | VBA UndoRecord.StartCustomRecord und EndCustomRecord fassen Aktionen zu... | nicht anwendbar **FALSCH** | nicht anwendbar | K-06 | drin | mehrere Aktionen als ein Undo-Schritt |
| F082 | Grundgerüst: document, body, p (pPr, optional sectPr), r (rPr, t), am En... | nicht anwendbar | nicht anwendbar | – | nicht drin | Grundgerüst schreibt die Bibliothek |
| F083 | Zeichnung: r/drawing, anchor oder inline, a:graphic, graphicData, wps od... | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | Zeichnung anchor oder inline mit wps oder wpg |
| F084 | mc:AlternateContent: Choice mit wps (DrawingML), Fallback mit VML (w:pict) | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin (Entscheid) | Entscheid: VML-Fallback mitschreiben? |
| F085 | VML ist das ältere Vektorformat von Microsoft | nicht anwendbar | nicht anwendbar | – | nicht drin | Hintergrundwissen zu VML |
| F086 | Verkettete Textfelder DrawingML: erste Form trägt wps:txbx mit id und de... | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | erste Form trägt txbx |
| F087 | Folgeformen tragen nur wps:linkedTxbx mit id (Kettenkennung) und seq (Po... | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | Folgeformen tragen linkedTxbx mit id und seq |
| F088 | txbx nur in der ersten Form, id dokumentweit eindeutig | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | txbx nur in erster Form, id eindeutig |
| F089 | Microsoft-Beispiel: Text Box 3 (txbx id 1), Text Box 4 (linkedTxbx id 1,... | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | Microsoft-Beispiel als Prüffall |
| F090 | Erste Form der Kette hat implizit seq 0 | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | seq 0 der ersten Form beim Lesen und Schreiben prüfen |
| F091 | VML-Verkettung über style mso-next-textbox:#Id, einfach verkettete Liste | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin (Entscheid) | Entscheid: VML-Kette beim Import lesen? |
| F092 | Verteilung des VML-Texts auf die Kette (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | im Standard nicht gefunden |
| F093 | dolanmiu/docx: Text nur in erster Form, Folgeformen linkedTxbx mit id un... | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | Vorbild zum Schreiben von linkedTxbx |
| F094 | Open-XML-SDK: LinkedTextBox mit Pflichtattributen Id und Sequence | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | Pflichtattribute Id und Sequence |
| F095 | Office-JS Document: body, sections, paragraphs | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F096 | Office-JS Document: getStyles und addStyle | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F097 | Office-JS Document: getSelection | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F098 | Office-JS Document: undo, redo, undoClear (ab WordApiDesktop 1.4) | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F099 | Office-JS Body und Section: getHeader, getFooter, pageSetup | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F100 | Office-JS Paragraph: Einzüge, Abstände, style | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F101 | Office-JS Paragraph: insertTextBox | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F102 | Office-JS Range: pages, storyType | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F103 | Office-JS Style: baseStyle, nextParagraphStyle, linkStyle | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F104 | Office-JS Shape (ab WordApiDesktop 1.2): left, top, width, height, rotation | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F105 | Office-JS Shape: textFrame, textWrap, parentGroup | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F106 | Office-JS ShapeGroup: shapes, ungroup | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F107 | Word.TextFrame ohne Verknüpfung (next, previous) | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F108 | Word.TextFrame ohne Übersatz-Merkmal | nicht anwendbar | nicht anwendbar | – | nicht drin | Office-JS-API |
| F109 | WordApiDesktop nur auf Desktop (Windows, Mac, iPad) | nicht anwendbar | nicht anwendbar | – | nicht drin | Aussage zur API-Verfügbarkeit |
| F110 | VBA Shape: Anchor, WrapFormat, GroupItems, ZOrder | nicht anwendbar | nicht anwendbar | – | nicht drin | VBA-API |
| F111 | VBA TextFrame.Next und TextFrame.Previous | nicht anwendbar | nicht anwendbar | – | nicht drin | VBA-API |
| F112 | VBA TextFrame.HasText | nicht anwendbar | nicht anwendbar | – | nicht drin | VBA-API |
| F113 | VBA TextFrame.ContainingRange (ganze durchfliessende Story) | nicht anwendbar | nicht anwendbar | – | nicht drin | VBA-API |
| F114 | VBA TextFrame.ValidLinkTarget | nicht anwendbar | nicht anwendbar | – | nicht drin | VBA-API |
| F115 | VBA TextFrame.Overflowing (Wiederholung von F065) | nicht anwendbar | nicht anwendbar | – | nicht drin | Wiederholung von F065 |
| F116 | VBA TextFrame.BreakForwardLink (Wiederholung von F066) | nicht anwendbar **FALSCH** | nicht anwendbar | K-02 | drin | Wiederholung von F066 |
| F117 | Seitenzahl über Range.Information(wdActiveEndPageNumber) als vom Layout... | nicht anwendbar | nicht anwendbar | – | nicht drin | VBA-API, Folge in F119 |
| F118 | API ist inhaltsorientiert (Body, Absatz, Bereich), Formen als eigene Zei... | nicht anwendbar | nicht anwendbar | – | nicht drin | Vermutung zur Word-API |
| F119 | Seitenzahlen als abgeleitete Grössen | nicht anwendbar **FALSCH** | nicht anwendbar | K-03, O-10 | drin | Seitenzahl ist abgeleitet, nicht gespeichert |
| F120 | Kontextreiter Formformat für Formen und Textfelder | vorhanden | ungeprüft | M-09, Q-01 | bleibt | Kontextreiter besteht; Abnahme M-09. LP ungeprüft: Q-01 prüft |
| F121 | Kontextreiter Bildformat für Bilder | vorhanden | ungeprüft | M-09, Q-01 | bleibt | Kontextreiter besteht; Abnahme M-09. LP ungeprüft: Q-01 prüft |
| F122 | Kontextreiter Tabellenentwurf und Tabellenlayout nur bei einer Tabelle | teilweise | ungeprüft | O-02 | drin | zwei Tabellen-Reiter. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F123 | Bei schmalem Fenster wird die Gruppe «Anordnen» zu einer aufklappbaren S... | teilweise | ungeprüft | O-11 | drin | Anordnen als aufklappbare Gruppe. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F124 | Befehlskennungen: Hierarchie Tab-Set, Reiter, Gruppe, Steuerelement | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Reiter, Gruppe, Teil als Daten bestehen (14-band.js:70-78) |
| F125 | Listenspalten: Control Name, Control Type, Tab Set, Tab, Group, Parent C... | nicht anwendbar | nicht anwendbar | – | nicht drin | Spalten der Microsoft-Liste |
| F126 | Word hat 20 normale Reiter | nicht anwendbar | nicht anwendbar | – | nicht drin | Quellenzählung Word |
| F127 | Word hat 23 Kontextreiter in 17 Tab-Sets | nicht anwendbar | nicht anwendbar | – | nicht drin | Quellenzählung Word |
| F128 | Tab-Set TabSetDrawingTools mit Reiter TabDrawingToolsFormat | nicht anwendbar **FALSCH** | nicht anwendbar | O-02 | drin | Kontext-Set Formformat |
| F129 | Tab-Sets TabSetPictureTools und TabSetTableTools, Tabellen mit Reitern D... | nicht anwendbar **FALSCH** | nicht anwendbar | O-02 | drin | Kontext-Sets Bild und Tabelle |
| F130 | Formformat: 7 Gruppen mit 153 Steuerelement-Zeilen | nicht anwendbar **FALSCH** | nicht anwendbar | O-02 | drin | Umfang des Formformat-Reiters |
| F131 | Steuerelementtypen: button, toggleButton, gallery, menu, splitButton, ch... | nicht anwendbar **FALSCH** | nicht anwendbar | O-01 | drin | Steuerelementtypen Katalog, Teilknopf, Häkchen |
| F132 | Ein Befehl kommt mehrfach vor (Menü und Gruppe) | vorhanden | ungeprüft | Q-01 | bleibt | Befehle in Band und Menü. LP ungeprüft: Q-01 prüft |
| F133 | Befehl und Platzierung sind getrennt | vorhanden | ungeprüft | Q-01 | bleibt | Befehl getrennt von Platzierung. LP ungeprüft: Q-01 prüft |
| F134 | Schnellzugriffsleiste hängt nicht vom aktiven Reiter ab | fehlt | fehlt | O-03 | drin | Schnellzugriffsleiste |
| F135 | Schnellzugriffsleiste steht über oder unter dem Menüband | fehlt | fehlt | O-03 | drin | Lage der Schnellzugriffsleiste |
| F136 | Schnellzugriffsleiste nimmt nur Befehle auf und ist nicht mehrzeilig | fehlt | fehlt | O-03 | drin | nur Befehle, einzeilig |
| F137 | Schnellzugriffsleiste als eigene Zuordnung «None (Quick Access Toolbar)»... | nicht anwendbar **FALSCH** | nicht anwendbar | O-03 | drin | Vorgabeliste der Schnellzugriffsleiste |
| F138 | Vereinfachtes einzeiliges Menüband als Standard in Word im Web, umschalt... | teilweise | ungeprüft | O-01 | drin (Entscheid) | Entscheid: klassisch oder einzeilig. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F139 | Befehle wandern bei Platzmangel in «Weitere Optionen» | vorhanden | ungeprüft | Q-01 | bleibt | Überzählige Werkzeuge wandern in "Mehr". LP ungeprüft: Q-01 prüft |
| F140 | Einzeiliges Menüband in Desktop-Word (unklar) | teilweise | ungeprüft | O-01 | drin (Entscheid) | Entscheid: Desktop-Vorbild ungeklärt. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F141 | Lineal ein- und ausblenden über Ansicht, Lineal | vorhanden | ungeprüft | Q-01 | bleibt | Lineal schaltbar. LP ungeprüft: Q-01 prüft |
| F142 | Tabulatorwähler links, Klick setzt einen Tab | fehlt | fehlt | O-05 | drin | Tabulatorwähler |
| F143 | Tab entfernen durch Ziehen nach unten | fehlt | fehlt | O-05 | drin | Tab ziehen zum Entfernen |
| F144 | Einzugsmarken als Dreieck und Quadrat | fehlt | fehlt | O-05 | drin | Einzugsmarken |
| F145 | Navigationsbereich mit Überschriften, Seitenminiaturen und Suche | vorhanden | teilweise | O-09 | bleibt (normal); LP drin | Index erfasst lp-Blöcke nicht. LP-Seiten: ja (Index erfasst lp-Bausteine nicht) |
| F146 | Überschriften im Navigationsbereich per Ziehen verschieben | teilweise | ungeprüft | O-09 | drin | Überschriften ziehen. LP-Seiten: ja (Index erfasst lp-Bausteine nicht) |
| F147 | Kontextreiter von Add-ins gibt es nur in Excel (RibbonApi 1.2, SharedRun... | nicht anwendbar | nicht anwendbar | – | nicht drin | Add-in-API-Aussage |
| F148 | Add-in-Kontextreiter-Definition als JSON an Office.ribbon.requestCreateC... | nicht anwendbar | nicht anwendbar | – | nicht drin | Add-in-API |
| F149 | Sichtbarkeit der Add-in-Kontextreiter über Office.ribbon.requestUpdate | nicht anwendbar | nicht anwendbar | – | nicht drin | Add-in-API |
| F150 | RibbonX tabSet idMso=TabSetPictureTools erweitert nur bestehende Kontext... | nicht anwendbar | nicht anwendbar | – | nicht drin | RibbonX-Fremdformat |
| F151 | [MS-OI29500]: Abweichungen von Word vom Standard, z. B. keine Textfelder... | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | keine Textfelder in Fussnoten, Kommentaren, Textfeldern |
| F152 | [MS-ODRAWXML]: Erweiterungen wps, wpg und wpc | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | Namespaces wps, wpg, wpc |
| F153 | Layout-Engine, Umbruch-Algorithmus und Speicherdatenstrukturen von Word... | nicht anwendbar | nicht anwendbar | – | nicht drin | Quellenaussage zu Word-Interna |
| F154 | Desktop und Web haben getrennte Layout-Umsetzungen | nicht anwendbar | nicht anwendbar | – | nicht drin | Vermutung zu Word-Interna |
| F155 | Word nutzt intern eine Story-Teilung | nicht anwendbar | nicht anwendbar | – | nicht drin | Vermutung zu Word-Interna |
| F156 | Presentation-Teil verweist auf Folienmaster, Folienlayouts, Folien und D... | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Master, Layout, Folie schreibt der Export (42-export-pptx.js) |
| F157 | Optional Notizen, Notizenmaster und Handzettelmaster | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Notizen schreibt der Export (notesSlide) |
| F158 | Folienlayout legt Standardaussehen und Lage der Objekte für neue Folien... | vorhanden | ungeprüft | Q-01 | bleibt | Layouts bestimmen Platzhalter und Lage. LP ungeprüft: Q-01 prüft |
| F159 | Layout ist per Beziehung vom Master verknüpft, Folien referenzieren es i... | nicht anwendbar | nicht anwendbar | – | nicht drin | Reine Fremdformat-Aussage |
| F160 | Platzhalter p:nvPr/p:ph mit type, idx, orient, sz, hasCustomPrompt | nicht anwendbar **FALSCH** | nicht anwendbar | X-02, K-09 | drin | Platzhalter type und idx im Modell |
| F161 | idx ordnet Platzhalter beim Layoutwechsel zu | vorhanden | ungeprüft | Q-01 | bleibt | Zuordnung über Platzhaltername/Rolle statt idx. LP ungeprüft: Q-01 prüft |
| F162 | Erbregel Folie, Layout, Master (im Referenztext nicht ausdrücklich gefun... | teilweise | ungeprüft | K-09 | drin | Erbkette Folie, Layout, Master. LP-Seiten: Entscheid (Register/Fuss als Gerüst) |
| F163 | Textstil-Listen titleStyle, bodyStyle, otherStyle mit je neun Ebenen (CT... | nicht anwendbar **FALSCH** | nicht anwendbar | K-09, X-02 | drin (Entscheid) | Entscheid: Textstil-Listen je Master |
| F164 | clrMap im Master, je Folie überschreibbar mit clrMapOvr | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | clrMapOvr schreibt der Export (3 Treffer) |
| F165 | Formen-Baum p:cSld > p:spTree mit sp, grpSp, pic, graphicFrame, cxnSp | nicht anwendbar **FALSCH** | nicht anwendbar | X-02 | drin | Gruppen im spTree schreiben |
| F166 | Reihenfolge im Baum ist die Z-Reihenfolge | vorhanden | vorhanden | – | bleibt | Reihenfolge ist Stapelfolge |
| F167 | Keine Seiten und kein Textfluss, die Folie ist eine feste Fläche | vorhanden | ungeprüft | Q-01 | bleibt | Feste Folie; Restverschieben nur bei Dokumenten. LP ungeprüft: Q-01 prüft |
| F168 | Verknüpfte Textfelder in PowerPoint (unklar, offiziell nicht gefunden) | nicht anwendbar **FALSCH** | nicht anwendbar | X-02 | drin (Entscheid) | Entscheid: Kette beim PPTX-Export auflösen |
| F169 | Keine Verknüpfungsfunktion in den gelesenen JS-Klassen TextFrame, Shape,... | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Aussage |
| F170 | Verknüpfte Textfelder laut einer Community-Antwort nicht vorhanden (unkl... | nicht anwendbar | nicht anwendbar | – | nicht drin | Community-Aussage, unklar |
| F171 | normAutofit verkleinert Text über fontScale | fehlt | ungeprüft | K-12 | drin | normAutofit, fontScale. LP-Seiten: Frei ja |
| F172 | normAutofit reduziert den Zeilenabstand über lnSpcReduction | fehlt | ungeprüft | K-12 | drin | lnSpcReduction. LP-Seiten: Frei ja |
| F173 | spAutoFit passt die Form an den Text an | fehlt | ungeprüft | K-12 | drin | spAutoFit. LP-Seiten: Frei ja |
| F174 | Fehlt das Autofit-Element, gibt es kein Autofit | nicht anwendbar **FALSCH** | nicht anwendbar | K-12, X-02 | drin | kein Autofit-Element heisst aus |
| F175 | PptxGenJS schreibt normAutofit ohne fontScale, PowerPoint verkleinert er... | nicht anwendbar **FALSCH** | nicht anwendbar | X-02 | drin | fontScale selbst berechnen |
| F176 | Gruppe hat off und ext (Lage und Grösse) sowie chOff und chExt (Rechteck... | nicht anwendbar **FALSCH** | nicht anwendbar | K-11, X-02 | drin | Gruppe mit off, ext, chOff, chExt |
| F177 | Beim Zeichnen wird das Kinder-Rechteck auf off und ext abgebildet (versc... | nicht anwendbar **FALSCH** | nicht anwendbar | K-11, X-02 | drin | PPTX-Import auf Gruppenraum umstellen |
| F178 | Danach Spiegelung um die Mitte, dann Drehung um die Mitte | nicht anwendbar **FALSCH** | nicht anwendbar | K-11, X-02 | drin | Spiegeln, dann Drehen um die Mitte |
| F179 | Verschachtelte Gruppen: Skalierungen und Spiegelungen werden multiplizie... | nicht anwendbar **FALSCH** | nicht anwendbar | K-11, X-02 | drin | verschachtelte Gruppen |
| F180 | Ist off gleich chOff und ext gleich chExt, keine Skalierung; Gruppe vers... | nicht anwendbar **FALSCH** | nicht anwendbar | K-11, X-02 | drin | Gruppe ohne Skalierung |
| F181 | Umrechnungsformel x' = off.x + (x - chOff.x) * ext.cx / chExt.cx (unklar... | nicht anwendbar **FALSCH** | nicht anwendbar | K-11 | drin | Umrechnungsformel als Prüffall |
| F182 | rot in 1/60000 Grad, 5 400 000 entspricht 90 Grad | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Winkeleinheit schreibt der Export (42-export-pptx.js:1495) |
| F183 | Spezifikationstext nennt an einer Stelle 1/64000 (Fehler laut PowerPoint... | nicht anwendbar | nicht anwendbar | – | nicht drin | Spezifikationsfehler, nicht prüfen |
| F184 | Smart Guides: rote gestrichelte Linien beim Verschieben zum Ausrichten a... | vorhanden | teilweise | Q-01 | bleibt | Andere Linienfarbe; Lernpfad nur Frei-Rahmen. LP teilweise: Q-01 prüft |
| F185 | Smart Guides zum Ausrichten an den Folienkanten | vorhanden | teilweise | Q-01 | bleibt | Lernpfad nur Frei-Rahmen belegt. LP teilweise: Q-01 prüft |
| F186 | Smart Guides für gleichmässige Abstände | vorhanden | teilweise | Q-01 | bleibt | Lernpfad nur Frei-Rahmen belegt. LP teilweise: Q-01 prüft |
| F187 | Raster aus 1-Zoll-Quadraten mit einstellbarem Punktabstand | fehlt | fehlt | K-10 | drin | Zeichenraster mit Punktabstand |
| F188 | Objekte am Raster ausrichten | fehlt | fehlt | K-10 | drin | Rasterfang |
| F189 | Zwei Zeichnungsführungen | fehlt | fehlt | K-10 | drin | setzbare Zeichnungsführungen |
| F190 | Alt beim Ziehen hebt das Einrasten auf | vorhanden | teilweise | Q-01 | bleibt | Lernpfad nur Frei-Rahmen belegt. LP teilweise: Q-01 prüft |
| F191 | Ausrichten und Verteilen relativ zueinander oder zur Folie | vorhanden | teilweise | Q-01 | bleibt | Lernpfad nur Frei-Rahmen belegt. LP teilweise: Q-01 prüft |
| F192 | Auswahlbereich über Start, Auswählen, Auswahlbereich | fehlt | fehlt | O-08 | drin | Auswahlbereich über Start, Auswählen |
| F193 | Rückgängig: Standard sind 100 Schritte | vorhanden | vorhanden | – | bleibt | 200 Schritte statt 100 |
| F194 | Anzahl der Rückgängig-Schritte einstellbar unter Optionen, Erweitert | fehlt | fehlt | K-06 | drin | Anzahl Schritte einstellbar |
| F195 | p:sld > p:cSld > p:spTree mit nvGrpSpPr (cNvPr id 1) und grpSpPr mit lee... | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Folienbaum schreibt der Export (42-export-pptx.js:1233) |
| F196 | Formen p:sp mit p:nvSpPr/p:nvPr/p:ph für Platzhalter | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Platzhalter schreibt der Export (42-export-pptx.js:1141) |
| F197 | Textkörper p:txBody mit bodyPr, lstStyle, a:p > a:r > a:t | nicht anwendbar | nicht anwendbar | – | nicht drin | Fremdformat: PPTX-Textkörper |
| F198 | Gruppe p:grpSp mit grpSpPr/xfrm: off, ext, chOff, chExt | nicht anwendbar **FALSCH** | nicht anwendbar | X-02, K-11 | drin | grpSp mit off, ext, chOff, chExt |
| F199 | Gruppen-Transform mit rot, flipH, flipV | nicht anwendbar **FALSCH** | nicht anwendbar | X-02, K-11 | drin | rot, flipH, flipV an der Gruppe |
| F200 | sldLayout mit Attributen showMasterSp und type | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Layoutattribute schreibt der Export (42-export-pptx.js:1050) |
| F201 | sld mit clrMapOvr, transition und timing | nicht anwendbar **FALSCH** | nicht anwendbar | Q-01 | bleibt | Folienelemente schreibt der Export (42-export-pptx.js:1309) |
| F202 | Open-XML-SDK: GroupShape, GroupShapeProperties, TransformGroup mit Child... | nicht anwendbar | nicht anwendbar | – | nicht drin | API: Open-XML-SDK |
| F203 | In PresentationML kein Speicherort für verkettete Textfelder (unklar) | nicht anwendbar **FALSCH** | nicht anwendbar | X-02 | drin (Entscheid) | Entscheid: Kette in PPTX nicht darstellbar |
| F204 | linkedTxbx gehört zu WordprocessingDrawing, nicht zu PresentationML | nicht anwendbar **FALSCH** | nicht anwendbar | X-01, X-02 | drin | linkedTxbx nur Word, PPTX löst Kette auf |
| F205 | Presentation: slides | nicht anwendbar | nicht anwendbar | – | nicht drin | API: PowerPoint Presentation |
| F206 | Presentation: slideMasters (ab 1.3) | nicht anwendbar | nicht anwendbar | – | nicht drin | API: slideMasters |
| F207 | Presentation: getSelectedShapes (ab 1.5) | nicht anwendbar | nicht anwendbar | – | nicht drin | API: getSelectedShapes |
| F208 | Presentation: insertSlidesFromBase64 | nicht anwendbar | nicht anwendbar | – | nicht drin | API: insertSlidesFromBase64 |
| F209 | Slide: layout, slideMaster, shapes | nicht anwendbar | nicht anwendbar | – | nicht drin | API: Slide |
| F210 | SlideMaster: layouts, shapes, theme | nicht anwendbar | nicht anwendbar | – | nicht drin | API: SlideMaster |
| F211 | Shape: left und top in Punkt, rotation | nicht anwendbar | nicht anwendbar | – | nicht drin | API: Shape-Lage |
| F212 | Shape: setZOrder und zOrderPosition | nicht anwendbar | nicht anwendbar | – | nicht drin | API: Z-Reihenfolge |
| F213 | Shape: placeholderFormat, group, parentGroup, level | nicht anwendbar | nicht anwendbar | – | nicht drin | API: Shape-Eigenschaften |
| F214 | ShapeCollection.addGroup und ShapeGroup.ungroup (PowerPointApi 1.8) | nicht anwendbar | nicht anwendbar | – | nicht drin | PowerPoint-API |
| F215 | TextFrame.autoSizeSetting (ab 1.4) | nicht anwendbar | nicht anwendbar | – | nicht drin | API: autoSizeSetting |
| F216 | PowerPointApi 1.8 verfügbar auf Windows ab 2504 und auf Mac ab 16.96 | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Verfügbarkeit |
| F217 | VBA ShapeRange.Group liefert eine Shape | nicht anwendbar | nicht anwendbar | – | nicht drin | API: VBA Group |
| F218 | VBA Shape.GroupItems liefert die Kinder | nicht anwendbar | nicht anwendbar | – | nicht drin | API: VBA GroupItems |
| F219 | Gruppieren ändert die Indexnummern der Shapes-Auflistung | nicht anwendbar | nicht anwendbar | – | nicht drin | API: VBA-Indexnummern |
| F220 | Folie als Formenliste, Gruppe als Form mit Kinderliste (entspricht spTre... | nicht anwendbar **FALSCH** | nicht anwendbar | K-11 | drin | Gruppe als Knoten mit Kinderliste |
| F221 | 23 normale Reiter, darunter TabSlideMaster, TabHandoutMaster und TabNote... | nicht anwendbar **FALSCH** | nicht anwendbar | O-02, K-09 | drin | eigene Reiter für Masteransichten |
| F222 | 25 Kontextreiter in 17 Tab-Sets | nicht anwendbar | nicht anwendbar | – | nicht drin | Quellenmessung: PowerPoint-Kontextreiter |
| F223 | Tab-Set TabSetDrawingTools mit Reiter TabDrawingToolsFormat, 6 Gruppen u... | teilweise | ungeprüft | O-02 | drin | Kontextreiter Objekt kleiner als Formformat. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F224 | Kontext-Sets TabSetPictureTools und TabSetTableTools | vorhanden | ungeprüft | M-09, Q-01 | bleibt | Kontextreiter Bild, Tabelle bestehen; Abnahme M-09. LP ungeprüft: Q-01 prüft |
| F225 | Schnellzugriffsleiste mit 12 Einträgen | teilweise | ungeprüft | O-03 | drin | Schnellzugriffsleiste fehlt. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F226 | Eigene Kontextreiter von Add-ins laut Seite contextual-tabs nur in Excel | nicht anwendbar | nicht anwendbar | – | nicht drin | API: Add-in-Reiter |
| F227 | RibbonApi 1.3 führt Excel, PowerPoint und Word auf (Windows ab 2606, Mac... | nicht anwendbar | nicht anwendbar | – | nicht drin | API: RibbonApi-Verfügbarkeit |
| F228 | Ob Kontextreiter in PowerPoint über RibbonApi möglich sind (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | Offene API-Frage |
| F229 | Ausrichten in Formformat bzw. Bildformat unter Anordnen | vorhanden | ungeprüft | Q-01 | bleibt | In Kontextreitern Objekt und Bild. LP ungeprüft: Q-01 prüft |
| F230 | Format-Bereich rechts, andockbar (unklar) | vorhanden | ungeprüft | O-07 | bleibt (normal); LP drin | Andockbarkeit nicht geprüft. LP-Seiten: ja |
| F231 | Lineale (unklar) | teilweise | ungeprüft | O-05 | drin | Lineal nur Anzeige. LP-Seiten: ja |
| F232 | Miniaturleiste der Folien (unklar) | vorhanden | ungeprüft | Q-01 | bleibt | Vorschaubilder in der Seitenleiste. LP ungeprüft: Q-01 prüft |
| F233 | Unterschiede zwischen den Plattformen (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | Offene Quellenfrage zu Plattformen |
| F234 | Objekthierarchie: Application, Document, Spread (Druckbogen), Page | teilweise | teilweise | NF-04 | drin (Entscheid) | Entscheid: Druckbogen im Modell. LP-Seiten: Entscheid |
| F235 | Document: Sammlung spreads | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F234 |
| F236 | Document: Sammlung pages | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Seitenliste besteht |
| F237 | Document: Sammlung masterSpreads | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F250 |
| F238 | Document: Sammlung layers | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F253 |
| F239 | Document: Sammlung stories | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F254 |
| F240 | Document: Sammlung paragraphStyles | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F269 |
| F241 | Document: Sammlung paragraphStyleGroups | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F271 |
| F242 | Document: Sammlung characterStyles | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F047 |
| F243 | Document: Sammlung objectStyles | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F274 |
| F244 | Document: Sammlung tableStyles | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F032 |
| F245 | Document: Sammlung cellStyles | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F032 |
| F246 | Document: Sammlung guides | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Sammlung, Folge in F189 |
| F247 | Page: Elternobjekt ist Spread oder MasterSpread | teilweise | ungeprüft | K-09 | drin | Master-Elternobjekt. LP-Seiten: Entscheid (Register/Fuss als Gerüst) |
| F248 | Page: appliedMaster | teilweise | ungeprüft | K-09 | drin | appliedMaster je Seite. LP-Seiten: Entscheid (Register/Fuss als Gerüst) |
| F249 | Page: masterPageItems | teilweise | teilweise | K-09 | drin | Musterobjekte; LP-Register und Fuss. LP-Seiten: Entscheid (Register/Fuss als Gerüst) |
| F250 | MasterSpread hat selbst appliedMaster, ein Muster kann auf einem anderen... | fehlt | fehlt | K-09 | drin | Master auf Master |
| F251 | PageItem ist gemeinsame Basis von TextFrame, Rectangle, Oval, Polygon, G... | vorhanden | teilweise | Q-01 | bleibt | Lernpfad nur Frei-Rahmen belegt. LP teilweise: Q-01 prüft |
| F252 | PageItem-Eltern: Spread, Gruppe, Text (verankert) oder Zelle | teilweise | ungeprüft | NF-02 | drin | Eltern verankert, Zelle. LP-Seiten: Entscheid |
| F253 | Ebene eines PageItem über itemLayer | fehlt | fehlt | K-08 | drin | Ebene je Objekt |
| F254 | Story getrennt vom Rahmen, TextFrame.parentStory verweist auf sie | fehlt | fehlt | K-01 | drin | Story getrennt vom Rahmen |
| F255 | Story.textContainers: 1 bis n Textbehälter (Rahmen oder Textpfade) | fehlt | fehlt | K-02 | drin | Story mit 1 bis n Behältern |
| F256 | Story.overflows: Übersatz gehört zur Story | teilweise | ungeprüft | K-02, K-03 | drin | Übersatz gehört zur Story. LP-Seiten: nur Frei-Fassung |
| F257 | TextFrame.overflows mit gleichem Wortlaut wie Story | teilweise | ungeprüft | K-02 | drin | Rahmen-Übersatz. LP-Seiten: nur Frei-Fassung |
| F258 | Übersatz ist Text, der in keinen Rahmen mehr passt | teilweise | ungeprüft | K-02 | drin | Übersatz ist Text ohne Rahmen. LP-Seiten: nur Frei-Fassung |
| F259 | Kette über previousTextFrame und nextTextFrame setzbar, NothingEnum trennt | fehlt | fehlt | K-02 | drin | Kette setzen und trennen |
| F260 | startTextFrame, endTextFrame, textFrameIndex | nicht anwendbar | nicht anwendbar | – | nicht drin | API, Folge in F255 |
| F261 | Musterobjekte erscheinen auf jeder zugewiesenen Seite und sind dort nich... | teilweise | teilweise | K-09 | drin | Musterobjekte nicht wählbar. LP-Seiten: Entscheid (Register/Fuss als Gerüst) |
| F262 | Überschreiben (Override) erzeugt eine editierbare, weiterhin verbundene... | fehlt | fehlt | K-09 | drin | Überschreiben als verbundene Kopie |
| F263 | Nur geänderte Attribute lösen sich vom Muster | fehlt | fehlt | K-09 | drin | nur geänderte Attribute lösen sich |
| F264 | Verkettete Rahmen werden gemeinsam überschrieben | fehlt | fehlt | K-09, K-02 | drin | Ketten gemeinsam überschreiben |
| F265 | Lösen (Detach) ist dauerhaft | fehlt | fehlt | K-09 | drin | Lösen ist dauerhaft |
| F266 | «Remove All Local Overrides» setzt pro Druckbogen zurück | teilweise | ungeprüft | K-09 | drin | lokale Überschreibungen entfernen. LP-Seiten: Entscheid (Register/Fuss als Gerüst) |
| F267 | Ebenen gelten über alle Seiten, auch Musterseiten | fehlt | fehlt | K-08 | drin | Ebenen über alle Seiten |
| F268 | Vorderste Ebene steht oben im Ebenen-Bedienfeld | fehlt | fehlt | K-08, O-08 | drin | Ebenen-Bedienfeld |
| F269 | ParagraphStyle: basedOn | fehlt | fehlt | K-05 | drin | basedOn |
| F270 | ParagraphStyle: nextStyle | teilweise | ungeprüft | K-05 | drin | nextStyle. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F271 | Formatgruppen (paragraphStyleGroups) | fehlt | fehlt | K-05, O-04 | drin | Formatgruppen |
| F272 | Neue Formate sind standardmässig «Basiert auf [Kein Absatzformat]» | teilweise | ungeprüft | K-05 | drin | Standard ohne Basis. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F273 | Änderung des Basisformats ändert die abhängigen Formate mit | fehlt | fehlt | K-05 | drin | Basisänderung wirkt auf abhängige |
| F274 | Objektformate: je Kategorie drei Zustände an, aus, ignoriert | fehlt | fehlt | NF-03 | drin | Objektformate mit drei Zuständen |
| F275 | Verankerte Objekte über Ankerzeichen: Inline, Über Zeile, Eigene | teilweise | ungeprüft | NF-02 | drin | Ankerarten Inline, Über Zeile, Eigene. LP-Seiten: Entscheid |
| F276 | Verketten über In-Port und Out-Port | fehlt | fehlt | K-02 | drin | In-Port und Out-Port |
| F277 | Rotes Plus im Out-Port zeigt Übersatz | teilweise | ungeprüft | K-02, M-05 | drin | rotes Plus statt Streifen. LP-Seiten: nur Frei-Fassung |
| F278 | Entketten: Text bleibt als Übersatz erhalten, nichts wird gelöscht | fehlt | fehlt | K-02 | drin | Entketten |
| F279 | Wird ein verketteter Rahmen gelöscht, fliesst sein Text in den nächsten | fehlt | fehlt | K-02 | drin | Rahmen löschen, Text fliesst weiter |
| F280 | Fluss-Modus manuell (unklar, nur Suchzusammenfassung) | fehlt | fehlt | K-02 | drin | Flussmodus manuell |
| F281 | Fluss-Modus halbautomatisch mit Alt (unklar, nur Suchzusammenfassung) | fehlt | fehlt | K-02 | drin | Flussmodus halbautomatisch |
| F282 | Fluss-Modus automatisch mit Umschalt, legt neue Seiten an (unklar, nur S... | teilweise | ungeprüft | K-03 | drin | Flussmodus automatisch. LP-Seiten: nur Frei-Fassung |
| F283 | Smart Text Reflow fügt beim Tippen Seiten an oder entfernt sie | fehlt | fehlt | K-03 | drin | Smart Text Reflow |
| F284 | Smart Text Reflow arbeitet mit Primärtextrahmen (verkettete Rahmen auf d... | fehlt | fehlt | K-03, K-09 | drin | Primärtextrahmen auf der Musterseite |
| F285 | Seiten anfügen am Ende der Story, des Abschnitts oder des Dokuments | fehlt | fehlt | K-03 | drin | Seiten anfügen, Ziel wählbar |
| F286 | Option «Auf Primärtextrahmen beschränken» | fehlt | fehlt | K-03 | drin | Primärtextrahmen-Option |
| F287 | Option «Leere Seiten löschen» nur, wenn der Rahmen das einzige Objekt de... | fehlt | fehlt | K-03 | drin | Leere Seiten löschen |
| F288 | Absatzsetzer (Standard) bewertet den ganzen Absatz und kann frühere Zeil... | fehlt | fehlt | K-03 | drin (Entscheid) | Entscheid: Absatzsetzer, Browser-Umbruch genügt? |
| F289 | Einzeilensetzer setzt Zeile für Zeile | ungeprüft | ungeprüft | K-03 | drin (Entscheid) | Prüffall zuerst: Browser-Umbruch messen. LP-Seiten: nur Frei-Fassung |
| F290 | Wahl des Setzers je Absatzformat (composer) | fehlt | fehlt | K-03 | drin (Entscheid) | Entscheid: Setzer je Vorlage |
| F291 | Umbruchoption keepWithNext | teilweise | ungeprüft | K-04 | drin | keepWithNext. LP-Seiten: nur Frei-Fassung |
| F292 | Umbruchoption keepLinesTogether | teilweise | ungeprüft | K-04 | drin | keepLinesTogether. LP-Seiten: nur Frei-Fassung |
| F293 | Umbruchoption keepFirstLines | fehlt | fehlt | K-04 | drin | keepFirstLines |
| F294 | Umbruchoption keepLastLines | fehlt | fehlt | K-04 | drin | keepLastLines |
| F295 | Umbruchoption startParagraph (Spalte, Rahmen, Seite) | fehlt | fehlt | K-04 | drin | startParagraph |
| F296 | Umbruchzeichen brauchen verkettete Rahmen, sonst wird der Rest Übersatz | fehlt | fehlt | K-04, K-02 | drin | Umbruchzeichen mit Rahmenkette |
| F297 | Textumfluss um Begrenzungsrahmen, Objektform oder Kontur, mit Abständen | fehlt | fehlt | K-07 | drin | Textumfluss |
| F298 | Textumfluss wirkt auf Text derselben Ebene und darunter | fehlt | fehlt | K-07, K-08 | drin | Umfluss je Ebene |
| F299 | Rahmen kann «Textumfluss ignorieren» setzen | fehlt | fehlt | K-07 | drin | Textumfluss ignorieren |
| F300 | Scripting: textWrapPreferences mit textWrapMode, textWrapOffset, inverse | nicht anwendbar | nicht anwendbar | – | nicht drin | API, Folge in F297 |
| F301 | Grundlinienraster je Dokument, auch je Rahmen | fehlt | fehlt | K-10 | drin | Grundlinienraster |
| F302 | Absatzeigenschaft alignToBaseline | fehlt | fehlt | K-10 | drin | alignToBaseline |
| F303 | Abweichungen von Formaten werden mit einem Pluszeichen neben dem Formatn... | fehlt | fehlt | K-05 | drin | Pluszeichen bei Abweichung |
| F304 | «Abweichungen löschen» | vorhanden | ungeprüft | Q-01 | bleibt | Direkte Formatierung entfernen. LP ungeprüft: Q-01 prüft |
| F305 | «Format neu definieren» | fehlt | fehlt | K-05 | drin | Format neu definieren |
| F306 | Rangfolge bei Konflikten von Abweichungen (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | offene Quellenfrage |
| F307 | Transformieren: ein Referenzpunkt bestimmt den Drehpunkt | teilweise | teilweise | K-11 | drin | Referenzpunkt beim Transformieren. LP-Seiten: Frei ja |
| F308 | Positive Winkel drehen gegen den Uhrzeigersinn | fehlt | fehlt | K-11 | drin (Entscheid) | Entscheid: Drehrichtung wie PowerPoint behalten? |
| F309 | Scripting: transform(in CoordinateSpaces, ...) | nicht anwendbar | nicht anwendbar | – | nicht drin | API, Folge in F307 |
| F310 | Koordinatenräume PASTEBOARD, PARENT, INNER, PAGE, SPREAD | nicht anwendbar **FALSCH** | nicht anwendbar | K-11 | drin | Koordinatenräume Seite, Gruppe, innen |
| F311 | Intelligente Hilfslinien erscheinen vorübergehend beim Erstellen | fehlt | fehlt | K-10 | drin | Smart Guides beim Erstellen |
| F312 | Intelligente Hilfslinien erscheinen vorübergehend beim Verschieben, Skal... | teilweise | teilweise | K-10 | drin | Smart Guides beim Drehen. LP-Seiten: Frei ja |
| F313 | Smart Guides zeigen Mitten und Kanten | vorhanden | teilweise | Q-01 | bleibt | Lernpfad nur Frei-Rahmen belegt. LP teilweise: Q-01 prüft |
| F314 | Smart Dimensions | vorhanden | teilweise | Q-01 | bleibt | Lernpfad nur Frei-Rahmen belegt. LP teilweise: Q-01 prüft |
| F315 | Smart Spacing (gleiche Abstände) | vorhanden | teilweise | Q-01 | bleibt | Lernpfad nur Frei-Rahmen belegt. LP teilweise: Q-01 prüft |
| F316 | «An Hilfslinien ausrichten» gilt für Lineal-Hilfslinien und das Grundlin... | fehlt | fehlt | K-10 | drin | Ausrichten an Lineal-Hilfslinien |
| F317 | Fangzone wird in Pixeln angegeben | vorhanden | teilweise | Q-01 | bleibt | Fest 6 px; Lernpfad nur Frei-Rahmen. LP teilweise: Q-01 prüft |
| F318 | Strg bzw. Befehl beim Ziehen schaltet das Einrasten vorübergehend ab | vorhanden | teilweise | Q-01 | bleibt | Alt statt Befehl; Lernpfad Frei-Rahmen. LP teilweise: Q-01 prüft |
| F319 | app.doScript(..., undoMode) führt ein Skript als eine Transaktion aus | nicht anwendbar **FALSCH** | nicht anwendbar | K-06 | drin | Skript als eine Transaktion |
| F320 | UndoModes.ENTIRE_SCRIPT macht das ganze Skript zu einem Undo-Schritt | nicht anwendbar **FALSCH** | nicht anwendbar | K-06 | drin | ganzes Skript ein Schritt |
| F321 | Scripting: undo() | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Aufruf |
| F322 | Scripting: undoHistory | nicht anwendbar **FALSCH** | nicht anwendbar | K-06 | drin | Verlauf lesbar |
| F323 | Verlaufsbedienfeld (Seite nicht gelesen) | fehlt | fehlt | K-06, O-07 | drin | Verlaufsbedienfeld |
| F324 | IDML-Importer von Scribus liest am TextFrame Self, ParentStory und NextT... | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML lesen |
| F325 | NextTextFrame mit dem Wert «n» bedeutet: kein Nachfolger | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML lesen |
| F326 | Text aus idPkg:Story-Dateien mit ParagraphStyleRange | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML lesen |
| F327 | Text wird über link() auf die Kette verteilt | nicht anwendbar | nicht anwendbar | – | nicht drin | Scribus-Code, Folge in F433 |
| F328 | Scribus wertet PreviousTextFrame nicht aus | nicht anwendbar | nicht anwendbar | – | nicht drin | Eigenheit von Scribus |
| F329 | BasedOn wird auf den Elternstil abgebildet | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML BasedOn |
| F330 | IDML-Paket: ZIP mit mimetype und designmap.xml | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML-Paket |
| F331 | Ordner Spreads, MasterSpreads, Stories, Resources (Styles.xml, Fonts.xml... | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML-Ordner |
| F332 | ItemTransform als Matrix aus 6 Zahlen | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: ItemTransform |
| F333 | PathGeometry mit Ankerpunkten | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: PathGeometry |
| F334 | Kette über Verweise der Rahmen gespeichert, Text einmal in einer eigenen... | nicht anwendbar **FALSCH** | nicht anwendbar | K-01, K-02, X-03 | drin | Kette über Verweise, Text einmal |
| F335 | designmap.xml: Attribut StoryList am Document | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML designmap |
| F336 | designmap.xml: Verweise idPkg:Spread, idPkg:MasterSpread, idPkg:Story mi... | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML designmap |
| F337 | designmap.xml: Layer | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML Layer |
| F338 | Spread: TextFrame mit Self, ParentStory, PreviousTextFrame="n", NextText... | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML TextFrame |
| F339 | Spread: ItemTransform mit 6 Zahlen | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML ItemTransform |
| F340 | Spread: PathGeometry mit PathPointType Anchor | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML PathPointType |
| F341 | Spread: Page mit AppliedMaster | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML AppliedMaster |
| F342 | Story: ParagraphStyleRange mit AppliedParagraphStyle | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML ParagraphStyleRange |
| F343 | Story: CharacterStyleRange mit AppliedCharacterStyle | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML CharacterStyleRange |
| F344 | Story: Content und Br | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML Content und Br |
| F345 | Styles.xml: BasedOn unter Properties | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML BasedOn |
| F346 | Styles.xml: Wurzel RootParagraphStyleGroup | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Entscheid: IDML Formatgruppe |
| F347 | Kette als NextTextFrame und PreviousTextFrame mit der Self-Kennung des N... | nicht anwendbar **FALSCH** | nicht anwendbar | K-02, X-03 | drin | Kette mit Self-Kennung des Nachbarn |
| F348 | UXP-Skripte (.idjs) laufen in InDesign und InDesign Server ab v18.0 | nicht anwendbar | nicht anwendbar | – | nicht drin | UXP-Skripte, Werkzeug ohne Skripte |
| F349 | Plug-ins mit manifest.json und persistenten Bedienfeldern ab v18.5 | nicht anwendbar | nicht anwendbar | – | nicht drin | UXP-Plug-ins, nicht Teil des Werkzeugs |
| F350 | TextFrame.parentStory | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, Folge in F254 |
| F351 | TextFrame.previousTextFrame und nextTextFrame | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, Folge in F259 |
| F352 | TextFrame.overflows | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, Folge in F256 |
| F353 | TextFrame.geometricBounds [y1, x1, y2, x2] | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, keine Folge |
| F354 | TextFrame.textFramePreferences | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, keine Folge |
| F355 | TextFrame.textWrapPreferences | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, Folge in F297 |
| F356 | TextFrame.anchoredObjectSettings | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, Folge in F275 |
| F357 | TextFrame.recompose(): Text wird ausdrücklich neu berechnet | nicht anwendbar **FALSCH** | nicht anwendbar | K-03 | drin | ausdrückliche Neuberechnung des Satzes |
| F358 | TextFrame.fit() | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, Folge in F171 |
| F359 | TextFrame.override() | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, Folge in F262 |
| F360 | TextFrame.detach() | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, Folge in F265 |
| F361 | TextFrame.transform() | nicht anwendbar | nicht anwendbar | – | nicht drin | API-Name, Folge in F307 |
| F362 | Ereignisse afterSelectionChanged, afterContextChanged, afterSelectionAtt... | nicht anwendbar | nicht anwendbar | – | nicht drin | Ereignis-API |
| F363 | Ereignis «Text geändert» (unklar, nicht gefunden) | nicht anwendbar | nicht anwendbar | – | nicht drin | im Bericht nicht gefunden |
| F364 | Werkzeugleiste als Spalte, verschiebbar | teilweise | ungeprüft | O-06 | drin | Werkzeugleiste verschiebbar. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F365 | Verwandte Werkzeuge gruppiert (kleines Dreieck) | teilweise | ungeprüft | O-06 | drin | verwandte Werkzeuge mit Dreieck. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F366 | Versteckte Werkzeuge erscheinen bei Lang-Klick | fehlt | ungeprüft | O-06 | drin | Lang-Klick zeigt Varianten. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F367 | Tastenkürzel gedrückt halten wechselt das Werkzeug vorübergehend | teilweise | ungeprüft | O-06 | drin | Taste halten wechselt vorübergehend. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F368 | Dock ist eine senkrechte Gruppe am Rand | teilweise | ungeprüft | O-07 | drin | Dock mit Bedienfeldgruppen. LP-Seiten: ja |
| F369 | Blaue Ablagezonen zeigen, wo ein Bedienfeld landet | fehlt | ungeprüft | O-07 | drin | Ablagezonen. LP-Seiten: ja |
| F370 | Bedienfeld an einen Reiter oder an eine Gruppe am Titelbalken ziehen | fehlt | ungeprüft | O-07 | drin | Bedienfeld an Reiter oder Gruppe ziehen. LP-Seiten: ja |
| F371 | Doppelpfeil klappt das Dock zu Symbolen zusammen | teilweise | ungeprüft | O-07 | drin | Dock zu Symbolen zusammenklappen. LP-Seiten: ja |
| F372 | Dockbreite ziehbar, schmal heisst ohne Beschriftung | teilweise | ungeprüft | O-07 | drin | schmal heisst ohne Beschriftung. LP-Seiten: ja |
| F373 | Layout wird automatisch gespeichert | vorhanden | ungeprüft | Q-01 | bleibt | Fixierung und Breite werden gemerkt. LP ungeprüft: Q-01 prüft |
| F374 | Tab blendet alle Bedienfelder aus | fehlt | ungeprüft | O-07 | drin | Tab blendet Bedienfelder aus. LP-Seiten: ja |
| F375 | Umschalt+Tab blendet alle ausser Werkzeugleiste und Steuerung aus | fehlt | ungeprüft | O-07 | drin | Umschalt+Tab. LP-Seiten: ja |
| F376 | Arbeitsbereiche sind benannte Layouts der Bedienfelder | fehlt | ungeprüft | O-07 | drin | Arbeitsbereiche. LP-Seiten: ja |
| F377 | Eingebaute Arbeitsbereiche lassen sich nicht löschen | fehlt | ungeprüft | O-07 | drin | eingebaute Arbeitsbereiche. LP-Seiten: ja |
| F378 | Eigenschaften-Bedienfeld (Properties) ist kontextabhängig (unklar) | vorhanden | ungeprüft | Q-01 | bleibt | Eigenschaften folgen Auswahl. LP ungeprüft: Q-01 prüft |
| F379 | Steuerungsbedienfeld ist kontextabhängig und oben angedockt (unklar) | teilweise | ungeprüft | O-02 | drin | Steuerungsbedienfeld als Kontextband. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F380 | Kontextabhängige Aufgabenleiste schwebt über dem Dokument | vorhanden | ungeprüft | Q-01 | bleibt | Schwebeleiste an Textmarkierung. LP ungeprüft: Q-01 prüft |
| F381 | Aufgabenleiste hat einen Menüpunkt, der das Eigenschaften-Bedienfeld öffnet | fehlt | ungeprüft | O-07 | drin | Schwebeleiste öffnet Eigenschaften. LP-Seiten: ja |
| F382 | Lineal-Einheiten unter Voreinstellungen, Einheiten | fehlt | ungeprüft | O-05 | drin | Lineal-Einheiten. LP-Seiten: ja |
| F383 | Die waagrechte Einheit gilt für Tabulatoren und Einzüge | fehlt | ungeprüft | O-05 | drin | Einheit gilt für Tabs und Einzüge. LP-Seiten: ja |
| F384 | Ein Wechsel der Einheit ändert nur die Anzeige | fehlt | ungeprüft | O-05 | drin | Einheitenwechsel ändert nur Anzeige. LP-Seiten: ja |
| F385 | Rechtsklick auf den Linealschnittpunkt ändert beide Einheiten | fehlt | ungeprüft | O-05 | drin | Rechtsklick auf Linealschnittpunkt. LP-Seiten: ja |
| F386 | Nullpunkt (Druckbogen, Seite oder Bund) (unklar, nur Suchzusammenfassung) | fehlt | ungeprüft | O-05 | drin | Nullpunkt wählbar. LP-Seiten: ja |
| F387 | Seiten- und Druckbogenhilfslinien liegen auf der gewählten Ebene und fol... | fehlt | ungeprüft | K-10, K-08 | drin | Hilfslinien auf Ebenen. LP-Seiten: Frei ja |
| F388 | Hilfslinien aus dem Lineal ziehen | fehlt | ungeprüft | K-10, O-05 | drin | Hilfslinien aus dem Lineal ziehen. LP-Seiten: Frei ja |
| F389 | «Hilfslinien erstellen» erzeugt Hilfslinien als Raster | fehlt | ungeprüft | K-10 | drin | Hilfslinien erstellen als Raster. LP-Seiten: Frei ja |
| F390 | Liquid Layout mit hilfslinienbasierten Regeln | fehlt | ungeprüft | – | nicht drin | Liquid Layout, nicht in Davids Auftrag [vermutet] |
| F391 | Trennung Story, Textbehälter, Rahmen (öffentlich belegt) | nicht anwendbar **FALSCH** | nicht anwendbar | K-01 | drin | Story, Behälter, Rahmen getrennt |
| F392 | Kette über nextTextFrame und previousTextFrame (öffentlich belegt) | nicht anwendbar **FALSCH** | nicht anwendbar | K-02 | drin | Kette über next und previous |
| F393 | recompose() als ausdrückliche Neuberechnung (öffentlich belegt) | nicht anwendbar **FALSCH** | nicht anwendbar | K-03 | drin | recompose als ausdrückliche Neuberechnung |
| F394 | Wahl des Setzers je Absatzformat (öffentlich belegt) | nicht anwendbar **FALSCH** | nicht anwendbar | K-03 | drin (Entscheid) | Entscheid: Setzer je Absatzformat |
| F395 | Skripte als eine Transaktion mit wählbarem Undo-Modus (öffentlich belegt) | nicht anwendbar **FALSCH** | nicht anwendbar | K-06 | drin | Skript als eine Transaktion mit Undo-Modus |
| F396 | Textmodell pro Story getrennt von den Rahmen, eine Setz-Phase verteilt d... | fehlt | fehlt | K-01 | drin | Textmodell pro Story, Setzphase |
| F397 | Boss-Klassen (unklar, nicht belegt) | nicht anwendbar | nicht anwendbar | – | nicht drin | Interna nicht belegt |
| F398 | Command-Prozessor (unklar, nicht belegt) | nicht anwendbar | nicht anwendbar | – | nicht drin | Interna nicht belegt |
| F399 | Datenstruktur des Satzergebnisses (unklar, nicht belegt) | nicht anwendbar | nicht anwendbar | – | nicht drin | Interna nicht belegt |
| F400 | Algorithmus von Smart Text Reflow (unklar, nicht belegt) | nicht anwendbar | nicht anwendbar | – | nicht drin | Interna nicht belegt |
| F401 | Text unsichtbar messen (Canvas measureText mit Cache aus Text und Schrif... | vorhanden | vorhanden | – | bleibt | Unsichtbare DOM- und Canvas-Messung, Cache ungeprüft |
| F402 | Absätze in Fragmente über Seiten bzw. Rahmen zerlegen | fehlt | ungeprüft | K-03 | drin | Absätze in Fragmente zerlegen. LP-Seiten: nur Frei-Fassung |
| F403 | keepNext-Ketten und Witwenregel als Regeln einer Füllschleife | teilweise | ungeprüft | K-04 | drin | keepNext-Ketten und Witwenregel. LP-Seiten: nur Frei-Fassung |
| F404 | Inkrementell ab dem geänderten Absatz neu setzen und stoppen, sobald der... | fehlt | ungeprüft | K-03 | drin | inkrementeller Neusatz. LP-Seiten: nur Frei-Fassung |
| F405 | Ribbon-Befehle als Daten: Tab-Set, Reiter, Gruppe, Steuerelement | vorhanden | ungeprüft | Q-01 | bleibt | Reiter, Gruppen, Teile als Daten. LP ungeprüft: Q-01 prüft |
| F406 | Steuerelement-Typen button, toggle, gallery, menu, split, combo | teilweise | ungeprüft | O-01 | drin | Teilknopf (split) fehlt. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F407 | Ein Befehl mit vielen Platzierungen | vorhanden | ungeprüft | Q-01 | bleibt | Befehls-ID mehrfach platziert. LP ungeprüft: Q-01 prüft |
| F408 | Kontext-Set erscheint bei passender Auswahl | vorhanden | ungeprüft | M-09, Q-01 | bleibt | Kontext-Set bei Auswahl besteht; Abnahme M-09. LP ungeprüft: Q-01 prüft |
| F409 | Eigene Befehlskennungen statt Microsoft-idMso | vorhanden | vorhanden | – | bleibt | Eigene Befehlskennungen |
| F410 | Elemente mit Priorität und «angeheftet»-Merker | teilweise | ungeprüft | O-11 | drin | angeheftet-Merker. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F411 | ResizeObserver zur Breitenmessung | vorhanden | ungeprüft | Q-01 | bleibt | ResizeObserver. LP ungeprüft: Q-01 prüft |
| F412 | Elemente ein- und ausblenden gegen die verfügbare Breite | vorhanden | ungeprüft | Q-01 | bleibt | Überzähliges wandert in «Mehr». LP ungeprüft: Q-01 prüft |
| F413 | Gruppen stufenweise verkleinern: gross, klein, Menü | teilweise | ungeprüft | O-11 | drin | stufenweise verkleinern. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F414 | Schnellzugriffsleiste unabhängig vom Reiter, nur mit Befehlen | fehlt | ungeprüft | O-03 | drin | Schnellzugriffsleiste unabhängig vom Reiter. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F415 | Schnellzugriffsleiste über oder unter dem Ribbon | fehlt | ungeprüft | O-03 | drin | Lage der Schnellzugriffsleiste. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F416 | Freie Platzierung als DOM-Element per CSS-Transform | vorhanden | ungeprüft | Q-01 | bleibt | Position in mm, Drehung per CSS-Transform. LP ungeprüft: Q-01 prüft |
| F417 | Beim Skalieren bleibt die Gegenecke fest (Richtung −1/0/1 gespeichert) | vorhanden | ungeprüft | Q-01 | bleibt | Gegenseite fest, Richtung aus Griffname. LP ungeprüft: Q-01 prüft |
| F418 | Umschalt beim Skalieren hält das Seitenverhältnis | vorhanden | ungeprüft | Q-01 | bleibt | Bei Bildern kehrt Umschalt um. LP ungeprüft: Q-01 prüft |
| F419 | Master, Layout, Folie mit Platzhaltern (type und idx) | teilweise | ungeprüft | K-09, X-02 | drin | Platzhalter type und idx. LP-Seiten: Entscheid (Register/Fuss als Gerüst) |
| F420 | Drei Textstil-Listen je Master | fehlt | ungeprüft | K-09 | drin (Entscheid) | Entscheid: Textstil-Listen je Master. LP-Seiten: Entscheid (Register/Fuss als Gerüst) |
| F421 | Folie als feste Fläche ohne Fluss | vorhanden | nicht anwendbar | – | bleibt | Feste Folienfläche; LP ist keine Folie |
| F422 | Folien- und Seitenmodell als JSON | vorhanden | vorhanden | – | bleibt | JSON-Modell |
| F423 | Transformationsmatrix je Objekt | fehlt | ungeprüft | K-11 | drin | Transformationsmatrix je Objekt. LP-Seiten: Frei ja |
| F424 | Drehen um die Mitte | vorhanden | ungeprüft | Q-01 | bleibt | Drehen um Mitte. LP ungeprüft: Q-01 prüft |
| F425 | Winkel einrasten, Umschalt = 15° | vorhanden | ungeprüft | Q-01 | bleibt | Umschalt rastet 15°. LP ungeprüft: Q-01 prüft |
| F426 | Spiegeln um die Mitte | fehlt | ungeprüft | K-11 | drin | Spiegeln. LP-Seiten: Frei ja |
| F427 | Gruppe als Knoten mit off, ext, chOff, chExt | fehlt | ungeprüft | K-11 | drin | Gruppe mit eigenem Koordinatenraum. LP-Seiten: Frei ja |
| F428 | Beim Gruppieren chOff = off und chExt = ext setzen | fehlt | ungeprüft | K-11 | drin | chOff, chExt beim Gruppieren. LP-Seiten: Frei ja |
| F429 | Kinder in Gruppenkoordinaten | fehlt | ungeprüft | K-11 | drin | Kinder in Gruppenkoordinaten. LP-Seiten: Frei ja |
| F430 | PPTX-Export der Gruppen per JSZip-Nachbearbeitung | fehlt | ungeprüft | X-02 | drin | PPTX-Gruppen schreiben. LP-Seiten: ja für LP-Export und -Import |
| F431 | Eine Story pro Kette | fehlt | fehlt | K-01, K-02 | drin | Story pro Kette |
| F432 | Rahmen halten nur storyId und Reihenfolge | fehlt | fehlt | K-01, K-02 | drin | Rahmen halten storyId und Reihenfolge |
| F433 | Text liegt einmal, je Rahmen ein berechnetes Stück (bei Scribus firstCha... | fehlt | fehlt | K-01, K-02 | drin | berechnetes Textstück je Rahmen |
| F434 | Export: erste Form txbx id, weitere Formen linkedTxbx id seq | fehlt | fehlt | X-01 | drin | linkedTxbx im Export |
| F435 | Nur der aktive Rahmen ist contenteditable, die anderen sind Anzeigen | fehlt | fehlt | K-02 | drin (Entscheid) | Entscheid: nur aktiver Rahmen editierbar |
| F436 | Übersatz nur am letzten Rahmen der Kette | fehlt | fehlt | K-02 | drin | Übersatz nur am letzten Rahmen |
| F437 | Marke für Übersatz (rotes Plus) | teilweise | fehlt | K-02, M-05 | drin | Marke für Übersatz; LP: M-05 |
| F438 | Beim Entketten bleibt der Text im vorderen Teil (Wiederholung von Z. 337) | fehlt | fehlt | K-02 | drin | Entketten |
| F439 | ungültig-Merker je Rahmen | fehlt | fehlt | K-03 | drin | ungültig-Merker je Rahmen |
| F440 | Neusetzen ab dem ersten ungültigen Rahmen vorwärts | fehlt | fehlt | K-03 | drin | Neusetzen ab erstem ungültigen Rahmen |
| F441 | Folgerahmen beginnen beim Ende des Vorgängers | fehlt | fehlt | K-03, K-02 | drin | Folgerahmen beginnen beim Ende des Vorgängers |
| F442 | Freie Fläche des Rahmens minus Umrisse darüberliegender Objekte | fehlt | ungeprüft | K-07 | drin | freie Fläche minus Umrisse. LP-Seiten: Frei ja |
| F443 | Je Zeile freie Intervalle berechnen (vereinfachte Variante) | fehlt | ungeprüft | K-07 | drin | freie Zeilenintervalle. LP-Seiten: Frei ja |
| F444 | Canvas-Lineal mit Teilstrichen aus Scrollposition, Zoom und Einheit | teilweise | ungeprüft | O-05 | drin | Lineal mit Zoom und Einheit. LP-Seiten: ja |
| F445 | Waagrechtes Lineal im Textmodus mit Einzügen und Tabs des aktuellen Absa... | fehlt | ungeprüft | O-05 | drin | Lineal im Textmodus. LP-Seiten: ja |
| F446 | Kandidatenlinien aus Kanten, Mitten, Hilfslinien und Raster | teilweise | ungeprüft | K-10 | drin | Hilfslinien und Raster als Kandidaten. LP-Seiten: Frei ja |
| F447 | Je Zielpunkt die nächste Linie innerhalb der Schwelle (Bildschirmpixel g... | vorhanden | ungeprüft | Q-01 | bleibt | Nächste Linie, 6 px durch Zoom. LP ungeprüft: Q-01 prüft |
| F448 | Versatz wird auf die Ziehstrecke addiert | vorhanden | ungeprüft | Q-01 | bleibt | Korrektur auf Zugstrecke addiert. LP ungeprüft: Q-01 prüft |
| F449 | Gap-Linien für gleiche Abstände | vorhanden | ungeprüft | Q-01 | bleibt | Gleiche Abstände rasten ein. LP ungeprüft: Q-01 prüft |
| F450 | Alt bzw. Strg schaltet das Einrasten ab (Wiederholung von Z. 159 und Z.... | vorhanden | ungeprüft | Q-01 | bleibt | Alt schaltet ab; Strg nicht. LP ungeprüft: Q-01 prüft |
| F451 | Vorübergehende Auswahlgruppe, getrennt von der echten Gruppe | vorhanden | ungeprüft | M-08, Q-01 | bleibt | Auswahlgruppe besteht; M-08 für LP-Seiten. LP ungeprüft: Q-01 prüft |
| F452 | Rechte Randleiste mit Liste der Bedienfelder | vorhanden | ungeprüft | Q-01 | bleibt | Vier Reiter im rechten Panel. LP ungeprüft: Q-01 prüft |
| F453 | Gewählter Index, oder -1 für geschlossen | teilweise | ungeprüft | O-07 | drin | Index -1 für geschlossen. LP-Seiten: ja |
| F454 | Breite und Sichtbarkeit der Randleiste | vorhanden | ungeprüft | Q-01 | bleibt | Breite und Sichtbarkeit. LP ungeprüft: Q-01 prüft |
| F455 | Ablagezonen per Quadranten-Test mit Vorschau | fehlt | ungeprüft | O-07 | drin | Ablagezonen. LP-Seiten: ja |
| F456 | Dock-Layout als kleines JSON | teilweise | ungeprüft | O-07 | drin | Dock-Layout als JSON. LP-Seiten: ja |
| F457 | Kanonisches Datenmodell: Seiten, Rahmen, Stories, Absätze, Läufe, Stile | teilweise | teilweise | K-01 | drin | Stories und Läufe im Modell. LP-Seiten: nein (eigenes LP-Modell), Migration X-06 |
| F458 | DOM ist nur Projektion des Modells | teilweise | vorhanden | K-01, K-06 | drin | DOM nur Projektion |
| F459 | Änderungen nur über Operationen | teilweise | vorhanden | K-06, K-01 | drin | Änderungen nur über Operationen |
| F460 | Ein Befehl ergibt einen Eintrag mit undo und redo | vorhanden | vorhanden | – | bleibt | Ein Verlaufsschritt mit beiden Ständen |
| F461 | Transaktionen verschachtelbar und als ein Schritt | teilweise | ungeprüft | K-06 | drin | verschachtelte Transaktionen. LP-Seiten: ja (eigener Weg 59-lernpfad.js:346) |
| F462 | Gesten (Schieber, Ziehen) bündeln | vorhanden | vorhanden | – | bleibt | Tippen und Gesten gebündelt |
| F463 | Auswahl mitspeichern | teilweise | ungeprüft | K-06 | drin | Auswahl mitspeichern. LP-Seiten: ja (eigener Weg 59-lernpfad.js:346) |
| F464 | Bibliotheken melden nur Ende-Ereignisse, dann den Befehl bilden | vorhanden | ungeprüft | Q-01 | bleibt | Befehl erst beim Loslassen (eigener Code). LP ungeprüft: Q-01 prüft |
| F465 | Undo speichert nur den geänderten Bereich als Abbild | vorhanden | vorhanden | – | bleibt | Abbilder nur geänderter Seiten plus Kopf |
| F466 | Ein Objekttyp Rahmen mit Lage und Transform | vorhanden | ungeprüft | Q-01 | bleibt | Rahmen mit Lage und Drehung. LP ungeprüft: Q-01 prüft |
| F467 | Textrahmen verweist auf eine Story, allein oder verkettet | fehlt | fehlt | K-01, K-02 | drin | Textrahmen verweist auf Story |
| F468 | Freie Objekte ohne Story | vorhanden | vorhanden | – | bleibt | Freie Rahmen ohne Story |
| F469 | Optional im Fluss verankert | teilweise | ungeprüft | NF-02 | drin | Objekte im Fluss verankern. LP-Seiten: Entscheid |
| F470 | Senkrechte Werkzeugleiste, verwandte Werkzeuge gruppiert, Lang-Klick zei... | teilweise | ungeprüft | O-06 | drin | Lang-Klick Varianten. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F471 | Tastaturführung mit Pfeiltasten | vorhanden | ungeprüft | Q-01 | bleibt | Pfeiltasten in Werkzeugleiste. LP ungeprüft: Q-01 prüft |
| F472 | Inhalt des Panels hängt am Auswahltyp | vorhanden | ungeprüft | Q-01 | bleibt | Panelinhalt nach Auswahl. LP ungeprüft: Q-01 prüft |
| F473 | Befehle aktiv oder inaktiv über eine Abfrage (can) | vorhanden | vorhanden | – | bleibt | aktiv()-Abfrage |
| F474 | Ebenen gelten über alle Seiten | fehlt | ungeprüft | K-08 | drin | Ebenen über alle Seiten. LP-Seiten: Frei ja |
| F475 | Z-Reihenfolge = Reihenfolge der Kindliste | vorhanden | ungeprüft | Q-01 | bleibt | Listenreihenfolge ist Stapelfolge. LP ungeprüft: Q-01 prüft |
| F476 | Seiten- und Folienminiaturen | vorhanden | vorhanden | – | bleibt | Miniaturen; LP-Beschriftung aus seite.lp |
| F477 | Ziehen zum Umordnen | vorhanden | ungeprüft | Q-01 | bleibt | Ziehen; LP-Verschieben vorhanden, Ziehen unbelegt. LP ungeprüft: Q-01 prüft |
| F478 | Muster zuweisen | vorhanden | ungeprüft | K-09 | bleibt (normal); LP drin | Dokumentmuster zuweisen. LP-Seiten: Entscheid (Register/Fuss als Gerüst) |
| F479 | Seitenbedienfeld im Detail (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | Quellenaussage ohne Funktion |
| F480 | Formatliste mit «basiert auf» | fehlt | ungeprüft | K-05, O-04 | drin | Formatliste mit Basis. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F481 | Plus bei Abweichung | fehlt | ungeprüft | K-05 | drin | Plus bei Abweichung. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F482 | «Abweichungen löschen» (Wiederholung von Z. 358) | vorhanden | ungeprüft | Q-01 | bleibt | «Direkte Formatierung entfernen». LP ungeprüft: Q-01 prüft |
| F483 | «Neu definieren» (Wiederholung von Z. 358) | fehlt | ungeprüft | K-05 | drin | Neu definieren. LP-Seiten: Frei ja, Bearbeitbar Entscheid |
| F484 | Grössen S bis XL und dichte Darstellung als CSS-Variablen | fehlt | ungeprüft | O-01 | drin | Grössen S bis XL als CSS-Variablen. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F485 | Systemschrift verwenden | teilweise | ungeprüft | O-01 | drin | Systemschrift verwenden. LP-Seiten: Oberfläche seitenunabhängig, auf LP-Seite prüfen |
| F486 | Icons selbst gestalten oder mit MIT-Lizenz verwenden | vorhanden | ungeprüft | Q-01 | bleibt | Eigene Icons und Lucide (ISC statt MIT). LP ungeprüft: Q-01 prüft |
| F487 | Scribus: Verkettung im Code über link, unlink, frameOverflows, firstInCh... | nicht anwendbar **FALSCH** | nicht anwendbar | K-02 | drin | Vorbild Scribus-Verkettung |
| F488 | Scribus: Layout und Weitergabe an Folgerahmen in pageitem.cpp | nicht anwendbar **FALSCH** | nicht anwendbar | K-03 | drin | Vorbild Scribus-Fluss |
| F489 | Textfelder mit fester Höhe; Überlauf wird abgeschnitten (eigenpal, super... | nicht anwendbar | nicht anwendbar | – | nicht drin | Aussage über Fremdsoftware |
| F490 | Keine Textfeld-Verkettung in eigenpal und superdoc gefunden | nicht anwendbar | nicht anwendbar | – | nicht drin | Aussage über Fremdsoftware |
| F491 | Wiederholung: dolanmiu/docx schreibt verkettete Word-Textfelder (Z. 178) | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | Wiederholung von F093 |
| F492 | Wiederholung: Open-XML-SDK LinkedTextBox (Z. 179) | nicht anwendbar **FALSCH** | nicht anwendbar | X-01 | drin | Wiederholung von F094 |
| F493 | Wiederholung: IDML-Importer liest Ketten (Z. 307 bis 317) | nicht anwendbar **FALSCH** | nicht anwendbar | X-03 | drin (Entscheid) | Wiederholung IDML-Ketten |
| F494 | Wiederholung: 17 Tab-Sets in Word und 17 in PowerPoint (Z. 204, 291) | nicht anwendbar | nicht anwendbar | – | nicht drin | Zählung Word, PowerPoint |
| F495 | Wiederholung: Add-in-Verfahren requestCreateControls und requestUpdate,... | nicht anwendbar | nicht anwendbar | – | nicht drin | Add-in-API |
| F496 | dolanmiu/docx paginate.ts legt Seiten wie Word, um Seitenzahlen von Text... | nicht anwendbar **FALSCH** | nicht anwendbar | K-03 | drin | Vorbild Paginierung wie Word |
| F497 | paginate.ts: Spalten | nicht anwendbar **FALSCH** | nicht anwendbar | K-13 | drin | Vorbild Spalten |
| F498 | paginate.ts: Witwen- und keep-Regeln | nicht anwendbar **FALSCH** | nicht anwendbar | K-04 | drin | Vorbild Witwen- und keep-Regeln |
| F499 | paginate.ts: Fussnoten | nicht anwendbar **FALSCH** | nicht anwendbar | K-03 | drin | Vorbild Fussnoten im Fluss |
| F500 | Layout-Code in der npm-Version von docx enthalten (unklar) | nicht anwendbar | nicht anwendbar | – | nicht drin | Aussage über npm-Paket |
| F501 | Wiederholung: Magnetische Hilfslinien, Mechanismus wie Z. 476 (Moveable... | vorhanden | ungeprüft | Q-01 | bleibt | Magnetische Hilfslinien, eigener Code. LP ungeprüft: Q-01 prüft |
| F502 | VBA TextFrame.HasText (ContainsText gibt es nicht) | nicht anwendbar | nicht anwendbar | – | nicht drin | VBA-API |
| F503 | Wiederholung: Ausrichtungshilfslinien in Word nicht gefunden (Z. 159) | nicht anwendbar | nicht anwendbar | – | nicht drin | Wiederholung, Smart Guides bestehen (F078) |
| F504 | Wiederholung: keine verketteten Textfelder in PowerPoint (Z. 237) | nicht anwendbar **FALSCH** | nicht anwendbar | X-02 | drin (Entscheid) | Wiederholung von F168 |
| F505 | Wiederholung: Standard 100 Rückgängig-Schritte (Z. 263) | nicht anwendbar | nicht anwendbar | – | nicht drin | Werkzeug hat 200 Schritte |
| F506 | Wiederholung Aussage 1: Textfeld-Kette in Word, Text einmal in der erste... | nicht anwendbar **FALSCH** | nicht anwendbar | X-01, K-02 | drin | Wiederholung F086-F090 |
| F507 | Wiederholung Aussage 2: Story hat 1 bis n Behälter, Kette über nextTextF... | nicht anwendbar **FALSCH** | nicht anwendbar | K-01, K-02 | drin | Wiederholung F255 |
| F508 | Scribus: Text gehört der Kette als gemeinsamer, referenzgezählter Textbl... | nicht anwendbar **FALSCH** | nicht anwendbar | K-01 | drin | Text gehört der Kette |
| F509 | Scribus: Jeder Rahmen kennt nur sein erstes Zeichen und das Ende (neu) | nicht anwendbar **FALSCH** | nicht anwendbar | K-02, K-03 | drin | Rahmen kennt Anfang und Ende |
| F510 | Wiederholung Aussage 4: Übersatz nur am letzten Rahmen, Neusetzen vorwär... | nicht anwendbar **FALSCH** | nicht anwendbar | K-02, K-03 | drin | Wiederholung F436, F440 |
| F511 | Wiederholung Aussage 5: Entketten lässt den Text im vorderen Teil, Break... | nicht anwendbar **FALSCH** | nicht anwendbar | K-02 | drin | Wiederholung F438 |
| F512 | Wiederholung Aussage 6: Reihenfolge der Stil-Anwendung (Z. 42) | nicht anwendbar **FALSCH** | nicht anwendbar | K-05 | drin | Wiederholung F042 |
| F513 | Wiederholung Aussage 7: XOR-Verknüpfung, direkt gewinnt, Standard wahr e... | nicht anwendbar **FALSCH** | nicht anwendbar | K-05 | drin | Wiederholung F045-F047 |
| F514 | Wiederholung Aussage 8: Umbruchregeln widowControl, keepNext, keepLines,... | nicht anwendbar **FALSCH** | nicht anwendbar | K-04, X-01 | drin | Wiederholung F048-F052 |
| F515 | Wiederholung Aussage 9: Abschnitte sind keine Behälter, sectPr-Lage (Z.... | nicht anwendbar **FALSCH** | nicht anwendbar | K-13, X-01 | drin | Wiederholung F028, F029 |
| F516 | Wiederholung Aussage 10: Gruppentransformation, Kinder-Rechteck, Spiegel... | nicht anwendbar **FALSCH** | nicht anwendbar | K-11, X-02 | drin | Wiederholung F176-F180 |
| F517 | PptxGenJS schreibt keine Gruppen, grpSp nur als leere Wurzelgruppe (neu) | nicht anwendbar **FALSCH** | nicht anwendbar | X-02 | drin | PptxGenJS schreibt keine Gruppen |
| F518 | Wiederholung Aussage 12: normAutofit ohne fontScale bei PptxGenJS (Z. 175) | nicht anwendbar **FALSCH** | nicht anwendbar | X-02 | drin | Wiederholung F175 |
| F519 | Wiederholung Aussage 13: Platzhalter mit type und idx (Z. 160, 161, 162) | nicht anwendbar **FALSCH** | nicht anwendbar | K-09, X-02 | drin | Wiederholung F160-F162 |
| F520 | Wiederholung Aussage 14: Ribbon-Aufbau Tab-Set, Reiter, Gruppe, Steuerel... | nicht anwendbar **FALSCH** | nicht anwendbar | O-02 | drin | Wiederholung Ribbon-Aufbau |
| F521 | Wiederholung Aussage 15: Add-in-Kontextreiter nur in Excel (Z. 147) | nicht anwendbar | nicht anwendbar | – | nicht drin | Add-in-API |
| F522 | Wiederholung Aussage 16: priority-overflow mit Priorität, Anheftung und... | nicht anwendbar **FALSCH** | nicht anwendbar | O-11 | drin | Vorbild priority-overflow |
| F523 | Moveable ist DOM und CSS-Transform (Wiederholung von Z. 416) | nicht anwendbar | nicht anwendbar | – | nicht drin | Moveable wird nicht eingesetzt |
| F524 | Moveable hat keine echte Gruppe, kein Undo und keine Z-Reihenfolge (Befund) | nicht anwendbar | nicht anwendbar | – | nicht drin | Befund über Moveable |
| F525 | Einrastschwelle 5 px je Zielpunkt (Moveable) | nicht anwendbar | nicht anwendbar | – | nicht drin | Moveable-Wert, Werkzeug nutzt 6 px |
| F526 | Wiederholung Aussage 18: Einrasten über Kanten, Mitten, Raster, Hilfslin... | teilweise | ungeprüft | K-10 | drin | Kanten, Mitten, Raster, Hilfslinien. LP-Seiten: Frei ja |
| F527 | Wiederholung Aussage 19: Transaktions-Undo, eine Transaktion ist ein Ver... | vorhanden | vorhanden | – | bleibt | Ein Verlaufseintrag, Gesten gebündelt |
| F528 | Wiederholung Aussage 20: Andock-Leiste mit Border-Modell, gewählter Inde... | nicht anwendbar **FALSCH** | nicht anwendbar | O-07 | drin | Border-Modell, Wiederholung F452-F456 |
| F529 | Formatvorlagen als reine Auflösefunktion: Standards → Tabelle → Nummerie... | teilweise | ungeprüft | K-05 | drin | Vorlagen als Auflösefunktion. LP-Seiten: Frei ja, Bearbeitbar Entscheid |

## 2. Zählung

### Je Bauschritt-ID: Anzahl F-Nummern
Eine Nummer mit mehreren Schritten zählt bei jedem. Spalte 3 = Anzahl Nummern.

| ID | Titel | Anzahl F |
|---|---|---|
| M-01 | Original 1:1 Warnung vor Neuladen | 0 |
| M-02 | Radio-Felder ins PDF | 0 |
| M-03 | M5-M8 Rahmenprüfung | 0 |
| M-04 | LP Textmarker | 1 |
| M-05 | Überlauf-Warnung LP/frei | 2 |
| M-06 | LP Schrift/Vorlage/Liste/Ausrichtung | 1 |
| M-07 | LP Neue Seite Kapitel, 15 Vorlagen | 0 |
| M-08 | Auswahlrechteck LP/Frei | 2 |
| M-09 | Kontextreiter-Mängel (Abnahme) | 4 |
| M-10 | Panel-Hinweise Rechtsklick | 0 |
| O-01 | Band-Gestaltung | 7 |
| O-02 | Reiter neu ordnen + Kontextreiter | 8 |
| O-03 | Schnellzugriffsleiste | 7 |
| O-04 | Formatvorlagen-Katalog und -Bereich | 4 |
| O-05 | Lineal Einzüge/Tabs | 12 |
| O-06 | Werkzeugleiste links | 5 |
| O-07 | Andockbare Bereiche | 16 |
| O-08 | Auswahlbereich/Ebenen-Bereich | 3 |
| O-09 | Navigationsbereich | 2 |
| O-10 | Statusleiste | 1 |
| O-11 | Band-Überlauf | 4 |
| K-01 | Story-Modell | 13 |
| K-02 | Verkettete Textrahmen | 35 |
| K-03 | Textfluss über Seiten | 26 |
| K-04 | Umbruchregeln | 14 |
| K-05 | Formatvorlagen-Kaskade | 22 |
| K-06 | Rückgängig als Befehle | 11 |
| K-07 | Textumfluss | 11 |
| K-08 | Ebenen | 6 |
| K-09 | Musterseiten | 19 |
| K-10 | Hilfslinien, Raster | 15 |
| K-11 | Spiegeln, Gruppenraum | 18 |
| K-12 | AutoFit | 4 |
| K-13 | Abschnitte | 7 |
| X-01 | Word-Export/-Import | 34 |
| X-02 | PowerPoint-Export | 24 |
| X-03 | IDML (Entscheid) | 23 |
| X-04 | HTML-Dossier/LP-Import | 0 |
| X-05 | Vorlagen/Vorlagenpakete | 0 |
| X-06 | Erhalt/Migration | 0 |
| Q-01 | Gesamtabnahme | 75 |
| NF-01 | Nummerierung als Definition + Instanz (Listenvorlage mit Ebenen) | 4 |
| NF-02 | Verankerte Objekte (Anker an Textstelle, Ankerarten) | 4 |
| NF-03 | Weitere Formatarten: Objekt-, Tabellen-, Zellenformate | 2 |
| NF-04 | Druckbogen (Spread) im Modell | 1 |

### drin / nicht drin / bleibt (je Nummer genau eine Klasse, Summe 529)
| Klasse | Anzahl |
|---|---|
| drin (ohne Entscheid) | 265 |
| drin (Entscheid nötig) | 38 |
| bleibt (normal vorhanden oder vom Export schon geschrieben, ohne LP-Lücke) | 93 |
| bleibt für normale Seiten, Lernpfad-Lücke drin | 3 |
| nicht drin | 130 |
| **Summe** | **529** |

Zahlen im Vergleich zur Gesamttabelle: Dort 256 «nicht anwendbar» (normal). Ich habe **127** davon als FALSCH markiert (Folge fürs Werkzeug), **129** bleiben «nicht drin». Dazu eine «nicht drin»-Zeile, die in der Gesamttabelle «fehlt» heisst (F390 Liquid Layout).
Vorhanden laut Gesamttabelle normal 84, davon 20 auch im Lernpfad; Lernpfad «ungeprüft» bei 159 Nummern.

FALSCH markiert (n.a. in der Gesamttabelle, Folge fürs Werkzeug): F001, F002, F005, F006, F007, F018, F019, F020, F025, F028, F029, F032, F033, F035, F036, F037, F038, F039, F040, F053, F066, F081, F083, F084, F086, F087, F088, F089, F090, F091, F093, F094, F116, F119, F124, F128, F129, F130, F131, F137, F151, F152, F156, F157, F160, F163, F164, F165, F168, F174, F175, F176, F177, F178, F179, F180, F181, F182, F195, F196, F198, F199, F200, F201, F203, F204, F220, F221, F310, F319, F320, F322, F324, F325, F326, F329, F330, F331, F332, F333, F334, F335, F336, F337, F338, F339, F340, F341, F342, F343, F344, F345, F346, F347, F357, F391, F392, F393, F394, F395, F487, F488, F491, F492, F493, F496, F497, F498, F499, F504, F506, F507, F508, F509, F510, F511, F512, F513, F514, F515, F516, F517, F518, F519, F520, F522, F528.

## 3. Stichprobe: 30 «nicht anwendbar»-Zeilen gegen den Wortlaut in recherche.md
Ich habe die genannte Zeile in recherche.md gelesen [gelesen: recherche.md, Zeilen laut funktionsliste.md]. Urteil bezieht sich auf die Bezeichnung «nicht anwendbar».

| Nr | F | recherche.md | Urteil | Begründung |
|---|---|---|---|---|
| 1 | F001 | Z. 67 | falsch | Folge: Import muss Transitional und Strict lesen, Export schreibt eine Variante. X-01, X-02. |
| 2 | F009 | Z. 83 | stimmt | Bericht sagt: Scribus nur per grep, keine Aussage zum Werkzeug. |
| 3 | F016 | Z. 126 | stimmt | Paketaufbau (OPC) schreibt die Export-Bibliothek; keine eigene Folge [vermutet]. |
| 4 | F020 | Z. 126 | falsch | «explizite Beziehungen» für Kopf/Fuss: bei Abschnitten (K-13) muss der Export je Abschnitt Beziehungen schreiben. X-01, K-13. |
| 5 | F023 | Z. 127 | stimmt | VBA-Typen (WdStoryType), nur API-Namen; Modellfolge steht in F254. |
| 6 | F033 | Z. 130 | falsch | basedOn, next, link, uiPriority, qFormat sind Attribute, die Export und Katalog (Schnellformat) tragen müssen. K-05, O-04, X-01. |
| 7 | F065 | Z. 155 | stimmt | VBA-Eigenschaft Overflowing; Übersatz-Folge steht in F256. |
| 8 | F066 | Z. 155 | falsch | BreakForwardLink: Regel «Text bleibt in der ersten Kette» ist eine Entketten-Regel für K-02. |
| 9 | F081 | Z. 162 | falsch | StartCustomRecord/EndCustomRecord: mehrere Aktionen als ein Undo-Schritt = Transaktion K-06. |
| 10 | F084 | Z. 167 | falsch | Choice wps / Fallback VML: Entscheid in X-01, ob der Fallback mitgeschrieben wird. |
| 11 | F090 | Z. 175 | falsch | seq 0 der ersten Form ist als [vermutet] markiert; Lese- und Schreibregel in X-01 prüfen (Prüffall: Microsoft-Beispiel). |
| 12 | F093 | Z. 178 | falsch | dolanmiu/docx schreibt linkedTxbx: Vorbild bzw. Bibliothekswahl für X-01. |
| 13 | F118 | Z. 194 | stimmt | Bericht: [vermutet], Aussage über die API-Form, keine Folge. |
| 14 | F119 | Z. 194 | falsch | «Seitenzahlen sind abgeleitete Grössen»: Folge für K-03/O-10, Seitenzahl nicht speichern. Quelle ist [vermutet]. |
| 15 | F147 | Z. 211 | stimmt | Add-in-API (nur Excel); Werkzeug ist kein Add-in. |
| 16 | F151 | Z. 217 | falsch | [MS-OI29500]: keine Textfelder in Fussnoten, Kommentaren, Textfeldern. Export muss das beim Verketten (K-02) einhalten. X-01. |
| 17 | F168 | Z. 237 | falsch | Keine Verknüpfung in PowerPoint: Der PPTX-Export muss eine Kette auflösen (Entscheid X-02). |
| 18 | F175 | Z. 245 | falsch | «Folge für den Export»: PptxGenJS schreibt normAutofit ohne fontScale, fontScale selbst berechnen. X-02, K-12. |
| 19 | F177 | Z. 248 | falsch | Gruppenabbildung: Import besteht (46-import-pptx.js:171-186), muss bei K-11 auf den neuen Gruppenraum umgestellt werden. K-11, X-02. |
| 20 | F183 | Z. 255 | stimmt | Fehler im Spezifikationstext (1/64000), vom Bericht als [nicht geprüft] geführt; Export nutzt 60000. |
| 21 | F203 | Z. 271 | falsch | «Speicherort in PresentationML nicht gefunden»: Folge für X-02, Kette beim Export nicht darstellbar. |
| 22 | F221 | Z. 290 | falsch | eigene Reiter für Folien-, Handzettel- und Notizenmaster: Vorbild für O-02 (Reiter Folienmaster) und K-09. |
| 23 | F226 | Z. 293 | stimmt | Add-in-Kontextreiter nur in Excel; Bericht: «für den Editor nebensächlich». |
| 24 | F306 | Z. 358 | stimmt | Bericht [nicht geprüft], offene Quellenfrage ohne Folge. |
| 25 | F319 | Z. 364 | falsch | doScript/undoMode: Skript als eine Transaktion = K-06 (Transaktion als ein Schritt). |
| 26 | F327 | Z. 375 | stimmt | Scribus-Code (link()); Folge steht in F433. |
| 27 | F348 | Z. 389 | stimmt | UXP-Skripte in InDesign; Werkzeug hat keine Skriptschnittstelle dieser Art. |
| 28 | F357 | Z. 390 | falsch | recompose(): ausdrückliche Neuberechnung ist eine Regel für K-03 (Neusatz als eigene Funktion). |
| 29 | F397 | Z. 432 | stimmt | Bericht: nicht belegt, kein Disassemblieren. |
| 30 | F517 | Z. 546 | falsch | PptxGenJS schreibt keine Gruppen: Voraussetzung für X-02 (JSZip-Nachbearbeitung). |

Ergebnis: 18 von 30 falsch, 12 stimmt. Die Auswahl ist nicht zufällig (ich habe Grenzfälle gesucht), die Quote darf nicht hochgerechnet werden. Mein Gesamtwert (127 von 256 falsch, rund 50 %) liegt aber in derselben Grössenordnung. Fazit: Die Aussage in GRUNDLAGEN.md, rund 256 Nummern seien «nicht anwendbar», stimmt für etwa die Hälfte; die andere Hälfte steuert Export, Import, Modell oder Entscheide.

## 4. Vorgeschlagene N-IDs
Nur dort, wo kein Katalogschritt passt. Alle als Vorschlag, Davids OK nötig.

| ID | Titel | F-Nummern | Begründung |
|---|---|---|---|
| NF-01 | Nummerierung als Definition + Instanz (Listenvorlage mit Ebenen) | F032, F035, F036, F037 | K-05 deckt Absatz- und Zeichenvorlagen. Word trennt Nummerierungsdefinition (abstractNum, Ebenen) von der Instanz; Absätze verweisen nur auf die Instanz. Das Werkzeug hat Aufzählungen, aber keine Definition mit Ebenen [vermutet; im Code kein Treffer für abstractNum]. |
| NF-02 | Verankerte Objekte (Anker an Textstelle, Ankerarten Inline / Über Zeile / Eigene) | F039, F252, F275, F469 | Bilder im Text bestehen (60-bilder.js), beliebige Objekte nicht. K-07 (Umfluss) und K-11 (Gruppen) sind es nicht. |
| NF-03 | Weitere Formatarten: Objekt-, Tabellen-, Zellenformate | F032, F274 | K-05 beschränkt sich auf Absatz und Zeichen. Objektformate mit drei Zuständen (an, aus, ignoriert) und Tabellenformate fehlen. |
| NF-04 | Druckbogen (Spread) im Modell | F234 | Entscheid: Doppelseiten ja oder nein. Das Modell kennt nur Seiten; K-09 und K-13 fassen es nicht. Darf als «nein» entschieden werden, dann F234 auf «nicht drin». |

Geprüft und bewusst **keine** N-ID: Voreinstellungen (Einheiten, Undo-Anzahl, UI-Grösse) gehen an O-05, K-06 und O-01. Setzer-Wahl (F288 bis F290, F394) geht als Entscheid an K-03. Liquid Layout (F390) bleibt «nicht drin».

## 5. Prüfung per grep
Befehl: grep -c '^| F[0-9][0-9][0-9] | ' teil-f-zuordnung.md ergibt 529. Zusätzlich per Skript für jedes F001 bis F529 gezählt, wie oft die Nummer am Zeilenanfang der Tabelle in Abschnitt 1 steht: genau einmal, keine fehlt, keine doppelt (Liste der Abweichungen leer). [gemessen]

## 6. Auffälligkeiten und offen
- Offen: Ob ich bei «nicht drin» zu streng war, hängt an Davids Umfang. Besonders F012 bis F015 (Fluent, Spectrum: Eigenbau empfohlen), F390 (Liquid Layout), F348/F349 (UXP) sind Vorschläge.
- Das Lernpfad-Feld ist bei 159 Nummern «ungeprüft»; ich habe nur nach Schritt-Art entschieden (Tabelle der LP-Regeln steht im Grund-Zusatz). Keine eigene Messung. [vermutet]
- Wiederholungen: F115/F116, F487 bis F528 sind Doppelungen. F008 und F192 sind derselbe Auswahlbereich; F142 bis F144 und F445 dasselbe Lineal; F121 und F224 derselbe Bildreiter.
- F308 (positive Winkel gegen den Uhrzeigersinn): Das Werkzeug dreht im Uhrzeigersinn, wie Word und PowerPoint. Kein Mangel, nur ein Entscheid in K-11.
- F289 hat «ungeprüft» auch in der Spalte normal (Browser-Zeilenumbruch nicht nachgewiesen): Prüffall zuerst in K-03.
- M-04 ist an F026 gehängt (LP-Lauf, Textmarker geht verloren), M-05 an F277 und F437, M-06 an F042, M-08 an F067 und F451, M-09 an F120, F121, F224, F408. Nicht nachgeprüft: ob diese Verknüpfungen die Absicht der Mängel treffen.
- Beleg «vorhanden» (84 normal) beruht nur auf Lesen der Subagenten. Q-01 sammelt 75 Nummern zur Nachprüfung.
