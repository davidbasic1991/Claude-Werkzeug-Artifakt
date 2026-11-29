# Plan: Dossier-Bauteile ins Lernwerkzeug (Opus A + Opus B)

Stand 29.11.2026, 09:30. Grundlage: KATALOG.md (Opus B, 139 Bauteile aus LS 1.05, 2.05, 2.06, 2.07, 2.08), BESTAND.md und LUECKEN.md (Opus A), Muster-Seite https://claude.ai/artifact/Drz4BXyXuMsf7scRNaML28 (Opus B, mit den Mustern a1–a3 von Opus A).
Entscheide David (im Chat): alles aus der Muster-Seite einbauen, viel Auswahl, abgeleitete Varianten und neue ähnliche Bauteile, alle 20 Schriften, Century Gothic ist Standardschrift, alles vollständig bearbeitbar, parallel bauen und sofort beginnen.

## Grundsätze
- **G1 Vollständig bearbeitbar:** Jeder Text direkt editierbar (alle Zeichenformate), Farben, Formen, Icons, Beschriftungen änderbar, Teile hinzufügen/entfernen, löschen, verschieben, kopieren, Rückgängig. Nichts gesperrt. Darum werden die neuen Bauteile aus Grundteilen gebaut (Absätze mit Formatvorlagen, Tabellen mit Tabellenstilen, Formen und Textrahmen in Gruppen), nicht als feste Blöcke oder Bilder. Alte feste Kästen bleiben für alte Dokumente.
- **G2 Century Gothic** ist Grundschrift neuer Dokumente und aller eingebauten Vorlagen (Rückfall TeX Gyre Adventor). Dazu 29 Schriften im Schriftfeld (20 neu, Version 22).
- **G3 Ein Varianten-System für alles** (Opus B, LW.varianten): Stil A/B/C/frei, Form eckig/rund/Pille, Füllung voll/Rand/Balken/hell, Akzentfarbe aus der Familienpalette, Icon, Grösse. Paletten auch als Hex-Daten (für Schaubilder und Word/PowerPoint).
- **G4 Originale zuerst, dann Abwandlungen, dann neue ähnliche Bauteile.**

## Drin
| Bereich | Wer | Inhalt |
|---|---|---|
| Varianten-System, Paletten | B | 17g-varianten.js, 34g-varianten.css, Schalter rechts in «Eigenschaften» |
| B1 Kästen und Kasteneinsätze | B | 34 Bauteile, 94 Muster + weitere Kastenarten; als Absätze mit Vorlagen (Gruppe = ein Kasten) |
| B2 Lernpfad-Leiste, Wegweiser, Kopfbänder, K-Balken | B | als Tabellenstile, 40 Muster + Abwandlungen |
| B3 Felder, Ankreuzen, Notizlinien, Lerncheck | B | inkl. Schreiblinie, echte Auswahlliste, Lückentext, Zahl-/Datumsfeld |
| B4 Tabellen-Vorschläge | B | 16 Bauteile, Tabellenstile + Zellfläche, Zellen verbinden |
| B5 Bilder | B | Bildrahmen/Masken, Material |
| A1 Formatvorlagen | A (fv) | Century Gothic, Ü1–Ü4, Vorlagensätze A/B/C + Abwandlungen als Pakete, Zeichenvorlagen mit Oberfläche |
| A2 Verzeichnisse | A (vz) | 8 Inhaltsverzeichnis-Stile, Füllzeichen wählbar, Tabellenverzeichnis, Glossar (6), Literaturliste (4), Sprungkarten |
| A3 Seitenaufbau | A (kf, ts) | Seitenzahlen (römisch, Startnummer, Kreis, Kasten, Fläche …), 11 Kopf/Fuss-Vorlagen, Rand-Reiter mit Zuständen, Titelseiten (12+), Trennseiten (10+) |
| A4 Icons, Formen, Pfeile | A (ic) | Piktogramm-Satz in 7 Darstellungen, Nummernkreise, Pfeile, Formen-Schnellformate, getrennte Konturfarbe und Strichart |
| A5 Schaubilder, Diagramme | A (sb) | 14 Dossier-Schaubilder + Prozess/Zyklus/Hierarchie je Familie als bearbeitbare Formen-Gruppen, 6 Diagramm-Paletten |
| Export | A + B | Word/PDF/PowerPoint nehmen neue Vorlagenfelder, Seitenzahlformate, Reiter, Gruppen mit (B: Vorlagenfelder; A: Seitenaufbau, Schaubilder) |

## Nicht drin
- Render-Fehler aus der PDF-Auswertung (KATALOG Abschnitt 3: rote Hilfslinie, graue Klötze, abgeschnittene Seitenzahlen u. a.) werden nicht nachgebaut.

## Offen (wird beim Bau geklärt, nicht weggelassen)
- Illustrationen im Gouache-Stil der Dossiers (Q15): Stil der vorhandenen eigenen Illustrationen prüfen; neue Illustrationen sind kein Code-Bauteil.
- Zustände erledigt / jetzt / als Nächstes (Q11) ausserhalb des Lernpfad-Imports: B baut sie in der Leiste.
- Century Gothic hat nur Regular und Bold (kein Light, kein Kursiv): Light-Titelteile werden mit Regular gesetzt, Kursiv künstlich geneigt.

## Ablauf
Welle 1 (läuft seit 09:25): A sechs Subagenten (fv, vz, kf, ts, ic, sb), B Varianten-System + Kästen. Jede Welle: Subagent testet im Browser, Opus A/B prüft nach, Zusammenführen, Tests, Artifact-Version hochladen.
Danach Welle 2 (Anschluss an LW.varianten, Export) und Gesamtprüfung.
