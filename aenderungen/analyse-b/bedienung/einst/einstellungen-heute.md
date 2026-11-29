# Einstellungen und Vorlieben im Lernwerkzeug (Stand heute)

**Beleg:** gelesen. Alles aus dem Code (grep und Lesen), nichts im Browser geprüft.
**Bezug:** Dateien unter `scratchpad/wa/src/js/` (Kurzform `datei.js:Zeile`), Stylesheets unter `scratchpad/wa/src/css/`.
**Abkürzungen:** `merke/gemerkt` = `LW.ablage.merke()` / `LW.ablage.gemerkt()` (Schlüssel wird als `lw1-ui:<Schlüssel>` im Browser gespeichert, `04-ablage.js:693-694`). `wert` = `LW.ablage.wert()` (Konto oder Browser, über alle Dokumente, `04-ablage.js:683-691`). `doc.x` = Feld im Dokument selbst.

## Kurzbefund

- Es gibt keine zentrale Einstellungsseite. Die Vorlieben liegen an mindestens 9 verschiedenen Orten: Hilfe-Menü «?», Statusleiste, Zoomleiste, Band (Reiter Ansicht), Dialoge, Befehle, App-Dialog, Dokument-Dialoge.
- Schlüssel sind uneinheitlich: meist `merke/gemerkt` (`lw1-ui:`), aber auch rohe `localStorage`-Schlüssel (`lw-autokorrektur-aus`, `lw-hilfe-aus`, `lw-chat-modell`, `lw-chat-effort`, `lw-hilfe-sprache`) und `wert`-Einträge (`eigene-woerter`, `autotext`, `vorlesen`).
- Stimmung (Hintergrund) wird **nicht gespeichert**: Sie springt bei jedem Laden auf Warmgrau zurück (`03-glas.js:70-72`, kein `merke`).
- Zwei getrennte Speicher für den Zustand der Seitenleisten: `lw1-ui:bereiche` (`03-glas.js:390-392`) und `LW.ablage` «bereiche2» (`17b-bereiche.js:81,84`).
- Die Prüfsprache ist fest «Deutsch (Schweiz)»: Der Knopf öffnet nur einen Hinweis, es gibt keine Auswahl (`89-sprache-rechtschreibung.js:423-462`).
- Zwei Schalter für die Claude-Hilfe mit demselben Schlüssel `lw-hilfe-aus`: `92-hilfe.js:542` und `90-hilfe-adapter.js:326`. Welcher aktiv ist, ist ungeprüft.

## A. Gilt für das PROGRAMM (gehört in die Einstellungen)

Die Spalte «Gespeichert» nennt den Ort: `lw1-ui:…` (Browser, `merke`), `wert` (Konto oder Browser), `roh` (direkter `localStorage`-Schlüssel) oder Desktop-App.

| Einstellung | Wo man sie heute ändert | Gespeichert (Ort / Schlüssel) | Gilt für |
|---|---|---|---|
| Ruhiger Modus (Bewegung aus) | Knopf «?» → «Ruhiger Modus», `16-rahmen.js:619` (Menü `612-642`) | `lw1-ui:anzeige` = `{ruhig}`, `03-glas.js:39,47` | Programm. Zusätzlich Systemeinstellung `prefers-reduced-motion` (`96-bewegung.css:67`) |
| Deckende Flächen (Transparenz aus) | Knopf «?» → «Deckende Flächen», `16-rahmen.js:620` | `lw1-ui:anzeige` = `{deckend}`, `03-glas.js:49` | Programm. Zusätzlich `prefers-reduced-transparency` |
| Stimmung (Warmgrau, Abend, Kamin, Nebel) | Zoomleiste-Knopf `19-zoomleiste.js:27`; Statusleiste-Knopf `19b-statusleiste.js:162-166` (zyklisch, `03-glas.js:74-76`) | **nicht gespeichert**: `setzeStimmung` ohne `merke` (`03-glas.js:70-72`). Vorgabe Warmgrau (`03-glas.js:67-69`) | Programm, aber flüchtig. Doppelt vorhanden (Zoom und Status) |
| Seitenleisten fixieren, zuklappen, Breite (links, Seiten, rechts, Band) | Griff in der Leiste, Fixierknopf `03-glas.js:260` | `lw1-ui:bereiche` (`03-glas.js:390-392`, nur wenn `merkeBereiche` gesetzt, `03-glas.js:407`) | Programm |
| Zustand rechte Leiste und Teilung (Panel, Sichtbarkeit, Breite, Teiler) | Panel-Reiter, Teiler ziehen (`17b-bereiche.js`) | `LW.ablage` «bereiche2», `merke/gemerkt` (`17b-bereiche.js:81,84`) | Programm. Zweiter Speicher neben `lw1-ui:bereiche` (siehe Kurzbefund) |
| Lineal ein/aus | Band Reiter Ansicht, Taste R (`14c-band-daten.js:651`); Befehl `lineal.zeigen` | `merke/gemerkt` «lineal» (`79-lineal.js:17,357`) | Programm |
| Absatzmarken ein/aus | Befehl, Taste ⌘8 (`60-absatzmarken.js:669`) | `merke/gemerkt` «absatzmarken» (`60-absatzmarken.js:622,653`) | Programm |
| Hilfslinien anzeigen / sperren | Band Ansicht, Tasten H und HS (`14c-band-daten.js:657-658`); Befehle `13g-hilfslinien.js:311-323` | `merke/gemerkt` «hilfslinien-zeigen», «hilfslinien-gesperrt» (`13g-hilfslinien.js:30-31`) | Programm (Anzeige). Die Hilfslinien selbst liegen im Dokument |
| Raster anzeigen / am Raster ausrichten | Band Ansicht, Tasten RA und RZ (`14c-band-daten.js:661-662`); Befehle `13g-hilfslinien.js:330-345` | `merke/gemerkt` «raster-an», «raster-ausrichten» (`13g-hilfslinien.js:32,35`) | Programm (Anzeige) |
| Grundlinienraster anzeigen | Befehl (`13g-hilfslinien.js`, `H.setzeGrundlinie`, Zeile 45) | `merke/gemerkt` «grundlinie-zeigen» (`13g-hilfslinien.js:45`) | Programm |
| Intelligente Führungslinien (Einrasten) ein/aus | Band Ansicht, Taste G (`14c-band-daten.js:653`); Befehl `objekt.einrasten` (`13-objekte.js:1221`) | `merke/gemerkt` «einrasten» (`13-objekte.js:771`) | Programm |
| Wellenlinien der Rechtschreibung | Band (`14-band.js:228`, «Wellenlinien»); Befehl `sprache.wellen` | `merke/gemerkt` «wellen» (`98-wellen.js:11,284`) | Programm |
| Autokorrektur (beim Leerzeichen) an/aus | Befehl `sprache.autokorrektur` (Dialog, `88-sprache.js:233-245`); Schalter im Dialog | `roh`: `localStorage` «lw-autokorrektur-aus» (`88-sprache.js:7,168,240`) | Programm |
| Rechtschreibung prüfen (Hinweise im Panel) | Befehl `sprache.pruefen` (`89-sprache-rechtschreibung.js:322`); Panel-Hinweise per Schalter | `merke/gemerkt` «pruefregeln-laufend», «pruefregeln-aus» (`80-pruefregeln.js:548-550,625,635`) | Programm |
| Eigene Wörter der Rechtschreibung | Befehl «Eigene Wörter verwalten» (`89-sprache-rechtschreibung.js:370`) | `wert` «eigene-woerter» (`89-sprache-rechtschreibung.js:46-64`) | Programm (über alle Dokumente). Altbestand in `doc.eigeneWoerter` |
| Autotext (Textbausteine und Kürzel) | Befehl/Dialog Autotext (`82-autotext.js`) | `wert` «autotext» (`82-autotext.js:6,28,47`) | Programm |
| Lesehilfe Vorlesen: Tempo und Stimme | Knopf «Vorlesen» im Kopf (`16-rahmen.js:207`); Einstellungen im Vorlesen-Bereich (Ort im Detail ungeprüft) | `wert` «vorlesen» (`95-vorlesen.js:20-26`) | Programm (je Person) |
| Prüfsprache | Statusleiste «Deutsch (CH)» → Befehl `sprache.pruefsprache` (`19b-statusleiste.js:89-92`; `89-sprache-rechtschreibung.js:423-462`). **Keine Auswahl**, nur Anzeige | Dokument: `doc.sprache = 'de-CH'` (`06-modell.js:258,447`) | Dokument (nicht änderbar) |
| Zoomstufe | Zoomregler, Statusleiste (`19b-statusleiste.js`) und Zoomleiste (`19-zoomleiste.js`) | `merke/gemerkt` «zoom» (`10-editor.js:853,1170`) | Programm |
| Menüleiste-Eintrag (Mac) an/aus | Befehl im Bereich «App und Dateien» (Dialog `app.zeigen`, `20-app.js:336-360`); Schalter `setzeMenueleiste` (`20-app.js:442-460`) | `merke/gemerkt` «menueleiste» (`20-app.js:443,458`) | Programm (nur Desktop-App) |
| Rechte der App (Dateien, Menüleiste, Mitteilungen) | «App und Dateien» → «Rechte verwalten» (`20-app.js:50-57,356`) | Vom Betriebssystem (Desktop-App), nicht im Code gespeichert | Programm (nur Desktop-App) |
| Speicherort der Dokumente (Konto, Datei, Browser) | Anzeige nur: Menü «?» → «Wo wird gespeichert?» (`16-rahmen.js:626-634`). **Keine Auswahl gefunden** | `A.art` (`04-ablage.js:6`), Ordner `~/Bau/Lernwerkzeug-Artefakt/Daten` (`03-ablage-datei.js:9`). Wie `A.art` gesetzt wird, ist ungeprüft | Programm |
| Ordner für Exporte und Sicherungskopien | Fest im Code, nicht änderbar | `~/Bau/Lernwerkzeug-Artefakt/Ausgabe` und `/Sicherung` (`20-app.js:9-11`) | Programm (fest) |
| Automatische Sicherungskopien | Automatisch, wenn Desktop-App (`20-app.js:217-247`) | Ordner «Sicherung» | Programm (fest) |
| Speicher-Takt (automatisch 1,5 s, Fassung etwa alle 10 min) | Nur Text im Dialog «Wo wird gespeichert?» (`16-rahmen.js:632`) | Fest im Code | Programm (fest) |
| Vault-Ordner (BFS, Didaktik, Aufgaben) | Reiter «Vaults» oder Befehl `vault.ordner` (`31-vault-suche.js:938`); Ordner-Ansicht `ordnerAendern` (`31-vault-suche.js:830`) | `wert`-ähnlich über `merke/gemerkt` «vault-ordner», «vault-ordner-didaktik», «vault-ordner-aufgaben» (`31-vault-suche.js:16-18,92-99`) | Programm |
| Gewählter Vault (Suche) | Reiter «Vaults» (Pillen «Vault wählen», `31-vault-suche.js:869`) | `merke/gemerkt` «vault-wahl» (`31-vault-suche.js:20,727,872`) | Programm |
| Claude-Hilfe aus/an | Schalter (Checkbox) in der Hilfe, `92-hilfe.js:542` oder `90-hilfe-adapter.js:326` (welcher aktiv ist: ungeprüft) | `roh`: «lw-hilfe-aus» (`90-hilfe-adapter.js:9,21,46,52`) | Programm |
| Claude-Chat: Modell | Auswahlfeld «Modell» im Chat-Fenster (`93-claude-chat.js:287`) | `roh`: «lw-chat-modell» (`93-claude-chat.js:10,35`) | Programm |
| Claude-Chat: Aufwand (niedrig, mittel, hoch) | Auswahlfeld «Effort» im Chat-Fenster (`93-claude-chat.js:288`); Vorgabe mittel (`93-claude-chat.js:34`) | `roh`: «lw-chat-effort» (`93-claude-chat.js:10,36`) | Programm |
| Zielsprache Übersetzen (Hilfe) | Dialog «Übersetzen», Feld «In welche Sprache?» (`92-hilfe.js:340-351`) | `roh`: «lw-hilfe-sprache» (`92-hilfe.js:262,340,351`) | Programm |
| Aufnahme: Abspielen | Aufnahme-Bereich (`77-aufnahme.js:245-246`) | `merke/gemerkt` «aufnahme-abspielen» (`77-aufnahme.js:245-246`) | Programm |
| Aufnahme: letzter Stand (Ablage, Vollbild) | Aufnahme-Dialog (`77-aufnahme.js:455-502`) | `merke/gemerkt` «aufnahme» (`77-aufnahme.js:476,502`) | Programm |
| Vorführung: Ansicht, Vollbild, Fassung | Vorführungs-Befehle (`15-schau.js:426,445`) | `merke/gemerkt` «schau» (`15-schau.js:426,445`) | Programm |
| Referentenansicht: Schriftgrösse der Notizen | Tasten in der Referentenansicht (`71-referent.js:30,77`) | `merke/gemerkt` «referent» (`71-referent.js:30,77`) | Programm |
| Handzettel: Anordnung | Knopf «Als PDF speichern» im Handzettel-Dialog (`76-handzettel.js:364,393`) | `merke/gemerkt` «handzettel» (`76-handzettel.js:364,393`) | Programm (Export-Vorgabe) |
| Export: Fassung und Optionen | Dialog «Export» (`17-panel.js:524,561`) | **nicht gemerkt**: keine Speicherung in `17-panel.js` gefunden (jedes Mal neu) | Programm (Export-Vorgabe, fehlt) |
| Material: Einstellungen fürs Einfügen | Zeile «Einstellungen» im Material-Bereich (`98b-material.js:954,1115`) | `merke/gemerkt` «material» (`98b-material.js:25,321-340`) | Programm |
| Stilsuche: gesuchte Arten | Dialog Stilsuche (`81-stilsuche.js:228,241`) | `merke/gemerkt` «stilsuche-<art>» (`81-stilsuche.js:228,241`) | Programm |
| Schnellzugriff: welche Befehle oben stehen | Knopf «▾» Anpassen-Menü (`16b-schnellzugriff.js:6,50-57`) | `merke/gemerkt` «schnell» (`16b-schnellzugriff.js:50-57`) | Programm |
| Werkzeuggruppen (Text, Form, Ansicht) | Werkzeugleiste, Gruppen-Auswahl (`58-werkzeugleiste.js:61-69`) | `merke/gemerkt` «werkzeug-gruppe-<art>» (`58-werkzeugleiste.js:61-69`) | Programm |
| Seitenleiste: gewählter Reiter | Reiter der Seitenleiste (`11-seiten.js:582,703-704`) | `merke/gemerkt` «sl-reiter» (`11-seiten.js:582,703`; alt «nav») | Programm |
| Bibliothek: Filter und Gruppierung | Bibliothek-Kopf (`41-bibliothek-plus.js:20,28,41,304`) | `merke/gemerkt` «bib-filter», «bib-gruppe» (`41-bibliothek-plus.js:20,28,41,304`) | Programm |
| Kommentare ein/aus | Schalter (`96-kommentare.js:603`) | `merke/gemerkt` «kommentare» (`96-kommentare.js:16,603`) | Programm |
| Notizen ein/aus | Schalter (`70-notizen.js:128`) | `merke/gemerkt` «notizen» (`70-notizen.js:15,128`) | Programm |
| Beamer: gemerkter Bildschirm | Befehle des Beamers (`49-beamer.js:151-152,273`) | `merke/gemerkt` (Schlüssel `MERKER`, `49-beamer.js:151-152`) | Programm (Gerät) |
| Schwebendes Fenster: Zustand | Automatisch (`78-schwebe.js:25-27`) | `merke/gemerkt` «schwebe» (`78-schwebe.js:25-26`) | Programm (Zustand, keine Einstellung) |
| Zuletzt geöffnetes Dokument | Automatisch (`16-rahmen.js:278,288,319`) | `merke/gemerkt` «zuletzt» | Programm (Zustand) |
| Tastenkürzel anpassen | **Gibt es nicht.** Das Fenster «Tastenkürzel» zeigt nur (`16-rahmen.js:644-650`) | — | — |
| Oberflächenschrift | **Fest:** `--schrift` Inter (`00-werte.css:65,139`) | — | Programm (fest) |
| Sprache der Oberfläche | **Fest** Deutsch (Schweiz), kein Schalter gefunden | — | Programm (fest) |

## B. Gilt für das DOKUMENT (gehört eher ins Dokument)

| Einstellung | Wo man sie heute ändert | Gespeichert (Feld im Dokument) | Gilt für |
|---|---|---|---|
| Automatische Silbentrennung | Befehl `sprache.silbentrennung` (Dialog, `88-sprache.js:142-158`) | `doc.silbentrennung = true`, fehlt = aus (`88-sprache.js:139,156`) | Dokument |
| Prüfsprache | Statusleiste «Deutsch (CH)» (nur Anzeige, `89-sprache-rechtschreibung.js:423`) | `doc.sprache = 'de-CH'` (`06-modell.js:258,447`) | Dokument (nicht änderbar) |
| Farben und Design | Dialog Designs (`68-designs.js:68,94,133`) | `doc.farben`, `doc.design` (`68-designs.js:2,68,94`) | Dokument |
| Schrift der Standard-Vorlage | Formatvorlagen-Dialog (`12-text.js:546`); Standard `Inter` (`06-modell.js:211`) | `doc.vorlagen.standard.schrift` (`06-modell.js:655-656`) | Dokument |
| Aufzählungszeichen | Nummerierung (`12c-nummerierung.js`) | `doc.stil.liste.zeichen` (`06-modell.js:459`) | Dokument |
| Seitenformat und Ränder | Dialog Format (`66-folien.js:200-210`) | `doc.format`, `doc.raender` (`66-folien.js:207`) | Dokument |
| Rasterabstand | Befehl `raster.einstellen` (`13g-hilfslinien.js:368-374`) | `doc.raster = {abstand}`, Vorgabe 10 mm (`13g-hilfslinien.js:3,37,125-130`) | Dokument |
| Grundlinienabstand | Befehl `H.setzeGrundAbstand` (`13g-hilfslinien.js:47`) | `doc.grundlinie = {abstand}`, Vorgabe 12 pt (`06-modell.js:622-631`) | Dokument |
| Kopf- und Fusszeile | Dialog «Kopf- und Fusszeile» (`51-kopffuss.js:220`, Befehl `kopffuss.zeigen` `:261`) | `doc.kopfzeile`, `doc.fusszeile` (`07-dossier.js`, laut `51-kopffuss.js:2`) | Dokument |
| Schreibschutz | Befehl Schutz (`97-schutz.js:157`) | `doc.schutz = {art, kennwort?}` (`97-schutz.js:2`) | Dokument |
| Formatvorlage «Satzqualität: ausgewogene Zeilen und Silbentrennung» | Formatvorlage (`12-text.js:463`) | Vorlage im Dokument | Dokument |
| Fassungen (Lehr- und Lernfassung) | Befehle `fassung.*` (`56-fassung.js:347,350`) | im Dokument (Ort ungeprüft) | Dokument |

## C. Befunde für die Planung

1. **Stimmung nicht gespeichert.** `setzeStimmung` (`03-glas.js:70-72`) speichert nichts. Nach jedem Laden ist wieder Warmgrau. Für eine Einstellung ist das fehlerhaft.
2. **Zwei Speicher für die Seitenleisten.** `lw1-ui:bereiche` (`03-glas.js`) und `LW.ablage` «bereiche2» (`17b-bereiche.js`). Ob beide gleichzeitig gelten, ist ungeprüft.
3. **Uneinheitliche Schlüssel.** Fünf Werte liegen als roher `localStorage` (`lw-autokorrektur-aus`, `lw-hilfe-aus`, `lw-hilfe-sprache`, `lw-chat-modell`, `lw-chat-effort`), an `lw1-ui:` vorbei. Eine zentrale Liste gibt es nicht.
4. **Zwei Schalter für die Claude-Hilfe** mit demselben Schlüssel (`92-hilfe.js:542`, `90-hilfe-adapter.js:326`). Welcher aktiv ist, ist ungeprüft.
5. **Stimmung doppelt** im Zoom (`19-zoomleiste.js:27`) und in der Statusleiste (`19b-statusleiste.js:162`).
6. **Export-Vorgaben fehlen.** Der Export merkt sich seine Wahl nicht (`17-panel.js`), nur der Handzettel merkt sich seine Anordnung (`76-handzettel.js`).
7. **Speicherort nur Anzeige.** «Wo wird gespeichert?» zeigt nur (`16-rahmen.js:626-634`). Eine Wahl des Speicherorts wurde im Code nicht gefunden (Ort und Art sind fest oder automatisch).
8. **Prüfsprache nicht wählbar.** Nur Deutsch (CH) (`89-sprache-rechtschreibung.js:423-462`).

**Nicht geprüft:** Ob die Schalter tatsächlich so erscheinen (kein Browser-Test), Wahl des Speicherorts in der Desktop-App, welche der zwei Claude-Hilfe-Schalter aktiv ist, Vorlesen-Bereich im Detail.
