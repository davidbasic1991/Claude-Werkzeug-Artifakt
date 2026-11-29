# Bestand: Dialoge, Kontextmenüs, Befehle, Suchen

Stand: 2026-11-29. Nur gelesen (Quelle: `src/js/*.js`, `befehle.json`). Nichts im Projekt geändert, nicht im Browser geprüft.
Kennzeichnung: **gelesen** = im Code bzw. in der Datei gesehen. **vermutet** = aus Namen oder Muster geschlossen.

## 1. Dialoge und Fenster

Zentrale Hülle: `ui.dialog(def)` in `src/js/02-ui.js:302` (Knöpfe, Eingabe-Modus, Esc, «Eingaben verwerfen?»). Dazu `ui.frage` (02-ui.js:415), `ui.eingabe` (:429), `ui.bericht` (:236).

- **124 Aufrufe** von `ui.dialog` in rund 69 Dateien (**gelesen**, grep).
- Weitere Fenster ohne `ui.dialog`: Schwebefenster Laser/Stift `78-schwebe.js:170` (`zeigeFenster`); `ui.fensterAuf` (02-ui.js:59) an 3 Stellen.
- «Geöffnet durch» ist **nur bei Namen eindeutig gelesen**. Bei lokalen Funktionsnamen (`feld`, `zeichne`, `zeige` …) steht «lokal, Aufrufer nicht eindeutig»; dort bitte in der Datei nachsehen.
- Titel mit «(dynamisch …)» hängen vom Zustand ab (z. B. «Link ändern» / «Link einfügen»).
- Knöpfe und Texte sind grob aus dem Code gezogen (die ersten Zeichenketten des Aufrufs). Bei Zweifel die Datei öffnen.
- Mehrere «Dialoge» sind eigentlich Glasfenster der Vorführung oder Werkzeugfenster (z. B. Lehr-/Lernendenfassung, Vorschau, Export 17-panel.js:559).

Ergänzung zu den Einzelzeilen (**gelesen**, Kontext im Code):
- Dokument neu (`16-rahmen.js:389`): Knöpfe Anlegen, Abbrechen; je Karte Öffnen, Kopie anlegen, Umbenennen, Löschen (`16-rahmen.js:405`).
- Rahmen gestalten (`13c-rahmenstil.js:261`): Knöpfe Gestaltung entfernen, Übernehmen.
- Lage und Grösse (`13-objekte.js:1157`): Feld-Gruppe, Knöpfe Abbrechen, Übernehmen; Menüeintrag «Lage und Grösse …» im Rahmen-Kontextmenü.

### Dialoge-Tabelle (124 Aufrufe)

| # | Datei:Zeile | Dialog | Knöpfe und Texte (gelesen, grob) | Felder | Geöffnet durch (Aufrufer, gelesen) |
|---|---|---|---|---|---|
| 1 | 11-seiten.js:475 | (dynamisch, Titel je nach Fall) | Zieh eine, Schliessen, Seiten, Gliederung, Suchen, Ziele | – | lokal, Aufrufer nicht eindeutig |
| 2 | 11b-bogen.js:131 | Doppelseiten | Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 3 | 12-text.js:584 | Formatvorlagen | Schliessen | – | lokal, Aufrufer nicht eindeutig |
| 4 | 12c-nummerierung.js:301 | (dynamisch, Titel je nach Fall) | Liste, Abbrechen | – | 12c-nummerierung.js:321 setze; 12c-nummerierung.js:408 zeichne |
| 5 | 12c-nummerierung.js:383 | Liste bearbeiten | Name, Abbrechen, Übernehmen, Listen | – | lokal, Aufrufer nicht eindeutig |
| 6 | 13-objekte.js:1157 | Lage und Grösse | Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 7 | 13c-rahmenstil.js:261 | Rahmen gestalten | Abbrechen, Gestaltung entfernen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 8 | 13g-hilfslinien.js:294 | Hilfslinie hinzufügen | Abbrechen, Hinzufügen | – | lokal, Aufrufer nicht eindeutig |
| 9 | 13g-hilfslinien.js:358 | Grundlinienraster einstellen | Abbrechen, Übernehmen, Abstand der Rasterlinien (mm) | 1 | lokal, Aufrufer nicht eindeutig |
| 10 | 13g-hilfslinien.js:374 | Raster einstellen | Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 11 | 13i-objektformate.js:123 | (dynamisch, Titel je nach Fall) | Abbrechen | – | lokal, Aufrufer nicht eindeutig |
| 12 | 13i-objektformate.js:231 | (dynamisch, Titel je nach Fall) | Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 13 | 14-band.js:59 | (dynamisch, Titel je nach Fall) | Alle Funktionen ansehen, Schliessen | – | 14-band.js:64 LW.funktionAusfuehren; 14d-band-zeichner.js:99 ausloesen |
| 14 | 15-schau.js:441 | Vorführen | Vorführen | – | lokal, Aufrufer nicht eindeutig |
| 15 | 16-rahmen.js:389 | Neues Dokument | Art, Abbrechen, Anlegen, Öffnen, Kopie anlegen, Umbenennen | – | 16-rahmen.js:382 fuelleVorlagen; 16-rahmen.js:386 fuelleVorlagen |
| 16 | 16-rahmen.js:540 | Zwei Stände dieses Dokuments |  | – | lokal, Aufrufer nicht eindeutig |
| 17 | 16-rahmen.js:632 | (dynamisch, Titel je nach Fall) | ⌥↑ und ⌥↓ (Wahltaste oder Alt | – | 16-rahmen.js:164 zeichneWerkzeug |
| 18 | 16-rahmen.js:653 | Tastenkürzel |  | – | lokal, Aufrufer nicht eindeutig |
| 19 | 17-panel.js:559 | Export | Formatvorlage:, Ausschneiden, Kopieren, Fett, Textmarker, Textmarker entfernen | – | lokal, Aufrufer nicht eindeutig |
| 20 | 20-app.js:92 | (dynamisch, Titel je nach Fall) | Abbrechen, Ersetzen, Neuer Name | – | 20-app.js:124 speichereIntern |
| 21 | 20-app.js:365 | App und Dateien |  | – | 02-ui.js:244 ui.bericht; 13g-hilfslinien.js:68 H.ziele |
| 22 | 21b-seitengestalt.js:96 | Seitenfarbe | Eigene Farbe, Abbrechen, Eigene Farbe übernehmen, ENTWURF | 6 | 21b-seitengestalt.js:139 uebernehme; 21b-seitengestalt.js:143 uebernehme |
| 23 | 21b-seitengestalt.js:132 | Wasserzeichen | Text, Grösse (pt), Lage, Deckkraft, Farbe, Entfernen | – | 13c-rahmenstil.js:145 uebernehme; 21b-seitengestalt.js:117 uebernehme |
| 24 | 30-tabellen.js:114 | Tabelle einfügen | Abbrechen, Einfügen | – | 30-tabellen.js:142 einfuegenDialog |
| 25 | 33-zaehlen.js:147 | Wörter und Zeichen |  | – | lokal, Aufrufer nicht eindeutig |
| 26 | 34-fassungen.js:160 | Projektdatei mit Kennwort verschlüsseln | Kennwort, Kennw | – | lokal, Aufrufer nicht eindeutig |
| 27 | 34-fassungen.js:197 | Kennwort der Projektdatei | Kennwort, Abbrechen, Öffnen | – | lokal, Aufrufer nicht eindeutig |
| 28 | 34-fassungen.js:475 | Sichern und Fassungen | Schliessen | – | 13i-objektformate.js:59 bereitGrund; 34-fassungen.js:448 festhalten |
| 29 | 36-felder.js:123 | (dynamisch, Titel je nach Fall) | Feld löschen, Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 30 | 36-felder.js:217 | Ausfüllfelder |  | – | lokal, Aufrufer nicht eindeutig |
| 31 | 37-serie.js:472 | Seriendruck | Schliessen | – | lokal, Aufrufer nicht eindeutig |
| 32 | 38-barrierefrei.js:341 | Barrierefreiheit prüfen | Schliessen, Das Bild fehlt in der Ablage., Alternat | 2 | lokal, Aufrufer nicht eindeutig |
| 33 | 38-barrierefrei.js:387 | Alternativtext | Abbrechen, Übernehmen, Alternativtext … | – | lokal, Aufrufer nicht eindeutig |
| 34 | 40-export-pdf.js:2104 | PDF und Drucken | Schliessen | – | lokal, Aufrufer nicht eindeutig |
| 35 | 41-bibliothek-plus.js:114 | Kopie für neue Klasse | Klasse, Titel der Kopie | 1 | 41-bibliothek-plus.js:177 menu; 41-bibliothek-plus.js:351 aktivOffen |
| 36 | 41-bibliothek-plus.js:151 | (dynamisch, Titel je nach Fall) | Leer lassen, um die Angabe zu entfernen., Abbrechen, Übernehmen, Öffnen, Kopie anlegen, Kopie für neue Klasse … | – | 41-bibliothek-plus.js:178 menu; 41-bibliothek-plus.js:179 menu |
| 37 | 43-pdfwerkstatt.js:396 | T.titel | Schliessen | – | 03-glas.js:271 schliesse; 03-glas.js:272 schliesse |
| 38 | 44-import-word.js:1564 | Word-Datei übernommen | Schliessen | 1 | 01-lib-eingebettet.js:8 ?; 04-ablage.js:253 schreibeIndex |
| 39 | 46-import-pptx.js:443 | PowerPoint-Datei übernommen | Schliessen | 1 | 01-lib-eingebettet.js:8 ?; 04-ablage.js:253 schreibeIndex |
| 40 | 48-import-html.js:691 | HTML-Datei übernommen | Schliessen, Abbrechen, In Bausteine umwandeln, Original 1:1, Bearbeitbar übernehmen, Frei gestalten | 1 | 01-lib-eingebettet.js:8 ?; 04-ablage.js:253 schreibeIndex |
| 41 | 48-import-html.js:730 | Lernpfad-Dossier übernehmen |  | – | 00b-zitat-einfuegen.js:383 einordnen; 00b-zitat-einfuegen.js:531 nachbarn |
| 42 | 49-beamer.js:249 | Beamer einrichten | So geht es von Hand, Welcher Bildschirm ist der Beamer?, Wähle zuerst den B | 1 | lokal, Aufrufer nicht eindeutig |
| 43 | 51-kopffuss.js:219 | Kopf- und Fusszeile | Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 44 | 52-fussnoten.js:131 | (dynamisch, Titel je nach Fall) | Text der Fussnote, S | – | 52-fussnoten.js:54 einfuegen; 52-fussnoten.js:147 bearbeiten |
| 45 | 52-fussnoten.js:183 | Fussnoten | Schliessen, Fussnote | – | lokal, Aufrufer nicht eindeutig |
| 46 | 53-verzeichnis.js:117 | (dynamisch, Titel je nach Fall) |  | – | 34-fassungen.js:404 ansehen; 53-verzeichnis.js:88 zeichneVorschau |
| 47 | 55-verweise.js:93 | (dynamisch, Titel je nach Fall) |  | – | 55-verweise.js:255 verweisDialog |
| 48 | 55-verweise.js:197 | (dynamisch, Titel je nach Fall) | Dieser Link führt zu: | 1 | 55-verweise.js:160 zeigeModus; 55-verweise.js:161 zeigeModus |
| 49 | 55-verweise.js:231 | Link | Dieser Link führt zu: | – | lokal, Aufrufer nicht eindeutig |
| 50 | 55-verweise.js:312 | (dynamisch, Titel je nach Fall) | Es gibt keine Zie | 1 | 14d-band-zeichner.js:651 zeichneInhalt; 14d-band-zeichner.js:786 plane |
| 51 | 55-verweise.js:375 | (dynamisch, Titel je nach Fall) | Markierter Text: «, Stelle im Text: «, Stichwort im Verzeichnis | – | 55-verweise.js:390 finde2; 55-verweise.js:495 k |
| 52 | 55-verweise.js:445 | Stichwort umbenennen | Neues Stichwort, Abbrechen, Umbenennen, Schliessen | – | 13f-ebenen.js:231 idAus; 17d-bereich-auswahl.js:269 ebeneZeile |
| 53 | 55-verweise.js:464 | (dynamisch, Titel je nach Fall) | Schliessen | – | 13f-ebenen.js:231 idAus; 17d-bereich-auswahl.js:269 ebeneZeile |
| 54 | 55-verweise.js:487 | Verweise und Links | Im | – | lokal, Aufrufer nicht eindeutig |
| 55 | 55-verweise.js:579 | Bildbeschriftung |  | – | 14d-band-zeichner.js:651 zeichneInhalt; 14d-band-zeichner.js:786 plane |
| 56 | 56-fassung.js:312 | Lehr- und Lernendenfassung | Schliessen, Diese Seite lässt sich nicht zeigen. | – | 56-fassung.js:300 knopfReihe; 56-fassung.js:302 knopfReihe |
| 57 | 56-fassung.js:334 | Vorschau Lehrfassung | Schliessen, Nur Lehrperson, Nur Lernende, Fü | – | 56-fassung.js:308 knopfReihe |
| 58 | 57-bausteine.js:331 | Bausteine | Schliessen | – | lokal, Aufrufer nicht eindeutig |
| 59 | 59-kasten.js:299 | (dynamisch, Titel je nach Fall) | Baustein löschen, Abbrechen, Übernehmen | – | 10d-fluss.js:430 F.verteile; 59-kasten.js:277 r.nummer |
| 60 | 59-lp-einfuegen.js:425 | Baustein einfügen | Abbrechen | – | 59-lp-einfuegen.js:542 seitenFenster; 59-lp-einfuegen.js:680 installiere |
| 61 | 59-lp-einfuegen.js:539 | Neue Seite aus Vorlage | Abbrechen, keine Zone, Beschriftung, Zone, Übernehmen | 3 | 59-lp-einfuegen.js:543 seitenFenster; 59-lp-einfuegen.js:681 installiere |
| 62 | 59-lp-einfuegen.js:553 | Seite im Lernpfad | Beschriftung, Zone, Abbrechen, Übernehmen, Datum | 1 | 59-lp-einfuegen.js:543 seitenFenster; 59-lp-einfuegen.js:681 installiere |
| 63 | 59-lp-einfuegen.js:615 | Teile und Zonen | Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 64 | 60-bilder.js:338 | Alternativtext | Abbrechen, Übernehmen | 1 | 38-barrierefrei.js:403 aktual; 60-bilder.js:613 knopf |
| 65 | 60-bilder.js:383 | Bild zuschneiden | Abbrechen, Zuschneiden | – | 11-seiten.js:3 ?; 17c-bereich-formatvorlagen.js:215 zeichne |
| 66 | 60-bilder.js:629 | Bilder | Schliessen, Bild ersetzen …, Zuschneiden …, Zuschneiden mit Prozentwerten …, Nach links drehen | – | lokal, Aufrufer nicht eindeutig |
| 67 | 61-spruenge.js:128 | Link oder Sprung | Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 68 | 61-spruenge.js:221 | Sprungknopf einfügen | Abbrechen, Einfügen | – | lokal, Aufrufer nicht eindeutig |
| 69 | 61-spruenge.js:307 | Links und Sprünge | Schliessen, Link oder Sprung … | – | lokal, Aufrufer nicht eindeutig |
| 70 | 62-formen.js:737 | Form einfügen | Schliessen | – | 07-dossier.js:353 D.raeumeFussnoten; 07-dossier.js:414 F.fuerExport |
| 71 | 62-formen.js:830 | Form bearbeiten | Abbrechen, Übernehmen | – | 62-formen.js:778 eigenschaften; 62-formen.js:783 eigenschaften |
| 72 | 63-ausrichten.js:150 | Ausrichten und anordnen | Schliessen | – | 14e-band-kontext.js:342 pruefe; 16b-schnellzugriff.js:7 ? |
| 73 | 64-symbole.js:280 | (dynamisch, Titel je nach Fall) |  | – | lokal, Aufrufer nicht eindeutig |
| 74 | 65-schaubild.js:709 | (dynamisch, Titel je nach Fall) |  | – | lokal, Aufrufer nicht eindeutig |
| 75 | 66-folien.js:139 | Folienformat | Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 76 | 66-folien.js:211 | Papierformat | Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 77 | 66-folien.js:305 | Folienlayouts | Layout zurücksetzen, Neue Folie mit diesem Layout, Abbrechen, Auf diese Folie anwenden | 4 | 11b-bogen.js:174 einrichten; 13i-anker.js:167 V.blockAnwenden |
| 78 | 66-folien.js:349 | Foliennummern | Abbrechen, Übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 79 | 67-master.js:141 | (dynamisch, Titel je nach Fall) | Schliessen | 1 | lokal, Aufrufer nicht eindeutig |
| 80 | 67b-musteransicht.js:120 | Muster « | Abbrechen, Anwenden, Musteransicht | 1 | 67b-musteransicht.js:174 bopt; 67b-musteransicht.js:203 bopt |
| 81 | 68-designs.js:123 | Designs | Schliessen | – | lokal, Aufrufer nicht eindeutig |
| 82 | 68-designs.js:203 | Eigene Farben | Abbrechen, Farben anwenden | – | lokal, Aufrufer nicht eindeutig |
| 83 | 68b-vorlagenpakete.js:585 | Vorlagen und Designsysteme | Ein Klick auf eine Karte zei | – | 68b-vorlagenpakete.js:592 hauptKnopf; 68b-vorlagenpakete.js:650 zeichneGalerie |
| 84 | 69-seitenvorlagen.js:117 | Seitenvorlage | Abbrechen, Seite, Neue Seite | – | 11b-bogen.js:174 einrichten; 13i-anker.js:167 V.blockAnwenden |
| 85 | 72-uebergaenge.js:257 | Übergang | Abbrechen, Übernehmen | – | 13c-rahmenstil.js:166 beruehre; 15-schau.js:255 S.uebersicht |
| 86 | 73-animationen.js:423 | Animationen dieser | Schliessen | – | 03-ablage-datei.js:155 folge; 03-ablage-datei.js:180 weiter |
| 87 | 74-medien.js:135 | Video oder Ton einfügen |  | – | 00b-zitat-einfuegen.js:878 einfuegenHtml; 13-objekte.js:1272 mitSeite |
| 88 | 74-medien.js:359 | (dynamisch, Titel je nach Fall) | Abbrechen, Übernehmen, Video oder Ton bearbeiten … | – | 74-medien.js:333 setzeStatus |
| 89 | 75-zeichnen.js:320 | (dynamisch, Titel je nach Fall) | Verwerfen, Behalten | – | 75-zeichnen.js:314 abbau; 77-aufnahme.js:195 beendeTon |
| 90 | 76-handzettel.js:391 | Handzettel | Abbrechen, Als PDF speichern | – | lokal, Aufrufer nicht eindeutig |
| 91 | 77-aufnahme.js:212 | (dynamisch, Titel je nach Fall) | Verwerfen, Behalten | – | 75-zeichnen.js:314 abbau; 77-aufnahme.js:195 beendeTon |
| 92 | 77-aufnahme.js:484 | Aufzeichnen |  | – | lokal, Aufrufer nicht eindeutig |
| 93 | 77-aufnahme.js:498 | Video der Vorführung | Abbrechen, Fenster wählen und starten | – | lokal, Aufrufer nicht eindeutig |
| 94 | 78-schwebe.js:430 | Laserpunkt und Stift über dem Bildschirm | Abbrechen, Starten | – | 78-schwebe.js:439 dialogLaser |
| 95 | 80-pruefregeln.js:667 | Prüfregeln | Schliessen, Sollzeit, Seite, Je Seite:, Sol | 1 | lokal, Aufrufer nicht eindeutig |
| 96 | 80-pruefregeln.js:704 | Zeitbilanz | Schliessen, Sollzeit übernehmen, Schreibe oben eine Zeile je Lernziel., Noch keine Lernziele eingegeben., Nich… | 1 | lokal, Aufrufer nicht eindeutig |
| 97 | 80-pruefregeln.js:758 | Lernziele-Abdeckung | Schliessen, Lernziele übernehmen | – | lokal, Aufrufer nicht eindeutig |
| 98 | 81-stilsuche.js:275 | Stilsuche |  | – | 12-text.js:394 zahlFeld; 12-text.js:401 zahlFeldLeer |
| 99 | 82-autotext.js:190 | AutoText |  | – | lokal, Aufrufer nicht eindeutig |
| 100 | 84-diagramme.js:538 | (dynamisch, Titel je nach Fall) |  | – | lokal, Aufrufer nicht eindeutig |
| 101 | 84b-mermaid.js:493 | (dynamisch, Titel je nach Fall) |  | – | lokal, Aufrufer nicht eindeutig |
| 102 | 85-formeln.js:211 | (dynamisch, Titel je nach Fall) |  | – | lokal, Aufrufer nicht eindeutig |
| 103 | 88-sprache.js:94 | Lesbarkeit |  | – | lokal, Aufrufer nicht eindeutig |
| 104 | 88-sprache.js:121 | Trennstellen |  | – | 88-sprache.js:133 zeigeTrennung; 88-sprache.js:134 zeigeTrennung |
| 105 | 88-sprache.js:245 | Autokorrektur |  | – | 59-lp-suchen.js:7 ?; 81-stilsuche.js:9 ? |
| 106 | 89-sprache-rechtschreibung.js:334 | Rechtschreibung | Schliessen, Es gibt keine unbekannten Wörter mehr., Alle unbekannten Wörter sind erledigt. | 1 | 31-vault-suche.js:902 kn; 89-sprache-rechtschreibung.js:364 zeichne |
| 107 | 89-sprache-rechtschreibung.js:389 | Eigene Wörter | Schliessen | – | 89-sprache-rechtschreibung.js:387 hinzu |
| 108 | 89-sprache-rechtschreibung.js:451 | Prüfsprache | Deutsch (Schweiz) | – | lokal, Aufrufer nicht eindeutig |
| 109 | 90-hilfe-adapter.js:138 | (dynamisch, Titel je nach Fall) | Abbrechen, An Claude senden | – | 90-hilfe-adapter.js:5 ?; 90-hilfe-adapter.js:93 H.liesJson |
| 110 | 90-hilfe-adapter.js:299 | Claude-Hilfen |  | – | lokal, Aufrufer nicht eindeutig |
| 111 | 92-hilfe.js:139 | Grammatik: | Schliessen | – | lokal, Aufrufer nicht eindeutig |
| 112 | 92-hilfe.js:243 | Synonyme für « | Schliessen, Alle Absätze sind erledigt. | – | lokal, Aufrufer nicht eindeutig |
| 113 | 92-hilfe.js:294 | Übersetzung: |  | – | 00-kern.js:561 LW.aendern; 00-kern.js:599 schritt |
| 114 | 92-hilfe.js:343 | Übersetzen | In welche Sprache?, Abbrechen, Weiter | – | 00-kern.js:561 LW.aendern; 00-kern.js:599 schritt |
| 115 | 92-hilfe.js:385 | Kontext für Claude | Schliessen | – | 92-hilfe.js:402 fertig; 92-hilfe.js:403 fertig |
| 116 | 92-hilfe.js:457 | Änderungen von Claude: | Schliessen, F | 1 | lokal, Aufrufer nicht eindeutig |
| 117 | 92-hilfe.js:473 | Änderungen von Claude prüfen | Abb | – | lokal, Aufrufer nicht eindeutig |
| 118 | 93-vergleich.js:704 | Vergleichen mit … |  | 3 | 93-vergleich.js:697 zeigen |
| 119 | 93-vergleich.js:737 | Vergleichen mit … | Abbrechen, Vergleichen | – | 58-werkzeugleiste.js:548 bauGriff; 58-werkzeugleiste.js:549 bauGriff |
| 120 | 93-vergleich.js:868 | Vergleich | Als neues Dokument sichern, Öffnen, Schliessen | – | 15-schau.js:214 S.geheZuSeite; 15-schau.js:222 S.folge |
| 121 | 94-sonderzeichen.js:106 | Sonderzeichen | Sch | – | lokal, Aufrufer nicht eindeutig |
| 122 | 97-schutz.js:151 | Dokument schützen | Was ist erlaub | – | lokal, Aufrufer nicht eindeutig |
| 123 | 97-schutz.js:188 | Schutz aufheben | Kennwort, Es ist kein Kennwort gesetzt., Abbrechen, Schutz aufheben | – | 97-schutz.js:219 dialogAufheben |
| 124 | 98b-material.js:955 | Material |  | – | 10-editor.js:788 E.ueberlaufFertig; 10-editor.js:797 E.ueberlaufFertig |

Hinweis: Nicht jeder Dialog ist in dieser Tabelle als eigene Zeile. Die Spalte «Knöpfe und Texte» ist grob; Textstücke aus dem Code sind dabei (z. B. Hinweistexte).

## 2. Kontextmenüs (Rechtsklick, Knopf-Menüs)

Zentrale Funktion: `ui.menu(x, y, eintraege, opt)` in `src/js/02-ui.js:469`. Einträge sind `{text, kuerzel, gesperrt, aktion}` oder `'trenner'`. **gelesen.** Insgesamt 32 Aufrufstellen (`ui.menu`), dazu Schalter-Menüs über `menuAn`.

| Wo | Auslöser | Code (gelesen) | Einträge |
|---|---|---|---|
| Text im Textrahmen | Rechtsklick auf Text | `17-panel.js:569-591` (`textMenu`) | Ausschneiden ⌘X, Kopieren ⌘C, Fett ⌘B, Textmarker, Textmarker entfernen, Aufzählung, Nummerierung; dann Module über `E.kontextEintraege` (z. B. `98-wellen.js:240`, `56-fassung.js:352`, `92-hilfe.js:551`, `12b-autofit.js:217`); zuletzt bis 7 Formatvorlagen «Formatvorlage: …» (`vorlage.setzen`) |
| Rahmen/Objekt | Rechtsklick auf Rahmen | `13-objekte.js:1067-1093` (`beiKontext`, `O.menue`) | Duplizieren; Ebene: Ganz nach vorn, Eine Ebene nach vorn/hinten, Ganz nach hinten; Lage und Grösse …; Rahmen gestalten … (nur Text/Bild); Gestaltung kopieren; Gestaltung einfügen; Einträge aus `O.kontext` (u. a. `13e-umfluss.js`) |
| Leere Seitenfläche | Rechtsklick auf Seite | `13-objekte.js:1078` | Einfügen, Alles wählen, Entsperren |
| Seitenkarte (Seitenliste) | Rechtsklick oder «⋯» | `11-seiten.js:290-300` (`seitenMenu`) | Neue Seite danach; Duplizieren; Nach oben ⌥↑; Nach unten; Löschen. Bei Mehrfachauswahl: Layout für n Folien (nur Präsentation); n Seiten löschen; Auswahl aufheben |
| Dokumentkarte (Start) | «⋯» an der Karte | `16-rahmen.js:404-411` | Öffnen; Kopie anlegen; Umbenennen; Löschen |
| Bibliothekskarte | «Mehr» an der Karte | `41-bibliothek-plus.js:171-187` | Öffnen; Kopie anlegen; Kopie für neue Klasse …; Lernsituation setzen …; Klasse setzen …; Umbenennen; In den Papierkorb |
| Vorführung | Rechtsklick auf Folie | `15-schau.js:304` | Bildschirm schwarz/weiss (Folie wieder zeigen); Ansicht wechseln; Module; Vorführung beenden (Esc) |
| Reiter im Panel | Rechtsklick auf Reiter | `17-panel.js:296-305` | Oben anzeigen; Unten andocken bzw. Unten schliessen; Bereich zuklappen |
| Hilfe-Menü (Kopfzeile) | Knopf «Befehle suchen»/Hilfe | `16-rahmen.js:627` | Tastenkürzel; Befehle suchen; Funktionsverzeichnis; Wo wird gespeichert? (öffnet Dialog `16-rahmen.js:632`) |
| Ausrichten (Mehrfachauswahl) | Rechtsklick / Befehl | `63-ausrichten.js:103-107` | Ausrichten an …; Lage und Grösse …; Genau |
| Symbol im Dokument | Rechtsklick auf Symbol | `64-symbole.js:348` | Symbol ändern …; Symbol löschen |
| Kommentar | Knopf im Kommentarbereich | `96-kommentare.js:809` | Neuer Kommentar; Nächster Kommentar; Vorheriger Kommentar |
| Textumbruch (Objekt) | Band/Rechtsklick | `13e-umfluss.js:337` | Titel «Textumbruch»; u. a. Mit Text in Zeile |
| Tabelle: Ampel/Stil | Knopf in Tabellen-Band | `30-tabellen.js:561, 594, 630` | Stilliste; Ampel-Reihe mit «Ohne Ampel» |
| Schnellzugriff | Knopf | `16b-schnellzugriff.js:99, 129` | Auf Standard zurücksetzen; Anpassen (Liste dynamisch) |
| Baustein-Arten (Lernpfad) | Knopf | `59-kasten.js:207` | Liste aus den Bausteinarten (dynamisch) |
| AutoText | Knopf | `82-autotext.js:137` | Katalog der Bausteine (dynamisch) |
| Menüband-Gruppen (Band) | Knopf-Menüs | `14-band.js` (u. a. Zeilen, Farbe, Ausrichtung, Fassung, Tabellenstil, Ampel); `14d-band-zeichner.js:85`; `14g-band-ueberlauf.js:224, 272` | je nach Knopf; teils dynamisch |
| Werkzeugknopf | Rechtsklick | `58-werkzeugleiste.js:245` | Eintrag nicht vollständig gelesen |
| Bilder | Rechtsklick/Doppelklick | `60-bilder.js:652` | Eintrag nicht vollständig gelesen; Bild-Dialog «Bilder» (`60-bilder.js:629`) hat Bild ersetzen, Zuschneiden, Zuschneiden mit Prozentwerten, Nach links drehen |
| Rechtschreib-Vorschläge | Rechtsklick auf Wellenlinie | `98-wellen.js:240-261` | Vorschläge (ergänzen das Textmenü) |

## 3. Befehle (befehle.json, 375 Einträge)

Alle 375 IDs sind eindeutig. **gelesen.** Gruppiert nach Präfix der ID (Anzahl):

- objekt 28, text 22, tabelle 16, ausrichten 16, uebergang 14, bild 13, animation 12, seite 11, vorlage 9, ebene 9, rahmen 8, lp 8, sprache 8, umfluss 7, export 7, hilfe 7, felder 6, bearbeiten 5, objektformat 5, dokument 5, app 5, kasten 5, muster 5, kommentar 5
- liste 4, nummerierung 4, schau 4, projekt 4, fassung 4, folien 4
- fluss 3, absatz 3, kette 3, hilfslinie 3, hilfslinien 3, raster 3, vault 3, import 3, fussnote 3, design 3, pruefregeln 3, symbol 3, schaubild 3
- je 2: ablage, grundlinie, zoom, bibliothek, beamer, verzeichnis, form, master, vorlagenpaket, referent, medium, aufnahme, schwebe, autotext, diagramm, mermaid, formel, vorlesen
- je 1: seiten, zeichenvorlage, vorlagen, format, textrahmen, band, formatvorlagen, auswahlbereich, verlauf, befehlsfeld, suchen, zaehlen, fassungen, serie, barrierefrei, pdfwerkstatt, kopffuss, fussnoten, navigation, verweise, link, verweis, stichwort, stichworte, bausteine, baustein, ansicht, sprungknopf, spruenge, seitenvorlage, notizen, zeichnen, handzettel, lineal, stilsuche, vergleich, sonderzeichen, schutz, material, symbole

Hinweis: Die Präfixe `seiten` (1) und `seite` (11), `vorlage` (9) und `vorlagen` (1), `hilfslinie` (3) und `hilfslinien` (3), `stichwort` und `stichworte`, `verweis` und `verweise` sind gleichartig getrennt. Das fällt bei einer Bereinigung auf.

### Befehle mit Tastenkürzel (36, aus `befehle.json`, Feld `taste`)

| Befehl | Titel | Taste |
|---|---|---|
| seite.hoch | Seite nach oben | ⌥↑ |
| seite.runter | Seite nach unten | ⌥↓ |
| text.fett | Fett | ⌘B |
| text.kursiv | Kursiv | ⌘I |
| text.unterstrichen | Unterstrichen | ⌘U |
| liste.einruecken | Liste einrücken | Tab |
| liste.ausruecken | Liste ausrücken | ⇧Tab |
| bearbeiten.ausschneiden | Ausschneiden | ⌘X |
| bearbeiten.kopieren | Kopieren | ⌘C |
| bearbeiten.einfuegen | Einfügen | ⌘V |
| bearbeiten.rueckgaengig | Rückgängig | ⌘Z |
| bearbeiten.wiederholen | Wiederholen | ⇧⌘Z |
| objekt.waehlen | Rahmen wählen (verschieben, Grösse) | Esc |
| objekt.duplizieren | Objekt duplizieren | ⌘D |
| objekt.gruppieren | Objekte gruppieren | ⌘G |
| objekt.gruppe-aufheben | Gruppierung aufheben | ⇧⌘G |
| objekt.sperren | Objekt sperren | ⌘L |
| objekt.entsperren | Objekt entsperren (ohne Auswahl: alle der Seite) | ⌥⌘L |
| objekt.kopieren | Objekt kopieren | ⌘C |
| objekt.ausschneiden | Objekt ausschneiden | ⌘X |
| objekt.einfuegen | Objekt einfügen (aus der Objekt-Ablage) | ⌘V |
| objekt.einfuegen-original | Objekt an Originalposition einfügen | ⇧⌥⌘V |
| objekt.alles-waehlen | Alles auf der Seite wählen | ⌘A |
| schau.start | Vorführen: von Anfang an | F5 |
| schau.start-aktuell | Vorführen: ab dieser Folie | ⇧F5 |
| befehlsfeld | Befehle und Suche | ⌘K |
| app.drucken | Drucken | ⌘P |
| suchen.oeffnen | Suchen und Ersetzen | ⌘F |
| lp.baustein.hoch | Baustein nach oben | ⌥⇧↑ |
| lp.baustein.runter | Baustein nach unten | ⌥⇧↓ |
| lp.baustein.duplizieren | Baustein duplizieren | ⇧⌘D |
| lp.baustein.loeschen | Baustein löschen | ⇧⌘⌫ |
| ansicht.absatzmarken | Absatzmarken ein- oder ausblenden | ⌘8 |
| autotext.einfuegen | AutoText einfügen | F3 |
| vorlesen.stopp | Vorlesen beenden | Esc |
| kommentar.neu | Neuer Kommentar | Ctrl+Alt+M |

**Auffällig (gelesen):** Dieselbe Taste hat zwei Befehle:
- ⌘C: `bearbeiten.kopieren` und `objekt.kopieren`
- ⌘X: `bearbeiten.ausschneiden` und `objekt.ausschneiden`
- ⌘V: `bearbeiten.einfuegen` und `objekt.einfuegen`
- Esc: `objekt.waehlen` und `vorlesen.stopp`

Ob die Objekt-Befehle nur bei gewähltem Rahmen greifen, ist **vermutet** und müsste im Code (`objekt.kopieren` u. a.) bestätigt werden.

### Befehle mit gleichem oder fast gleichem Titel

Gleicher Titel (**gelesen**):
- «Abweichungen löschen»: `vorlage.abweichungen-loeschen` und `objektformat.abweichungenLoeschen`
- «Zeilenabstand der Formatvorlage»: `vorlage.zeilenhoehe` und `text.zeilenabstand-vorlage`

Fast gleich (Titel mit ähnlichen Wörtern, Ähnlichkeit ≥ 0.8; **gelesen**). Die Liste ist eine Auswahl, alle 86 Paare (≥ 0.5) stehen in `/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/knoepfe/aehnliche-titel.tsv`:

| Befehl A | Titel A | Befehl B | Titel B |
|---|---|---|---|
| objekt.vor | Eine Ebene nach vorn | ebene.hoch | Ebene nach vorn |
| objekt.zurueck | Eine Ebene nach hinten | ebene.runter | Ebene nach hinten |
| text.schrift | Schriftart des markierten Textes | text.farbe | Schriftfarbe des markierten Textes |
| text.groesse | Schriftgrösse des markierten Textes | text.farbe | Schriftfarbe des markierten Textes |
| vorlage.schrift | Schriftart der Formatvorlage | vorlage.farbe | Schriftfarbe der Formatvorlage |
| vorlage.groesse | Schriftgrösse der Formatvorlage | vorlage.farbe | Schriftfarbe der Formatvorlage |
| tabelle.sortieren-auf | Sortieren aufsteigend | tabelle.sortieren-ab | Sortieren absteigend |
| ausrichten.gleich-hoehe | Gleiche Höhe (wie das zuerst gewählte) | ausrichten.gleich-groesse | Gleiche Grösse (wie das zuerst gewählte) |
| ausrichten.gleich-breite | Gleiche Breite (wie das zuerst gewählte) | ausrichten.gleich-groesse | Gleiche Grösse (wie das zuerst gewählte) |
| ausrichten.verteilen-h | Waagrecht gleichmässig verteilen | ausrichten.verteilen-v | Senkrecht gleichmässig verteilen |
| ausrichten.mitte | Waagrecht mittig ausrichten | ausrichten.zentrum | Senkrecht mittig ausrichten |
| tabelle.zeile-oben | Zeile darüber einfügen | tabelle.zeile-unten | Zeile darunter einfügen |
| tabelle.spalte-links | Spalte links einfügen | tabelle.spalte-rechts | Spalte rechts einfügen |
| animation.effekt.einfliegen | Animation: Einfliegen | animation.effekt.hinausfliegen | Animation: Hinausfliegen |
| animation.effekt.einblenden | Animation: Einblenden | animation.effekt.ausblenden | Animation: Ausblenden |
| uebergang.art.schieben | Übergang: Schieben | uebergang.art.wischen | Übergang: Wischen |
| ebene.sichtbar | Ebene ein- oder ausblenden | lineal.zeigen | Lineal ein- oder ausblenden |
| raster.zeigen | Raster anzeigen oder ausblenden | grundlinie.zeigen | Grundlinienraster anzeigen oder ausblenden |
| ebene.sperren | Ebene sperren oder entsperren | hilfslinien.sperren | Hilfslinien sperren oder entsperren |
| symbol.farbenNachfuehren | Symbolfarben ans Design anpassen | schaubild.farbenNachfuehren | Schaubildfarben ans Design anpassen |
| fluss.einschalten | Textfluss einschalten | fluss.ausschalten | Textfluss ausschalten |
| lp.baustein.hoch | Baustein nach oben | lp.baustein.runter | Baustein nach unten |
| diagramm.bearbeiten | Diagramm bearbeiten | mermaid.bearbeiten | Diagramm aus Text bearbeiten |
| kasten.einfuegen | Baustein einfügen | lp.baustein.einfuegen | Baustein einfügen (Lernpfad) |
| kasten.einfuegen-kopie | Kopierten Baustein einfügen | lp.baustein.einfuegen | Baustein einfügen (Lernpfad) |
| bearbeiten.ausschneiden | Ausschneiden | objekt.ausschneiden | Objekt ausschneiden |
| bearbeiten.kopieren | Kopieren | objekt.kopieren | Objekt kopieren |
| export.pdf | Als PDF speichern | export.broschuere | Als Broschüre speichern (PDF) |
| export.pdf | Als PDF speichern | export.pdf-doppelseiten | Als Doppelseiten speichern (PDF) |
| projekt.speichern | Projektdatei speichern | projekt.speichern-geschuetzt | Projektdatei mit Kennwort verschlüsselt speichern |
| hilfe.schalter | Claude-Hilfen ein- oder ausschalten | hilfe.fenster | Claude-Hilfen |
| import.docx | Word-Datei übernehmen | import.pptx | PowerPoint-Datei übernehmen |

Die Paare mit gleicher Wortwahl (Schrift/Farbe/Grösse, Gleiche Höhe/Breite, Oben/Unten) sind verschiedene Funktionen mit ähnlichem Titel. Ob einer ein echter Doppelbefehl ist, ist **vermutet** und müsste je Paar geprüft werden.

## 4. Suchen und Finden

| Suche | Was wird durchsucht | Feld / Knopf | Tastenkürzel | Befehl, Datei |
|---|---|---|---|---|
| Suchen und Ersetzen | Text, Tabellen, Lernpfad-Bausteine im offenen Dokument | Leiste oben rechts, Feld «Suchen» (`32-suchen.js:311`); Vorheriger/Nächster Treffer; Alle ersetzen | ⌘F; Enter nächster, ⇧Enter vorheriger (`32-suchen.js:331`) | `suchen.oeffnen`, `32-suchen.js:338`; Lernpfad-Backend `59-lp-suchen.js` |
| Befehle, Funktionen, Seiten (Befehlsfeld) | Befehle, Seiten, Funktionen, Formen, Bandreiter | Feld «Befehl, Funktion oder Seite suchen» (`18-befehlsfeld.js:140`); Kopfknopf «Befehle suchen» (`16-rahmen.js:169`) | ⌘K | `befehlsfeld`, `18-befehlsfeld.js:219` |
| Navigation: Reiter Suchen (links) | Text im Dokument, Trefferliste mit Kontext | Feld «Im Dokument suchen» (`54b-navigation-suchen.js:78`); Weiter/Zurück, Ersetzen, Alle ersetzen | kein eigenes (⌘F öffnet das Suchen-Fenster; bei offener Navigation den Reiter, `32-suchen.js:345`) | `navigation.zeigen`, `54-navigation.js:79` |
| Gliederung (Überschriften) | nur Überschriften | Feld «Überschriften suchen» (`54-navigation.js:21`); Esc leert das Feld (`:34`) | kein | `navigation.zeigen` |
| Symbole | Symbolnamen und Stichwörter (vereinfacht, ä=a) | Feld «Suchen, zum Beispiel «Haus» oder «Uhr»» (`64-symbole.js:174`) im Dialog Symbol einfügen | kein | `symbol.einfuegen`, `symbole.zeigen` |
| Material (Fotos, Icons, Formen, Web) | Namen und Suchwörter, auch englisch; Kategorie | Feld «Suchen, z. B. Haus, Hund, Pfeil» (`98b-material.js:938`) | kein | `material.zeigen`, `98b-material.js:1546` |
| Formen | Formnamen, Gruppe, Stichwörter | Feld «Form suchen …» (`62-formen.js:688`) im Dialog Form einfügen | kein | `62-formen.js` (Dialog `:737`) |
| Sonderzeichen | Name, Gruppe oder Codepunkt | Feld «Suchen (Name, Gruppe oder Codepunkt)» (`94-sonderzeichen.js:70`); Enter fügt das erste ein (`:103`) | kein | `sonderzeichen.zeigen` |
| Bibliothek | Dokumente der Bibliothek, mit Filtern | Feld «In der Bibliothek suchen» (`41-bibliothek-plus.js:278`); Fallback in `16-rahmen.js:456` | kein | `bibliothek.*` |
| Vault-Suche (Obsidian, nur Mac) | Volltext in drei Vaults, nur lesend | Feld «Suchen …» im Reiter Vaults rechts (`31-vault-suche.js:868`, `17-panel.js:258`) | kein | `vault.suche`, `31-vault-suche.js:914` |
| PDF-Werkstatt | Text im PDF | Feld «Im PDF suchen» (`43-pdfwerkstatt.js:117`) | kein | `pdfwerkstatt.zeigen`, `43-pdfwerkstatt.js:404` |
| Funktionsverzeichnis | Funktionen | Feld «Suchen» (`50-funktionen.js:114`) | kein | Befehl nicht geprüft |
| Bausteine (Lernpfad) | Bausteine | Feld «Bausteine suchen» (`57-bausteine.js:264`) | kein | `bausteine.zeigen`, `57-bausteine.js:343` |
| Ziel wählen (Verweise) | Überschriften und beschriftete Abbildungen | Feld «Ziel suchen …» (`55-verweise.js:72`) | kein | Dialog Querverweis `55-verweise.js:312` |
| Stilsuche | keine Suchleiste: prüft ß, gerade Anführungszeichen, doppelte Leerzeichen, verborgene Zeichen, Du-Form; Arten als Kästchen | Dialog (`81-stilsuche.js:275`) | kein | `stilsuche.zeigen`, `81-stilsuche.js:222` |
| Synonyme (mit Claude) | Wort aus dem Text | Dialog «Synonyme für …» (`92-hilfe.js:243`) | kein | `hilfe.synonyme` |

Anmerkung: Das ⌘K-Befehlsfeld, das Suchen-Fenster (⌘F) und der Navigations-Reiter «Suchen» sind drei Wege zur Suche im Dokument. Dazu kommt der Kopfknopf «Befehle suchen» als Einstieg zum Befehlsfeld. Die Suche im Dokument nutzt laut `54b-navigation-suchen.js:2` dieselbe Logik (`LW.suchen`), keine zweite Suche.

## 5. Zusammenfassung

- 124 `ui.dialog`-Aufrufe in rund 69 Dateien; davon 62 ohne eindeutig gelesenen Aufrufer (lokale Funktionen).
- 32 `ui.menu`-Aufrufe; die wichtigsten Kontextmenüs (Text, Rahmen, Seitenkarte, Dokument-/Bibliothekskarte, Vorführung, Reiter) sind oben gelesen.
- 375 Befehle, 36 mit Tastenkürzel; 4 Tasten mehrfach belegt (⌘C, ⌘X, ⌘V, Esc).
- 2 gleiche Titel, 27 fast gleiche Titel mit Ähnlichkeit ≥ 0.8 (86 Paare ≥ 0.5 in `aehnliche-titel.tsv`).
- 15 Suchfelder, 1 Suchen-Fenster (⌘F), 1 Befehlsfeld (⌘K).
