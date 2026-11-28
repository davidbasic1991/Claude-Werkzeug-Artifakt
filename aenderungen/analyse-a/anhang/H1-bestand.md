# H1 Bestand der Befehle (Haiku-A1)

**Methode-Grenzen**: Menü-Zuordnung ist eine Heuristik (Textnähe zu Menü-Wörtern), also **vermutet**. Band-Zuordnung ist **gelesen** (Skript über b:/B()). Dynamische ids wurden von Hand aus den Hilfsfunktionen und Listen abgeleitet (**gelesen**). Bei dynamischen ids ist `aktiv` nicht gelesen (Tabelle: ja = Standard). ausrichten.spiegeln-h/-v: Helfer, Titel und Rumpf nur indirekt. Im Browser **nicht** geprüft.

Stand: gelesen aus src/js/*.js (keine Datei im Projekt geändert). Ausführfunktion-Feld: `ausfuehren` (LW.fuehreAus ruft `b.ausfuehren(arg)`), Verfügbarkeit: `aktiv`.

## Zahlen

| Kennzahl | Wert |
|---|---|
| Befehle gesamt (eindeutige ids) | 372 |
| davon dynamisch registriert (Hilfsfunktion oder Präfix + Liste, von Hand gelesen) | 63 |
| im Band (direkter Knopf, `b:` oder `B()` in 14*.js) | 164 |
| im Kontextmenü, Band-Menü oder App-Menü (Heuristik, vermutet) | 119 |
| nur im Bereich rechts (17*, 16b) | 16 |
| nur über ⌘K (weder Band noch Menü noch Bereich, nicht versteckt) | 64 |
| weder Band noch Kontextmenü (Anforderungsdefinition) | 73 |
| versteckt (`versteckt: true`, nicht in ⌘K) | 42 |
| [ATTRAPPE] (Rumpf leer/nur return, bestätigt gelesen) | 1 (umfluss.zeigen) |
| [KNOPF OHNE BEFEHL] (Band-id nicht registriert) | 0 |
| Band-Knopf-ids gesamt (14*.js) | 164 |

## Auffällige

**[ATTRAPPE]**: `umfluss.zeigen` (13e-umfluss.js:331): `ausfuehren: function () { return true; }`, tut nichts; nicht versteckt, also in ⌘K sichtbar. Gelesen, nicht im Browser geprüft.

**[KNOPF OHNE BEFEHL]**: keine. Alle Band-ids aus `b:`/`B()` sind registriert (Skript, gemessen).

**[UNERREICHBAR] (weder Band noch Kontextmenü)**: 73 Befehle, Liste im Abschnitt „Weder Band noch Kontextmenü“ weiter unten.

**Ohne ausfuehren-Feld im Literal**: `ausrichten.spiegeln-h` und `-v` (63-ausrichten.js:64-65). Sie übergeben einen Helfer `spiegelnBefehl(...)`, der den Rumpf mit `ausfuehren` liefert (gelesen, Zeilen 56-63). Kein Befund.

**Hinweis-Treffer (nur Textsuche, nicht alle gelesen)**: fluss.verbinden, objekt.waehlen, referent.folgen, tabelle.teilen, export.pdf-dialog enthalten Toasts, aber Toast steht als Abbruch vor echter Logik. Vermutet echt, Stichprobe gelesen: fluss.verbinden (gelesen).

**Verweis-Befehle** (`ausfuehren: NAME`): Rumpf von NAME über verweis.js gelesen (Länge und Aufrufe, Stichprobe gelesen). Echt, außer umfluss.zeigen. Nicht gelesen, nur per Grep als Definition gefunden: objekt.gruppieren, objekt.gruppe-aufheben, fassungen.zeigen, vergleich.zeigen (unklar, ob der Rumpf echt ist).

## Weder Band noch Kontextmenü

- `ablage.migration-pruefen` Umstellung der Dokumente prüfen (nichts wird gespeichert) (06d-migrationen.js:150)
- `ablage.sicherung-datei` Sicherung vor der Umstellung als Datei speichern (34-fassungen.js:69)
- `app.menueleiste` Eintrag in der Menüleiste ein oder aus (nur in der App) (20-app.js:439)
- `ausrichten.gleich-breite` Gleiche Breite (wie das zuerst gewählte) (63-ausrichten.js:45)
- `ausrichten.gleich-groesse` Gleiche Grösse (wie das zuerst gewählte) (63-ausrichten.js:47)
- `ausrichten.gleich-hoehe` Gleiche Höhe (wie das zuerst gewählte) (63-ausrichten.js:46)
- `ausrichten.links` (aus Praefix-Schleife) (63-ausrichten.js:31)
- `ausrichten.mitte` (aus Praefix-Schleife) (63-ausrichten.js:31)
- `ausrichten.oben` (aus Praefix-Schleife) (63-ausrichten.js:31)
- `ausrichten.rechts` (aus Praefix-Schleife) (63-ausrichten.js:31)
- `ausrichten.spiegeln-h` (kein Titel) (63-ausrichten.js:64) [ATTRAPPE-Verdacht]
- `ausrichten.spiegeln-v` (kein Titel) (63-ausrichten.js:65) [ATTRAPPE-Verdacht]
- `ausrichten.unten` (aus Praefix-Schleife) (63-ausrichten.js:31)
- `ausrichten.zentrum` (aus Praefix-Schleife) (63-ausrichten.js:31)
- `band.tastenhinweise` Tastenhinweise im Menüband anzeigen (Alt) (14h-band-tastenhinweise.js:151)
- `beamer.tauschen` Referenten- und Beamer-Bildschirm tauschen (49-beamer.js:303)
- `bibliothek.filter-zuruecksetzen` Filter der Bibliothek zurücksetzen (41-bibliothek-plus.js:348)
- `bibliothek.papierkorb` Papierkorb der Bibliothek öffnen (41-bibliothek-plus.js:347)
- `design.entfernen` Design entfernen (68-designs.js:244) [ATTRAPPE-Verdacht]
- `diagramm.bearbeiten` Diagramm bearbeiten (84-diagramme.js:552) versteckt
- `ebene.umbenennen` Ebene umbenennen (13f-ebenen.js:231)
- `fassung.seite` Fassung der ganzen Seite (56-fassung.js:207)
- `fassung.setzen` Fassung zuweisen (56-fassung.js:203)
- `fassung.vorschau-lehr` Vorschau Lehrfassung (56-fassung.js:350) [ATTRAPPE-Verdacht]
- `felder.einfuegen` Ausfüllfeld einfügen (36-felder.js:234)
- `felder.einfuegen.ankreuz` (aus Praefix-Schleife) (36-felder.js:236)
- `felder.einfuegen.auswahl` (aus Praefix-Schleife) (36-felder.js:236)
- `felder.einfuegen.mehrzeilig` (aus Praefix-Schleife) (36-felder.js:236)
- `felder.einfuegen.text` (aus Praefix-Schleife) (36-felder.js:236)
- `formel.bearbeiten` Formel bearbeiten (85-formeln.js:224) versteckt
- `hilfe.schalter` Claude-Hilfen ein- oder ausschalten (90-hilfe-adapter.js:175)
- `hilfslinie.loeschen` Hilfslinie löschen (13g-hilfslinien.js:310) versteckt
- `hilfslinie.neu` Hilfslinie hinzufügen (13g-hilfslinien.js:279)
- `hilfslinie.setze` Hilfslinie verschieben (13g-hilfslinien.js:309) versteckt
- `hilfslinien.loeschen` Alle Hilfslinien der Seite löschen (13g-hilfslinien.js:325)
- `kasten.ausschneiden` Baustein ausschneiden (59-kasten.js:367) [ATTRAPPE-Verdacht]
- `kasten.bearbeiten` Baustein bearbeiten (59-kasten.js:405)
- `kasten.einfuegen-kopie` Kopierten Baustein einfügen (59-kasten.js:368) [ATTRAPPE-Verdacht]
- `kasten.kopieren` Baustein kopieren (59-kasten.js:366) [ATTRAPPE-Verdacht]
- `master.zeigen` Folienmaster (67b-musteransicht.js:199) [ATTRAPPE-Verdacht]
- `mermaid.bearbeiten` Diagramm aus Text bearbeiten (84b-mermaid.js:513) versteckt
- `muster.anwenden` Muster anwenden (67b-musteransicht.js:200)
- `muster.loesen` Vom Muster lösen (67b-muster.js:247)
- `muster.ueberschreiben` Musterobjekt überschreiben (67b-muster.js:241)
- `muster.zuruecksetzen` Auf Muster zurücksetzen (67b-muster.js:248)
- `notizen.zeigen` Notizen unter der Folie oder Seite (70-notizen.js:140)
- `objekt.fassung-lehr` (aus Praefix-Schleife) (13-objekte.js:1137)
- `objekt.fassung-lern` (aus Praefix-Schleife) (13-objekte.js:1137)
- `projekt.speichern-geschuetzt` Projektdatei mit Kennwort verschlüsselt speichern (34-fassungen.js:189) [ATTRAPPE-Verdacht]
- `projekt.speichern-v2` Projektdatei für ältere Fassung speichern (Modell 2) (34-fassungen.js:60)
- `rahmen.autofit-aus` (aus Praefix-Schleife) (12b-autofit.js:219)
- `rahmen.autofit-form` (aus Praefix-Schleife) (12b-autofit.js:219)
- `raster.einstellen` Rasterabstand einstellen (13g-hilfslinien.js:368)
- `referent.zeigen` Referentenansicht (Notizen, Uhr) (71-referent.js:303)
- `schau.ende` Vorführung beenden (15-schau.js:454) versteckt [ATTRAPPE-Verdacht]
- `schaubild.bearbeiten` Schaubild bearbeiten (65-schaubild.js:752) versteckt
- `schaubild.einfuegen` Schaubild einfügen (65-schaubild.js:746)
- `schaubild.farbenNachfuehren` Schaubildfarben ans Design anpassen (65-schaubild.js:757)
- `schutz.zeigen` Dokument schützen (97-schutz.js:215)
- `schwebe.fenster` Schwebendes Fenster mit Notizen, Uhr und Stoppuhr (nur in der App) (78-schwebe.js:436)
- `schwebe.laser` Laserpunkt und Stift über dem ganzen Bildschirm (nur in der App) (78-schwebe.js:438)
- `seite.hoch` Seite nach oben (11-seiten.js:453)
- `seite.runter` Seite nach unten (11-seiten.js:454)
- `sprache.eigene-woerter` Eigene Wörter verwalten (89-sprache-rechtschreibung.js:369)
- `sprache.silbentrennung` Automatische Silbentrennung (88-sprache.js:147)
- `sprache.trennen` Trennstellen des Wortes zeigen (88-sprache.js:128)
- `symbol.farbenNachfuehren` Symbolfarben ans Design anpassen (64-symbole.js:339)
- `text.marker-weg` Textmarker entfernen (12-text.js:113)
- `text.zeilenabstand-vorlage` Zeilenabstand der Formatvorlage (47-direktformat.js:164) versteckt
- `vault.neu-einlesen` Vault neu einlesen (31-vault-suche.js:921)
- `vault.ordner` Vault-Ordner ändern (31-vault-suche.js:937)
- `vorlagenpaket.anwenden` Vorlage anwenden (68b-vorlagenpakete.js:651) versteckt
- `vorlesen.stopp` Vorlesen beenden (95-vorlesen.js:519)

## Tabelle aller Befehle

Spalten: id | Titel | Datei:Zeile | ausfuehren | aktiv | Band | Menü (vermutet) | Bereich | ⌘K | Markierung

| id | Titel | Datei:Zeile | ausführen | aktiv | Band | Menü (vermutet) | Bereich | ⌘K | Markierung |
|---|---|---|---|---|---|---|---|---|---|
| `ablage.migration-pruefen` | Umstellung der Dokumente prüfen (nichts wird gespeichert) | 06d-migrationen.js:150 | ja | nein | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `ablage.sicherung-datei` | Sicherung vor der Umstellung als Datei speichern | 34-fassungen.js:69 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `absatz.abschnitt` | Abschnittsumbruch davor | 07b-abschnitte.js:180 | ja | ja | ja | nein | nein | ja | – |
| `absatz.seitenumbruch` | Seitenumbruch davor | 10d-fluss.js:530 | ja | ja | ja | nein | nein | ja | – |
| `absatz.zusammenhalten` | Nicht vom nächsten Absatz trennen | 10d-fluss.js:531 | ja | ja | ja | nein | nein | ja | – |
| `animation.effekt.ausblenden` | (aus Praefix-Schleife) | 14f-band-praesentation.js:224 | ja | ja | ja | nein | nein | ja | dyn |
| `animation.effekt.einblenden` | (aus Praefix-Schleife) | 14f-band-praesentation.js:224 | ja | ja | ja | nein | nein | ja | dyn |
| `animation.effekt.einfliegen` | (aus Praefix-Schleife) | 14f-band-praesentation.js:224 | ja | ja | ja | nein | nein | ja | dyn |
| `animation.effekt.erscheinen` | (aus Praefix-Schleife) | 14f-band-praesentation.js:224 | ja | ja | ja | nein | nein | ja | dyn |
| `animation.effekt.hinausfliegen` | (aus Praefix-Schleife) | 14f-band-praesentation.js:224 | ja | ja | ja | nein | nein | ja | dyn |
| `animation.effekt.pulsieren` | (aus Praefix-Schleife) | 14f-band-praesentation.js:224 | ja | ja | ja | nein | nein | ja | dyn |
| `animation.effekt.vergroessern` | (aus Praefix-Schleife) | 14f-band-praesentation.js:224 | ja | ja | ja | nein | nein | ja | dyn |
| `animation.effekt.zoomen` | (aus Praefix-Schleife) | 14f-band-praesentation.js:224 | ja | ja | ja | nein | nein | ja | dyn |
| `animation.entfernen` | Animationen des Objekts entfernen | 14f-band-praesentation.js:287 | ja | ja | ja | nein | nein | nein | – |
| `animation.start-wahl` | Startzeitpunkt der Animation | 14f-band-praesentation.js:261 | ja | ja | ja | nein | nein | nein | – |
| `animation.vorschau` | Animationsvorschau auf dieser Folie | 14f-band-praesentation.js:309 | ja | ja | ja | nein | nein | nein | – |
| `animation.zeigen` | Animationen … | 73-animationen.js:440 | ja | ja | ja | nein | nein | ja | – |
| `ansicht.absatzmarken` | Absatzmarken ein- oder ausblenden | 60-absatzmarken.js:668 | ja | ja | ja | nein | nein | ja | – |
| `app.drucken` | Drucken | 20-app.js:283 | ja | ja | nein | ja (0/3/4) | ja | ja | – |
| `app.installieren` | Als App installieren | 20-app.js:316 | ja | ja | nein | ja (3/0/0) | nein | ja | – |
| `app.menueleiste` | Eintrag in der Menüleiste ein oder aus (nur in der App) | 20-app.js:439 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `app.sicherung-jetzt` | Sicherungskopie jetzt schreiben | 20-app.js:327 | ja | ja | nein | ja (0/0/1) | nein | nein | – |
| `app.zeigen` | App und Dateien | 20-app.js:369 | ja | nein | nein | ja (2/0/1) | nein | ja | – |
| `aufnahme.video` | Video der Vorführung aufnehmen … | 77-aufnahme.js:511 | ja | ja | ja | nein | nein | ja | – |
| `aufnahme.zeigen` | Aufzeichnen: Sprachaufnahme je Folie … | 77-aufnahme.js:510 | ja | ja | nein | ja (1/1/0) | nein | ja | – |
| `ausrichten.drehen90` | Um 90° drehen | 63-ausrichten.js:49 | ja | ja | ja | nein | nein | ja | – |
| `ausrichten.drehung-null` | Drehung zurücksetzen | 63-ausrichten.js:66 | ja | ja | ja | nein | nein | ja | – |
| `ausrichten.gleich-breite` | Gleiche Breite (wie das zuerst gewählte) | 63-ausrichten.js:45 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `ausrichten.gleich-groesse` | Gleiche Grösse (wie das zuerst gewählte) | 63-ausrichten.js:47 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `ausrichten.gleich-hoehe` | Gleiche Höhe (wie das zuerst gewählte) | 63-ausrichten.js:46 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `ausrichten.links` | (aus Praefix-Schleife) | 63-ausrichten.js:31 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `ausrichten.mitte` | (aus Praefix-Schleife) | 63-ausrichten.js:31 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `ausrichten.oben` | (aus Praefix-Schleife) | 63-ausrichten.js:31 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `ausrichten.rechts` | (aus Praefix-Schleife) | 63-ausrichten.js:31 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `ausrichten.spiegeln-h` | (kein Titel) | 63-ausrichten.js:64 | NEIN | nein | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `ausrichten.spiegeln-v` | (kein Titel) | 63-ausrichten.js:65 | NEIN | nein | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `ausrichten.unten` | (aus Praefix-Schleife) | 63-ausrichten.js:31 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `ausrichten.verteilen-h` | Waagrecht gleichmässig verteilen | 63-ausrichten.js:33 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `ausrichten.verteilen-v` | Senkrecht gleichmässig verteilen | 63-ausrichten.js:34 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `ausrichten.zeigen` | Ausrichten, verteilen, anordnen | 63-ausrichten.js:153 | ja | ja | ja | nein | nein | ja | – |
| `ausrichten.zentrum` | (aus Praefix-Schleife) | 63-ausrichten.js:31 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `auswahlbereich.zeigen` | Auswahlbereich | 17d-bereich-auswahl.js:415 | ja | ja | ja | nein | nein | ja | – |
| `autotext.einfuegen` | AutoText einfügen | 82-autotext.js:121 | ja | ja | ja | nein | nein | ja | – |
| `autotext.zeigen` | AutoText verwalten | 82-autotext.js:145 | ja | ja | ja | nein | nein | ja | – |
| `band.tastenhinweise` | Tastenhinweise im Menüband anzeigen (Alt) | 14h-band-tastenhinweise.js:151 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `barrierefrei.pruefen` | Barrierefreiheit prüfen | 38-barrierefrei.js:401 | ja | nein | nein | ja (2/0/0) | nein | ja | – |
| `baustein.speichern` | Auswahl als Baustein sichern | 57-bausteine.js:347 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `bausteine.zeigen` | Bausteine | 57-bausteine.js:343 | ja | ja | nein | ja (3/0/0) | nein | ja | – |
| `beamer.einrichten` | Beamer einrichten (zweiter Bildschirm) | 49-beamer.js:302 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `beamer.tauschen` | Referenten- und Beamer-Bildschirm tauschen | 49-beamer.js:303 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `bearbeiten.ausschneiden` | Ausschneiden | 12-text.js:374 | ja | ja | ja | nein | nein | nein | – |
| `bearbeiten.einfuegen` | Einfügen | 12-text.js:384 | ja | ja | ja | nein | nein | nein | – |
| `bearbeiten.kopieren` | Kopieren | 12-text.js:376 | ja | ja | ja | nein | nein | nein | – |
| `bearbeiten.rueckgaengig` | Rückgängig | 14-band.js:481 | ja | nein | nein | nein | ja | ja | – |
| `bearbeiten.wiederholen` | Wiederholen | 14-band.js:482 | ja | nein | nein | nein | ja | ja | – |
| `befehlsfeld` | Befehle und Suche | 18-befehlsfeld.js:204 | ja | nein | nein | ja (5/0/1) | nein | ja | – |
| `bibliothek.filter-zuruecksetzen` | Filter der Bibliothek zurücksetzen | 41-bibliothek-plus.js:348 | ja | nein | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `bibliothek.papierkorb` | Papierkorb der Bibliothek öffnen | 41-bibliothek-plus.js:347 | ja | nein | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `bild.alt` | Alternativtext für das Bild | 38-barrierefrei.js:400 | ja | nein | nein | ja (3/0/0) | nein | ja | – |
| `bild.alttext` | Alternativtext des Bildes | 60-bilder.js:650 | ja | ja | ja | nein | nein | nein | – |
| `bild.beschriftung` | Bildbeschriftung | 55-verweise.js:590 | ja | ja | ja | nein | nein | ja | – |
| `bild.drehen` | Bild um 90° drehen (arg: links oder rechts) | 60-bilder.js:645 | ja | ja | ja | nein | nein | nein | – |
| `bild.einfuegen` | Bild aus Datei einfügen | 08-medien.js:168 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `bild.einsetzen` | Bild in den Text setzen | 60-bilder.js:649 | ja | ja | ja | nein | nein | nein | – |
| `bild.ersetzen` | Bild ersetzen | 60-bilder.js:642 | ja | ja | ja | nein | nein | nein | – |
| `bild.frei` | Bild frei auf der Seite oder Folie einfügen | 60-bilder.js:637 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `bild.loesen` | Bild vom Text lösen (frei platzieren) | 60-bilder.js:648 | ja | ja | ja | nein | nein | nein | – |
| `bild.verhaeltnis` | Originalverhältnis des Bildes wiederherstellen | 60-bilder.js:647 | ja | ja | ja | nein | nein | nein | – |
| `bild.werkzeug` | Bilder: einfügen, ersetzen, zuschneiden, drehen | 60-bilder.js:636 | ja | ja | ja | nein | nein | ja | – |
| `bild.zuschneiden` | Bild zuschneiden: mit der Maus | 60-bilder.js:643 | ja | ja | ja | nein | nein | ja | – |
| `bild.zuschneiden-prozent` | Bild zuschneiden: mit Prozentwerten | 60-bilder.js:644 | ja | ja | ja | nein | nein | ja | – |
| `design.anwenden` | Design anwenden | 68-designs.js:243 | ja | ja | nein | ja (0/2/0) | nein | ja | – |
| `design.entfernen` | Design entfernen | 68-designs.js:244 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `design.zeigen` | Designs | 68-designs.js:242 | ja | ja | nein | ja (0/1/0) | nein | ja | – |
| `diagramm.bearbeiten` | Diagramm bearbeiten | 84-diagramme.js:552 | ja | ja | nein | nein | nein | nein | versteckt+ohne Band/Menü, UNERREICHBAR (Def.) |
| `diagramm.einfuegen` | Diagramm aus Zahlen einfügen | 84-diagramme.js:546 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `dokument.klassenkopie` | Kopie für neue Klasse … | 41-bibliothek-plus.js:351 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `dokument.lernsituation` | Lernsituation setzen … | 41-bibliothek-plus.js:352 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `dokument.neu` | Neues Dokument | 16-rahmen.js:342 | ja | nein | nein | ja (3/0/2) | nein | ja | – |
| `dokument.papierkorb` | Dokument in den Papierkorb legen | 41-bibliothek-plus.js:350 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `dokument.speichern` | Speichern | 16b-schnellzugriff.js:36 | ja | ja | nein | nein | ja | ja | – |
| `ebene.auswahl-hierher` | Auswahl auf diese Ebene legen | 13f-ebenen.js:250 | ja | ja | nein | nein | ja | ja | – |
| `ebene.druck` | Ebene druckbar oder nicht druckbar | 13f-ebenen.js:246 | ja | ja | nein | nein | ja | ja | – |
| `ebene.hoch` | Ebene nach vorn | 13f-ebenen.js:236 | ja | ja | nein | nein | ja | ja | – |
| `ebene.loeschen` | Ebene löschen | 13f-ebenen.js:232 | ja | ja | nein | nein | ja | ja | – |
| `ebene.neu` | Ebene hinzufügen | 13f-ebenen.js:230 | ja | ja | nein | nein | ja | ja | – |
| `ebene.runter` | Ebene nach hinten | 13f-ebenen.js:237 | ja | ja | nein | nein | ja | ja | – |
| `ebene.sichtbar` | Ebene ein- oder ausblenden | 13f-ebenen.js:238 | ja | ja | nein | nein | ja | ja | – |
| `ebene.sperren` | Ebene sperren oder entsperren | 13f-ebenen.js:242 | ja | ja | nein | nein | ja | ja | – |
| `ebene.umbenennen` | Ebene umbenennen | 13f-ebenen.js:231 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `export.broschuere` | Als Broschüre speichern (PDF) | 40-export-pdf.js:1932 | ja | ja | nein | ja (1/1/0) | ja | ja | – |
| `export.docx` | Als Word-Datei speichern | 45-export-word.js:2270 | ja | ja | nein | nein | ja | ja | – |
| `export.pdf` | Als PDF speichern | 40-export-pdf.js:1931 | ja | ja | nein | ja (1/1/3) | ja | ja | – |
| `export.pdf-dialog` | PDF, Broschüre, Drucken … | 40-export-pdf.js:1952 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `export.pdf-doppelseiten` | Als Doppelseiten speichern (PDF) | 40-export-pdf.js:1944 | ja | ja | ja | nein | ja | ja | – |
| `export.pdf-formular` | Ausfüllbares PDF für Lernende speichern | 40-export-pdf.js:1948 | ja | ja | nein | ja (7/2/0) | ja | ja | – |
| `export.pptx` | Als PowerPoint speichern | 42-export-pptx.js:2045 | ja | ja | nein | nein | ja | ja | – |
| `fassung.seite` | Fassung der ganzen Seite | 56-fassung.js:207 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `fassung.setzen` | Fassung zuweisen | 56-fassung.js:203 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `fassung.vorschau-lehr` | Vorschau Lehrfassung | 56-fassung.js:350 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `fassung.zeigen` | Lehr- und Lernendenfassung | 56-fassung.js:345 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `fassungen.zeigen` | Sichern und Fassungen | 34-fassungen.js:482 | ja | ja | nein | ja (2/0/0) | ja | ja | – |
| `felder.einfuegen` | Ausfüllfeld einfügen | 36-felder.js:234 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `felder.einfuegen.ankreuz` | (aus Praefix-Schleife) | 36-felder.js:236 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `felder.einfuegen.auswahl` | (aus Praefix-Schleife) | 36-felder.js:236 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `felder.einfuegen.mehrzeilig` | (aus Praefix-Schleife) | 36-felder.js:236 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `felder.einfuegen.text` | (aus Praefix-Schleife) | 36-felder.js:236 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `felder.zeigen` | Ausfüllfelder | 36-felder.js:233 | ja | ja | nein | ja (2/1/0) | ja | ja | – |
| `fluss.ausschalten` | Textfluss ausschalten | 10d-fluss.js:498 | ja | ja | ja | nein | nein | ja | – |
| `fluss.einschalten` | Textfluss einschalten | 10d-fluss.js:487 | ja | ja | ja | nein | nein | ja | – |
| `fluss.verbinden` | Hauptrahmen zu einem Textstrom verbinden | 06b-story.js:331 | ja | ja | ja | nein | nein | ja | – |
| `folien.format` | Folienformat | 66-folien.js:299 | ja | ja | nein | ja (0/1/0) | nein | ja | – |
| `folien.layout` | Folienlayouts | 66-folien.js:300 | ja | ja | nein | ja (2/1/0) | nein | ja | – |
| `folien.layout-zuruecksetzen` | Layout der Folie zurücksetzen | 66-folien.js:301 | ja | ja | ja | nein | nein | ja | – |
| `folien.nummern` | Foliennummern | 66-folien.js:302 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `form.eigenschaften` | Form bearbeiten (Text, Farben, Linie) | 62-formen.js:868 | ja | ja | ja | nein | nein | ja | – |
| `form.einfuegen` | Form, Linie oder Pfeil einfügen | 62-formen.js:864 | ja | ja | nein | ja (7/0/0) | nein | ja | – |
| `format.uebertragen` | Format übertragen | 12-text.js:595 | ja | ja | nein | ja (1/0/0) | ja | ja | – |
| `formatvorlagen.bereich` | Bereich Formatvorlagen | 17c-bereich-formatvorlagen.js:209 | ja | ja | ja | nein | nein | ja | – |
| `formel.bearbeiten` | Formel bearbeiten | 85-formeln.js:224 | ja | ja | nein | nein | nein | nein | versteckt+ohne Band/Menü, UNERREICHBAR (Def.) |
| `formel.einfuegen` | Formel einfügen | 85-formeln.js:219 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `fussnote.band` | Fussnote einfügen oder Liste zeigen | 52-fussnoten.js:193 | ja | ja | nein | ja (1/0/0) | nein | nein | – |
| `fussnote.bearbeiten` | Fussnote bearbeiten | 52-fussnoten.js:189 | ja | ja | nein | ja (1/0/0) | nein | nein | – |
| `fussnote.einfuegen` | Fussnote einfügen | 52-fussnoten.js:188 | ja | ja | ja | nein | nein | ja | – |
| `fussnoten.zeigen` | Fussnoten anzeigen | 52-fussnoten.js:190 | ja | ja | ja | nein | nein | ja | – |
| `grundlinie.einstellen` | Abstand des Grundlinienrasters einstellen | 13g-hilfslinien.js:351 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `grundlinie.zeigen` | Grundlinienraster anzeigen oder ausblenden | 13g-hilfslinien.js:344 | ja | ja | nein | ja (1/1/0) | nein | ja | – |
| `handzettel.zeigen` | Handzettel (PDF) … | 76-handzettel.js:399 | ja | ja | nein | ja (1/0/0) | ja | ja | – |
| `hilfe.fenster` | Claude-Hilfen | 92-hilfe.js:415 | ja | ja | nein | ja (3/0/0) | nein | ja | – |
| `hilfe.grammatik` | Grammatik prüfen (mit Claude) | 92-hilfe.js:146 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `hilfe.schalter` | Claude-Hilfen ein- oder ausschalten | 90-hilfe-adapter.js:175 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `hilfe.synonyme` | Synonyme suchen (mit Claude) | 92-hilfe.js:231 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `hilfe.uebersetzen` | Übersetzen (mit Claude) | 92-hilfe.js:331 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `hilfslinie.loeschen` | Hilfslinie löschen | 13g-hilfslinien.js:310 | ja | ja | nein | nein | nein | nein | versteckt+ohne Band/Menü, UNERREICHBAR (Def.) |
| `hilfslinie.neu` | Hilfslinie hinzufügen | 13g-hilfslinien.js:279 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `hilfslinie.setze` | Hilfslinie verschieben | 13g-hilfslinien.js:309 | ja | ja | nein | nein | nein | nein | versteckt+ohne Band/Menü, UNERREICHBAR (Def.) |
| `hilfslinien.loeschen` | Alle Hilfslinien der Seite löschen | 13g-hilfslinien.js:325 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `hilfslinien.sperren` | Hilfslinien sperren oder entsperren | 13g-hilfslinien.js:318 | ja | ja | nein | ja (0/1/0) | nein | ja | – |
| `hilfslinien.zeigen` | Hilfslinien ein- oder ausblenden | 13g-hilfslinien.js:311 | ja | ja | nein | ja (0/1/0) | nein | ja | – |
| `import.docx` | Word-Datei übernehmen | 44-import-word.js:1518 | ja | nein | nein | ja (2/0/0) | nein | ja | – |
| `import.html` | HTML-Dossier übernehmen | 48-import-html.js:781 | ja | nein | ja | nein | nein | ja | – |
| `import.pptx` | PowerPoint-Datei übernehmen | 46-import-pptx.js:512 | ja | nein | nein | ja (2/0/0) | nein | ja | – |
| `kasten.ausschneiden` | Baustein ausschneiden | 59-kasten.js:367 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `kasten.bearbeiten` | Baustein bearbeiten | 59-kasten.js:405 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `kasten.einfuegen` | Baustein einfügen | 59-kasten.js:210 | ja | ja | ja | nein | nein | ja | – |
| `kasten.einfuegen-kopie` | Kopierten Baustein einfügen | 59-kasten.js:368 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `kasten.kopieren` | Baustein kopieren | 59-kasten.js:366 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `kette.trennen` | Verknüpfung aufheben | 13d-ketten.js:166 | ja | ja | ja | nein | nein | ja | – |
| `kette.verknuepfen` | Verknüpfung erstellen | 13d-ketten.js:161 | ja | ja | ja | nein | nein | ja | – |
| `kette.zeigen` | Verkettungen zeigen | 13d-ketten.js:167 | ja | ja | ja | nein | nein | ja | – |
| `kommentar.band` | Kommentare | 96-kommentare.js:805 | ja | ja | nein | ja (1/0/0) | nein | nein | – |
| `kommentar.naechster` | Nächster Kommentar | 96-kommentare.js:802 | ja | ja | ja | nein | nein | ja | – |
| `kommentar.neu` | Neuer Kommentar | 96-kommentare.js:796 | ja | ja | ja | nein | nein | ja | – |
| `kommentar.vorheriger` | Vorheriger Kommentar | 96-kommentare.js:803 | ja | ja | ja | nein | nein | ja | – |
| `kommentar.zeigen` | Kommentare zeigen oder ausblenden | 96-kommentare.js:797 | ja | ja | ja | nein | nein | ja | – |
| `kopffuss.zeigen` | Kopf- und Fusszeile | 51-kopffuss.js:261 | ja | ja | nein | nein | ja | ja | – |
| `lineal.zeigen` | Lineal ein- oder ausblenden | 79-lineal.js:368 | ja | ja | ja | nein | nein | ja | – |
| `link.einfuegen` | Link einfügen oder ändern | 55-verweise.js:510 | ja | ja | ja | nein | nein | ja | – |
| `liste.ausruecken` | (aus Hilfsfunktion) | 12-text.js:154 | ja | ja | ja | nein | nein | ja | dyn |
| `liste.einruecken` | (aus Hilfsfunktion) | 12-text.js:154 | ja | ja | ja | nein | nein | ja | dyn |
| `liste.nummer` | (aus Hilfsfunktion) | 12-text.js:133 | ja | ja | ja | nein | ja | ja | dyn |
| `liste.punkt` | (aus Hilfsfunktion) | 12-text.js:133 | ja | ja | ja | nein | ja | ja | dyn |
| `lp.baustein.duplizieren` | Baustein duplizieren | 59-lp-einfuegen.js:286 | ja | ja | ja | nein | nein | ja | – |
| `lp.baustein.einfuegen` | Baustein einfügen (Lernpfad) | 59-lp-einfuegen.js:542 | ja | ja | ja | nein | nein | ja | – |
| `lp.baustein.hoch` | Baustein nach oben | 59-lp-einfuegen.js:284 | ja | ja | ja | nein | nein | ja | – |
| `lp.baustein.loeschen` | Baustein löschen | 59-lp-einfuegen.js:287 | ja | ja | ja | nein | nein | ja | – |
| `lp.baustein.runter` | Baustein nach unten | 59-lp-einfuegen.js:285 | ja | ja | ja | nein | nein | ja | – |
| `lp.seite.eigenschaften` | Seite im Lernpfad: Zone und Beschriftung | 59-lp-einfuegen.js:546 | ja | ja | ja | nein | nein | ja | – |
| `lp.seite.neu` | Neue Seite aus Vorlage (Lernpfad) | 59-lp-einfuegen.js:543 | ja | ja | ja | nein | nein | ja | – |
| `lp.zonen` | Teile und Zonen bearbeiten | 59-lp-einfuegen.js:630 | ja | ja | ja | nein | nein | ja | – |
| `master.dialog` | Hintergrund und Platzhalter des Musters | 67-master.js:285 | ja | ja | nein | ja (3/0/0) | nein | ja | – |
| `master.zeigen` | Folienmaster | 67b-musteransicht.js:199 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `material.zeigen` | Material: Fotos, Icons, Formen und mehr | 98b-material.js:1546 | ja | nein | ja | nein | nein | ja | – |
| `medium.eigenschaften` | Video oder Ton bearbeiten (Start, Schleife, Vorschaubild) | 74-medien.js:385 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `medium.einfuegen` | Video oder Ton einfügen | 74-medien.js:384 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `mermaid.bearbeiten` | Diagramm aus Text bearbeiten | 84b-mermaid.js:513 | ja | ja | nein | nein | nein | nein | versteckt+ohne Band/Menü, UNERREICHBAR (Def.) |
| `mermaid.einfuegen` | Diagramm aus Text einfügen (Flussdiagramm, Mindmap, Zeitplan …) | 84b-mermaid.js:504 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `muster.ansicht` | Musteransicht | 67b-musteransicht.js:198 | ja | ja | ja | nein | nein | ja | – |
| `muster.anwenden` | Muster anwenden | 67b-musteransicht.js:200 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `muster.loesen` | Vom Muster lösen | 67b-muster.js:247 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `muster.ueberschreiben` | Musterobjekt überschreiben | 67b-muster.js:241 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `muster.zuruecksetzen` | Auf Muster zurücksetzen | 67b-muster.js:248 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `navigation.zeigen` | Navigation | 54-navigation.js:79 | ja | ja | nein | ja (2/2/0) | nein | ja | – |
| `notizen.zeigen` | Notizen unter der Folie oder Seite | 70-notizen.js:140 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `nummerierung.anwenden` | Liste anwenden | 12c-nummerierung.js:308 | ja | ja | nein | ja (2/1/0) | nein | ja | – |
| `nummerierung.bearbeiten` | Liste bearbeiten | 12c-nummerierung.js:396 | ja | ja | nein | ja (1/1/0) | nein | ja | – |
| `nummerierung.neu` | Neue Liste aus dieser Liste | 12c-nummerierung.js:275 | ja | ja | nein | ja (2/1/0) | nein | ja | – |
| `nummerierung.neuBeginnen` | Nummerierung neu beginnen | 12c-nummerierung.js:325 | ja | ja | nein | ja (2/1/0) | nein | ja | – |
| `objekt.alle-entsperren` | Alle auf der Seite entsperren | 13-objekte.js:1256 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `objekt.alles-waehlen` | Alles auf der Seite wählen | 13-objekte.js:1268 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `objekt.anker-eigen` | (aus Praefix-Schleife) | 13i-anker.js:457 | ja | ja | nein | ja (0/1/0) | nein | ja | dyn |
| `objekt.anker-inline` | (aus Praefix-Schleife) | 13i-anker.js:457 | ja | ja | ja | nein | nein | ja | dyn |
| `objekt.anker-loesen` | (aus Praefix-Schleife) | 13i-anker.js:457 | ja | ja | nein | ja (0/1/0) | nein | ja | dyn |
| `objekt.anker-ueber` | (aus Praefix-Schleife) | 13i-anker.js:457 | ja | ja | nein | ja (0/1/0) | nein | ja | dyn |
| `objekt.ausschneiden` | Objekt ausschneiden | 13-objekte.js:1261 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `objekt.duplizieren` | Objekt duplizieren | 13-objekte.js:1226 | ja | ja | ja | nein | nein | ja | – |
| `objekt.einfuegen` | Objekt einfügen (aus der Objekt-Ablage) | 13-objekte.js:1262 | ja | ja | nein | ja (2/2/0) | nein | ja | – |
| `objekt.einfuegen-original` | Objekt an Originalposition einfügen | 13-objekte.js:1265 | ja | ja | nein | ja (2/2/0) | nein | ja | – |
| `objekt.einrasten` | Intelligente Führungslinien ein oder aus | 13-objekte.js:1221 | ja | nein | nein | ja (1/2/0) | nein | ja | – |
| `objekt.entsperren` | Objekt entsperren (ohne Auswahl: alle der Seite) | 13-objekte.js:1248 | ja | ja | ja | nein | ja | ja | – |
| `objekt.fassung-alle` | (aus Praefix-Schleife) | 13-objekte.js:1137 | ja | ja | ja | nein | nein | ja | dyn |
| `objekt.fassung-lehr` | (aus Praefix-Schleife) | 13-objekte.js:1137 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `objekt.fassung-lern` | (aus Praefix-Schleife) | 13-objekte.js:1137 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `objekt.gruppe-aufheben` | Gruppierung aufheben | 13-objekte.js:1239 | ja | ja | ja | nein | nein | ja | – |
| `objekt.gruppieren` | Objekte gruppieren | 13-objekte.js:1233 | ja | ja | ja | nein | nein | ja | – |
| `objekt.hinten` | (aus Praefix-Schleife) | 13-objekte.js:1229 | ja | ja | ja | nein | nein | ja | dyn |
| `objekt.kopieren` | Objekt kopieren | 13-objekte.js:1260 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `objekt.lage` | Lage und Grösse | 13-objekte.js:1225 | ja | ja | ja | nein | ja | ja | – |
| `objekt.link` | Link oder Sprung an einem Objekt | 61-spruenge.js:313 | ja | ja | ja | nein | nein | ja | – |
| `objekt.loeschen` | Objekt löschen | 13-objekte.js:1227 | ja | ja | ja | nein | nein | ja | – |
| `objekt.sperren` | Objekt sperren | 13-objekte.js:1243 | ja | ja | ja | nein | ja | ja | – |
| `objekt.vor` | (aus Praefix-Schleife) | 13-objekte.js:1229 | ja | ja | ja | nein | ja | ja | dyn |
| `objekt.vorn` | (aus Praefix-Schleife) | 13-objekte.js:1229 | ja | ja | ja | nein | nein | ja | dyn |
| `objekt.waehlen` | Rahmen wählen (verschieben, Grösse) | 13-objekte.js:1211 | ja | ja | nein | ja (3/0/0) | nein | ja | – |
| `objekt.zeige` | Objekt zeigen und wählen | 13-objekte.js:1217 | ja | nein | nein | ja (1/0/0) | nein | nein | – |
| `objekt.zurueck` | (aus Praefix-Schleife) | 13-objekte.js:1229 | ja | ja | ja | nein | ja | ja | dyn |
| `objektformat.abweichungenLoeschen` | Abweichungen löschen | 13i-objektformate.js:170 | ja | ja | nein | ja (3/1/0) | nein | ja | – |
| `objektformat.anwenden` | Format anwenden | 13i-objektformate.js:138 | ja | ja | nein | ja (2/1/0) | nein | ja | – |
| `objektformat.bearbeiten` | Format bearbeiten … | 13i-objektformate.js:245 | ja | ja | nein | ja (2/1/0) | nein | ja | – |
| `objektformat.loesen` | Format lösen | 13i-objektformate.js:153 | ja | ja | nein | ja (3/1/0) | nein | ja | – |
| `objektformat.neu` | Neues Format aus Auswahl | 13i-objektformate.js:94 | ja | ja | ja | nein | nein | ja | – |
| `pdfwerkstatt.zeigen` | PDF-Werkstatt öffnen | 43-pdfwerkstatt.js:404 | ja | nein | ja | nein | nein | ja | – |
| `projekt.laden` | Projektdatei übernehmen | 34-fassungen.js:332 | ja | nein | ja | nein | nein | ja | – |
| `projekt.speichern` | Projektdatei speichern | 34-fassungen.js:57 | ja | ja | ja | nein | ja | ja | – |
| `projekt.speichern-geschuetzt` | Projektdatei mit Kennwort verschlüsselt speichern | 34-fassungen.js:189 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `projekt.speichern-v2` | Projektdatei für ältere Fassung speichern (Modell 2) | 34-fassungen.js:60 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `pruefregeln.lernziele` | Lernziele-Abdeckung prüfen | 80-pruefregeln.js:759 | ja | ja | ja | nein | nein | ja | – |
| `pruefregeln.zeigen` | Prüfregeln anzeigen | 80-pruefregeln.js:757 | ja | ja | ja | nein | ja | ja | – |
| `pruefregeln.zeit` | Zeitbilanz anzeigen und Sollzeit festlegen | 80-pruefregeln.js:758 | ja | ja | ja | nein | nein | ja | – |
| `rahmen.autofit` | Textanpassung umschalten | 12b-autofit.js:201 | ja | ja | nein | ja (2/0/0) | nein | nein | – |
| `rahmen.autofit-aus` | (aus Praefix-Schleife) | 12b-autofit.js:219 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `rahmen.autofit-form` | (aus Praefix-Schleife) | 12b-autofit.js:219 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.), dyn |
| `rahmen.autofit-text` | (aus Praefix-Schleife) | 12b-autofit.js:219 | ja | ja | ja | nein | nein | ja | dyn |
| `rahmen.gestalten` | Rahmen gestalten … | 13c-rahmenstil.js:290 | ja | ja | ja | nein | nein | ja | – |
| `rahmen.stil-einfuegen` | Gestaltung einfügen | 13c-rahmenstil.js:292 | ja | ja | ja | nein | nein | ja | – |
| `rahmen.stil-entfernen` | Gestaltung entfernen | 13c-rahmenstil.js:293 | ja | ja | ja | nein | nein | ja | – |
| `rahmen.stil-kopieren` | Gestaltung kopieren (Pipette) | 13c-rahmenstil.js:291 | ja | ja | ja | nein | nein | ja | – |
| `raster.ausrichten` | Am Raster ausrichten | 13g-hilfslinien.js:337 | ja | ja | nein | ja (1/1/0) | nein | ja | – |
| `raster.einstellen` | Rasterabstand einstellen | 13g-hilfslinien.js:368 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `raster.zeigen` | Raster anzeigen oder ausblenden | 13g-hilfslinien.js:330 | ja | ja | nein | ja (1/1/0) | nein | ja | – |
| `referent.folgen` | Als Beamer-Fenster folgen (zweites Fenster) | 71-referent.js:307 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `referent.zeigen` | Referentenansicht (Notizen, Uhr) | 71-referent.js:303 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `schau.ende` | Vorführung beenden | 15-schau.js:454 | ja | nein | nein | nein | nein | nein | versteckt+ohne Band/Menü, UNERREICHBAR (Def.) |
| `schau.start` | Vorführen: von Anfang an | 15-schau.js:413 | ja | ja | ja | nein | nein | ja | – |
| `schau.start-aktuell` | Vorführen: ab dieser Folie | 15-schau.js:414 | ja | ja | ja | nein | nein | ja | – |
| `schau.zeigen` | Vorführen … | 15-schau.js:453 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `schaubild.bearbeiten` | Schaubild bearbeiten | 65-schaubild.js:752 | ja | ja | nein | nein | nein | nein | versteckt+ohne Band/Menü, UNERREICHBAR (Def.) |
| `schaubild.einfuegen` | Schaubild einfügen | 65-schaubild.js:746 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `schaubild.farbenNachfuehren` | Schaubildfarben ans Design anpassen | 65-schaubild.js:757 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `schutz.zeigen` | Dokument schützen | 97-schutz.js:215 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `schwebe.fenster` | Schwebendes Fenster mit Notizen, Uhr und Stoppuhr (nur in der App) | 78-schwebe.js:436 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `schwebe.laser` | Laserpunkt und Stift über dem ganzen Bildschirm (nur in der App) | 78-schwebe.js:438 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `seite.doppelseiten` | Doppelseiten (Druckbogen) | 11b-bogen.js:139 | ja | ja | ja | nein | nein | ja | – |
| `seite.duplizieren` | Seite oder Folie duplizieren | 11-seiten.js:413 | ja | ja | ja | nein | nein | ja | – |
| `seite.farbe` | Seitenfarbe … | 21b-seitengestalt.js:87 | ja | ja | ja | nein | nein | ja | – |
| `seite.hoch` | Seite nach oben | 11-seiten.js:453 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `seite.loeschen` | Seite oder Folie löschen | 11-seiten.js:427 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `seite.neu` | Neue Seite oder Folie | 11-seiten.js:390 | ja | ja | ja | nein | ja | ja | – |
| `seite.quer` | Seite drehen (Querformat und Hochformat) | 69-seitenvorlagen.js:156 | ja | ja | ja | nein | nein | ja | – |
| `seite.runter` | Seite nach unten | 11-seiten.js:454 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `seite.ueberlauf` | Rest auf neue Seite schieben | 10-editor.js:750 | ja | nein | nein | ja (1/0/0) | nein | nein | – |
| `seite.wasserzeichen` | Wasserzeichen … | 21b-seitengestalt.js:102 | ja | ja | ja | nein | nein | ja | – |
| `seiten.sortieren` | Seiten sortieren | 11-seiten.js:457 | ja | ja | nein | ja (4/0/0) | nein | ja | – |
| `seitenvorlage.zeigen` | Seitenvorlage wählen | 69-seitenvorlagen.js:104 | ja | ja | ja | nein | nein | ja | – |
| `serie.zeigen` | Seriendruck | 37-serie.js:476 | ja | ja | nein | ja (1/0/0) | ja | ja | – |
| `sonderzeichen.zeigen` | Sonderzeichen einfügen | 94-sonderzeichen.js:63 | ja | ja | ja | nein | nein | ja | – |
| `sprache.autokorrektur` | Autokorrektur | 88-sprache.js:232 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `sprache.eigene-woerter` | Eigene Wörter verwalten | 89-sprache-rechtschreibung.js:369 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `sprache.lesbarkeit` | Lesbarkeit anzeigen | 88-sprache.js:74 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `sprache.pruefen` | Rechtschreibung prüfen | 89-sprache-rechtschreibung.js:321 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `sprache.pruefsprache` | Prüfsprache | 89-sprache-rechtschreibung.js:423 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `sprache.silbentrennung` | Automatische Silbentrennung | 88-sprache.js:147 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `sprache.trennen` | Trennstellen des Wortes zeigen | 88-sprache.js:128 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `sprache.wellen` | Rechtschreibung beim Schreiben prüfen (Wellenlinien) | 98-wellen.js:276 | ja | ja | ja | nein | nein | ja | – |
| `spruenge.zeigen` | Links und Sprünge | 61-spruenge.js:315 | ja | nein | nein | ja (1/2/0) | nein | ja | – |
| `sprungknopf.einfuegen` | Sprungknopf einfügen | 61-spruenge.js:314 | ja | ja | ja | nein | nein | ja | – |
| `stichwort.setzen` | Stichwort setzen | 55-verweise.js:512 | ja | ja | ja | nein | nein | ja | – |
| `stichworte.zeigen` | Liste der Stichworte | 55-verweise.js:513 | ja | ja | ja | nein | nein | ja | – |
| `stilsuche.zeigen` | Stilsuche (ß, Anführungszeichen, Leerzeichen …) | 81-stilsuche.js:222 | ja | ja | ja | nein | nein | ja | – |
| `suchen.oeffnen` | Suchen und Ersetzen | 32-suchen.js:337 | ja | ja | nein | ja (2/0/0) | ja | ja | – |
| `symbol.aendern` | Symbol ändern | 64-symbole.js:334 | ja | ja | nein | ja (4/0/0) | nein | nein | – |
| `symbol.einfuegen` | Symbol einfügen | 64-symbole.js:333 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `symbol.farbenNachfuehren` | Symbolfarben ans Design anpassen | 64-symbole.js:339 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `symbole.zeigen` | Symbole und Bausteine | 64-symbole.js:340 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `tabelle.ampel` | Ampel der Zeile | 30-tabellen.js:588 | ja | ja | ja | nein | nein | ja | – |
| `tabelle.breiten` | Spaltenbreiten gleichmässig | 30-tabellen.js:212 | ja | ja | ja | nein | nein | ja | – |
| `tabelle.einfuegen` | Tabelle einfügen | 30-tabellen.js:134 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `tabelle.kopfzeile` | Kopfzeile ein/aus | 30-tabellen.js:201 | ja | ja | nein | ja (1/1/0) | nein | ja | – |
| `tabelle.loeschen` | Tabelle löschen | 30-tabellen.js:224 | ja | ja | ja | nein | nein | ja | – |
| `tabelle.sortieren-ab` | (aus Hilfsfunktion) | 30-tabellen.js:253 | ja | ja | ja | nein | nein | ja | dyn |
| `tabelle.sortieren-auf` | (aus Hilfsfunktion) | 30-tabellen.js:253 | ja | ja | ja | nein | nein | ja | dyn |
| `tabelle.spalte-links` | (aus Hilfsfunktion) | 30-tabellen.js:289 | ja | ja | ja | nein | nein | ja | dyn |
| `tabelle.spalte-loeschen` | Spalte löschen | 30-tabellen.js:185 | ja | ja | ja | nein | nein | ja | – |
| `tabelle.spalte-rechts` | (aus Hilfsfunktion) | 30-tabellen.js:289 | ja | ja | ja | nein | nein | ja | dyn |
| `tabelle.stil` | Tabellenstil | 30-tabellen.js:555 | ja | ja | ja | nein | nein | ja | – |
| `tabelle.teilen` | Kopfzeile wiederholen (Tabelle auf neue Seite teilen) | 30-tabellen.js:308 | ja | ja | ja | nein | nein | ja | – |
| `tabelle.werkzeug` | Tabelle | 30-tabellen.js:620 | ja | ja | ja | nein | nein | ja | – |
| `tabelle.zeile-loeschen` | Zeile löschen | 30-tabellen.js:168 | ja | ja | ja | nein | nein | ja | – |
| `tabelle.zeile-oben` | (aus Hilfsfunktion) | 30-tabellen.js:149 | ja | ja | ja | nein | nein | ja | dyn |
| `tabelle.zeile-unten` | (aus Hilfsfunktion) | 30-tabellen.js:149 | ja | ja | ja | nein | nein | ja | dyn |
| `text.aus-block` | Blocksatz | 14i-band-befehle.js:40 | ja | ja | ja | nein | nein | ja | – |
| `text.aus-links` | (aus Praefix-Schleife) | 12-text.js:173 | ja | ja | ja | nein | nein | ja | dyn |
| `text.aus-mitte` | (aus Praefix-Schleife) | 12-text.js:173 | ja | ja | ja | nein | nein | ja | dyn |
| `text.aus-rechts` | (aus Praefix-Schleife) | 12-text.js:173 | ja | ja | ja | nein | nein | ja | dyn |
| `text.ausrichtung` | Ausrichtung | 12-text.js:363 | ja | ja | ja | nein | nein | nein | – |
| `text.durchgestrichen` | (aus Hilfsfunktion) | 14i-band-befehle.js:59 | ja | ja | ja | nein | nein | ja | dyn |
| `text.farbe` | Schriftfarbe des markierten Textes | 47-direktformat.js:134 | ja | ja | nein | ja (4/1/0) | nein | nein | – |
| `text.fett` | (aus Hilfsfunktion) | 12-text.js:81 | ja | ja | ja | nein | ja | ja | dyn |
| `text.format-weg` | Direkte Formatierung entfernen | 47-direktformat.js:146 | ja | ja | ja | nein | ja | ja | – |
| `text.groesse` | Schriftgrösse des markierten Textes | 47-direktformat.js:128 | ja | ja | nein | ja (1/0/0) | nein | nein | – |
| `text.groesse-minus` | Schriftgrad verkleinern | 14i-band-befehle.js:164 | ja | ja | ja | nein | nein | ja | – |
| `text.groesse-plus` | Schriftgrad vergrössern | 14i-band-befehle.js:160 | ja | ja | ja | nein | nein | ja | – |
| `text.grossklein` | Gross-/Kleinschreibung ändern | 14i-band-befehle.js:117 | ja | ja | ja | nein | nein | ja | – |
| `text.hoch` | (aus Hilfsfunktion) | 14i-band-befehle.js:59 | ja | ja | ja | nein | nein | ja | dyn |
| `text.kursiv` | (aus Hilfsfunktion) | 12-text.js:81 | ja | ja | ja | nein | ja | ja | dyn |
| `text.marker` | Textmarker | 12-text.js:102 | ja | ja | nein | ja (0/2/0) | ja | ja | – |
| `text.marker-weg` | Textmarker entfernen | 12-text.js:113 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `text.schrift` | Schriftart des markierten Textes | 47-direktformat.js:122 | ja | ja | nein | ja (1/0/0) | nein | nein | – |
| `text.tief` | (aus Hilfsfunktion) | 14i-band-befehle.js:59 | ja | ja | ja | nein | nein | ja | dyn |
| `text.unterstrichen` | (aus Hilfsfunktion) | 12-text.js:81 | ja | ja | ja | nein | ja | ja | dyn |
| `text.zeilenabstand` | Zeilenabstand des Absatzes | 47-direktformat.js:140 | ja | ja | nein | ja (2/2/0) | nein | nein | – |
| `text.zeilenabstand-vorlage` | Zeilenabstand der Formatvorlage | 47-direktformat.js:164 | ja | nein | nein | nein | nein | nein | versteckt+ohne Band/Menü, UNERREICHBAR (Def.) |
| `textrahmen.neu` | Textrahmen einfügen | 13-objekte.js:1269 | ja | ja | ja | nein | nein | ja | – |
| `uebergang.alle` | Übergang auf alle Folien anwenden | 14f-band-praesentation.js:162 | ja | ja | ja | nein | nein | nein | – |
| `uebergang.art.aufdecken` | (aus Praefix-Schleife) | 14f-band-praesentation.js:90 | ja | ja | ja | nein | nein | ja | dyn |
| `uebergang.art.keiner` | (aus Praefix-Schleife) | 14f-band-praesentation.js:90 | ja | ja | ja | nein | nein | ja | dyn |
| `uebergang.art.schieben` | (aus Praefix-Schleife) | 14f-band-praesentation.js:90 | ja | ja | ja | nein | nein | ja | dyn |
| `uebergang.art.schwarzblende` | (aus Praefix-Schleife) | 14f-band-praesentation.js:90 | ja | ja | ja | nein | nein | ja | dyn |
| `uebergang.art.teilen` | (aus Praefix-Schleife) | 14f-band-praesentation.js:90 | ja | ja | ja | nein | nein | ja | dyn |
| `uebergang.art.ueberblenden` | (aus Praefix-Schleife) | 14f-band-praesentation.js:90 | ja | ja | ja | nein | nein | ja | dyn |
| `uebergang.art.wischen` | (aus Praefix-Schleife) | 14f-band-praesentation.js:90 | ja | ja | ja | nein | nein | ja | dyn |
| `uebergang.art.zoomen` | (aus Praefix-Schleife) | 14f-band-praesentation.js:90 | ja | ja | ja | nein | nein | ja | dyn |
| `uebergang.auto-an` | Automatisch weiter nach Zeit | 14f-band-praesentation.js:143 | ja | ja | ja | nein | nein | nein | – |
| `uebergang.dauer` | Übergangsdauer | 14f-band-praesentation.js:126 | ja | ja | ja | nein | nein | nein | – |
| `uebergang.richtung` | Effektoptionen (Übergang) | 14f-band-praesentation.js:109 | ja | ja | ja | nein | nein | nein | – |
| `uebergang.vorschau` | Übergang-Vorschau abspielen | 14f-band-praesentation.js:181 | ja | ja | ja | nein | nein | nein | – |
| `uebergang.zeigen` | Übergang … | 72-uebergaenge.js:279 | ja | ja | nein | ja (0/5/0) | nein | ja | – |
| `umfluss.abstand` | Abstand zum Text | 13e-umfluss.js:326 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `umfluss.ignorieren` | Text umfliessen ignorieren | 13e-umfluss.js:327 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `umfluss.keiner` | Kein Umfluss (Text läuft darunter durch) | 13e-umfluss.js:322 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `umfluss.kontur` | Umfluss: Passend (folgt dem Umriss) | 13e-umfluss.js:324 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `umfluss.oben-unten` | Umfluss: Oben und unten | 13e-umfluss.js:325 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `umfluss.rechteck` | Umfluss: Quadrat | 13e-umfluss.js:323 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `umfluss.zeigen` | Textumbruch | 13e-umfluss.js:331 | ja | ja | ja | nein | nein | ja | ATTRAPPE |
| `vault.neu-einlesen` | Vault neu einlesen | 31-vault-suche.js:921 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `vault.ordner` | Vault-Ordner ändern | 31-vault-suche.js:937 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `vault.suche` | Im Vault suchen | 31-vault-suche.js:914 | ja | nein | ja | nein | nein | ja | – |
| `vergleich.zeigen` | Dokumente vergleichen | 93-vergleich.js:893 | ja | ja | nein | ja (1/0/0) | nein | ja | – |
| `verlauf.zeigen` | Verlauf | 17e-bereich-verlauf.js:88 | ja | ja | ja | nein | nein | ja | – |
| `verweis.einfuegen` | Querverweis einfügen | 55-verweise.js:511 | ja | ja | ja | nein | nein | ja | – |
| `verweise.zeigen` | Verweise und Links | 55-verweise.js:509 | ja | ja | nein | ja (1/0/0) | ja | ja | – |
| `verzeichnis.einfuegen` | Verzeichnis einfügen | 53-verzeichnis.js:175 | ja | ja | nein | ja (4/3/0) | nein | ja | – |
| `verzeichnis.zeigen` | Inhaltsverzeichnis | 53-verzeichnis.js:174 | ja | ja | nein | ja (1/1/0) | ja | ja | – |
| `vorlage.abstand` | Absatzabstand der Formatvorlage | 14i-band-befehle.js:171 | ja | ja | nein | ja (0/1/0) | nein | nein | – |
| `vorlage.abweichungen-loeschen` | Abweichungen löschen | 12-text.js:246 | ja | ja | nein | nein | ja | ja | – |
| `vorlage.einzug` | Einzug der Formatvorlage ändern | 79-lineal.js:42 | ja | ja | nein | ja (0/2/0) | nein | nein | – |
| `vorlage.farbe` | (aus Hilfsfunktion) | 12-text.js:353 | ja | ja | ja | nein | nein | ja | dyn |
| `vorlage.groesse` | (aus Hilfsfunktion) | 12-text.js:353 | ja | ja | nein | ja (0/3/0) | nein | ja | dyn |
| `vorlage.neu-definieren` | Neu definieren | 12-text.js:251 | ja | ja | nein | nein | ja | ja | – |
| `vorlage.schrift` | (aus Hilfsfunktion) | 12-text.js:353 | ja | ja | nein | ja (0/2/0) | nein | ja | dyn |
| `vorlage.setzen` | Formatvorlage zuweisen | 12-text.js:206 | ja | ja | nein | ja (1/3/0) | ja | ja | – |
| `vorlage.zeilenhoehe` | (aus Hilfsfunktion) | 12-text.js:353 | ja | ja | ja | nein | nein | ja | dyn |
| `vorlagen.verwalten` | Formatvorlagen | 12-text.js:428 | ja | ja | nein | ja (2/1/0) | ja | ja | – |
| `vorlagenpaket.anwenden` | Vorlage anwenden | 68b-vorlagenpakete.js:651 | ja | nein | nein | nein | nein | nein | versteckt+ohne Band/Menü, UNERREICHBAR (Def.) |
| `vorlagenpaket.zeigen` | Vorlagen und Designsysteme | 68b-vorlagenpakete.js:650 | ja | nein | ja | nein | nein | ja | – |
| `vorlesen.stopp` | Vorlesen beenden | 95-vorlesen.js:519 | ja | ja | nein | nein | nein | ja | UNERREICHBAR (Def.) |
| `vorlesen.zeigen` | Vorlesen | 95-vorlesen.js:490 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `zaehlen.zeigen` | Wörter und Zeichen zählen | 33-zaehlen.js:124 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `zeichenvorlage.setzen` | Zeichenvorlage zuweisen | 12-text.js:193 | ja | ja | ja | nein | nein | nein | – |
| `zeichnen.zeigen` | Zeichnen: Vorführung mit Stift starten | 75-zeichnen.js:339 | ja | ja | nein | ja (2/0/0) | nein | ja | – |
| `zoom.100` | Zoom auf 100 % | 14i-band-befehle.js:194 | ja | ja | ja | nein | nein | ja | – |
| `zoom.einpassen` | Seite einpassen | 14i-band-befehle.js:199 | ja | ja | ja | nein | nein | ja | – |
