<!-- Wörtlich übernommen aus der Sitzung «Bestandsaufnahme: was noch nicht eingebaut ist», Antwort vom 28.11.2026 09:34:36 UTC. Inhalt unverändert. -->

## Etappe 2: Referenzen (nichts freigegeben, nichts eingebaut)

**Zuerst die Einschränkungen**
- **Während der Recherche wurde am Programm gearbeitet, aber nicht von mir** [gemessen]. Geändert sind `STAND.md`, `04-ablage.js`, `10-editor.js` und `11-seiten.js`. `neu/index.html` wurde um 10:29 neu gebaut. Ich vermute, es war das andere Gespräch. Zeilenangaben aus Etappe 1 können deshalb veraltet sein, und vor Etappe 4 darf nur ein Gespräch bauen.
- **Nicht vollständig gelesen:** Bei superdoc und eigenpal verstehe ich Datenmodell, Seitenumbruch und Rückgängig nicht gut genug. Ebenfalls ungelesen sind die Einrast-Berechnung von Moveable und die Befehlslisten von Office. Bei Fluent und Adobe wurden vor allem Dateilisten und einzelne Dateien gelesen.
- **Die Subagenten lagen zweimal daneben.** `docx` hat nicht nur die alte Textfeld-Art, sondern auch die moderne (`wps:txbx`) und eigenen Seitenumbruch-Code. Von Moveable gibt es eine fertige Einzeldatei. Nicht jede ihrer übrigen Angaben habe ich nachgeprüft.

### Die zwei wichtigsten Befunde
- **Verkettete Textrahmen** (Text fliesst von einem Rahmen in den nächsten): als Code gefunden habe ich das nur bei **Scribus**. Jeder Folgerahmen beginnt beim Zeichen, an dem der vorige aufhört [gelesen, selbst geprüft].
- **Kontextabhängiges Ribbon** (Menüband, dessen Reiter zur Auswahl passen): in den gelesenen Seiten **nicht gefunden**. Ich vermute, wir müssen es selbst bauen.

### Tabelle
- **Konzept** heisst: nur die Idee übernehmen, keinen Code.
- **ES5** ist die ältere JavaScript-Art, in der dein Programm grösstenteils geschrieben ist.
- **Bibliothek** ist fertiger fremder Code.
- **✓** heisst, ich habe die genannte Angabe zu Inhalt oder Eignung selbst nachgeprüft, nicht die ganze Zeile. Sonst stammt sie vom Subagenten. Die Lizenzdateien habe ich bei allen abgerufen und nach Stichwörtern durchsucht [gemessen]; das ist keine Rechtsprüfung.

| Nr. | Referenz | Übernehmen | Passt zu deinem Programm? | Lizenz | Empfehlung |
|---|---|---|---|---|---|
| 1 | [Scribus](https://github.com/scribusproject/scribus/blob/master/scribus/pageitem_textframe.cpp) | Rahmenkette ✓, Zeichen- und Absatzstile, Textumfluss | nur Konzept (C++) | GPL 2 oder neuer ✓ | **Konzept** |
| 2 | [eigenpal](https://github.com/eigenpal/docx-editor/blob/main/AGENTS.md) | Layout getrennt von der Anzeige, Änderungen als einzelne Operationen | nur Konzept (TypeScript) | Apache 2.0, Pro-Ordner ausgenommen ✓ | **Konzept** |
| 3 | [canvas-editor](https://github.com/Hufe921/canvas-editor/tree/main/src/editor/core) | Rückgängig mit zwei Stapeln ✓ und Teilabbildern, Zeilenumbruch | zeichnet auf Canvas (reine Bildfläche), nicht ES5 ✓ | MIT | **Konzept** |
| 4 | [superdoc](https://github.com/superdoc/docx-editor) | noch unklar; Seitenumbruch-Datei existiert ✓ | nein | AGPL ✓ oder kommerziell | nicht |
| 5 | [Moveable](https://github.com/daybrush/moveable) | Skalieren, Drehen, Gruppieren, Einrasten | Einzeldatei, 240 kB, sieht nach ES5 aus ✓ (nur Textsuche) | MIT | **Kandidat zum Einbau** |
| – | [Guides](https://github.com/daybrush/guides) (**nicht in deiner Liste**) | Lineale mit Hilfslinien | Einzeldatei, 59 kB, sieht nach ES5 aus ✓ | MIT | **Kandidat zum Einbau** |
| 6 | [Konva](https://github.com/konvajs/konva) | Anfasser | nur Canvas, nicht ES5 ✓ | MIT | nicht |
| 7 | [Fabric.js](https://github.com/fabricjs/fabric.js/tree/master/packages/aligning-guidelines) | Idee für Ausrichtlinien | nur Canvas | MIT | nicht |
| 8 | [FlexLayout](https://github.com/caplin/FlexLayout/blob/master/docs/accessibility.md) | Tastaturbedienung, einklappbare Ränder | braucht React ✓ | MIT | **Konzept** |
| 9 | [dockview](https://github.com/dockview/dockview) | Panels andocken, Anordnung speichern | Einzeldatei, 552 kB, nicht ES5 ✓ | Kern MIT, Zusatzteil kommerziell ✓ | **Konzept** |
| 10 | [golden-layout](https://github.com/golden-layout/golden-layout) | Anordnung speichern | Einzeldatei nicht bestätigt | MIT | nicht |
| 11 | [react-aria](https://github.com/adobe/react-spectrum/blob/main/packages/react-aria-components/src/Toolbar.tsx) | Werkzeugleiste mit Pfeiltasten | braucht React | Apache 2.0 | **Konzept** |
| 12 | [Spectrum Web Components](https://github.com/adobe/spectrum-web-components/blob/main/1st-gen/packages/action-bar/README.md) | Leiste, die bei einer Auswahl erscheint | nicht ES5 | Apache 2.0 | **Konzept** |
| 13 | [Fluent UI](https://github.com/microsoft/fluentui/tree/master/packages/react-components/react-overflow) | Umgang mit Knöpfen, die keinen Platz haben | React-Teil | MIT; für Schriften und Symbole eigene Bedingungen | **Konzept** |
| 14 | [Spectrum CSS](https://github.com/adobe/spectrum-css) | Gestaltung | reines CSS, aber archiviert ✓ | Apache 2.0 | nicht |
| 15 | [Office-Befehlskennungen](https://github.com/OfficeDev/office-fluent-ui-command-identifiers) | Namen der Office-Befehle | Excel-Dateien, Inhalt ungelesen | MIT | nicht |
| 16 | [PptxGenJS](https://github.com/gitbrent/PptxGenJS) | Folienmaster | schon eingebaut: 3.12.0 ✓, neu ist 4.0.1 | MIT | **Bestand behalten** |
| 17 | [docx](https://github.com/dolanmiu/docx/tree/master/src/layout) | Seitenumbruch wie in Word ansehen | 1040 kB, nicht ES5 ✓; Word-Export hast du schon | MIT | **nur zum Nachlesen** |
| 18 | [Open XML SDK](https://github.com/dotnet/Open-XML-SDK) | Aufbau der Office-Formate | nur für .NET | MIT | nicht |

Verkettete Textfelder **im Word-Format** habe ich in 97 durchsuchten Dateien von `docx` nicht gefunden, in 45 von 693 Layout-Dateien von eigenpal auch nicht [gemessen]. Ob dein Word-Export Rahmenketten erhalten kann, ist offen.

Eingebaut sind ausserdem schon JSZip 3.10.2, pdf-lib und fontkit. Unter den 18 Referenzen ist nach ihrer Beschreibung kein Quellcode von Word, PowerPoint oder InDesign selbst. Die Oberfläche dieser drei Programme habe ich also nicht analysiert.

### Abgleich mit deinen Wünschen
Das zeigt nur, wo es eine Vorlage gibt. **Gebaut ist davon in dieser Etappe nichts.**

| Dein Wunsch (Wortlaut) | Vorlage |
|---|---|
| «Textfluss, Formatvorlagen» | 1, 2, 3, 17; teils nur in Auszügen gelesen |
| «kontextabhängiges Menüband (Ribbon)», «Schnellzugriffsleiste» | kein Ribbon gefunden; nur Teile bei 12 und 13. Die Schnellzugriffsleiste wird bei 15 nur erwähnt |
| «freie Platzierung», «Transformieren und Gruppieren» | 5, 6, 7 |
| «Folien- und Seitenlogik» | nur Folienmaster bei 16, Code ungelesen |
| «verketteten Textrahmen» | 1 |
| «Lineale, Hilfslinien», «Anfassern zum Skalieren und Drehen» | Guides, 5 |
| «andockbare Eigenschaften-Panels», «Ebenen» | Andocken: 8, 9, 10. Für ein Ebenen-Panel nichts gefunden |
| «Datenmodell … sauber getrennt», «Command-Muster» | 1, 2, 3 |
| «kompakte Werkzeugleiste» | nur Tastaturbedienung bei 11 |

**Eingesetzt:** 4 web-fetch-Subagenten, zwei davon ein zweites Mal. Eine eigene Gegenprüfung durch einen weiteren Subagenten lief nicht. Die Punkte mit ✓ habe ich selbst an den Dateien geprüft.

**Was deine Freigabe bedeutet:** Mit «Ja, wie empfohlen» darf der Bauplan (Etappe 3) diese Konzepte verwenden. Bei Moveable und Guides **prüft** er den Einbau nur. Eingebaut wird keine Bibliothek ohne dein separates OK.