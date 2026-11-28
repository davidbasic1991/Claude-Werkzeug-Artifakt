# K-06c «alles über LW.aendern»: Befund

Stand: nur gelesen, nichts geändert, nichts im Browser getestet. Quelle: `src/js/*.js` (ohne 06d-migrationen, Datenbänke, eingebettete Bibliotheken, Export- und Importmodule, soweit sie nur Kopien bauen).

Kennzeichnung: **gelesen** = im Code gesehen (Zeile genannt), **vermutet** = aus dem Code geschlossen, nicht ausgeführt.

## Vorgehen (gelesen)
1. LW.aendern (00-kern.js:373-447) gelesen: Es nimmt vor `fn` eine JSON-Aufnahme der Seiten, Stories und des Kopfs, ruft `fn(doc)`, nimmt danach wieder auf und legt die Unterschiede als Schritt ab. Nur Änderungen innerhalb von `fn` kommen in den Verlauf.
2. Ein Skript (Scratchpad `scan.py`) hat alle Zeilen mit Zuweisung, `.push/.splice/.sort/delete` gesucht, die NICHT in einer `LW.aendern(...)`-Klammer stehen (6607 Zeilen Rohtreffer). Diese Liste wurde nach Dokument-Merkmalen (`doc`, `seite`, `rahmen`, `bloecke`, `vorlagen`, `stories`, `LW.block()`, `O.finde()` …) gefiltert und jede übrig gebliebene Stelle von Hand gelesen, mit Aufrufkette.
3. Zusätzlich alle `LW.an('doc-geaendert', …)`-Hörer, alle `.setze(` (Textstellen-Setter) und alle `LW.zustand.doc =` durchgesehen.
4. Hilfsfunktionen, die «nur in LW.aendern» laufen sollen (layoutAnwenden, layoutVorlagenNachfuehren, formatSetzen, VP.aufDoc, SV.drehe, SV.baue, D.raeumeFussnoten, D.neueIds, S.verketten, S.entkettenNach, entferne/loesche in 36/53/59, kopieMitNeuenIds, setzeBlockEin, aendereBild, O.aendere, aendereBloecke, lauf in 30-tabellen): alle Aufrufer gelesen, jeder steht in einer LW.aendern-Funktion.

## Ergebnis in Kürze
- **Echte Funde: 1** (30-tabellen.js:380-407, bewusst so gebaut und im Code begründet).
- **Unsichere: 3** (siehe Tabelle 2).
- Alle übrigen Stellen: harmlos (Tabelle 3). Das Projekt ist hier sehr diszipliniert; die meisten Dokumentänderungen laufen schon über LW.aendern, O.aendere oder LW.aendereBloecke.

## Tabelle 1: Echter Fund

| Datei:Zeile | Was wird geändert | Urteil | Vorschlag für den Umbau (eigener kleiner Schritt) |
|---|---|---|---|
| 30-tabellen.js:380-407 (Hörer `LW.an('doc-geaendert')`), ruft `kopfNachfuehren` 361-378 | Nach jeder Dokumentänderung gleicht der Hörer den Kopf von Fortsetzungstabellen (`b.zeilen`, `b.kopfzeilen`, `b.kopfLeer`) dem Original an. Schreibt direkt ins Modell, ohne LW.aendern; meldet danach selbst `doc-geaendert` mit `kopfNachgefuehrt: true`. (gelesen) | **echter Fund**, aber bewusst: Kommentar 351-359 sagt «bewusst OHNE eigenen Rückgängig-Schritt und ausserhalb von LW.aendern». Folge (vermutet): Der nachgeführte Kopf ist nur dann Teil des Rückgängig-Schritts, wenn die Fortsetzungs-Seite zufällig in `opt.seiten` der auslösenden Änderung steht; sonst heilt es sich beim nächsten Hörerlauf (auch bei Rückgängig, weil `verlauf:true` nicht übersprungen wird, 380-383). | Hörer ersetzen durch `LW.aendern('Kopfzeile nachführen', fn, { anhaengen: true, seiten: geaenderteSeiten })`: `anhaengen` macht es zum Teil des letzten Schritts (00-kern.js:431-436), also ein Schritt wie bisher gewollt. Vor dem Aendern erst auf Kopie/Nur-Lesen prüfen, ob etwas zu tun ist (wie `animationen` 73-animationen.js:202-221 es schon macht, Vorlage für das Muster). Sperre `kopfLaeuft` beibehalten. Bei `ev.verlauf` weiterhin nichts anhängen (anhaengen greift dann ohnehin nicht, 00-kern.js:382). |

## Tabelle 2: Unsichere Stellen

| Datei:Zeile | Was wird geändert | Urteil | Vorschlag |
|---|---|---|---|
| 10-editor.js:486-516 zusammen mit 00-kern.js:379 | `E.syncAusDom` leert `schmutzig` (488) BEVOR LW.aendern läuft. Gibt LW.aendern wegen `doc.schutz` (ohne `opt.schutz`) still `false` zurück (`ausSync` unterdrückt den Hinweis), bleibt der getippte Text nur im Bildschirm und fehlt im Modell. (gelesen: beide Zeilen; Folge vermutet) | **unsicher**: Im Modus «Bearbeiten» eines geschützten Dokuments ist Tippen im Text vermutlich ohnehin gesperrt (97-schutz.js), darum wohl nur theoretisch. Nicht ausprobiert. | Im eigenen Schritt prüfen: Rückgabe `ok === false` → `schmutzig` wieder füllen oder `E.zeichne()`, damit der Bildschirm das Modell zeigt. Zuerst im Browser mit geschütztem Dokument nachstellen. |
| 35-htmldossier.js:102-103 | `doc.html = htmlAusRahmen(); doc.geaendert = …` in `D.speichern`. (gelesen) | **unsicher, vermutlich harmlos**: Das ist `offen.doc` des HTML-Dossier-Betrachters (35-htmldossier.js:167), eine eigene Dokumentart im iframe mit Browser-Rückgängig, nicht `LW.zustand.doc`. Ich habe nicht geprüft, ob `offen.doc` je dasselbe Objekt wie `LW.zustand.doc` ist (grep nach `zustand.doc` in 35 ergab nichts). | Nichts umbauen. Nur im Bericht vermerken, dass HTML-Dossiers eine eigene Bearbeitung ohne LW-Verlauf haben (bewusste Ausnahme). |
| 06b-story.js:168 `S.rahmenEntfernt(doc, rahmenId)` | Löst Rahmen aus einer Kette, ändert `doc.stories`. (gelesen) | **unsicher (tot?)**: grep findet keinen Aufrufer ausserhalb der Datei, `O.loeschen` (13-objekte.js:351-356) ruft es nicht auf. Vermutet: Beim Löschen eines verketteten Rahmens bleibt die Story-Verbuchung anders gelöst. Kein LW.aendern-Verstoss, nur eine Lücke, falls es je aufgerufen wird. | Aufrufer klären (gehört eher zu K-01/K-02 als zu K-06c). Falls es genutzt werden soll: nur innerhalb LW.aendern, Kommentar «Nur innerhalb von LW.aendern» ergänzen. |

## Tabelle 3: Geprüft und harmlos (Gruppen, jeweils mit Grund)

| Datei:Zeile | Was | Urteil und Grund |
|---|---|---|
| 10-editor.js:411-469 (`leseRahmen`) | Schreibt Blöcke aus dem Bildschirm ins Modell | harmlos: einziger Aufruf aus `E.syncAusDom` (499), läuft in LW.aendern (492). Beschreibung siehe unten. (gelesen) |
| 06-modell.js:79-131, 143 | `layoutVorlagenNachfuehren`, `layoutAnwenden`, `formatSetzen` | harmlos: Alle Aufrufer in LW.aendern (17-panel.js:122, 66-folien.js:120/152/158/273, 67-master.js:107-123, 68b-vorlagenpakete.js:246/157). (gelesen) |
| 06-modell.js:306-324 | Migration/Normalisierung beim Laden | ausgenommen (Laden). |
| 06-modell.js:227, 240 | `LW.neueSeite`, `LW.neuesDokument` | harmlos: bauen neue Objekte; die Aufrufer fügen sie in LW.aendern ein (10-editor.js:709, 11-seiten.js:286, 30-tabellen.js:331, 53-verzeichnis.js:134, 69-seitenvorlagen.js:60/91). (gelesen) |
| 06b-story.js:78-215 | `verketten`, `entkettenNach`, `aufloesen`, `ersetzeAnteil`, `ansichtAnbringen` | harmlos: Aufrufer 13d-ketten.js:45/53 in LW.aendern; `ersetzeAnteil` läuft über den `bloecke`-Setter nur aus Aufrufern in LW.aendern (30-tabellen.js:232, 36-felder.js:166, 53-verzeichnis.js:125, 59-kasten.js:323, 10-editor.js:469); `S.kopie` und 13d-ketten.js:43 arbeiten auf einer Kopie. (gelesen) |
| 07-dossier.js:233-312 | `neueIds`, `raeumeFussnoten`, `filtere` (Fassung) | harmlos: `neueIds`-Aufrufer 11-seiten.js:279 (in `kopieMitNeuenIds`, Kommentar «nur in LW.aendern», Aufrufer 296), 13-objekte.js:364/758, 57-bausteine.js:240 alle in LW.aendern; `37-serie.js:231/247` auf Kopie; `F.filtere` baut `JSON.parse(JSON.stringify(doc))` (274). (gelesen) |
| 13-objekte.js:146-213 (`L.gruppieren`, `versetze`, `klone` …) | reine Helfer auf Rahmenlisten | harmlos: nur über `O.aendere` (323-332) aufgerufen: 13-objekte.js:408/544/700/723/731/815/816/910, 13c-rahmenstil.js:235/292, 62-formen.js:844, 61-spruenge.js:155, 63-ausrichten.js:58, 74-medien.js:364. (gelesen) |
| 13-objekte.js:340-344 | `O.einfuegen` setzt Vorgaben (`rahmen.x`, `rolle`, `bloecke`) | harmlos: Der Rahmen ist noch nicht im Dokument, wird in 345 in LW.aendern eingefügt. (gelesen) |
| 13-objekte.js:354, 375, 376 | `seite.rahmen = …` | harmlos: in `O.aendere`-Funktionen (351, 372). (gelesen) |
| 13c-rahmenstil.js:98-111, 265-269 | `schreibe(r, w)` | harmlos: Aufrufer 126 und 296 auf Kopie (`kopie(rahmen)`), 235 und 292 in `O.aendere`/LW.aendern. (gelesen) |
| 12-text.js:128-129, 157, 170; 14i-band-befehle.js:47; 47-direktformat.js:136 | Block-Eigenschaften (`liste`, `ausrichtung`, `vorlage`, `zeilenhoehe`) | harmlos: über `aendereBloecke` (12-text.js:109-117), das LW.aendern aufruft. (gelesen) |
| 12-text.js:347, 14c-band-daten.js:219, 17-panel.js:101/110, 16-rahmen.js:404, 80-pruefregeln.js:702/750, 88-sprache.js:156, 89-sprache-rechtschreibung.js:124, 96-kommentare.js (390-431), 97-schutz.js:91/118, 37-serie.js:272/275, 66-folien.js:260, 70-notizen.js:78, 73-animationen.js:185/213, 77-aufnahme.js:234/433/445 | Titel, Vorlagen, Sollzeit, Lernziele, Silbentrennung, Eigene Wörter, Kommentare, Schutz, Serie, Foliennummer, Notizen, Animationen, Aufnahmen | harmlos: stehen alle innerhalb der Funktion von LW.aendern (Roh-Treffer des ersten grep, vom Skript als «innen» erkannt oder von Hand gelesen). |
| 52-fussnoten.js:33-43, 86-88, 125 | `entferne`, `doc.fussnoten[id]` | harmlos: Aufrufer in LW.aendern (76, 115, 124, 172); Kommentar 32 «nur in LW.aendern». (gelesen) |
| 53-verzeichnis.js:121-125, 36-felder.js:162-166, 59-kasten.js:321-324 | `entferne`/`loesche` | harmlos: alle Aufrufer in LW.aendern (siehe Aufrufliste 53:102/186, 36:127/178, 59:301/359/426). (gelesen) |
| 30-tabellen.js:159-498 | Tabellen-Zeilen/Spalten/Kopf/Stil | harmlos: alle über `lauf` (60-72), das LW.aendern aufruft (67). Ausnahme: der Hörer 380, siehe Tabelle 1. (gelesen) |
| 55-verweise.js:525 | `b.beschriftung` | harmlos: auf `JSON.parse(JSON.stringify(doc))` (521). (gelesen) |
| 59-lp-einfuegen.js:184-198, 232, 279 | Lernpfad-Bausteine, `doc.lernpfad.medien` | harmlos: `setzeBlockEin` ruft LW.aendern (187); `erzeuge` läuft darin; 279 steht in LW.aendern. (gelesen) |
| 59-lp-einfuegen.js:468-516, 501-503 | Zonen-Dialog (`zonen.push/splice`, `s.name`) | harmlos: `zonen` ist eine Kopie (`kopie(zonenVon(doc))`, 468); Übernehmen geht über `H.setzeZonen` mit LW.aendern (525-531). (gelesen) |
| 59-lp-einfuegen.js:395 | `delete b.props[key]` | harmlos: neu gebauter Block in `baueBlock`. (gelesen) |
| 59-kasten.js:135 | `delete b.loesung` | harmlos: `ohneLoesung` wird nur auf Kopien gerufen (147 `k !== doc`, 155 `k = kopie(doc)`). (gelesen) |
| 59-lernpfad.js:92-101, 59-lp-export.js:346-353, 40-export-pdf.js, 42-export-pptx.js, 45-export-word.js, 49-lp-frei.js, 48-*.js, 44-import-word.js, 46-import-pptx.js | Import/Export | ausgenommen (Kopien, Exporte, Import vor dem Anzeigen). |
| 60-bilder.js:50-56, 64-symbole.js:97-115, 65-schaubild.js, 83-grafik.js, 84-diagramme.js, 84b-mermaid.js, 85-formeln.js | Bild-, Symbol-, Schaubild-, Diagramm-, Formel-Blöcke | harmlos: 60-bilder `aendereBild` ruft O.aendere/LW.aendern; 83-grafik.js:90/111/123 LW.aendern; 64-symbole `schreibe` gehört zu `G.einfuegen` (83-grafik) bzw. zu `O.einfuegen` (neuer Rahmen). (gelesen) |
| 84-diagramme.js:74-96, 400-470; 65-schaubild.js:52-56, 586-641 | Dialog-Zwischenstand `d` | harmlos: `ordne()` baut neue Objekte und Arrays (kopiert), `d` ist nicht das Modell. (gelesen) |
| 62-formen.js:844-849, 74-medien.js:364-369, 61-spruenge.js:155-157 | Formen, Medium, Link | harmlos: in `O.aendere`. (gelesen) |
| 68-designs.js:62-69, 68b-vorlagenpakete.js:106-158, 193, 288-327 | Design, Vorlagenpaket | harmlos: `VP.aufDoc` nur aus LW.aendern (68b:246) oder auf neuem Dokument (16-rahmen.js:307 nach `LW.neuesDokument`, 68b:284 Vorschau-Dokument). 288-327 `probeDokument` baut Vorschau. (gelesen) |
| 67-master.js:54-58 | `masterSicher(doc)` | harmlos: Aufrufer in LW.aendern (60, 101-123; vermutet für übrige Aufrufe, nicht jede gelesen). |
| 69-seitenvorlagen.js:60-76, 91, 142 | `SV.baue`, `SV.drehe` | harmlos: Aufrufer in LW.aendern (86, 150). (gelesen) |
| 93-vergleich.js:592-668 | `alsDokument` | harmlos: Kopie (Kommentar 590 «Ändert weder ergebnis noch neu»). (gelesen) |
| 41-bibliothek-plus.js:96-101, 129-137 | Kopie für Klasse, Klasse/Lernsituation setzen | harmlos: auf per `A.laden` geladenem anderem Dokument; ist es offen, LW.aendern (134). (gelesen) |
| 16-rahmen.js:396-407, 34-fassungen.js:213-251, 20-app.js | Kopieren/Umbenennen/Import anderer Dokumente | harmlos: Dokument aus Ablage geladen, nicht das offene; Laden/Import ausgenommen. (gelesen) |
| 16-rahmen.js:230, 325-335 | `LW.zustand.doc = doc`; `LW.ersetzeInhalt` | Laden ausgenommen; `ersetzeInhalt` läuft in LW.aendern (326). (gelesen) |
| 37-serie.js:134-240 | `durchlaufe(..., true)`, `kopiere` | harmlos: nur auf Kopie (`JSON.parse(JSON.stringify(doc))` 218). (gelesen) |
| 51-kopffuss.js:91 | `kopie.seiten.push` | harmlos: Kopie. (gelesen) |
| 78-schwebe.js, 71-referent.js, 75-zeichnen.js:104/203/290, 10d-fluss.js, 38-barrierefrei.js, 13-objekte.js (`wahl`), 10-editor.js (`schmutzig`, `LW.zustand.seitenId`) | Bildschirmzustand | harmlos: kein Dokument (Auswahl, Vorführzustand, Zeichnungen der Schau, Zwischenspeicher). 75-zeichnen.js:331 übernimmt Striche per LW.aendern. |
| 73-animationen.js:202-221, 72-uebergaenge.js:133 | Hörer `doc-geaendert` räumt Animationen auf | harmlos: ruft LW.aendern mit `anhaengen: true` (213-220). 72: `aufraeumen` ist Bildschirmzustand. (gelesen) |
| 00-kern.js:342-372, 442, 465 | `setze`, `setzeStories`, `setzeSeiten`, `doc.geaendert` | Kern von Rückgängig/LW.aendern selbst, kein Fund. (gelesen) |
| 96-kommentare.js:173-190 | Hülle um LW.aendern (`aendernKern`) | kein Fund. Hinweis: LW.aendern wird hier zur Laufzeit ersetzt; Änderungen an 00-kern.js LW.aendern wirken nur über diese Hülle weiter (gelesen). |

## E.syncAusDom: wie es Rückgängig-Schritte bildet (gelesen, 10-editor.js:486-516 und 00-kern.js:373-447)
- Der Bildschirm ist die Quelle beim Tippen. Eingabe markiert die Seite als `schmutzig` (Zeilen 522, 871, 887, 893, 907); ein Timer (920) ruft nach 400 ms Ruhe `E.syncAusDom()`. Es läuft ausserdem vor jedem LW.aendern (00-kern.js:383), vor jedem Rückgängig/Wiederholen (455), beim Moduswechsel (1027), beim Verlassen der Ansicht (1028) und vor dem Schliessen (1041).
- `syncAusDom` ruft selbst `LW.aendern` mit `opt = { seiten: <schmutzige Seiten>, ausSync: true, ohneRendern: true, tippen: !titel, auchGesperrt: true, anhaengen: !!opt.anhaengen }` (492-503). Je Textrahmen liest `leseRahmen` den DOM-Inhalt in `rahmen.bloecke`.
- `ausSync` verhindert die Rekursion (kein erneutes syncAusDom, 00-kern.js:383) und den Schutz-Hinweis (379). `auchGesperrt` erlaubt das Lesen ausserhalb des Modus «Bearbeiten».
- Ohne `titel` (normales Tippen): `tippen: true`. Der Schritt wird mit dem letzten zusammengelegt, wenn der letzte ebenfalls `tippen` war, kein Kopf geändert ist, genau eine Einheit (Seite oder Story) betroffen und dieselbe wie im letzten Schritt ist, die Pause unter `LW.TIPP_PAUSE` (Kommentar: 1 s) und der Schritt höchstens `LW.TIPP_DAUER` (Kommentar: 3 s) alt ist (00-kern.js:424-430). Sonst ein neuer Schritt «Tippen».
- Mit `titel` (E.domBefehl 523, «Block löschen», «Liste einrücken», «Einfügen» …): erst `syncAusDom()` ohne Titel (offenes Tippen abschliessen), dann DOM-Änderung, dann `syncAusDom(titel)` → `tippen: false`, eigener Schritt mit diesem Titel.
- `opt.anhaengen` (nur wenn von Aufrufer gesetzt) macht die Änderung zu einem Teil des letzten Schritts (00-kern.js:431-436).
- Rückgängig/Wiederholen stellen die gespeicherten Seiten-JSONs zurück (`setze`, 351-355) und melden `doc-geaendert` mit `verlauf: true`; die Schreibmarke wird über `markeAusUnterschied` (301-326) an die Änderungsstelle gesetzt.

## Grenzen dieses Befunds
- Alles nur gelesen. Eine vollständige Garantie gibt es nur dynamisch: vermutet am besten durch einen Testlauf im Browser, der `LW.zustand.doc` für die Dauer eines Tests tief einfriert (Proxy/`Object.freeze` rekursiv ausserhalb von `fn`) und jede Schreib-Ausnahme meldet. Das wäre ein eigener Schritt.
- Nicht jede der 59 Dateien mit LW.aendern ist Zeile für Zeile gelesen; geprüft wurden alle Treffer, die das Skript ausserhalb einer LW.aendern-Klammer fand und die ein Dokument-Merkmal tragen. Mutationen über unübliche Variablennamen oder `Object.assign`/`Array`-Methoden in Hilfsfunktionen können durchs Raster fallen (vermutet selten: `Object.assign` auf Dokumentteile habe ich per grep gesucht und keinen Treffer gefunden).
- Nicht Teil der Aufgabe, aber aufgefallen (gelesen): Änderungen innerhalb von LW.aendern, die Seiten ausserhalb von `opt.seiten` berühren, werden nicht in den Schritt aufgenommen (nur Seiten in `opt.seiten`, neue Seiten und der Kopf). Das wäre ein eigener Prüfpunkt.
