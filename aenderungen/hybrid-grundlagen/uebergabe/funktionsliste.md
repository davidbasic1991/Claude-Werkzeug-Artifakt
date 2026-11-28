# Funktionsliste zu recherche.md

Quelle: /private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/83f6eb55-ae10-4df1-bc97-c55b3b90f8d5/scratchpad/recherche.md (Zeilen 1 bis 556, vollständig gelesen). Stand: 28.11.2026.

## Legende

- **Bereich:** Word, PowerPoint, InDesign = Verhalten der jeweiligen Anwendung. Oberfläche = Bedienelemente und Anzeige. Technik = Programmierschnittstelle, Algorithmen, Code-Ansätze, Datenmodell des Editors. Format = Dateiaufbau (XML, Pakete, Attribute).
- **Zeichen laut Bericht:** das Zeichen aus dem Bericht. Nennt der Bericht ein anderes Ergebnis (z. B. [nicht gefunden], [nicht selbst gelesen]), steht es in Klammern hinter «ohne».
- **unklar** im Punkt: Der Bericht sagt, der Punkt sei nicht geprüft, nicht gefunden oder nur über eine Suchzusammenfassung belegt.
- **Wiederholung** im Punkt: Der Punkt steht schon an anderer Stelle. Er wird trotzdem als eigene Zeile gezählt. Das betrifft Abschnitt 6 (Korrekturen) und Abschnitt 8.
- Zeilenangaben «Z.» beziehen sich auf recherche.md.

## Abschnitt 1 (nur die Punkte, die eine Funktion beschreiben)

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F001 | Format | Echte Word- und PowerPoint-Dateien sind meist Transitional mit anderen Namespaces, ECMA Teil 1 beschreibt Strict | 67 | [gelesen] |
| F002 | Format | Word-Formen-Namespace schemas.microsoft.com/office/word/2010/wordprocessingShape | 67 | [gelesen] |
| F003 | Word | Formatvorlagen-Bereich (unklar, nur über Suchzusammenfassung) | 74 | ohne (Bericht: nur Suchzusammenfassung) |
| F004 | Oberfläche | Classic und Single Line Ribbon im Desktop-Word (unklar) | 74 | ohne (Bericht: nur Suchzusammenfassung) |
| F005 | Format | ECMA ST_PlaceholderType (unklar, nicht im Detail gelesen) | 78 | ohne (Bericht: nicht im Detail gelesen) |
| F006 | Format | ECMA Theme (unklar, nicht im Detail gelesen) | 78 | ohne (Bericht: nicht im Detail gelesen) |
| F007 | Format | ECMA Notizen / Notes (unklar, nicht im Detail gelesen) | 78 | ohne (Bericht: nicht im Detail gelesen) |
| F008 | Oberfläche | Auswahlbereich im Detail (PowerPoint, unklar) | 77 | [nicht geprüft] |
| F009 | Technik | Zeilenumbruch-Logik in Scribus pageitem_textframe.cpp (unklar, nur per grep) | 83 | ohne (Bericht: nur per grep) |
| F010 | Technik | Scribus PageItem::restore() (unklar, nur per grep) | 83 | ohne (Bericht: nur per grep) |
| F011 | Technik | superdoc Dokumentkern, Undo, Eingabe und Toolbar (unklar) | 84 | [nicht geprüft] |
| F012 | Oberfläche | Fluent UI Drawer (unklar) | 88 | [nicht geprüft] |
| F013 | Oberfläche | Fluent UI Tabs (unklar) | 88 | [nicht geprüft] |
| F014 | Oberfläche | Fluent UI Slider (unklar) | 88 | [nicht geprüft] |
| F015 | Oberfläche | Spectrum Web Components gen2 (unklar) | 88 | [nicht geprüft] |

## Abschnitt 2A: Word, Dokumentmodell

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F016 | Format | Datei ist OPC-Paket: ZIP aus Teilen (Parts) und Beziehungen (Relationships) | 126 | [gelesen] |
| F017 | Format | Teil word/document.xml als Hauptteil | 126 | [gelesen] |
| F018 | Format | Teile styles.xml, numbering.xml, settings.xml | 126 | [gelesen] |
| F019 | Format | Teile für Kopf- und Fusszeilen, Fuss- und Endnoten, Kommentare | 126 | [gelesen] |
| F020 | Format | Kopf- und Fusszeilen als Ziele expliziter Beziehungen vom Hauptteil | 126 | [gelesen] |
| F021 | Word | Trennung von Eigenschaften (Stile, Nummerierung) und Stories | 127 | [gelesen] |
| F022 | Word | Story als Behälter für Absätze | 127 | [gelesen] |
| F023 | Technik | Story-Typen (MainText 1, TextFrame 5, PrimaryHeader 7 u. a., VBA WdStoryType) | 127 | [gelesen] |
| F024 | Technik | Auflistung StoryRanges aller Stories | 127 | [gelesen] |
| F025 | Format | Hierarchie body, Absatz (pPr), Lauf (rPr), Text (t) | 128 | [gelesen] |
| F026 | Word | Lauf ist Textstück mit einheitlicher Zeichenformatierung | 128 | [gelesen] |
| F027 | Format | Tabelle tbl, Zeile tr, Zelle tc, Zellen enthalten Absätze | 128 | [gelesen] |
| F028 | Format | Abschnittseigenschaften des letzten Abschnitts als sectPr am Body-Ende | 129 | [gelesen] |
| F029 | Format | Abschnittseigenschaften der übrigen Abschnitte im pPr des letzten Absatzes | 129 | [gelesen] |
| F030 | Word | Abschnittstypen nextPage, oddPage, evenPage, continuous, nextColumn | 129 | [gelesen] |
| F031 | Word | Kopf- und Fusszeilen erben vom vorigen Abschnitt, wenn sie fehlen | 129 | [gelesen] |
| F032 | Format | Sechs Stilarten: Absatz, Zeichen, verknüpft, Tabelle, Nummerierung, Standards (docDefaults) | 130 | [gelesen] |
| F033 | Format | Stil-Eigenschaften basedOn, next, link, uiPriority, qFormat, hidden | 130 | [gelesen] |
| F034 | Word | basedOn wirkt nur auf die gleiche Stilart, sonst wird es ignoriert | 130 | [gelesen] |
| F035 | Format | Nummerierung abstractNum mit Ebenen lvl (Aussehen) | 131 | [gelesen] |
| F036 | Format | Nummerierungsinstanz num mit abstractNumId und lvlOverride | 131 | [gelesen] |
| F037 | Format | Inhalt verweist nur auf num | 131 | [gelesen] |
| F038 | Format | Zeichnung inline, wie ein Zeichen in der Zeile | 132 | [gelesen] |
| F039 | Format | Zeichnung anchor, frei positioniert und an einer Textstelle verankert | 132 | [gelesen] |
| F040 | Format | Zeichnungsinhalt: Bild, Form wps, Gruppe wpg, Zeichenfläche wpc | 132 | [gelesen] |
| F041 | Word | Textfeld als Form mit eigener Story txbxContent (Absätze und Tabellen) | 132 | [gelesen] |

## Abschnitt 2B: Word, Verhalten

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F042 | Word | Stil-Reihenfolge: Standards, Tabelle, Nummerierung, Absatz, Zeichen, direkt | 136 | [gelesen] |
| F043 | Word | Innerhalb einer Stilart überschreibt die basedOn-Kette von der Wurzel nach unten | 136 | [gelesen] |
| F044 | Word | Direkte Formatierung gewinnt bei Umschalt-Eigenschaften (Fett, Kursiv, Kapitälchen, Grossbuchstaben, Durchgestrichen, Verborgen u. a.) | 137 | [gelesen] |
| F045 | Word | Umschalt-Eigenschaften sonst per XOR über Tabelle, Absatz und Zeichen verknüpft | 137 | [gelesen] |
| F046 | Word | XOR-Regel: ist der Standardwert wahr, ergibt die Verknüpfung wahr | 137 | [gelesen] |
| F047 | Word | Fett im Absatzstil plus Fett im Zeichenstil ergibt nicht fett | 137 | [gelesen] |
| F048 | Word | widowControl standardmässig an: keine einzelne Zeile allein auf einer Seite | 139, 144 | [gelesen] |
| F049 | Word | keepNext: Absatz bleibt auf der Seite des nächsten | 140 | [gelesen] |
| F050 | Word | keepNext-Ketten: passt die Kette nicht, beginnt sie auf einer neuen Seite | 140 | [gelesen] |
| F051 | Word | keepLines: alle Zeilen eines Absatzes auf einer Seite | 141 | [gelesen] |
| F052 | Word | pageBreakBefore übersteuert keepNext | 142 | [gelesen] |
| F053 | Format | Layout wird nicht gespeichert, lastRenderedPageBreak ist nur ein Hinweis | 145 | [gelesen] |
| F054 | Word | Beim Öffnen wird neu umbrochen | 145 | [vermutet] |
| F055 | Word | wrapNone: kein Umfluss, Objekt vor oder hinter dem Text (behindDoc) | 147 | [gelesen] |
| F056 | Word | wrapSquare: Umfluss um ein gedachtes Rechteck | 148 | [gelesen] |
| F057 | Word | Abstände distT, distB, distL, distR beim Umfluss | 148 | [gelesen] |
| F058 | Word | wrapText legt die Seite fest: bothSides, left, right, largest | 148 | [gelesen] |
| F059 | Word | wrapTight: Umfluss entlang des wrapPolygon | 149 | [gelesen] |
| F060 | Word | wrapThrough: Umfluss auch durch Aussparungen des Polygons | 150 | [gelesen] |
| F061 | Word | wrapTopAndBottom: Text nur oberhalb und unterhalb | 151 | [gelesen] |
| F062 | Word | Verknüpfte Textfelder: Text fliesst von einem ins nächste | 154 | [gelesen] |
| F063 | Oberfläche | Verknüpfung erstellen über Formformat, Text, Verknüpfung erstellen | 154 | [gelesen] |
| F064 | Word | Verknüpfung gilt für Word 365 (Windows, Mac, Web) und 2016 bis 2024 | 154 | [gelesen] |
| F065 | Technik | VBA TextFrame.Overflowing: Text passt nicht ganz in den Rahmen | 155 | [gelesen] |
| F066 | Technik | VBA BreakForwardLink: Kette wird geteilt, der ganze Text bleibt in der ersten Kette | 155 | [gelesen] |
| F067 | Oberfläche | Gruppieren: mehrere Objekte per Strg-Klick wählen, dann Formformat oder Bildformat, Gruppieren | 156 | [gelesen] |
| F068 | Word | Objekt mit «Mit Text in Zeile» lässt sich nicht gruppieren | 156 | [gelesen] |
| F069 | Oberfläche | Drehgriff zum Drehen eines Objekts | 157 | [gelesen] |
| F070 | Oberfläche | Umschalt beim Drehen rastet in 15°-Schritten | 157 | [gelesen] |
| F071 | Oberfläche | Ausrichten: Links, Mitte, Rechts, Oben, Mitte, Unten | 158 | [gelesen] |
| F072 | Oberfläche | Gleichmässig verteilen erst ab drei Objekten | 158 | [gelesen] |
| F073 | Oberfläche | Dialog «Raster und Führungslinien» | 159 | [gelesen] |
| F074 | Oberfläche | Objekte am Raster ausrichten | 159 | [gelesen] |
| F075 | Oberfläche | An anderen Objekten ausrichten (Einrasten) | 159 | [gelesen] |
| F076 | Oberfläche | Alt beim Ziehen hebt das Einrasten auf | 159 | [gelesen] |
| F077 | Word | Raster- und Einrastbefehle wirken nur in der Drucklayout-Ansicht | 159 | [gelesen] |
| F078 | Word | Ausrichtungshilfslinien (Smart Guides) in Word (unklar) | 159 | ohne (Bericht: [nicht gefunden]) |
| F079 | Word | Standard-Rückgängig: letzte 100 Aktionen, auch nach dem Speichern | 161 | [gelesen] |
| F080 | Word | Word im Web kann nur einfach rückgängig machen | 161 | [gelesen] |
| F081 | Technik | VBA UndoRecord.StartCustomRecord und EndCustomRecord fassen Aktionen zu einem Undo-Schritt zusammen | 162 | [gelesen] |

## Abschnitt 2C: Word, Dateiformat

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F082 | Format | Grundgerüst: document, body, p (pPr, optional sectPr), r (rPr, t), am Ende sectPr | 166 | [gelesen] |
| F083 | Format | Zeichnung: r/drawing, anchor oder inline, a:graphic, graphicData, wps oder wpg oder pic | 167 | [gelesen] |
| F084 | Format | mc:AlternateContent: Choice mit wps (DrawingML), Fallback mit VML (w:pict) | 167 | [gelesen] |
| F085 | Format | VML ist das ältere Vektorformat von Microsoft | 167 | [gelesen] |
| F086 | Format | Verkettete Textfelder DrawingML: erste Form trägt wps:txbx mit id und dem einzigen txbxContent | 169 | [gelesen] |
| F087 | Format | Folgeformen tragen nur wps:linkedTxbx mit id (Kettenkennung) und seq (Position) | 170 | [gelesen] |
| F088 | Format | txbx nur in der ersten Form, id dokumentweit eindeutig | 171 | [gelesen] |
| F089 | Format | Microsoft-Beispiel: Text Box 3 (txbx id 1), Text Box 4 (linkedTxbx id 1, seq 1) | 175 | [gelesen] |
| F090 | Format | Erste Form der Kette hat implizit seq 0 | 175 | [vermutet] |
| F091 | Format | VML-Verkettung über style mso-next-textbox:#Id, einfach verkettete Liste | 176 | [gelesen] |
| F092 | Format | Verteilung des VML-Texts auf die Kette (unklar) | 176 | ohne (Bericht: [nicht gefunden]) |
| F093 | Technik | dolanmiu/docx: Text nur in erster Form, Folgeformen linkedTxbx mit id und seq | 178 | [gelesen] |
| F094 | Technik | Open-XML-SDK: LinkedTextBox mit Pflichtattributen Id und Sequence | 179 | [gelesen] |

## Abschnitt 2D: Word, Programmierschnittstelle

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F095 | Technik | Office-JS Document: body, sections, paragraphs | 184 | [gelesen] |
| F096 | Technik | Office-JS Document: getStyles und addStyle | 184 | [gelesen] |
| F097 | Technik | Office-JS Document: getSelection | 184 | [gelesen] |
| F098 | Technik | Office-JS Document: undo, redo, undoClear (ab WordApiDesktop 1.4) | 184 | [gelesen] |
| F099 | Technik | Office-JS Body und Section: getHeader, getFooter, pageSetup | 185 | [gelesen] |
| F100 | Technik | Office-JS Paragraph: Einzüge, Abstände, style | 186 | [gelesen] |
| F101 | Technik | Office-JS Paragraph: insertTextBox | 186 | [gelesen] |
| F102 | Technik | Office-JS Range: pages, storyType | 187 | [gelesen] |
| F103 | Technik | Office-JS Style: baseStyle, nextParagraphStyle, linkStyle | 188 | [gelesen] |
| F104 | Technik | Office-JS Shape (ab WordApiDesktop 1.2): left, top, width, height, rotation | 189 | [gelesen] |
| F105 | Technik | Office-JS Shape: textFrame, textWrap, parentGroup | 189 | [gelesen] |
| F106 | Technik | Office-JS ShapeGroup: shapes, ungroup | 190 | [gelesen] |
| F107 | Technik | Word.TextFrame ohne Verknüpfung (next, previous) | 192 | [gelesen] |
| F108 | Technik | Word.TextFrame ohne Übersatz-Merkmal | 192 | [gelesen] |
| F109 | Technik | WordApiDesktop nur auf Desktop (Windows, Mac, iPad) | 192 | [gelesen] |
| F110 | Technik | VBA Shape: Anchor, WrapFormat, GroupItems, ZOrder | 193 | [gelesen] |
| F111 | Technik | VBA TextFrame.Next und TextFrame.Previous | 193 | [gelesen] |
| F112 | Technik | VBA TextFrame.HasText | 193 | [gelesen] |
| F113 | Technik | VBA TextFrame.ContainingRange (ganze durchfliessende Story) | 193 | [gelesen] |
| F114 | Technik | VBA TextFrame.ValidLinkTarget | 193 | [gelesen] |
| F115 | Technik | VBA TextFrame.Overflowing (Wiederholung von F065) | 193 | [gelesen] |
| F116 | Technik | VBA TextFrame.BreakForwardLink (Wiederholung von F066) | 193 | [gelesen] |
| F117 | Technik | Seitenzahl über Range.Information(wdActiveEndPageNumber) als vom Layout berechneter Wert | 193 | [gelesen] |
| F118 | Technik | API ist inhaltsorientiert (Body, Absatz, Bereich), Formen als eigene Zeichnungsschicht mit eigener Story je Textfeld | 194 | [vermutet] |
| F119 | Technik | Seitenzahlen als abgeleitete Grössen | 194 | [vermutet] |

## Abschnitt 2E: Word, Oberfläche

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F120 | Oberfläche | Kontextreiter Formformat für Formen und Textfelder | 199 | [gelesen] |
| F121 | Oberfläche | Kontextreiter Bildformat für Bilder | 200 | [gelesen] |
| F122 | Oberfläche | Kontextreiter Tabellenentwurf und Tabellenlayout nur bei einer Tabelle | 201 | [gelesen] |
| F123 | Oberfläche | Bei schmalem Fenster wird die Gruppe «Anordnen» zu einer aufklappbaren Schaltfläche | 202 | [gelesen] |
| F124 | Oberfläche | Befehlskennungen: Hierarchie Tab-Set, Reiter, Gruppe, Steuerelement | 203 | [gemessen] |
| F125 | Oberfläche | Listenspalten: Control Name, Control Type, Tab Set, Tab, Group, Parent Control, Secondary Parent Control, Policy ID | 203 | [gemessen] |
| F126 | Oberfläche | Word hat 20 normale Reiter | 204 | [gemessen] (Kopf Z. 203) |
| F127 | Oberfläche | Word hat 23 Kontextreiter in 17 Tab-Sets | 204 | [gemessen] (Kopf Z. 203) |
| F128 | Oberfläche | Tab-Set TabSetDrawingTools mit Reiter TabDrawingToolsFormat | 204 | [gemessen] (Kopf Z. 203) |
| F129 | Oberfläche | Tab-Sets TabSetPictureTools und TabSetTableTools, Tabellen mit Reitern Design und Layout | 204 | [gemessen] (Kopf Z. 203) |
| F130 | Oberfläche | Formformat: 7 Gruppen mit 153 Steuerelement-Zeilen | 205 | ohne (kein Marker in Z. 205) |
| F131 | Oberfläche | Steuerelementtypen: button, toggleButton, gallery, menu, splitButton, checkBox, dialogBoxLauncher | 205 | ohne (kein Marker in Z. 205) |
| F132 | Oberfläche | Ein Befehl kommt mehrfach vor (Menü und Gruppe) | 206 | [gemessen] |
| F133 | Technik | Befehl und Platzierung sind getrennt | 206 | [gemessen] |
| F134 | Oberfläche | Schnellzugriffsleiste hängt nicht vom aktiven Reiter ab | 207 | [gelesen] |
| F135 | Oberfläche | Schnellzugriffsleiste steht über oder unter dem Menüband | 207 | [gelesen] |
| F136 | Oberfläche | Schnellzugriffsleiste nimmt nur Befehle auf und ist nicht mehrzeilig | 207 | [gelesen] |
| F137 | Oberfläche | Schnellzugriffsleiste als eigene Zuordnung «None (Quick Access Toolbar)» mit 14 Einträgen in Word | 207 | [gemessen] |
| F138 | Oberfläche | Vereinfachtes einzeiliges Menüband als Standard in Word im Web, umschaltbar auf klassisch | 208 | [gelesen] |
| F139 | Oberfläche | Befehle wandern bei Platzmangel in «Weitere Optionen» | 208 | [gelesen] |
| F140 | Oberfläche | Einzeiliges Menüband in Desktop-Word (unklar) | 208 | [nicht geprüft] |
| F141 | Oberfläche | Lineal ein- und ausblenden über Ansicht, Lineal | 209 | [gelesen] |
| F142 | Oberfläche | Tabulatorwähler links, Klick setzt einen Tab | 209 | [gelesen] |
| F143 | Oberfläche | Tab entfernen durch Ziehen nach unten | 209 | [gelesen] |
| F144 | Oberfläche | Einzugsmarken als Dreieck und Quadrat | 209 | [gelesen] |
| F145 | Oberfläche | Navigationsbereich mit Überschriften, Seitenminiaturen und Suche | 210 | [gelesen] |
| F146 | Oberfläche | Überschriften im Navigationsbereich per Ziehen verschieben | 210 | [gelesen] |
| F147 | Oberfläche | Kontextreiter von Add-ins gibt es nur in Excel (RibbonApi 1.2, SharedRuntime 1.1), nicht in Word | 211 | [gelesen] |
| F148 | Technik | Add-in-Kontextreiter-Definition als JSON an Office.ribbon.requestCreateControls | 211 | [gelesen] |
| F149 | Technik | Sichtbarkeit der Add-in-Kontextreiter über Office.ribbon.requestUpdate | 211 | [gelesen] |
| F150 | Format | RibbonX tabSet idMso=TabSetPictureTools erweitert nur bestehende Kontextreiter-Sets | 211 | [gelesen] |

## Abschnitt 2F: Word, interner Programmcode und Spezifikationen

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F151 | Format | [MS-OI29500]: Abweichungen von Word vom Standard, z. B. keine Textfelder in Fussnoten, Kommentaren oder anderen Textfeldern | 217 | [gelesen] |
| F152 | Format | [MS-ODRAWXML]: Erweiterungen wps, wpg und wpc | 218 | ohne |
| F153 | Technik | Layout-Engine, Umbruch-Algorithmus und Speicherdatenstrukturen von Word (unklar, nicht öffentlich beschrieben) | 219 | ohne (Bericht: [nicht gefunden]) |
| F154 | Technik | Desktop und Web haben getrennte Layout-Umsetzungen | 220 | [vermutet] |
| F155 | Technik | Word nutzt intern eine Story-Teilung | 221 | [vermutet] |

## Abschnitt 3A: PowerPoint, Dokumentmodell

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F156 | Format | Presentation-Teil verweist auf Folienmaster, Folienlayouts, Folien und Designs (theme) | 229 | [gelesen] |
| F157 | Format | Optional Notizen, Notizenmaster und Handzettelmaster | 229 | [gelesen] |
| F158 | PowerPoint | Folienlayout legt Standardaussehen und Lage der Objekte für neue Folien fest | 230 | [gelesen] |
| F159 | Format | Layout ist per Beziehung vom Master verknüpft, Folien referenzieren es implizit | 230 | [gelesen] |
| F160 | Format | Platzhalter p:nvPr/p:ph mit type, idx, orient, sz, hasCustomPrompt | 231 | [gelesen] |
| F161 | PowerPoint | idx ordnet Platzhalter beim Layoutwechsel zu | 231 | [gelesen] |
| F162 | PowerPoint | Erbregel Folie, Layout, Master (im Referenztext nicht ausdrücklich gefunden) | 231 | [vermutet] |
| F163 | Format | Textstil-Listen titleStyle, bodyStyle, otherStyle mit je neun Ebenen (CT_TextListStyle) | 232 | [gelesen] |
| F164 | Format | clrMap im Master, je Folie überschreibbar mit clrMapOvr | 232 | [gelesen] |
| F165 | Format | Formen-Baum p:cSld > p:spTree mit sp, grpSp, pic, graphicFrame, cxnSp | 233 | [gelesen] |
| F166 | PowerPoint | Reihenfolge im Baum ist die Z-Reihenfolge | 233 | [gelesen]/[vermutet] |
| F167 | PowerPoint | Keine Seiten und kein Textfluss, die Folie ist eine feste Fläche | 237 | [gelesen] |
| F168 | PowerPoint | Verknüpfte Textfelder in PowerPoint (unklar, offiziell nicht gefunden) | 237 | [gelesen] |
| F169 | PowerPoint | Keine Verknüpfungsfunktion in den gelesenen JS-Klassen TextFrame, Shape, ShapeCollection | 237 | [gelesen] |
| F170 | PowerPoint | Verknüpfte Textfelder laut einer Community-Antwort nicht vorhanden (unklar, nur Suchtreffer) | 237 | ohne (Bericht: nur Suchtreffer) |

## Abschnitt 3B: PowerPoint, Verhalten

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F171 | PowerPoint | normAutofit verkleinert Text über fontScale | 239 | [gelesen] |
| F172 | PowerPoint | normAutofit reduziert den Zeilenabstand über lnSpcReduction | 239 | [gelesen] |
| F173 | PowerPoint | spAutoFit passt die Form an den Text an | 240 | [gelesen] |
| F174 | Format | Fehlt das Autofit-Element, gibt es kein Autofit | 241 | [gelesen] |
| F175 | Technik | PptxGenJS schreibt normAutofit ohne fontScale, PowerPoint verkleinert erst bei Bearbeitung | 245 | [gelesen] |
| F176 | Technik | Gruppe hat off und ext (Lage und Grösse) sowie chOff und chExt (Rechteck der Kinder) | 247 | [gelesen] |
| F177 | Technik | Beim Zeichnen wird das Kinder-Rechteck auf off und ext abgebildet (verschoben und skaliert) | 248 | [gelesen] |
| F178 | Technik | Danach Spiegelung um die Mitte, dann Drehung um die Mitte | 248 | [gelesen] |
| F179 | Technik | Verschachtelte Gruppen: Skalierungen und Spiegelungen werden multipliziert, Drehungen addiert | 249 | [gelesen] |
| F180 | Technik | Ist off gleich chOff und ext gleich chExt, keine Skalierung; Gruppe verschieben über off | 250 | [gelesen] |
| F181 | Technik | Umrechnungsformel x' = off.x + (x - chOff.x) * ext.cx / chExt.cx (unklar, nicht nachgerechnet) | 254 | [vermutet] |
| F182 | Format | rot in 1/60000 Grad, 5 400 000 entspricht 90 Grad | 255 | [gelesen] |
| F183 | Format | Spezifikationstext nennt an einer Stelle 1/64000 (Fehler laut PowerPoint-Agent, vom Orchestrator nicht geprüft) | 255 | [gelesen] (Agent) / [nicht geprüft] (Orchestrator) |
| F184 | PowerPoint | Smart Guides: rote gestrichelte Linien beim Verschieben zum Ausrichten an anderen Objekten | 257 | [gelesen] |
| F185 | PowerPoint | Smart Guides zum Ausrichten an den Folienkanten | 257 | [gelesen] |
| F186 | PowerPoint | Smart Guides für gleichmässige Abstände | 257 | [gelesen] |
| F187 | PowerPoint | Raster aus 1-Zoll-Quadraten mit einstellbarem Punktabstand | 258 | [gelesen] |
| F188 | PowerPoint | Objekte am Raster ausrichten | 258 | [gelesen] |
| F189 | PowerPoint | Zwei Zeichnungsführungen | 258 | [gelesen] |
| F190 | PowerPoint | Alt beim Ziehen hebt das Einrasten auf | 259 | [gelesen] |
| F191 | PowerPoint | Ausrichten und Verteilen relativ zueinander oder zur Folie | 262 | [gelesen] |
| F192 | Oberfläche | Auswahlbereich über Start, Auswählen, Auswahlbereich | 262 | [gelesen] |
| F193 | PowerPoint | Rückgängig: Standard sind 100 Schritte | 263 | [gelesen] |
| F194 | PowerPoint | Anzahl der Rückgängig-Schritte einstellbar unter Optionen, Erweitert | 263 | [gelesen] |

## Abschnitt 3C: PowerPoint, Dateiformat

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F195 | Format | p:sld > p:cSld > p:spTree mit nvGrpSpPr (cNvPr id 1) und grpSpPr mit leerem xfrm | 267 | [gelesen] |
| F196 | Format | Formen p:sp mit p:nvSpPr/p:nvPr/p:ph für Platzhalter | 267 | [gelesen] |
| F197 | Format | Textkörper p:txBody mit bodyPr, lstStyle, a:p > a:r > a:t | 267 | [gelesen] |
| F198 | Format | Gruppe p:grpSp mit grpSpPr/xfrm: off, ext, chOff, chExt | 268 | [gelesen] |
| F199 | Format | Gruppen-Transform mit rot, flipH, flipV | 268 | [gelesen] |
| F200 | Format | sldLayout mit Attributen showMasterSp und type | 269 | [gelesen] |
| F201 | Format | sld mit clrMapOvr, transition und timing | 269 | [gelesen] |
| F202 | Technik | Open-XML-SDK: GroupShape, GroupShapeProperties, TransformGroup mit ChildOffset und ChildExtents | 270 | [gelesen] |
| F203 | Format | In PresentationML kein Speicherort für verkettete Textfelder (unklar) | 271 | ohne (Bericht: [nicht gefunden]) |
| F204 | Format | linkedTxbx gehört zu WordprocessingDrawing, nicht zu PresentationML | 271 | ohne |

## Abschnitt 3D: PowerPoint, Programmierschnittstelle

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F205 | Technik | Presentation: slides | 276 | [gelesen] |
| F206 | Technik | Presentation: slideMasters (ab 1.3) | 276 | [gelesen] |
| F207 | Technik | Presentation: getSelectedShapes (ab 1.5) | 276 | [gelesen] |
| F208 | Technik | Presentation: insertSlidesFromBase64 | 276 | [gelesen] |
| F209 | Technik | Slide: layout, slideMaster, shapes | 277 | [gelesen] |
| F210 | Technik | SlideMaster: layouts, shapes, theme | 278 | [gelesen] |
| F211 | Technik | Shape: left und top in Punkt, rotation | 279 | [gelesen] |
| F212 | Technik | Shape: setZOrder und zOrderPosition | 279 | [gelesen] |
| F213 | Technik | Shape: placeholderFormat, group, parentGroup, level | 279 | [gelesen] |
| F214 | Technik | ShapeCollection.addGroup und ShapeGroup.ungroup (PowerPointApi 1.8) | 280 | [gelesen] |
| F215 | Technik | TextFrame.autoSizeSetting (ab 1.4) | 281 | [gelesen] |
| F216 | Technik | PowerPointApi 1.8 verfügbar auf Windows ab 2504 und auf Mac ab 16.96 | 283 | [gelesen] |
| F217 | Technik | VBA ShapeRange.Group liefert eine Shape | 284 | [gelesen] |
| F218 | Technik | VBA Shape.GroupItems liefert die Kinder | 284 | [gelesen] |
| F219 | Technik | Gruppieren ändert die Indexnummern der Shapes-Auflistung | 284 | [gelesen] |
| F220 | Technik | Folie als Formenliste, Gruppe als Form mit Kinderliste (entspricht spTree und grpSp) | 285 | [vermutet] |

## Abschnitt 3E: PowerPoint, Oberfläche

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F221 | Oberfläche | 23 normale Reiter, darunter TabSlideMaster, TabHandoutMaster und TabNotesMaster | 290 | [gemessen] |
| F222 | Oberfläche | 25 Kontextreiter in 17 Tab-Sets | 291 | [gemessen] (Kopf Z. 289) |
| F223 | Oberfläche | Tab-Set TabSetDrawingTools mit Reiter TabDrawingToolsFormat, 6 Gruppen und 114 Steuerelement-Zeilen | 291 | [gemessen] (Kopf Z. 289) |
| F224 | Oberfläche | Kontext-Sets TabSetPictureTools und TabSetTableTools | 291 | [gemessen] (Kopf Z. 289) |
| F225 | Oberfläche | Schnellzugriffsleiste mit 12 Einträgen | 292 | [gemessen] (Kopf Z. 289) |
| F226 | Technik | Eigene Kontextreiter von Add-ins laut Seite contextual-tabs nur in Excel | 293 | [gelesen] |
| F227 | Technik | RibbonApi 1.3 führt Excel, PowerPoint und Word auf (Windows ab 2606, Mac ab 16.109.1) | 293 | [gelesen] |
| F228 | Technik | Ob Kontextreiter in PowerPoint über RibbonApi möglich sind (unklar) | 293 | [gelesen] |
| F229 | Oberfläche | Ausrichten in Formformat bzw. Bildformat unter Anordnen | 294 | [gelesen] |
| F230 | Oberfläche | Format-Bereich rechts, andockbar (unklar) | 295 | [nicht geprüft] |
| F231 | Oberfläche | Lineale (unklar) | 295 | [nicht geprüft] |
| F232 | Oberfläche | Miniaturleiste der Folien (unklar) | 295 | [nicht geprüft] |
| F233 | Oberfläche | Unterschiede zwischen den Plattformen (unklar) | 295 | [nicht geprüft] |

## Abschnitt 4A: InDesign, Dokumentmodell

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F234 | InDesign | Objekthierarchie: Application, Document, Spread (Druckbogen), Page | 308 | [gelesen] |
| F235 | Technik | Document: Sammlung spreads | 309 | [gelesen] |
| F236 | Technik | Document: Sammlung pages | 309 | [gelesen] |
| F237 | Technik | Document: Sammlung masterSpreads | 309 | [gelesen] |
| F238 | Technik | Document: Sammlung layers | 309 | [gelesen] |
| F239 | Technik | Document: Sammlung stories | 309 | [gelesen] |
| F240 | Technik | Document: Sammlung paragraphStyles | 309 | [gelesen] |
| F241 | Technik | Document: Sammlung paragraphStyleGroups | 309 | [gelesen] |
| F242 | Technik | Document: Sammlung characterStyles | 309 | [gelesen] |
| F243 | Technik | Document: Sammlung objectStyles | 309 | [gelesen] |
| F244 | Technik | Document: Sammlung tableStyles | 309 | [gelesen] |
| F245 | Technik | Document: Sammlung cellStyles | 309 | [gelesen] |
| F246 | Technik | Document: Sammlung guides | 309 | [gelesen] |
| F247 | InDesign | Page: Elternobjekt ist Spread oder MasterSpread | 310 | [gelesen] |
| F248 | InDesign | Page: appliedMaster | 310 | [gelesen] |
| F249 | InDesign | Page: masterPageItems | 310 | [gelesen] |
| F250 | InDesign | MasterSpread hat selbst appliedMaster, ein Muster kann auf einem anderen beruhen | 311 | [gelesen] |
| F251 | InDesign | PageItem ist gemeinsame Basis von TextFrame, Rectangle, Oval, Polygon, GraphicLine, Group | 314 | [gelesen] |
| F252 | InDesign | PageItem-Eltern: Spread, Gruppe, Text (verankert) oder Zelle | 314 | [gelesen] |
| F253 | InDesign | Ebene eines PageItem über itemLayer | 314 | [gelesen] |
| F254 | InDesign | Story getrennt vom Rahmen, TextFrame.parentStory verweist auf sie | 316 | [gelesen] |
| F255 | InDesign | Story.textContainers: 1 bis n Textbehälter (Rahmen oder Textpfade) | 317 | [gelesen] |
| F256 | InDesign | Story.overflows: Übersatz gehört zur Story | 318 | [gelesen] |
| F257 | InDesign | TextFrame.overflows mit gleichem Wortlaut wie Story | 318 | [gelesen] |
| F258 | InDesign | Übersatz ist Text, der in keinen Rahmen mehr passt | 318 | [gelesen] |
| F259 | InDesign | Kette über previousTextFrame und nextTextFrame setzbar, NothingEnum trennt | 321 | [gelesen] |
| F260 | Technik | startTextFrame, endTextFrame, textFrameIndex | 321 | [gelesen] |
| F261 | InDesign | Musterobjekte erscheinen auf jeder zugewiesenen Seite und sind dort nicht wählbar | 323 | [gelesen] |
| F262 | InDesign | Überschreiben (Override) erzeugt eine editierbare, weiterhin verbundene Kopie | 324 | [gelesen] |
| F263 | InDesign | Nur geänderte Attribute lösen sich vom Muster | 324 | [gelesen] |
| F264 | InDesign | Verkettete Rahmen werden gemeinsam überschrieben | 325 | [gelesen] |
| F265 | InDesign | Lösen (Detach) ist dauerhaft | 326 | [gelesen] |
| F266 | InDesign | «Remove All Local Overrides» setzt pro Druckbogen zurück | 326 | [gelesen] |
| F267 | InDesign | Ebenen gelten über alle Seiten, auch Musterseiten | 329 | [gelesen] |
| F268 | Oberfläche | Vorderste Ebene steht oben im Ebenen-Bedienfeld | 329 | [gelesen] |
| F269 | InDesign | ParagraphStyle: basedOn | 331 | [gelesen] |
| F270 | InDesign | ParagraphStyle: nextStyle | 331 | [gelesen] |
| F271 | InDesign | Formatgruppen (paragraphStyleGroups) | 331 | [gelesen] |
| F272 | InDesign | Neue Formate sind standardmässig «Basiert auf [Kein Absatzformat]» | 331 | [gelesen] |
| F273 | InDesign | Änderung des Basisformats ändert die abhängigen Formate mit | 331 | [gelesen] |
| F274 | InDesign | Objektformate: je Kategorie drei Zustände an, aus, ignoriert | 332 | [gelesen] |
| F275 | InDesign | Verankerte Objekte über Ankerzeichen: Inline, Über Zeile, Eigene | 333 | [gelesen] |

## Abschnitt 4B: InDesign, Verhalten

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F276 | InDesign | Verketten über In-Port und Out-Port | 337 | [gelesen] |
| F277 | Oberfläche | Rotes Plus im Out-Port zeigt Übersatz | 337 | [gelesen] |
| F278 | InDesign | Entketten: Text bleibt als Übersatz erhalten, nichts wird gelöscht | 337 | [gelesen] |
| F279 | InDesign | Wird ein verketteter Rahmen gelöscht, fliesst sein Text in den nächsten | 337 | [gelesen] |
| F280 | InDesign | Fluss-Modus manuell (unklar, nur Suchzusammenfassung) | 338 | ohne (Bericht: [nicht selbst gelesen]) |
| F281 | InDesign | Fluss-Modus halbautomatisch mit Alt (unklar, nur Suchzusammenfassung) | 338 | ohne (Bericht: [nicht selbst gelesen]) |
| F282 | InDesign | Fluss-Modus automatisch mit Umschalt, legt neue Seiten an (unklar, nur Suchzusammenfassung) | 338 | ohne (Bericht: [nicht selbst gelesen]) |
| F283 | InDesign | Smart Text Reflow fügt beim Tippen Seiten an oder entfernt sie | 340 | [gelesen] |
| F284 | InDesign | Smart Text Reflow arbeitet mit Primärtextrahmen (verkettete Rahmen auf der Musterseite) | 340 | [gelesen] |
| F285 | InDesign | Seiten anfügen am Ende der Story, des Abschnitts oder des Dokuments | 341 | [gelesen] |
| F286 | InDesign | Option «Auf Primärtextrahmen beschränken» | 341 | [gelesen] |
| F287 | InDesign | Option «Leere Seiten löschen» nur, wenn der Rahmen das einzige Objekt der Seite ist | 341 | [gelesen] |
| F288 | InDesign | Absatzsetzer (Standard) bewertet den ganzen Absatz und kann frühere Zeilen ändern | 344, 345 | [gelesen] |
| F289 | InDesign | Einzeilensetzer setzt Zeile für Zeile | 346 | [gelesen] |
| F290 | InDesign | Wahl des Setzers je Absatzformat (composer) | 347 | [gelesen] |
| F291 | InDesign | Umbruchoption keepWithNext | 350 | [gelesen] |
| F292 | InDesign | Umbruchoption keepLinesTogether | 350 | [gelesen] |
| F293 | InDesign | Umbruchoption keepFirstLines | 350 | [gelesen] |
| F294 | InDesign | Umbruchoption keepLastLines | 350 | [gelesen] |
| F295 | InDesign | Umbruchoption startParagraph (Spalte, Rahmen, Seite) | 350 | [gelesen] |
| F296 | InDesign | Umbruchzeichen brauchen verkettete Rahmen, sonst wird der Rest Übersatz | 350 | [gelesen] |
| F297 | InDesign | Textumfluss um Begrenzungsrahmen, Objektform oder Kontur, mit Abständen | 352 | [gelesen] |
| F298 | InDesign | Textumfluss wirkt auf Text derselben Ebene und darunter | 353 | [gelesen] |
| F299 | InDesign | Rahmen kann «Textumfluss ignorieren» setzen | 353 | [gelesen] |
| F300 | Technik | Scripting: textWrapPreferences mit textWrapMode, textWrapOffset, inverse | 354 | [gelesen] |
| F301 | InDesign | Grundlinienraster je Dokument, auch je Rahmen | 357 | [gelesen] |
| F302 | Format | Absatzeigenschaft alignToBaseline | 357 | [gelesen] |
| F303 | InDesign | Abweichungen von Formaten werden mit einem Pluszeichen neben dem Formatnamen angezeigt | 358 | [gelesen] |
| F304 | Oberfläche | «Abweichungen löschen» | 358 | [gelesen] |
| F305 | Oberfläche | «Format neu definieren» | 358 | [gelesen] |
| F306 | InDesign | Rangfolge bei Konflikten von Abweichungen (unklar) | 358 | [nicht geprüft] |
| F307 | InDesign | Transformieren: ein Referenzpunkt bestimmt den Drehpunkt | 359 | [gelesen] |
| F308 | InDesign | Positive Winkel drehen gegen den Uhrzeigersinn | 359 | [gelesen] |
| F309 | Technik | Scripting: transform(in CoordinateSpaces, ...) | 359 | [gelesen] |
| F310 | Technik | Koordinatenräume PASTEBOARD, PARENT, INNER, PAGE, SPREAD | 359 | [gelesen] |
| F311 | Oberfläche | Intelligente Hilfslinien erscheinen vorübergehend beim Erstellen | 361 | [gelesen] |
| F312 | Oberfläche | Intelligente Hilfslinien erscheinen vorübergehend beim Verschieben, Skalieren und Drehen | 361 | [gelesen] |
| F313 | Oberfläche | Smart Guides zeigen Mitten und Kanten | 361 | [gelesen] |
| F314 | Oberfläche | Smart Dimensions | 361 | [gelesen] |
| F315 | Oberfläche | Smart Spacing (gleiche Abstände) | 361 | [gelesen] |
| F316 | InDesign | «An Hilfslinien ausrichten» gilt für Lineal-Hilfslinien und das Grundlinienraster | 362 | [gelesen] |
| F317 | InDesign | Fangzone wird in Pixeln angegeben | 362 | [gelesen] |
| F318 | Oberfläche | Strg bzw. Befehl beim Ziehen schaltet das Einrasten vorübergehend ab | 362 | [gelesen] |
| F319 | Technik | app.doScript(..., undoMode) führt ein Skript als eine Transaktion aus | 364 | [gelesen] |
| F320 | Technik | UndoModes.ENTIRE_SCRIPT macht das ganze Skript zu einem Undo-Schritt | 364 | [gelesen] |
| F321 | Technik | Scripting: undo() | 365 | [gelesen] |
| F322 | Technik | Scripting: undoHistory | 365 | [gelesen] |
| F323 | Oberfläche | Verlaufsbedienfeld (Seite nicht gelesen) | 365 | [gelesen] |

## Abschnitt 4C: InDesign, IDML-Dateiformat (Quelle Scribus)

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F324 | Format | IDML-Importer von Scribus liest am TextFrame Self, ParentStory und NextTextFrame | 374 | [gelesen] |
| F325 | Format | NextTextFrame mit dem Wert «n» bedeutet: kein Nachfolger | 374 | [gelesen] |
| F326 | Format | Text aus idPkg:Story-Dateien mit ParagraphStyleRange | 375 | [gelesen] |
| F327 | Technik | Text wird über link() auf die Kette verteilt | 375 | [gelesen] |
| F328 | Technik | Scribus wertet PreviousTextFrame nicht aus | 376 | [gelesen] |
| F329 | Format | BasedOn wird auf den Elternstil abgebildet | 377 | [gelesen] |
| F330 | Format | IDML-Paket: ZIP mit mimetype und designmap.xml | 382 | [vermutet] |
| F331 | Format | Ordner Spreads, MasterSpreads, Stories, Resources (Styles.xml, Fonts.xml, Graphic.xml, Preferences.xml), XML | 383 | [vermutet] |
| F332 | Format | ItemTransform als Matrix aus 6 Zahlen | 384 | [vermutet] |
| F333 | Format | PathGeometry mit Ankerpunkten | 384 | [vermutet] |
| F334 | Technik | Kette über Verweise der Rahmen gespeichert, Text einmal in einer eigenen Story | 385 | [gelesen] |

## Abschnitt 4C-Nachtrag: IDML an echten Dateien

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F335 | Format | designmap.xml: Attribut StoryList am Document | 440 | [gelesen] |
| F336 | Format | designmap.xml: Verweise idPkg:Spread, idPkg:MasterSpread, idPkg:Story mit src | 441 | [gelesen] |
| F337 | Format | designmap.xml: Layer | 442 | [gelesen] |
| F338 | Format | Spread: TextFrame mit Self, ParentStory, PreviousTextFrame="n", NextTextFrame="n" | 444 | [gelesen] |
| F339 | Format | Spread: ItemTransform mit 6 Zahlen | 445 | [gelesen] |
| F340 | Format | Spread: PathGeometry mit PathPointType Anchor | 446 | [gelesen] |
| F341 | Format | Spread: Page mit AppliedMaster | 447 | [gelesen] |
| F342 | Format | Story: ParagraphStyleRange mit AppliedParagraphStyle | 448 | [gelesen] |
| F343 | Format | Story: CharacterStyleRange mit AppliedCharacterStyle | 448 | [gelesen] |
| F344 | Format | Story: Content und Br | 448 | [gelesen] |
| F345 | Format | Styles.xml: BasedOn unter Properties | 449 | [gelesen] |
| F346 | Format | Styles.xml: Wurzel RootParagraphStyleGroup | 449 | [gelesen] |
| F347 | Format | Kette als NextTextFrame und PreviousTextFrame mit der Self-Kennung des Nachbarn gespeichert (Annahme) | 450 | [vermutet] |

## Abschnitt 4D: InDesign, Programmierschnittstelle

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F348 | Technik | UXP-Skripte (.idjs) laufen in InDesign und InDesign Server ab v18.0 | 389 | [gelesen] |
| F349 | Technik | Plug-ins mit manifest.json und persistenten Bedienfeldern ab v18.5 | 389 | [gelesen] |
| F350 | Technik | TextFrame.parentStory | 390 | [gelesen] |
| F351 | Technik | TextFrame.previousTextFrame und nextTextFrame | 390 | [gelesen] |
| F352 | Technik | TextFrame.overflows | 390 | [gelesen] |
| F353 | Technik | TextFrame.geometricBounds [y1, x1, y2, x2] | 390 | [gelesen] |
| F354 | Technik | TextFrame.textFramePreferences | 390 | [gelesen] |
| F355 | Technik | TextFrame.textWrapPreferences | 390 | [gelesen] |
| F356 | Technik | TextFrame.anchoredObjectSettings | 390 | [gelesen] |
| F357 | Technik | TextFrame.recompose(): Text wird ausdrücklich neu berechnet | 390 | [gelesen] |
| F358 | Technik | TextFrame.fit() | 390 | [gelesen] |
| F359 | Technik | TextFrame.override() | 390 | [gelesen] |
| F360 | Technik | TextFrame.detach() | 390 | [gelesen] |
| F361 | Technik | TextFrame.transform() | 390 | [gelesen] |
| F362 | Technik | Ereignisse afterSelectionChanged, afterContextChanged, afterSelectionAttributeChanged mit addEventListener | 391 | [gelesen] |
| F363 | Technik | Ereignis «Text geändert» (unklar, nicht gefunden) | 391 | ohne (Bericht: [nicht gefunden]) |

## Abschnitt 4E: InDesign, Oberfläche

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F364 | Oberfläche | Werkzeugleiste als Spalte, verschiebbar | 400 | [gelesen] |
| F365 | Oberfläche | Verwandte Werkzeuge gruppiert (kleines Dreieck) | 400 | [gelesen] |
| F366 | Oberfläche | Versteckte Werkzeuge erscheinen bei Lang-Klick | 400 | [gelesen] |
| F367 | Oberfläche | Tastenkürzel gedrückt halten wechselt das Werkzeug vorübergehend | 401 | [gelesen] |
| F368 | Oberfläche | Dock ist eine senkrechte Gruppe am Rand | 405 | [gelesen] |
| F369 | Oberfläche | Blaue Ablagezonen zeigen, wo ein Bedienfeld landet | 405 | [gelesen] |
| F370 | Oberfläche | Bedienfeld an einen Reiter oder an eine Gruppe am Titelbalken ziehen | 405 | [gelesen] |
| F371 | Oberfläche | Doppelpfeil klappt das Dock zu Symbolen zusammen | 406 | [gelesen] |
| F372 | Oberfläche | Dockbreite ziehbar, schmal heisst ohne Beschriftung | 406 | [gelesen] |
| F373 | Oberfläche | Layout wird automatisch gespeichert | 406 | [gelesen] |
| F374 | Oberfläche | Tab blendet alle Bedienfelder aus | 407 | [gelesen] |
| F375 | Oberfläche | Umschalt+Tab blendet alle ausser Werkzeugleiste und Steuerung aus | 407 | [gelesen] |
| F376 | Oberfläche | Arbeitsbereiche sind benannte Layouts der Bedienfelder | 410 | [gelesen] |
| F377 | Oberfläche | Eingebaute Arbeitsbereiche lassen sich nicht löschen | 410 | [gelesen] |
| F378 | Oberfläche | Eigenschaften-Bedienfeld (Properties) ist kontextabhängig (unklar) | 411 | ohne (Bericht: [nicht selbst gelesen]) |
| F379 | Oberfläche | Steuerungsbedienfeld ist kontextabhängig und oben angedockt (unklar) | 411 | ohne (Bericht: [nicht selbst gelesen]) |
| F380 | Oberfläche | Kontextabhängige Aufgabenleiste schwebt über dem Dokument | 411 | [gelesen] |
| F381 | Oberfläche | Aufgabenleiste hat einen Menüpunkt, der das Eigenschaften-Bedienfeld öffnet | 411 | [gelesen] |
| F382 | Oberfläche | Lineal-Einheiten unter Voreinstellungen, Einheiten | 413 | [gelesen] |
| F383 | Oberfläche | Die waagrechte Einheit gilt für Tabulatoren und Einzüge | 413 | [gelesen] |
| F384 | Oberfläche | Ein Wechsel der Einheit ändert nur die Anzeige | 413 | [gelesen] |
| F385 | Oberfläche | Rechtsklick auf den Linealschnittpunkt ändert beide Einheiten | 414 | [gelesen] |
| F386 | InDesign | Nullpunkt (Druckbogen, Seite oder Bund) (unklar, nur Suchzusammenfassung) | 416 | ohne (Bericht: nur Suchzusammenfassung) |
| F387 | Oberfläche | Seiten- und Druckbogenhilfslinien liegen auf der gewählten Ebene und folgen deren Sichtbarkeit und Sperre | 418 | [gelesen] |
| F388 | Oberfläche | Hilfslinien aus dem Lineal ziehen | 419 | [gelesen] |
| F389 | Oberfläche | «Hilfslinien erstellen» erzeugt Hilfslinien als Raster | 419 | [gelesen] |
| F390 | InDesign | Liquid Layout mit hilfslinienbasierten Regeln | 421 | [gelesen] |

## Abschnitt 4F: InDesign, interner Programmcode

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F391 | Technik | Trennung Story, Textbehälter, Rahmen (öffentlich belegt) | 426 | [gelesen] |
| F392 | Technik | Kette über nextTextFrame und previousTextFrame (öffentlich belegt) | 427 | [gelesen] |
| F393 | Technik | recompose() als ausdrückliche Neuberechnung (öffentlich belegt) | 428 | [gelesen] |
| F394 | Technik | Wahl des Setzers je Absatzformat (öffentlich belegt) | 429 | [gelesen] |
| F395 | Technik | Skripte als eine Transaktion mit wählbarem Undo-Modus (öffentlich belegt) | 430 | [gelesen] |
| F396 | Technik | Textmodell pro Story getrennt von den Rahmen, eine Setz-Phase verteilt die Zeilen auf die Rahmen | 431 | [vermutet] |
| F397 | Technik | Boss-Klassen (unklar, nicht belegt) | 432 | ohne (Bericht: Nicht belegt) |
| F398 | Technik | Command-Prozessor (unklar, nicht belegt) | 432 | ohne (Bericht: Nicht belegt) |
| F399 | Technik | Datenstruktur des Satzergebnisses (unklar, nicht belegt) | 432 | ohne (Bericht: Nicht belegt) |
| F400 | Technik | Algorithmus von Smart Text Reflow (unklar, nicht belegt) | 432 | ohne (Bericht: Nicht belegt) |

## Abschnitt 5: Tabelle G (Ideen aus den Wünschen und Quellen)

Die Zeichen stammen aus der Spalte «Zeichen» der jeweiligen Tabellenzeile. Bewertungen aus den Spalten «passt?» und «Lizenz» sind nicht als Punkte gezählt.

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F401 | Technik | Text unsichtbar messen (Canvas measureText mit Cache aus Text und Schrift, oder DOM-Messung) | 462 | [gelesen] |
| F402 | Technik | Absätze in Fragmente über Seiten bzw. Rahmen zerlegen | 462 | [gelesen] |
| F403 | Technik | keepNext-Ketten und Witwenregel als Regeln einer Füllschleife | 462 | [gelesen] |
| F404 | Technik | Inkrementell ab dem geänderten Absatz neu setzen und stoppen, sobald der Zustand gleich ist | 462 | [gelesen] |
| F405 | Oberfläche | Ribbon-Befehle als Daten: Tab-Set, Reiter, Gruppe, Steuerelement | 464 | [gemessen] |
| F406 | Oberfläche | Steuerelement-Typen button, toggle, gallery, menu, split, combo | 464 | [gemessen] |
| F407 | Oberfläche | Ein Befehl mit vielen Platzierungen | 464 | [gemessen] |
| F408 | Oberfläche | Kontext-Set erscheint bei passender Auswahl | 464 | [gemessen] |
| F409 | Format | Eigene Befehlskennungen statt Microsoft-idMso | 464 | [gemessen] |
| F410 | Oberfläche | Elemente mit Priorität und «angeheftet»-Merker | 465 | [gelesen] |
| F411 | Technik | ResizeObserver zur Breitenmessung | 465 | [gelesen] |
| F412 | Oberfläche | Elemente ein- und ausblenden gegen die verfügbare Breite | 465 | [gelesen] |
| F413 | Oberfläche | Gruppen stufenweise verkleinern: gross, klein, Menü | 465 | [gelesen] |
| F414 | Oberfläche | Schnellzugriffsleiste unabhängig vom Reiter, nur mit Befehlen | 466 | [gelesen]/[gemessen] |
| F415 | Oberfläche | Schnellzugriffsleiste über oder unter dem Ribbon | 466 | [gelesen]/[gemessen] |
| F416 | PowerPoint | Freie Platzierung als DOM-Element per CSS-Transform | 467 | [gelesen]/[gemessen] |
| F417 | Oberfläche | Beim Skalieren bleibt die Gegenecke fest (Richtung −1/0/1 gespeichert) | 467 | [gelesen]/[gemessen] |
| F418 | Oberfläche | Umschalt beim Skalieren hält das Seitenverhältnis | 467 | [gelesen]/[gemessen] |
| F419 | PowerPoint | Master, Layout, Folie mit Platzhaltern (type und idx) | 468 | [gelesen] |
| F420 | PowerPoint | Drei Textstil-Listen je Master | 468 | [gelesen] |
| F421 | PowerPoint | Folie als feste Fläche ohne Fluss | 468 | [gelesen] |
| F422 | Format | Folien- und Seitenmodell als JSON | 468 | [gelesen] |
| F423 | Technik | Transformationsmatrix je Objekt | 469 | [gelesen] |
| F424 | Oberfläche | Drehen um die Mitte | 469 | [gelesen] |
| F425 | Oberfläche | Winkel einrasten, Umschalt = 15° | 469 | [gelesen] |
| F426 | Oberfläche | Spiegeln um die Mitte | 469 | [gelesen] |
| F427 | PowerPoint | Gruppe als Knoten mit off, ext, chOff, chExt | 470 | [gelesen] |
| F428 | Technik | Beim Gruppieren chOff = off und chExt = ext setzen | 470 | [gelesen] |
| F429 | Technik | Kinder in Gruppenkoordinaten | 470 | [gelesen] |
| F430 | Technik | PPTX-Export der Gruppen per JSZip-Nachbearbeitung | 470 | [gelesen] |
| F431 | InDesign | Eine Story pro Kette | 471 | [gelesen] |
| F432 | Technik | Rahmen halten nur storyId und Reihenfolge | 471 | [gelesen] |
| F433 | Technik | Text liegt einmal, je Rahmen ein berechnetes Stück (bei Scribus firstChar und maxChars) | 471 | [gelesen] |
| F434 | Format | Export: erste Form txbx id, weitere Formen linkedTxbx id seq | 471 | [gelesen] |
| F435 | Oberfläche | Nur der aktive Rahmen ist contenteditable, die anderen sind Anzeigen | 471 | [vermutet] |
| F436 | InDesign | Übersatz nur am letzten Rahmen der Kette | 472 | [gelesen] |
| F437 | Oberfläche | Marke für Übersatz (rotes Plus) | 472 | [gelesen] |
| F438 | InDesign | Beim Entketten bleibt der Text im vorderen Teil (Wiederholung von Z. 337) | 472 | [gelesen] |
| F439 | Technik | ungültig-Merker je Rahmen | 473 | [gelesen] |
| F440 | Technik | Neusetzen ab dem ersten ungültigen Rahmen vorwärts | 473 | [gelesen] |
| F441 | Technik | Folgerahmen beginnen beim Ende des Vorgängers | 473 | [gelesen] |
| F442 | InDesign | Freie Fläche des Rahmens minus Umrisse darüberliegender Objekte | 474 | [gelesen] |
| F443 | Technik | Je Zeile freie Intervalle berechnen (vereinfachte Variante) | 474 | [gelesen] |
| F444 | Oberfläche | Canvas-Lineal mit Teilstrichen aus Scrollposition, Zoom und Einheit | 475 | [gelesen]/[gemessen] |
| F445 | Oberfläche | Waagrechtes Lineal im Textmodus mit Einzügen und Tabs des aktuellen Absatzes | 475 | [gelesen]/[gemessen] |
| F446 | Oberfläche | Kandidatenlinien aus Kanten, Mitten, Hilfslinien und Raster | 476 | [gelesen] |
| F447 | Technik | Je Zielpunkt die nächste Linie innerhalb der Schwelle (Bildschirmpixel geteilt durch Zoom) | 476 | [gelesen] |
| F448 | Technik | Versatz wird auf die Ziehstrecke addiert | 476 | [gelesen] |
| F449 | Oberfläche | Gap-Linien für gleiche Abstände | 476 | [gelesen] |
| F450 | Oberfläche | Alt bzw. Strg schaltet das Einrasten ab (Wiederholung von Z. 159 und Z. 362) | 476 | [gelesen] |
| F451 | Oberfläche | Vorübergehende Auswahlgruppe, getrennt von der echten Gruppe | 477 | [gelesen] |
| F452 | Oberfläche | Rechte Randleiste mit Liste der Bedienfelder | 478 | [gelesen]/[gemessen] |
| F453 | Technik | Gewählter Index, oder -1 für geschlossen | 478 | [gelesen]/[gemessen] |
| F454 | Oberfläche | Breite und Sichtbarkeit der Randleiste | 478 | [gelesen]/[gemessen] |
| F455 | Oberfläche | Ablagezonen per Quadranten-Test mit Vorschau | 478 | [gelesen]/[gemessen] |
| F456 | Format | Dock-Layout als kleines JSON | 478 | [gelesen]/[gemessen] |
| F457 | Technik | Kanonisches Datenmodell: Seiten, Rahmen, Stories, Absätze, Läufe, Stile | 479 | [gelesen] |
| F458 | Technik | DOM ist nur Projektion des Modells | 479 | [gelesen] |
| F459 | Technik | Änderungen nur über Operationen | 479 | [gelesen] |
| F460 | Technik | Ein Befehl ergibt einen Eintrag mit undo und redo | 480 | [gelesen] |
| F461 | Technik | Transaktionen verschachtelbar und als ein Schritt | 480 | [gelesen] |
| F462 | Technik | Gesten (Schieber, Ziehen) bündeln | 480 | [gelesen] |
| F463 | Technik | Auswahl mitspeichern | 480 | [gelesen] |
| F464 | Technik | Bibliotheken melden nur Ende-Ereignisse, dann den Befehl bilden | 480 | [gelesen] |
| F465 | Technik | Undo speichert nur den geänderten Bereich als Abbild | 481 | [gelesen] |
| F466 | InDesign | Ein Objekttyp Rahmen mit Lage und Transform | 482 | [gelesen] |
| F467 | InDesign | Textrahmen verweist auf eine Story, allein oder verkettet | 482 | [gelesen] |
| F468 | InDesign | Freie Objekte ohne Story | 482 | [gelesen] |
| F469 | InDesign | Optional im Fluss verankert | 482 | [gelesen] |
| F470 | Oberfläche | Senkrechte Werkzeugleiste, verwandte Werkzeuge gruppiert, Lang-Klick zeigt Varianten | 483 | [gelesen] |
| F471 | Oberfläche | Tastaturführung mit Pfeiltasten | 483 | [gelesen] |
| F472 | Oberfläche | Inhalt des Panels hängt am Auswahltyp | 484 | [gelesen] |
| F473 | Oberfläche | Befehle aktiv oder inaktiv über eine Abfrage (can) | 484 | [gelesen] |
| F474 | Oberfläche | Ebenen gelten über alle Seiten | 485 | [gelesen] |
| F475 | Oberfläche | Z-Reihenfolge = Reihenfolge der Kindliste | 485 | [gelesen] |
| F476 | Oberfläche | Seiten- und Folienminiaturen | 486 | [gelesen] |
| F477 | Oberfläche | Ziehen zum Umordnen | 486 | [gelesen] |
| F478 | Oberfläche | Muster zuweisen | 486 | [gelesen] |
| F479 | Oberfläche | Seitenbedienfeld im Detail (unklar) | 486 | [nicht geprüft] |
| F480 | Oberfläche | Formatliste mit «basiert auf» | 487 | [gelesen] |
| F481 | Oberfläche | Plus bei Abweichung | 487 | [gelesen] |
| F482 | Oberfläche | «Abweichungen löschen» (Wiederholung von Z. 358) | 487 | [gelesen] |
| F483 | Oberfläche | «Neu definieren» (Wiederholung von Z. 358) | 487 | [gelesen] |
| F484 | Oberfläche | Grössen S bis XL und dichte Darstellung als CSS-Variablen | 488 | [gelesen] |
| F485 | Oberfläche | Systemschrift verwenden | 488 | [gelesen] |
| F486 | Oberfläche | Icons selbst gestalten oder mit MIT-Lizenz verwenden | 488 | [gelesen] |

## Abschnitt 6: Korrekturen (nur Punkte mit Funktion)

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F487 | Technik | Scribus: Verkettung im Code über link, unlink, frameOverflows, firstInChain in pageitem.cpp | 496 | [gelesen] |
| F488 | Technik | Scribus: Layout und Weitergabe an Folgerahmen in pageitem.cpp | 496 | [gelesen] |
| F489 | Oberfläche | Textfelder mit fester Höhe; Überlauf wird abgeschnitten (eigenpal, superdoc) | 499 | [gelesen] |
| F490 | Technik | Keine Textfeld-Verkettung in eigenpal und superdoc gefunden | 499 | [gelesen] |
| F491 | Format | Wiederholung: dolanmiu/docx schreibt verkettete Word-Textfelder (Z. 178) | 497 | [gelesen] |
| F492 | Format | Wiederholung: Open-XML-SDK LinkedTextBox (Z. 179) | 497 | [gelesen] |
| F493 | Technik | Wiederholung: IDML-Importer liest Ketten (Z. 307 bis 317) | 498 | [gelesen] |
| F494 | Oberfläche | Wiederholung: 17 Tab-Sets in Word und 17 in PowerPoint (Z. 204, 291) | 501 | [gemessen] |
| F495 | Technik | Wiederholung: Add-in-Verfahren requestCreateControls und requestUpdate, RibbonX tabSet (Z. 148, 149, 150) | 502 | [gelesen] |
| F496 | Technik | dolanmiu/docx paginate.ts legt Seiten wie Word, um Seitenzahlen von Textmarken und Inhaltsverzeichnissen zu finden | 504 | [gelesen] |
| F497 | Technik | paginate.ts: Spalten | 504 | [gelesen] |
| F498 | Technik | paginate.ts: Witwen- und keep-Regeln | 504 | [gelesen] |
| F499 | Technik | paginate.ts: Fussnoten | 504 | [gelesen] |
| F500 | Technik | Layout-Code in der npm-Version von docx enthalten (unklar) | 504 | [nicht geprüft] |
| F501 | Technik | Wiederholung: Magnetische Hilfslinien, Mechanismus wie Z. 476 (Moveable snappable) | 507 | [gelesen] |
| F502 | Technik | VBA TextFrame.HasText (ContainsText gibt es nicht) | 510 | [gemessen]/[gelesen] |
| F503 | Word | Wiederholung: Ausrichtungshilfslinien in Word nicht gefunden (Z. 159) | 511 | ohne (Bericht: [nicht gefunden]) |
| F504 | PowerPoint | Wiederholung: keine verketteten Textfelder in PowerPoint (Z. 237) | 512 | [gelesen] |
| F505 | PowerPoint | Wiederholung: Standard 100 Rückgängig-Schritte (Z. 263) | 513 | [gelesen] |

## Abschnitt 8: Die 20 Aussagen (Wiederholungen und neue Punkte)

| Nr | Bereich | Punkt | Zeile(n) im Bericht | Zeichen laut Bericht |
|---|---|---|---|---|
| F506 | Format | Wiederholung Aussage 1: Textfeld-Kette in Word, Text einmal in der ersten Form (Z. 169 bis 173) | 536 | [gelesen] |
| F507 | InDesign | Wiederholung Aussage 2: Story hat 1 bis n Behälter, Kette über nextTextFrame und previousTextFrame (Z. 255, 259) | 537 | [gelesen] |
| F508 | Technik | Scribus: Text gehört der Kette als gemeinsamer, referenzgezählter Textblock (neu) | 538 | [gelesen] |
| F509 | Technik | Scribus: Jeder Rahmen kennt nur sein erstes Zeichen und das Ende (neu) | 538 | [gelesen] |
| F510 | InDesign | Wiederholung Aussage 4: Übersatz nur am letzten Rahmen, Neusetzen vorwärts ab dem ersten ungültigen Rahmen (Z. 436, 440) | 539 | [gelesen] |
| F511 | InDesign | Wiederholung Aussage 5: Entketten lässt den Text im vorderen Teil, BreakForwardLink behält den Text in der ersten Kette (Z. 278, 66) | 540 | [gelesen] |
| F512 | Word | Wiederholung Aussage 6: Reihenfolge der Stil-Anwendung (Z. 42) | 541 | [gelesen] |
| F513 | Word | Wiederholung Aussage 7: XOR-Verknüpfung, direkt gewinnt, Standard wahr ergibt wahr (Z. 44 bis 47) | 542 | [gelesen] |
| F514 | Word | Wiederholung Aussage 8: Umbruchregeln widowControl, keepNext, keepLines, pageBreakBefore (Z. 48 bis 52) | 543 | [gelesen] |
| F515 | Word | Wiederholung Aussage 9: Abschnitte sind keine Behälter, sectPr-Lage (Z. 28, 29) | 544 | [gelesen] |
| F516 | PowerPoint | Wiederholung Aussage 10: Gruppentransformation, Kinder-Rechteck, Spiegelung, Drehung, Verschachtelung (Z. 176 bis 179) | 545 | [gelesen] |
| F517 | Format | PptxGenJS schreibt keine Gruppen, grpSp nur als leere Wurzelgruppe (neu) | 546 | [gemessen] |
| F518 | Format | Wiederholung Aussage 12: normAutofit ohne fontScale bei PptxGenJS (Z. 175) | 547 | [gelesen] |
| F519 | Format | Wiederholung Aussage 13: Platzhalter mit type und idx (Z. 160, 161, 162) | 548 | [gelesen] |
| F520 | Oberfläche | Wiederholung Aussage 14: Ribbon-Aufbau Tab-Set, Reiter, Gruppe, Steuerelement, 17 Kontext-Tab-Sets in Word (Z. 124, 127) | 549 | [gemessen] |
| F521 | Technik | Wiederholung Aussage 15: Add-in-Kontextreiter nur in Excel (Z. 147) | 550 | [gelesen] |
| F522 | Technik | Wiederholung Aussage 16: priority-overflow mit Priorität, Anheftung und ResizeObserver (Z. 393 bis 396) | 551 | [gelesen] |
| F523 | Technik | Moveable ist DOM und CSS-Transform (Wiederholung von Z. 416) | 552 | [gelesen]/[gemessen] |
| F524 | Technik | Moveable hat keine echte Gruppe, kein Undo und keine Z-Reihenfolge (Befund) | 552 | [gelesen]/[gemessen] |
| F525 | Technik | Einrastschwelle 5 px je Zielpunkt (Moveable) | 553 | [gelesen] |
| F526 | Technik | Wiederholung Aussage 18: Einrasten über Kanten, Mitten, Raster, Hilfslinien, Abstandslinien (Z. 429 bis 432) | 553 | [gelesen] |
| F527 | Technik | Wiederholung Aussage 19: Transaktions-Undo, eine Transaktion ist ein Verlaufseintrag, Gesten gebündelt (Z. 408 bis 412) | 554 | [gelesen] |
| F528 | Oberfläche | Wiederholung Aussage 20: Andock-Leiste mit Border-Modell, gewählter Index oder -1, FlexLayout (Z. 400 bis 404) | 555 | [gelesen]/[gemessen] |

## Nicht als Punkt gezählt (mit Grund)

- Z. 14 bis 16: Lesehilfe, Zeichenerklärung, Quellenkürzel. Methodik.
- Z. 29 bis 44: Fehlgeschlagene Abrufe, nicht erreichbare Quellen. Methodik, keine Funktion.
- Z. 46 bis 57: Abweichungen von Regeln, Downloads, Zwischendateien, Umgebungsfreigaben. Prozess.
- Z. 59 bis 65: Downloads mit Grössenangaben. Prozess.
- Z. 69 bis 71, 73, 75 bis 76, 79, 81, 86 bis 87, 89: Angaben zur Lesetiefe oder zu nicht gelesenen Teilen. Methodik. Ausnahmen sind oben als unklar gezählt (F003 bis F015).
- Z. 80: InDesign-Angaben zu Fluss-Modus, Eigenschaften- und Steuerungsbedienfeld. Dubletten von F280 bis F282, F378 und F379.
- Z. 84 bis 85: Code-Module ohne benannte Funktion (eigenpal surface-input.ts, superdoc-Modul). Methodik.
- Z. 159: Hinweis, dass die Seite «dynamic grid» zu Visio gehört. Quellenhinweis.
- Z. 343: Smart Text Reflow ohne Versionsangabe. Quellenhinweis.
- Z. 392 bis 393: ExtendScript-Adressen und Plug-in-SDK nicht öffentlich. Quellenlage.
- Z. 438 bis 439: AdobeDocs-Repos ohne IDML-Spezifikation. Quellenlage.
- Z. 451: Korrektur der Zeilennummer im Scribus-Importer. Quellenhinweis.
- Z. 462 bis 489, Spalten «passt?» und «Lizenz»: Bewertungen, keine Funktionen. Ausnahme: Z. 489 (Web-Komponenten) ohne Idee.
- Z. 496 bis 499, 503, 505 bis 506, 508: Korrekturen zur Quellenlage, Lizenzen (superdoc AGPL-3.0), Zeilenzahlen, Excel-Listen. Die Funktionen darin sind als F487 bis F505 gezählt.
- Z. 504: Annahme zu docx als Generator. Befund ohne Funktion; das Layout selbst ist als F496 bis F499 gezählt.
- Z. 93 bis 99: Nachweise der geprüften Stellen. Verweise auf bereits gezählte Punkte.
- Z. 101 bis 118: Teilberichte und Dateiliste. Verweise.
- Z. 33 bis 39: IDML-Spezifikation und Plug-in-SDK nicht erhältlich. Quellenlage.
- Z. 517 bis 528: Offene Fragen des Berichts. Fragen, keine Funktion.
- Z. 552 (Teil): Dateigrösse des Moveable-Bundles (245 551 Byte), Messung und Lizenz. Bewertung.
- Z. 555 (Teil): Bewertung, dass FlexLayout React braucht und dockview-core ES2015 ist. Bewertung.

| F529 | Technik | Formatvorlagen als reine Auflösefunktion: Standards → Tabelle → Nummerierung → Absatzvorlage (basiert-auf-Kette) → Zeichenvorlage → direkt; Sonderregel (XOR) für Fett und Kursiv; je Attribut Wert plus Merker «geerbt» | 463 | [gelesen] | (von der Leitung nachgetragen)
