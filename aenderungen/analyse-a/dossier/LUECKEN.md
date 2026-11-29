# Lücken: Katalog der Original-Dossiers gegen Bestand des Lernwerkzeugs

Stand 29.11.2026. Abgleich von `muster-a/KATALOG.md` (139 Bauteile) mit `wt-vorschau/aenderungen/analyse-a/dossier/BESTAND.md`. Nichts erfunden; was aus den beiden Dateien nicht hervorgeht, steht als «unklar».

**Belegart:** gelesen (beide Dateien vollständig gelesen; Datei:Zeile-Angaben stammen aus BESTAND.md und wurden nicht einzeln im Code nachgeprüft). Selbst nachgeprüft (gemessen, per Befehl): Century-Gothic-Dateien liegen in `wt-vorschau/schriften-neu/` (Regular, Bold; Commit 9f6cd54). Nichts im Browser geprüft. Der Katalog beruht auf Seitenbildern, nicht auf den PDF-Dateien (KATALOG.md Z. 3).

## Lesehilfe

- **Bestand 01 bis 06** = Teile von BESTAND.md: 01 Kästen/Lernpfad/Bausteine, 02 Formatvorlagen/Designs/Schriften, 03 Seitenaufbau, 04 Formen/Icons/Objektformate/Sonderzeichen, 05 Diagramme/Schaubilder/Mermaid/Formeln, 06 Tabellen/Felder/Material (Teil ohne Nummer am Ende der Datei).
- **Status:** *vorhanden* = Funktion und Aufbau im Kern da (abweichende Farben/Masse der Katalog-Familien stehen im Abschnitt 2, nicht bei jeder Zeile). *teilweise* = ein Teil der Merkmale oder Varianten fehlt, oder es ist nur eine Näherung von Hand baubar. *fehlt* = nichts Gleichwertiges gefunden. *nur im Lernpfad-Import* = nur als Lernpfad-Baustein (`lp`) in Lernpfad-Dokumenten, Aussehen aus importiertem Dossier-CSS; in normalen Dokumenten nicht vorhanden. *Verweis* = Katalog-Zeile ohne eigene Beschreibung (zeigt auf ein anderes Bauteil), in der Zählung nicht enthalten.
- **Tabellen B4:** Der Katalog führt «Tabellen-Vorschläge». Es gibt keine Vorschläge und keine mitgelieferten Tabellenformate (Bestand 06 §1.2, §1.3); fast alle B4-Tabellen sind mit den 5 Tabellenstilen und eigenen Tabellenformaten von Hand baubar und daher *teilweise*.
- **Aufwand** ist eine grobe Schätzung ohne Probebau (vermutet).
- **Hälfte:** B = Kästen/Lernpfad/Felder/Tabellen/Bilder (Kennungen B*), A = Formatvorlagen/Verzeichnis/Seitenaufbau/Icons/Schaubilder (Kennungen A*).
- **Katalog-Fehlverweise** (selbst bemerkt, nicht korrigiert): B1-34 verweist auf A1-08 (gemeint wohl A1-11), B3-17 auf A1-07 (wohl A1-10), B4-13 auf A2-04 (wohl A2-06). Fundstellen der Teile 105-c/d im Katalog sind um bis ±6 unsicher (KATALOG.md 1.5, offen 2).

## 1. Tabelle über alle Katalog-Bauteile

| Kennung | Name | Status heute | Was heute schon da ist (Fundstelle) | Was fehlt | Aufwand | Hälfte |
|---|---|---|---|---|---|---|
| B1-01 | Kernfrage-Kasten/-Leiste | teilweise | Kasten `kq` (59-kasten-daten.js:11), lp `kq` (59-lp-zeichner.js:726); Beschriftung frei (59-kasten.js:57-63) | Zwei Formvarianten (weisse Leiste A / getönter Rundkasten B), Sprechblasen-Icon (Kasten nutzt Symbol `hilfe`), Etikett in gesperrten Versalien | klein | B |
| B1-02 | Worum-es-geht-/Ziel-Kasten | fehlt | Nur Näherung: Kasten `merken` (Bestand 01 §1A) oder lp-Absatz `intro` (59-lp-zeichner.js:692) | Eckiger Creme-Kasten mit 3-px-Balken links und zwei Absätzen «Worum es geht» / «Ziel» | klein | B |
| B1-03 | Info-Leiste Zeit / Sozialform / Material | vorhanden | Kasten `meta` mit Sonderdarstellung `zeitkopf` (59-sonderbausteine.js:55-60; Symbole uhr, einzel, tandem, gruppe, plenum, werkzeug), lp `meta` (59-lp-zeichner.js:494-510) | Symbol hängt am Feldtitel (Umbenennen = Symbol weg, Bestand 01 §6.2); Rundkachel um Personen-Icon; Word/PPTX zeigen normalen Kasten | klein | B |
| B1-04 | Schritte-Liste (nummerierte Handlungsschritte) | vorhanden | Kasten `steps` (59-kasten-daten.js:27), lp `steps` (59-lp-zeichner.js:527-534) | Nummernkreis-Variante olivgrün (B 41) nicht wählbar (Farbe je Gruppe fest) | klein | B |
| B1-05 | Schritte-und-Notizen-Block (C) | teilweise | `steps` plus `notes` getrennt (Bestand 01 §1A, §1C) | Ein Block mit durchgehendem Kopfband und Linienzeilen (C-Stil) | klein | B |
| B1-06 | Fertig, wenn | vorhanden | Kasten `end` (Ankreuzliste, 59-kasten-daten.js:37), lp `end` mit `fw`/`sf`/`help` (59-lp-zeichner.js:596-617) | Etikett «NOCH OFFEN» nicht gefunden (unklar); grünes Haken-Icon (Kasten: Gruppe `ok`, braun) | klein | B |
| B1-07 | Schneller fertig? | vorhanden | Kasten `schneller` (59-kasten-daten.js:47), lp `end` (Teil `sf`) | Doppelpfeil-Icon im hellblauen Kreis (Kasten: Symbol `funken`); blaue Farbe nicht in den 5 Farbgruppen | klein | B |
| B1-08 | Hilfe | vorhanden | Kasten `hilfe` (59-kasten-daten.js:49), lp `end` (Teil `help`) | Umschaltung A (eigener Kasten) / B (Einsatz im Schneller-Kasten) / C (Smiley-Icon) nicht wählbar | klein | B |
| B1-09 | Weiter-Pille (Seitenabschluss) | teilweise | Kasten `goto` «Hinweis weiter» (59-kasten-daten.js:13), `thfoot` «Weiter-Leiste» (:45), lp `goto`/`thfoot` (59-lp-zeichner.js:624-636, 792-804) | Vollpille rechtsbündig in Akzentfarbe, helle Variante «Weiter auf der nächsten Seite»; Pillenform nur über importiertes Dossier-CSS | klein | B |
| B1-10 | Lösung-Link-/Verweis-Pille | teilweise | lp `goto` mit Varianten einzeln/zurueck (59-lp-zeichner.js:624-636); Kasten `goto` als Freitext | Hellrosa Pille mit «✓ Lösung zum Überprüfen: Anhang, Seite n» als eigener Typ; Seitenzahl-Verweis live nur im lp (html_legacy/`{seite}`) | klein | B |
| B1-11 | Verweis-Pillen (Wissen-Pillen im Wegweiser) | teilweise | lp `list` Variante `chips` (59-lp-zeichner.js:731-769); `goto` einzeln | Pille mit fetter Seitenzahl in Akzent, erste Pille gefüllt, gepunktete Unterstreichung; in normalen Dokumenten nichts | mittel | B |
| B1-12 | Merken-/Definition-/Grundsatz-Kasten | vorhanden | Kasten `merken` (59-kasten-daten.js:9), lp `merken` (:712-715); Etikett frei wählbar (block.titel) | Olivgrüne Farbe (Gruppe `hinweis` ist braun); Etikett in gesperrten Versalien | klein | B |
| B1-13 | Wichtig-Zeile | teilweise | Näherung: `merken` mit Titel «Wichtig» | Eckige Einzeile (36 px) mit orangem 4-px-Balken links | klein | B |
| B1-14 | Fazit-/Kernaussage-Streifen und Merksatz | teilweise | Kasten `keyline` «Kernsatz» (59-kasten-daten.js:15), lp `keyline`/`key`/`minikey` (59-lp-zeichner.js:716-725) | Icon-Auswahl (Kompass, Waage, Herz, Auge …) im lp nur für band, lzbar, meta, kq (59-lp-einfuegen.js:86); Variante «ohne Kasten, zentriert» (A) vs. Streifen (B) | klein | B |
| B1-15 | Intro-/Lead-Kasten | nur im Lernpfad-Import | lp `paragraph` Variante `intro` mit `lead` (59-lp-zeichner.js:692-705) | Als Kasten in normalen Dokumenten nicht vorhanden | klein | B |
| B1-16 | Rückblick / Heute in Teil (Zweierkasten) | teilweise | lp `tiles` mit Variante `rb` («RÜCKBLICK»/«AUSBLICK», 59-lp-zeichner.js:770-791); Kasten `teil` (Minuten, Lernziele, Lerncheck, Fall; 59-kasten-daten.js:51) | Zwei gleich hohe Karten nebeneinander mit dunkler linker Karte; im Normaldokument nichts Gleichwertiges | mittel | B |
| B1-17 | Ausblick (Kasten oder Zeile) | nur im Lernpfad-Import | lp `tiles` Variante `rb` (Beschriftung AUSBLICK) | Kasten mit Balken links und «→ AUSBLICK» in normalen Dokumenten | klein | B |
| B1-18 | Praxissituation-Kasten | teilweise | Seitenvorlage `praxissituation` (69-seitenvorlagen-daten.js:227-229), Absatzvorlage `praxissituation` im Lernpfad-CSS (59-lp-zeichner.css:35-66) | Kasten mit Haus-Icon-Kopf und Rand #c49a6c; Comic-Bilder mit Textumfluss (siehe B5-05) | mittel | B |
| B1-19 | Praxisauftrag-Kasten | teilweise | Näherung: Kasten `steps` mit eigenem Titel | Aktenkoffer-Icon im Kopf, Kopf «PRAXISAUFTRAG BIS TEIL 2»; Symbol je Kasten nicht wählbar | klein | B |
| B1-20 | Fall-Kasten | teilweise | Kasten `ankerfall` (59-kasten-daten.js:53) | Dokument-Icon, Kopfrand oben dicker (Variante) | klein | B |
| B1-21 | Situationsbox / Kärtchen A–H (gestrichelt) | teilweise | Kasten-Eigenfarben mit `randStil: gestrichelt` im Modell (06-modell.js:592-606); `tiles`/lp `karten` | Oberfläche zum Setzen von `doc.stil.kaesten` unklar (Bestand 01 §2a); Kärtchen-Raster 2×4 mit Buchstabe fett | mittel | B |
| B1-22 | Wissens-/Infokarte (Grundtyp) | vorhanden | Kasten `tiles`, lp `tiles` mit Symbol, Titel, Text (59-lp-zeichner.js:770-791) | Linien-Icon in Kacheln des Kastens (nur lp `tiles` hat `symbol`); Schatten | klein | B |
| B1-23 | Wissenskarte mit Farbkante oben | teilweise | Kasten `tiles`/`kacheln` (Nummer), lp `tiles` | Farbstreifen oben je Karte in eigener Farbe (Einzelfarben je Eintrag fehlen); Nummernkreis im Kopf | mittel | B |
| B1-24 | Nummerierte Karte / Zeilenkarte | vorhanden | Kasten `kacheln`/`kette`/`steps` mit Nummer, lp `karten` (59-lp-zeichner.js:885-904) | Olivgrüner Nummernkreis (B) | klein | B |
| B1-25 | Steckbrief-Karte (Methodenkarte) | teilweise | lp `karten` (kopf, titel, text, hinweis; 59-lp-zeichner.js:885-904) | Farbiges Kopfband mit Icon, drei Blöcke mit Mini-Versalientiteln, wechselnde Kopffarbe; als Kasten nicht | mittel | B |
| B1-26 | Phasen-/Stufenkacheln (Farbfolge) | teilweise | Kasten `scale`/`tiles`, lp `scale` (:872), `tiles` | Farbfolge hell→dunkel mit 5 Stufen (Einzelfarben je Eintrag fehlen), Versalien-Label | mittel | B |
| B1-27 | Begriffe-/Chip-Pillen | nur im Lernpfad-Import | lp `list` Variante `chips` / `chips four-c` (59-lp-zeichner.js:731-769) | In normalen Dokumenten nichts; Umriss-Variante (B) unklar | mittel | B |
| B1-28 | Gegenüberstellungs-Kästen | teilweise | Schaubild-Layout `gegenueberstellung` (65-schaubild.js:26, PNG); lp `tiles` | Kasten-Paar mit «+»/«≠» dazwischen und farbigem Balken oben (editierbar, nicht als Bild) | mittel | B |
| B1-29 | Nur-Satz-Kachel / Detailkarte mit Beispiel | teilweise | lp `tiles` (Symbol, Titel, Text) | Detailkarte mit Untertitel, gestrichelter Trennlinie und «Beispiel:»-Zeile | klein | B |
| B1-30 | SMART-/Buchstaben-Kacheln und Element-Banner | fehlt | Näherung: Kasten `tiles` | Grosse Buchstaben-Kacheln (30 pt) und dunkle Banner mit Icon | mittel | B |
| B1-31 | Querverweis-/Lösungsbezug-Zeile | teilweise | Kasten `goto`, lp `goto` Variante `zurueck` (59-lp-zeichner.js:624-636) | Variante ohne Kasten (zentrierter Fettsatz mit Kettenglied-Icon, A) | klein | B |
| B1-32 | Anleitungszeile (Lösungsseiten) | vorhanden | Gewöhnlicher Absatz; Seitenvorlage `loesung` (69-seitenvorlagen-daten.js:251-253) | – | klein | B |
| B1-33 | Lösungs-Dreierspalten / Fazitkasten / Mythos-Fakt-Karte | teilweise | lp `karten`/`tiles`, Kasten `keyline` für Fazit | Dreier-Karten mit 4-px-Oberrand in drei Farben; Fazitkasten mit Quelle in Klammern | mittel | B |
| B1-34 | Quellenzeile (Kasten-Fuss) | Verweis | Verweis auf A1-08 laut Katalog (richtig wohl A1-11); Kasten `src` (59-kasten-daten.js:17), lp `src`/`thsrc` (59-lp-zeichner.js:707-711) | – | klein | B |
| B1-35 | Kasten-Etikett «KICKER» | teilweise | lp `heading` mit `ueber`/`over` (59-lp-zeichner.js:514-526); Formatvorlagen-Felder `versal`, `laufweite` (06-modell.js:533-562) | Mitgelieferte Etikett-Vorlage und Kicker-Icon; Kicker über Kästen | klein | B |
| B2-01 | Lernpfad-Leiste (Stationsleiste) | nur im Lernpfad-Import | Seitenrahmen im lp-Zeichner `.track2`/`.sn` (done/now/next; 59-lp-zeichner.js:931-1010), lp `agenda` (:805-821) | In normalen Dokumenten nichts; Verlauf und Teil-Pille aus Dossier-CSS; Kasten `agenda` kennt keine Zustände (Bestand 01 §1A) | gross | B |
| B2-02 | Mini-Pfad (Teil-Übersichtskarte) | teilweise | Kasten `agenda`, lp `agenda` mit `unterpunkte`, Zustand erledigt/jetzt/naechstes | Kreise mit Strich verbunden; Zustandsdarstellung im Kasten | mittel | B |
| B2-03 | Kopfband je Abschnittstyp | teilweise | Kasten `band` (Sonderdarstellung, 59-sonderbausteine.js:62-64), lp `band` Varianten a/wi/lo (59-lp-zeichner.js:464-469) | Farbe je Abschnittstyp aus Dossier-CSS (nicht im Code, Bestand 01 §6.11); Typ-Pille; Icon-Kreis; Fortschrittsstrich unter dem Band (siehe A5-17) | mittel | B |
| B2-04 | Wegweiser-Karte (Stationszeile) | teilweise | lp `agenda` mit 3 Zuständen (59-lp-zeichner.js:805-821), Seitenvorlage `wegweiser` (69-seitenvorlagen-daten.js:230-232) | 4. Zustand «später» (unklar), Nummernblock über volle Höhe, Aquarell-Illustration je Wegweiser | mittel | B |
| B2-05 | Wegweiser-Kopf / Kapitel-Titelblock | teilweise | lp `heading` Variante `ww-top` mit Überzeile und Datum (59-lp-zeichner.js:514-526); Seitenvorlage `kapitel` | Titel «dünn + fett» (Light-Schnitt fehlt), rechtsbündiges Datum in normalen Dokumenten | mittel | B |
| B2-06 | Wegweiser-Stationen im Dossier-Aufbau (Legende der Kastentypen) | nur im Lernpfad-Import | lp `list` Variante `legend` mit Ton w/wi/a/lo (59-lp-zeichner.js:731-769) | In normalen Dokumenten nichts | klein | B |
| B2-07 | Kompetenz-Balken K2/K3/K4 und Lernziel-Balken LZ | vorhanden | Kasten `lzbar` (Nummer, K-Stufe K1–K5 als Pille, Text; 59-sonderbausteine.js:65-76), lp `lzbar` (59-lp-zeichner.js:470-481) | Schlüsselverb in Hellorange; Farbe #70330d / K-Chip #fdd194 (Familienpalette) | klein | B |
| B2-08 | Lernziele-Liste («Ich kann …») | vorhanden | Baustein `mg-lernziele` (57-bausteine.js:144), mehrere `lzbar` stapelbar | – | klein | B |
| B2-09 | Teil-Auftakt (Titelbild + Lernziel + Heute) | teilweise | Seitenvorlage `auftakt` (Überschrift, `kq`, Feld; 69-seitenvorlagen-daten.js:224-226), lp `image`/`story` | Breite Bildkarte mit Verlauf nach Weiss und Kicker/Titel im Bild (kein Verlauf im Werkzeug, siehe B5-04) | mittel | B |
| B2-10 | Teil-Pillen auf Titelseite | fehlt | Nichts gefunden (Näherung: lp `list` chips) | Reihe von 5 (A) bzw. 2 (B) Pillen «TEIL n» in wechselnden Braunfarben | klein | B |
| B2-11 | Teil-Chip (Fusszeile) | fehlt | Platzhalter `{seite}`/`{seiten}` (07-dossier.js:181); im lp-Seitenrahmen unklar (Bestand 01 §1D) | Chip «Teil 2 von 2» mit Datum; Kopf-/Fusszeile hat nur Text, keine Chips | mittel | B |
| B2-12 | Kopfleiste «Start» / Pille Bereichsname | fehlt | lp `kopf` (59-lp-zeichner.js:706) nur Zeile; Seitenrahmen unklar | Streifen mit Kachel «LS 1.05 / 5 Teile» und Bereichs-Pille mit Karten-Icon | mittel | B |
| B2-13 | Rand-Reiter | Verweis | Verweis auf A3-07 | – | gross | B |
| B3-01 | Freies Schreibfeld (leer, ohne Titel) | vorhanden | Feld `mehrzeilig` (09-feld.js:13, Zeilen 2–12), lp `textbox`/`notes` (59-lp-zeichner.js:916-924, 618-623) | Feld hat Beschriftung (leer lassen möglich); Höhe nur über Zeilenzahl | klein | B |
| B3-02 | Schreibfeld mit Titel auf dem Rand (Fieldset) | fehlt | Feld hat Beschriftung links/oben (Bestand 06 §2.1) | Titel in Versalien auf der Randlinie | klein | B |
| B3-03 | Ankreuzkästchen | vorhanden | Feld `ankreuz` (09-feld.js:13), Kästchen in `end`/`ticktable`; Word-Kontrollkästchen (45-export-word.js:988-993) | In Tabellenzellen nur im Lernpfad | klein | B |
| B3-04 | Kreis-Auswahlfeld (Radio) | vorhanden | Feld `auswahl` (Gruppe, Wert), lp `ticktable` mit Radio | In Tabellenzellen nur im Lernpfad; Word: Darstellung von `auswahl` ungeprüft | klein | B |
| B3-05 | Notizlinien (Linienfeld) | teilweise | Kasten `list`/`refl` Listenart `eingabe` (Linie im Export), Kasten `notes`, lp `notes` | Eigene Feldart «Schreiblinie» fehlt (Menüeintrag ohne Befehl, 14c-band-daten.js:149-153) | klein | B |
| B3-06 | Vorwissen-Frage-Kasten (nummeriert) | teilweise | Seitenvorlage `auftakt` mit Feld «Mein Vorwissen»; Absatzvorlagen `vorwissenfragen`/`vorwissentext` (Lernpfad-CSS) | Block mit dunklem Nummernstreifen links und Schreibfeld rechts | klein | B |
| B3-07 | Auswahllisten / Lückensätze / Zuordnungskärtchen | fehlt | Nur Lehr/Lern-Fassung: Lehrtext wird in Lernenden-Ausgabe zur Linie (07-dossier.js:380-385) | Lückentext mit gepunkteten Lücken im Satz, Dropdown, Zuordnungskärtchen (36-felder.js:3 schliesst sie aus) | mittel | B |
| B3-08 | Lerncheck-Stufenkarten (Selbsteinschätzung, 4 Stufen) | vorhanden | Kasten `scale`, lp `scale` mit Vorlage SICHER/MEISTENS/UNSICHER/NOCH NICHT (59-lp-einfuegen.js:474) | Farbstreifen oben in den vier Stufenfarben | klein | B |
| B3-09 | Lerncheck-Matrix («Ich kann …») | vorhanden | Kasten `ticktable`, lp `ticktable` Variante `lc` (59-lp-zeichner.js:586-595), Seitenvorlage `lerncheck` (69-seitenvorlagen-daten.js:248-250) | Kopfspalten in den vier Stufenfarben (C) | klein | B |
| B3-10 | Drei Notizfelder (Lerncheck) | vorhanden | Kasten `refl` / lp `refl` (Einträge mit Feld; 59-lp-zeichner.js:867-871) | Drei Spalten nebeneinander als eigene Anordnung | klein | B |
| B3-11 | Lerncheck-Einleitung | vorhanden | Absatz und nummerierte Liste | – | klein | B |
| B3-12 | Rückmeldekarte (3 Spalten) | teilweise | Kasten `refl`/`tiles`, lp `karten` | Drei Karten nebeneinander mit Stern-Köpfen und Schreibfeld | klein | B |
| B3-13 | Postkarte (Ausfüllfeld) | fehlt | Nichts; Näherung: Formen + Textrahmen | Rechteck mit gestrichelter Mittellinie, Briefmarkenfeld, Adresszeilen | mittel | B |
| B3-14 | Antwortfeld mit Titel + Frage (Ergebnissicherung) | vorhanden | lp `textfield` (59-lp-zeichner.js:905-915), Kasten `refl`, Feld `mehrzeilig` | Höhe lp-Antwortfeld fest 24 mm; lp `textfield` fehlt im Word/PPTX-Export (59-lp-export.js) | klein | B |
| B3-15 | Auftrags-Ausfüll-Tabelle (Eingabefelder in Zellen) | Verweis | Verweis auf B4 | – | klein | B |
| B3-16 | Knöpfe «Formular leeren» / «Drucken» | fehlt | Nichts im Dokument; PDF-Formular `export.pdf-formular` (40-export-pdf.js:2046-2049) | Zwei Umriss-Pillen oben rechts, nur Bildschirm, im Druck ausgeblendet | mittel | B |
| B3-17 | Link-Stil / Begriffs-Link-Feld | Verweis | Verweis auf A1-07 laut Katalog (richtig wohl A1-10) | – | klein | B |
| B4-01 | Ausfülltabelle (Kopf dunkel, 1. Spalte creme) | teilweise | Tabellenstil `fill`/`gl` (30-tabellen.js:418-461), Tabellenformat mit `kopf`-Farbe (06c-kaskade.js:265-277), lp `table` fill | Kein Tabellen-Vorschlag (Bestand 06 §1.3: keine Vorschläge, keine mitgelieferten Tabellenformate) | mittel | B |
| B4-02 | Arbeitsauftrag-Tabelle (hell, C 2.07/2.08) | teilweise | Standardtabelle mit Tabellenformat (heller Kopf möglich) | Kein Tabellen-Vorschlag (Bestand 06 §1.3: keine Vorschläge, keine mitgelieferten Tabellenformate) | klein | B |
| B4-03 | Diagnosekarte (Kreuz-Tabelle) | teilweise | Kasten `ticktable` (Kästchen); lp `ticktable` (Kreise) | Kreise in Zellen im Normaldokument (Felder in Zellen ausgeschlossen, 36-felder.js:3); Vorschlag | klein | B |
| B4-04 | Zuordnungsmatrix (Kreise) | nur im Lernpfad-Import | lp `ticktable` mit `typ:'auswahl'` (59-lp-zeichner.js:586-595) | Im Normaldokument keine Radio-Felder in Zellen | mittel | B |
| B4-05 | Ankreuz-Tabelle (Methode ankreuzen) | teilweise | Kasten `ticktable` (59-kasten-daten.js:55) | Vorschlag; Word exportiert Ankreuz im Kasten nur als Zeichen (45-export-word.js:1019) | klein | B |
| B4-06 | Aussage + Ankreuzen (Ampel) | teilweise | Tabellenstil `ampel` (Zeilenmarke, Pastellfarben A9E5A0/FFE066/FFC078/F8B3D1; 30-tabellen.js:422-427) | Farbige Spaltenköpfe erlaubt/verboten/unsicher (#0b5226/#c00000/#cd9b11) mit ☐ in Zellen | mittel | B |
| B4-07 | Stufenleiter-Tabelle (Braunverlauf) | teilweise | Zellenformat mit `fuellung` je Zelle (06c-kaskade.js:279) | Kein Befehl für Zellfarbe direkt (nur via Zellenformat); Vorschlag | klein | B |
| B4-08 | Beistandschaften-Tabelle (4 Spalten Ausfüll) | teilweise | Tabellenstil `fill`, bis 12 Spalten | Kein Tabellen-Vorschlag (Bestand 06 §1.3: keine Vorschläge, keine mitgelieferten Tabellenformate) | klein | B |
| B4-09 | Lesetabelle / Leitfrage-Tabelle | teilweise | Tabellenformat `nurWaagrecht`, `linie` | Kein Tabellen-Vorschlag (Bestand 06 §1.3: keine Vorschläge, keine mitgelieferten Tabellenformate) | klein | B |
| B4-10 | Wissenstabelle (3 und 4 Spalten) | teilweise | Tabellenstil `gl`, lp `table` Stil `tw`/`gl` | Kein Tabellen-Vorschlag (Bestand 06 §1.3: keine Vorschläge, keine mitgelieferten Tabellenformate) | klein | B |
| B4-11 | Zuordnungstabelle (leer, 2 Spalten) | teilweise | Tabellenstil `gl`/`fill`; lp mit Eingabefeld in Zelle (`td.tfc`) | Eingabefeld in Zelle im Normaldokument; Vorschlag | klein | B |
| B4-12 | Unterrichtsplanung-Tabelle | teilweise | Tabellenstil `up` (30-tabellen.js:450-454), Absatzvorlage `unterrichtsplanung` (Lernpfad-CSS) | Dunkle 1. Spalte mit grosser weisser Ziffer (20 pt) | klein | B |
| B4-13 | Glossar-Tabelle | Verweis | Verweis auf A2-04 laut Katalog (richtig wohl A2-06) | – | klein | B |
| B4-14 | Lösungstabelle (2 und 5 Spalten) | teilweise | Standardtabelle/`gl`; Seitenvorlage `loesung` (69-seitenvorlagen-daten.js:251-253) | Kein Tabellen-Vorschlag (Bestand 06 §1.3: keine Vorschläge, keine mitgelieferten Tabellenformate) | klein | B |
| B4-15 | Zusammenfassungs-Tabelle (2-/3-spaltig, C 2.05) | teilweise | Tabellenformat (`linie`, `linienbreite` bis 6 pt) | Weisse 2-px-Fugen ohne Aussenrahmen, oben abgerundeter Kopf; Vorschlag | mittel | B |
| B4-16 | Planungsraster / Beobachtungsbogen / Entscheidungskarte | teilweise | Standardtabelle (bis 100 Zeilen × 12 Spalten, 30-tabellen.js:7) | Kein Tabellen-Vorschlag (Bestand 06 §1.3: keine Vorschläge, keine mitgelieferten Tabellenformate) | klein | B |
| B4-17 | Ausfülltabelle mit Beispielblock | teilweise | Tabelle plus Absatz «Beispiel 1» | Befehl für Tabellenüberschrift fehlt (Bestand 06 §1.4); Vorschlag | klein | B |
| B4-18 | Reflexionstabelle (3 Spalten leer) | Verweis | Verweis auf B3-10 | – | klein | B |
| B4-19 | Inhaltsverzeichnis / Literatur | Verweis | Verweis auf A2 | – | klein | B |
| B5-01 | Illustrationsstil (gemeinsame Regeln) | teilweise | Material «Eigene Illustrationen» 19 Stück, «Eigene Fotos» 159 (Bestand 06 §3.2, gemessen als `anzahl`) | Ob die Bilder dem Katalog-Stil (Gouache, ohne Kontur, Erdtöne) entsprechen: unklar; Stilregel steht in keiner Datei des Werkzeugs | gross | B |
| B5-02 | Titelbild-Karte (Titelseite) | teilweise | Seitenvorlage `titelseite` (Titel, Untertitel, Rahmen Name/Klasse/Datum; 69-seitenvorlagen-daten.js:214-216) | Vollseitiges Bild, cremige Karte mit gestricheltem Innenrand; keine Titelseiten-Varianten (Bestand 03 §3) | mittel | B |
| B5-03 | Kapitelbild / Wegweiser-Bild | vorhanden | Bildblock mit Rahmenstil `radius` (13c-rahmenstil.js), lp `image`/`story`/`wegbild` (59-lp-zeichner.js:637-645, 822-850) | Die Bilder selbst (Wegweiser-Aquarelle); `story`/`wegbild` nur Import | klein | B |
| B5-04 | Kapitelbild mit Überlagerung (Verlaufsmaske) | fehlt | Kein Verlauf im Werkzeug (Bestand 04 §1.7); Text über Bild: unklar | Bild blendet zu Weiss/Creme aus, Kicker und Titel im Bild | mittel | B |
| B5-05 | Comic-Illustration (Praxissituation) | teilweise | Bild mit Rahmen/Kontur (13c-rahmenstil.js) | Textumfluss um kleine Bilder: unklar; schwarze 2-px-Kontur | klein | B |
| B5-06 | Warnsymbol auf Illustration | vorhanden | Symbol `warndreieck` im Vorrat (58-vorrat.js:8), Form `ausruf` | – | klein | B |
| B5-07 | Nachschlagen-Titelkarte | teilweise | Seitenvorlage `nachschlagen` (69-seitenvorlagen-daten.js:254-255) | Karte mit Verlauf, Buch-Icon, Kicker, Untertitel | klein | B |
| A1-01 | H1 Hauptüberschrift zweiteilig | teilweise | Formatvorlagen `titel`/`u1` (06-modell.js:217-218), Fettauszeichnung im Text | Light-Schnitt (nur Regular/Bold, Bestand 02 §4), Vorlage mit zweiteiliger Schrift | klein | A |
| A1-02 | Teil-/Kapitel-Titel gross | teilweise | `titel`/`u1`, Linie unten als Vorlagenfeld `linieUnten` (06-modell.js:533-562) | Mitgelieferte Vorlage mit Kicker und Ockerlinie | klein | A |
| A1-03 | H2 mit Unterlinie | teilweise | `u2` (14 pt fett, keine Linie), Feld `linieUnten` im Modell; Lernpfad-CSS `ueberschrift1` mit Linie #b98a5e | Eingebaute u2 ohne Linie; Familienfarben | klein | A |
| A1-04 | H3 mit Balken (Abschnittsüberschrift) | teilweise | `u3`, Feld `linieLinks` im Modell | Eingebaute u3 ohne Balken | klein | A |
| A1-05 | H3/H2 Frage («Wo stehen Sie?») | teilweise | `u2`/`u3` | Linie #c49a6c; mitgelieferte Vorlage | klein | A |
| A1-06 | Kleinüberschrift / Eyebrow | teilweise | Formatvorlagen-Felder `versal`, `laufweite` (06-modell.js:533-562) | Mitgelieferte Vorlage; Kreis davor | klein | A |
| A1-07 | Fliesstext / Fachtext | teilweise | `standard` Inter 11 pt, Zeilenhöhe 1.4, Farbe #2C100E (06-modell.js:221); Century Gothic als Schrift wählbar (12-text.js:273) | Century Gothic als Grundschrift der eingebauten Vorlagen; Familienfarben (#3b2a20/#332822) | klein | A |
| A1-08 | Hervorhebungen | vorhanden | Fett/kursiv, Zeichenvorlagen `z-betont`/`z-hervorgehoben` (06c-kaskade.js:71-74), Direktformat Farbe (47-direktformat.js) | Hellorange Verbfarbe auf dunklen Bändern (nur per Hand) | klein | A |
| A1-09 | Listen | teilweise | Aufzählung/Nummerierung im Text (Baustein `mg-lernziele`), Kasten-Listenarten (59-kasten.css:18-24) | Quadrat-Bullet «▪» und Bulletfarbe als Wahl: unklar (nicht in Bestand) | klein | A |
| A1-10 | Begriffs-Link (Glossar-Hinweis) | fehlt | Kein Glossar-Automatismus (Bestand 03 §2: «Glossar-Automatik» nicht vorhanden); Zeichenvorlagen `z-*` ohne Oberfläche | Fachbegriff in Akzentbraun mit gepunkteter Unterstreichung und Sprung ins Glossar | mittel | A |
| A1-11 | Quellenzeile (kursiv) | vorhanden | Kasten `src`, lp `src`/`thsrc` | – | klein | A |
| A1-12 | Zitierweise / Literaturangabe im Text | Verweis | Verweis auf A1-11 | – | klein | A |
| A1-13 | Anführungszeichen | vorhanden | Sonderzeichen-Gruppe «Anführungszeichen» mit « » (94-sonderzeichen.js:14-21) | Automatisches Ersetzen beim Tippen: unklar | klein | A |
| A2-01 | Inhaltsverzeichnis mit Kürzel-Kapseln (A) | teilweise | Verzeichnisblock `inhalt` (53-verzeichnis.js), lp `inhaltsverzeichnis` (59-lp-zeichner.js:646-654) | Legende und Kapseln E/W/AA/ES/LC vor jeder Zeile | mittel | A |
| A2-02 | Inhaltsverzeichnis dreistufig (B) | vorhanden | Verzeichnis `inhalt`, Ebenen 1–3, Füllpunkte, Seitenzahl rechts (53-verzeichnis.js:8, 61-63; 60-kern.css:79-87) | Füllzeichen fest (nicht wählbar); Einrückung fest 6/12 mm | klein | A |
| A2-03 | Inhaltsverzeichnis klassisch (C) | vorhanden | Verzeichnis `inhalt` (wie A2-02), Seitenvorlage `inhaltsverzeichnis` | Titelfarbe/-schrift (Titel fest 14 pt fett); Ebene 1 Versalien | klein | A |
| A2-04 | Inhaltsverzeichnis Zusammenfassung | teilweise | Verzeichnis mit Ebene 1; eigene Seitenzählung je Abschnitt (07b-abschnitte.js) | Ziffer unterstrichen, Versalien, Abstand 45 px | klein | A |
| A2-05 | Nachschlagen-Inhalt (Sprungkarten) | fehlt | Nichts; Näherung: Kasten `goto`/`tiles` | Zwei Karten mit Icon-Kreis, Titel und Seitenzahl rechts | klein | A |
| A2-06 | Glossar-Tabelle | vorhanden | Seitenvorlage `glossar` (Begriff/Erklärung, 69-seitenvorlagen-daten.js:256-257), Tabellenstil `gl`, `doc.stil.tabelle.glossar` (45-export-word.js:849) | Kopf «FACHBEGRIFF / …» in gesperrten Versalien; automatisches Glossar fehlt | klein | A |
| A2-07 | Literaturliste mit Kürzel-Etikett | teilweise | Seitenvorlage `literatur` (nummerierte Liste, Kasten `src`), lp `list` Variante `lit` in Spalten (59-lp-zeichner.js:731-769) | Kürzel-Pille vor jedem Eintrag, Untertitel, Punktliste mit (S. …) | mittel | A |
| A2-08 | Teil-Abschnittstitel im Verzeichnis | Verweis | Verweiszeile des Katalogs (Verzeichnis-Ebene 1 ist fett, nicht in Versalien) | – | klein | A |
| A2-09 | Seiten-Navigation Zusammenfassung | Verweis | Verweis auf A3-05 | – | klein | A |
| A3-01 | Titelseite | teilweise | Seitenvorlage `titelseite` (siehe B5-02) | Linker beige-grauer Streifen (A); Bild; keine Kopf-/Fusszeile auf der ersten Seite ist möglich (`ersteAnders`) | mittel | A |
| A3-02 | Deckblatt Zusammenfassung | fehlt | Seitenfarbe nur für das ganze Dokument (21b-seitengestalt.js:77); Rahmen/Zierlinie um die Seite: unklar (nicht gefunden) | Ganzseitig beige, gestrichelter Rahmen 3 px, grosser Titel | mittel | A |
| A3-03 | Kopfzeile BKU/HK | teilweise | Kopfzeile mit 3 Feldern, einzeilig, 120 Zeichen (51-kopffuss.js:37, 73); lp `kopf` (59-lp-zeichner.js:706) | Zwei Zeilen links (fett + normal) in einer Kopfzeile | mittel | A |
| A3-04 | Fusszeile / Seitenzahl (C) | teilweise | Fuss-Mitte `{seite}`; `doc.stil.kopfFuss.seitenzahl` (Farbe, fett, Kasten; 06-modell.js:587-589) | Dialog zum Setzen des Seitenzahl-Stils unklar (06-modell.js:182) | klein | A |
| A3-05 | Navigationsfusszeile (B) | nur im Lernpfad-Import | lp-Seitenrahmen `.track2`, `.sn`, `.faden2` (59-lp-zeichner.js:931-1010) | Band mit Verlauf, Teil-Chip, Leiste und grosser Seitenzahl in normalen Dokumenten | gross | A |
| A3-06 | Fusszeile Vertiefung / Nachschlagen (A) | nur im Lernpfad-Import | lp `thfoot`, Seitenrahmen | Marke «LS 1.05 / 5 Teile», Kapsel mit Buch-Icon in normalen Dokumenten | mittel | A |
| A3-07 | Rand-Reiter (Registerreiter) | nur im Lernpfad-Import | «Daumenregister»/«Fussreiter» nur beim Lernpfad-Import (49-lp-frei.js:10, 203, 268-269, 1056) | Als Baustein in normalen Dokumenten: senkrechte gedrehte Reiter in zwei Ebenen | gross | A |
| A3-08 | Ränder und Spalten | teilweise | Ränder 5–80 mm je Abschnitt (17-panel.js:137-170), Seitenformat A4/A3/A2, Doppelseiten | Textspalten (nichts gefunden, Bestand 03 §4) | mittel | A |
| A3-09 | Seitenhintergrund (Creme/Weiss-Logik) | teilweise | Seitenfarbe 6 Vorgaben plus eigene (21b-seitengestalt.js:77, 87-99) | Wert je Seite/Abschnitt (nur ein Wert pro Dokument); Katalog-Creme #fbf5e9 ist nicht dabei (Vorgabe #FFF8E1); im Lernpfad gesperrt (21b:73) | klein | A |
| A3-10 | Seitenzahl-Verweise | teilweise | Sonderdarstellung «S. n» bei `band` (59-sonderbausteine.js:62-64), lp `{seite}` live; Querverweise (anderer Bestandsteil) | Verweis mit fetter Seitenzahl in Akzentfarbe als Zeichenformat; Querverweise nicht geprüft | klein | A |
| A4-01 | Typ-Icons der Abschnitte | teilweise | Symbol-Vorrat 146 (buch-offen, stift, flagge, haken-kreis, kompass; 58-vorrat.js:8), Kasten-Sprites | Strichstärke fest 2 (Katalog 1.2–1.5, 64-symbole.js:50); Einzelabgleich Motiv für Motiv nicht gemacht | klein | A |
| A4-02 | Meta-Icons (Zeit/Sozialform/Material) | vorhanden | Sprites uhr, einzel, tandem, gruppe, plenum, werkzeug (59-sonderbausteine.js:13-27) | Nur im Kasten `meta`/lp `meta` nutzbar, nicht frei einfügbar | klein | A |
| A4-03 | Kasten-Icons | teilweise | Je Kastenart ein festes Symbol (59-kasten-daten.js) | Symbol je Kasten wählbar; Haken-Kreis grün, Doppelpfeil in blauem Kreis, Rettungsring/Smiley | mittel | A |
| A4-04 | Vollständige Motivliste (alle Dossiers) | vorhanden | Symbol-Vorrat 146 (18 Kategorien), Material-Icons ca. 40 000, Piktogramme 3 436 (Bestand 04 §2) | Motive im Einzelnen (Waage, Kettenglied, Fussspuren u. a.) nicht gegen Katalog geprüft: unklar | klein | A |
| A4-05 | Icon im Kreis (Fläche) | teilweise | Form `kreis` (62-formen.js) plus Symbol von Hand | Ein Baustein «Symbol im Kreis» mit Hintergrundton (15 % heller) | klein | A |
| A4-06 | Pfeile | vorhanden | Formen-Gruppe Pfeile (19), Wendepfeil, Kreispfeil, Chevron; Sonderzeichen-Pfeile (Bestand 04 §1.2, §4) | Dicker Prozesspfeil «➜» in Akzentfarbe als Zeichen | klein | A |
| A4-07 | Formen: Kreis, Pille, Rechteck, Kapsel | teilweise | Formen `kreis`, `rund-rechteck`; Rahmenstil `radius` 0–100 mm (13c-rahmenstil.js) | Kästen: Ecken über Variable `--r-m` fest, kein Schalter eckig/rund | mittel | A |
| A4-08 | Nummernkreise | vorhanden | Kasten `steps`/`kacheln`/`kette` mit Nummer, lp `steps` | Farbe je Familie (A #8b4303, B #a4502c/#6e7347) | klein | A |
| A4-09 | Haken-/Erledigt-Zeichen | teilweise | Symbol `haken-kreis`, Kasten-Haken, lp-Zustand erledigt (59-lp-zeichner.js:805-821) | Sonderzeichen ✓ ★ fehlen im Katalog der Sonderzeichen (Bestand 04 §4) | klein | A |
| A4-10 | Trennzeichen «+», «≠», «→» | vorhanden | Sonderzeichen ≠ und → (94-sonderzeichen.js:14-21), «+» als Zeichen | Orange Farbe nur per Direktformat; als Baustein zwischen Karten nicht | klein | A |
| A5-01 | Drei-Kreise-Schaubild (verschachtelt) | fehlt | Schaubild kennt `venn`, nicht konzentrische Kreise (65-schaubild.js:15-43); Formen `kreis` von Hand | Konzentrische Kreise mit Beschriftung links | mittel | A |
| A5-02 | Mindmap | teilweise | Mermaid-Vorlage `mindmap` (84b-mermaid.js:33-101) | Katalog-Aussehen (dunkle Ellipse, Pillen in Braunstufen); Mermaid-Farben (STUECKE, 84b:29), keine Nachführung bei Designwechsel | mittel | A |
| A5-03 | Waage (Pro/Kontra) | fehlt | Schaubild `gegenueberstellung` als Näherung; «Balancedarstellung» nicht vorhanden (Bestand 05 §2) | Strichgrafik einer geneigten Waage mit zwei Schalen | gross | A |
| A5-04 | Morphologischer Kasten | fehlt | Näherung: Tabelle mit Zellformaten; Matrix hat nur 2×2 | Drei Spalten mit Pillenkärtchen, gewählte Zeile hervorgehoben | mittel | A |
| A5-05 | Zeitstrahl / Lernpfad-Strahl | vorhanden | Schaubild `zeitstrahl` (65-schaubild.js:28), Mermaid `zeitstrahl` | Beispiel-Zeitstrahl mit Kreisen (leer, leer, gefüllt); Lernpfad-Strahl siehe B2-01 | klein | A |
| A5-06 | Skalenbalken «eine Person entscheidet → alle tragen mit» | teilweise | Kasten `scale`, Schaubild `stufen` | 5 Karten hell→dunkel mit Zahlenkreis und Punktereihe unten | mittel | A |
| A5-07 | Formen-Zeilenkarten (Tabelle als Karten) | teilweise | lp `karten`, Kasten `tiles` | Karte mit Kopfband in Skalenfarbe und drei Textspalten | mittel | A |
| A5-08 | Skala-Balken «wenig bis viel Erfahrung» | teilweise | Kasten `scale`, Schaubild `stufen` (Treppe) | Drei aneinanderstossende Kacheln in Braunstufen (Farbfolge) | klein | A |
| A5-09 | Prozentbalken (Aufbau EHS-Formel / Wirkung) | teilweise | Diagramm `stapelbalken` (84-diagramme.js:20) | Segmente proportional mit Lücke 2 px und Beschriftung im Segment; Palette fest (8 Farben, 84-diagramme.js:45-47) | mittel | A |
| A5-10 | Horizontales Balkendiagramm (Zeitbalken, Bereichsdiagramm Alter) | teilweise | Diagramm `balken` (84-diagramme.js:18) | Von–bis-Balken auf Altersachse (Bereichsbalken); Katalogfarben #a87754/#6f8040 | mittel | A |
| A5-11 | Gruppiertes Balkendiagramm (horizontal) | vorhanden | Diagramm `balken` mit mehreren Reihen, Legende, Werte (84-diagramme.js:18, 3) | Katalogfarben (Palette fest, Reihenfarbe nur Rollenwahl) | klein | A |
| A5-12 | Prozessketten (Karten mit Pfeil) | vorhanden | Kasten `kette`, lp `kette` (flowh/flow4/introflow; 59-lp-zeichner.js:850-866), Schaubild `ablauf` | Betonter Rand beim letzten Glied (lp `hervorgehoben` vorhanden) | klein | A |
| A5-13 | Kreislauf (6 Schritte, Mäander) / Dreischritt-Kreislauf | teilweise | Schaubild `kreislauf` (Ellipse mit Pfeilen, 65-schaubild.js:279-308) | Mäander mit Pfeilen ▶ ▼ ◀ ▲ und Karten | mittel | A |
| A5-14 | Gruppierte Schritt-Listen / Fünf-Glieder-Leitfaden | teilweise | Kasten `steps`, lp `list` Variante `six` | Gruppenblock vertikal links mit Gruppenfarbe | mittel | A |
| A5-15 | Phasen-Spalten («Ein Teamtreffen vorbereiten und leiten») | teilweise | Tabelle mit 4 Spalten und Zellformat; Kasten `tiles` | Kopfband je Spalte in Stufenfarbe, Körper mit Rand | mittel | A |
| A5-16 | Farbverlauf-Zeitleiste («20-Minuten-Regel») | fehlt | Kein Verlauf bei Formen (Bestand 04 §1.7) | Balken mit Verlauf Grün–Gelb–Rot, gestrichelte Kapsel, Skala | mittel | A |
| A5-17 | Wegweiser-Strich / Fortschrittsstrich | Verweis | Verweis auf B2-03 | – | klein | A |

## 2. Querschnitt-Lücken (betreffen viele Bauteile)

| Nr | Lücke | Was heute ist (Fundstelle) | Betrifft (Kennungen) | Aufwand |
|---|---|---|---|---|
| Q1 | **Stilfamilien A/B/C als wählbares Design fehlen.** Der Katalog hat drei Palettenwelten (A Lernpfad 1.05: #391809/#8b4303/#b99268; B 2.06: #5b3726/#6e7347/#a4502c; C Dossiers: #5b3a29/#976b3f/#c49a6c; KATALOG 1.1 bis 1.4) mit je eigener Form (A Ecken 6–12 px, B 8–14 px, C eckig) | Ein Design = 6 Farbrollen, 7 Stück (Bestand 02 §2a); 60 Vorlagenpakete setzen Farben, Schrift, Formatvorlagen und `doc.stil` (02 §2b); die Kasten-Farben sind 5 feste Gruppen mit je Rand und Grund (01 §2a); Lernpfad-Farben stehen im importierten Dossier-CSS, nicht im Code (01 §6.11). Ob die Pakete ls101/fabe die Katalog-Hex treffen, wurde hier nicht verglichen: unklar | fast alle B1, B2, B3, B4, A1, A2, A3, A5 | gross |
| Q2 | **Keine Dokumentpalette.** Katalog nennt je Familie benannte Rollen (Auftrag, Wissen, Lerncheck, Nachschlagen, Akzent, Creme …) | Mehrere unabhängige Paletten (Marker 5, Seitenfarbe 6, Formen 12, Zeichnen 6); benannte Töne `doc.stil.toene` nur über Pakete, ohne Oberfläche zum Anlegen (Bestand 02 §3, §7.8); Schriftfarbmenü zeigt nur 6 Designrollen (02 §3) | B1, B2, B3, B4, A5 | mittel |
| Q3 | **Varianten-Schalter gefüllt / umrandet / nur Balken (und eckig/rund) fehlt** | Kasten: eine Form (Rand 1.5 px, Fläche, Radius `--r-m`); Eigenfarben und `randStil` (voll/gestrichelt/links/keiner) nur im Modell `doc.stil.kaesten`, Oberfläche dazu unklar (01 §2a); Übersicht: «Varianten nicht wählbar» (Bestand Überblick) | B1-02, -05, -12 bis -21, -28 bis -33; A4-07 | mittel bis gross |
| Q4 | **Century Gothic als Grundschrift.** Katalog: eine Schrift für alles (Regular, Light für Titelteile, Bold; KATALOG 0.1) | Dateien Regular und Bold liegen im Repository (`schriften-neu/centurygothic*.ttf`, **gemessen**; BESTAND §7.1 «fehlt als Datei» ist überholt, Überblick-Zeile stimmt); wählbar in Formatvorlagen und Band; eingebaute Vorlagen setzen **Inter** (06-modell.js:211); 11 Pakete nennen Century Gothic (02 §4); **kein Light, kein Kursiv**; im Lernpfad wird Century Gothic durch Questrial ersetzt (01 §2c) | A1-01 bis -09, B2-05, alle Texte | mittel |
| Q5 | **Export-Verluste Word/PPTX** | Lernpfad-Bausteine werden «flach» in Kasten/Tabelle/Absatz/Bild umgesetzt: Symbole, Farben, Bandvarianten, Chips, Legende gehen verloren; lp `textfield` fehlt im Export (01 §5); Sonderbausteine (meta, band, lzbar, thfoot) erscheinen als normaler Kasten (01 §1B); Symbole, Material, Diagramme, Schaubilder, Mermaid, Formeln sind PNG (04 §6, 05 §6); PPTX: 75 von 96 Formen als Bild, Verzeichnisse ohne Füllpunkte, Felder nicht ausfüllbar (04 §6; 03 §6; 06 §2.2); Word: Ankreuz im Kasten `ticktable` nur als Zeichen, `auswahl` ungeprüft (06 §2.2). Wirkung im fertigen Word/PPTX **ungeprüft** | B1, B2, B3, B4, A4, A5 | gross |
| Q6 | **Symbole nur eingeschränkt wählbar.** Katalog: Symbol je Kasten, Kicker, Fazit (Kompass, Waage, Herz …) | Kasten haben ein festes Symbol je Art; im Lernpfad nehmen nur band, lzbar, meta, kq ein Symbol (59-lp-einfuegen.js:86); neue Bausteine übernehmen Symbole nur von gleichartigen im Dokument (01 §6.8) | B1-01, -14, -18 bis -20; A4-03 | mittel |
| Q7 | **Kasten-Inhalt nur fett/kursiv/unterstrichen/Zeilenumbruch**, keine Listen, Bilder, Tabellen im Kasten (59-kasten.js:25-36); Eintragsüberschrift nur bei 4 Listenarten (01 §1A) | | B1-16 bis -33 | mittel |
| Q8 | **Keine Tabellen-Vorschläge, keine mitgelieferten Tabellen-/Objekt-/Schnellformate**; kein Zellen-Verbinden per Befehl; nur eine Kopfzeile (06 §1.2 bis §1.4, §6; 04 §3) | | B4-01 bis -17, A5-15 | mittel |
| Q9 | **Feldarten fehlen:** Schreiblinie, Auswahlliste, Lückentext, Zahl-, Datumsfeld; keine Felder in Tabellenzellen (ausser Lernpfad), nur als Block im Textrahmen (06 §2.1, §2.4, §6) | | B3-02, -05, -07, -13; B4-03, -04, -11 | mittel |
| Q10 | **Verlauf, Schatten, Strichart fehlen bei Formen**; kein Verlauf für Bildmasken, Leisten, Zeitleiste (04 §1.7, §7.1) | | B2-01, -09; B5-04; A3-05; A5-16 | mittel |
| Q11 | **Zustandslogik erledigt / jetzt / als Nächstes / später** nur im Lernpfad (lp `agenda`, Seitenrahmen `.sn`); Kasten `agenda` ohne Zustände; 4. Zustand «später» im Code nicht gesehen (01 §1C, §1D) | | B2-01, -02, -04; A3-05, -06 | gross |
| Q12 | **Seitenaufbau:** keine Textspalten, keine Rand-Reiter (nur Lernpfad-Import), Kopf-/Fusszeile einzeilig und nur Text (keine Chips/Leisten), Seitenzahl nur arabisch ohne Startnummer, Seitenfarbe/Wasserzeichen nur ein Wert pro Dokument und im Lernpfad gesperrt, nur 1 Titelseiten-Vorlage ohne Bild, kein Tabellenverzeichnis (03 §1.3, §2, §3, §4) | | A3-01 bis -10, B2-11, -12, A2-01 | gross |
| Q13 | **Überschriften nur Ebene 0–3**, Zeichenvorlagen ohne Oberfläche zum Anlegen, «basiert auf» und Folgevorlage nicht im Dialog editierbar, keine mitgelieferten Vorlagen mit Linie/Balken/Kicker (02 §7.4 bis §7.6) | | A1-01 bis -10 | mittel |
| Q14 | **Diagramm-Palette fest (8 Farben, Okabe-Ito + Kupfer), nicht familiengebunden**; Schaubilder haben nur 2 Farbweisen und keine Icons/Einzelfarben; Mermaid-Farben folgen dem Design nicht nach; alles PNG (05 §1, §2, §3, §7) | | A5-02 bis -16 | mittel |
| Q15 | **Illustrationen im Katalogstil** (Gouache, ohne Kontur, Erdtöne, Wegweiser-Aquarelle): im Werkzeug nur 19 «Eigene Illustrationen»; ob sie dem Stil entsprechen, **unklar** (06 §3.2) | | B5-01 bis -03, B2-04, -09 | gross |
| Q16 | **Lernpfad-Varianten sind feste Listen**: unbekannte Variante gibt «Baustein nicht darstellbar»; Kastenarten lassen sich im Lernpfad-Dokument nicht einfügen (Lernpfad-Fenster ersetzt das Kasten-Menü), Kasten-Blöcke dort zeichenbar: unklar (01 §6.1, §6.9) | | alle als L markierten, B1, B2 | mittel |
| Q17 | **Offen im Katalog selbst:** Anfangswert Verlauf Lernpfad-Leiste (#f9f3e7 oder #f3ece1), Seitenzählung 105-c/d, rote Linie 105: 2–4 und Verlauf S. 117 (KATALOG 1.5, offen 1 bis 3), fehlende Seitenzahlen in 105 (N11) | | B2-01, A5-16, A3 | klein (Klärung) |

## 3. Zählung je Bereich (ohne Verweiszeilen; Verweiszeilen separat)

| Bereich | vorhanden | teilweise | fehlt | nur im Lernpfad-Import | Summe | Verweiszeilen (nicht gezählt) |
|---|---|---|---|---|---|---|
| B1 Kästen und Kasteneinsätze | 9 | 20 | 2 | 3 | **34** | 1 |
| B2 Lernpfad-Leiste, Wegweiser, Kopfbänder, K-Balken, Teil-Auftakt | 2 | 5 | 3 | 2 | **12** | 1 |
| B3 Ausfüllfelder, Ankreuzen, Notizlinien, Lerncheck, Knöpfe | 8 | 3 | 4 | 0 | **15** | 2 |
| B4 Tabellen-Vorschläge | 0 | 15 | 0 | 1 | **16** | 3 |
| B5 Bilder / Illustrationen | 2 | 4 | 1 | 0 | **7** | 0 |
| A1 Formatvorlagen | 3 | 8 | 1 | 0 | **12** | 1 |
| A2 Inhaltsverzeichnis, Glossar, Literaturliste | 3 | 3 | 1 | 0 | **7** | 2 |
| A3 Seitenaufbau | 0 | 6 | 1 | 3 | **10** | 0 |
| A4 Icons, Formen, Pfeile | 5 | 5 | 0 | 0 | **10** | 0 |
| A5 Schaubilder / Diagramme | 3 | 9 | 4 | 0 | **16** | 1 |
| **Hälfte B (Kästen, Lernpfad, Felder, Tabellen, Bilder)** | 21 | 47 | 10 | 6 | **84** | 7 |
| **Hälfte A (Formatvorlagen, Verzeichnis, Seitenaufbau, Icons, Schaubilder)** | 14 | 31 | 7 | 3 | **55** | 4 |
| **Gesamt** | 35 | 78 | 17 | 9 | **139** | 11 |

Kontrolle: Summe 139 = 139 Katalog-Einträge (KATALOG.md Abschnitt 4: B1 34, B2 12, B3 15, B4 16, B5 7, A1 12, A2 7, A3 10, A4 10, A5 16); mit 11 Verweiszeilen 150 Kennungen in der Tabelle.

Hinweis zur Einordnung: Die Einteilung vorhanden/teilweise beruht auf dem Lesen von Bestand und Katalog, nicht auf einem Blick auf fertige Seiten im Browser. Bei Zeilen mit «Näherung von Hand» ist nicht geprüft, ob das Ergebnis dem Katalogbild genügt.
