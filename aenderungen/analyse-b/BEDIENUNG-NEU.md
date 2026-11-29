# Bedienung neu gedacht: alle Knöpfe, Felder und Funktionen

Auftrag David (29.11.): alle Knöpfe, Bedienfelder und Funktionen durchgehen (wie viele, doppelte, ähnliche, Aufteilung, Position, Einordnung), frei neu denken, Vorschläge machen. **Nur Analyse, nichts gebaut.**

Stand: `ma-vorschau` db1b8a2 (Warmgrau, ein Braunton). Opus B, mit drei Haiku-Subagenten (Bestand) und zwei Sonnet-Subagenten (Doppelte, Gegenstimme). Befunde der Subagenten an Stichproben selbst nachgeprüft.
Belege: **gemessen** = im Browser gezählt oder gesehen (Playwright, 1440×900), **gelesen** = im Code, **vermutet**.
Bild vorher und nachher (C1, C6, C8, C11): `bedienung/bedienung-vorher-nachher.png`.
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
| Claude-Hilfen | Knopf ✦ im Kopf **und** Reiter rechts | Abkürzung: der Knopf öffnet den Reiter. So von dir entschieden am 28.11. (AUFTRAG.md, E4 geändert) |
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
  - M21 hatte 3 Reiter vorgesehen (Eigenschaften, Hinweise, Claude). Heute sind es 7 (dazu Formatvorlagen, Auswahl, Verlauf, Vaults), je 24 × 28 px (gemessen).
  - Die Namen sind da, aber nur für Vorleseprogramme, für das Auge versteckt (gelesen, `34-panel.css:79`). Wer sieht, hat nur das Symbol.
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
| Kopf | Wo bin ich, und wie komme ich weg? | Pfad, Bearbeiten/Vorschau, Rückgängig, Exportieren, Befehle suchen, Claude (Abkürzung), Hilfe | Drucken im Browser |
| Band | Was mache ich mit Text und Seite? | Schrift, Absatz, Formatvorlagen, Einfügen, Seite einrichten, Prüfen, Ansicht | Objektbefehle ausserhalb des Kontextreiters |
| Werkzeugleiste links | Womit arbeite ich auf der Seite? | Werkzeuge (Auswahl, Text, Form, Stift, Lupe, Format übertragen) und Material (einklappbar) | – |
| Seitenleiste links | Wie ist das Dokument aufgebaut? | Seiten, Gliederung, Suche, Ziele | – |
| Bereich rechts | Was ist gewählt, und was fällt auf? | Eigenschaften, Hinweise, Claude, dazu die Arbeitslisten (Formatvorlagen, Auswahl, Verlauf, Vaults) | Reiter ohne sichtbares Wort |
| Statusleiste | Wie ist der Zustand? | Speicherstand, Seite, Wörter, Sprache, Zoom | Stimmung |

---

## 4. Vorschläge (einzeln wählbar)

Jeder Vorschlag hat eine Nummer **C1, C2, …**. Bei jedem steht, was du merkst, was er kostet und ob er einem früheren Entscheid widerspricht. Eine Sonnet-Gegenstimme hat alle Vorschläge geprüft. Ihre Einwände habe ich an den wichtigen Stellen selbst nachgelesen und eingearbeitet.

### C1 · Material-Knöpfe links: zuklappbar statt elf offen
- **Was du merkst:**
  - Links steht ein Knopf «Material ▸». Ein Klick klappt die 11 Arten auf, wie heute: Überfahren zeigt die Schwebe, ein Klick öffnet das Fenster bei dieser Art.
  - Zugeklappt hat die Leiste 9 statt 19 Knöpfe.
  - Die Leiste merkt sich, ob du sie offen oder zu willst.
- **Warum:** 58 % der Leiste sind Material (gemessen). Werkzeuge wie Auswahl, Text und Lupe gehen darin unter.
- **Kosten:** klein bis mittel. Zugeklappt braucht es einen Klick mehr.
- **Berührt M21** (11 Material-Knöpfe neben der Seite, Entscheid David). Die Knöpfe bleiben erhalten, nur einklappbar. Der weitergehende Weg «ein Knopf, Arten nur im Fenster» würde M21 widersprechen. Den empfehle ich nicht, weil der direkte Griff zur Art verloren ginge.

### C2 · Zwei Suchen mit klaren Namen, «Stilsuche» umbenennen
- **Was du merkst:**
  - Oben heisst es «Befehle suchen» (⌘K), links «Im Dokument suchen» (⌘F). Daran ändert sich nichts.
  - «Stilsuche» heisst neu «Schreibweise prüfen». ⌘K findet sie weiterhin auch unter «Stilsuche».
  - «Zoom 100 %» bekommt ein anderes Symbol als die Lupe.
- **Kosten:** klein (Namen und ein Symbol).
- **Widerspricht:** nichts.

### C3 · Bereich rechts: Wörter sichtbar machen
- **Was du merkst:**
  - Der gewählte Reiter rechts zeigt sein Wort neben dem Symbol (zum Beispiel «⚙ Eigenschaften»). Die anderen zeigen ihr Wort beim Überfahren wie heute.
  - Die sieben Reiter bleiben. Sie lassen sich schon heute schliessen und unten andocken (gelesen, `17b-bereiche.js:255`).
- **Warum:** Wer sieht, hat heute nur das Symbol. Das Wort ist nur für Vorleseprogramme da (gelesen, `34-panel.css:79`).
- **Kosten:** klein (CSS).
- **Widerspricht:** nichts.
- *Geändert nach der Gegenstimme:* Mein erster Vorschlag, nur drei feste Reiter zu behalten, hätte Formatvorlagen, Auswahl und Verlauf jedes Mal neu öffnen lassen. Das wäre ein Verlust.
- *Nachtrag beim Bild (gemessen):* Das Wort des gewählten Reiters steht schon als Überschrift direkt darunter («Eigenschaften»). Ein zweites Wort im Reiter passt bei sieben Reitern nicht in die Breite (174 px). C3 bringt darum wenig. Ich empfehle ihn nicht mehr.

### C4 · (gestrichen) Claude nur an einem Ort
- Du hast am 28.11. entschieden: Der Knopf oben bleibt (`AUFTRAG.md`, E4 geändert; gelesen in `16-rahmen.js:174`). Er öffnet den Reiter rechts und ist damit eine Abkürzung. Kein Vorschlag mehr.

### C5 · Kopf aufräumen: Drucken und das ▾ neben Rückgängig
- **Was du merkst:**
  - «Drucken» ist im Browser nicht mehr vorgewählt im Schnellzugriff, weil der Browser direktes Drucken nicht erlaubt. In der Mac-App bleibt er.
  - Die Export-Ansicht zeigt dafür die Karte «Zum Drucken als PDF speichern».
  - Das kleine ▾ neben Rückgängig heisst so, wie es wirkt («Letzte Aktion»), und hat unten «Ganzen Verlauf zeigen», das öffnet den Reiter Verlauf.
- **Kosten:** klein.
- **Widerspricht:** nichts.

### C6 · Formatvorlagen: richtige Namen, alles bleibt
- **Was du merkst:**
  - Der Band-Knopf neben der Galerie heisst «Formatvorlagen verwalten».
  - Der Reiter rechts heisst «Formatvorlagen» und bleibt (Liste neben dem Text).
  - In der Präsentation öffnet «Schriftarten» dasselbe Fenster. Dort heisst der Knopf dann auch «Formatvorlagen verwalten».
- **Kosten:** klein (Namen).
- **Widerspricht:** nichts.
- *Geändert nach der Gegenstimme:* Ich hatte zuerst vorgeschlagen, den Reiter wegzunehmen. Dann fehlt aber die Liste neben dem Text.

### C7 · Ein Wort für eine Sache (Fassung, Baustein, Ziele, Speichern)
Vorschlag für die Wörter, die Wahl liegt bei dir. Die Wörter kommen in `aenderungen/wortliste.html`, und ⌘K findet auch die alten Wörter.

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

- **Kosten:** klein bis mittel.
- **Passt zu B5** (Sprache).

### C8 · Band Layout: Ränder und Papierformat dazu
- **Was du merkst:**
  - Die Gruppe «Seite einrichten» (gibt es schon, gelesen `14c-band-daten.js:441–450`) bekommt «Seitenränder» (Klappmenü: Normal, Schmal, Breit, Eigene …) und «Format» (A4, A3, A2, aus A9).
  - «Doppelseiten» steht nur noch unter Layout, nicht mehr zusätzlich unter Ansicht. «Doppelseiten-PDF» unter Ansicht bleibt, das ist ein Export.
  - Die Objektbefehle bleiben, wo sie sind.
- **Warum:** Ränder und Format stehen heute nur rechts unter Eigenschaften (gemessen). In Word stehen sie unter Layout.
- **Kosten:** klein bis mittel.
- **Widerspricht:** nichts.
- *Geändert nach der Gegenstimme:* Objektbefehle nur im Kontextreiter wären ohne Auswahl nicht mehr per Reiter zu finden. Darum bleiben sie.

### C9 · Band Einfügen: ein Knopf «Bild und Material»
- **Was du merkst:** Im Band Einfügen steht vorne ein Knopf «Bild und Material». Er öffnet dasselbe Material-Fenster wie links. Links bleibt alles.
- **Warum:** Wer Word kennt, sucht Bilder unter Einfügen (vermutet).
- **Kosten:** klein.
- **Widerspricht** dem M21-Grundsatz «jede Sache an genau einem Ort». M21 hat Bilder bewusst aus Einfügen genommen. Darum nur mit deinem ausdrücklichen Ja.

### C10 · «Neue Seite»: richtige Namen statt weniger Orte
- **Was du merkst:**
  - Die Orte bleiben, aber jeder Knopf sagt, was er tut:
    - Seitenleiste und Band: «Neue Seite» (nach der aktuellen Seite, mit deren Art)
    - Werkzeugleiste: «Leere Seite» (Umschalt: «Aus Vorlage»)
    - Lernpfad: «Neue Lernpfad-Seite»
  - In der Präsentation heisst alles «Folie».
- **Warum:** Die Knöpfe tun nicht dasselbe (gelesen: `11-seiten.js:390`, `58-werkzeugleiste.js:144`, `14e-band-kontext.js:308`). Verwirrend ist der gleiche Name, nicht die Zahl der Orte.
- **Kosten:** klein (Namen).
- **Widerspricht:** nichts.
- *Geändert nach der Gegenstimme:* Ich hatte zuerst vorgeschlagen, den Knopf in der Werkzeugleiste zu streichen. Das widerspricht M21, und die Knöpfe tun nicht dasselbe.

### C11 · Stimmung zu den Optionen
- **Was du merkst:**
  - Der Stimmungsknopf unten rechts zieht ins Menü «?» (Hilfe und Optionen) unter «Aussehen», als Liste mit allen vier Stimmungen statt reihum weiterschalten.
  - ⌘K findet «Stimmung» weiterhin.
  - Die Statusleiste zeigt nur noch Zustand und Zoom.
- **Kosten:** klein.
- **Widerspricht:** nichts.

### C12 · Lernpfad: erst messen, welche Reiter dort wirken
- **Was du merkst:** zuerst nichts. Ich messe, welche Band-Befehle im Lernpfad gesperrt sind oder nichts bewirken. Danach mache ich einen belegten Vorschlag, was dort ausgeblendet wird.
- **Warum:** Das Lernpfad-Band zeigt alle 166 Elemente des Dokuments (gemessen). Welche davon dort nichts tun, weiss ich noch nicht.
- **Kosten:** eine Messung, etwa 20 Minuten (geschätzt).

### C13 · (gestrichen) Gesperrtes in ⌘K nach hinten
- Die Suche macht das schon: Ohne Suchwort blendet sie gesperrte Befehle aus. Mit Suchwort zeigt sie sie mit der Zeile «Geht hier nicht: …» (gelesen, `18-befehlsfeld.js:148, 165–169`, aus B2). Kein Vorschlag mehr.

### C14 · Vorführen im Unterricht: Bedienung der Lehrperson
- **Was du merkst:** noch offen. Die Bedienleiste während der Bildschirmpräsentation (vor, zurück, Stift, schwarzer Bildschirm, Notizen, Lektionsuhr) habe ich nicht gezählt.
- **Vorschlag:** eine eigene kleine Analyse wie diese, nur für das Vorführen. Ein Beamer ist im Unterricht der häufigste Ort, an dem das Werkzeug sichtbar ist.
- **Kosten:** eine Analyse, etwa 30 Minuten (geschätzt).

### C15 · Schmale Fenster messen
- **Was du merkst:** noch offen. Alle Zahlen gelten für 1440 × 900. Viele Schul-Laptops haben 1366 × 768 (vermutet).
- **Vorschlag:** dieselbe Zählung bei 1366 × 768 und 1280 × 720: Was rutscht ins «Mehr», was wird abgeschnitten? Erst danach lassen sich C1 und C8 sicher entscheiden.
- **Kosten:** eine Messung, etwa 20 Minuten (geschätzt).

---

## 5. Was ich nicht geprüft habe
- Die Inhalte der 124 Dialoge habe ich nur über die Liste von Haiku gelesen, nicht geöffnet.
- Kontextreiter (Objekt, Bild, Tabellenentwurf, Tabellenlayout) sind nicht gemessen, weil im Test nichts gewählt war.
- Ob die doppelten Tastenkürzel (⌘C/⌘X/⌘V für Text, Objekt und Baustein) im Alltag stören, ist nicht geprüft. Eine Übersicht der Tastenkürzel gibt es schon im Menü «?» (gelesen, `16-rahmen.js:628`).
- Schmale Fenster und die Mac-App sind nicht geprüft (siehe C15).
- Die Zahlen der Haiku-Listen habe ich an Stichproben nachgezählt (Band Start 50, Werkzeugleiste 19, Bereich rechts 7). Sie stimmen.

## 6. Empfehlung
1. **Sofort machbar, klein, ohne Widerspruch:** C2, C5, C6, C10, C11. Das sind fast nur Namen und kleine Verschiebungen. Wirkung: Jedes Ding sagt, was es tut.
2. **Mittel, ohne Widerspruch:** C7 (Wörter, deine Wahl) und C8 (Ränder und Format im Band).
3. **Nur mit deinem Entscheid, weil M21 berührt:** C1 (Material einklappbar), C9 (zweite Tür für Bilder).
4. **Zuerst messen:** C12 (Lernpfad), C14 (Vorführen), C15 (schmale Fenster).
5. **Gestrichen nach Prüfung:** C4, C13 (gibt es schon oder ist von dir entschieden).
