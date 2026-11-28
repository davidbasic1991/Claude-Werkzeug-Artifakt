# LISTE (Haiku-B1, Scanner, nur gelesen)

Abschnitte 1 bis 5: CSS (src/css). Abschnitte 6 bis 8: JS (src/js). Stand: Arbeitskopie beim Scan (Repository nicht verändert).

Quelle: src/css/*.css, Var-Auflösung aus 00-werte.css (Glas = `:root`, Papier = `.lw-seite, .lw-hell`). Welt wird aus dem Selektor geraten (Heuristik, `:not()`/`:where()` ausgeklammert). Auflösung mechanisch durch Skript (Datei `scratchpad/ab/h1/scan.py`), Stichproben von Hand geprüft.

## 1. Textfarbe (`color:`) mit Hintergrund im selben Regelblock

Spalten: Datei:Zeile | Selektor | Welt | Schrift (Rohwert → aufgelöst) | Hintergrund im selben Block (aufgelöst) | Markierung

| Datei:Zeile | Selektor | Welt | Schrift | Hintergrund (selber Block) | Markierung |
|---|---|---|---|---|---|
| 05-glas.css:39 | `.lw-glas` | Glas | `#E6D3B5` ← `var(--text)` | rgba(74,47,36,0.92) |  |
| 05-glas.css:54 | `.lw-glas--sand` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.90) |  |
| 05-glas.css:105 | `.lw-gleitet>.lw-angekommen` | Glas | `#3D1F12` ← `var(--auf-sand)` |  |  |
| 05-glas.css:115 | `[data-tipp]::after` | Glas | `#3D1F12` ← `var(--auf-sand)` | #E6D3B5 |  |
| 05-glas.css:158 | `.lw-sb-knopf` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 05-glas.css:160 | `.lw-sb-knopf[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | #E6D3B5 |  |
| 05-glas.css:191 | `.lw-zone--seiten button` | Glas | `#E6D3B5` ← `var(--text)` | #3D1F12 |  |
| 10-rahmen.css:11 | `body` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 10-rahmen.css:13 | `button,input,textarea,select` | Glas | `inherit` ← `inherit` |  |  |
| 10-rahmen.css:26 | `.lw-sprung` | Glas | `#3D1F12` ← `var(--auf-sand)` | #E6D3B5 |  |
| 11-kopf.css:14 | `#lw-pfad` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 11-kopf.css:15 | `#lw-pfad button` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 11-kopf.css:27 | `.lw-pfad-trenner` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 11-kopf.css:34 | `#lw-kopf :is(#lw-kopf-werkzeug,#lw-kopf-aktion) .lw-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 11-kopf.css:39 | `#lw-kopf #lw-kopf-hilfe` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 11-kopf.css:43 | `#lw-kopf #lw-kopf-suche` | Glas | `#E6D3B5` ← `var(--text-3)` | rgba(18,8,3,0.30) |  |
| 11-kopf.css:44 | `#lw-kopf #lw-kopf-suche:hover` | Glas | `#E6D3B5` ← `var(--text)` | #463423 |  |
| 11-kopf.css:46 | `#lw-kopf #lw-kopf-suche kbd` | Glas | `#E6D3B5` ← `var(--text)` | #463423 |  |
| 11-kopf.css:53 | `.lw-menu-eintrag>.lw-menu-zustand` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 11-kopf.css:54 | `.lw-menu-eintrag[aria-checked="true"]>.lw-menu-zustand` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 11-kopf.css:56 | `#lw-kopf #lw-kopf-aktion .lw-knopf--haupt` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.86) |  |
| 11-kopf.css:72 | `#lw-schiene button` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 11-kopf.css:80 | `#lw-schiene button[aria-current="page"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 11-kopf.css:91 | `#lw-status` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 11-kopf.css:97 | `#lw-status button` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 11-kopf.css:102 | `.lw-status-chip` | Glas | `#E6D3B5` ← `var(--text)` | #463423 |  |
| 11-kopf.css:103 | `.lw-status-chip--fehler` | Glas | `#FFD9CF` ← `var(--sperre)` | rgba(92,32,40,0.62) |  |
| 11b-schnellzugriff.css:7 | `.lw-sz-knopf,#lw-schnell .lw-band-rund` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 11b-schnellzugriff.css:16 | `.lw-sz-pfeil` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 11c-statusleiste.css:20 | `.lw-st-btn` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 11c-statusleiste.css:23 | `.lw-st-btn[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 11c-statusleiste.css:27 | `.lw-st-prozent` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 13b-fuehrungslinien.css:15 | `.lw-seite>.lw-fuehrung .fl-schild` | Papier | `#FFFFFF` ← `#fff` | #FF00FF |  |
| 13b-fuehrungslinien.css:18 | `.lw-seite>.lw-fuehrung .fl-distance>.fl-schild` | Papier | `#A000A0` ← `#a000a0` | #FFFFFF |  |
| 13d-objekte-plus.css:11 | `#lw-seiten .lw-schloss` | Glas | `#FFFFFF` ← `#fff` | #E6D3B5 |  |
| 13d-objekte-plus.css:23 | `#lw-seiten .lw-griff-kasten[data-winkel]::after` | Glas | `#FFFFFF` ← `#fff` | #E6D3B5 |  |
| 13f-ebenen.css:16 | `.lw-auswahl-eingabe` | Glas | `#E6D3B5` ← `var(--text)` | NICHT-DEFINIERT(--flaeche) |  |
| 13g-hilfslinien.css:22 | `.lw-hl-tipp` | Glas | `#E6D3B5` ← `var(--text)` | #3D1F12 |  |
| 13g-hilfslinien.css:27 | `#lw-lineal-v` | Glas | `#E6D3B5` ← `var(--text)` | rgba(61,31,18,0.88) |  |
| 13g-hilfslinien.css:31 | `#lw-lineal-v .lw-lv-zahl` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 13i-anker.css:2 | `.lw-anker-zeichen` | Glas | `#5C2028` ← `var(--bordeaux)` |  |  |
| 20-teile.css:33 | `.lw-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.07) |  |
| 20-teile.css:39 | `.lw-knopf--haupt` | Glas | `#3D1F12` ← `var(--auf-akzent)` | rgba(230,211,181,0.86) |  |
| 20-teile.css:45 | `.lw-knopf--sperre` | Glas | `#FFD9CF` ← `var(--sperre)` | rgba(92,32,40,0.62) |  |
| 20-teile.css:47 | `.lw-symbolknopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:52 | `.lw-knopf[aria-pressed="true"],.lw-symbolknopf[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--t-auf-an)` | rgba(230,211,181,0.92) |  |
| 20-teile.css:53 | `.lw-knopf--haupt[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-akzent)` | rgba(230,211,181,0.86) |  |
| 20-teile.css:55 | `.lw-knopf[aria-disabled="true"],.lw-knopf:disabled,.lw-symbolknopf[aria-disabled="true"],.lw-symbolknopf:disabled` | Glas | `rgba(230,211,181,0.70)` ← `var(--t-aus)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:58 | `.lw-knopf[aria-disabled="true"]:hover,.lw-knopf[aria-disabled="true"]:active,.lw-knopf:disabled:hover,.lw-symbolknopf[aria-disabled="true"]…` | Glas | `rgba(230,211,181,0.70)` ← `var(--t-aus)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:60 | `.lw-glas--sand .lw-knopf,.lw-glas--sand .lw-symbolknopf` | Glas | `#3D1F12` ← `var(--auf-sand)` |  |  |
| 20-teile.css:63 | `.lw-glas--sand .lw-knopf[aria-pressed="true"],.lw-glas--sand .lw-symbolknopf[aria-pressed="true"]` | Glas | `#E6D3B5` ← `var(--sand-farbe)` | #3D1F12 |  |
| 20-teile.css:64 | `.lw-glas--sand .lw-knopf[aria-disabled="true"],.lw-glas--sand .lw-symbolknopf[aria-disabled="true"]` | Glas | `rgba(61,31,18,0.72)` ← `color-mix(in srgb,var(--auf-sand) 72%,transparent)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:67 | `.lw-eingabe,.lw-auswahl,.lw-suche input,.lw-band-feld` | Glas | `#E6D3B5` ← `var(--text)` | rgba(18,8,3,0.30) |  |
| 20-teile.css:68 | `.lw-eingabe::placeholder,.lw-suche input::placeholder` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 20-teile.css:74 | `.lw-eingabe:disabled,.lw-auswahl:disabled,.lw-band-feld:disabled` | Glas | `rgba(230,211,181,0.70)` ← `var(--t-aus)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:79 | `.lw-auswahl option,.lw-auswahl optgroup,select.lw-band-feld option,select.lw-band-feld optgroup` | Glas | `#E6D3B5` ← `var(--text)` | #4A2F24 |  |
| 20-teile.css:81 | `.lw-suche .lw-sym` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:94 | `.lw-segment button` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:96 | `.lw-segment button[aria-disabled="true"]` | Glas | `rgba(230,211,181,0.70)` ← `var(--t-aus)` |  |  |
| 20-teile.css:99 | `.lw-zaehlmarke` | Glas | `#F2E6D0` ← `var(--auf-bordeaux)` | #5C2028 |  |
| 20-teile.css:101 | `.lw-marke-stand--echt` | Glas | `#E6D3B5` ← `var(--ok)` | rgba(255,255,255,0.07) |  |
| 20-teile.css:102 | `.lw-marke-stand--gespielt` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:103 | `.lw-chip` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.07) |  |
| 20-teile.css:105 | `.lw-chip--j` | Glas | `#E6D3B5` ← `var(--ok)` | rgba(230,211,181,0.12) |  |
| 20-teile.css:106 | `.lw-chip--t` | Glas | `#F3DDB0` ← `var(--hinweis)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:107 | `.lw-chip--n` | Glas | `#E6D3B5` ← `var(--text-3)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:108 | `.lw-chip--u` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:114 | `[role="tablist"]>button[role="tab"]` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:116 | `[role="tablist"]:not(.lw-gleitet)>button[role="tab"][aria-selected="true"]` | Glas | `#3D1F12` ← `var(--t-auf-an)` | rgba(230,211,181,0.92) |  |
| 20-teile.css:117 | `[role="tablist"]>button[role="tab"][aria-disabled="true"]` | Glas | `rgba(230,211,181,0.70)` ← `var(--t-aus)` |  |  |
| 20-teile.css:120 | `.lw-hinweis` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 20-teile.css:126 | `.lw-hinweis--sperre>.lw-sym,.lw-hinweis--sperre .lw-hinweis-art` | Glas | `#FFD9CF` ← `var(--sperre)` |  |  |
| 20-teile.css:128 | `.lw-hinweis--hinweis>.lw-sym,.lw-hinweis--hinweis .lw-hinweis-art` | Glas | `#F3DDB0` ← `var(--hinweis)` |  |  |
| 20-teile.css:129 | `.lw-hinweis--sperre .lw-hinweis-text,.lw-hinweis--hinweis .lw-hinweis-text` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:138 | `.lw-dialog` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:144 | `.lw-fehlertext` | Glas | `#FFD9CF` ← `var(--sperre)` | rgba(92,32,40,0.62) |  |
| 20-teile.css:145 | `.lw-text-leise` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 20-teile.css:146 | `kbd` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.07) |  |
| 20-teile.css:149 | `.lw-menu,.lw-menu--geht` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:151 | `.lw-menu-eintrag` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:155 | `.lw-menu-eintrag kbd` | Glas | `#E6D3B5` ← `var(--text-3)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:156 | `.lw-menu-eintrag[aria-disabled="true"]` | Glas | `rgba(230,211,181,0.70)` ← `var(--t-aus)` |  |  |
| 20-teile.css:157 | `.lw-menu-eintrag[aria-disabled="true"] kbd` | Glas | `inherit` ← `inherit` |  |  |
| 20-teile.css:164 | `.lw-toast` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.90) |  |
| 20-teile.css:168 | `.lw-toast--fehler,.lw-toast--fehler.lw-glas--sand` | Glas | `#F2E6D0` ← `var(--auf-bordeaux)` | #5C2028 |  |
| 20-teile.css:169 | `.lw-toast .lw-knopf` | Glas | `inherit` ← `inherit` | rgba(0,0,0,0.00) |  |
| 20-teile.css:173 | `.lw-toast .lw-toast-zu` | Glas | `inherit` ← `inherit` |  |  |
| 20-teile.css:180 | `.lw-befehlsfeld` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:182 | `.lw-befehlsfeld>input,.lw-bf-eingabe` | Glas | `#E6D3B5` ← `var(--text)` | rgba(18,8,3,0.30) |  |
| 20-teile.css:183 | `.lw-befehlsfeld>input::placeholder` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 20-teile.css:186 | `.lw-bf-gruppe` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 20-teile.css:187 | `.lw-bf-eintrag` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:190 | `.lw-bf-eintrag[aria-selected="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 20-teile.css:191 | `.lw-bf-eintrag[aria-selected="true"] .lw-text-leise,.lw-bf-eintrag[aria-selected="true"] .lw-bf-rechts,.lw-bf-eintrag[aria-selected="true"]…` | Glas | `inherit` ← `inherit` |  |  |
| 20-teile.css:192 | `.lw-bf-eintrag[aria-selected="true"] .lw-marke-stand` | Glas | `inherit` ← `inherit` | rgba(0,0,0,0.00) |  |
| 20-teile.css:196 | `.lw-bf-rechts` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 20-teile.css:198 | `.lw-bf-eintrag[aria-disabled="true"]` | Glas | `rgba(230,211,181,0.70)` ← `var(--t-aus)` |  |  |
| 20-teile.css:199 | `.lw-bf-eintrag[aria-disabled="true"][aria-selected="true"]` | Glas | `rgba(61,31,18,0.76)` ← `color-mix(in srgb,var(--auf-sand) 76%,transparent)` |  |  |
| 20-teile.css:200 | `.lw-bf-leer` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:209 | `#lw-kopf ::selection,#lw-band ::selection,#lw-seitenleiste ::selection,#lw-panel ::selection,#lw-status ::selection,.lw-platte ::selection,…` | Glas | `#3D1F12` ← `var(--auf-sand)` | #E6D3B5 |  |
| 20-teile.css:210 | `.lw-glas--sand ::selection,#lw-toasts ::selection` | Glas | `#E6D3B5` ← `var(--sand-farbe)` | #3D1F12 |  |
| 20-teile.css:226 | `.lw-leer-symbol` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:228 | `.lw-leer-text` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:232 | `.lw-leer--klein .lw-leer-text` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 20-teile.css:237 | `.lw-laedt` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 20-teile.css:240 | `.lw-glas--sand .lw-laedt` | Glas | `#3D1F12` ← `var(--auf-sand)` |  |  |
| 20-teile.css:244 | `.lw-feld-fehler` | Glas | `#FFD9CF` ← `var(--sperre)` |  |  |
| 20-teile.css:257 | `.lw-wahlkarte` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 20-teile.css:261 | `.lw-wahlkarte:is([aria-pressed="true"],[aria-checked="true"],[aria-selected="true"],.ist-gewaehlt)` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 20-teile.css:262 | `.lw-wahlkarte:is([aria-pressed="true"],[aria-checked="true"],[aria-selected="true"],.ist-gewaehlt) :is(.lw-text-leise,small,.lw-sym)` | Glas | `inherit` ← `inherit` |  |  |
| 20-teile.css:265 | `.lw-wahlkarte:is(:disabled,[aria-disabled="true"])` | Glas | `rgba(230,211,181,0.70)` ← `var(--t-aus)` | rgba(0,0,0,0.00) |  |
| 20-teile.css:267 | `.lw-wahlkarte .lw-text-leise,.lw-wahlkarte small` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 20-teile.css:272 | `.lw-bericht-zeile` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 20-teile.css:278 | `.lw-bericht-zeile--fehler>.lw-sym,.lw-bericht-zeile--fehler .lw-bericht-art` | Glas | `#FFD9CF` ← `var(--sperre)` |  |  |
| 20-teile.css:279 | `.lw-bericht-zeile--hinweis>.lw-sym,.lw-bericht-zeile--hinweis .lw-bericht-art` | Glas | `#F3DDB0` ← `var(--hinweis)` |  |  |
| 31-band.css:17 | `.lw-band-rund` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31-band.css:37 | `.lw-dreh b` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 31-band.css:48 | `.lw-band-menu-kopf` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 31-vaults.css:4 | `.lw-vp-pille` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31-vaults.css:9 | `.lw-vp-zaehler` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 31-vaults.css:13 | `.lw-vp-ort` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 31-vaults.css:18 | `.lw-vp-eintrag` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 31-vaults.css:23 | `.lw-vp-ordner,.lw-vp-abschn,.lw-vp-fund` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 31-vaults.css:26 | `.lw-vp-eintrag mark,.lw-vp-vorschau mark` | Glas | `inherit` ← `inherit` | rgba(230,211,181,0.40) |  |
| 31-vaults.css:31 | `.lw-vp-leer,.lw-vp-liste .lw-leer` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 31b-band-office.css:13 | `#lw-band-o-reiter>.lw-bo-tab` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31b-band-office.css:15 | `#lw-band-o-reiter>.lw-bo-tab[aria-selected="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 31b-band-office.css:43 | `.lw-bo-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31b-band-office.css:48 | `.lw-bo-knopf[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 31b-band-office.css:70 | `.lw-bo-teil-pfeil` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31b-band-office.css:96 | `.lw-bo-select` | Glas | `#E6D3B5` ← `var(--text)` | rgba(18,8,3,0.30) |  |
| 31b-band-office.css:100 | `.lw-bo-select option` | Glas | `#E6D3B5` ← `var(--text)` | #4A2F24 |  |
| 31b-band-office.css:105 | `.lw-bo-groesse-eingabe` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31b-band-office.css:108 | `.lw-bo-groesse-pfeil` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31b-band-office.css:114 | `.lw-bo-dreh-kopf` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 31b-band-office.css:118 | `.lw-bo-zahlblock-titel` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 31b-band-office.css:121 | `.lw-bo-zahl-label` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 31b-band-office.css:124 | `.lw-bo-zahl-eingabe` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31b-band-office.css:127 | `.lw-bo-zahl-btn` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31b-band-office.css:132 | `.lw-bo-haken` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31b-band-office.css:151 | `.lw-bo-gruppe--pop-offen>.lw-bo-ueber-btn` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 31b-band-office.css:154 | `.lw-bo-pop-kopf` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 31b-band-office.css:159 | `.lw-keytip-badge` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 31c-katalog.css:10 | `.lw-katalog-kachel` | Glas | `#E6D3B5` ← `var(--text)` | rgba(18,8,3,0.30) |  |
| 31c-katalog.css:18 | `.lw-katalog-name` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 31c-katalog.css:21 | `.lw-katalog-auf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 31c-katalog.css:35 | `.lw-katalog-galerie-kopf` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 32-seitenleiste.css:13 | `#lw-sl-reiter>button` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 32-seitenleiste.css:14 | `#lw-sl-reiter>button:hover` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 32-seitenleiste.css:16 | `#lw-sl-reiter>button.lw-angekommen,#lw-sl-reiter>button.lw-angekommen:hover` | Glas | `#3D1F12` ← `var(--auf-sand)` |  |  |
| 32-seitenleiste.css:31 | `#lw-seitenliste .lw-sl-eintrag` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 32-seitenleiste.css:40 | `.lw-sl-name` | Glas | `inherit` ← `inherit` |  |  |
| 32-seitenleiste.css:41 | `#lw-seitenliste .lw-sl-warn` | Glas | `#F3DDB0` ← `var(--hinweis)` |  |  |
| 32-seitenleiste.css:42 | `#lw-seitenliste .lw-sl-warn--sperre` | Glas | `#FFD9CF` ← `var(--sperre)` |  |  |
| 32-seitenleiste.css:44 | `#lw-seitenliste .lw-sl-eintrag[aria-current="true"],#lw-seitenliste .lw-sl-eintrag[aria-current="true"]:hover` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 32-seitenleiste.css:46 | `#lw-seitenliste .lw-sl-eintrag[aria-current="true"] .lw-sl-warn` | Glas | `#5C2028` ← `var(--bordeaux)` |  |  |
| 32-seitenleiste.css:58 | `#lw-seitenliste .lw-sl-mehr` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 32-seitenleiste.css:64 | `#lw-seitenliste .lw-sl-karte>.lw-sl-eintrag[aria-current="true"]~.lw-sl-mehr` | Glas | `#3D1F12` ← `var(--auf-sand)` |  |  |
| 32-seitenleiste.css:70 | `.lw-sl-kopf span` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 32-seitenleiste.css:95 | `.lw-sl-tipp` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 32b-navigation-suchen.css:9 | `#lw-suchen .lw-ns-suchfeld .lw-sym` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 32b-navigation-suchen.css:13 | `.lw-ns-zaehler` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 32b-navigation-suchen.css:26 | `.lw-ns-treffer` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 32b-navigation-suchen.css:28 | `.lw-ns-treffer.ist-aktiv,.lw-ns-treffer.ist-aktiv:hover` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 32b-navigation-suchen.css:32 | `.lw-ns-mark` | Glas | `#3D1F12` ← `var(--auf-sand)` | #FFE066 |  |
| 32b-navigation-suchen.css:33 | `.lw-ns-treffer.ist-aktiv .lw-ns-mark` | Glas | `#F2E6D0` ← `var(--auf-bordeaux)` | #5C2028 |  |
| 32b-navigation-suchen.css:35 | `.lw-ns-leer` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 33-flaeche.css:18 | `#lw-zoomleiste` | Glas | `#3D1F12` ← `var(--auf-sand)` |  |  |
| 33-flaeche.css:21 | `#lw-zoomleiste .lw-zl-knopf` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(0,0,0,0.00) |  |
| 33-flaeche.css:22 | `#lw-zoomleiste .lw-zl-wert` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(0,0,0,0.00) |  |
| 33-flaeche.css:38 | `.lw-schwebe` | Glas | `#E6D3B5` ← `var(--text)` | rgba(74,47,36,0.96) |  |
| 33-flaeche.css:41 | `.lw-schwebe button` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 33-flaeche.css:42 | `.lw-schwebe button:hover` | Glas | `#E6D3B5` ← `var(--text)` | rgba(230,211,181,0.16) |  |
| 33-flaeche.css:44 | `.lw-schwebe button[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 33-flaeche.css:45 | `.lw-schwebe button[aria-disabled="true"]` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 34-panel.css:13 | `#lw-panel-reiter>button[role="tab"]:not(.lw-angekommen),.lw-panel-reiter>button[role="tab"]:not(.lw-angekommen)` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 34-panel.css:15 | `#lw-panel-reiter>button[role="tab"].lw-angekommen,.lw-panel-reiter>button[role="tab"].lw-angekommen` | Glas | `#3D1F12` ← `var(--auf-sand)` |  |  |
| 34-panel.css:19 | `#lw-panel-reiter .lw-zaehlmarke,.lw-panel-zaehler` | Glas | `#F2E6D0` ← `var(--auf-bordeaux)` | #5C2028 |  |
| 34-panel.css:37 | `.lw-feldgruppe>h2,.lw-feldgruppe>h3,.lw-feldgruppe>legend,.lw-feldgruppe-titel` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 34-panel.css:39 | `.lw-feld>label,.lw-feld>span:first-child` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 34-panel.css:61 | `.lw-kachel.lw-hinweis` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 34-panel.css:63 | `.lw-kachel.lw-hinweis--sperre>.lw-sym` | Glas | `#FFD9CF` ← `var(--sperre)` |  |  |
| 34-panel.css:64 | `.lw-kachel.lw-hinweis--hinweis>.lw-sym` | Glas | `#F3DDB0` ← `var(--hinweis)` |  |  |
| 34-panel.css:65 | `.lw-kachel.lw-hinweis>.lw-hinweis-text` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 34-panel.css:67 | `.lw-kachel.lw-hinweis>.lw-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 34-panel.css:73 | `.lw-keine-hinweise .lw-geprueft` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 34-panel.css:81 | `.lw-panel-kopfzeile` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 34-panel.css:88 | `.lw-hilfe-p-knopf` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 34b-bereiche.css:10 | `.lw-border-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 34b-bereiche.css:13 | `.lw-border-knopf.ist-aktiv` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 34b-bereiche.css:15 | `.lw-border-zaehler` | Glas | `#F2E6D0` ← `var(--auf-bordeaux)` | #5C2028 |  |
| 34b-bereiche.css:28 | `.lw-bereiche-unten-titel` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 34c-auswahlbereich.css:5 | `.lw-auswahl-auge-alle` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 34c-auswahlbereich.css:9 | `.lw-auswahl-zeile` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 34c-auswahlbereich.css:13 | `.lw-auswahl-zeile.ist-aktiv,.lw-auswahl-zeile.ist-aktiv:hover` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 34c-auswahlbereich.css:19 | `.lw-auswahl-wahl` | Glas | `inherit` ← `inherit` | rgba(0,0,0,0.00) |  |
| 34c-auswahlbereich.css:27 | `.lw-auswahl-aktion` | Glas | `inherit` ← `inherit` | rgba(0,0,0,0.00) |  |
| 34d-formatvorlagen.css:4 | `.lw-fv-vorschau` | Glas | `#E6D3B5` ← `var(--text)` | #4A2F24 |  |
| 34d-formatvorlagen.css:6 | `.lw-fv-vorschau-meta` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 34d-formatvorlagen.css:15 | `.lw-fv-eintrag` | Glas | `#E6D3B5` ← `var(--text)` | #4A2F24 |  |
| 34d-formatvorlagen.css:22 | `.lw-fv-groesse` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 34e-verlauf.css:4 | `.lw-verlauf-zeile` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 34e-verlauf.css:7 | `.lw-verlauf-zeile.ist-aktiv,.lw-verlauf-zeile.ist-aktiv:hover` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 34e-verlauf.css:8 | `.lw-verlauf-wahl` | Glas | `inherit` ← `inherit` | rgba(0,0,0,0.00) |  |
| 35-htmldossier.css:3 | `.lw-hd` | Glas | `#E6D3B5` ← `var(--text)` | #35231A |  |
| 35-htmldossier.css:5 | `.lw-hd-titel` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 40-seite.css:5 | `.lw-seite` | Papier | `#2C100E` ← `#2C100E` | #FFFFFF |  |
| 40-seite.css:11 | `.lw-ueberlauf` | Glas | `#FFD9CF` ← `var(--sperre)` | rgba(92,32,40,0.62) |  |
| 40-seite.css:20 | `.lw-rahmen[data-leer="true"]::before` | Glas | `#8A6F63` ← `#8A6F63` |  |  |
| 40-seite.css:22 | `.lw-b[data-leer="true"]:not([data-liste])::before` | Glas | `inherit` ← `inherit` |  |  |
| 40-seite.css:31 | `:where(.lw-b)` | Glas | `#2C100E` ← `#2C100E` |  |  |
| 40-seite.css:62 | `table.lw-tabelle` | Glas | `#2C100E` ← `#2C100E` |  |  |
| 40-seite.css:80 | `mark[data-farbe]` | Glas | `inherit` ← `inherit` |  |  |
| 40-seite.css:86 | `.lw-treffer` | Glas | `inherit` ← `inherit` | rgba(163,84,45,0.22) |  |
| 40-seite.css:87 | `.lw-treffer--aktuell` | Glas | `#FFFFFF` ← `#FFFFFF` | #E6D3B5 |  |
| 40-seite.css:88 | `.lw-b a` | Glas | `#8F3E2E` ← `#8F3E2E` |  |  |
| 40b-fluss.css:9 | `.lw-fluss-plus` | Glas | `#F2E6D0` ← `var(--auf-bordeaux)` | #5C2028 |  |
| 41-seitengestalt.css:7 | `.lw-seite > .lw-wasserzeichen > span` | Papier | `#9E9E9E` ← `var(--lw-wz-farbe, #9E9E9E)` |  |  |
| 41-seitengestalt.css:11 | `.lw-sg-farbe` | Glas | `inherit` ← `inherit` | rgba(0,0,0,0.00) |  |
| 43-pdfwerkstatt.css:11 | `.lw-pw-datei` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 43-pdfwerkstatt.css:12 | `.lw-pw-datei[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 43-pdfwerkstatt.css:16 | `.lw-pw-leer,.lw-pw-hinweis` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 43-pdfwerkstatt.css:17 | `.lw-pw-hinweis--breit` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.07) |  |
| 43-pdfwerkstatt.css:21 | `.lw-pw-karte` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 43-pdfwerkstatt.css:22 | `.lw-pw-karte[aria-selected="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 43-pdfwerkstatt.css:35 | `.lw-pw-treffer-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 43-pdfwerkstatt.css:41 | `.lw-pw-lz-titel` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 43-pdfwerkstatt.css:47 | `.lw-pw-text` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 49-beamer.css:4 | `.lw-beamer-zeile` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 49-beamer.css:5 | `.lw-beamer-dieser` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 49-beamer.css:6 | `.lw-beamer-meldung` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 49-beamer.css:8 | `.lw-beamer-schritte-box h3` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 49-beamer.css:9 | `.lw-beamer-schritte` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 50-ansichten.css:17 | `:is(#ansicht-bibliothek,#ansicht-funktionen) .lw-zaehlmarke` | Glas | `#E6D3B5` ← `var(--text-3)` | rgba(0,0,0,0.00) |  |
| 50-ansichten.css:19 | `.lw-an-paar` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 50-ansichten.css:24 | `.lw-bib-kopf .lw-status-chip` | Glas | `#FFD9CF` ← `var(--sperre)` | rgba(92,32,40,0.62) |  |
| 50-ansichten.css:27 | `.lw-karte` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 50-ansichten.css:28 | `.lw-karte-offen` | Glas | `inherit` ← `inherit` | rgba(255,255,255,0.04) |  |
| 50-ansichten.css:39 | `.lw-karte-meta` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 50-ansichten.css:43 | `.lw-leer` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 50-ansichten.css:45 | `.lw-leer h2` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 50-ansichten.css:60 | `.lw-tabelle-ui th` | Glas | `#E6D3B5` ← `var(--text-3)` | #4A2F24 |  |
| 50-ansichten.css:70 | `.lw-tabelle-ui td.lw-spalte-id` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 50-ansichten.css:77 | `.lw-fn-leer` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 52-export.css:8 | `.lw-ex` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 52-export.css:16 | `.lw-ex-ok` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 52-export.css:17 | `.lw-ex-ok>.lw-sym` | Glas | `#E6D3B5` ← `var(--ok)` |  |  |
| 52-export.css:20 | `.lw-ex-beheben-titel` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 52-export.css:21 | `.lw-ex-beheben-titel>.lw-sym` | Glas | `#FFD9CF` ← `var(--sperre)` |  |  |
| 52-export.css:25 | `.lw-ex-zeile` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 58-werkzeugleiste.css:7 | `#lw-werkzeugleiste .lw-wl-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 58-werkzeugleiste.css:10 | `#lw-werkzeugleiste .lw-wl-knopf[aria-pressed="true"],#lw-werkzeugleiste .lw-wl-knopf[aria-pressed="true"]:hover` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 58-werkzeugleiste.css:35 | `.lw-wl-griff .lw-wl-pille` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 58-werkzeugleiste.css:48 | `#lw-werkzeugleiste .lw-wl-mat` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 58c-flyout.css:4 | `.lw-wl-flyout-eintrag` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 58c-flyout.css:6 | `.lw-wl-flyout-eintrag.ist-aktiv,.lw-wl-flyout-eintrag.ist-aktiv:hover` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 58c-flyout.css:12 | `.lw-wl-flyout-taste` | Glas | `inherit` ← `inherit` | rgba(255,255,255,0.04) |  |
| 58c-flyout.css:18 | `.lw-wl-vorschau-mass` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 59-kasten.css:4 | `.lw-kasten` | Glas | `#E6D3B5` ← `var(--text)` | #4A2F24 |  |
| 59-kasten.css:9 | `.lw-kasten-kopf` | Glas | `#E6D3B5` ← `var(--k-kopf)` |  |  |
| 59-kasten.css:12 | `.lw-kasten-text[data-leer="true"]::before,.lw-kasten-liste[data-leer="true"]::before` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 59-kasten.css:16 | `.lw-kasten-nr` | Glas | `#E6D3B5` ← `var(--k-kopf)` |  |  |
| 59-kasten.css:24 | `.lw-kasten-loesung-name` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 59-kasten.css:29 | `.lw-dialog--kasten .lw-kd-feld` | Glas | `#E6D3B5` ← `var(--text)` | rgba(18,8,3,0.30) |  |
| 59-kasten.css:43 | `.lw-kasten[data-art="teil"] .lw-kasten-liste` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 59-lp-einfuegen.css:4 | `.lw-lpe h3` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 59-lp-einfuegen.css:6 | `.lw-lpe-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 59-lp-einfuegen.css:7 | `.lw-lpe-knopf small` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 59-lp-einfuegen.css:15 | `.lw-lpz-stationen h4` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 59-lp-einfuegen.css:20 | `.lw-lpd-griff` | Glas | `#E6D3B5` ← `var(--text-2)` | rgba(255,255,255,0.04) |  |
| 59-lp-einfuegen.css:22 | `.lw-lpd-griff:hover` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 59-lp-zeichner.css:13 | `.lw-lp.lw-lp.lw-lp .lp-defekt` | Glas | `#5A4D40` ← `#5A4D40` | #F2F2F2 |  |
| 59-lp-zeichner.css:16 | `:where(.lw-lp .lw-rahmen.page > .lw-b)` | Glas | `inherit` ← `inherit` |  |  |
| 59-lp-zeichner.css:30 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="standard"]` | Glas | `#241812` ← `#241812` |  |  |
| 59-lp-zeichner.css:31 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="ueberschrift1"]` | Glas | `#5B3A29` ← `#5B3A29` |  |  |
| 59-lp-zeichner.css:32 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="ueberschrift2"]` | Glas | `#6F4833` ← `#6F4833` |  |  |
| 59-lp-zeichner.css:33 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="ueberschrift3"]` | Glas | `#5B3A29` ← `#5B3A29` |  |  |
| 59-lp-zeichner.css:34 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="keinleerraum"]` | Glas | `#241812` ← `#241812` |  |  |
| 59-lp-zeichner.css:35 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="titel"]` | Glas | `#C49A6C` ← `#C49A6C` |  |  |
| 59-lp-zeichner.css:36 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="untertitel"]` | Glas | `#FFFFFF` ← `#FFFFFF` |  |  |
| 59-lp-zeichner.css:37 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="listenabsatz"]` | Glas | `#241812` ← `#241812` |  |  |
| 59-lp-zeichner.css:38 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="zitat"]` | Glas | `#704A38` ← `#704A38` |  |  |
| 59-lp-zeichner.css:39 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="intensiveszitat"]` | Glas | `#A27341` ← `#A27341` |  |  |
| 59-lp-zeichner.css:40 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="inhaltsverzeichnisueberschrift"]` | Glas | `#A27341` ← `#A27341` |  |  |
| 59-lp-zeichner.css:41 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="ueberschriftkalenderwochen"]` | Glas | `#5B3A29` ← `#5B3A29` |  |  |
| 59-lp-zeichner.css:42 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="lernziele"]` | Glas | `#5B3A29` ← `#5B3A29` |  |  |
| 59-lp-zeichner.css:43 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="arbeitsauftragsleiste"]` | Glas | `#FFFFFF` ← `#FFFFFF` |  |  |
| 59-lp-zeichner.css:44 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="praxissituation"]` | Glas | `#976B3F` ← `#976B3F` |  | REF-Schrift #976B3F |
| 59-lp-zeichner.css:45 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="unterrichtsplanung"]` | Glas | `#FFFFFF` ← `#FFFFFF` |  |  |
| 59-lp-zeichner.css:46 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="glossartext"]` | Glas | `#241812` ← `#241812` |  |  |
| 59-lp-zeichner.css:47 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="glossar"]` | Glas | `#FFFFFF` ← `#FFFFFF` |  |  |
| 59-lp-zeichner.css:48 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="lernzieltext"]` | Glas | `#241812` ← `#241812` |  |  |
| 59-lp-zeichner.css:49 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="lernzielkstufe"]` | Glas | `#FFFFFF` ← `#FFFFFF` |  |  |
| 59-lp-zeichner.css:50 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="siekoennen"]` | Glas | `#442B1E` ← `#442B1E` |  |  |
| 59-lp-zeichner.css:51 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="vorwissenfragen"]` | Glas | `#FFFFFF` ← `#FFFFFF` |  |  |
| 59-lp-zeichner.css:52 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="vorwissentext"]` | Glas | `#241812` ← `#241812` |  |  |
| 59-lp-zeichner.css:53 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="titelhilfe"]` | Glas | `#976B3F` ← `#976B3F` |  | REF-Schrift #976B3F |
| 59-lp-zeichner.css:54 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="hilfetext"]` | Glas | `#241812` ← `#241812` |  |  |
| 59-lp-zeichner.css:55 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="kwwochentitel"]` | Glas | `#5B3A29` ← `#5B3A29` |  |  |
| 59-lp-zeichner.css:56 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="kwlerncheck"]` | Glas | `#5B3A29` ← `#5B3A29` |  |  |
| 59-lp-zeichner.css:57 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="aufzaehlung"]` | Glas | `#241812` ← `#241812` |  |  |
| 59-lp-zeichner.css:58 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="schoeneueberschrift"]` | Glas | `#5B3A29` ← `#5B3A29` |  |  |
| 59-lp-zeichner.css:61 | `.lw-lp.lw-lp.lw-lp bs-t .v-schwachehervorhebung` | Glas | `#704A38` ← `#704A38` |  |  |
| 59-lp-zeichner.css:62 | `.lw-lp.lw-lp.lw-lp bs-t .v-intensivehervorhebung` | Glas | `#A27341` ← `#A27341` |  |  |
| 59-lp-zeichner.css:63 | `.lw-lp.lw-lp.lw-lp bs-t .v-schwacherverweis` | Glas | `#8F5F47` ← `#8F5F47` |  |  |
| 59-lp-zeichner.css:64 | `.lw-lp.lw-lp.lw-lp bs-t .v-intensiververweis` | Glas | `#A27341` ← `#A27341` |  |  |
| 59-lp-zeichner.css:65 | `.lw-lp.lw-lp.lw-lp bs-t .v-buchtitel` | Glas | `#FFFFFF` ← `#FFFFFF` |  |  |
| 59-sonderbausteine.css:8 | `.lw-kasten[data-sonder] .lw-kasten-eintrag .lw-sb-sym` | Glas | `#E6D3B5` ← `var(--k-kopf)` |  |  |
| 59-sonderbausteine.css:9 | `.lw-kasten[data-sonder] .lw-kasten-eintrag-titel` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 59-sonderbausteine.css:17 | `.lw-kasten[data-sonder="band"] .lw-kasten-eintrag[data-feld="seite"]` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 59-sonderbausteine.css:23 | `.lw-sb-k[data-fehler]` | Glas | `#F3DDB0` ← `var(--hinweis)` |  |  |
| 60-absatzmarken.css:32 | `.am-ebene .am-marke` | Glas | `#2F7FD0` ← `var(--am-farbe)` |  |  |
| 60-kern.css:16 | `.lw-vorlagen-eintrag` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 60-kern.css:18 | `.lw-vorlagen-eintrag[aria-selected="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 60-kern.css:20 | `.lw-vorlagen-eintrag small` | Glas | `inherit` ← `inherit` |  |  |
| 60-kern.css:22 | `.lw-leise` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 60-kern.css:49 | `.lw-unbekannt` | Glas | `#764A21` ← `#764A21` |  |  |
| 60-kern.css:56 | `.lw-seite .lw-feld>span:first-child` | Papier | `inherit` ← `inherit` |  |  |
| 60-kern.css:64 | `.lw-seite .lw-zusatz` | Papier | `#2C100E` ← `#2C100E` |  |  |
| 60-kern.css:65 | `.lw-seite .lw-kopfzeile,.lw-seite .lw-fusszeile` | Papier | `#6B5548` ← `#6B5548` |  |  |
| 60-kern.css:73 | `.lw-seite .lw-fn-text[data-leer="true"]` | Papier | `#8A6F63` ← `#8A6F63` |  |  |
| 60-kern.css:75 | `.lw-seite span[data-lw-ref][data-fehlt="true"]` | Papier | `#8F3E2E` ← `#8F3E2E` |  |  |
| 60-kern.css:76 | `.lw-seite a[href]` | Papier | `#764A21` ← `#764A21` |  |  |
| 60-kern.css:88 | `.lw-seite .lw-vz-leer` | Papier | `#8A6F63` ← `#8A6F63` |  |  |
| 60-kern.css:89 | `.lw-seite figure.lw-bild figcaption` | Papier | `#2C100E` ← `#2C100E` |  |  |
| 60-kern.css:98 | `#lw-seiten .lw-seite[data-fassung]::after` | Papier | `#FFFFFF` ← `#fff` | #B88A2E |  |
| 60-kern.css:120 | `.lw-seite .lw-anfasser` | Papier | `#2C100E` ← `#2C100E` | #FFFFFF |  |
| 60-kern.css:125 | `.lw-seite .lw-beigabe` | Papier | `#2C100E` ← `#2C100E` |  |  |
| 60-kern.css:133 | `#lw-schau` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | #000000 |  |
| 60-kern.css:147 | `.lw-schau-schluss p` | Glas | `#DBC9B0` ← `var(--rahmen-text-2)` |  |  |
| 60-kern.css:151 | `.lw-schau-leiste .lw-symbolknopf` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | rgba(0,0,0,0.00) |  |
| 60-kern.css:156 | `.lw-schau-zaehler` | Glas | `#F2EBE2` ← `var(--rahmen-text)` |  |  |
| 60-kern.css:160 | `.lw-schau-uebersicht h2` | Glas | `#F2EBE2` ← `var(--rahmen-text)` |  |  |
| 60-kern.css:165 | `.lw-schau-karte-nr` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | #38291C |  |
| 68b-vorlagenpakete.css:9 | `.lw-vp-filtername` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 68b-vorlagenpakete.css:15 | `.lw-vp-gruppe-titel` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 68b-vorlagenpakete.css:25 | `.lw-vp-plakette` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 68b-vorlagenpakete.css:26 | `.lw-vp-plakette[data-herkunft="original"]` | Glas | `#3D1F12` ← `var(--auf-akzent)` | rgba(230,211,181,0.86) |  |
| 68b-vorlagenpakete.css:41 | `.lw-vp-fakten dt` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 68b-vorlagenpakete.css:51 | `.lw-vp-seite` | Glas | `#2C100E` ← `#2C100E` |  |  |
| 68b-vorlagenpakete.css:52 | `.lw-vp-seite .lw-kopfzeile,.lw-vp-seite .lw-fusszeile` | Glas | `#6B5548` ← `#6B5548` |  |  |
| 69-seitenvorlagen.css:6 | `.lw-sv-eintrag` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 69-seitenvorlagen.css:8 | `.lw-sv-eintrag:has(input:checked)` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 69-seitenvorlagen.css:9 | `.lw-sv-eintrag:has(input:checked) .lw-sv-text` | Glas | `#3D1F12` ← `var(--auf-sand)` |  |  |
| 69-seitenvorlagen.css:14 | `.lw-sv-text` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 70-notizen-plus.css:5 | `.lw-notizen-lt` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 70-notizen-plus.css:6 | `.lw-notizen-lliste` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 70-notizen-plus.css:13 | `.lw-ref-loesung .lw-ref-loesung-text` | Glas | `#DBC9B0` ← `var(--rahmen-text-2)` |  |  |
| 70-notizen-plus.css:23 | `:where(#lw-schau,#lw-fm) .lw-knopf,:where(#lw-schau,#lw-fm) .lw-symbolknopf` | Glas | `#E6D3B5` ← `var(--text)` | #4A2F24 |  |
| 70-notizen-plus.css:27 | `:where(#lw-schau,#lw-fm) .lw-knopf--haupt` | Glas | `#3D1F12` ← `var(--auf-akzent)` | rgba(230,211,181,0.86) |  |
| 70-notizen-plus.css:32 | `:where(#lw-schau,#lw-fm) .lw-knopf--leise` | Glas | `#E6D3B5` ← `var(--text-2)` | rgba(0,0,0,0.00) |  |
| 70-notizen-plus.css:33 | `:where(#lw-schau,#lw-fm) .lw-knopf--leise:hover` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.07) |  |
| 70-notizen-plus.css:35 | `:where(#lw-schau,#lw-fm) .lw-symbolknopf` | Glas | `#E6D3B5` ← `var(--text-2)` | rgba(0,0,0,0.00) |  |
| 70-notizen-plus.css:36 | `:where(#lw-schau,#lw-fm) .lw-symbolknopf:hover` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.07) |  |
| 70-notizen-plus.css:38 | `:where(#lw-schau,#lw-fm) .lw-knopf[aria-pressed="true"],:where(#lw-schau,#lw-fm) .lw-symbolknopf[aria-pressed="true"]` | Glas | `#E6D3B5` ← `var(--text)` | rgba(230,211,181,0.16) |  |
| 70-notizen-plus.css:39 | `:where(#lw-schau,#lw-fm) .lw-knopf--haupt[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-akzent)` | rgba(230,211,181,0.86) |  |
| 70-notizen-plus.css:40 | `:where(#lw-schau,#lw-fm) .lw-knopf[aria-disabled="true"],:where(#lw-schau,#lw-fm) .lw-knopf:disabled,:where(#lw-schau,#lw-fm) .lw-symbolkno…` | Glas | `#E6D3B5` ← `var(--text-3)` | rgba(255,255,255,0.07) |  |
| 70-notizen-plus.css:41 | `:where(#lw-schau,#lw-fm) .lw-knopf[aria-disabled="true"]:hover,:where(#lw-schau,#lw-fm) .lw-knopf[aria-disabled="true"]:active,:where(#lw-s…` | Glas | `#E6D3B5` ← `var(--text-3)` | rgba(255,255,255,0.07) |  |
| 70-notizen-plus.css:45 | `:where(#lw-schau,#lw-fm) .lw-text-leise` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 70-notizen-plus.css:46 | `:where(#lw-schau,#lw-fm) kbd` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.07) |  |
| 70-notizen-plus.css:48 | `.lw-schau-leiste .lw-symbolknopf` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | rgba(0,0,0,0.00) |  |
| 71-bibliothek-plus.css:5 | `.lw-bib-filterfeld` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 71-bibliothek-plus.css:6 | `.lw-bib-filterfeld>span` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 71-bibliothek-plus.css:17 | `#ansicht-bibliothek .lw-bib-chip` | Glas | `#E6D3B5` ← `var(--text)` | rgba(230,211,181,0.16) |  |
| 72-suchen.css:5 | `::highlight(lw-treffer)` | Glas | `#E6D3B5` ← `var(--text)` | #BA7F62 |  |
| 72-suchen.css:6 | `::highlight(lw-treffer-aktuell)` | Glas | `#3D1F12` ← `var(--auf-akzent)` | #E6D3B5 |  |
| 72-suchen.css:10 | `.lw-suchleiste` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 72-suchen.css:15 | `.lw-such-zaehler` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 74-schreibhilfen.css:5 | `.lw-feldgruppe mark` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 74-schreibhilfen.css:17 | `#lw-lineal` | Glas | `#E6D3B5` ← `var(--text)` | rgba(61,31,18,0.88) |  |
| 74-schreibhilfen.css:23 | `.lw-lineal-zahl` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 74-schreibhilfen.css:26 | `.lw-lineal-info` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 76-felder-serie.css:8 | `.lw-ff-zeile>span` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 79b-lineal-marken.css:28 | `.lw-lineal-ziehtipp` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 80-pruefregeln.css:11 | `.lw-pr-regeln .lw-zaehlmarke[data-stand="ok"],.lw-pr-regeln .lw-zaehlmarke[data-stand="aus"]` | Glas | `#E6D3B5` ← `var(--text-3)` | rgba(0,0,0,0.00) |  |
| 81-kopffuss-fussnoten.css:9 | `.lw-kfd-feld > span` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 81-kopffuss-fussnoten.css:13 | `.lw-kfd-blatt` | Glas | `#E6D3B5` ← `var(--text)` | #FFFFFF |  |
| 81-kopffuss-fussnoten.css:14 | `.lw-kfd-blattname` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 81-kopffuss-fussnoten.css:20 | `.lw-kfd-zeile > .lw-kfd-leer` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 82-hilfe.css:5 | `.lw-hilfe-text` | Glas | `#E6D3B5` ← `var(--text)` | rgba(18,8,3,0.30) |  |
| 82-hilfe.css:7 | `.lw-hilfe-details summary` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 82-hilfe.css:16 | `.lw-hilfe-zeile s` | Glas | `#FFD9CF` ← `var(--sperre)` |  |  |
| 82-hilfe.css:17 | `.lw-hilfe-zeile ins` | Glas | `#E6D3B5` ← `var(--ok)` |  |  |
| 82-hilfe.css:26 | `.lw-hilfe-kachel` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 82-hilfe.css:29 | `.lw-hilfe-kachel-bild` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 82-hilfe.css:33 | `.lw-hilfe-kachel-geht` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 82-hilfe.css:34 | `.lw-hilfe-kachel-grund` | Glas | `#F3DDB0` ← `var(--hinweis)` |  |  |
| 82-hilfe.css:39 | `.lw-hilfe-kachel[aria-disabled="true"] .lw-hilfe-kachel-bild` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.07) |  |
| 83-diagramme-formeln.css:8 | `.lw-gf-zeile>span` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 83-diagramme-formeln.css:20 | `.lw-dg-gitter th` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 83-diagramme-formeln.css:24 | `.lw-dg-vorschau-rahmen` | Glas | `#E6D3B5` ← `var(--text)` | #FFFFFF |  |
| 83-diagramme-formeln.css:34 | `.lw-fm-vorschau` | Glas | `#E6D3B5` ← `var(--text)` | #FFFFFF |  |
| 83-verzeichnis-navigation.css:9 | `.lw-vzd-zeile>span` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 83-verzeichnis-navigation.css:15 | `.lw-vzd-seite` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 83-verzeichnis-navigation.css:16 | `.lw-vzd-leer,.lw-vzd-zaehler` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 83-verzeichnis-navigation.css:23 | `#lw-nav .lw-nav-suche input` | Glas | `#E6D3B5` ← `var(--text)` | rgba(18,8,3,0.30) |  |
| 83-verzeichnis-navigation.css:25 | `#lw-nav .lw-nav-suche .lw-sym` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 83-verzeichnis-navigation.css:26 | `#lw-nav .lw-nav-suche input::placeholder` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 83-verzeichnis-navigation.css:29 | `.lw-nav-gruppentitel` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 83-verzeichnis-navigation.css:31 | `.lw-nav-eintrag` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 83-verzeichnis-navigation.css:34 | `.lw-nav-eintrag[aria-selected="true"],.lw-nav-eintrag[aria-selected="true"]:hover` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 83-verzeichnis-navigation.css:39 | `.lw-nav-seite` | Glas | `inherit` ← `inherit` |  |  |
| 83-verzeichnis-navigation.css:40 | `.lw-nav-leer` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 84-kommentare.css:10 | `.lw-kommentare` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 84-kommentare.css:27 | `::highlight(lw-kommentar-entwurf)` | Glas | `#E6D3B5` ← `var(--text)` | rgba(230,211,181,0.16) |  |
| 84-kommentare.css:46 | `.lw-km-karte[data-erledigt="ja"]` | Glas | `#E6D3B5` ← `var(--text-3)` | rgba(18,8,3,0.30) |  |
| 84-kommentare.css:48 | `.lw-km-karte[data-erledigt="ja"] .lw-km-text,.lw-km-karte[data-erledigt="ja"] .lw-km-autor` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 84-kommentare.css:50 | `.lw-km-autor` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 84-kommentare.css:51 | `.lw-km-zeit` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 84-kommentare.css:52 | `.lw-km-marke` | Glas | `#E6D3B5` ← `var(--text-2)` | rgba(255,255,255,0.07) |  |
| 84-kommentare.css:53 | `.lw-km-stelle` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 84-kommentare.css:54 | `.lw-km-stelle b` | Glas | `#F3DDB0` ← `var(--hinweis)` |  |  |
| 84-kommentare.css:56 | `.lw-km-text` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 84-kommentare.css:65 | `.lw-km-label` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 84b-mermaid.css:13 | `.lw-mm-vorschau` | Glas | `#E6D3B5` ← `var(--text)` | #FFFFFF |  |
| 85-verweise.css:4 | `.lw-vw-vorschau` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 86-vergleich.css:15 | `.lw-vg-wer` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 86-vergleich.css:19 | `.lw-vg-weitere` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 86-vergleich.css:21 | `.lw-vg-legende.lw-hell` | Papier | `#623D2E` ← `var(--text-2)` | #FFFFFF |  |
| 86-vergleich.css:22 | `.lw-vg-legende,.lw-vg-stand` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 86-vergleich.css:24 | `.lw-vg-text` | Glas | `#E6D3B5` ← `var(--text)` | #FFFFFF |  |
| 86-vergleich.css:27 | `.lw-vg-seite` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 86-vergleich.css:29 | `.lw-vg-ort` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 86-vergleich.css:31 | `.lw-vg-neu` | Glas | `#E6D3B5` ← `var(--text)` | #A9E5A0 |  |
| 86-vergleich.css:32 | `.lw-vg-weg` | Glas | `#E6D3B5` ← `var(--text-2)` | #F8B3D1 |  |
| 86-vergleich.css:35 | `.lw-vg-gleich summary` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 87-fassung-bausteine.css:10 | `.lw-fa-chip--lehr` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 87-fassung-bausteine.css:11 | `.lw-fa-chip--lern` | Glas | `#E6D3B5` ← `var(--text)` | rgba(230,211,181,0.16) |  |
| 88-schutz.css:4 | `.lw-schutz-band` | Glas | `#FFD9CF` ← `var(--sperre)` | rgba(92,32,40,0.62) |  |
| 88-schutz.css:7 | `.lw-schutz-band-text` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 88-schutz.css:8 | `.lw-schutz-band-text>b` | Glas | `#FFD9CF` ← `var(--sperre)` |  |  |
| 88-schutz.css:12 | `.lw-schutz-feldhinweis` | Glas | `#E6D3B5` ← `var(--text)` | rgba(74,47,36,0.96) |  |
| 88-schutz.css:17 | `.lw-schutz-arten>legend` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 88-schutz.css:29 | `.lw-seite .lw-schutz-eingabe` | Papier | `#2C100E` ← `var(--text)` | #FFFFFF |  |
| 88-schutz.css:33 | `.lw-seite .lw-schutz-wert` | Papier | `#623D2E` ← `var(--text-2)` |  |  |
| 89-vorlesen.css:5 | `::highlight(lw-vorlesen)` | Glas | `#E6D3B5` ← `var(--text)` | rgba(230,211,181,0.16) |  |
| 89-vorlesen.css:12 | `.lw-vorlesen` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 89-vorlesen.css:14 | `.lw-vl-zeile label` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 89-vorlesen.css:19 | `.lw-vorlesen .lw-symbolknopf[data-vorlesen="spielen"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 89-vorlesen.css:20 | `.lw-vl-wert` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 89-vorlesen.css:21 | `.lw-vl-stand` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 89-vorlesen.css:22 | `.lw-vl-klein` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 90-bilder.css:41 | `.lw-zuschnitt-info,.lw-zuschnitt-hilfe` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 91-formen.css:13 | `.lw-formen-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 91-formen.css:21 | `.lw-farbknopf` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 92-symbole.css:12 | `.lw-sy-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 92-symbole.css:13 | `.lw-sy-knopf[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 92-symbole.css:36 | `.lw-sb-art` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 92-symbole.css:37 | `.lw-sb-art[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 93-folien.css:17 | `.lw-fo-nr-text` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 93-folien.css:23 | `.lw-fo-karte` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 93-folien.css:24 | `.lw-fo-karte[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 94-master.css:12 | `.lw-ma-farbe` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 94-master.css:14 | `.lw-ma-farbe[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 94-master.css:31 | `.lw-musterleiste-chip` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 94-master.css:32 | `.lw-musterleiste-chip[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 94-master.css:38 | `body.lw-musteransicht #lw-seiten .lw-seite[data-muster-name]::before` | Papier | `#2C100E` ← `var(--text)` |  |  |
| 94-master.css:44 | `.lw-de-karte` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 94-master.css:46 | `.lw-de-karte[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 94-master.css:65 | `.lw-de-paar.ist-schwach` | Glas | `#FFD9CF` ← `var(--sperre)` |  |  |
| 94-master.css:70 | `html[data-lw-design] .lw-seite` | Papier | `LAUFZEIT(--lw-d-text)` ← `var(--lw-d-text)` |  |  |
| 94-master.css:71 | `html[data-lw-design] .lw-seite .lw-rahmen[data-leer="true"]::before` | Papier | `LAUFZEIT(--lw-d-leise)` ← `var(--lw-d-leise)` |  |  |
| 94-master.css:73 | `html[data-lw-design] .lw-seite table.lw-tabelle` | Papier | `LAUFZEIT(--lw-d-text)` ← `var(--lw-d-text)` |  |  |
| 94-master.css:75 | `html[data-lw-design] .lw-seite .lw-tabelle th` | Papier | `LAUFZEIT(--lw-d-text)` ← `var(--lw-d-text)` | LAUFZEIT(--lw-d-flaeche) |  |
| 94-master.css:76 | `html[data-lw-design] .lw-seite a[href]` | Papier | `LAUFZEIT(--lw-d-link)` ← `var(--lw-d-link)` |  |  |
| 94-master.css:77 | `html[data-lw-design] .lw-seite .lw-zusatz,html[data-lw-design] .lw-seite figure.lw-bild figcaption` | Papier | `LAUFZEIT(--lw-d-text)` ← `var(--lw-d-text)` |  |  |
| 94-master.css:80 | `html[data-lw-design] .lw-seite .lw-vz-leer` | Papier | `LAUFZEIT(--lw-d-leise)` ← `var(--lw-d-leise)` |  |  |
| 94-master.css:81 | `html[data-lw-design] .lw-seite span[data-lw-ref][data-fehlt="true"]` | Papier | `LAUFZEIT(--lw-d-link)` ← `var(--lw-d-link)` |  |  |
| 94-master.css:82 | `html[data-lw-design] .lw-seite .lw-kopfzeile,html[data-lw-design] .lw-seite .lw-fusszeile` | Papier | `LAUFZEIT(--lw-d-kopf)` ← `var(--lw-d-kopf)` |  |  |
| 94-master.css:83 | `html[data-lw-design] .lw-seite .lw-fn-text[data-leer="true"]` | Papier | `LAUFZEIT(--lw-d-leise)` ← `var(--lw-d-leise)` |  |  |
| 94-master.css:84 | `html[data-lw-design] .lw-seite mark[data-farbe]` | Papier | `#2C100E` ← `#2C100E` |  |  |
| 94-master.css:85 | `html[data-lw-design] .lw-seite .lw-beigabe` | Papier | `LAUFZEIT(--lw-d-text)` ← `var(--lw-d-text)` |  |  |
| 94-master.css:86 | `html[data-lw-design] .lw-seite .lw-foliennr` | Papier | `LAUFZEIT(--lw-d-text)` ← `var(--lw-d-text)` |  |  |
| 95-notizen.css:9 | `.lw-notizen-titel` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 95-notizen.css:12 | `.lw-ref` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | #38291C |  |
| 95-notizen.css:16 | `.lw-ref-titel` | Glas | `#DBC9B0` ← `var(--rahmen-text-2)` |  |  |
| 95-notizen.css:21 | `.lw-ref-ende` | Glas | `#DBC9B0` ← `var(--rahmen-text-2)` |  |  |
| 95-notizen.css:26 | `.lw-ref-leer` | Glas | `#DBC9B0` ← `var(--rahmen-text-2)` |  |  |
| 95-notizen.css:29 | `.lw-ref-etikett` | Glas | `#DBC9B0` ← `var(--rahmen-text-2)` |  |  |
| 95-notizen.css:33 | `.lw-ref-rechts .lw-ref-knopf` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | #38291C |  |
| 95-notizen.css:34 | `.lw-ref-kopplung` | Glas | `#DBC9B0` ← `var(--rahmen-text-2)` |  |  |
| 95-notizen.css:40 | `.lw-hz-wahl` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 95-notizen.css:42 | `.lw-hz-wahl[aria-pressed="true"],.lw-hz-wahl[aria-checked="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 96-bewegung.css:9 | `.lw-seite .lw-ueb-marke,.lw-seite .lw-ani-marke` | Papier | `#F2EBE2` ← `var(--rahmen-text)` | #38291C |  |
| 96-bewegung.css:17 | `.lw-ueb-knopf` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 96-bewegung.css:19 | `.lw-ueb-knopf[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 96-bewegung.css:22 | `.lw-ueb-symbol` | Glas | `#E6D3B5` ← `var(--text-2)` | #4A2F24 |  |
| 96-bewegung.css:39 | `.lw-ueb-bild--a` | Glas | `#38291C` ← `var(--rahmen)` | rgba(255,255,255,0.10) |  |
| 96-bewegung.css:40 | `.lw-ueb-bild--b` | Glas | `#3D1F12` ← `var(--auf-akzent)` | rgba(230,211,181,0.86) |  |
| 96-bewegung.css:48 | `.lw-ani-zeile` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 96-bewegung.css:50 | `.lw-ani-zeile[aria-pressed="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 96-bewegung.css:51 | `.lw-ani-zeile[aria-pressed="true"] .lw-ani-nr,.lw-ani-zeile[aria-pressed="true"] .lw-ani-art,.lw-ani-zeile[aria-pressed="true"] .lw-ani-sta…` | Glas | `inherit` ← `inherit` |  |  |
| 96-bewegung.css:52 | `.lw-ani-zeile[aria-pressed="true"].ist-fehlt .lw-ani-ziel` | Glas | `#5C2028` ← `var(--bordeaux)` |  |  |
| 96-bewegung.css:54 | `.lw-ani-zeile.ist-fehlt .lw-ani-ziel` | Glas | `#FFD9CF` ← `var(--sperre)` |  |  |
| 96-bewegung.css:55 | `.lw-ani-nr` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 96-bewegung.css:57 | `.lw-ani-art,.lw-ani-start` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 97-medien.css:3 | `.lw-medium,.lw-medium-spieler` | Glas | `#FFFFFF` ← `#fff` | #1F1F1F |  |
| 97-medien.css:4 | `.lw-medium--audio` | Glas | `#3A3733` ← `#3A3733` | #EDEBE8 |  |
| 97-medien.css:8 | `.lw-medium-kachel` | Glas | `#3A3733` ← `#3A3733` |  |  |
| 97-medien.css:16 | `.lw-medium-fehlt` | Glas | `#FFFFFF` ← `#fff` | rgba(0,0,0,0.70) |  |
| 97-medien.css:24 | `.lw-medium-infos` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 97-medien.css:25 | `.lw-medium-infos dt` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 98-zeichnen.css:16 | `.lw-zeichnen-palette` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | #38291C |  |
| 98-zeichnen.css:25 | `.lw-zeichnen-loeschen` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | rgba(0,0,0,0.00) |  |
| 99-aufnahme.css:19 | `.lw-seite .lw-aufnahme-marke` | Papier | `#F2EBE2` ← `var(--rahmen-text)` | #38291C |  |
| 99-aufnahme.css:39 | `#lw-fm` | Glas | `#E6D3B5` ← `var(--text)` | #4A2F24 |  |
| 99-aufnahme.css:40 | `#lw-fm .lw-fm-kopf` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | #38291C |  |
| 99-aufnahme.css:47 | `#lw-fm .lw-fm-stelle` | Glas | `#E6D3B5` ← `var(--text-2)` |  |  |
| 99-aufnahme.css:61 | `#lw-fm .lw-fm-rand` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | #38291C |  |
| 99-aufnahme.css:64 | `#lw-fm .lw-fm-rand .lw-knopf` | Glas | `#F2EBE2` ← `var(--rahmen-text)` | #463423 |  |
| 99-aufnahme.css:69 | `#lw-fm .lw-fm-fehler` | Glas | `#FFD9CF` ← `var(--sperre)` | rgba(92,32,40,0.62) |  |
| 99b-kontrast.css:11 | `:is(button,[role="option"],[role="tab"],[role="menuitemcheckbox"],[role="menuitemradio"]):is([aria-pressed="true"],[aria-selected="true"],[…` | Glas | `HighlightText!important` ← `HighlightText!important` | Highlight!important |  |
| 99b-kontrast.css:14 | `[aria-disabled="true"],:disabled` | Glas | `GrayText` ← `GrayText` |  |  |
| 99b-kontrast.css:24 | `[data-tipp]::after` | Glas | `CanvasText` ← `CanvasText` | Canvas |  |
| 99c-material.css:37 | `.lw-mat-tab` | Glas | `#E6D3B5` ← `var(--text)` | rgba(0,0,0,0.00) |  |
| 99c-material.css:41 | `.lw-mat-tab-zahl` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 99c-material.css:43 | `.lw-mat-tab[aria-selected="true"]` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 99c-material.css:44 | `.lw-mat-tab[aria-selected="true"] .lw-mat-tab-zahl` | Glas | `inherit` ← `inherit` |  |  |
| 99c-material.css:54 | `.lw-mat-einst-teil>span` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 99c-material.css:60 | `.lw-mat-status` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 99c-material.css:66 | `.lw-mat-chip:is([aria-pressed="true"],[aria-checked="true"])` | Glas | `#3D1F12` ← `var(--auf-sand)` | rgba(230,211,181,0.92) |  |
| 99c-material.css:73 | `.lw-mat-abschnitt-zahl` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 99c-material.css:87 | `.lw-mat-kachel` | Glas | `#E6D3B5` ← `var(--text)` | rgba(255,255,255,0.04) |  |
| 99c-material.css:102 | `.lw-mat-papier` | Glas | `#E6D3B5` ← `var(--text)` | #FFFFFF |  |
| 99c-material.css:107 | `.lw-mat-ersatz` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 99c-material.css:116 | `.lw-mat-gross-bild` | Glas | `#E6D3B5` ← `var(--text)` | #FFFFFF |  |
| 99c-material.css:124 | `.lw-mat-herkunft` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 99c-material.css:125 | `.lw-mat-grund` | Glas | `#F3DDB0` ← `var(--hinweis)` |  |  |
| 99c-material.css:148 | `.lw-mat-farbe-name` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 99c-material.css:151 | `.lw-mat-palette-art` | Glas | `#E6D3B5` ← `var(--text-3)` |  |  |
| 99c-material.css:164 | `.lw-mat-web-link` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 99c-material.css:170 | `.lw-mat-schwebe` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 99c-material.css:173 | `.lw-mat-schwebe-grund` | Glas | `#F3DDB0` ← `var(--hinweis)` |  |  |
| 99c-material.css:177 | `.lw-mat-schwebe-link` | Glas | `#E6D3B5` ← `var(--text)` |  |  |
| 99c-material.css:210 | `.lw-mat-kachel[aria-current="true"],.lw-mat-farbknopf[aria-checked="true"],.lw-mat-chip:is([aria-pressed="true"],[aria-checked="true"])` | Glas | `HighlightText` ← `HighlightText` | Highlight |  |
| 99c-material.css:222 | `.lw-mat-herkunft,.lw-mat-status,.lw-mat-tab-zahl,.lw-mat-abschnitt-zahl,.lw-mat-einst-teil>span` | Glas | `#E6D3B5` ← `var(--text)` |  |  |

Laufzeit-Variablen --lw-d-* werden in 68-designs.js:230 gesetzt (S.setProperty), nicht in CSS definiert.
Fallback-Variablen (nur in gescopten Selektoren definiert, Papier bevorzugt): 
Zählung Abschnitt 1: 536 `color:`-Deklarationen; davon mit background/background-color im selben Block: 246. Unaufgelöst: 40 (10-rahmen.css:13, 20-teile.css:157, 20-teile.css:169, 20-teile.css:173, 20-teile.css:191, 20-teile.css:192, 20-teile.css:262, 31-vaults.css:26, 32-seitenleiste.css:40, 34c-auswahlbereich.css:19, 34c-auswahlbereich.css:27, 34e-verlauf.css:8, 40-seite.css:22, 40-seite.css:80, 40-seite.css:86, 41-seitengestalt.css:11, 50-ansichten.css:28, 58c-flyout.css:12, 59-lp-zeichner.css:16, 60-kern.css:20).
Markiert REF-Schrift (#976B3F / #8C7B6B): 2 (beide #976B3F, 59-lp-zeichner.css:44 und :53; #8C7B6B kommt in keiner Datei vor). Markiert WEISS auf GOLD (#C49A6C): 0. Gold #C49A6C als Schriftfarbe: 59-lp-zeichner.css:35 (gelesen).
Gold-Variablen: keine. Kein Token in 00-werte.css oder anderen Dateien hat den Wert #C49A6C; gold erscheint nur als Literal (siehe unten).


## 2. Schriftgrössen (font-size) unter 12 px

Auflösung: var(--fs-…) über 00-werte.css, Welt Glas/Papier. Spalte «px» ist der aufgelöste Wert; Hinweise in der letzten Spalte.

| Datei:Zeile | Selektor | Schrift (roh) | px (aufgelöst) | Hinweis / unter 12 px |
|---|---|---|---|---|
| 05-glas.css:68 | `.lw-kachel>h2,.lw-kachel>h3,.lw-kachel>legend` | `12.5px` | 12.5 |   |
| 05-glas.css:191 | `.lw-zone--seiten button` | `12px` | 12.0 |   |
| 10-rahmen.css:59 | `#lw-status` | `var(--fs-klein)` | 12.0 |   |
| 11-kopf.css:14 | `#lw-pfad` | `12.5px` | 12.5 |   |
| 11-kopf.css:39 | `#lw-kopf #lw-kopf-hilfe` | `14px` | 14.0 |   |
| 11-kopf.css:46 | `#lw-kopf #lw-kopf-suche kbd` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 11-kopf.css:72 | `#lw-schiene button` | `var(--fs-mini,12px)` | 12.0 |   |
| 11-kopf.css:86 | `#lw-leiste.lw-sb--breit #lw-schiene button` | `clamp(12px,8.4cqw,15px)` | 12.0 |  clamp: Untergrenze 12px (Ist-Wert je nach Breite) |
| 11-kopf.css:96 | `#lw-status` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 11b-schnellzugriff.css:16 | `.lw-sz-pfeil` | `var(--fs-mini)` | 12.0 |   |
| 11b-schnellzugriff.css:19 | `.lw-sz-anpassen` | `var(--fs-mini)` | 12.0 |   |
| 11c-statusleiste.css:13 | `.lw-st-meta` | `var(--fs-mini)` | 12.0 |   |
| 11c-statusleiste.css:27 | `.lw-st-prozent` | `var(--fs-mini)` | 12.0 |   |
| 13c-rahmenstil.css:6 | `.lw-rs-gruppe>h3` | `var(--fs)` | 13.0 |   |
| 13f-ebenen.css:16 | `.lw-auswahl-eingabe` | `var(--fs-mini,12px)` | 12.0 |   |
| 13g-hilfslinien.css:22 | `.lw-hl-tipp` | `var(--fs-mini,12px)` | 12.0 |   |
| 13g-hilfslinien.css:27 | `#lw-lineal-v` | `10px` | 10.0 | **UNTER 12 px**  |
| 20-teile.css:99 | `.lw-zaehlmarke` | `var(--fs-mini)` | 12.0 |   |
| 20-teile.css:100 | `.lw-marke-stand` | `var(--fs-klein)` | 12.0 |   |
| 20-teile.css:140 | `.lw-dialog-kopf h2,.lw-dialog-titel` | `var(--fs-titel)` | 18.0 |   |
| 20-teile.css:182 | `.lw-befehlsfeld>input,.lw-bf-eingabe` | `15px` | 15.0 |   |
| 20-teile.css:186 | `.lw-bf-gruppe` | `var(--fs-klein)` | 12.0 |   |
| 20-teile.css:187 | `.lw-bf-eintrag` | `14px` | 14.0 |   |
| 20-teile.css:195 | `.lw-bf-titel small` | `14px` | 14.0 |   |
| 20-teile.css:231 | `.lw-leer--klein .lw-leer-titel` | `var(--fs)` | 13.0 |   |
| 20-teile.css:232 | `.lw-leer--klein .lw-leer-text` | `var(--fs)` | 13.0 |   |
| 20-teile.css:244 | `.lw-feld-fehler` | `var(--fs-klein)` | 12.0 |   |
| 31-band.css:23 | `.lw-band-rund--klein` | `15px` | 15.0 |   |
| 31-band.css:28 | `.lw-band-farbe b` | `14px` | 14.0 |   |
| 31-band.css:37 | `.lw-dreh b` | `14px` | 14.0 |   |
| 31-band.css:48 | `.lw-band-menu-kopf` | `max(var(--fs-mini,12px),var(--fs-klein))` | 12.0 |  max() aus Werten |
| 31-vaults.css:4 | `.lw-vp-pille` | `12px` | 12.0 |   |
| 31-vaults.css:9 | `.lw-vp-zaehler` | `12px` | 12.0 |   |
| 31-vaults.css:12 | `.lw-vp-stand` | `12px` | 12.0 |   |
| 31-vaults.css:13 | `.lw-vp-ort` | `12px` | 12.0 |   |
| 31-vaults.css:16 | `.lw-vp-knopf` | `12px` | 12.0 |   |
| 31-vaults.css:18 | `.lw-vp-eintrag` | `12px` | 12.0 |   |
| 31-vaults.css:22 | `.lw-vp-t` | `13px` | 13.0 |   |
| 31-vaults.css:25 | `.lw-vp-fund` | `12px` | 12.0 |   |
| 31-vaults.css:29 | `.lw-vp-titel` | `13px` | 13.0 |   |
| 31-vaults.css:30 | `.lw-vp-text` | `12px` | 12.0 |   |
| 31-vaults.css:31 | `.lw-vp-leer,.lw-vp-liste .lw-leer` | `12px` | 12.0 |   |
| 31-vaults.css:35 | `.lw-vp-grund` | `12px` | 12.0 |   |
| 31b-band-office.css:13 | `#lw-band-o-reiter>.lw-bo-tab` | `var(--fs)` | 13.0 |   |
| 31b-band-office.css:53 | `.lw-bo-knopf--g .lw-bo-wort` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:58 | `.lw-bo-knopf--k .lw-bo-wort` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:73 | `.lw-bo-pfeil` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:76 | `.lw-bo-glyph` | `13px` | 13.0 |   |
| 31b-band-office.css:78 | `.lw-bo-glyph--tief,.lw-bo-glyph--hoch` | `12.5px` | 12.5 |   |
| 31b-band-office.css:79 | `.lw-bo-glyph--groesser` | `12px` | 12.0 |   |
| 31b-band-office.css:80 | `.lw-bo-glyph--kleiner` | `12px` | 12.0 |   |
| 31b-band-office.css:96 | `.lw-bo-select` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:105 | `.lw-bo-groesse-eingabe` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:114 | `.lw-bo-dreh-kopf` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:118 | `.lw-bo-zahlblock-titel` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:121 | `.lw-bo-zahl-label` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:124 | `.lw-bo-zahl-eingabe` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:127 | `.lw-bo-zahl-btn` | `8px` | 8.0 | **UNTER 12 px**  |
| 31b-band-office.css:132 | `.lw-bo-haken` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:154 | `.lw-bo-pop-kopf` | `var(--fs-mini)` | 12.0 |   |
| 31b-band-office.css:159 | `.lw-keytip-badge` | `var(--fs-mini)` | 12.0 |   |
| 31c-katalog.css:18 | `.lw-katalog-name` | `var(--fs-mini)` | 12.0 |   |
| 31c-katalog.css:21 | `.lw-katalog-auf` | `15px` | 15.0 |   |
| 31c-katalog.css:29 | `.lw-katalog-design-titel` | `11px` | 11.0 | **UNTER 12 px**  |
| 31c-katalog.css:31 | `.lw-katalog-design-text` | `10px` | 10.0 | **UNTER 12 px**  |
| 31c-katalog.css:35 | `.lw-katalog-galerie-kopf` | `var(--fs-mini)` | 12.0 |   |
| 32-seitenleiste.css:13 | `#lw-sl-reiter>button` | `var(--fs-mini,12px)` | 12.0 |   |
| 32-seitenleiste.css:33 | `#lw-seitenliste .lw-sl-nr` | `12px` | 12.0 |   |
| 32-seitenleiste.css:38 | `.lw-sl-titel` | `12.5px` | 12.5 |   |
| 32-seitenleiste.css:40 | `.lw-sl-name` | `max(var(--fs-mini,12px),var(--fs-klein))` | 12.0 |  max() aus Werten |
| 32-seitenleiste.css:87 | `.lw-sl-ziel-k` | `max(var(--fs-mini,12px),var(--fs-klein))` | 12.0 |  max() aus Werten |
| 32-seitenleiste.css:90 | `.lw-sl-leer .lw-knopf` | `12px` | 12.0 |   |
| 32-seitenleiste.css:95 | `.lw-sl-tipp` | `var(--fs-mini,12px)` | 12.0 |   |
| 32-seitenleiste.css:97 | `#lw-seitenleiste-fuss .lw-knopf` | `12px` | 12.0 |   |
| 32b-navigation-suchen.css:8 | `#lw-suchen .lw-ns-suchfeld input` | `var(--fs-mini,12px)` | 12.0 |   |
| 32b-navigation-suchen.css:10 | `#lw-suchen .lw-ns-eingabe` | `var(--fs-mini,12px)` | 12.0 |   |
| 32b-navigation-suchen.css:13 | `.lw-ns-zaehler` | `var(--fs-mini,12px)` | 12.0 |   |
| 32b-navigation-suchen.css:19 | `.lw-ns-aktionen .lw-knopf` | `var(--fs-mini,12px)` | 12.0 |   |
| 32b-navigation-suchen.css:22 | `.lw-ns-schalter .lw-schalter-zeile` | `var(--fs-mini,12px)` | 12.0 |   |
| 32b-navigation-suchen.css:26 | `.lw-ns-treffer` | `var(--fs-mini,12px)` | 12.0 |   |
| 32b-navigation-suchen.css:30 | `.lw-ns-seite` | `var(--fs-mini,12px)` | 12.0 |   |
| 32b-navigation-suchen.css:35 | `.lw-ns-leer` | `var(--fs-mini,12px)` | 12.0 |   |
| 33-flaeche.css:18 | `#lw-zoomleiste` | `var(--fs,13px)` | 13.0 |   |
| 33-flaeche.css:29 | `#lw-zoomleiste` | `var(--fs-mini,12px)` | 12.0 |   |
| 34-panel.css:11 | `#lw-panel-reiter>button[role="tab"],.lw-panel-reiter>button[role="tab"]` | `12px` | 12.0 |   |
| 34-panel.css:19 | `#lw-panel-reiter .lw-zaehlmarke,.lw-panel-zaehler` | `var(--fs-mini,12px)` | 12.0 |   |
| 34-panel.css:27 | `.lw-panel-titel` | `var(--fs-lead)` | 14.0 |   |
| 34-panel.css:37 | `.lw-feldgruppe>h2,.lw-feldgruppe>h3,.lw-feldgruppe>legend,.lw-feldgruppe-titel` | `var(--fs-lead)` | 14.0 |   |
| 34-panel.css:48 | `#lw-panel-inhalt .lw-kachel.lw-feldgruppe>h2,#lw-panel-inhalt .lw-kachel.lw-feldgruppe>h3` | `12.5px` | 12.5 |   |
| 34-panel.css:49 | `#lw-panel-inhalt .lw-feld>span:first-child` | `12px` | 12.0 |   |
| 34-panel.css:53 | `#lw-panel-inhalt .lw-segment>button` | `12px` | 12.0 |   |
| 34-panel.css:81 | `.lw-panel-kopfzeile` | `13px` | 13.0 |   |
| 34-panel.css:84 | `#lw-panel-inhalt .lw-segment>button` | `11.5px` | 11.5 | **UNTER 12 px**  |
| 34-panel.css:95 | `.lw-hilfe-p-was,.lw-hilfe-p-zu` | `12px` | 12.0 |   |
| 34-panel.css:97 | `.lw-hilfe-p-grund` | `12px` | 12.0 |   |
| 34-panel.css:99 | `.lw-hilfe-p-hinweis` | `12px` | 12.0 |   |
| 34b-bereiche.css:15 | `.lw-border-zaehler` | `var(--fs-mini,12px)` | 12.0 |   |
| 34b-bereiche.css:28 | `.lw-bereiche-unten-titel` | `12.5px` | 12.5 |   |
| 34b-bereiche.css:36 | `#lw-panel-reiter>button[role="tab"] .lw-panel-zaehler` | `var(--fs-mini,12px)` | 12.0 |   |
| 34c-auswahlbereich.css:4 | `.lw-auswahl-kopf>.lw-text-leise` | `var(--fs-mini,12px)` | 12.0 |   |
| 34c-auswahlbereich.css:19 | `.lw-auswahl-wahl` | `var(--fs-mini,12px)` | 12.0 |   |
| 34c-auswahlbereich.css:25 | `.lw-auswahl-marke` | `var(--fs-mini,12px)` | 12.0 |   |
| 34d-formatvorlagen.css:6 | `.lw-fv-vorschau-meta` | `var(--fs-mini,12px)` | 12.0 |   |
| 34d-formatvorlagen.css:9 | `.lw-fv-knopf` | `var(--fs-mini,12px)` | 12.0 |   |
| 34d-formatvorlagen.css:12 | `.lw-fv-filter` | `var(--fs-mini,12px)` | 12.0 |   |
| 34d-formatvorlagen.css:22 | `.lw-fv-groesse` | `var(--fs-mini,12px)` | 12.0 |   |
| 34e-verlauf.css:2 | `.lw-verlauf-kopf` | `var(--fs-mini,12px)` | 12.0 |   |
| 34e-verlauf.css:8 | `.lw-verlauf-wahl` | `var(--fs-mini,12px)` | 12.0 |   |
| 40-seite.css:11 | `.lw-ueberlauf` | `14px` | 14.0 |   |
| 40-seite.css:31 | `:where(.lw-b)` | `11pt` | 14.7 |   |
| 40-seite.css:62 | `table.lw-tabelle` | `10pt` | 13.3 |   |
| 43-pdfwerkstatt.css:8 | `.lw-pw-kopf h3` | `var(--fs-lead)` | 14.0 |   |
| 43-pdfwerkstatt.css:11 | `.lw-pw-datei` | `var(--fs)` | 13.0 |   |
| 43-pdfwerkstatt.css:15 | `.lw-pw-datei-info,.lw-pw-klein` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 43-pdfwerkstatt.css:16 | `.lw-pw-leer,.lw-pw-hinweis` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 43-pdfwerkstatt.css:29 | `.lw-pw-nr` | `var(--fs-titel)` | 18.0 |   |
| 43-pdfwerkstatt.css:30 | `.lw-pw-auszug` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 43-pdfwerkstatt.css:31 | `.lw-pw-unter` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 43-pdfwerkstatt.css:35 | `.lw-pw-treffer-knopf` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 43-pdfwerkstatt.css:41 | `.lw-pw-lz-titel` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 43-pdfwerkstatt.css:46 | `.lw-pw-feld-name` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 43-pdfwerkstatt.css:47 | `.lw-pw-text` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 49-beamer.css:6 | `.lw-beamer-meldung` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 49-beamer.css:8 | `.lw-beamer-schritte-box h3` | `var(--fs-lead)` | 14.0 |   |
| 50-ansichten.css:13 | `.lw-bib-kopf h1,.lw-fn-kopf h1` | `var(--fs-titel)` | 18.0 |   |
| 50-ansichten.css:17 | `:is(#ansicht-bibliothek,#ansicht-funktionen) .lw-zaehlmarke` | `var(--fs)` | 13.0 |   |
| 50-ansichten.css:24 | `.lw-bib-kopf .lw-status-chip` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 50-ansichten.css:39 | `.lw-karte-meta` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 50-ansichten.css:45 | `.lw-leer h2` | `var(--fs-titel)` | 18.0 |   |
| 50-ansichten.css:59 | `.lw-tabelle-ui` | `var(--fs)` | 13.0 |   |
| 50-ansichten.css:60 | `.lw-tabelle-ui th` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 50-ansichten.css:74 | `#ansicht-funktionen .lw-tabelle-ui td .lw-knopf+.lw-text-leise` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 50-ansichten.css:76 | `#ansicht-funktionen :is(.lw-marke-stand,.lw-chip)` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 50-ansichten.css:78 | `.lw-fn-fuss` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 52-export.css:10 | `.lw-ex h1` | `var(--fs-titel)` | 18.0 |   |
| 52-export.css:11 | `.lw-ex-titel` | `var(--fs-lead)` | 14.0 |   |
| 52-export.css:20 | `.lw-ex-beheben-titel` | `var(--fs-lead)` | 14.0 |   |
| 52-export.css:38 | `.lw-ex-karte h2` | `var(--fs-lead)` | 14.0 |   |
| 52-export.css:46 | `.lw-ex-karte .lw-ex-fassung h3` | `var(--fs)` | 13.0 |   |
| 58c-flyout.css:4 | `.lw-wl-flyout-eintrag` | `var(--fs)` | 13.0 |   |
| 59-kasten.css:23 | `.lw-kasten-loesung` | `.95em` | 12.3 |  em: Elternschrift 13 px angenommen (Schätzung) |
| 59-kasten.css:28 | `.lw-dialog--kasten .lw-kd label` | `var(--fs-klein)` | 12.0 |   |
| 59-kasten.css:29 | `.lw-dialog--kasten .lw-kd-feld` | `var(--fs)` | 13.0 |   |
| 59-kasten.css:41 | `.lw-kasten[data-art="teil"] .lw-kasten-kopf` | `1.1em` | 14.3 |  em: Elternschrift 13 px angenommen (Schätzung) |
| 59-kasten.css:43 | `.lw-kasten[data-art="teil"] .lw-kasten-liste` | `.9em` | 11.7 | **UNTER 12 px** em: Elternschrift 13 px angenommen (Schätzung) |
| 59-kasten.css:45 | `.lw-kasten[data-art="schneller"],.lw-kasten[data-art="hilfe"]` | `.95em` | 12.3 |  em: Elternschrift 13 px angenommen (Schätzung) |
| 59-lp-einfuegen.css:4 | `.lw-lpe h3` | `var(--fs)` | 13.0 |   |
| 59-lp-einfuegen.css:7 | `.lw-lpe-knopf small` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 59-lp-einfuegen.css:15 | `.lw-lpz-stationen h4` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 59-lp-einfuegen.css:21 | `.lw-lpd-griff` | `16px` | 16.0 |   |
| 59-lp-zeichner.css:16 | `:where(.lw-lp .lw-rahmen.page > .lw-b)` | `inherit` | – |  unklar (inherit) |
| 59-lp-zeichner.css:30 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="standard"]` | `11pt` | 14.7 |   |
| 59-lp-zeichner.css:31 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="ueberschrift1"]` | `20pt` | 26.7 |   |
| 59-lp-zeichner.css:32 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="ueberschrift2"]` | `14pt` | 18.7 |   |
| 59-lp-zeichner.css:33 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="ueberschrift3"]` | `12pt` | 16.0 |   |
| 59-lp-zeichner.css:34 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="keinleerraum"]` | `11pt` | 14.7 |   |
| 59-lp-zeichner.css:35 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="titel"]` | `45pt` | 60.0 |   |
| 59-lp-zeichner.css:36 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="untertitel"]` | `20pt` | 26.7 |   |
| 59-lp-zeichner.css:37 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="listenabsatz"]` | `11pt` | 14.7 |   |
| 59-lp-zeichner.css:38 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="zitat"]` | `11pt` | 14.7 |   |
| 59-lp-zeichner.css:39 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="intensiveszitat"]` | `11pt` | 14.7 |   |
| 59-lp-zeichner.css:40 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="inhaltsverzeichnisueberschrift"]` | `14pt` | 18.7 |   |
| 59-lp-zeichner.css:41 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="ueberschriftkalenderwochen"]` | `30pt` | 40.0 |   |
| 59-lp-zeichner.css:42 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="lernziele"]` | `14pt` | 18.7 |   |
| 59-lp-zeichner.css:43 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="arbeitsauftragsleiste"]` | `9pt` | 12.0 |   |
| 59-lp-zeichner.css:44 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="praxissituation"]` | `12pt` | 16.0 |   |
| 59-lp-zeichner.css:45 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="unterrichtsplanung"]` | `11pt` | 14.7 |   |
| 59-lp-zeichner.css:46 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="glossartext"]` | `11pt` | 14.7 |   |
| 59-lp-zeichner.css:47 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="glossar"]` | `12pt` | 16.0 |   |
| 59-lp-zeichner.css:48 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="lernzieltext"]` | `10pt` | 13.3 |   |
| 59-lp-zeichner.css:49 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="lernzielkstufe"]` | `12pt` | 16.0 |   |
| 59-lp-zeichner.css:50 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="siekoennen"]` | `12pt` | 16.0 |   |
| 59-lp-zeichner.css:51 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="vorwissenfragen"]` | `15pt` | 20.0 |   |
| 59-lp-zeichner.css:52 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="vorwissentext"]` | `11pt` | 14.7 |   |
| 59-lp-zeichner.css:53 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="titelhilfe"]` | `12pt` | 16.0 |   |
| 59-lp-zeichner.css:54 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="hilfetext"]` | `11pt` | 14.7 |   |
| 59-lp-zeichner.css:55 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="kwwochentitel"]` | `22pt` | 29.3 |   |
| 59-lp-zeichner.css:56 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="kwlerncheck"]` | `20pt` | 26.7 |   |
| 59-lp-zeichner.css:57 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="aufzaehlung"]` | `11pt` | 14.7 |   |
| 59-lp-zeichner.css:58 | `.lw-lp.lw-lp.lw-lp bs-t bs-a[data-vorlage="schoeneueberschrift"]` | `14pt` | 18.7 |   |
| 59-lp-zeichner.css:65 | `.lw-lp.lw-lp.lw-lp bs-t .v-buchtitel` | `60pt` | 80.0 |   |
| 59-sonderbausteine.css:9 | `.lw-kasten[data-sonder] .lw-kasten-eintrag-titel` | `var(--fs-klein)` | 12.0 |   |
| 59-sonderbausteine.css:22 | `.lw-sb-k` | `var(--fs-klein)` | 12.0 |   |
| 60-kern.css:20 | `.lw-vorlagen-eintrag small` | `var(--fs-klein)` | 12.0 |   |
| 60-kern.css:49 | `.lw-unbekannt` | `10pt` | 13.3 |   |
| 60-kern.css:65 | `.lw-seite .lw-kopfzeile,.lw-seite .lw-fusszeile` | `9pt` | 12.0 |   |
| 60-kern.css:69 | `.lw-seite .lw-fussnoten` | `9pt` | 12.0 |   |
| 60-kern.css:72 | `.lw-seite .lw-fn-nr` | `7pt` | 9.3 | **UNTER 12 px**  |
| 60-kern.css:74 | `.lw-seite span[data-lw-fn]` | `.7em` | 9.1 | **UNTER 12 px** em: Elternschrift 13 px angenommen (Schätzung) |
| 60-kern.css:79 | `.lw-seite .lw-vz-titel` | `14pt` | 18.7 |   |
| 60-kern.css:80 | `.lw-seite .lw-vz-eintrag` | `11pt` | 14.7 |   |
| 60-kern.css:83 | `.lw-seite .lw-vz-eintrag[data-ebene="3"]` | `10pt` | 13.3 |   |
| 60-kern.css:88 | `.lw-seite .lw-vz-leer` | `10pt` | 13.3 |   |
| 60-kern.css:89 | `.lw-seite figure.lw-bild figcaption` | `9pt` | 12.0 |   |
| 60-kern.css:98 | `#lw-seiten .lw-seite[data-fassung]::after` | `14px` | 14.0 |   |
| 60-kern.css:103 | `.lw-ex-fassung h3` | `14px` | 14.0 |   |
| 60-kern.css:120 | `.lw-seite .lw-anfasser` | `14px` | 14.0 |   |
| 60-kern.css:121 | `.lw-seite .lw-foliennr` | `11pt` | 14.7 |   |
| 60-kern.css:147 | `.lw-schau-schluss p` | `14px` | 14.0 |   |
| 60-kern.css:156 | `.lw-schau-zaehler` | `13px` | 13.0 |   |
| 60-kern.css:160 | `.lw-schau-uebersicht h2` | `16px` | 16.0 |   |
| 60-kern.css:165 | `.lw-schau-karte-nr` | `12px` | 12.0 |   |
| 68b-vorlagenpakete.css:9 | `.lw-vp-filtername` | `var(--fs-klein)` | 12.0 |   |
| 68b-vorlagenpakete.css:15 | `.lw-vp-gruppe-titel` | `var(--fs-lead)` | 14.0 |   |
| 68b-vorlagenpakete.css:23 | `.lw-vp-karte-art,.lw-vp-karte-passt` | `var(--fs-klein)` | 12.0 |   |
| 68b-vorlagenpakete.css:25 | `.lw-vp-plakette` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 68b-vorlagenpakete.css:34 | `.lw-vp-vorschau-name` | `var(--fs-titel)` | 18.0 |   |
| 68b-vorlagenpakete.css:39 | `.lw-vp-titel-klein` | `var(--fs)` | 13.0 |   |
| 68b-vorlagenpakete.css:52 | `.lw-vp-seite .lw-kopfzeile,.lw-vp-seite .lw-fusszeile` | `9pt` | 12.0 |   |
| 69-seitenvorlagen.css:14 | `.lw-sv-text` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 70-notizen-plus.css:5 | `.lw-notizen-lt` | `var(--fs-klein)` | 12.0 |   |
| 70-notizen-plus.css:6 | `.lw-notizen-lliste` | `var(--fs-klein)` | 12.0 |   |
| 70-notizen-plus.css:15 | `.lw-ref-loesungen-hinweis` | `.9em` | 11.7 | **UNTER 12 px** em: Elternschrift 13 px angenommen (Schätzung) |
| 71-bibliothek-plus.css:5 | `.lw-bib-filterfeld` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 71-bibliothek-plus.css:7 | `.lw-bib-filterfeld .lw-auswahl` | `var(--fs)` | 13.0 |   |
| 71-bibliothek-plus.css:15 | `.lw-bib-gruppenkopf` | `var(--fs-lead)` | 14.0 |   |
| 71-bibliothek-plus.css:17 | `#ansicht-bibliothek .lw-bib-chip` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 71-bibliothek-plus.css:23 | `.lw-bib-korbname .lw-text-leise` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 72-suchen.css:14 | `.lw-such-zeile .lw-eingabe` | `var(--fs)` | 13.0 |   |
| 72-suchen.css:15 | `.lw-such-zaehler` | `var(--fs)` | 13.0 |   |
| 72-suchen.css:17 | `.lw-suchleiste .lw-schalter-zeile` | `var(--fs)` | 13.0 |   |
| 72-suchen.css:29 | `.lw-fv-gruppe h3` | `var(--fs)` | 13.0 |   |
| 74-schreibhilfen.css:4 | `.lw-zeichen` | `var(--fs-lead)` | 14.0 |   |
| 74-schreibhilfen.css:11 | `.lw-stil-arten .lw-schalter-zeile` | `var(--fs-klein)` | 12.0 |   |
| 74-schreibhilfen.css:17 | `#lw-lineal` | `11px` | 11.0 | **UNTER 12 px**  |
| 74-schreibhilfen.css:23 | `.lw-lineal-zahl` | `12px` | 12.0 |   |
| 74-schreibhilfen.css:26 | `.lw-lineal-info` | `var(--fs-mini,12px)` | 12.0 |   |
| 76-felder-serie.css:6 | `.lw-ff h3` | `var(--fs-lead)` | 14.0 |   |
| 76-felder-serie.css:17 | `.lw-se h3` | `var(--fs-lead)` | 14.0 |   |
| 79b-lineal-marken.css:28 | `.lw-lineal-ziehtipp` | `var(--fs-mini)` | 12.0 |   |
| 80-pruefregeln.css:20 | `.lw-pr-ergebnis h3` | `inherit` | – |  unklar (inherit) |
| 81-kopffuss-fussnoten.css:10 | `.lw-kfd-block h3` | `inherit` | – |  unklar (inherit) |
| 81-kopffuss-fussnoten.css:13 | `.lw-kfd-blatt` | `12px` | 12.0 |   |
| 82-hilfe.css:5 | `.lw-hilfe-text` | `var(--fs)` | 13.0 |   |
| 82-hilfe.css:7 | `.lw-hilfe-details summary` | `var(--fs)` | 13.0 |   |
| 82-hilfe.css:26 | `.lw-hilfe-kachel` | `var(--fs)` | 13.0 |   |
| 82-hilfe.css:31 | `.lw-hilfe-kachel-name` | `var(--fs-lead)` | 14.0 |   |
| 82-hilfe.css:33 | `.lw-hilfe-kachel-geht` | `var(--fs-klein)` | 12.0 |   |
| 82-hilfe.css:34 | `.lw-hilfe-kachel-grund` | `var(--fs-klein)` | 12.0 |   |
| 82-hilfe.css:36 | `.lw-hilfe-fenster-grund>.lw-hilfe-kachel-grund` | `var(--fs)` | 13.0 |   |
| 83-diagramme-formeln.css:6 | `.lw-gf h3` | `var(--fs-lead)` | 14.0 |   |
| 83-diagramme-formeln.css:34 | `.lw-fm-vorschau` | `var(--fs-titel)` | 18.0 |   |
| 83-verzeichnis-navigation.css:6 | `.lw-vzd h3` | `var(--fs-lead)` | 14.0 |   |
| 83-verzeichnis-navigation.css:24 | `#lw-nav .lw-nav-suche input` | `var(--fs-lead)` | 14.0 |   |
| 83-verzeichnis-navigation.css:29 | `.lw-nav-gruppentitel` | `var(--fs-lead)` | 14.0 |   |
| 83-verzeichnis-navigation.css:31 | `.lw-nav-eintrag` | `var(--fs-lead)` | 14.0 |   |
| 83-verzeichnis-navigation.css:40 | `.lw-nav-leer` | `var(--fs-lead)` | 14.0 |   |
| 83-verzeichnis-navigation.css:42 | `.lw-nav-fuss .lw-knopf` | `var(--fs-lead)` | 14.0 |   |
| 84-kommentare.css:31 | `.lw-km-titel` | `var(--fs)` | 13.0 |   |
| 84-kommentare.css:35 | `.lw-km-seite` | `var(--fs-klein)` | 12.0 |   |
| 84-kommentare.css:37 | `.lw-km-leer` | `var(--fs-klein)` | 12.0 |   |
| 84-kommentare.css:39 | `.lw-km-karte` | `var(--fs-klein)` | 12.0 |   |
| 84-kommentare.css:56 | `.lw-km-text` | `var(--fs)` | 13.0 |   |
| 84-kommentare.css:61 | `.lw-km-knoepfe .lw-knopf,.lw-km-antwort>.lw-knopf` | `var(--fs-klein)` | 12.0 |   |
| 84-kommentare.css:66 | `.lw-km-feld` | `var(--fs)` | 13.0 |   |
| 84b-mermaid.css:18 | `.lw-mm-stelle` | `var(--fs-klein)` | 12.0 |   |
| 86-vergleich.css:18 | `.lw-vg-zaehler` | `var(--fs-lead)` | 14.0 |   |
| 86-vergleich.css:22 | `.lw-vg-legende,.lw-vg-stand` | `var(--fs-klein)` | 12.0 |   |
| 86-vergleich.css:24 | `.lw-vg-text` | `var(--fs-lead)` | 14.0 |   |
| 86-vergleich.css:27 | `.lw-vg-seite` | `var(--fs-klein)` | 12.0 |   |
| 86-vergleich.css:29 | `.lw-vg-ort` | `var(--fs-klein)` | 12.0 |   |
| 86-vergleich.css:35 | `.lw-vg-gleich summary` | `var(--fs-klein)` | 12.0 |   |
| 87-fassung-bausteine.css:4 | `.lw-fa h3,.lw-bs h3` | `var(--fs-lead)` | 14.0 |   |
| 88-schutz.css:35 | `.lw-seite .lw-feld[data-art="ankreuz"] .lw-schutz-wert` | `3.6mm` | 13.6 |  mm umgerechnet |
| 88-schutz.css:36 | `.lw-seite .lw-feld[data-art="auswahl"] .lw-schutz-wert` | `3.2mm` | 12.1 |  mm umgerechnet |
| 89-vorlesen.css:13 | `.lw-vl-zeile` | `var(--fs)` | 13.0 |   |
| 89-vorlesen.css:21 | `.lw-vl-stand` | `var(--fs-klein)` | 12.0 |   |
| 89-vorlesen.css:22 | `.lw-vl-klein` | `var(--fs-klein)` | 12.0 |   |
| 90-bilder.css:6 | `.lw-bw h3` | `var(--fs-lead)` | 14.0 |   |
| 90-bilder.css:16 | `.lw-sp h3` | `var(--fs-lead)` | 14.0 |   |
| 90-bilder.css:38 | `.lw-zuschnitt-leiste` | `var(--fs-klein)` | 12.0 |   |
| 91-formen.css:10 | `.lw-formen-titel` | `var(--fs)` | 13.0 |   |
| 91-formen.css:30 | `.lw-aus-gruppe h3` | `var(--fs)` | 13.0 |   |
| 92-symbole.css:7 | `.lw-sy h3,.lw-schaubild h3` | `var(--fs-lead)` | 14.0 |   |
| 92-symbole.css:36 | `.lw-sb-art` | `var(--fs-klein)` | 12.0 |   |
| 93-folien.css:17 | `.lw-fo-nr-text` | `11px` | 11.0 | **UNTER 12 px**  |
| 93-folien.css:27 | `.lw-fo-karte-name` | `var(--fs)` | 13.0 |   |
| 94-master.css:9 | `.lw-ma-abschnitt h3` | `var(--fs-lead)` | 14.0 |   |
| 94-master.css:12 | `.lw-ma-farbe` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 94-master.css:38 | `body.lw-musteransicht #lw-seiten .lw-seite[data-muster-name]::before` | `calc(14px * var(--gz,1))` | 14.0 |   |
| 94-master.css:47 | `.lw-de-name` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 94-master.css:48 | `.lw-de-vorschau` | `max(var(--fs-klein),var(--fs-mini,12px))` | 12.0 |  max() aus Werten |
| 94-master.css:49 | `.lw-de-titel` | `var(--fs)` | 13.0 |   |
| 94-master.css:62 | `.lw-de-titel-klein` | `var(--fs)` | 13.0 |   |
| 95-notizen.css:9 | `.lw-notizen-titel` | `var(--fs-klein)` | 12.0 |   |
| 95-notizen.css:15 | `.lw-ref-stand` | `var(--fs-lead)` | 14.0 |   |
| 95-notizen.css:16 | `.lw-ref-titel` | `var(--fs-klein)` | 12.0 |   |
| 95-notizen.css:21 | `.lw-ref-ende` | `var(--fs)` | 13.0 |   |
| 95-notizen.css:29 | `.lw-ref-etikett` | `var(--fs-klein)` | 12.0 |   |
| 95-notizen.css:30 | `.lw-ref-zeit` | `var(--fs-titel)` | 18.0 |   |
| 95-notizen.css:34 | `.lw-ref-kopplung` | `var(--fs-klein)` | 12.0 |   |
| 95-notizen.css:45 | `.lw-hz-name` | `var(--fs-klein)` | 12.0 |   |
| 96-bewegung.css:17 | `.lw-ueb-knopf` | `var(--fs-klein)` | 12.0 |   |
| 96-bewegung.css:48 | `.lw-ani-zeile` | `var(--fs-klein)` | 12.0 |   |
| 96-bewegung.css:62 | `.lw-ani-neu h3` | `var(--fs)` | 13.0 |   |
| 98-zeichnen.css:13 | `.lw-schau-leiste .lw-schau-knopf[data-schau^="zeichnen-"]` | `var(--fs-klein)` | 12.0 |   |
| 98-zeichnen.css:25 | `.lw-zeichnen-loeschen` | `var(--fs-klein)` | 12.0 |   |
| 99-aufnahme.css:24 | `.lw-aufnahme-dialog h3` | `var(--fs)` | 13.0 |   |
| 99-aufnahme.css:41 | `#lw-fm .lw-fm-kopf h1` | `var(--fs)` | 13.0 |   |
| 99-aufnahme.css:47 | `#lw-fm .lw-fm-stelle` | `var(--fs-klein)` | 12.0 |   |
| 99-aufnahme.css:48 | `#lw-fm .lw-fm-titel` | `var(--fs-lead)` | 14.0 |   |
| 99-aufnahme.css:49 | `#lw-fm .lw-fm-notizen` | `var(--fs-lead)` | 14.0 |   |
| 99-aufnahme.css:52 | `#lw-fm .lw-fm-fuss .lw-text-leise` | `var(--fs-klein)` | 12.0 |   |
| 99-aufnahme.css:61 | `#lw-fm .lw-fm-rand` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:33 | `.lw-mat-hinweis` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:41 | `.lw-mat-tab-zahl` | `var(--fs-mini)` | 12.0 |   |
| 99c-material.css:53 | `.lw-mat-einst-teil` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:60 | `.lw-mat-status` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:64 | `.lw-mat-chip` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:72 | `.lw-mat-abschnitt-titel` | `var(--fs)` | 13.0 |   |
| 99c-material.css:73 | `.lw-mat-abschnitt-zahl` | `var(--fs-mini)` | 12.0 |   |
| 99c-material.css:97 | `.lw-mat-kachel-name` | `var(--fs-mini)` | 12.0 |   |
| 99c-material.css:123 | `.lw-mat-name` | `var(--fs-titel)` | 18.0 |   |
| 99c-material.css:124 | `.lw-mat-herkunft` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:125 | `.lw-mat-grund` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:126 | `.lw-mat-gross-zahl` | `var(--fs-mini)` | 12.0 |   |
| 99c-material.css:139 | `.lw-mat-farbteil>h3` | `var(--fs)` | 13.0 |   |
| 99c-material.css:148 | `.lw-mat-farbe-name` | `var(--fs-mini)` | 12.0 |   |
| 99c-material.css:151 | `.lw-mat-palette-art` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:153 | `.lw-mat-palette-name` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:155 | `.lw-mat-farb-fuss` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:166 | `.lw-mat-web-text` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:172 | `.lw-mat-schwebe-kopf` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:173 | `.lw-mat-schwebe-grund` | `var(--fs-klein)` | 12.0 |   |
| 99c-material.css:181 | `.lw-mat-schwebe-status` | `var(--fs-klein)` | 12.0 |   |

Zählung Abschnitt 2: 325 font-size-Deklarationen (font-Kurzschreibweise nicht erfasst). Unter 12 px: 11 (13g-hilfslinien.css:27, 31b-band-office.css:127, 31c-katalog.css:29, 31c-katalog.css:31, 34-panel.css:84, 59-kasten.css:43, 60-kern.css:72, 60-kern.css:74, 70-notizen-plus.css:15, 74-schreibhilfen.css:17, 93-folien.css:17). Nicht auflösbar: 3.

## 3. Fokusstile

Alle Regeln mit `:focus`, `:focus-visible` oder `:focus-within` sowie alle `outline`-Deklarationen. Spalte «ohne Ersatz»: outline none/0 und im selben Block kein box-shadow/border-color.

| Datei:Zeile | Selektor | Deklarationen (Auszug) | Art | ohne Ersatz |
|---|---|---|---|---|
| 05-glas.css:55 | `.lw-glas--sand :focus-visible` | outline-color:var(--fokus-auf-sand) | outline: `var(--fokus-auf-sand)` | nein |
| 05-glas.css:88 | `:where(:where(.lw-w,.lw-knopf,.lw-symbolknopf,.lw-band-knopf,#lw-schiene button,.lw-segment button,[role="tab…` |  | nur Fokusregel | – |
| 05-glas.css:118 | `[data-tipp]:hover::after,[data-tipp]:focus-visible::after` |  | nur Fokusregel | – |
| 05-glas.css:121 | `[data-tipp][data-tipp-lage="rechts"]:hover::after,[data-tipp][data-tipp-lage="rechts"]:focus-visible::after` |  | nur Fokusregel | – |
| 05-glas.css:123 | `[data-tipp][data-tipp-lage="links"]:hover::after,[data-tipp][data-tipp-lage="links"]:focus-visible::after` |  | nur Fokusregel | – |
| 05-glas.css:171 | `.lw-sb>.lw-griff:hover::after,.lw-sb>.lw-griff:focus-visible::after,.lw-sb.lw-zieht>.lw-griff::after` |  | nur Fokusregel | – |
| 05-glas.css:187 | `.lw-lasche:hover::before,.lw-lasche:focus-visible::before` |  | nur Fokusregel | – |
| 10-rahmen.css:15 | `:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 10-rahmen.css:27 | `.lw-sprung:focus-visible` | outline-color:var(--fokus-auf-sand) | outline: `var(--fokus-auf-sand)` | nein |
| 11-kopf.css:17 | `#lw-pfad button:focus-visible` |  | outline: `-2px` | nein |
| 11-kopf.css:60 | `#lw-kopf #lw-kopf-aktion .lw-knopf--haupt:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 3px` | nein |
| 11-kopf.css:61 | `#lw-schiene button[aria-current="page"]:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 11-kopf.css:101 | `#lw-status button:focus-visible` |  | outline: `0` | **JA** |
| 11b-schnellzugriff.css:10 | `.lw-sz-knopf:focus-visible,.lw-sz-pfeil:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 13c-rahmenstil.css:11 | `.lw-rs-eigen:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 3px` | nein |
| 13d-ketten.css:10 | `button.lw-kette-port:focus-visible` | outline:calc(2px * var(--gz,1)) solid var(--fokus-auf-sand) | outline: `calc(2px * var(--gz,1)) solid var(--fokus-auf-sand) calc(2px * var(--gz,1))` | nein |
| 13d-ketten.css:15 | `body.lw-kette-aktiv #lw-seiten .lw-rahmen:not(.lw-master):hover` | outline:calc(2px * var(--gz,1)) dashed var(--bordeaux) | outline: `calc(2px * var(--gz,1)) dashed var(--bordeaux) calc(1px * var(--gz,1))` | nein |
| 13f-ebenen.css:17 | `.lw-auswahl-eingabe:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 20-teile.css:71 | `.lw-eingabe:focus-visible,.lw-auswahl:focus-visible,.lw-suche input:focus-visible,.lw-band-feld:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 20-teile.css:90 | `.lw-schalter:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 20-teile.css:154 | `.lw-menu-eintrag:focus-visible` | outline:2px solid var(--fokus); background-color:var(--linie-leise) | outline: `2px solid var(--fokus) -2px` | nein |
| 20-teile.css:184 | `.lw-befehlsfeld>input:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) -2px` | nein |
| 20-teile.css:217 | `.lw-knopf--haupt:focus-visible, .lw-knopf[aria-pressed="true"]:focus-visible,.lw-symbolknopf[aria-pressed="tr…` | outline:2px solid var(--t-fokus-an) | outline: `2px solid var(--t-fokus-an) -2px` | nein |
| 20-teile.css:218 | `.lw-glas--sand .lw-knopf[aria-pressed="true"]:focus-visible,.lw-glas--sand .lw-symbolknopf[aria-pressed="true…` | outline-color:var(--sand-farbe) | outline: `var(--sand-farbe)` | nein |
| 20-teile.css:219 | `.lw-toast :focus-visible` | outline:2px solid var(--fokus-auf-sand) | outline: `2px solid var(--fokus-auf-sand) 2px` | nein |
| 20-teile.css:220 | `.lw-toast--fehler :focus-visible` | outline-color:var(--auf-bordeaux) | outline: `var(--auf-bordeaux)` | nein |
| 20-teile.css:263 | `.lw-wahlkarte:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 20-teile.css:264 | `.lw-wahlkarte:is([aria-pressed="true"],[aria-checked="true"],[aria-selected="true"],.ist-gewaehlt):focus-visi…` | outline-color:var(--fokus-auf-sand) | outline: `var(--fokus-auf-sand) -2px` | nein |
| 31-band.css:14 | `#lw-band-klappe:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 31-band.css:20 | `.lw-band-rund:focus-visible,.lw-dreh:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 31-band.css:58 | `#lw-band [data-tipp].lw-band-tipp--ab-links:hover::after,#lw-band [data-tipp].lw-band-tipp--ab-links:focus-vi…` |  | nur Fokusregel | – |
| 31-vaults.css:7 | `.lw-vp-pille:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 31-vaults.css:19 | `.lw-vp-eintrag:hover,.lw-vp-eintrag:focus-visible` | background-color:var(--flaeche-erhoeht) | nur Fokusregel | – |
| 31-vaults.css:20 | `.lw-vp-eintrag:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 31b-band-office.css:17 | `#lw-band-o-reiter>.lw-bo-tab:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 31b-band-office.css:35 | `#lw-band-o-inhalt>.lw-bo-gruppe:last-of-type [data-tipp]:hover::after,#lw-band-o-inhalt>.lw-bo-gruppe:last-of…` |  | nur Fokusregel | – |
| 31b-band-office.css:45 | `.lw-bo-knopf:focus-visible,.lw-bo-teil-pfeil:focus-visible,.lw-bo-haken:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 31b-band-office.css:106 | `.lw-bo-groesse-eingabe:focus` | outline:none | outline: `none` | **JA** |
| 31b-band-office.css:107 | `.lw-bo-groesse-kombi:focus-within` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 31b-band-office.css:123 | `.lw-bo-zahl-box:focus-within` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 31b-band-office.css:125 | `.lw-bo-zahl-eingabe:focus` | outline:none | outline: `none` | **JA** |
| 31c-katalog.css:12 | `.lw-katalog-kachel:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 31c-katalog.css:23 | `.lw-katalog-auf:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) -2px` | nein |
| 32-seitenleiste.css:60 | `#lw-seitenliste .lw-sl-karte:hover>.lw-sl-mehr,#lw-seitenliste .lw-sl-karte:focus-within>.lw-sl-mehr,#lw-seit…` |  | nur Fokusregel | – |
| 32-seitenleiste.css:63 | `#lw-seitenliste .lw-sl-mehr:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 32-seitenleiste.css:66 | `#lw-seitenliste .lw-sl-karte>.lw-sl-eintrag[aria-current="true"]~.lw-sl-mehr:focus-visible` | outline-color:var(--fokus-auf-sand,var(--fokus)) | outline: `var(--fokus-auf-sand,var(--fokus))` | nein |
| 32b-navigation-suchen.css:29 | `.lw-ns-treffer:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 33-flaeche.css:11 | `#lw-arbeitsflaeche:focus-visible` |  | outline: `-4px` | nein |
| 33-flaeche.css:26 | `#lw-zoomleiste :focus-visible` | outline:2px solid var(--fokus-auf-sand) | outline: `2px solid var(--fokus-auf-sand) 2px` | nein |
| 34-panel.css:17 | `#lw-panel-reiter>button[role="tab"]:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 34-panel.css:90 | `.lw-hilfe-p-knopf:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 34b-bereiche.css:14 | `.lw-border-knopf:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 34b-bereiche.css:22 | `.lw-bereiche-teiler:hover::after,.lw-bereiche-teiler:focus-visible::after` |  | nur Fokusregel | – |
| 34b-bereiche.css:23 | `.lw-bereiche-teiler:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 34c-auswahlbereich.css:21 | `.lw-auswahl-wahl:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 34c-auswahlbereich.css:22 | `.lw-auswahl-zeile.ist-aktiv .lw-auswahl-wahl:focus-visible` | outline-color:var(--fokus-auf-sand,var(--fokus)) | outline: `var(--fokus-auf-sand,var(--fokus))` | nein |
| 34c-auswahlbereich.css:34 | `.lw-auswahl-aktion:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 34d-formatvorlagen.css:17 | `.lw-fv-eintrag:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 34e-verlauf.css:9 | `.lw-verlauf-wahl:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 34e-verlauf.css:10 | `.lw-verlauf-zeile.ist-aktiv .lw-verlauf-wahl:focus-visible` | outline-color:var(--fokus-auf-sand,var(--fokus)) | outline: `var(--fokus-auf-sand,var(--fokus))` | nein |
| 40-seite.css:17 | `.lw-rahmen` | outline:none | outline: `none` | **JA** |
| 40-seite.css:18 | `.lw-rahmen:focus,.lw-rahmen:focus-visible` | outline:none | outline: `none` | **JA** |
| 40-seite.css:19 | `body:not([data-modus="lernende"]) .lw-rahmen:focus-within` | outline:1px dashed var(--auswahl-strich) | outline: `1px dashed var(--auswahl-strich) 1mm` | nein |
| 40-seite.css:65 | `.lw-tabelle td:focus-visible,.lw-tabelle th:focus-visible` | outline:none | outline: `none` | **JA** |
| 40b-fluss.css:11 | `.lw-fluss-plus:focus-visible` | outline:2px solid var(--fokus-auf-sand) | outline: `2px solid var(--fokus-auf-sand) 2px` | nein |
| 41-seitengestalt.css:12 | `.lw-sg-farbe[aria-pressed="true"]` | outline:2px solid var(--lw-akzent, #2E6B4F) | outline: `2px solid var(--lw-akzent, #2E6B4F)` | nein |
| 43-pdfwerkstatt.css:5 | `.lw-pw.ist-ziel` | outline:2px dashed var(--fokus) | outline: `2px dashed var(--fokus) -4px` | nein |
| 43-pdfwerkstatt.css:13 | `.lw-pw-datei:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 43-pdfwerkstatt.css:23 | `.lw-pw-karte:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 43-pdfwerkstatt.css:36 | `.lw-pw-treffer-knopf:focus-visible,.lw-pw-lz-titel:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 50-ansichten.css:30 | `.lw-karte-offen:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 58-werkzeugleiste.css:13 | `#lw-werkzeugleiste .lw-wl-knopf:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 58-werkzeugleiste.css:33 | `.lw-wl-griff:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 58-werkzeugleiste.css:52 | `#lw-werkzeugleiste .lw-wl-mat:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 58c-flyout.css:9 | `.lw-wl-flyout-eintrag:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 59-kasten.css:25 | `.lw-fest.lw-kasten.ist-gewaehlt` | outline:2px solid var(--auswahl-strich) | outline: `2px solid var(--auswahl-strich) 2px` | nein |
| 59-kasten.css:30 | `.lw-dialog--kasten .lw-kd-feld:focus` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 59-lernpfad.css:4 | `.lw-lp [data-lp-edit]` | outline:none | outline: `none` | **JA** |
| 59-lernpfad.css:5 | `.lw-lp [data-lp-edit]:focus-within` | outline:none | outline: `none` | **JA** |
| 59-lp-einfuegen.css:8 | `.lw-lpe-knopf:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 59-lp-zeichner.css:69 | `.lw-lp.lw-lp.lw-lp[data-ansicht="lernende"] textarea.tf:not(:focus), .lw-lp.lw-lp.lw-lp[data-ansicht="lernend…` | background-color:#eef4fb | nur Fokusregel | – |
| 60-kern.css:19 | `.lw-vorlagen-eintrag[aria-selected="true"]:focus-visible` | outline-color:var(--fokus) | outline: `var(--fokus) 2px` | nein |
| 60-kern.css:39 | `.lw-seite` | box-shadow:none !important; outline:none !important | outline: `none !important` | nein |
| 60-kern.css:40 | `.lw-rahmen` | outline:none !important | outline: `none !important` | **JA** |
| 60-kern.css:47 | `.lw-rahmen[contenteditable="true"] .lw-fest:hover` | outline:1px solid var(--auswahl-strich) | outline: `1px solid var(--auswahl-strich) 1px` | nein |
| 60-kern.css:48 | `.lw-rahmen[contenteditable="true"] .lw-fest.ist-gewaehlt` | outline:2px solid var(--auswahl-strich) | outline: `2px solid var(--auswahl-strich) 1px` | nein |
| 60-kern.css:54 | `figure.lw-bild[data-fehlt="true"] img` | outline:1px dashed #8F3E2E | outline: `1px dashed #8F3E2E` | nein |
| 60-kern.css:114 | `.lw-griff-kasten` | outline:none | outline: `none` | **JA** |
| 60-kern.css:115 | `.lw-griff-kasten:focus-visible` | box-shadow:0 0 0 2px #fff,0 0 0 4px var(--auswahl-strich,#B5651D) | nur Fokusregel | – |
| 60-kern.css:130 | `#lw-seiten:focus` | outline:none | outline: `none` | **JA** |
| 60-kern.css:133 | `#lw-schau` | color:var(--rahmen-text); outline:none | outline: `none` | **JA** |
| 60-kern.css:150 | `#lw-schau.ist-ruhig[data-ansicht="publikum"] .lw-schau-leiste:not(:focus-within)` |  | nur Fokusregel | – |
| 60-kern.css:154 | `.lw-schau-leiste .lw-symbolknopf:focus-visible` | outline:2px solid var(--rahmen-text) | outline: `2px solid var(--rahmen-text) 2px` | nein |
| 60-kern.css:164 | `.lw-schau-karte:focus-visible` | outline:2px solid var(--rahmen-text) | outline: `2px solid var(--rahmen-text) 2px` | nein |
| 69-seitenvorlagen.css:11 | `.lw-sv-eintrag:has(input:focus-visible)` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 70-notizen-plus.css:14 | `.lw-ref-loesung--gezeigt` | outline:2px solid var(--rahmen-text-2) | outline: `2px solid var(--rahmen-text-2) -2px` | nein |
| 70-notizen-plus.css:43 | `:where(#lw-schau,#lw-fm) .lw-knopf--haupt:focus-visible,:where(#lw-schau,#lw-fm) .lw-knopf[aria-pressed="true…` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 70-notizen-plus.css:51 | `.lw-schau-leiste .lw-symbolknopf:focus-visible` | outline:2px solid var(--rahmen-text) | outline: `2px solid var(--rahmen-text) 1px` | nein |
| 79b-lineal-marken.css:7 | `.lw-lineal-einzug:hover::before,.lw-lineal-einzug:focus-visible::before` |  | nur Fokusregel | – |
| 79b-lineal-marken.css:8 | `.lw-lineal-einzug:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 80-pruefregeln.css:17 | `.lw-pr-warten summary:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 82-hilfe.css:6 | `.lw-hilfe-text:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 82-hilfe.css:8 | `.lw-hilfe-details summary:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 82-hilfe.css:28 | `.lw-hilfe-kachel:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 84-kommentare.css:41 | `.lw-km-karte:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 84b-mermaid.css:9 | `.lw-mm-vorlage:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 86-vergleich.css:10 | `.lw-vg-wahl input:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 86-vergleich.css:25 | `.lw-vg-text:focus-visible` | outline:2px solid var(--vg-fokus) | outline: `2px solid var(--vg-fokus) 2px` | nein |
| 86-vergleich.css:33 | `.lw-vg-stelle.lw-vg-aktuell` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 86-vergleich.css:36 | `.lw-vg-gleich summary:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 88-schutz.css:22 | `.lw-schutz-wahl:has(input:focus-visible)` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 88-schutz.css:32 | `.lw-seite .lw-schutz-eingabe:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 89-vorlesen.css:7 | `#lw-seiten [data-lw-liest="true"]` | outline:2px solid var(--auswahl-strich) | outline: `2px solid var(--auswahl-strich) 2px` | nein |
| 89-vorlesen.css:17 | `.lw-vl-tempo:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 3px` | nein |
| 89-vorlesen.css:27 | `#lw-seiten [data-lw-liest="true"]` | outline:none !important | outline: `none !important` | **JA** |
| 90-bilder.css:12 | `.lw-bw-ausschnitt` | box-shadow:0 0 0 999px rgba(var(--aussen),.66); outline:2px solid var(--auswahl-strich) | outline: `2px solid var(--auswahl-strich) -2px` | nein |
| 90-bilder.css:32 | `.lw-zs-fenster` | outline:1.5px solid var(--weiss); box-shadow:0 0 0 1px var(--auswahl-strich) | outline: `1.5px solid var(--weiss)` | nein |
| 90-bilder.css:34 | `.lw-zs-griff:focus-visible` | outline:2px solid var(--weiss) | outline: `2px solid var(--weiss) 1px` | nein |
| 91-formen.css:14 | `.lw-formen-knopf:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 91-formen.css:24 | `.lw-farbknopf:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 5px` | nein |
| 92-symbole.css:14 | `.lw-sy-knopf:focus-visible,.lw-sy-farbe:focus-visible,.lw-sb-art:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 92-symbole.css:25 | `.lw-sy-farbe:focus-visible` |  | outline: `5px` | nein |
| 93-folien.css:25 | `.lw-fo-karte:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 94-master.css:13 | `.lw-ma-farbe:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 94-master.css:33 | `.lw-musterleiste-chip:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 94-master.css:45 | `.lw-de-karte:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 94-master.css:60 | `.lw-de-farbfeld:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 95-notizen.css:25 | `.lw-ref-notizen:focus-visible,.lw-ref-knopf:focus-visible` | outline:2px solid var(--rahmen-text) | outline: `2px solid var(--rahmen-text) 2px` | nein |
| 95-notizen.css:43 | `.lw-hz-wahl:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 96-bewegung.css:20 | `.lw-ueb-knopf:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 96-bewegung.css:53 | `.lw-ani-zeile:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 98-zeichnen.css:18 | `#lw-schau.ist-ruhig[data-ansicht="publikum"] .lw-zeichnen-palette:not(:focus-within)` |  | nur Fokusregel | – |
| 98-zeichnen.css:27 | `.lw-zeichnen-palette button:focus-visible` | outline:2px solid var(--rahmen-text) | outline: `2px solid var(--rahmen-text) 2px` | nein |
| 99-aufnahme.css:15 | `#lw-schau[data-lw-aufnahme][data-ansicht].ist-ruhig .lw-schau-leiste:not(:focus-within)` |  | nur Fokusregel | – |
| 99-aufnahme.css:39 | `#lw-fm` | color:var(--text); outline:none | outline: `none` | **JA** |
| 99-aufnahme.css:65 | `#lw-fm .lw-fm-rand .lw-knopf[aria-pressed="true"]` | outline:2px solid var(--rahmen-text) | outline: `2px solid var(--rahmen-text) -2px` | nein |
| 99b-kontrast.css:16 | `:focus-visible` | outline:2px solid CanvasText!important | outline: `2px solid CanvasText!important 2px` | nein |
| 99b-kontrast.css:41 | `:focus-visible` |  | outline: `3px` | nein |
| 99c-material.css:45 | `.lw-mat-tab:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 99c-material.css:46 | `.lw-mat-tab[aria-selected="true"]:focus-visible` | outline-color:var(--fokus-auf-sand) | outline: `var(--fokus-auf-sand) -2px` | nein |
| 99c-material.css:63 | `.lw-mat-liste:focus` | outline:none | outline: `none` | **JA** |
| 99c-material.css:67 | `.lw-mat-chip:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 99c-material.css:83 | `.lw-mat-zelle:hover>.lw-mat-ein,.lw-mat-zelle:focus-within>.lw-mat-ein` |  | nur Fokusregel | – |
| 99c-material.css:92 | `.lw-mat-kachel:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 99c-material.css:133 | `.lw-mat-farbknopf:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 99c-material.css:144 | `.lw-mat-farbe:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 99c-material.css:165 | `.lw-mat-web-link:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 2px` | nein |
| 99c-material.css:179 | `.lw-mat-schwebe-link:focus-visible` | outline:2px solid var(--fokus) | outline: `2px solid var(--fokus) 1px` | nein |
| 99c-material.css:212 | `.lw-mat-farbe.ist-gewaehlt` | outline:3px solid Highlight | outline: `3px solid Highlight` | nein |

Zählung Abschnitt 3: 149 Zeilen (Fokusregeln und outline-Deklarationen). outline ohne Ersatz (none/0 ohne box-shadow/border-color): 15 (11-kopf.css:101, 31b-band-office.css:106, 31b-band-office.css:125, 40-seite.css:17, 40-seite.css:18, 40-seite.css:65, 59-lernpfad.css:4, 59-lernpfad.css:5, 60-kern.css:40, 60-kern.css:114, 60-kern.css:130, 60-kern.css:133, 89-vorlesen.css:27, 99-aufnahme.css:39, 99c-material.css:63).

## 4. backdrop-filter

| Datei:Zeile | Selektor | Wert | Blur |
|---|---|---|---|
| 05-glas.css:35 | `.lw-glas` | `blur(14px) saturate(180%) brightness(.78)` | 14px |
| 05-glas.css:36 | `.lw-glas` | `blur(14px) saturate(180%) brightness(.78)` | 14px |
| 05-glas.css:48 | `.lw-glas.lw-glas--tisch` | `none` | – |
| 05-glas.css:48 | `.lw-glas.lw-glas--tisch` | `none` | – |
| 05-glas.css:50 | `.lw-glas--vorn` | `blur(28px) saturate(170%) brightness(.78)` | 28px |
| 05-glas.css:50 | `.lw-glas--vorn` | `blur(28px) saturate(170%) brightness(.78)` | 28px |
| 05-glas.css:53 | `.lw-glas--fenster` | `blur(28px) saturate(170%) brightness(.78)` | 28px |
| 05-glas.css:53 | `.lw-glas--fenster` | `blur(28px) saturate(170%) brightness(.78)` | 28px |
| 05-glas.css:142 | `.lw-sb.lw-frei` | `blur(28px) saturate(170%) brightness(.78)` | 28px |
| 05-glas.css:142 | `.lw-sb.lw-frei` | `blur(28px) saturate(170%) brightness(.78)` | 28px |
| 05-glas.css:217 | `.lw-glas,.lw-sb.lw-frei` | `none!important` | – |
| 05-glas.css:217 | `.lw-glas,.lw-sb.lw-frei` | `none!important` | – |
| 05-glas.css:222 | `html.lw-deckend .lw-glas,html.lw-deckend .lw-sb.lw-frei` | `none!important` | – |
| 05-glas.css:222 | `html.lw-deckend .lw-glas,html.lw-deckend .lw-sb.lw-frei` | `none!important` | – |
| 33-flaeche.css:40 | `.lw-schwebe` | `blur(28px) saturate(170%) brightness(.78)` | 28px |
| 33-flaeche.css:40 | `.lw-schwebe` | `blur(28px) saturate(170%) brightness(.78)` | 28px |
| 33-flaeche.css:47 | `.lw-schwebe` | `none` | – |
| 33-flaeche.css:47 | `.lw-schwebe` | `none` | – |
| 33-flaeche.css:48 | `html.lw-deckend .lw-schwebe` | `none` | – |
| 33-flaeche.css:48 | `html.lw-deckend .lw-schwebe` | `none` | – |
| 74-schreibhilfen.css:17 | `#lw-lineal` | `blur(14px)` | 14px |
| 74-schreibhilfen.css:17 | `#lw-lineal` | `blur(14px)` | 14px |

Zählung Abschnitt 4: 22 Deklarationen (inkl. -webkit-Präfix).

## 5. Medienabfragen (Bewegung, Transparenz, Kontrast, Systemfarben)

| Datei:Zeile | Abfrage |
|---|---|
| 05-glas.css:203 | `@media (prefers-reduced-motion:reduce){` |
| 05-glas.css:216 | `@media (prefers-reduced-transparency:reduce){` |
| 20-teile.css:268 | `@media (prefers-reduced-motion:reduce){.lw-wahlkarte:active{transform:none}}` |
| 31-band.css:45 | `@media (prefers-reduced-motion:reduce){.lw-dreh:hover,.lw-dreh:active{transform:none}}` |
| 33-flaeche.css:14 | `@media (prefers-reduced-motion:reduce){#lw-arbeitsflaeche{scroll-behavior:auto}}` |
| 33-flaeche.css:47 | `@media (prefers-reduced-transparency:reduce){.lw-schwebe{background-color:rgb(var(--innen));-webkit-backdrop-filter:none` |
| 60-kern.css:171 | `@media (prefers-reduced-motion:reduce){.lw-schau-leiste{transition:none}}` |
| 95-notizen.css:46 | `@media (prefers-reduced-motion:reduce){.lw-notizen-feld{scroll-behavior:auto}}` |
| 96-bewegung.css:67 | `@media (prefers-reduced-motion:reduce){` |
| 98-zeichnen.css:31 | `@media (prefers-reduced-motion:reduce){.lw-zeichnen-palette{transition:none}}` |
| 99-aufnahme.css:70 | `@media (prefers-reduced-motion:reduce){#lw-fm *{transition:none !important}}` |
| 99b-kontrast.css:7 | `@media (forced-colors:active){` |
| 99b-kontrast.css:27 | `@media (prefers-contrast:more){` |
| 99c-material.css:197 | `@media (prefers-reduced-motion:reduce){` |
| 99c-material.css:208 | `@media (forced-colors:active){` |
| 99c-material.css:217 | `@media (prefers-contrast:more){` |

Zählung Abschnitt 5: prefers-reduced-motion: 10, prefers-reduced-transparency: 2, forced-colors: 2, prefers-contrast: 2.

## 6. Knöpfe ohne Text und ohne aria-label/title (src/js)

Erfasst: jedes `el('button' …)` und `createElement('button')` (Zählung unten), plus ui.knopf und ui.symbolknopf (siehe Zählung). Kategorie: «benannt» (aria-label oder title im Aufruf), «Text» (sichtbarer Text im Aufruf), «NUR SYMBOL/unklar» (weder noch; bei Variablen-Text nicht sicher, daher «unklar»).

| Datei:Zeile | Kategorie | Aufruf (Auszug) |
|---|---|---|
| 02-ui.js:40 | **unklar (Variable als Text)** | `'button', { type: 'button', class: 'lw-knopf' + (art ? ' lw-knopf--' + art : ''), on: { click: aktion } },       [symbol ? ui.sym(symbol) : null, text` |
| 10-editor.js:661 | **NUR SYMBOL/unklar** | `'button', { type: 'button', class: 'lw-ueberlauf', contenteditable: 'false', on: { click: function () { LW.melde('zeige-hinweise'); } } }` |
| 19-zoomleiste.js:24 | **NUR SYMBOL/unklar** | `'button', { type: 'button', class: 'lw-zl-wert lw-w', id: 'lw-zoom-wert', data: { tipp: 'Auf 100 % setzen', 'tipp-lage': 'oben' }, on: { click: functi` |
| 71-referent.js:44 | **NUR SYMBOL/unklar** | `'button', { type: 'button', class: 'lw-knopf lw-knopf--klein lw-ref-knopf', on: { click: function () { stoppPause(); } } }` |

Zählung el/createElement('button'): 169 Stellen. Benannt: 94. Mit Text: 71. Nur Symbol: 3. Unklar (Variable als Text): 1 (Liste oben). Klammerfehler: 0.
Nachprüfung von Hand (gelesen): Die drei Stellen «ohne Text im Aufruf» sind zur Laufzeit benannt: 10-editor.js:661 (Überlaufstreifen) bekommt title in Zeile 665; 19-zoomleiste.js:24 (Zoomwert) bekommt aria-label in Zeile 58; 71-referent.js:44 (Pausenknopf) bekommt aria-label in Zeile 95. Damit ist keine Stelle ohne Namen belegt. Unklar: 02-ui.js:40 (ui.knopf, Text kommt als Variable `text`; leerer Text wäre ohne Name). ui.knopf wird 164-mal aufgerufen, Text je Aufruf nicht einzeln geprüft. ui.symbolknopf (25 Aufrufe) setzt aria-label per Konstruktion (02-ui.js:45). Die Kategorie «Text» prüft nur, ob ein Textliteral oder text:-Schlüssel im Aufruf steht; sie ist eine Heuristik.

## 7. aria-live, role="status", role="alert" (src/js)

Zeile = Fundstelle. Auszug zeigt den Bereich um das Attribut. Eine Zeile kann mehrere Attribute enthalten.

| Datei:Zeile | Art | Auszug |
|---|---|---|
| 13c-rahmenstil.js:54 | aria-live | `hr = el('span', { class: 'lw-text-leise lw-farbwahl-wert', 'aria-live': 'polite' });` |
| 15-schau.js:364 | aria-live | `z.live = el('div', { class: 'lw-schau-live', 'aria-live': 'polite' });` |
| 16-rahmen.js:471 | aria-live | `laufende Stand in der Statuszeile wird nicht angesagt (kein aria-live). Ein Konflikt geht in das role=alert-Feld des Gerüsts;` |
| 18-befehlsfeld.js:141 | role=status | `var stand = el('div', { class: 'lw-nur-leser', role: 'status' });` |
| 30-tabellen.js:105 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: true });` |
| 31-vault-suche.js:882 | role=status | `var status = el('div', { class: 'lw-vp-stand', role: 'status' }), pfad = el('div', { class: 'lw-vp-ort' });` |
| 31-vault-suche.js:885 | role=status | `var zaehler = el('div', { class: 'lw-vp-zaehler', role: 'status' });` |
| 31-vault-suche.js:887 | aria-live | `var vorschau = el('div', { class: 'lw-vp-vorschau', 'aria-live': 'polite' });` |
| 32-suchen.js:313 | aria-live + role=status | `S.zaehler = el('span', { class: 'lw-such-zaehler', role: 'status', 'aria-live': 'polite' });` |
| 34-fassungen.js:153 | role=alert | `var fehlerText = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' }), laeuft = false, dlg;` |
| 34-fassungen.js:196 | role=alert | `var fehlerText = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' }), fertig = false, laeuft = false;` |
| 36-felder.js:83 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 37-serie.js:342 | role=alert | `fehlerText ? el('p', { class: 'lw-fehlertext', role: 'alert', text: fehlerText }) : null,` |
| 37-serie.js:417 | role=alert | `if (grund) teile.push(el('p', { class: 'lw-fehlertext', role: 'alert', text: grund }));` |
| 38-barrierefrei.js:362 | aria-live | ` el('span', { class: 'lw-zaehlmarke', id: 'lw-bf-zaehler', 'aria-live': 'polite' });` |
| 41-bibliothek-plus.js:306 | aria-live | `var stand = el('p', { class: 'lw-text-leise lw-bib-stand', 'aria-live': 'polite' });` |
| 43-pdfwerkstatt.js:118 | aria-live | `elTreffer = el('div', { class: 'lw-pw-treffer', 'aria-live': 'polite' });` |
| 49-beamer.js:232 | role=status | `, { class: 'lw-beamer' }, el('p', { class: 'lw-text-leise', role: 'status', text: 'Ich suche deine Bildschirme …' }));` |
| 49-beamer.js:233 | role=status | `var meldung = el('p', { class: 'lw-beamer-meldung', role: 'status' });` |
| 50-funktionen.js:116 | aria-live | `l = el('span', { id: 'lw-fn-zahl', class: 'lw-text-leise', 'aria-live': 'polite' });` |
| 52-fussnoten.js:112 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 54b-navigation-suchen.js:44 | aria-live + role=status | `zaehler = el('span', { class: 'lw-ns-zaehler', role: 'status', 'aria-live': 'polite' });` |
| 55-verweise.js:144 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' }), melde = meldeFehlerIn(fehler);` |
| 55-verweise.js:216 | role=status | `var hilfe = el('p', { class: 'lw-text-leise', role: 'status', hidden: '' });` |
| 55-verweise.js:260 | aria-live | `l('p', { class: 'lw-vw-vorschau', 'data-feld': 'vorschau', 'aria-live': 'polite' });` |
| 55-verweise.js:275 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' }), melde = meldeFehlerIn(fehler);` |
| 55-verweise.js:349 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' }), melde = meldeFehlerIn(fehler);` |
| 55-verweise.js:444 | role=alert | `var fe = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' }), m = meldeFehlerIn(fe);` |
| 55-verweise.js:550 | aria-live | `l('p', { class: 'lw-vw-vorschau', 'data-feld': 'vorschau', 'aria-live': 'polite' });` |
| 55-verweise.js:551 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' }), melde = meldeFehlerIn(fehler);` |
| 56-fassung.js:253 | aria-live | `var wirktEl = el('p', { class: 'lw-fa-wirkt', 'aria-live': 'polite' });` |
| 57-bausteine.js:266 | role=alert | `var meldung = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 60-bilder.js:353 | role=alert | `var felder = {}, meld = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: true });` |
| 60-bilder.js:357 | aria-live | `var info = el('p', { class: 'lw-text-leise', 'aria-live': 'polite', data: { feld: 'ergebnis' } });` |
| 60-bilder.js:544 | aria-live | `lder = {}, info = el('span', { class: 'lw-zuschnitt-info', 'aria-live': 'polite', data: { feld: 'zs-ergebnis' } });` |
| 61-spruenge.js:102 | role=alert | `var meld = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: true });` |
| 61-spruenge.js:103 | role=status | `lt = info && info.fehlt ? el('p', { class: 'lw-fehlertext', role: 'status', data: { feld: 'ziel-fehlt' }, text: 'Das bisherige Zie` |
| 61-spruenge.js:209 | role=alert | `var meld = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: true });` |
| 62-formen.js:689 | role=status | `var leer = el('p', { class: 'lw-text-leise lw-formen-leer', role: 'status', hidden: true, text: 'Keine Form gefunden. Probiere ein` |
| 62-formen.js:749 | aria-live | `hr = el('span', { class: 'lw-text-leise lw-farbwahl-wert', 'aria-live': 'polite' });` |
| 62-formen.js:796 | role=status | `warn = el('div', { class: 'lw-hinweis lw-hinweis--hinweis', role: 'status', hidden: true }, [el('span', { class: 'lw-hinweis-text'` |
| 63-ausrichten.js:115 | role=status | `var hinweis = el('p', { class: 'lw-text-leise', role: 'status' });` |
| 64-symbole.js:176 | aria-live | `ar anzahl = el('p', { class: 'lw-text-leise lw-sy-anzahl', 'aria-live': 'polite', 'data-feld': 'anzahl' });` |
| 64-symbole.js:183 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 65-schaubild.js:604 | aria-live | ` zaehler = el('p', { class: 'lw-text-leise lw-sb-zaehler', 'aria-live': 'polite', 'data-feld': 'zaehler' });` |
| 65-schaubild.js:606 | aria-live | ` meldung = el('p', { class: 'lw-text-leise lw-sb-meldung', 'aria-live': 'polite', 'data-feld': 'meldung' });` |
| 65-schaubild.js:607 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 66-folien.js:97 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 66-folien.js:99 | aria-live | `var masse = el('p', { class: 'lw-text-leise lw-fo-masse', 'aria-live': 'polite' });` |
| 66-folien.js:265 | aria-live | `var satz = el('p', { class: 'lw-text-leise', 'aria-live': 'polite' });` |
| 67-master.js:213 | role=status | `var bgHinweis = el('p', { class: 'lw-text-leise', role: 'status' }, kv < 4.5` |
| 67-master.js:245 | role=status | `el('p', { role: 'status', text: wahlN ? 'Auf dieser Folie gewählt: ' + wahlN + (wahlN === 1 ? ' Objekt.' : ' Objekte.') : 'Auf die` |
| 68-designs.js:155 | role=status | `host.appendChild(el('p', { class: 'lw-de-stand', role: 'status', text: stand.join(' ') }));` |
| 68-designs.js:168 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 68b-vorlagenpakete.js:497 | aria-live | `var vorschau = el('aside', { class: 'lw-vp-vorschau', 'aria-live': 'polite', 'aria-label': 'Grosse Vorschau' });` |
| 71-referent.js:37 | role=status | `a.stand = el('p', { class: 'lw-ref-stand', role: 'status' });` |
| 74-medien.js:309 | aria-live + role=status | `var status = el('p', { class: 'lw-text-leise', role: 'status', 'aria-live': 'polite' });` |
| 77-aufnahme.js:457 | role=alert | `var fehlerBox = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: 'hidden' });` |
| 77-aufnahme.js:491 | role=alert | `var fehlerBox = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: 'hidden' });` |
| 78-schwebe.js:145 | role=alert | `f = el('div', { class: 'lw-fm-fehler', role: 'alert' });` |
| 78-schwebe.js:179 | aria-live | `var stelle = el('span', { class: 'lw-fm-stelle', 'aria-live': 'polite' });` |
| 80-pruefregeln.js:587 | role=alert | `tion fehlerBox() { return el('p', { class: 'lw-fehlertext', role: 'alert', hidden: true }); }` |
| 80-pruefregeln.js:600 | role=status | `inhalt.appendChild(el('p', { class: 'lw-pr-summe', role: 'status', text: alle.length ? wort(alle.length, 'Befund', 'Befunde') + '.` |
| 80-pruefregeln.js:664 | role=status | `t.push(el('p', { class: 'lw-pr-summe', role: 'status', text: z.auftraege.length ? z.summeMin + ' Min. verplant in ' + wort(z.auftr` |
| 80-pruefregeln.js:718 | aria-live | `var ergebnis = el('div', { class: 'lw-pr-ergebnis', 'aria-live': 'polite' });` |
| 81-stilsuche.js:230 | role=status | `var stand = el('p', { class: 'lw-text-leise', role: 'status', 'data-stil': 'stand' });` |
| 82-autotext.js:155 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', 'data-autotext': 'fehler' });` |
| 84-diagramme.js:380 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 84-diagramme.js:383 | aria-live | `xt = el('p', { class: 'lw-text-leise lw-dg-vorschau-text', 'aria-live': 'polite' });` |
| 84-diagramme.js:384 | aria-live | `', { class: 'lw-text-leise', 'data-feld': 'spalten-hilfe', 'aria-live': 'polite' });` |
| 84b-mermaid.js:383 | aria-live | ` { class: 'lw-text-leise lw-mm-tipp', 'data-feld': 'tipp', 'aria-live': 'polite' });` |
| 84b-mermaid.js:390 | aria-live | `var stand = el('p', { class: 'lw-text-leise lw-mm-stand', 'aria-live': 'polite', text: 'Die Vorschau wird geladen …' });` |
| 84b-mermaid.js:392 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 85-formeln.js:144 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 85-formeln.js:146 | aria-live | `var stand = el('p', { class: 'lw-text-leise lw-fm-stand', 'aria-live': 'polite', text: 'Der Formelsatz wird geladen …' });` |
| 89-sprache-rechtschreibung.js:436 | role=status | `ss: 'lw-text-leise', 'data-sprache': 'nicht-pruefen-stand', role: 'status' });` |
| 90-hilfe-adapter.js:130 | aria-live + role=status | `= el('p', { class: 'lw-text-leise', 'data-hilfe': 'status', role: 'status', 'aria-live': 'polite' });` |
| 90-hilfe-adapter.js:181 | role=status | ` = el('p', { class: 'lw-text-leise', 'data-hilfe': 'stand', role: 'status' });` |
| 93-vergleich.js:725 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: true });` |
| 93-vergleich.js:837 | aria-live + role=status | `var stand = el('p', { class: 'lw-vg-stand', role: 'status', 'aria-live': 'polite', data: { feld: 'stand' }, text: n ? 'Noch keine ` |
| 93-vergleich.js:859 | role=status | `var gesichert = el('p', { class: 'lw-text-leise', role: 'status', data: { feld: 'gesichert' },` |
| 94-sonderzeichen.js:72 | aria-live + role=status | `var stand = el('p', { class: 'lw-text-leise', role: 'status', 'aria-live': 'polite', 'data-zeichen': 'stand' });` |
| 96-kommentare.js:617 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 97-schutz.js:136 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 97-schutz.js:187 | role=alert | `var fehler = el('p', { class: 'lw-fehlertext', role: 'alert', hidden: '' });` |
| 97-schutz.js:231 | role=status | ` el('div', { class: 'lw-schutz-band', id: 'lw-schutz-band', role: 'status' });` |
| 98b-material.js:822 | role=status | `r lebt = el('p', { class: 'lw-laedt lw-mat-schwebe-status', role: 'status' }); // sichtbar, solange es lädt (Nachbesserung 1)` |
| 98b-material.js:943 | aria-live + role=status | `var status = el('p', { class: 'lw-mat-status', role: 'status', 'aria-live': 'polite' });` |
| 02-ui.js:101 | role=alert oder status (bedingt) | `role: art === 'fehler' ? 'alert' : 'status'` |
| 77-aufnahme.js:406 | role=alert oder status (bedingt) | `role: art === 'sperre' ? 'alert' : 'status'` |

Zählung Abschnitt 7: 90 Zeilen (Fundstellen). aria-live: 34 Vorkommen. role="status" als Literal: 29 Zeilen; role="alert" als Literal: 32 Zeilen; dazu 2 Zeilen mit bedingter Rolle (02-ui.js:101, 77-aufnahme.js:406: alert bei Fehler/Sperre, sonst status). Kommentarzeilen (16-rahmen.js:471-472) sind mitgezählt; davon ohne Laufzeitwirkung.

## 8. input type="range" (src/js)

Gefunden: 4 Erzeugungsstellen (Suche nach `'range'`, `type="range"`, `regler.type`; 02-ui.js:395 ist nur ein Ausschluss im Selektor, keine Erzeugung).

| Datei:Zeile | Verwendung | Zahlenfeld (type="number") daneben? | Name (aria) |
|---|---|---|---|
| 13c-rahmenstil.js:205 (Aufruf rs, Zeile 210) | Ausschnitt waagerecht und senkrecht (zwei Schieber, Zeile 210) | nein | aria-label im Aufruf |
| 21b-seitengestalt.js:109 | Deckkraft des Wasserzeichens (5 bis 60) | nein (Wert nur im Schieber, Label «Deckkraft») | aria-label «Deckkraft in Prozent» |
| 95-vorlesen.js:418 | Lesetempo (0,5 bis 2) | nein; Anzeige über `<output>` (Zeile 419), kein Eingabefeld | `<label for>` «Tempo» (Zeile 436), zusätzlich aria-valuetext |
| 19b-statusleiste.js:116 | Zoomregler 40 bis 200 % (Statusleiste) | nein; Prozent-Anzeige ist ein Knopf, kein Zahlenfeld | aria-label «Zoom in Prozent» per setAttribute (Zeile 122) |

Zählung Abschnitt 8: 4 Stellen mit input type="range" (je ein Schieber, bei 13c zwei Schieber in einer Funktion). Neben einem Schieber wird in keiner Stelle ein Zahlenfeld gebaut.
