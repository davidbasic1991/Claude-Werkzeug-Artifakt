# Lernwerkzeug: Aussehen, Design-System und Geschmeidigkeit

Teil 3 der Überarbeitung. Nur gelesen und gezählt, nichts am Code geändert.
Grundlage: `lesekopie/` (53 CSS-Module, 2759 Zeilen; `js/03-glas.js`, `js/02-ui.js`, Stellen im JS mit Stil-Zuweisungen, `geruest.html`).
Die Gestaltungsrichtung (dunkles Braun, Glas, Sand/Creme, Inter) bleibt. Alles unten ist Verfeinerung.

## 0. Wie ich Aussagen kennzeichne

- **gelesen**: steht so im Code, Datei:Zeile angegeben.
- **gezählt**: mit grep/wc über die Lesekopie gezählt. Zahlen sind grob (±5 %), weil Selektorlisten und Kurzschrift mitzählen.
- **vermutet**: aus dem Code geschlossen, nicht im Browser gemessen. Vor dem Umbau mit DevTools (Performance, Rendering) prüfen.
- **gerechnet**: einfache Rechnung von mir (Breiten, Kontrast), nicht mit einem Werkzeug geprüft.

Nicht gemacht: nichts im Browser angeschaut, keine Bilder verglichen, keine Zeitmessung. Alle Leistungsaussagen sind darum «vermutet».

Nicht als Fehler gezählt: das Papier (`.lw-seite`, `.lw-hell`, Dossier `59-lp-zeichner.css`, Bühne `#lw-schau`, schwebendes Fenster `#lw-fm`) hat absichtlich eigene helle Werte und feste Hex-Farben (00-werte.css:104-126, 60-kern.css:127-129, 70-notizen-plus.css:16-20). Das sind keine Lücken im Design-System.

---

## 1. Tokens: was es gibt, wo feste Werte stehen

### 1.1 Vorhanden (gelesen, 00-werte.css:15-97, 20-teile.css:9-20)

| Kategorie | Tokens |
|---|---|
| Farben Glas | `--aussen`, `--innen`, `--sand` als R,G,B-Tripel; `--deck-*` (6 Deckkräfte); `--sand-knopf/-leiste/-aktiv`; `--kachel`, `--tief`, `--ring`, `--glanz`, `--trennstrich(-quer)` |
| Farben Rolle | `--text`, `--text-2`, `--text-3`, `--akzent`, `--auswahl`, `--fokus`, `--sperre(-f)`, `--hinweis(-f)`, `--ok(-f)`, `--feld(-rand/-linie)`, `--linie(-leise)`, `--flaeche-erhoeht`, `--bordeaux`, `--auf-sand`, `--auf-bordeaux` |
| Abstände | `--a1..a12` (4, 8, 12, 16, 20, 24, 32, 40, 48 px), `--abstand` 8 px |
| Radien | `--r1` 10, `--r2` 14, `--r3` 18, `--r-pille` 99, `--r-karte` 18, `--r-platte` 26, `--r-kapsel` 36, `--r-fenster` 36 |
| Schrift | `--schrift`, `--fs/-klein/-lead/-titel`, `--lh/-klein/-lead/-titel`, `--fett-grund` 500, `--fett-titel` 700 |
| Masse | `--kopf-h` 46, `--status-h` 22, `--knopf-h` 32, `--knopf-klein-h` 28 |
| Tiefe | `--tiefe-1/2/3`, `--dicke`, `--schatten-karte/-seite/-menue/-dialog/-toast` |
| Bewegung | `--gleit`, `--feder`, `--weich`; `--dauer` 450 ms, `--dauer-feder` 650 ms, `--dauer-bereich` 650 ms |
| Papier-Welt | `.lw-seite,.lw-hell` überschreibt alle Rollen-Tokens (00-werte.css:107-126) |
| Bauteil-Hilfswerte | `--t-*` in 20-teile.css:9-29 (Feldschatten, Hauptknopf, «an»-Zustand, Pfeil) |

Gezählt: 115 verschiedene Token-Namen in 00-werte.css, rund 2222 `var(--…)`-Verwendungen im CSS. Das System wird also breit benutzt.

### 1.2 Tokens, die es nicht gibt, obwohl sie gebraucht werden

| Lücke | Beleg | Stand |
|---|---|---|
| **z-index** | kein Token | gezählt: 24 verschiedene Werte (-1 bis 90, dazu 2147483000), ca. 48 Stellen. Ebenen: `#lw-dialoge` 50, `#lw-menues` 70, `#lw-toasts` 80, `.lw-sprung` 90 (10-rahmen.css:21,60-63); `.lw-sb.lw-frei` 30/32 (05-glas.css:122,126); Schwebeleiste 40, Suchleiste 45, Vorlesen 44, Zuschnittleiste 60, Namensschild 60 |
| **Dauer** | nur 3 Tokens, zwei davon gleich | gezählt: ca. 16 verschiedene Literal-Dauern (.18, .2, .3, .35, .4, .45, .5, .55, .6, .7, .75, .8 s, 900 ms, 1500 ms, 2.4 s, 70 s) neben `--dauer` (17 Stellen). `--dauer-bereich` ungenutzt, `--weich` ungenutzt (gezählt: 0 Treffer) |
| **Schatten für Knöpfe** | `0 3px 8px rgba(0,0,0,.35)` steht wörtlich in `--t-an-rand` (20-teile.css:14), 05-glas.css:141, 31-band.css:46, 58-werkzeugleiste.css:8 | gezählt: `rgba(0,0,0,.35)` 7×, `.28` 4×, `.7` 3×, `.6` 3× |
| **Symbolgrössen** | `.lw-sym` 18 px Grundwert (10-rahmen.css:12), dazu `--gross` 20, `--schiene` 23, `--klein` 14 | gezählt: in Modulen zusätzlich 11, 12, 15, 16, 22–28 px, 3 Stellen mit 32/36 px |
| **Höhen von Bedienelementen** | nur `--knopf-h` 32 und `--knopf-klein-h` 28 | gezählt: Höhen 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 42, 44 px für Knöpfe, Felder, Zeilen, Abzeichen |
| **Dialogbreiten** | keine | gezählt in `js/`: ca. 20 verschiedene `breite:`-Werte (420 bis 1240), Häufigste 520 (23×), 560, 480, 640 |
| **Magische Abstände zu Leisten** | keine | `.lw-zone--links{top:62px;bottom:34px}` (05-glas.css:157-158), Toast `calc(var(--status-h) + 78px)` (10-rahmen.css:64), Zuschnittleiste `+ 74px` (90-bilder.css:37), Vorlesen `-100% - 58px` (89-vorlesen.css:11), Zeichnen-Palette `bottom:64px`, Kommentare `304px/268px` (84-kommentare.css:7,13). Sie hängen alle an der Höhe der unteren Leiste (38 px + 12 px) und der Kopfleiste, ohne dass das irgendwo als Wert steht |

### 1.3 Feste Werte statt Tokens (gezählt)

- **Hex-Farben ausserhalb 00-werte.css: 135.** Davon Papier, Dossier, Bühne oder Führungslinien (gewollt): 59-lp-zeichner 50, 60-kern 42 (Papier, Bühne, Fassungsrand), 13b-fuehrungslinien 11 (Magenta), 97-medien 9, 40-seite 8. Echte Oberflächen-Hex bleiben wenige (05-glas, 96-bewegung, 98-zeichnen, 99-aufnahme, 94-master: je 1–4). **Die Oberfläche ist beim Hex sauber.**
- **`rgba(...)`-Literale ausserhalb 00-werte.css: 55.** Häufig: `rgba(255,255,255,.07/.12/.14/.18)` (zusammen ca. 15), `rgba(var(--sand),x)` mit 15 verschiedenen Stufen (.08 bis .96), `rgba(92,32,40,x)` mit 4 Stufen (.45, .50, .62, .75), `#E6D3B5` wörtlich 11× und `rgba(230,211,181,x)` 4× (05-glas.css:149, 10-rahmen.css:31) statt `--sand-farbe`.
- **Radien als Zahl: ca. 25 Stellen** (2, 3, 4, 5, 6, 9, 10, 32 px). Bei `50%` (21×) ist das richtig (Kreis).
- **px-Abstände in padding/margin/gap: ca. 330 Stellen, 30 verschiedene Werte.** Auf dem 4-px-Raster liegen nur 4, 8, 12, 16, 20, 24, 32. Ausserhalb: 1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14 px (zusammen ca. 200 Stellen; 2 px 42×, 6 px 41×, 3 px 28×, 10 px 23×, 5 px 21×, 7 px 15×).
- **Schriftgrössen als Zahl:** 12 px (10×), 14 px (9×), 11 px (5×), 12.5 px (4×), 15 px (2×), 10 px (2×), je 1× 11.5, 13, 16 px. Dazu Zeilenhöhen als Zahl: 16 px (6×), 20 px (4×), 18 px (3×), 14 px (3×), 22 px (2×).

Auffällige Stellen:
- `34-panel.css:47`, `05-glas.css:62`: `font-size:12.5px;line-height:18px` für Kachelüberschriften, statt Token. Ebenso 11-kopf.css:13 (Pfad), 32-seitenleiste.css:33 (Seitentitel).
- `20-teile.css:137`: Dialog `gap:14px; padding:20px 24px`, daneben überall `--a4` (16 px). 14 px ist ein Einzelwert.
- `59-lp-einfuegen.css:2-17`: fast nur Literale (12 px, 8 px, 6 px, 4 px, 10 px) in einem sonst token-treuen Dialogsatz.
- `59-kasten.css:3,39`: `var(--r-m,6px)`. **`--r-m` ist nirgends definiert** (gezählt), es gilt immer der Rückfallwert 6 px.
- `--r3`, `--dauer-bereich`, `--weich`, `--schiene-b`, `--seitenleiste-b`, `--panel-b` sind definiert und **nie benutzt** (gezählt). Die Breiten stehen stattdessen im Gerüst als `style="--b:70px"` (geruest.html:77,103,130) und in 03-glas.js:309-311.
- `@keyframes lw-ein` und `lw-hoch` (10-rahmen.css:74-75): keine `animation:`-Regel benutzt sie (gezählt).

**Vorschlag 1.A (Tokens ergänzen), Aufwand klein, Risiko klein.** In 00-werte.css einfügen, ohne bestehende Werte zu ändern:
```
--z-seite:2; --z-platte:30; --z-schwebe:40; --z-fenster:50; --z-menue:70; --z-toast:80; --z-sprung:90;
--t-schnell:160ms; --t-mittel:280ms; --t-lang:450ms; --t-feder:650ms;   /* statt 16 Einzelwerte */
--zoomleiste-h:38px; --zoomleiste-rand:12px; --kopf-ab:62px; --status-ab:34px;   /* Wurzel der magischen Zahlen */
--schatten-knopf:0 3px 8px rgba(0,0,0,.35);
--sym-s:14px; --sym-m:16px; --sym-l:20px;
--h-s:26px; --h-m:30px; --h-l:36px;     /* neben --knopf-h 32 und --knopf-klein-h 28 */
```
Danach die Stellen schrittweise umstellen (zuerst nur Wert gleich, Aussehen bleibt). Das Aussehen ändert sich erst, wenn man bewusst Werte zusammenlegt (siehe 2).

---

## 2. Schriftskala und Abstandsraster

### 2.1 Gezählt (Oberfläche, ohne Papier und Dossier)

| Grösse | Token / Literal |
|---|---|
| Schriftgrössen | Tokens 11.5 / 13 / 14 / 18 px (125 Verwendungen). Daneben Literale 10, 11, 12, 12.5, 15, 16 px. **Zusammen 10 verschiedene px-Grössen in der Oberfläche**, dazu `clamp(12px,8.4cqw,15px)` in der breiten Schiene (11-kopf.css:63) |
| Zeilenhöhen | Tokens 15 / 18 / 20 / 24, dazu Literale 12, 13, 14, 16, 18, 20, 22 px und Faktoren 1, 1.25, 1.3, 1.4, 1.5 |
| Gewichte | 400, 500, 600, **650**, 700 (5 Stufen). 700: 47× wörtlich + 37× `--fett-titel`; 600: 41×; 500: 27× + 9× `--fett-grund`; **650: 10×** (Hauptknöpfe, Sprunglink, Statusknopf) |
| Radien | 7 Stufen (10, 14, 18, 26, 32/36, 99, 50 %), dazu 25 Literale |
| Abstände | 9 Token-Stufen (549 Verwendungen) plus 30 Literalwerte (ca. 330 Verwendungen) |

### 2.2 Was sich zusammenlegen liesse

**Schrift.** Die Oberfläche braucht vier Stufen und eine Sonderstufe:
- 11.5 px (klein), 13 px (Grund), 14 px (lead), 18 px (Titel) bleiben.
- 12 px und 12.5 px (zusammen 14 Stellen) auf `--fs-klein` (11.5) **oder** eine neue Stufe `--fs-mittel:12.5px` legen. Heute gibt es 11, 11.5, 12 und 12.5 nebeneinander. Das Auge sieht den Unterschied kaum, aber Spaltenränder wackeln. Empfehlung: 11 → 11.5, 12 → 12.5, ergibt zwei Stufen `--fs-klein` und `--fs-mittel`.
- 10 px (Schiene schmal, 11-kopf.css:52 und `.lw-lineal-zahl`) ist die Sonderstufe «Beschriftung unter Symbol». Als `--fs-mini:10px` benennen.
- 15 px, 16 px (Befehlsfeld-Eingabe, 20-teile.css:173; Pfad 12.5) auf 14 oder 18.
- Gewicht 650 auf 600 oder 700 legen. Inter ist eine variable Schrift (00-werte.css:6), 650 «geht», ist aber eine Stufe, die man nur im Quelltext sieht. Ein Hauptknopf mit 600 wirkt fast gleich.
- Zeilenhöhen: auf die vier Tokens zurück. Wo Literale stehen (16, 18, 20 px), gehört das jeweils zur nächsten Grösse (12 px → `--lh-klein` 15; 14 px → `--lh` 18 oder `--lh-lead` 20).

**Abstand.** Vorschlag: zusätzlich zum 4-px-Raster ein Halbraster `--a0:2px; --a05:6px; --a15:10px` (nur diese drei), alles andere auf Raster rücken. Heute: 3 px → 4 px (28 Stellen), 5 px → 4 oder 6 (21), 7 px → 8 (15), 9 px → 8 oder 10 (8), 13/14 px → 12 oder 16 (14). Das sind kleine Verschiebungen von 1 px, die man im Auge nicht sieht, aber die Zeilen fluchten besser.

**Radien.** `--r3` löschen (identisch mit `--r-karte`), `--r-fenster` und `--r-kapsel` (beide 36) zu einem Namen. 4, 5, 6 px auf `--r0:6px` (Kleinteile wie `kbd`, Griffe), 9–10 px auf `--r1`. `.lw-logo` (11-kopf: 9 px) und Werkzeugleiste (58-werkzeugleiste.css:5 `border-radius:10px`) auf `--r1`.

**Aufwand klein bis mittel, Risiko klein bis mittel.** Jede Zusammenlegung verschiebt Texte um 0,5 px: `#lw-schiene` (10 px, Beschriftung unter Symbol) und das Band mit der Mess-Logik für «Mehr» (14-band.js, `lw-band--mess`) sind empfindlich für Breitenänderungen. Reihenfolge: erst Tokens benennen (Werte gleich), dann pro Modul vergleichen. Prüfen: Band bei 1080 px Breite, Schiene breit/schmal, Statuszeile.

---

## 3. Bauteile: Varianten und Abweichungen vom Kern

Der Kern (`20-teile.css`) ist gut gebaut: ein Knopf (32 px, Pille), ein Symbolknopf (32 px, rund), Feld (30 px, Pille), Schalter, Umschalter, Reiter, Hinweis, Dialog, Menü, Toast. Die Module halten sich meist an die Variablen. Abweichungen (gelesen/gezählt):

### 3.1 Abzeichen, Pillen, Chips
| Bauteil | Höhe / Schrift | Beleg |
|---|---|---|
| `.lw-zaehlmarke` | 18 px, 11 px | 20-teile.css:98 |
| `.lw-zaehlmarke` im Panel-Reiter | 16 px, 11 px | 34-panel.css:18 (zweite Kopie) |
| `.lw-marke-stand` | 18 px, 11.5 px | 20-teile.css:99 |
| `.lw-chip` | 22 px | 20-teile.css:102 |
| `.lw-status-chip` | 24 px, in der Statuszeile 18 px | 11-kopf.css:79,81 |
| `.lw-bib-chip` | 20 px | 71-bibliothek-plus.css:16 |
| `.lw-km-marke`, `.lw-sl-ziel-k` | ohne feste Höhe | 84-kommentare.css:51, 32-seitenleiste.css:55 |

Fünf Höhen (16, 18, 20, 22, 24) für dieselbe Aufgabe «kleine Beschriftung». Vorschlag: zwei Grössen `--chip-s:18px`, `--chip-m:22px`; `.lw-zaehlmarke` im Panel auf die Hauptdefinition zurück.

### 3.2 Eingabefelder
- Hauptdefinition: `.lw-eingabe,.lw-auswahl,.lw-suche input,.lw-band-feld` (20-teile.css:66).
- `.lw-band-feld` ist **zweimal** definiert: 20-teile.css:66-77 und 31-band.css:66-72 (Pfeil als eigener Verlauf statt `--t-pfeil`; gleiche Höhe, anderer Pfeil). Gelesen.
- Gliederungssuche: Feld mit kopiertem Schatten `inset 0 2px 5px rgba(0,0,0,.28)…` statt `--t-feld-schatten` (83-verzeichnis-navigation.css:22-23); ebenso Reiterleiste 32-seitenleiste.css:10.
- Kasten-Dialog: `.lw-kd-feld` mit Radius `--r2` (eckiger) und eigenem Schatten (59-kasten.css:28); `.lw-hilfe-text`, `.lw-km-feld`, `textarea.lw-eingabe` ebenfalls `--r2`. Das ist bewusst (Mehrzeilig = weniger Pille), aber die Regel steht nicht an einem Ort.
- Farbfeld: `input[type="color"].lw-eingabe` zweimal (20-teile.css:69 `padding:3px 8px`, 60-kern.css:10 `padding:var(--a1);width:64px`). Die spätere gewinnt.
- Befehlsfeld-Eingabe 42 px / 15 px Schrift (20-teile.css:173), nur dort.
Vorschlag: `.lw-feld--gross` (42 px) und `.lw-feld--mehrzeilig` (Radius `--r2`) als benannte Varianten im Kern; die Kopien in 31-band, 83-verzeichnis, 59-kasten auf die Kernregel zurückführen. Aufwand klein, Risiko klein (Pfeilform und Schattenstärke prüfen).

### 3.3 Karten und Auswahlkarten in Dialogen
Gezählt: mindestens **25 eigene Karten-/Zeilen-Selektoren** mit demselben Muster «Kachel, hover heller, gewählt = Sand»:
`.lw-sy-knopf` (92-symbole), `.lw-sb-art`, `.lw-fo-karte` (93-folien), `.lw-ma-farbe`, `.lw-de-karte` (94-master), `.lw-ueb-knopf`, `.lw-ani-zeile` (96-bewegung), `.lw-hz-wahl` (95), `.lw-sv-eintrag` (69), `.lw-pw-karte`, `.lw-pw-datei` (43), `.lw-formen-knopf` (91), `.lw-lpe-knopf` (59-lp-einfuegen), `.lw-hilfe-kachel` (82), `.lw-km-karte` (84), `.lw-schutz-wahl` (88), `.lw-vorlagen-eintrag` (60-kern:15), `.lw-nav-eintrag` (83)…
- Das Sand-Muster `background-color:var(--sand-aktiv);color:var(--auf-sand);box-shadow:var(--ring)…` steht 24× (gezählt), in 17 Dateien.
- Radius schwankt: meist `--r-karte` (18), aber `.lw-pw-karte` und `.lw-formen-knopf` `--r2` (14), `.lw-pw-datei` `--r2`.
- Innenabstand schwankt: 8 px (`--a2`), 9 px (`.lw-karte-offen`), 10 px (`.lw-kachel`, `.lw-lpz-zone`), `8px 10px` literal (`.lw-lpe-knopf`), 12 px (`.lw-km-karte`, `.lw-schutz-wahl`), 16 px (`.lw-hilfe-kachel`).
Vorschlag: im Kern eine Gruppenregel `:is(.lw-sy-knopf,.lw-sb-art,…){…}` oder besser eine Klasse `.lw-wahlkarte`, in der Radius, Innenabstand, hover, active, focus-visible und der Zustand «gewählt» (`[aria-pressed|aria-selected|aria-checked="true"]`) einmal stehen. Zuerst als Gruppenregel ohne HTML-Änderung. Aufwand mittel, Risiko mittel (Modul-CSS lädt später und gewinnt bei gleicher Spezifität; deshalb pro Modul prüfen und lokale Abmessungen behalten).

### 3.4 Reiter
- `[role="tab"]` Kern: 28 px, Pad 5/13, Gewicht 600 (20-teile.css:113).
- Band: Höhe 28, Pad 0/13 (31-band.css:9).
- Seitenleiste: 26 px, 12 px Schrift (32-seitenleiste.css:9-12).
- Panel: 26 px, 12 px (34-panel.css:8-10).
Drei Schriftgrössen für dasselbe (13 / 12 / 12). Das sind drei Pillenleisten mit gleitender Markierung; Vorschlag `.lw-segment--dicht` für die zwei schmalen (26 px / 12 px) im Kern, Aufwand klein.

### 3.5 Listenzeilen
Mindesthöhen: Menü 30, Navigation 32, Formatvorlagen 32, Befehlsfeld 34, Tabelle 36, Hinweis 44, Schutz-Wahl 44. Radien: fast immer Pille (`--r-pille`), nur Seitenkarte `--r-karte`, Tabellenzelle `--r1`. Funktioniert, ist aber nicht dokumentiert. Vorschlag: `--zeile-s:30px; --zeile-m:36px; --zeile-l:44px`.

### 3.6 Hauptknopf
- Kern: 20-teile.css:38, Schatten `--t-haupt-schatten` (innere Weisslicht-Linie `.7`).
- Kopfleiste: 11-kopf.css:36-37, **eigene Kopie** mit `--glanz` (`.52` und zweite Lichtkante).
- Bühne/Referent: 70-notizen-plus.css:26, bewusst alt (eckig, ohne Schein). Das ist gewollt.
Zwei Hauptknöpfe in der Oberfläche sehen unterschiedlich glänzend aus, wenn sie nebeneinander stehen (Kopf «Prüfen und exportieren» und Dialogfuss). Vorschlag: Kopfleiste auf `--t-haupt-schatten` zurückführen (Aufwand klein, Risiko klein, Aussehen ändert sich leicht und ist sichtbar: David anschauen lassen).

### 3.7 Weitere Abweichungen
- **Werkzeugleiste** (58-werkzeugleiste.css:5-8): Knöpfe `border-radius:10px` (alle anderen Symbolknöpfe rund 50 %); aktiver Zustand `background-color:var(--m3)` (Raumfarbe, wechselt mit der Stimmung) statt Sand wie Band und Schwebeleiste. Das ist ein drittes «aktiv»-Aussehen. **Gerechnet**: Kontrast Sand-Symbol auf `--m3` (#996840) ca. 3,3 : 1 (Abend/Kamin), auf Nebel (#847465) ca. 3,1 : 1, knapp über der 3:1-Grenze für Symbole. Gleiches für `.lw-wl-pille` (58-werkzeugleiste.css:25).
- **`#lw-band-klappe`** 32 × 32 (31-band.css:15), obwohl `.lw-sb-knopf` sonst 26 × 26 ist (05-glas.css:139): gleiche Klasse, zwei Grössen.
- **Statuszeile**: Symbole 12 px mit Strichstärke 2 (11-kopf.css:72); überall sonst 1,5. Das ist ein Ausgleich fürs Verkleinern, aber der Strich wirkt dann relativ dick.
- **Studio-Symbole** (24er Raster): `stroke-width:2.1` (58-werkzeugleiste.css:30) gegenüber der Formel `1.5 * 24/16 = 2.25` in 03-glas.js:37. Beide Regeln wollen «gleich kräftig», liefern aber 1,57 px und 1,69 px bei 18 px Anzeige.
- **Dialog-Rand**: `.lw-dialog` hat keine eigene Überschrift-Linie; `h2` 18 px, `h3` in Dialogen je Modul neu gesetzt (`font-size:var(--fs-lead)` in 11 Dateien: 76-felder, 83-diagramme, 83-verzeichnis, 87, 90, 92, 94, 99…). Eine Regel `.lw-dialog h3` im Kern würde alle abdecken.

**Module, die vom Kern abweichen** (nach Menge der Eigenbauten): 83-verzeichnis-navigation, 59-lp-einfuegen, 59-kasten (Dialogteil), 43-pdfwerkstatt, 58-werkzeugleiste, 31-band (zweite Felddefinition), 11-kopf (Hauptknopf). Am saubersten am Kern: 50-ansichten, 52-export, 71-bibliothek-plus, 80-pruefregeln, 85-verweise.

---

## 4. Zustände

### 4.1 Zählung (gezählt über alle CSS-Module)
`:hover` 89, `:active` 24, `:focus-visible` 86, `aria-disabled/:disabled` 59.

**Das heisst: auf drei Hover-Stellen kommt ein Active.** Der Kern (Knopf, Symbolknopf, Menü, Band-Knopf) hat Active; die Dialogkarten nicht (siehe 3.3).

### 4.2 Hover und Active
- Die Glas-Mechanik aus 05-glas.css:73-84 (Anheben 102,5 %, Schein, weiche Farbübergänge) gilt nur für eine feste Liste: `.lw-w, .lw-knopf, .lw-symbolknopf, .lw-band-knopf, .lw-sl-eintrag, .lw-karte-offen, #lw-schiene button, .lw-segment button, [role=tab], #lw-pfad button` und `.lw-licht/.lw-menu-eintrag/.lw-bf-eintrag`. Die gleiche Liste steht noch einmal in 03-glas.js:55 und viermal in den Reduced-Motion-Regeln (05-glas.css:180-186). **Wer nicht in der Liste steht, hat harte Hover-Farben ohne Übergang.** Das sind die 25 Karten aus 3.3, `.lw-nav-eintrag`, `.lw-km-karte`, die Tabellenzeilen (haben immerhin `transition` 50-ansichten.css:61), `.lw-pw-datei`.
- Ergebnis, vermutet: Wer von der Bibliothekskarte (federt, leuchtet) in einen Dialog mit Vorlagekarten wechselt, spürt einen Bruch im «Gefühl».
- Gleiche Liste fünfmal an verschiedenen Orten: bei jedem neuen Bauteil muss man sie an fünf Stellen pflegen. Vorschlag: `data-lw-w` Attribut oder Klasse `.lw-w` **vom Skript vergeben** (03-glas.js hat dafür schon `G.W`) und in CSS nur noch `.lw-w` benutzen. Aufwand mittel, Risiko klein.

### 4.3 Fokus
- Globale Regel: `outline:2px solid var(--fokus); outline-offset:2px` (10-rahmen.css:10). Gut.
- Gezählt: `outline-offset` hat 8 verschiedene Werte (2 px 36×, 1 px 16×, -2 px 6×, -4 px 3×, 3 px, 5 px, 1 mm, 0). Sinnvoll ist: 2 px aussen (Standard), -2/-4 px innen (auf Sand), 5 px bei Farbpunkten. 1 px (16×) ist ein Einzelfall, der aussieht wie ein Fehler: ein Ring, der den Rand fast berührt.
- Fokusfarbe auf Sand: `--t-fokus-an`/`--fokus-auf-sand` (Bordeaux) ist eingeführt und wird in 20-teile.css:205-211 gesammelt. Gut.
- Vermutet: `.lw-nav-liste` (83-verzeichnis-navigation.css:27) hat `overflow-x:hidden` und nur 2 px Innenabstand oben/unten; der Fokusring (2 px + Abstand 2 px) wird dort oben/unten abgeschnitten. Gleiches bei `.lw-sl-ziele`. `.lw-sb-rolle` hat 6 px und ist sicher.

### 4.4 Ausgewählt (4 verschiedene Arten, nicht dokumentiert)
1. **Sand voll**: `--sand-aktiv` + dunkle Schrift + `--ring` (Band-Knopf, Reiter, Dialogkarten).
2. **Sand + Bordeaux-Streifen**: `inset 4px 0 0 var(--bordeaux)` (Seitenkarte, Gliederung) bzw. `inset 0 -3px 0` (Schiene, schmal).
3. **Leise**: `--auswahl` + 1,5 px Sandrand, Schrift bleibt Sand (Mehrfachauswahl, Kommentarkarte, Schutz-Wahl, Foliendialog `.lw-fo-wahl` ohne Rand).
4. **Orangebraun** (`--m3`, Werkzeugleiste).
Die ersten drei sind sinnvoll gestaffelt (stark, stark mit Ort, leise). Die vierte fällt heraus (3.7). Vorschlag: eine Zeile in `docs/GLAS.md`, wann welche gilt; die Werkzeugleiste auf Art 1 setzen. Aufwand klein.

### 4.5 Deaktiviert
Kern: Schrift `--t-aus` (70 %), gestrichelter Rand, kein Schein (20-teile.css:54-57). Gut und nicht nur Farbe.
Daneben, gezählt: `opacity:.45` (5×: Band, Zoomleiste, Schwebeleiste .5, Drehregler .6, `.lw-band-feld` .6, `.lw-schalter` .7, Schutzband .7, Hilfe-Kachel ohne). **Vier Opazitätswerte (.45, .5, .6, .7) für «aus».** Vorschlag: `--aus:.5` und `--t-aus` (Farbe), sonst nichts. Aufwand klein, Risiko klein.

### 4.6 Lädt, leer, Fehler
- **Laden**: gezählt: kein `aria-busy`, kein Spinner, kein Skeleton, kein Fortschrittsstreifen im CSS. Der einzige Hinweis ist das Pulsen des Symbols bei «speichert» (11-kopf.css:82) und Toasts wie «Das PDF wird erstellt …» (37-serie.js:422), «Liest den Vault ein …» (31-vault-suche.js:701). Der Zustand «Ablage wird geöffnet …» ist ein nackter Absatz in `.lw-leer` (16-rahmen.js:400). Vorschlag: ein Baustein `.lw-laedt` (Puls-Balken mit `lw-puls`, das ist schon vorhanden) und `aria-busy="true"` auf der Fläche; Toast mit Fortschrittsstreifen für Exporte. Aufwand mittel, Risiko klein.
- **Leer**: gezählt ca. 10 eigene Leer-Klassen: `.lw-leer` (Bibliothek, mit Logo, Titel, Knopf), `.lw-fn-leer`, `.lw-sl-leer`, `.lw-nav-leer`, `.lw-km-leer`, `.lw-bf-leer`, `.lw-pw-leer`, `.lw-fnl-leer`, `.lw-vzd-leer`, `.lw-kfd-leer`. Nur die erste ist ein richtiger «leerer Zustand»; die anderen sind Satz-Text. Das ist für kleine Listen in Ordnung; für Bibliothek und Funktionen sieht es einheitlich aus, im Panel nicht. Vorschlag: `.lw-leer--klein` (Symbol 20 px, ein Satz, ein Knopf) für Seitenleiste, Panel, Kommentare. Aufwand klein.
- **Fehler**: gezählt sechs Formen (`.lw-fehlertext`, `.lw-hinweis--sperre`, `.lw-status-chip--fehler`, `.lw-toast--fehler`, `aria-invalid` am Feld, `.lw-schutz-band`). Farbe, Symbol und Rand sind dabei konsequent (Mahagoni, `--sperre`), das ist gut. Es fehlt nur eine Fehlerzeile unter dem Feld (der Rand ist doppelt, aber kein Text): `.lw-feld-fehler` im Kern.

---

## 5. Bewegung

### 5.1 Inventar (gelesen/gezählt)
| Was | Dauer, Kurve | Beleg |
|---|---|---|
| Hover/Active an Knöpfen | Transform 650 ms Feder, Farbe 450 ms `--gleit`, Active 180 ms | 05-glas.css:74-78 |
| Schein folgt der Maus | `--schein` 500 ms | 05-glas.css:74 |
| Gleitende Markierung | 700 ms Feder, Transform **und** Breite/Höhe | 05-glas.css:93-95 |
| Namensschild | 300 ms Verzögerung, 300/500 ms | 05-glas.css:101-105 |
| Neuer Inhalt (Band-Reiterwechsel, Panel, Menü öffnen) | 400–550 ms `lw-herein` (8 px nach oben) | 05-glas.css:114, 20-teile.css:148, 14-band.js:460 |
| Seitenbereich ein/aus (frei) | Transform 600–700 ms, Opazität 400–450 ms | 05-glas.css:120-134 |
| Seitenbereich fixieren/zuklappen | 650 ms per Web Animations, **animiert `margin`** | 03-glas.js:232-237 |
| Band ein/aus | **Höhe und Padding** 600 ms | 31-band.css:22,29 |
| Dialog auf/zu | 750 ms Feder / 400 ms | 05-glas.css:170-173 |
| Hintergrund beim Dialog | `#lw-app` Transform 800 ms + `filter` 600 ms | 05-glas.css:168-169 |
| Toast ein/aus | 550 ms / 350 ms | 05-glas.css:114, 20-teile.css:168 |
| Zoom | 480 ms, jedes Bild `style.zoom` + Rollstand | 10-editor.js:508,561-574 |
| Raum | 6 Scheiben, 64–98 s, endlos | 05-glas.css:6-18 |
| Stimmung wechseln | 2,4 s Hintergrund und Farben | 05-glas.css:6,19 |
| Schalter | Knopf 650 ms Feder | 20-teile.css:85 |
| Pfeile (Band-Klappe, Exportgruppe) | 600 ms / 450 ms | 31-band.css:16, 52-export.css:24 |

Kurven: `--gleit` 36×, `--feder` 10×, `--weich` 0× (gezählt); wörtlich: `ease` 4×, `ease-in-out` 2×, `ease-out`, `linear`. Die gleitende Markierung und Hover nutzen die Feder (leichtes Überschwingen).

### 5.2 Wo es hart springt (gelesen)
1. **Ansichtswechsel** Bibliothek/Editor/Funktionen/Export: `s.hidden = a !== name` (16-rahmen.js:12), keine Überblendung. Auch die Kopfleiste wird neu gezeichnet (`zeichneKopf`, 16-rahmen.js:19).
2. **Menü schliessen**: `menuOffen.remove()` (02-ui.js:218). Öffnen ist weich (`lw-herein`), schliessen sofort.
3. **Reiterinhalt der Seitenleiste** (Seiten / Gliederung / Ziele): `[hidden]` (32-seitenleiste.css:22). Das Band und das Panel überblenden (`lw-herein`), die Seitenleiste nicht.
4. **Tabellenzeilen**, Karten, Dialogkarten: Farbe ohne Übergang (siehe 4.2).
5. **Bibliothek**: Karten erscheinen ohne Einblenden.
Vorschlag: (1) neue Ansicht bekommt `lw-herein` (existiert, gleiche Technik wie 14-band.js:460: Klasse entfernen, `void offsetWidth`, Klasse setzen, nur wenn `!LW.glas.ruhig()`); (2) Menü zu: Klasse `lw-menu--geht` (Opazität + 4 px, 160 ms), dann `remove()` nach `transitionend` bzw. Timer wie beim Toast (02-ui.js:97-98); (3) Seitenleiste: dieselbe `lw-herein`-Technik beim Reiterwechsel. **Aufwand klein, Risiko klein** (Tests laufen mit `html.lw-ruhig`, siehe 5.4).

### 5.3 Layout statt Transform (gelesen)
- Band: `height` und `padding` 600 ms (31-band.css:22,29) → jedes Bild Neuberechnung der Fläche darunter; das Dokument wird dabei neu eingepasst (ResizeObserver in 03-glas.js:169 und `transitionend`-Hook 03-glas.js:314).
- Seitenbereich fixieren/zuklappen: Web Animation auf `marginRight/marginLeft` (03-glas.js:232-251). Der Nachbar gleitet mit. Elegant, aber jedes Bild Layout von Dokumentfläche und Seiten.
- Zoom: `b.style.zoom = z` pro Bild (10-editor.js:522), dazu `fl.scrollHeight` lesen (10-editor.js:518-519, erzwingt Layout). 480 ms lang.
- Gleitende Markierung: `width/height` (05-glas.css:95) auf einem absolut positionierten `<i>`: lokal, billig. Unkritisch.
- `.lw-sb>.lw-griff::after` Höhe 180 ms (05-glas.css:149): klein, unkritisch.
Vermutet: das Band-Einklappen und das Zuklappen der Seitenleiste laufen auf einem normalen Rechner glatt, aber mit offenem langem Dokument und Chrome-Brechung (6.4) ruckeln sie.
**Vorschlag 5.A (klein):** Band auf 320 ms kürzen und `contain:layout` auf `.lw-ed-koerper` setzen, damit die Neuberechnung nicht ins Gerüst ausstrahlt (Risiko: Fokusringe/Tooltips am Rand; prüfen). **5.B (gross, nur wenn Messung es verlangt):** Zoom während des Gleitens mit `transform:scale` auf `#lw-seiten` und erst am Ende `zoom` setzen. Das berührt die Zoom-Logik (`wendeZoomAn`, Rollstand, `--gz`): Risiko hoch.

### 5.4 Reduced Motion (gelesen)
- `@media (prefers-reduced-motion:reduce)` (05-glas.css:177-183) stellt **alle** Übergänge und Animationen ausserhalb von Bühne, Referent und Blatt aus, entfernt Hover-Anheben, setzt `scroll-behavior:auto` (33-flaeche.css:13). Zusätzlich `html.lw-ruhig` (Testprogramm). Das ist gründlich und richtig.
- Zoom und Seitenbereiche fragen `LW.glas.ruhig()` (10-editor.js:563, 03-glas.js:233) und springen. Gut.
- Schwächen: (a) Die Klasse `lw-ruhig`/`lw-deckend` hat **keinen Schalter in der Oberfläche** (gezählt: ausser 03-glas.js setzt sie niemand im JS); wer einen schwachen Rechner hat und die System-Einstellung nicht kennt, kann Glas und Raum nicht abstellen. (b) Das Pulsen bei «speichert» (11-kopf.css:82) fällt mit weg; der Zustand bleibt dann nur als Text. Das ist vertretbar, aber das Symbol sollte dann statisch halb transparent sein (`opacity:.6`). (c) Die Blanket-Regel nutzt `*:not(:where(…))` über alle Elemente: bei grossem DOM kostet das Stil-Auflösung, vermutet gering.
- Vorschlag: im Hilfemenü (Stimmung gibt es schon: `G.naechsteStimmung`) einen Eintrag «Ruhiger Modus» (setzt `html.lw-ruhig lw-deckend`, merkt es sich). Aufwand klein, Risiko klein. Hilft auch bei schwacher Grafikkarte.

### 5.5 Geschmeidigkeit: Vorschläge zum «Gefühl»
- **Hover-Feder zu lang.** 650 ms Federkurve auf jedem Knopf (05-glas.css:74, `--dauer-feder`) plus 450 ms Farbe. Bei der Reihe von ca. 40 Band-Knöpfen schwingt jede Berührung nach. Empfehlung: Hover = 160 ms `--gleit` (Farbe) und Skalierung 1.025 in 200 ms ohne Überschwingen; die Feder nur beim Loslassen nach `:active` (450 ms) und beim Gleiter. Dieselbe Stelle regelt `.lw-dreh`, `.lw-schalter`. Aufwand klein (Tokens aus 1.A), Risiko klein, aber **das ist Geschmack: David soll es zuerst auf einem Band ansehen.**
- **Skalierung auf Zeilen und Karten.** `.lw-sl-eintrag` und `.lw-karte-offen` wachsen 2,5 % (bei 190 px Breite ca. 5 px). In einer scrollenden Spalte mit `overflow-x:hidden` (`.lw-sb-rolle`, 05-glas.css:143) liegt das knapp am Rand (9 px Innenabstand, reicht). Besser: bei Zeilen/Karten nur Schein, nicht Skalierung (Klasse `.lw-licht` existiert dafür, 05-glas.css:80). Aufwand klein.
- **Gleiter bei Reiterwechsel in zwei Schritten:** erst Sand gleitet 700 ms, die Schrift wird erst nach 300 ms dunkel (`lw-angekommen`, 03-glas.js:104-105). Das ist ein feiner Effekt; bei 0,7 s Dauer wirkt er aber langsam bei schnellem Durchklicken. Empfehlung 450 ms.
- **Dialog**: 750 ms Feder zum Öffnen. Beim wiederholten Öffnen (z. B. Dialog aus Dialog) gibt es schon `gleichDanach` ohne Bewegung (02-ui.js:61), gut. Öffnen auf 450–500 ms kürzen.
- **Toast** ist gut (Einblenden 550 ms, Ausblenden 350 ms, Lage berücksichtigt Zoomleiste).

---

## 6. Leistung des Glas-Effekts (alles «vermutet», nicht gemessen)

### 6.1 Menge (gezählt)
- CSS: `backdrop-filter:blur(...)` steht an 7 Stellen: Grundplatte `.lw-glas` 14 px (05-glas.css:32), `--vorn` und `--fenster` 28 px (05-glas.css:44,47), `.lw-sb.lw-frei` 28 px (05-glas.css:123), Schwebeleiste 28 px (33-flaeche.css:39), Lineal 14 px (74-schreibhilfen.css:16).
- Im Gerüst tragen **11 Elemente** `lw-glas` (geruest.html:61,77,92,94,103,118,122,130,141,142,146 gezählt, 10 davon mit `data-brechung`: Kopf, Schiene, Bibliothek, Band, Seitenleiste, Dokumentfläche, Zoomleiste, Panel, Funktionen, Export, Status). Im Editor sichtbar gleichzeitig: Kopf, Schiene, Band, Seitenleiste, Dokumentfläche (`--tisch`), Zoomleiste (Sand), Panel, Status = **8**, dazu die Werkzeugleiste (`58-werkzeugleiste.js:111`) = **9**, dazu je nach Zustand Toast (14 px), Menü (28 px), Dialog (28 px), Schwebeleiste (28 px), Kommentare (28 px), Vorlesen (28 px), Suche (28 px), Zuschnittleiste (28 px), Lineal (14 px).
- Die Grundplatte hat zusätzlich `saturate(180%) brightness(.78)` (drei Filter).
- `will-change`: nur ein Eintrag (96-bewegung.css:4, Folienübergang). Kein `contain`/`content-visibility` im ganzen CSS ausser Lernpfad-Seite (59-lp-zeichner.css:71).

### 6.2 Risiko 1: der Raum läuft immer
`#lw-raum i` (6 Scheiben, je 30–64 vmax gross, `transform` 64–98 s endlos, 05-glas.css:6-18) animiert dauernd. Alle Platten mit `backdrop-filter` müssen den Raum dahinter jedes Bild neu verwischen, auch wenn der Nutzer nur tippt. Die grösste Fläche ist `.lw-ed-mitte` (`--tisch`, fast das ganze Fenster), und hinter einem weissen Blatt sieht man die Unschärfe kaum. Vermutet: das ist die grösste Dauerlast. Die Bewegung ist so langsam (70–98 s), dass sie nicht wahrnehmbar ist; die Last bleibt.
Vorschläge:
- `--tisch` ohne `backdrop-filter` (38 % Deckung bleibt, Raum scheint leicht durch). Aufwand klein, Risiko klein/mittel (Aussehen hinter dem Blatt: leichte Farbschwankung statt Unschärfe, bei 38 % Deckung kaum sichtbar).
- Raum-Animation anhalten, wenn das Fenster nicht aktiv ist (`document.hidden` ist automatisch, aber nicht `blur`), und nach ca. 60 s ohne Eingabe: `body.lw-still #lw-raum i{animation-play-state:paused}`. Aufwand klein, Risiko klein.
- Im Editor die Raumbewegung auf die zwei grossen Scheiben begrenzen (4 kleinere statisch). Aufwand klein.

### 6.3 Risiko 2: Mausbewegung (gelesen, 03-glas.js:58-82)
- Bei jeder Mausbewegung läuft `leuchte()`: `querySelectorAll('.lw-glas')` (ca. 10–20), `getBoundingClientRect()` für alle (erzwingt Layout), dann `style.setProperty('--lx'/'--ly')` auf jedem. Das Ganze mit rAF bis die Trägheit abklingt.
- **`--lx` und `--ly` sind nicht als `@property` registriert** (00-werte.css:9-13 registriert nur `--m1..m4` und `--schein`). Nicht registrierte Custom Properties vererben sich in alle Kinder: Jede Änderung ungültig macht den Stil des **ganzen Teilbaums jeder Platte**, auch des Dokuments in `.lw-ed-mitte` (Hunderte Knoten). Vermutet: die wichtigste Software-Last bei Mausbewegung.
- Gleiches im Kleinen: `--x/--y` am Knopf (03-glas.js:77-78), vererbt auf das Symbol.
Vorschlag 6.A: in 00-werte.css
```
@property --lx{syntax:"<length>";inherits:false;initial-value:-400px}
@property --ly{syntax:"<length>";inherits:false;initial-value:-400px}
@property --x{syntax:"<percentage>";inherits:false;initial-value:50%}
@property --y{syntax:"<percentage>";inherits:false;initial-value:50%}
```
Dann erben die Kinder nichts. Die `::after` der Platte liest die Werte auf dem eigenen Element: Verhalten bleibt gleich. **Aufwand klein, Risiko klein.** Zusätzlich 6.B: nur Platten aktualisieren, deren Rechteck näher als ca. 220 px am Zeiger liegt (Radius des Lichts ist 190 px, 05-glas.css:54), und die Rechtecke bei `resize` statt jedes Bild lesen. Aufwand klein, Risiko klein.

### 6.4 Risiko 3: Lichtbrechung (nur Chrome und Edge, gelesen 03-glas.js:119-173)
- Jede Platte mit `data-brechung` (geruest.html: 10 Stück) bekommt einen SVG-Filter mit `feDisplacementMap` **im `backdrop-filter`** plus Karte als `canvas.toDataURL()`. Die Karte wird bei jedem Grössenwechsel neu berechnet (`ResizeObserver`, 90 ms Verzögerung, 03-glas.js:168-170). Die Rechenschleife läuft über alle Pixel von Breite×Höhe×0,25 (03-glas.js:124-136). **Gerechnet:** `.lw-ed-mitte` bei 1000 × 700 px ca. 175 000 Pixel je Neuberechnung, plus `toDataURL` und ein neues Bild, das Chrome dekodiert. Das passiert bei jedem Ziehen am Seitenbereich-Griff, beim Band-Einklappen (Höhe ändert sich) und beim Fenster-Verkleinern, für jede Platte, die sich verändert.
- Brechung auf einem `backdrop-filter` mit `url(#…)` ist in Chrome deutlich teurer als reines `blur` (vermutet, nicht gemessen).
- Die Mess-Spanne (`streifen` höchstens 30 px) braucht nur den Randstreifen, die Karte füllt aber die ganze Fläche.
Vorschläge:
- Karte als **9-teilige Skalierung**: nur Ecken und Kanten berechnen (fest ca. 2 × 60 px) und mit `preserveAspectRatio` bzw. mehreren `feImage` verteilen. Aufwand mittel, Risiko mittel (Optik am Rand muss gleich bleiben).
- Kurzfristig: die Brechung für `.lw-ed-mitte` (`--tisch`, hinter dem weissen Blatt sieht man sie nicht) abschalten: `data-brechung` entfernen (geruest.html:118). Aufwand klein, Risiko klein.
- Karte nur neu bauen, wenn Breite oder Höhe um mehr als 16 px abweichen (heute: bei jedem Pixel, `alt !== mass`, 03-glas.js:156). Aufwand klein.

### 6.5 Risiko 4: das ganze Gerüst bei Dialog (gelesen 05-glas.css:168-169)
`body.lw-vorn #lw-app{transform:scale(.94);filter:brightness(.6)}` mit Übergang 800 ms / 600 ms. `filter` auf `#lw-app` macht diesen Block zu einem eigenen Hintergrund-Bereich: Die Glasplatten darin sehen dann **nicht mehr den Raum** (`#lw-raum` liegt ausserhalb von `#lw-app`, geruest.html), nur noch den Inhalt von `#lw-app`. Vermutet: Beim Öffnen eines Dialogs ändert sich das Glas sichtbar (verliert Farbverlauf), zusätzlich wird der ganze Block mit 8–9 Unschärfe-Ebenen 600 ms lang neu gefiltert.
Vorschlag: Abdunkeln nicht per `filter`, sondern per halbtransparentem Deckel `.lw-schleier`, dessen Deckkraft animiert (`--schleier` existiert als Token, ist aber `transparent`, 00-werte.css:85). Verkleinern darf bleiben (`transform`). Aufwand klein bis mittel, Risiko mittel: der Eindruck «das Interface weicht zurück» ändert sich leicht. **Zuerst im Browser prüfen**, ob das Glas wirklich umspringt (vermutet).

### 6.6 Weiteres
- `MutationObserver` auf `document.body` mit `subtree:true` (03-glas.js:313) löst bei jeder DOM-Änderung nach 60 ms `G.pflege()` aus: `querySelectorAll(GLEIT)` über das ganze Dokument. Beim Tippen im Dokument ändert sich der DOM ständig. Vermutet: kleiner, aber vermeidbarer Dauerverbrauch. Beobachten nur `#lw-app`-Gerüst ohne `#lw-seiten`, oder Zähler: pflegen nur bei hinzugefügten Elementknoten, die eine Klasse tragen. Aufwand klein.
- Jeder `.lw-w`-Knopf hat ein `radial-gradient` als `background-image` auch im Ruhezustand (05-glas.css:75). Bei 60 Knöpfen im Band 60 kleine Verlaufsebenen. Vermutet gering.
- Hinweis: Der Modus «Transparenz reduzieren» (05-glas.css:190-198) ist vollständig (deckende Flächen, Raum aus, kein Blur). Die Schwebeleiste hat ihre eigene Kopie der Regel (33-flaeche.css:46-47). Wenn der neue Ruhig-Schalter kommt (5.4), mit `html.lw-deckend` verbinden.

**Prüfung vor dem Umbau (Vorschlag, nicht gemacht):** DevTools → Performance, 10 s Mausbewegung im Editor mit offenem 20-Seiten-Dokument; dann dasselbe nach 6.A. Und «Rendering → Paint flashing / Layer borders» beim Band-Einklappen. Erst messen, dann 6.2 bis 6.5 in der Reihenfolge der Messung angehen.

---

## 7. Stimmigkeit im Gerüst

### 7.1 Drei Leisten (gelesen)
| Leiste | Höhe | Form | Schrift | Knöpfe | Symbole |
|---|---|---|---|---|---|
| Kopf (oben) | 46 px (`--kopf-h`) | Pille 99, aussen-Glas | 12.5–13 px | 32 px Pille mit Rand, Hauptknopf Sand | 16 px |
| Band | Reiter 28 px + 3+3 Pad, Werkzeugzeile 50 px = ca. 85 px | Platte 26, innen-Glas | 13 px / 14 px (Drehregler) | 32 px rund ohne Rand, 30 px Felder, Drehregler 44 px | 16 px |
| Status (unten) | 22 px (`--status-h`) | Pille 99, aussen-Glas | 11.5 px | 18 px Pille | 12 px, Strich 2 |
| Schiene (links) | 70 px breit, Kapsel 36 | aussen-Glas | 10 px (schmal), bis 15 px (breit) | 58 px hoch, Radius 18 | 23 px (breit 22–28) |

Befund: Die Hierarchie «Kopf = Pille, Band = Platte, Status = Pille» ist erkennbar und stimmig. Zwei Brüche:
- **Dichte**: Kopf (46 px) und Band-Reiterzeile (ca. 34 px) sind Pillen mit ähnlichen Knöpfen, doch die Kopf-Knöpfe haben einen 1-px-Rand (`--linie`, 11-kopf.css:26), die Band-Knöpfe keinen. Oben wirkt es «umrandet», unten «flach».
- **Symbolskala**: 11, 12, 14, 15, 16, 18, 20, 23, 28 px (gezählt). Schiene 23 px neben 16-px-Bandsymbolen ist gewollt (Hauptnavigation), der Rest sind Einzelwerte. Vorschlag: nur `--sym-s` 14, `--sym-m` 16, `--sym-l` 20, `--sym-nav` 24 (mit Strich 1.5 fest, nicht auf Grösse skaliert).
- Radius: Kapsel 36 (Schiene) und Fenster 36 sind identisch, aber eine Schiene mit 70 px Breite und 36 px Rundung wirkt fast wie ein Stadion; breit hat sie `border-radius:32px` (10-rahmen.css:36): zwei Werte für dasselbe Bauteil, 36 und 32.

### 7.2 Ausrichtung (gelesen)
- Aussenabstand `#lw-app{padding:8px 10px}` (10-rahmen.css:19) und Plattenabstand 8 px: vertikal 8 + 8, horizontal 10 + 8. Das ist gewollt knapp; die Ränder oben/unten (8 px) und links/rechts (10 px) unterscheiden sich um 2 px, auf dem Papier sieht man das kaum.
- Bibliothek/Funktionen/Export haben `--an-rand` 26 px, Export 32 px (`padding:var(--a6) var(--a8) var(--a10)`, 52-export.css:6), Bibliothek `20px var(--an-rand) var(--a8)`. Drei verschiedene Seitenränder für die drei Vollflächen. Vorschlag: `--platte-pad:26px` für alle drei.
- Titel: `h1` überall 18 px/24 px/700 (50-ansichten.css:12, 52-export.css:9): einheitlich, gut.

### 7.3 Hierarchie der Schrift (gelesen)
`--text`, `--text-2`, `--rahmen-text`, `--rahmen-text-2`, `--ok`, `--auswahl-strich`, `--akzent-rahmen`, `--fokus`, `--fokus-rahmen` sind **alle `#E6D3B5`** (00-werte.css:38,44,47,48,51). Nur `--text-3` (#D6C2A3) ist heller abgedunkelt. Auf der Oberfläche gibt es also praktisch **eine** Textfarbe; Rangordnung entsteht nur über Gewicht (500/600/700) und Grösse. Das passt zur Kontrastvorgabe (Mindestkontrast, docs/KONTRAST-MESSUNG.md), macht aber Listen mit Haupt- und Nebentext flach (z. B. Kartentitel/Meta in der Bibliothek). `--hinweis` (#F3DDB0) und `--ok` (#E6D3B5) unterscheiden sich von normalem Text kaum; die Bedeutung trägt allein das Symbol (gewollt: «nicht nur Farbe»).
Vorschlag: `--text-2` auf `rgba(var(--sand),.86)` setzen **nach erneuter Kontrastmessung** (Sand auf Braun ist hoch, 86 % bleibt vermutlich über 4,5:1: nicht gerechnet). Aufwand klein, Risiko mittel (Kontrast darf nicht fallen).

---

## 8. Fenstergrössen

- `body{min-width:1080px;min-height:620px}` und `html{overflow:auto hidden}` (10-rahmen.css:5-6). Gelesen: unter 1080 px Breite scrollt das Fenster seitlich (richtig); **unter 620 px Höhe wird abgeschnitten, nicht gescrollt** (`overflow-y:hidden`), weil `html` vertikal nicht scrollt und `body` `overflow:hidden` hat. Vermutet: auf kleinen Laptops mit Browserleisten (Höhe ca. 600 px) fehlt die Statuszeile.
- Breitenabfragen (gezählt, nur vier): `max-width:1240px` (50-ansichten.css:80, 84-kommentare.css:12), `1100px` (43-pdfwerkstatt.css:47), `820px` (52-export.css:53), `760px` (82-hilfe.css:39). Dazu Container-Abfragen `min-width:280px` (Seitenleiste-Reiter) und `max-width:380px` (Zoomleiste), und das Kopf-Raster (`minmax(max-content,1fr)`, 11-kopf.css:8). Unter 1080 px greift keine mehr, weil der Mindestwert schon schützt. Das ist konsequent: das Werkzeug ist ein Desktop-Werkzeug.
- **Gerechnet**, Editor bei 1080 px Breite, alle drei Bereiche fix: 1080 − 20 (Aussenrand) − 70 (Schiene) − 8 − 210 (Seiten) − 8 − 240 (Panel) − 8 − 8 = ca. 508 px Dokumentfläche; minus Werkzeugleiste (56 px Rand, 58-werkzeugleiste.css:3) = 452 px; mit offenen Kommentaren (+268 px Spalte, 84-kommentare.css:13) bleiben ca. **184 px** für das Blatt (A4 bei Zoom 25 %, Zoom-Minimum ist 40 %, 10-editor.js:508 `ZOOM_MIN 0.4` → Blatt 318 px, es scrollt seitlich). Die Zoomleiste hat dafür die Container-Abfrage. Die Bedienung geht, aber knapp.
- Ausweg existiert bereits: `.lw-frei` (Seitenbereiche schweben über dem Inhalt). Vorschlag: bei Breite unter 1280 px beim Laden das Panel (rechts) auf «frei» stellen (`G.bereiche.rechts.fixiere(false)`), wenn der Nutzer es nie selbst geändert hat. Aufwand klein bis mittel, Risiko mittel (die Einstellung muss sich merken, ob Nutzer sie selbst gesetzt hat).
- Dialoge: `.lw-dialog{width:480px; max-width:calc(100vw - 64px); max-height:calc(100vh - 48px)}` (20-teile.css:137) mit eigener Breite per JS; PDF-Werkstatt `height:calc(100vh - 210px); min-height:360px` (43-pdfwerkstatt.css:3): bei 620 px Höhe 410 px Inhalt, in Ordnung.
- Tooltips/Menüs: `ui.menu` klemmt in den Bildschirm (02-ui.js:241-242), Schliessen bei `resize` (02-ui.js:273). Gut.
- Überlauf: Kopfleiste kürzt Titel (11-kopf.css:19), Band verlegt in «Mehr» (14-band.js), Status `overflow:hidden`. Gut. Offen: `.lw-kopf-rechts` darf bei 1080 px nicht kürzen (`minmax(max-content,1fr)`); mit mehr als vier Knöpfen (Claude-Hilfen, Hilfe, Aktion, Werkzeug) wird der Mittelblock (Modus-Umschalter) nach links geschoben. Vermutet, nicht geprüft.

---

## 9. Reihenfolge der Massnahmen

**Zuerst, fast ohne Risiko, hohe Wirkung (Aufwand klein)**
1. `@property --lx/--ly/--x/--y` (6.A).
2. Ansicht, Menü-Schliessen und Seitenleisten-Reiter überblenden (5.2).
3. Tokens ergänzen, ohne Werte zu ändern (1.A).
4. `--tisch` ohne `backdrop-filter`, Brechung dort aus (6.2, 6.4).
5. `.lw-band-feld`, Farbfeld, Hauptknopf-Kopf auf die Kernregeln zurück (3.2, 3.6).
6. Opazität «aus» vereinheitlichen, Werkzeugleiste auf Sand (4.5, 3.7).

**Danach (Aufwand mittel)**
7. Karten-Gruppenregel mit hover/active/Licht (3.3, 4.2), Liste der Licht-Klassen aus einer Quelle.
8. Schrift: 12/12.5/11 zusammen, 650 auf 600, Inter vor Systemschrift (1.x, 2.2). **Inter-Frage:** `--schrift` listet die Systemschrift zuerst (00-werte.css:59), Inter ist nur Rückfall; das Papier benutzt Inter (00-werte.css:120). Wenn das Werkzeug «Inter» sein soll, ist das ein Einzeiler. Risiko: Textbreiten ändern sich, Band-«Mehr» und Schiene prüfen.
9. Zustand «lädt» und kleine Leer-Zustände (4.6). Ruhig-Schalter (5.4).
10. Raum anhalten bei Untätigkeit (6.2), Karte der Brechung nur bei grossen Änderungen (6.4).

**Zuletzt, nur nach Messung (Aufwand gross oder Risiko hoch)**
11. Dialog-Hintergrund ohne `filter` (6.5).
12. Zoom mit `transform` (5.3-B).
13. 9-teilige Brechungskarte (6.4).
14. Panel automatisch frei bei Breite < 1280 px (8).

## 10. Was schon gut ist (nicht anfassen)
- Zwei Welten sauber getrennt (Oberfläche dunkel / Papier hell), 00-werte.css erklärt das.
- Token-Treue: 2222 `var()`-Verwendungen, Hex in der Oberfläche praktisch nicht vorhanden.
- Fokus: überall sichtbar, Sonderfälle auf Sand (Bordeaux) und Papier gelöst.
- Zustände «nicht nur Farbe» (gestrichelter Rand bei aus, doppelter Rand bei Fehler, Symbol je Meldungsart).
- Reduced Motion und Reduced Transparency vollständig, mit Test-Modus `lw-ruhig`.
- Dialog mit Rückgabe des Fokus, Escape, Fokusfalle; Menü mit Pfeiltasten.
- JS setzt Stile fast nur für Geometrie (gezählt: 113 Zuweisungen `.style.x =`, davon die Mehrheit Position/Grösse/Transform, `setProperty` nur für `--lx/--ly/--x/--y/--b/--gz/--vl-h`); keine Farben der Oberfläche im JS (zwei Hex im Band-Farbwähler als Rückfall, 14-band.js:177,584; Symbolbild in 20-app.js:368-370 für das Icon).
