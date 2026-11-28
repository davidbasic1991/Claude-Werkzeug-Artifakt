# Ergänzung zu den Verträgen 1 bis 3 (Paket «editor», Runde 3)

Stand: 28.11.2026, erste Fassung. Die anderen Pakete lesen diese Datei vor dem Abschluss. Feldnamen aus VORLAGEN-REGELN.md bleiben unverändert; hier stehen nur Klärungen.

## 1. Ids der Standard-Formatvorlagen (`06-modell.js:104–119`)
| Id | Name | Grösse | weiteres |
|---|---|---|---|
| `titel` | Titel | 26 pt | fett, Zeile 1,15, danach 12 |
| `u1` | Überschrift 1 | 18 pt | fett, `ebene: 1` |
| `u2` | Überschrift 2 | 14 pt | fett, `ebene: 2` |
| `u3` | Überschrift 3 | 12 pt | fett, `ebene: 3` |
| `standard` | Standard | 11 pt | |
| `hinweis` | Hinweis | 10 pt | Farbe #764A21 |
| `zitat` | Zitat | 11 pt | kursiv |
| `folientitel` | Folientitel | 32 pt | fett, `ebene: 1` |
| `folientext` | Folientext | 20 pt | Zeile 1,3, danach 8 |

Also **nicht** `ueberschrift1`, sondern `u1`, `u2`, `u3`. Neue Ids (z. B. `untertitel`, `kicker`, `akzentstrich`, `beschriftung`, `kalenderwochen`, `lernziele`, `praxissituation`, `glossar`, `hilfe-titel`): nur Kleinbuchstaben, Ziffern und Bindestrich (`[a-z0-9-]`). Eine Vorlage braucht mindestens `name` und `groesse`; fehlende Felder füllt das Anwenden mit den Werten von `standard` auf. `ebene` 1 bis 3 macht eine Vorlage zur Überschrift (Verzeichnis, Navigation, Word-Gliederung).

## 2. Ids der Layouts (`06-modell.js:12–29`)
Dokument: `text`. Präsentation: `titel` (Titelfolie), `titel-inhalt`, `nur-titel`, `zwei-inhalte`, `abschnitt` (Abschnittstitel), `leer`.
Es kommen **keine neuen Layouts** dazu. Zuordnung D3 → Werkzeug (Vorschlag für «daten»): Titelfolie → `titel`; Titel und Inhalt, Arbeitsauftrag Einzel/Plenum, Inhalt mit Überschrift, Karten, Lernziele, Ablauf → `titel-inhalt`; Abschnittsüberschrift → `abschnitt`; Vergleich → `zwei-inhalte`; Nur Titel → `nur-titel`; Leer → `leer`.
`doc.stil.folie.layouts['<layoutId>']` gilt für alle Folien mit diesem Layout: `hintergrund` ersetzt den Master-Hintergrund, `elemente` werden **zusätzlich** zu den Master-Elementen gezeichnet (hinter dem Inhalt, über den Master-Elementen). `seite.ohneMaster` blendet beides aus (der Hintergrund bleibt).

## 3. Ids der Kastenarten (`59-kasten-daten.js:8–58`), Schlüssel für `doc.stil.kaesten`
`merken`, `kq` (Kernfrage), `goto` (Hinweis weiter), `keyline` (Kernsatz), `src` (Quelle), `kopf` (Kopfzeile), `notes` (Notizen), `agenda`, `scale` (Skala), `steps` (Schritte), `tiles` (Kacheln), `kette`, `list` (Liste), `refl` (Reflexion), `end` (Fertig, wenn), `meta` (Auftragskopf), `band`, `lzbar` (Lernzielleiste), `thfoot` (Weiter-Leiste), `schneller` (Schneller fertig), `hilfe`, `teil`, `ankerfall`, `ticktable` (Ankreuztabelle).
Zusätzlich gilt der Schlüssel `'*'` als Vorgabe für alle Arten ohne eigenen Eintrag. Jedes Feld eines Eintrags ist freiwillig; was fehlt, bleibt wie heute (Farbgruppe aus 00-werte.css).
`randStil`: `'voll'` = Rand rundum, `'gestrichelt'` = gestrichelter Rand rundum, `'links'` = nur Balken links (Breite `randBreite`), `'keiner'` = kein Rand (Ergänzung). `randBreite` in pt, Vorgabe 1.

## 4. Format eines Rahmens für `master.elemente` und `stil.folie.layouts[..].elemente`
Wie in `67-master.js` / `62-formen.js:670`. Masse in mm auf der Folie 338,67 × 190,5. Die `id` darf fehlen: Beim Anwenden vergibt das Werkzeug neue Ids (`LW.neueId('r')`).
Rechteck als Form (Topbar von D3):
```js
{ typ: 'form', platzhalter: null, rolle: 'frei', bloecke: [], x: 0, y: 0, b: 338.67, h: 1.8,
  form: 'rechteck', fuellung: '@akzent', linie: null, linienbreite: 0,
  text: '', textfarbe: '#FFFFFF', textgroesse: 14, fett: false }
```
`fuellung`, `linie`, `textfarbe` dürfen `'#RRGGBB'`, `'@rolle'` oder `'~ton'` sein (alle drei löst `LW.farbe` jetzt auf). `form` ist einer der Namen aus `62-formen.js:15–40` (z. B. `rechteck`, `rund-rechteck`, `ellipse`, `kreis`, `ring`, `linie`). `linienbreite` in pt.
Text als freier Textrahmen (z. B. Fusszeile «BKU1 | BaD»):
```js
{ typ: 'text', platzhalter: null, rolle: 'frei', x: 229.3, y: 178.5, b: 98.8, h: 8.5,
  bloecke: [{ typ: 'absatz', vorlage: 'standard', html: 'BKU1 | BaD', liste: null, ausrichtung: 'rechts' }] }
```
Die Block-`id` darf fehlen (wird vergeben). Bilder (Logo) gibt es im Paket nicht (kein Medium in den Daten); ersetzen durch Formen.

## 5. Schriften (Namen genau so in `schrift` / `schriftTitel` / `LW.SCHRIFTEN`)
Ausgeliefert unter `schriften/…` (Quelle `P/schriften-neu/…`, `bauen.py` kopiert Unterordner mit). Kursiv `null` = künstlich geneigt.
| Name | normal (400) | fett (700) | kursiv | Format | Lizenz |
|---|---|---|---|---|---|
| `Century Gothic` | `schriften/centurygothic.ttf` | `schriften/centurygothic_bold.ttf` | null | TTF | © Monotype, privat (nicht auf «Quellen und Lizenzen») |
| `TeX Gyre Adventor` | `schriften/texgyreadventor/texgyreadventor-regular.otf` | `schriften/texgyreadventor/texgyreadventor-bold.otf` | `schriften/texgyreadventor/texgyreadventor-italic.otf` | **OTF (CFF)**, kein TTF verfügbar | GUST Font License |
| `Source Serif 4` | `schriften/sourceserif4/SourceSerif4-Regular.ttf` | `schriften/sourceserif4/SourceSerif4-Bold.ttf` | `schriften/sourceserif4/SourceSerif4-It.ttf` | TTF statisch | OFL 1.1 |
| `Zilla Slab` | `schriften/zillaslab/ZillaSlab-Regular.ttf` | `schriften/zillaslab/ZillaSlab-Bold.ttf` | `schriften/zillaslab/ZillaSlab-Italic.ttf` | TTF statisch | OFL 1.1 |
| `Atkinson Hyperlegible` | `schriften/atkinsonhyperlegible/AtkinsonHyperlegible-Regular.ttf` | `…/AtkinsonHyperlegible-Bold.ttf` | `…/AtkinsonHyperlegible-Italic.ttf` | TTF statisch | OFL 1.1 |
| `Poppins` | `schriften/poppins/Poppins-Regular.ttf` | `schriften/poppins/Poppins-Bold.ttf` | `schriften/poppins/Poppins-Italic.ttf` | TTF statisch | OFL 1.1 |
| `Barlow Condensed` | `schriften/barlowcondensed/BarlowCondensed-Regular.ttf` | `schriften/barlowcondensed/BarlowCondensed-Bold.ttf` | null | TTF statisch | OFL 1.1 |
| `IBM Plex Mono` | `schriften/ibmplexmono/IBMPlexMono-Regular.ttf` | `schriften/ibmplexmono/IBMPlexMono-Bold.ttf` | null | TTF statisch | OFL 1.1 |
| `Inter` | wie bisher (`schriften/InterVariable.woff2`) | | | | |

Dieselbe Tabelle steht maschinenlesbar in `LW.SCHRIFT_DATEIEN` (12-text.js): `{ 'Century Gothic': { normal: '…', fett: '…', kursiv: null, fettKursiv: null, format: 'ttf' }, … }`. Für «exporte»: Dateien mit `LW.holeDatei(pfad)` holen. TeX Gyre Adventor gibt es nur als OTF mit CFF-Umrissen (CTAN `fonts/tex-gyre/opentype/`); pdf-lib mit fontkit kann OTF einbetten, bitte prüfen; geht es nicht, dort auf Century Gothic ausweichen und im Bericht melden.
«Atkinson Hyperlegible Next» ist im Repo `google/fonts` nur variabel; darum die statische erste Fassung «Atkinson Hyperlegible». Antiqua: Source Serif 4 (statische TTF aus dem offiziellen Repo `adobe-fonts/source-serif`, Zweig `release`). Slab: Zilla Slab. Geometrisch: Poppins. Schmal: Barlow Condensed. Mono: IBM Plex Mono.

## 6. `LW.stilFarbe(doc, wert, ersatz)` (06-modell.js)
- `wert`: `'#RRGGBB'` (auch `#RGB`), `'@rolle'` (eine der 6 Rollen), `'~tonname'` (aus `doc.stil.toene`; der Ton selbst darf `#hex` oder `@rolle` sein).
- Rückgabe: `'#RRGGBB'` in Grossbuchstaben, sonst `ersatz` (fehlt `ersatz`: `null`).
- `LW.farbe(doc, wert, ersatz)` kann jetzt dasselbe (auch `~ton`); `LW.stilFarbe` ist dieselbe Funktion unter dem Vertragsnamen.
- `LW.stil(doc, teil)` → der Teil von `doc.stil` (z. B. `'tabelle'`) oder `null`. Fehlt er, gilt das bisherige Verhalten.

## 7. Weitere Klärungen
- `linieUnten/linieOben/linieLinks.abstand`: Abstand zwischen Text und Linie in pt (wie Word `w:space`). `breite` in pt. `stil` fehlt = `'voll'`.
- `innen`: Innenabstand in pt rundum, nur wirksam, wenn `flaeche` oder eine Linie gesetzt ist.
- `einzugErste` negativ = hängender Einzug (mm). `einzugLinks/Rechts` in mm.
- `ausrichtung` der Vorlage: Vorgabe; `block.ausrichtung` gewinnt.
- `nummer`: Überschriften-Nummerierung (`'1'`, `'1.1'`, `'1.1.1'`), gezählt über das ganze Dokument in Reihenfolge der Seiten; die Ebene ergibt sich aus der Länge (`'1.1'` = zweite Stufe) und zählt nur Vorlagen mit `nummer`. Anzeige als vorangestellte Zahl mit Leerraum («1.2 »). Für Exporte: `LW.ueberschriftNummern(doc)` → `{ blockId: '1.2' }`.
- `doc.stil.liste.zeichen`: 4 Zeichen für Ebene 0 bis 3 (ersetzt `• – ◦ ▪`). `farbe`: Farbe des Zeichens bzw. der Nummer. `nummerFett`: Nummern fett.
- `doc.stil.kopfFuss.seitenzahl`: wirkt auf das Feld «Seitenzahl» in Kopf- und Fusszeile (Kasten in Farbe `kasten`, Text `text`, `fett`).
- `doc.stil.tabelle`: wirkt auf Tabellen mit `stil` `standard` (oder ohne `stil`); `gl`, `up`, `fill`, `ampel` behalten ihr eigenes Aussehen, übernehmen aber `linie`/`linienbreite`.
- `doc.vorlagenpaket` wird beim Anwenden gesetzt: `{ id, name, herkunft, stamm }` (Werte aus dem Paket).
- Ränder: `raender` im Paket in mm (`{ o, r, u, l }`); gesetzt nur mit Schalter «Seitenränder der Vorlage übernehmen».
