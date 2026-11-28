# Lernwerkzeug: Barrierefreiheit der Bedienoberfläche (WCAG 2.2 AA)

Stand: 27.11.2026. Grundlage: die Lesekopien in `lesekopie/` (nur gelesen, nichts geändert, nichts im Browser ausprobiert).
Jede Aussage trägt eine Marke:
- **gelesen** = steht so im Code (Datei:Zeile).
- **gerechnet** = mit python3 aus den Farbwerten berechnet. Bei halbtransparenten Glasflächen ist der Hintergrund eine **Schätzung**: Ich nehme den hellsten Lichtfleck des Raums (alle drei Stimmungen), rechne blur/saturate(180 %)/brightness(.78) und die Glasfarbe darüber. Das ist der schlechteste plausible Fall, nicht ein Messwert am Bildschirm.
- **vermutet** = aus dem Code abgeleitet, aber nicht im Browser bestätigt.

Dateien kurz: `geruest.html` (G), `js/02-ui.js` (UI), `js/03-glas.js` (GL), `js/14-band.js` (BA), `js/16-rahmen.js` (RA), `js/17-panel.js` (PA), `js/11-seiten.js` (SE), `js/18-befehlsfeld.js` (BF), `js/58-werkzeugleiste.js` (WL), `js/41-bibliothek-plus.js` (BP). CSS: `css/05-glas.css` (C05), `00-werte` (C00), `10-rahmen` (C10), `11-kopf` (C11), `20-teile` (C20), `31-band` (C31), `32-seitenleiste` (C32), `34-panel` (C34), `50-ansichten` (C50), `60-kern` (C60).

---

## A. Was schon gut ist (gelesen)

- `<html lang="de-CH">`, `<title>` wird bei Ansichts- und Dokumentwechsel nachgeführt (RA:49). Sprungmarke «Zur Seite springen» ist das erste Element (G:59).
- Landmarken vorhanden: `header`, `nav` (Pfad, Bereiche), `aside` mit Namen, `main`, `footer` (G:61–158). Bibliothek hat `h1`, Gruppen `h2` (BP:247, 315).
- Globaler Fokusrahmen `:focus-visible` 2 px Sand (C10:10); eigene Varianten auf Sandflächen in Bordeaux (C05:49, C20:203–211, C33:25). Kaum `outline:none` auf Bedienelementen; die zwei Ausnahmen (Textrahmen C40-seite:12–14, Tabellenzellen :57) haben eine eigene Anzeige bzw. die Schreibmarke.
- Reiter: roving tabindex, Pfeile, Home/End im Band (BA:522–546), Seitenleiste (SE:343–372), Panel (PA:130–142). Werkzeugleiste links: `toolbar`, vertikal, roving tabindex, `aria-keyshortcuts` (WL:112–137).
- Menüs: `role=menu`/`menuitem`, Fokus auf ersten Eintrag, Pfeile, Home/End, Esc, Fokus zurück zum Auslöser (UI:215–261); `aria-expanded` am Auslöser im Band (BA:107–125).
- Dialoge: `role=dialog`, `aria-modal`, `aria-labelledby` auf `h2`, Fokus hinein, Tab-Falle, Esc, Fokus zurück zum Auslöser (UI:130–176).
- Seitenleisten-Griffe: `role=separator`, `tabindex=0`, `aria-valuenow/min/max`, Pfeiltasten (GL:267–281). Ziehen von Seiten hat Tastatur-Ersatz (Alt+Pfeil, SE:449–455) und einen Sortierdialog mit Pfeilknöpfen (SE:325–330). Das erfüllt 2.5.7 (Ziehbewegungen).
- Drehregler Schriftgrösse: `role=slider`, `aria-valuetext`, Pfeile/Home/End/PageUp/PageDown, Plus/Minus-Knöpfe (BA:373–416).
- Symbolknöpfe tragen fast überall `aria-label`; `aria-pressed`/`aria-current`/`aria-selected` werden gepflegt (z. B. BA:581, SE:230, RA:15, 101).
- Fehlertexte in Dialogen mit `role=alert` (viele Module); Toasts mit Symbol, nicht nur Farbe (UI:92–93).
- «Bewegung reduzieren» und «Transparenz reduzieren» sind ausgebaut (C05:177–198); `LW.glas.ruhig()` schaltet auch JS-Animationen ab (GL:27, 233).
- Kontrast der Hauptpaare ist gut (siehe C, gerechnet).
- Zugeklappte Bereiche sind `visibility:hidden` und damit aus der Tab-Reihenfolge (C05:131, C31:28).

---

## B. Befunde

Reihenfolge: nach Wichtigkeit. Nr. 1–15 sind die wichtigsten (auch in der Kurzantwort), danach weitere.

### 1. Kein Reflow, Zoom schneidet unten ab — hoch
- **Beleg:** `css/10-rahmen.css:5–6`: `html{overflow:auto hidden}` und `body{overflow:hidden;min-width:1080px;min-height:620px}` (gelesen).
- **Wirkung:** Unter 1080 px Breite gibt es seitliches Scrollen (1.4.10 Reflow, bei 320 px nicht erfüllt; für den Editor mit Werkzeugleisten teils als «zweidimensionaler Inhalt» vertretbar, für Bibliothek, Dialoge und Export nicht). Schlimmer: Vertikal ist `hidden`. Bei 200 % Zoom auf einem 900 px hohen Fenster sind es etwa 450 CSS-px Höhe, der Body ist aber 620 px hoch. Die untere Leiste, Statuszeile und Zoomleiste lassen sich nicht erreichen (vermutet, aus dem CSS abgeleitet; nicht ausprobiert).
- **Fix:** `html{overflow:auto}` (beide Achsen), `body{overflow:visible}`; `#lw-app{min-height:620px}` statt `body`. Für schmale Fenster eine Regel `@media (max-width:900px)`, die Seitenbereiche standardmässig zuklappt (Logik gibt es: `klappeZu`) und das Band auf eine Zeile mit «Mehr» zwingt (gibt es: `ordne()`). Dialoge und Bibliothek sind schon `max-width:calc(100vw - 64px)`.
- **Aufwand:** mittel.

### 2. forced-colors und prefers-contrast fehlen; Auswahl nur über Hintergrund — hoch
- **Beleg:** `grep` in allen CSS-Dateien: kein `forced-colors`, kein `prefers-contrast` (gelesen). Aktive Zustände stehen nur als Hintergrundfläche: `#lw-schiene button[aria-current="page"]` (C11:57), `.lw-gleiter` (C05:93), `[aria-pressed="true"]` (C20:51), `.lw-sl-eintrag[aria-current="true"]` (C32:39), `.lw-band-knopf[aria-pressed="true"]` (C31:46). Im Windows-Kontrastmodus werden Hintergründe, `box-shadow` und `background-image` überschrieben bzw. entfernt (vermutet): Der aktive Reiter, die aktive Ansicht und gedrückte Knöpfe sehen dann wie die anderen aus. Auch Drehregler (SVG-`fill`/`stroke`, C31:81–85) kann seine Farben verlieren (vermutet).
- **Fix:** Ein Block am Ende von `05-glas.css`:
  ```css
  @media (forced-colors:active){
    .lw-gleiter{forced-color-adjust:none;background:Highlight}
    .lw-gleitet>.lw-angekommen,[aria-pressed="true"],[aria-current="page"],[aria-current="true"],[aria-selected="true"]{forced-color-adjust:none;background-color:Highlight;color:HighlightText}
    .lw-glas{border:1px solid CanvasText}
    .lw-dreh-bogen,.lw-dreh-knauf{stroke:Highlight;fill:Highlight}
  }
  @media (prefers-contrast:more){ :root{--linie:rgba(230,211,181,.85);--feld-linie:#E6D3B5;--text-3:#E6D3B5} .lw-glas{background-color:rgb(var(--innen))} }
  ```
  Tooltip `::after` und Fokusrahmen (`outline`) bleiben in forced-colors erhalten.
- **Aufwand:** mittel.

### 3. Befehlsfeld (⌘K): Combobox unvollständig — hoch
- **Beleg:** `js/18-befehlsfeld.js:47–49`: Eingabe hat `role=combobox`, `aria-expanded`, `aria-controls`, aber **kein `aria-activedescendant`** und **kein `aria-autocomplete`**. Optionen (`role=option`, Zeile 64) haben **keine `id`**. Die Pfeiltasten ändern nur `aria-selected` (Zeile 72–77). Ein Screenreader sagt deshalb die gewählte Option nicht an (gelesen; Wirkung vermutet). Gruppen-Überschriften sind `div`s direkt im `listbox` (Zeile 61, ungültiges Kind). «Nichts gefunden» (Zeile 58) und die Trefferzahl sind nicht angesagt. Das Fenster hat `role=dialog`, aber kein `aria-modal`.
- **Fix:** In `zeichne()`: jeder Option `id: 'lw-bf-o' + i` geben; in `markiere()`: `eingabe.setAttribute('aria-activedescendant', 'lw-bf-o' + gewaehlt)`. Eingabe: `aria-autocomplete="list"`. Gruppen-`div`: `role="presentation"` (oder Optionen in `role=group` mit `aria-labelledby`). `feld`: `aria-modal="true"`. Zähler/«Nichts gefunden» in ein verstecktes `role=status`-Element schreiben («12 Treffer»). Deaktivierte Option: `aria-disabled` hat sie schon, der Grund steht nur im `title` (Zeile 66): als `aria-description` oder sichtbarer Text ergänzen.
- **Aufwand:** klein.

### 4. Fokus geht verloren beim Ansichtswechsel und Zuklappen — mittel
- **Beleg:** `LW.oeffne` (RA:116–123) ruft `zeigeAnsicht('editor')` auf, setzt aber keinen Fokus; die angeklickte Karte (`.lw-karte-offen`) steckt danach in einer `hidden`-Ansicht (RA:12) → Fokus fällt auf `body` (vermutet). `LW.neu` setzt den Fokus richtig (RA:130). Auch `klappeZu()` ruft bewusst `blur()` (GL:249): Der Fokus landet auf `body`. Nach dem Wechsel Editor → Bibliothek gilt dasselbe.
- **Fix:** In `LW.zeigeAnsicht` (RA:8) am Ende: Wenn der Fokus in einer eben versteckten Ansicht war oder auf `body` steht, Fokus auf die Hauptüberschrift der neuen Ansicht (`h1`, mit `tabindex="-1"`) bzw. beim Editor auf `#lw-arbeitsflaeche` setzen. In `klappeZu()`: statt `blur()` den Fokus auf die Randzone-Taste (`zone.querySelector('button')`) setzen, wie es die Esc-Behandlung schon tut (GL:229).
- **Aufwand:** klein.

### 5. Sprungmarke führt in Bibliothek/Funktionen/Export ins Leere — mittel
- **Beleg:** `geruest.html:59` Ziel `#lw-arbeitsflaeche`; das liegt in `#ansicht-editor` (G:93), das ausserhalb des Editors `hidden` ist (RA:12). Kein JS-Handler für `.lw-sprung` (gelesen: `grep`). Zudem hat `#lw-arbeitsflaeche` ein `aria-label` auf einem `div` ohne Rolle (G:119): wird ignoriert (gelesen).
- **Fix:** Ziel auf `<main id="lw-buehne" tabindex="-1">` ändern (immer sichtbar) und Text «Zum Inhalt springen»; zusätzlich zweite Marke «Zur Seite springen» nur im Editor. `#lw-arbeitsflaeche` bekommt `role="region"` oder `role="group"`.
- **Aufwand:** klein.

### 6. Toasts: verschwinden zu schnell, ohne Pause; Aktionsknopf schwer erreichbar — mittel
- **Beleg:** `js/02-ui.js:105`: 3,5 s (ok/Hinweis), 7 s (Fehler), 12 s (mit Knöpfen). Keine Pause bei Hover oder Fokus, kein Schliessen-Knopf. Der Toast steht am Ende des DOM (`#lw-toasts`, G:164): Ein Tastaturnutzer erreicht «Rückgängig» (BP:49) erst nach allen anderen Tab-Stopps (vermutet). Mehrere Hinweise haben lange Sätze (z. B. «ist geschützt …», RA:195) → 3,5 s reichen nicht zum Lesen (2.2.1 Zeitbegrenzung, 3.3.1). Der Container hat `role=status` und das Kind nochmals `role=status/alert` (UI:92, G:164): doppelt verschachtelte Live-Regionen können doppelt vorgelesen werden (vermutet).
- **Fix:** `setTimeout(weg, …)` ersetzen durch eine Dauer von mindestens 5 s + 60 ms je Zeichen; bei `mouseenter`/`focusin` anhalten, bei `mouseleave`/`focusout` neu starten. Fehler-Toasts und solche mit Knöpfen: bleiben, bis man sie schliesst (kleiner Schliessen-Knopf `ui.symbolknopf('schliessen', …)`). Für «Rückgängig»: Tastenkürzel ⌘Z gilt schon, im Toast-Text nennen («Rückgängig mit ⌘Z»). Container `#lw-toasts` ohne eigene `role`, nur `aria-live="polite"`; Kinder `role=status`/`alert` ohne Verschachtelung (oder Container `aria-live` entfernen).
- **Aufwand:** klein.

### 7. Speicherstatus: zu geschwätzig, Fehler nicht dringend — mittel
- **Beleg:** `#lw-status-speicher` ist `role=status aria-live=polite` (G:148). `setzeSpeicher` löscht und schreibt den Inhalt bei jedem Zustandswechsel (RA:253–271). Beim Tippen läuft «Nicht gespeichert» → «Speichert …» → «Gespeichert 14:03» etwa alle 1,5 s nach jeder Tipppause (RA:309–316) → bei Screenreadern viele Ansagen (vermutet). Die Fehler («Nicht gespeichert: …», Konflikt) sind nur `polite` und tragen den Knopf «Erneut versuchen» im selben Bereich.
- **Fix:** `#lw-status-speicher` ohne `aria-live`. Stattdessen ein verstecktes `div#lw-ansage` (`role=status`) für «Gespeichert» (nur nach ⌘S, RA:373, und nach Fehlerbehebung) und ein `role=alert`-Element für `fehler` und `konflikt`. In `setzeSpeicher`: bei `zustand==='fehler'|'konflikt'` in das Alert-Element schreiben.
- **Aufwand:** klein.

### 8. Namensschilder (`data-tipp`) erfüllen 1.4.13 nicht — mittel
- **Beleg:** `css/05-glas.css:100–111`: Das Schild erscheint bei `:hover`/`:focus-visible` als `::after`, `pointer-events:none`. Es lässt sich nicht mit Esc schliessen, man kann den Mauszeiger nicht darauf bewegen, ohne dass es verschwindet (gelesen). Der Text ist meist gleich dem `aria-label`, die Pflicht ist daher schwächer, gilt aber formal.
- **Fix:** Ein Tastenhörer `document.addEventListener('keydown', e => { if (e.key==='Escape') document.body.classList.add('lw-tipp-aus'); })` und `pointermove/focusin` entfernt die Klasse wieder; CSS: `body.lw-tipp-aus [data-tipp]::after{opacity:0!important;visibility:hidden!important}`. Für «hoverable»: `pointer-events:auto` am `::after` plus unsichtbare Brücke (`::before`, 8 px) zwischen Knopf und Schild.
- **Aufwand:** klein.

### 9. Dialoge: Fokus auf zerstörerischer Aktion, Hintergrund nicht inert — mittel
- **Beleg:** `UI:166`: Erstes fokussiertes Element = erstes `input/select/textarea/button` im Inhalt, sonst `.lw-knopf--haupt` im Fuss. Bei `ui.frage` (UI:178–190) gibt es im Inhalt nur `<p>` → Fokus auf den Hauptknopf, bei «Endgültig löschen» (BP:64, RA:200) ist das der zerstörerische Knopf. Ein Druck auf Leertaste/Enter löscht (vermutet; `Enter` auf Knopf löst Klick aus). Hintergrund `#lw-app` bleibt erreichbar für Vorlesehilfen (nur `aria-modal`); `inert` fehlt (gelesen). Die Tab-Falle (UI:157) nimmt auch versteckte oder deaktivierte Elemente als erstes/letztes (`button` ohne `:not([disabled])`, ohne Sichtbarkeitsprüfung) → Fokus kann entweichen (vermutet).
- **Fix:** In `ui.dialog` Option `def.fokus` ('abbrechen'); `ui.frage` mit `jaArt === 'sperre'` setzt den Fokus auf «Abbrechen». Beim Öffnen `document.getElementById('lw-app').inert = true`, beim Schliessen (wenn `offen.length === 0`) zurück auf `false`. Fokusliste mit `:not([disabled]):not([hidden])` und `offsetParent !== null` filtern.
- **Aufwand:** klein.

### 10. Reiter und Tabpanels nicht sauber verknüpft — gering
- **Beleg:** Band-Reiter ohne `id` (BA:535), `#lw-band-inhalt` hat `role=tabpanel`, aber kein `aria-labelledby` (G:100; BA:458 setzt nur `aria-label`). Panel: Reiter ohne `id`, `#lw-panel-inhalt` (G:136) ohne `aria-labelledby` (PA:131). Seitenleiste: Das Feld «Gliederung» bekommt weder `role=tabpanel` noch `aria-labelledby` (SE:360, bewusst ausgenommen), obwohl der Reiter `aria-controls="lw-nav"` trägt. Panel-Reiter werden beim Wechsel komplett neu gebaut (PA:128–143): Der Fokus wird zwar wiederhergestellt, der Screenreader sieht aber ein neues Element.
- **Fix:** Reitern IDs (`lw-band-reiter-<id>`, `lw-panel-reiter-<id>`) geben, im Panel `aria-labelledby` auf den aktiven Reiter setzen (in `zeichneInhalt`/`zeichnePanel`); `#lw-nav` ebenfalls `role=tabpanel` + `aria-labelledby="lw-sl-reiter-gliederung"`. Im Panel Reiter nicht löschen, sondern nur `aria-selected`/`tabindex` umsetzen (wie `zeichneReiter` im Band).
- **Aufwand:** klein.

### 11. Menü-Auslöser ohne `aria-haspopup`/`aria-expanded`; Menü ohne Namen — gering
- **Beleg:** «Datei übernehmen» (RA:78–85), die Karten-Mehr-Knöpfe der einfachen Bibliothek (RA:168, kein `aria-haspopup`; die Version in BP:165 hat es) und die Seiten-Kontextmenüs rufen `ui.menu` ohne Zustandsattribute auf. `role=menu` hat keinen Namen (UI:225). Keine Zeicheneingabe zum Springen (Type-ahead) (gelesen).
- **Fix:** `ui.menu(x, y, eintraege, opt)`: Wenn `menuAusloeser` ein Knopf ist, in `ui.menu` selbst `aria-haspopup="menu"` und `aria-expanded` setzen/zurücksetzen (die Logik aus BA:107–125 und RA:349–353 dahin verschieben; dann können beide Kopien weg); `opt.name` → `aria-label` am Menü.
- **Aufwand:** klein.

### 12. Kontrast: Ränder und Griffe unter 3:1 — mittel (gerechnet, Schätzung)
Schlechtester plausibler Hintergrund siehe Tabelle C. Text-Paare sind in Ordnung; Probleme bei Nicht-Text:
- `--linie` (rgba Sand .46): **2.35–2.9:1** auf Glas (C00:43 behauptet «mindestens 3 : 1 auf Braun» → im ungünstigen Fall nicht erreicht; auf dem dunkelsten Hintergrund stimmt es). Betrifft Knopfränder, Schalter (C20:84), Hilfsrahmen. Bei Knöpfen mit Text unkritisch (Text trägt), beim **Schalter** (Aus-Zustand) und beim **Lehrer-/Chip-Rand** relevant.
- `--feld-linie` (.60) bei Eingabefeldern: 3.0–3.8:1 auf Glas, 4.4 im Dialog: knapp in Ordnung, am Rand bei `tisch`-Fläche (2.99).
- Griff-Strich (.5 Sand, C05:149): 2.5–3.1:1. Er wird bei Fokus voll Sand (C05:150), im Ruhezustand ist er das einzige Zeichen für ziehbare Kante.
- Werkzeugleiste links, aktiver Knopf: Sand `#E6D3B5` auf `var(--m3)` = **3.07–3.26:1** (C58:... `background-color:var(--m3)`); Symbol (≥3:1) gerade erfüllt, ändert sich mit der Stimmung.
- Drehregler-Bahn gegen Glas 1.35:1 (nur Hintergrund der Anzeige; Wert wird durch den Sandbogen 6.4:1 gezeigt): unkritisch.
- Papier-Inseln (`.lw-hell`): `--fokus-rahmen` `#BD9C6F` auf Weiss **2.58:1** (C00:114), wird in `59-kasten.css:7` für Rahmenfarbe genutzt (nicht Fokus); als Fokusrahmen wird `--fokus` `#8B5727` (6.0:1) verwendet: in Ordnung.
- **Fix:** `--linie: rgba(230,211,181,.62)` (ergibt ≈3.3–4:1, rechne vor dem Setzen kurz nach); Griffstrich auf `.75`; aktiver Werkzeug-Knopf: `background-color:var(--sand-aktiv);color:var(--auf-sand)` wie bei den anderen aktiven Knöpfen (9:1).
- **Aufwand:** klein.

### 13. Kleine Schrift und Pixel statt rem — mittel
- **Beleg (gelesen):** 10 px: Beschriftung der schmalen Schiene (C11:52). 11 px: Hinweis unter der Seitenliste (C32:63), Zählmarken (C20:98, C34:18), Werkzeug-Pille (C58:25). 11.5 px: Statuszeile, Tooltips, Meta-Zeilen der Karten (`--fs-klein`, 66 Verwendungen; C05:103; C00:60). Grundschrift 13 px. Alles in `px`; Feste Höhen (Band 50 px, Knöpfe 32 px, Statuszeile 22 px mit `overflow:hidden; white-space:nowrap`, C10:54) → bei grösserer Standardschrift des Browsers oder Textabstand-Überschreibung (1.4.12) wird abgeschnitten (vermutet).
- **Fix:** `--fs-klein:12px` (mindestens), Schiene `font-size:12px` (Beschriftungen kürzen oder nur Symbol mit Schild), Zählmarken 12 px. Mittelfristig `--fs` etc. in `rem` und Höhen als `min-height` in `em`; Statuszeile `min-height` statt `height`/`overflow:hidden`.
- **Aufwand:** mittel (px→rem: gross).

### 14. Zielgrösse: Griff 10 px, Lasche 5 px — gering bis mittel
- **Beleg:** `.lw-sb>.lw-griff{width:10px}` (C05:148), `.lw-lasche{width:5px}` (C05:159), Randzone 10 px (C05:155). 2.5.8 verlangt 24 × 24 CSS-px (oder Abstand). Statuszeilen-Knöpfe sind 18 px hoch (C11:73), erfüllen aber wegen 16 px Abstand die Ausnahme (gerechnet aus Masse; vermutet). Andere Knöpfe ≥ 24 (kleinster: `lw-band-rund--klein` 24 px, C31:52; Schiene, Band 32 px).
- **Fix:** `.lw-sb>.lw-griff{width:24px}` und `right:-12px`/`left:-12px` (der sichtbare Strich bleibt 3 px); `.lw-lasche{width:24px}` mit sichtbarem 5 px-Streifen als Hintergrundverlauf. Beides ist reine CSS-Änderung.
- **Aufwand:** klein.

### 15. Hintergrund bewegt sich ständig; Reduzieren nur über Systemeinstellung — mittel
- **Beleg:** `#lw-raum i{animation:lw-wandern 70s … infinite}` (C05:9); stoppt nur bei `prefers-reduced-motion` (C05:177–179) oder per interner Klasse `lw-ruhig`, die nur ein Testprogramm setzt (GL:24, `grep`: sonst nirgends). Dasselbe bei Transparenz: nur `prefers-reduced-transparency` (C05:190); `html.lw-deckend` wird von keinem Code gesetzt (gelesen, `grep`). Chrome unterstützt die Transparenz-Abfrage nicht überall (vermutet). 2.2.2 (Pause, Stopp, Ausblenden): sich bewegende Fläche > 5 s ohne Schalter.
- **Fix:** Im Hilfe-Menü (RA:332–353) zwei Schalter «Ruhiger Hintergrund» und «Deckende Flächen», die `lw-ruhig` bzw. `lw-deckend` auf `<html>` setzen und per `LW.ablage.merke` speichern; beim Start einlesen. Die Hilfsfunktionen gibt es schon (`G.ruhig`, `G.deckend`); bei `lw-deckend` einmal `G.pflege()` aufrufen.
- **Aufwand:** klein.

### 16. Überschriften und Landmarken — gering
- **Beleg (gelesen):** Im Editor gibt es keine `h1` (nur Bibliothek, Export, Funktionen); das Panel beginnt mit `h3` (PA:32) → Sprung von keiner Ebene auf 3. Der Dialog «Prüfen und exportieren» hat `h2` (Titel) und darin `h3` – in Ordnung. `aside#lw-leiste` heisst «Hauptnavigation», enthält aber ein `nav` «Bereiche» (G:77–82): ein `aside` ist eine Seitenleiste, nicht die Navigation; und `aside`s im Editor liegen in `main` (G:103, 130; Landmarken sollten oberste Ebene sein, vermutet). Der `section`-Name «Editor» ist doppelt zum Fensterteil.
- **Fix:** `<h1 class="lw-nur-leser" id="lw-editor-titel">` im Editor mit dem Dokumenttitel (RA:`zeichnePfad`), Panel-Kacheln auf `h2`; `#lw-leiste` als `<nav aria-label="Hauptnavigation">` (inneres `nav` wird `div role=group`); Seitenleiste und Panel `aria-label` behalten, `aside` auf `div role="complementary"` nicht nötig, sondern ausserhalb `main` verschieben (grösserer Umbau): Besser nur Namen prüfen.
- **Aufwand:** klein bis mittel.

### 17. Seitenkarten, Bibliothek: Kleinigkeiten — gering
- Seitenliste (`#lw-seitenliste`) ist ein `div` mit `button`s, ohne Listensemantik (SE:122–131): ein Screenreader weiss nicht «Eintrag 3 von 12». Fix: `role="list"` am Container, `role="listitem"` ums Button (oder Buttons `aria-posinset/setsize`; `aria-label` nennt die Nummer schon).
- `aria-current="true"` auf der Seitenkarte und `data-gewaehlt` (Mehrfachauswahl) wird nur in den `aria-label`-Text geschrieben (SE:126, 232): Der Text wird beim Auswahlwechsel nachgeführt, aber es gibt kein `aria-selected`. Gelesen. Fix: `aria-pressed` oder besser Listbox-Muster mit `aria-selected`.
- Fehler beim Formular «Kopie für neue Klasse»: `aria-invalid="true"` und Fokus, **aber kein Fehlertext** (BP:114) → 3.3.1 Fehler erkennen. Fix: `el('p', {class:'lw-fehlertext', role:'alert', text:'Bitte eine Klasse eintragen.'})` einfügen und per `aria-describedby` verknüpfen.
- Karten: `title: 'Mehr'` (RA:168) ist unnötig neben `aria-label`; Speicherort-Hinweis steht nur im `title` (RA:276, BP:250) → für Tastatur/Touch nicht erreichbar. Fix: als sichtbaren Text oder `aria-describedby`.
- Deaktivierte Knöpfe (`aria-disabled`) nennen ihren Grund nur als `title` bzw. `data-tipp` (BA:579, PA:177, UI:231). Vorlesehilfen lesen `title` je nach Gerät nicht. Fix: Grund als `aria-description` (oder `aria-describedby` auf ein verstecktes `span`) mitgeben.
- **Aufwand:** klein.

### 18. Schwebeleiste an der Markierung — gering
- `role=toolbar` ohne Pfeiltasten-Steuerung, alle Knöpfe tabbar (PA:289–296); verschwindet bei Auswahländerung (PA:311). Die gleichen Funktionen stehen im Band → Ausweg vorhanden. Fix: roving tabindex wie bei der Werkzeugleiste (WL:129–137) oder Leiste als `aria-hidden`/`inert` markieren, da doppelt.
- **Aufwand:** klein.

### 19. Seitenbereiche: kleine Unstimmigkeiten — gering
- `aria-label` «Linken Bereich fixieren» + `aria-pressed`, Schild wechselt zu «Fixierung lösen» (GL:211–212): Name und Schild stimmen nicht überein. Fix: festen Namen «Bereich fixiert» ohne Verb, nur `aria-pressed`; Schild gleich.
- Mit `fix=false` öffnet das reine Berühren der 10 px-Zone den Bereich (GL:223): ok für Maus, Tastatur über Lasche. Gelesen, in Ordnung.
- `griff`: Pfeil rechts macht den linken Bereich breiter, den rechten schmaler (GL:278–280 mit `richtung`): nachvollziehbar, aber ohne Ansage; `aria-valuetext` («Breite 210 Pixel») fehlt. Fix: `griff.setAttribute('aria-valuetext', b + ' Pixel')` in `setze()`.
- **Aufwand:** klein.

### 20. Statuszeile: Ansage der Auswahl — gering
- `#lw-status-auswahl` («Seite 3 von 12 · Tabelle») ist nicht live (G:149), gut so (sonst zu viel). Aber der Seitenwechsel wird nirgends angesagt (nur `aria-current` in der Liste). Fix: beim Wechsel der Seite per Tastatur (`seiten-wahl`) ein `polite`-Hilfsfeld «Seite 4 von 12» beschreiben.
- **Aufwand:** klein.

---

## C. Kontrast-Rechnung (gerechnet; Hintergrund = Schätzung)

Verfahren: hellster Lichtfleck der drei Stimmungen (`--m1..m4`, C00:96–102) → blur ignoriert → `saturate(180 %)` → `brightness(.78)` (C05:32–33) → Glasfarbe darüber (innen `#4A2F24` 60 %, aussen `#3D1F12` 50 %, vorn 84 %, Fenster 90 %, Tisch 38 %). Der Ergebnis-Hintergrund ist im schlechtesten Fall z. B. innen60 = rgb(110,56,22), Tisch38 = rgb(131,61,14). Am dunkelsten Hintergrund (Raum-Grund) sind alle Werte besser (Text ≈ 9.5–11:1).

| Paar | Schlechtester Fall | Mindestwert | Urteil |
|---|---|---|---|
| Text `#E6D3B5` auf Glas innen60 | 6.38:1 | 4.5 | gut |
| Text auf Glas aussen50 (Kopf, Statuszeile) | 6.61:1 | 4.5 | gut |
| Text auf Tisch38 (hinter dem Blatt) | 5.45:1 | 4.5 | gut |
| `--text-3` `#D6C2A3` (leise Texte) auf innen60 | 5.38:1 | 4.5 | gut |
| `--text-3` auf Tisch38 | 4.60:1 | 4.5 | knapp |
| `--text-3` auf Kachel (7 % Weiss über innen60) | 4.46:1 | 4.5 | **knapp darunter** (gering; z. B. `.lw-text-leise` im Panel, `lw-karte-meta` C50:38) |
| Text auf Kachel | 5.29:1 | 4.5 | gut |
| Hauptknopf/Sandflächen `#3D1F12` auf Sand 86–92 % | 7.96–9.09:1 | 4.5 | gut |
| Tooltip `#3D1F12` auf `#E6D3B5` | 10.23:1 | 4.5 | gut |
| Zählmarke/Fehler-Toast `#F2E6D0` auf Bordeaux `#5C2028` | 10.05:1 | 4.5 | gut |
| Sperre `#FFD9CF` auf `rgba(92,32,40,.62)` über Glas | 8.59:1 | 4.5 | gut |
| Hinweis `#F3DDB0` auf Hinweis-Kachel | 5.82:1 | 4.5 | gut |
| Eingabe: Text / Platzhalter auf Feld | 8.44 / 7.12:1 | 4.5 | gut |
| Fokusrahmen Sand auf Glas | 5.45–9.46:1 | 3 | gut |
| Fokusrahmen Bordeaux `#5C2028` auf Sandfläche | 7.37–7.55:1 | 3 | gut |
| Eingabefeld-Rand (`--feld-linie` .60) gegen Umgebung | 3.36 (innen), 2.99 (Tisch), 4.39 (Fenster) | 3 | knapp / **2.99 Tisch** |
| `--linie` (.46), Knopf-, Schalter-Ränder | 2.35–2.90 | 3 | **darunter** (siehe Befund 12) |
| Griff-Strich im Ruhezustand | 2.52–3.11 | 3 | **darunter** |
| Aktiver Werkzeugknopf links: Sand auf `--m3` | 3.07–3.26 | 3 | knapp |
| Papier: `--fokus` `#8B5727` auf Weiss | 6.02:1 | 3 | gut |
| Papier: `--akzent-rahmen` `#BA7F62` auf Weiss | 3.33:1 | 3 | knapp |
| Papier: `--fokus-rahmen` `#BD9C6F` auf Weiss | 2.58:1 | 3 | **darunter** (nur Kastenrand, nicht Fokus) |
| Ausgeschaltet (`--t-aus`, 70 %) | 3.5–4.6:1 | – | ausgenommen (inaktiv, 1.4.3) |

Hinweis: Die Rechnung gilt für den einen hellsten Fleck unter einer Fläche. Weil das Glas dabei mit Unschärfe 9–28 px arbeitet, liegt der Durchschnitt unter einem Textstück näher an den besseren Werten; die Schätzung ist daher eher vorsichtig.

---

## D. Prüfpunkte der Aufgabe, Kurzurteil

| Punkt | Urteil |
|---|---|
| Reiter-Tastatur | Pfeile/Home/End, roving tabindex: erfüllt (Band, Seitenleiste, Panel). Mängel bei IDs/`aria-labelledby` (Befund 10). |
| Menüs | Fokus hinein, Pfeile, Esc, zurück zum Auslöser: erfüllt. Auslöser teils ohne `aria-haspopup` (11). |
| Dialoge | Falle, Esc, Rückgabe des Fokus, `aria-modal`, Titel: erfüllt. Hauptknopf als Startfokus bei Löschen, kein `inert` (9). |
| Befehlsfeld | Combobox-Muster unvollständig (3). |
| Bibliothekskarten | `button` in `article`, Mehr-Knopf mit Namen: gut. Kontextmenü nur zusätzlich, Tastatur über Mehr-Knopf. |
| Seitenkarten | Pfeile, Shift-Bereich, Alt-Pfeil verschieben: sehr gut. Kein Listenmuster (17). |
| Trenner (Griffe) | `separator` mit Wert und Tasten: gut; Zielgrösse (14). |
| Fokus sichtbar | Überall vorhanden und kontrastreich (C). Ausnahme: im Kontrastmodus ungeprüft (2). |
| Namen/Rollen | Symbolknöpfe durchgehend benannt (Stichprobe in G, BA, UI, RA, PA, WL, BP). Keine unbenannten gefunden. |
| Live-Rückmeldungen | Toasts, Statuszeile, Dialogfehler vorhanden; Feinschliff nötig (6, 7). |
| Zielgrössen | Bis auf Griff und Lasche ≥ 24 px oder mit Abstand. |
| Schrift < 12 px | 10 px, 11 px, 11.5 px an mehreren Stellen (13). |
| Reflow/Zoom | Nicht erfüllt (1). |
| reduced-motion | Erfüllt (auch JS). Kein Schalter in der App (15). |
| prefers-contrast / forced-colors | Fehlt (2). |
| reduced-transparency | Nur Media-Query, kein Schalter (15). |
| `lang`, Titel, Sprungmarke, Landmarken, Überschriften | `lang` und Titel gut; Sprungmarke eingeschränkt (5); Überschriften im Editor lückenhaft (16). |

## E. Nicht geprüft / Grenzen

- Nichts im Browser ausprobiert, kein Screenreader, keine Messung am Bildschirm. Alle «vermutet»-Punkte sollten vor dem Umbau kurz mit VoiceOver (Safari/Chrome) und Tastatur bestätigt werden.
- Nicht gelesen: übrige Module (Dialoge der Bausteine, Zeichnen, Vorlesen usw.) und der erzeugte Dokumentinhalt (nicht Teil dieses Auftrags).
- Die Datei `docs/KONTRAST-MESSUNG.md` (in `00-werte.css` erwähnt) liegt nicht in der Lesekopie; meine Rechnung ist unabhängig davon.
