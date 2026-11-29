# Wiedereinstieg Hälfte A (Opus A), Stand 29.11. 09:40 (Pause wegen Limit bis 11:30)

Sechs Bau-Teile sind gebaut, je als Patch gegen fed3c6c gesichert (`git am bau-a-<x>.patch` auf einem Zweig ab fed3c6c bzw. ma-bedienung-a). Im Container liegen sie zusätzlich als Worktrees scratchpad/bau-<x> (Zweige bau-a-<x>, ungepusht).

| Teil | Commit | Inhalt | Geprüft |
|---|---|---|---|
| fv | a2d87c0 | Century Gothic Grundschrift, Ü4, 11 Dossier-Vorlagensätze, Zeichenvorlagen-Verwaltung, Basiert auf | Test 338 grün; Browser vom Subagenten geprüft |
| vz | ff62f95 | 8 Verzeichnis-Stile, Füllzeichen, Ebenen 1–4, Tabellenverzeichnis, Kürzel, Glossar 6, Literatur 4, Sprungkarten 4 | Test 83 grün; Browser offen |
| kf | 46e5b48 | Seitenzahl-Formate/Start/7 Darstellungen, 11 Kopf/Fuss-Vorlagen, Rand-Reiter 7 Stile | Test 24 grün; Browser offen |
| ts | 9f31789 | 16 Titelseiten, 12 Trennseiten (freie Rahmen), Galerie gruppiert | Test 455 grün; nur Einfügen im Browser |
| ic | 6eb4ebb | 68 Piktogramme, 8 Darstellungen, Nummernkreise, Pfeile, 28 Schnellformate, Strichart/Schatten | Test 12 grün; Browser offen |
| sb | 77266e7 | Schaubild-Generator, 17 Vorlagen, 6 Farbwelten, Galerie schaubild.dossier | kein Test; Browser offen; CSS fehlt |

## Nächste Schritte
1. Zusammenführen (91b-dossier-a.css hat je Agent einen Abschnitt → von Hand zusammensetzen; Rundgang-Liste neu).
2. Browser-Prüfung je Teil (einfügen, tippen, umfärben, löschen, Rückgängig, Konsole).
3. Fehlende Stellen in fremden Dateien: 14c-band-daten.js (Band-Einträge: zeichenvorlagen.verwalten, Tabellenverzeichnis, nachschlagen.galerie, schaubild.dossier, randreiter.zeigen), 12-text.js (Ebene 4 im Formatvorlagen-Dialog – Datei bei Opus B), 07-dossier.js:268 (Verzeichnis max. Ebene 3), 45-export-word.js (neue Kopf/Fuss-Platzhalter, pgNumType, Tabellenverzeichnis), 42-export-pptx.js (Strichart/Schatten, tabellen), 40-export-pdf.js (Reiter gedreht prüfen).
4. sb: CSS der Galerie, Diagramm-Paletten (84), Test, Export-Prüfung.
5. Anschluss an LW.varianten (Opus B, 17g; Teiltyp «objekte» für Rahmen/Formen).
6. Artifact-Version hochladen.
