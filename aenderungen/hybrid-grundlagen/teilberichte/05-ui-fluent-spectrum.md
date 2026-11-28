# Bericht 05: UI-Vorbilder Fluent UI / Spectrum (Recherche, nichts gebaut)
Stand: 2026-11-28. Branches: fluentui = master, Adobe-Repos = main. Alle Dateizugriffe per curl auf raw.githubusercontent.com (stdout, nichts gespeichert). Ordnerlisten per WebFetch (Kleinmodell-Zusammenfassung, daher bei Ordnerlisten nur [gelesen, teilweise]).

## Fehlgeschlagen / übersprungen / ungelesen
- Fluent-Storybook react.fluentui.dev und microsoft.github.io/fluentui-system-icons: vom Proxy gesperrt (HTTP 403) -> [nicht geprüft]; Doku nur über Quellcode.
- GitHub-Codesuche ("Ribbon"): verlangt Login -> nicht nutzbar. Ribbon-Suche daher nur über Ordnernamen.
- Ordnerlisten teils unvollständig («View all files»): react-components (109 genannt), react-spectrum/packages.
- spectrum-web-components: Pfad `packages/` existiert nicht; Code liegt unter `1st-gen/packages/` (und `gen2/`). Nur 1st-gen gelesen, gen2 [nicht geprüft].
- Nicht gelesen: Icon-Pakete (fluentui-system-icons, Spectrum-Workflow-Icons) im Detail, Adobe-Clean-Schriftlizenz (keine Aussage in READMEs gefunden), Bundlegrössen (nichts gemessen), Code-Inhalte ausser den genannten Zeilen.
- Keine Komponente praktisch ausgeführt/getestet: nichts [gemessen] ausser HTTP-Statuscodes und Dateilängen.

## 1. Fluent UI (microsoft/fluentui, master)
**Lizenz** [gelesen: https://raw.githubusercontent.com/microsoft/fluentui/master/LICENSE]: MIT, "Copyright (c) Microsoft Corporation". README (Zeile 42-46) [gelesen]: Schriften und Icons unterliegen separater «assets license agreement» (aka.ms/fluentui-assets-license) -> nicht automatisch MIT. Repo fluentui-system-icons: LICENSE beginnt "MIT License, Copyright (c) 2020 Microsoft Corporation" [gelesen, nur erste Zeilen]; Segoe UI ist nicht frei einbettbar [vermutet, aus der Assets-Lizenz-Aussage; nicht geprüft].

**Ribbon-Komponente?** Nein, keine offizielle. [gelesen] Ordner packages/react-components (92 Namen sichtbar), packages/ (46 Ordner), packages/web-components/src (49 Ordner): kein Ordner "Ribbon". Vorhanden: react-toolbar, react-overflow, priority-overflow, react-tabs, react-spinbutton, react-slider, react-drawer, react-nav, react-color-picker, react-swatch-picker, react-tree, react-menu. In v8 (packages/react/src/components, Ordnerliste [gelesen]): CommandBar, OverflowSet, ResizeGroup, Pivot, Keytip, KeytipLayer, Panel, Slider, SpinButton, ColorPicker, ScrollablePane; auch dort kein Ribbon. Kontextabhängige Reiter: nicht gefunden (Suche: Ordnernamen "Ribbon", "Contextual tab"); selbst zu bauen aus Tabs + Anzeige/Verbergen.
v8 gilt als Altbestand (README: "Fluent UI v8 still widely used... encourage migrate to v9", README Zeile 28) [gelesen].

**Overflow-Verfahren (Kernfund):**
- packages/react-components/priority-overflow: package.json "description: Vanilla JS utilities to implement overflow menus", MIT, einzige Abhängigkeit @swc/helpers (Compiler-Hilfen), KEIN React [gelesen: .../priority-overflow/package.json Zeilen 2-18], Version 9.4.4.
- Dateien (Zeilen): src/overflowManager.ts 490, src/priorityQueue.ts 126, src/createResizeObserver.ts 25, src/debounce.ts 27, src/types.ts 248 [gemessen: wc -l].
- overflowManager.ts: Optionen-Defaults Zeile 17-19 (overflowDirection 'end', padding 10, minimumVisible 0); processOverflowItems Zeilen 193-235: verfügbare Grösse = Containergrösse - padding (Z.199); solange Platz frei: Element einblenden (Z.212-218), solange zu voll: ausblenden (Z.221-231); «pinned»-Elemente werden nie versteckt (Z.83, Z.226-228); Prioritätsvergleich Z.88-89; debounced update Z.244; ResizeObserver-Anbindung Z.278 via createResizeObserver.ts [gelesen].
- types.ts: priority Z.28 (niedrigere Priorität verschwindet zuerst), groupId Z.37, pinned Z.44, padding Z.140, overflowAxis Z.151, minimumVisible Z.156, Callbacks onUpdateItemVisibility Z.161 / onUpdateOverflow Z.166 [gelesen].
- React-Schicht: react-overflow/library/src/useOverflowContainer.ts (Z.4 importiert createOverflowManager; Z.32-47 padding/minimumVisible/overflowAxis), index.ts exportiert Overflow, OverflowItem, OverflowDivider, useOverflowMenu, DATA_OVERFLOW_ITEM/_MENU/_DIVIDER [gelesen]. Elemente werden über data-Attribute markiert.
- v8-Variante: components/CommandBar/CommandBar.base.tsx (primaryItems, overflowItems, farItems Z.37-45; ResizeGroup + OverflowSet Z.11-12; onReduceData/onGrowData Z.80-81), ResizeGroup/ResizeGroup.base.tsx (Reduce/Grow-Schleife: Daten schrittweise verkleinern und neu messen, Z.111-170), CommandBar.types.ts Z.55-75 (overflowButtonProps, shiftOnReduce) [gelesen]. Prinzip: Messen durch Probe-Rendern -> teurer als priority-overflow.
- Keytip/Keytip.types.ts: keySequences Z.47, content Z.12 -> Office-typische Alt-Tastenkürzel-Einblendung [gelesen, nur Typen].

**Weitere Komponenten (Eigenschaften):** react-spinbutton SpinButton.types.ts: min Z.74, max Z.69, step, precision Z.92 [gelesen]. react-toolbar Toolbar.types.ts: size small/medium/large Z.26, vertical Z.32, checkedValues/onCheckedValueChange Z.37/51 [gelesen]. Tabs/Slider/Drawer/Nav: Pakete vorhanden (package.json 200), Code nicht gelesen.

**Technische Passung:** v9 react-components alle React-Pflicht (react-toolbar peerDependencies react >=16.14, plus @griffel/react, tabster usw., package.json Z.12-30) -> nicht einbettbar ohne React und Bundler. @fluentui/web-components 3.2.5 (MIT; Abhängigkeiten @microsoft/fast-element ^3, @microsoft/focusgroup-polyfill, tslib) [gelesen: packages/web-components/package.json Z.4,12,113-119]: Web Components mit Custom Elements/ES-Module; enthält Button, Tabs (tab, tablist), Slider, Dialog, Drawer, Menu, aber KEIN Toolbar, kein SpinButton in der Ordnerliste [gelesen]. Custom Elements brauchen ES2015-Klassen: mit einem ES5-Quelltext im selben Dokument grundsätzlich nebeneinander möglich (eingebettetes ES2015-Modul als eigener Block), Bundler für die Lib wäre aber nötig (TypeScript/ESM) [vermutet; nicht getestet].

## 2. Spectrum Web Components (adobe/spectrum-web-components, main)
**Lizenz** [gelesen]: Apache-2.0 (LICENSE Kopf; package.json action-group "license": "Apache-2.0"). Apache verlangt Lizenztext und NOTICE/Änderungsvermerke beim Weitergeben. Schrift/Icons: README ohne Hinweis [gelesen: keine Treffer für font/clean]; Spectrum-Icons liegen in eigenen Paketen (@spectrum-web-components/icons-workflow, Abhängigkeit von action-group) [gelesen]; Lizenz dieser Icons nicht gelesen.
**Inhalt:** Wurzel hat 1st-gen/ und gen2/ [gelesen]. 1st-gen/packages enthält u. a. action-group, action-bar, tabs, number-field, tray, overlay [gemessen: package.json je HTTP 200].
- action-group/src/ActionGroup.ts: Klasse ActionGroup Z.40; Eigenschaften compact Z.105, vertical, justified Z.133, quiet Z.139; "selects" als veraltet gekennzeichnet (Z.142-163) [gelesen]. Version 1.12.6.
- tabs/src/Tabs.ts: Klasse Tabs Z.153; direction horizontal/vertical Z.176, compact, emphasized, quiet Z.173-191 [gelesen]. Kein Overflow gefunden (Suche "overflow" im Tabs.ts: 0 Treffer ausser keine) [gelesen, Treffer fehlen].
- action-bar/src/ActionBar.ts: Klasse ActionBar Z.35, open Z.56, variant sticky/fixed Z.59-70, emphasized Z.44 [gelesen] (Leiste für Mehrfachauswahl, keine Ribbon).
- number-field/src/NumberField.ts: formatOptions (Intl.NumberFormat) Z.126, hideStepper Z.132, stepModifier Z.158 (Shift-Taste = x10) [gelesen].
- tray/src/Tray.ts: Klasse Tray Z.41 (Panel, das von unten einfährt, mobile) [gelesen, Details nicht].
**Technische Passung:** Basis Lit (1st-gen/package.json Z.167 "lit": "^2.5.0 || ^3.1.3"), Browserliste: aktuelle Chrome/Edge/Firefox/Safari/iOS, "not IE 11" [gelesen: .browserslistrc]. Custom Elements, Shadow DOM, ES-Module, TypeScript-Decorators -> Einbettung nur über Bundler (esbuild o. ä.) in eine IIFE-Datei möglich; benutzt der Editor keine npm-Werkzeuge im Bau, nicht direkt übernehmbar [vermutet]. Für ES5-Code als Gegenstück nicht verträglich zum Quelltext selbst, nur als separater Block [vermutet].

## 3. React Spectrum (adobe/react-spectrum, main)
**Lizenz** [gelesen]: Apache-2.0 (LICENSE; react-aria-components package.json "license": "Apache-2.0", Version 1.22.1; s2 Version 1.8.2).
**Inhalt:** packages/ mit @react-spectrum, @react-aria, @react-stately, react-aria-components, @spectrum-icons u. a. [gelesen, teilweise]. 
- packages/@react-spectrum/s2/src/Tabs.tsx: Tabs klappen bei Platzmangel zu einem Auswahlmenü (Picker) zusammen: CollapseContext Z.146-158, showTabs Z.147/292/573, useResizeObserver Z.70/799 mit updateOverflow, Umschalten Z.836/857; TabsPicker.tsx daneben [gelesen]. Ein zweites Overflow-Muster (Reiter -> Dropdown), das für kontextabhängige Reiter nützlich ist.
- s2/src/ActionButtonGroup.tsx: orientation Z.59, density compact/regular Z.41, isJustified Z.48; kein Overflow-Menü in dieser Datei (Suche "overflow": 0 Treffer) [gelesen].
- s2/src/ActionBar.tsx: isEmphasized Z.96, selectedItemCount Z.101 [gelesen].
- react-aria-components/src/Toolbar.tsx: orientation Z.35, nutzt useToolbar aus react-aria [gelesen] (Tastatursteuerung mit Pfeiltasten).
**Technische Passung:** React 19 Pflicht (s2 package.json: react ^19.0.0-rc.1), s2 nutzt @parcel/macros / Stil-Makros zur Buildzeit (Z.91) [gelesen] -> nicht einbettbar. Wert nur als Konzept- und Verhaltensvorlage (Tastaturmodell Toolbar, Tabs-Zusammenklappen).

## 4. Spectrum CSS (adobe/spectrum-css, main)
**Lizenz** [gelesen]: Apache-2.0 (LICENSE; package.json je Komponente). Kopfzeile in index.css: "Copyright 2024 Adobe".
**Inhalt:** components/ mit 88 Ordnern, u. a. actionbar, actiongroup, actionbutton, tabs, slider, stepper, tray, sidenav, splitview, treeview, picker, swatch, colorwheel, dial, tooltip [gelesen, Ordnerliste].
- components/actiongroup/index.css (158 Zeilen [gemessen]): Flex-Zeile, Abstand über Variablen --spectrum-actiongroup-*, Varianten --vertical/--compact/--sizeS..XL (Z.17-60) [gelesen]. Version 6.2.0, Abhängigkeit @spectrum-css/actionbutton und @spectrum-css/tokens (package.json) [gelesen].
**Technische Passung:** Reines CSS, kein JS, kein React -> inhaltlich ideal. ABER: Quelle nutzt CSS-Nesting (`&:not(...)`), @import und Tokens-Paket; die fertige Datei dist/index.css entsteht erst im Build (Monorepo mit nx/yarn; package.json "main": "dist/index.css") und liegt nicht im Repo [gelesen: package.json "scripts" Z.9-30; dist nicht geprüft]. Ohne npm-Build müsste man CSS von Hand aufbereiten (Nesting auflösen, Variablen definieren). Icons als SVG-Sprite (spectrum-css-icons.svg) und Workflow-Icons (@adobe/spectrum-css-workflow-icons) in separaten Paketen, README Z.157-175 [gelesen]. Moderne Browser unterstützen natives CSS-Nesting [vermutet, nicht geprüft].

## Tabelle
| Wunsch | Quelle mit Adresse | Idee (eigene Worte) | passt? | Lizenz | Zeichen |
|---|---|---|---|---|---|
| Ribbon, Befehle klappen bei Platzmangel ins «…»-Menü | fluentui/master packages/react-components/priority-overflow/src/overflowManager.ts Z.193-235, types.ts Z.28/44 | Algorithmus nachbauen: Elemente mit Priorität und «angeheftet»-Flag, ResizeObserver, Schleife Einblenden/Ausblenden gegen Containerbreite minus Polster; Ergebnis speist das Überlaufmenü | ja, vanilla JS, ES5-Nachbau gut machbar (Idee kopieren, nicht den Code) | MIT | gelesen |
| Gruppen im Ribbon ausblenden/verkleinern | priority-overflow types.ts groupId Z.37; react-overflow index.ts (OverflowDivider) | Pro Ribbon-Gruppe eigene Priorität; Gruppe wandelt zuerst zu Kompaktansicht, dann ins Menü | ja | MIT | gelesen (Gruppenverhalten nicht im Detail) |
| Alternative Messung | fluentui v8 packages/react/src/components/ResizeGroup/ResizeGroup.base.tsx Z.111-170 | Schrittweises Verkleinern von Datenzuständen mit Nachmessen (Gross -> Mittel -> Symbol) | als Zusatz für Gruppenstufen | MIT | gelesen |
| Schnellzugriffsleiste, Befehlsleiste | v8 CommandBar.base.tsx Z.37-45 (primary/overflow/far Items) | Drei Zonen: links Primär, rechts feste «far»-Elemente, Rest ins Menü | ja als Struktur | MIT | gelesen |
| Office-Tastenkürzel (Alt-Hinweise) | v8 Keytip/Keytip.types.ts Z.12/47 | Tastenfolgen pro Befehl, Alt zeigt Buchstaben-Etiketten | ja | MIT | gelesen (nur Typen) |
| Kontextreiter (z. B. «Bild»-Reiter bei Auswahl) | nicht gefunden (Ordner Ribbon/ContextualTab, GitHub-Suche gesperrt); s2/src/Tabs.tsx Z.146-158, 799 für Zusammenklappen | Eigene Reiterleiste, Kontextreiter hängen am Auswahlzustand, farbig abgesetzt; bei Platzmangel Reiter -> Auswahlmenü | ja, Eigenbau | Apache-2.0 (Konzept) | gelesen / Lücke |
| Eigenschaften-Eingabe | fluentui react-spinbutton SpinButton.types.ts Z.69-92; spectrum number-field NumberField.ts Z.126-158 | Zahlenfeld mit min/max/step/precision, Shift = Schritt x10, Format über Intl.NumberFormat | ja | MIT / Apache-2.0 | gelesen |
| Werkzeugleiste links, Tastatursteuerung | react-aria-components/src/Toolbar.tsx Z.35; fluentui react-toolbar Toolbar.types.ts Z.26-37 | Roving-Tabindex, Pfeiltasten, vertical-Modus, Umschalt-Gruppen (checkedValues) | ja | Apache-2.0 / MIT | gelesen |
| Einklappbare Panels rechts | fluentui react-drawer (Ordner vorhanden), spectrum tray (Tray.ts Z.41), splitview (spectrum-css) | Rechtes Panel mit Zuklappen; Code nicht gelesen | offen | MIT / Apache-2.0 | nicht geprüft |
| Optik (Abstände, Grössen, Dichte) | spectrum-css components/actiongroup/index.css Z.17-60; actiongroup package.json | Variablensystem (Token) für Grösse S-XL, Dichte compact; als eigene CSS-Variablen übernehmen | ja, nur CSS-Ideen, kein Build nutzbar ohne Aufwand | Apache-2.0 | gelesen |
| Icons | fluentui-system-icons (MIT), Spectrum workflow icons (Lizenz nicht gelesen) | SVG-Symbole einzeln einbetten | Lizenz klären | MIT / unklar | teils gelesen |

## 5 wichtigste Aussagen
1. @fluentui/priority-overflow ist ein von React unabhängiges Vanilla-JS-Paket (MIT) mit Prioritätswarteschlange und ResizeObserver; Kernschleife in overflowManager.ts Z.193-235 (microsoft/fluentui master, packages/react-components/priority-overflow) [gelesen].
2. Fluent UI hat keine offizielle Ribbon-Komponente; nächstes sind CommandBar/OverflowSet/ResizeGroup (v8, packages/react/src/components) und Toolbar+Overflow (v9) [gelesen, Ordnerlisten; Storybook nicht erreichbar].
3. Fluent v9 und React Spectrum (s2) sind React-gebunden (react-toolbar package.json Z.12-30; s2 package.json react ^19) -> nur als Konzeptvorlage; Fluent Web Components (MIT) und SWC (Lit, Apache-2.0) brauchen ESM/Bundler, SWC-Browserliste ohne IE11 [gelesen].
4. Spectrum CSS ist reines CSS (Apache-2.0), aber nur als Quelltext mit Nesting/Tokens im Repo; das fertige dist/index.css entsteht erst durch den nx-Bau (adobe/spectrum-css main, package.json) [gelesen; dist nicht geprüft].
5. Lizenz: Code MIT bzw. Apache-2.0 frei nutzbar (Apache: Lizenztext/NOTICE beilegen), aber Fluent-Schriften/-Icons laut README Z.42-46 unter separater Assets-Lizenz; Adobe-Clean-Schrift ist in keinem gelesenen README als frei ausgewiesen -> Systemschrift verwenden [gelesen / Schlussfolgerung vermutet].
