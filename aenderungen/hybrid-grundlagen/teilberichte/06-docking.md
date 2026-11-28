# 06 Docking-Bibliotheken: dockview, FlexLayout, Golden Layout (Stand 2026-11-28)

## Fehlgeschlagen / übersprungen / ungelesen
- cdn.jsdelivr.net und unpkg.com: nicht auflösbar (Host nicht freigegeben) [gemessen]. Dateilisten stattdessen aus dem npm-Tarball (registry.npmjs.org, per `tar -tz` nur Namen/Grössen auf stdout, nichts gespeichert) [gemessen].
- GitHub-API/Commit-Daten: gesperrt; Pflegezustand daher nur aus npm-Registry-Zeitstempeln (registry.npmjs.org/<paket>) [gemessen]. Stars/offene Issues [nicht geprüft].
- dockview: keine LICENSE-Datei unter raw.githubusercontent .../master/LICENSE, LICENSE.md, LICENSE.txt, license (alle 404) und auch nicht im npm-Tarball dockview-core 8.10.0 (kein Treffer auf "license" in der Dateiliste). Lizenz nur aus package.json-Feld "license": "MIT" belegt. Lizenztext selbst [nicht gefunden].
- Nur teilweise gelesen: dockviewComponent.ts (7006 Zeilen), gridview.ts, droptarget.ts, Model.ts (FlexLayout), layout-manager.ts (Golden Layout) wurden per grep/Ausschnitt gelesen, nicht vollständig. Drop-Zonen-Logik von FlexLayout (RowNode/TabSetNode.canDrop) und Golden Layout (layout-manager Area-Berechnung) nicht im Detail gelesen. Funktionstests nichts ausgeführt.
- Branches: dockview `master`, FlexLayout `master`, Golden Layout `master` (README sagt: `dev` = instabile 3.0, nicht geprüft).

## 1. dockview (dockview-core 8.10.0)
Basis-URL B = https://raw.githubusercontent.com/dockview/dockview/master/packages/dockview-core
- Datenmodell [gelesen] B/src/dockview/dockviewComponent.ts:277-286, `SerializedDockview`: `grid {root, height, width, orientation}` (Baum aus Zeilen/Spalten/Blättern, Blatt = Gruppe mit Tabs), `panels` als Map id -> Zustand, `activeGroup`, `floatingGroups`, `popoutGroups`, `edgeGroups`. Baumknoten: B/src/gridview/gridview.ts:269-271 `SerializedGridObject {type: 'leaf'|'branch', data, size}`; Serialisierung gridview.ts:279-293.
- API [gelesen] dockviewComponent.ts:522-523 `toJSON()`/`fromJSON()` (Implementierung toJSON 3828, fromJSON 3910); `addGroupFromJSON` für einzelne Gruppen (Kommentar 301-313).
- Andocken [gelesen]: Drop-Ziel-Klasse `Droptarget` B/src/dnd/droptarget.ts:230; Zeigerposition relativ zum Zielelement -> `resolvePosition` (Mitte/Rand-Quadranten) ab Zeile ~315-345; Overlay-Element `overlayElement` (232). Eigener Hit-Test per getBoundingClientRect, kein Fremdframework.
- Pop-out [gelesen]: `addPopoutGroup` dockviewComponent.ts:2019; Klasse `PopoutWindow` B/src/popoutWindow.ts:121, nutzt `window.open` (216), mit Fehlerfällen blocked/unscriptable (Kommentar 19-22). Schwebende Gruppen: `addFloatingGroup` 2805. Maximieren: `maximizeGroup` 6291.
- Seitenleisten ("Edge Groups") [gelesen]: `addEdgeGroup(position, options)`, `setEdgeGroupVisible`, `pinEdgeGroup`, `autoHideEdgeGroup`, dockviewComponent.ts:534-553; Registry B/src/dockview/edgeGroupService.ts (Klasse 51; autoHide-Weakmap 62); serialisiert `_serializeEdgeGroups` (~3870-3900, Felder inkl. `autoReveal`). Das entspricht einer einklappbaren seitlichen Panelleiste (InDesign-artig) - Eigenschaft ist in master vorhanden; ob es in der Doku als stabil gilt [nicht geprüft].
- Framework [gelesen] README: "Zero dependency layout manager ... Supports React, Vue, Angular and JavaScript"; dockview-core/package.json: kein `dependencies`-Feld (npm-Registry 8.10.0: dependencies = None [gemessen]). Core ist Vanilla-TS.
- Einbettung [gemessen] npm-Tarball dockview-core-8.10.0 enthält fertige UMD-Bundles: dist/dockview-core.min.js 565'279 Byte (mit eingespritztem CSS), dist/dockview-core.min.noStyle.js 403'777 B, dist/dockview-core.js 1'016'655 B, dist/dockview-core.noStyle.js 850'631 B; dazu dist/package/main.esm.min.mjs 403'512 B, main.cjs.min.js 404'348 B. Rolldown-Konfiguration [gelesen] B/rolldown.config.mjs: Format `umd`, `target = 'es2015'` (Zeile "const target = 'es2015'"), Name `dockview-core`. ES2015 = Klassen/Pfeilfunktionen im Bundle; das Host-Skript darf ES5 bleiben, nur der Browser muss ES2015 können [vermutet: Bundle global `dockview-core`-Name wegen UMD, genauer Globalname nicht geprüft].
- Lizenz: MIT laut package.json (monorepo-Wurzel Zeile 12, dockview-core Zeile 44) [gelesen]; LICENSE-Datei [nicht gefunden], siehe oben.
- Pflege [gemessen] npm: 8.9.0 am 2026-11-08, 8.9.1 am 2026-11-17, 8.10.0 am 2026-11-25; 175 Zeitstempel-Einträge. Sehr aktiv.

## 2. FlexLayout (flexlayout-react 0.11.2)
Basis-URL F = https://raw.githubusercontent.com/caplin/FlexLayout/master
- Datenmodell [gelesen] F/src/model/Model.ts:843 `static fromJson(json)`, 893-912 `toJson()` mit `global`, `borders` (911) und `layout` (912, Wurzel-Row); Knoten: RowNode.ts:18 (children, toJson 73), TabSetNode.ts:19 (toJson 283, `maximized` 293), TabNode, BorderNode.ts:18. Baum Row -> Tabset -> Tab, JSON-Serialisierung vorhanden.
- Borders [gelesen] BorderNode.ts:416-444: Attribute `selected` (Index sichtbarer Tab, -1 = zu), `borderType` ("split" oder Überlagerung), `show`, `size`, `minSize`, `maxSize`, `enableAutoHide`, `autoSelectTabWhenOpen/Closed`. README: "Border tabsets: splitting the layout or overlaying it, with autohide when empty". Das ist das passendste Konzept für eine einklappbare Seitenleiste mit Tab-Reitern (sehr nah an InDesign-Leiste).
- Drop [gelesen] Model.ts:1043-1060 `findDropTargetNode` (Überlagerte Border zuerst, dann Row, dann Borders); `BorderNode.canDrop` 295, `drop` 325. Pop-out: F/src/view/PopoutWindow.tsx (322 Zeilen) - nur React-Variante; README: "Popout tabs into floating panels or new browser windows". Maximieren: TabSetNode `maximized`.
- Framework [gelesen]: package.json peerDependencies react/react-dom ^18||^19 [gemessen Registry]; README "FlexLayout's only dependency is React". Das Modell (Model.ts, BorderNode.ts, RowNode.ts) hat keinen React-Import [gemessen: 0 Treffer auf from "react"], die Ansicht (Layout.tsx, PopoutWindow.tsx) ist React. Eine React-freie Ansicht gibt es nicht.
- Einbettung [gemessen]: Tarball: nur dist/index.js 386'965 B (ESM, `"type": "module"`), CSS style/*.css je ca. 28-32 KB. README: "ESM-only ... cannot be loaded with require()". Kein UMD/ES5-Bundle. tsconfig target ESNext [gelesen] F/tsconfig.json:5. Mit React nicht einbettbar ohne Bundler.
- Lizenz [gelesen] F/LICENSE: MIT, Caplin Systems Ltd 2017.
- Pflege [gemessen]: 0.11.1 am 2026-09-26, 0.11.2 am 2026-11-16; aktiv.

## 3. Golden Layout (2.6.0)
Basis-URL G = https://raw.githubusercontent.com/golden-layout/golden-layout/master
- Datenmodell [gelesen] G/src/ts/layout-manager.ts:315 `loadLayout(config)`, 339 `saveLayout()` (liefert `ResolvedLayoutConfig`, Popouts 369 mit `toConfig()`), `toConfig()` 401 (veraltet). Typen in G/src/ts/config/config.ts: `LayoutConfig` 702, `RowOrColumnItemConfig` 507, `StackItemConfig` 317, `maximised` 245. Baum Row/Column -> Stack -> Component; JSON.
- Drop [gelesen] G/src/ts/controls/drop-target-indicator.ts (nur 35 Zeilen, Overlay-Element), Layout-Manager führt `_dropTargetIndicator` (74, 257); Bereichsberechnung im layout-manager.ts (Funktion `_calculateItemAreas` per grep nicht gefunden - Begriff nicht belegt, Name evtl. anders [nicht geprüft]). Pop-out: G/src/ts/controls/browser-popout.ts (325 Zeilen), `createPopout` layout-manager.ts:767. Maximieren: `_maximisedStack` 82. Kopfleiste kann per `headerSide` links/rechts/oben/unten sein (stack.ts:54-55) [gelesen] - Seitenleisten-Tabs möglich, aber kein eigenes Einklapp-Konzept wie Borders [vermutet: nicht per grep auf "collapse"/"dock" gefunden in header.ts/stack.ts].
- Framework [gelesen]: package.json keine dependencies (Registry 2.6.0: dependencies None [gemessen]); reines TS/DOM, Angular/Vue-Beispiele nur optional. Vanilla bestätigt.
- Einbettung: docs/index.md:63-66 [gelesen]: "Bundles are not built by default and are not included in the NPM package." Tarball [gemessen]: nur dist/cjs/, dist/esm/ (ES-Module, ES2015 tsconfig.base.json:5), dist/css/goldenlayout-base.css 6'276 B + Themes. Fertiges Bundle also selbst bauen (webpack) - im Bau-Prozess nicht erlaubt, [vermutet] grösserer Aufwand.
- Lizenz [gelesen] G/LICENSE: MIT, deepstream.io 2016.
- Pflege [gemessen]: letzte Version 2.6.0 am 2022-09-26; Registry "modified" 2023-02-21. Stillstand seit ~3 Jahren; README verweist auf instabilen dev-Zweig (3.0).

## Tabelle
| Wunsch | Quelle mit Adresse | Idee (eigene Worte) | passt? | Lizenz | Zeichen |
|---|---|---|---|---|---|
| Layout als JSON speichern | dockview dockviewComponent.ts:277-286, 3828 | Baum aus Teilung/Blatt plus Panel-Tabelle, getrennt nach schwebend/Popout/Rand | ja als Vorbild | MIT (nur package.json) | gelesen |
| Seitenleiste einklappbar | FlexLayout BorderNode.ts:416-444; dockview dockviewComponent.ts:534-553 | Randbereiche mit Tab-Reitern, einer gewählt oder zu, Grösse, Auto-Verstecken | ja, sehr passend | MIT | gelesen |
| Ziehen und Andocken | dockview droptarget.ts:230,315-345; FlexLayout Model.ts:1043-1060 | Zeigerposition im Zielrechteck -> Quadrant -> Vorschau-Overlay; Randleisten haben Vorrang | ja, Konzept simpel | MIT | gelesen |
| Pop-out Fenster | dockview popoutWindow.ts:121,216; Golden Layout browser-popout.ts | window.open, DOM umhängen, Stile kopieren | fraglich im Ein-Datei-Editor | MIT | gelesen |
| Maximieren | dockview 6291; FlexLayout TabSetNode.ts:293 | ein Panel füllt Bereich, Rest versteckt | ja | MIT | gelesen |
| Ohne Framework einbetten | dockview dist/dockview-core.min.js 565 KB UMD es2015 | einziger fertiger Kandidat | technisch ja, gross | MIT | gemessen |
| Ohne Framework (Golden Layout) | docs/index.md:66; Tarball nur cjs/esm | kein Bundle im Paket | nein ohne Bau | MIT | gelesen |
| FlexLayout einbetten | package.json peer react; dist/index.js ESM | React-Pflicht | nein | MIT | gelesen/gemessen |
| Pflege | npm-Zeitstempel | dockview 2026-11-25, FlexLayout 2026-11-16, GL 2022-09 | dockview/FlexLayout ja, GL nein | - | gemessen |

## 5 wichtigste Aussagen
1. dockview-core ist abhängigkeitsfrei und liefert fertige UMD-Bundles (565 KB mit CSS, 404 KB ohne; Ziel ES2015): Tarball dockview-core-8.10.0, dist/dockview-core.min.js und .min.noStyle.js [gemessen]; Konfig B/rolldown.config.mjs ("target = 'es2015'") [gelesen].
2. FlexLayout braucht React (peerDependencies) und liefert nur ESM (dist/index.js 387 KB); Modellklassen sind React-frei (Model.ts, BorderNode.ts, 0 React-Importe) [gemessen/gelesen] - als Konzeptvorbild brauchbar, nicht einbettbar.
3. Das passendste Leistenkonzept ist FlexLayouts `BorderNode` (BorderNode.ts:416-444: selected=-1 zu, size, show, enableAutoHide, split/Überlagerung); dockview hat Entsprechendes als "Edge Groups" (dockviewComponent.ts:534-553) [gelesen].
4. Golden Layout 2.6.0 ist Vanilla-TS, liefert aber laut docs/index.md:66 keine Bundles im npm-Paket und wurde zuletzt 2022-09-26 veröffentlicht [gelesen/gemessen]: ausscheiden.
5. dockview: Lizenz nur über package.json-Feld "MIT" belegt, LICENSE-Datei nicht gefunden (master-Pfade und Tarball); vor Einsatz prüfen, ob ein Lizenztext beiliegen muss [gemessen/nicht gefunden].

## Empfehlung (Idee)
Einbetten lohnt kaum: dockview-core ist die einzige Option ohne Bau, bringt aber ca. 0.4-0.57 MB Fremdcode (ES2015-Klassen) in eine ES5-Ein-Datei, mit eigener Panel-API und Pop-out-Komplexität, die ein Editor-Seitenstreifen gar nicht braucht. Besser selbst bauen, schmal: ein Baum nur aus "rechte Randleiste" mit Tab-Reitern (Modell nach FlexLayout-Borders: Liste von Bedienfeld-Ids, gewählter Index oder -1, Breite, sichtbar), darin gestapelte Gruppen (Ebenen, Seiten, Absatz/Zeichen), ein einfacher Drop-Test mit Quadranten (oben/unten/Tab) nach dockview-Konzept, Zustand als kleines JSON in localStorage. Pop-out und Floating weglassen oder später. Falls später frei andockbare Fenster gewünscht sind, dockview-core.min.noStyle.js als zweiter Schritt prüfen (Lizenztext klären).
