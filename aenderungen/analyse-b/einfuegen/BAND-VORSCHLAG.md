> VORSCHLAG, noch nicht von David freigegeben (Stand 29.11.2026, 12:50 Schweizer Zeit). Seite für David: https://claude.ai/artifact/3VNXbP1ZkWA7Lg9ofZyZcf

# Band neu ordnen: Vorschlag

Stand der Belege: **gelesen** (Code in `src/js/` der Kopie `wb`). Nichts im Browser geprüft, nichts geändert. Zeilenangaben: `14c` = `14c-band-daten.js`, `14f` = `14f-band-praesentation.js`.
Alles mit «Frage an David» ist ein Vorschlag und braucht sein OK. Nichts wird gestrichen ohne diese Frage.

---

## 1. Die Begriffe (für David)

**Link, Sprung, Querverweis, Verweise**
- **Link** (`link.einfuegen`, 55-verweise.js:510): Ein Wort oder ein Objekt führt beim Klick zu einem Ziel. Ziel: eine Webadresse, eine E-Mail, ein Absatz oder eine Seite.
- **Sprungknopf** (`sprungknopf.einfuegen`, 61-spruenge.js:314): Ein fertiger Knopf auf der Seite oder Folie, zum Beispiel «Weiter», «Zurück», «Zum Anfang». Innen ist es ein Link, aber als sichtbares Objekt.
- **Querverweis** (`verweis.einfuegen`, 55-verweise.js:511): Ein Feld im Text wie «siehe Abbildung 3, Seite 5». Die Nummer rechnet sich selbst neu. Es ist kein Klick-Ziel im engeren Sinn.
- **«Links und Sprünge»** (`spruenge.zeigen`, 61:315) und **«Verweise und Links»** (`verweise.zeigen`, 55:509): zwei Übersichten mit fast gleichem Namen. Ob sie dasselbe zeigen, ist **ungeprüft**. Das muss im Browser angeschaut werden, bevor man sie zusammenlegt.
- Fazit: Das sind drei Dinge zum Einfügen (Link, Sprungknopf, Querverweis) und eine Übersicht dazu. Heute stehen sie auf zwei Reitern und in vier Knöpfen.

**Bausteine**
- **Dossier-Bausteine** (`varianten.zeigen`, 17g): die grosse Galerie mit allem, was zu deinen Dossiers passt. Das sind Kästen (14 Bauteile, 94 Varianten), Lernpfad, Felder und Lerncheck, Tabellen, Nachschlagen, Titel- und Trennseiten, Schaubilder und Piktogramme. Alles ist normaler, bearbeitbarer Text. Farbe und Stil lassen sich umschalten. Die linke Werkzeugleiste ruft dieselbe Galerie auf (58-werkzeugleiste.js:131).
- **Eigene Bausteine** (`bausteine.zeigen`, 57): die eigene Sammlung. Man markiert etwas, sichert es, und holt es später wieder. Dazu kommen ein paar mitgelieferte Bausteine.
- **Textbausteine / AutoText** (`autotext.einfuegen`, 82): ein Kürzel, das beim Tippen (Tab oder F3) zu einem Textstück wird, zum Beispiel «mfg» zum Schlusssatz. Es ist reiner Text, kein Layout.
- **Alter «Kasten»** (`kasten.einfuegen`, 59): 24 feste Kastenarten wie Merken, Kernfrage, Schritte. Der Kasten ist ein fester Block. Der Text lässt sich nur in einem Dialog ändern, nicht direkt auf der Seite (59-kasten.js, Kopf). Im Band heisst der Knopf «Kasten», der Befehl heisst «Baustein einfügen». Er macht dasselbe wie die Kästen in den Dossier-Bausteinen, nur weniger frei.

**Empfehlung**
1. Dossier-Bausteine und eigene Bausteine werden **eine** Sache: das Einfüge-Panel mit den Kategorien. «Eigene Bausteine» ist dort eine Kategorie.
2. Der alte Kasten bekommt keinen eigenen Knopf mehr. Die bearbeitbaren Kästen im Panel ersetzen ihn. Bestehende Kästen in alten Dokumenten bleiben und bleiben bearbeitbar. **Frage an David:** Fehlen bei den 14 neuen Bauteilen Arten, die es beim alten Kasten gibt? (Das müsste vorher abgeglichen werden. Ungeprüft.)
3. AutoText bleibt eigenständig, denn es ist Text, kein Baustein. Aber mit klarem Namen: «Textbausteine (AutoText)».
4. Eine Quelle, ein Verzeichnis: Das Panel liest dieselbe Registrierung wie die Galerien. Es gibt keine zweite Liste.

---

## 2. Reiter «Einfügen»: vorher und nachher

### VORHER, Dokument (14c:383–456): 12 Gruppen, 24 Knöpfe

| Gruppe | Knöpfe |
|---|---|
| Seiten | Aus Vorlage · Neue Seite |
| Tabelle | Tabelle · Tabellenbeschriftung |
| Schaubild | Schaubild ▾ (Menü: Schaubild einfügen / Dossier-Schaubilder) |
| Nachschlagen | Nachschlagen ▾ (Alle, Glossar, Literatur, Sprungkarten) |
| Medien | Medien |
| Verknüpfungen | Links ▾ · Link einfügen · Querverweis · Alle Verweise |
| Kommentare | Kommentar |
| Kopf- und Fusszeile | Kopf- und Fusszeile ▾ |
| Text | Textfeld · Dossier-Bausteine · Bausteine · Kasten · Textbaustein · Verwalten |
| Felder | Ausfüllfelder ▾ · Seriendruck |
| Bibliothek | Vault |
| Symbole | Formel · Sonderzeichen |

Bilder, Formen, Piktogramme, Diagramm: nicht im Band, nur links in der Werkzeugleiste (14c:403).

### VORHER, Präsentation (14f:487–533, wirksam): 9 Gruppen, 18 Knöpfe

| Gruppe | Knöpfe |
|---|---|
| Folien | Neue Folie ▾ |
| Tabelle | Tabelle |
| Verknüpfungen | Links ▾ · Link · Sprungknopf |
| Kommentare | Kommentar |
| Text | Textfeld · Foliennummer · Bausteine · Kasten · Textbaustein · Verwalten |
| Felder | Ausfüllfelder (ohne Menü) |
| Symbole | Formel · Zeichen |
| Medien | Video & Audio · Audio aufnehmen |
| Bibliothek | Vault |

Es fehlen gegenüber dem Dokument: Schaubild, Nachschlagen, Dossier-Bausteine, Seriendruck, Tabellenbeschriftung, Querverweis, Alle Verweise. Die Menüs von Ausfüllfelder sind nicht gleich.

### NACHHER, Dokument: 11 Gruppen, 21 Knöpfe (5 davon neu aus der Werkzeugleiste)

| Gruppe | Knöpfe | Was sich ändert und warum |
|---|---|---|
| **Panel** (neu, ganz links) | Einfüge-Panel | Ein Knopf öffnet die Seitenspalte mit «Häufig genutzt» und allen Kategorien. So findet man alles an einem Ort. |
| Seiten | **Neue Seite ▾** (Menü: Aus Vorlage …, Titel- und Trennseiten …, Seite duplizieren) | «Aus Vorlage» und «Neue Seite» sind dasselbe Thema: eine Seite einfügen. Die Titel- und Trennseiten öffnen das Panel. Die Präsentation macht es schon so (Neue Folie ▾). |
| Tabelle | **Tabelle ▾** (Menü: Tabelle einfügen …, Tabellenbeschriftung, Tabellenverzeichnis, Tabellen-Bausteine …) | Tabelle und Beschriftung gehören zusammen (Davids Wunsch). Die fertigen Tabellen öffnen das Panel. |
| Illustrationen (neu im Band) | Bilder · Formen ▾ · Schaubild ▾ · Diagramm ▾ · Piktogramm | Diese stehen heute nur links. Jeder Knopf öffnet das Panel bei seiner Kategorie. Menüs: Formen (Linien, Pfeile), Schaubild (bearbeitbar / als Bild), Diagramm (aus Zahlen / aus Text). |
| Bausteine | **Bausteine ▾** (Hauptklick: Panel «Text und Kästen»; Menü: Auswahl als Baustein sichern, Eigene Bausteine …) | Fasst Dossier-Bausteine, Bausteine und Kasten in einen Knopf. Dies ist die grösste Vereinfachung. |
| Text | Textfeld · **Textbaustein (AutoText) ▾** (Hauptklick: Auswahlmenü; Menü: AutoText verwalten …) | «Verwalten» allein sagt nicht, was verwaltet wird. Es wandert ins Menü. |
| Felder und Lerncheck | **Ausfüllfelder ▾** (Menü wie heute, plus «Lerncheck-Bausteine …») · Seriendruck | Gleiche Menü-Namen wie die Befehle (siehe Abschnitt 4). |
| Nachschlagen | **Nachschlagen ▾** (Alle, Glossar, Literatur, Sprungkarten, Verzeichnisse …) | Verzeichnisse gehören zum Nachschlagen. Der Befehl bleibt in «Referenzen». Es ist derselbe Befehl, kein zweiter. |
| **Verknüpfen** | **Link ▾** (Hauptklick: Link einfügen; Menü: Querverweis …, Sprungknopf …, Alle Links, Sprünge und Verweise …) | Vier Knöpfe plus ein Menü werden ein geteilter Knopf (David: «warum zwei Knöpfe für Verlinkungen?»). Die Übersicht ist ein Menüeintrag. |
| Kommentare | Kommentar | Bleibt, wie in Word. Auch in «Überprüfen». |
| Kopf- und Fusszeile | Kopf- und Fusszeile ▾ | Bleibt im Band (Seitenzahl steckt in diesem Dialog). |
| Medien | Video und Ton | Name wie der Befehl («Video oder Ton einfügen»). |
| Symbole | Formel · Sonderzeichen | Bleibt. Piktogramme sind unter «Illustrationen». |

Vault (`vault.suche`, «Im Vault suchen»): Das ist Suchen, nicht Einfügen. **Frage an David:** Ins Panel unter «Bilder und Material» verschieben und die Gruppe «Bibliothek» streichen? Bis zum OK bleibt der Knopf stehen (als eigener 22. Knopf).

### NACHHER, Präsentation: 10 Gruppen, 20 Knöpfe

Gleicher Aufbau wie im Dokument, mit diesen Unterschieden:
- **Folien:** «Neue Folie ▾» (Menü bleibt: Layouts, Folie duplizieren) plus Eintrag «Titel- und Trennfolien …».
- **Verknüpfen:** gleicher Knopf «Link ▾». Wichtig bei Folien ist der Sprungknopf. **Frage an David:** Soll der Sprungknopf in der Präsentation als zweiter kleiner Knopf sichtbar bleiben? Heute ist er sichtbar (14f:499).
- **Kopf- und Fusszeile / Foliennummer:** Heute hat die Präsentation «Foliennummer» in der Gruppe «Text» (14f:508). Vorschlag: eine eigene Gruppe «Kopf- und Fusszeile» wie im Dokument. Die Foliennummer steht dort. **Frage an David:** Ist das gewünscht?
- **Felder:** «Ausfüllfelder ▾» mit demselben Menü wie im Dokument (heute ohne Menü, 14f:519). Seriendruck bleibt weg. **Frage an David:** Stimmt das für Folien?
- **Medien:** «Video und Ton» · «Audio aufnehmen». Audio aufnehmen steht heute an drei Stellen (14f:527, 643, 684). Siehe Abschnitt 3.
- Neu ohne Mehraufwand: Schaubild, Nachschlagen und Dossier-Bausteine, weil das Panel sie liefert.

---

## 3. Doppelungen, Trennungen und Ortsfehler (alle Reiter)

### Einfügen (Dokument)
- **Verknüpfungen:** 4 Knöpfe (14c:410–416) plus Menü (14c:234) bieten dreimal «Link einfügen», zweimal «Links und Sprünge» und zweimal Querverweis (auch Referenzen 14c:583).
- **Text:** 3 Wege zu Bausteinen (14c:429–437), dazu die Werkzeugleiste «Bausteine» (58-werkzeugleiste.js:131). Das sind vier Eingänge, zwei Speicher (17g und 57).
- **Tabelle / Beschriftung:** getrennt (14c:391–392). Die Bildbeschriftung steht in Referenzen (14c:580). Tabellen- und Bildbeschriftung sind also auf zwei Reitern.
- **Schaubild:** zwei Befehle, einer als Bild (`schaubild.einfuegen`), einer bearbeitbar (`schaubild.dossier`). Der Knopf trägt den Namen des zweiten.
- **Felder:** Der Menüeintrag «Textfeld (mehrzeilig)» (14c:148) und der Knopf «Textfeld» (Textrahmen, 14c:429) sind zwei verschiedene Dinge mit fast gleichem Namen. Die interne Feld-Art heisst zudem `kasten` (felder.einfuegen.kasten) und hat nichts mit dem Kasten (59) zu tun.

### Start
- **Zeichenvorlagen:** Das Menü am Knopf «Zeichen» enthält schon «Zeichenvorlagen verwalten …» (14c:213). Der kleine Knopf daneben (14c:374) macht dasselbe. Der kleine Knopf ist überflüssig. (Frage an David vor dem Entfernen.)
- **Formatvorlagen:** Derselbe Befehl `W17` heisst «Formatvorlagen» (Start, 14c:372), «Formatvorlagen» (Entwurf, 14c:467) und in der Präsentation «Schriftarten» (14f:544).

### Layout
- **Textfluss:** «Textfluss ein» und «Textfluss aus» sind zwei Knöpfe für einen Schalter (14c:535–536; Zustand `flussAn`). Besser: ein Knopf «Textfluss» mit gedrückt/nicht gedrückt.
- **Doppelseiten** steht in Layout (14c:483) und in Ansicht (14c:676), derselbe Befehl.

### Referenzen
- **Fussnote:** «Fussnote einfügen» (W25) und «Fussnote setzen» (`fussnote.einfuegen`) tun bei Schreibmarke im Text dasselbe (14c:570, 573; 52-fussnoten.js:193). Der zweite Knopf ist überflüssig. Dafür bleibt «Fussnoten anzeigen».
- **Beschriftungen:** Die Gruppe heisst «Beschriftungen», enthält aber auch Querverweis und «Verweise und Links» (14c:583–584). Der Knopf «Beschriftung» heisst im Befehl «Bildbeschriftung».
- **Querverweis und «Verweise und Links»** stehen auch in Einfügen (14c:414–415). Dort heisst die Übersicht «Alle Verweise». Drei Namen für denselben Befehl W26.

### Überprüfen
- **Kommentare:** «Neuer Kommentar» steht hier und in Einfügen (14c:635, 421). Das ist wie in Word. Kein Handlungsbedarf, nur Hinweis.
- **Prüfen ist auf drei Gruppen verteilt:** Dokumentprüfung (Lesbarkeit, Stilsuche), Vorlesen und Zugang (Barrierefreiheit), Prüfregeln (Zeitbilanz, Lernziele). Das gehört fachlich zusammen.

### Ansicht
- **Am falschen Ort:** «PDF-Werkstatt» und «Doppelseiten-PDF» (14c:677–678) sind Export, nicht Ansicht.
- **Zeichnen und Aufzeichnen** stehen in Ansicht (14c:713–714), nicht beim Einfügen oder Medien.

### Präsentation
- **Zwei Quellen:** Der Präsentations-Teil von 14c (14c:724–800) wird von 14f überschrieben (14f:690). Das kann verwirren. Nur lesen: beim Aufräumen entfernen oder klar kennzeichnen. Ungeprüft, ob 14c-Teile noch gebraucht werden.
- **Audio aufnehmen / Aufzeichnen (P23)** steht an drei Stellen: Einfügen (14f:527), Bildschirmpräsentation (14f:643) und Ansicht (14f:684).
- **Video aufnehmen** steht als eigener Knopf (14f:644) und im Menü von «Aufzeichnen» (14f:443 `menuAufzeichnen`).
- **Handzettel (P24)** steht in Bildschirmpräsentation (14f:647) und in Ansicht (14f:665).
- **Stift (P22)** steht in Bildschirmpräsentation (14f:640) und in Ansicht (14f:683).
- **Layout (P3)** steht in Start (14f:460) und Entwurf (14f:548). Das ist wie in PowerPoint. Kein Handlungsbedarf.

---

## 4. Unklare Namen (Band-Text ≠ Befehlstitel)

| Im Band | Im Befehl | Stelle | Vorschlag |
|---|---|---|---|
| Kasten | Baustein einfügen | 14c:434; 59-kasten.js:211 | Knopf entfällt (siehe oben). Falls er bleibt: «Kasten einfügen». |
| Links | Links und Sprünge | 14c:410; 61:315 | «Link» (Knopf). Übersicht: «Links, Sprünge und Verweise». |
| Alle Verweise / Verweise und Links | Verweise und Links (W26) | 14c:415, 584; 55:509 | Ein Name für W26. |
| Textbaustein | AutoText einfügen | 14c:435; 82-autotext.js:122 | «Textbaustein (AutoText)». |
| Verwalten | AutoText verwalten | 14c:436; 82:146 | Mit Namen: «AutoText verwalten». |
| Kontrollkästchen | Ankreuzfeld einfügen | 14c:149; 36-felder.js:8 | Ein Name, zum Beispiel «Ankreuzfeld». |
| Auswahlkreis (eine Option) | Auswahlfeld (Radio) | 14c:150 | «Auswahlkreis» im Menü und im Befehl. |
| Textfeld (mehrzeilig) | Textfeld mit mehreren Zeilen | 14c:148 | Vom «Textfeld» (Textrahmen) abheben, zum Beispiel «Schreibfeld mehrzeilig». |
| Textfeld (Knopf) | Textrahmen einfügen | 14c:429; 13-objekte.js:1271 | Eines von beiden wählen: «Textfeld». |
| Medien / Video & Audio | Video oder Ton einfügen | 14c:406; 14f:526 | «Video und Ton». |
| Zeichen / Sonderzeichen | Sonderzeichen einfügen | 14f:520; 14c:453 | Überall «Sonderzeichen». |
| Vault | Im Vault suchen | 14c:447 | «Im Vault suchen». |
| Beschriftung | Bildbeschriftung | 14c:580; 55:590 | «Beschriftung» mit Menü Bild/Tabelle. |
| Schaubild | Schaubild aus dem Dossier einfügen (bearbeitbar) | 14c:396; 65b:624 | Zwei Einträge: «Schaubild (bearbeitbar)» und «Schaubild (als Bild)». |

---

## 5. Andere Reiter: nur klare Verbesserungen

Alle sind Vorschläge und brauchen Davids OK.

**Start**
- Kleinen Knopf «Zeichenvorlagen verwalten» entfernen. Das Menü am Knopf «Zeichen» hat den Eintrag (14c:374 gegen 14c:213).
- Namen von W17 vereinheitlichen (Start / Entwurf / Präsentation Entwurf).

**Layout**
- «Textfluss ein» und «Textfluss aus» zu einem Schalter «Textfluss» machen.
- «Doppelseiten» nur in Layout lassen. In Ansicht entfernen.

**Referenzen**
- «Fussnote setzen» entfernen. Bleibt: «Fussnote einfügen» und «Fussnoten anzeigen».
- Gruppe «Beschriftungen und Verweise» nennen. Knopf «Beschriftung ▾» mit Menü Bild/Tabelle. «Querverweis» und die Übersicht bleiben dort (gleicher Befehl wie im Menü «Link ▾»).

**Überprüfen**
- Gruppen «Dokumentprüfung», «Vorlesen und Zugang» und «Prüfregeln» auf eine oder zwei Gruppen mit klarem Namen («Prüfen») bringen. Reihenfolge: Rechtschreibung, Lesbarkeit, Stilsuche, Barrierefreiheit, Prüfregeln, Zeitbilanz, Lernziele.

**Ansicht**
- «PDF-Werkstatt» und «Doppelseiten-PDF» aus «Ansichten» nehmen. Frage: In «Export» oder in die Kopfleiste?
- «Zeichnen» und «Aufzeichnen» (Dokument): Frage, ob sie in Medien (Einfügen) gehören.

**Präsentation**
- Einen Ort für «Audio aufnehmen», «Handzettel», «Stift». Vorschlag: Aufnehmen und Stift nur in «Bildschirmpräsentation», Handzettel nur in «Ansicht» (Masteransichten). In den anderen Reitern entfernen.
- Den separaten Knopf «Video aufnehmen» entfernen, weil das Menü von «Aufzeichnen» ihn schon hat.
- Präsentations-Teil in 14c aufräumen (siehe oben).

**Symbole (Bandweit)**
- Ein Symbol für mehrere Dinge: `lesezeichen` bei «Eintrag markieren», «Querverweis» und «Verankern»; `verbindung` bei «Link», «Seiten verbinden», «Verweise und Links». Unterscheidbare Symbole vergeben, sonst verwechselt man die Knöpfe.

---

## 6. Offene Fragen an David (Zusammenfassung)

1. Alter Kasten: Fehlen bei den 14 neuen Bauteilen Kastenarten? Wenn nein, Einfügeknopf weglassen (Bestand bleibt).
2. Zwei Übersichten «Links und Sprünge» und «Verweise und Links»: zu einer machen? (Erst im Browser vergleichen.)
3. Vault: ins Panel («Bilder und Material»)?
4. Sprungknopf in der Präsentation sichtbar lassen?
5. Foliennummer in eine Gruppe «Kopf- und Fusszeile» in der Präsentation?
6. Seriendruck bei Folien weglassen: stimmt das?
7. Bilder, Formen, Piktogramme, Diagramm: nur noch im Band und im Panel, oder auch weiter links in der Werkzeugleiste?
8. Doppelte Knöpfe in Start, Layout, Referenzen, Ansicht und Präsentation (Abschnitt 5): jeweils entfernen?
9. Schaubild «als Bild» noch nötig neben dem bearbeitbaren?
