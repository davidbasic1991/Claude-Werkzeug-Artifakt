# Reiter «Einfügen» im Band (Ist-Stand)

Stand: Branch `origin/ma-bedienung-a`, Commit `b7bccd18`, Kopie in `/tmp/claude-0/-home-user-lernwerkzeug/ac233f00-4b45-5b64-8058-5daf20483b27/scratchpad/wa`.

Belege: **gelesen** (Code gelesen, nicht im Browser ausgeführt). Kein Befehl wurde ausgeführt, nichts geändert.

Format je Knopf: `Beschriftung (kurz)` / Langname, Befehls-Id, Art, Titel aus `LW.befehl(...)` (Datei:Zeile), Wirkung (aus Kommentar oder Funktion, gelesen).

Hinweis zur Reihenfolge: Ein Knopf mit `geteilt` ist ein geteilter Knopf (Hauptklick + Menü ▾). Ein Knopf mit `pfeil` ist ein einfacher Menüknopf mit ▾. Eine «Stapel»-Gruppe enthält kleine Knöpfe untereinander.

---

## A. Dokument-Modus: Reiter «Einfügen»

Datei: `src/js/14c-band-daten.js`, Reiter `DOKUMENT[1]` (Zeilen 383–456, `id: 'einfuegen'`). Gruppen: Zeilen 385–454.

**12 Gruppen, 24 Knöpfe** (gelesen).

### 1. Gruppe «Seiten» (14c:385–388)

| # | Beschriftung | Befehls-Id | Art | Titel (Datei:Zeile) | Wirkung |
|---|---|---|---|---|---|
| 1 | Aus Vorlage (Tipp: Seite aus Vorlage einfügen) | `seitenvorlage.zeigen` | Knopf (g) | «Seitenvorlage wählen» (69-seitenvorlagen.js:113) | Öffnet die Seitenvorlagen-Auswahl. |
| 2 | Neue Seite (kurz; Präsentation: «Neue Folie») | `seite.neu` | Knopf (g) | «Neue Seite oder Folie» (11-seiten.js:390) | Fügt eine neue Seite ein. |

### 2. Gruppe «Tabelle» (14c:390–393)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 3 | Tabelle | `tabelle.werkzeug` (Funktion W20) | Knopf (g) | «Tabelle» (30-tabellen.js:777) | Steht die Schreibmarke in einer Tabelle, öffnet sich ein Kontextmenü zur Tabelle. Sonst ruft er `tabelle.einfuegen` auf (30-tabellen.js:149/165). |
| 4 | Tabellenbeschriftung (Stapel) | `tabelle.beschriftung` | Knopf (k) | «Tabellenbeschriftung einfügen» (53-verzeichnis.js:487) | Fügt die Beschriftung «Tabelle n» über der Tabelle ein. |

### 3. Gruppe «Schaubild» (14c:395–397)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 5 | Schaubild (Tipp: Pfeil: eigene oder aus dem Dossier) | `schaubild.dossier` | **geteilt** (Knopf + Menü ▾) | «Schaubild aus dem Dossier einfügen (bearbeitbar)» (65b-schaubild-formen.js:624) | Hauptklick ohne Argument = Galerie der Dossier-Schaubilder (laut Kommentar). |

Menü ▾ (14c:177–182):
- «Schaubild einfügen …» → `schaubild.einfuegen`, Titel «Schaubild einfügen» (65-schaubild.js:746). Ein Bild-Schaubild (laut Kopf von 65b: «ein Bild»).
- «Dossier-Schaubilder …» → `schaubild.dossier` (wie der Hauptklick).

### 4. Gruppe «Nachschlagen» (14c:399–401)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 6 | Nachschlagen (Tipp: Glossar, Literatur, Sprungkarten einfügen) | `nachschlagen.galerie` | **geteilt** | «Nachschlagen einfügen …» (53b-nachschlagen.js:198) | Auswahlfenster mit Vorschau (Glossar, Literatur, Sprungkarten). |

Menü ▾ (dynamisch, `LW.nachschlagen.menue()`, 53b-nachschlagen.js:192–196):
- «Alle Nachschlagen-Bausteine …» → `nachschlagen.galerie`
- Trenner
- «Glossar-Tabelle …» → `glossar.einfuegen`, Titel «Glossar-Tabelle einfügen» (generiert, 53b:201)
- «Literaturliste …» → `literatur.einfuegen`, Titel «Literaturliste einfügen» (generiert)
- «Sprungkarten «Nachschlagen» …» → `sprungkarten.einfuegen`, Titel «Sprungkarten «Nachschlagen» einfügen» (generiert)

Hinweis: Die Menüeinträge stammen aus `GRUPPEN` (53b:94–98). Die Titel sind aus dem Schema `gr.name + ' einfügen'` abgeleitet (gelesen, nicht geprüft).

### 5. Gruppe «Medien» (14c:405–407)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 7 | Medien (Tipp: Video und Audio einfügen) | `medium.einfuegen` (Funktion P14) | Knopf (g) | «Video oder Ton einfügen» (74-medien.js:384) | Fügt Video oder Ton ein. |

### 6. Gruppe «Verknüpfungen» (14c:409–418)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 8 | Links | `spruenge.zeigen` (Funktion P15) | **geteilt** | «Links und Sprünge» (61-spruenge.js:315) | Hauptklick: Dialog Links und Sprünge. |
| 9 | Link einfügen (Stapel) | `link.einfuegen` | Knopf (k) | «Link einfügen oder ändern» (55-verweise.js:510) | Link-Dialog an der Auswahl. |
| 10 | Querverweis (Stapel) | `verweis.einfuegen` | Knopf (k) | «Querverweis einfügen» (55-verweise.js:511) | Querverweis-Dialog. |
| 11 | Alle Verweise (Stapel) | `verweise.zeigen` (Funktion W26) | Knopf (k) | «Verweise und Links» (55-verweise.js:509) | Übersicht aller Verweise und Links. |

Menü ▾ zu Knopf 8 (`menuLinks`, 14c:234–241):
- «Link einfügen …» → `link.einfuegen` (nur wenn Befehl vorhanden)
- «Sprungknopf einfügen …» → `sprungknopf.einfuegen`, Titel «Sprungknopf einfügen» (61-spruenge.js:314) (nur wenn vorhanden)
- Trenner
- «Links und Sprünge verwalten …» → `spruenge.zeigen`

Hinweis: Querverweis gibt es in der Gruppe «Verknüpfungen» (Knopf 10) und nochmals in «Referenzen» (14c:583). Die Verweis-Übersicht heisst im Stapel «Alle Verweise» (14c:415), in Referenzen «Verweise und Links» (14c:584).

### 7. Gruppe «Kommentare» (14c:420–422)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 12 | Kommentar (sym. Sprechblase) | `kommentar.neu` (Funktion W12) | Knopf (g) | «Neuer Kommentar» (96-kommentare.js:796) | Neuer Kommentar an der Auswahl. |

### 8. Gruppe «Kopf- und Fusszeile» (14c:424–426)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 13 | Kopf- und Fusszeile | `kopffuss.zeigen` (Funktion W22) | **geteilt** | «Kopf- und Fusszeile» (51-kopffuss.js:612) | Hauptklick: Dialog Kopf- und Fusszeile. |

Menü ▾ (`menuKopfFuss`, 14c:184–189):
- «Kopf- und Fusszeile …» → `kopffuss.zeigen`
- Trenner
- «Rand-Reiter …» → `randreiter.zeigen`, Titel «Rand-Reiter …» (51b-randreiter.js:269) (nur wenn vorhanden)
- «Rand-Reiter ein/aus» → `randreiter.umschalten`, Titel «Rand-Reiter ein-/ausschalten» (51b-randreiter.js:270) (nur wenn vorhanden)

### 9. Gruppe «Text» (14c:428–439)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 14 | Textfeld | `textrahmen.neu` | Knopf (g) | «Textrahmen einfügen» (13-objekte.js:1271) | Fügt einen Textrahmen ein (Breite bis 120 mm, passend zur Seite). |
| 15 | Dossier-Bausteine | `varianten.zeigen` | Knopf (g) | «Bausteine aus deinen Dossiers …» (17g-varianten.js:415) | Galerie der Bausteine aus Dossiers (voll bearbeitbar, Kopf von 17g). |
| 16 | Bausteine | `bausteine.zeigen` (Funktion W30) | Knopf (g) | «Bausteine» (57-bausteine.js:343) | Auswahl als eigenen Baustein sichern, Sammlung, einfügen (Kopf von 57: eigene Sammlung in `LW.ablage`). |
| 17 | Kasten (Stapel) | `kasten.einfuegen` | Knopf (k) | «Baustein einfügen» (59-kasten.js:211) | Ohne Argument: Menü der Kasten-Arten; fügt einen festen Kasten-Block ein. |
| 18 | Textbaustein (Stapel) | `autotext.einfuegen` | Knopf (k) | «AutoText einfügen» (82-autotext.js:122), Kürzel F3 | Fügt ein AutoText-Kürzel an der Schreibmarke ein. Ohne Argument: Auswahlmenü. |
| 19 | Verwalten (Stapel) | `autotext.zeigen` | Knopf (k) | «AutoText verwalten» (82-autotext.js:146) | Verwaltung der Textbausteine. |

Hinweise zu Gruppe «Text»:
- Der Kasten-Knopf heisst im Band «Kasten», der Befehl-Titel lautet «Baustein einfügen» (59:211). Das ist nicht identisch.
- «Bausteine» (16) ist die eigene Sammlung aus `57-bausteine.js`. «Dossier-Bausteine» (15) ist `17g-varianten.js`. Beide sind getrennte Befehle.

### 10. Gruppe «Felder» (14c:442–445)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 20 | Ausfüllfelder | `felder.zeigen` (Funktion W29) | **geteilt** | «Ausfüllfelder» (36-felder.js:272) | Hauptklick: Übersicht Ausfüllfelder. |
| 21 | Seriendruck | `serie.zeigen` (Funktion W31) | Knopf (g) | «Seriendruck» (37-serie.js:476) | Seriendruck-Dialog. |

Menü ▾ zu Knopf 20 (`menuFelder`, 14c:145–162). Ein Eintrag je Feldart, nur wenn der Befehl `felder.einfuegen.<Schlüssel>` existiert (36-felder.js:276–280):

| Menütext | Befehls-Id | Titel (36-felder.js) |
|---|---|---|
| Schreiblinie einfügen | `felder.einfuegen.linie` | Schreiblinie einfügen |
| Textfeld (mehrzeilig) einfügen | `felder.einfuegen.kasten` | Textfeld mit mehreren Zeilen einfügen |
| Kontrollkästchen einfügen | `felder.einfuegen.check` | Ankreuzfeld einfügen |
| Auswahlkreis (eine Option) einfügen | `felder.einfuegen.radio` | Auswahlfeld (Radio) einfügen |
| Auswahlliste einfügen | `felder.einfuegen.auswahl` | Auswahlliste (Dropdown) einfügen |
| Zahlenfeld einfügen | `felder.einfuegen.zahl` | Zahlenfeld einfügen |
| Datumsfeld einfügen | `felder.einfuegen.datum` | Datumsfeld einfügen |
| Lückentext-Feld einfügen | `felder.einfuegen.luecke` | Lückentext (Lücke im Satz) einfügen |
- Trenner
- «Alle Ausfüllfelder …» → `felder.zeigen`

Hinweis: Menütext «Kontrollkästchen» und Befehls-Titel «Ankreuzfeld» weichen ab (36-felder.js:8–9, 14c:149).

### 11. Gruppe «Bibliothek» (14c:447–449)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 22 | Vault (Tipp: Im Vault suchen) | `vault.suche` | Knopf (g) | «Im Vault suchen» (31-vault-suche.js:915) | Suche im Vault. |

### 12. Gruppe «Symbole» (14c:451–454)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| 23 | Formel | `formel.einfuegen` (Funktion W34) | Knopf (g) | «Formel einfügen» (85-formeln.js:219) | Formel einfügen oder bearbeiten. |
| 24 | Sonderzeichen | `sonderzeichen.zeigen` | Knopf (g) | «Sonderzeichen einfügen» (94-sonderzeichen.js:64) | Sonderzeichen-Auswahl. |

### Nicht im Reiter «Einfügen» (Dokument)

- **Bilder, Formen, Piktogramme, SmartArt, Diagramm**: laut Kommentar 14c:403 «bleiben links in der Werkzeugleiste» (E11). Im Reiter gibt es dafür keinen Knopf.
- **Material**: laut Kommentar 14c:304 «ohne Material in Einfügen per E11». Kein Knopf.
- **Verzeichnis (Inhalts-/Abbildungs-/Tabellenverzeichnis)**: Das Menü `menuVerzeichnis` (14c:164–175) ist definiert, wird aber nur von «Referenzen» (14c:566, Knopf «Inhaltsverzeichnis») benutzt, nicht von «Einfügen».
- **Beschriftung «Bildbeschriftung»** (`W27`) und **Fussnote**: nur in «Referenzen» (14c:580, 569–577), nicht in «Einfügen».

---

## B. Präsentations-Modus: Reiter «Einfügen»

Wirksame Datei: `src/js/14f-band-praesentation.js`, Reiter `id: 'einfuegen'` in Zeilen 487–533 (**gelesen**). Diese Datei setzt am Ende `LW.BAND_O.praesentation = PRAESENTATION` (14f:690) und überschreibt damit den Präsentations-Einfügen-Reiter aus 14c (14c:746–750). Der dort genannte Zusatz «Foliennummer» (14c:746–750) gilt nur, solange 14f nicht geladen ist.

**9 Gruppen, 18 Knöpfe** (gelesen).

### P1. Gruppe «Folien» (14f:488–491)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| P1 | Neue Folie (sym seite-plus; Tipp-Menü) | `seite.neu` | **geteilt** | «Neue Seite oder Folie» (11-seiten.js:390) | Hauptklick: neue Folie. |

Menü ▾ (`menuNeueFolie`, 14f:345–354):
- «Neue Folie: <Layoutname>» je Layout (dynamisch aus `LW.layoutListe`) → `seite.neu` mit Layout-Id
- Trenner
- «Aktuelle Folie duplizieren» → `seite.duplizieren`, Titel «Seite oder Folie duplizieren» (11-seiten.js:413)

### P2. Gruppe «Tabelle» (14f:492–494)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| P2 | Tabelle | `tabelle.werkzeug` (W20) | Knopf (g) | «Tabelle» (30-tabellen.js:777) | Wie Dokument-Knopf 3. |

### P3. Gruppe «Verknüpfungen» (14f:495–502)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| P3 | Links (pfeil ▾) | `spruenge.zeigen` (P15) | **Menüknopf mit Pfeil** | «Links und Sprünge» (61-spruenge.js:315) | Hauptklick: Dialog Links und Sprünge. |
| P4 | Link (Stapel) | `link.einfuegen` | Knopf (k) | «Link einfügen oder ändern» (55-verweise.js:510) | Link-Dialog. |
| P5 | Sprungknopf (Stapel) | `sprungknopf.einfuegen` | Knopf (k) | «Sprungknopf einfügen» (61-spruenge.js:314) | Sprungknopf einfügen. |

Menü ▾ zu P3 (`menuLinks`, 14f:387–394): «Link einfügen …», «Sprungknopf einfügen …», Trenner, «Links und Sprünge verwalten …» → `spruenge.zeigen`. Gleicher Aufbau wie im Dokument.

Hinweis: Im Dokument gibt es «Querverweis» und «Alle Verweise». Im Präsentations-Reiter fehlen beide.

### P4. Gruppe «Kommentare» (14f:503–505)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| P6 | Kommentar | `kommentar.neu` | Knopf (g) | «Neuer Kommentar» (96-kommentare.js:796) | Wie Dokument. |

### P5. Gruppe «Text» (14f:506–515)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| P7 | Textfeld | `textrahmen.neu` | Knopf (g) | «Textrahmen einfügen» (13-objekte.js:1271) | Wie Dokument. |
| P8 | Foliennummer | `folien.nummern` (P5) | Knopf (g) | «Foliennummern» (66-folien.js:370) | Dialog Foliennummern. |
| P9 | Bausteine | `bausteine.zeigen` (W30) | Knopf (g) | «Bausteine» (57-bausteine.js:343) | Wie Dokument. |
| P10 | Kasten (Stapel) | `kasten.einfuegen` | Knopf (k) | «Baustein einfügen» (59-kasten.js:211) | Wie Dokument. |
| P11 | Textbaustein (Stapel) | `autotext.einfuegen` | Knopf (k) | «AutoText einfügen» (82-autotext.js:122) | Wie Dokument. |
| P12 | Verwalten (Stapel) | `autotext.zeigen` | Knopf (k) | «AutoText verwalten» (82-autotext.js:146) | Wie Dokument. |

Hinweis: «Dossier-Bausteine» (`varianten.zeigen`) fehlt im Präsentations-Reiter.

### P6. Gruppe «Felder» (14f:516–518)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| P13 | Ausfüllfelder | `felder.zeigen` (W29) | Knopf (g) | «Ausfüllfelder» (36-felder.js:272) | Übersicht. Kein Menü (anders als Dokument). |

### P7. Gruppe «Symbole» (14f:519–522)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| P14 | Formel | `formel.einfuegen` (W34) | Knopf (g) | «Formel einfügen» (85-formeln.js:219) | Wie Dokument. |
| P15 | Zeichen (Name: Sonderzeichen) | `sonderzeichen.zeigen` | Knopf (g) | «Sonderzeichen einfügen» (94-sonderzeichen.js:64) | Kurzform «Zeichen» statt «Sonderzeichen». |

### P8. Gruppe «Medien» (14f:523–526)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| P16 | Video & Audio | `medium.einfuegen` (P14) | Knopf (g) | «Video oder Ton einfügen» (74-medien.js:384) | Wie Dokument-Knopf 7. |
| P17 | Audio aufnehmen (Name: Audioaufnahme) | `aufnahme.zeigen` (P23) | Knopf (g) | «Aufzeichnen: Sprachaufnahme je Folie …» (77-aufnahme.js:510) | Sprachaufnahme je Folie. |

Hinweis: Die Funktion P23 hat im Dokument-Reiter «Zeichnen und Aufzeichnen» (14c:714) einen anderen Knopf. Dort ist er nicht im Reiter «Einfügen».

### P9. Gruppe «Bibliothek» (14f:527–529)

| # | Beschriftung | Befehls-Id | Art | Titel | Wirkung |
|---|---|---|---|---|---|
| P18 | Vault | `vault.suche` | Knopf (g) | «Im Vault suchen» (31-vault-suche.js:915) | Wie Dokument. |

---

## Zusammenfassung
- Dokument-Reiter «Einfügen» (14c:383–456): 12 Gruppen, 24 Knöpfe. Davon 5 geteilte Knöpfe mit Menü ▾: Nr. 5 Schaubild, 6 Nachschlagen, 8 Links, 13 Kopf- und Fusszeile, 20 Ausfüllfelder.
- Präsentations-Reiter «Einfügen» (14f:485–534, wirksam): 9 Gruppen, 18 Knöpfe. Menü ▾ bei P1 (Neue Folie) und P3 (Links).
- Ändert nichts; nicht im Browser geprüft.
