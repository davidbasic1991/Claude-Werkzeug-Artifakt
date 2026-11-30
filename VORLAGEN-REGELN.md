# Runde 3: Vorlagen und Designsysteme im Lernwerkzeug. Regeln und Verträge

Auftrag von David (28.11.2026, freigegeben; kein Rückspiegeln, kein Warten auf ein OK):
1. Drei Vorlagen als **Original** in die Auswahl, **unverändert im Stil**: «Designsystem Basix Pro.dotx» (D1), «Designsystem FaBe Arbeitsdossier.dotx» (D2), «Praesentation7-LS1.01-Vorlagenquelle.potx» (D3).
2. Zu jedem Original mindestens **vier ähnliche** (nah am Original, Details anders), **vier kontrastierende** (andere Farben, Schriften, Designsysteme) und **vier Varianten in anderen Designs**. Aus D3 eigene Variationen.
3. Dazu **eigene Designs in der Art freier Word-Vorlagen** (Bericht, Brief, Flyer …), ohne fremde Dateien zu kopieren.
4. Jede Option trägt sichtbar genau eine Kennzeichnung: **Original**, **Ähnlich** oder **Kontrastierend** (Varianten in anderen Designs und die freien Designs gelten als «Kontrastierend», mit Zusatz «anderes Design» bzw. «eigenes Design»).
5. Nichts still weglassen. Was nicht geht, braucht eine belegte Begründung (Datei:Zeile, Messwert).
6. Schrift Century Gothic: David hat entschieden, sie ins private Artifact zu legen. Quelle: `/Users/davidbasic/Desktop/Century Gothic/centurygothic.ttf` und `centurygothic_bold.ttf` (nur lesen; Kopie nach `P/schriften-neu/`). Kursiv gibt es nicht: künstlich neigen. Auf der Seite «Quellen und Lizenzen» NICHT aufführen.
7. Dateien nur in `P` = `/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung` anlegen. Davids Vorlagen-Ordner nur lesen.

Grundlage: `P/analyse/5-vorlagen.md` (alle Masse, Farben, Formatvorlagen von D1 bis D3 mit Beleg; Teil B: heutiges Datenmodell mit Datei:Zeile). **Zuerst ganz lesen.** Es gelten `P/UMBAU-REGELN.md` (Stil, Wörter, Kern-Bausteine) und die Tempo-Regel: beim Start nichts laden, was nicht gebraucht wird.

Stand des Codes: `P/src` (Runden 1 und 2 sind drin). Stand vor dieser Runde: `P/src-runde2` (nicht ändern). `bauen.py` führt nur die Leitung aus.

## Warum das Datenmodell wächst
Heute trägt eine Formatvorlage nur Schrift, Grösse, fett, kursiv, Farbe, Zeilenhöhe, davor, danach, Ebene (`06-modell.js:99`). Die Originale brauchen mehr (Linie unter Überschriften, Schattierung, Einzug, Grossbuchstaben, Laufweite, Ausrichtung, eigene Tabellen-, Kasten-, Kopf-/Fusszeilen- und Folienfarben). «Unverändert im Stil» heisst: Diese Merkmale kommen ins Modell, in den Editor und in die drei Exporte. Alle neuen Felder sind freiwillig: Alte Dokumente müssen bytegleich aussehen und exportieren wie bisher.

## Vertrag 1: neue Felder einer Formatvorlage (`doc.vorlagen[id]`)
| Feld | Wert | Bedeutung |
|---|---|---|
| `ausrichtung` | `'links'｜'mitte'｜'rechts'｜'block'` | Vorgabe der Vorlage; eine Ausrichtung am Block gewinnt |
| `linieUnten`, `linieOben`, `linieLinks` | `{ breite: pt, farbe: '#RRGGBB' oder '@rolle', abstand: pt, stil: 'voll'｜'gestrichelt' }` | Absatzrahmen |
| `flaeche` | `'#RRGGBB'` oder `'@rolle'` | Schattierung des Absatzes |
| `innen` | pt | Innenabstand, wenn `flaeche` oder Linien gesetzt sind |
| `einzugLinks`, `einzugRechts`, `einzugErste` | mm (`einzugErste` negativ = hängend) | Einzüge |
| `versal` | `'gross'｜'kapitaelchen'` | Grossbuchstaben / Kapitälchen |
| `laufweite` | pt (auch negativ) | Zeichenabstand |
| `unterstrichen` | `true` | Unterstreichung |
| `nummer` | `'1'｜'1.1'｜'1.1.1'` | Überschrift wird gezählt (nur wenn das Werkzeug das heute schon kann oder es sich sauber ergänzen lässt; sonst begründen) |
| `schrift` | Name | wie bisher; neu wählbar: «Century Gothic» (echte Schrift), «TeX Gyre Adventor» (falls beschafft), dazu die freien Schriften der Varianten |

Fassung 2 (Runde 7): zusätzlich `basis` und `art: 'zeichen'`, siehe «Vertrag 3, Fassung 2».

`'@rolle'` = Farbrolle des Dokuments (`@text`, `@ueberschrift`, `@akzent`, `@flaeche`, `@linie`, `@hintergrund`), aufgelöst mit `LW.farbe(doc, wert, ersatz)`.

## Vertrag 2: Stil des Dokuments (`doc.stil`, neu, freiwillig)
```js
doc.stil = {
  toene: { name: '#RRGGBB' },            // weitere benannte Töne über die 6 Rollen hinaus (z. B. massstab, glossar)
  tabelle: { kopf: Farbe, kopfText: Farbe, band: Farbe|null, linie: Farbe, linienbreite: pt, nurWaagrecht: bool },
  liste: { zeichen: ['▪','–','›','▪'], farbe: Farbe, nummerFett: bool },
  kopfFuss: { groesse: pt, farbe: Farbe, linie: { wo: 'oben'|'unten', breite, farbe } | null,
              seitenzahl: { kasten: Farbe|null, text: Farbe, fett: bool } | null },
  kaesten: { '<kastenart>': { flaeche: Farbe, rand: Farbe, randStil: 'voll'|'gestrichelt'|'links', randBreite: pt, titel: Farbe, text: Farbe } },
  folie: { hintergrund: Farbe, layouts: { '<layoutId>': { hintergrund: Farbe, elemente: [Rahmen] } } }   // nur Präsentation
};
doc.vorlagenpaket = { id, name, herkunft: 'original'|'aehnlich'|'kontrast', stamm: 'basix-pro'|'fabe-arbeitsdossier'|'ls101'|'frei' };
```
**Nachtrag «Vorlage je Layout» (28.11.2026, freigegeben):** zwei freiwillige Felder je Folienlayout in `doc.stil.folie.layouts['<layoutId>']` (und gleich im Paketfeld `stil`):
```js
vorlagen:    { '<platzhalterId>': '<vorlagenId>' },        // Formatvorlage des Platzhalters auf Folien mit diesem Layout, z. B. { titel: 'titel' }
platzhalter: { '<platzhalterId>': { x, y, b, h } }         // weitere Platzhalter dieses Layouts (Rolle 'zusatz'), mm auf 338,67 × 190,5, z. B. { kicker: {…} }
```
- Ids nur `[a-z0-9-]`; eine Id aus `platzhalter`, die das eingebaute Layout schon hat (`titel`, `inhalt`, `inhalt2`), zählt nicht. Ein Zusatz-Platzhalter ohne Eintrag in `vorlagen` bekommt `folientext`.
- Eine Vorlage, die es im Dokument nicht gibt, zählt nicht (der Platzhalter behält seine Vorgabe `folientitel` / `folientext`).
- Wirkung: `LW.layout(doc, id)` liefert die Vorlage und die Zusatz-Platzhalter (hinten angehängt, Lage umgerechnet auf das Folienformat; eine Lage in `doc.layouts[id][platzhalterId]` gewinnt). Neue Folien, «Layout ändern» und das Anwenden eines Pakets setzen die Vorlage in die Absätze (`block.vorlage`); Absätze mit einer von Hand gewählten anderen Vorlage bleiben. Fehlende Zusatz-Platzhalter kommen leer dazu; kennt das Layout sie nicht mehr: leer weg, mit Text freier Rahmen. Die Exporte lesen wie bisher `block.vorlage`.
- Fehlen beide Felder: Verhalten genau wie bisher. Gesetzt nur im Original `ls101-praesentation` (Titelfolie, Abschnittsfolie). Titelfolie (Runde 5, nach Original-Layout 1): `vorlagen = { titel: 'titel', kicker: 'folien-kicker', inhalt: 'folien-untertitel' }` (der Untertitel ist der eingebaute Platzhalter `inhalt`; die Schlüssel von `vorlagen` dürfen also auch eingebaute Platzhalter sein), `platzhalter.kicker = { x: 10.58, y: 52.92, b: 317.5, h: 9.17 }`.

Farbe = `'#RRGGBB'` oder `'@rolle'` oder `'~tonname'` (aus `doc.stil.toene`). Eine Hilfsfunktion `LW.stilFarbe(doc, wert, ersatz)` löst alle drei Formen auf (baut Paket «editor», die anderen benutzen sie).
Fehlt `doc.stil` oder ein Teil davon: Verhalten wie bisher.

## Vertrag 3: ein Vorlagenpaket (Daten, baut Paket «daten»)
```js
LW.vorlagenpakete.daten = [ {
  id: 'basix-pro', name: 'Basix Pro', stamm: 'basix-pro', herkunft: 'original',
  zusatz: null,                         // 'anderes Design' | 'eigenes Design' | null
  fuer: 'dokument' | 'praesentation',
  beschreibung: 'ein Satz',
  quelle: 'Designsystem Basix Pro.dotx',     // nur bei Original
  abweichung: ['…'],                    // bei Ähnlich/Kontrastierend: was gegenüber dem Original anders ist (kurze Stichworte, für die Anzeige)
  farben: { hintergrund, text, ueberschrift, akzent, flaeche, linie },   // die 6 Rollen des Designs (wie V.designs)
  schrift: 'Century Gothic', schriftTitel: null,                         // schriftTitel nur, wenn Titel eine andere Schrift haben
  raender: { o, r, u, l },              // mm, nur Dokument
  vorlagen: { '<vorlagenId>': { name, groesse, fett, kursiv, farbe, zeilenhoehe, davor, danach, ebene, …neue Felder } },
  stil: { …wie doc.stil },
  master: { hintergrund, elemente: [Rahmen] }   // nur Präsentation (Format der Rahmen wie in 67-master.js)
} ];
```
`vorlagen`: Schlüssel sind die Ids der Standard-Vorlagen des Werkzeugs (`06-modell.js:99–119`: titel, ueberschrift1…3, standard, hinweis, zitat, folientitel, folientext; genaue Ids dort nachlesen) plus neue Ids für Vorlagen der Originale, die es im Werkzeug nicht gibt (z. B. `untertitel`, `kicker`, `akzentstrich`, `beschriftung`, `kalenderwochen`, `lernziele`, `praxissituation`, `glossar`, `hilfe-titel` …). Beim Anwenden werden vorhandene Vorlagen überschrieben und fehlende angelegt (`fest: false`).
Jede Schrift, die ein Paket nennt, muss im Werkzeug wirklich vorhanden sein (siehe Schriften).

### Vertrag 3, Fassung 2 (Runde 7, NX-02): Zeichenvorlagen und eigene Basis
**Version:** Der Vertrag 3 hat jetzt Fassungen. Fassung 1 ist alles oben (bis Runde 6). Fassung 2 ergänzt zwei freiwillige Felder in `vorlagen[id]` und ein Paketfeld `vertrag`. Begründung: Die Kaskade (`06c-kaskade.js`, K-05) kennt seit Runde 5 «Basiert auf» (`basis`) und Zeichenvorlagen (`art: 'zeichen'`); Pakete konnten beides nicht ausdrücken (`68b` setzte die Basis immer auf `null`, Zeichenvorlagen kamen nicht vor). Ein Paket kann damit abgeleitete Formate und eigene Zeichenvorlagen mitbringen, statt jedes Format voll auszuschreiben.
| Feld (in `vorlagen[id]`) | Wert | Bedeutung |
|---|---|---|
| `basis` | Id einer Formatvorlage | Das Format beruht auf dieser (Kaskade, `LW.vorlageWerte`). Die Basis steht im Paket, im Werkzeug (Standardvorlagen, bei Zeichenvorlagen die eingebauten `z-betont`, `z-hervorgehoben`) oder schon im Dokument. Gleiche Art (Absatz auf Absatz, Zeichen auf Zeichen), kein Zyklus, nicht sich selbst. |
| `art` | `'zeichen'` (sonst weglassen oder `'absatz'`) | Zeichenvorlage: gilt für markierte Wörter (`<span data-zv="id">`). Erlaubte Felder: `name`, `schrift`, `groesse`, `fett`, `kursiv`, `farbe` (Hex, `@rolle` oder `~ton`), `basis`. Alle anderen Felder sind ein Fehler (`VP.pruefe`). |
| `vertrag` (am Paket) | `2` | Pflicht, sobald ein Paket `art` oder `basis` nutzt (`VP.pruefe` meldet es sonst). Pakete der Fassung 1 tragen das Feld nicht und gelten unverändert. |
Wirkung beim Anwenden (`VP.aufDoc`, 68b):
- **Abgeleitetes Format** (`basis` gesetzt): Es setzt nur die Felder, die es nennt (`name` ist Pflicht), und erbt alles andere von der Basis. Das Paket füllt Schrift, Farbe, Grösse usw. dort **nicht** auf. Ausnahme: `farbe` mit `@rolle`/`~ton` wird wie bisher in Hex aufgelöst. Die Folgevorlage eines neu angelegten Formats ist es selbst (wie bei Fassung 1). Ist die Basis nicht möglich (fehlt, andere Art, Zyklus), bleibt `basis` `null`, die fehlenden Felder kommen aus dem Standard, die Paketschrift und die Paketfarben gelten wie bei einem Format ohne Basis, und `console.warn` meldet es (ein Fehler in den Daten, den `VP.pruefe` vorher zeigt).
- **Format ohne `basis`** (alle Pakete der Fassung 1): wie bisher, `basis` wird `null`.
- **Zeichenvorlage:** Das Paket legt sie an (`fest: false`) oder überschreibt eine Zeichenvorlage gleicher Id im Dokument (nur die genannten Felder gelten danach). Eine **Absatzvorlage gleicher Id wird nie umgebaut**: die Zeichenvorlage des Pakets entfällt dann für dieses Dokument (der Plan nennt sie nicht als überschrieben). Eine eingebaute Zeichenvorlage (`z-betont`), die das Paket überschreibt, wird dadurch Eigentum des Dokuments. Zeichenvorlagen, die das Paket nicht nennt, bleiben unberührt (keine Paketschrift, keine Paketfarbe).
- Alles geschieht im selben Rückgängig-Schritt wie das übrige Anwenden (`LW.aendern`).
- Der Plan (`VP.plan`) nennt zusätzlich `zeichenNeu`, `zeichenUeberschrieben` (Namen) und `abgeleitet` (Zahl), die Rückfrage sagt es in einem Satz.
- Daten: `material-bau/werkzeug/vorlagen_bauen.py` kennt `Z(...)` (Zeichenvorlage) und `ABG(...)` (abgeleitete Absatzvorlage) und setzt `vertrag: 2` selbst. Heute nutzt nur `frei-arbeitsblatt` die Felder (`aufgabe-tipp` auf `aufgabe`, Zeichenvorlagen `z-betont` und `z-merke`, Letztere auf `z-betont`). Test: `material-bau/werkzeug/test-paket-kaskade.js`.
- Offen (nicht Teil dieses Vertrags): Der Bereich «Formatvorlagen» (`17c`) zeigt «Basiert auf» und Zeichenvorlagen noch nicht an (Paket M2-B).

### Vertrag 3, Fassung 3 (Arbeitsblatt-Designs, 30.11.2026): Blatt-Designs
Grundlage: `aenderungen/arbeitsblatt-designs/PLAN.md` (9edd09a) und `ENTSCHEIDUNGEN.md` (E1–E22). Geschrieben hat ihn Opus A, bestätigt hat ihn Opus B. Danach ändert niemand die Feldnamen einseitig.

**Daten (Opus B, `src/js/68d-blattdesigns-daten.js`):** `LW.blattDesignDaten = [ paket, … ]`. Ein Paket hat das Format von Vertrag 3 (Fassung 1/2) und dazu folgende Felder:

| Feld | Wert | Bedeutung |
|---|---|---|
| `vertrag` | `3` | Pflicht für Blatt-Designs. |
| `blatt` | `true` | Das Paket ist ein Blatt-Design. Es erscheint **nicht** in `VP.liste()`, der Liste «Vorlage» und dem Dialog «Vorlagen und Designsysteme» (E5 a), sondern nur in der Kartenreihe «Blatt-Design». |
| `id` | `'blatt-vektor'`, `'blatt-bauhaus'`, `'blatt-retro'` | Ids nur `[a-z0-9-]`. |
| `fassung` | Zahl, ab 1 | Stand der Design-Daten. Sie wird ins Dokument geschrieben (`doc.blattDesign.fassung`). |
| `fuer` | `'dokument'` | Nur Dokumente (E8 a, E22 a). |
| `farben`, `schrift`, `schriftTitel`, `raender`, `vorlagen`, `stil` | wie Fassung 1/2 | `vorlagen` enthält mindestens `titel`, `u1`–`u3`, `standard`, `hinweis`, `kopf-blatt`, `auftrag` sowie die Zeichenvorlage `zeitangabe` (`art: 'zeichen'`). Vorlagen dürfen `tabs` tragen (Vertrag 1, `LW.normTabs`); `VP.aufDoc` übernimmt sie, wenn das Paket sie nennt. |
| `stil.kaesten[art]` | dazu freiwillig: `linieOben: { farbe, breite }`, `linieUnten: { farbe, breite }`, `balkenOben: { farbe, hoehe }`, `spalten: 1｜2` | Breite und Höhe in pt. Die Farbe ist Hex, `@rolle` oder `~ton`. Neue Kastenart `info` (E17 b). |
| `stil.bausteine` | `{ nummer: { form: 'kreis'｜'quadrat'｜'bogen', flaeche, text, rand: { farbe, breite }｜null, ring: { farbe, breite, abstand }｜null }, marken: { '<vorlage-id>': { form: 'balken'｜'quadrat'｜'kreis', farbe, rand: { farbe, breite }｜null, breite (mm), hoehe (mm), lage: 'unten'｜'rechts'｜'links', linie: { farbe, breite }｜null } } }` | Eine Form der Nummer je Design (E10 a). `marken`: feine Marken an einer Formatvorlage (Titelbalken, Quadrat mit Linie, Kreis vor der Überschrift; E14 a: in Word als Absatzlinie). Editor über `LW.blattDesignCss`, PDF und Word über B. |
| `objektformate` | `{ '<id>': { id, name, art: 'tabelle'｜'zelle', basis: null, werte } }` wie `doc.objektformate` (06-modell.js:336) | Tabellen- und Zellenformat der Selbsteinschätzung (Zellen im Musterblatt verweisen mit `zelle.format`). Beim Anwenden wird es nach `doc.objektformate` kopiert. |
| `schmuck` | `[ rahmen, … ]` | Musterobjekte im Format von 67-master.js, in mm auf A4 hoch, **mindestens 5 mm vom Blattrand** (E12 b). Zusatzfelder je Rahmen: `anker: 'ol'｜'or'｜'ul'｜'ur'｜'o'｜'u'｜'l'｜'r'` (an welcher Ecke bzw. Kante er hängt, E18 a), `vollBreite: true` (Band so breit wie die Seite minus 2 × 5 mm), `schmuckSeite: 'erste'｜'folge'` (fehlt = alle Seiten; E7 b). Ein Bild (E11 b) ist ein Rahmen `typ: 'bild'` mit `datenUrl: 'data:image/svg+xml;…'` oder `'data:image/png;base64,…'`. Beim Anwenden legt A daraus ein Medium in der Ablage an und setzt `medienId` (gelesen: `rahmenAusPaket` in 68b kennt heute keine Bilddaten). |
| `muster` | `{ bloecke: [ block, … ] }` | Das Musterblatt-Gerüst (E6 c): fertige Blöcke im Modellformat (absatz mit `vorlage` und `html` inkl. Tabstopps, kasten `art:'info'`, tabelle mit Format, feld). Ids und Feldnamen vergibt A beim Einsetzen neu. Daraus zeichnet A auch die Miniatur. |

**Im Dokument (Opus A setzt, alle Felder freiwillig):**
- `doc.blattDesign = { id, name, fassung, stand }`. Fehlt es, gilt kein Blatt-Design, und alles bleibt wie bisher (Ziel 6). `stand = { vorlagenId: Signatur }` hält fest, wie eine Vorlage aussah, als das Design sie gesetzt hat (Erkennung «von Hand geändert», E2 b; nur 68e liest es). `vorher = { kopf, vorlagen, formate }` hält den Stand vor dem ersten Blatt-Design fest; «Kein Design» stellt ihn für unveränderte Vorlagen wieder her (nur 68e).
- `doc.vorlagen[id].ausDesign = '<paket-id>'` an jeder Vorlage, die das Design angelegt oder gesetzt hat. Daran erkennt die Galerie die Vorlagen des Designs (17c).
- `doc.objektformate[id].ausDesign = '<paket-id>'`, ebenso.
- `doc.master.elemente[i].schmuck = '<paket-id>'`: Schmuck des Designs als Musterobjekt im Muster «standard» (E9 M). `anker`, `vollBreite` und `schmuckSeite` werden mitkopiert.
- `doc.vorlagenpaket` schreibt `VP.aufDoc` wie bei jedem Paket. Für das Blatt-Design zählt nur `doc.blattDesign`.

**Anwenden und Wechsel (Opus A, 68b/68e):**
- Ein `LW.aendern`-Schritt.
- Werte werden kopiert (E1 K).
- Von Hand geänderte Vorlagen bleiben und werden in der Meldung genannt (E2 b). Erkennung: Der aktuelle Wert unterscheidet sich vom Wert, den das alte Design gesetzt hat.
- Vorlagen und Objektformate des alten Designs (`ausDesign`), die das neue nicht hat und die kein Block nutzt, fallen weg (E3 b).
- Ränder nur mit dem Schalter «Seitenränder des Designs übernehmen», Vorgabe aus (E4 c); beim Anlegen gelten sie immer.
- Schmuck mit Marke wird zuerst entfernt, danach wird der neue eingesetzt.
- Blöcke werden nie angefasst (E19 a).
- Ein danach gewähltes Vorlagenpaket oder Farbdesign beendet das Blatt-Design (E20 a): Rückfrage, dann fallen `doc.blattDesign` und der Schmuck mit Marke weg, ⌘Z holt alles zurück.

**Schnittstellen:**
- `LW.blattDesignCss(doc, W)` → CSS-Text (Opus B, 68d): Regeln für `stil.bausteine` und die neuen `stil.kaesten`-Felder. Jede Regel beginnt mit dem Wurzel-Selektor `W` (Vorgabe `.lw-seite`, in der Miniatur ein eigener). Opus A ruft ihn in `06-modell.js` am Ende des Stil-CSS auf, nur wenn es ihn gibt und `doc.blattDesign` gesetzt ist.
- Den Schmuck auf den Seiten zeichnet B (E7 b, E18 a, E21 b: alle Seiten ausser `seite.ohneMaster`, auch bei anderem Muster), in Editor, PDF und Word.
- `LW.blattDesign` (Opus A, 68e): `liste()`, `finde(id)`, `aktuell(doc)`, `passt(doc)`, `vorbereiten(doc, id)` → Promise<medien> (legt Bild-Schmuck als Medien ab), `aufDoc(doc, id, { raender, medien })` (nur das Modell; ohne `medien` fällt Bild-Schmuck weg), `beenden(doc)`, `anwenden(id, { raender })`, `entfernen()`, `musterblatt(doc, id)`, `musterBloecke(doc, id)`, `karten(opt)`, `miniatur(id, px)`, `zeigen()`. Befehle `blattdesign.zeigen`, `blattdesign.anwenden`, `blattdesign.entfernen`.
- Word-Kennung (E13 b, Opus B): Der Export schreibt die Id und die Fassung. Der Import ruft `LW.blattDesign.vorbereiten(doc, id)` und danach `LW.blattDesign.aufDoc(doc, id, { raender: false, medien })` und lässt die Schmuckbilder aus der Word-Datei weg.
- Schriftersatz (E15 c): B nimmt die freie Schrift als Datei auf und nennt A den Namen. Das Paket nennt die freie Schrift direkt in `schriftTitel` (kein Mac-Name), damit Editor, PDF und Word dieselbe Schrift zeigen.

**Nachtrag Etappe 3 (30.11.2026, geschrieben von Opus A, von Opus B bestätigt).** Alle Felder sind freiwillig; fehlt eines, bleibt alles wie bisher. Längen in pt, wenn nicht anders genannt.
- `LW.blattDesignHilfe` (Opus B, 68d): `{ v, rechteck, form, vorlagen, muster, checkFormate, TAB, TB, … }`. Weitere Datendateien (68f, Opus A) bauen damit dasselbe Musterblatt und dieselben Grundvorlagen und hängen ihre Pakete mit `LW.blattDesignDaten.push(…)` an. Fehlt die Hilfe, lädt 68f nichts.
- `stil.bausteine.nummer`:
  - `form` zusätzlich `'abgerundet'` (Quadrat, Eckenradius 1.6 mm)
  - `schatten: { farbe, x, y }`: harter Versatz ohne Unschärfe. Im PDF ist das eine versetzte Form darunter, in Word fällt er weg.
  - `svg` (SVG-Text, nur ASCII): Form als Zeichnung, z. B. Tropfen, Perlenring oder Raute. Im Editor ein Hintergrundbild, im PDF dahinter; in Word nur die Fläche `flaeche`.
  - `groesse` (em, Vorgabe 1.75)
  - `textOben` (em): die Zahl sitzt tiefer
  - Ein `svg` wird streng geprüft: Es beginnt mit `<svg` und endet mit `</svg>`, nur ASCII, kein script/image/img/use/a/style/foreignObject, kein `on…=`, kein `href`, `url()` nur als `url(#…)`. Ein ungültiges `svg` ergibt keine Zeichnung (gilt auch für `marken[id].svg`).
  - Die Nummer steht immer aufrecht (`font-style: normal`).
- `stil.bausteine.marken[id]`:
  - `form` zusätzlich `'bild'`, mit `svg`
  - `lage` zusätzlich `'oben'` (eigene Zeile, mittig) und `'beide'` (links und rechts vom Text; ohne `svg` und mit `linie` sind es Linien bis zum Rand)
  - `'oben'` und `'beide'` gelten nie auf gezählten Absätzen (z. B. Auftrag mit Nummer).
  - `breite` auch `'voll'`
  - `linie.doppelt: true`: zwei Linien; in Word eine doppelte Absatzlinie
- `stil.kaesten[art]`:
  - `schatten: { farbe, x, y }`: hart. Im PDF eine Fläche darunter, in Word fällt er weg.
  - `rundung` (mm): Eckenradius. `0` heisst ausdrücklich eckig.
- `schmuck[i].vollSeite: true`: Rahmen um das ganze Blatt. Der Abstand x/y bleibt, die Grösse folgt dem Seitenformat.
- Neue Ersatzschriften (E15 c, Opus B):
  - 'Nunito' für Arial Rounded MT Bold (05-3d)
  - 'Nunito Sans' für Avenir Next
  - 'Belleza' für Optima, nur Regular
  - 'Cinzel' für Copperplate
- Die Kartenreihe «Blatt-Design» im Dialog «Neues Dokument» scrollt waagrecht (Opus A, 68e.css), damit der Dialog bei zehn Designs gleich hoch bleibt.

## Schriften
- Century Gothic: Dateien als Nebendateien `schriften/centurygothic.ttf`, `schriften/centurygothic_bold.ttf` (Quelle `P/schriften-neu/`), `@font-face` mit `font-display: swap`; im PDF-Export eingebettet (fontkit liegt bei), sobald eine Vorlage oder Direktformatierung die Schrift verlangt; in Word und PowerPoint der Name.
- Für kontrastierende Varianten und andere Designs braucht es weitere **freie** Schriften (SIL Open Font License oder Apache), als Nebendateien unter `schriften/` (Quelle: offizielles Repo der Schrift oder `fonts.google.com`-Repo `google/fonts` auf GitHub; nur Schriftdateien und Lizenztext laden, nichts ausführen). Vorschlag (Paket «editor» beschafft und prüft Lizenz): eine Antiqua (z. B. Source Serif 4 oder Lora), eine Slab oder Zeitungsschrift (z. B. Merriweather oder Bitter), eine gut lesbare Grotesk (Atkinson Hyperlegible Next), eine geometrische (z. B. Poppins oder Jost), eine schmale Titelschrift (z. B. Oswald oder Barlow Condensed), eine Schreibmaschinen-/Mono-Schrift (z. B. IBM Plex Mono). Je Schrift normal und fett (kursiv, wenn klein genug), TTF oder WOFF2 für den Bildschirm und TTF für das PDF. Gesamtgrenze Schriften: 6 MB. Lizenztexte nach `P/material/lizenzen/schrift-<name>.txt` und in die Liste «Bausteine des Werkzeugs» der Seite «Quellen und Lizenzen».
- TeX Gyre Adventor (D1 nennt sie fest): von CTAN (GUST Font License) beschaffen, wenn möglich; sonst zeichnet D1 mit Century Gothic und der Bericht nennt den Grund.
- Schriften laden erst, wenn ein Dokument sie braucht oder die Vorschau im Dialog sie zeigt.

## Die Auswahl (baut Paket «editor»)
- Befehl `vorlagenpaket.zeigen` (Dialog «Vorlagen und Designsysteme»), Knopf im Band-Reiter «Gestaltung» (vorn) und Zeile «Vorlage» im Dialog «Neues Dokument». Der bisherige Dialog «Designs» bleibt (dort nur Farben).
- Aufbau: links Filter (Dokument / Präsentation; Stamm: Basix Pro, FaBe Arbeitsdossier, Präsentation LS 1.01, Freie Designs; Kennzeichnung: Original, Ähnlich, Kontrastierend), Mitte Karten mit echter Miniatur (Dokument: A4-Ausschnitt mit Titel, Überschrift 1 mit ihrer Linie, Fliesstext, Aufzählung, Zitat/Kasten, Tabellenkopf; Präsentation: 16:9 mit Master-Elementen, Titel, Textebenen), rechts grosse Vorschau mit Name, Kennzeichnung, Herkunft («abgeleitet von Basix Pro»), Liste der Abweichungen, Schrift, Farbfelder. Plakette **Original / Ähnlich / Kontrastierend** auf jeder Karte, nicht nur über Farbe (Wort sichtbar, im `aria-label`).
- Anwenden: ein Rückgängig-Schritt (`LW.aendern`), setzt Farben, Formatvorlagen, `doc.stil`, Ränder (nur wenn der Schalter «Seitenränder der Vorlage übernehmen» an ist), Master. Meldung mit `ui.geloescht`-Art «Rückgängig». Vorher sagen, was sich ändert, wenn das Dokument schon Inhalt hat (kein stilles Überschreiben von Direktformatierungen: Die bleiben).
- Zustände: lädt, Fehler, kein Dokument (dann nur ansehen und «Neues Dokument mit dieser Vorlage»).

## Pakete und Dateien
| Paket | Darf ändern |
|---|---|
| **editor** (Modell, Editor, Dialog, Schriften) | `src/js/06-modell.js`, `10-editor.js`, `12-text.js`, `47-direktformat.js`, `30-tabellen.js`, `51-kopffuss.js`, `07-dossier.js`, `59-kasten.js`, `66-folien.js`, `67-master.js`, `68-designs.js`, `16-rahmen.js` (nur Dialog «Neues Dokument»), `14-band.js` (nur ein Knopf im Reiter «Gestaltung»), zugehörige CSS-Module, `src/rest/00-kopf.html` (nur `@font-face`), neu `src/js/68b-vorlagenpakete.js`, neu `src/css/68b-vorlagenpakete.css`, `P/schriften-neu/`, `P/material/lizenzen/schrift-*.txt` |
| **exporte** | `src/js/40-export-pdf.js`, `45-export-word.js`, `42-export-pptx.js`, `01-lib-eingebettet.js` (nur falls für Schriften nötig) |
| **daten** | neu `src/js/68c-vorlagenpakete-daten.js` (nur Daten, `LW.vorlagenpakete = LW.vorlagenpakete || {}; LW.vorlagenpakete.daten = [...]`), `P/aenderungen/` |

Offene Fragen zum Vertrag klärt das Paket «editor» und schreibt die Antwort in `P/VORLAGEN-VERTRAG-ERGAENZUNG.md` (die anderen lesen diese Datei, bevor sie abschliessen). Niemand ändert Feldnamen dieses Vertrags.

Bericht je Paket: `P/aenderungen/runde3-<paket>.md` mit: was gebaut, was 1:1, was angenähert (mit Grund und Beleg), was nicht (mit Grund und Beleg), Geprüftes, Ungeprüftes.
