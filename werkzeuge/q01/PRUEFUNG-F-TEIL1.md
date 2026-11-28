# Paket L2, Teil 1: Browserprüfung der Gruppen «Gesten» (19) und «Band» (11)

Stand 28.11.2026, Build aus main 4bfd198, Testserver Port 8894, eingebauter Browser, eigener Tab, Viewport 1400x900 (Band-Überlauf: 720 bis 1400). Neues Dokument (A4) mit Rechteck, Rechteck und Ellipse als Testobjekte (mm-Werte aus `LW.zustand.doc`, **gemessen**). Nichts repariert.

Hinweis zur Methode: Klicks, Umschalt-Klicks, einfache Ziehen (Verschieben, Eckgriff, Drehgriff), Tasten und Dialogknöpfe sind echte Eingaben. Das Ziehen-Werkzeug kann beim Ziehen keine Taste gedrückt halten. Für **Umschalt beim Drehen (F070, F425)** und **Alt beim Ziehen (F076)** wurden deshalb Mausereignisse (`mousedown`/`mousemove`/`mouseup`) mit gesetztem Tastenzustand ins Dokument geschickt; die Rechenwege der App laufen dabei unverändert. Das gilt für diese drei Zeilen als «im Browser geprüft (Ereignisse mit Tastenzustand)».

## Gesten, Drehen, Ausrichten, Einrasten (19)

| Nr. | Kurztext | Ergebnis | Messung |
|---|---|---|---|
| F067 | Mehrere Objekte per Strg-Klick wählen, dann gruppieren | **Abweichung (Wortlaut, gering)**: gruppieren geht, aber nicht mit Strg-Klick | Strg-Klick öffnet das Kontextmenü (Auswahl danach nur das angeklickte Objekt, `gewaehlt().length` = 1); Cmd-Klick ersetzt die Auswahl (1 Objekt); **Umschalt-Klick** wählt dazu (2 Objekte). Cmd+G danach: 1 Gruppe, 2 Mitglieder, Gruppenrahmen mit Griffen. Cmd+Umschalt+G hebt auf (0 Gruppen). Vermutung: `13-objekte.js:590` kennt nur `e.shiftKey`; Wortlaut im Plan müsste «Umschalt-Klick» heissen. |
| F068 | Bild «Mit Text in Zeile» lässt sich nicht gruppieren | im Browser geprüft: ok | Icon «Im Text» eingefügt: Rahmenzahl bleibt 4, Klick auf das Bild wählt kein Objekt (`gewaehlt()` leer), Kontextreiter «Bild» erscheint. Umschalt-Klick auf Form + Cmd+G: Hinweis «Zum Gruppieren wähle mindestens zwei Objekte …», 0 Gruppen, Bild bleibt im Text. |
| F069 | Drehgriff dreht ein Objekt | im Browser geprüft: ok | Ziehen am Drehgriff (520,259 → 560,270): `drehung` = 60.1, Element `transform: rotate(60.1deg)`. |
| F070 | Umschalt beim Drehen rastet in 15°-Schritten | im Browser geprüft: ok (Ereignisse mit Umschalt) | Maus bei ca. 68° gegenüber 67.5° ohne Umschalt: mit Umschalt `drehung` = 75 (vorher ohne Umschalt 67.5, kein Vielfaches von 15). |
| F071 | Ausrichten: Links, Mitte, Rechts, Oben, Mitte, Unten | im Browser geprüft: ok | Dialog «Ausrichten und anordnen», «Zur Auswahl», A (x30, b40, y40, h30) und B (x100, b20, y60, h10): Links B.x = 30; Waagrecht mittig A.x = 55, B.x = 65 (beide um Mitte 75); Rechts A.x = 80 (rechte Kante 120); Oben B.y = 40; Senkrecht mittig B.y = 50; Unten B.y = 60 (war schon unten, Kante 70 = 70). |
| F072 | Gleichmässig verteilen erst ab drei Objekten | im Browser geprüft: ok | Mit 2 Objekten: Knöpfe `aria-disabled="true"`, Klick gibt Hinweis «Zum Verteilen braucht es mindestens drei gewählte Objekte. Wähle mehrere mit Umschalt+Klick.», nichts verschoben. Mit 3 (A 30–70, B 80–100, C 150–190): «Waagrecht verteilen» setzt B.x 80 → 100 (Lücken 30 und 30). |
| F075 | An anderen Objekten ausrichten (Einrasten) | im Browser geprüft: ok | A um 44 Bildpunkte (≈29,2 mm) nach rechts gezogen: x = 60 (Rohwert 59,2), rechte Kante 100 = linke Kante von B. |
| F076 | Alt beim Ziehen hebt das Einrasten auf | im Browser geprüft: ok (Ereignisse mit Alt) | Gleicher Zug (77 CSS-Pixel) ohne Alt: x = 60; mit Alt: x = 59 (kein Einrasten). |
| F078 | Ausrichtungshilfslinien (Intelligente Führungslinien), Befehl ein/aus | im Browser geprüft: ok | ⌘K «Intelligente Führungslinien ein oder aus» + Enter: `einrasten()` = false, gleicher Zug (74 px) ergibt x = 58 statt 60, 0 Linien während des Ziehens. Erneut Enter: `einrasten()` = true. |
| F416 | Freie Platzierung per Position in mm und CSS-Drehung | im Browser geprüft: ok | Rahmenelement `left: 58mm; top: 40mm; width: 32mm; height: 24mm; transform: rotate(30deg)`, Drehpunkt Mitte (60,5 px / 45,4 px = halbe Breite/Höhe). |
| F417 | Skalieren: Gegenecke bleibt fest | im Browser geprüft: ok | Griff `nw` von A (30/40, 40x30) um (+12, +9) Bildpunkte gezogen: x 38, y 46, b 32, h 24; rechte Kante 70 und untere Kante 70 unverändert. |
| F424 | Drehen um die Mitte | im Browser geprüft: ok | Nach Drehung um 60,1°: x, y, b, h unverändert (150/100/40/30), Drehpunkt = Objektmitte (siehe F416). |
| F425 | Winkel einrasten, Umschalt = 15° | im Browser geprüft: ok (Ereignisse mit Umschalt) | Wie F070: 75. |
| F447 | Nächste Linie innerhalb der Schwelle (6 Bildpunkte) | im Browser geprüft: ok | Zugweite 74 px (Abstand zur Linie ≈ 5,4 px): x = 60 (eingerastet). Zugweite 72 px (≈ 7,4 px): x = 57 (nicht eingerastet). Grenze liegt bei 6 px. |
| F448 | Versatz wird auf die Ziehstrecke addiert | im Browser geprüft: ok | Rohstrecke ergibt x ≈ 58; Ergebnis x = 60: Korrektur auf die Ziehstrecke gerechnet, Objekt sitzt exakt auf der Linie (Kante 100). |
| F449 | Gap-Linien für gleiche Abstände | im Browser geprüft: ok | A (x18 → +11,6 mm) zwischen Start und B (100–120), C (150–190): rastet auf x = 30; während des Ziehens zwei Masslinien `fl-gap` «30 mm» (70→100 und 120→150) plus Randmasse. |
| F464 | Befehl erst beim Loslassen (Ende-Ereignisse) | im Browser geprüft: ok | Während des Ziehens bleibt `x` im Dokument unverändert (30), erst nach `mouseup` 60; Führungslinien danach entfernt (0). Ein Zug mit der Maus + einmal ⌘Z: Position wieder wie vor dem Zug (58/40). |
| F466 | Ein Objekttyp Rahmen mit Lage und Transform | im Browser geprüft: ok | Wie F416: Form, Textfeld, Ellipse als `.lw-rahmen.lw-objekt` mit mm-Lage und `rotate()`. |
| F501 | Magnetische Hilfslinien (eigener Code) | im Browser geprüft: ok | Beim Einrasten Hilfslinien `.lw-hilfslinie` bei `left: 100mm` und `top: 70mm` sichtbar (Kanten von B), nach dem Loslassen entfernt. |

## Band und Kontextreiter (11)

| Nr. | Kurztext | Ergebnis | Messung |
|---|---|---|---|
| F120 | Kontextreiter für Formen und Textfelder | im Browser geprüft: ok (Name «Objekt») | Form und Textfeld gewählt: Reiter «Objekt (Kontextreiter zur Auswahl)» erscheint, Inhalt u. a. «Form bearbeiten», «Rahmen», «Ausrichten», «Gruppieren». Der Reiter heisst «Objekt», nicht «Formformat» (`14e-band-kontext.js:12`); der Plan nennt den Namen nur sinngemäss. |
| F121 | Kontextreiter Bildformat für Bilder | im Browser geprüft: ok (Name «Bild») | Bild im Text angeklickt: Reiter «Bild» erscheint mit Ersetzen, Zuschneiden, Links/Rechts drehen, Alternativtext, Beschriftung, Vom Text lösen, Bildwerkzeuge. |
| F224 | Kontext-Sets Bild und Tabelle | im Browser geprüft: ok | Bild: «Bild». Tabelle (3x3 eingefügt, Schreibmarke darin): «Tabellenentwurf» und «Tabellenlayout». |
| F408 | Kontext-Set erscheint bei passender Auswahl | im Browser geprüft: ok | Ohne Auswahl: keine Kontextreiter. Bei Form/Textfeld/Bild/Tabelle erscheint der passende Reiter, der aktive Reiter (Einfügen) wechselt nicht. Schreibmarke aus der Tabelle heraus: Kontextreiter wieder weg. |
| F132 | Ein Befehl kommt mehrfach vor (Menü und Gruppe) | im Browser geprüft: ok | `verweis.einfuegen` in Einfügen/Verknüpfungen und Referenzen/Beschriftungen, `kommentar.neu` in Einfügen und Überprüfen. «Querverweis» in beiden Reitern geklickt: je derselbe Dialog «Querverweis einfügen». Gruppieren zusätzlich im Rechtsklickmenü, Band und per ⌘G. |
| F133 | Befehl und Platzierung getrennt | im Browser geprüft: ok | Band ist Datenstruktur `LW.BAND_O` (Reiter → Gruppen → Teile mit Befehls-ID `b`); gleiche ID in Dokument- und Präsentationsband (64 Befehle mehrfach platziert), `LW.bandAbdeckung()` = [] (keine fehlenden Befehle). |
| F405 | Ribbon-Befehle als Daten: Reiter, Gruppe, Steuerelement | im Browser geprüft: ok | `LW.BAND_O`: dokument 7, praesentation 8, kontext 5, verborgen 2 Reiter; 227 Steuerelemente, 156 verschiedene Befehls-IDs. |
| F407 | Ein Befehl mit vielen Platzierungen | im Browser geprüft: ok | 64 von 156 Befehls-IDs mehrfach platziert (z. B. `bearbeiten.einfuegen` in Start/Zwischenablage von Dokument und Präsentation; im Dokumentband allein `verweis.einfuegen`, `kommentar.neu`). |
| F139 | Befehle wandern bei Platzmangel in «Weitere Optionen» / «Mehr» | **Abweichung (nur bei sehr schmalem Fenster)** | Ab 800 px Breite passt der Einfügen-Reiter (scrollWidth 779 / clientWidth 778); Gruppen klappen stufenweise zu Menüknöpfen mit ▾ (Klick auf «Tabelle ▾» öffnet Schwebefenster mit dem Befehl). Bei 720 px (kleinste Fensterbreite der App): alle 10 Gruppen auf Stufe 2, trotzdem scrollWidth 860 / clientWidth 698, `overflow-x: hidden`; Gruppen «Bibliothek» (698–776) und «Symbole» (789–861) liegen ausserhalb und sind nicht erreichbar, ein «Mehr»-Knopf für Gruppen fehlt. Bei 760 px sichtbar abgeschnitten («Biblioth…»). Vermutung: `14g-band-ueberlauf.js:166` (Notfall-Schleife klappt nur ein, kennt aber keinen Sammelknopf; «⋯» gibt es nur für Reiter, Zeile 193). |
| F411 | ResizeObserver zur Breitenmessung | im Browser geprüft: ok | Fenster ohne Neuladen 1400 → 1100 → 720 → 800 → 900 → 1400 verändert die Stufen der Gruppen (z. B. 1400: kommentar 1, bibliothek 1, Rest 0; 720: alle 2); `14g-band-ueberlauf.js:243`. |
| F412 | Elemente gegen die verfügbare Breite ein- und ausblenden | **Abweichung (gleiche Ursache wie F139)** | Zu- und Aufklappen funktioniert beim Verkleinern und Vergrössern (1400 → 1100 → 900 → 800: Stufe 0/1, passt je Breite; zurück auf 1400: wieder Stufen 0/1 wie vorher). Unter ca. 780 px werden Gruppen abgeschnitten statt in «Mehr» zu wandern (siehe F139). |

## Zusammenfassung

- ok: 27 (von 30)
- Abweichung: 3 (F067 Wortlaut Strg-Klick; F139 und F412 Überlauf unter ca. 780 px)
- Offen/ungeprüft: 0

Nebenbeobachtung (nicht Teil der Aufgabe): Ctrl-Klick auf ein Objekt öffnet auf dem Mac das Kontextmenü, das ist erwartetes Verhalten und kein Fehler.
