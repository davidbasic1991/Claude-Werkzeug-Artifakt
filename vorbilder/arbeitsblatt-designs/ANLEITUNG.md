# Übergabe: wählbare Arbeitsblatt-Designs für die App

## Inhalt dieses Ordners

Alle Pfade gelten relativ zu diesem Ordner.

| Datei oder Ordner | Inhalt |
|---|---|
| `uebersicht-blaetter.png` | alle zehn Designs nebeneinander |
| `bilder/<name>-blatt.png` | ganze A4-Seite, farbig |
| `bilder/<name>-blatt-sw.png` | dieselbe Seite schwarz-weiss |
| `studio-ansichten/<name>.png` | Blatt in der Editor-Ansicht. Nur zur Anschauung: Die App-Looks gehören nicht zu diesem Auftrag. Das Logo dort ist das App-Logo. |
| `blatt-basis.html` | gemeinsamer Aufbau; an der Stelle `/*THEME*/` steht je Design dessen CSS |
| `themes/<name>.css` | Gestaltung je Design |
| `blatt/<name>.html` | fertig zusammengesetztes Blatt, im Browser zu öffnen |

Das sind HTML-Entwürfe für **ein einziges Musterblatt**. Es ist kein App-Code und
es sind keine fertigen Formatvorlagen. Das CSS ist auf den Aufbau dieses Blatts
zugeschnitten. Der Text ist erfunden und fachlich nicht geprüft.

## Designs

| Name | Zusätzliche Schrift neben Century Gothic | Bekannte Schwächen des Entwurfs |
|---|---|---|
| 01-bauhaus | Futura | Eckdreieck und Fussbalken reichen bis zum Blattrand |
| 02-retro | keine | Schmuckbänder am Blattrand; Retro-Charakter eher schwach |
| 03-80er | keine | Schmuck am Blattrand; Sonne und Gitter nur angedeutet |
| 04-90er | keine | Zickzack und Formen am Blattrand |
| 05-3d | Arial Rounded MT Bold | Seite am vollsten; weiche Schatten im Druck unsicher |
| 06-liquid | Avenir Next | verliert in Schwarz-Weiss am meisten (Farbverläufe) |
| 07-vektor | keine | Eckmarken und Dreieck nahe am Blattrand |
| 08-mandala | Optima | angeschnittene Eckrosetten; feine Linien blass; Einleitung zentriert |
| 09-neodeco | Copperplate | Rahmen nahe am Blattrand; Zwischentitel schwerer lesbar |
| 10-sunburst | keine | Strahlensiegel reicht fast bis an den oberen Rand |

## Stand der Prüfung

- Geprüft in Chrome auf dem Mac: Die automatische Messung fand bei allen zehn
  weder Elemente zu nah am Rand (nur Textbereiche geprüft, nicht der Schmuck)
  noch Überlappungen.
- Textkontrast auf dem Blatt gemessen: mindestens 4.5:1.
- Die Schwarz-Weiss-Ansichten wurden vor dem Entfernen des Logos angesehen,
  danach nur neu erzeugt.
- Nicht geprüft: Probedruck, Word, PDF, andere Browser, Geräte ohne
  Mac-Schriften, mehrseitige Dokumente.

## Auftragstext für das Hauptgespräch

Diesen Text einfügen und **einen eigenen Satz dazuschreiben**, zum Beispiel:
«Das ist mein Auftrag, zeig mir zuerst den Plan.»

```text
Ich möchte in meiner App wählbare Arbeitsblatt-Designs einbauen. Nutzerinnen
und Nutzer wählen ein Design und erhalten die passenden Formatvorlagen und
Bausteine.

VORBILDER (nur lesen, nicht verändern)
Ordner: /Users/davidbasic/Desktop/Basic Skills Studio Umzug/Arbeitsblatt Designs
(Falls du die Dateien als Anhang oder ZIP bekommen hast, gilt dieser Inhalt.)
Lies zuerst ANLEITUNG.md. Bestätige mir, welche Dateien du öffnen konntest.
Das sind HTML-Entwürfe für ein einziges Musterblatt, kein fertiger App-Code.
Übertrage die Gestaltung in das System der App, statt das CSS zu kopieren.

ZIEL
1. Inhalt und Design sind getrennt. Beim Wechsel des Designs bleiben Text,
   Reihenfolge und Eingaben erhalten; es ändert sich nur das Aussehen.
2. Jedes Design liefert:
   - Grundwerte: Farben, Schriften, Linien, Abstände
   - Formatvorlagen: Titel, Überschriften, Standard, Hinweis, Zeitangabe
   - Bausteine: Kopf mit Name/Datum, Infokasten, Auftrag mit Nummer,
     Schreiblinien, Selbsteinschätzung
   - Seitenschmuck: eigene Ebene, nicht versehentlich anklickbar
3. Auswahl mit Vorschaubildern beim Anlegen eines Dokuments; später im
   Dokument wechselbar, mit Rückgängig.
4. Die Formatvorlagen-Galerie zeigt die Vorlagen des gewählten Designs.
5. Auch mehrseitige und frei geschriebene Dokumente müssen funktionieren,
   nicht nur das Musterblatt.
6. Bestehende Dokumente sehen unverändert aus, bis man ein Design wählt.
7. Das Blatt-Design ist unabhängig vom Aussehen der App.
8. Das App-Logo erscheint nicht auf dem Arbeitsblatt.

PRÜFEN
- Speichern und neu öffnen behält das Design.
- Word-Export und -Import sowie PDF-Export: pro Design zeigen, was gleich
  bleibt und was abweicht. Vereinfachungen vorher mit mir absprechen.
- Schwarz-Weiss-Lesbarkeit, Textkontrast mindestens 4.5:1.
- Druckränder: Schmuck am Blattrand darf nicht unbemerkt abgeschnitten werden.
- Schriften: einige Entwürfe nutzen Mac-Schriften (siehe Tabelle in
  ANLEITUNG.md). Zeig mir, wie das auf anderen Geräten und im Export aussieht.

VORGEHEN
Lies zuerst, wie die App heute Formatvorlagen, Vorlagen, Bausteine, Speichern
und Export umsetzt. Arbeite von der aktuellen Fassung aus und prüfe, dass du
keine veraltete lokale Datei verwendest.
Zeig mir dann einen Plan mit «drin / nicht drin» und offenen Entscheidungen.
Bau noch nichts, bevor ich OK gesagt habe.
Reihenfolge: zuerst die Technik mit 07-vektor, 01-bauhaus und 02-retro
erproben, nach meiner Abnahme die übrigen sieben. Ziel sind alle zehn.
```
