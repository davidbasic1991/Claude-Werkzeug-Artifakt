# Opus B / Sonnet-B2: Tastatur, Fokus, Klickziele, Rückmeldungen (WCAG 2.2)

Stand: gebautes `neu/index.html` (11,3 MB, 28.11. 21:25), Playwright headless, echte Tasten (`page.keyboard`) und Mausklicks.
Eigener Server Port 8872 (beendet). Skripte und Fotos: `/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/ab/b2/` (e1…e28.js, fk.py, f-*.png, z-*.png, v-*.png).
Es wurde nichts im Repository geändert. Kennzeichnung: **gemessen** = im Browser gesehen, **gelesen** = im Code gesehen, **vermutet** = Schluss daraus.
Zuordnung: [TRÄGT] = erfüllt, [LÜCKE] = fehlt/ungenügend, [WIDERSPRUCH] = innerhalb des Werkzeugs uneinheitlich, [SYSTEMBRUCH] = gleiche Sache an einer Stelle gelöst, an anderer nicht, [GIBT ES NICHT].

---

## 1. Zielgrössen (2.5.8 Minimum 24x24, 2.5.5 Richtwert 44x44)

Messung: alle sichtbaren `button, [role=button|tab|menuitem|slider], input, select, textarea, a[href], [tabindex]` per `getBoundingClientRect` (e2.js, e21.js, e26.js; Skript `mess.js`).

| Ansicht (Viewport) | Ziele | < 24x24 | < 44x44 | gemessen |
|---|---|---|---|---|
| Bibliothek leer (1440) | 9 | 0 | 9 | ja |
| Bibliothek mit 2 Dokumenten (1440) | 18 | 0 | 16 | ja (Karten 218x206 und «Mehr»-Knopf 32x32) |
| Dokument-Editor (1440) | 127 | 5 | 117 | ja |
| Präsentations-Editor (1440) | 130 | 8 (inkl. Auswahl: Kettenport 12x12, Anfasser 16,6) | 123 | ja |
| Dokument (860) | 95 | 4 | 90 | ja |
| Dokument (760) | 80 | 3 | 76 | ja |
| Lernpfad-Dossier (1440) | 125 | 7 (5 echte; 2 sind Inhalts-Links «Teil A» 1,8x0,8 und 38x17) | 115 | ja |
| Export (1440) | 17 | 1 | 17 | ja |
| Schau (Vollbild) | 10 | 0 | 9 | ja |

Verteilung der Ziele unter 44 px (Dokument 1440): Band 41, Links (Seitenkarten, Werkzeugleiste, Seitenbereich-Knöpfe) 30, Statusleiste 12, Kopf 11, Bereiche rechts 9, Fläche/sonstige 14. Genau 24x24: 10 Ziele (alle 27 kleinen Bandknöpfe `lw-bo-knopf--s` ohne Text, Statusleisten-Knöpfe), also auf der Grenze, nicht darunter.

**Ziele unter 24x24 (Selektor | Name | Grösse):**

| Selektor | aria-label | Grösse | Ort |
|---|---|---|---|
| `button.lw-sz-pfeil` | Rückgängig-Verlauf öffnen | 16x24 | Kopf (Schnellzugriff) |
| `button.lw-bo-teil-pfeil--g` | Einfügen aus der Zwischenablage (Optionen) | 18x68 | Band |
| `button.lw-bo-teil-pfeil--g` | Neue Folie einfügen (Optionen) (nur Präsentation) | 18x68 | Band |
| `button.lw-bo-groesse-pfeil` | Schriftgrösse wählen | 22x26 | Band |
| `button.lw-bo-teil-pfeil--s` | Nummerierung (Optionen) | 18x28 | Band |
| `input.lw-st-regler` | Zoom in Prozent | 84x18 | Statusleiste |
| `button.lw-kette-port.lw-kette-aus` | Ausgang: Klick und dann auf einen anderen Textrahmen … | 12x12 | Fläche, bei gewähltem Textrahmen |
| `button.lw-anfasser.lw-beigabe` | Rahmen wählen | 16,6x16,6 | Fläche, bei Präsentation |
| `.lw-griff` (Grössen-Griffe, aria-hidden) | (keiner) | sichtbar 6,2x6,2, Trefferfläche nur ±3 px (gemessen: bei +6 px Abstand trifft die Maus schon den Kasten) | Fläche, Objekt gewählt |
| `.lw-dreh` (Drehgriff, aria-hidden) | (keiner) | 12x12 (Treffer nur im Element selbst) | Fläche, Objekt gewählt |
| `.lw-lpd-griff` role=button | Baustein ziehen | 22x26 | Lernpfad, nur bei Mausnähe |

**Ausnahme Abstand (2.5.8)** (e23.js: Kreis 24 px um die Mitte darf kein anderes Ziel berühren): von den 6 unterdimensionierten Kopf-, Band- und Statusleisten-Zielen erfüllt nur der Zoomregler (kein Nachbar) die Ausnahme. Die fünf «Pfeil»-Zusatzknöpfe (`lw-sz-pfeil`, `lw-bo-teil-pfeil--g/--s`, `lw-bo-groesse-pfeil`) liegen 8–11 px neben ihrem Hauptknopf, der Kreis schneidet das Nachbarziel. Gemessen.

**Befunde**
- [LÜCKE] 2.5.8, 5 Pfeil-Zusatzknöpfe + Kettenport + Anfasser + Zoomregler-Höhe (18 px) unter 24 px und ohne Abstandsausnahme. Wen trifft es: Nutzende mit Tremor, Touch, Trackball. Ursache: CSS der Klassen `lw-bo-teil-pfeil`, `lw-sz-pfeil` (`src/css/31b-band-office.css`, Breite 16–22 px fest). Gleiches Muster: `lw-kette-port` (13d-ketten.js), `lw-anfasser`, `.lw-griff`. Lösung: Mindestbreite 24 px per CSS (`min-width:24px`), bei Platzmangel Trefferfläche mit `::before{inset:-4px}` vergrössern, Zoomregler `height:24px` (nur das Eingabefeld, Optik bleibt). Aufwand klein (ca. 1 h CSS), Risiko klein (Bandbreite wächst um wenige px, Umbruch im 760er-Band prüfen).
- [LÜCKE] 2.5.5 (AAA, nur Richtwert): 117 von 127 Zielen unter 44 px; das Werkzeug ist auf Desktop-Dichte ausgelegt. Keine Änderung nötig, ausser eine «grosse Ziele»-Option (`html.lw-gross`) wird gewünscht. Aufwand mittel, Risiko mittel (Bandlayout).
- [TRÄGT] Bibliothek, Menüeinträge (228x30), Seitenkarten (190x69–106), Kopfknöpfe (28–32 px), Schau-Leiste alle ≥ 24 px. Gemessen.
- [GIBT ES NICHT] Eine touch-taugliche Vergrösserung des Zoomreglers (Daumen auf 18-px-Streifen). Vermutet relevant für Tablets.

---

## 2. Alternativen zum Ziehen (2.5.7)

| Handlung | Alternative per Tastatur/Einzelklick | Beleg |
|---|---|---|
| Objekt verschieben | Pfeiltasten 1 mm, Umschalt 10 mm | gemessen: Rahmen x 129,5→130,5, y 70→80; gelesen `src/js/13-objekte.js:1030-1040` |
| Objekt skalieren | Alt+Pfeil, Alt+Umschalt+Pfeil (10 mm) | gemessen: b 80→81→91, h 51→61 |
| Objekt drehen | Dialog «Lage und Grösse …» mit Feld «Drehung (Grad)», plus `ausrichten.drehen90`; Panel-Knopf «Lage und Grösse …» `#lw-panel-objekt-knopf`; keine Pfeiltaste fürs Drehen | gemessen: Dialog mit Von links/Von oben/Breite/Höhe/Drehung (Zahlenfelder), Fokusfalle, Esc, Fokus zurück; `13-objekte.js:1155` |
| Seiten umordnen | Alt+Pfeil auf Seitenkarte (Fokus folgt der Karte), Menü «Nach oben/unten» in «⋯», Dialog «Sortieren» mit «Nach vorn/Nach hinten» | gemessen (e22, e23) |
| Lernpfad-Bausteine | Alt+Umschalt+Pfeil hoch/runter (Reihenfolge b_p/b_p2 getauscht und zurück), Band-Befehle `lp.baustein.hoch/runter`; Griff «Baustein ziehen» (F477) ist nur Maus (tabindex -1) | gemessen (e21); `59-lp-einfuegen.js:306-316` |
| Lücken-Griff (Werkzeugleiste Abstand) | ↑↓ ändern Lücke, ←→ nächste Lücke | nur gelesen `58-werkzeugleiste.js:579-600`, nicht gemessen |
| Hilfslinie anlegen | Befehl `hilfslinie.neu` öffnet Dialog mit Zahlenfeldern (mm) | gelesen `13g-hilfslinien.js:279-305` |
| Hilfslinie verschieben/löschen | nur Ziehen; Linien sind `aria-hidden`, nicht fokussierbar; `hilfslinie.setze/-loeschen` sind versteckte Befehle ohne Oberfläche (Sammellöschen `hilfslinien.loeschen` vorhanden) | gemessen (kein Element fokussierbar), gelesen `13g-hilfslinien.js:146,309-310` |
| Lineal | nicht fokussierbar (tabindex -1), reine Ziehfläche für Hilfslinien | gemessen |
| Zoom | Regler (Pfeiltasten Schritt 5), Knöpfe «Verkleinern/Vergrössern», «Seite einpassen», Prozentknopf = 100 % | gemessen/gelesen `19b-statusleiste.js:105-150` |
| Seitenbereich/Panel breiter ziehen | `div.lw-griff` (Tab-Stopp, 24x422) mit ←→/Home/End | gemessen als Tab-Stopp; gelesen `03-glas.js:329` |

Schieberegler gibt es nur fünf (`input[type=range]`): Zoom (19b), Ausschnitt waagerecht/senkrecht (13c-rahmenstil.js:205), Deckkraft Wasserzeichen (21b-seitengestalt.js:109), Tempo Vorlesen (95-vorlesen.js:418). **Neben keinem steht ein Zahlenfeld.** Alle sind native Regler mit Pfeiltasten und Klick auf die Spur; Zoom hat zusätzlich ±-Knöpfe.

**Befunde**
- [TRÄGT] Objekte, Seiten, Lernpfad-Bausteine, Drehen: jeweils Tastatur- oder Dialogweg.
- [LÜCKE] Bestehende Hilfslinien lassen sich ohne Maus weder verschieben noch einzeln löschen. Wen: Tastaturnutzende, Schalterbedienung. Ursache: `13g-hilfslinien.js:146` (div `aria-hidden`, kein `tabindex`). Gleiches Muster: Lineal. Lösung: Linie als `role="slider"` mit `tabindex="0"`, `aria-valuenow`/`aria-label` «Senkrechte Hilfslinie 50 mm», Pfeiltasten → `LW.fuehreAus('hilfslinie.setze',{seite,id,pos})`, Entf → `hilfslinie.loeschen`. Aufwand mittel (2–3 h), Risiko mittel (Beigaben sind `contenteditable=false` und werden beim Export entfernt; Fokus darf Schreibmarke nicht stören).
- [LÜCKE, gering] 4 Regler (Ausschnitt x/y, Deckkraft, Tempo) ohne Zahlenfeld: Klick auf die Spur setzt grob, Pfeiltasten ändern in festen Schritten, ein Zielwert (z. B. 37 %) ist nur über Mehrfachdruck erreichbar. Lösung: `<input type="number">` mit gleichem `min/max/step` neben jedem Regler, beide synchron (Muster der Zahlenfelder in `objekt.lage`, 13-objekte.js:1152). Aufwand klein pro Regler, Risiko klein.
- [LÜCKE] Griff «Baustein ziehen» hat `role=button` und `aria-label`, ist aber `tabindex=-1` und kennt nur Maus; der Name verspricht eine Aktion, die per Tastatur nur über Alt+Umschalt+Pfeil geht (nirgends im Griff erklärt). Lösung: `aria-describedby` auf Text «Mit Alt+Umschalt+Pfeil hoch/runter verschieben» oder Griff `aria-hidden` setzen, solange der Tastenweg existiert. Aufwand klein.
- [GIBT ES NICHT] Drehen mit Tastenkürzel (nur Dialog/90°-Befehl). Mit Dialog erfüllt 2.5.7 trotzdem.

---

## 3. Menüband per Tastatur

Gemessene Tab-Reihenfolge (e5.js, Präsentation, 140 Tab-Drücke):
Kopf (14 Stopps: Speichern, Rückgängig, Verlauf-Pfeil, Wiederholen, Drucken, Anpassen, Bibliothek, Titel, Bearbeiten, Vorschau, Befehle suchen, Claude, Hilfe, Exportieren) → Band: nur der aktive **Reiter** (roving) + «Werkzeugzeile einklappen» + **alle 43 Bandknöpfe einzeln** (Stopp 16–58) → Seitenbereich (fixieren, zuklappen, Reiter, Seitenkarten + «⋯» je Karte, Neue Folie, Sortieren, Breitengriff) → Werkzeugleiste (nur 1 Stopp, roving) → Fläche → danach (Bereiche rechts, Statusleiste) nie erreicht, siehe unten.
Bis zur Fläche braucht man 72 Tab-Drücke.

| Prüfpunkt | Ergebnis | |
|---|---|---|
| Reiter ←/→/Home/End, aktivieren beim Fokus | funktioniert (Start→Einfügen→Entwurf→Ende=Ansicht→Home) | gemessen, [TRÄGT] |
| role tablist/tab/tabpanel verbunden | Band, Seiten-Reiter, Bereiche: `aria-controls` zeigt auf `role=tabpanel` mit `aria-labelledby` | gemessen, [TRÄGT] |
| Roving tabindex Reiter | Band, Seitenleiste, Bereiche rechts: ja | gemessen, [TRÄGT] |
| Kontextreiter «Objekt» | im Reiterring (9 Tabs, Wrap korrekt), per ←/→ erreichbar | gemessen, [TRÄGT] |
| Pfeiltasten innerhalb des Band-Inhalts | **keine Wirkung** (→ ↓ ← bleiben auf «Ausschneiden») | gemessen |
| Alt allein | blendet Tastenhinweise ein (R N G K A S Ü W), Esc schliesst | gemessen, [TRÄGT]; `14h-band-tastenhinweise.js` |
| Alt+Umschalt+K | blendet nichts ein (Playwright-Kombination; Befehl `band.tastenhinweise` selbst funktioniert) | gemessen, Kombination vermutet browserabhängig |
| F6 / Strg+F6 (Bereichssprung) | **keine Wirkung**, Fokus bleibt | gemessen |
| Menüs mit Esc schliessen, Fokus zurück | Hilfe, Schnellzugriff, Verlauf, Einfügen-Optionen, Schriftgrösse, Schriftfarbe, Seitenkarte «⋯», Befehlsfeld, Rechtsklick: Esc schliesst, Fokus kehrt auf den Auslöser zurück | gemessen, [TRÄGT] |
| Dialog | `role=dialog aria-modal`, Hintergrund inert, Fokusfalle mit Umlauf, Esc, Fokus zurück auf Panel-Knopf | gemessen, [TRÄGT] |
| Rechtsklick-Menü per Tastatur | Umschalt+F10 und Menütaste öffnen es | gemessen, [TRÄGT] |
| Skip-Link | erster Tab frisch = «Zum Inhalt springen», Enter fokussiert die Hauptüberschrift der Ansicht | gemessen, [TRÄGT] |

**Befunde**
- [LÜCKE] Band-Inhalt hat 43 Tab-Stopps und keine Pfeiltasten-Navigation (WAI-ARIA Toolbar-Muster fehlt). Wen: Tastaturnutzende, Schalter-/Sprachsteuerung; jeder Zugriff auf die Fläche kostet bis 72 Tab-Drücke. Ursache: Band-Knöpfe (`14d-band-zeichner.js`) sind normale Buttons, nur Reiter sind roving (14d:539). Gleiches Muster: Kopfleiste (14 Stopps), Seitenkarten (je 2 Stopps). Lösung: je Bandgruppe `role="toolbar"` + `aria-label`, ein Stopp (roving `tabindex=-1`, ←/→ springt, Home/End); Seitenkarten-Liste `role="listbox"` oder Pfeil-Roving (11-seiten.js:511 hat schon Pfeile, Karten bleiben aber je ein Stopp). Aufwand gross (1–2 Tage, Rückbau von `data-tipp`-Fokus beachten), Risiko mittel (Alt-Tastenhinweise 14h greifen auf Knöpfe zu).
- [GIBT ES NICHT] F6-Bereichssprung (Kopf, Band, Seiten, Fläche, Bereiche, Status). Lösung: globaler `keydown` F6/Umschalt+F6 in `16-rahmen.js` (dort liegt schon `beiTaste`, Z. 663) mit Landmarkliste `header, #lw-band-o, #lw-seitenleiste, #lw-seiten, #lw-panel, #lw-status` (alle haben schon Landmark-Rolle bzw. ID), `tabindex=-1` + `focus()`. Aufwand klein (1–2 h), Risiko klein (F6 kollidiert nicht mit Textbearbeitung).
- [LÜCKE] 2.1.2/2.4.3 «Fokusfalle Fläche»: ist ein Objekt gewählt, wechselt Tab im Griff-Kasten nur zum nächsten Objekt der Seite und umläuft endlos (gemessen: Stopp 75–139 zyklisch); Bereiche rechts und Statusleiste sind so nicht erreichbar. Ausweg nur Esc (steht im `aria-label` «… Esc hebt die Auswahl auf», ein Bildschirmleser liest es beim Betreten) oder Umschalt+Tab. Ursache `13-objekte.js:1043-1055` (`Tab` → nächstes Objekt, `preventDefault`). Wen: Tastaturnutzende; formal «nutzer wird beraten» (2.1.2 erfüllt), aber unerwartet. Lösung: Tab verlässt das Objekt nach dem letzten (kein Umlauf, `alle.length` Ende → Fokus weitergeben), Objektwechsel per Strg+Tab oder Pfeile mit Umschalt. Aufwand klein, Risiko mittel (Mehrfachauswahl, LP-Zeichner hat eigene Tab-Logik).
- [LÜCKE] Fokus auf `.lw-rahmen` wählt das Objekt automatisch (gemessen Griff-Kasten erscheint) – Tab-Durchlauf durch Folien ändert damit die Auswahl (3.2.1 «bei Fokus keine Kontextänderung», vermutet Grenzfall).

---

## 4. Fokus sichtbar und nicht verdeckt (2.4.7, 2.4.11, 2.4.13)

Messung `e10.js` (computed style), Kontrast aus Pixelvergleich Fokus an/aus (`e25.js` + `fk.py`, Median über Ringpixel):

| Element | Ring | Kontrast Median | verdeckt? |
|---|---|---|---|
| Kopf Speichern 28x28 | outline 2px #E6D3B5, offset 1 | 5,7 | nein |
| Kopf Hilfe | 2px #E6D3B5, offset 2 | 4,3 | nein |
| Kopf Exportieren | 2px, offset 3 | 4,7 | nein |
| Kopf Befehle suchen | 2px + inset-Schatten | 4,9 | nein |
| Modus «Bearbeiten» (gewählt) | 2px #5C2028 offset -2 (innen) | 3,7 | nein |
| Band-Reiter Start/Einfügen | 2px, offset 2 | 4,9 / 4,8 | nein |
| Band Grossknopf | 2px, offset 1 | 5,9 | nein |
| Band Fett | 2px | 5,5 | nein |
| Band Schriftart (select) | 2px | 8,3 | nein |
| Band Schriftgrösse (Eingabe) | `outline:none`, Ring auf Umhüllung | 9,5 (sichtbar) | nein |
| Seitenkarte | 2px, offset 2 | 7,2 | nein |
| «⋯» auf gewählter Karte | 2px #5C2028 (dunkel auf Beige) | 5,1 | nein |
| «⋯» auf nicht gewählter Karte | 2px #E6D3B5 | 6,9 | nein |
| Werkzeugleiste links | 2px | 5,2 | nein |
| Bereichsreiter rechts | 2px | 7,0 | nein |
| Bereich-Select / Titel-Eingabe | 2px | 8,6 / 6,1 | nein |
| Zoomregler | 2px | 4,4 | nein |
| Ansicht-Knopf Status | 2px, offset 0 | 4,9 | nein |
| Rahmen in Fläche | **dashed 1,44px** #A3542D, offset 2,9 | 5,4 | nein |
| letzte Seitenkarte (Liste lang, 1440) | 2px | – | nein (Karte komplett sichtbar, Punkte in `lw-sl-mini`) |

Toasts (e11.js): `#lw-toasts` unten mittig (418,708–1022,794; bei 760 px: 190,700), `pointer-events:none`, überdeckt nur Seitenfläche, kein Bedienelement.
Bei 760/860 px: 110 Tab-Stopps, keiner ausserhalb des Viewports oder ohne Fläche (gemessen); eingeklappte Seitenleiste ist nicht tabbar.

**Befunde**
- [TRÄGT] Ein einheitlicher 2-px-Ring in hellem Beige (#E6D3B5, Hintergrund braun), auf hellen Flächen dunkelrot (#5C2028): Kontrast ≥ 3,7:1 in jedem gemessenen Fall (2.4.13 verlangt 3:1 und 2 px). Nichts wird von Kopf, Band, Statusleiste oder Toasts verdeckt (2.4.11).
- [LÜCKE gering] Fokus an Fläche-Rahmen: 1,44 px gestrichelt (skaliert mit Seitenzoom, bei 69 % noch dünner) unterschreitet 2 px (2.4.13, AAA). Ursache: `outline` in Seitenkoordinaten, `src/css` Regel für `.lw-rahmen:focus`. Lösung: `outline-width: calc(2px / var(--zoom))`. Aufwand klein, Risiko klein.
- [LÜCKE gering] `⋯`-Knopf (`lw-sl-mehr`) verdeckt an den 4 Ecken die Karte (elementFromPoint 3/9 = Karte), nur optisch wegen runder Ecke; kein Befund.

---

## 5. Tooltips und Hilfe

- Eigene Tooltips: `[data-tipp]::after` (`src/css/05-glas.css:113-124`), 103 Stück gemessen; `title` nur noch 7 (gelesen 02-ui.js:44 «sonst erscheinen zwei Blasen»).
- [TRÄGT] 1.4.13 «schliessbar»: Esc setzt `html.lw-tipp-aus` (`03-glas.js:115-118`); gemessen: nach Esc opacity 0/visibility hidden. «Beständig»: bleibt, solange Hover/Fokus. Tooltip erscheint auch bei `:focus-visible`.
- [LÜCKE] 1.4.13 «hoverbar»: `pointer-events:none` auf dem `::after`, Zeiger kann nicht auf den Tooltip wechseln, sie sind Namensschilder, kein Inhalt zum Lesen/Kopieren. Bei langen Sperrgründen (siehe 7) relevant. Aufwand mittel, Risiko klein.
- [LÜCKE, wichtig] **Tooltips im Band werden vom Band abgeschnitten.** `#lw-band-o-inhalt` hat `overflow:hidden` (gemessen, Rechteck 11,101–1418x84), der Tooltip startet 7 px unter dem Knopf. Rechnerisch beginnen 24 von 44 Tooltips des Start-Reiters unterhalb der Bandkante (Fett, Kursiv, Zwischenablage, Format übertragen …); Foto bestätigt: Hover auf «Doppelseiten» (grosser Knopf) und auf «Fett» zeigt nichts (`f-tipp-doppel.png`, `f-lp-tipp-fett.png`), Hover auf eine obere Reihe («Aufzählung») zeigt den Tooltip (`f-tipp-oben.png`). Wen: alle Mausnutzer; vor allem trifft es **gesperrte** Knöpfe, deren Grund nur im Tooltip steht (Punkt 7). Ursache: `data-tipp`-Tooltip ist ein Pseudoelement im Band-Container. Muster gleich in jeder Leiste mit `overflow:hidden`. Lösung: Band-Tooltips mit `data-tipp-lage="oben"` für Reihe 2/Grossknöpfe (wie Statusleiste, `19b-statusleiste.js` nutzt «oben»), oder `overflow:visible` für `#lw-band-o-inhalt` mit Beschneidung nur für horizontales Scrollen (`overflow-x:auto;overflow-y:visible` geht nicht), besser: ein einziger Tooltip als `position:fixed` Element in `#lw-menues`, gesteuert per `mouseover/focusin`. Aufwand mittel (3–4 h), Risiko mittel (alle `data-tipp`-Stellen).
- Hilfe (3.2.6): «?»-Knopf `#lw-kopf-hilfe` (`aria-label` «Hilfe und Optionen», `aria-haspopup=menu`) gemessen:

| Ansicht | vorhanden | x von links / Abstand vom rechten Rand |
|---|---|---|
| Bibliothek | ja | 897 / 511 px |
| Editor | ja | 1279 / 129 px |
| Vorschau Lernende | ja | 1186 / 222 px |
| Export | ja | 1390 / 18 px |
| Schau (Vollbild) | **nein** (Schau-Leiste hat Zurück/Weiter/Alle Folien/Zeiger/Stift/…/Schliessen, Foto `v-schau.png`; Hilfe-Knopf liegt unter `lw-schau-flaeche`) | – |
| PDF-Werkstatt | nicht gemessen | – |

- [WIDERSPRUCH] Der Knopf ist in jeder Ansicht im Kopf vorhanden (Reihenfolge Suche – Claude – ? stets gleich), steht aber je nach Ansicht an anderer Position, weil rechts davon unterschiedlich viele Knöpfe stehen (Bibliothek 511 px vom Rand, Export 18 px). 3.2.6 verlangt gleiche *relative* Reihenfolge, das ist erfüllt; die Verschiebung um 880 px ist Grenzfall. Lösung: Hilfe/Claude/Suche rechtsbündig verankern (`margin-left:auto` auf Gruppe) und Aktionsknöpfe (Neu/Übernehmen/Export) links davon. Aufwand klein, Risiko klein. [LÜCKE gering] in Schau fehlt Hilfe (vermutet akzeptabel im Vollbild; ein «?»-Knopf oder F1-Hinweis in der Schau-Leiste wäre nahe).

---

## 6. Statusmeldungen (4.1.3)

- `#lw-toasts` hat `aria-live="polite"`, jeder Toast `role="status"` (Hinweis/ok) bzw. `role="alert"` (Fehler) (`02-ui.js:101`); zusätzlich `#lw-ansage-alarm.lw-nur-leser role=alert`, `.lw-ns-zaehler role=status` aria-live polite, `#lw-vorschau-streifen role=status`. Gemessen (e11.js): Hinweis `status`, Fehler `alert`, Container `polite`.
- Formularfehler in Dialogen: `p.lw-fehlertext role=alert` (z. B. `60-bilder.js:353`, `84-diagramme.js:380`), Zähler/Stände `aria-live=polite` (gelesen).
- [TRÄGT] Toasts und Fehler korrekt ausgezeichnet.
- [LÜCKE gering] Doppelte Auszeichnung: Container `aria-live=polite` **und** Kind `role=alert`/`status` kann doppelt vorgelesen werden (vermutet, nicht mit Bildschirmleser geprüft). Lösung: Container ohne `aria-live`, Kinder behalten ihre Rolle. Aufwand klein, Risiko klein.
- [TRÄGT] Statuszeile («Gespeichert 21:27 · Seite 1 von 1») ist Text im `footer#lw-status`; nicht live. [LÜCKE gering] Speicherstatus «Nicht gespeichert»/«Gespeichert» ändert sich ohne Live-Region (vermutet, nur `16-rahmen.js:566` gelesen); Lösung `role="status"` auf den Speicherchip. Aufwand klein.

---

## 7. Gesperrte Befehle (`LW.befehl(...).aktiv` liefert Grund-Text)

Anzahl: von 372 Befehlen mit Titel sind im leeren Dokument 145 gesperrt (122 nicht versteckt), in Präsentation 147, im Lernpfad 168 (136 sichtbar). Gemessen e13.js.

Wo der Grund beim Nutzer ankommt (e14, e15, e16, e27; Lernpfad-Dossier, 14 Befehle):

| Befehl | Grund-Text | Band | Befehlsfeld ⌘K | Rechtsklick/Menü | Klick/Enter |
|---|---|---|---|---|---|
| seite.doppelseiten | «Im Lernpfad-Dossier bleiben die Seiten einzeln.» | `aria-disabled`, Grund nur in `data-tipp` (Tooltip abgeschnitten) | Zeile mit `aria-disabled`, `title`, `aria-description`; **Grund nicht als Text sichtbar** | – | Toast `status` mit Grund |
| fluss.einschalten | «… Seiten fest.» | wie oben | wie oben | – | Toast |
| seite.farbe | «Im Lernpfad-Dossier bestimmt das Design die Seite.» | wie oben | wie oben (Foto `f-befehlsfeld-lp.png`, Zeile sieht aus wie jede andere) | – | Toast (Befehlsfeld schliesst sich, Toast bleibt) |
| seite.wasserzeichen | gleich | wie oben | wie oben | – | Toast |
| text.fett | «Setze zuerst die Schreibmarke in einen Text.» | `aria-disabled`, `data-tipp` «Fett (⌘B) · Grund» | wie oben | – | Toast |
| absatz.seitenumbruch | «… Schreibmarke in einen Absatz.» | wie oben | wie oben | – | Toast |
| objekt.lage | «Wähle zuerst ein Objekt: Klicke es an …» | nicht im LP-Band (Reiter «Objekt» fehlt ohne Auswahl) | wie oben | Menüeintrag fehlt ohne Objekt | Toast |
| objekt.loeschen / ausrichten.links | gleicher Grund | nicht im Band ohne Auswahl | wie oben | Menü: Eintrag grau, `title` | Toast |
| tabelle.einfuegen | «Setze die Schreibmarke zuerst in einen Text.» | nicht im LP-Band | wie oben | – | Toast |
| vorlage.setzen, app.drucken | Gründe vorhanden | – | wie oben | – | Toast |
| folien.format (Dokument) | «gibt es nur bei Präsentationen» | – | im LP **aktiv** (nicht gesperrt) | – | – |
| Rechtsklick-Menü (Präsentation) | z. B. «Die Objekt-Ablage ist leer …» | – | – | graue Einträge, Grund **nur `title`**, kein `aria-description` | – |

Gemessene Sicht eines Bildschirmleser-Nutzers (Chrome Accessibility-Tree, `e27.js`):
- Band «Doppelseiten» gesperrt: role button, Name «Doppelseiten», **disabled=true, Beschreibung leer**.
- Band «Fett» gesperrt: Name «Fett», disabled, **Beschreibung leer**.
- Befehlsfeld-Zeile «Seitenfarbe …»: role option, disabled, **Beschreibung = Grund**.

**Befunde**
- [SYSTEMBRUCH] Der Grund hat drei Wege: Befehlsfeld = `title` + `aria-description` (`18-befehlsfeld.js:164`), Band = nur `data-tipp` (`14d-band-zeichner.js:420`, `tippVon` Z. 47), Rechtsklick-Menü/Formatvorlagen-Bereich = nur `title` (`13-objekte.js:1090`, `12c-nummerierung.js:419`). Nur Kopf-Knöpfe (`16-rahmen.js:39`) setzen `aria-description` mit. Wen: Bildschirmleser-Nutzende hören im Band nie, warum ein Knopf gesperrt ist; Tastaturnutzende sehen den Grund nur im Tooltip, der in der unteren Bandreihe abgeschnitten ist; Touch-Nutzende ohne Hover sehen ihn nur nach Tippen als Toast.
- [LÜCKE] 4.1.2/1.3.1: Gesperrte Band-Knöpfe ohne `aria-describedby`/`aria-description`. Lösung: in `14d-band-zeichner.js` bei `setzeAttr(b,'data-tipp',…)` (Z. 420) zusätzlich `setzeAttr(b,'aria-description', grund)` bzw. entferne es bei `grund===null`; im Menü (`ui.menu`, `02-ui.js` Eintrag mit `gesperrt`) `aria-description` ergänzen. Aufwand klein (1 h), Risiko klein.
- [LÜCKE] Befehlsfeld: Der Grund ist nur Hover-`title` und `aria-description`, sichtbar steht nichts; gesperrte Zeile sieht aus wie eine aktive (Foto). Lösung: zweite Zeile `<small class="lw-bf-grund">` mit `e.gesperrt` im Zeilen-Element (Z. 164), Zeile abdunkeln. Aufwand klein, Risiko klein.
- [TRÄGT] Fallback: Klick/Enter auf gesperrte Knöpfe, Menüeinträge und Befehlsfeld löst `LW.fuehreAus` aus → Toast (`role=status`) mit dem Grund (`00-kern.js:569-571`). Gemessen: «Im Lernpfad-Dossier bleiben die Seiten einzeln.» Gesperrte Knöpfe bleiben fokussierbar (aria-disabled statt disabled), gut.
- [TRÄGT] Gründe sind konkret formuliert (nicht «Geht nicht»); Fallback «Das geht gerade nicht.» (`14-band.js:238`, `14d:46`) nur wenn `aktiv` keinen String liefert.
- [WIDERSPRUCH] Bereiche (Panel): zeigen bei fehlender Auswahl Hinweistext statt gesperrter Knöpfe (`17-panel.js:96-103`); keine gesperrten Elemente gemessen. Kein Befund.

---

## 8. Bildschirmleser-Grundstruktur

(e20.js, Sichtbare Elemente je Ansicht)

| Ansicht | interaktiv | ohne zugänglichen Namen | nur `aria-label` (ohne Text) |
|---|---|---|---|
| Bibliothek | 10 | 0 | 2 |
| Editor | 130 | 0 | 31 |
| Vorschau Lernende | 58 | 0 | 25 |
| Export | 19 | 0 | 5 |

Landmarks Editor: `header#lw-kopf`, `nav#lw-pfad` (label «Pfad»), `main#lw-buehne`, `section#ansicht-editor` («Editor»), `aside#lw-seitenleiste` («Seiten, Gliederung und Ziele»), `aside#lw-panel` («Eigenschaften, Hinweise und Claude-Hilfen»), `footer#lw-status`. Bibliothek: `section` «Bibliothek», h1 «Bibliothek», h2 «Noch kein Dokument». Export: `aside` ohne `aria-label` (siehe unten). `lang="de-CH"`, `<title>` «T · Lernwerkzeug».
Überschriften Editor: h1 «T» (Dokumenttitel), h2 «Eigenschaften», h2 «Absatz», h2 «Folie 2», h2 «Dokument». Tablists: Bandreiter (8 Tabs), Seitenleiste (4), Bereiche (7), alle mit `aria-label`, `aria-controls` → `role=tabpanel` + `aria-labelledby`; kein Tab ausserhalb einer Tablist.

- [TRÄGT] Landmarks, Überschriftenreihenfolge (h1→h2), Skip-Link, Tabs/Tabpanels, 0 Elemente ohne Namen.
- [LÜCKE gering] Export-Ansicht: `aside` ohne `aria-label` (Landmark ohne Namen, 2.4.1/1.3.1). Lösung: `aria-label="Export-Optionen"` am `aside` in `40-export-pdf.js`/Export-Ansicht (Selektor `#ansicht-export aside`). Aufwand klein.
- [LÜCKE gering] Im Editor hat die Seitenfläche selbst keine Überschriftsstruktur ausser h2 «Folie 2» im Bereich; Folieninhalte sind Dokumentinhalt, keine UI. Kein Befund.
- [LÜCKE gering] Doppelte Namen: Bibliothekskarten «Mehr zu «T»» zweimal bei gleichnamigen Dokumenten (gemessen); Lösung: Name mit Art/Datum («Mehr zu «T», Präsentation»). Aufwand klein.
- [TRÄGT] Dialoge: `role=dialog aria-modal=true aria-labelledby`, Hintergrund inert.

---

## Kurzliste der Befunde nach Priorität (siehe Abschnitte)
1. Band-Tooltips von `overflow:hidden` abgeschnitten (24/44 im Start-Reiter) inkl. Sperrgrund [LÜCKE].
2. Sperrgrund im Band ohne `aria-description`, anders als Befehlsfeld/Kopf [SYSTEMBRUCH].
3. Befehlsfeld zeigt den Sperrgrund nicht sichtbar [LÜCKE].
4. 43 Tab-Stopps im Band, keine Pfeil-Navigation, kein F6 (72 Tab bis zur Fläche) [LÜCKE]/[GIBT ES NICHT].
5. Tab-Umlauf bei gewähltem Objekt in der Fläche [LÜCKE].
6. 5 Pfeil-Zusatzknöpfe, Kettenport, Anfasser, Zoomregler unter 24 px ohne Abstandsausnahme (2.5.8) [LÜCKE].
7. Hilfslinien nicht per Tastatur verschiebbar/einzeln löschbar [LÜCKE]; 4 Regler ohne Zahlenfeld [LÜCKE gering].
8. «?»-Knopf: überall im Kopf, aber 18–511 px vom Rand, in Schau fehlt er [WIDERSPRUCH].

## Fotos selbst angesehen
`f-doc.png`, `z-bib.png`, `f-rechtsklick.png`, `f-ctx-gesperrt.png`, `f-tab-760.png`, `f-befehlsfeld-lp.png`, `f-lp-tipp-fokus.png`, `f-lp-tipp-hover.png`, `f-lp-tipp-fett.png`, `f-tipp-doppel.png`, `f-tipp-oben.png`, `v-schau.png`.
Hinweis: Mit Playwright wurde kein Bildschirmleser eingesetzt; «vorgelesen» beruht auf dem Chrome-Accessibility-Tree (CDP `getPartialAXTree`).
