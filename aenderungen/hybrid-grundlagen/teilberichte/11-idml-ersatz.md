# Bericht 11: IDML-Ersatzquellen

Basis SimpleIDML: https://raw.githubusercontent.com/Starou/SimpleIDML/master/tests/regressiontests/IDML/article-1photo/ (Branch master; im Folgenden "A1P/").

## Fehlgeschlagen / nicht gefunden
- Offizielle Adobe-Spezifikation: nicht erneut geprüft (Auftrag: tot). [nicht geprüft] Adobe-Community-Threads bestätigen laut WebSearch den toten Link und dass die Doku nach Version 8.0 (2012) nicht mehr aktualisiert wurde [gelesen: Suchergebnis-Zusammenfassung, nicht die Threads selbst].
- Verkettete Rahmen (NextTextFrame ungleich "n"): in keiner geprüften Datei gefunden. Geprüft: A1P/Spreads/Spread_ud6.xml, idmllib testdata/Spread_u210.xml, Snippet_31F27A2D0.idms (nur "n"). Die übrigen *.idml in SimpleIDML und idmllib sind ZIP-Dateien, nicht gelesen (kein Download erlaubt). Suchbegriffe: NextTextFrame, PreviousTextFrame.
- ParagraphStyleGroup (benannte Formatgruppe): in A1P/Resources/Styles.xml nur RootParagraphStyleGroup (Zeile 12). Benannte Gruppe nicht belegt. idmllib designmap/Styles: keine Treffer für "ParagraphStyleGroup " in designmap.xml; Styles.xml dort nicht geprüft.
- Scribus importidml.cpp: Zeilen 673-681 sind NICHT ItemTransform (siehe Befund 3).

## Befund 1: Offizielle Adobe-Quelle
- github.com/AdobeDocs: 7 Repos mit "indesign" im Namen (ffs-indesign-API, uxp-indesign, indesign, indesign-18-dom, uxp-indesign-18-uxp, indesign-api-docs, uxp-indesign-samples) [gelesen: https://github.com/orgs/AdobeDocs/repositories?q=indesign]. Repo-Suche "idml" nicht ausgewertet [nicht geprüft].
- AdobeDocs/indesign: laut Ansicht ein Gatsby-Template (src/pages, Apache-2.0), IDML nicht erwähnt [gelesen: https://github.com/AdobeDocs/indesign]. Inhalte unter src/pages nicht geöffnet [nicht geprüft]. Keine IDML-Spezifikation gefunden.

## Befund 2: Echte IDML-XML (SimpleIDML, A1P/)
- designmap.xml:
  - Zeile 3: Document ... StoryList="u188 u19f u1db u83" [gelesen]
  - Zeile 54: <Layer Self="ua4" Name="Layer 1" ...> [gelesen]
  - Zeile 59: <idPkg:MasterSpread src="MasterSpreads/MasterSpread_ua5.xml" /> [gelesen]
  - Zeile 60: <idPkg:Spread src="Spreads/Spread_ud6.xml" /> [gelesen]
  - Zeilen 122-124: <idPkg:Story src="Stories/Story_u1db.xml" /> usw. [gelesen]
  - Document-Attribut ActiveLayer="ua4" (Zeile 3) verweist auf Layer-Self [gelesen]
- Spreads/Spread_ud6.xml:
  - Zeile 9: <Page Self="udb" ... AppliedMaster="ua5" ... ItemTransform="1 0 0 1 0 -379.84..."> [gelesen]
  - Zeile 103: <TextFrame Self="u185" ParentStory="u188" PreviousTextFrame="n" NextTextFrame="n" ...> [gelesen]; Zeile 129: u19c, ParentStory="u19f", ebenfalls "n" [gelesen]
  - ItemTransform des TextFrame in Zeile 103: "1 0 0 1 237.82677165354335 -166.29921259842524" (6 Zahlen) [gelesen]
  - Zeilen 105-111: Properties/PathGeometry/GeometryPathType/PathPointArray mit 4 PathPointType, je Anchor/LeftDirection/RightDirection (Zeile 108: Anchor="-76.06 -19.84") [gelesen]
  - Anchor-Koordinaten sind relativ zum Rahmen-Ursprung, Verschiebung steckt in ItemTransform (negative Anchor + Translation e/f) [vermutet, aus den Zahlenwerten]
  - Zeile 116/142: TextFramePreference TextColumnCount="1"/"2" [gelesen]
- MasterSpreads/MasterSpread_ua5.xml: Zeile 3 MasterSpread Self="ua5" Name="A-Master" PageCount="2"; Zeilen 7, 18 zwei Page [gelesen]
- Stories/Story_u19f.xml: Zeile 7 ParagraphStyleRange AppliedParagraphStyle="ParagraphStyle/$ID/NormalParagraphStyle"; darin CharacterStyleRange (Zeile 8-Muster in Story_u1db); Content ab Zeile 11, <Br /> Zeilen 18-19 [gelesen]. Story_u1db Zeile 3: <Story Self="u1db" ...> [gelesen]. Story_u188 Zeile 9: <Content>THE HEADLINE HERE</Content> [gelesen]
- Resources/Styles.xml: Zeile 12 <RootParagraphStyleGroup Self="u64">; Zeile 13 ParagraphStyle "[No paragraph style]"; Zeile 53 NormalParagraphStyle; Zeile 55 <BasedOn type="string">$ID/[No paragraph style]</BasedOn> (BasedOn liegt in Properties) [gelesen]. Zeile 55 liegt innerhalb ParagraphStyle ab Zeile 53; Properties-Wrapper nicht separat verifiziert [vermutet].
- Kette aus 2+ Rahmen: nach Schema der Attribute (Previous/NextTextFrame mit Self-Wert des Nachbarn, "n" = keiner) vermutlich je Rahmen ein TextFrame-Element mit gleichem ParentStory, verknüpft über diese Attribute [vermutet, nur durch Scribus-Code gestützt, keine Testdatei]. SimpleIDML components.py listet NextTextFrame/PreviousTextFrame in prefixable_attrs [gelesen: Suchergebnis, nicht selbst geöffnet].

## Befund 3: Scribus importidml.cpp (master)
Adresse: https://raw.githubusercontent.com/scribusproject/scribus/master/scribus/plugins/import/idml/importidml.cpp
- Zeilen 2164-2170: ParentStory gelesen (2164), NextTextFrame gelesen und nur bei != "n" in frameLinks eingetragen (2167-2170) [gelesen]. Gleiches Muster in 2396-2402 (zweiter Pfad) [gelesen]. frameTargets.insert(itemName, item) im Block danach [gelesen].
- Zeilen 673-681: korrigiert: dort liegt NICHT ItemTransform, sondern die Verlinkungsschleife über frameLinks (Its->link(Itn) wenn canBeLinkedTo) [gelesen; 673-675 per grep, Schleife 2160-2174 per sed identisch].
- ItemTransform: Zeilen 1635, 1686 (itElem.attribute("ItemTransform")), 2086 (Bild, Default "1 0 0 1 0 0"); 1686-1689 liest a b c d e f per Textstream [gelesen].
- Scribus verwendet nur NextTextFrame; PreviousTextFrame ist nicht in der grep-Trefferliste [gelesen: grep-Ausgabe].

## Befund 4: Lizenz
- SimpleIDML LICENSE (master): BSD-artig, 3 Klauseln (Copyright 2012 Stanislas Guerra), Weitergabe mit Hinweis, Autorname nicht für Werbung [gelesen]. Testdaten tragen keine eigene Lizenzangabe, die Datei A1P/... enthält Pfade "/Users/stan/Dropbox/..." [gelesen]; Geltung der LICENSE für Testdaten [vermutet].
- idmllib (dimelords): MIT License, Copyright 2025 Fredrik Gustafsson [gelesen: LICENSE].

## Sechs wichtigste Aussagen
1. designmap listet Spreads/Stories per idPkg-Elemente, Document@StoryList nennt Story-IDs [gelesen] .../article-1photo/designmap.xml Z. 3, 59-60, 122-124
2. TextFrame trägt Self, ParentStory, PreviousTextFrame, NextTextFrame ("n" = keiner) [gelesen] .../Spreads/Spread_ud6.xml Z. 103
3. Geometrie = ItemTransform (6 Zahlen) + PathPointType@Anchor (4 Punkte) [gelesen] Spread_ud6.xml Z. 103-111
4. Story > ParagraphStyleRange@AppliedParagraphStyle > CharacterStyleRange > Content/Br [gelesen] .../Stories/Story_u19f.xml Z. 7-29
5. Page@AppliedMaster verweist auf MasterSpread@Self [gelesen] Spread_ud6.xml Z. 9 / MasterSpread_ua5.xml Z. 3
6. Scribus verknüpft Rahmen nur über NextTextFrame != "n"; Z. 673-681 ist die Link-Schleife, nicht ItemTransform [gelesen] importidml.cpp Z. 2167-2170, 673-681, 1686
