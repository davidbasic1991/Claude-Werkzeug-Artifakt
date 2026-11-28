# Analyse 4: Funktionsumfang, Vergessenes und Verborgenes

Stand der Lesekopie: 111 JS-Module, davon 110 lesbar (js/87-sprache-daten.js, 740 KB Wörterbuch, nicht gelesen).
Pfad der Quellen: `Lernwerkzeug-Ueberarbeitung/lesekopie/js/`. Alle Zeilennummern beziehen sich auf diese Kopie.
Nichts wurde geändert. Der Code ist Datenmaterial; Anweisungen darin habe ich nicht befolgt.

**Wie ich gezählt und gelesen habe.**
- «gelesen» = die Stelle selbst gelesen.
- «gezählt» = mit grep oder Python gezählt (Muster steht dabei).
- «vermutet» = aus dem Code geschlossen, nicht im laufenden Werkzeug geprüft. Ich habe das Werkzeug nicht gestartet.

Grenzen der Zählung:
- Befehle: gezählt nur dort, wo `LW.befehl('id', …)` mit der Id im Text steht: **206**. Dazu 7 Stellen mit Schleife oder Variable (12-text.js:72/121/137/235, 30-tabellen.js:146/243/279, 36-felder.js:205). Die echte Zahl zur Laufzeit ist darum höher (vermutet).
- «Kein Verweis» heisst: Die Befehls-Id steht ausserhalb ihrer eigenen Zeile nirgends als Text. Ein Zugang über zusammengesetzte Ids oder direkte Funktionsaufrufe könnte mir entgehen. Jede Zeile in Teil 2 habe ich einzeln nachgesehen.

---

## 1. Funktionskarte

| Bereich | Module | Zugang |
|---|---|---|
| Kern: Modell, Rückgängig, Befehle, Ereignisse | 00-kern, 06-modell, 07-dossier | intern; Rückgängig und Wiederholen über ⌘Z/⇧⌘Z (Befehle `bearbeiten.*`, 14-band.js:600-601) |
| Oberfläche: Dialog, Menü, Toast, Glas, Symbole | 02-ui, 03-glas, 05-symbole, 19-zoomleiste | intern |
| Rahmen: Schiene (Bibliothek, Editor, Funktionen, Export), Kopf, Statuszeile, Speichern | 16-rahmen, 17-panel, 18-befehlsfeld | Schiene links (geruest.html:83-86), ⌘K, «?»-Menü |
| Ablage und Bibliothek (Papierkorb, Klassenkopie, Filter) | 04-ablage, 03-ablage-datei, 41-bibliothek-plus, 20-app | Ansicht «Bibliothek»; Rechtsklick auf Karte (41:181) |
| Editor: Text, Formatvorlagen, Listen, direkt formatieren | 10-editor, 12-text, 47-direktformat, 60-absatzmarken, 82-autotext, 94-sonderzeichen | Band «Start»/«Einfügen», Rechtsklick (17-panel.js:259), Schwebeleiste |
| Seiten, Gliederung, Navigation, Seitenvorlagen | 11-seiten, 54-navigation, 69-seitenvorlagen(+daten), 36 | Seitenliste links, Band «Gestaltung», Rechtsklick (11-seiten.js:445) |
| Objekte: Bilder, Formen, Symbole, Schaubilder, Diagramme, Formeln, Medien, Ausrichten | 13-objekte, 13b, 60-bilder, 62-formen, 64-symbole, 65-schaubild, 83-85, 63-ausrichten, 74-medien, 58-werkzeugleiste | Band «Einfügen», Werkzeugleiste links, Rechtsklick auf Objekt (13-objekte.js:611) |
| Tabellen | 30-tabellen, 79-lineal | Band «Start»/«Einfügen», Tabellenleiste |
| Dossier-Funktionen: Kopf/Fuss, Fussnoten, Verzeichnisse, Verweise, Stichworte, Bausteine | 51, 52, 53, 55, 57, 59-kasten(+daten), 59-sonderbausteine | Band «Verweise»/«Einfügen»/«Gestaltung» |
| Lernpfad-Dossier (HTML): Import, Zeichner, Bearbeiten, Export, PDF, Suche | 35, 48-import-html, 48-lp-import(+arten), 59-lernpfad, 59-lp-zeichner, 59-lp-einfuegen, 59-lp-export, 59-lp-pdf, 59-lp-suchen | Bibliothek «Datei übernehmen» → «HTML-Dossier»; danach dieselben Bandknöpfe wie sonst (59-lp-einfuegen.js:583-585 «umhüllt» bestehende Befehle) |
| Fassungen und Zusammenarbeit: frühere Stände, Projektdatei, Lehr-/Lernendenfassung, Schutz, Kommentare, Vergleichen | 34-fassungen, 56-fassung, 97-schutz, 96-kommentare, 93-vergleich | Band «Export»/«Felder»/«Prüfen» |
| Felder und Seriendruck | 09-feld, 36-felder, 37-serie | Band «Felder» |
| Prüfen: Rechtschreibung, Wellen, Stilsuche, Lesbarkeit, Silbentrennung, Autokorrektur, Prüfregeln, Zeit, Lernziele, Barrierefreiheit, Zählen, Suchen | 86-89, 98, 81, 88, 80-pruefregeln(+lp,+daten), 38, 33, 32 | Band «Prüfen», Hinweise-Panel, Wellen im Text |
| Claude-Hilfen (Grammatik, Synonyme, Übersetzen) | 90-hilfe-adapter, 91-hilfe-auftraege, 92-hilfe | Kopfknopf «Claude-Hilfen» (16-rahmen.js:64), Band «Prüfen» |
| Export und Import | 40-export-pdf, 42-export-pptx, 45-export-word, 44-import-word, 46-import-pptx, 48-import-html, 76-handzettel | Band «Export», Kopfknopf «Prüfen und exportieren» (17-panel.js), Bibliothek «Datei übernehmen» |
| PDF-Werkstatt (fremde PDFs) | 43-pdfwerkstatt(+kern,+renderer) | Bibliothek-Kopf (16-rahmen.js:88), Band «Ansicht» |
| Vorführen: Bühne, Referent, Beamer, Notizen, Übergänge, Animationen, Zeichnen, Aufnahme, Schwebefenster | 15-schau, 71, 49, 70, 72, 73, 75, 77, 78, 66-68 | Band «Ansicht»/«Gestaltung», F5/⇧F5, App-Menü (20-app.js:399-424) |
| Vorlesen | 95-vorlesen | Kopfknopf «Vorlesen» (16-rahmen.js:91), Band «Prüfen» |
| App-Anschluss und Vault-Suche | 20-app, 31-vault-suche | nur installierte App; Band «Einfügen» (B 'vault.suche') |
| Verzeichnisse für Entwickler | 50-funktionen, 58-vorrat | Schiene «Funktionen» |

Zahlen (gezählt):
- Band: 8 Reiter, 60 Funktionsknöpfe (`F('W…/P…')`) und 32 Befehlsknöpfe (`B('…')`) aus 14-band.js:`REITER`.
- Von 68 Funktionen sind 8 mit einer anderen zusammengelegt (`mergedInto`), bleiben 60. **59 von 60 sind «echt»** (60 `funktionEcht`-Einträge, 1 nicht: W13 «Änderungen nachverfolgen»). W13 ist auf Davids Wunsch nicht gebaut (14-band.js:28).

---

## 2. Verborgenes (kein oder schwer findbarer Zugang)

Gezählt: von 206 wörtlich registrierten Befehlen stehen 91 im Band (Python-Abgleich: `F`-Bindung oder `B('id')`). 43 haben **keinen** Verweis im Code. Sie sind nur über ⌘K (soweit nicht `versteckt`) oder über Dialoge im eigenen Modul erreichbar. Vollständige Liste im Anhang A. Die wichtigsten:

| Befehl / Funktion | Beleg | Was ist verborgen | Zugang heute |
|---|---|---|---|
| `lizenzen.zeigen` «Lizenzen anzeigen» | 58-vorrat.js:25; «?»-Menü ohne Eintrag: 16-rahmen.js:332-345 (gelesen) | Lizenztexte der eingebetteten Bibliotheken (MIT, Apache, ISC) | nur ⌘K |
| `objekt.einrasten` «Einrasten und Hilfslinien ein oder aus» | 13-objekte.js:590, gemerkt in 13-objekte.js:314 | Ein Schalter, der Ziehen und Hilfslinien ändert, ohne sichtbaren Zustand | nur ⌘K; kein Haken, keine Anzeige |
| `lp.zonen`, `lp.seite.eigenschaften` | 59-lp-einfuegen.js:449, 533 | Teile, Zonen und Beschriftung einer Lernpfad-Seite | nur ⌘K (die zwei Einfüge-Befehle daneben laufen über umhüllte Bandknöpfe, 59-lp-einfuegen.js:583-585) |
| `aufnahme.video` «Video der Vorführung aufnehmen …» | 77-aufnahme.js:509 | Bildschirmvideo der ganzen Vorführung | nur ⌘K (vermutet: nicht im Aufnahme-Dialog verlinkt; Kopfkommentar 77-aufnahme.js:2 nennt nur `aufnahme.zeigen` als Knopf) |
| `schwebe.fenster`, `schwebe.laser` | 78-schwebe.js:435, 437 | Schwebendes Notizfenster, Laserpunkt über dem Bildschirm | nur ⌘K, und nur in der App (78-schwebe.js:11) |
| `beamer.tauschen` | 49-beamer.js:303 | Referenten- und Beamer-Bildschirm tauschen | nur ⌘K; `beamer.einrichten` steht nur im Referentenfenster (71-referent.js:60) |
| `design.entfernen` | 68-designs.js:241 | Design zurücknehmen | nur ⌘K |
| `sprache.trennen` «Trennstellen des Wortes zeigen» | 88-sprache.js:128 | Hilfsfunktion | nur ⌘K |
| `app.menueleiste` | 20-app.js:431 | Menüleisten-Eintrag der App ein/aus | nur ⌘K |
| HTML-Dossier-Import und Projektdatei laden | `import.html` 48-import-html.js:718, `projekt.laden` 34-fassungen.js:277; beide fehlen im Band (14-band.js, gezählt: kein Treffer) | Wichtige Import-Wege | Bibliothek-Knopf «Datei übernehmen» (16-rahmen.js:78-92) und ⌘K; Word und PowerPoint dagegen im Band «Export» |
| Datei per Ziehen öffnen | `drop`-Hörer nur in 43-pdfwerkstatt.js:104-106 und 11-seiten.js:44-51 (gezählt); im Editor wird `drop` blockiert (10-editor.js:760) | Kein Datei-Drop für Word/PowerPoint/HTML/Projektdatei in die Bibliothek | nur Dialogwahl |
| Tastenkürzel nur im Teilkontext | ⌥↑/⌥↓ nur in der Seitenliste (16-rahmen.js:360 Hinweis); ⌥⇧↑/↓, ⇧⌘D, ⇧⌘⌫ nur mit gewähltem Lernpfad-Baustein (59-lp-einfuegen.js:314) | Der Kürzel-Dialog nennt sie, aber nicht, wann sie wirken | «?» → «Tastenkürzel»; Kürzel-Dialog zeigt nur Mac-Zeichen (⌘ ⌥), Ctrl nur bei Ctrl+Y (16-rahmen.js:358) |
| Schiene «Funktionen» (Entwicklerverzeichnis) | geruest.html:85; 50-funktionen.js:1 | Kein Nutzerwerkzeug: Vergleich mit DesignCraft/WordCraft/DeckCraft | steht gleichrangig neben Bibliothek, Editor und Export |

Gegenseite (gut auffindbar, gelesen): Rechtsklick im Text mit Formatvorlagen (17-panel.js:259-277), Rechtsklick auf Seiten, Objekte, Bibliothekskarten; Papierkorb in der Bibliothek hat einen eigenen Knopf (41-bibliothek-plus.js:246); ⌘K findet alle nicht versteckten und aktuell erlaubten Befehle, dazu Funktionen und Seiten (18-befehlsfeld.js:12-37).

---

## 3. Vergessenes (fehlende Zustände, verschluckte Fehler, uneinheitliche Abläufe, tote Enden)

| # | Befund | Beleg | Art |
|---|---|---|---|
| V1 | Fehlermeldungen zeigen den technischen Text der Ausnahme, in drei Wendungen («ging nicht» 40, «konnte nicht» 40, «liess sich nicht / lässt sich nicht» 79). 37 Toasts hängen `e.message` an. Nur das PDF übersetzt Fehler (`deutsch()`). | Zählung `ging nicht`, `konnte nicht`, `liess sich nicht`; Muster `toast(…e.message…)`; Beispiele 00-kern.js:395, 08-medien.js:181, 60-bilder.js:47, 37-serie.js:407, 16-rahmen.js:245; PDF: 40-export-pdf.js:180 | gezählt/gelesen |
| V2 | Kein Satz «Was tun?» nach Fehlern. Einzige Ausnahmen: Bibliothek «Erneut versuchen» (16-rahmen.js:245), Speicherleiste «Erneut versuchen» (16-rahmen.js:265), Word/PPTX bei Bibliotheksfehler («Prüfe die Internetverbindung», 45-export-word.js:1039, 42-export-pptx.js:1339). Letzterer Hinweis ist fragwürdig: Bibliotheken liegen eingebettet in der Datei (01-lib-eingebettet.js:1-5). | gelesen (Satz zur eingebetteten Bibliothek: vermutet) |
| V3 | Export-Hinweise («nicht übernommen») sind nur ein Toast: PDF 15 s (40-export-pdf.js:1104), Word hängt sie an «gespeichert» (45-export-word.js:1035), PowerPoint zeigt 4 und schneidet «und N weitere» ab (42-export-pptx.js:1334). Seriendruck-PDF zeigt gar keine (37-serie.js:418-430; `letzterBericht` wird nur in 40 und 76 gelesen, gezählt). | Zeilen wie genannt | gelesen/gezählt |
| V4 | Lernpfad-Import «bearbeitbar» und «Original 1:1» erzeugen nur einen Toast («Dossier übernommen: N Seiten»). Der Bericht (`r.bericht`, 59-lernpfad.js:123) wird verworfen. Word, PowerPoint und «Bausteine» zeigen dagegen einen Bericht-Dialog. | 48-import-html.js:706-707 vs. 48-import-html.js:667-678, 44-import-word.js:654-666 | gelesen |
| V5 | Kein Fortschritt und kein Abbrechen bei Import und Export. Nur ein fester Toast «… wird erstellt/gelesen …». Prozent gibt es nur beim Speichern grosser Lernpfad-Dossiers (35-htmldossier.js:108) und in der Vault-Suche (31-vault-suche.js:640). «Abbrechen» einer Berechnung gibt es nur in Vault, Claude-Anfrage, Aufnahme. | 40-export-pdf.js:1087-1089, 42-export-pptx.js:1330, 45-export-word.js:1029, 44-import-word.js:674, 46-import-pptx.js:398, 48-import-html.js:684, 89-sprache-rechtschreibung.js:326; Abbruch-Suche (gezählt) | gelesen/gezählt |
| V6 | Doppelstart-Schutz uneinheitlich. Vorhanden: PDF (40-export-pdf.js:1098), Handzettel (76-handzettel.js:343), PowerPoint-Import (46-import-pptx.js:390). Fehlt (kein `laeuft`-Merker): Word-Export, PowerPoint-Export, Word-Import, HTML-Import. Seriendruck-PDF umgeht den PDF-Merker (37-serie.js:418 ruft `LW.pdf.bytes` direkt). | grep `laeuft` in 42, 44, 45, 48-import-html: kein Treffer | gezählt |
| V7 | Leerzustände sind je Modul anders gebaut: mindestens 7 Formen/Klassen (`lw-leer` 16-rahmen.js:239 / 41-bibliothek-plus.js:258,276; `lw-fn-leer` 50-funktionen.js:144; `lw-vs-leer` 31-vault-suche.js:609; `lw-pw-leer` 43-pdfwerkstatt.js:114,193; `lw-bf-leer` 18-befehlsfeld.js:58; `lw-fnl-leer` 52-fussnoten.js:158; `lw-ex-ok` 17-panel.js:194). Wortwahl «Noch keine …», «Keine …», «Nichts gefunden …», «… ist leer». Manche Leerzustände kommen nur als Toast: «Keine unbekannten Wörter gefunden» (89-sprache-rechtschreibung.js:329). | wie genannt | gezählt/gelesen |
| V8 | Falsche Sicherheit in «Prüfen und exportieren»: «Keine Hinweise. Du kannst exportieren.» (17-panel.js:194) gilt nur für die 9 Quellen, die in `LW.hinweise` melden (10-editor.js:458, 36-felder.js:227, 37-serie.js:264, 38-barrierefrei.js:257, 51-kopffuss.js:165, 52-fussnoten.js:212, 53-verzeichnis.js:196, 55-verweise.js:624, 80-pruefregeln.js:565). Rechtschreibung (89), Wellen (98), Stilsuche (81), Lesbarkeit (88), offene Kommentare (96) und unzugewiesene Fassungen (56) melden nicht. Der Leertext im Panel «Alle Seiten haben Platz für ihren Inhalt» (17-panel.js:150) beschreibt nur noch eine Quelle. | `hinweise.melde(`-Zählung | gezählt/gelesen |
| V9 | Der Sprung zur Stelle («Zeigen») ist je Prüfer eigen gebaut: Hinweise-Panel (17-panel.js:13-20), Prüfregeln (80-pruefregeln.js:632), Barrierefreiheit (38-barrierefrei.js:273), Stilsuche (81-stilsuche.js:254), Felder (36-felder.js:172), Fussnoten (52-fussnoten.js:165). Nicht vorhanden bei der Rechtschreib-Liste (89, kein Treffer «Zeigen»), bei Export-Hinweisen und beim Import-Bericht. Das Fenster schliesst sich mal (Stilsuche, Export-Fenster 17-panel.js:250), mal nicht. | wie genannt | gezählt/gelesen |
| V10 | Dialoge werfen Eingaben ohne Rückfrage weg: Klick neben das Fenster oder Esc schliesst jeden Dialog (02-ui.js:149, 154-155). Nur 2 von 111 `ui.dialog`-Aufrufen setzen `fest` (16-rahmen.js:279, 43-pdfwerkstatt.js:374). Betroffen sind u. a. Seriendruck-Liste (37-serie.js:439, Dialog ohne `fest`), Baustein bearbeiten (59-kasten.js:301), Feld bearbeiten (36-felder.js:107). | gezählt | vermutet (Verhalten nicht ausgeführt) |
| V11 | Löschen und Rückgängig sind uneinheitlich. Rückfrage gibt es bei Dingen ohne ⌘Z (10 `ui.frage`: z. B. 16-rahmen.js:200, 34-fassungen.js:373, 41-bibliothek-plus.js:64,71, 57-bausteine.js:296, 82-autotext.js:181). Das ist sinnvoll. Aber der Hinweis «Mit ⌘Z holst du … zurück» steht nur bei Seiten (11-seiten.js:306,312), Objekten (13-objekte.js:176), Fussnoten (52-fussnoten.js:170) und Kommentaren (96-kommentare.js:647,685). Still gelöscht werden Tabelle, Zeile, Spalte (30-tabellen.js:165-221) und Baustein (59-kasten.js:426). Der Papierkorb arbeitet mit Knopf «Rückgängig» (41-bibliothek-plus.js:49) statt Text. Der rote Löschen-Knopf der Rückfragen (`'sperre'`, 16-rahmen.js:200) fehlt im Baustein-Dialog: «Baustein löschen» ist dort grau (59-kasten.js:301). | wie genannt | gelesen |
| V12 | Knöpfe in Dialogen: Abschluss heisst «Schliessen» (als Hauptknopf 18-mal, als leiser Knopf 23-mal), «Fertig» (13-mal Hauptknopf), «Übernehmen» (13), «Abbrechen» (51); dazu Einzelfälle «Verwerfen/Behalten» (75-zeichnen.js:320), «Speichern» (38-barrierefrei.js:352, 60-bilder.js:263), «Anlegen» (16-rahmen.js:158), «Einfügen» (30-tabellen.js:113). Grundmuster «Abbrechen links, Hauptknopf rechts» gilt fast überall. Ohne Knöpfe-Angabe gibt `ui.dialog` automatisch nur «Schliessen» (leise) (02-ui.js:107). Drei Dialoge haben gar keine (gezählt, grobe Suche). | Zählung `text: 'Schliessen', art: 'haupt'` usw. | gezählt |
| V13 | Wörter: «Speichern» hat drei Bedeutungen: Ablage (⌘S, «Gespeichert 12:03», 16-rahmen.js:258-260), Datei erzeugen («PDF speichern» 40-export-pdf.js:1117, «Word speichern» im Band, «Projektdatei speichern» 34-fassungen.js:34) und Sichern («Sichern und Fassungen» 34-fassungen.js:280/414, «Auswahl als Baustein sichern» 57-bausteine.js:346, «Als neues Dokument sichern» 93-vergleich.js:862, «Sicherung jetzt» 20-app.js:354). «Fassung» meint zweierlei: früherer Stand (34-fassungen.js) und Lehr-/Lernendenfassung (14-band.js:228, 56-fassung.js). «Seite/Folie»: Menütexte nennen beide («Neue Seite oder Folie» 11-seiten.js:275, 284, 293), die Statuszeile wählt eins (16-rahmen.js:323). Schiene heisst «Export», das Fenster «Prüfen und exportieren». Datei einlesen heisst «übernehmen» (Befehle) oder «Datei übernehmen» (Knopf) – einheitlich; aber «Dokument», «Dossier», «Lernpfad», «Präsentation» wechseln (16-rahmen.js:82, 48-import-html.js:697). | wie genannt | gezählt/gelesen |
| V14 | Innensprache sichtbar: «noch gespielt» und «echt» in ⌘K (18-befehlsfeld.js:15), in der Ansicht «Funktionen» (50-funktionen.js:31,117), im Auskunftsdialog «Geplant in Etappe N» (14-band.js:51-53). «Artefakt» in Rechtsklick und Tooltips (17-panel.js:265, 16-rahmen.js:234, 41-bibliothek-plus.js:250). «Basic Skills Studio» in Prüfregeln (80-pruefregeln.js:601). Da 59 von 60 Funktionen echt sind, hat «noch gespielt» nur noch für W13 einen Sinn. | wie genannt | gelesen |
| V15 | Fehlende Fähigkeit: Claude ist vorbildlich (fünf Gründe in einem Satz: aus, wartet, fehlt, offline, Modus; 90-hilfe-adapter.js:10-16, 33-42). App-Funktionen sagen «nur in der installierten App» (20-app.js:230, 31-vault-suche.js:30, 78-schwebe.js:11). Nicht so für Offline: Nur 90-hilfe-adapter.js prüft `navigator.onLine` (gezählt). Speicherleiste, Bibliothek und Import melden bei Netzfehlern Rohtext. | gezählt | gelesen/gezählt |
| V16 | Speichern kann scheitern, und das Fenster schliesst trotzdem: `beforeunload` ruft nur `jetztSpeichern()` auf, warnt aber nicht (16-rahmen.js:417; 10-editor.js:804 nur Sync). Bleibt der Status «Nicht gespeichert», kann der Tab zugehen. Fehlertext: «unbekannter Fehler» als Rückfall (16-rahmen.js:302). | gelesen | vermutet (Wirkung im Browser) |
| V17 | Grenzen sind verstreut und nennen sich anders: Word 40 MB (44-import-word.js:6), PowerPoint 40 MB (46-import-pptx.js:6), PDF-Werkstatt 64 MB (43-pdfwerkstatt.js:9), Bild 25 MB (08-medien.js:147), Video/Ton 20 MB mit Datei-Ablage sonst 4 MB (04-ablage.js:243), Tabelle 100×12 (30-tabellen.js:7). Projektdatei: Grenze 54 MB, Meldung sagt «über 40 MB» (34-fassungen.js:259 vs. 262). | wie genannt | gelesen |
| V18 | Bibliothek doppelt gebaut: 16-rahmen.js:216-248 (alt, mit eigener Löschfrage 16-rahmen.js:200) und 41-bibliothek-plus.js (neu); 16-rahmen.js:218 übergibt an «plus». Der alte Zweig ist Rückfall, wenn 41 fehlt. Zwei Leerzustände «Noch kein Dokument» (16-rahmen.js:239, 41-bibliothek-plus.js:276). | gelesen | vermutet (toter Zweig) |
| V19 | Stille `catch`: 72 leere `catch`-Blöcke (gezählt, Muster `catch (x) { }`/`/* egal */`), 100+ `console.error/warn` (gezählt, 35 Module). Viele sind berechtigt (Fokus, Zwischenablage). Heikel: Vorführung zeigt bei einer kaputten Folie «Diese Folie lässt sich nicht zeigen.» nur im Bild, Ursache nur in der Konsole (15-schau.js:153); Auto-Fassung scheitert still (16-rahmen.js:297 `console.error('Auto-Fassung')`); Ablage-Rückbau beim Import fängt Fehler leer (44-import-word.js:648-651). | gezählt/gelesen | gezählt |
| V20 | Keine `alert`/`confirm`/`prompt` (gezählt: 0 Aufrufe; `ui.frage`/`ui.eingabe` in 02-ui.js:178, 192 ersetzen sie). Das ist einheitlich und gut. | gezählt | gezählt |

Kein Treffer bei der Suche nach «TODO», «FIXME», «nicht umgesetzt», «kommt noch» im sichtbaren Text. Gefunden wurden bewusst benannte Lücken im Kopfkommentar, keine verlorenen Aufgaben:
- 51-kopffuss.js:3, 14: «Foliennummern für Präsentationen kommen später» (der Befehl sagt es dem Nutzer ehrlich; P5 «Foliennummern» ist aber echt in 66-folien.js:277, also ein überholter Satz) (gelesen).
- 31-vault-suche.js:519: «Direktes Einfügen gibt es in dieser Version noch nicht» (Hinweistext; später durch 00b-zitat-einfuegen ersetzt, vermutet).
- 36-felder.js:178, 37-serie.js:392: «… in dieser Fassung noch nicht vorhanden/möglich» für den Fall ohne PDF-Modul (Rückfallzweig, vermutet nie erreicht).
- 62-formen.js:4, 63-ausrichten.js:3, 66-folien.js:3, 72-uebergaenge.js:7, 73-animationen.js:7, 74-medien.js:6: je ein Satz «Nicht gebaut: …» (z. B. Punkte der Form ziehen, Bewegungspfade, Kürzen von Videos, Folien-Mehrfachauswahl für Layouts). Der Nutzer erfährt davon nichts (gelesen).

---

## 4. Lücken logisch weitergedacht

Aufwand: klein = ein Baustein oder eine Textrunde (Stunden); mittel = ein neues gemeinsames Stück plus Anpassung von 5 bis 15 Modulen; gross = Umbau der Rechenwege.

| # | Lücke, damit die Funktionen ineinandergreifen | Heute | Vorschlag | Aufwand |
|---|---|---|---|---|
| L1 | Von jedem Prüfhinweis direkt zur Stelle, gleich in allen Prüfern | 6 Prüfer mit eigenem «Zeigen» (V9); Rechtschreibung ohne | Ein gemeinsamer Baustein `LW.zeigeStelle(seitenId, blockId)` mit gleichem Verhalten (Dialog bleibt offen oder geht auf, einheitlich); Rechtschreib-Liste bekommt «Zeigen» | klein bis mittel |
| L2 | Ein Prüfort statt vieler | 9 Quellen im Hinweise-Panel; Rechtschreibung, Stilsuche, Lesbarkeit, offene Kommentare, Fassungs-Zuweisung getrennt (V8) | Diese fünf als Quellen in `LW.hinweise.melde(…)` aufnehmen (Schalter je Quelle, wie bei Prüfregeln 80-pruefregeln.js:612); «Keine Hinweise» nennt dann ehrlich, was geprüft wurde | mittel |
| L3 | Vom Export-Fehler zur Ursache | Meldungen nur als Toast, PowerPoint gekürzt, Serie-PDF still (V3) | Ein «Exportbericht»-Dialog (wie der Import-Bericht), gespeichert am Dokument bis zum nächsten Export; Einträge mit «Zeigen» zur Stelle; PDF, Word, PowerPoint, Handzettel, Serie benutzen ihn | mittel |
| L4 | Einheitlicher Import-Bericht | Word, PowerPoint, Bausteine-Import mit Dialog; Lernpfad bearbeitbar/Original nur Toast (V4) | Auch beim Lernpfad den vorhandenen `bericht` anzeigen (er liegt schon vor, 59-lernpfad.js:123) | klein |
| L5 | Einheitlicher Fortschritt und Abbrechen | feste Toasts (V5) | `ui.fortschritt(text)` (ein Toast mit Balken oder «Seite 3 von 20» und Knopf «Abbrechen»); zuerst Fortschritt (Textzeile) für PDF, PPTX, Word, Importe; echtes Abbrechen später | mittel (Anzeige); gross (Abbrechen in PDF/PPTX/Word-Erzeugung) |
| L6 | Einheitliche Fehlertexte mit «Was tun?» | Roh-`e.message` an 37 Stellen (V1, V2) | Eine Funktion `LW.fehlerText(e, was)`: erster Satz was nicht ging, zweiter Satz was zu tun ist (Neu laden, Datei kleiner machen, Netz prüfen, Dokument sichern); PDF-Übersetzer (40-export-pdf.js:180) als Vorbild | mittel |
| L7 | Einheitliche Leerzustände | 7 Formen (V7) | `ui.leer(titel, satz, knopf?)` mit fester Form: Titel, ein Satz «so geht es weiter», optional Hauptknopf; Textregel «Noch keine …» für leere Listen, «Nichts gefunden für …» für Suchen; «Alles in Ordnung» für Prüfungen am Ort statt als Toast | klein |
| L8 | Ein Dialog-Muster | «Schliessen/Fertig/Übernehmen», Hauptknopf wechselt (V12) | Regel: Anzeige-Dialog = ein Knopf «Schliessen» (leise); Eingabe-Dialog = «Abbrechen» + «Übernehmen» (Haupt); Löschen = «Abbrechen» + roter Knopf. `ui.dialog` setzt Standard und warnt (Konsole) bei Abweichung | klein |
| L9 | Eingaben schützen | Dialog schliesst bei Klick daneben/Esc (V10) | Dialoge mit Eingabefeldern merken «geändert» und fragen «Verwerfen?» statt wortlos zu schliessen | klein bis mittel |
| L10 | Löschen überall gleich | V11 | `LW.geloescht(was)`: Toast «X gelöscht» mit Knopf «Rückgängig» (ruft `LW.rueckgaengig`); überall dort, wo ⌘Z geht; Rückfrage nur, wo es kein ⌘Z gibt | klein |
| L11 | Ein Wörterbuch der Oberfläche | V13 | Eine Seite «Wörter» mit festen Begriffen: «Speichern» = Ablage (automatisch); «Als Datei speichern» = Export; «Sichern» streichen; «Fassung» → «Stand» (früher) und «Fassung» (Lehr/Lernende); «Seite» für Dokument, «Folie» für Präsentation, nie «Seite oder Folie» | klein |
| L12 | Entwicklersicht aus dem Hauptweg nehmen | V14 | Schiene «Funktionen» und die Marken «echt/noch gespielt» in ein Menü «Über» oder hinter ein Schalter verlegen; ⌘K ohne «echt»; Auskunft für W13 als normaler Satz; «Artefakt» im Nutzertext ersetzen | klein |
| L13 | Verborgenes sichtbar machen | Teil 2 | «Lizenzen» ins «?»-Menü; Einrasten als Schalter im Ansichtsmenü oder in der Werkzeugleiste mit Haken; Lernpfad «Zonen» und «Seite» als Knopf in der Lernpfad-Leiste; «Video aufnehmen» im Aufnahme-Dialog; Import «HTML-Dossier» und «Projektdatei» auch im Band «Export»; Dateien per Ziehen in die Bibliothek | klein bis mittel |
| L14 | Zustände bei fehlender Fähigkeit gleich | nur Claude vorbildlich (V15) | Eine Funktion `LW.faehigkeitGrund(name)` (Claude, App, Netz, Mikrofon, Dateizugriff) mit festen Sätzen; Knöpfe zeigen den Grund beim Überfahren und beim Klick (so wie `befehlAktiv` es schon kann, 00-kern.js:372-387) | mittel |
| L15 | Speicherfehler beim Schliessen | V16 | `beforeunload` mit Warnung, solange `ungespeichert` oder Status «fehler» | klein |
| L16 | Grenzen an einem Ort | V17 | Konstanten und Sätze in `LW.GRENZEN` und im Dialog «Wo wird gespeichert?» (16-rahmen.js:341) erklären; Meldung 54/40 MB korrigieren | klein |
| L17 | Doppelwege aufräumen | V18 | Alten Bibliothekszweig in 16-rahmen.js entfernen oder in 41 einziehen; ein Löschweg | klein bis mittel |
| L18 | Ein Weg von Import zu Prüfung | Import erzeugt Bericht; Prüfung und Export beginnen von vorn | Nach dem Import «Jetzt prüfen» (Prüfregeln/Rechtschreibung/Barrierefreiheit) als Knopf im Bericht; im Exportbericht der Rückweg zu «Prüfen» | mittel |

---

## Anhang A: Befehle ohne Verweis (43), mit Datei:Zeile

Wortlaut: id | Titel | Registrierung | Besonderheit.
(Quelle: Python-Abgleich der 206 wörtlichen Registrierungen; «Kürzel» = hat `kuerzel`, «versteckt» = nicht im ⌘K.)

- `seite.hoch` | Seite nach oben | 11-seiten.js:315 | Kürzel
- `seite.runter` | Seite nach unten | 11-seiten.js:316 | Kürzel
- `text.marker-weg` | Textmarker entfernen | 12-text.js:104 | -
- `objekt.einrasten` | Einrasten und Hilfslinien ein oder aus | 13-objekte.js:590 | -
- `objekt.duplizieren` | Objekt duplizieren | 13-objekte.js:595 | Kürzel
- `objekt.loeschen` | Objekt löschen | 13-objekte.js:596 | -
- `schau.ende` | Vorführung beenden | 15-schau.js:454 | versteckt
- `app.menueleiste` | Eintrag in der Menüleiste ein oder aus (nur in der App) | 20-app.js:431 | -
- `vault.neu-einlesen` | Vault neu einlesen | 31-vault-suche.js:695 | -
- `vault.ordner` | Vault-Ordner ändern | 31-vault-suche.js:706 | -
- `felder.einfuegen` | Ausfüllfeld einfügen | 36-felder.js:203 | -
- `bibliothek.papierkorb` | Papierkorb der Bibliothek öffnen | 41-bibliothek-plus.js:339 | -
- `bibliothek.filter-zuruecksetzen` | Filter der Bibliothek zurücksetzen | 41-bibliothek-plus.js:340 | -
- `text.zeilenabstand-vorlage` | Zeilenabstand der Formatvorlage | 47-direktformat.js:154 | versteckt
- `beamer.tauschen` | Referenten- und Beamer-Bildschirm tauschen | 49-beamer.js:303 | -
- `fussnote.einfuegen` | Fussnote einfügen | 52-fussnoten.js:186 | -
- `fussnoten.zeigen` | Fussnoten anzeigen | 52-fussnoten.js:188 | -
- `verweis.einfuegen` | Querverweis einfügen | 55-verweise.js:511 | -
- `stichwort.setzen` | Stichwort setzen | 55-verweise.js:512 | -
- `stichworte.zeigen` | Liste der Stichworte | 55-verweise.js:513 | -
- `fassung.setzen` | Fassung zuweisen | 56-fassung.js:203 | -
- `fassung.seite` | Fassung der ganzen Seite | 56-fassung.js:207 | -
- `fassung.vorschau-lehr` | Vorschau Lehrfassung | 56-fassung.js:350 | -
- `lizenzen.zeigen` | Lizenzen anzeigen | 58-vorrat.js:25 | -
- `kasten.kopieren` | Baustein kopieren | 59-kasten.js:363 | -
- `kasten.ausschneiden` | Baustein ausschneiden | 59-kasten.js:364 | -
- `kasten.einfuegen-kopie` | Kopierten Baustein einfügen | 59-kasten.js:365 | -
- `kasten.bearbeiten` | Baustein bearbeiten | 59-kasten.js:402 | -
- `lp.baustein.einfuegen` | Baustein einfügen (Lernpfad) | 59-lp-einfuegen.js:445 | -
- `lp.seite.neu` | Neue Seite aus Vorlage (Lernpfad) | 59-lp-einfuegen.js:446 | -
- `lp.seite.eigenschaften` | Seite im Lernpfad: Zone und Beschriftung | 59-lp-einfuegen.js:449 | -
- `lp.zonen` | Teile und Zonen bearbeiten | 59-lp-einfuegen.js:533 | -
- `symbol.farbenNachfuehren` | Symbolfarben ans Design anpassen | 64-symbole.js:336 | -
- `schaubild.farbenNachfuehren` | Schaubildfarben ans Design anpassen | 65-schaubild.js:618 | -
- `folien.layout-zuruecksetzen` | Layout der Folie zurücksetzen | 66-folien.js:270 | -
- `design.anwenden` | Design anwenden | 68-designs.js:240 | -
- `design.entfernen` | Design entfernen | 68-designs.js:241 | -
- `aufnahme.video` | Video der Vorführung aufnehmen … | 77-aufnahme.js:509 | -
- `schwebe.fenster` | Schwebendes Fenster mit Notizen, Uhr und Stoppuhr (nur in der App) | 78-schwebe.js:435 | -
- `schwebe.laser` | Laserpunkt und Stift über dem ganzen Bildschirm (nur in der App) | 78-schwebe.js:437 | -
- `sprache.trennen` | Trennstellen des Wortes zeigen | 88-sprache.js:128 | -
- `sprache.eigene-woerter` | Eigene Wörter verwalten | 89-sprache-rechtschreibung.js:364 | -
- `vorlesen.stopp` | Vorlesen beenden | 95-vorlesen.js:519 | -
