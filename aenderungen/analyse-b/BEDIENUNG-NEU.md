# Bedienung neu gedacht: alle Knöpfe, Felder und Funktionen

Auftrag David (29.11.): alle Knöpfe, Bedienfelder und Funktionen durchgehen (wie viele, doppelte, ähnliche, Aufteilung, Position, Einordnung), frei neu denken, Vorschläge machen. **Nur Analyse, nichts gebaut.**

Stand: `ma-vorschau` db1b8a2 (Warmgrau, ein Braunton). Opus B, mit drei Haiku-Subagenten (Bestand) und zwei Sonnet-Subagenten (Doppelte, Gegenstimme).
Belege: **gemessen** = im Browser gezählt oder gesehen (Playwright, 1440×900), **gelesen** = im Code, **vermutet**.
Rohdaten im Ordner `bedienung/`:
- `bestand-band-kopf.md`, `bestand-leisten.md`, `bestand-dialoge-befehle.md` (Haiku)
- `doppelte.md` (Sonnet, 17 Gruppen)
- Bilder `z-*.png`

---

## 1. Zahlen auf einen Blick

| Was | Zahl | Beleg |
|---|---|---|
| Befehle insgesamt | 375 | gemessen (`LW.befehle`) |
| davon beim leeren Dokument gesperrt | 169 (45 %) | gemessen |
| Befehle mit Tastenkürzel | 36 | gemessen |
| Bedienelemente auf dem Bildschirm, Dokument geöffnet (Reiter Start) | 125, davon 33 kleiner als 34 px | gemessen |
| dasselbe in der Präsentation / im Lernpfad (Reiter Lernpfad) | 126 / 88 | gemessen |
| Band-Knöpfe über alle Reiter: Dokument / Präsentation / Lernpfad | 160 / 149 / 168 | gemessen (Haiku) |
| Knöpfe im Reiter Start (Dokument) | 50 | gemessen |
| Werkzeugleiste links | 19 Knöpfe, davon 11 Material | gemessen |
| Bereich rechts | 7 Reiter, nur als Symbol | gemessen |
| Seitenleiste links | 4 Reiter, nur als Symbol, dazu 3 Knöpfe unten | gemessen |
| Statusleiste | 16 Elemente | gemessen |
| Dialoge (Fenster) | 124 Aufrufe in 69 Dateien | gelesen (Haiku) |
| Menüs (Rechtsklick und Klappmenüs) | 32 | gelesen (Haiku) |
| Suchfelder | 12 bis 15, je nach Zählweise | gelesen (Haiku, Sonnet) |

## 2. Was auffällt

### 2.1 Suchen: viele Felder, aber nur zwei echte Suchen für das Ganze
- **Im Dokument suchen** hat drei Eingänge: «Suchen» im Band, die Lupe in der Seitenleiste und ⌘F. Alle drei öffnen dasselbe Feld links (gemessen, Bild `s-band-suchen.png`). Das ist gut so.
- **Befehle suchen** (⌘K, oben rechts) findet Befehle, Seiten, Formen und Reiter (gelesen). Das ist die zweite grosse Suche.
- Dazu kommen Suchfelder *in* den Fenstern: Bibliothek, Material, Symbole, Formen, Sonderzeichen, Bausteine, Ziel für Querverweis, Funktionsverzeichnis, Vaults, PDF-Werkstatt, Gliederung (nur Überschriften). Die meisten sind sinnvoll, weil sie nur das Fenster durchsuchen.
- **Verwirrend:**
  - «Stilsuche» ist keine Suche. Sie prüft Schreibweisen (ß, Anführungszeichen, doppelte Leerzeichen, Du-Form) und korrigiert (gelesen, `81-stilsuche.js`).
  - Das Lupen-Symbol steht auch bei «Zoom 100 %» und beim Werkzeug «Lupe» (gemessen).
  - Die Bibliothek hat ein eigenes Suchfeld und zusätzlich «Befehle suchen» (gemessen).

### 2.2 Gleiche Funktion an mehreren Orten (meist gute Abkürzungen)
Gelesen (Sonnet): Diese Orte rufen denselben Befehl auf.

| Funktion | Orte | Einordnung |
|---|---|---|
| Neue Seite / Folie | Seitenleiste unten, Werkzeugleiste, Band Start (Präsentation), Band Einfügen, Lernpfad-Reiter, Schnellzugriff | zu viele: 4 bis 6 Orte |
| Claude-Hilfen | Knopf ✦ im Kopf **und** Reiter rechts | doppelt. M21 hatte den Kopf-Knopf entfernt, jetzt ist er wieder da |
| Verlauf | Reiter rechts, Band Ansicht | Abkürzung |
| Zoom, Einpassen, Sortieren, Navigation | Statusleiste und Band Ansicht | Abkürzung wie in Word |
| Barrierefreiheit / Hinweise | Statusleiste, Reiter «Hinweise» rechts, Band Überprüfen | drei Wege zu ähnlichen Listen |
| Vault | Band Einfügen «Vault», Reiter rechts «Vaults» | Abkürzung, aber nur auf dem Mac nutzbar |
| Doppelseiten | Band Layout **und** Band Ansicht, dazu Export «Doppelseiten» (anderes Ding) | verwirrend |
| PDF-Werkstatt | Kopf (Bibliothek), Band Ansicht | steht unter «Ansicht», ist aber ein Werkzeug für fremde PDFs |

### 2.3 Gleicher Name, anderes Ding (verwirrend)
Gelesen (Sonnet, von mir an Stichproben nachgelesen):
- **«Formatvorlagen»** gibt es dreimal mit verschiedener Wirkung:
  - die Galerie im Band (zuweisen),
  - der Knopf «Formatvorlagen» im Band (Fenster zum Verwalten),
  - der Reiter rechts (Liste).
  - Dazu kommt das Feld «Formatvorlage» unter Eigenschaften.
- **«Fassung»** hat drei Bedeutungen:
  - frühere Stände («Sichern und Fassungen»),
  - Lehr- und Lernendenfassung («Fassungen» im Reiter Überprüfen),
  - Dateiformat («Projektdatei für ältere Fassung»).
- **«Baustein»** hat vier bis fünf Bedeutungen: Bausteine-Sammlung, Kasten, Lernpfad-Baustein, Textbaustein und «Symbole und Bausteine».
- **«Ziele»** bedeutet in der Seitenleiste die Lernziele, beim Querverweis die Verweisziele.
- **«Ebene nach vorn»** gibt es zweimal mit anderer Wirkung: den Platz auf der Seite oder die ganze Ebene.
- **«Duplizieren / Nach oben / Löschen»** betrifft im Lernpfad-Reiter den Baustein, im Menü der Seitenleiste die Seite.
- **«Speichern»** steht in 12 Befehlstiteln. Nur einer speichert wirklich (`dokument.speichern`), die anderen schreiben Dateien (gelesen).
- Das Menü **«Rückgängig-Verlauf öffnen»** (▾ neben Rückgängig) zeigt keinen Verlauf, sondern nur die letzte Aktion (gelesen).

### 2.4 Ordnung: Welcher Bereich hat welche Aufgabe?
- **Werkzeugleiste links (19):**
  - Es sind 4 Werkzeuge, 4 Befehle (Bild, Leere Seite, Format übertragen, Stift) und 11 Material-Knöpfe (gemessen).
  - Die Material-Knöpfe öffnen alle dasselbe Material-Fenster, nur mit einer anderen Art vorgewählt (gelesen).
  - Gewollt so durch Entscheid M21: «Material neben der Seite».
- **Band Einfügen** hat kein Bild, keine Form, kein Symbol und kein Schaubild. Das ist absichtlich so festgelegt (gelesen, `14c-band-daten.js:771–777`, M21). Wer Word kennt, sucht dort zuerst (vermutet).
- **Band Layout (Dokument, 38 Elemente):**
  - 17 davon sind Objektbefehle (Ganz nach vorn, Gruppieren, Drehen, Verankern …).
  - Der Kontextreiter «Objekt» führt sie nochmals (gelesen).
  - **Seitenränder** und **Papierformat** fehlen im Band. Sie stehen nur rechts unter Eigenschaften (gemessen).
- **Lernpfad:**
  - Das Band zeigt alle Reiter des Dokuments mit denselben 166 Elementen, dazu den Reiter «Lernpfad» (gemessen).
  - Der Reiter «Lernpfad» hat einen Knopf «Eigenschaften», der dasselbe zeigt wie der Reiter rechts (vermutet).
- **Bereich rechts:**
  - M21 hatte 3 Reiter vorgesehen (Eigenschaften, Hinweise, Claude). Heute sind es 7 (dazu Formatvorlagen, Auswahl, Verlauf, Vaults), alle nur als Symbol (gemessen).
  - Ein Symbol allein sagt nicht, was dahinter ist.
- **Kopf:**
  - «Drucken» steht in der Vorgabe des Schnellzugriffs, druckt im Browser aber nicht (gelesen).
  - Unten steht dazu «Nur Browser» (gemessen).
- **Statusleiste:** Der Knopf «Stimmung» ist eine Einstellung, kein Zustand (gemessen: steht zwischen Zoom und «Nur Browser»).
- **Tastenkürzel:**
  - ⌘C, ⌘X und ⌘V sind zweimal belegt, für Text und für Objekte (gelesen).
  - Für Lernpfad-Bausteine gibt es eine dritte Zwischenablage (gelesen).
  - Ob das im Alltag stört, ist nicht geprüft.

---

## 3. Frei gedacht: ein Grundsatz

**Jeder Bereich hat genau eine Frage, die er beantwortet.** M21 hatte das schon so festgelegt. Seither sind wieder Dinge an mehrere Orte gewandert.

| Bereich | Frage | Gehört hinein | Gehört nicht hinein |
|---|---|---|---|
| Kopf | Wo bin ich, und wie komme ich weg? | Pfad, Bearbeiten/Vorschau, Rückgängig, Exportieren, Befehle suchen, Hilfe | Claude, Drucken |
| Band | Was mache ich mit Text und Seite? | Schrift, Absatz, Formatvorlagen, Einfügen, Seite einrichten, Prüfen, Ansicht | Objektbefehle ausserhalb des Kontextreiters |
| Werkzeugleiste links | Womit arbeite ich auf der Seite? | Werkzeuge (Auswahl, Text, Form, Stift, Lupe, Format übertragen) und **ein** Knopf Material | 10 einzelne Material-Arten |
| Seitenleiste links | Wie ist das Dokument aufgebaut? | Seiten, Gliederung, Suche, Ziele | – |
| Bereich rechts | Was ist gewählt, und was fällt auf? | Eigenschaften, Hinweise, Claude | Verlauf, Vaults, Auswahl, Formatvorlagen als feste Reiter |
| Statusleiste | Wie ist der Zustand? | Speicherstand, Seite, Wörter, Sprache, Zoom | Stimmung |

---

## 4. Vorschläge (einzeln wählbar)

Jeder Vorschlag hat eine Nummer **C1, C2, …**. Bei jedem steht, was du merkst, was er kostet und ob er einem früheren Entscheid widerspricht.

### C1 · Ein Knopf «Material» statt elf
- **Was du merkst:** Links stehen 9 statt 19 Knöpfe. Ein Knopf «Material» öffnet das Material-Fenster. Dort wählst du die Art (Fotos, Icons, Formen …); das Fenster hat dafür schon Reiter (gelesen, `98b-material.js:28`). Beim Überfahren zeigt die Schwebe die zuletzt benutzten.
- **Warum:** Die Leiste wird ruhiger, und jedes Werkzeug ist sofort erkennbar. Heute sind 58 % der Leiste Material (gemessen).
- **Kosten:** klein bis mittel. Die Arten brauchst du dann einen Klick später.
- **Widerspricht M21** (11 Material-Knöpfe, Entscheid David). Möglich ist auch eine Zwischenlösung: Die 11 bleiben, aber zugeklappt unter einem Knopf «Material ▸».

### C2 · Zwei Suchen mit klaren Namen, «Stilsuche» umbenennen
- **Was du merkst:**
  - Oben heisst es «Befehle suchen» (⌘K), links «Im Dokument suchen» (⌘F). Daran ändert sich nichts.
  - «Stilsuche» heisst neu «Schreibweise prüfen» und steht im Reiter Überprüfen.
  - «Zoom 100 %» bekommt ein anderes Symbol als die Lupe.
  - Die Bibliothek behält ihr Suchfeld. Der Knopf «Befehle suchen» in der Bibliothek bleibt (findet dort Funktionen).
- **Kosten:** klein (Namen und ein Symbol).
- **Widerspricht:** nichts.

### C3 · Bereich rechts: drei feste Reiter mit Namen
- **Was du merkst:**
  - Rechts stehen nur noch die drei Reiter «Eigenschaften», «Hinweise» und «Claude», mit Wort statt nur Symbol.
  - Verlauf, Auswahl, Formatvorlagen und Vaults öffnen sich als Reiter nur, wenn du sie aufrufst (Band, ⌘K), und lassen sich wieder schliessen.
- **Warum:** So war es in M21 freigegeben. Sieben Symbole ohne Wort sind schwer zu unterscheiden (gemessen: 7 Symbole, je 24 × 28 px).
- **Kosten:** mittel (Datei `17-panel.js`, `17b-bereiche.js`).
- **Widerspricht:** nichts. Es stellt M21 wieder her.

### C4 · Claude nur an einem Ort
- **Was du merkst:** Der Knopf ✦ oben verschwindet, Claude ist rechts im Reiter. Oder umgekehrt: Der Knopf oben bleibt und öffnet genau diesen Reiter (heute tut er das schon, gelesen). Dann ist es eine Abkürzung und bleibt.
- **Frage an dich:** Brauchst du den Knopf oben? M21 hatte ihn entfernt, laut `STAND.md:349` war das offen bei dir.
- **Kosten:** klein.

### C5 · Kopf aufräumen: Drucken und «Rückgängig-Verlauf»
- **Was du merkst:**
  - «Drucken» steht nicht mehr vorgewählt im Schnellzugriff, weil der Browser direktes Drucken nicht erlaubt. Drucken geht weiter über Exportieren › PDF.
  - Das kleine ▾ neben Rückgängig zeigt die echte Liste der letzten Schritte, wie in Word. Oder es fällt weg.
- **Kosten:** klein.
- **Widerspricht:** nichts.

### C6 · Formatvorlagen: ein Wort, ein Ort zum Verwalten
- **Was du merkst:**
  - Die Galerie im Band bleibt (zuweisen).
  - Der Knopf daneben heisst «Formatvorlagen verwalten».
  - Der Reiter rechts «Formatvorlagen» fällt weg, seine Liste steht im Fenster «Formatvorlagen verwalten».
  - Das Feld «Formatvorlage» unter Eigenschaften bleibt.
- **Kosten:** mittel.
- **Widerspricht:** nichts.

### C7 · Ein Wort für eine Sache (Fassung, Baustein, Ziele, Speichern)
Vorschlag für die Wörter, die Wahl liegt bei dir. Die Wörter kommen in `aenderungen/wortliste.html`.

| Heute | Neu |
|---|---|
| «Sichern und Fassungen» (frühere Stände) | «Frühere Stände» |
| «Fassungen» (Lehr- und Lernendenfassung) | bleibt «Fassung» |
| «Projektdatei für ältere Fassung» | «Projektdatei (älteres Format)» |
| Kasten | «Kasten» (nicht «Baustein») |
| Textbaustein | bleibt |
| Lernpfad-Baustein | bleibt «Baustein» |
| Bausteine-Sammlung | «Vorrat» |
| «Ziele» in der Seitenleiste | «Lernziele» |
| Datei-Befehle mit «… speichern» | «Als PDF exportieren», «Als Word exportieren» usw. Nur Speichern heisst «Speichern» |

- **Kosten:** klein bis mittel (Texte, Suchbegriffe in ⌘K müssen die alten Wörter weiter finden).
- **Passt zu B5** (Sprache).

### C8 · Band Layout: Seite zuerst, Objekte in den Kontextreiter
- **Was du merkst:**
  - Layout beginnt mit «Seite einrichten»: Ränder, Ausrichtung, Papierformat (A4/A3/A2, aus A9) und Doppelseiten.
  - Die Objektbefehle (vorn/hinten, Gruppieren, Drehen, Verankern) stehen nur im Kontextreiter «Objekt», der erscheint, wenn ein Objekt gewählt ist.
  - «Doppelseiten» steht nicht mehr zusätzlich unter Ansicht.
- **Warum:** Seitenränder stehen heute nur rechts (gemessen). In Word stehen sie unter Layout.
- **Kosten:** mittel (`14c-band-daten.js`).
- **Widerspricht:** nichts. M21 hat das Innere der Reiter nicht neu geordnet.

### C9 · Band Einfügen: ein Knopf «Bild und Material»
- **Was du merkst:** Im Band Einfügen steht vorne ein Knopf «Bild und Material». Er öffnet dasselbe Material-Fenster wie links. Links bleibt alles.
- **Warum:** Wer Word kennt, sucht Bilder unter Einfügen (vermutet).
- **Kosten:** klein.
- **Widerspricht** dem M21-Grundsatz «jede Sache an genau einem Ort» (es ist eine zweite Tür). Darum nur, wenn du das willst.

### C10 · Neue Seite: zwei Orte statt sechs
- **Was du merkst:**
  - «Neue Seite» steht unten in der Seitenleiste (mit «Aus Vorlage») und im Band Einfügen. Dazu kommt ⌘K.
  - Der Knopf «Leere Seite einfügen» in der Werkzeugleiste fällt weg.
  - Im Schnellzugriff ist «Neue Seite» weiterhin wählbar, aber nicht vorgewählt.
- **Kosten:** klein.
- **Widerspricht** M21 (dort steht «Leere Seite» in den Werkzeugen).

### C11 · Stimmung zu den Optionen
- **Was du merkst:** Der Stimmungsknopf unten rechts zieht ins Menü «?» (Hilfe und Optionen) unter «Aussehen». Die Statusleiste zeigt nur noch Zustand und Zoom.
- **Kosten:** klein.
- **Widerspricht:** nichts. Mit Warmgrau als Vorgabe wird die Stimmung selten gewechselt (vermutet).

### C12 · Lernpfad: nur passende Reiter
- **Was du merkst:**
  - Im Lernpfad blendet das Band Reiter und Gruppen aus, die dort nichts bewirken.
  - Welche das sind, muss ich erst im Lernpfad messen. Kandidaten (vermutet): Seriendruck, Ausfüllfelder, Kopf- und Fusszeile, Textfluss, Spalten.
  - Der Knopf «Eigenschaften» im Reiter Lernpfad öffnet den Reiter rechts.
- **Kosten:** mittel. Vorher eine Messung, welche Befehle im Lernpfad gesperrt sind.
- **Widerspricht:** nichts. Das Lernpfad-Design bleibt (Entscheid David).

### C13 · Gesperrtes in ⌘K nach hinten
- **Was du merkst:** In «Befehle suchen» stehen Befehle, die gerade nicht gehen, unten in der Liste, grau und mit Grund (der Grund kommt aus B2).
- **Warum:** 45 % der Befehle sind beim leeren Dokument gesperrt (gemessen).
- **Kosten:** klein.

---

## 5. Was ich nicht geprüft habe
- Die Inhalte der 124 Dialoge habe ich nur über die Liste von Haiku gelesen, nicht geöffnet.
- Kontextreiter (Objekt, Bild, Tabellenentwurf, Tabellenlayout) sind nicht gemessen, weil im Test nichts gewählt war.
- Ob die doppelten Tastenkürzel im Alltag stören, ist nicht geprüft.
- Schmale Fenster (unter 1440 px) und die Mac-App sind nicht geprüft.
- Die Zahlen der Haiku-Listen habe ich an Stichproben nachgezählt (Band Start 50, Werkzeugleiste 19, Bereich rechts 7). Sie stimmen.

## 6. Reihenfolge, wenn du baust
1. Ohne Widerspruch und klein: C2, C5, C11, C13.
2. Mittel, ohne Widerspruch: C3, C6, C7, C8.
3. Nur mit deinem Entscheid, weil sie M21 ändern: C1, C4, C9, C10.
4. Erst messen, dann vorschlagen: C12.
