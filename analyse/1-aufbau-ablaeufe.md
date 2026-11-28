# Lernwerkzeug: Aufbau, Navigation und Abläufe

Teilbericht 1. Nur gelesen, nichts geändert.

**Quelle:** `/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung/lesekopie/`
Kurzform der Belege: `datei:zeile`, Pfad relativ zu `js/` (JS), `css/` (CSS) oder `geruest.html`.

**Kennzeichnung:** «gelesen» = im Code gesehen, Zeile genannt. «vermutet» = von mir geschlossen, nicht im Code belegt. Nichts wurde im Browser ausprobiert.

**Gelesene Dateien:** `geruest.html`, `00-kern`, `02-ui`, `03-glas`, `04-ablage`, `11-seiten`, `14-band`, `16-rahmen`, `17-panel`, `18-befehlsfeld`, `19-zoomleiste`, `35-htmldossier`, `41-bibliothek-plus`, `50-funktionen`, `58-werkzeugleiste`, `99-start`, dazu in Teilen `20-app`, `34-fassungen`, `40-export-pdf`, `44-import-word`, `48-import-html`, `92-hilfe`, `60-bilder`, `66-folien`, `59-lp-einfuegen` und die CSS-Dateien `10-rahmen`, `05-glas`, `35-htmldossier`, `50-ansichten`.

---

## 1. Aufbau

### 1.1 Screen-Plan (Baum)

```
Fenster (Mindestbreite 1080 px, body overflow:hidden: 10-rahmen.css:6)
├─ KOPF (geruest.html:61-74; 16-rahmen.js:69-94)
│   ├─ links: Logo + Pfad (Brotkrumen)
│   │     Bibliothek / Funktionen:  «Bibliothek» (nur Text)
│   │     Editor:   Bibliothek › Titel › Seite n   (nur «Bibliothek» ist ein Knopf)
│   │     Export:   Bibliothek › Titel › Prüfen und exportieren
│   ├─ Mitte: Umschalter «Bearbeiten | Lernende» (nur im Editor sichtbar, 16-rahmen.js:74)
│   └─ rechts: [Claude-Hilfen] [?]  +  Aktionen je Ansicht
│         Bibliothek: Neues Dokument · Datei übernehmen ▾ · PDF-Werkstatt
│         Editor:     (Vorlesen, nur im Modus Lernende) · Prüfen und exportieren
├─ LINKE SCHIENE (Hauptnavigation, geruest.html:77-89)
│   Bibliothek · Editor · Funktionen · Export
│   + Knöpfe «Fixieren» und «Zuklappen», Griff für die Breite
├─ BÜHNE (eine von vier Ansichten, 16-rahmen.js:5-20)
│   ├─ 1 BIBLIOTHEK (41-bibliothek-plus.js:322)
│   │     Kopf: Titel, Zähler, Suche, «Papierkorb (n)» / «Zurück zur Bibliothek»
│   │     Filterzeile: Art, Klasse, Lernsituation, «Letzte 7 Tage», Gruppieren
│   │     Kartenraster (Karte = Öffnen + «⋯»-Menü + Rechtsklick)
│   │     Leer: «Noch kein Dokument»; Papierkorb leer: «Der Papierkorb ist leer»
│   ├─ 2 EDITOR (geruest.html:93-140)
│   │     BAND: 8 Reiter  Start · Einfügen · Gestaltung · Verweise · Felder · Prüfen · Ansicht · Export
│   │           (14-band.js:189-248) + Rückgängig/Wiederholen + Klappe «Werkzeugzeile ein/aus»
│   │     Körper:
│   │       links  SEITENLEISTE: Reiter Seiten | Gliederung | Ziele
│   │              Fuss: Neue Seite · Aus Vorlage · Sortieren (11-seiten.js:468-479)
│   │       Mitte  WERKZEUGLEISTE (senkrecht: Auswahl V, Text T, Lücke U, Textfeld, Bild,
│   │              Leere Seite, Format übertragen, Hand H, Lupe Z; 58-werkzeugleiste.js:93-106)
│   │              ARBEITSFLÄCHE (Seiten/Folien) + schwebende Leiste bei Markierung (17-panel.js:283)
│   │              ZOOMLEISTE unten: «Seite x / y», − 100 % +, Einpassen, Stimmung (19-zoomleiste.js)
│   │       rechts PANEL: Reiter Eigenschaften | Hinweise (17-panel.js:122-155)
│   ├─ 3 FUNKTIONEN (50-funktionen.js): Tabelle mit 68 Funktionen / DesignCraft-Befehlen,
│   │     Spalten Etappe, «Stand hier: echt / noch gespielt», DesignCraft/WordCraft/DeckCraft
│   └─ 4 EXPORT = «Prüfen und exportieren» (17-panel.js:181-229)
│         Links: Prüfung (Hinweise). Rechts: Karten PDF, Broschüre, Ausfüllbares PDF,
│         Word, PowerPoint, Projektdatei, Drucken
├─ STATUSZEILE (geruest.html:146-158)
│   links: Speicherstand + «Seite x von y · Absatzart / Keine Auswahl»
│   Mitte: Zähler (Wörter)   rechts: Speicherort + [?]
└─ Überlagerungen
    ├─ Dialoge / Fenster (ui.dialog), z. B. «Prüfen und exportieren» als Glasfenster
    ├─ Menüs (Rechtsklick, «⋯», Band-Menüs, «Datei übernehmen»)
    ├─ Toasts (unten Mitte)
    ├─ ⌘K Befehle und Suche (Funktionen, Befehle, «Gehe zu», Seiten)
    └─ HTML-Dossier «Original 1:1»: Vollbildfläche über der ganzen Oberfläche (35-htmldossier.css:2;
       35-htmldossier.js:142-166), mit eigenem Kopf: Text ändern · Speichern · Als PDF drucken · HTML herunterladen · Schliessen
```

Gelesen: alle Teile oben (Zeilen wie angegeben).

### 1.2 Wie man wechselt (gelesen)

| Von → nach | Weg | Beleg |
|---|---|---|
| Ansicht wechseln | Schiene links, ⌘K «Gehe zu», Pfad-Knopf «Bibliothek», Kopfknopf | 16-rahmen.js:382-384; 18-befehlsfeld.js:24-26; 16-rahmen.js:36 |
| Editor/Export ohne offenes Dokument | Toast «Öffne zuerst ein Dokument…», Rücksprung zur Bibliothek | 16-rahmen.js:10 |
| Dokument schliessen | Es gibt keinen «Schliessen»-Befehl. «Zur Bibliothek» lässt das Dokument im Hintergrund offen; «Editor» bringt es zurück | 16-rahmen.js:116-123, 403-406 |
| Modus | Kopf-Umschalter (nur Editor). Im Modus «Lernende» fehlen Band, Panel, Seitenfuss | 10-rahmen.css:68-71 |
| Seitenbereiche | Fixieren / Zuklappen je Bereich; zugeklappt öffnet nur eine dünne Lasche am Rand | 03-glas.js:200-258; 05-glas.css:155-164 |
| Band | 8 Reiter, Klappe; was nicht passt, wandert in «Mehr» | 14-band.js:468-503, 555-566 |

### 1.3 Das Dokument selbst (gelesen)

- Es gibt vier Dokumentarten: Dokument (A4), Präsentation (16:9), Lernpfad-Dossier (Dokument mit `lernpfad`-Merkmal), HTML-Dossier «Original 1:1» (16-rahmen.js:151; 41-bibliothek-plus.js:163; 35-htmldossier.js:1-6).
- Neu anlegen kann man nur die ersten zwei. Die anderen entstehen durch «Datei übernehmen».
- Das Original-Dossier hat eine eigene Oberfläche und ein eigenes Speichermodell (siehe B16).

---

## 2. Bedienung: die wichtigsten Abläufe

Format: Schritte, dann **Haken** (wo es hakt).

### A. Neues Dokument

1. Bibliothek: «Neues Dokument» oben rechts (16-rahmen.js:76) oder im Leerzustand (41-bibliothek-plus.js:278).
2. Dialog: Titel (leer = «Ohne Titel»), Art «Dokument (A4)» oder «Präsentation (16:9)», «Anlegen» (16-rahmen.js:147-159). Enter bestätigt (02-ui.js:152).
3. Das Dokument wird gespeichert, der Editor öffnet, der Fokus liegt im Text (16-rahmen.js:124-134).

**Haken:**
- Der Knopf steht nur in der Bibliothek (16-rahmen.js:76). Im Editor geht es nur über Pfad → Bibliothek oder ⌘K.
- Es gibt keine Wahl einer Vorlage oder Struktur beim Anlegen (nur Art und Titel).
- Misslingt das Anlegen, kommt nur ein Toast (16-rahmen.js:133).

### B. Dokument öffnen

1. Karte anklicken (41-bibliothek-plus.js:161) oder «⋯» → «Öffnen».
2. Das offene Dokument wird zuerst gespeichert, dann geladen (16-rahmen.js:116-123).
3. Editor, Modus «Bearbeiten», Zoom wird eingepasst (16-rahmen.js:413-414).

**Haken:**
- Es gibt keinen Ladezustand zwischen Klick und Editor (16-rahmen.js:117-122). Bei grossen Dokumenten (30+ Teile, 04-ablage.js:78) ist das eine stumme Pause (vermutet).
- Das HTML-Dossier öffnet in einer anderen Oberfläche (Original-Fläche), nicht im Editor (16-rahmen.js:118).
- Die Karte zeigt kein echtes Vorschaubild, nur ein leeres Blatt (41-bibliothek-plus.js:157).

### C. Schreiben und formatieren

1. Band «Start»: Formatvorlage (Auswahl), Schriftart, Drehregler Schriftgrösse, Fett/Kursiv/Unterstrichen, Schriftfarbe, Marker, Listen, Ausrichtung, Zeilenabstand (14-band.js:190-215).
2. Mit markiertem Text gilt ein Knopf für den Text. Mit blosser Schreibmarke ändert er die **Formatvorlage**, also alle Absätze dieser Vorlage (14-band.js:86-88, 141, 298).
3. Bei Markierung erscheint eine kleine Schwebeleiste (Fett, Kursiv, Unterstrichen, Marker, Format übertragen; 17-panel.js:283-301).

**Haken:**
- Wer die Schriftgrösse oder Farbe ohne Markierung ändert, ändert still alle Absätze der Vorlage. Der Hinweis steht nur im Tooltip und im Menükopf (14-band.js:141, 298, 360-361).
- Die Band-Knöpfe haben nur Symbole. Das Wort steht nur bei «Formatvorlagen» (14-band.js:286). Alles andere erscheint erst beim Darüberfahren (data-tipp).
- Der Stand «Auswahl/Absatz» steht in der Statuszeile unten (16-rahmen.js:319-331), weit weg vom Band.

### D. Seite oder Folie hinzufügen

1. Seitenleiste unten: «Neue Seite» / «Neue Folie» (11-seiten.js:471, 398), «Aus Vorlage» (nur Dokument, 11-seiten.js:399, 475).
2. Alternativ: Werkzeugleiste «Leere Seite einfügen» (mit Umschalt: Vorlage; 58-werkzeugleiste.js:89), Rechtsklick auf eine Seitenkarte «Neue Seite danach» (11-seiten.js:254), ⌘K.
3. Die neue Seite kommt nach der aktuellen, wird angezeigt, der Text hat Fokus (11-seiten.js:275-283).

**Haken:**
- Im Band gibt es keinen «Neue Seite»-Knopf (gelesen: `seite.neu` kommt in `14-band.js` nicht vor). Nur «Aus Vorlage» steht im Reiter Gestaltung (14-band.js:225).
- Bei Lernpfad-Dokumenten öffnet derselbe Befehl ein anderes Fenster (59-lp-einfuegen.js:585).
- Duplizieren, Löschen und Verschieben haben keinen sichtbaren Knopf (siehe B4).
- Bei Präsentationen entsteht die neue Folie mit Standard-Layout. Das Layout wählt man danach im Panel (17-panel.js:89-94).

### E. Speichern und Status

1. Es speichert automatisch 1,5 s nach der letzten Änderung (16-rahmen.js:309-315). ⌘S speichert sofort und zeigt «Gespeichert.» (16-rahmen.js:373). Etwa alle 10 Minuten entsteht eine Fassung (16-rahmen.js:252, 295).
2. Status: Statuszeile links unten: «Nicht gespeichert» → «Speichert …» → «Gespeichert 12:34»; rechts der Ort: «Nur in diesem Browser gespeichert» / «In deinem Claude-Konto gespeichert» (16-rahmen.js:253-277).
3. Fehler: roter Chip «Nicht gespeichert: …» mit «Erneut versuchen» (16-rahmen.js:263-265). Zwei Fenster: «Lösen» öffnet den Konflikt-Dialog (16-rahmen.js:266-284).
4. Die Bibliothek warnt bei Browser-Ablage mit einem Chip (41-bibliothek-plus.js:250).

**Haken:**
- Es gibt keinen sichtbaren «Speichern»-Knopf. ⌘S steht nur im Tastenkürzel-Dialog (16-rahmen.js:358).
- Der Fehler erscheint nur klein unten links, kein Toast, kein automatischer neuer Versuch (16-rahmen.js:300-303).
- Die Fehlertexte sind technisch, z. B. «Schreiben: keine Antwort der Ablage.» (04-ablage.js:13).
- Beim Schliessen des Fensters wird nur ein Speichern angestossen, ohne Warnung (16-rahmen.js:417; 10-editor.js:804). Ob es fertig wird, ist offen (vermutet).
- «Offline» wird nicht erkannt. `navigator.onLine` kommt nur für die Claude-Hilfen vor (90-hilfe-adapter.js:39).
- Das HTML-Dossier speichert **nicht** automatisch (siehe B16).

### F. Exportieren

1. Kopfknopf «Prüfen und exportieren» → Glasfenster: links Prüfung (Hinweise), rechts Karten (17-panel.js:239-252).
2. «PDF speichern» → Toast «Das PDF wird erstellt …» (40-export-pdf.js:1100) → Datei wird übergeben → Toast «… wurde übergeben» oder «… wurde gespeichert» (00-kern.js:487, 503).
3. Bei Lehr- und Lernendenfassung wählt man zuerst «Welche Fassung?» (17-panel.js:212-221).

**Haken:**
- Es gibt vier weitere Wege zu Export (siehe B1).
- Es gibt keinen Fortschritt und keinen Abbruch. Ein zweiter Klick gibt «Es wird schon eine PDF-Datei erstellt» (40-export-pdf.js:1098).
- Der Toast sagt nicht, wo die Datei liegt (00-kern.js:487, 503).
- Deaktivierte Karten zeigen den Grund nur als Tooltip (title) (17-panel.js:177). Erst ein Klick bringt einen Toast (00-kern.js:392).

### G. Datei übernehmen

1. Bibliothek: «Datei übernehmen» → Menü: Word (.docx), PowerPoint (.pptx), HTML-Dossier (.html), Projektdatei (16-rahmen.js:78-85).
2. Dateiwahl → Toast «Word-Datei wird gelesen …» (44-import-word.js:674) → es entsteht ein **neues Dokument**, es wird geöffnet, danach kommt ein Bericht «Übernommen / Nicht übernommen / Gut zu wissen» (44-import-word.js:646, 676).
3. HTML-Dossier fragt zuerst: «In Bausteine umwandeln», «Original 1:1», «Bearbeitbar übernehmen» (48-import-html.js:693-702).

**Haken:**
- Aus dem Editor gibt es im Band «Export» nur «Word übernehmen» und «PowerPoint übernehmen» (14-band.js:246). HTML-Dossier und Projektdatei laden gehen nur aus der Bibliothek, ⌘K oder dem Sichern-Dialog.
- «Übernehmen» legt immer ein neues Dokument an und springt dorthin, auch aus dem Editor. Das sagt der Knopf nicht vorher.
- Der Fortschritt ist nur ein Toast von 3,5 s (02-ui.js:105).
- Der HTML-Dialog hat drei gleich aussehende Wahlknöpfe und keinen «Abbrechen»-Knopf (nur X oder Esc) (48-import-html.js:693-702).

### H. Zurück zur Bibliothek

1. Pfad «Bibliothek» im Kopf (16-rahmen.js:36) oder Schiene «Bibliothek».
2. Das Dokument wird gespeichert, die Bibliothek neu gezeichnet (16-rahmen.js:403-406).

**Haken:**
- Das Dokument bleibt im Hintergrund offen. Die Bibliothek zeigt nicht, welches (gelesen: Karten ohne Markierung, 41-bibliothek-plus.js:155-183).
- Die Schiene «Editor» heisst «zurück zum offenen Dokument», sagt das aber nicht.
- Wer die linke Schiene zuklappt, verliert die Hauptnavigation (siehe B20). Es bleibt nur der Pfad.

### I. Löschen (Dokument und Seite)

- **Dokument:** Bibliothek «⋯» → «In den Papierkorb» → Toast mit Knopf «Rückgängig» (41-bibliothek-plus.js:49, 176). Im Papierkorb «Zurückholen» oder «Endgültig löschen» mit Bestätigung (41-bibliothek-plus.js:62-68). 30 Tage, dann endgültig und nur mit einem Toast beim Start (41-bibliothek-plus.js:347-361). Das ist gut gelöst.
- **Seite:** keine Bestätigung. Toast «Seite gelöscht. Mit ⌘Z holst du sie zurück.», ohne Knopf (11-seiten.js:306, 312). Siehe B15.

---

## 3. Befunde und Vorschläge

Aufwand: klein (Stunden), mittel (ein bis wenige Tage), gross (Umbau). Risiko: was kaputtgehen kann.
Alle Befunde sind «gelesen», ausser wo «vermutet» steht. Vorschläge sind Vorschläge und brauchen Davids OK (Regel «nichts still weglassen»).

### 3.1 Doppelte oder unklare Wege

**B1. Export hat fünf Eingänge mit fünf Verhalten (gelesen).**
1. Kopfknopf «Prüfen und exportieren» öffnet ein Glasfenster (16-rahmen.js:93; 17-panel.js:239).
2. Schiene «Export» öffnet die Ansicht «Prüfen und exportieren» (geruest.html:86; 16-rahmen.js:33).
3. ⇧⌘E öffnet die **Ansicht**, nicht das Fenster (16-rahmen.js:375).
4. Band-Reiter «Export», «PDF und Broschüre», ist ein kleines Menü (14-band.js:238-246; Klick → Menü: 14-band.js:273).
5. ⌘K → «PDF und Broschüre» öffnet einen dritten Dialog «PDF und Drucken» (40-export-pdf.js:1130-1186).
- Dazu kommt das PDF-Werkzeug «PDF-Werkstatt» im Bibliothekskopf und im Band «Ansicht» (16-rahmen.js:88; 14-band.js:235).
- *Vorschlag:* Ein Export-Ort. Das Glasfenster ist der Ort, Schiene «Export», ⇧⌘E, Bandknopf und ⌘K öffnen genau dieses Fenster. Den Dialog «PDF und Drucken» und die Ansicht streichen oder zu Verweisen machen.
- *Aufwand:* mittel. *Risiko:* mittel (Tests und Hinweise zeigen auf IDs wie `ansicht-export`, vermutet).

**B2. Dieselbe Sache heisst überall anders (gelesen).**
- Export: «Export» (Schiene, Band-Reiter) / «Prüfen und exportieren» (Kopf, Pfad, Titel) / «PDF und Drucken» / «PDF und Broschüre» (geruest.html:86; 16-rahmen.js:33, 93; 14-band.js:238; 40-export-pdf.js:1178).
- Funktionen: «Funktionen» (Schiene, Titel) / «Funktionen und Vergleich» (⌘K) (18-befehlsfeld.js:24).
- Hilfe: «Hilfe und Optionen» (`?`), «Claude-Hilfen» (Knopf), Reiter «Prüfen» (Grammatik, Thesaurus, Übersetzen), Kontextmenü «Synonyme (mit Claude)» (16-rahmen.js:61, 65; 14-band.js:230; 92-hilfe.js:420-428).
- *Vorschlag:* Wörterliste festlegen, einmal Glossar «UI-Begriffe» und durchziehen. Teilvorschlag: Schiene und Fenster = «Exportieren»; Prüfung wird «Vor dem Export prüfen».
- *Aufwand:* klein bis mittel (Texte, aber auch Tests mit Texten, vermutet). *Risiko:* klein.

**B3. «Seite hinzufügen» an vier Orten mit zwei Verhalten, aber nicht im Band (gelesen).**
- Orte: Seitenleisten-Fuss, Werkzeugleiste, Rechtsklick auf Seitenkarte, ⌘K (11-seiten.js:471, 254; 58-werkzeugleiste.js:89).
- Im Band fehlt der Knopf (`seite.neu` nicht in 14-band.js). Im Band «Gestaltung» steht nur «Aus Vorlage» (14-band.js:225).
- Bei Lernpfad-Dokumenten öffnet derselbe Befehl ein Seitenfenster (59-lp-einfuegen.js:585).
- *Vorschlag:* Im Band Start oder Einfügen einen Knopf «Neue Seite ▾» mit Menü «Leer / Aus Vorlage / Duplizieren». Der Fuss der Seitenleiste bleibt.
- *Aufwand:* klein. *Risiko:* klein.

**B4. Seiten duplizieren, löschen, verschieben: nur Rechtsklick oder Tastatur (gelesen).**
- Die Seitenkarte hat keinen «⋯»-Knopf (11-seiten.js:118-133). Das Menü kommt nur per Rechtsklick (11-seiten.js:445-448). Verschieben per ⌥↑/⌥↓ oder Ziehen; der Hinweis steht klein im Fuss (11-seiten.js:397).
- Die Bibliothek hat den «⋯»-Knopf bereits (41-bibliothek-plus.js:165, 179).
- *Vorschlag:* «⋯»-Knopf an jeder Seitenkarte mit dem vorhandenen Menü (`seitenMenu`). Kein neuer Code für das Menü nötig.
- *Aufwand:* klein. *Risiko:* klein.

**B5. Die Seitenzahl steht an fünf Orten (gelesen).**
- Pfad «Seite n» (16-rahmen.js:26, 45), Statuszeile «Seite n von m» (16-rahmen.js:324), Zoomleiste «Seite x / y» (19-zoomleiste.js:49-51), Panel «Seite n · Layout» (17-panel.js:40), Nummer in der Seitenleiste (11-seiten.js:127).
- *Vorschlag:* Pfad und Statuszeile ohne Seitenzahl. «Seite x / y» bleibt in der Zoomleiste, dem Ort, wo man blättert.
- *Aufwand:* klein. *Risiko:* klein.

**B6. Zwei «?»-Knöpfe und zwei Speicherorte-Anzeigen (gelesen).**
- `?` im Kopf (16-rahmen.js:61) und im Fuss (geruest.html:156) öffnen dasselbe Menü (16-rahmen.js:332-354).
- Speicherort rechts unten (16-rahmen.js:273) und als Chip in der Bibliothek (41-bibliothek-plus.js:250).
- *Vorschlag:* Nur ein `?` (Kopf). Der Speicherstand wandert zur Titelzeile (siehe B13).
- *Aufwand:* klein. *Risiko:* klein.

**B7. Dieselbe Funktion an mehreren Orten, ähnliche Namen für Verschiedenes (gelesen).**
- Gleich: «Format übertragen» in Band, Schwebeleiste, Werkzeugleiste. «Tabelle» im Band Start und Einfügen (beides `tabelle.werkzeug`, 30-tabellen.js:651).
- Verschieden, gleicher Name: «Bild einfügen» (Werkzeugleiste, `bild.frei`: frei platziert) und «Bilder» im Band (`bild.werkzeug`: Dialog zum Einfügen im Text; 58-werkzeugleiste.js:88; 60-bilder.js:542-543).
- Band: Reiter «Einfügen» und darin Start-Knopf «Einfügen» (Zwischenablage; 14-band.js:192) tragen denselben Namen.
- Band: «Suchen und Ersetzen» (14-band.js:215) und «Im Vault suchen» (14-band.js:221) haben dasselbe Suchsymbol. «Vault» ist unerklärt (vermutet: ein Fachbegriff aus Davids Umfeld).
- *Vorschlag:* Beschriftung «Bild (im Text)» / «Bild (frei)». Start-Knopf in «Aus Zwischenablage einfügen» umbenennen. Unterschiedliche Symbole für die zwei Suchen.
- *Aufwand:* klein. *Risiko:* klein.

**B8. Titel umbenennen nur im Panel oder in der Bibliothek (gelesen).**
- Der Titel im Pfad ist reiner Text (16-rahmen.js:43). Umbenennen: Panel-Feld «Titel» (17-panel.js:95-96) oder Bibliothek «⋯» → Umbenennen (16-rahmen.js:190).
- Das Panel ist im Modus «Lernende» weg und kann zugeklappt sein.
- *Vorschlag:* Klick auf den Titel im Pfad macht ihn bearbeitbar.
- *Aufwand:* klein. *Risiko:* klein.

**B9. Dokumentbefehle stecken im Band-Reiter «Export» (gelesen).**
- Dort stehen «Kopie für neue Klasse», «Lernsituation setzen», «In den Papierkorb», «Sichern und Fassungen» (14-band.js:237). Das sind keine Exporte.
- Wo steht «Löschen»? Seite: «Löschen» (11-seiten.js:260). Dokument: «In den Papierkorb» (Band, Bibliothek). Dann «Endgültig löschen» (im Papierkorb). Die alte Direkt-Löschung `loesche()` in 16-rahmen.js:199-209 ist nicht mehr erreichbar, weil `LW.bibliothekPlus` die Ansicht ersetzt (16-rahmen.js:218; vermutet: toter Code).
- *Vorschlag:* Ein «Dokument»-Menü an der Titelzeile (⋯): Umbenennen, Kopie, Kopie für Klasse, Lernsituation, Papierkorb, Fassungen. Der Reiter Export enthält nur Exporte und Übernahmen.
- *Aufwand:* mittel. *Risiko:* mittel.

### 3.2 Entwicklungsreste und tote Knöpfe

**B10. Die Ansicht «Funktionen» ist ein Bau-Verzeichnis in der Hauptnavigation (gelesen).**
- Spalten «Etappe», «Stand hier: echt / noch gespielt», «DesignCraft / WordCraft / DeckCraft»; Listen «68 Funktionen», «568 DesignCraft-Befehle» (50-funktionen.js:6-7, 83-84, 117-128; 14-band.js:12). Der Hauptknopf der Ansicht heisst «Im Editor ausprobieren» (50-funktionen.js:134).
- Das ist für den Bau nützlich, für Lehrpersonen im Alltag Jargon.
- *Vorschlag:* Schiene: «Funktionen» wird zu «Hilfe» oder wandert ins `?`-Menü. Eine Anwenderfassung (Was kann ich tun? Suche) kann bleiben. **Davids Entscheid nötig.**
- *Aufwand:* mittel. *Risiko:* klein.

**B11. Ein toter Band-Knopf und eine tote Menüzeile (gelesen).**
- W13 «Änderungen» (Reiter Prüfen) ist auf Wunsch nicht gebaut. Der Klick öffnet einen Dialog «noch gespielt … Nicht geplant. … Vergleich der drei Programme» mit Etappentabelle (14-band.js:28, 42-62, 232).
- Kontextmenü im Text: «Einfügen ⌘V» ist immer gesperrt (17-panel.js:265).
- *Vorschlag:* W13 ausblenden oder Knopf grau mit Text «Nicht vorgesehen. Nutze «Vergleichen»». «Einfügen» entfernen oder mit Hinweis «⌘V benutzen».
- *Aufwand:* klein. *Risiko:* klein.

### 3.3 Rückmeldung, Zustände, Bestätigung

**B12. Hinweise-Panel: falscher Leertext und widersprüchliche Wörter (gelesen).**
- Leer: «Keine Hinweise. Alle Seiten haben Platz für ihren Inhalt.» (17-panel.js:150). Doch Hinweise kommen aus neun Quellen (Überlauf, Felder, Barrierefreiheit, Serie, Verzeichnis, Kopf/Fuss, Fussnoten, Verweise, Prüfregeln: 10-editor.js:458; 36-felder.js:227 u. a.).
- Im Export: «…davon n Sperren. Hinweise halten den Export nicht auf» (17-panel.js:196). «Sperre» sagt das Gegenteil.
- Beide Reiter heissen «Hinweise»; der Export-Teil heisst «Prüfung».
- *Vorschlag:* Leertext: «Keine Hinweise.» «Sperre» → «Wichtig», «Hinweis» → «Tipp» (oder nur eine Stufe).
- *Aufwand:* klein. *Risiko:* klein.

**B13. Speichern: Stand klein, Fehler leise, kein Offline, keine Warnung beim Schliessen (gelesen, ausser wo vermutet).**
- Siehe Ablauf E. Fehler nur als Chip unten links (16-rahmen.js:263), kein Toast, kein erneuter Versuch, Texte technisch (04-ablage.js:13).
- Beim Schliessen kein Dialog (16-rahmen.js:417; 10-editor.js:804).
- *Vorschlag:* (a) Speicherstand-Pille neben dem Titel im Pfad. (b) Fehler: Toast «Nicht gespeichert. Prüfe die Verbindung.» + Wiederholung alle 30 s + `beforeunload`-Warnung bei offenem Fehler. (c) Offline-Erkennung (`navigator.onLine`) nur für diese Pille. (d) Texte in einfache Sprache.
- *Aufwand:* mittel. *Risiko:* mittel (Speicherpfad berühren: nur Anzeige ändern, nicht A.speichern).

**B14. Fehlende oder nur lokale Zustände (gelesen / vermutet).**
- Editor/Export in der Schiene sind ohne Dokument klickbar und geben nur einen Toast (16-rahmen.js:10; geruest.html:84, 86). *Vorschlag:* grau mit Tooltip.
- Kein Ladeanzeiger beim Öffnen (16-rahmen.js:117-122; gelesen) und keiner beim Export ausser einem Toast (40-export-pdf.js:1100).
- Leere Zustände: gut vorhanden bei Bibliothek, Papierkorb, Ziele, Hinweise (41-bibliothek-plus.js:276, 258; 11-seiten.js:413; 17-panel.js:150).
- Fehlerzustand Bibliothek: gut (16-rahmen.js:243-245; 41-bibliothek-plus.js:330-333).
- «Nichts ausgewählt»: Statuszeile «Keine Auswahl» (16-rahmen.js:329). Das Panel zeigt dann nur Dokumentdaten (17-panel.js:95-110).
- *Aufwand:* klein. *Risiko:* klein.

**B15. Seite löschen ohne Knopf zum Rückgängigmachen (gelesen).**
- Toast «Mit ⌘Z holst du sie zurück» (11-seiten.js:306, 312). Toasts können Knöpfe (02-ui.js:85, 100), und der Papierkorb nutzt das (41-bibliothek-plus.js:49). Nur Mac-Kürzel genannt, obwohl Strg gilt (16-rahmen.js:367 vs. 358).
- *Vorschlag:* Toast mit «Rückgängig»-Knopf, wie beim Papierkorb. Kürzel nach Gerät zeigen oder weglassen.
- *Aufwand:* klein. *Risiko:* klein.

**B16. Das HTML-Dossier «Original» bricht die Regeln (gelesen).**
- Eigene Vollfläche über allem (35-htmldossier.css:2), eigene Knöpfe (35-htmldossier.js:150-157).
- **Kein automatisches Speichern**: «Gespeichert» / «Ungespeicherte Änderungen» (35-htmldossier.js:109-113) und «Speichern» von Hand (96-105).
- «Schliessen» speichert still mit (125-128), der Knopf «Speichern» wirkt also halb überflüssig.
- Öffnet man über ⌘K ein anderes Dokument, werden Änderungen verworfen (35-htmldossier.js:136-138; 16-rahmen.js:107; vermutet für diesen Weg).
- *Vorschlag:* Wie im Editor: automatisch speichern, Stand im gleichen Pill. Vor dem Wegnehmen fragen.
- *Aufwand:* mittel. *Risiko:* mittel.

**B17. Export-Rückmeldung uneinheitlich (gelesen).**
- Toasts: «wurde übergeben» (00-kern.js:487), «wurde gespeichert» (503), «Word-Datei gespeichert: …» (45-export-word.js:1035), «… wird erstellt» (40-export-pdf.js:1100; 42-export-pptx.js:1330).
- Dass die Datei im Download-Ordner liegt, steht nirgends. In der App gibt es feste Ordner (20-app.js:13-15).
- *Vorschlag:* Ein Textmuster: «Als PDF erstellt: Name.pdf», mit «Ordner zeigen» in der App.
- *Aufwand:* klein bis mittel. *Risiko:* klein.

### 3.4 Versteckte Funktionen

**B18. Wichtiges nur per Tastatur oder Rechtsklick (gelesen).**
- ⌘K (Befehle und Suche) hat keinen sichtbaren Knopf. Er steht nur im `?`-Menü (16-rahmen.js:340).
- Tabellenwerkzeuge: «…findest du mit Rechtsklick in der Tabelle» (17-panel.js:73). Ausrichten und Verteilen: «mit Rechtsklick» (17-panel.js:79).
- Werkzeug-Buchstaben V, T, U, H, Z, Leertaste = Hand, Esc = Auswahl (58-werkzeugleiste.js:4-6, 94-105).
- Seiten verschieben: ⌥↑ / ⌥↓ (11-seiten.js:449-455).
- Tastenkürzel gelten für Mac (⌘) obwohl Strg auch geht (16-rahmen.js:367).
- Der Modus der Werkzeugleiste (Hand, Lupe) macht Klicks im Text wirkungslos (58-werkzeugleiste.js:85-106 und `beiKlickSperre`); sichtbar ist nur der gedrückte Knopf. Ein Hinweis fehlt (vermutet).
- *Vorschlag:* Suchfeld «Befehl suchen ⌘K» im Kopf. Rechtsklick-Aktionen auch als Knöpfe im Panel. Hinweisband «Hand-Werkzeug aktiv · Esc».
- *Aufwand:* klein bis mittel. *Risiko:* klein.

### 3.5 Band, Modus, Seitenbereiche

**B19. Das Band ist gross und wenig beschriftet (gelesen).**
- 8 Reiter, mindestens 88 verschiedene Symbole (gezählt aus 14-band.js:189-248). Beschriftet ist nur «Formatvorlagen» (14-band.js:286).
- «Gestaltung» mischt Präsentationswerkzeuge (Folienformat, Master, Layouts, Designs, Foliennummern, Übergänge, Animationen) mit Dokumentwerkzeugen (14-band.js:224-226). Bei einem Dokument sind die ersten grau (66-folien.js:12).
- «Prüfen» hat 19 Knöpfe (14-band.js:230-233).
- *Vorschlag:* Das Band zeigt nur, was für die Art des Dokuments gilt (Folien- oder Seitenwerkzeuge). Texte bei den wichtigsten Gruppen (Einfügen, Prüfen). «Prüfen» in zwei Gruppen mit Beschriftung teilen.
- *Aufwand:* mittel. *Risiko:* mittel.

**B20. Seitenbereiche: Zustand geht verloren, Rückweg ist unauffällig (gelesen, ausser wo vermutet).**
- Fixiert/zugeklappt und Bandklappe werden nicht gemerkt: kein `merke` für `seitenbereich` oder `lw-band--zu` (gelesen: alle `merke`-Aufrufe per Suche; keiner für Seitenbereiche oder Bandklappe; 14-band.js:555-566 setzt nur eine CSS-Klasse).
- Der Rückweg ist eine 5 px breite Lasche am Rand (05-glas.css:159) oder die Zone «Seiten» (05-glas.css:163). Nur Linksbereich: wer die Hauptnavigation zuklappt, hat keine Schiene mehr. Es bleibt der Pfad.
- *Vorschlag:* Zustand mit `A.merke` sichern. Beim Zuklappen einen sichtbaren Knopf im Kopf zeigen («Navigation»).
- *Aufwand:* klein. *Risiko:* klein.

**B21. «Lernende»-Modus erklärt sich nicht (gelesen).**
- Zwei Knöpfe ohne Tooltip oder Beschreibung (geruest.html:66-69). Wirkung: Band, Panel, Seitenfuss weg (10-rahmen.css:68-71); Änderungen sperren mit Toast (00-kern.js:214, 282); Claude-Hilfen gesperrt (92-hilfe.js:386).
- *Vorschlag:* Name «Vorschau Lernende» und ein kurzer Streifen oben: «So sehen es Lernende. Zum Ändern zurück zu «Bearbeiten»».
- *Aufwand:* klein. *Risiko:* klein.

**B22. Fenstergrösse (vermutet).**
- `body{overflow:hidden;min-width:1080px;min-height:620px}` (10-rahmen.css:6). Auf kleineren Fenstern oder Tablets wird abgeschnitten, nicht gescrollt.
- *Vorschlag:* Bei <1080 px Schiene und Panel automatisch zuklappen statt abschneiden.
- *Aufwand:* mittel bis gross. *Risiko:* mittel.

### 3.6 Bibliothek und Übernehmen

**B23. Bibliothek: Karten ohne Vorschau, kein Sortieren, gemerkte Filter (gelesen).**
- Karte: leeres Blatt (41-bibliothek-plus.js:157). Die Mini-Vorschau für Seiten gibt es schon (11-seiten.js:12-31).
- Sortierung fest nach «geändert» (04-ablage.js:119); es gibt keine Wahl.
- Filter und Gruppe werden gemerkt (41-bibliothek-plus.js:19-28) und können Dokumente verbergen. Der Hinweis «n von m angezeigt» erscheint nur mit Filter (307).
- Das offene Dokument ist in der Bibliothek nicht markiert.
- *Vorschlag:* Vorschaubild der ersten Seite, Wahl «Zuletzt geändert / Name», Markierung «Geöffnet».
- *Aufwand:* mittel. *Risiko:* klein.

**B24. «Datei übernehmen» sagt nicht, was passiert (gelesen).**
- Neues Dokument, Sprung dorthin (44-import-word.js:646). Dreifache Frage bei HTML ohne Abbrechen-Knopf (48-import-html.js:693-702). Fortschritt nur ein Toast.
- Namen: «übernehmen» (Bibliothek, Band), «laden» (Projektdatei), «Import» (Befehlsnamen).
- *Vorschlag:* Menütext «Word-Datei als neues Dokument …». Der Dialog bekommt «Abbrechen». Einfaches Wort überall: «übernehmen».
- *Aufwand:* klein. *Risiko:* klein.

**B25. «Speichern» heisst mehrere Dinge (gelesen).**
- Stand der Ablage («Gespeichert»), Datei erzeugen («PDF speichern», «Word speichern», «Projektdatei speichern»), «Sichern und Fassungen», Fassung «festhalten» (17-panel.js:203-208; 14-band.js:237; 34-fassungen.js:384).
- *Vorschlag:* «Speichern» nur für die Ablage. Dateien heissen «Als PDF exportieren». «Sichern» heisst «Fassungen».
- *Aufwand:* klein bis mittel. *Risiko:* klein.

**B26. Claude-Hilfen erscheinen überall (gelesen).**
- Der Knopf steht in jeder Ansicht, auch in der Bibliothek ohne Dokument (16-rahmen.js:64-67; Befehl aktiv ausser im Modus Lernende, 92-hilfe.js:386).
- *Vorschlag:* Nur im Editor zeigen.
- *Aufwand:* klein. *Risiko:* klein.

**B27. Kleinigkeiten (gelesen).**
- Dialoge haben oben ein X und unten oft «Schliessen» (02-ui.js:117, 121).
- Tooltips (data-tipp) nur bei Mauszeiger oder Fokus (14-band.js:286-291, 569; für Touch vermutet nicht erreichbar).
- Seiten-Tipp (Fuss) und Panel-Texte nennen «Wahltaste + Pfeil» und «⌘Z», ohne Alternative für Windows (11-seiten.js:397).

---

## 4. Reihenfolge-Vorschlag (nur zur Einordnung)

| Stufe | Befunde | Warum |
|---|---|---|
| zuerst (klein, wenig Risiko) | B4, B5, B6, B8, B11, B12, B15, B21, B26 | Nur Texte, Knöpfe, Anzeigen; kein Speicherpfad |
| danach | B1, B2, B3, B9, B13, B20, B24, B25 | ändert Wege; braucht Test der Befehls-IDs |
| mit Davids Entscheid | B10, B16, B19, B22 | berührt Inhalt oder Funktionsumfang |

## 5. Nicht gelesen / offen

- **Nicht im Browser geprüft.** Weder Layout noch Verhalten sind gesehen; alles stammt aus dem Code.
- **Nicht gelesen:** `10-editor.js` (Editor-Verhalten im Text), `13-objekte.js`, `54-navigation.js` (Gliederung), `59-*` (Lernpfad) ausser Streiflichtern, `80-pruefregeln.js`, `95-vorlesen.js`.
- **Vermutet (nicht belegt):** Tests und Hinweise hängen an IDs und Texten (Auswirkung auf Umbenennungen); Verhalten bei `beforeunload`; Verhalten des Original-Overlays bei ⌘K; Wirkung auf Touch-Geräte.
- Die Zahlen «mindestens 88 Symbole» und «60 Funktionen echt» sind gezählt: 88 verschiedene Symbolnamen in 14-band.js:189-248; 60 verschiedene `funktionEcht`-Aufrufe über alle Module (davon im Band angeboten, aber **nicht** echt: nur W13).
