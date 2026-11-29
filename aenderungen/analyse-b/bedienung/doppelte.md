# Doppelte und ähnliche Bedienelemente im Lernwerkzeug

Stand: 29.11.2026. Nur Befund, keine Vorschläge. Im Projekt nichts geändert.

## Lesehilfe

- **gemessen** = aus `band.tsv`, `rahmen.tsv`, `elemente.json`, `befehle.json`, den z-*.png (1440×900, Dokument/Präsentation/Lernpfad).
- **gelesen** = im Quelltext `src/js/*.js` nachgelesen (Datei:Zeile). Die Wirkung habe ich NICHT im Browser ausprobiert; «ungeprüft im Browser».
- **vermutet** = Schluss aus dem Gelesenen, nicht belegt.
- Einordnung: **sinnvolle Abkürzung** (gleiche Wirkung, Zweitweg ist nachvollziehbar), **verwirrend** (gleicher Name für Verschiedenes, verschiedener Name für Gleiches, oder gleiches Symbol), **unklar** (ich kann aus Name und Code nicht sagen, was die Person erwartet).
- Die Haiku-Bestandslisten habe ich nur zur Orientierung überflogen (nicht vollständig gelesen) und jede Aussage hier selbst im Code oder in den Messdateien nachgesehen. Die Behauptung «Tooltips fehlen überall» habe ich nicht übernommen: Die App nutzt `data-tipp` (z. B. `16-rahmen.js:170`, `19b-statusleiste.js:90`). `elemente.json` erfasst nur das `title`-Attribut (23 von 2387 Zeilen), darüber sagt die Messung also nichts.
- «Befehl» meint den Eintrag in `LW.befehl(...)`. In `befehle.json` stehen 375.

---

# A. Gruppen

## A1. Suchen (12 Suchfelder, 2 Knöpfe, 1 «Stilsuche»)

**Alle Stellen** (Felder aus `grep placeholder/aria-label` über `src/js`, gelesen):

| # | Bereich | Name / Platzhalter | Reichweite | Datei:Zeile |
|---|---|---|---|---|
| 1 | Kopf (alle 24 Ansichten, gemessen) | Knopf «Befehle suchen» (+ «Strg+K») → Fenster, Feld «Befehl, Funktion oder Seite suchen» | Befehle, «Gehe zu» (4), jede Form einzeln, Seiten/Folien (Nummer + erster Absatz, 50 Zeichen) | `16-rahmen.js:169`, `18-befehlsfeld.js:100-125,140` |
| 2 | «?»-Menü | Eintrag «Befehle suchen» | wie 1 | `16-rahmen.js:629` |
| 3 | Band Start (Dokument, Präsentation, Lernpfad, gemessen) | Knopf «Suchen» (Gruppe «Bearbeiten») | Text im Dokument, mit Ersetzen | `14c-band-daten.js:349`, `14f-band-praesentation.js:480` |
| 4 | Seitenleiste links (gemessen: Reiter «Suchen», Lupe-Symbol) | Feld «Im Dokument suchen» | Text im Dokument, mit Ersetzen, Trefferliste | `11-seiten.js:485`, `54b-navigation-suchen.js:73-120` |
| 5 | Seitenleiste, Reiter «Gliederung» | Feld «Überschriften suchen» (aria: «Überschriften filtern») | nur Überschriften der Gliederung, filtert die Liste | `54-navigation.js:21,128` |
| 6 | Bibliothek (gemessen) | «In der Bibliothek suchen» | Titel, Klasse, Lernsituation der Dokumente | `41-bibliothek-plus.js:278`, `passt()` Z. 199 |
| 7 | Fenster «Material» (12 Reiter) | «Material suchen» | Pakete aus `material/` | `98b-material.js:938` |
| 8 | Dialog «Symbol einfügen» | «Symbol suchen» | eigener Vorrat `LW.vorrat.symbole` | `64-symbole.js:174` |
| 9 | Dialog «Form einfügen» | «Form suchen» | `LW.formen.eintraege()` | `62-formen.js:688` |
| 10 | Dialog «Sonderzeichen» | «Sonderzeichen suchen» | Name, Gruppe, Codepunkt | `94-sonderzeichen.js:70` |
| 11 | Fenster «Bausteine» | «Bausteine suchen» | gesicherte Auswahl-Bausteine | `57-bausteine.js:264` |
| 12 | Rechts, Reiter «Vaults» (gemessen; Band Einfügen «Vault») | «Suchen …» / «Im Vault suchen» | Markdown-Vaults auf dem Mac | `31-vault-suche.js:868` |
| 13 | PDF-Werkstatt | «Im PDF suchen» | Text eines geöffneten PDFs | `43-pdfwerkstatt.js:117` |
| 14 | Funktionsverzeichnis (Ansicht) | «Suchen» | Funktionen und Befehle | `50-funktionen.js:114` |
| 15 | Dialog «Querverweis» | «Ziel suchen …» | Überschriften und beschriftete Bilder | `55-verweise.js:72` |
| 16 | Band Überprüfen | «Stilsuche» | kein Suchfeld, prüft feste Muster (ß, gerade Anführungszeichen, doppelte Leerzeichen, Du-Form) und kann korrigieren | `81-stilsuche.js:1-12` |

Zusätzlich im Code, aber dieselbe Oberfläche: `16-rahmen.js:456` (einfache Bibliothek, Rückfall, wird von 41 ersetzt) und `32-suchen.js:311` (Suchleiste oben in der Fläche, Rückfall, wird von 54b ersetzt). Das sind 2 doppelt gebaute Felder im Code, nicht in der Oberfläche (gelesen: `LW.bibliothekPlus` bzw. `LW.navigationSuchen` übernimmt, `32-suchen.js:346-349`).

**Teilgruppen:**

- **A1a Kopf-/Band-/Seitenleisten-«Suchen» (3, 4, `⌘F`, Schnellzugriff-Wahl `16b-schnellzugriff.js:22`):** rufen denselben Befehl `suchen.oeffnen` (`32-suchen.js:337`). Der Befehl öffnet, wenn geladen, den Seitenleisten-Reiter (`LW.navigationSuchen.oeffne`, `32-suchen.js:346-349`). Das ist dieselbe Funktion, derselbe Ort. Einordnung: **sinnvolle Abkürzung**.
- **A1b «Suchen»-Reiter (4) und «Gliederung»-Filter (5):** liegen als Nachbarreiter in derselben Seitenleiste, beide mit Lupe vor dem Feld. 5 sucht nur Überschriften und hat kein Ersetzen; 4 sucht alles. Der Platzhalter benennt die Reichweite («Überschriften suchen» / «Im Dokument suchen»), aria-label von 5 sagt aber «filtern». Rufen nicht dieselbe Funktion (54 nutzt `D.ueberschriften`, 54b nutzt `LW.suchen`). Einordnung: **verwirrend** (leicht: ähnliches Feld, andere Reichweite).
- **A1c «Befehle suchen» (1, 2):** Name sagt «Befehle», Platzhalter «Befehl, Funktion oder Seite», aria «Befehle und Suche». Das Feld findet auch Seiten (nur Nummer und erster Absatz) und jede einzelne Form. Es überschneidet sich dadurch teilweise mit 4 und 5, ohne dasselbe zu leisten (Seitentext wird nur bis 50 Zeichen des ersten Absatzes durchsucht, `18-befehlsfeld.js:114-123`). Kopf und «?»-Menü rufen denselben Befehl `befehlsfeld`: **sinnvolle Abkürzung**. Die Inhaltsüberschneidung: **unklar**.
- **A1d Material (7), Symbole (8), Formen (9):** Das Fenster «Material» hat 12 Reiter (`98b-material.js:31-44`). Die Reiter Icons, Piktogramme und Emojis tragen einen Knopf «Symbole und Bausteine …» (`98b:31,35-37`) zum älteren Werkzeug `symbole.zeigen` mit eigener Suche (8) und eigenem Vorrat. Der Reiter «Formen» (Anbieter `62-formen.js:884`) und der Dialog «Form einfügen» (9, `62-formen.js:737`) zeigen beide `LW.formen.eintraege()`: zwei Fenster, dieselben Daten, zwei Suchfelder. Dazu findet das Kopf-Feld (1) jede Form einzeln (`18-befehlsfeld.js:108-114`). Einordnung: **verwirrend** (je Form 3 Wege, je Symbolart 2 Fenster).
- **A1e Bibliothek (6), Bausteine (11), Sonderzeichen (10), Vault (12), PDF (13), Funktionsverzeichnis (14), Ziel (15):** je ein Feld am Ort seines Inhalts, keine Überschneidung der Daten. Einordnung: **sinnvoll** (jeder sucht in dem, was er zeigt). Ausnahme Vault: Band Einfügen «Vault» (Gruppe «Bibliothek») und Reiter rechts «Vaults» sind derselbe Ort (`vault.suche` → `V.oeffne` → `zeigePanel('vaults')`, `31-vault-suche.js:906-921`): **sinnvolle Abkürzung**. Reiter und Band-Knopf stehen auch im Browser, die Suche gibt es aber nur in der installierten Mac-App (`31-vault-suche.js:41`; gelesen).
- **A1f «Stilsuche» (16):** Name sagt Suche, Wirkung ist eine Prüfung mit Korrektur. Steht im Band «Überprüfen» neben «Lesbarkeit». Einordnung: **unklar**.
- **Symbol Lupe:** `ui.sym('suche')` steht bei Kopf-Suche, Band «Suchen», Band «Vault» (Gruppensymbol), Seitenleisten-Reiter «Suchen», Gliederungs-Filter, Bibliothek-Feld, Funktionsverzeichnis (`grep sym('suche')`, gelesen) und zusätzlich beim Band-Knopf **«Zoom 100 %»** (`14c-band-daten.js:667`, `14f-band-praesentation.js:678`; gemessen sichtbar in `z-dokument-ansicht.png`). Das Zoom-Werkzeug links hat ein eigenes Symbol «lupe» (mit Plus, `58-werkzeugleiste.js:40`). Einordnung: **verwirrend** («Zoom 100 %» sieht aus wie «Suchen»).

## A2. Claude

| Stelle | Name | Befehl | Datei:Zeile |
|---|---|---|---|
| Kopf rechts (gemessen: 24 von 24 Ansichten, auch Bibliothek) | «Claude-Hilfen» (Funken-Symbol) | `hilfe.fenster` | `16-rahmen.js:178-179` |
| Rechts, Reiter (gemessen: 6. von 7 in der Reihenfolge Eigenschaften, Hinweise, Formatvorlagen, Auswahl, Verlauf, Claude-Hilfen, Vaults) | «Claude-Hilfen» | `LW.zeigePanel('claude')` | `17-panel.js:257,275`; `17b-bereiche.js:57` |
| Band Überprüfen | «Grammatik» (W3), «Thesaurus» (W6), «Übersetzen» (W10) | `hilfe.grammatik`, `hilfe.synonyme`, `hilfe.uebersetzen` | `92-hilfe.js:564-566`; `14c-band-daten.js:556-577` |
| Reiter «Claude-Hilfen» | Karten «Grammatik prüfen», «Synonyme suchen», «Übersetzen», Schalter «Claude-Hilfen ein» | dieselben drei Befehle | `92-hilfe.js:499-538` |
| Rechtsklick im Text | «Synonyme (mit Claude) …», «Grammatik prüfen (mit Claude) …», «Übersetzen (mit Claude) …» | dieselben | `92-hilfe.js:553-559` |
| Nur Befehlsfeld | «Claude-Hilfen ein- oder ausschalten» (Dialog mit Schalter) | `hilfe.schalter` | `90-hilfe-adapter.js:289`; keine Oberflächenstelle gefunden (grep) |

- **Kopf-Knopf = Reiter rechts:** `hilfe.fenster` zeigt den Reiter (`92-hilfe.js:540-548`). Gleiche Wirkung. Einordnung: **sinnvolle Abkürzung**. Nebenbefund: In der Bibliothek ist der Knopf sichtbar (gemessen), ohne offenes Dokument zeigt er nur eine Meldung «Öffne zuerst ein Dokument» (gelesen `92:543`).
- **Band-Knöpfe und Reiterkarten:** gleiche Befehle. Das Band nennt «Claude» nirgends (Namen «Grammatik», «Thesaurus», «Übersetzen»), der Reiter heisst «Synonyme suchen», der Befehl «Synonyme suchen (mit Claude)», das Rechtsklick-Menü «Synonyme (mit Claude) …». Vier Namen für `hilfe.synonyme`. Einordnung: **verwirrend** (Name), Wirkung gleich.
- **Zwei Schalter für «Claude-Hilfen ein/aus»:** Kartenschalter im Reiter (`92:535-538`) und Dialog `hilfe.schalter`. Gleiche Wirkung (`H.einschalten/abschalten`), zweiter Weg nur über das Befehlsfeld. Einordnung: **unklar**.

## A3. Neue Seite / Neue Folie / Aus Vorlage

Alle rufen `seite.neu` bzw. `seitenvorlage.zeigen` (gelesen):

| Stelle | Name (gemessen) | Aufruf | Datei:Zeile |
|---|---|---|---|
| Seitenleiste unten, Dokument + Lernpfad + Präsentation | «Neue Seite» / «Neue Folie» (+ «Aus Vorlage» nur Dokument/Lernpfad) | `seite.neu`, `seitenvorlage.zeigen` | `11-seiten.js:637,641` |
| Seitenleiste, Menü «Aktionen für Seite 1» | «Neue Seite danach» | `seite.neu` | `11-seiten.js:297` |
| Werkzeugleiste links | Dokument: «Leere Seite einfügen: Umschalt öffnet die Seitenvorlagen»; Präsentation: «Leere Folie einfügen» | `seite.neu`, mit Umschalt `seitenvorlage.zeigen` | `58-werkzeugleiste.js:131` |
| Band Einfügen (Dokument, Lernpfad) | «Neue Seite einfügen», «Aus Vorlage» | `seite.neu`, `seitenvorlage.zeigen` | `14c-band-daten.js:357-358` |
| Band Start (nur Präsentation, gemessen: `dokument:start` hat keine «Neue Seite») | «Neue Folie einfügen» + Pfeilmenü je Layout, «Duplizieren» | `seite.neu`, `seite.duplizieren` | `14f-band-praesentation.js:457-462,349-352` |
| Band Einfügen (Präsentation) | «Neue Folie einfügen» (+ Pfeil) | `seite.neu` | `14f-band-praesentation.js:489` |
| Band Kontextreiter «Lernpfad» (gemessen) | «Neue Seite» | `lp.seite.neu` | `14e-band-kontext.js:308` |
| Schnellzugriff «anpassen» (nicht in der Voreinstellung) | «Neue Seite / Folie» | `seite.neu` | `16b-schnellzugriff.js:21` |
| Dialog Folienlayout | «Neue Folie mit diesem Layout» | `seite.neu` mit Layout | `66-folien.js:309` |

- **Wirkung:** Im Lernpfad-Dokument werden `seite.neu`, `seitenvorlage.zeigen` und `lp.seite.neu` alle zum selben Fenster `seitenFenster()` umgeleitet (`59-lp-einfuegen.js:543,681-682`). Sonst rufen alle `seite.neu`. Gleiche Wirkung (gelesen).
- **Zahlen (gemessen):** Dokument/Start: 2 Knöpfe «neue Seite» (Seitenleiste, Werkzeugleiste), im Reiter Einfügen ein dritter. Präsentation/Start: 3 (Band, Seitenleiste, Werkzeugleiste), im Reiter Einfügen ein vierter. Lernpfad/Start: 2 plus «Neue Seite» im Lernpfad-Reiter plus Einfügen.
- **Namen:** «Neue Seite», «Neue Seite einfügen» (aria im Band), «Neue Seite danach», «Leere Seite einfügen» (Werkzeugleiste), «Aus Vorlage». Die «leere» Seite der Werkzeugleiste ist `seite.neu` ohne Vorgabe; ob sie wirklich leer ist, ist für Präsentation (Layout wird übernommen?) nicht geprüft.
- **Seitenleisten-Fuss:** Die Knöpfe «Neue Seite», «Aus Vorlage», «Sortieren» werden nur im Lernenden-Modus ausgeblendet (`10-rahmen.css:76`); beim Wechsel auf die Reiter «Gliederung», «Suchen», «Ziele» wird nur der Hinweistext versteckt (`11-seiten.js:539`). Sie bleiben dort stehen (gelesen, im Browser nicht geprüft).
- Einordnung: **sinnvolle Abkürzung** (gleiche Wirkung an 4–6 Stellen). Die Namen und der versteckte Umschalt-Zweitweg der Werkzeugleiste: **unklar**.
- **Dasselbe Wort für anderes im Lernpfad:** Das Lernpfad-Reiterband (`z-lernpfad-k-lernpfad.png`) zeigt «Duplizieren», «Nach oben», «Nach unten», «Löschen» direkt neben «Neue Seite». Gemeint ist der **Baustein** (`lp.baustein.duplizieren/hoch/runter/loeschen`, gemessen in `befehl`), im Seitenleisten-Menü bedeuten dieselben Wörter die **Seite** (`11-seiten.js:298-303`). Die Tasten unterscheiden nur die Umschalttaste: Seite ⌥↑/⌥↓, Baustein ⌥⇧↑/⌥⇧↓ (`befehle.json`). Einordnung: **verwirrend**.

## A4. Formatvorlagen

| # | Stelle | Name (gemessen) | Wirkung (gelesen) | Datei:Zeile |
|---|---|---|---|---|
| 1 | Band Start (Dokument) | Galerie «Titel», «Überschrift 1–3» (4 sichtbar) | weist zu: `vorlage.setzen` | `14f-band-katalog.js:106` |
| 2 | Band Start | Pfeil «Alle Formatvorlagen anzeigen» (öffnet Galerie, unten «Formatvorlagen verwalten …») | zuweisen / Dialog | `14f-band-katalog.js:96,159-161` |
| 3 | Band Start | Knopf «Formatvorlagen» (W17) | Dialog «Formatvorlagen» (verwalten) | `14c-band-daten.js:344`; `12-text.js:429,584` |
| 4 | Band Entwurf (Dokument) | «Formatvorlagen» (W17) | derselbe Dialog | `14c-band-daten.js:428` |
| 5 | Band Entwurf (Präsentation) | «Schriftarten» (W17) UND daneben «Formatvorlagen» | «Schriftarten» öffnet denselben Dialog «Formatvorlagen»; «Formatvorlagen» öffnet den Reiter rechts (`formatvorlagen.bereich`) | `14f-band-praesentation.js:544-545` |
| 6 | Rechts, Reiter «Formatvorlagen» (gemessen, alle Ansichten) | «Formatvorlagen» | Liste, Klick weist zu; «verwalten …» öffnet den Dialog | `17c-bereich-formatvorlagen.js:173,103,195-209` |
| 7 | Rechts, Reiter «Eigenschaften» (gemessen: Auswahlfeld, 8 Einträge) | «Formatvorlage» | weist zu: `vorlage.setzen` | `17-panel.js:64-66` |
| 8 | Rechtsklick | «Formatvorlage: …» (erste 7) | weist zu | `17-panel.js:575` |
| 9 | Band Start | Schriftart, Schriftgrösse, Schriftfarbe, Zeilenabstand | **mit** Markierung: direkt am Text (`text.*`); **ohne** Markierung: ändert die Formatvorlage (`vorlage.schrift/groesse/farbe/zeilenhoehe`), Menü sagt «Ändert alle Absätze mit der Formatvorlage «…»» | `14-band.js:132-146`; `47-direktformat.js:1-10` |
| 10 | Band Layout | Einzug «Links/Rechts (cm)», Abstand «Davor/Danach (Pt.)» | schreiben in die Formatvorlage (`leseVorlageFeld`/`schreibeEinzug`) | `14c-band-daten.js:452-480` |

- **Gleiches Tun:** 1, 2, 6, 7, 8 weisen alle `vorlage.setzen` zu. 3, 4, 5a öffnen denselben Dialog. 5b und 6 sind derselbe Reiter.
- **Zuweisen an 5 Stellen:** **sinnvolle Abkürzung**.
- **Name «Formatvorlagen» für drei Dinge** (Band-Knopf = Dialog zum Verwalten, Reiter = Liste zum Zuweisen, Galerie = Zuweisen): **verwirrend**. In der Präsentation heisst derselbe Dialog im Band «Schriftarten»: **verwirrend**.
- **Reiter «Formatvorlagen» im Dokument:** Ein Band-Knopf dafür existiert nur in der Präsentation (grep: `formatvorlagen.bereich` nur `14f-band-praesentation.js:545`). Im Dokument führt nur der Reiter selbst hin.
- **Punkt 9 und 10:** Band-Knöpfe, die wie Direktformat aussehen, ändern ohne Markierung den Stil für alle Absätze. Einordnung: **verwirrend**.
- **Gleicher Titel, anderer Gegenstand:** «Abweichungen löschen» gibt es als `vorlage.abweichungen-loeschen` (Absatz) und `objektformat.abweichungenLoeschen` (Objekt) (`aehnliche-titel.tsv`, Ähnlichkeit 1.0; gelesen `12-text.js:246`, `13i-objektformate.js:170`). Ausserdem «Zeilenabstand der Formatvorlage» zweimal (`vorlage.zeilenhoehe`, versteckter Alias `text.zeilenabstand-vorlage`, `47-direktformat.js:164`; gleiche Wirkung, Alias nicht sichtbar).

## A5. Ausrichtung und Liste

| Funktion | Band Start | Rechts, Reiter «Eigenschaften» | Befehl |
|---|---|---|---|
| Ausrichtung Text | Linksbündig, Zentriert, Rechtsbündig, **Blocksatz** (4) | Links, Mitte, Rechts (3) | `text.aus-links/-mitte/-rechts/-block` (`14c-band-daten.js:331-334`; `17-panel.js:81-88`) |
| Liste | Aufzählung, Nummerierung (+ Optionen), Listen, Einzug ± | Keine, Punkte, Nummern (3) | `liste.punkt`, `liste.nummer` (`14c:321-322`; `17-panel.js:70-79`) |

- **Gleiche Befehle** (gelesen, `befehl` in `elemente.json` für das Band identisch). Das Panel zeigt es nur, wenn ein Absatz gewählt ist (`17-panel.js:63`). Unterschiede: Panel ohne Blocksatz, ohne Listenformate («Listen», «Nummerierung (Optionen)»), Beschriftung «Nummern» statt «Nummerierung». Einordnung: **sinnvolle Abkürzung** (mit Lücken).
- **Das Wort «Ausrichtung/Ausrichten»** hat drei Bedeutungen: Text (Band Start, Panel), Seite hoch/quer (Band Layout «Ausrichtung», `seite.quer`, `14c:442`), Objekte (Band Layout «Ausrichten» P8 → `ausrichten.zeigen`; Befehle `ausrichten.links` = «Links ausrichten», `ausrichten.mitte` = «Waagrecht mittig ausrichten»). Zusätzlich «Zentriert» (Text) gegen «Waagrecht mittig» (Objekt). Einordnung: **verwirrend**.
- **«Links» / «Rechts»** (gemessen) sind Namen für: Hyperlinks (Band Einfügen «Links»), Textausrichtung (Panel «Links»/«Rechts»), Absatzeinzug (Band Layout «Links (cm)»), Seitenrand («Links (mm)» im Panel). Einordnung: **verwirrend**.
- **Objektbefehle doppelt in Layout und im Kontextreiter «Objekt»:** gemeinsame Befehle laut Quelltext: `ausrichten.drehen90`, `objekt.gruppieren`, `objekt.gruppe-aufheben`, `objekt.vorn`, `objekt.hinten`, dazu `ausrichten.zeigen` (P8) (`14e-band-kontext.js:77-166` gegen `14c-band-daten.js:436-520`). Im Layout-Reiter (gemessen 38 Elemente) sind 17 objektbezogen (Ganz nach vorn/hinten, Ausrichten, Gruppieren, Aufheben, Drehen, Verankern, Objektformat, Tabellenformat, Zellenformat mit je Optionen), 15 Absatz, 3 Textfluss, 3 Seite. Einordnung: **sinnvolle Abkürzung** (gleiche Befehle), aber Layout trägt damit 45 % Objektsachen: siehe Teil B.
- **«Ebene nach vorn/hinten» zweimal mit anderer Bedeutung:** `objekt.vor`/`objekt.zurueck` «Eine Ebene nach vorn/hinten» setzt das Objekt in der Stapelfolge der Seite um einen Platz (`13-objekte.js:519-533,1229`); `ebene.hoch`/`ebene.runter` «Ebene nach vorn/hinten» verschiebt eine ganze Ebene über alle Seiten (`13f-ebenen.js:116-122,236-237`). Ähnlichkeit 1.0 (`aehnliche-titel.tsv`). Einordnung: **verwirrend**.

## A6. Zoom und Ansicht

**Zoom** (gemessen: Statusleiste 6 Zoom-Elemente + Stimmung, Band Ansicht 2, Werkzeugleiste 1):

| Funktion | Statusleiste | Band Ansicht | Werkzeugleiste | Datei:Zeile |
|---|---|---|---|---|
| Verkleinern/Vergrössern | Knöpfe, Regler, Zahlenfeld (beide aria «Zoom in Prozent») | | Lupe (Z): Klick vergrössert, Alt-Klick verkleinert | `19b-statusleiste.js:100-150`; `58-werkzeugleiste.js:377-379` |
| 100 % | Knopf «%» (aria «Zoom auf 100 % setzen») | «Zoom 100 %» | | `19b:151-155`; `14c:667`; `14i-band-befehle.js:194` |
| Einpassen | «Seite einpassen» | Dokument: «Einpassen», Präsentation: «An Fenster anpassen» | | `19b:157-160`; `14c:668`; `14f-band-praesentation.js:679`; Befehl «Seite einpassen» `14i:199` |

- Alle rufen `E.zoomGleiten` bzw. `E.zoomEinpassen` (gelesen). Gleiche Wirkung. Einordnung: **sinnvolle Abkürzung**. Namen: «Einpassen» / «An Fenster anpassen» / «Seite einpassen» für eine Funktion: **verwirrend** (leicht). Das «%»-Zeichen neben dem Zahlenfeld ist ein Knopf, kein Einheitenzeichen (gemessen als `button`, `z-dokument-start.png`: «112 [ ] % ⛶ ◐»): **unklar**.
- Die frühere schwebende Zoom-Pille `19-zoomleiste.js` läuft weiter, ist aber per CSS ausgeblendet (`11c-statusleiste.css:5`). Kein sichtbares Duplikat (gelesen).

**Ansichten** (gemessen: Statusleiste 3 Knöpfe, Dokument und Präsentation verschieden):

| Wirkung | Stellen | Datei:Zeile |
|---|---|---|
| Zurück in den Bearbeiten-Modus | Kopf «Bearbeiten» · Statusleiste «Seitenansicht (Bearbeiten)» (Präsentation «Normalansicht») | `20-geruest.html:67`, `16-rahmen.js:680`; `19b:41`. Beide `LW.setzeModus('bearbeiten')` |
| Seiten/Folien sortieren (`seiten.sortieren`) | Seitenleiste «Sortieren» · Statusleiste «Seiten sortieren» / «Foliensortierung» · Band Ansicht «Seiten sortieren» / «Foliensortierung» · Befehlsfeld | `11-seiten.js:644`; `19b:42`; `14c:634` (P6, `11-seiten.js:479`) |
| Gliederung links ein/aus (`navigation.zeigen`, schaltet den Reiter «Gliederung» ↔ «Seiten») | Seitenleisten-Reiter «Gliederung» · Statusleiste «Navigationsbereich» · Band Ansicht Dokument «Navigationsbereich» / Präsentation «Gliederung» · Befehlstitel «Navigation» · aria des Bereichs «Gliederung des Dokuments» | `54-navigation.js:64-87`; `19b:43`; `14c-band-daten.js` (W24) |
| Vorführen starten (`schau.start`) | Statusleiste «Bildschirmpräsentation starten» · Band Bildschirmpräsentation «Vom Anfang» (F5) | `19b:42-43`; Messung `praesentation:schau` |

- Alle gleiche Wirkung. Einordnung Bearbeiten/Sortieren/Vorführen: **sinnvolle Abkürzung**. Die Statusleisten-Knopfreihe hat zwei Bedeutungen gemischt (ein Modus-Knopf «Seitenansicht (Bearbeiten)» neben zwei Befehls-Knöpfen): **unklar**; für «Vorschau Lernende» gibt es dort keinen Gegenpart (gelesen: nur Kopf). Navigation: drei Namen (Gliederung, Navigationsbereich, Navigation) für ein Ding: **verwirrend**.
- **Symbole:** Statusleiste «Navigationsbereich» trägt das Symbol «gliederung», wie auch Band «Stichworte» und Lernpfad «Teile und Zonen» (`14c:551`, `14e-band-kontext.js:312`); «master» trägt sowohl «Musteransicht» als auch «Auswahlbereich» (`14c:635`, `14f-band-praesentation.js:475`). Einordnung: **verwirrend** (gleiches Bild, anderes Ding).
- **Band Ansicht (Dokument, 19 Elemente gemessen):** Davon sind 14 Anzeige-/Ansichtsschalter (Sortieren, Musteransicht, Doppelseiten, Lineal, Navigationsbereich, Führungslinien, Hilfslinien, Hilfslinien sperren, Raster, Am Raster ausrichten, Grundlinienraster, Zoom 100 %, Einpassen, Notizen?) und 5 keine Ansicht: «Doppelseiten-PDF» (Export), «PDF-Werkstatt» (Werkzeug), «Verlauf» (öffnet Reiter), «Zeichnen» und «Aufzeichnen» (reine Symbole ohne Beschriftung, `z-dokument-ansicht.png`). Zuordnung zu «Ansicht» vermutet.

## A7. Export, Drucken, Speichern

- **Speichern:** Kopf «Speichern» (`dokument.speichern` → `LW.jetztSpeichern(true)`, `16b-schnellzugriff.js:36-47`), `⌘S`, Selbstspeichern 1,5 s nach der letzten Änderung (`16-rahmen.js:631`), Statuszeile «Gespeichert 00:03» (gemessen). In `befehle.json` haben **12 Befehle «speichern» im Titel**: nur `dokument.speichern` sichert im Browser-/Konto-Speicher, die übrigen schreiben Dateien (PDF, Broschüre, Doppelseiten, ausfüllbares PDF, PowerPoint, Word, Projektdatei, Projektdatei Modell 2, Projektdatei verschlüsselt, Sicherung vor Umstellung). Einordnung: **verwirrend** (ein Wort, zwei Dinge; ein Knopf neben Autospeichern).
- **Export:** Kopf «Exportieren» (Hauptknopf, `16-rahmen.js:214`) öffnet die Ansicht «Export» (Karten: PDF, Broschüre, Doppelseiten, Ausfüllbares PDF, Handzettel, Word, PowerPoint, Projektdatei, Drucken; `17-panel.js:508-516`). Dieselben Befehle erreicht man zusätzlich über: Band Ansicht «Doppelseiten-PDF» (`export.pdf-doppelseiten`, `14c:637`), Band Schau/Ansicht (Präsentation) «Handzettel als PDF speichern» (P24), Kopf «Drucken» (Standard-Schnellzugriff `16b:12`), Schnellzugriff-Wahl «Als PDF speichern», «Projektdatei speichern», «Sichern und Fassungen» (`16b:18-20`), Befehlsfeld, in der Mac-App das Datei-Menü (`20-app.js:411-413`). Gleiche Befehle, **sinnvolle Abkürzung**. Ein versteckter Band-Reiter «Export» (`verborgen: true`, `14-band.js:236-251`) ist im Band nicht sichtbar (gemessen: 7 Reiter). Der Quelltext kommentiert `17-panel.js:507` weiter «wie die Knöpfe im Band-Reiter «Export»».
- **Drucken:** Kopf-Knopf «Drucken» steht in der Voreinstellung (gemessen im Kopf). `app.drucken` ist nur in der installierten App aktiv (`20-app.js:283-289`); im Browser meldet der Knopf einen Sperrgrund («Direktes Drucken geht im Browser nicht», `16b:63-66`), die Export-Karte «Drucken» wird durch einen Satz ersetzt (`17-panel.js:516-518`), der Dialog `export.pdf-dialog` zeigt ebenfalls nur einen Hinweis (`40-export-pdf.js:2056-2072`). Statusleiste zeigt «Nur Browser» (gemessen). Einordnung: **verwirrend** (ein Standardknopf, der im Browser nichts druckt; im Browser nicht ausprobiert).
- **«Doppelseiten» in drei Rollen:** Schalter+Dialog «Doppelseiten» (`seite.doppelseiten`) steht in Band Layout **und** Band Ansicht (gemessen beide Reiter; `14c:444,636`); «Doppelseiten-PDF» (Export, Band Ansicht) und Export-Karte «Doppelseiten» (PDF-Ausgabe). Einordnung: Layout/Ansicht **sinnvolle Abkürzung**; Name Schalter und Export **verwirrend**.
- **PDF-Werkstatt:** Kopf (nur in der Bibliothek, gemessen) und Band Ansicht (Dokument, Präsentation, Lernpfad, gemessen) rufen `pdfwerkstatt.zeigen` (`16-rahmen.js:209`; `14c:638`). Gleiche Wirkung, **sinnvolle Abkürzung**. Die PDF-Werkstatt bearbeitet fremde PDFs (`43-pdfwerkstatt.js:1-5`), nicht das offene Dokument; der Name steht neben «Als PDF speichern». Einordnung: **unklar**. Im Editor-Kopf fehlt der Knopf (gemessen), im Band steht er unter «Ansicht».
- **Fassungen/Sicherung:** siehe A8.

## A8. Rückgängig, Verlauf, Fassungen

| Stelle | Name (gemessen) | Wirkung (gelesen) | Datei:Zeile |
|---|---|---|---|
| Kopf | «Rückgängig», «Wiederholen» (kein Gegenstück im Band, gemessen) | `bearbeiten.rueckgaengig/-wiederholen` (⌘Z, ⇧⌘Z) | `16b-schnellzugriff.js:11-24` |
| Kopf | «Rückgängig-Verlauf öffnen» ▾ (aria; Tooltip «Letzte Aktion anzeigen») | kleines Menü: «Rückgängig: …», «N Schritte verfügbar» (grau, nicht klickbar), «Sichern und Fassungen …» | `16b:80-98,163-168` |
| Rechts, Reiter «Verlauf» | «Verlauf» | Liste aller Schritte, Klick springt | `17e-bereich-verlauf.js:1-30` |
| Band Ansicht | «Verlauf» | `verlauf.zeigen` → öffnet den Reiter «Verlauf» | `14c:663`; `17e:88-101` |

- Reiter und Band-Knopf: gleiche Wirkung, **sinnvolle Abkürzung**.
- Kopf-Menü «Rückgängig-Verlauf öffnen» zeigt keinen Verlauf; es wiederholt den Rückgängig-Knopf und verweist auf «Sichern und Fassungen». Einordnung: **verwirrend** (Name verspricht den Reiter «Verlauf»).
- **«Fassung» in drei Bedeutungen** (gelesen): (a) «Sichern und Fassungen» = frühere Stände, etwa alle 10 Minuten (`16-rahmen.js:141,631`; Rückgängig-Menü; Schnellzugriff-Wahl); (b) Band Überprüfen **«Fassungen»** = Lehr- und Lernendenfassung (W28, Tooltip «Lehr- und Lernendenfassung», `14c:626`; Befehle `fassung.*`); (c) «Projektdatei für ältere Fassung» (Dateiformat, `projekt.speichern-v2`). Symbol «verlauf» trägt sowohl Band «Verlauf» als auch Schnellzugriff «Sichern und Fassungen» (`16b:19`). Einordnung: **verwirrend**.

## A9. Material-Knöpfe der Werkzeugleiste und Band Einfügen

- **Gemessen:** Werkzeugleiste links hat in allen drei Dokumentarten 19 Knöpfe: 11 Material (Fotos, Illustrationen, Icons, Piktogramme, Emojis, Figuren, Formen, Schaubilder, Diagramme, Muster, Farben), 4 Modi (Auswahl, Text, Form, Lupe) und 4 Aktionen (Stift, Bild einfügen, Leere Seite, Format übertragen). Band Einfügen (Dokument, 22 Elemente) enthält **keinen** davon: kein Bild, keine Form, kein Symbol, kein Schaubild, kein Diagramm.
- **Gelesen:** Das ist beabsichtigt (`14c-band-daten.js:770-780`: «Material und Einfüge-Grafiken bleiben in der Werkzeugleiste links»; ausgenommen sind `material.zeigen`, P12 Bild, P7 Form, W32 Schaubild, W33 Diagramm, P13 Symbole). Es gibt also keinen Knopf-gegen-Knopf-Doppelweg, sondern eine **Lücke**: Wer im Reiter «Einfügen» ein Bild sucht, findet es dort nicht (Band-Reiter «Bild» erscheint nur als Kontextreiter bei gewähltem Bild, `14e-band-kontext.js:168,219`). Einordnung: **unklar** (Zuständigkeit, siehe Teil B).
- **Doppelt sind die Fenster dahinter** (gelesen): Reiter Fotos/Illustrationen/Figuren → «Eigene Datei oder Bild bearbeiten …» (`bild.werkzeug`); Icons/Piktogramme/Emojis → «Symbole und Bausteine …» (`symbole.zeigen`, selbst ein Menü mit «Symbol einfügen …», «Baustein einfügen …», «Auswahl als Baustein speichern …», `64-symbole.js:340-348`); Formen → Dialog «Form einfügen»; Schaubilder und Diagramme → `schaubild.einfuegen`, `diagramm.einfuegen` (`98b-material.js:30-44`). Einordnung: **verwirrend**.
- **Bild einfügen, vier Wege** (gelesen): Werkzeugleiste «Bild einfügen» = `bild.frei` (frei auf der Seite, `58:130`, `60-bilder.js:637`); Material «Fotos»; Kontextreiter «Bildwerkzeuge» (`bild.werkzeug`, Dialog mit «Im Text» (`bild.einfuegen`) und «Frei» (`bild.frei`), `60-bilder.js:621-622`); Ziehen/Einfügen aus der Zwischenablage (nicht geprüft). Der Knopf heisst «Bild einfügen», fügt aber nur frei ein. Einordnung: **unklar**.
- **Weitere Doppelungen Werkzeugleiste/Band** (gelesen):
  - «Format übertragen» (Band Start und Werkzeugleiste): beide `format.uebertragen` (`58:132`). **Sinnvolle Abkürzung**.
  - «Stift: Vorführung mit Stift starten» (Werkzeugleiste, `zeichnen.zeigen`, `58:129`) = Band Ansicht «Zeichnen» (P22) = Band Bildschirmpräsentation «Mit Stift vorführen». Das Stift-Symbol in einem Dokument, das nicht vorgeführt wird, startet eine Vorführung. **Verwirrend**.
  - «Textfeld» (Band Einfügen/Start Präsentation, `textrahmen.neu` «Textrahmen einfügen», legt einen Rahmen ohne Position an, `13-objekte.js:1273-1277`) gegen «Textrahmen zeichnen» (Werkzeugleiste, Modus `textrahmen`, aufziehen, `58-werkzeugleiste.js:120`). Ob das gleiche Ergebnis entsteht: nicht geprüft, **unklar**.
  - «Textfeld» zweimal: Band Einfügen «Textfeld» (Textrahmen) und im Menü «Ausfüllfelder» «Textfeld (mehrzeilig)» (Ausfüllfeld für Lernende, `14c:145-153`); `befehle.json` führt dazu «Textfeld einfügen» (`felder.einfuegen.text`). **Verwirrend**.

## A10. Prüfen (Barrierefreiheit, Hinweise, Prüfregeln, Zählen, Sprache)

| Funktion | Stellen | Gleich? | Datei:Zeile |
|---|---|---|---|
| Barrierefreiheit prüfen | Statusleiste «Barrierefreiheit» (aria «Barrierefreiheit prüfen»), Band Überprüfen «Barrierefreiheit» (W35, im Bild abgeschnitten «Barrierefrei…»), Befehlsfeld | ja: `barrierefrei.pruefen` → Dialog | `19b:96-98`; `38-barrierefrei.js:404,414` |
| Befunde als Liste | Reiter rechts «Hinweise» (Zählmarke, gemessen «1» in `z-praesentation-start.png`) | gleiche Quellen, andere Darstellung: `LW.hinweise` mit Quellen u. a. `barrierefrei`, `pruefregeln`, `ueberlauf`, `felder`, `fussnoten`, `verzeichnis`, `verweise`, `kopffuss`, `serie` | `17-panel.js:259-263`; `38:289`; `80-pruefregeln.js:579` |
| Befunde vor dem Export | Ansicht «Export»: Titel «Vor dem Export prüfen», Gruppen «Prüfregeln», «Barrierefreiheit», «Geht verloren», «Weitere Hinweise» | dritte Liste derselben Quellen | `17-panel.js:448-500` |
| Prüfregeln | Band Überprüfen Gruppe «Prüfregeln» (Prüfregeln, Zeitbilanz, Lernziele) und Knopf «Prüfregeln anzeigen» im Export | gleicher Befehl `pruefregeln.zeigen` | `14c:608-613`; `17-panel.js:494` |
| Wörter zählen | Statusleiste «Wörter und Zeichen genauer anzeigen» (gemessen), Band Überprüfen «Wörter zählen» (W7) | ja: `zaehlen.zeigen` | `33-zaehlen.js:108,156` |
| Prüfsprache | Statusleiste «Deutsch (CH)» (aria «Prüfsprache einstellen»), Band Überprüfen «Sprache» (W2) | ja: `sprache.pruefsprache` | `19b:92`; `89-sprache-rechtschreibung.js:463` |

- Statusleiste und Band: **sinnvolle Abkürzung**.
- Hinweise-Reiter, Barrierefreiheits-Dialog und Export-Liste: dieselben Befunde in drei Darstellungen mit drei Namen («Hinweise», «Barrierefreiheit prüfen», «Vor dem Export prüfen»). Einordnung: **verwirrend** (welche Liste ist die gültige? gelesen: alle bedienen sich bei `LW.hinweise.alle()` bzw. den Prüfquellen, `17-panel.js:451-453`).
- Sichtbarer Statusleistentext «Barrierefreiheit» gegen aria «Barrierefreiheit prüfen» (gemessen): kleiner Namensunterschied, **sinnvoll**.
- «Rechtschreibung», «Grammatik», «Thesaurus», «Lesbarkeit», «Stilsuche», «Barrierefreiheit», «Prüfregeln», «Zeitbilanz», «Lernziele», «Vergleichen» stehen alle im selben Reiter «Überprüfen» (gemessen 23 Elemente) und sind drei verschiedene Arten: Textprüfung (lokal), Claude-Hilfe (A2), Lerninhalts-Prüfung (Prüfregeln). Einordnung: **unklar**.

## A11. Stimmung

- Eine Stelle: Statusleiste, Knopf mit aria «Hintergrundstimmung wechseln, jetzt …», Tooltip «Stimmung: …» (`19b-statusleiste.js:162-166,205-210`; gemessen in Dokument, Präsentation, Lernpfad, in der Bibliothek nicht vorhanden). Kein Befehl (`befehle.json`: 0 Treffer für «stimm»), also nicht über das Kopf-Suchfeld auffindbar. Die zugehörigen Anzeige-Einstellungen «Ruhiger Modus» und «Deckende Flächen» liegen im «?»-Menü oben rechts (`16-rahmen.js:622-626`). Der Knopf sitzt in der Zoom-Gruppe (gemessen: `lw-status-zoom`).
- Symbol «stimmung» steht auch bei «Schwarzblende» (Übergänge, `14f-band-praesentation.js:573`).
- Einordnung: kein Duplikat. Anzeige-Einstellungen an zwei Orten (unten rechts, oben rechts), Knopf in der Zoom-Gruppe: **unklar**.

## A12. Tastenkürzel (⌘C, ⌘X, ⌘V, Esc)

- **Gemessen** (`befehle.json`): 36 Befehle haben ein Kürzel; **vier Kürzel doppelt**: ⌘C (`bearbeiten.kopieren`, `objekt.kopieren`), ⌘X (`bearbeiten.ausschneiden`, `objekt.ausschneiden`), ⌘V (`bearbeiten.einfuegen`, `objekt.einfuegen`), Esc (`objekt.waehlen`, `vorlesen.stopp`).
- **Gelesen, nicht in `befehle.json`:** ein dritter Satz ⌘C/⌘X/⌘V für **Bausteine** (`kasten.kopieren/ausschneiden/einfuegen-kopie`, Kürzel nur im Rechtsklick-Menü angezeigt `59-kasten.js:426-428`; Tastenabfang `59-kasten.js:370-379`). Das Menü «Tastenkürzel» listet jeden Befehl mit Kürzel ohne Filter auf `versteckt` (`16-rahmen.js:649-651`), also erscheint ⌘C mehrfach.
- **Drei Zwischenablagen** (gelesen): Text über den Browser (`bearbeiten.*`, `12-text.js:374-390`; Band-Knöpfe Ausschneiden/Kopieren/Einfügen rufen genau diese: «Markiere zuerst Text», Knopf-Einfügen gibt im Browser einen Hinweis «Drück ⌘V»), Objekte in einer internen Objekt-Ablage (`13-objekte.js:1260-1266`; im Band nur im Menü «Einfügen ▾ → Objekt einfügen», `14c:124-131`), Bausteine in einer internen Baustein-Ablage. Welche gilt, entscheidet die aktuelle Auswahl (`59-kasten.js:370-379`, `13-objekte.js:1204`). Einordnung: **verwirrend** (gleiches Kürzel, drei Ablagen; Band deckt nur die Text-Ablage ab).
- **Esc:** In `src/js` kommt `Escape` in 28 Dateien vor (`grep -c`). Befehle mit Kürzel «Esc»: «Rahmen wählen» (aus dem Text, `13-objekte.js:1211`), «Vorlesen beenden» (`95-vorlesen.js:530`), «Vorführung beenden» (Menü, `15-schau.js:303`). Esc schliesst ausserdem Dialoge, Menüs, die Suchleiste, leert den Gliederungs-Filter (`54-navigation.js:34`). Einordnung: **unklar** (je nach Zustand verschiedene Wirkung; was bei Mehrfachlage zuerst greift, nicht geprüft).

## A13. «Baustein» (vier Bedeutungen)

`befehle.json`: 13 Befehle mit «Baustein» im Titel (gelesen die Einordnung):

1. **«Bausteine»** (W30, `bausteine.zeigen`, Band Einfügen): Sammlung eigener, wiederverwendbarer Auswahlen (`57-bausteine.js:1-5`), Befehl «Auswahl als Baustein sichern» (`baustein.speichern`).
2. **«Baustein einfügen»** (`kasten.einfuegen`; Band Einfügen heisst er **«Kasten»**, im Katalog «Baustein (Kasten)», `14-band.js:208`): fester Block «Kasten» (Merken, Schritte, Kacheln …, `59-kasten.js:1-4`). Kopieren/Ausschneiden/Einfügen als «Baustein».
3. **«Baustein» im Lernpfad** (`lp.baustein.*`, «Baustein einfügen (Lernpfad)»): Inhaltselemente des Lernpfad-Dossiers. Im Lernpfad-Dokument wird `kasten.einfuegen` auf dieses Fenster umgeleitet (`59-lp-einfuegen.js:680`).
4. **«Textbaustein»** (`autotext.*`): Kürzel + Tab (`82-autotext.js:1-12`), im Band «Textbaustein» und «Verwalten».
5. Dazu «Symbole und Bausteine» (`symbole.zeigen`), ein Menü, das Symbole und Bausteine (1) bündelt.

Einordnung: **verwirrend** (ein Wort, fünf Orte; das Band-Label «Kasten» und der Befehlstitel «Baustein einfügen» für dasselbe).

## A14. Ziele (zwei Bedeutungen)

- Seitenleisten-Reiter «Ziele» (Symbol Zielscheibe, gemessen): Liste der **Lernziele** des Dokuments, `doc.lernziele`, gepflegt über den Dialog von Band Überprüfen «Lernziele» (`11-seiten.js:560-584`; Knopf «Lernziele festlegen» ruft `pruefregeln.lernziele`).
- «Ziele» im Querverweis-Dialog: **Überschriften und beschriftete Bilder** (`55-verweise.js:60-97`).
- Der Reiter «Gliederung» zeigt ebenfalls Überschriften (`54-navigation.js:112-135`).
- Einordnung: **verwirrend** (gleiches Wort «Ziel» für Lernziel und Verweisziel; «Ziele» neben «Gliederung» sieht aus wie Verweisziele).

## A15. «Eigenschaften», «Auswahl», «Layout», «Start»: gleicher Name, anderes Ding

Aus `elemente.json`: 19 Namen kommen in mehr als einem Bereich vor (gemessen). Für ein paar davon die Wirkung (gelesen):

| Name | Stelle 1 | Stelle 2 |
|---|---|---|
| «Eigenschaften» | Reiter rechts (Auswahl-Eigenschaften, Symbol «regler») | Band Lernpfad «Eigenschaften» (`lp.seite.eigenschaften`, Zone und Beschriftung der Seite, gleiches Symbol «regler», `14e-band-kontext.js:311`) |
| «Auswahl» | Werkzeugleiste «Auswahl (V)» (Modus) | Reiter rechts «Auswahl» (Auswahlbereich, Ebenen/Objektliste, `17d`); Band Präsentation «Auswahlbereich» (zweimal) |
| «Layout» | Band-Reiter «Layout» (Dokument) | Band Präsentation Start «Layout» (Folienlayout-Menü), Band Entwurf «Layout», Panel «Layout»-Feld |
| «Start» | Band-Reiter «Start» | Band Animationen «Start» (Auslöser) |
| «Vergrössern» | Statusleiste (Zoom) | Band Animationen (Effekt) |
| «Format übertragen» | Band Start | Werkzeugleiste (gleicher Befehl) |
| «Gliederung», «Suchen», «Neue Seite», «Aus Vorlage», «Formatvorlagen», «Verlauf», «Claude-Hilfen», «PDF-Werkstatt», «Seiten sortieren», «Navigationsbereich», «Foliensortierung» | siehe A1 bis A8 | |

## A16. Kopf, Dokumentmenü und Bibliothek: gleiche Dokumentbefehle an zwei Orten

- Kopf-Menü «Probe Dok ▾» (nur Dokument, gemessen): Umbenennen, Kopie für neue Klasse, Lernsituation setzen, Sichern und Fassungen, In den Papierkorb (`16-rahmen.js:127-144`).
- Bibliothek, Menü «Mehr zu «…»» (`⋯`): Öffnen, Kopie anlegen, Kopie für neue Klasse, Lernsituation setzen, Klasse setzen, Umbenennen, In den Papierkorb (`41-bibliothek-plus.js:174-185`).
- Vier gleiche Einträge (`dokument.klassenkopie`, `dokument.lernsituation`, `dokument.papierkorb`, Umbenennen); nur im Kopf: «Sichern und Fassungen»; nur in der Bibliothek: «Kopie anlegen», «Klasse setzen». Einordnung: **sinnvolle Abkürzung** (jeweils am Dokument im Kontext), mit unterschiedlichem Umfang: **unklar**.
- Neben «Neues Dokument» steht in der Bibliothek «Datei übernehmen» mit Untermenü (`16-rahmen.js:196-206`).

## A17. Kommentar

Band Einfügen «Kommentar» und Band Überprüfen «Neuer Kommentar» rufen beide `kommentar.neu` (gemessen im Feld `befehl`). Überprüfen hat zusätzlich «Kommentare» (W12, Menü), «Zurück», «Weiter», «Anzeigen» (`kommentar.zeigen`). Einordnung: **sinnvolle Abkürzung**.

---

# B. Ordnung: Wer ist wofür zuständig?

**Messgrundlage (gemessen, `elemente.json`, 1440×900):** 2387 Messzeilen über 24 Zustände, 305 verschiedene Elementnamen (ohne Normalisierung), 288 nach Normalisierung von Klammerzusätzen; 19 Namen kommen in mindestens zwei Bereichen vor. Sichtbar beim Start eines Dokuments: Dokument 125, Präsentation 126, Lernpfad 121 Elemente.

| Bereich | Dokument/Start | Verschiedene Namen (alle Zustände) | Was er enthält (gelesen/gemessen) |
|---|---|---|---|
| Kopf | 14 | 19 | Datei (Speichern, Drucken), Bearbeiten (Rückgängig, Wiederholen), Ort (Bibliothek › Dokument › Seite), Modus (Bearbeiten, Vorschau Lernende), Export, Suche, Claude, Hilfe: 8 Aufgaben |
| Band | 49 (41 Inhalt, 7 Reiter, 1 Klappe) | 228 | Dokument 166, Präsentation 149, Lernpfad 174 (166 + 8 Kontext) Knöpfe über alle Reiter |
| Seitenleiste | 11 (8 + 3 Fuss) | 16 | 4 Reiter: Seiten, Gliederung (Navigation), Suchen, Ziele (Lernziele); unten Neue Seite, Aus Vorlage, Sortieren |
| Werkzeugleiste | 19 | 20 | 4 Modi, 4 Aktionen, 11 Material |
| Rechts | 19 | 22 | 7 Reiter: Eigenschaften, Hinweise, Formatvorlagen, Auswahl, Verlauf, Claude-Hilfen, Vaults |
| Statusleiste | 13 | 15 | Zähler, Prüfsprache, Barrierefreiheit, 3 Ansichten, 6 Zoom, Stimmung |

**Befunde:**

1. **Band: ein Band für alle Arten (gemessen).** Das Lernpfad-Band zeigt in allen 7 Reitern die gleichen 166 Elemente wie das Dokument-Band (Namensvergleich pro Reiter: 0 Abweichungen), dazu den Kontextreiter «Lernpfad» (8). Nur 3 Befehle tragen als Sperrgrund «Im Lernpfad-Dossier bleiben die Seiten fest» (`befehle.json`). Wie viele der übrigen Knöpfe im Lernpfad etwas tun, ist **nicht geprüft** (ungeprüft im Browser).
2. **Band: Zugang je nach Dokumentart anders (gemessen).** «Neue Folie» steht in der Präsentation im Start-Reiter, «Neue Seite» im Dokument im Reiter «Einfügen» (`dokument:start` hat keine). «Formatvorlagen» (Knopf) steht im Dokument-Start, in der Präsentation im Reiter «Entwurf» (dort unter «Schriftarten»). «Auswahlbereich» steht nur in der Präsentation im Band, der Reiter rechts «Auswahl» aber in allen drei Arten (gemessen).
3. **Band «Layout»: 17 von 38 Elementen (45 %) betreffen Objekte** (Ganz nach vorn/hinten, Ausrichten, Gruppieren, Drehen, Verankern, Objekt-, Tabellen-, Zellenformat); weitere 15 Absatz, 3 Textfluss, 3 Seite. Der Kontextreiter «Objekt» führt sechs derselben Befehle (A5). Seitenränder und Papierformat stehen **nicht** im Band (gemessen: kein «Rand/Ränder» in `band.tsv`), sondern im Reiter rechts «Eigenschaften» (Felder «Oben (mm)» usw., gemessen). Band «Layout» enthält dafür Absatzeinzug und Absatzabstand, die in die Formatvorlage schreiben (A4).
4. **Band «Ansicht»: 5 von 19 sind keine Ansicht** (A6): Doppelseiten-PDF, PDF-Werkstatt, Verlauf, Zeichnen, Aufzeichnen (vermutet in der Zuordnung).
5. **Band «Einfügen» ohne die häufigsten Einfüge-Sachen (gemessen):** keine Bilder, Formen, Symbole, Schaubilder, Diagramme; die stehen als 11 Material-Knöpfe in der Werkzeugleiste (A9). Gleichzeitig steht «Seriendruck», «Kopf- und Fusszeile», «Formel», «Vault» im selben Reiter. 
6. **Werkzeugleiste links: 11 von 19 Knöpfen (58 %) sind Material**, vier sind Modi (Auswahl, Text, Form, Lupe), vier sind Aktionen mit unterschiedlichem Charakter («Stift» startet eine Vorführung, «Leere Seite» legt Seiten an, «Format übertragen» gehört zur Textformatierung, «Bild einfügen» fügt frei ein). Sie vereint damit Werkzeuge (Modus), Befehle und eine Inhaltsbibliothek. Gelesen: Sie ist per Entscheid der Ort für «Material und Einfüge-Grafiken» (`14c-band-daten.js:770-780`).
7. **Seitenleiste links: Navigation, Suche und Lernziele in einem Block.** 4 Reiter mit 3 Aufgaben (Dokumentstruktur: Seiten + Gliederung, Volltextsuche, Lernziele). Der Fuss mit «Neue Seite», «Aus Vorlage», «Sortieren» gehört zum Reiter «Seiten», bleibt aber bei den anderen drei Reitern stehen (gelesen, A3). Die gleichen Seiten-Befehle stehen zusätzlich im Band, in der Werkzeugleiste und in der Statusleiste (A3, A6).
8. **Rechts: 7 Reiter mit 7 verschiedenen Aufgaben** (Zustand der Auswahl, Prüfliste, Stilliste, Objektliste, Schrittliste, Assistent, Vault-Suche). Der Reiter «Eigenschaften» (gemessen 19 Elemente) mischt Textformatierung (Formatvorlage, Liste, Ausrichtung) mit Dokumenteigenschaften (Titel, Seitenzahl, Ränder). Das Band hat dieselbe Mischung (Start: Text; Layout: Seite).
9. **Kopf: 8 Aufgaben bei 14 Elementen.** Speichern/Drucken/Rückgängig/Wiederholen (+ Schnellzugriffs-Anpassen), Ort-Pfad mit Dokumentmenü, Moduswechsel, Export, Befehlssuche, Claude, Hilfe. «Rückgängig» und «Wiederholen» fehlen im Band (gemessen), «Verlauf» steht im Band «Ansicht» und im Reiter rechts, der Mini-«Rückgängig-Verlauf» im Kopf (A8).
10. **Statusleiste: 13 Elemente, 5 Aufgaben.** Zähler, Prüfung (Sprache, Barrierefreiheit), Ansichten (Modus, Sortieren, Navigation / Vorführen), Zoom (6), Stimmung. Fast alles dort ist an anderer Stelle nochmals erreichbar (A6, A10): Zoom 100 %, Einpassen, Sortieren, Navigation, Bearbeiten, Barrierefreiheit, Sprache, Wörter zählen.
11. **Zusammenzählung der Mehrfach-Erreichbarkeit** (Gruppen A1 bis A17, Zählung nach Teilgruppen): Funktionen mit **gleicher Wirkung an mindestens 2 Stellen** (sinnvolle Abkürzung): Suchen (⌘F), Befehle suchen, Claude-Reiter, Neue Seite/Folie, Aus Vorlage, Seiten sortieren, Gliederung, Bearbeiten-Modus, Zoom 100 %, Einpassen, Vorführen starten, Formatvorlage zuweisen, Textausrichtung und Liste, Barrierefreiheit, Wörter zählen, Prüfsprache, Verlauf, Vault, PDF-Werkstatt, Format übertragen, Stift/Zeichnen, Layout-/Objekt-Befehle, Kommentar, Dokumentmenü/Bibliothekskarte, Doppelseiten (Layout/Ansicht): **25 Gruppen** (eigene Zählung, an den Rändern vermutet). **Gleicher Name, anderes Ding** (verwirrend): Formatvorlagen (3 Bedeutungen), Fassung (3), Baustein (5 Orte), Ziele (2), Ebene nach vorn (2), Abweichungen löschen (2), Ausrichtung (3), Links (4), Textfeld (2), Speichern (2), Duplizieren/Nach oben/Löschen (Seite oder Baustein), Eigenschaften (2), Auswahl (3), Layout (3): **14 Gruppen**. **Gleiche Sache, verschiedener Name**: Einpassen (3 Namen), Gliederung/Navigation (3), Synonyme/Thesaurus (4), Neue Seite (5 Namen), Schriftarten/Formatvorlagen (Dialog): **5 Gruppen**.
12. **Befehle (gemessen, `befehle.json`):** 375 Befehle; 169 (45 %) im Messzustand gesperrt mit Begründungstext; 36 haben ein Kürzel, 4 Kürzel doppelt (A12).
13. **Verweise im Text auf Orte, die es so nicht gibt oder nur bedingt (gelesen):** Der Reiter «Eigenschaften» sagt: «Die Werkzeuge dazu findest du im Menuband im Reiter «Tabellenlayout» oder mit Rechtsklick» und «… im Reiter «Objekt»» (`17-panel.js:91,98`). Die Reiter «Tabellenlayout» und «Objekt» sind Kontextreiter, die nur bei passender Auswahl erscheinen (`14e-band-kontext.js:77,246`; gemessen: im Grundzustand 7 Reiter). Der Quelltext spricht ausserdem noch von einem «Reiter «Export»» im Band (`17-panel.js:507`), der verborgen ist (A7).

**Offene Punkte (nicht geprüft):** Alle Wirkungen sind gelesen, nicht im Browser ausprobiert. Nicht geklickt: Drucken-Knopf im Browser, Band-Knopf «Einfügen» (Browser verweigert Einfügen über Knopf, gelesen `12-text.js:384-390`), Verhalten der Seitenleisten-Fussknöpfe unter den Reitern «Suchen/Ziele», Textrahmen-Wege (Werkzeug gegen Band), Lernpfad-Band im Betrieb.
