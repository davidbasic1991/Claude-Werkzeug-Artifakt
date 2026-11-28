# 07 Docx-Editoren: superdoc, eigenpal, canvas-editor

Stand 2026-11-28, Branch jeweils main. Alle Code-Adressen via raw.githubusercontent.com (curl, nur stdout).
Zeichen: [gemessen] / [gelesen] / [vermutet] / [nicht geprüft].

## Fehlgeschlagen / übersprungen / ungelesen
- github.com direkt per curl: 403 (Proxy); nur WebFetch und raw gingen. [gemessen]
- Dateilisten kamen nur über WebFetch-Zusammenfassungen, die bei «View all files» abbrechen: Ordnerlisten sind teilweise/gekürzt. [gelesen]
- superdoc: Das eigentliche Dokumentmodell/Editor-Kern (Paket «@superdoc/docx-engine», packages/superdoc/package.json Z.150) wurde NICHT gefunden/gelesen. packages/super-editor existiert nicht (404). Undo/Redo und Toolbar von superdoc: [nicht geprüft]. Ob ProseMirror: [nicht geprüft].
- superdoc layout-paragraph.ts (2022 Z.), index.ts (5487 Z.): nur per grep, nicht ganz gelesen.
- eigenpal semantic-layout.ts (2900 Z.): nur per grep und Kopf gelesen; Textmessung/Zeilenumbruch-Kern nicht im Detail gelesen. tree-store.ts (988 Z.) nur per grep.
- «linkedTxbx»: nur in wenigen Dateien gegrept (siehe unten), nicht repo-weit (keine Code-Suche möglich).
- Keine Laufzeit-Tests, nichts ausgeführt/installiert.

## Prüfung der Vorbefunde
- superdoc/docx-editor: Repo existiert unter diesem Namen, keine Weiterleitung erkennbar (WebFetch-Seite zeigt Pfad superdoc/docx-editor). Beschreibung «SuperDoc - DOCX Editor and Agent SDK». [gelesen: github.com/superdoc/docx-editor]
- packages/layout-engine/ existiert [gelesen: github.com/superdoc/docx-editor/tree/main/packages/layout-engine]: Unterordner contracts, dom-contract, geometry-utils, layout-bridge, layout-engine, layout-resolved, measuring/dom, painters/dom, style-engine, tests. Vorbefund bestätigt; ich habe darin layout-engine/src, style-engine, measuring/dom/src geöffnet (Dateilisten) und Code gegrept.
- eigenpal/docx-editor: existiert, keine Weiterleitung erkennbar; 1367 Commits, Version Monorepo 0.0.21, core 2.41.1. [gelesen]
- packages/core/src/layout/semantic-layout.ts existiert (HTTP 200, 2900 Zeilen) [gemessen]; store/ existiert (store/store/tree-store.ts 988 Z.). Vorbefund bestätigt. Neu: layout/ hat >98 Dateien (ein Datei-pro-Regel-Stil).
- canvas-editor: existiert (Hufe921/canvas-editor), v1.2.0 (package.json Z.5), 1549 Commits. Beschreibung «Canvas/SVG-based rich text editor». Hinweis: Es gibt jetzt einen SVG-Backend (Draw.ts Z.167, 288 createBackend), nicht nur Canvas.

## 1. canvas-editor (MIT)
Quelle: https://github.com/Hufe921/canvas-editor, src/editor/
1. Modell: flaches Array IElement[] mit Feldern value (meist 1 Zeichen/Teil), type, Stil direkt am Element (font,size,bold,rowFlex,spacingBefore/After,indentLeft…); Absatzeigenschaften «wandern» als Felder an den Elementen mit (tabStops «随段内元素存储»). interface/Element.ts Z.24-67. IEditorData = {header, main, footer} (interface/Editor.ts Z.60-65). Keine Absatz-/Lauf-Hierarchie, keine Formatvorlagen. [gelesen]
2. Layout: LayoutEngine.computeRowList (core/layout/LayoutEngine.ts Z.72) und computePageList (aufgerufen Draw.ts Z.1911ff); Messung per Canvas measureText mit Cache nach value+font (core/layout/TextMeasurer.ts Z.28-38). Seiten- und Zeilenverteilung: Zeilen mit Breite gegen availableWidth. Silbentrennung, keepNext, Witwen/Waisen: in Draw.ts und LayoutEngine.ts gegrept, nichts gefunden (Suchbegriffe hyphen|keepNext|widow|orphan|keepTogether). Es gibt PAGE_BREAK-Element (LayoutEngine Z.478). Inkrementell: IncrementalRowComputer.ts (Z.12-19): ab betroffener Zeile neu, stoppt wenn Zeilenzustand mit altem übereinstimmt (meist 1-3 Zeilen); Fallback voll bei unsicheren Fällen. [gelesen]
3. Stilauflösung: nicht vorhanden (grep basedOn|styleId|docDefaults|namedStyle in Draw.ts leer; nur Editor-Standardoptionen). [gelesen/nicht gefunden]
4. Undo: Snapshot-/Closure-Muster. HistoryManager.ts Z.5-6: zwei Stacks von Funktionen (direction) ; execute Z.32. Draw.submitHistory (Draw.ts Z.3120ff) legt Closure an, die Elementliste wiederherstellt; ElementListSnapshot.ts Z.20-60 stellt nur den «Dirty-Range» wieder her (Teilkopie statt Vollkopie), ausserhalb wird Objektidentität wiederverwendet. Max. Anzahl option historyMaxRecordCount. Das ist also KEIN Command-Muster mit Inversen, sondern Zustandsbereiche. [gelesen]
5. Rendering: Canvas (Seite je canvas) oder SVG-Backend; Eingabe über verstecktes textarea (CursorAgent.ts Z.21 createElement('textarea'), compositionstart/end Z.32-37), IME-Zustand isComposing in CanvasEvent.ts Z.40/66, handlers/input.ts Z.19-29, composition.ts. Kein contenteditable. [gelesen]
6. Textfelder: nicht gefunden. ElementType (dataset/enum/Element.ts) kennt TABLE, BLOCK, AREA, CONTROL, FOOTNOTE etc., aber kein textbox; grep linkedTxbx/txbxContent/textbox leer in Element.ts. Verkettete Rahmen: nein. [gelesen, nur in dieser Datei gegrept]
7. UI: Demo-Toolbar «menu» in index.html Z.13ff (Undo, Redo, Formatpinsel…), kein Ribbon, nicht kontextabhängig im Sinne Word. Bibliothek stellt Commands (core/command/Command.ts, executeBold, executeUndo…, CLAUDE.md). [gelesen]
8. Vanilla TS (Vite, kein Framework); MIT (LICENSE Z.1-3). Passung: Konzepte ja (Zeilenumbruch mit measureText, inkrementeller Neusatz, textarea-Eingabe); Code selbst TS/ES-Module, riesiges Draw.ts (3215 Z.), nicht 1:1 in ES5-Ein-Datei übertragbar. [gelesen/vermutet]

## 2. eigenpal/docx-editor (Apache-2.0 für core; Pro-Pakete eigene Lizenz)
Quelle: https://github.com/eigenpal/docx-editor, packages/core/src
1. Modell: eigener kanonischer OOXML-Baum («OoxmlNode», typisiert für Absatz/Lauf/Tabelle, sonst generic) im TreeDocumentStore; ProseMirror nur als Projektion in binding/ (AGENTS.md «Architecture»: «The tree store is the only source of truth»; «ProseMirror is only a projection»). Operationen TreeDocOp mit Knoten-ID + UTF-16-Offset (store/store/tree-store.ts Z.9-19; store/index.ts Z.5). [gelesen, AGENTS.md]
2. Layout: DOM-frei, injiziertes TextMeasurer (AGENTS.md; semantic-layout.ts Z.1-10). Messung: CanvasMeasurer (layout/canvas-measurer.ts Z.370-413 ctx.font, measureText, Cache 65536 Einträge Z.126) mit optional HarfBuzz (harfbuzzjs 1.6.4 in packages/core/package.json). Absatz wird über Seitengrenze in Fragmente zerlegt (semantic-layout.ts Z.1-10 Kommentar). Witwen/keepLines: Z.2626-2632 (adjustedBreakIndex); keepNext: keepNextChains Z.74, Z.1462. Silbentrennung: auto-hyphenation.ts Kopf: «The editor does not paint hyphens» (nur für Autofit-Spaltenbreite). Inkrementell: LayoutSession, Cache-Schlüssel je Block + Flow-Checkpoints; ohne Änderung identische Seiten zurück (semantic-layout.ts Z.245-256, 431-450). Ca. 100 Dateien, extrem tief (CJK, Bidi, Spalten, Fussnoten). [gelesen, Kopf + grep]
3. Stilauflösung: layout/style-cascade.ts: Z.321 basedOn-Kette abflachen (base-first); Z.480 buildStyleCascadeTable; Z.628 Reihenfolge docDefaults → Tabellenstil → basedOn-Vorfahren → Absatzstil → direkte Eigenschaften; Z.700 docDefaultsRun. [gelesen]
4. Undo: Transaktionen. «One transaction = one atomic publication = one history entry» (tree-store.ts Z.11); transact Z.402, undo Z.878, redo Z.896; Gruppierung durch Gesten-Token (store/store/history-group.ts Z.1-25: Farbwähler/Schieber = ein Undo-Schritt); Selektion wird mitgespeichert (Z.53-54). [gelesen] — genau das gesuchte Command-/Transaktionsmuster.
5. Rendering: DOM-«gemalte Seiten» (output/ semantic-paint), contenteditable=false für Seitenzubehör; engine zeichnet eigenen Cursor, nativer bei IME-Komposition/Bereichsauswahl (AGENTS.md «Caret»); Eingabe: editor/surface-input.ts, «Browser mutations prevented and re-expressed as tree ops». Aus Doku, surface-input.ts nicht selbst gelesen. [gelesen AGENTS.md / nicht geprüft Code]
6. Textfelder: Ja, txbxContent als «Story»: layout/textbox-story-layout.ts Z.3-17 (wps:wsp→wps:txbx→w:txbxContent, Extent fest, Überlauf wird abgeschnitten «textbox-height-clip» Z.70). Verkettete Textfelder (linkedTxbx/txbxLink): Treffer 0 in textbox-story-layout.ts und semantic-layout.ts; repo-weit [nicht geprüft]. [gelesen/nicht gefunden dort]
7. UI: Ja, aber datengetrieben: editor/chrome-controls.ts Z.170 CHROME_GROUPS (Slot-IDs wie text.bold), Enabled-Zustand nur via toolbarCommandState/Editor.can (Z.44, 113). Eigene Gruppen File/Insert/Review. Kontextabhängig (enabled aus Selektion). Kein Ribbon-Tabsystem verifiziert. [gelesen]
8. TypeScript, React + Vue-Adapter, Bun, Vite; Abhängigkeiten prosemirror-*, harfbuzzjs, fast-xml-parser, fflate (core/package.json Z.110-122). LICENSE Kopf: Apache-2.0 ausser packages/editor-api, pro, docx-to-pdf, telemetry (EigenPal Pro Evaluation License). core: Apache-2.0 (package.json Z.104). Passung: nur als Ideenquelle; Architektur passt konzeptuell am besten (Baum + Ops + Transaktions-Undo + Style-Cascade), Code nicht ES5/Ein-Datei. [gelesen]

## 3. superdoc/docx-editor (AGPL-3.0, kommerzielle Lizenz separat)
Quelle: https://github.com/superdoc/docx-editor, packages/
1. Modell: [nicht geprüft] (Kern «@superdoc/docx-engine», nicht gefunden). Layout-Eingabe sind FlowBlocks aus @superdoc/contracts (Paragraph/Table/Image/Drawing; index.ts Z.1-30 Importe). Vue 3 in packages/superdoc/package.json Z.157, Yjs-Kollaboration Z.163-166.
2. Layout: packages/layout-engine/layout-engine/src: paginator.ts (307 Z., PageState mit cursorY, columnIndex, contentBottom Z.8-30), layout-paragraph.ts (2022 Z.), index.ts (5487 Z.); Messung getrennt in measuring/dom (Kopf index.ts Z.4: «Uses HTML5 Canvas API to measure text runs and calculate line breaks»). Widow: layout-paragraph.ts Z.629 widowControl, Z.1833-1838 (Default an, ECMA §17.3.1.44); keepNext-Ketten: keep-next-chain.ts (MIN_LINES_PER_SIDE_OF_WIDOW_CONTROLLED_SPLIT Z.23); keepLines index.ts Z.2160-2286. Silbentrennung: im layout-paragraph.ts nicht gefunden (grep hyphen). Messen und Setzen getrennt (Mess-Cache measurementCache.ts, fontMetricsCache.ts). Inkrementell: Hinweise auf «incrementalLayout» in Kommentar index.ts Z.1567, Details [nicht geprüft]. [gelesen, gegrept]
3. Stilauflösung: layout-engine/style-engine/src/ooxml/index.ts: resolveRunProperties Z.86 (docDefaults Z.102), resolveParagraphProperties Z.179 (docDefaults Z.190), resolveStyleChain Z.302 (basedOn-Kette Z.346-365). cascade.ts Z.29 combineProperties als «single source of truth». [gelesen]
4. Undo/Redo: [nicht geprüft].
5. Rendering: painters/dom (DOM-Painter), Messung Canvas; Eingabe: [nicht geprüft].
6. Textfelder: layout-engine/src/layout-textbox.ts (36 Z.): layoutTextboxContent misst nur Absätze im Textfeld (Breite aus Insets); andere Blöcke → undefined (Z.9-24). Verkettung: grep linkedTxbx/txbxContent in dieser Datei leer; repo-weit [nicht geprüft].
7. UI: eingebaute Toolbar (README: ui.toolbar.container); Ribbon/Kontext [nicht geprüft].
8. Vue/TS; AGPL-3.0 (packages/superdoc/package.json Z.15, LICENSE Kopf «GNU AFFERO GENERAL PUBLIC LICENSE Version 3»; README: kommerzielle Lizenz für proprietär). Passung: AGPL verbietet Code-Übernahme in nicht-AGPL-Projekt; nur Konzepte lesen, nichts kopieren. [gelesen]

## Tabelle
| Wunsch | Quelle mit Adresse | Idee | passt? | Lizenz | Zeichen |
|---|---|---|---|---|---|
| Datenmodell getrennt von Darstellung | eigenpal AGENTS.md «Architecture»; store/store/tree-store.ts Z.9-19 | Kanonischer Baum (Absatz/Lauf/Tabelle) als einzige Wahrheit; DOM nur Projektion | ja als Konzept, Baum als JS-Objekte | Apache-2.0 | gelesen |
| Absatz+Lauf-Modell | eigenpal (s.o.) / canvas-editor interface/Element.ts Z.24-67 | canvas-editor flach (Zeichen-Elemente) ist einfach, aber ohne Stile | eigenpal-Weg besser zu Formatvorlagen | Apache / MIT | gelesen |
| Command-Undo | eigenpal tree-store.ts Z.11,402,878,896; history-group.ts Z.1-25 | Transaktion = ein Undo-Schritt; Gesten-Token fasst Schieber zusammen; Selektion mitspeichern | ja, sehr gut | Apache-2.0 | gelesen |
| Undo ohne Vollbild | canvas-editor history/ElementListSnapshot.ts Z.20-60; HistoryManager.ts Z.5-40 | Nur geänderten Bereich der Elementliste speichern | Mittelweg, einfacher als Commands | MIT | gelesen |
| Zeilenumbruch | canvas-editor core/layout/TextMeasurer.ts Z.28-38; eigenpal layout/canvas-measurer.ts Z.370-413 | Canvas measureText mit Cache (Text+Font) | ja, ES5-tauglich | MIT / Apache | gelesen |
| Seitenverteilung, Witwen/keepNext | eigenpal semantic-layout.ts Z.2626, 1462; superdoc layout-engine/src/keep-next-chain.ts, layout-paragraph.ts Z.1833 | Absatz in Fragmente über Seiten; keepNext-Kette; Witwen ab 2 Zeilen je Seite | Konzept ja | Apache / AGPL (nur lesen) | gelesen |
| Inkrementeller Neusatz | canvas-editor draw/IncrementalRowComputer.ts Z.12-19; eigenpal semantic-layout.ts Z.245-256 | Ab geänderter Zeile neu, stoppen bei gleichem Zustand; Block-Cache-Schlüssel | ja (erst Absatz-Cache, dann Zeilen) | MIT / Apache | gelesen |
| Formatvorlagen | eigenpal layout/style-cascade.ts Z.321,628,700; superdoc style-engine/src/ooxml/index.ts Z.86,179,302 | docDefaults → basedOn-Kette → Absatzstil → direkte Eigenschaft | ja, einfach nachbaubar | Apache / AGPL (nur lesen) | gelesen |
| Textfelder | eigenpal layout/textbox-story-layout.ts Z.3-17,70; superdoc layout-textbox.ts Z.10-24 | Textfeld als eigene «Story» mit fester Höhe, Überlauf abschneiden | Teilweise; Verkettung fehlt | Apache / AGPL | gelesen |
| Verkettete Textfelder | — | In den geprüften Dateien nicht gefunden | nein/offen | — | nicht gefunden (nur in 3 Dateien gegrept) |
| Eingabe/IME | canvas-editor cursor/CursorAgent.ts Z.21-37; event/handlers/composition.ts | Verstecktes textarea + isComposing-Flag | nur falls contenteditable aufgegeben wird; Ihr contenteditable bleibt | MIT | gelesen |
| Kontextabhängige Leiste | eigenpal editor/chrome-controls.ts Z.44,113,170 | Steuerelemente als Daten (Slot-ID), Enabled-Zustand aus einer Quelle (can) | ja als Muster | Apache-2.0 | gelesen |

## Die 6 wichtigsten Aussagen
1. Alle drei Repos existieren unter den genannten Namen, Vorbefund-Pfade stimmen (packages/layout-engine; packages/core/src/layout/semantic-layout.ts 2900 Z.; store/store/tree-store.ts). [gemessen: HTTP 200 / WebFetch]
2. Transaktions-Undo mit Gruppierung: eigenpal packages/core/src/store/store/tree-store.ts Z.11, 402, 878, 896 und history-group.ts Z.1-25. [gelesen, main]
3. Stilkaskade: eigenpal packages/core/src/layout/style-cascade.ts Z.628 (docDefaults → Tabellenstil → basedOn → Absatzstil → direkt); superdoc packages/layout-engine/style-engine/src/ooxml/index.ts Z.302-365. [gelesen]
4. Textmessung per Canvas-measureText mit Cache, Layout DOM-frei: canvas-editor core/layout/TextMeasurer.ts Z.28-38; eigenpal layout/canvas-measurer.ts Z.370-413. Inkrementell: IncrementalRowComputer.ts Z.12-19. [gelesen]
5. Textfelder nur als feste Boxen (Überlauf abgeschnitten): eigenpal textbox-story-layout.ts Z.3-17, 70; verkettete Textfelder in keinem geprüften Datei gefunden. [gelesen/nicht gefunden, nur teilweise gegrept]
6. Lizenz: superdoc AGPL-3.0 (package.json Z.15, LICENSE) — Code nicht übernehmbar; eigenpal core Apache-2.0, Pro-Pakete separat; canvas-editor MIT. Alle drei TypeScript/ES-Module/Build-Werkzeuge, nicht direkt in eine ES5-Ein-Datei einsetzbar; nur Konzepte. [gelesen]
