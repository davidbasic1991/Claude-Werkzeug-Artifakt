# Lesebefunde Opus A (Etappe 1, Arbeitsblatt-Designs)

Stand: `main` 25c8736, 30.11.2026. Alles **gelesen** im Code, sonst gekennzeichnet. Teile hat ein Haiku-Subagent gelesen. Die Kernstellen habe ich selbst nachgeprüft (mit «nachgeprüft» markiert).

## Vorbilder (gelesen)
- Geöffnet: `ANLEITUNG.md`, `blatt-basis.html`, `themes/07-vektor.css`, `themes/01-bauhaus.css`, `themes/02-retro.css`, `uebersicht-blaetter.png`. Die übrigen Dateien sind vorhanden (gemessen, `git ls-tree`), aber noch nicht geöffnet.
- Aufbau des Musterblatts (`blatt-basis.html`), von oben nach unten:
  - Kopf: Reihe «Arbeitsblatt 1 / Betreuungsalltag», Felder Name und Datum, `.logo`.
  - Titel (h1), Einleitung (`.lead`), Zwischentitel (h2).
  - Infokasten (`.info`, zweispaltige Liste).
  - Auftrag: Nummer, Titel, Zeitangabe rechts, Text, Schreiblinien.
  - Selbsteinschätzung (`.check`, Tabelle mit Kästchen).
  - Fusszeile.
  - Schmuck: drei `.deko` (absolut gesetzt, `pointer-events:none`) und `::before`/`::after`.
- Ein Theme setzt Grundwerte, und zwar nur über Farb-Variablen: `--tinte`, `--titel`, `--akzent`, `--ton`, `--linie`, `--titelschrift`. Alles andere überschreibt es mit Regeln je Baustein.
  - Bauhaus geht am weitesten: andere Form der Nummer je Auftrag (`.a1`/`.a2`), Balken unter dem Titel, Spaltenlinie in der Liste.
- Das `.logo` im Kopf ist das App-Logo (ANLEITUNG). Es darf nicht auf das Blatt (Ziel 8).

## Heute vorhanden: zwei Schichten «Design»
1. **Farbdesigns** (`68-designs.js`, nachgeprüft)
   - `doc.farben` (6 Rollen) und `doc.design` (Name) werden gesetzt in 68:68. `doc.designFarben` (68:71) merkt, welche Vorlagenfarbe das Design gesetzt hat. Von Hand geänderte Farben bleiben beim Wechsel (68:36–48).
   - Die Liste der Designs steht in `LW.vorrat.designs` (58-vorrat.js:9), 7 Farbschemata.
   - Anzeige über CSS-Variablen `--lw-d-*` an `<html>` (68:217–230). Diese Regeln wirken nur auf `.lw-seite` (94-master.css:69–86), die Oberfläche der App bleibt unberührt (Ziel 7).
2. **Vorlagenpakete** (`68b-vorlagenpakete.js`, `68c-…-daten.js`; Vertrag 3 in `VORLAGEN-REGELN.md`)
   - Ein Paket liefert: `farben`, `schrift`/`schriftTitel`, `vorlagen` (Formatvorlagen, auch Zeichenvorlagen und `basis`), `stil` (tabelle, liste, kopfFuss, kaesten, toene, folie), `raender`, bei Folien zusätzlich `master`/`layouts`.
   - Es gibt 66 Pakete (Haiku gezählt, nicht nachgeprüft), Stämme basix-pro, fabe-arbeitsdossier, ls101, dossier-saetze und frei.
   - `VP.aufDoc` (68b:221–308, nachgeprüft) legt das Paket ins Modell: Es kopiert die Werte nach `doc.farben`, `doc.design`, `doc.stil`, `doc.vorlagen` und `doc.designFarben`, setzt die Ränder nur mit Schalter und schreibt `doc.vorlagenpaket = {id,name,herkunft,stamm}`.
   - **Blöcke und Text bleiben unverändert**, Direktformatierung bleibt (68b:4).
   - `doc.master` ersetzt `VP.aufDoc` nur bei Präsentationen (68b:295).
   - `VP.anwenden` (68b:409) ist **ein** `LW.aendern`-Schritt mit Rückfrage, wenn Inhalt da ist.
   - Galerie mit **echten Miniaturen**: `VP.miniatur` (68b:513) zeichnet eine Probeseite mit `LW.editor.rendereSeite` und `LW.vorlagenCss`, nur wenn sichtbar (IntersectionObserver 68b:610). Es gibt keine Bilddateien.
   - «Paket entfernen» gibt es nicht. «Design entfernen» (68:88) lässt `doc.vorlagenpaket` stehen.

## Formatvorlagen und Galerie
- Modell (06-modell.js:210–231, nachgeprüft): `LW.standardVorlagen` liefert titel, u1–u4, standard, hinweis, zitat, folientitel und folientext. Eine Vorlage **«Zeitangabe» gibt es nicht**.
- Die Felder sind in Vertrag 1 (VORLAGEN-REGELN.md) aufgeführt, darunter Linien, Fläche, Einzüge, versal und laufweite.
- Kaskade `basis`: `LW.vorlageWerte` (06c-kaskade.js:29).
- CSS: `LW.vorlagenCss` (06-modell.js:676ff).
- Ein Block trägt nur die Id (`block.vorlage`).
- Farben: Wert `'#RRGGBB'`, `'@rolle'` oder `'~ton'`, aufgelöst durch `LW.farbe` (06-modell.js:168, nachgeprüft).
  - Pakete lösen `@rolle` beim Anwenden in Hex auf (68b:250ff). Im Dokument stehen danach feste Farben, keine Rollen.
- Galerie: Bereich rechts in `17c-bereich-formatvorlagen.js`, nachgeprüft.
  - Die Liste kommt aus `LW.vorlagenListe()` (12-text.js:182) und enthält **alle** Absatzvorlagen des Dokuments.
  - Filter «Empfohlen»: genutzte Vorlagen und alle ohne Folienvorlagen (17c:49–59). Ein Begriff «Vorlagen des Designs» fehlt.
  - Vorschau mit eigener Schrift, Farbe und Grösse (17c:64–73).
- `34d-formatvorlagen.css`: nur Aussehen der Liste, nichts zum Design.

## Seitenvorlagen (Haiku, Stichprobe nachgeprüft)
- `69-seitenvorlagen*.js`: 16 Seiten aus Teilen (absatz, kasten, tabelle, feld, verzeichnis, rahmen). Die Seite **«Einstieg/Auftrag»** entspricht schon fast dem Musterblatt (Kasten `meta` mit Zeit, Feld mehrzeilig).
- Beim Einfügen bleiben Master und Ebenen unberührt.
- `69b-dossier-seiten.js`: Titel- und Trennseiten mit Vorschau (`DS.vorschau`) und eigenen Formatvorlagen `ts-…`.

## Anlegen eines Dokuments (Haiku, Kern nachgeprüft)
- Befehl `dokument.neu` öffnet den Dialog «Neues Dokument» (16-rahmen.js:341–393). Felder:
  - Titel.
  - Art: Dokument, Präsentation oder Lernpfad.
  - **Vorlage**: Auswahlliste aus den Vorlagenpaketen.
  - Knopf «Mit Vorschau wählen …» öffnet die Paket-Galerie (`VP.waehlen`, 68b:713).
- Direkt im Dialog gibt es keine Vorschaubilder.
- `LW.neu` (16-rahmen.js:298, nachgeprüft):
  - `LW.neuesDokument` legt das Dokument an; ohne Paket mit Rändern 35 mm und Standard 12 pt.
  - Mit Paket folgt `VP.aufDoc(…, {raender:true})`.
  - Danach `hauptstoryBilden` (Textfluss an), Speichern, Öffnen.

## Modell, Speichern, Rückgängig (Haiku, Stichprobe nachgeprüft)
- Speichern (04-ablage.js) schreibt das ganze `doc` als JSON. **Es gibt keine Positivliste.** Neue Felder auf oberster Ebene werden gespeichert und überstehen das Laden.
  - `LW.migriere` löscht keine unbekannten Felder.
  - Optionale Felder brauchen keinen `MODELL_V`-Sprung (06-modell.js:326–330, nachgeprüft).
  - Die Migrationstabelle `06d` ist leer.
- `LW.aendern` (00-kern.js:484) speichert den Kopf (alle Felder auf oberster Ebene ausser seiten und stories) und geänderte Seiten. Ein Designwechsel ohne Seitenänderung kostet deshalb nur den Kopf (vermutet, aus dem Aufbau).

## Was das für den Plan heisst (Schluss, vermutet bis gebaut)
- Ein Blatt-Design passt in das Vorlagenpaket (Farben, Schriften, Formatvorlagen, Stil, Ränder). Es fehlen:
  - a) Aussehen der fünf Bausteine
  - b) Seitenschmuck bei **Dokumenten**
  - c) Vorlage «Zeitangabe»
  - d) Schriftersatz
  - e) Merker, welches Blatt-Design gilt, ohne Konflikt mit `doc.design` (heute der Farbname)
- Wechsel mit Rückgängig, Speichern und Miniaturen bestehen schon und werden wiederverwendet.
