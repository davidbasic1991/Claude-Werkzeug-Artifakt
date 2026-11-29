# Vorschlag Einstellungen (Teil Opus B)

Nur Vorschlag, nicht gebaut. Bilder: `EINSTELLUNGEN-vorschlag.png` (heute rot markiert, Vorschlag mit Zahnrad, Fenster).
Grundlage: Zählung im Browser (113 Elemente sichtbar im Dokument), drei Haiku-Listen (korrigiert von Opus B), Sonnet-Gegenprüfung (`gegenpruefung.md`).

## Ort
Zahnrad «Einstellungen» im Kopf direkt links neben «?» (baut Opus A, Kopf). Es öffnet ein Fenster mit Gruppen links und Inhalt rechts. Auch über ⌘K «Einstellungen».

## Was aus der Oberfläche in die Einstellungen wandert
| Heute | Wohin | Warum |
|---|---|---|
| Kopf «Drucken» | nur im Browser weg (in der Mac-App bleibt ⌘P) | druckt im Browser nicht |
| Kopf «Schnellzugriff anpassen ▾» | Einstellungen › Kopf und Leisten | stellt man einmal ein |
| Statusleiste ◐ (Farbe) | Einstellungen › Farbe der Oberfläche (Farbwahl von Opus A), Wahl wird gespeichert | stellt man einmal ein; heute doppelt (Zoomleiste und Statusleiste) und nicht gespeichert |
| «?»-Menü «Ruhiger Modus», «Deckende Flächen» | Einstellungen › Anzeige | Vorlieben |
| «?»-Menü «Wo wird gespeichert?» | Einstellungen › Speichern und Sicherung | Information zum Speicherort |
| Band Überprüfen › Autokorrektur | Einstellungen › Schreiben (baut Opus A im Band) | stellt man einmal ein |

## Was sichtbar bleibt (nach Gegenprüfung)
- Fixieren-Knöpfe der Leisten: ohne sie kann man eine zugeklappte Leiste nicht mehr anheften (03-glas.js:304–310).
- Prüfsprache in der Statusleiste: enthält «Diesen Absatz nicht prüfen» (Dokument, nicht Programm).
- «Nur Browser»: Sicherheitshinweis zum Speicherort.
- Lineal, Hilfslinien, Raster, Führungslinien, Wellenlinien im Band: werden beim Gestalten oft umgeschaltet, der Zustand muss sichtbar sein. Nur die Abstände (Raster) kommen in die Einstellungen.

## Gruppen im Fenster
Farbe der Oberfläche · Anzeige (Ruhiger Modus, Deckende Flächen, Bewegung reduzieren, Rasterabstand) · Schreiben (Autokorrektur) · Kopf und Leisten (Schnellzugriff, Band beim Start eingeklappt) · Speichern und Sicherung (Wo wird gespeichert?, Sicherungsordner, Vault-Ordner) · Claude (Hilfe an/aus, Modell und Aufwand, Zielsprache Übersetzen) · Übersicht Tastenkürzel.
Jede Einstellung bekommt zusätzlich einen ⌘K-Befehl. Einstellungen werden an einem Ort gespeichert (heute an mindestens 9 Orten).

## Wer baut was
Opus B: Fenster (neu 17f-einstellungen.js, 34f-einstellungen.css), Statusleiste (◐ weg), Speichern der Farbe. Opus A: Zahnrad im Kopf, Schnellzugriff, Band-Schalter, eigene Gruppen über LW.einstellungen.gruppe().
