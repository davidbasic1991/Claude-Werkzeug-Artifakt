# Teil K: Zielarchitektur und Welle K (Kern, Modell)

Stand 28.11.2026. Verfasser: Subagent «Teil K» (Opus), nur gelesen, nichts geändert, kein Browser, nichts gebaut.
Code-Stand: main = Arbeitskopie P (f7fef59). Zweig `hybrid-bau` nur verglichen (siehe 0.3).
Zeichen: [gelesen Datei:Zeile] selbst im Code oder Bericht gesehen · [vermutet] mit Grund · [nicht geprüft].
Pfade: `src/js/…` = P/src/js/…; Berichte relativ zu P/aenderungen/hybrid-grundlagen/.

---

## 0. Zuerst: Was ich nicht gelesen oder nicht geschafft habe

0.1 **Nicht oder nur teilweise gelesen** (Aussagen darüber fehlen deshalb oder sind [vermutet]):
- `src/js/10-editor.js`: gelesen 20–300, 355–735, 834–900; nicht gelesen 300–355 (Auswahl), 735–834 (Zoom), 900–1021 (Einfügen, Start).
- `src/js/13-objekte.js`: gelesen 1–160 und die Funktionsliste per grep; Ziehen, Einrasten, Griffe (270–700) nur als Funktionsnamen.
- `src/js/12-text.js`: gelesen 105–275; der Dialog «Formatvorlagen» (336–480) nicht.
- `src/js/07-dossier.js`: gelesen 1–200; Rest (Schmuck, Fassungen) nicht.
- `src/js/11-seiten.js`, `47-direktformat.js`, `63-ausrichten.js`: nur Kopf und Funktionsliste per grep, dazu 11-seiten.js:273–296.
- `src/js/67-master.js`: gelesen 1–5 und 54–134. `src/js/04-ablage.js`: gelesen 1–5 und 125–284. `src/js/00-kern.js`: gelesen 240–454 und Treffer per grep.
- `recherche.md`: gelesen 122–180, 225–394, 517–556; nicht gelesen 2D–2F (Word API, Oberfläche), 4C-Nachtrag, 5, 6.
- Teilbericht `01-word.md`: nur «Idee für den Editor» und «8 wichtigste Aussagen». Teilberichte 02, 03, 07, 08, 09 ganz.
- **Nicht gelesen:** `gesamttabelle.md`, `programm-*.md`, `browser-ist.md`, `lernpfad-test.md`, `gegenpruefung.md`, `aenderungen/16-rahmen-pruefung.md` (M5–M8), `STAND.md`, `AUFTRAG.md`, `UMBAU-REGELN.md`. Wo ein K-Schritt damit zusammenhängt, steht «offen».
- F-Nummern unten habe ich per grep über Stichwörter in `uebergabe/funktionsliste.md` gefunden; einzeln geprüft habe ich F043–F061, F089–F093, F171–F175, F254–F259, F282–F285, F334–F336, F461–F468, F504–F518, F524–F529 [gelesen funktionsliste.md:69–651]. Die übrigen genannten F-Nummern sind [nur per Stichwort gefunden].

0.2 **Nichts im Browser geprüft.** Alle Prüffälle unten sind geplant, nicht ausgeführt. Kein Schritt ist «erledigt».

0.3 **Zweig `hybrid-bau`:** Die Kerndateien 00-kern, 04-ablage, 06-modell, 07-dossier, 11-seiten, 12-text, 47-direktformat, 63-ausrichten, 67-master sind gleich wie main; 10-editor.js weicht in 130 Zeilen ab (dort die ältere Überlauf-Messung ohne Zeitscheiben), 13-objekte.js in 8 Zeilen [gemessen: diff]. Für Welle K zählt main.

0.4 **Belegt durch eine andere Sitzung:** `13-objekte.js`, `14-band.js`, `31-band.css`, `60-bilder.js` gehören der Sitzung «Hybrid-Vorschläge» und dürfen nicht angefasst werden [gelesen GRUNDLAGEN.md:110]. Die K-Schritte sind so geschnitten, dass sie 13-objekte.js nur in K-10a und K-11b brauchen; diese zwei warten (siehe Abschnitt 5).

---

## 1. Ist-Datenmodell (gelesen)

### 1.1 Dokument `doc`
Angelegt in `LW.neuesDokument` [gelesen 06-modell.js:231–242]:

| Feld | Inhalt | Beleg |
|---|---|---|
| `id`, `titel`, `art` | `'dokument'` oder `'praesentation'` | 06-modell.js:232–234 |
| `format {b,h}` | mm, ein Format für alle Seiten (A4 210×297, Folie 338,67×190,5) | 06-modell.js:7–10, 235 |
| `raender {o,r,u,l}` | mm, Satzspiegel des Hauptrahmens | 06-modell.js:236, 293–301 |
| `vorlagen {id: vorlage}` | Formatvorlagen, siehe 1.5 | 06-modell.js:237 |
| `seiten []` | siehe 1.2 | 06-modell.js:237, 240 |
| `sprache`, `erstellt`, `geaendert`, `v` | `v` = Modellversion, `LW.MODELL_V = 2` | 06-modell.js:5, 238 |
| `layouts {layoutId: {platzhalter: {x,y,b,h}}}` | eigene Platzhalterlagen (Folienmaster) | 06-modell.js:36, 142; 67-master.js:107–110 |
| `master {hintergrund, elemente: [rahmen]}` | ein Folienmaster, nur Präsentation | 67-master.js:2–4, 54–58; 10-editor.js:173–175 |
| `stil {tabelle, liste, kopfFuss, kaesten, folie, toene}` | Runde-3-Gestaltung | 06-modell.js:164–170, 434–490 |
| `farben {…}` | Designrollen `@akzent` usw. | 06-modell.js:146–161 |
| `kopfzeile`, `fusszeile` `{links, mitte, rechts, ersteAnders}` | nur `art 'dokument'` | 07-dossier.js:139–166 |
| `fussnoten {id: {html}}` | Fussnotentexte | 07-dossier.js:58, 88 |
| `lernpfad {studio, medien, …}` | Lernpfad-Dossier | 59-lernpfad.js:61–68; 06-modell.js:253 |
| `nurLesen`, `schutz` | Sperren | 06-modell.js:307; 00-kern.js:287–294 |

### 1.2 Seite `seite`
`{ id, layout, rahmen: [], notizen }` [gelesen 06-modell.js:217–230]. Dazu gelesen: `ohneMaster` (67-master.js:128–133), `abschnitt: true` = Beginn eines neuen Abschnitts (nur Zählung von Seiten, Fussnoten, Abbildungen) [07-dossier.js:54–60; gesetzt 37-serie.js:233], `fassung` (10-editor.js:169), `animationen`, `aufnahme` (06-modell.js:251, 258–268), `lp` = Lernpfad-Seite (59-lernpfad.js:74–86).

### 1.3 Rahmen `rahmen` (Textrahmen und Objekte)
- Textrahmen: `{ id, typ:'text', platzhalter, rolle:'haupt'|'titel'|'inhalt'|'zusatz'|'frei', x, y, b, h (mm), bloecke: [] }` [06-modell.js:227, 270–272].
- Objekte: gleiche Hülle, `typ` = Rahmentyp (`'bild'`, Formen …), `bloecke: []` leer, damit alter Code nicht stolpert [13-objekte.js:2–4, 27–30; 13-objekte.js:342].
- Weitere Felder gelesen: `drehung` (10-editor.js:82), `link`, `fassung` (10-editor.js:81–83), `stil` (Füllung, Kontur, Radius, Deckkraft, Innenabstand, vertikal) (10-editor.js:110–131), `einpassen`, `bildlage` (10-editor.js:137–145), `name` (10-editor.js:150), `gruppe: 'g_…'` (Merkmal, Kinder in Seitenkoordinaten), `gesperrt` [13-objekte.js:84–88, 146–147].
- **Stapelfolge = Reihenfolge in `seite.rahmen`** (hinten zuerst) [13-objekte.js:3].
- **Jeder Rahmen besitzt seinen Text selbst.** Es gibt keine Story und keine Kette [gelesen 06-modell.js gesamt; GRUNDLAGEN.md:92].

### 1.4 Block `block`
- Absatz: `{ id, typ:'absatz', vorlage, html, liste:{art,ebene}|null, ausrichtung, zeilenhoehe?, fassung? }` [06-modell.js:214–216; 10-editor.js:440–455].
- Text eines Absatzes = **HTML-Zeichenkette**. Erlaubt sind B, I, U, S, SUB, SUP, BR, MARK, SPAN, A [00-kern.js:124]; direkte Zeichenformatierung als `<span data-fmt="1" style="font-family;font-size;color">` [00-kern.js:128–168; 47-direktformat.js:1–5]; andere `data-*`-Merkmale an SPAN bleiben erhalten [00-kern.js:191].
- Feste Blöcke: Tabelle `{typ:'tabelle', zeilen, spalten, kopfzeilen}` [10-editor.js:52–74, 386–416], Bild `{typ:'bild', medienId, b, v}` [06-modell.js:274–276], Verzeichnis [07-dossier.js:166–179], Kasten, Lernpfad-Baustein `typ:'lp'` [07-dossier.js:26–33; 59-lernpfad.js:77–82].
- **Das DOM ist beim Tippen die Quelle:** `E.syncAusDom` liest jeden Rahmen der schmutzigen Seiten mit `leseRahmen` zurück und schreibt `rahmen.bloecke = neu` [10-editor.js:417–470, 484–509]; Tippen meldet nach 400 ms [10-editor.js:889–900].
- Zugriffe auf `.bloecke`: **316 Stellen in rund 40 Dateien**, davon **85 schreibend** in 27 Dateien [gemessen: grep]. Schlüsselstellen: `LW.block`, `LW.alleBloecke` [00-kern.js:270–284], `D.jederBlock` [07-dossier.js:10–16].

### 1.5 Formatvorlagen `vorlage`
`{ id, name, art:'absatz', schrift, groesse, fett, kursiv, farbe, zeilenhoehe, davor, danach, ebene, fest }` [06-modell.js:192–196]; optional (Runde 3) `ausrichtung, flaeche, linieUnten/Oben/Links, innen, einzugLinks/Rechts/Erste, versal, laufweite, unterstrichen, nummer` [06-modell.js:405–428, 368]. Neun eingebaute [06-modell.js:197–212].
- Darstellung als CSS je Vorlage `[data-vorlage="id"]{…}` [06-modell.js:491–515].
- **Fehlt:** `basedOn`, Zeichenvorlagen, XOR, Abweichung «+», «Neu definieren» [GRUNDLAGEN.md:92]. Folgevorlage ist fest: Nach Enter in einer Überschrift im Hauptrahmen wird der leere neue Absatz «standard» [10-editor.js:874–879].
- Das Menüband ändert Schrift, Grösse, Farbe, Zeilenabstand **der Vorlage**, nicht des Textes [12-text.js:177–182, 233–259].

### 1.6 Rückgängig
- `LW.aendern(titel, fn, opt)` [00-kern.js:354–408]: Vorher-Abbild, `fn(doc)`, Nachher-Abbild; Abbild = **Kopf** (alles ausser `seiten`, als JSON) plus **je Seite ein JSON** [00-kern.js:327–336]. Nur geänderte Seiten kommen in den Schritt; `opt.seiten` beschränkt die Aufnahme [00-kern.js:365, 375–386].
- Höchstens 200 Schritte [00-kern.js:298]; Tippen wird zusammengefasst (Pause < 1 s, Schritt < 3 s, genau eine Seite, Kopf unverändert) [00-kern.js:299, 391–395]; `opt.anhaengen` hängt eine Folgeänderung an den letzten Schritt [00-kern.js:361–363, 396–399]; Fehler in `fn` stellt den Vorher-Stand her [00-kern.js:366–373].
- Wiederherstellen: `setze` ersetzt Seiten per `JSON.parse` [00-kern.js:337–353]. Schreibmarke nach Rückgängig nur bei einer Seite ohne Kopf [00-kern.js:301–326, 427–428].
- Befehle: `LW.befehl(id, def)` mit `aktiv()`, `ausfuehren()` [00-kern.js:446–454]. 134 Aufrufe von `LW.aendern(` in 48 Dateien [gemessen: grep].

### 1.7 Speicherung
- Konto-Datenbank, je Eintrag höchstens 190 000 Bytes [04-ablage.js:5]. Ein Dokument = Kopf-Eintrag `d-<id>` plus Teile `d-<id>-g<gen>-t<i>` [04-ablage.js:125–126, 261–263].
- Teile entstehen an **Seitengrenzen**: Kopf-JSON ohne Seiten, je Seite ein Stück, Rest [04-ablage.js:128–159]; unveränderte Teile werden per Fingerabdruck nicht neu geschrieben [04-ablage.js:252–257].
- Laden: `LW.migriere(JSON.parse(…))` [04-ablage.js:233]; neuere Version als der Code kennt → `doc.nurLesen = true` [06-modell.js:304–307]. Kopf trägt `v: doc.v` [04-ablage.js:261].

### 1.8 Lernpfad, Präsentation, Master, Abschnitte (Ist)
- Lernpfad-Seite: `layout 'text'`, `lp: {…}`, **ein** Hauptrahmen 0/0/210/297 mit Blöcken `typ 'lp'` [59-lernpfad.js:74–86]; Überlauf wird dort nicht gemessen [10-editor.js:570].
- Präsentation: Layouts als Daten `LW.LAYOUTS` mit Platzhaltern in mm [06-modell.js:12–29]; `LW.layoutAnwenden` ordnet Platzhalter nach `platzhalter`-Id, dann nach Rolle zu [06-modell.js:111–133].
- Master: einer, vereinfachte Form «von David genehmigt: kein eigener Master je Layout, keine eigene Master-Ansicht» [67-master.js:2–4].
- Abschnitt: nur `seite.abschnitt === true` für die Zählung [07-dossier.js:54–60]. Kopf/Fuss gelten für das ganze Dokument [07-dossier.js:139–166].

### 1.9 Laufzeit-Stand des Browsers (Belege für Entscheid d)
- CSS `:has()` ist schon in Gebrauch [gelesen 40-seite.css:23]; `Object.assign` [06-modell.js:263]; `requestIdleCallback` mit Ersatz [10-editor.js:643].
- ES2015-Syntax (Pfeile) steckt in 7 Dateien, u. a. 59-lp-zeichner.js (125×), 80-pruefregeln-lp.js (70×), 00b-zitat-einfuegen.js (49×) [gemessen: grep `=>`].
- `pruefen.sh` prüft mit `node --check` [gelesen pruefen.sh:5].

---

## 2. Zielmodell

### 2.1 Leitsätze (mit Herkunft)
1. **Text gehört der Story, nicht dem Rahmen.** Word: jedes Textfeld eine Story, Kette = Text einmal in der ersten Form [F022–F024, F089, F506; recherche.md:127, 168–175]. InDesign: Story mit 1..n Behältern, Übersatz gehört zur Story [F254–F258, F507]. Scribus: Text gehört der Kette, Rahmen kennt nur Anfang und Ende [F508; 08-scribus.md:22–23].
2. **Eine Wahrheit für die Kette:** Reihenfolge als Liste an der Story, nicht als Doppelzeiger an den Rahmen [03-indesign.md:126 «eine einzige Wahrheit, keine Doppelzeiger»].
3. **Layout wird nicht gespeichert**, nur Text, Lage und Regeln [F053; recherche.md:145]. Die Verteilung des Texts auf die Rahmen ist ein Rechenergebnis im Speicher.
4. **Absatz = HTML-Zeichenkette bleibt**; ein Lauf ist ein `<span>` darin [03-indesign.md:128 «Absatzweise HTML-Speicherung bleibt tauglich»; 00-kern.js:124–191]. Ein Lauf-Array wie in OOXML ist nicht nötig, um Zeichenvorlagen und direkte Formatierung zu tragen.
5. **Stile als reine Auflösefunktion** Standards → Absatzvorlage (basiert-auf-Kette von der Wurzel) → Zeichenvorlage → direkt, mit XOR für Fett/Kursiv [F043–F047, F529; recherche.md:136–137].
6. **Abwärtsverträglich bei den Lesern:** 316 Lesestellen von `rahmen.bloecke` lesen weiter, ohne Umbau (siehe Entscheid S in 3.6).
7. **Seiten-, Ebenen-, Muster- und Gruppenangaben sind Merkmale an bestehenden Objekten**, keine neuen Behälter, damit `seite.rahmen` die eine Liste bleibt, über die Auswahl, Stapelfolge, Exporte und Index laufen [13-objekte.js:3, 70–74; 07-dossier.js:10–16].

### 2.2 Datenstruktur (JSON-Skizze, Modell v3)
Neu = mit `// K-..` markiert. Alles andere wie heute.

```js
doc = {
  v: 3,                       // K-01d: 3 nur, wenn ein v3-Merkmal benutzt wird, sonst bleibt 2
  id, titel, art: 'dokument' | 'praesentation', sprache, erstellt, geaendert,
  format: { b, h }, raender: { o, r, u, l },          // Vorgaben; je Abschnitt überschreibbar (K-13)
  fluss: 'an' | 'aus',        // K-03: automatischer Textfluss im Hauptrahmen; neue Dokumente 'an', bestehende 'aus'

  /* K-01: nur verkettete oder fliessende Texte haben eine Story. Ein einzelner Rahmen behält rahmen.bloecke (implizite Story). */
  stories: {
    st_1: {
      id: 'st_1',
      art: 'haupt' | 'text',  // 'haupt' = Fliesstext der Seiten (K-03), 'text' = verkettete freie Rahmen (K-02)
      rahmen: ['r_a', 'r_b'], // Kettenfolge = einzige Wahrheit; next/previous wird daraus abgeleitet
      bloecke: [ /* Absätze, Tabellen, feste Blöcke wie heute */ ]
    }
  },

  vorlagen: {
    standard: { id, name, art: 'absatz', basis: null, folge: null, /* Werte wie heute */ },
    u1:       { id, name, art: 'absatz', basis: 'standard', folge: 'standard',      // K-05
                umbruch: { keepNext: true, keepLines: true, seiteVorher: false, witwen: 2, waisen: 2 } }, // K-04
    betont:   { id, name, art: 'zeichen', basis: null, fett: true }                // K-05: Zeichenvorlage
  },

  ebenen: [ { id: 'e_1', name: 'Ebene 1', sichtbar: true, gesperrt: false, druck: true } ],  // K-08, hinten zuerst

  master: { hintergrund, elemente: [] },              // bleibt: «Standardmuster» (Kompatibilität)
  muster: {                                           // K-09: weitere Muster
    m_b: { id, name: 'B-Muster', basis: null | 'standard' | 'm_x', hintergrund, elemente: [ rahmen ], layouts: { … } }
  },

  raster: { an: false, abstand: 5, einrasten: false },                       // K-10 (mm)
  grundlinien: { an: false, abstand: 14, start: 20, einrasten: false },     // K-10 (pt, mm)

  seiten: [ {
    id, layout, notizen, lp, fassung, animationen, aufnahme, ohneMaster,
    abschnitt: true,          // bleibt lesbar (heute); in Flussdokumenten ersetzt durch block.abschnitt (K-13)
    muster: 'm_b',            // K-09: fehlt = 'standard' (doc.master)
    hilfslinien: [ { id, achse: 'x' | 'y', pos: 40, ebene: 'e_1' } ],     // K-10 (mm)
    gruppen: { g_1: { id, eltern: null, drehung: 0, spiegelH: false, spiegelV: false } },   // K-11
    rahmen: [ {
      id, typ, rolle, platzhalter, x, y, b, h, drehung, stil, link, fassung, gesperrt,
      gruppe: 'g_1',          // bleibt: Mitglied einer Gruppe (Seitenkoordinaten)
      ebene: 'e_1',           // K-08: fehlt = erste Ebene
      spiegelH: false, spiegelV: false,                 // K-11 (Bild, Form)
      story: 'st_1',          // K-01: fehlt = implizite Story (rahmen.bloecke)
      bloecke: [],            // implizite Story; bei story gesetzt: nur Ansicht (nicht gespeichert)
      spalten: { n: 1, abstand: 5 },                    // offen (nicht in Welle K, siehe 6)
      umfluss: { art: 'keiner' | 'rechteck' | 'oben-unten' | 'kontur', abstand: [2, 2, 2, 2], seite: 'beide' },  // K-07
      umflussIgnorieren: false,                         // K-07, am Textrahmen
      autofit: 'aus' | 'text' | 'form',                 // K-12
      vonMuster: 'mElemId', eigen: ['x', 'y']           // K-09: überschriebene Kopie eines Musterobjekts
    } ]
  } ]
};

/* Absatz (Block), Erweiterungen */
block = {
  id, typ: 'absatz', vorlage, html, liste, ausrichtung, zeilenhoehe, fassung,
  umbruch: { seiteVorher: true },     // K-04: direkte Umbruchregel (überschreibt die Vorlage)
  abschnitt: {                        // K-13: beginnt hier einen Abschnitt (nur Hauptstory)
    raender, kopf: null | { links, mitte, rechts }, fuss: null | {…},   // null = erbt vom vorigen Abschnitt
    ersteAnders, geradeAnders, kopfGerade, fussGerade, nummerStart, muster
  }
};
/* Lauf im html: <span data-zv="betont">…</span> = Zeichenvorlage (K-05); <span data-fmt="1" style="…"> = direkt (heute) */

/* Nur im Speicher (nie gespeichert): Ergebnis des Verteilens */
LW.fluss.stand = { st_1: { teile: { r_a: [0, 7], r_b: [7, 12] }, uebersatz: 2, gemessen: 1732… } };
```

### 2.3 Begründung der Kernpunkte
- **Story nur bei Bedarf** (statt für jeden Rahmen): Bestehende Dokumente bleiben Byte für Byte gleich, solange niemand verkettet oder den Fluss einschaltet. InDesign hat auch für einen einzelnen Rahmen eine Story [03-indesign.md:45, nur Forum], aber das ist eine Sichtweise: `LW.story.von(doc, r)` liefert für beide Fälle dieselbe Schnittstelle.
- **`story.rahmen` statt `next/prev` am Rahmen:** IDML/Scribus speichern Vorwärtsverweise je Rahmen [08-scribus.md:67, 74], Word die Folge `seq` [F089]. Beides lässt sich beim Export aus der Liste erzeugen (X-01); eine Liste kann nicht in sich widersprüchlich werden.
- **Übersatz am letzten Rahmen:** Nur der letzte Rahmen kann übersetzt sein [F258; 08-scribus.md:35]. Der übersetzte Text bleibt Teil der Story und erscheint in der Ansicht des letzten Rahmens (versteckt), damit alle Leser (Index, Exporte, Suche) ihn weiter sehen. So geht beim Export kein Text verloren.
- **Seiten bleiben Behälter mit eigener Identität**, auch im Fluss: Sie tragen freie Objekte, Notizen, Hilfslinien. Der Fluss legt nur Seiten an, die sonst nichts tragen, und entfernt nur solche [F285; 03-indesign.md:66 «Delete Empty Pages … nur wenn … einziges Objekt»].
- **Abschnitt als Marke am Absatz** wie Word [F515; recherche.md:129], aber am **ersten** statt am letzten Absatz, weil der Fluss Seiten neu bildet und eine Angabe an einer Seite mit der Seite verloren ginge (Begründung in 3.6, Entscheid A).
- **Gruppe flach mit Datensatz** statt verschachtelter Kinderliste: Die Kinder bleiben in `seite.rahmen` (Stapelfolge, Auswahl, alle Leser). Das ECMA-Modell `off/ext/chOff/chExt` [F516; 02-powerpoint.md:41] wird beim PowerPoint-Export daraus berechnet (X-02).

### 2.4 Abbildung der drei Dokumentarten

| | Normales Dokument | Präsentation | Lernpfad-Seite |
|---|---|---|---|
| Hauptrahmen | `rolle 'haupt'` je Seite; mit `doc.fluss 'an'` alle Hauptrahmen eines Abschnitts = Kette einer Story `art 'haupt'` | keiner | ein Hauptrahmen 0/0/210/297 mit Blöcken `typ 'lp'` [59-lernpfad.js:85] |
| Fluss über Seiten (K-03) | ja, Seiten entstehen und verschwinden | nein (Folie ist feste Fläche [F504]) | nein, `seite.lp` schliesst den Fluss aus |
| Verkettete freie Rahmen (K-02) | ja | ja (wie InDesign; PowerPoint kennt es nicht, Export X-02 löst die Kette in Einzeltexte auf) | nein |
| Überlauf | Übersatz der Story, rotes Plus; bei Fluss neue Seite | AutoFit (K-12) oder Übersatz-Hinweis | Hinweis (M-05), keine Verteilung |
| Formatvorlagen mit Kaskade (K-05) | ja | ja | nein; Lernpfad-Bausteine haben eigene Gestaltung (eigenes CSS `lw-lp-css`, 10-editor.js:241–244) [vermutet: Kaskade wirkt nicht auf `lp`-Blöcke] |
| Muster (K-09) | ja (z. B. Kopf-/Fussgrafik, Randleiste) | Folienmaster = `doc.master` plus weitere | nein |
| Abschnitte (K-13) | ja | nein (PowerPoint-Abschnitte sind etwas anderes) | nein |
| Ebenen (K-08), Hilfslinien (K-10), Gruppen (K-11) | ja | ja | nur auf «Frei gestalten»-Seiten (49-lp-frei.js:506–516 legt Formen und Bilder an) [vermutet: dort sinnvoll] |

---

## 3. Entscheide (Empfehlung, Begründung, Alternativen)

### 3.1 (a) Fluss: ganze Absätze oder zeilenweise
**Empfehlung: in zwei Stufen. Stufe 1 (K-02, K-03) ganze Absätze; Stufe 2 (K-04b) zeilenweise über ein «Fenster», nachdem ein Probelauf (Spike) es bestätigt hat.**
- Für Stufe 1 spricht: Jeder Block liegt genau in einem Rahmen, also sehen alle 316 Lesestellen jeden Block genau einmal [1.4]. Gemessen wird wie heute schon bei «Rest auf neue Seite» über `offsetTop + offsetHeight > clientHeight` [10-editor.js:685]. Teilbericht 03 schlägt für eine erste Fassung genau das vor [03-indesign.md:129].
- Gegen Stufe 1 allein: Word teilt den Absatz zeilenweise [gemessen laut GRUNDLAGEN.md:45]; Witwen/Waisen ergeben erst mit Zeilenteilung Sinn [F048]. Ein langer Absatz am Seitenende lässt in Stufe 1 eine Lücke.
- Stufe 2, Fenster-Technik [vermutet, nicht ausprobiert]: Der Absatz bleibt **ein** Block im ersten Rahmen; dieser zeigt ihn bis zu einer Zeilengrenze (Höhe aus `Range.getClientRects()`, abgeschnitten); der Folgerahmen zeigt eine nicht beschreibbare Kopie, um die gezeigte Höhe nach oben verschoben. Daten und Block-Id bleiben ganz. Risiko: Schreiben im zweiten Teil (Schreibmarke müsste in den ersten Rahmen, der dort abgeschnitten ist). Deshalb erst Spike.
- Alternativen: (1) Absatz in zwei Blöcke teilen mit Fortsetzungsmarke: bricht Block-Ids, Verweise, Fussnoten, Animationen [06-modell.js:258–268; 07-dossier.js:65–97]; nicht empfohlen. (2) Eigene Zeilenberechnung mit Canvas `measureText` wie canvas-editor/eigenpal [07-docx-editoren.md:25, 36]: genau, aber das ist ein eigener Satz-Motor und verlangt Entscheid (b) «versteckte Eingabefläche»; nicht empfohlen.

### 3.2 (b) Bearbeitung über eine Kette: contenteditable je Rahmen oder versteckte Eingabefläche
**Empfehlung: contenteditable je Rahmen bleibt.** Übergänge an der Rahmengrenze übernehmen Befehle.
- Begründung: Der ganze Editor ruht darauf: Zurücklesen [10-editor.js:417–470], Auswahl über Block-Id und Textstelle, die dokumentweit sucht und darum auch über Rahmen hinweg trägt [10-editor.js:279–299], IME-Schutz (`komponiert`) [10-editor.js:354, 897, 949–950], Tastenhaken `E.taste(fn)` [10-editor.js:806–807, 838–841]. Teilbericht 07 empfiehlt: «Ihr contenteditable bleibt» [07-docx-editoren.md:68]. Der Auftrag verlangt: «Ersetze nichts ohne Begründung» [NOTIZ-Hybrid-Editor.md:91–92].
- Was es kostet: Eine Markierung kann in Stufe 1 nicht über zwei Rahmen reichen (zwei getrennte Eingabeflächen). Pfeiltasten, Rückschritt und Entfernen an der Grenze, «Alles auswählen» in der Kette müssen eigens gebaut werden (K-02d).
- Alternativen: (1) versteckte Eingabefläche (textarea) wie canvas-editor [07-docx-editoren.md:28]: eigene Schreibmarke, eigene Markierung, eigenes IME, eigene Darstellung; heisst den Editorkern neu schreiben; nicht empfohlen. (2) Ein gemeinsames contenteditable um alle Seiten: Markierung über Rahmen ginge, aber der Browser würde beim Löschen über Rahmengrenzen die Rahmen-Elemente zusammenführen [vermutet]; nicht empfohlen.

### 3.3 (c) Rückgängig: ganz auf Befehle oder Hybrid
**Empfehlung: Hybrid.** Die Abbild-Mechanik bleibt und wird erweitert: (1) neue Einheit «Story» neben «Seite» und «Kopf» (K-01c), (2) `LW.transaktion` bündelt mehrere `LW.aendern` zu einem Schritt, verschachtelbar (K-06a), (3) Auswahl vorher/nachher im Schritt (K-06b).
- Begründung: 134 Aufrufe von `LW.aendern` in 48 Dateien [gemessen]. Für «ganz auf Befehle» bräuchte jeder eine Umkehr-Operation. Das Abbild nur der geänderten Teile ist das canvas-editor-Muster [F465; 07-docx-editoren.md:27]; Transaktion = ein Verlaufseintrag ist das eigenpal- und InDesign-Muster [F461, F527; 03-indesign.md:84]. Beides verträgt sich mit dem Bestand.
- Grenze: Speicher wächst mit grossen Stories (eine Hauptstory ist der ganze Fliesstext). Gegenmittel in K-06b: Tipp-Zusammenfassung je Story; später Absatz-Teilabbild (offen).
- Alternative: ganz auf Befehle mit Umkehr (Scribus-Zustandsobjekte [08-scribus.md:52–55]). Sauberer, aber Umbau aller 134 Stellen; nicht in Welle K.

### 3.4 (d) Zielbrowser und ES-Stand
**Empfehlung: Schreibweise der neuen Kernmodule weiter ES5 (`var`, `function`), Laufzeit-Funktionen moderner Browser erlaubt** (Object.assign, Promise, ResizeObserver, requestIdleCallback mit Ersatz, `Range.getClientRects`, CSS `:has()`, `shape-outside`). Ziel: aktuelles Safari auf Davids Mac und aktuelle Chromium-Browser.
- Begründung: Der Bestand nutzt diese Funktionen schon [1.9]; `:has()` läuft nur in neueren Browsern [vermutet: Safari ab 15.4, Chrome ab 105, Firefox ab 121, aus Vorwissen]. Einheitliche ES5-Schreibweise hält den Kern lesbar wie heute und passt zu `node --check` [pruefen.sh:5]. `Object.defineProperty` (für die Ansicht in K-01b) ist ES5.
- Alternativen: (1) ES2015-Syntax überall erlauben: bricht den Stil der Kernmodule, bringt für Welle K nichts Nötiges. (2) strenges ES5 auch zur Laufzeit: ist heute schon nicht erfüllt [1.9].
- Offen für David: Welche Mindestversion von Safari gilt? (Frage 8 aus recherche.md:526.)

### 3.5 (e) Bleibt, umgebaut, ersetzt (je heutiger Datei)

| Datei | Urteil | Was und warum |
|---|---|---|
| 00-kern.js | **umgebaut** | Rückgängig: Einheit Story (aufnahme/setze 327–353), Transaktion, Ansicht nach `setze` neu anbringen; `LW.block`/`LW.alleBloecke` bleiben (lesen über Ansicht) |
| 04-ablage.js | **bleibt** (klein angepasst in X-06) | Teile je Seite bleiben; Stories liegen im Kopfstück und werden bei Übergrösse wie heute zerlegt [04-ablage.js:152]; eigene Story-Teile erst X-06 |
| 06-modell.js | **umgebaut** | `migriere` für v3, `vorlagenCss` aus aufgelösten Vorlagen und mit `--lw-fs` (AutoFit), Zeichenvorlagen-CSS; Layouts, Farben, Listen bleiben |
| 07-dossier.js | **bleibt**, Abschnitte umgebaut | Index läuft weiter über `D.jederBlock` (Ansicht); Abschnittszählung liest künftig `LW.abschnitte(doc)` (K-13) |
| 10-editor.js | **umgebaut, nicht ersetzt** | contenteditable bleibt; neu: Ausnahme für Umfluss-Platzhalter in `ordneRahmen`/`leseRahmen`, Haken nach `syncAusDom` für den Fluss, Überlaufmessung je Story, Folgevorlage statt fester Regel (874–879), «Rest auf neue Seite» im Fluss |
| 11-seiten.js | **bleibt**, angepasst | Duplizieren und Löschen von Seiten in Flussdokumenten (273–296) |
| 12-text.js | **bleibt**, erweitert | Vorlagenwerte über die Auflösung lesen; Dialog «Formatvorlagen» bekommt Basis, Folge, Art (gemeinsam mit O-04) |
| 13-objekte.js | **bleibt**, erweitert (belegt!) | Rastquellen für Hilfslinien (K-10a), Gruppendrehung/-skalierung (K-11b) |
| 13b-fuehrungslinien.js | **bleibt** | Rechenlogik für Abstände; Quelle für Einrasten |
| 47-direktformat.js | **bleibt** | `data-fmt` ist der direkte Lauf; «Direkte Formatierung entfernen» (138) dient als «Abweichungen löschen» |
| 63-ausrichten.js | **bleibt** | rechnet über `O.einheiten` (Gruppen als Einheit) |
| 67-master.js | **umgebaut** | `doc.master` bleibt Standardmuster; weitere Muster und Überschreiben neu; Musteransicht nur nach Entscheid (K-09c) |
| 51-kopffuss.js | **umgebaut** (K-13b) | Kopf/Fuss je Abschnitt mit Vererbung |
| 79-lineal.js | **umgebaut** (O-05, K-10b) | heute nur Anzeige [79-lineal.js:1–7] |
| **neu** 06b-story.js | | Story-Schnittstelle, Ansicht, Verketten (K-01, K-02a) |
| **neu** 06c-kaskade.js | | Auflösung der Vorlagen (K-05) |
| **neu** 10d-fluss.js | | Verteilen, Übersatz, Seiten anlegen (K-02b, K-03, K-04) |
| **neu** 13d-ketten.js | | Ports, Verketten mit der Maus, Tasten an der Grenze (K-02c, K-02d) |
| **neu** 13e-umfluss.js, 13f-ebenen.js, 13g-hilfslinien.js, 67b-muster.js, 12b-autofit.js | | je ein K-Schritt |
| **ersetzt** | | keine Datei. Ersetzt werden nur drei Regeln: feste Folgevorlage (10-editor.js:874–879), «Rest auf neue Seite» in Flussdokumenten (10-editor.js:677–695), Seitenzählung über `seite.abschnitt` in Flussdokumenten |

### 3.6 Weitere Entscheide, die der Bau braucht
- **S, Ort der Story-Blöcke.** Empfehlung: `doc.stories[id].bloecke` ist die Wahrheit; `rahmen.bloecke` ist bei verketteten Rahmen eine **Ansicht** (Getter/Setter, nicht aufzählbar, also nie in JSON, nie im Abbild, nie gespeichert). Der Getter gibt ein **eingefrorenes** Array zurück: Eine vergessene Schreibstelle (`push`, `splice`) wirft dann einen Fehler, `LW.aendern` stellt den Vorher-Stand her [00-kern.js:366–373] und meldet es, statt still Text zu verlieren. Alternativen: (1) Text bleibt in den Rahmen, Story nur als Liste (Verteilung gespeichert): billig, aber ein Neuverteilen schreibt viele Seiten und das Abbild jedes Tippschritts wüchse [00-kern.js:391–395 fasst nur bei einer Seite zusammen]; (2) Story ohne Ansicht, alle 316 Leser umbauen: rein, aber riesig.
- **A, Ort der Abschnittsangaben.** Empfehlung: Marke am ersten Absatz des Abschnitts (`block.abschnitt`), `seite.abschnitt === true` bleibt in Dokumenten ohne Fluss gültig. Alternative: Angaben an der Seite (heute): geht im Fluss verloren, wenn der Fluss die Seite entfernt.
- **B, bestehende Dokumente und der Fluss.** Empfehlung: Bestehende Dokumente öffnen mit `fluss 'aus'` und sehen aus wie heute. Der Befehl «Textfluss einschalten» setzt an jeden ersten Absatz ab Seite 2 «Seitenumbruch davor», damit jede Seite dort beginnt, wo sie heute beginnt; nur übervolle Seiten bekommen eine Folgeseite. Dazu ein Bericht («3 Seiten waren zu voll, 3 neue Seiten»). David entscheidet, ob neue Dokumente den Fluss sofort an haben.
- **M, Musteransicht.** Mehrere Muster mit Bearbeiten verlangen eine Musteransicht. Das weicht von der **genehmigten Vereinfachung** «keine eigene Master-Ansicht» ab [67-master.js:4]. Deshalb ist K-09c ein eigener Schritt und braucht Davids Ja.
- **G, Gruppen.** Empfehlung flach mit `seite.gruppen` (2.3). Alternative verschachtelt `typ 'gruppe'` mit `kinder`: würde Auswahl, `O.finde` (nur oberste Ebene, 13-objekte.js:70–74), Stapelfolge, Ebenen und alle Leser treffen.

---

## 4. Bauschritte K-01 bis K-13

Für alle Schritte gilt (aus NOTIZ-Hybrid-Editor.md:153–158): vor dem ersten Schritt Sicherung; nach jedem Schritt `sh pruefen.sh`, Prüfung auf eigener Testkopie (eigener Port, z. B. `sh werkzeuge/testserver.sh 8841 8843`), Probe von Rückgängig und von bestehenden Dokumenten, Bericht, Halt. Logik-Tests nach dem Muster `material-bau/werkzeug/test-objekte.js` (Node, Attrappen, kein DOM) [gelesen test-objekte.js:1–10]. «Bestehende Dokumente» heisst immer: Testkopien, nie Davids Artifact.
Commit-Texte sind Vorschläge; die Zuschreibungszeile der Sitzung kommt dazu.

### K-01 Story-Modell (Text getrennt von Rahmen) + Migration
Gesamtgrösse L, deshalb geteilt in K-01a bis K-01e.

#### K-01a Story-Schnittstelle ohne Verhaltensänderung
- Quelle: F022–F024, F254–F257, F334, F467, F507, F508; GRUNDLAGEN.md:92 («Fehlt: Story-Modell»).
- Dateien: Neu `src/js/06b-story.js` (+ REIHENFOLGE.json direkt nach `js/06-modell.js`); Neu `material-bau/werkzeug/test-story.js`.
- Hängt ab von: nichts. Konflikt-Dateien mit: REIHENFOLGE.json (alle Schritte mit neuen Dateien: nacheinander eintragen).
- Schnittstellen liefert: `LW.story.von(doc, rahmen)` → `{ id|null, bloecke, rahmen: [ids] }`; `LW.story.alle(doc)`; `LW.story.rahmenListe(doc, storyId)` → `[{ rahmen, seite, si }]` in Kettenfolge; `LW.story.ist(doc, rahmen)`; `LW.braucheV3(doc)` (true, sobald `doc.stories` nicht leer ist; später auch Ebenen, Muster …).
- Schritte:
  - [ ] Prüffall: In der Konsole der Testkopie `LW.story` → `undefined` (heute fehlt es) [vermutet bis zum Nachsehen].
  - [ ] Umsetzung:
    ```js
    /* == 06b-story.js: Story-Modell (K-01). Text eines verketteten oder fliessenden Textes liegt in doc.stories[id].bloecke.
       Ein einzelner Rahmen ohne story ist seine eigene (implizite) Story: rahmen.bloecke. == */
    (function () {
      'use strict';
      var LW = window.LW, S = LW.story = {};
      S.ist = function (doc, r) { return !!(r && r.story && doc && doc.stories && doc.stories[r.story]); };
      S.von = function (doc, r) {
        if (S.ist(doc, r)) { var st = doc.stories[r.story]; return { id: st.id, bloecke: st.bloecke, rahmen: st.rahmen.slice() }; }
        return { id: null, bloecke: (r && r.bloecke) || [], rahmen: r ? [r.id] : [] };
      };
      S.rahmenListe = function (doc, id) {
        var st = doc.stories && doc.stories[id], wo = {};
        if (!st) return [];
        doc.seiten.forEach(function (s, si) { s.rahmen.forEach(function (r) { wo[r.id] = { rahmen: r, seite: s, si: si }; }); });
        return st.rahmen.map(function (rid) { return wo[rid]; }).filter(Boolean);
      };
      LW.braucheV3 = function (doc) { return !!(doc && doc.stories && Object.keys(doc.stories).length); };
    })();
    ```
  - [ ] Test `node material-bau/werkzeug/test-story.js`: implizite Story, Story mit zwei Rahmen auf zwei Seiten, fehlender Rahmen in `story.rahmen` wird übersprungen.
  - [ ] Browser: Testkopie öffnen, ein bestehendes Dokument und eine Präsentation öffnen, tippen, speichern, neu laden: alles wie vorher (keine Story entsteht).
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-01a: Story-Schnittstelle (06b-story.js), noch ohne Wirkung»
- Rückweg: Datei und Eintrag in REIHENFOLGE.json entfernen; nichts sonst hängt daran.
- Grösse: S. Modell: Sonnet.
- Offen: keine.

#### K-01b Ansicht `rahmen.bloecke` für verkettete Rahmen
- Quelle: Entscheid S (3.6); 316 Lese- und 85 Schreibstellen [gemessen].
- Dateien: Ändern `src/js/06b-story.js`; Ändern `src/js/00-kern.js:337–353` (`setze`: nach dem Zurückholen `LW.story.ansichtAnbringen(doc)`); Ändern `src/js/06-modell.js:304–326` (`migriere`: am Ende `LW.story.ansichtAnbringen(doc)`, falls vorhanden).
- Hängt ab von: K-01a. Konflikt-Dateien mit: K-01c, K-01d, K-06 (00-kern.js); K-05a, K-12a (06-modell.js).
- Schnittstellen liefert: `LW.story.ansichtAnbringen(doc)`, `LW.story.anteil(doc, rahmen)` (eingefrorenes Array), Setter `rahmen.bloecke = neu` ersetzt den Anteil des Rahmens in der Story; nutzt `LW.fluss.stand` (bis K-02b: ganzer Text im ersten Rahmen).
- Schritte:
  - [ ] Prüffall (Node-Test zuerst rot): Dokument mit `stories.st_1` und zwei Rahmen; `JSON.stringify(seite)` darf keine Blöcke der Story enthalten; `r1.bloecke.push(x)` muss werfen; `r1.bloecke = [neu]` muss in `story.bloecke` landen.
  - [ ] Umsetzung:
    ```js
    S.anteil = function (doc, r) {
      var st = doc.stories[r.story], t = LW.fluss && LW.fluss.teil(st.id, r.id), n = st.bloecke.length;
      var von, bis;
      if (t) { von = t[0]; bis = t[1]; }
      else if (st.rahmen[0] === r.id) { von = 0; bis = n; }        // vor dem ersten Verteilen: alles im ersten Rahmen
      else { von = n; bis = n; }
      if (st.rahmen[st.rahmen.length - 1] === r.id) bis = n;       // Übersatz gehört zur Ansicht des letzten Rahmens
      return Object.freeze(st.bloecke.slice(von, bis));
    };
    function ersetzeAnteil(doc, r, neu) {
      var st = doc.stories[r.story], alt = S.anteil(doc, r), von = st.bloecke.indexOf(alt[0]);
      if (von < 0) von = LW.fluss && LW.fluss.teil(st.id, r.id) ? LW.fluss.teil(st.id, r.id)[0] : st.bloecke.length;
      Array.prototype.splice.apply(st.bloecke, [von, alt.length].concat(neu));
      if (LW.fluss) LW.fluss.ungueltig(st.id, r.id);
    }
    S.ansichtAnbringen = function (doc) {
      (doc.seiten || []).forEach(function (s) { (s.rahmen || []).forEach(function (r) {
        if (!S.ist(doc, r)) return;
        delete r.bloecke;   // gespeicherte Altlast (sollte es nicht geben)
        Object.defineProperty(r, 'bloecke', { configurable: true, enumerable: false,
          get: function () { return S.anteil(doc, r); }, set: function (neu) { ersetzeAnteil(doc, r, neu); } });
      }); });
    };
    ```
  - [ ] Anbringen auch nach jedem Klonen von Seiten/Rahmen: `kopieMitNeuenIds` [11-seiten.js:273–281], `L.klone` [13-objekte.js:201–207]. Dort heisst die Regel bis K-02a: Kopie eines verketteten Rahmens wird ein **unverketteter** Rahmen mit einer Kopie seiner sichtbaren Blöcke (sonst hätte die Kopie keine Blöcke). 13-objekte.js ist belegt (0.4): dort nur nach Freigabe; bis dahin fängt 06b-story.js den Fall in `ansichtAnbringen` ab (Rahmen mit `story`, aber nicht in `story.rahmen` → `story` löschen, `bloecke = []` und Hinweis in der Konsole) [vermutet ausreichend].
  - [ ] Browser: Mit einem in der Konsole gebauten Testdokument (zwei Rahmen, eine Story) tippen, Rückgängig, Wiederholen, speichern, neu laden: Text bleibt, nichts doppelt. Bestehende Dokumente: unverändert.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-01b: rahmen.bloecke als Ansicht der Story (nicht gespeichert, eingefroren)»
- Rückweg: Commit zurücknehmen; Dokumente ohne `stories` sind nicht betroffen. Dokumente mit Story aus Tests: mit «als v2 sichern» (K-01d) zurückwandeln.
- Grösse: M. Modell: Opus.
- Offen: Leistung des Getters bei sehr vielen Lesern in einer Schleife (jeder Zugriff schneidet neu) [vermutet unkritisch, messen mit werkzeuge/profil.js].

#### K-01c Rückgängig mit Einheit «Story»
- Quelle: F461, F465, F527; 1.6.
- Dateien: Ändern `src/js/00-kern.js:327–353` (`aufnahme`, `setze`), `:354–408` (`LW.aendern`: betroffene Stories zu `opt.seiten`), `:301–326` (`markeAusUnterschied` auch für Story-Einheit).
- Hängt ab von: K-01b. Konflikt-Dateien mit: K-06a, K-06b (00-kern.js), Sitzung, die STAND.md belegt.
- Schnittstellen liefert: Schritt `{ titel, seiten: {id: [vor, nach]}, stories: {id: [vor, nach]}, kopf }`.
- Schritte:
  - [ ] Prüffall: Node-Test: Ohne Änderung landet eine geänderte Story im Kopf-Abbild (`kopfAnders = true`), damit fällt die Tipp-Zusammenfassung aus [00-kern.js:392]. Test zeigt das (rot).
  - [ ] Umsetzung (Skizze):
    ```js
    function aufnahme(doc, nurSeiten) {
      var kopf = {};
      Object.keys(doc).forEach(function (k) { if (k !== 'seiten' && k !== 'stories' && k !== 'geaendert') kopf[k] = doc[k]; });
      kopf.reihenfolge = doc.seiten.map(function (s) { return s.id; });
      kopf.storyIds = Object.keys(doc.stories || {});
      var seiten = {}, stories = {}, nurSt = nurSeiten ? storiesDerSeiten(doc, nurSeiten) : null;
      doc.seiten.forEach(function (s) { if (!nurSeiten || nurSeiten.indexOf(s.id) >= 0) seiten[s.id] = JSON.stringify(s); });
      Object.keys(doc.stories || {}).forEach(function (id) { if (!nurSt || nurSt[id]) stories[id] = JSON.stringify(doc.stories[id]); });
      return { kopf: JSON.stringify(kopf), seiten: seiten, stories: stories };
    }
    ```
    `setze` stellt Stories wie Seiten her und ruft danach `LW.story.ansichtAnbringen(doc)`.
  - [ ] Browser: Testdokument mit Story; tippen in Rahmen 2, ⌘Z, ⇧⌘Z; zehn Wörter tippen gibt einen bis wenige Schritte (wie heute bei Einzelrahmen).
  - [ ] Bestehende Dokumente: Rückgängig von Tippen, Formatvorlage, Seite löschen wie vorher.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-01c: Rückgängig kennt Stories als eigene Einheit»
- Rückweg: Commit zurücknehmen (alte Schritte im Verlauf gehen beim Neuladen ohnehin verloren).
- Grösse: M. Modell: Opus.
- Offen: keine.

#### K-01d Speicherformat v3 nur bei Bedarf, Rückweg «als v2 sichern» (Zusammenspiel X-06)
- Quelle: 1.7; NOTIZ-Hybrid-Editor.md:146 («wie meine vorhandenen Dokumente erhalten bleiben»).
- Dateien: Ändern `src/js/06-modell.js:5` (`LW.MODELL_V = 3`), `:304–326` (`migriere`: v2 bleibt v2, solange `LW.braucheV3` falsch ist); Ändern `src/js/04-ablage.js:241–262` (vor dem Teilen `doc.v = LW.braucheV3(doc) ? 3 : 2`).
- Hängt ab von: K-01a, K-01b. Konflikt-Dateien mit: X-06 (gleiche Stellen: **X-06 und K-01d gemeinsam planen oder K-01d als Teil von X-06 bauen**).
- Schnittstellen liefert: `LW.alsV2(doc)` → Kopie ohne `stories`: jeder verkettete Rahmen bekommt seinen letzten sichtbaren Anteil als echte `bloecke`, der Übersatz kommt in den letzten Rahmen; `doc.v = 2`.
- Schritte:
  - [ ] Prüffall: Heute öffnet ein Code mit `MODELL_V 2` ein Dokument mit `v 3` nur lesend [06-modell.js:307] (so bleibt es, gewollt). Test: ein unverändertes v2-Dokument öffnen, speichern: `kopf.v` muss 2 bleiben.
  - [ ] Umsetzung: `migriere` setzt `doc.v` nicht mehr blind hoch [06-modell.js:324]; `A.speichern` setzt die Version aus `LW.braucheV3`. `LW.alsV2` in 06b-story.js.
  - [ ] Browser: (1) altes Dokument öffnen, ändern, speichern: im Kopf `v: 2` (Konsole `LW.ablage` / Datenbankeintrag ansehen). (2) Dokument mit Story speichern: `v: 3`. (3) «als v2 sichern» erzeugt ein neues Dokument, das die ältere Ausgabe (Sicherung `sicherung-20261128-0938/`) normal bearbeiten kann.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-01d: Modell v3 nur bei Bedarf; Rückweg als v2»
- Rückweg: `MODELL_V` auf 2 zurück; v3-Dokumente vorher mit `LW.alsV2` sichern.
- Grösse: M. Modell: Opus.
- Offen: Wo der Befehl «als v2 sichern» in der Oberfläche steht (Datei-Menü; X-06/O-02).

#### K-01e Schreibstellen prüfen
- Quelle: 85 Schreibstellen [gemessen: grep `bloecke.(push|splice|unshift|pop|shift)|bloecke =`].
- Dateien: nur lesen und Liste; Ändern nur dort, wo ein verketteter Rahmen erreicht werden kann. Bekannt: `src/js/10-editor.js:467` (Setter, passt), `:690` (`r.bloecke.splice(ab)`, wirft künftig: wird in K-03d ersetzt), `src/js/13-objekte.js:342` (setzt `[]` nur, wenn kein Array, passt).
- Hängt ab von: K-01b. Konflikt-Dateien mit: jeder Datei der Liste.
- Schritte:
  - [ ] Liste der 85 Stellen mit Urteil «baut neues Dokument» (Importe, harmlos) / «ändert bestehenden Rahmen» (prüfen) in den Bericht.
  - [ ] Je Stelle der zweiten Art: auf Setter (`r.bloecke = neu`) oder auf `LW.story.von(...).bloecke` umstellen.
  - [ ] Browser: alle Befehle der zweiten Art an einem verketteten Rahmen einmal ausführen; erwartet: entweder richtig oder Meldung, nie stiller Verlust.
  - [ ] Commit: «K-01e: Schreibstellen auf Story umgestellt»
- Rückweg: je Datei zurücknehmen.
- Grösse: M. Modell: Sonnet (Liste), Opus (Urteil bei Zweifel).
- Offen: Liste noch nicht erstellt.

### K-02 Verkettete Textrahmen (Ports, Kette, Übersatz)

#### K-02a Verketten und Entketten als reine Logik
- Quelle: F259, F327, F347, F436, F437 [Stichwort]; recherche.md:337 (Entketten lässt Text als Übersatz, gelöschter Rahmen: Text fliesst weiter); 08-scribus.md:24–27 (Text des Ziels wird angehängt; Zyklusprüfung).
- Dateien: Ändern `src/js/06b-story.js`; Ändern `material-bau/werkzeug/test-story.js`.
- Hängt ab von: K-01b, K-01c. Konflikt-Dateien mit: K-01e.
- Schnittstellen liefert (alle nur innerhalb `LW.aendern`): `LW.story.verketten(doc, vonRahmenId, zuRahmenId)` (legt Story an, falls nötig; hängt Text des Ziels an; verbietet Zyklus, Platzhalter mit Rolle 'haupt' in Präsentationen, Lernpfad-Seiten, Musterelemente, Objekte); `entkettenNach(doc, rahmenId)` (Folgerahmen bekommen je eine leere implizite Story, Text bleibt vorne); `rahmenEntfernt(doc, rahmenId)` (Rahmen aus der Liste, Text bleibt); `aufloesen(doc, storyId)` (nur noch ein Rahmen → Story weg, Blöcke zurück in `r.bloecke`).
- Schritte:
  - [ ] Prüffall: Test rot für alle vier Funktionen.
  - [ ] Umsetzung (Ausschnitt):
    ```js
    S.verketten = function (doc, aId, bId) {
      var fa = finde(doc, aId), fb = finde(doc, bId);
      if (!fa || !fb || fa.rahmen.typ !== 'text' || fb.rahmen.typ !== 'text') throw new Error('Verketten geht nur zwischen Textrahmen.');
      if (fa.seite.lp || fb.seite.lp) throw new Error('Auf Lernpfad-Seiten lassen sich Rahmen nicht verketten.');
      var st = S.ist(doc, fa.rahmen) ? doc.stories[fa.rahmen.story] : neueStory(doc, fa.rahmen, 'text');
      if (st.rahmen.indexOf(bId) >= 0) throw new Error('Dieser Rahmen gehört schon zur Kette.');
      if (st.rahmen[st.rahmen.length - 1] !== aId) throw new Error('Verketten geht nur am Ende der Kette.');
      var dazu = S.ist(doc, fb.rahmen) ? alleUndWeg(doc, fb.rahmen) : (fb.rahmen.bloecke || []);
      dazu = dazu.filter(function (b) { return !(b.typ === 'absatz' && !LW.textAus(b.html || '').trim()); });  // leere Zeile weg
      st.bloecke = st.bloecke.concat(dazu); st.rahmen.push(bId); fb.rahmen.story = st.id;
      S.ansichtAnbringen(doc);
    };
    ```
  - [ ] Test grün: Kette a→b→c; c löschen: Text in b als Übersatz; entketten nach a: b und c leer, Text ganz in a.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-02a: Verketten, Entketten, Rahmen entfernen (Logik)»
- Rückweg: Commit zurücknehmen.
- Grösse: M. Modell: Sonnet.
- Offen: Verketten von Rahmen auf verschiedenen Seiten einer Präsentation zulassen? (Empfehlung: ja, wie InDesign; PowerPoint-Export X-02 trennt.)

#### K-02b Verteilen ganzer Absätze und Übersatz
- Quelle: Entscheid (a) Stufe 1; 08-scribus.md:31–35 (vom ersten ungültigen Rahmen vorwärts, Übersatz am letzten); F256, F258.
- Dateien: Neu `src/js/10d-fluss.js` (+ REIHENFOLGE.json nach `js/10-editor.js`); Ändern `src/js/10-editor.js:484–509` (nach `syncAusDom` Ereignis `LW.melde('text-gelesen', { seitenIds: ids })`, eine Zeile); Ändern `src/js/10-editor.js:569–585` (`misseSeite`: Rahmen mit `story` überspringen, ihr Übersatz meldet 10d-fluss.js); Neu CSS `src/css/40b-fluss.css` (`.lw-uebersatz{display:none}`, rotes Plus).
- Hängt ab von: K-01b, K-02a. Konflikt-Dateien mit: M-05 (Überlauf-Warnung in 10-editor.js:569–617), K-03, K-04, K-07a, K-12 (10-editor.js).
- Schnittstellen liefert: `LW.fluss.verteile(storyId)`, `LW.fluss.teil(storyId, rahmenId)`, `LW.fluss.ungueltig(storyId, abRahmenId)`, `LW.fluss.uebersatz(storyId)` → Anzahl Blöcke; Ereignis `fluss-fertig`.
- Schritte:
  - [ ] Prüffall: Testdokument, zwei verkettete Rahmen, zu viel Text: heute bleibt alles im ersten Rahmen (Getter-Vorgabe aus K-01b).
  - [ ] Umsetzung (Kern):
    ```js
    F.verteile = function (id) {
      var doc = LW.zustand.doc, liste = LW.story.rahmenListe(doc, id), st = doc.stories[id], pos = 0, teile = {};
      liste.forEach(function (x, i) {
        var rEl = rahmenEl(x), letzt = i === liste.length - 1, bis = pos;
        if (rEl) {
          fuelle(rEl, st.bloecke, pos);                      // zeichnet Blöcke ab pos in den Rahmen (zeichneBlock wie 10-editor.js:41-51)
          var kinder = rEl.children, h = rEl.clientHeight;
          for (bis = pos; bis < st.bloecke.length; bis++) {
            var k = kinder[bis - pos]; if (!k) break;
            if (bis > pos && k.offsetTop + k.offsetHeight > h + 1) break;   // gleiche Regel wie 10-editor.js:685
          }
          if (letzt) markiereUebersatz(rEl, bis - pos); else entferneAb(rEl, bis - pos);
        }
        teile[x.rahmen.id] = [pos, letzt ? st.bloecke.length : bis]; pos = bis;
      });
      F.stand[id] = { teile: teile, uebersatz: st.bloecke.length - pos };
      LW.melde('fluss-fertig', { story: id });
    };
    ```
    Mindestens ein Block je Rahmen (wie `i > 0` in 10-editor.js:685), sonst Endlosschleife bei einem Absatz, der höher als der Rahmen ist.
  - [ ] Ferne Seiten: vor dem Messen `lw-misst` setzen wie 10-editor.js:572–583.
  - [ ] Browser: Text tippen, bis Rahmen 1 voll ist: der nächste Absatz springt in Rahmen 2; Text löschen: er kommt zurück; Rahmen 2 zu klein: rotes Plus am letzten Rahmen; ⌘Z stellt Text und Verteilung her.
  - [ ] Bestehende Dokumente: unverändert (keine Story).
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-02b: Text fliesst absatzweise durch die Kette, Übersatz am letzten Rahmen»
- Rückweg: Commit zurücknehmen; Daten bleiben gültig (Verteilung wird nicht gespeichert).
- Grösse: M. Modell: Opus.
- Offen: Messen während der Rahmen gedreht ist (`clientHeight` ist ungedreht) [vermutet richtig].

#### K-02c Bedienung: Ports, Verketten mit der Maus, rotes Plus
- Quelle: recherche.md:337 (In-Port, Out-Port, rotes Plus); 03-indesign.md:49.
- Dateien: Neu `src/js/13d-ketten.js` (+ REIHENFOLGE.json nach `js/13c-rahmenstil.js`), Neu `src/css/13d-ketten.css`. **Nicht** 13-objekte.js: Ports werden über das Ereignis `auswahl` und `LW.objekte.gewaehlt()` [13-objekte.js:238] gezeichnet, Menüeinträge über `O.kontext(fn)` [13-objekte.js:835].
- Hängt ab von: K-02a, K-02b. Konflikt-Dateien mit: O-02/O-04 (Kontextreiter «Textfeld» bekommt «Verknüpfung erstellen» und «Verknüpfung aufheben», Befehle aus diesem Schritt; Band-Dateien gehören der Sitzung «Hybrid-Vorschläge»).
- Schnittstellen liefert: Befehle `kette.verknuepfen` (Wortlaut wie Word «Verknüpfung erstellen» [recherche.md:154]), `kette.trennen`, `kette.zeigen` (Verbindungslinien ein/aus).
- Schritte:
  - [ ] Prüffall: Rechtsklick auf Textrahmen: kein Eintrag «Verknüpfung erstellen» (heute).
  - [ ] Umsetzung: Out-Port (kleines Quadrat rechts unten am gewählten Textrahmen; rot mit «+» bei Übersatz). Klick auf Out-Port → Zeiger «Kette»; nächster Klick auf einen Textrahmen → `LW.aendern('Textrahmen verknüpfen', function (doc) { LW.story.verketten(doc, a, b); })`; Esc bricht ab. Linien zwischen den Rahmen als `lw-beigabe` [Klasse wie 13-objekte.js:278].
  - [ ] Browser: zwei Rahmen auf derselben Seite und über zwei Seiten verknüpfen; trennen; Rahmen mit Text als Ziel (Text wird angehängt); ungültige Ziele melden einen Grund (Bild, Lernpfad-Seite, sich selbst).
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-02c: Textrahmen mit der Maus verknüpfen und trennen»
- Rückweg: Datei und CSS entfernen; Ketten bleiben in den Daten und funktionieren weiter (nur ohne Bedienung).
- Grösse: M. Modell: Sonnet.
- Offen: Halbautomatik/Automatik beim Platzieren (InDesign Alt/Umschalt) [F282 nur Suchzusammenfassung]: nicht in K-02.

#### K-02d Schreiben über die Kette
- Quelle: Entscheid (b).
- Dateien: Ändern `src/js/13d-ketten.js` (Tasten über `E.taste(fn)` [10-editor.js:807]); Ändern `src/js/10d-fluss.js` (Schreibmarke nach Verteilen: `E.merkeAuswahl` / `E.setzeAuswahl` [10-editor.js:309, 317]).
- Hängt ab von: K-02b, K-02c. Konflikt-Dateien mit: K-03c.
- Schnittstellen nutzt: `E.auswahl()` [10-editor.js:329], `E.syncAusDom`.
- Schritte:
  - [ ] Prüffall: In Rahmen 1 ganz unten Pfeil ab: Schreibmarke bleibt in Rahmen 1 (heute).
  - [ ] Umsetzung: Pfeil ab/rechts am Ende eines Rahmens der Kette → Anfang des ersten Blocks im Folgerahmen; Pfeil auf/links am Anfang → Ende des Vorgängers; Rückschritt am Anfang des ersten Blocks eines Folgerahmens → Absatz mit dem letzten des Vorgängers zusammenführen (Modelländerung in der Story, dann `verteile`); Entfernen am Ende entsprechend; ⌘A in einem Kettenrahmen → nur dieser Rahmen (Stufe 1, Grund im Hinweis).
  - [ ] Beim Tippen, das einen Absatz in den nächsten Rahmen schiebt, bleibt die Schreibmarke im Absatz (dokumentweite Suche über `data-block` [10-editor.js:295]).
  - [ ] Browser: alle fünf Fälle; Japanisch- oder Akzent-Eingabe (IME, z. B. «ˆ e») an der Rahmengrenze: kein Verlust.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-02d: Schreibmarke und Löschen über Rahmengrenzen»
- Rückweg: Tastenhaken entfernen (eine Funktion).
- Grösse: M. Modell: Opus.
- Offen: Markierung über zwei Rahmen (Stufe 2) braucht eigene Auswahlverwaltung; Entscheid später.

### K-03 Automatischer Textfluss über Seiten

#### K-03a Hauptstory je Dokument und verlustfreies Einschalten
- Quelle: F283–F285 (Smart Text Reflow, Primärrahmen); GRUNDLAGEN.md:45 (Word: Seite 2 entsteht von selbst); NOTIZ-Hybrid-Editor.md:31 («60 Zeilen blieben auf einer Seite»); Entscheid B (3.6).
- Dateien: Ändern `src/js/10d-fluss.js`; Ändern `src/js/06-modell.js:231–242` (`neuesDokument`: `fluss` nach Davids Entscheid); Ändern `src/js/06b-story.js` (`hauptstoryBilden(doc)`).
- Hängt ab von: K-02b, K-04a (für «Seitenumbruch davor»). Konflikt-Dateien mit: K-13a (Hauptstory je Abschnitt), X-04 (Import legt künftig gleich eine Hauptstory an).
- Schnittstellen liefert: Befehl `fluss.einschalten`, `fluss.ausschalten` (zurück zu einzelnen Seiten: jeder Hauptrahmen bekommt seinen Anteil als `bloecke`, wie `LW.alsV2`); `doc.fluss`.
- Schritte:
  - [ ] Prüffall: Testkopie, Dokument mit 60 Absätzen auf einer Seite: Text ragt über die Seite, Streifen «+N mm» [10-editor.js:586–601].
  - [ ] Umsetzung: Hauptrahmen (`rolle 'haupt'`) aller Seiten ohne `lp` in Seitenfolge = `story.rahmen`; Blöcke in dieser Folge = `story.bloecke`; an jeden ersten Block einer Seite ab Seite 2: `umbruch.seiteVorher = true`, ausser die Vorseite war übervoll [Messung 10-editor.js:569–585]. Alles in einem `LW.aendern('Textfluss einschalten', …)`. Bericht: Zahl übervoller Seiten und neuer Seiten.
  - [ ] Browser: (1) Bestehendes Dokument ohne übervolle Seite: nach «Textfluss einschalten» Bildschirmfoto jeder Seite gleich wie vorher (Vergleich von Hand oder mit Seitenbildern, NK-04). (2) Dokument mit übervoller Seite: Rest steht auf einer neuen Seite dahinter, sonst alles gleich. (3) ⌘Z stellt alles her. (4) Lernpfad-Dossier: Befehl gesperrt mit Grund.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-03a: Textfluss je Dokument einschalten (verlustfrei, rückgängig)»
- Rückweg: «Textfluss ausschalten» oder ⌘Z; Commit zurücknehmen, nachdem betroffene Testdokumente ausgeschaltet wurden.
- Grösse: M. Modell: Opus.
- Offen/Entscheid nötig: Fluss für **neue** Dokumente sofort an? (Empfehlung ja, Davids Wort nötig.)

#### K-03b Seiten anlegen und leere Seiten entfernen
- Quelle: F283, F285; 03-indesign.md:66.
- Dateien: Ändern `src/js/10d-fluss.js`.
- Hängt ab von: K-03a. Konflikt-Dateien mit: 11-seiten.js (keine Änderung dort, aber gleiche Befehle `seite.neu`/`seite.loeschen` im Verlauf).
- Schnittstellen nutzt: `LW.neueSeite(doc, 'text')` [06-modell.js:217–230], `LW.aendern(…, { anhaengen: true })` [00-kern.js:361–363, 396–399].
- Schritte:
  - [ ] Prüffall: Hauptstory mit Übersatz: keine neue Seite (Stand nach K-03a ohne diesen Schritt).
  - [ ] Umsetzung: Bleibt nach `verteile` Übersatz und ist die Story `art 'haupt'` mit `doc.fluss 'an'`: Seite nach der letzten Kettenseite anlegen, Hauptrahmen an `story.rahmen` hängen, weiter verteilen (höchstens 50 neue Seiten je Durchgang, dann Hinweis). Ist der letzte Hauptrahmen leer und die Seite trägt sonst nichts (keine weiteren Rahmen, keine Notizen, keine Animationen): Seite entfernen. Änderung als Anhang an den letzten Schritt; ist das nicht möglich (nach Rückgängig), als eigener Schritt «Seiten nachgeführt».
  - [ ] Browser: tippen bis zur neuen Seite; Text löschen: Seite verschwindet; Seite mit freiem Bild bleibt stehen; ⌘Z nach dem Tippen nimmt Text **und** neue Seite in einem Schritt zurück.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-03b: Fluss legt Seiten an und entfernt leere»
- Rückweg: Commit zurücknehmen; Übersatz bleibt dann als rotes Plus.
- Grösse: M. Modell: Opus.
- Offen: Freie Objekte bleiben auf ihrer Seite, während der Text weiterfliesst; Anker am Absatz siehe NK-01.

#### K-03c Neuverteilen in Scheiben und ab dem ersten geänderten Rahmen
- Quelle: 08-scribus.md:31–33 (ab erstem ungültigem Rahmen); 07-docx-editoren.md:25 (stoppt bei gleichem Zustand); F8-Muster im Bestand [10-editor.js:561–567, 636–644].
- Dateien: Ändern `src/js/10d-fluss.js`.
- Hängt ab von: K-03b. Konflikt-Dateien mit: K-02d.
- Schritte:
  - [ ] Prüffall: 80-seitiges Testdokument (z. B. Import eines grossen Dossiers): Messung mit `werkzeuge/profil.js` beim Tippen auf Seite 2; Ziel: keine lange Aufgabe über 50 ms [vermutet als Schwelle; mit David abstimmen].
  - [ ] Umsetzung: `ungueltig(story, abRahmen)` merkt den frühesten Rahmen; `verteile` beginnt dort; ein Rahmen, der mit demselben Startblock wie beim letzten Lauf beginnt und dessen Vorgänger unverändert endet, beendet den Lauf; der Rest läuft in `requestIdleCallback`-Scheiben wie 10-editor.js:636–644.
  - [ ] Browser: Profil vorher/nachher; Ergebnis gleich wie voller Lauf (`LW.fluss.verteile` mit `{ voll: true }` vergleichen).
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-03c: Fluss rechnet nur ab der Änderung und in Zeitscheiben»
- Rückweg: Schalter `LW.fluss.immerVoll = true`.
- Grösse: M. Modell: Opus.
- Offen: keine.

#### K-03d Bestehende Seitenbefehle im Flussdokument
- Quelle: 10-editor.js:677–695 (`seite.ueberlauf` mit `splice`); 11-seiten.js:273–296 (Duplizieren per JSON-Kopie).
- Dateien: Ändern `src/js/10-editor.js:677–695` (im Flussdokument: «Rest auf neue Seite» = Seitenumbruch vor dem ersten nicht passenden Absatz); Ändern `src/js/11-seiten.js:291–323` (Duplizieren im Fluss: Anteil der Seite als neue Blöcke hinter dem Anteil einfügen, mit Seitenumbruch; Löschen: Anteil der Seite aus der Story nehmen, nach Rückfrage).
- Hängt ab von: K-03b, K-01e. Konflikt-Dateien mit: M-05, M-07 (11-seiten.js / Seitenvorlagen).
- Schritte:
  - [ ] Prüffall: Im Flussdokument «Rest auf neue Seite» → Fehler (eingefrorenes Array) und Meldung.
  - [ ] Umsetzung wie oben; Seitenliste zeigt im Flussdokument die Seiten als Ergebnis (Ziehen von Seiten im Fluss: gesperrt mit Grund «Im Textfluss folgt die Seite dem Text. Verschiebe Absätze in der Gliederung.»).
  - [ ] Browser: alle drei Befehle in Fluss- und Nicht-Flussdokument; Nicht-Fluss unverändert.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-03d: Seitenbefehle im Textfluss»
- Rückweg: Commit zurücknehmen.
- Grösse: S. Modell: Sonnet.
- Offen: Seiten ziehen im Fluss (gesperrt) ist eine Vereinfachung: **David fragen**.

### K-04 Umbruchregeln (Witwen/Waisen, keepNext, keepLines, pageBreakBefore)

#### K-04a Felder, Seitenumbruch davor, keepNext-Kette
- Quelle: F048–F052, F514; 45-export-word.js setzt keepNext heute nur im Export [45-export-word.js:511, 551, 612]; GRUNDLAGEN.md:91 («keepNext nur im Word-Export»).
- Dateien: Ändern `src/js/10d-fluss.js` (Regeln in `verteile`); Ändern `src/js/06c-kaskade.js` oder bis K-05a direkt `vorlage.umbruch` lesen; Ändern `src/js/06-modell.js:197–212` (Vorgabe: Überschriften `umbruch.keepNext = true, keepLines = true`).
- Hängt ab von: K-02b. Konflikt-Dateien mit: K-05a (06-modell.js), X-01 (Export soll die Felder schreiben).
- Schnittstellen liefert: `LW.umbruch(doc, block)` → `{ keepNext, keepLines, seiteVorher, witwen, waisen }` (direkt vor Vorlage vor Vorgabe).
- Schritte:
  - [ ] Prüffall: Überschrift als letzter Absatz eines Rahmens bleibt dort stehen, ihr Text darunter steht im nächsten Rahmen.
  - [ ] Umsetzung: `seiteVorher` → Block beginnt im nächsten Rahmen (nicht im ersten Rahmen der Story); keepNext-Kette: passt die Kette aus Absätzen mit keepNext plus dem ersten danach nicht mehr, beginnt sie im nächsten Rahmen; passt sie in keinen Rahmen, wird die Regel für diesen Lauf aufgegeben (wie Word [F050]); `seiteVorher` gewinnt über keepNext [F052].
  - [ ] Bedienung minimal: Absatzmenü «Seitenumbruch davor» (Befehl `absatz.seitenumbruch`), «Nicht vom nächsten trennen».
  - [ ] Browser: Überschrift am Seitenende springt mit; Kette von drei Überschriften; Kette länger als eine Seite; Seitenumbruch davor; ⌘Z.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-04a: Seitenumbruch davor und Absätze zusammenhalten im Fluss»
- Rückweg: Regeln abschaltbar (`LW.fluss.regeln = false`); Felder bleiben harmlos in den Daten.
- Grösse: M. Modell: Sonnet.
- Offen: keine.

#### K-04b Zeilenweises Teilen (Fenster), zuerst Probelauf
- Quelle: Entscheid (a) Stufe 2; GRUNDLAGEN.md:45; 01-word.md Idee 2 (Teilung an Zeilengrenze über `getClientRects`).
- Dateien: Spike in einer **Kopie** (Scratchpad), dann Ändern `src/js/10d-fluss.js`, `src/css/40b-fluss.css`.
- Hängt ab von: K-04a. Konflikt-Dateien mit: K-07a (Floats verändern Zeilen), K-12a.
- Schnittstellen liefert: `LW.fluss.stand[id].teile[rId] = [von, bis, { kopfVersatzPx, fussSchnittPx }]`.
- Schritte:
  - [ ] Spike (eigene Testseite, nicht im Produkt): Absatz in Rahmen 1 auf 3 Zeilen abschneiden, Kopie in Rahmen 2 um die Höhe verschoben; prüfen: Zeilengrenze exakt (kein halber Buchstabe) in Safari und Chrome, Klick in den zweiten Teil setzt die Schreibmarke an die richtige Stelle (Umrechnung über `caretRangeFromPoint`/`caretPositionFromPoint` auf den ersten Teil, dessen Abschnitt kurz sichtbar gemacht wird), Tippen im zweiten Teil.
  - [ ] **Halt: Bericht des Spikes an David, Entscheid «weiter» oder «bei ganzen Absätzen bleiben».**
  - [ ] Bei «weiter»: Umsetzung; Exporte (PDF/Word) bleiben unberührt, weil der Block ganz bleibt [vermutet; PDF-Export misst selbst? nicht geprüft].
  - [ ] Browser: langer Absatz über Seitenende; Schreiben in beiden Teilen; Rückgängig; Zoom 40 % und 200 %.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-04b: Absätze teilen sich an der Zeilengrenze»
- Rückweg: Schalter zurück auf ganze Absätze.
- Grösse: L (Spike S/M, Bau M bis L). Modell: Opus.
- Offen: Ob die Technik trägt (Spike).

#### K-04c Witwen, Waisen, Zeilen zusammenhalten
- Quelle: F048, F051; 07-docx-editoren.md:36, 47 (eigenpal/superdoc: Witwen ab 2 Zeilen je Seite).
- Dateien: Ändern `src/js/10d-fluss.js`.
- Hängt ab von: K-04b (ohne Zeilenteilung sind die Regeln von selbst erfüllt; dann entfällt der Schritt).
- Schritte: Prüffall (Absatz mit 1 Zeile am Seitenende) → Umsetzung (mindestens `waisen` Zeilen unten, `witwen` oben, sonst ganze Zeile weiter; `keepLines` = nicht teilen) → Browser → Bau → Commit «K-04c: Witwen und Waisen».
- Rückweg: Regel auf 1/1 setzen.
- Grösse: M. Modell: Opus.

### K-05 Formatvorlagen-Kaskade (Zeichenvorlagen, basedOn, next, XOR, «+», Neu definieren)

#### K-05a Auflösung «basiert auf» als reine Funktion
- Quelle: F043, F151, F269, F303, F304, F306, F529; 08-scribus.md:43–45 (Elternname, Zyklusprüfung, fehlender Wert = geerbt); 07-docx-editoren.md:37.
- Dateien: Neu `src/js/06c-kaskade.js` (+ REIHENFOLGE.json nach `js/06b-story.js`); Ändern `src/js/06-modell.js:491–515` (`vorlagenCss` nimmt `LW.vorlageWerte(doc, id)`); Ändern `src/js/12-text.js:233–259` (`vorlageAendern` schreibt weiter in die Vorlage selbst; Anzeige liest aufgelöst); Neu `material-bau/werkzeug/test-kaskade.js`.
- Hängt ab von: nichts (unabhängig von K-01). Konflikt-Dateien mit: K-01b, K-04a, K-12a (06-modell.js); O-04 (12-text.js, Dialog).
- Schnittstellen liefert: `LW.vorlageWerte(doc, id)` → vollständiges Objekt (Wurzel zuerst, Kind überschreibt nur gesetzte Felder); `LW.vorlageBasisMoeglich(doc, id, basisId)` (gleiche Art, kein Zyklus).
- Schritte:
  - [ ] Prüffall (Node): Vorlage «u1b» mit `basis 'u1'` und nur `farbe` → heute fehlt Schrift, Grösse im CSS (rot).
  - [ ] Umsetzung:
    ```js
    LW.vorlageWerte = function (doc, id) {
      var kette = [], v = doc.vorlagen[id], gesehen = {};
      while (v && !gesehen[v.id]) { gesehen[v.id] = 1; kette.unshift(v); v = v.basis && doc.vorlagen[v.basis] && doc.vorlagen[v.basis].art === kette[0].art ? doc.vorlagen[v.basis] : null; }
      var aus = {};
      kette.forEach(function (x) { Object.keys(x).forEach(function (k) { if (x[k] !== undefined && k !== 'basis') aus[k] = x[k]; }); });
      aus.id = id; aus.basis = doc.vorlagen[id] ? doc.vorlagen[id].basis || null : null;
      return aus;
    };
    ```
    Bestehende Vorlagen haben alle Felder gesetzt [06-modell.js:193], deshalb ändert sich ihr CSS nicht (Test: `LW.vorlagenCss(doc)` vorher = nachher für alle Testdokumente).
  - [ ] Browser: Dialog bleibt gleich; in der Konsole Vorlage mit `basis` anlegen, Basis ändern: Kind folgt bei nicht eigenen Feldern.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-05a: Formatvorlagen erben von ihrer Basis»
- Rückweg: Commit zurücknehmen; `basis`-Felder werden dann still nicht ausgewertet (kein Verlust).
- Grösse: M. Modell: Sonnet.
- Offen: Bedienung «Basiert auf» im Dialog: gemeinsam mit O-04 (Formatvorlagenbereich).

#### K-05b Folgevorlage
- Quelle: F033, F034 [Stichwort]; GRUNDLAGEN.md:51; 10-editor.js:874–879.
- Dateien: Ändern `src/js/10-editor.js:874–879`; Ändern `src/js/06-modell.js:197–212` (Vorgaben `folge`: Überschriften und Titel → `standard`).
- Hängt ab von: K-05a. Konflikt-Dateien mit: K-02b, K-07a (10-editor.js).
- Schritte:
  - [ ] Prüffall: Freier Rahmen, Überschrift 1, Enter am Ende: neuer Absatz ist wieder «Überschrift 1» (heute gilt die Regel nur im Hauptrahmen, 10-editor.js:875).
  - [ ] Umsetzung: `var folge = LW.vorlageWerte(doc, vorlage).folge; if (folge && neu.textContent === '') neu.setAttribute('data-vorlage', folge);` ohne Rollenbedingung; fehlt `folge`: gleiche Vorlage.
  - [ ] Browser: Hauptrahmen wie vorher; freier Rahmen jetzt auch; Folie.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-05b: Folgevorlage nach Enter»
- Rückweg: alte Zeilen zurück.
- Grösse: S. Modell: Sonnet.
- Offen: keine.

#### K-05c Zeichenvorlagen mit XOR
- Quelle: F044–F047, F513; recherche.md:137.
- Dateien: Ändern `src/js/06c-kaskade.js`; Ändern `src/js/06-modell.js:491–515` (CSS `W [data-zv="id"]{…}` und XOR-Paare); Ändern `src/js/12-text.js` (Befehl `zeichenvorlage.setzen`: markierten Text in `<span data-zv>` fassen, über `E.domBefehl` [10-editor.js:512–522]).
- Hängt ab von: K-05a. Konflikt-Dateien mit: O-04 (Katalog zeigt auch Zeichenvorlagen), X-01 (Word-Export rStyle).
- Schnittstellen liefert: `vorlage.art 'zeichen'`; Span `data-zv` (bleibt beim Säubern erhalten, weil `data-*` an SPAN durchgeht [00-kern.js:191]).
- Schritte:
  - [ ] Prüffall: Es gibt keine Zeichenvorlage (Konsole `LW.vorlagenListe().filter(v => v.art === 'zeichen')` leer).
  - [ ] Umsetzung: CSS nur für gesetzte Felder; für jede Absatzvorlage A mit aufgelöstem `fett === true` und jede Zeichenvorlage Z mit `fett === true`: `W [data-vorlage="A"] [data-zv="Z"]{font-weight:400}`, ebenso kursiv (XOR [F045, F047]); direkte Auszeichnung `<b>` bleibt stärker (Browser-Vorgabe `font-weight: bolder`) [vermutet; bei fettem Absatz ergibt `<b>` 900 statt 700: prüfen].
  - [ ] Eingebaute Zeichenvorlagen: «Betont» (fett), «Hervorgehoben» (kursiv) [Vorschlag].
  - [ ] Browser: Wort in «Betont» setzen; im fetten Absatz (Überschrift) wird es normal; Vorlage ändern: alle Stellen folgen; ⌘Z; PDF-Export zeigt es gleich [nicht geprüft, ob der PDF-Export CSS übernimmt].
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-05c: Zeichenvorlagen mit Umschaltregel wie Word»
- Rückweg: Commit zurücknehmen; Spans bleiben im Text, ohne Wirkung.
- Grösse: M. Modell: Opus.
- Offen: Verknüpfte Vorlagen (Word `link`) nicht vorgesehen.

#### K-05d Abweichung «+», Abweichungen löschen, Neu definieren
- Quelle: recherche.md:358; 03-indesign.md:76; GRUNDLAGEN.md:73.
- Dateien: Ändern `src/js/06c-kaskade.js` (`LW.abweichung(block)`); Ändern `src/js/12-text.js` (Befehle `vorlage.neu-definieren`; «Abweichungen löschen» ruft `text.format-weg` [47-direktformat.js:138] für den ganzen Absatz und setzt `ausrichtung`, `zeilenhoehe`, `umbruch` am Block zurück).
- Hängt ab von: K-05a. Konflikt-Dateien mit: O-04 (Anzeige «Standard+» im Katalog/Bereich).
- Schritte:
  - [ ] Prüffall: Absatz mit direkter Schriftfarbe: nirgends ein Hinweis auf die Abweichung.
  - [ ] Umsetzung: `abweichung` = HTML enthält `data-fmt`/`b`/`i`/`u` oder Block hat `ausrichtung`/`zeilenhoehe`/`umbruch`; «Neu definieren» übernimmt Absatzwerte und eine über den ganzen Absatz gleiche direkte Schrift/Grösse/Farbe in die Vorlage und entfernt sie dort.
  - [ ] Browser: «+» erscheint und verschwindet; Neu definieren ändert alle Absätze der Vorlage; ⌘Z ein Schritt.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-05d: Abweichungen anzeigen, löschen, Vorlage neu definieren»
- Rückweg: Befehle entfernen.
- Grösse: M. Modell: Sonnet.

### K-06 Rückgängig als Befehle/Transaktionen

#### K-06a Transaktionen
- Quelle: F461, F527; 03-indesign.md:84 (ENTIRE_SCRIPT); recherche.md:162 (Word StartCustomRecord).
- Dateien: Ändern `src/js/00-kern.js:354–408`.
- Hängt ab von: K-01c. Konflikt-Dateien mit: K-01c, K-06b.
- Schnittstellen liefert: `LW.transaktion(titel, fn)`: alle `LW.aendern` darin bilden **einen** Schritt mit diesem Titel; verschachtelt zählt nur die äusserste; Fehler → alles zurück.
- Schritte:
  - [ ] Prüffall (Node): zwei `LW.aendern` hintereinander ergeben zwei Schritte.
  - [ ] Umsetzung (Skizze):
    ```js
    var offen = null;   // { titel, tiefe, vor }
    LW.transaktion = function (titel, fn) {
      if (offen) { offen.tiefe++; try { return fn(); } finally { offen.tiefe--; } }
      var doc = LW.zustand.doc; if (!doc) return false;
      if (LW.editor.syncAusDom) LW.editor.syncAusDom();
      offen = { titel: titel, tiefe: 1, vor: aufnahme(doc, null) };
      try { fn(); var t = offen; offen = null; return schliesse(doc, t); }
      catch (e) { var t2 = offen; offen = null; zurueck(doc, t2.vor); LW.ui.toast(LW.fehlerText(e, '«' + titel + '» ging nicht'), 'fehler'); return false; }
    };
    /* in LW.aendern: if (offen) { fn(doc); return true; } (Abbild macht die Transaktion) */
    ```
  - [ ] Einsetzen bei: Textfluss einschalten (K-03a), Verketten mit Textübernahme, Seitenvorlage anwenden (69-seitenvorlagen.js, nur prüfen).
  - [ ] Browser: «Textfluss einschalten» ist ein Schritt; Verlaufstitel stimmt.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-06a: Transaktionen bündeln mehrere Änderungen zu einem Schritt»
- Rückweg: Commit zurücknehmen; `LW.transaktion` als einfache Weiterleitung lassen, damit Aufrufer nicht brechen.
- Grösse: M. Modell: Opus.

#### K-06b Tipp-Zusammenfassung je Story, Auswahl im Schritt
- Quelle: F462, F463; 00-kern.js:391–395 (nur eine Seite), 301–326, 427–428.
- Dateien: Ändern `src/js/00-kern.js`.
- Hängt ab von: K-06a, K-03b. Konflikt-Dateien mit: K-06a.
- Schritte:
  - [ ] Prüffall: Tippen in der Hauptstory, das eine neue Seite auslöst, erzeugt viele Schritte (Bedingung «genau eine Seite» fällt aus).
  - [ ] Umsetzung: Zusammenfassen, wenn alle Änderungen dieselbe Story betreffen und neue Seiten nur Fluss-Anhang sind; im Schritt `auswahl: [vorher, nachher]` aus `E.merkeAuswahl()`; Rückgängig setzt `auswahl[0]`.
  - [ ] Browser: Satz tippen über eine Seitengrenze, ⌘Z: ein Schritt, Schreibmarke an der alten Stelle.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-06b: Tippen über Seiten ist ein Schritt; Schreibmarke kommt zurück»
- Rückweg: Commit zurücknehmen.
- Grösse: M. Modell: Opus.

#### K-06c Prüfung «alles über LW.aendern»
- Quelle: Auftrag «lückenloses Rückgängig» [NOTIZ-Hybrid-Editor.md:90].
- Dateien: nur lesen; Liste von Stellen, die `LW.zustand.doc` ausserhalb von `LW.aendern` ändern (grep nach Zuweisungen an `doc.`/`seite.`/`r.` in Befehlen).
- Hängt ab von: nichts. Konflikt-Dateien mit: keine (nur lesen).
- Schritte: [ ] Liste erstellen; [ ] je Fund Urteil; [ ] Umbau als eigene kleine Schritte (N- oder M-Nummern) vorschlagen, nicht still mitmachen.
- Rückweg: entfällt.
- Grösse: S. Modell: Sonnet.
- Offen: Ein Verlaufsbereich (Liste der Schritte) ist Oberfläche, Vorschlag NK-03.

### K-07 Textumfluss um Objekte

#### K-07a Rechteck und «oben und unten» über Platzhalter im Rahmen
- Quelle: F055–F061; recherche.md:351–356 (wirkt auf Text derselben Ebene und darunter, «Textumfluss ignorieren»); 08-scribus.md:36–37 (nur Objekte darüber); 01-word.md Idee 5.
- Dateien: Neu `src/js/13e-umfluss.js` (+ REIHENFOLGE.json), Neu `src/css/13e-umfluss.css`; Ändern `src/js/10-editor.js:363–385` (`ordneRahmen`: Kinder mit Klasse `lw-umfluss` überspringen) und `:417–427` (`leseRahmen`: dito); Ändern `src/js/10-editor.js:75–99` (nach `zeichneRahmen` Haken `LW.melde('rahmen-gezeichnet', …)` oder direkter Aufruf `LW.umfluss.setze(rEl, rahmen, seite)`).
- Hängt ab von: K-08a für die Ebenenregel (ohne K-08: nur Stapelfolge). Konflikt-Dateien mit: K-02b, K-05b (10-editor.js); K-04b.
- Schnittstellen liefert: `rahmen.umfluss`, `rahmen.umflussIgnorieren`; `LW.umfluss.hindernisse(seite, textRahmen)` → Rechtecke in Rahmenkoordinaten (Hülle bei Drehung wie `huelle` in 13-objekte.js:565).
- Schritte:
  - [ ] Prüffall: Bild über einem Hauptrahmen: Text läuft darunter durch (heute).
  - [ ] Umsetzung [vermutet tragfähig, im Browser zu belegen]: Im Rahmen-DOM vorne zwei nicht beschreibbare Floats je Hindernis: ein Abstandhalter (Breite 0, Höhe = Oberkante) und das Hindernis (`float:left|right`, `clear`, Breite/Höhe = Schnittfläche plus Abstand, `shape-outside` für später); «oben und unten» = Float über die ganze Breite. `contenteditable=false`, `aria-hidden`.
  - [ ] Fluss misst mit, weil Floats die Absatzhöhen ändern.
  - [ ] Browser: Bild links, rechts, Mitte («beide Seiten»: Text nur auf der grösseren Seite, weil CSS nicht beidseitig umfliesst [vermutet]); Bild verschieben → Text folgt nach dem Loslassen; Tippen neben dem Bild; Schreibmarke springt nie in den Platzhalter; Rückgängig.
  - [ ] Bestehende Dokumente: kein Rahmen hat `umfluss` → unverändert.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-07a: Text umfliesst Objekte (Rechteck, oben und unten)»
- Rückweg: Datei entfernen; die zwei Ausnahmen in 10-editor.js sind harmlos.
- Grösse: M. Modell: Opus.
- Offen: Word «bothSides» lässt sich mit Floats nicht nachbilden [vermutet]; Entscheid: «beide Seiten» = grössere Seite.

#### K-07b Bedienung Umfluss
- Dateien: Ändern `src/js/13e-umfluss.js` (Befehle `umfluss.keiner`, `umfluss.rechteck`, `umfluss.oben-unten`, Abstand; Eintrag über `O.kontext`); Kontextreiter-Einbindung über O-02.
- Hängt ab von: K-07a. Konflikt-Dateien mit: O-02 (Band).
- Schritte: Prüffall → Umsetzung → Browser (jede Art, Abstände, «Umfluss ignorieren» am Textrahmen) → Bau → Commit «K-07b: Umfluss einstellen».
- Rückweg: Befehle entfernen. Grösse: S. Modell: Sonnet.

#### K-07c Kontur (Form, freigestelltes Bild)
- Quelle: F059, F060.
- Umsetzung über `shape-outside: polygon()` aus dem SVG der Form [13-objekte.js:33–36 `O.svg`]. **Entscheid nötig**, ob gebraucht. Grösse M, Opus.

### K-08 Ebenen

#### K-08a Modell, Zeichenfolge, sichtbar, gesperrt
- Quelle: F035, F163, F253, F267, F268, F298, F387, F474 [Stichwort]; recherche.md:329 (über alle Seiten, vorderste oben); 03-indesign.md:41.
- Dateien: Neu `src/js/13f-ebenen.js` (+ REIHENFOLGE.json); Ändern `src/js/10-editor.js:180` (Rahmen nach Ebene, dann nach Stapelfolge zeichnen) oder CSS `z-index` je Ebene über `data-ebene`.
- Hängt ab von: K-01d (v3-Erkennung um Ebenen erweitern). Konflikt-Dateien mit: O-08 (Ebenen-Bereich ist Oberfläche), K-07a, 13-objekte.js (Auswahl gesperrter Ebenen: über vorhandenes `gesperrt`-Prinzip lösen, ohne 13-objekte.js zu ändern: `L.gesperrt` prüft nur `r.gesperrt` [13-objekte.js:87] → **Änderung nötig, belegt**; bis dahin: gesperrte Ebene setzt `pointer-events:none` per CSS).
- Schnittstellen liefert: `doc.ebenen`, `rahmen.ebene`, `LW.ebenen.liste(doc)`, `LW.ebenen.von(doc, r)`, Befehle `ebene.neu/umbenennen/loeschen/hoch/runter/sichtbar/sperren`, `LW.ebenen.ausgabe(doc, r)` (für Exporte: sichtbar und druckbar).
- Schritte:
  - [ ] Prüffall: Es gibt keine Ebenen (`doc.ebenen` undefiniert).
  - [ ] Umsetzung: ohne `doc.ebenen` gilt eine gedachte Ebene, nichts wird geschrieben (v2 bleibt); erst «Neue Ebene» legt `doc.ebenen` an.
  - [ ] Browser: zwei Ebenen, Bild auf Ebene 2 liegt über Text auf Ebene 1, obwohl es in `seite.rahmen` vorne steht; Ebene ausblenden/sperren; Rückgängig; Speichern/Laden; Musterelemente liegen hinter den Seitenobjekten ihrer Ebene [03-indesign.md:37].
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-08a: Ebenen über alle Seiten»
- Rückweg: Datei entfernen; `rahmen.ebene` bleibt still in den Daten.
- Grösse: M. Modell: Sonnet.
- Offen: Hilfslinien auf Ebenen [03-indesign.md:41] erst mit K-10a.

#### K-08b Ausgabe ohne ausgeblendete Ebenen
- Dateien: Lesen/Ändern der Exporte nur als Schnittstelle: `LW.ebenen.ausgabe` an einer Stelle anbieten; Einbau in `40-export-pdf.js`, `42-export-pptx.js`, `45-export-word.js` gehört zu X-01/X-02 (dort nachweisen).
- Hängt ab von: K-08a. Konflikt-Dateien mit: X-01, X-02.
- Grösse: S. Modell: Sonnet. Offen: Ob die Exporte schon über `LW.fassung.filtere` [10-editor.js:228] laufen (dann dort einhängen) [nicht geprüft].

### K-09 Musterseiten mit Überschreiben, mehrere Master

#### K-09a Mehrere Muster mit Basis
- Quelle: F036, F159, F162, F164, F247, F248, F250, F331, F336 [Stichwort]; recherche.md:310–311 (Muster kann auf anderem beruhen), 03-indesign.md:35–39; PowerPoint Master → Layout → Folie [F200ff Stichwort; 02-powerpoint.md:18].
- Dateien: Neu `src/js/67b-muster.js` (+ REIHENFOLGE.json nach `js/67-master.js`); Ändern `src/js/10-editor.js:173–175` (statt `doc.master.elemente` → `LW.musterElemente(doc, seite)`); Ändern `src/js/06-modell.js:244–255` (`medienIds` auch `doc.muster`), `:135–145` (`formatSetzen` auch `doc.muster`), `:183–190` (`hintergrund` über Muster).
- Hängt ab von: K-01d (v3-Erkennung). Konflikt-Dateien mit: 67-master.js (Dialog), X-02 (PPTX-Master), X-05 (Vorlagenpakete schreiben `doc.master`).
- Schnittstellen liefert: `LW.musterVon(doc, seite)` → Kette `[standard?, …, eigenes]`; `LW.musterElemente(doc, seite)`; `seite.muster`.
- Schritte:
  - [ ] Prüffall: Zwei Folien sollen verschiedene Hintergründe/Logos tragen: heute nur über `ohneMaster` und Layoutstil möglich.
  - [ ] Umsetzung: `doc.master` = Muster «standard»; `doc.muster[id]` weitere; Elemente der Basis zuerst; Zyklusschutz wie K-05a.
  - [ ] Browser: Präsentation mit B-Muster auf Folie 3; Dokument mit Muster (Randleiste) auf Seiten 2 bis 4; Seiten ohne `muster` unverändert.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-09a: mehrere Muster, auch für Dokumente»
- Rückweg: Commit zurücknehmen; Seiten mit `muster` zeigen dann nur das Standardmuster (Daten bleiben).
- Grösse: M. Modell: Opus.

#### K-09b Überschreiben, Lösen, Zurücksetzen
- Quelle: recherche.md:323–326; 03-indesign.md:38 (nur geänderte Attribute lösen sich; Ketten werden gemeinsam überschrieben); GRUNDLAGEN.md:61 (PowerPoint: Folie behält Platzhalter, «Zurücksetzen» gleicht ab).
- Dateien: Ändern `src/js/67b-muster.js`; Ändern `src/js/10-editor.js:173–175` (Musterelement auslassen, wenn ein Seitenrahmen `vonMuster` darauf zeigt).
- Hängt ab von: K-09a. Konflikt-Dateien mit: K-02a (Kette im Muster gemeinsam überschreiben).
- Schnittstellen liefert: Befehle `muster.ueberschreiben` (Umschalt+⌘-Klick wie InDesign [03-indesign.md:38]), `muster.loesen`, `muster.zuruecksetzen`; beim Ändern eines Musterelements werden in allen Kopien die Felder ausserhalb `eigen` nachgeführt (innerhalb derselben Transaktion, K-06a).
- Schritte:
  - [ ] Prüffall: Musterelement auf einer Folie anklicken: nicht wählbar (gewollt), aber auch nicht abänderbar.
  - [ ] Umsetzung: Kopie in `seite.rahmen` mit `vonMuster`, `eigen: []`; jede Änderung an der Kopie trägt die geänderten Felder in `eigen` ein (in `O.setze`/Ziehen: über das Ereignis `doc-geaendert` vergleichen statt 13-objekte.js zu ändern [vermutet machbar]).
  - [ ] Browser: Logo überschreiben und verschieben; Muster-Logo umfärben: Kopie bekommt die Farbe, behält die Lage; Lösen: folgt nicht mehr; Zurücksetzen; Rückgängig.
  - [ ] `sh pruefen.sh`
  - [ ] Commit: «K-09b: Musterobjekte überschreiben und lösen»
- Rückweg: Commit zurücknehmen; Kopien bleiben als gewöhnliche Rahmen (Musterelement erscheint dann zusätzlich: vorher mit `muster.zuruecksetzen` aufräumen).
- Grösse: M. Modell: Opus.

#### K-09c Musteransicht (Entscheid nötig)
- Quelle: GRUNDLAGEN.md:61 (PowerPoint Folienmaster-Ansicht mit eigenem Reiter); 67-master.js:4 (genehmigte Vereinfachung **ohne** Master-Ansicht).
- **Halt vor dem Bau: David muss die Abkehr von der genehmigten Vereinfachung freigeben.** Bis dahin bearbeitet man Muster wie heute über «auf die Folie zurückholen» [67-master.js:89–99].
- Dateien bei Ja: `67b-muster.js`, Reiter «Folienmaster» über O-02, 10-editor.js `E.zeichne` mit Musterseiten statt Seiten.
- Grösse: L. Modell: Opus.

### K-10 Hilfslinien aus dem Lineal, Raster, Grundlinienraster

#### K-10a Hilfslinien als Daten, zeichnen, einrasten
- Quelle: F073, F074, F077, F187, F188, F301, F311, F312, F316, F388, F389, F446, F501, F526 [Stichwort]; 08-scribus.md:59–62 (Hilfslinien je Seite, Fangradius in Pixeln / Zoom); 09-transform.md:22–26.
- Dateien: Neu `src/js/13g-hilfslinien.js` (+ REIHENFOLGE.json); Ändern `src/js/13-objekte.js:571–582` (`rastZiele` um Quellen erweitern: `LW.objekte.rastQuellen`) **(belegt, 0.4: warten oder Sitzung «Hybrid-Vorschläge» bitten, den Haken einzubauen)**.
- Hängt ab von: K-08a (Ebene der Hilfslinie, optional). Konflikt-Dateien mit: M-08 (13-objekte.js), Sitzung «Hybrid-Vorschläge».
- Schnittstellen liefert: `seite.hilfslinien`, Befehle `hilfslinie.neu` (Dialog x/y), `hilfslinien.zeigen`, `hilfslinien.sperren`, `hilfslinien.loeschen`; `LW.hilfslinien.ziele(seite)` → `{ x: [mm], y: [mm] }`.
- Schritte: Prüffall (keine setzbaren Hilfslinien [GRUNDLAGEN.md:92]) → Umsetzung → Browser (Linie setzen, Objekt rastet ein, Alt hebt auf wie heute [GRUNDLAGEN.md:90], Linie ziehen und löschen, Rückgängig) → Bau → Commit «K-10a: Hilfslinien».
- Rückweg: Datei entfernen; Haken in 13-objekte.js liefert dann leere Liste.
- Grösse: M. Modell: Sonnet.

#### K-10b Hilfslinien aus dem Lineal ziehen
- Quelle: 09-transform.md:59 (Guides: Ziehen vom Lineal erzeugt Linie); GRUNDLAGEN.md:92.
- Dateien: Ändern `src/js/79-lineal.js` (heute nur Anzeige [79-lineal.js:1–7]); senkrechtes Lineal neu.
- Hängt ab von: K-10a, **O-05** (Lineal mit Einzügen/Tabs baut dieselbe Datei um: O-05 zuerst, dann K-10b, oder gemeinsam). Konflikt-Dateien mit: O-05.
- Schritte: Prüffall (Ziehen am Lineal tut nichts) → Umsetzung (Ziehen erzeugt Linie auf der Seite unter dem Zeiger; Loslassen ausserhalb der Seite = keine) → Browser (Zoom 40/100/200 %, Bildlauf) → Bau → Commit «K-10b: Hilfslinien aus dem Lineal».
- Rückweg: Commit zurücknehmen. Grösse: M. Modell: Sonnet.
- Offen: Bibliothek «Guides» (MIT, 60 KB) statt Eigenbau [09-transform.md:57]: **nur mit Davids Ja** [NOTIZ-Hybrid-Editor.md:128]; Empfehlung Eigenbau, weil 79-lineal.js schon zeichnet.

#### K-10c Raster
- Quelle: recherche.md:258–259 (PowerPoint Raster, einstellbar, Alt).
- Dateien: Ändern `src/js/13g-hilfslinien.js` (`doc.raster`, Anzeige als CSS-Hintergrund der Seite, Rastpunkte als Quelle für K-10a).
- Hängt ab von: K-10a. Grösse: S. Modell: Sonnet. Schritte wie oben; Commit «K-10c: Raster».

#### K-10d Grundlinienraster (näherungsweise)
- Quelle: recherche.md:357; 03-indesign.md:74 (`alignToBaseline`).
- Umsetzung [vermutet, nicht exakt]: Absätze mit `vorlage.anGrundlinie` bekommen Zeilenhöhe = Vielfaches des Rasters und `davor`/`danach` auf Vielfache gerundet; Anzeige als Linien. Exakte Grundlinien bräuchten Schriftmetriken (nicht in Welle K).
- Dateien: Ändern `src/js/06-modell.js:491–515` (CSS), `src/js/13g-hilfslinien.js`.
- Hängt ab von: K-05a. Konflikt-Dateien mit: K-12a (06-modell.js). Grösse: M. Modell: Opus.
- Offen: Reicht «näherungsweise»? **David fragen.**

### K-11 Spiegeln; Gruppe mit eigenem Koordinatenraum

#### K-11a Spiegeln
- Quelle: F123, F124 [Stichwort]; recherche.md:248 (erst spiegeln, dann drehen um die Mitte).
- Dateien: Ändern `src/js/10-editor.js:82` (Transform `rotate(d) scaleX(-1)`: CSS wendet von rechts nach links an, also erst spiegeln, dann drehen [vermutet, im Browser prüfen]); Ändern `src/js/63-ausrichten.js` (Befehle `ausrichten.spiegeln-h`, `ausrichten.spiegeln-v`, neben `drehen90` [63-ausrichten.js:49]).
- Hängt ab von: nichts. Konflikt-Dateien mit: 10-editor.js-Schritte.
- Schritte: Prüffall (kein Spiegeln-Befehl) → Umsetzung (nur Bild und Form; Textrahmen gesperrt mit Grund, weil gespiegelter Text unlesbar wäre [Vorschlag]) → Browser (gedrehtes Bild spiegeln, Export PDF/PPTX zeigt es gleich [nicht geprüft: Exporte müssen `spiegelH` kennen → X-02]) → Bau → Commit «K-11a: Spiegeln».
- Rückweg: Befehle entfernen. Grösse: S. Modell: Sonnet.

#### K-11b Gruppe als Ganzes drehen und skalieren, verschachtelt
- Quelle: F516; recherche.md:246–254; 09-transform.md:66–67, 78–80 (Kinder relativ / Delta-Matrix).
- Dateien: Ändern `src/js/13-objekte.js:146–158` (`L.gruppieren`, `L.drehe90`), `:509–533` (Drehen), `:534–563` (Skalieren) **(belegt)**; Neu Datensatz `seite.gruppen`.
- Hängt ab von: K-11a. Konflikt-Dateien mit: M-08, M-09, Sitzung «Hybrid-Vorschläge», X-02 (PPTX-Gruppen: `off/ext` aus dem Datensatz).
- Schnittstellen liefert: `seite.gruppen[g] = { id, eltern, drehung, spiegelH, spiegelV }`; Drehen einer Gruppe dreht alle Kinder um die Gruppenmitte und addiert die Drehung; Skalieren skaliert Lagen und Grössen; verschachtelt über `eltern` (Drehungen addieren, Skalierungen multiplizieren [F516]).
- Schritte: Prüffall (Gruppe frei drehen: heute nur 90° als Ganzes [13-objekte.js:148–157]) → Umsetzung → Browser → Bau → Commit «K-11b: Gruppen drehen und skalieren als Ganzes».
- Rückweg: Commit zurücknehmen; `seite.gruppen` wird ignoriert, Merkmal `gruppe` bleibt.
- Grösse: M. Modell: Opus.

### K-12 AutoFit (Text verkleinern / Form an Text)

#### K-12a Text verkleinern
- Quelle: F171, F172, F174, F175, F518.
- Dateien: Neu `src/js/12b-autofit.js` (+ REIHENFOLGE.json); Ändern `src/js/06-modell.js:497–501` (`font-size:calc(Xpt * var(--lw-fs,1))`, Abstände ebenso; ohne gesetztes `--lw-fs` gleiche Darstellung [vermutet]).
- Hängt ab von: K-05a (gleiche Stelle). Konflikt-Dateien mit: K-05a, K-05c, K-10d (06-modell.js); X-02 (PPTX `normAutofit fontScale` selbst schreiben, PptxGenJS kann es nicht [F175]).
- Schnittstellen liefert: `rahmen.autofit 'text'`; nur im Speicher `--lw-fs` am Rahmen-Element; `LW.autofit.faktor(rahmenId)` für Exporte.
- Schritte: Prüffall (Folientext zu lang: Überlauf) → Umsetzung (Binärsuche 0,5 bis 1 in 5-%-Schritten wie PowerPoint ganze Prozent [vermutet], nach `syncAusDom`; nie während IME) → Browser (Text wächst und schrumpft; Schreibmarke bleibt; Zeichen wechselt nicht beim Tippen sichtbar hin und her) → Bau → Commit «K-12a: Text an Rahmen anpassen».
- Rückweg: Datei entfernen; `calc` mit Vorgabe 1 bleibt harmlos.
- Grösse: M. Modell: Opus.
- Offen: Platzhalter neuer Folien sofort mit AutoFit? (PowerPoint-Vorgabe [vermutet]). David fragen.

#### K-12b Form an Text
- Quelle: F173.
- Dateien: Ändern `src/js/12b-autofit.js` (nach dem Lesen `r.h` = gemessene Höhe, im selben Schritt mit `anhaengen`).
- Hängt ab von: K-12a. Grösse: S. Modell: Sonnet. Commit «K-12b: Rahmen wächst mit dem Text».

### K-13 Abschnitte mit Seiteneinrichtung und Kopf/Fuss-Vererbung

#### K-13a Abschnittsmarke und `LW.abschnitte`
- Quelle: F019, F020, F028–F031, F515 [Stichwort und 0.1]; recherche.md:129; Entscheid A.
- Dateien: Ändern `src/js/06b-story.js` oder Neu `src/js/07b-abschnitte.js`; Ändern `src/js/07-dossier.js:54–62` (Zählung aus `LW.abschnitte(doc)`); Ändern `src/js/10d-fluss.js` (Marke = Seitenumbruch davor, neuer Abschnitt).
- Hängt ab von: K-03a (Hauptstory), K-04a. Konflikt-Dateien mit: 37-serie.js:233 (setzt `seite.abschnitt`), X-01 (sectPr im Export).
- Schnittstellen liefert: `LW.abschnitte(doc)` → `[{ nr, vonSeite, bisSeite, angaben }]`, Quellen: `block.abschnitt` (Flussdokument) oder `seite.abschnitt === true` (sonst).
- Schritte: Prüffall (Abschnitt nur für Zählung, keine Angaben) → Umsetzung → Browser (Seriendruck-Dokument wie vorher gezählt; im Flussdokument Abschnitt einfügen: Zählung beginnt neu) → Bau → Commit «K-13a: Abschnitte als Marke im Text».
- Rückweg: Commit zurücknehmen; Marken bleiben wirkungslos.
- Grösse: M. Modell: Opus.

#### K-13b Kopf und Fuss je Abschnitt, Vererbung, erste/gerade anders
- Quelle: recherche.md:129 (Kopf/Fuss erben vom vorigen Abschnitt, §17.10.5); GRUNDLAGEN.md:36; 51-kopffuss.js:1–3 («verschiedene Zeilen für gerade und ungerade Seiten» bewusst nicht drin).
- Dateien: Ändern `src/js/07-dossier.js:139–166` (`D.kopfFuss(doc, si)` nimmt die Angaben des Abschnitts, `null` = erbt), `src/js/51-kopffuss.js` (Dialog je Abschnitt).
- Hängt ab von: K-13a. Konflikt-Dateien mit: X-01 (headerReference je Abschnitt), 40-export-pdf.js (liest Kopf/Fuss über D.kopfFuss? [nicht geprüft]).
- Schritte: Prüffall → Umsetzung → Browser (zwei Abschnitte, zweiter erbt, dritter eigener; erste Seite anders; gerade/ungerade) → Bau → Commit «K-13b: Kopf- und Fusszeile je Abschnitt».
- Rückweg: Commit zurücknehmen; `doc.kopfzeile` gilt wieder überall.
- Grösse: M. Modell: Sonnet.

#### K-13c Ränder je Abschnitt
- Dateien: Ändern `src/js/06-modell.js:293–301` (`raenderAnwenden` je Abschnitt), `src/js/10d-fluss.js` (neue Seiten nehmen die Ränder ihres Abschnitts).
- Hängt ab von: K-13a. Grösse: S. Modell: Sonnet. Commit «K-13c: Seitenränder je Abschnitt».

#### K-13d Format und Ausrichtung (hoch/quer) je Abschnitt
- Quelle: GRUNDLAGEN.md:36.
- Dateien: **121 Lesestellen** von `.format.b/.h` in 20 Dateien [gemessen: grep], u. a. 13-objekte.js (14), 68b-vorlagenpakete.js (11), 60-bilder.js (11), 06-modell.js (10), 42-export-pptx.js (7), 40-export-pdf.js (4). Umstellung auf `LW.seitenFormat(doc, seite)`.
- Hängt ab von: K-13a. Konflikt-Dateien mit: fast allen Paketen, X-01, X-02, 13-objekte.js (belegt).
- **Entscheid nötig:** Gross (L/XL). Empfehlung: erst nach Welle X, als eigene Teilschritte je Datei. Grösse: L. Modell: Opus (Plan), Sonnet (je Datei).

---

## 5. Abhängigkeiten und Parallelarbeit

### 5.1 Graph
```mermaid
graph TD
  K01a[K-01a Story-API] --> K01b[K-01b Ansicht]
  K01b --> K01c[K-01c Undo Story]
  K01b --> K01d[K-01d v3 / alsV2  + X-06]
  K01b --> K01e[K-01e Schreibstellen]
  K01c --> K02a[K-02a Verketten Logik]
  K02a --> K02b[K-02b Verteilen]
  K02b --> K02c[K-02c Ports]
  K02c --> K02d[K-02d Tasten]
  K02b --> K04a[K-04a Umbruchregeln]
  K04a --> K03a[K-03a Fluss einschalten]
  K03a --> K03b[K-03b Seiten anlegen]
  K03b --> K03c[K-03c Scheiben]
  K03b --> K03d[K-03d Seitenbefehle]
  K01e --> K03d
  K04a --> K04b[K-04b Zeilen, Spike + Halt]
  K04b --> K04c[K-04c Witwen]
  K01c --> K06a[K-06a Transaktion]
  K06a --> K06b[K-06b Tippen je Story]
  K03b --> K06b
  K05a[K-05a basiert auf] --> K05b[K-05b Folge]
  K05a --> K05c[K-05c Zeichenvorlagen]
  K05a --> K05d[K-05d Abweichung]
  K05a --> K12a[K-12a Text verkleinern]
  K12a --> K12b[K-12b Form an Text]
  K05a --> K10d[K-10d Grundlinien]
  K01d --> K08a[K-08a Ebenen]
  K08a --> K08b[K-08b Ausgabe]
  K08a --> K07a[K-07a Umfluss]
  K07a --> K07b[K-07b Bedienung]
  K01d --> K09a[K-09a Muster]
  K09a --> K09b[K-09b Überschreiben]
  K09b --> K09c[K-09c Musteransicht, nur mit Ja]
  K10a[K-10a Hilfslinien, wartet auf 13-objekte] --> K10b[K-10b Lineal, nach O-05]
  K10a --> K10c[K-10c Raster]
  K11a[K-11a Spiegeln] --> K11b[K-11b Gruppe, wartet auf 13-objekte]
  K03a --> K13a[K-13a Abschnitte]
  K04a --> K13a
  K13a --> K13b[K-13b Kopf/Fuss]
  K13a --> K13c[K-13c Ränder]
  K13a --> K13d[K-13d Format, nach Welle X]
  K06c[K-06c Prüfung, nur lesen]
```

### 5.2 Stränge, die parallel laufen dürfen (je ein schreibender Ausführender, verschiedene Dateien)
| Strang | Schritte (in dieser Folge) | Dateien |
|---|---|---|
| 1 Story/Fluss | K-01a, K-01b, K-01c, K-01e, K-02a, K-02b, K-02c, K-02d, K-04a, K-03a, K-03b, K-03c, K-03d, K-04b, K-04c | 06b-story.js, 10d-fluss.js, 13d-ketten.js, 00-kern.js, 10-editor.js, 11-seiten.js |
| 2 Vorlagen | K-05a, K-05b*, K-05c, K-05d, K-12a, K-12b, K-10d | 06c-kaskade.js, 06-modell.js, 12-text.js, 12b-autofit.js |
| 3 Objekte | K-11a*, K-08a, K-08b, K-07a*, K-07b | 63-ausrichten.js, 13f-ebenen.js, 13e-umfluss.js |
| 4 Muster | K-09a*, K-09b* | 67b-muster.js, 06-modell.js (nur medienIds/formatSetzen) |
| 5 Lesen | K-06c | keine |

\* berührt 10-editor.js oder 06-modell.js: **Diese Stellen sind Engpässe.** Regel: Wer 10-editor.js oder 06-modell.js ändert, hat die Datei allein; die mit \* markierten Schritte warten, bis der Strang 1 bzw. 2 den laufenden Schritt an dieser Datei abgeschlossen hat. Die Eingriffe in 10-editor.js sind bewusst klein (Haken, Ausnahmen), damit sie schnell vorbei sind.

### 5.3 Reihenfolge-Vorschlag (seriell gedacht, falls nur ein Ausführender)
K-01a → K-01b → K-01c → K-01d (mit X-06) → K-01e → K-05a → K-02a → K-02b → K-02c → K-02d → K-04a → K-06a → K-03a → K-03b → K-06b → K-03c → K-03d → K-05b → K-05c → K-05d → K-12a → K-12b → K-11a → K-08a → K-07a → K-07b → K-08b → K-09a → K-09b → K-13a → K-13b → K-13c → (Spike K-04b mit Halt) → K-04c → K-10a/K-11b (wenn 13-objekte.js frei) → K-10b (nach O-05) → K-10c → K-10d → K-09c (nur mit Ja) → K-13d (nach Welle X).

### 5.4 Berührungen mit anderen Wellen
- **X-06** teilt K-01d (Version, Migration, Rückweg): gemeinsam planen.
- **X-01** braucht K-01 (Story → `txbx`/`linkedTxbx id seq` [F089, F093]), K-04a (Umbruchfelder), K-05 (basedOn, rStyle), K-13 (sectPr).
- **X-02** braucht K-11 (Gruppen `off/ext/chOff/chExt`), K-12a (fontScale selbst schreiben), K-02 (Kette auflösen).
- **X-04** (HTML-Dossier/Lernpfad-Import) entscheidet, ob Importe mit `fluss 'an'` und Hauptstory anlegen.
- **M-05** (Überlauf-Warnung) und K-02b ändern dieselbe Messung [10-editor.js:569–617]: M-05 zuerst, K-02b baut darauf.
- **O-04/O-08/O-05/O-02**: Oberfläche zu K-05, K-08, K-10b, K-02c/K-07b.

---

## 6. Offen, Vorschläge für neue IDs, Fragen an David

### 6.1 Neue IDs (passen in keinen Schritt)
- **NK-01 Verankerte Objekte am Absatz** (Word `wp:anchor`, InDesign Ankerzeichen [recherche.md:132, 333]): Im Fluss bleiben freie Objekte sonst auf ihrer Seite stehen, während der Text wandert (K-03b). Gross M/L; nach K-03 und K-07.
- **NK-02 Satzqualität statt Absatzsetzer**: Der Browser bricht Zeile für Zeile um; InDesign hat den Absatzsetzer [F-Nummern zu «Absatzsetzer» nicht gesucht; recherche.md:344–349]. Vorschlag: `hyphens:auto` (gibt es bei «block» schon [06-modell.js:403]) und `text-wrap: pretty` je Vorlage als Annäherung [vermutet: Browser-Unterstützung prüfen]. S.
- **NK-03 Verlaufsbereich** (Liste der Rückgängig-Schritte, InDesign «Verlauf» [03-indesign.md:84]): Oberfläche, nutzt `LW.verlaufStand` [00-kern.js:443]. S/M.
- **NK-04 Referenzdokumente für Vorher/Nachher**: feste Testkopien bestehender Dokumente (Dokument, Präsentation, Lernpfad, Seriendruck) und ein Seitenbild-Vergleich; Grundlage für K-03a, K-05a, K-12a und die Pflicht «Probe von bestehenden Dokumenten» [NOTIZ-Hybrid-Editor.md:157–158]. Falls X-06 das schon enthält, entfällt NK-04.

### 6.2 Nicht in Welle K (ausdrücklich nicht drin)
- Spalten im Textrahmen (Scribus [08-scribus.md:38]): nicht im Katalog; als N-Vorschlag möglich, wenn David es will.
- Lauf-Array statt HTML im Absatz.
- Markierung über mehrere Rahmen (Stufe 2 von K-02d).
- Halbautomatischer/automatischer Fluss beim Platzieren (InDesign Alt/Umschalt).
- Exakte Grundlinien mit Schriftmetriken.
- Textpfade (InDesign `textContainers` können Pfade sein [F255]).

### 6.3 Entscheide, die David treffen muss (gesammelt)
1. (a) Zwei Stufen beim Fluss, Spike für zeilenweise mit Halt.
2. (b) contenteditable je Rahmen bleibt.
3. (c) Rückgängig hybrid.
4. (d) ES5-Schreibweise, moderne Laufzeit; Mindestversion Safari?
5. S: Story-Ansicht mit eingefrorenem Array.
6. A: Abschnitt als Marke am ersten Absatz.
7. B: Bestehende Dokumente ohne Fluss; Einschalten verlustfrei; neue Dokumente mit Fluss?
8. M: Musteransicht trotz früherer Vereinfachung (K-09c)?
9. G: Gruppe flach mit Datensatz.
10. Seiten ziehen im Flussdokument sperren (K-03d)?
11. Grundlinienraster nur näherungsweise (K-10d)?
12. AutoFit als Vorgabe für neue Folien (K-12a)?
13. Kontur-Umfluss (K-07c) und Format je Abschnitt (K-13d) jetzt oder später?
14. Bibliothek «Guides» für das Lineal: Empfehlung nein (Eigenbau).
