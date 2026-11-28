# Q-01 Gesamtprüfung, Teil C: M-09, NO-02/03, NF-02/NK-02/NX-02, F-Nummern, Wortliste, Rest von D (28.11.2026, Zweig q01c aus main a355c3e)

Gebaut mit `sh pruefen.sh` (Ausgabe: «BLOECKE … 369 (Grundwert 369)», 11 284 633 Bytes). Geprüft im eingebauten Browser (eigener Tab, Testserver Port 8923, eigener Speicher), Fenster 1400 x 900 und 720 x 900, danach wieder desktop. `alle-tests.sh` nicht gelaufen (Teil A).

Kennzeichnung: **gemessen** = im Browser gesehen oder Bytes selbst entpackt; **gelesen** = im Code gesehen; **vermutet** = Schluss ohne Beleg. Ergebnis: ok / Fehler / teilweise / nicht prüfbar.

Arbeitsweise (ehrlich): Echte Klicks, Tasten und Ziehen (Werkzeug «left_click_drag») für Dokumente anlegen, Tippen, Gummiband, Verschieben und Drehen von Objekten, Band, Menüs, Dialoge, ⌘K, ⌘Z. Per Skript (`javascript_exec`) wurden gemacht und sind in der Spalte «gemessen» vermerkt: Lernpfad-Dokument anlegen (`LW.lernpfad.ausStudio`, das echte LS 1.05 liegt nicht vor), Bilddatei-Wahl füllen (der Knopf «Bild einfügen» wurde echt geklickt, die Datei kam per Skript), Download abfangen und selbst entzippen, Modellwerte lesen, einmal langen Text in ein Lernpfad-Feld setzen, Ziehen eines Lernpfad-Bausteins mit Ereignissen. Werkzeug-Grenzen (gemessen): `key Alt` (klein) sendet ein leeres `e.key`, erst `Alt` (gross) löst die Tastenhinweise aus; «left_click_drag» hält keine Taste gedrückt (Modifier wird ignoriert), HTML5-Ziehen löst kein `dragstart` aus (auf dem Griff kam nur `mousedown` an).

## Tabelle

### 1. M-09 Kontextreiter-Mängel (Klickfolgen aus `aenderungen/hybrid-bauplan/b-maengel.md` Abschnitt M-09)

| Punkt | Ergebnis | Was gemessen | Befund |
|---|---|---|---|
| M-09 Nr. 1 Bild im Text, Reiter «Bild» bleibt | ok | Bild (echte Klick «Bild einfügen», Datei per Skript), «In den Text», Bild angeklickt, «Rechts drehen» 2x, «Links drehen», «Alternativtext» (Dialog öffnet): Reiter «Bild» bleibt aktiv, Verlauf nur «Bild nach rechts drehen» (2x), «Bild nach links drehen», keine Formatvorlagen-Schritte. | «Beschriftung», «In den Text setzen» und Zuschneiden mit Maus nicht einzeln geklickt. |
| M-09 Nr. 2 gesperrtes Objekt | ok | Zwei Formen, «Sperren» (echt): «Lage & Grösse», «Um 90° drehen», «Drehung 0°», «Löschen», «Sperren», «Aufheben» haben `aria-disabled=true`, Tipp «Gesperrt, kann nicht gelöscht werden. Entsperren: Knopf «Entsperren», Rechtsklick oder ⌥⌘L.»; «Entsperren» wirkt (echt, 2 Objekte entsperrt). | Reihenfolge-Knöpfe (Ebenen) bei gesperrt nicht einzeln gemessen. |
| M-09 Nr. 3 «Kopfzeile» Ein/Aus | ok | Tabelle eingefügt, Reiter «Tabellenentwurf»: Haken «Überschriftenzeile» (`role=checkbox`, `aria-checked`), echter Klick wechselt `true` zu `false`, `kopfzeilen` im Modell folgt. | Knopf heisst jetzt «Überschriftenzeile» (14e-band-kontext.js:226). |
| M-09 Nr. 4 «Kopfzeile wiederholen» | ok | Im Reiter «Tabellenlayout» heisst der Knopf «Tabelle teilen» (14e-band-kontext.js:270), kein «Kopfzeile wiederholen» mehr im Band. Befehlsfeld nennt «Kopfzeile wiederholen (Tabelle auf neue Seite teilen)» (30-tabellen.js:309). | Wirkung nicht ausgelöst (Tabelle auf einer Seite: «nichts zu teilen» nicht geprüft). |
| M-09 Nr. 5 Symbole, Zuschneiden | ok | `#s-k-ganz-vorn`, `#s-k-ganz-hinten`, `#s-k-ebene-vor`, `#s-k-ebene-zurueck`: 4 verschiedene SVG-Inhalte; Bild-Reiter zeigt «Zuschneiden» und «Prozentwerte». | Optisch nicht angesehen, nur Inhalte verglichen. |
| M-09 Nr. 6 Menüs an der Schreibmarke | teilweise | «Tabellenstil» öffnet am Knopf, «Standardtabelle» mit Haken; «Textumbruch» und «Fassung» öffnen am Knopf, «Für beide Fassungen» markiert. | «Ampel» ist ohne Auswahl grau (`aria-disabled`); nicht geöffnet. |
| M-09 Nr. 7 Panel-Verweis | ok | Panel Tabelle: «… im Reiter «Tabellenlayout» oder mit Rechtsklick.»; zwei Formen: «… im Reiter «Objekt» oder mit Rechtsklick.» (siehe M-10). | |
| M-09 Nr. 8 Form: vier Knöpfe | ok | Reiter «Objekt» bei Form: keine Knöpfe «Rahmen gestalten», «Gestaltung kopieren/einfügen/entfernen» (nur «Rahmen» und die Stil-Knöpfe aus der Liste der Knöpfe, keine grauen). | Bei Textfeld nicht gemessen. |
| M-09 Nr. 9 gesperrte Objekte und Gummiband | teilweise | Zwei gesperrte Formen, Gummiband (echt) von leerer Fläche: beide gesperrten Objekte werden mitgewählt. | Verhalten gemessen; ob das gewollt ist, entscheidet David (steht in b-maengel.md offen). |
| M-09 Nr. 10 720 px | ok (mit Nebenbefund) | 720 px: «Start» und «Einfügen» überlappen nicht, Werkzeugzeile «Start» überlappt nicht; Band 0 abgeschnittene Gruppen in allen 7 Reitern. | Nebenbefund siehe «Fehler»: Körper 772 statt 720 px breit. |

### 2. Neue Schritte NO-02, NO-03, NF-02, NK-02, NX-02 (Prüfliste nennt sie «nicht ausgearbeitet»; Massstab hier: Lieferung laut `AUFTEILUNG-RUNDE7.md` und STAND.md)

| Punkt | Ergebnis | Was gemessen | Befund |
|---|---|---|---|
| NO-02 Kontextreiter «Lernpfad» | ok | Lernpfad-Dokument: Reiter «Lernpfad» da; Baustein angeklickt, «Nach oben» echt geklickt: Reihenfolge kopf, p2, p1, p3, Verlaufsschritt «Baustein nach oben». | Die anderen Knöpfe hat L2 (PRUEFUNG-F-TEIL2.md) geklickt; hier nicht wiederholt. |
| NO-03 Tastenhinweise | ok | Echte Taste `Alt`: Hinweise R N G P U S W LP über den Reitern; `l`, `p`: Reiter «Lernpfad» offen, Knopfhinweise BE BD BH BR BL SN SE SZ; `Esc` schliesst. | 14h-band-tastenhinweise.js:105-143 (gelesen). Nur mit grossem `Alt` auslösbar (Werkzeug). |
| NF-02 verankerte Objekte | ok | Dokument mit Fluss: 3 Absätze, Form gezeichnet, Layout > Verankern (Menü: «Mit Text in Zeile», «Über dem Text», «An Absatz verankert», «Anker lösen»), «An Absatz verankert» echt geklickt (`anker.art eigen`, dx 121,5, dy 8,9); danach 45 Enter vor dem verankerten Absatz: Form liegt auf Seite 2 (y 127,1) beim Absatz. Word-Export: 1 `wp:anchor`, `positionH relativeFrom=column` 4 374 000 EMU (121,5 mm), `positionV relativeFrom=paragraph` 320 400 EMU (8,9 mm), 0 `wp:inline`. | Form kommt als Bild (`pic`) in Word. In echtem Word nicht geprüft. Arten «Mit Text in Zeile» und «Über dem Text» nicht selbst geklickt. |
| NK-02 Satzqualität | ok | Befehlsfeld > «Formatvorlagen» (der Befehl heisst nicht «verwalten»), Standard > «Ausrichtung und Schreibweise»: Haken «Satzqualität: ausgewogene Zeilen und Silbentrennung» echt geklickt: Absatz vorher `text-wrap: wrap` / `hyphens: manual`, nachher `pretty` / `auto`; Verlaufsschritt «Satzqualität der Formatvorlage». | 06-modell.js:515. Chromium; Safari vermutet (`CSS.supports('text-wrap','pretty')` ist hier true). PDF nicht geprüft. |
| NX-02 Zeichenvorlagen und Basis im Paket | ok | Entwurf > Vorlagen > «Arbeitsblatt Klar», «Vorlage anwenden» und Rückfrage echt geklickt: 17 Vorlagen, Zeichenvorlagen «Betont» und «Merke» (Basis `z-betont`), «Aufgabe mit Tipp» (Basis `aufgabe`, Werte von der Basis), 1 Verlaufsschritt; ein ⌘Z: wieder 9 Vorlagen. | Auf Dokument mit Hauptstory angewendet (X-05-Rest Muster und Gruppen nicht). |

### 3. F-Nummern: die 75 «vorhanden»-Nummern der Prüfliste. 47 hat L2 behandelt (PRUEFUNG-F-TEIL1/2), 28 waren nicht enthalten; dazu 4 von L2 «nicht ok» nachgemessen

Die 43 von L2 mit «ok» gemeldeten Nummern habe ich nicht neu gemessen (gelesen, Verfahren plausibel, kein Gegenbeleg gefunden).

| Nr | Ergebnis | Was gemessen | Befund |
|---|---|---|---|
| F067 (L2 Abweichung) | ok | Cmd-Klick auf zweites Objekt: 2 gewählt (echt). Strg-Klick öffnet das Kontextmenü (Mac). | Wortlaut im Plan müsste «⌘-Klick» heissen; Code 13-objekte.js:783 (`metaKey`) ist da. |
| F139 (L2 Abweichung) | ok | 720 px: «Weitere Gruppen» im Reiter «Einfügen» öffnet «Felder», «Bibliothek», «Symbole»; `scrollWidth` = `clientWidth` = 698 im Band. | Behoben seit L2. |
| F412 (L2 Abweichung) | ok | wie F139; 0 abgeschnittene Gruppen in allen 7 Reitern bei 720 px. | |
| F477 Lernpfad (L2 Abweichung) | ok (Ereignisse) | Griff `.lw-lpd-griff` neben dem Baustein unter der Maus; echtes Ziehen löst im Werkzeug kein `dragstart` aus. Mit DragEvents: «Dritter Absatz» vor «Erster Absatz», Marke sichtbar, Schritt «Baustein verschieben»; echtes ⌘Z stellt die Reihenfolge her. | 59-lp-einfuegen.js:349-390. Echtes Ziehen mit der Maus **nicht prüfbar** im Werkzeug. |
| F006 Theme | ok | PPTX entpackt: `theme/theme1.xml`, 11 `srgbClr`. | In PowerPoint nicht geöffnet. |
| F007 Notizen | ok | `notesSlides/notesSlide1.xml`, `notesMasters/notesMaster1.xml`, `notesMasterIdLst` in `presentation.xml`. | In PowerPoint nicht geöffnet. |
| F019 Kopf/Fuss, Fussnoten, Kommentare | teilweise | Word entpackt: `header1.xml` mit «Kopf Test», `footnotes.xml` mit «Fussnote Test», `endnotes.xml`, 1 `footnoteReference`, 1 `headerReference`. | Fusszeile und Kommentare nicht erzeugt und nicht gemessen. |
| F038 Bild inline | ok | Bild im Text: Word enthält 1 `wp:inline` (Bild 2 857 500 x 1 905 000 EMU). | |
| F124 Befehlskennungen | ok | `LW.BAND_O`: Reiter (id, name, taste) > Gruppen > Teile mit `b`; Hierarchie vorhanden (gemessen). | 14-band.js (gelesen). |
| F156 Master, Layout, Folie | ok | PPTX: `slideMaster1.xml`, 2 `slideLayout`, `slide1.xml`, 1 `sldMasterId`. | |
| F157 Notizenmaster | ok (ohne Handzettelmaster) | `notesMaster1.xml` da. | Handzettelmaster nicht gemessen. |
| F161 Platzhalter beim Layoutwechsel | ok | Präsentation, Titel und Inhalt getippt, Layout «Nur Titel» (echt): Inhalt bleibt als freier Rahmen mit `war=inhalt`; zurück auf «Titelfolie»: Inhalt wieder im Platzhalter `inhalt`. | |
| F164 clrMap | ok | `<p:clrMapOvr>` in `slide1.xml`, `<p:clrMap>` im Master. | |
| F182 rot | ok | Titel «Um 90° drehen» (echt): `<a:xfrm rot="5400000">` im Folien-XML. | |
| F184 Smart Guides rot gestrichelt (Lernpfad Frei) | teilweise | Lernpfad-Seite mit 2 freien Textrahmen, echter Zug von A um 45 Bildpunkte nach rechts: `x` 40 (Kante rastet an Kante von B, 100 mm). | Linien während des Ziehens nicht beobachtbar (Werkzeug hält die Maus nicht). Farbe nicht geprüft. |
| F185 Smart Guides an den Folienkanten | teilweise | Einrasten an Objektkanten gemessen (F184). | Folien- oder Seitenkante nicht gemessen. |
| F186 Smart Guides gleiche Abstände | nicht prüfbar | Zwei Rahmen genügen nicht, Linien nur während des Ziehens sichtbar. | Auf dem Dokument hat L2 F449 gemessen. |
| F190 Alt hebt Einrasten auf (Lernpfad Frei) | nicht prüfbar | Echter Zug mit `modifiers: alt` ergibt weiter `x` 40 (Werkzeug ignoriert den Modifier); synthetische Mausereignisse bewegen den Lernpfad-Textrahmen nicht. | Code `ohneRasten` 13-objekte.js:784 (gelesen). |
| F191 Ausrichten und Verteilen (Lernpfad Frei) | ok | Gummiband über 2 Rahmen, Dialog «Ausrichten und anordnen», «Links ausrichten» (echt): B.x 100 zu 20, Schritt «Ausrichten»; «Waagrecht/Senkrecht verteilen» sichtbar grau bei 2 Objekten. | Verteilen mit 3 Objekten hier nicht gemessen (L2: F072 ok). |
| F195 spTree | ok | `<p:nvGrpSpPr><p:cNvPr id="1"` und `<p:grpSpPr>` im Folienbaum. | |
| F196 Platzhalter p:ph | ok | Titel: `<p:ph idx="100" type="title" hasCustomPrompt="1"/>`. | Der Inhaltsrahmen der Titelfolie kommt als «Textrahmen» ohne `p:ph` (Beobachtung, vermutet Absicht). |
| F200 sldLayout showMasterSp und type | teilweise | Beide Layouts: nur `<p:sldLayout preserve="1">`, kein `type`; `showMasterSp="0"` nur, wenn der Master ohne Hintergrundgrafik ist (42-export-pptx.js:1279, gelesen). | Beide Attribute sind in OOXML optional; vermutet harmlos. |
| F201 Folie: clrMapOvr, transition, timing | ok | Übergang «Schieben» und Animation «Einblenden» echt gesetzt: Reihenfolge `cSld, clrMapOvr, transition (mc:AlternateContent, push dir=l), timing (animEffect)`. | In PowerPoint nicht geöffnet. |
| F251 PageItem-Basis (Lernpfad Frei) | teilweise | Freie Textrahmen auf Lernpfad-Seite: Auswahl, Verschieben, Drehen, Ausrichten funktionieren. | Form und Bild auf Lernpfad-Seite nicht gemessen. |
| F313 Smart Guides Mitten und Kanten | teilweise | Kanten gemessen (F184). | Mitten nicht gemessen. |
| F314 Smart Dimensions | nicht prüfbar | Masslinien nur während des Ziehens sichtbar. | L2: F449 «Masslinien 30 mm» auf Dokument. |
| F315 Smart Spacing | nicht prüfbar | wie F186. | |
| F317 Fangzone in Pixeln | ok | Lernpfad Frei: Zug 43 Bildpunkte ergibt `x` 38 (Abstand etwa 7 px, nicht eingerastet), 45 Bildpunkte ergibt `x` 40 (eingerastet). Schwelle 6 px. | |
| F318 Strg/Befehl schaltet Einrasten ab | nicht prüfbar | wie F190. | STAND (M1-2): gemessen auf Dokument, hier nicht wiederholbar. |
| F418 Eckgriff hält Seitenverhältnis bei Bildern | ok | Freies Bild 79,38 x 52,92 (1,5), Eckgriff `ne` um 40 Bildpunkte gezogen (echt): 96,5 x 64 (1,508). | |
| F450 Alt/Strg/⌘ = nicht einrasten | nicht prüfbar | wie F190. | 13-objekte.js:784 (gelesen). |
| F451 Auswahlgruppe | ok | Lernpfad Frei: 2 Rahmen per Gummiband gewählt: 8 Griffe und 1 Drehgriff, kein Gruppenobjekt; echter Zug am Drehgriff: beide `drehung` 82,6, Schritt «Auswahl drehen», 0 Gruppen. | |

Zählung F: 32 Zeilen (28 neu + 4 nachgemessen): ok 20, teilweise 6, nicht prüfbar 6, Fehler 0.

### 4. Wortliste (`aenderungen/wortliste.html`) gegen die Oberfläche

Die Datei liegt nicht im Testserver; ich habe sie vorübergehend nach `werkzeuge/site/` kopiert (steht in .gitignore) und wieder gelöscht.

| Punkt | Ergebnis | Was gemessen | Befund |
|---|---|---|---|
| Wortliste-Seite | ok | 44 Häkchen, 9 Abschnitte. «Quadrat» echt angehakt: `localStorage lw-wortliste-v1` hat den Eintrag, nach Neuladen bleibt der Haken, Entfernen setzt `{}`. | STAND.md Z. 671: Liste ist unvollständig (nur 37 Häkchen angegeben); jetzt 44. «Alle Häkchen entfernen» nicht geklickt. |
| Wörter K-07 (Umfluss) | ok | Menü «Textumbruch» im Reiter «Objekt»: «Quadrat», «Passend», «Oben und unten», «Kein Umfluss» (echt geöffnet, «Quadrat» geklickt: `umfluss rechteck`). Layout > Verankern: «Mit Text in Zeile». ⌘K: «Textumbruch», «Text umfliessen ignorieren». | Im Befehlsfeld heissen sie «Umfluss: Quadrat», «Umfluss: Oben und unten», «Kein Umfluss (Text läuft darunter durch)». |
| Wörter K-08 (Ebenen) | ok | 8 Befehle mit genau dem Wortlaut im ⌘K; Auswahl-Panel hat «Ebene hinzufügen», «Eine Ebene nach vorn/hinten». | «Ebene nach vorn» findet im ⌘K auch «Eine Ebene nach vorn» (Objekt-Reiter). |
| Wörter K-09 (Muster) | ok | Ansicht > «Musteransicht» (Band), Statuszeile «Muster 1 von 2», Knöpfe «Neues Muster», «Umbenennen», Auswahl «Beruht auf: Ohne Basis/Standard», «Hintergrund des Musters»; ⌘K: «Folienmaster», «Muster anwenden», «Musterobjekt überschreiben», «Vom Muster lösen», «Auf Muster zurücksetzen». | «Musteransicht» steht im Band, im ⌘K heisst der Befehl «Folienmaster». |
| Wörter K-12 (Textanpassung) | teilweise | ⌘K «Textanpassung» findet «Textanpassung (Entwurf)»; die drei Optionen «Text bei Überlauf verkleinern», «Form an Text anpassen», «Nicht automatisch anpassen» sind **nicht** im ⌘K auffindbar (0 Treffer), erscheinen nur als Verlaufstitel (gemessen: «Nicht automatisch anpassen»). | 12b-autofit.js:199-202. Der Befehlstitel trägt das Wort «(Entwurf)» sichtbar. |
| Wörter X-06e (Rückweg) | teilweise | ⌘K findet «Sicherung vor der Umstellung als Datei speichern» und «Projektdatei für ältere Fassung speichern (Modell 2)». «Als Datei für ältere Fassung» ist Knopf im Fassungen-Fenster (34-fassungen.js:382), kein Befehl. | «Umstellung der Dokumente prüfen»: **0 Treffer** im ⌘K (Fehler, siehe unten). |
| Wörter K-05, Lernpfad-Sperrtext, Spiegeln, Sperre Musteransicht | ok (nur gelesen) | «Der Absatz folgt schon seiner Formatvorlage.» 12-text.js:238; Sperrtext 12-text.js:13; «Text lässt sich nicht spiegeln …» 13-objekte.js:229; «Die Musteransicht ist offen. Schliesse sie zuerst …» 68b-vorlagenpakete.js:313; «Vor Umstellung auf Modell » 04-ablage.js:312. | Nicht im Browser ausgelöst. |
| Fundstellen in der Wortliste | teilweise | `04-ablage.js:284` ist jetzt :312; `06d-migrationen.js:134` ist jetzt :150 (gelesen). | Schönheit. |

### 5. Rest von Abschnitt D (von B ausgelassen) und teilweise gemessene Punkte aus B

| Punkt | Ergebnis | Was gemessen | Befund |
|---|---|---|---|
| Kontextreiter «Bild» | ok | Reiter «Bild» mit 18 Knöpfen (Ersetzen, Zuschneiden, Prozentwerte, Links/Rechts drehen, Originalmass, Alternativtext, In den Text, Textumbruch, Nach vorn/hinten, Ausrichten, Lage & Grösse, Rahmen, Link, Duplizieren, Bild löschen, Bildwerkzeuge). | |
| Tastenhinweise | ok | siehe NO-03. | |
| 17 Suchbegriffe ⌘K | teilweise | Welche 17 gemeint sind, steht nirgends (STAND Z. 103). Eigene 20 Begriffe (Tabelle, Bild, Seite, Fett, PDF, Word, Gruppe, Ebene, Muster, Lineal, Raster, Umbruch, Spiegeln, Verlauf, Drucken, Formatvorlage, Textumbruch, Anker, Nummerierung, Fussnote): jeder hat mindestens 1 Treffer. | Eingabe per Skript in das Befehlsfeld. «Formatvorlagen verwalten» findet nichts (Befehl heisst «Formatvorlagen»). |
| Mini-Formatleiste über dem Befehlsfeld | ok (nicht bestätigt) | Wort markiert (Doppelklick), `.lw-schwebe` sichtbar (z-index 40); ⌘K offen: am Mittelpunkt der Leiste liegt ein `.lw-bf-eintrag` des Befehlsfelds, die Leiste liegt darunter. | Der Befund aus STAND Z. 103 ist so nicht reproduzierbar. |
| Animationen, Übergänge | ok | Reiter «Animationen»: Knöpfe grau mit Tipp «Wähle zuerst ein Objekt auf der Folie.»; Titel per Gummiband gewählt, «Einblenden» echt: Modell + `<p:timing>`. «Schieben» echt: `<p:transition>`. | |
| M-05 Überlauf-Warnung | teilweise | Lernpfad-Seite im Modus «fest» mit 5000 Wörtern (Text per Skript gesetzt): Hinweis «Seite 2 ist zu voll (+1640 mm)» und Streifen «+1640 mm» (10-editor.js:642/656). | Freier Rahmen mit Überlauf nicht gemessen. |
| M-06 Lernpfad-Formatbefehle | Fehler | Bestätigt: Wort markiert (Doppelklick), «20» in «Schriftgrösse in Punkt» getippt, Enter: Meldung «Setze zuerst die Schreibmarke in einen Text.», Modell unverändert. | Siehe «Fehler» (störend). |
| M-07 Neue Seite > Kapitel | ok | Lernpfad > «Neue Seite» > Fenster mit 16 Vorlagen > «Kapitel» (echt): Seite 3 neu, 0 `.lp-defekt`, Schritt «Neue Seite aus Vorlage «Kapitel»». | |
| M-08 Gummiband Lernpfad | ok | Lernpfad-Seite mit 2 freien Rahmen: Aufziehen von der freien Fläche (echt) wählt beide, keine Textmarkierung (`getSelection` leer). | «Frei gestalten»-Seite nicht getrennt gemessen. |
| X-01a Word-Export (Ergänzung) | teilweise | Siehe NF-02 (Anker), F019 (Kopf, Fussnoten), F038 (inline). Toast «Die Word-Datei ist gespeichert … Einiges wurde vereinfacht …». | `rStyle` und «Druckbar» weiter nicht gemessen. |
| X-02-Rest (PPTX) | teilweise | Drehung, Übergang, Animation, Notizen, Theme im XML (siehe F-Nummern). | Muster und Ebenen in PPTX/PDF nicht nachgestellt. |
| X-05 Pakete | teilweise | «Arbeitsblatt Klar» auf Dokument mit Hauptstory (siehe NX-02). | Muster, Gruppen, `pruefe-vorlagen-kette.js` (Playwright) nicht. |
| X-06c Vergleich | teilweise | «Dokumente vergleichen» (⌘K, echt): Dialog «Vergleichen mit …», «Vergleichen» liefert «Vergleich» mit «1 Stelle geändert», «17 weitere Unterschiede». | Serie mit Kette und Klassenkopie nicht. |
| X-03, X-01b/c, X-06f | nicht prüfbar | wie B (InDesign-Verbindung fehlt, echtes Word, LS 1.05 fehlt). | |
| NF-04 Druckbogen | nicht prüfbar | Nicht geliefert (STAND Z. 792; `doc.bogen` nur in 06-modell.js). | Nicht Teil dieser Prüfung. |

## Zählung

Zeilen der Tabellen 1 bis 5 (70 Zeilen): **ok 44, teilweise 17, Fehler 1, nicht prüfbar 8.**

- Tabelle 1 (M-09, 10 Nummern): ok 8, teilweise 2.
- Tabelle 2 (NO-02, NO-03, NF-02, NK-02, NX-02): ok 5.
- Tabelle 3 (F-Nummern, 32): ok 20, teilweise 6, nicht prüfbar 6.
- Tabelle 4 (Wortliste, 8): ok 5, teilweise 3.
- Tabelle 5 (15): ok 6, teilweise 6, Fehler 1 (M-06), nicht prüfbar 2.

## Fehler nach Schwere

- **blockierend:** keiner gefunden.
- **störend:**
  1. **M-06** (von B gefunden, hier erneut mit echten Klicks bestätigt): Im Lernpfad nimmt das Zahlenfeld «Schriftgrösse in Punkt» die Eingabe nicht an (Meldung «Setze zuerst die Schreibmarke in einen Text.»), das Dropdown wirkt, im normalen Dokument wirkt das Feld. Gemessen. Eintrittsstelle gelesen: 47-direktformat.js:73 (Lernpfad-Zweig) ruft `E.domBefehl`, dort 10-editor.js:547 meldet die Meldung, wenn `E.auswahl().rahmenId` fehlt. Vermutet: Beim Fokus ins Feld geht die Auswahl im Lernpfad-Editor verloren (14-band.js:83 `mitFokus` stellt nur den Knopf-Fokus wieder her).
  2. **Fensterbreite 720 px:** Die Seitenfläche `#lw-seiten` hat `min-width: min-content` (src/css/33-flaeche.css:12, gelesen); bei offenen Seitenleisten ist der Körper 772 px breit (gemessen `scrollWidth` 772 gegen `clientWidth` 720). Ergebnis (gemessen): Das Fenster scrollt von selbst nach rechts (`scrollLeft` bis 51,5), der Reiter «Start» und die linke Seitenleiste werden links abgeschnitten, die Seite rechts. Vermutete Ursache: Platzhaltertext («Hier schreiben», Element `I`, 593 bis 618 px breit) in `#lw-seiten`.
  3. **`ablage.migration-pruefen` ohne Titel:** 06d-migrationen.js:150: `titel: 'Umstellung der Dokumente prüfen …'` steht hinter dem `//`-Kommentar derselben Zeile und ist damit auskommentiert (gelesen). Folge (gemessen): `titel` null, ⌘K findet «Umstellung der Dokumente prüfen» nicht (0 Treffer), die Wortliste und die Prüfliste nennen ihn so.
- **Schönheit:**
  1. «Textanpassung (Entwurf)» (12b-autofit.js:202): sichtbarer Entwurfsvermerk im Befehlstitel; die drei Optionen sind im ⌘K nicht findbar (nur als Verlaufstitel).
  2. Musteransicht: das Eigenschaften-Panel nennt die Musterseite «Seite 4» (Dokument hat 2 Seiten; gemessen). Vermutet 17-panel.js.
  3. PPTX Titelfolie: Inhaltsrahmen als «Textrahmen» ohne `p:ph`, `sldLayout` ohne `type` (42-export-pptx.js; vermutet Absicht, in PowerPoint prüfen).
  4. Gummiband wählt gesperrte Objekte mit (M-09 Nr. 9, 13-objekte.js; Entscheid David offen).
  5. Wortliste: Fundstellen `04-ablage.js:284` und `06d-migrationen.js:134` veraltet (jetzt :312 und :150).
  6. Einmal beobachtet, nicht reproduziert: Nach «Neues Dokument» (Präsentation) zeigte das Eigenschaften-Panel kurz noch die Angaben des vorigen Dokuments («2 Objekte gewählt», «Seiten 3»); nach etwa 1,5 s stimmte es.

## Nur in echtem Word/PowerPoint/Safari oder per Hand prüfbar (für David)

1. Word: `wp:anchor` (Form an Absatz, 121,5 mm / 8,9 mm), `wp:inline`, Kopfzeile, Fussnote: öffnet ohne Reparatur, Lage stimmt.
2. PowerPoint: gedrehter Titel (`rot=5400000`), Übergang «Schieben», Animation «Einblenden», Notizen, Theme: öffnet ohne Reparatur, Folie ohne `type` im Layout.
3. Safari: `text-wrap: pretty` (NK-02), Band bei 720 px, Lernpfad-Ziehen mit der Maus.
4. Maus mit Taste: Alt, Strg und ⌘ beim Ziehen (F190, F318, F450), Smart Guides und Masslinien während des Ziehens (F184 bis F186, F313 bis F315), echtes Ziehen des Bausteins am Griff (F477): im Werkzeug nicht auslösbar.
5. Entscheid David: Gummiband und gesperrte Objekte (M-09 Nr. 9).

## Aufräumen

Testserver beendet, Tab geschlossen, Viewport desktop. Die Hilfskopie `werkzeuge/site/q01c-wortliste.html` (in .gitignore) ist gelöscht. Die Testdokumente liegen nur im Speicher des Testbrowsers (Port 8923).
