# Befehle zum Einfügen von Objekten (Analyse A)

Stand: **gelesen** (grep und Lesen der Registrierungen in `src/js/`). Nicht im Browser geprüft: **ungeprüft**.

Die Spalte «Vorschaubild möglich» beruht auf Schlüsselwort-Treffern (vorschau, galerie, miniatur, thumb) pro Datei, **ungeprüft** am Bildschirm. Die Zahl in Klammern ist die Trefferzahl in der Datei.

## Tabelle 1: Befehle, die Inhalte einfügen

| Befehls-Id | Titel (aus `titel:`) | Datei:Zeile | Vorgeschlagene Panel-Kategorie | öffnet Dialog/Galerie oder fügt direkt ein | Vorschaubild möglich |
|---|---|---|---|---|---|
| `verzeichnis.einfuegen` | Verzeichnis einfügen | 53-verzeichnis.js:402 | Verzeichnisse und Nachschlagen | öffnet Dialog (`oeffne(art)`) | ja (18) |
| `tabelle.beschriftung` | Tabellenbeschriftung einfügen | 53-verzeichnis.js:487 (Funktion `tabelleBeschriften`, Zeile 469) | Tabellen | fügt direkt ein (Absatz «Tabelle N: ») | nein |
| `nachschlagen.galerie` | Nachschlagen einfügen … | 53b-nachschlagen.js:198 | Verzeichnisse und Nachschlagen | öffnet Galerie | ja (8) |
| `nachschlagen.einfuegen` | Nachschlagen-Baustein einfügen | 53b-nachschlagen.js:199 | Verzeichnisse und Nachschlagen | fügt direkt ein, wenn eine Id übergeben wird; sonst Galerie | ja (8) |
| `glossar.einfuegen` | Glossar-Tabelle einfügen | 53b-nachschlagen.js:201 (Schleife über `GRUPPEN`, Zeile 94) | Verzeichnisse und Nachschlagen | Galerie der Gruppe; mit Id direkt | ja (8) |
| `literatur.einfuegen` | Literaturliste einfügen | 53b-nachschlagen.js:201 (Schleife) | Verzeichnisse und Nachschlagen | Galerie der Gruppe; mit Id direkt | ja (8) |
| `sprungkarten.einfuegen` | Sprungkarten «Nachschlagen» einfügen | 53b-nachschlagen.js:201 (Schleife) | Verzeichnisse und Nachschlagen | Galerie der Gruppe; mit Id direkt | ja (8) |
| `symbol.einfuegen` | Symbol einfügen | 64-symbole.js:402 | Piktogramme und Symbole | öffnet Dialog | ja (25) |
| `symbole.zeigen` | Symbole und Bausteine | 64-symbole.js:409 | Piktogramme und Symbole | öffnet Menü, das andere Befehle auslöst (kein Einfügen selbst) | nein |
| `sonderzeichen.zeigen` | Sonderzeichen einfügen | 94-sonderzeichen.js:63 | Piktogramme und Symbole (alternativ: Text und Kästen) | öffnet Dialog | nein (0) |
| `form.einfuegen` | Form, Linie oder Pfeil einfügen | 62-formen.js:968 | Formen und Pfeile | öffnet Galerie; mit Id (Text) fügt direkt ein | ja (10) |
| `schaubild.einfuegen` | Schaubild einfügen | 65-schaubild.js:746 | Schaubilder | öffnet Dialog; mit Id, wenn ein Schaubild gewählt ist, sonst Dialog mit Argument | ja (16) |
| `schaubild.dossier` | Schaubild aus dem Dossier einfügen (bearbeitbar) | 65b-schaubild-formen.js:624 | Schaubilder | fügt mit Art-Argument direkt ein; sonst Galerie | ja (9) |
| `diagramm.einfuegen` | Diagramm aus Zahlen einfügen | 84-diagramme.js:568 | Diagramme | öffnet Dialog | ja (17) |
| `mermaid.einfuegen` | Diagramm aus Text einfügen (Flussdiagramm, Mindmap, Zeitplan …) | 84b-mermaid.js:504 | Diagramme | öffnet Dialog (mit Vorlagen-Id gleich mit dieser Vorlage) | ja (11) |
| `formel.einfuegen` | Formel einfügen | 85-formeln.js:219 | Text und Kästen (Vorschlag: Formel hat keine eigene Kategorie) | öffnet Dialog | ja (5) |
| `seitenvorlage.zeigen` | Seitenvorlage wählen | 69-seitenvorlagen.js:113 | Titel- und Trennseiten (Vorschlag: enthält auch allgemeine Seitenvorlagen) | öffnet Dialog mit Auswahl der 16 Seitenvorlagen | ja (3) |

Hinweise zu Tabelle 1:

- Die Befehle `nachschlagen.*`, `glossar.*`, `literatur.*`, `sprungkarten.*` werden in einer Schleife (53b Zeile 201) registriert. Die Ids stehen in `GRUPPEN` (Zeile 94).
- `tabelle.beschriftung` steht in `53-verzeichnis.js`, nicht in `30-tabellen.js`. Dort gibt es keinen Befehl dieses Namens. `30-tabellen.js` hat `tabelle.einfuegen` (Zeile 165), das in der Liste nicht vorkommt, weil der Auftrag nur `tabelle.beschriftung` nennt.
- `seitenvorlage.zeigen` ist kein Objekt-Einfügen im engeren Sinn, sondern Seiten. Es ist aufgenommen, weil es Inhalte in ein Dokument bringt.

## Tabelle 2: Galerie-Arten aus `17k-bs-a.js` (Galerie «Bausteine», `LW.varianten.registriere`)

| id-Präfix | Gruppe | Anzahl | Herkunft (Datei:Zeile) |
|---|---|---|---|
| `ns-glossar`, `ns-literatur`, `ns-sprung` | Nachschlagen | 3 (je 1 Art) | 17k-bs-a.js:69, 71, 74 |
| `sb-<Id>` | Schaubilder | 17: kreise, mindmap, waage, morph, zeitstrahl, skalenbalken, zeilenkarten, skala, prozent, kette, kreislauf, schrittliste, phasen, verlauf, prozess, zyklus, hierarchie | 17k-bs-a.js:168; Liste `SF.VORLAGEN` in 65b-schaubild-formen.js |
| `sv-ts-…` (Titelseiten) | Titelseiten | 16 | 17k-bs-a.js:122; `DS`-Daten in 69b-dossier-seiten.js (`def(…, T, …)`, Zeile 184 ff.) |
| `sv-ts-…` (Trennseiten) | Trennseiten | 12 | 17k-bs-a.js:122; 69b-dossier-seiten.js (`def(…, K, …)`, Zeile 243 ff.) |
| `pk-<Motiv-Id>` | Piktogramme | bis zu 12 (ARBEITSAUFTRAG-Liste: lesen, schreiben, einzel, partner, gruppe, recherche, video, zuhoeren, diskutieren, zeit, lerncheck, loesung) | 17k-bs-a.js:217–241; 64b-piktogramme.js:89 |

Hinweise zu Tabelle 2:

- Die Titelseiten- und Trennseiten-Arten werden in `17k-bs-a.js` über `seitenArt` aus `LW.dossierSeiten.vorlagen()` gebildet. Die Anzahl 16 und 12 stammt aus den `def(…)`-Aufrufen in 69b (gelesen, nicht gezählt im Lauf).
- Piktogramme haben keinen eigenen Befehl. Sie kommen nur über die Galerie «Bausteine» (`pk-…`). `64b-piktogramme.js` registriert keine Befehle und hat keinen Treffer für `vorschau`/`galerie`.
- Die Schaubild-Arten (`sb-…`) haben keinen eigenen Einfüge-Befehl ausser `schaubild.einfuegen` und `schaubild.dossier` (Tabelle 1).

## Nicht aufgenommen (bewusst)

- `13i-objektformate.js` (`objektformat.neu`, `.anwenden`, `.loesen`, `.abweichungenLoeschen`, `.bearbeiten`, `.schnell`): Formate und Einstellungen, keine Inhalte.
- `13i-anker.js`: nicht in der Dateiliste.
- `64b-piktogramme.js`, `69b-dossier-seiten.js`: keine `LW.befehl`-Aufrufe. Ihre Inhalte erscheinen über 17k (Tabelle 2).
- Versteckte Bearbeiten-Befehle (`symbol.aendern`, `schaubild.bearbeiten`, `diagramm.bearbeiten`, `mermaid.bearbeiten`, `formel.bearbeiten`) und `schaubild.farbenNachfuehren`: ändern, fügen nichts ein.
- `verzeichnis.zeigen`, `verzeichnis.kuerzel`: Anzeige und Einstellung.
- `seite.quer`: dreht die Seite, fügt nichts ein.
- `30-tabellen.js` außer `tabelle.beschriftung`: nach Auftrag nicht aufgenommen; in 30-tabellen.js selbst gibt es diesen Befehl nicht (siehe oben).
