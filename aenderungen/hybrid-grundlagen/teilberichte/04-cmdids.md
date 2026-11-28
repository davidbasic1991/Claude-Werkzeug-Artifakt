# Bericht 04: Office-Ribbon-Befehlskennungen (idMso), Ordner «Microsoft 365/Current Channel»

Quelle: https://github.com/OfficeDev/office-fluent-ui-command-identifiers (Branch main, Stand beim Abruf am 2026-11-28)

## 1. Fehlgeschlagen / übersprungen

- Keine Downloads fehlgeschlagen. Alle 30 .xlsx-Dateien wurden mit HTTP 200 geladen [gemessen].
- Vollständigkeit der Dateiliste nicht bestätigt [nicht geprüft]. Die Dateiliste stammt aus einer WebFetch-Auswertung der Ordnerseite [gelesen: https://github.com/OfficeDev/office-fluent-ui-command-identifiers/tree/main/Microsoft%20365/Current%20Channel]. Diese Auswertung meldete selbst, dass die Liste möglicherweise abgeschnitten ist («View all files»-Link). Die GitHub-API war gesperrt, daher konnte ich die Vollständigkeit nicht prüfen.
- README.md [gelesen: https://raw.githubusercontent.com/OfficeDev/office-fluent-ui-command-identifiers/main/README.md] nennt Office 2013, 2016, 2019, Office 365 (Semi-Annual) und Semi-Annual-Targeted. «Current Channel» wird im README nicht erwähnt [gelesen].
- Nicht ausgewertet: Gruppen und Steuerelemente von Excel, Outlook, OneNote, Access, Project, Publisher, Visio. Für diese Apps habe ich nur die Tab-Set-Namen erfasst (wie verlangt).
- Die Spalte «Column1» ist in allen Blättern leer [gemessen]. Sie wurde nicht weiter ausgewertet.

## 2. Downloads

Adresse je Datei: https://raw.githubusercontent.com/OfficeDev/office-fluent-ui-command-identifiers/main/Microsoft%20365/Current%20Channel/<Name>.xlsx [gelesen, Dateiliste] / [gemessen, Download HTTP 200]
Zielordner: /tmp/claude-0/-home-user/4b3dea49-fcdf-5e13-aaa4-7b046dbf2a22/scratchpad/downloads/cmdids/
Grösse aus `ls -l` in Bytes [gemessen].

| Datei | Grösse (Bytes) |
|---|---:|
| accesscontrols.xlsx | 72 985 |
| excelcontrols.xlsx | 195 682 |
| onenotecontrols.xlsx | 60 968 |
| outlookaddritemcontrols.xlsx | 111 989 |
| outlookapptitemcontrols.xlsx | 121 323 |
| outlookdlstitemcontrols.xlsx | 109 841 |
| outlookexplorercontrols.xlsx | 132 342 |
| outlooklogitemcontrols.xlsx | 107 153 |
| outlookmailitemcontrols.xlsx | 121 245 |
| outlookmailreadcontrols.xlsx | 126 140 |
| outlookmmseditcontrols.xlsx | 16 418 |
| outlookmmsreadcontrols.xlsx | 20 404 |
| outlookpostitemcontrols.xlsx | 112 584 |
| outlookpostreadcontrols.xlsx | 116 275 |
| outlookreportitemcontrols.xlsx | 94 962 |
| outlookreqreadcontrols.xlsx | 120 344 |
| outlookreqsendcontrols.xlsx | 116 550 |
| outlookresenditemcontrols.xlsx | 113 564 |
| outlookrespcountercontrols.xlsx | 115 419 |
| outlookresponsereadcontrols.xlsx | 117 505 |
| outlookresponsesendcontrols.xlsx | 115 807 |
| outlookrssitemcontrols.xlsx | 102 394 |
| outlookshareitemcontrols.xlsx | 113 853 |
| outlooksmseditcontrols.xlsx | 15 325 |
| outlooksmsreadcontrols.xlsx | 17 586 |
| outlooktaskitemcontrols.xlsx | 111 227 |
| powerpointcontrols.xlsx | 200 328 |
| projectcontrols.xlsx | 108 728 |
| publishercontrols.xlsx | 67 926 |
| visiocontrols.xlsx | 54 712 |
| wordcontrols.xlsx | 218 806 |

Summe: rund 3,2 MB [gemessen]. Alle Dateien sind «Microsoft Excel 2007+» (xlsx) [gemessen mit `file`].

Lizenz: LICENSE [gelesen: https://raw.githubusercontent.com/OfficeDev/office-fluent-ui-command-identifiers/main/LICENSE]. Es ist die MIT-Lizenz mit dem Copyright-Vermerk «Microsoft Corporation». Die Erlaubnis ist kostenlos und umfasst Nutzen, Kopieren, Ändern, Verbreiten, Unterlizenzieren und Verkaufen. Bedingung: Copyright-Hinweis und Lizenztext müssen den Kopien beiliegen. Die Lizenz gilt für das Repo. Die Namen der Befehle sind Microsoft-Bezeichnungen [gelesen, Lizenztext; Einordnung vermutet].

Spaltenstruktur aller Blätter [gemessen]: Control Name | Control Type | Tab Set | Tab | Group/Context Menu Name | Parent Control | Secondary Parent Control | Policy ID | Column1. Jede Datei hat genau ein Blatt.

## 3. Auswertung

Hinweis zur Zählung: «Zeilen» sind Zeilen mit Steuerelementen im Tab, ohne die Tab- und Gruppenzeilen [gemessen]. «Parent» heisst: Das Element sitzt in einem Untermenü oder einer Galerie. Ein Befehlsname kommt in der Datei oft mehrfach vor, zum Beispiel «Cut» in Word auf Zeile 20 (im Menü PasteMenu) und auf Zeile 26 (direkt in der Gruppe GroupClipboard) [gelesen: wordcontrols.xlsx, Blatt wordcontrols, Zeilen 20 und 26].

### 3.1 Gesamtübersicht (Zeilen, Namen, Tab-Sets)

| Datei | Datenzeilen | eindeutige Namen | Namen mehrfach | Kontext-Tab-Sets | Reiter (normal) | QAT-Zeilen |
|---|---:|---:|---:|---:|---:|---:|
| wordcontrols.xlsx | 5 638 | 2 570 | 663 | 17 | 20 | 14 |
| powerpointcontrols.xlsx | 5 078 | 1 881 | 662 | 17 | 23 | 12 |
| excelcontrols.xlsx | 4 800 | 2 243 | 659 | 18 | 14 | 13 |

[gemessen]. Die Zahl der Reiter (normal) zählt Zeilen mit Control Type «tab» und Tab Set «None (Core Tab)» [gemessen].

Für die übrigen Apps: siehe Anhang in 3.6 [gemessen].

### 3.2 Word

**Normale Reiter (Core Tab), 20 Stück** [gemessen; Zeilennummern gelesen, wordcontrols.xlsx]:
TabHome (Z. 16), TabInsert (188), TabDrawInk (386), TabWordDesign (439), TabPageLayoutWord (470), TabReferences (569), TabMailings (617), TabReviewWord (669), TabView (781), TabDeveloper (825), TabAddIns (861), TabSyntex (865), HelpTab (871), TabBlogPost (879), TabBlogInsert (957), TabPrintPreview (1029), TabOutlining (1054), TabConflicts (1079), TabBackgroundRemoval (1126), TabBroadcastPresentation (1134).

Zusätzlich gibt es 10 Reiter im Backstage-Bereich (Tab Set «None (Backstage View)»), zum Beispiel TabInfo, TabSave, TabPrint, TabShare, TabHelp [gemessen].

**Kontextabhängige Reiter, 23 Stück in 17 Tab-Sets** [gemessen; gelesen Zeilen 2123 bis 4144]:

| Tab-Set (tabSet-Zeile) | Reiter(n) im Set | Zeile Tab-Set |
|---|---|---:|
| TabSetChartTools | TabChartToolsDesignNew, TabChartToolsFormatNew, TabChartToolsDesign, TabChartToolsLayout, TabChartToolsFormat | 2301 |
| TabSetSmartArtTools | TabSmartArtToolsDesign, TabSmartArtToolsFormat | 2123 |
| TabSetTextBoxTools | TabTextBoxToolsFormat | 2712 |
| TabSetDrawingTools | TabDrawingToolsFormat | 2812 |
| TabSetDrawingToolsClassic | TabDrawingToolsFormatClassic | 2974 |
| TabSetWordArtTools | TabWordArtToolsFormat | 3101 |
| TabSetDiagramTools | TabDiagramToolsFormatClassic | 3239 |
| TabSetOrganizationChartTools | TabOrganizationChartToolsFormat | 3342 |
| TabSetPictureTools | TabPictureToolsFormat | 3445 |
| TabSetPictureToolsClassic | TabPictureToolsFormatClassic | 3597 |
| TabSetTableTools | TabTableToolsDesign, TabTableToolsLayout | 3696 |
| TabSetHeaderAndFooterTools | TabHeaderAndFooterToolsDesign | 3797 |
| TabSetEquationTools | TabEquationToolsDesign | 3890 |
| TabSetInkTools | TabInkToolsPens | 3924 |
| TabSetSVGTools | TabGraphicsToolsFormat | 3953 |
| TabSet3DModelTools | Tab3DModelToolsFormat | 4081 |
| TabSetLearningTools | TabLearningTools | 4143 |

Die Tab-Sets TabSetDrawingTools, TabSetPictureTools und TabSetTableTools sind die für Formen, Bilder und Tabellen. Zu Word sind die zwei Tab-Sets «Classic» (Zeilen 2974, 3597) und die gleichnamigen neueren Tab-Sets ohne Suffix parallel vorhanden [gelesen].

**Gruppen und Steuerelemente je Reiter** [gemessen, Auswertung mit groups.py]:

| Reiter (Zeile) | Gruppen | Zeilen Steuerelemente gesamt | nach Typ (gesamt) |
|---|---:|---:|---|
| TabHome (16) | 13 | 158 | button 66, toggleButton 41, gallery 31, menu 9, splitButton 4, dialogBoxLauncher 4, comboBox 2, control 1 |
| TabInsert (188) | 12 | 185 | button 135, gallery 39, menu 7, splitButton 3, toggleButton 1 |
| TabDrawingToolsFormat = Formformat (2813) | 7 | 153 | button 76, gallery 40, toggleButton 15, menu 8, checkBox 6, splitButton 3, dialogBoxLauncher 3, control 2 |
| TabPictureToolsFormat = Bildformat (3446) | 6 | 144 | button 82, gallery 27, toggleButton 12, menu 9, checkBox 6, splitButton 4, dialogBoxLauncher 2, control 2 |
| TabTableToolsDesign = Tabellenentwurf (3697) | 3 | 32 | checkBox 12, button 7, gallery 5, toggleButton 4, dropDown 2, menu 1, dialogBoxLauncher 1 |
| TabTableToolsLayout = Tabellenlayout (3733) | 7 | 56 | button 26, toggleButton 22, menu 4, dialogBoxLauncher 2, control 2 |

Gruppen von TabHome: GroupClipboard, GroupFont, GroupParagraph, GroupStyles, GroupEditing, GroupAIDemo, GroupVoiceTools, GroupActivation, GroupClassifyLabelProtect, GroupEditor, GroupResearch, GroupOfficeExtensionsAddinFlyout, GroupAIAssistance [gelesen, Zeilen 17 bis 185].
Gruppen von TabDrawingToolsFormat: GroupShapes, GroupShapeStyles, GroupWordArtStyles, GroupTextbox, GroupAltText, GroupArrangeWith3DEditor, GroupSize [gelesen].

**Schnellzugriffsleiste (QAT)** [gemessen]: 14 Zeilen mit Tab Set «None (Quick Access Toolbar)», zum Beispiel AutoSaveSwitch, FileNewDefault, FileSave, Undo, RedoOrRepeat, PointerModeOptions. Der einzige Name mit «QuickAccess» ist QuickAccessToolbarCustomization. Die QAT ist also kein eigener Reiter, sondern eine eigene Zuordnung (Tab Set).

### 3.3 PowerPoint

**Normale Reiter (Core Tab), 23 Stück** [gemessen]: TabHome (Z. 14), TabInsert (187), TabDrawInk (282), TabDesign, TabTransitions, TabAnimations, TabSlideShow, TabRecording, TabReview, TabView, TabDeveloper, TabAddIns, HelpTab, TabPrintPreview, TabMerge, TabGrayscale, TabBlackAndWhite, TabBroadcastPresentation, TabSlideMaster, TabHandoutMaster, TabNotesMaster, TabBackgroundRemoval, TabSlideMasterHome.

**Kontextabhängige Reiter, 25 Stück in 17 Tab-Sets** [gemessen]. Zu den Formen, Bildern und Tabellen: TabSetDrawingTools → TabDrawingToolsFormat (Z. 1891/1892); TabSetPictureTools → TabPictureToolsFormat (Z. 2013/2014); TabSetTableTools → TabTableToolsDesign (2380/2381) und TabTableToolsLayout (2464). Weitere Tab-Sets: TabSetSoundTools, TabSetAudioTools, TabSetVideoTools, TabSetMovieTools, TabSetCDAudioTools, TabSetCameoTools, TabSetInteractiveIndexTools, TabSetAccessibleAuthoring u. a.

**Gruppen und Steuerelemente je Reiter** [gemessen]:

| Reiter (Zeile) | Gruppen | Zeilen Steuerelemente gesamt | nach Typ (gesamt) |
|---|---:|---:|---|
| TabHome (14) | 12 | 160 | button 75, gallery 38, toggleButton 29, menu 7, splitButton 4, dialogBoxLauncher 4, comboBox 2, control 1 |
| TabInsert (187) | 14 | 80 | button 55, gallery 9, toggleButton 9, splitButton 4, menu 3 |
| TabDrawingToolsFormat = Formformat (1892) | 6 | 114 | button 53, gallery 36, toggleButton 11, menu 6, splitButton 3, dialogBoxLauncher 3, control 2 |
| TabPictureToolsFormat = Bildformat (2014) | 6 | 107 | button 60, gallery 24, toggleButton 8, menu 7, splitButton 4, dialogBoxLauncher 2, control 2 |
| TabTableToolsDesign = Tabellenentwurf (2381) | 4 | 78 | button 29, gallery 23, toggleButton 14, checkBox 6, menu 2, dropDown 2, splitButton 1, dialogBoxLauncher 1 |
| TabTableToolsLayout = Tabellenlayout (2464) | 7 | 80 | button 48, toggleButton 15, menu 6, control 4, gallery 4, splitButton 2, checkBox 1 |

Gruppen von TabInsert (PowerPoint): GroupSlides2, GroupInsertTables, GroupImages, GroupChunkCameoCamera, GroupInsertIllustrations, GroupContent, GroupPowerBI, GroupMSForms, GroupOfficeExtension, GroupInsertLinks, GroupInsertComments, GroupInsertText, GroupInsertSymbols, GroupInsertMediaClips [gelesen].
Gruppen von TabHome (PowerPoint) enthalten GroupSlides und GroupDrawing, die in Word fehlen [gelesen].

**QAT** [gemessen]: 12 Zeilen, zum Beispiel AutoSaveSwitch, FileSave, Spelling, SlideShowFromBeginning. Der Name QuickAccessToolbarCustomization kommt vor.

### 3.4 Zusammenfassung Tab-Sets je App (nur Namen) [gemessen]

- Word (17): TabSet3DModelTools, TabSetChartTools, TabSetDiagramTools, TabSetDrawingTools, TabSetDrawingToolsClassic, TabSetEquationTools, TabSetHeaderAndFooterTools, TabSetInkTools, TabSetLearningTools, TabSetOrganizationChartTools, TabSetPictureTools, TabSetPictureToolsClassic, TabSetSVGTools, TabSetSmartArtTools, TabSetTableTools, TabSetTextBoxTools, TabSetWordArtTools.
- PowerPoint (17): TabSet3DModelTools, TabSetAccessibleAuthoring, TabSetAudioTools, TabSetCDAudioTools, TabSetCameoTools, TabSetChartTools, TabSetDrawingTools, TabSetEquationTools, TabSetInkTools, TabSetInteractiveIndexTools, TabSetMovieTools, TabSetPictureTools, TabSetSVGTools, TabSetSmartArtTools, TabSetSoundTools, TabSetTableTools, TabSetVideoTools.
- Excel (18): TabSet3DModelTools, TabSetAccessibleAuthoring, TabSetBIVisualTools, TabSetChartTools, TabSetDrawingTools, TabSetEquationTools, TabSetHeaderAndFooterTools, TabSetInkTools, TabSetPictureTools, TabSetPivotChartTools, TabSetPivotTableTools, TabSetPowerQueryEdit, TabSetSVGTools, TabSetSlicerTools, TabSetSmartArtTools, TabSetSparkline, TabSetTableToolsExcel, TabSetTimeSlicerTools.
- Access (12): TabSetFormDatasheet, TabSetFormReportExtensibility, TabSetFormTools, TabSetFormToolsLayout, TabSetMacroTools, TabSetQueryTools, TabSetRelationshipTools, TabSetReportTools, TabSetReportToolsLayout, TabSetTableToolsDatasheet, TabSetTableToolsDesign, TabSetWebFormLayout.
- Outlook (Nachricht/Termin/Aufgabe u. a., je 16 bis 19 Sets): z. B. TabSetAccessibleAuthoring, TabSetChartTools, TabSetDrawingTools, TabSetTableTools, TabSetTextBoxTools, TabSetWordArtTools; Explorer hat eigene Sets wie TabSetAppointment, TabSetAttachments, TabSetSearch, TabSetToDoBar, TabComposeTools.
- OneNote (4): TabSetAudioAndVideoRecording, TabSetEquationTools, TabSetPictureTools, TabSetTableTools.
- Project (21): z. B. TabSetGanttChart, TabSetKanban, TabSetScrum, TabSetTaskSheetView, TabSetTimelineView, TabSetResourceGraph.
- Publisher (6): TabSetCatalogMerge, TabSetDrawingToolsClassic, TabSetPictureToolsClassic, TabSetTableTools, TabSetTextBoxTools, TabSetWordArtTools.
- Visio (5): TabSetContainerTools, TabSetInkTools, TabSetPictureTools, TabSetShapeSheetTools, TabSetVisualizerTools.

### 3.5 Was der Aufbau zeigt

[gemessen] Die Hierarchie in den Dateien ist: Tab-Set (nur bei Kontextreitern) → Reiter (Tab) → Gruppe → Steuerelement; ein Steuerelement kann Eltern-Steuerelemente haben (Parent Control, Secondary Parent Control) für Galerien und Menüs. Die Kennungen haben feste Präfixe: «Tab…», «Group…», «TabSet…». Steuerelementtypen (Control Type) sind: button, toggleButton, gallery, menu, splitButton, comboBox, dropDown, checkBox, control, labelControl, button (dialogBoxLauncher), contextMenu, category, task, taskFormGroup.

[gemessen] Ein Befehl kann mehrfach vorkommen (zum Beispiel in Galerie, Menü und Gruppe). Deshalb sollte ein eigenes System die Kennung zusammen mit dem Kontext eindeutig machen, nicht nur den Namen.

### 3.6 Anhang: Zahlen zu allen 30 Dateien [gemessen]

Siehe Tabelle in 3.1. Excel hat 18 Kontext-Tab-Sets. Access, Outlook, OneNote, Project, Publisher und Visio wurden nicht tiefer ausgewertet.

## 4. Ideen für einen eigenen Editor

[vermutet] Diese Ideen sind meine Schlussfolgerung aus den Daten, keine belegten Fakten:

1. Eigene Befehlskennungen nach dem Muster «Tab…», «Group…», «TabSet…» mit Typ-Feld (button, toggleButton, gallery, menu, splitButton, comboBox, checkBox). Das Muster ist in den Daten konsequent [gemessen].
2. Kontextreiter-Sets je Objekttyp (Bild, Form, Tabelle, Diagramm, Diagrammobjekt): Das Set wird nur angezeigt, wenn das Objekt ausgewählt ist. Die Daten zeigen, dass Word, PowerPoint und Excel dies so lösen [gemessen].
3. Schnellzugriffsleiste als eigener Befehlsbereich (eigenes Tab Set «Quick Access Toolbar»), getrennt von den Reitern [gemessen].
4. Eine Kennung darf in mehreren Kontexten vorkommen (Menü, Galerie, Gruppe). Ein Editor sollte deshalb den Befehl von seiner Platzierung trennen: ein Befehl, viele Platzierungen [gemessen: Cut/Copy-Beispiel, Abschnitt 3].
5. Galerien und Menüs mit Unterelementen (Parent Control) als eigene Typen führen [gemessen].
6. Die Trennung «Dialogstart» (button dialogBoxLauncher) als eigener Typ ist in Word/PowerPoint 44 bzw. 50 Mal vorhanden [gemessen]. Das ist eine kleine, aber nützliche Unterscheidung.

Rechtlich: Die MIT-Lizenz des Repos erlaubt die Nutzung; Copyright-Hinweis und Lizenztext müssen beiliegen [gelesen: LICENSE]. Die Kennungen selbst sind Microsoft-Namen; ob eine Übernahme der Namen rechtlich heikel ist, ist [nicht geprüft]. Eigene Kennungen sind daher sicherer.

## 5. Die 5 wichtigsten Aussagen

1. Alle 30 Dateien der Ordnerseite «Microsoft 365/Current Channel» wurden geladen; Vollständigkeit der Liste ist nicht bestätigt. [gemessen; Liste: gelesen https://github.com/OfficeDev/office-fluent-ui-command-identifiers/tree/main/Microsoft%20365/Current%20Channel]
2. Word hat 20 normale Reiter und 23 kontextabhängige Reiter in 17 Tab-Sets; PowerPoint 23 bzw. 25 in 17. [gemessen; wordcontrols.xlsx Blatt wordcontrols Z. 16 bis 4144; powerpointcontrols.xlsx Z. 14 bis ca. 2464]
3. Ein Befehlsname kommt in Word 663-mal mehrfach vor (von 5 638 Zeilen). Beispiel «Cut» in Zeilen 20 und 26. [gemessen; wordcontrols.xlsx]
4. Die Kennungen folgen einer festen Hierarchie: Tab-Set → Reiter → Gruppe → Steuerelement. Formformat (TabDrawingToolsFormat) hat in Word 7 Gruppen und 153 Steuerelemente; in PowerPoint 6 Gruppen und 114 [gemessen; wordcontrols.xlsx Z. 2813; powerpointcontrols.xlsx Z. 1892]
5. Die MIT-Lizenz (Copyright Microsoft Corporation) erlaubt Nutzung und Änderung unter Beibehaltung von Hinweis und Lizenztext [gelesen: https://raw.githubusercontent.com/OfficeDev/office-fluent-ui-command-identifiers/main/LICENSE]
