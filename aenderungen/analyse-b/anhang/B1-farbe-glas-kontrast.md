# Opus B / Sonnet-B1: Farbe, Braun-Glas und Kontrast (WCAG 2.2)

Stand: 2026-11-28, gebaute Datei `neu/index.html` (11,3 MB, Zeitstempel 21:25), Chromium headless (Playwright 1.63), Server 127.0.0.1:8871, Dokumente über `LW.neu(...)`. Nur Analyse: im Repository nichts geändert, nichts gebaut, nichts committet. Skripte und Fotos liegen in `/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/ab/b1/`.

Kennzeichnung: **gemessen** = im Browser selbst gesehen (getComputedStyle, Pixel aus Bildschirmfoto, Zählung im DOM); **gelesen** = im CSS/JS gesehen; **vermutet** = Schluss ohne Messung.

## 0. Methode (und ihre Grenzen)

- **Vordergrund** = `getComputedStyle(...).color` (bei Symbolen `stroke`), mit Alpha und `opacity` aller Vorfahren über den Hintergrund gerechnet.
- **Effektiver Hintergrund** = Pixelfarbe aus einem Bildschirmfoto der Elementfläche, aufgenommen mit unsichtbar geschaltetem Text und Symbolen (`color:transparent`, `svg *{stroke/fill:transparent}`). So sind Glas, Raum-Lichtscheiben, Blur und Papier dahinter schon richtig eingerechnet. Verwendet wird der Median der Innenfläche (Ränder abgeschnitten, wegen Rundungen). Zweite Zahl = schlechtester 5-%-Pixel (Verlauf unter dem Element). «knapp» = Median ok, aber ein Teil der Fläche unter Soll.
- Fokusring: Foto vorher/nachher, geänderte Pixel gegen das Bild ohne Fokus gerechnet (das ist genau «Kontrast des Rings gegen die angrenzende Farbe»).
- **Alle Läufe stehen in «Ruhe»:** `03-glas.js:27` setzt bei `navigator.webdriver` `html.lw-ruhig` (keine Raum-Animation, keine Übergänge). Die Bewegung prüft man nur mit `?glas=voll`. Kontraste ändern sich dadurch nicht (Raum steht still an einer Stelle der Bahn), die bewegte Variante habe ich nur mit Zahlen (Computed Style), nicht über die Zeit gemessen.
- **200 %-Methode (1.4.4):** Browser-Zoom auf 200 % halbiert die CSS-Pixel des Fensters. Die App rechnet in px, also sieht sie bei 200 % genau ein Fenster von 720 x 450 CSS-px (bei einem 1440 x 900-Bildschirm). Darum Viewport 720 x 450 (deviceScaleFactor 1). Ein Foto bei dsf 2 würde dieselbe Anordnung zeigen. Reiner Text-Zoom (Firefox) wirkt nicht, weil die Oberfläche px-Schriften hat (gelesen); das ist unkritisch, weil der Seitenzoom funktioniert.
- Nicht prüfbar: `prefers-reduced-transparency` (Playwright 1.63 nimmt `emulateMedia({reducedTransparency})` stillschweigend an, die Abfrage bleibt `false`, gemessen). Ersatz: CSS gelesen + Schalter «Deckende Flächen» gemessen (siehe 6).
- Das echte Lernpfad-Dossier mit Design-CSS liegt nicht im Repository (siehe Kopf von `werkzeuge/lp-vorlagen-pruefen.js`). Ein selbst angelegtes Dossier (f31) zeigt darum keine Markenfarben. Ersatz: Vorlagenpaket «FaBe Arbeitsdossier» auf ein Dokument angewendet (`LW.vorlagenpakete.anwenden`).

## 1. Glasebenen (backdrop-filter)

**Gemessen** (DOM-Zählung `getComputedStyle(e).backdropFilter !== 'none'`, `elementsFromPoint`):

| Zustand | Ebenen mit Weichzeichner | übereinander an einem Punkt |
|---|---|---|
| Ruhe, Dokument offen | **6 sichtbare**: `#lw-kopf`, `#lw-band`, `#lw-seitenleiste`, `#lw-werkzeugleiste`, `#lw-panel`, `#lw-status`, alle `blur(14px) saturate(1.8) brightness(.78)`; zusammen 567'800 px² = **43,8 %** des 1440x900-Fensters | **höchstens 1** (0 Überlappungen, 0 Verschachtelungen, gemessen); am Papier und im Spalt 0 |
| im DOM insgesamt | 13 (7 versteckt: Kommentare, Vorschau-Streifen, Zoomleiste, Randstreifen, 2x `.lw-platte`) | |
| Menü (Rechtsklick, Hilfe «?», Dropdowns) über Kopf/Band | +1 `.lw-menu.lw-glas--vorn` `blur(28px)` | **2** (Menü 28 px über Band 14 px), gemessen an (350,80) und im Hilfemenü |
| Befehlsfeld ⌘K | +1 `.lw-glas--fenster` `blur(28px)` | **2** im Streifen 640x78 px, wo es das Band überlappt (gemessen) |
| Dialog | +1 `.lw-glas--fenster` `blur(28px)` | 1 (liegt über dem Papier, nicht über einer Platte) |
| Schwebeleiste an der Auswahl (`.lw-schwebe`) | +1 `blur(28px)` | 1 (über Papier) |
| Toast | `.lw-toast.lw-glas` `blur(14px)` | bis zu 1 + Statuszeile, wenn er tief steht; mehrere Toasts blurren je einzeln |
| Lineal `#lw-lineal` | +1 `blur(14px)` (eigene Regel, nicht `.lw-glas`) | 1 über Papier |

Deckkraft der Glasflächen (gelesen, `00-werte.css:32`): aussen .50 (Kopf, Werkzeugleiste, Status), innen .60 (Band, Seitenleiste, Panel), tisch .38 (hinter Papier, **ohne** Blur, `05-glas.css:48`), vorn .84/.76 (Menü, Schwebe, Kommentare), fenster .90 (Dialog, Befehlsfeld), sand .86–.90 (Toast/untere Leiste). Bei `prefers-contrast: more` steigen alle auf .90–.97 (`99b-kontrast.css:27`, gemessen: Band .92).

**Über hellem Papier** (gemessen): das weisse Blatt hellt das Glas auf. Hinter dem Rechtsklick-Menü über dem Papier liegt nach Blur und `brightness(.78)` rund `#C7C5C6` (zurückgerechnet); der Menühintergrund wird dadurch `#5E473E` statt `#4C2D1F` auf der Seitenleiste. Das kostet Kontrast (Befund B2).

**Bewertung gegen das Ziel «höchstens eine schwebende Glasebene»:** In Ruhe stapelt nichts (je Punkt höchstens 1). Aber 6 Dauer-Weichzeichner über einem bewegten Raum (`#lw-raum i`, 6 Radialverlauf-Scheiben mit 64–98 s Animation, `05-glas.css:6-18`) bedeuten, dass der Compositor jedes Bild sechs Flächen neu weichzeichnet (**vermutet**, nicht gemessen; Pause nach 60 s Leerlauf gibt es: `body.lw-still`). Sobald ein Menü, das Befehlsfeld oder ein Dropdown aufgeht, liegen **2 Ebenen** übereinander: Ziel verfehlt.

## 2. Kontrasttabelle (Ist-Werte aus dem Browser)

Soll: Text 4,5:1 (gross ≥ 24 px oder ≥ 18,66 px fett: 3:1), Symbole/Bedienelement-Grenzen 3:1. 92 Elemente. Selektor, Vorder- und Hintergrundfarbe sind gemessen. «gesperrt» = deaktiviertes Bedienelement (nach WCAG von 1.4.3/1.4.11 ausgenommen, hier trotzdem gemessen). Oberfläche = dunkles Braun-Glas mit Sand `#E6D3B5`.

| # | Element | Selektor | Vordergrund | effektiver Hintergrund (Pixel) | Verhältnis (Median / 5 %-Worst) | Soll | Urteil |
|---|---|---|---|---|---|---|---|
| 1 | Kopf: Pfad «Bibliothek» | `#lw-pfad button, #lw-pfad a` | #E6D3B5 | #67391E | 6.58 / 6.26 | 4.5 | ok |
| 2 | Kopf: Dokumenttitel (Pfad) | `#lw-pfad-titel` | #E6D3B5 | #593019 | 7.71 / 7.26 | 4.5 | ok |
| 3 | Kopf: «Seite 1» (Pfad) | `#lw-pfad-seite` | #E6D3B5 | #422212 | 9.77 / 9.28 | 4.5 | ok |
| 4 | Kopf: Modus aktiv «Bearbeiten» | `#lw-modus button«Bearbeiten»` | #3D1F12 | #D9C4A8 | 8.85 / 8.73 | 4.5 | ok |
| 5 | Kopf: Modus inaktiv «Vorschau Lernende» | `#lw-modus button«Vorschau Lernende»` | #E6D3B5 | #472512 | 9.31 / 9.02 | 4.5 | ok |
| 6 | Kopf: Modus inaktiv (hover) | `#lw-modus button«Vorschau Lernende»` | #E6D3B5 | #472512 | 9.31 / 9.02 | 4.5 | ok |
| 7 | Kopf: Befehlsfeld-Knopf «Befehle suchen» | `#lw-kopf-suche«Befehle suchen»` | #D6C2A3 | #412A1C | 7.70 / 7.45 | 4.5 | ok |
| 8 | Kopf: Kürzel «Strg+K» | `#lw-kopf-suche kbd` | #E6D3B5 | #513D31 | 6.96 / 6.82 | 4.5 | ok |
| 9 | Kopf: «Exportieren» (primär, Sand) | `#lw-kopf-export` | #3D1F12 | #D2BEA1 | 8.28 / 7.65 | 4.5 | ok |
| 10 | Kopf: «Exportieren» (hover) | `#lw-kopf-export` | #3D1F12 | #E1CFB2 | 9.81 / 9.08 | 4.5 | ok |
| 11 | Kopf: Hilfe «?» (Symbol) | `#lw-kopf-hilfe` | #E6D3B5 | #5B402F | 6.47 / 6.09 | 3 | ok |
| 12 | Kopf: Schnellzugriff Speichern (Symbol) | `#lw-schnell button` | #E6D3B5 | #4F2C18 | 8.41 / 8.09 | 3 | ok |
| 13 | Kopf: Schnellzugriff Rückgängig (gesperrt) | `#lw-schnell button` | #9B8067 (α0.50) | #4F2C18 | 3.31 / 3.25 | 3 | gesperrt, ausgenommen |
| 14 | Band: Reiter aktiv «Start» | `#lw-bo-reiter-start` | #3D1F12 | #D8C2A6 | 8.69 / 8.22 | 4.5 | ok |
| 15 | Band: Reiter inaktiv «Einfügen» | `#lw-bo-reiter-einfuegen` | #E6D3B5 | #633A23 | 6.64 / 6.57 | 4.5 | ok |
| 16 | Band: Reiter inaktiv (hover) | `#lw-bo-reiter-einfuegen` | #E6D3B5 | #6D4732 | 5.52 / 5.42 | 4.5 | ok |
| 17 | Band: Reiter «Überprüfen» | `#lw-bo-reiter-ueberpruefen` | #E6D3B5 | #482A1D | 8.83 / 8.24 | 4.5 | ok |
| 18 | Band: Knopf gross «Einfügen» (Beschriftung) | `.lw-bo-knopf--g«Einfügen»` | #E6D3B5 | #653B24 | 6.51 / 6.51 | 4.5 | ok |
| 19 | Band: Knopf gross «Suchen» (Beschriftung) | `.lw-bo-knopf--g«Suchen»` | #E6D3B5 | #573C2E | 6.86 / 6.79 | 4.5 | ok |
| 20 | Band: Symbol «Fett» normal | `button[aria-label="Fett"]` | #E6D3B5 | #653B24 | 6.51 / 6.38 | 3 | ok |
| 21 | Band: Symbol «Fett» hover | `button[aria-label="Fett"]` | #E6D3B5 | #704933 | 5.33 / 5.31 | 3 | ok |
| 22 | Band: Symbol «Fett» Fokus | `button[aria-label="Fett"]` | #E6D3B5 | #653B24 | 6.51 / 6.38 | 3 | ok |
| 23 | Band: Symbol «Ausschneiden» gesperrt | `button[aria-label="Ausschneiden"]` | #A6876D (α0.50) | #653B24 | 2.86 / 2.86 | 3 | gesperrt, ausgenommen (aber < Soll) |
| 24 | Band: Beschriftung «Zeichen▾» gesperrt | `button[aria-label^="Zeichenvorlage"]` | #9F8972 (α0.50) | #583E2E | 2.92 / 2.92 | 4.5 | gesperrt, ausgenommen (aber < Soll) |
| 25 | Band: Schriftart-Feld «Inter (Standard)» | `.lw-bo-select--schrift` | #E6D3B5 | #4C2B1A | 8.60 / 8.60 | 4.5 | ok |
| 26 | Band: Formatvorlagen-Kachel «Titel» (hell) | `.lw-katalog-name«Titel»` | #2C100E | #FFFFFF | 17.68 / 17.68 | 4.5 | ok |
| 27 | Band: Einklapp-Pfeil | `#lw-band-klappe` | #E6D3B5 | #583E2F | 6.69 / 6.34 | 3 | ok |
| 28 | SL: Reiter aktiv «Seiten» (Symbol) | `#lw-sl-reiter-seiten` | #3D1F12 | #D9C4A8 | 8.85 / 8.85 | 3 | ok |
| 29 | SL: Reiter inaktiv «Gliederung» (Symbol) | `#lw-sl-reiter-gliederung` | #E6D3B5 | #482919 | 8.93 / 8.93 | 3 | ok |
| 30 | SL: Seitenkarte Titel «Ohne Titel» | `.lw-sl-eintrag, .lw-sl-karte, [class*=sl-]«Ohne Titel»` | #3D1F12 | #DBC6A9 | 9.02 / 9.02 | 4.5 | ok |
| 31 | SL: Seitenkarte Untertitel «Textseite» | `#lw-seitenliste .lw-sl-text *«Textseite»` | #3D1F12 | #DAC6A9 | 9.00 / 9.00 | 4.5 | ok |
| 32 | SL: Seitennummer «1» | `#lw-seitenliste .lw-sl-nr, #lw-seitenliste [class*=nr]` | #3D1F12 | #DBC6A9 | 9.02 / 9.02 | 4.5 | ok |
| 33 | SL: Hinweis «Seite verschieben…» | `#lw-sl-tipp` | #E6D3B5 | #5B3722 | 7.12 / 6.85 | 4.5 | ok |
| 34 | SL: «Neue Seite» (ghost) | `#lw-seitenleiste button«Neue Seite»` | #E6D3B5 | #4C352A | 7.76 / 7.55 | 4.5 | ok |
| 35 | SL: «Sortieren» (ghost) | `#lw-seitenleiste button«Sortieren»` | #E6D3B5 | #4D372D | 7.55 / 7.23 | 4.5 | ok |
| 36 | SL: «Aus Vorlage» (hover) | `#lw-seitenleiste button«Aus Vorlage»` | #E6D3B5 | #5D493F | 5.76 / 5.56 | 4.5 | ok |
| 37 | SL: Fixieren-Knopf (Symbol) | `button[aria-label="Seitenbereich fixieren"]` | #3D1F12 | #DECCAF | 9.52 / 8.67 | 3 | ok |
| 38 | WL: Werkzeug aktiv «Auswahl» (Symbol) | `#lw-werkzeugleiste button` | #3D1F12 | #D9C3A7 | 8.78 / 8.38 | 3 | ok |
| 39 | WL: Werkzeug «Text» (Symbol) | `#lw-werkzeugleiste button` | #E6D3B5 | #532E1B | 8.09 / 7.97 | 3 | ok |
| 40 | Panel: Reiter aktiv «Eigenschaften» (Symbol) | `#lw-panel-reiter-eigenschaften` | #3D1F12 | #D8C4A9 | 8.83 / 8.83 | 3 | ok |
| 41 | Panel: Reiter inaktiv «Hinweise» (Symbol) | `#lw-panel-reiter-hinweise` | #E6D3B5 | #3D281D | 9.44 / 9.44 | 3 | ok |
| 42 | Panel: Titel «Eigenschaften» (h2) | `.lw-panel-kopfzeile` | #E6D3B5 | #4D3326 | 7.90 / 7.79 | 4.5 | ok |
| 43 | Panel: Abschnitt «Absatz» (h2) | `#lw-panel-inhalt h2«Absatz»` | #E6D3B5 | #472D24 | 8.60 / 8.60 | 4.5 | ok |
| 44 | Panel: Beschriftung «Formatvorlage» | `#lw-panel-inhalt label«Formatvorlage»` | #E6D3B5 | #472D24 | 8.60 / 8.60 | 4.5 | ok |
| 45 | Panel: Auswahlfeld «Standard» (select) | `#lw-panel-vorlage` | #E6D3B5 | #352018 | 10.47 / 10.47 | 4.5 | ok |
| 46 | Panel: Eingabefeld «Kontrastprobe» | `#lw-panel-titel` | #E6D3B5 | #472A19 | 8.90 / 8.85 | 4.5 | ok |
| 47 | Panel: Segment aktiv «Keine» | `#lw-panel-inhalt button«Keine»` | #3D1F12 | #D7C3A8 | 8.74 / 8.74 | 4.5 | ok |
| 48 | Panel: Segment inaktiv «Mitte» | `#lw-panel-inhalt button«Mitte»` | #E6D3B5 | #3C2419 | 9.84 / 9.84 | 4.5 | ok |
| 49 | Panel: Hilfetext «Dokument A4…» | `#lw-panel-inhalt *«Dokument A4»` | #E6D3B5 | #4A2F24 | 8.33 / 5.96 | 4.5 | ok |
| 50 | Status: «Gespeichert» | `#lw-status-speicher` | #E6D3B5 | #4E392D | 7.37 / 7.03 | 4.5 | ok |
| 51 | Status: «Seite 1 von 1 · Standard» | `#lw-status-auswahl` | #E6D3B5 | #523C2E | 7.02 / 6.83 | 4.5 | ok |
| 52 | Status: «0 Wörter» (Knopf) | `#lw-status-zaehler button` | #E6D3B5 | #462C1D | 8.76 / 8.08 | 4.5 | ok |
| 53 | Status: «Deutsch (CH)» | `#lw-status button«Deutsch»` | #E6D3B5 | #412516 | 9.56 / 8.77 | 4.5 | ok |
| 54 | Status: «Barrierefreiheit» | `#lw-status button«Barrierefreiheit»` | #E6D3B5 | #412516 | 9.56 / 8.77 | 4.5 | ok |
| 55 | Status: Zoomwert «112 %» | `#lw-status-zoom-wert` | #E6D3B5 | #6F3F1B | 5.97 / 5.53 | 4.5 | ok |
| 56 | Status: «Nur in diesem Browser gespeichert» | `#lw-status *«Nur in diesem Browser gespeichert»` | #E6D3B5 | #6C3E1D | 6.12 / 5.88 | 4.5 | ok |
| 57 | Status: Ansicht-Knopf gesperrt «Seiten sortieren» | `button[aria-label="Seiten sortieren"]` | #9A7F66 (α0.50) | #4D2B17 | 3.34 / 3.17 | 3 | gesperrt, ausgenommen |
| 58 | Status: Ansicht-Knopf «Seitenansicht» | `button[aria-label^="Seitenansicht"]` | #E6D3B5 | #D9C5A8 | 1.15 / 1.14 | 3 | **nicht ok** |
| 59 | Status: Zoom Verkleinern (Symbol) | `#lw-status-zoom button[aria-label="Verkleinern"]` | #E6D3B5 | #5D3318 | 7.35 / 6.70 | 3 | ok |
| 60 | Befehlsfeld: Platzhalter (leer) | `.lw-befehlsfeld>input` | #D6C2A3 | #2E170D | 9.73 / 9.12 | 4.5 | ok |
| 61 | Befehlsfeld: Eingabefeld (leer, Rand=Feld) | `.lw-befehlsfeld>input` | #E6D3B5 | #2E170D | 11.53 / 10.82 | 4.5 | ok |
| 62 | Befehlsfeld: Eintrag normal | `.lw-bf-eintrag` | #E6D3B5 | #43281C | 9.20 / 9.20 | 4.5 | ok |
| 63 | Befehlsfeld: Eintrag gewählt/aktiv | `.lw-bf-eintrag[aria-selected="true"]` | #3D1F12 | #D9C5A9 | 8.92 / 8.92 | 4.5 | ok |
| 64 | Befehlsfeld: Eingabetext «zoom» | `.lw-befehlsfeld>input` | #E6D3B5 | #2E170D | 11.53 / 10.82 | 4.5 | ok |
| 65 | Toast ok: Text | `.lw-toast«Gespeichert»` | #3D1F12 | #E3D2B6 | 10.09 / 10.02 | 4.5 | ok |
| 66 | Toast Fehler: Text | `.lw-toast--fehler` | #F2E6D0 | #5D2128 | 9.92 / 9.59 | 4.5 | ok |
| 67 | Toast Fehler: Schliessen-Symbol | `.lw-toast--fehler .lw-toast-zu` | #F2E6D0 | #5E2229 | 9.79 / 9.16 | 3 | ok |
| 68 | Toast Hinweis: Text | `.lw-toast--hinweis, .lw-toast:not(.lw-toast--fehler):not(.lw` | #3D1F12 | #E2D1B5 | 9.99 / 9.92 | 4.5 | ok |
| 69 | Dialog: Titel (h2, 18 px/700) | `.lw-dialog-kopf h2` | #E6D3B5 | #43281C | 9.20 / 9.20 | 4.5 | ok |
| 70 | Dialog: Text | `.lw-dialog-inhalt p` | #E6D3B5 | #43281C | 9.20 / 9.20 | 4.5 | ok |
| 71 | Dialog: Knopf haupt «Behalten» | `.lw-dialog-fuss button«Behalten»` | #3D1F12 | #CEBA9E | 7.94 / 7.25 | 4.5 | ok |
| 72 | Dialog: Knopf ghost «Abbrechen» | `.lw-dialog-fuss button«Abbrechen»` | #E6D3B5 | #43281C | 9.20 / 9.20 | 4.5 | ok |
| 73 | Dialog: Knopf ghost hover | `.lw-dialog-fuss button«Abbrechen»` | #E6D3B5 | #563E33 | 6.73 / 6.73 | 4.5 | ok |
| 74 | Dialog: Knopf sperre «Löschen» | `.lw-dialog-fuss button«Löschen»` | #FFD9CF | #522223 | 9.97 / 9.97 | 4.5 | ok |
| 75 | Dialog: Schliessen (Symbol) | `.lw-dialog-kopf .lw-symbolknopf` | #E6D3B5 | #43281C | 9.20 / 9.20 | 3 | ok |
| 76 | Menü (über Papier): Eintrag normal «Ausschneiden» | `.lw-menu .lw-menu-eintrag` | #E6D3B5 | #5E473E | 5.86 / 5.86 | 4.5 | ok |
| 77 | Menü (über Papier): Kürzel «Strg+X» | `.lw-menu .lw-menu-eintrag kbd` | #D6C2A3 | #5E473E | 4.95 / 4.95 | 4.5 | ok |
| 78 | Menü (über Papier): hover «Kopieren» | `.lw-menu .lw-menu-eintrag` | #E6D3B5 | #6E5A51 | 4.42 / 4.42 | 4.5 | **nicht ok** |
| 79 | Menü (über Papier): gesperrt «Einfügen» | `.lw-menu .lw-menu-eintrag` | #BDA991 (α0.70) | #5E473E | 3.78 / 3.78 | 4.5 | gesperrt, ausgenommen (aber < Soll) |
| 80 | Menü (über Papier): Fokus «Absatz…» | `.lw-menu .lw-menu-eintrag` | #E6D3B5 | #6F5A51 | 4.41 / 4.27 | 4.5 | **nicht ok** |
| 81 | Menü (über Seitenleiste): Eintrag normal | `.lw-menu .lw-menu-eintrag` | #E6D3B5 | #5B4032 | 6.45 / 6.28 | 4.5 | ok |
| 82 | Menü (über Seitenleiste): gesperrt | `.lw-menu .lw-menu-eintrag` | #B8A188 (α0.70) | #4C2D1F | 4.99 / 4.87 | 4.5 | gesperrt, ausgenommen |
| 83 | Dialogfeld Beschriftung (Tabelle) | `.lw-dialog label, .lw-dialog .lw-feld` | #E6D3B5 | #43281C | 9.20 / 9.20 | 4.5 | ok |
| 84 | Dialogfeld Eingabe (Tabelle) | `.lw-dialog input` | #E6D3B5 | #331D14 | 10.82 / 10.82 | 4.5 | ok |
| 85 | Kontextreiter «Tabellenentwurf» (inaktiv) | `#lw-band-o-reiter>.lw-bo-tab--kontext` | #E6D3B5 | #482A1D | 8.83 / 7.12 | 4.5 | ok |
| 86 | Kontextreiter «Tabellenlayout» (inaktiv) | `#lw-band-o-reiter>.lw-bo-tab--kontext` | #E6D3B5 | #5D3722 | 7.05 / 6.98 | 4.5 | ok |
| 87 | Kontextreiter aktiv | `#lw-band-o-reiter>.lw-bo-tab--kontext[aria-selected="true"]` | #3D1F12 | #D4C0A4 | 8.46 / 8.01 | 4.5 | ok |
| 88 | Hinweise-Panel: erster Text | `#lw-panel-inhalt p, #lw-panel-inhalt li, #lw-panel-inhalt sp` | #E6D3B5 | #4D3429 | 7.80 / 7.65 | 4.5 | ok |
| 89 | Hinweise-Panel: Leise-Text (.lw-text-leise) | `#lw-panel-inhalt .lw-text-leise` | #D6C2A3 | #482F25 | 7.08 / 7.06 | 4.5 | ok |
| 90 | Band: «Fett» gedrückt (aria-pressed=true) Symbol | `button[aria-label="Fett"]` | #3D1F12 | #DCC6A9 | 9.05 / 9.05 | 3 | ok |
| 91 | Übersatz-Plus «+» (synthetisch eingesetzt) | `#t-plus` | #F2E6D0 | #5C2028 | 10.05 / 10.05 | 4.5 | ok |
| 92 | Übersatz-Leiste (Papier-Tokens, synthetisch) | `#t-ueb` | #431816 | #E4CFB4 | 10.05 / 9.83 | 4.5 | ok |

Zusätzlich (gemessen, `getComputedStyle(el,'::after')`): Namensschild/Tooltip `[data-tipp]::after`: Schrift `#3D1F12` auf `#E6D3B5` = **10,2:1** (ok). Menü-Hover/Fokus siehe Zeilen «Menü (über Papier)»: **die einzigen Text-Verstösse im Alltag**.

### 2b. Ränder von Bedienelementen (1.4.11, Soll 3:1)

Randpixel gegen das Aussenpixel (stärkster Randpixel der oberen/unteren/linken Kante).

| Rand | Selektor | Border | Randpixel / Aussen / Innen | Rand gegen Aussen | Fläche innen gegen Aussen |
|---|---|---|---|---|---|
| Rand: Panel-Eingabefeld #lw-panel-titel | `#lw-panel-titel` | 1px solid rgba(230, 211, 181, 0.6) | #A68E76 / #5F3A25 / #432818 | 3.19 | 1.36 |
| Rand: Panel-Auswahlfeld #lw-panel-vorlage | `#lw-panel-vorlage` | 1px solid rgba(230, 211, 181, 0.6) | #9F8A76 / #472D24 / #331F17 | 3.82 | 1.24 |
| Rand: Schriftart-Auswahl im Band | `.lw-bo-select--schrift` | 1px solid rgba(230, 211, 181, 0.6) | #A88F77 / #653B24 / #4C2B1A | 3.11 | 1.32 |
| Rand: Kopf «Befehle suchen» | `#lw-kopf-suche` | 0px none rgb(214, 194, 163) | #9E8973 / #4E3121 / #3B2417 | 3.52 | 1.23 |
| Rand: «Neue Seite» (ghost) | `#lw-seitenleiste button` | 1px solid rgba(230, 211, 181, 0.46) | #927E69 / #4C352B / #4C352A | 2.92 | 1.00 |
| Rand: «Exportieren» (primär) | `#lw-kopf-export` | 1px solid rgb(92, 32, 40) | #E8DDCD / #6D5545 / #D2BEA1 | 5.16 | 3.83 |
| Rand: Band-Knopf Fett (ohne Rand) | `button[aria-label="Fett"]` | 1px solid rgba(0, 0, 0, 0) | #6A3F27 / #73472D / #683D25 | 1.13 | 1.17 |
| Rand: Segment «Keine/Punkte/Nummern» (Gruppe) | `#lw-panel-inhalt .lw-segment` | 1px solid rgba(255, 255, 255, 0.07) | #2C1A13 / #472D24 / #331F17 | 1.32 | 1.24 |
| Rand: Statuszeile Zoom-Regler | `#lw-status-zoom input[type=range]` | 0px none rgb(230, 211, 181) | #D6C6AD / #5E3416 / #E6D3B5 | 6.34 | 7.25 |
| Rand: Seitenkarte (aktiv) | `#lw-seitenliste .lw-sl-eintrag` | 0px none rgb(61, 31, 18) | #ECE1D1 / #5D3722 / #DBC6A9 | 7.99 | 6.22 |
| Rand: Band-Katalogkachel «Titel» | `.lw-katalog-kachel` | 1px solid rgba(0, 0, 0, 0) | #FFFFFF / #4E3122 / #FFFFFF | 11.76 | 11.76 |
| Rand: Dialog-Eingabefeld | `.lw-dialog input` | 1px solid rgba(230, 211, 181, 0.6) | #9E8974 / #42271B / #331D14 | 4.09 | 1.16 |
| Kontextreiter inaktiv: Rand 1px (Fokusrahmen)  | `#lw-band-o-reiter>.lw-bo-tab--kontext[aria-selec` | 0px none rgb(230, 211, 181) | #5C3622 / #D1BCA1 / #5C3622 | 5.69 | 5.69 |

Gelesen: `--linie` = Sand .46 (`00-werte.css:49`) ergibt rechnerisch 3,03:1 über `--innen`, 2,93:1 über dem Ghost-Knopf, **2,65:1 über der hellsten Bandstelle `#653B24`**. `--feld-linie` (Sand .60, Eingabefelder) 4,07:1 ok. Die Segment-Spur («Keine | Punkte | Nummern») hat nur `--linie-leise`/Tief-Füllung: Rand 1,3:1, die Spur ist nur an der dunkleren Füllung erkennbar (die Segmente tragen aber Text, daher Randfall).

### 2c. Fokusring (2.4.7 / 2.4.13)

Alle Ringe sind `outline: 2px solid #E6D3B5` (`--fokus`), Versatz 2 px. Der Ring selbst hat 4,3 bis 8,2:1 gegen das Bild ohne Fokus (Median).

| Fokusring | :focus-visible | Outline | geänderte Pixel / erwartete Ringpixel | Median-Kontrast Ring gegen vorher | max |
|---|---|---|---|---|---|
| Fokus: Band-Knopf Fett | True | 2px solid off 1px rgb(230, 211, 181) | 483/224 | 4.59 | 6.57 |
| Fokus: Band-Reiter «Einfügen» | True | 2px solid off 2px rgb(230, 211, 181) | 191/432 | 4.26 | 6.54 |
| Fokus: Band-Reiter aktiv «Start» | True | 2px solid off 2px rgb(230, 211, 181) | 136/333 | 4.33 | 6.57 |
| Fokus: Kopf «Exportieren» | True | 2px solid off 3px rgb(230, 211, 181) | 628/542 | 4.7 | 6.64 |
| Fokus: Kopf «Befehle suchen» | True | 2px solid off 2px rgb(230, 211, 181) | 1477/929 | 4.93 | 8.04 |
| Fokus: Modus «Vorschau Lernende» | True | 2px solid off 2px rgb(230, 211, 181) | 818/734 | 6.13 | 9.99 |
| Fokus: Seitenkarte | True | 2px solid off 2px rgb(230, 211, 181) | 1114/1036 | 7.3 | 8.04 |
| Fokus: «Neue Seite» (ghost) | True | 2px solid off 2px rgb(230, 211, 181) | 975/896 | 7.67 | 8.2 |
| Fokus: SL-Reiter «Gliederung» | True | 2px solid off 2px rgb(230, 211, 181) | 576/294 | 6.91 | 10.2 |
| Fokus: Panel-Eingabefeld | True | 2px solid off 2px rgb(230, 211, 181) | 815/736 | 6.64 | 7.01 |
| Fokus: Panel-Auswahlfeld | True | 2px solid off 2px rgb(230, 211, 181) | 815/736 | 8.6 | 8.6 |
| Fokus: Panel-Segment «Mitte» | True | 2px solid off 2px rgb(230, 211, 181) | 380/296 | 7.72 | 11.07 |
| Fokus: Panel-Reiter «Hinweise» | False | 3px none off 0px rgb(230, 211, 181) | 120/None | 7.04 | 10.59 |
| Fokus: Werkzeug «Text» | True | 2px solid off 2px rgb(230, 211, 181) | 285/208 | 5.05 | 9.4 |
| Fokus: Statuszeile «0 Wörter» | True | 2px solid off 0px rgb(230, 211, 181) | 152/361 | 5.54 | 9.35 |
| Fokus: Statuszeile Zoom-Regler | True | 2px solid off 2px rgb(230, 211, 181) | 456/408 | 4.61 | 7.32 |
| Fokus: Statuszeile Ansicht (aktiv) | True | 2px solid off 0px rgb(230, 211, 181) | 202/192 | 4.4 | 9.44 |

**Aber:** bei den Zeilen mit «geänderte Pixel / erwartete Ringpixel» deutlich unter 1 ist der Ring **abgeschnitten**: Band-Reiter (191/432, 136/333) und Statuszeile «0 Wörter» (152/361). Ursache gelesen und gemessen: `#lw-band-o-reiter{overflow:hidden}` (`31b-band-office.css:12`) und `body.lw-status-neu .lw-status-mitte{overflow:hidden}` (`11c-statusleiste.css:8`) schneiden den Ring oben und unten ab. Foto f50 und f51 (vergrössert): man sieht nur noch zwei Klammern links und rechts.

## 3. Markenfarben und Sperren

Kontraste (gerechnet, Quelle `paare.js`): 

| Farbe | auf weiss | auf hell #F4EEE7 | auf sand #DCD0C2 | auf dunkelbraun #241812 |
|---|---|---|---|---|
| mittelbraun #976B3F | 4,68 | **4,06** | **3,08** | 3,70 |
| gold #C49A6C | **2,57** | **2,23** | **1,69** | 6,74 |
| graubraun #8C7B6B | **4,07** | **3,53** | **2,68** | 4,25 |
| braun #5B3A29 | 10,09 | 8,76 | 6,65 | |
| weiss auf gold | **2,57** | | | |
| dunkelbraun auf gold | 6,74 | | | |

**Oberfläche (00-werte.css, 05-glas.css usw.):** Keine Verstösse gelesen. Die Raum-Lichtscheiben `--m1..--m4` (`#9a6c4e`, `#857363`, `#996840`, `#645a52`, `00-werte.css:116`) sind nur Hintergrund und liegen praktisch auf mittelbraun/graubraun, aber nie als Schrift. Weisse Schrift auf Gold: keine Fundstelle. `--auf-akzent:#FFFFFF` steht nur auf `#8F3E2E` (7,25:1).

**Verstösse in den Vorlagen (Papier-Welt, Davids Designsystem):**

| Fundstelle | Was | Messung | sichtbar? |
|---|---|---|---|
| `src/css/59-lp-zeichner.css:35` | Lernpfad-Titel `#C49A6C`, 45 pt fett | 2,57:1 auf Weiss (grosse Schrift braucht 3:1) | **ja** für Pakete mit Gold-Titel: im Band-Katalog die Kachel «Titel» (gemessen: `color: rgb(196,154,108)` auf `#FFFFFF`, 20 px fett), Foto f32-marke-fabe-arbeitsdossier. Im Lernpfad-Dossier selbst: nicht gemessen (Design-CSS fehlt im Repo) |
| `59-lp-zeichner.css:44` und `:53` | Praxissituation/Titelhilfe `#976B3F`, 12 pt fett | 4,68 auf Weiss, 4,06 auf hell | vermutet (Dossier-CSS fehlt) |
| `src/js/68c-vorlagenpakete-daten.js` (26 Treffer, per Skript `pk.js` gezählt) | `farbe:#976B3F` bzw. `#C49A6C` als Textfarbe: `kicker` 11 pt mittelbraun; `praxissituation`/`hilfe-titel` 12 pt fett; `kw-lerncheck` 20 pt fett; FaBe-Titel 45 pt gold; `ls101-praesentation` `abschnitt-kicker` 25 pt gold, `ablauf-zeit` 15 pt fett mittelbraun | je nach Untergrund 1,7 bis 4,7:1 | Katalog-Kachel gemessen; Folien-Kicker auf Sandgrund **vermutet** (Untergrundfarbe nicht ausgelesen) |
| `src/js/12-text.js:423` | Vorgabewert `#C49A6C` im Farbwähler | nur Vorgabe, keine Schrift | nein |

Das ist ein **Widerspruch zwischen den Sperren** («mittelbraun nie als Schrift auf hell, keine weisse Schrift auf gold») **und den Originalvorlagen**. Das sind Davids Originalwerte; ich schlage nichts vor, was sie still ändert (Regel 2).

## 4. Befunde

Reihenfolge: nach Schwere für müde Lehrperson, Tastatur, Sehschwäche, 200 %.

### B1 [WIDERSPRUCH] Aktiver Ansicht-Knopf in der Statuszeile: Sand auf Sand, 1,15:1 (gemessen)
- **Wo:** `button.lw-st-btn.lw-st-ansicht-btn[aria-pressed="true"]` (Seitenansicht/Ansicht, `#lw-status-ansicht`). Messung 1,15:1 (Median), Foto f40 (vergrössert): das Seitensymbol ist fast unsichtbar auf der Sandscheibe. `getComputedStyle`: color `rgb(230,211,181)`, bg `rgba(230,211,181,.92)`.
- **Ursache (gelesen+gemessen):** `11-kopf.css:97` `#lw-status button{…color:var(--text)}` hat ID-Spezifität und schlägt `11c-statusleiste.css:23` `.lw-st-btn[aria-pressed="true"]{…color:var(--auf-sand)}`. In der Regelliste des Knopfs (CSS-API ausgelesen) stehen beide; die ID-Regel gewinnt.
- **Trifft:** alle; Sehschwäche und müde Lehrperson am stärksten (aktiver Zustand ist das einzige Zeichen, welche Ansicht gilt). 1.4.11 (Nicht-Text) und 1.4.3 verletzt.
- **Dasselbe Muster sonst:** ein systematischer Scan aller Zustandsknöpfe (`aria-pressed/selected/current`) über alle 7 Band-Reiter, 7 Panel-Reiter und 4 Seitenleisten-Reiter fand nur diesen Fall; zusätzlich «Textfluss ein…» im Reiter Layout (aktiv UND gesperrt: 2,69:1, gemessen).
- **Lösung:** in `11c-statusleiste.css` nach Zeile 23 einfügen: `#lw-status .lw-st-btn[aria-pressed="true"]{color:var(--auf-sand)}` (Variable `--auf-sand` = `#3D1F12`, ergibt 8,99:1). Alternativ in `11-kopf.css:97` das `color:var(--text)` streichen (Knopf erbt dann).
- **Aufwand:** 5 Min. **Risiko:** gering (ein Selektor, betrifft nur diesen Knopf).

### B2 [LÜCKE] Rechtsklick-/Dropdown-Menü über weissem Papier: Hover, Fokus, gesperrte Einträge unter 4,5:1 (gemessen)
- **Wo:** `.lw-menu.lw-glas--vorn` / `.lw-menu-eintrag`. Über dem Papier: Eintrag normal 5,86, Kürzel 4,95, **Hover 4,42, Fokus (Tastatur) 4,41, gesperrt 3,78**. Über der Seitenleiste dagegen 6,45 und 4,99. Fotos f07 (Menü über Papier) und f08.
- **Ursache:** `--deck-vorn-innen:.84` (`00-werte.css:32`); das weisse Blatt hellt den Hintergrund auf (zurückgerechnet `#C7C5C6`), und der Hover legt `--linie-leise` (weiss .10) drauf (`20-teile.css:152`). Ausgerechnet das Rechtsklick-Menü im Text liegt fast immer über dem Papier.
- **Trifft:** Tastatur (Fokuszeile ist die niedrigste), Sehschwäche, müde Lehrperson im Hellen.
- **Dasselbe Muster:** alle `.lw-glas--vorn` (Schwebeleiste `.lw-schwebe` mit `--deck-vorn-innen`, Kommentare) und `.lw-glas--fenster` (.90) über Papier; Schwebeleiste nicht einzeln gemessen (**vermutet** gleich).
- **Lösung (gerechnet in `rechne.js`):** `--deck-vorn-innen:.94` in `00-werte.css:32` ergibt auf Papier Text 7,32 / Hover 5,44 / gesperrt 4,49 / Kürzel 6,18; mit .96: gesperrt 4,64. Menüs und Schwebeleiste sind klein, der Verlust an Glas-Anmutung ist gering. Zusätzlich `--t-aus` von 70 % auf 75 %.
- **Aufwand:** 10 Min. **Risiko:** gering bis mittel (Optik; Wirkung auf alle `--vorn`-Flächen, auch Kommentare; nach Änderung Foto der Menüs prüfen).

### B3 [LÜCKE] Fokusring im Band-Reiter und in der Statuszeile oben/unten abgeschnitten (gemessen, Foto f50/f51)
- **Wo:** `#lw-band-o-reiter>.lw-bo-tab` (Ring 2 px, Versatz 2 px) im Container `#lw-band-o-reiter{overflow:hidden}` (`31b-band-office.css:12`), und `.lw-status-mitte .lw-status-knopf` (`11-kopf.css:101` Versatz 0) im Container `overflow:hidden` (`11c-statusleiste.css:8`). Sichtbar bleiben zwei Klammern links/rechts (41–44 % der Ringpixel).
- **Trifft:** Tastaturbenutzer (2.4.7/2.4.13: Ring nicht erkennbar vollständig). Genau die Reiter sind der Einstieg ins Band.
- **Dasselbe Muster:** jeder Container mit `overflow:hidden` um fokussierbare Elemente mit Aussenring; gelesen auch `#lw-pfad .lw-pfad-titel` (überlaufbegrenzt, Ring `-2px` dort richtig gelöst, `11-kopf.css:17`).
- **Lösung:** für beide Fälle den Ring nach innen: `#lw-band-o-reiter>.lw-bo-tab:focus-visible{outline-offset:-2px}` (`31b-band-office.css:17`) und `#lw-status button:focus-visible{outline-offset:-2px}` (`11-kopf.css:101`). Alternativ dem Container `padding-block:4px` geben.
- **Aufwand:** 10 Min. **Risiko:** gering.

### B4 [LÜCKE] Gesperrte Band-Knöpfe: Symbol 2,86:1, Beschriftung «Zeichen▾» 2,92:1 (gemessen)
- **Wo:** `.lw-bo-knopf[aria-disabled="true"]{opacity:var(--aus)}` (`31b-band-office.css:46`, `:101`, `:110`, `:129`; ebenso `31-band.css:21,42`, `31c-katalog.css:6`). `--aus:.5` (`00-werte.css:110`). Menüeinträge, Knöpfe, Tabs nutzen dagegen `--t-aus` (70 % Textfarbe = 4,95:1 auf `--innen`, `20-teile.css:17`).
- **Systembruch:** zwei Muster für «gesperrt» im selben Fenster (Opacity im Band, Farbmischung sonst). Gesperrt wird nur durch Blässe gezeigt (kein Symbol, kein Strich); 1.4.1 trägt wegen der Luminanzabnahme knapp, ist aber für müde Lehrpersonen schwer zu unterscheiden vom normalen Knopf bei Sandsymbolen.
- **Trifft:** Sehschwäche, müde Lehrperson. WCAG nimmt deaktivierte Elemente aus; die Lesbarkeit der Beschriftung (was würde hier stehen?) ist trotzdem Qualitätsfrage.
- **Lösung:** `--aus:.62` (`00-werte.css:110`): 3,43:1 (Symbol auf Band), 4,07 auf `--innen`. Alternativ die Band-Regeln auf `color:var(--t-aus)` angleichen (Eine Regel statt zwei Muster).
- **Aufwand:** 5 Min. **Risiko:** gering bis mittel (`--aus` wirkt auch bei Schwebeleiste `.lw-schwebe button[aria-disabled]`, Katalog; Foto der Bänder prüfen).

### B5 [LÜCKE] Ränder der Bedienelemente knapp unter oder an 3:1 (gemessen/gerechnet)
- **Wo:** `--linie:rgba(var(--sand),.46)` (`00-werte.css:49`): Ghost-Knopf «Neue Seite», «Sortieren», «Aus Vorlage» gemessen 2,92:1; über der hellsten Bandstelle 2,65. Panel-Eingabefeld 3,19, Schriftart-Auswahl im Band 3,11 (Feldrand `--feld-linie` .60 ok, aber nur knapp wegen helleren Raumflecken). Segment-Spur 1,3:1.
- **Trifft:** Sehschwäche (Knopf als Knopf erkennen), 1.4.11.
- **Lösung:** `--linie:rgba(var(--sand),.60)` (3,89:1 über Ghost, 3,43 über hellster Bandstelle); `--feld-linie` auf .66. Segment-Spur: `box-shadow:inset 0 0 0 1px var(--linie)` an `.lw-segment` (20-teile.css, Segmentregel).
- **Aufwand:** 10 Min. **Risiko:** mittel (Optik «leise» wird gröber; `--linie` steht in vielen Dateien: Foto prüfen).

### B6 [WIDERSPRUCH] Markenfarben-Sperren gegen Vorlagendaten (gelesen, im Katalog gemessen)
- Siehe Tabelle in 3. Gold-Titel `#C49A6C` 45 pt: 2,57:1 auf Weiss, grosse Schrift braucht 3:1. Mittelbraun-Text 12 pt: 4,06:1 auf hell. Graubraun als Text kommt in den Paketdaten **nicht** als Textfarbe vor (nur als Farbton `graubraun`), Verstoss dort: keiner gefunden.
- **Trifft:** Lernende, Sehschwäche (Drucksachen).
- **Lösung:** Rückfrage an David (Regel 2): Gold nur als Linie/Fläche, Titel in `#5B3A29` (braun, 10,09:1); mittelbraun als Text nur auf Weiss ≥ 14 pt fett (4,68:1) oder durch `#5B3A29` ersetzen. Variante ohne Änderung der Vorlagen: Prüfregel im Prüfer «Farbkontrast» (80-pruefregeln) mit Hinweis statt stiller Änderung.
- **Aufwand:** 1 Std. (Rückfrage + Daten); **Risiko:** hoch für die Marke, daher nur nach Davids Ja.

### B7 [LÜCKE] 200 % / schmale Fenster: Pfad abgeschnitten, Lasche überdeckt Werkzeug, Ziele < 24 px (gemessen, Fotos f30)
- **760 x 900 (Foto f30-760):** Pfad «Bibliothek › Titel › Seite 1» wird auf «Bi» abgeschnitten (`.lw-kopf-links` 366 > 209 px, `overflow:hidden`), der Dokumenttitel ist nicht mehr lesbar; Seitenleiste ist nach links ausgeblendet (`x=-224`, `visibility:hidden`), Panel rechts ebenso.
- **720 x 450 (= 200 %, Foto f30-720):** Pfad ganz weg; Kopf + Band belegen 186 von 450 px = **41 %** der Fensterhöhe, der Papierausschnitt bleibt 380 px; die senkrechte Lasche «Seiten» (**vermutet** `.lw-lasche`/Zonenlasche; Klassenname nicht ausgelesen) liegt **über dem ersten Werkzeug** der Werkzeugleiste (Pfeil-Werkzeug halb verdeckt, Foto). 21 Knöpfe in der Werkzeugleiste messen **22 x 22 px** (WCAG 2.5.8 AA: 24 px); bei 1440 nur 4 (16x24 Rückgängig-Verlauf, 18x68/18x28 Klappenpfeile, 22x26 Grösse).
- Kein horizontales Scrollen, keine Überlappung der sechs Platten (gemessen), kein Text < 12 px ausser den 6 Segmentbeschriftungen im Panel mit 11,5 px bei 1440 (`.lw-segment button` «Keine/Punkte/Nummern/Links/Mitte/Rechts»: gemessen 11,5 px; Regel C11 sagt mind. 12 px).
- **Trifft:** 200 %-Nutzende, Sehschwäche, Lehrperson am Beamer-Laptop.
- **Lösung:** `#lw-pfad .lw-pfad-titel{min-width:8ch}` plus Titel im Browser-`title`; Lasche «Seiten» (Klassenname nicht ausgelesen, vermutet `.lw-lasche`, `05-glas.css:181`) im schmalen Fall nach unten versetzen oder Werkzeugleiste mit `margin-top:var(--a12)`; Werkzeugknöpfe `min-width/min-height:24px` (`58-werkzeugleiste.css`); Segment `font-size:var(--fs-mini)` (12 px).
- **Aufwand:** 1–2 Std. **Risiko:** mittel (Layout schmal).

### B8 [GIBT ES NICHT] Gruppennamen im Band sichtbar (gelesen+gemessen, Foto f01)
- `.lw-bo-gruppe[data-name]` / `aria-label` vorhanden, aber **kein sichtbarer Gruppenname** (Word zeigt «Zwischenablage», «Schriftart», … unter den Gruppen). Messwert nicht möglich, weil nichts da ist. Folge für Kontrast: keine; für Orientierung: kleine Symbolknöpfe (28 px) erklären sich erst per Namensschild (`data-tipp`, bei Hover/Fokus, 10,2:1 ok).
- **Trifft:** müde Lehrperson, Tastatur. **Lösung:** nur bei Bedarf; Auftraggeber fragen (Regel 2). Aufwand mittel, Risiko Layout.

### B9 [SYSTEMBRUCH] Glasebenen (siehe 1): 6 Dauer-Blur + Overlays stapeln auf 2
- **Lösung:** (a) Overlays deckend statt Blur: `.lw-menu,.lw-befehlsfeld{background-color:rgb(var(--innen))}` mit `backdrop-filter:none` (dann nie mehr als 1 Ebene am Punkt); (b) die 6 Dockplatten optional ohne Blur (`backdrop-filter:none` plus `--deck-innen:.92`), da der Raum ohnehin dunkelbraun ist; oder nur `#lw-band` und `#lw-panel` behalten.
- **Aufwand:** 20 Min. (a), 30 Min. (b). **Risiko:** hoch für die Anmutung (Glas ist das Gestaltungsversprechen): Auftraggeber entscheidet. Messen, ob die Bilderzeugung (fps) gewinnt: nicht gemessen.

### B10 [LÜCKE] Lineal ohne Transparenz-Rückfall und mit 11 px
- `#lw-lineal` (`74-schreibhilfen.css:17`): `backdrop-filter:blur(14px)` ohne Regel in `@media (prefers-reduced-transparency)` und ohne `html.lw-deckend` (gelesen), Schrift 11 px (< Mindestgrösse `--fs-mini` 12 px, C11). **Lösung:** `html.lw-deckend #lw-lineal,@media(prefers-reduced-transparency:reduce){#lw-lineal{background-color:rgb(var(--aussen));backdrop-filter:none}}` und `font-size:var(--fs-mini)`. Aufwand 5 Min., Risiko gering (nur sichtbar, wenn Lineal an).

### B11 [TRÄGT] Erzwungene Farben (gemessen, Fotos f20–f23)
Mit `forcedColors:'active'`: alles bleibt bedienbar. Aktive Zustände (`aria-pressed/selected/current`) nehmen `Highlight/HighlightText` (`99b-kontrast.css:7-14`); gemessen: Band-Reiter, Modus-Segment, Seitenkarte, Segment, Statuszeile-Ansicht alle `rgb(255,255,255)` auf dunklem Highlight (der Status-Ansichtsknopf aus B1 ist dort **lesbar**: weisse Schrift). Fokus: 14 Tab-Stopps alle `outline: 2px solid rgb(0,0,0)`, Versatz 2 px (bzw. -2 px bei Segmenten). Menü hat 1px-Rahmen, gesperrte Einträge dunkelrot `rgb(96,0,0)`. Die Platten behalten `backdrop-filter` (6 Ebenen, gemessen) und halbtransparentes Weiss, bleiben aber lesbar (schwarze Schrift auf Weiss, Foto f20). Randnotiz: einzelne Textblöcke im Panel («Dokument A4…») liegen auf weissen Kästchen (Optik).

### B12 [TRÄGT] Bewegung reduzieren, deckende Flächen
- `prefers-reduced-motion: reduce` (mit `?glas=voll`, gemessen): `html`-Klasse leer, aber `LW.glas.ruhig()` = true; `#lw-raum i` `animation: none`, Reiter-/Knopf-/Body-Übergang `0s`. Ohne Emulation (`?glas=voll`): `lw-wandern 70s`, Knopf 0,18 s, Body 2,4 s: Bewegung wirkt, nur Raum und Übergänge, keine Blinkeffekte.
- Schalter im «?»-Menü (`16-rahmen.js:591-592`): **«Ruhiger Modus»** und **«Deckende Flächen»**, mit sichtbarem «An»/«Aus» (nicht nur Farbe, 1.4.1 ok). Gemessen: `LW.glas.setzeDeckend(true)` → `bfAnzahl` 6 → **0**, Band `rgb(74,47,36)` opak, Kopf/Status `rgb(61,31,18)` (Foto f24). Der Schalter heisst nicht «Glas reduzieren», sondern «Deckende Flächen».
- `@media (prefers-reduced-transparency:reduce)` gelesen: `05-glas.css:216` und `33-flaeche.css:47` vorhanden; im Test nicht auslösbar (siehe 0). Lücke: Lineal (B10).
- `prefers-contrast: more` (gemessen): Platten .92 Deckkraft, Ränder `rgba(230,211,181,.85)`, aktive Zustände mit Bordeaux-Innenrahmen, Fokus 3 px.

### B13 [TRÄGT] für `--text`, [LÜCKE] für den leisen Nebentext `--text-3` (gemessen)
Sand `#E6D3B5` (`--text`) auf der hellsten 1 % der Braun-Glasflächen (alle 6 Platten, Pixel mit Text unsichtbar, Pixel mit Sandfüllung ausgeschlossen):

| Stimmung | Kopf | Band | Seitenleiste | Werkzeugl. | Panel | Status |
|---|---|---|---|---|---|---|
| Abend | 4,90 | 5,39 | 4,65 | 6,00 | 5,15 | 5,19 |
| Kamin | 5,21 | 5,72 | 6,51 | 6,76 | 5,23 | 4,96 |
| Nebel | 4,69 | 5,46 | 4,63 | 6,08 | 5,15 | 4,92 |

`--text` bleibt überall ≥ 4,5, die Reserve auf der Seitenleiste ist aber nur 0,13 (Abend 4,65, Nebel 4,63).
Dieselbe Rechnung für `--text-3` (`#D6C2A3`, leiser Nebentext, z. B. «Befehle suchen», Hilfetexte): auf der hellsten 1 % **unter 4,5**: Seitenleiste 3,92 (Abend) / 3,91 (Nebel), Kopf 4,14 (Abend) / 3,96 (Nebel), Status 4,15–4,38, Panel 4,34, Band Abend 4,54. Im Median überall 7,0 und mehr: es sind die hellen Raumflecken hinter dem Glas. **Lösung:** `--text-3:#E6D3B5` (= `--text`, `00-werte.css:50`, dann 4,6 bis 6,5; nur noch ein Sandton) oder `--deck-innen/--deck-aussen` um .08 höher (`00-werte.css:32`). **Aufwand:** 5 Min. **Risiko:** gering (Hierarchie Nebentext/Haupttext geht optisch verloren; über Schriftschnitt lösen).
Die absoluten Minima (2,2 bis 2,9) kommen von Glaskanten und Lichtlauf (`.lw-glas::after`), nicht von Text.

### B14 [TRÄGT] 1.4.1 (Bedeutung nur über Farbe)
- Aktiver Zustand (Band-Reiter, Modus, Seitenkarte, Knöpfe «pressed»): helle Sandfläche + dunkle Schrift (7,3:1 zur Umgebung, gemessen) statt nur Tönung; unter `prefers-contrast` zusätzlich Bordeaux-Innenrand. Trägt. Ausnahme: B1.
- Fehler-Toast: Bordeaux-Fläche + Warndreieck + Text (Foto f07); Hinweis-Toast: Sand + «?»-Symbol. Trägt.
- Übersatz: «+»-Zeichen auf Bordeaux `#5C2028` (10,05:1, synthetisch eingesetzt gemessen, Foto f44) und Leiste mit Text «… Übersatz». Trägt.
- Kontext-Reiter: 1-px-Sandrand + Punkt (`31b-band-office.css:23-24`), nicht nur Farbe. Trägt.
- Gesperrte Befehle: **nur** Blässe (B4). Leichte Lücke.
- Rechtschreib-/Prüfwellen (`79-wellen.css`): nicht geprüft.

### B15 [GIBT ES NICHT] Hell-Modus / Hintergrundstimmung hell
`:root{color-scheme:dark}` (`00-werte.css:22`), kein `@media (prefers-color-scheme)` im CSS (gelesen). Die Stimmungen «Abend», «Kamin», «Nebel» (`body[data-stimmung]`, 00-werte.css:120-121 und 05-glas.css) ändern nur die Raum-Lichtscheiben, alle dunkel. Das Papier (`.lw-seite`, `.lw-hell`) ist eine feste helle Insel. Stichproben in «Nebel» und «Kamin»: siehe B13, Foto f16-stimmung-Nebel (angesehen). Es gibt keinen hellen Modus für die Oberfläche; für Lehrpersonen mit Blendempfindlichkeit/Sehschwäche, die hell bevorzugen, fehlt diese Wahl (eine Hell-Option wäre eine eigene Aufgabe).

### B16 [TRÄGT] Papier-Tokens (`.lw-seite`, `.lw-hell`) (gerechnet aus 00-werte.css)
`--text` 16,3:1, `--text-2` 8,7, `--text-3` 8,2, `--akzent` 6,7, `--sperre/--sperre-f` 12,6, `--hinweis` 6,2, `--ok` 8,9, `--fokus` `#8B5727` 6,02:1 auf Weiss. Schwach: `--fokus-rahmen:#BD9C6F` (2,58 auf Weiss, nur für den Rand von `.lw-kasten[data-farbe="fokus"]`, `59-kasten.css:8`, keine Bedienelementgrenze) und `--linie-leise:#E1D2BE` (1,48, Trennlinien).

### B17 [LÜCKE] Tests laufen immer in Ruhe (gelesen/gemessen)
`03-glas.js:27` stellt bei jedem automatischen Browser `html.lw-ruhig` an; die Bewegung braucht `?glas=voll`. Dadurch sehen Prüfskripte (auch dieser Lauf) weder bewegten Raum noch Hover-Federn. **Lösung:** Messungen mit Bewegung zusätzlich mit `?glas=voll`; Aufwand 0, Risiko 0.

## 5. Fotos, die ich selbst angesehen habe (alle deviceScaleFactor 1, ausser vergrösserte Ausschnitte)
1. `f01-dokument-1440.png` (Ruhezustand, Abend)
2. `f07-menue-papier.png` (Menü über Papier, Toasts)
3. `f13-menue-ueber-band.png` (Menü über Band: 2 Ebenen)
4. `f16-stimmung-Nebel.png`
5. `f20-forced-colors.png` (erzwungene Farben)
6. `f30-breite-760x900.png` und 7. `f30-breite-720x450.png` (schmal, 200 %)
8. `f31-lernpfad.png` (selbst angelegtes Dossier, ohne Design-CSS)
9. `f32-marke-fabe-arbeitsdossier.png` (Gold-Titel-Kachel)
10. `f40-status-ansicht-zoom.png` (B1, vergrössert), 11. `f50-fokus-bandreiter.png`, 12. `f51-fokus-status-woerter.png` (B3, vergrössert)
Nicht angesehen, aber gespeichert: f02, f03–f06, f08–f12, f14–f15, f16 Abend/Kamin, f21–f25, f30 860/1440, f41–f44, f52–f53.

## 6. Nicht geprüft / Grenzen
- Hover/Fokus/aktiv auf Papier-Elementen (Tabellenzellen, Textrahmen) und in den Dialogen «Tastenkürzel», «Export»; Vorlesen/Beamer/Zeichnen-Paletten; Rechtschreibwellen.
- Bewegte Hintergründe über die Zeit (nur Momentaufnahme je Stimmung).
- Schwebeleiste `.lw-schwebe` nur Ebenenzahl gemessen, nicht der Kontrast (**vermutet** wie Menü, B2).
- Befehlsfeld-Kürzel (`.lw-bf-eintrag kbd`) nicht gefunden (kein Kürzel-Element).
- Seitenleisten-Suchfeld: Elementgrösse 0 im Zustand des Tests (Reiter «Suchen» ohne sichtbares Feld), Platzhalterkontrast dort nicht gemessen; Platzhalter im Befehlsfeld gemessen: `#D6C2A3` auf `#2E170D` = 9,73:1.
- Werte der Tabelle sind Momentaufnahmen mit Raum an einer Stelle seiner Bahn; der 5-%-Worst-Wert bildet die Spanne unter dem Element ab, nicht die Zeit.
