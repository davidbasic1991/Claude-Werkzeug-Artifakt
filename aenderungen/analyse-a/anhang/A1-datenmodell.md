# A1 Röntgenbild: Datenmodell und Fluss-Engine (Lernwerkzeug)

Stand: 2026-11-28, Subagent Sonnet-A1. Nur lesend am Projekt. Kennzeichnung je Aussage: **gelesen** (Code gesehen, Datei:Zeile), **gemessen** (Node-Skript oder Befehl gelaufen), **vermutet** (nicht belegt). Nichts davon ist im Browser geprüft. Messskripte (nur lesend, laden `src/js` ohne Browser): `analyse-a/mess.js`, `mess-ablage.js`, `mess-abschnitt.js`, `mess-leer.js`, `mess-gold.js` im selben Ordner. Der Umbruch selbst (Messen im DOM) ist in Node nicht messbar; dazu nur Code-Lesung.

Bestehende Testreihen (gemessen, heute gelaufen): test-story 103, test-fluss 84, test-abschnitte 84, test-anker 49, test-bogen 49, test-kaskade 108, test-modellfelder 42, test-import-fluss 16, test-ebenen 48, test-umfluss 38, test-kern 38, alle grün. Sie prüfen Buchhaltung, nicht Layout.

## 0. Kurzantwort auf die Leitfrage

Trägt das Modell gleichzeitig Textfluss, freie Platzierung, Abschnitte, Lernpfad-Bausteine und 150+ Seiten?

- **Textfluss + freie Platzierung: ja, mit Naht.** Freie Rahmen stehen in `seite.rahmen`, der Fliesstext in `doc.stories[id].bloecke` (06b-story.js:1-8). Verankerte Objekte werden aber aus DOM-Messung zurück ins Modell geschrieben (13i-anker.js:11-14): abgeleitete Werte sind gespeichert.
- **Textfluss + Abschnitte: ja, nur im Fluss.** Abschnitt = Marke `block.abschnitt` im Haupttext (07b-abschnitte.js:13-20). Ohne Textfluss gibt es keinen von Hand setzbaren Abschnitt (07b-abschnitte.js:174). Die Seitenzuordnung kommt aus einer flüchtigen Messung (B03), nicht aus dem Modell.
- **Textfluss + Lernpfad: nein, absichtlich ausgeschlossen** (10d-fluss.js:469, 06b-story.js:291, 13i-anker.js:115). Lernpfad ist ein zweites, eingebettetes Modell (`doc.lernpfad.studio`, `seite.lp`, Blocktyp `lp`).
- **150+ Seiten: Modell ja, Schicht darunter nicht.** JSON-Grösse und Rechenzeit sind unkritisch (gemessen, 150 Seiten: 746 KB, Speichern 2 ms stringify). Kritisch sind Rückgängig-Speicher (gemessen +262 MB bei 200 Schritten, B05), Ablage-Teilung der Hauptstory (B06) und die quadratische Blocksuche `LW.block` (B07).
- **Kern-Befund:** Die Einteilung des Textes auf Seiten (`F.stand`) ist nicht im Modell (10d-fluss.js:16). Alles, was Seitenzahlen braucht (Verzeichnis, Abschnitte, Fussnotennummern, Exporte), hängt an einer Browsermessung.

## 1. Heutiges Datenmodell

### 1.1 Versionen und Migrationen

| Stufe | Wo | Was | Quelle |
|---|---|---|---|
| `LW.MODELL_V = 3` | 06-modell.js:5 | Obergrenze, die der Code kennt. Höheres `doc.v` wird `nurLesen` und nie gespeichert | 06-modell.js:411, 16-rahmen.js:236 |
| v1 → v2 | 06-modell.js:408-431 | fehlende Felder mit Vorgaben füllen (`vorlagen`, `raender`, `format`, `seiten[].notizen`, `rahmen.typ/platzhalter/bloecke`, `sprache`), nichts wegwerfen | gelesen |
| v2: optionale Felder | 06-modell.js:307-405 | `LW.modellFelderBereinigen`: `nummerierungen`, `objektformate`, `bogen`, `seitenfarbe`, `wasserzeichen`, `rahmen.anker`. Kein Versionssprung, unbrauchbare Werte werden gelöscht | gelesen |
| v3 | 06b-story.js:55, 04-ablage.js:321 | `LW.braucheV3` = hat Stories, hat Muster (`doc.muster`, `seite.muster`, `rahmen.vonMuster`) oder Ebenen/verborgene Objekte. `doc.v` wird erst beim Speichern auf 3 gesetzt (`zielVersion`) | gelesen |
| Migrationstabelle | 06d-migrationen.js:16-34 | `LW.migriereSchritt(n, fn)` ab Stufe 3; **gemessen: leer** (`LW.MIGRATIONEN = []`, kein Aufruf ausserhalb 06d; `migrationNoetig(2) = false`) | gemessen |
| Ansicht anbringen | 06b-story.js:393-399 | hängt hinter `LW.migriere` und setzt die Getter `rahmen.bloecke` an Story-Rahmen. 06d hängt sich danach dran: Reihenfolge `06 → 06b → 06d` (06d-migrationen.js:36-39) | gelesen |
| Sicherung | 04-ablage.js:305-345 | vor dem ersten Speichern nach einer eingetragenen Stufe wird der Rohtext als Fassung `{sicherung:true, v}` abgelegt | gelesen |
| Invarianten | 06d-migrationen.js:96-121 | I1 Ids, I2 Typen, I3 Text je Absatz (nur Klartext, 06d:57-61), I4 Geometrie, I5 übrige Felder (ohne `seiten`, `stories`, `v`, `migration`), I7 Medien, I8 Lernpfad, I9 idempotent, I11 Rahmen-/Blockfelder (ohne `html`, 06d:64) | gelesen |
| Rückweg | 06b-story.js:374-391 | `LW.alsV2(doc)`: Kopie ohne Stories, jeder Rahmen trägt seinen gemessenen Anteil | gelesen |

Es gibt also **keine** ausgeführte Migration ausser v1→v2. v3 wird durch Merkmale erkannt, nicht durch eine Umstellung. Goldene Dokumente (`werkzeuge/gold/dokumente`) sind alle v2 ohne Stories (gemessen: Python-Lesung der 4 Dateien: `stories` leer, `fluss` fehlt). Das Standardformat neuer Dokumente (Textfluss an, 16-rahmen.js:310-313) ist darin **nicht** abgedeckt.

### 1.2 Baum

```
doc
├─ id 'd_…'            string   LW.neuesDokument 06-modell.js:232            liest: überall
├─ titel, art          string   art: 'dokument' | 'praesentation' | 'htmldossier' (35-htmldossier.js:75)
├─ v                   int      06-modell.js:408 (1,2), 04-ablage.js:354 (zielVersion beim Speichern)
├─ erstellt, geaendert ISO      LW.aendern 00-kern.js:464; geaendert fehlt im Rückgängig-Kopf (00-kern.js:335)
├─ migration[]         {von,nach,zeit}   06d-migrationen.js:30   (nur nach eingetragener Stufe; heute nie)
├─ nurLesen            bool     06-modell.js:411  (Laufzeit, nie gespeichert; gemessen: v9 → true)
├─ sprache             'de-CH'; silbentrennung (88-sprache.js:156); eigeneWoerter (89-sprache-rechtschreibung.js:124)
├─ format {b,h}, raender {o,r,u,l}      mm; schreibt LW.formatSetzen 06-modell.js:136, LW.raenderAnwenden :295
├─ vorlagen {id → Formatvorlage}        06-modell.js:198 standardVorlagen; Kaskade 06c-kaskade.js (basis, folge, umbruch, nummer …)
├─ nummerierungen {id}, objektformate {id}, bogen, seitenfarbe, wasserzeichen   06-modell.js:312-323 (optional, bereinigt 381)
├─ stil {tabelle,liste,kopfFuss,kaesten,folie,toene}   68b-vorlagenpakete.js:161; farben/design/designFarben 68-designs.js
├─ grundlinie {abstand}, raster {abstand}   13g-hilfslinien.js:41,130
├─ kopfzeile, fusszeile {links,mitte,rechts,ersteAnders,…}   51-kopffuss.js; je Abschnitt überschreibbar
├─ fussnoten {id → {html}}  52-fussnoten.js:86 ; kommentare [{id,autor,zeit,text,erledigt,antworten,anker}] 96-kommentare.js:2
├─ schutz {art,…} 97-schutz.js ; serie {…} 37-serie.js ; foliennummer 66-folien.js:291
├─ master {hintergrund, elemente[]} 67-master.js ; muster {id → {id,name,basis,hintergrund,elemente}} 67b-muster.js:115 ; layouts 67-master.js:106
├─ ebenen [{id,name,sichtbar,gesperrt,druck}] 13f-ebenen.js:2
├─ fluss               'an' | 'aus'   06b-story.js:238,246 ; liest 07b:152,174, 11-seiten.js:49   (zweite Wahrheit neben stories[…].art==='haupt', B04)
├─ stories {id → story}  06b-story.js:137,211
│   └─ story { id 'st_…', art:'text'|'haupt', rahmen:[rahmenId…], bloecke:[Block…] }
│        Reihenfolge der Rahmen nur hier (06b-story.js:1-3); Zuordnung Block→Rahmen NICHT gespeichert (F.stand)
├─ lernpfad {studio, css, medien{name→mediumId}}   59-lernpfad.js:89-96 ; liest 06-modell.js:254 (medienIds), 10-editor.js:204
├─ lernziele, sollMinuten (80-pruefregeln.js:702,750), klasse (41-bibliothek-plus.js:96), lernsituation, vorlagenpaket (68b:236)
├─ html, seitenZahl, quelle    nur art 'htmldossier' (35-htmldossier.js:75), seiten:[]
└─ seiten [Seite…]
    Seite { id 's_…', layout:'text'|…, notizen:string, rahmen:[Rahmen…],
            lp?{id,label,vorlage,zone,…}          59-lernpfad.js:74-87
            abschnitt?:true                       Seriendruck 37-serie.js (07b-abschnitte.js:15)
            muster?, ohneMaster?, musterSeite?    67b-muster.js:133, 67-master.js:131, 67b-musteransicht.js
            fassung?:'lehr'|'lern'                07-dossier.js:355 / 69-seitenvorlagen.js:62
            hilfslinien?[{id,achse,pos}]  gruppen?{id→{…}}  animationen?[]  uebergang?  aufnahme?{medienId}
          }
    └─ Rahmen { id 'r_…', typ:'text'|'bild'|'form'|'medium'|'zeichnung', platzhalter:string|null,
                rolle:'haupt'|'titel'|'inhalt'|'zusatz'|'frei', x,y,b,h (mm), drehung,
                bloecke:[…]  ODER  story:'st_…' (dann ist bloecke eine nicht aufzählbare Ansicht, 06b-story.js:77-81),
                anker?{block,art,dx,dy}  umfluss?  umflussAbstand?  umflussIgnorieren?  ebene?  verborgen?  gesperrt?  gruppe?
                stil?  einpassen?  bildlage?  objektformat?  vonMuster? eigen? geloest?  link?('@seitenId'|URL)  fassung?
                medienId?, posterId?, alt?, dekorativ?, spiegelH/V?  (Bilder, Formen, Medien: LW.rahmentyp 13-objekte.js:22, 62-formen.js:602, 74-medien.js:226, 75-zeichnen.js:86) }
        └─ Block (LW.blocktyp 00-kern.js:584; 7 Typen, gezählt):
             absatz   { id, typ, vorlage, html, liste{art,ebene,def,neu}|null, ausrichtung, zeilenhoehe?, fassung?, davor?,
                        umbruch?{seiteVorher,keepNext,keepLines,ausFluss}, abschnitt?{kopf,fuss,raender,ausrichtung}, format? }
             tabelle  { kopfzeilen, spalten, zeilen[[Zelle]], format?, fassung? }       30-tabellen.js:91
             bild     { medienId, alt, dekorativ, b, v, ausrichtung, beschriftung? }     06-modell.js:275
             feld     { art, name, beschriftung, zeilen, pflicht, gruppe?, wert?, … }   09-feld.js:2-12
             verzeichnis { titel, … }                                                    07-dossier.js:293
             kasten   { art, titel?, text, eintraege?, loesung?, fassung? }              59-kasten.js:2-6
             lp       { art, props }  (Studio-Baustein; 31 Arten, B12)                   59-lernpfad.js:200
```

Wer schreibt Blöcke ins Modell: **der Editor liest sein DOM zurück.** `E.syncAusDom` (10-editor.js:536) ruft nach 400 ms Tipppause (10-editor.js:999) `leseRahmen(rEl, rahmen)` (10-editor.js:461) auf, das `rahmen.bloecke = neu` setzt; bei Story-Rahmen ersetzt der Setter nur den Anteil in der Story (06b-story.js:67-76). Alles in `LW.aendern` (00-kern.js:390) mit Abbild je Seite und je Story. Der Fluss misst danach neu (10d-fluss.js:591, Ereignis `text-gelesen`).

## 2. Befunde

Format je Befund: Kennzeichnung, Beleg, Ursache → Folgefehler → Randfälle → Gegenprobe → Lösung (Aufwand S/M/L, Risiko).

### B01 [TRÄGT] Datenhaltung der Hauptstory: eine Wahrheit, Rahmen als Ansicht — gelesen und gemessen
- Beleg: 06b-story.js:1-8, :59-81. Seite als JSON enthält keine Story-Blöcke (test-story.js, 103 Prüfungen grün). `S.kopie` (06b:363) liefert für Exporte Kopien mit echten Blöcken: gemessen 5 ms bei 150, 52 ms bei 600 Seiten.
- Urteil: Die Grundentscheidung «Text lebt in der Story, Rahmen zeigen einen Anteil» trägt Textfluss, freie Rahmen und lange Dokumente. Die Probleme liegen an den Rändern (B02 bis B08).

### B02 [WIDERSPRUCH] Doppelte Wahrheit Story vs. `rahmen.bloecke`: 370 direkte Zugriffe, Ansicht wirft beim Schreiben — gemessen
- Beleg: Zähler wie `pruefen.sh:23`: **370** Treffer von `.bloecke` ausserhalb 06b-story.js in 60 Dateien (gemessen, identisch mit `werkzeuge/q01/bloecke-grundwert.txt`, `SUMME 370`). Grösste: 59-lp-einfuegen.js 21, 00-kern.js 19, 10d-fluss.js 18, 68b-vorlagenpakete.js 17, 57-bausteine.js 15, 48-import-html.js 15, 93-vergleich.js 14.
- Ursache: Die Ansicht ist ein Getter, der bei jedem Zugriff `st.bloecke.slice(von,bis)` plus `Object.freeze` baut (06b-story.js:59-66). Schreibzugriffe `push/splice` am Getter werfen absichtlich (06b:3-6).
- Folgefehler: Jede nicht umgestellte Schreibstelle wirft in `LW.aendern` → Rollback + Fehlermeldung (00-kern.js:404-412). Gelesen: von den 5 Dateien mit `.bloecke.push/splice` ausserhalb 06b ist 06d-migrationen.js:76 ein anderes Feld (`ids.bloecke`); 40-export-pdf.js:487-494 und 93-vergleich.js:608/668 arbeiten auf Kopien (X-06c), 69-seitenvorlagen.js:71-74 auf einer noch nicht verketteten neuen Seite, 13d-ketten.js:213 auf der Story selbst: aktuell kein offener Fall gefunden. Aber jede Stelle muss einzeln so geprüft sein; der Zähler verhindert nur Zuwachs, nicht Fehler.
- Randfälle: leeres Dokument (1 Rahmen, 1 leerer Block: gemessen ok). Rückgängig: Getter werden nach `setze` neu angebracht (00-kern.js:357). Export: nur über `S.kopie`.
- Gegenprobe: `node mess.js` und `grep -nE "\.bloecke\.(push|splice|unshift|pop)\(" src/js/*.js`; im Browser ein Flussdokument mit jedem Befehl bearbeiten (nicht geprüft).
- Lösung: (a) kurzfristig: Schreib-API `LW.setzeBloecke(rahmen, liste)` / `LW.bloeckeAendern(rahmen, fn)` statt `r.bloecke = …`, Aufwand M. (b) langfristig: `rahmen.bloecke` für Story-Rahmen ganz abschaffen, 370 Stellen auf `LW.rahmenBloecke` umstellen und den Grundwert auf 0 senken, Aufwand L, Risiko mittel (Exporte). Reihenfolge: zuerst Lesestellen in Exporten, zuletzt Editor.

### B03 [SYSTEMBRUCH] Seitenzuordnung der Blöcke ist nicht im Modell, sondern Browsermessung — gemessen und gelesen
- Beleg: `F.stand` «nie gespeichert, nie im Rückgängig-Abbild» (10d-fluss.js:1-4, :16). Ohne Messung zeigt der erste Rahmen alles, die übrigen nichts (06b-story.js:62; 10d-fluss.js:24-30).
- Gemessen (`mess-abschnitt.js`): Flussdokument mit 3 Seiten, Abschnittsmarke an Block 3. Vor der ersten Messung: `LW.abschnitte(d).length = 1`, Seite 1 zeigt 6 Blöcke, Seiten 2 und 3 zeigen 0. Nach `F.setze`: 2 Abschnitte `[[0,0],[1,2]]`. Das gespeicherte Seiten-JSON enthält keine Zuordnung.
- Ursache: Layout ist ein Messergebnis des Browsers (Schrift, Zoom, Platform). 10d-fluss.js:285 misst nur, wenn das gezeigte Dokument das offene ist.
- Folgefehler: Alles, was `rahmenBloecke` je Seite liest, ist vor der Messung falsch: Verzeichnis-Seitenzahlen und Fussnotennummern (`D.index`, 07-dossier.js:85-135), `LW.abschnitte` (07b:13-20), Kopf-/Fusszeile je Abschnitt, Hinweise. Exporte lesen `F.stand` mit (45-export-word.js:1666, `S.kopie` nutzt `S.anteil`).
- Randfälle: **Öffnen**: `doc-geladen` → `F.vergiss`, `F.plane(null)` (10d:604); bis die Zeitscheiben (30 ms, 10d:380) durch sind, steht der gesamte Text im ersten Rahmen und wird gezeichnet (E.zeichne 10-editor.js:266-278, vermutet: Aufbau aller Blöcke in Seite 1, danach 150 Neuzeichnungen). **Modus «Lernende»**: keine Messung (`gefilterte Sicht`, 10d:285), die Lernendenseiten übernehmen die Lehrer-Einteilung (F.filtere 07-dossier.js:363 kopiert Anteil, `storiesAusRahmen` 07-dossier.js:33): Lücken, wo «Nur Lehrperson» fehlt, keine Neuverteilung (gelesen, im Browser nicht geprüft). **Anderes Gerät/andere Schrift**: andere Seitenzahl; im Modus «Bearbeiten» legt `nachfuehren` (10d:425-461) beim Öffnen Seiten an oder entfernt sie als eigenen Schritt «Seiten nachgeführt»: das Dokument wird beim blossen Öffnen geändert und neu gespeichert (16-rahmen.js:563). **Rückgängig**: nach Undo ist `neuZaehler`-Anlage gesperrt, solange Wiederholen-Schritte da sind (10d:419-422): bleibender Übersatz ohne Seite bis zur nächsten Eingabe. **Ohne Editor** (Node, Import-Test, Export aus der Bibliothek): keine Seitenzuordnung (test-import-fluss.js ersetzt das Messen durch eine Attrappe).
- Gegenprobe: `node analyse-a/mess-abschnitt.js` (gemessen). Im Browser: Dokument mit 40 Seiten öffnen, vor Ende der Messung `LW.abschnitte`/`LW.dossier.index` abfragen; Schriftart wechseln, speichern, anderes Gerät öffnen (nicht geprüft).
- Lösung: (1) Messergebnis als **Cache** speichern: `story.verteilung = {rahmenId: anzahl}` plus Stempel (Format, Ränder, Schriftfamilien, Version des Umbruchcodes); beim Laden sofort verwenden, bei abweichendem Stempel neu messen; im Rückgängig-Abbild weglassen. Aufwand M, Risiko niedrig (Cache darf fehlen). (2) Alle Leser der Seitenzuordnung hinter eine Funktion `LW.seiteVon(blockId)` stellen, die «Messung nötig» meldet. Aufwand M. (3) Modus «Lernende»: eigene Messung auf der gefilterten Kopie, Aufwand M-L.

### B04 [WIDERSPRUCH] Doppelte Flaggen: `doc.fluss` und `stories[…].art === 'haupt'` — gelesen
- Beleg: Setzen nur in 06b-story.js:238 und 246. Lesen mit beiden Bedingungen: 11-seiten.js:49 (`fluss === 'an' && hauptstory`), 07b-abschnitte.js:152, :174, 14c-band-daten.js:240 (nur `fluss`).
- Folgefehler: Ein Stand mit Hauptstory, aber `fluss` fehlt (Fassung zurückholen via `LW.ersetzeInhalt`, 16-rahmen.js:333, oder zu altes Programm): Abschnittsbefehl und Seitensperre gelten nicht, das Band meldet «kein Fluss». Umgekehrt `fluss:'an'` ohne Story: Befehle erwarten eine Story und melden Fehler.
- Randfall leeres Dokument: gemessen ok (`fluss:'an'`, 1 Story, 1 Rahmen, 1 leerer Block, v wird erst beim Speichern 3).
- Gegenprobe: Dokument mit Hauptstory ohne `fluss` in `LW.migriere` schicken und `LW.seitenFluss.imFluss()` prüfen.
- Lösung: `doc.fluss` nur noch ableiten (`LW.story.hauptstory(doc) != null`), Feld weiterschreiben für ältere Programme. Aufwand S, Risiko niedrig. Migration M4 (Abschnitt 3.3).

### B05 [LÜCKE] Rückgängig speichert die ganze Story je Schritt: 262 MB bei 150 Seiten — gemessen
- Beleg: `aufnahme` (00-kern.js:333-343) schreibt `JSON.stringify(doc.stories[id])` vorher und nachher; Verlauf bis `MAX_SCHRITTE = 200` (00-kern.js:298). Eine Story ist eine Einheit, auch die Hauptstory von 150 Seiten.
- Gemessen (`mess.js`, Text ASCII, 8 Absätze je Seite, 200 Schritte «Tippen» in einer Seite): Heap-Zuwachs **87 MB bei 50, 262 MB bei 150, 520 MB bei 300, 1054 MB bei 600 Seiten**. Linear in Seitenzahl × Schritte. Bei Umlauten und Formatierung bis doppelt (V8-Zeichenkette zweibyte, vermutet).
- Folgefehler: Browser-Tab bricht ab oder friert ein (vermutet, nicht im Browser geprüft); Rückgängig nach vielen Schritten wird träge, weil `setze` die ganze Story per `JSON.parse` zurückholt (00-kern.js:345-353). Tipp-Zusammenfassung hilft nur innerhalb von 1 s/3 s (00-kern.js:447).
- Randfälle: Nicht-Fluss-Dokumente sind unkritisch (gemessen gold-60-seiten: ~5 KB je Schritt, nur geänderte Seiten werden abgelegt). Lernpfad ebenso (Seiten als Einheiten).
- Gegenprobe: `node --expose-gc mess.js 150 8` (Zeile «Heap-Zuwachs»).
- Lösung: Verlauf auf **Blockebene** speichern: je Schritt nur geänderte Blöcke `{storyId, ops:[{index, vorher, nachher}]}` (oder Blockliste vorher/nachher mit Block-IDs, unveränderte Blöcke geteilt). Das ändert das Modell nicht. Aufwand M-L (00-kern.js `aufnahme`, `setzeStories`, `markeAusUnterschied` :301), Risiko mittel: Alle Rückgängig-Tests (test-kern, test-story) müssen weiter grün sein. Zwischenlösung: `MAX_SCHRITTE` an Dokumentgrösse koppeln (S, aber verkürzt die Rückgängig-Tiefe: nach Regel 2 vorher fragen).

### B06 [LÜCKE] Ablage teilt die Hauptstory nach Zeichen, nicht nach Blöcken: 6 von 8 Teilen neu geschrieben für 1 Zeichen — gemessen
- Beleg: `einheiten` (04-ablage.js:131-165) macht Kopf, je Seite, je Story eine Einheit; `teileNachSeiten` (166-) packt Einheiten bis 150000 Zeichen / `MAX_BYTES = 190000` (04-ablage.js:5); eine **einzelne** Einheit über der Grenze wird mit `teile()` (68-77) an Zeichenpositionen in 150000er-Stücke zerlegt.
- Gemessen (`mess-ablage.js`, 150 Seiten, Story 720 000 Zeichen): erstes Speichern 8 Teile; **+1 Zeichen am Anfang → 6 von 8 Teilen neu**, in der Mitte 4 von 8, am Ende 2 von 8, nur Titel 2 von 8 (Kopf + Rest). 300 Seiten: 11 von 13 am Anfang. Kommentar 04-ablage.js:129-130 («Tippen schreibt nur deren Teil») stimmt nur bis zur Teilgrösse.
- Ursache: Verschiebung aller folgenden Zeichen verändert alle Teile hinter der Änderung (Fingerabdruck, 04-ablage.js:116-125).
- Folgefehler: Autospeichern alle 1,5 s nach Änderung (16-rahmen.js:563) schreibt bei Konto-Ablage bis zu 8-13 Datenbankeinträge je Tippschritt (je 3 gleichzeitig, 04-ablage.js:195-210); bei Datei-Ablage gleich viele Dateien.
- Randfall **Browser-Ablage**: `localStorage`, Grenze des Browsers vermutet ~5 Mio. Zeichen (04-ablage.js:28-35). Gemessen: Dokument 150 Seiten = 0,78 Mio. Zeichen, **mit einer Fassung 1,55 Mio.** (300 Seiten: 3,1 Mio.). `fassungSpeichern` legt je Fassung eine **volle Kopie** ab (04-ablage.js:411-), automatisch alle 10 Minuten bei Änderungen (16-rahmen.js:470, :544-546), bis 20 (`MAX_AUTO_FASSUNGEN`, :6): bei 150 Seiten wäre das 15 Mio. Zeichen. Fehler beim Auto-Fassungsspeichern landen nur in der Konsole (16-rahmen.js:546). Das Hauptdokument kann dadurch mit «Browser-Speicher voll» scheitern (04-ablage.js:32).
- Gegenprobe: `node mess-ablage.js 150 8` (gemessen); im Browser `LW.ablage.stat.letzte` nach einem Tippschritt in grossem Fluss-Dokument (nicht geprüft).
- Lösung: (1) Story an **Blockgrenzen** teilen: Einheit = Blockbereich, Schlüssel aus der ID des ersten Blocks, damit eine Änderung nur ihren Bereich verschiebt. Kein Modellwechsel (nur 04-ablage.js `einheiten`). Aufwand M, Risiko mittel (Lesen alter Köpfe muss weiter gehen: `tg`/`gen` bleibt). (2) Fassungen als Teil-Deltas oder an Blockbereichen deduplizieren (Fingerabdruck existiert schon), Aufwand M-L. (3) Für Browser-Ablage Kontingent anzeigen und Fassungszahl begrenzen, Aufwand S.

### B07 [LÜCKE] `LW.block(id)` ist quadratisch in der Seitenzahl — gemessen
- Beleg: 00-kern.js:270-280: Schleife über Seiten × Rahmen × `r.bloecke.length` / `r.bloecke[k]`. Bei Story-Rahmen löst jeder dieser Zugriffe den Getter aus (Slice + Freeze + `F.teil` über alle Rahmen der Kette, 06b-story.js:59-66, 10d-fluss.js:34-44). Kosten ≈ Rahmen² × Blöcke je Seite.
- Gemessen (letzter Block, 8 Blöcke je Seite): **2,2 ms bei 50, 21 ms bei 150, 56 ms bei 300, 213 ms bei 600 Seiten.** Es gibt 95 Zeilen mit `LW.block(` in 31 Dateien (gezählt); Statuszeile (16-rahmen.js:578) und Band (14c-band-daten.js:237,244) rufen es bei jeder Auswahländerung.
- Folgefehler: Bei 300+ Seiten merkbare Verzögerung je Klick (vermutet; nicht im Browser geprüft). Im Browser kommt DOM-freies Rechnen noch hinzu.
- Lösung: Index `blockId → {rahmen, seite, index}` neben `D.index` (07-dossier.js:85), bei `doc-geaendert` und `text-gelesen` ungültig machen; oder `LW.block` zuerst über `story.bloecke` suchen (eine Liste, linear in Blöcken) und erst dann den Rahmen über `F.teil`. Aufwand S-M, Risiko niedrig.

### B08 [TRÄGT mit Einschränkung] Umbruch ist inkrementell, nicht bei jeder Eingabe alles — gelesen
- Beleg: `F.verteile` startet ab dem geänderten Rahmen (`opt.ab`, 10d:288-300), bricht ab, sobald ein späterer Rahmen mit demselben Block beginnt wie beim letzten Lauf (10d:308-317), arbeitet in Zeitscheiben von 30 ms über `requestIdleCallback` (10d:372-380) und ruft Neuzeichnen nur für Seiten mit geändertem Anteil (10d:353-358).
- Kosten je Tippschritt: JS-Anteil O(Blöcke) (`eintraege` 10d:302, `vorher` 10d:300, `aufnahme` stringify; gemessen 3-9 ms bei 150 Seiten, 15-59 ms bei 600). DOM-Anteil: 2-3 Rahmen messen, solange sich kein Seitenumbruch verschiebt. Verschiebt sich einer: bis zum Ende der Kette je Rahmen eine Messkopie (`messe`, 10d:125-173; je angehängtem Block ein Layout-Flush, O(b²) je Rahmen, vermutet). Gesamt dann O(Seiten × b²), zeitgeteilt, nicht blockierend.
- Randfälle: `F.immerVoll` (10d:198) rechnet alles; `modus`/`ansicht`-Wechsel und Laden planen alles neu (10d:604-606). Seiten neu anlegen: höchstens 50 je Tippschritt (10d:429-431), danach Hinweis «sobald du wieder tippst»: Einfügen von 200 Seiten Text erzeugt zunächst nur 50 Seiten, der Rest ist Übersatz ohne Seite (gelesen). Exporte prüfen Übersatz nicht (grep «uebersatz» in 40-export-pdf.js, 45-export-word.js, 42-export-pptx.js, 80-pruefregeln.js: 0 Treffer).
- Gegenprobe im Browser (nicht geprüft): `LW.fluss.letzterLauf` (10d:352) nach einem Tippschritt: `gemessen` klein bei unverändertem Umbruch, gross beim Löschen eines Absatzes am Kapitelanfang.
- Lösung: kein Umbau nötig; (a) Messdauer protokollieren (S), (b) Seitenanlage nicht auf 50 deckeln, sondern in Zeitscheiben weiterführen (M), (c) Übersatz als Exportwarnung (S).

### B09 [LÜCKE] «Leere Seite wird entfernt» ignoriert Seiteneinstellungen — gelesen
- Beleg: `leerBar(seite)` prüft nur «1 Rahmen, keine Notizen, keine Animationen» (10d-fluss.js:424). `nachfuehren` löscht dann die Seite samt allem anderen (10d:447-460).
- Ursache: Seitenfelder sind nicht Teil der Prüfung: `seite.muster`, `seite.ohneMaster`, `seite.fassung`, `seite.hilfslinien`, `seite.gruppen`, `seite.aufnahme`, `seite.abschnitt` (Felder: 67b-muster.js:133, 67-master.js:131, 69-seitenvorlagen.js:62, 13g-hilfslinien.js:105, 77-aufnahme.js:3).
- Folgefehler: Eine Seite mit zugewiesenem Muster oder Lehrerfassung verschwindet, wenn ihr Text weggeht; die neu angelegte hat keine der Einstellungen und eine **neue Id**. Seitenfelder folgen dem Text nicht: Notizen und Muster bleiben an der Seitenposition, wenn davor Text eingefügt wird (11-seiten.js:47 sperrt nur das Verschieben).
- Randfälle: Links `rahmen.link = '@seitenId'` (13-objekte.js:1196, 49-lp-frei.js) zeigen auf eine Seite, die verschwinden kann («Das Ziel …»-Meldung); `comment.anker.seitenId` (96-kommentare.js:4) wird beim Lesen neu bestimmt, Links nicht.
- Gegenprobe: Im Browser Flussdokument, Seite 3 mit Musterzuweisung, Text darauf löschen; Seite 3 prüfen (nicht geprüft). In Node: `leerBar` ist intern, nur durch Lesen belegt.
- Lösung: `leerBar` auf «keine Seitenfelder ausser id/layout/rahmen/leere notizen» ändern (S, Risiko niedrig); langfristig Seiteneinstellungen im Fluss an einen Block hängen wie `block.abschnitt` (L, nur nach Entscheid).

### B10 [WIDERSPRUCH] Zwei Mechanismen für «Abschnitt»: Seriendruck-Seite vs. Textmarke — gelesen
- Beleg: `beginn` (07b-abschnitte.js:13-20): `seite.abschnitt === true` (Seriendruck, nur Marke ohne Angaben) oder `block.abschnitt` im Haupttext (Objekt mit `kopf`, `fuss`, `raender`, `ausrichtung`). Befehl «Abschnittsumbruch davor» braucht `doc.fluss === 'an'` und die Hauptstory (07b:174-177). `imText` (07b:21) unterscheidet beide.
- Folgefehler: Nicht-Fluss-Dokumente (alle bestehenden v2, Lernpfad, Präsentationen) können per Bedienung keine Abschnitte mit eigenen Rändern oder Kopfzeile bekommen; nur der Seriendruck setzt `seite.abschnitt`, ohne Angaben. `LW.abschnittAngaben` (07b:35) gibt für Seriendruck-Abschnitte `null`.
- Randfall 150+ Seiten: `LW.abschnitte` ist linear (gemessen 0,9 ms bei 150, 12 ms bei 600), wird aber von `raenderJeSeite`, `formatJeSeite`, `abschnittJeSeite` jeweils neu gerufen. Tote Hilfsfunktion `LW.seitenFormat` (07b:109, kein Aufrufer, grep) ist O(Seiten²): gemessen 337 ms bei 150, 16,2 s bei 600 Seiten, falls sie jemand benutzt.
- Gegenprobe: `grep -n "LW.seitenFormat(" src/js/*.js` (nur Definition) und `mess.js`.
- Lösung: `seite.abschnitt` als Objekt zulassen (gleiche Angaben wie `block.abschnitt`), Seriendruck setzt `{}`; Befehl auch ohne Fluss. Aufwand M, Risiko niedrig-mittel (Kopf/Fuss, Ränder, Exporte: 45-export-word.js:2087 liest `LW.abschnitte`). `LW.seitenFormat` auf `LW.formatJeSeite(doc)[si]` mit Zwischenspeicher umstellen oder löschen (S).

### B11 [SYSTEMBRUCH] Lernpfad ist ein zweites Modell im selben Dokument — gelesen
- Beleg: `doc.lernpfad = {studio, css, medien}`, `seite.lp`, Hauptrahmen 210×297 ohne Ränder mit Blöcken `typ:'lp'` (59-lernpfad.js:74-96). Textfluss, Verketten, Verankern gesperrt (10d:469, 06b:130/291, 13i-anker.js:115/461); Haupttext der Lernpfadseite nicht verschiebbar (13-objekte.js:568); «Rest auf neue Seite» aus (10-editor.js:680). Die Prüfung `if (seite.lp) return;` in `hauptstoryBilden` (06b:217) ist toter Weg, solange die Sperre davor greift.
- Es gibt **vier** Wege, ein Lernpfad-Dossier zu halten: Bausteine (`ausStudio`), «Frei gestalten» (49-lp-frei.js: nur freie Rahmen, `rahmen.link='@seitenId'`), «Original 1:1» (35-htmldossier.js: `art:'htmldossier'`, `html`-Zeichenkette, `seiten: []`) und gewöhnlicher HTML-Import mit Textfluss (48-import-html.js:654). Gesperrt-Mechanik: `LW.gesperrt()` (00-kern.js:287) kennt `doc.lernpfad` nicht.
- Folgefehler: Ein Dokument kann nicht zugleich Lernpfad-Seiten und fliessende Textseiten haben; Mischformen sind nicht erlaubt. 5 Prüfstellen kennen `doc.lernpfad` einzeln statt über eine Seitenart.
- Randfälle 150+: Lernpfad skaliert besser als Fluss (Seiten sind Einheiten für Ablage und Rückgängig, gemessen 04-ablage `einheiten`; `htmldossier` ist eine einzige Zeichenkette, `teile()` nach Zeichen, B06). Jede Blockzeichnung ruft `arbeit(doc)` (59-lernpfad.js:161), einmal je Arbeitsgang gepuffert.
- Gegenprobe: `grep -n "doc.lernpfad" src/js/*.js`; im Browser Lernpfad-Dossier öffnen und «Textfluss einschalten» (soll Meldung «Im Lernpfad-Dossier bleiben die Seiten fest.» zeigen).
- Lösung: explizite Seitenart `seite.art: 'fluss' | 'fest'`, `doc.lernpfad` nur noch Metadaten; Sperren hängen an der Seitenart. Mischdokumente erst nach Entscheid des Auftraggebers. Aufwand L, Risiko hoch (alle Lernpfad-Pfade, Exporte, Prüfregeln 80-pruefregeln-lp.js).

### B12 [LÜCKE] Lernpfad-Bausteinarten haben drei Tabellen mit verschiedener Länge — gelesen und gezählt
- Zeichner `B.*` (59-lp-zeichner.js:464-916, `Z.ARTEN = Object.keys(B)` :928): **31** Arten. Einfüge-Dialog `ARTEN` (59-lp-einfuegen.js:123-134): **28** (ohne `story`, `wegbild`, `html_legacy`, nur Import). Export `ARTEN` (59-lp-export.js:192): **30**, es fehlt **`textfield`** (Antwortfeld). Kasten-Arten (59-kasten-daten.js): **24**.
- Folgefehler (gelesen): `textfield` fällt im Export auf `ersatz` (59-lp-export.js:331-341); der Baustein aus dem Einfüge-Dialog trägt `props: {}` (59-lp-einfuegen.js:116) und wird dort vermutlich leer ausgegeben (nicht gelaufen).
- Lösung: eine einzige Art-Tabelle mit Feldern `zeichnen`, `einfuegen`, `export`, Test «jede Art in jeder Tabelle». Aufwand S-M, Risiko niedrig.

### B13 [LÜCKE] Invarianten und goldene Dokumente decken den Standardfall «Fluss an» nicht ab — gelesen/gemessen
- Beleg: Gold-Dokumente alle v2, ohne Stories (gemessen). I3 vergleicht nur Klartext (`nurText`, 06d-migrationen.js:57-61), I11 lässt `html` aus (06d:64), I5 lässt `stories` aus (06d:94). Eine Migration, die Inline-Markup (Fett, Fussnotenmarken, `data-lw-*`) ändert, bliebe unbemerkt. `LW.abschnitte`/Seitenzuordnung nach Migration nicht geprüft (kein Messen in Node).
- Gegenprobe: Gold-Dokument mit Hauptstory und einer Abschnittsmarke erzeugen und `LW.migrationInvarianten` laufen lassen; absichtlich `<b>` entfernen: alle Regeln bleiben grün (nicht gelaufen; aus Code abgeleitet).
- Lösung: I12 «HTML je Absatz gleich nach Normalisierung» und I13 «Story-Blockreihenfolge gleich»; zwei neue Gold-Dokumente (Fluss 60 Seiten, Fluss mit Abschnitten). Aufwand M, Risiko niedrig; Gold-Hashes bewusst neu schreiben (werkzeuge/gold/LIESMICH.md).

### B14 [TRÄGT] IDs: eindeutig und über Speichern, Fassungen und Rückgängig stabil — gemessen/gelesen
- Beleg: `LW.neueId` (00-kern.js:22-25): Präfix + Zeit + Zähler + 4 Zufallszeichen. Gemessen: 200 000 IDs, 0 Duplikate. Kopien bekommen neue IDs (`LW.dossier.neueIds`, 11-seiten.js:309-318), Anker, Animationen, Kommentare werden mit nachgeführt (06-modell.js:259, 13i-anker.js).
- Einschränkungen: Eindeutigkeit wird nicht geprüft ausser über I1 bei Migration. Flussseiten sind **nicht stabil** (B09). Word-/PDF-/PPTX-Export ist Einbahn (kein Rückweg mit IDs; grep «customXml» nur im Import als Durchreichung); verlustfrei wiederlesen geht nur über `.lernwerk.json` (34-fassungen.js:16, 28-33). HTML-Import erzeugt neue IDs.
- Lösung: Prüfroutine «IDs eindeutig» beim Laden (S). Fluss-Seiten-ID aus der ersten Block-ID ableiten, wenn Verweise stabil bleiben sollen (S-M, nur bei Bedarf).

### B15 [LÜCKE] Seiten sind gespeicherte Objekte, im Fluss aber abgeleitet — gelesen
- Beleg: Im Fluss steht je Seite ein Eintrag in `doc.seiten` mit einem Hauptrahmen `{story}`; `nachfuehren` legt sie an und löscht sie (10d:425-461) und hängt die Änderung an den letzten Rückgängig-Schritt (`anhaengen`, `flussAnhang`, 00-kern.js:400, 451-458). Haupttext-Rahmen tragen gespeicherte Masse, die aus Rändern/Abschnitten abgeleitet sind (`LW.raenderAnwenden` 06-modell.js:295, Nachführung `Seitenränder nachgeführt` 07b:150-161 mit Schwingschutz 8×/3 s).
- Folgefehler: Abgeleitete Werte stehen im Modell und im Undo (Seitenanlage, Ränder, Ankerlage x/y, 13i-anker.js:331-334); schlägt `anhaengen` fehl (nach Undo), bleiben sie stehen oder fehlen.
- Randfall 150+: 50-Seiten-Deckel je Tippschritt (B08); Seitenanlage beim Öffnen auf fremdem Gerät (B03).
- Lösung: mittelfristig Flussseiten als Cache behandeln: aus `story.verteilung` (B03) ableiten und nicht im Rückgängig führen; Seitenfelder an Blöcke binden. Aufwand L. Kurzfristig `leerBar` korrigieren (B09), Nachführung protokollieren.

### B16 [NUR MOCKUP] Teile, die nur Entwurf sind — gelesen
- 06b-story.js:277 «Alle Wortlaute unten sind ENTWURF» (Befehl `fluss.verbinden`); 11-seiten.js:47, :53, :69, :96 «vorläufig, Entscheid David offen» (Sperrtext «Im Textfluss folgt die Seite dem Text …»); 03-ablage-datei.js:5 «Nichts hier ist auf einem echten Mac geprüft; getestet nur mit einem Nachbau von desktop.fs».
- Gegenprobe: Textstellen mit `grep -n "ENTWURF\|vorläufig\|nicht auf einem echten" src/js/*.js`.

## 3. Ziel-Datenmodell

### 3.1 Grundsatz
Das heutige Modell wird **nicht ersetzt**. Gegen Regel 2 (nichts still weglassen) bleiben alle heutigen Felder gültig. Vorschläge nur dort, wo ein Befund sie begründet:

| Neu | Befund | Pflicht? |
|---|---|---|
| `story.verteilung` (+ `verteilungStempel`) | B03: Seitenzuordnung braucht Messung | optional, Cache, nie im Rückgängig |
| `seite.abschnitt` als Objekt | B10: Abschnitte ohne Fluss | optional |
| `seite.art` `'fluss'`/`'fest'` | B11, B09, B15 | optional, nur für Mischdokumente |
| `doc.fluss` nur noch abgeleitet | B04 | Feld bleibt |
| keine Modelländerung | B05, B06, B07: Verlauf und Ablage umbauen, Modell bleibt | – |

Kein neuer `story`-Aufbau mit Kapiteln: Der Druck kommt von Verlauf und Ablage, nicht vom Modell (B05, B06).

### 3.2 JSON-Schema (draft 2020-12), Auszug mit heutigen Feldnamen
Nur die tragenden Teile; `…Offen` heisst: weitere optionale Felder erlaubt (heutiges Verhalten: unbekannte Felder bleiben). Syntax mit `JSON.parse` geprüft (gemessen, Skript im Scratchpad).

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "lernwerkzeug/dokument-v3-ziel",
  "title": "Lernwerkzeug-Dokument (Ziel, rückwärtsverträglich)",
  "type": "object",
  "required": ["id", "titel", "art", "format", "raender", "vorlagen", "seiten", "v"],
  "properties": {
    "id": { "type": "string", "pattern": "^[\\w-]{1,60}$" },
    "titel": { "type": "string" },
    "art": { "enum": ["dokument", "praesentation", "htmldossier"] },
    "v": { "type": "integer", "minimum": 1, "maximum": 4 },
    "erstellt": { "type": "string", "format": "date-time" },
    "geaendert": { "type": "string", "format": "date-time" },
    "sprache": { "type": "string", "default": "de-CH" },
    "format": { "$ref": "#/$defs/mass" },
    "raender": { "$ref": "#/$defs/raender" },
    "vorlagen": { "type": "object", "additionalProperties": { "$ref": "#/$defs/vorlage" } },
    "fluss": { "enum": ["an", "aus"], "description": "abgeleitet aus stories[*].art === 'haupt'; nur zur Rückwärtsverträglichkeit geschrieben" },
    "stories": { "type": "object", "additionalProperties": { "$ref": "#/$defs/story" } },
    "seiten": { "type": "array", "items": { "$ref": "#/$defs/seite" } },
    "migration": { "type": "array", "items": { "type": "object", "required": ["von", "nach", "zeit"], "properties": { "von": { "type": "integer" }, "nach": { "type": "integer" }, "zeit": { "type": "string" } } } },
    "ebenen": { "type": "array", "items": { "type": "object", "required": ["id", "name"], "properties": { "id": { "type": "string" }, "name": { "type": "string" }, "sichtbar": { "type": "boolean" }, "gesperrt": { "type": "boolean" }, "druck": { "type": "boolean" } } } },
    "muster": { "type": "object" },
    "master": { "type": "object", "properties": { "hintergrund": {}, "elemente": { "type": "array", "items": { "$ref": "#/$defs/rahmen" } } } },
    "kopfzeile": { "$ref": "#/$defs/kopfFussZeile" },
    "fusszeile": { "$ref": "#/$defs/kopfFussZeile" },
    "fussnoten": { "type": "object", "additionalProperties": { "type": "object", "properties": { "html": { "type": "string" } } } },
    "kommentare": { "type": "array", "items": { "type": "object", "required": ["id", "text"] } },
    "nummerierungen": { "type": "object" },
    "objektformate": { "type": "object" },
    "bogen": { "type": "object", "required": ["an"], "properties": { "an": { "const": true }, "erste": { "enum": ["links", "rechts"] }, "bundsteg": { "type": "number", "minimum": 0, "maximum": 50 }, "gespiegelt": { "const": true } } },
    "lernpfad": { "type": "object", "required": ["studio"], "properties": { "studio": { "type": "object" }, "css": { "type": "string" }, "medien": { "type": "object", "additionalProperties": { "type": "string" } } } },
    "html": { "type": "string", "description": "nur art htmldossier" },
    "seitenZahl": { "type": "integer", "description": "nur art htmldossier" }
  },
  "allOf": [
    { "if": { "properties": { "art": { "const": "htmldossier" } } }, "then": { "required": ["html", "seitenZahl"], "properties": { "seiten": { "maxItems": 0 } } } }
  ],
  "$defs": {
    "mass": { "type": "object", "required": ["b", "h"], "properties": { "b": { "type": "number", "minimum": 50, "maximum": 1500 }, "h": { "type": "number", "minimum": 50, "maximum": 1500 } } },
    "raender": { "type": "object", "required": ["o", "r", "u", "l"], "properties": { "o": { "type": "number", "minimum": 0, "maximum": 200 }, "r": { "type": "number", "minimum": 0, "maximum": 200 }, "u": { "type": "number", "minimum": 0, "maximum": 200 }, "l": { "type": "number", "minimum": 0, "maximum": 200 } } },
    "kopfFussZeile": { "type": "object", "properties": { "links": { "type": "string" }, "mitte": { "type": "string" }, "rechts": { "type": "string" }, "ersteAnders": { "type": "boolean" } } },
    "vorlage": { "type": "object", "required": ["id", "name", "art"], "properties": { "id": { "type": "string" }, "name": { "type": "string" }, "art": { "enum": ["absatz", "zeichen"] }, "basis": { "type": ["string", "null"] }, "schrift": { "type": "string" }, "groesse": { "type": "number" }, "umbruch": { "type": "object", "properties": { "seiteVorher": { "type": "boolean" }, "keepNext": { "type": "boolean" }, "keepLines": { "type": "boolean" } } } } },

    "story": {
      "type": "object", "required": ["id", "art", "rahmen", "bloecke"],
      "properties": {
        "id": { "type": "string" },
        "art": { "enum": ["text", "haupt"] },
        "rahmen": { "type": "array", "items": { "type": "string" }, "description": "Kettenfolge; einzige Quelle der Reihenfolge (06b-story.js:1-3)" },
        "bloecke": { "type": "array", "items": { "$ref": "#/$defs/block" } },
        "verteilung": { "type": "object", "additionalProperties": { "type": "integer", "minimum": 0 }, "description": "NEU, Cache: rahmenId -> Anzahl ganzer Blöcke; fehlt = unbekannt, wird gemessen; nie im Rückgängig-Abbild" },
        "verteilungStempel": { "type": "string", "description": "NEU, Cache: Hash aus Format, Rändern, Schriftfamilien, Umbruchversion; abweichend = verwerfen" }
      }
    },

    "seite": {
      "type": "object", "required": ["id", "rahmen"],
      "properties": {
        "id": { "type": "string" },
        "layout": { "type": "string" },
        "art": { "enum": ["fluss", "fest"], "description": "NEU, optional; fehlt: abgeleitet (Hauptrahmen mit story = fluss, sonst fest)" },
        "notizen": { "type": "string" },
        "rahmen": { "type": "array", "items": { "$ref": "#/$defs/rahmen" } },
        "abschnitt": { "oneOf": [ { "const": true }, { "$ref": "#/$defs/abschnittAngaben" } ], "description": "true = heute (Seriendruck); Objekt NEU auch ohne Fluss" },
        "lp": { "type": "object", "description": "Lernpfad-Seite (59-lernpfad.js)", "properties": { "id": { "type": "string" }, "label": { "type": "string" }, "vorlage": { "type": "string" } } },
        "muster": { "type": "string" }, "ohneMaster": { "type": "boolean" }, "fassung": { "enum": ["lehr", "lern"] },
        "hilfslinien": { "type": "array" }, "gruppen": { "type": "object" }, "animationen": { "type": "array" }
      }
    },

    "abschnittAngaben": {
      "type": "object",
      "properties": {
        "kopf": { "$ref": "#/$defs/kopfFussZeile" }, "fuss": { "$ref": "#/$defs/kopfFussZeile" },
        "raender": { "$ref": "#/$defs/raender" }, "ausrichtung": { "enum": ["hoch", "quer"] }
      }
    },

    "rahmen": {
      "type": "object", "required": ["id", "typ", "x", "y", "b", "h"],
      "properties": {
        "id": { "type": "string" },
        "typ": { "enum": ["text", "bild", "form", "medium", "zeichnung"] },
        "rolle": { "enum": ["haupt", "titel", "inhalt", "zusatz", "frei"] },
        "platzhalter": { "type": ["string", "null"] },
        "x": { "type": "number" }, "y": { "type": "number" }, "b": { "type": "number" }, "h": { "type": "number" },
        "drehung": { "type": "number" },
        "bloecke": { "type": "array", "items": { "$ref": "#/$defs/block" }, "description": "nur wenn kein story-Feld; sonst nicht gespeichert" },
        "story": { "type": "string" },
        "anker": { "type": "object", "required": ["block"], "properties": { "block": { "type": "string" }, "art": { "enum": ["inline", "ueber", "eigen"] }, "dx": { "type": "number" }, "dy": { "type": "number" } } },
        "umfluss": { "enum": ["rechteck", "oben-unten", "kontur"] },
        "ebene": { "type": "string" }, "verborgen": { "type": "boolean" }, "gesperrt": { "type": "boolean" }, "gruppe": { "type": "string" },
        "vonMuster": { "type": "string" }, "link": { "type": "string" }, "fassung": { "enum": ["lehr", "lern"] },
        "medienId": { "type": "string" }
      },
      "oneOf": [
        { "not": { "required": ["story"] } },
        { "required": ["story"], "not": { "required": ["bloecke"] } }
      ]
    },

    "block": {
      "type": "object", "required": ["id"],
      "properties": { "id": { "type": "string" }, "typ": { "enum": ["absatz", "tabelle", "bild", "feld", "verzeichnis", "kasten", "lp"] }, "fassung": { "enum": ["lehr", "lern"] } },
      "oneOf": [
        { "properties": { "typ": { "const": "absatz" } }, "required": ["vorlage", "html"], "$ref": "#/$defs/absatz", "description": "typ darf fehlen: ältere Blöcke ohne typ gelten als Absatz (07-dossier.js:54, :102)" },
        { "properties": { "typ": { "const": "tabelle" } }, "required": ["typ", "zeilen"] },
        { "properties": { "typ": { "const": "bild" } }, "required": ["typ", "medienId"] },
        { "properties": { "typ": { "const": "feld" } }, "required": ["typ", "art", "name"] },
        { "properties": { "typ": { "const": "verzeichnis" } }, "required": ["typ"] },
        { "properties": { "typ": { "const": "kasten" } }, "required": ["typ", "art"] },
        { "properties": { "typ": { "const": "lp" } }, "required": ["typ", "art", "props"] }
      ]
    },
    "absatz": {
      "properties": {
        "vorlage": { "type": "string" }, "html": { "type": "string" },
        "liste": { "type": ["object", "null"], "properties": { "art": { "enum": ["punkt", "nummer"] }, "ebene": { "type": "integer", "minimum": 0 }, "def": { "type": "string" }, "neu": { "type": "boolean" } } },
        "ausrichtung": { "type": ["string", "null"] }, "zeilenhoehe": { "type": "number", "minimum": 1, "maximum": 2.5 },
        "umbruch": { "type": "object", "properties": { "seiteVorher": { "type": "boolean" }, "keepNext": { "type": "boolean" }, "keepLines": { "type": "boolean" }, "ausFluss": { "type": "boolean" } } },
        "abschnitt": { "$ref": "#/$defs/abschnittAngaben" }
      }
    }
  }
}
```

### 3.3 Migrationsliste (06d-migrationen.js)
Bestandsaufnahme: Tabelle heute leer. Jede Stufe wird im Speicher beim Öffnen ausgeführt, der Rohtext vorher als Sicherungsfassung abgelegt (04-ablage.js:305-345), auf der Platte ändert sich bis zum Speichern nichts. Wer die Stufe nicht kennt, öffnet nur lesend (`doc.v > MODELL_V`, 06-modell.js:411).

| Reihenfolge | Stufe | Was | Alte Dateien | Aufwand / Risiko |
|---|---|---|---|---|
| 0 | v1 → v2 (existiert, 06-modell.js:418-428) | Vorgaben füllen | unverändert | – |
| 1 | v3 (existiert als Merkmalserkennung, 06b:55) | Stories, Muster, Ebenen | v2 bleibt v2, solange kein Merkmal | – |
| 2 | **M4a** `LW.migriereSchritt(4, …)`: Flussflagge heilen | `stories` mit `art:'haupt'` ohne `fluss` → `fluss:'an'`; `fluss:'an'` ohne Hauptstory → `fluss` entfernen | Fluss-Dokumente ohne Flagge werden korrekt; I9 idempotent | S, niedrig |
| 3 | **M4b** Abschnitt als Objekt | `seite.abschnitt === true` bleibt gültig; Leser akzeptieren `true` oder Objekt. Keine Umschreibung nötig | alte Dateien unverändert | S, niedrig |
| 4 | **M4c** nur wenn Mischdokumente gewollt: `seite.art` füllen | `seite.lp` → `'fest'`; Seite mit Rahmen `story` der Hauptstory → `'fluss'`; sonst `'fest'` | v4-Programm liest v2/v3 vollständig; v3-Programm öffnet v4 nur lesend (`v > MODELL_V`) | M, mittel |
| – | `story.verteilung` | keine Migration (Cache, fehlt = messen) | ältere Programme ignorieren das Feld | – |

Reihenfolge der Kette bleibt `06-modell → 06b (Ansicht) → 06d (Tabelle)`. Hinweise für die Autoren der Stufen: Die Stufenfunktion läuft **nach** dem Anbringen der Getter (06b-story.js:393-399); sie muss Story-Blöcke über `doc.stories[…]` ändern, nicht über `rahmen.bloecke`. `zielVersion` (04-ablage.js:321-328) hebt `doc.v` auf die höchste Stufe aus `doc.migration`. Vor dem Eintragen: Invarianten um HTML-Gleichheit ergänzen (B13).

Rückweg: `LW.alsV2` (06b:374) bleibt der Weg zu älteren Programmen; er verliert Abschnitts-Angaben nicht (`block.abschnitt` bleibt am Block), aber er schreibt den gemessenen Anteil je Rahmen: damit hängt der Rückweg am Messstand (B03).

### 3.4 Was ausdrücklich nicht geändert wird
- `doc.stories`/`rahmen.story`/`story.rahmen`: bleibt.
- Block- und Rahmenfelder: bleiben, Schreiben über neue Schreib-API (B02).
- Lernpfad-Modell: bleibt, bis über Mischdokumente entschieden ist (B11).

## 4. Prüfung der Behauptungen aus alten Prompts

| Behauptung | Ergebnis | Beleg (gelesen, grep) |
|---|---|---|
| «OPFS» | **[GIBT ES NICHT]** | grep `navigator.storage`, `getDirectory`, `OPFS` in `src/js/*.js`: 0 Treffer (Treffer bei «opfs» sind nur «Knopfs», «Kopfseite»). Gespeichert wird in `LW.ablage` (04-ablage.js:20-58) als Konto-Datenbank (`claude.use('db')`), `localStorage` oder Datei-Ablage (03-ablage-datei.js). |
| «SQLite WASM» | **[GIBT ES NICHT]** | grep `sqlite`: 0 Treffer. WebAssembly gibt es nur für Hunspell (Rechtschreibung): 89-sprache-rechtschreibung.js:1, 25 (`SP.daten.wasm`), 86-sprache-lib.js:3. |
| «File System Access API» | **[GIBT ES NICHT]** | grep `showOpenFilePicker`, `showSaveFilePicker`, `showDirectoryPicker`, `createWritable`, `FileSystemFileHandle`: 0 Treffer. Verwandt: `desktop.fs` der Hülle (03-ablage-datei.js:3-5: Ordner `~/Bau/Lernwerkzeug-Artefakt/Daten`, «nichts hier ist auf einem echten Mac geprüft») über `LW.faehigkeit('desktop')` (04-ablage.js:48-58); Projektdatei per `<input type=file>` und Download (34-fassungen.js:309, 16). |
| «Schichten Erstellen / Lernende / Lösung» | **[GIBT ES NICHT]** als drei Schichten | Es gibt 2 Modi `bearbeiten`/`lernende` (src/rest/20-geruest.html:67-68, 16-rahmen.js:218-223), das Merkmal `fassung: 'lehr'|'lern'|fehlt` (07-dossier.js:355-356, Export `LW.zustand.exportFassung` 07-dossier.js:411) und das Feld `block.loesung` (nur Lehrfassung, 59-kasten.js:2-12). Kein Modus «Erstellen», kein Modus «Lösung». |
| «34 Bausteine» | **[GIBT ES NICHT]** als Zahl | Lernpfad-Zeichner 31 Arten (gezählt: 59-lp-zeichner.js:464-916, `Z.ARTEN` :928), Einfüge-Dialog 28 (59-lp-einfuegen.js:123-134), Export 30 (59-lp-export.js:192), Kasten-Arten 24 (59-kasten-daten.js), Blocktypen im Kern 7 (`absatz`, `tabelle`, `bild`, `feld`, `verzeichnis`, `kasten`, `lp`). Keine dieser Zahlen ist 34. |
| «9 Werkzeuge» | **[GIBT ES NICHT]** als implementierte Zahl; Treffer im Kommentar | 58-werkzeugleiste.js:2: Reihenfolge «Auswahl, Text, Lücke \| Textfeld, Bild, Leere Seite \| Format übertragen \| Hand, Lupe» = 9 Einträge der **Studio**-Vorlage. Umgesetzt: `MODI` mit 7 Werten (:18) und `EINTRAEGE` mit 8 Knöpfen (:136-148: Auswahl, Text, Form, Stift, Bild, Seite, Format übertragen, Lupe) plus 11 Material-Knöpfe (:134-135). |

## 5. Messprotokoll (Auszug, `node --expose-gc mess.js <Seiten> 8`)

| Grösse | Seiten | JSON-Zeichen | `LW.block` (letzter) | `LW.aendern` mit `seiten` | Heap +200 Schritte | `S.kopie` |
|---|---|---|---|---|---|---|
| 50 | 50 | 249 763 | 2,2 ms | 2,9 ms | 87 MB | – |
| 150 | 150 | 745 814 | 21 ms (Lauf 2: 14 ms) | 9,0 ms | 262 MB | 5,1 ms |
| 300 | 300 | 1 491 914 | 56 ms | 20,6 ms | 521 MB | – |
| 600 | 600 | 2 984 114 | 213 ms | 58,6 ms | 1054 MB | 52 ms |

Ablage (`mess-ablage.js`, 1 Zeichen geändert): 150 Seiten, 8 Teile: Anfang 6, Mitte 4, Ende 2 neu; 300 Seiten, 13 Teile: Anfang 11, Mitte 7, Ende 2; Browser-Ablage doc + 1 Fassung: 1,55 Mio. Zeichen (150 Seiten), 3,1 Mio. (300 Seiten).
Annahme der Messung: ASCII-Blindtext, 8 Absätze je Seite à ~490 Zeichen. Echte Dossiers mit Umlauten, Tabellen, Bildblöcken und HTML-Auszeichnung sind grösser (vermutet; ein echtes 155-Seiten-Dossier liegt nicht im Projekt, `gold-lernpfad-probe` ist laut LIESMICH nur ein Ersatz).

## 6. Offene Punkte (nicht belegt)

- Browserverhalten beim Öffnen eines grossen Flussdokuments (Aufbau von Seite 1 mit gesamtem Text, B03): vermutet, im Browser nicht geprüft.
- Wirkliche Kosten von `messe` bei Umbruchverschiebung (B08): nur gelesen.
- Ob `localStorage`-Grenze und Konto-Kontingent die genannten Zahlen tatsächlich begrenzen (B06): Grenzwerte nicht gemessen.
- Wirkung von `leerBar` auf Seiteneinstellungen (B09) und Antwortfeld-Export (B12): aus Code abgeleitet, nicht ausgeführt.
- Es wurde nichts im Projektordner geändert; nur diese Datei und Messskripte im Scratchpad angelegt.
