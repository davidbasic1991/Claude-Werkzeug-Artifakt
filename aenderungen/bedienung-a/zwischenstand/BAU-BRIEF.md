# Bau-Brief Hälfte A (Opus A) – gilt für jeden Bau-Subagenten

Projekt: Browser-Lernwerkzeug (Editor für Schul-Dossiers). Quelle src/js/*.js, src/css/*.css, Reihenfolge src/REIHENFOLGE.json (NICHT ändern, neue Dateien sind schon eingetragen). Bauen: `sh pruefen.sh` → neu/index.html. Lies zuerst CLAUDE.md im Worktree.

## Auftrag des Auftraggebers (Lehrperson), Wortlaut sinngemäss
- Alles aus den Original-Dossiers soll im Werkzeug einfügbar sein, in den drei Stilfamilien A/B/C UND mit vielen abgeleiteten Varianten und neuen ähnlichen Bauteilen («viel Auswahl»).
- **G1: Jeder Baustein ist vollständig bearbeitbar, nichts gesperrt**: jeder Text direkt editierbar (alle Zeichenformate), Farben/Form/Icon/Beschriftung änderbar, Teile hinzufügen/entfernen, löschen/verschieben/kopieren, Rückgängig funktioniert.
- **Century Gothic ist die Standardschrift** (font-family "Century Gothic", Rückfall "TeX Gyre Adventor").
- Deutsch, Schweizer Schreibweise (ss, nie ß). Keine Lizenz- oder Quellenangaben in der Oberfläche.

## Quellen für Aussehen
- Katalog der Originale (gemessene Hex-Werte, Grössen): /tmp/claude-0/-home-user-lernwerkzeug/74c18dec-35a4-5bf2-8824-b291d4dd57ff/scratchpad/muster-a/KATALOG.md (Abschnitt 1 Farbwelten, dein Bereich A1..A5; Abschnitt 3 «Nicht übernehmen» beachten).
- Vorschau-Muster (genau diese Varianten sollen am Ende einfügbar sein): /tmp/claude-0/-home-user-lernwerkzeug/74c18dec-35a4-5bf2-8824-b291d4dd57ff/scratchpad/muster-a/a1.html, a2.html, a3.html.
- Bestand/Datenformate: <Worktree>/aenderungen/analyse-a/dossier/BESTAND.md.

## Varianten-System (kommt von Opus B, noch nicht da)
Setze an deinen Blöcken/Objekten die Varianten als Daten (z. B. Feld `variante: { stil:'A'|'B'|'C'|'frei', form:'eckig'|'rund'|'pille', fuellung:'voll'|'rand'|'balken'|'hell', akzent:<rolle>, icon, groesse }`). Farben: wenn `LW.varianten && LW.varianten.palette` existiert, nimm `LW.varianten.palette(fam)` (→ {rolle: hex}); sonst eine eigene Konstante PALETTE in deiner Datei mit den Hex-Werten aus KATALOG Abschnitt 1. Kein eigenes Schalter-UI im rechten Bereich bauen (das macht Opus B); die Auswahl der Variante erfolgt bei dir über eine Galerie/ein Menü beim Einfügen.

## Regeln
- Arbeite NUR in deinem Worktree und NUR an den Dateien, die dir zugeteilt sind. Andere Dateien nur lesen. Brauchst du eine fremde Datei zwingend, schreib es in den Bericht statt sie zu ändern.
- Nach jeder Änderung: `node --check` auf jede geänderte JS-Datei, `sh pruefen.sh`, `sh werkzeuge/q01/alle-tests.sh --ohne-bau` muss GRÜN bleiben (vorher ist es grün; die Reihe «rundgang-liste» ist aktuell).
- Schreibe einen eigenen Test `material-bau/werkzeug/test-dossier-<kürzel>.js` (Node, ohne Browser, wie die anderen test-*.js) für Datenvollständigkeit/Befehle.
- Browser-Prüfung mit Playwright: NUR einer gleichzeitig. Sperre: `mkdir /tmp/claude-0/-home-user-lernwerkzeug/74c18dec-35a4-5bf2-8824-b291d4dd57ff/scratchpad/pw.lock` (wenn es scheitert, 20 s warten und erneut), nach dem Test `rmdir` (auch bei Fehlern!). Server: `python3 -I -m http.server <dein Port> --bind 127.0.0.1` im Worktree, Seite `/neu/index.html`, require('playwright'), chromium.launch(). Prüfe: Einfügen jedes neuen Bauteils, Text tippen darin, Rückgängig, Konsole ohne Fehler, Screenshot ansehen. Ein Beispieldokument öffnest du z. B. über einen neuen leeren Dokument-Befehl (`LW.fuehreAus(...)`, siehe Befehle in src/js) – finde den Weg selbst.
- Kein npx, nichts installieren, Python nur `python3 -I`.
- Am Ende: `git add -A && git commit -m "[Dossier-Bau A-<kürzel>] …"` auf deinem Zweig (NICHT pushen). Kein Commit von neu/.
- Bericht (kurz): was gebaut (Anzahl Varianten je Bauteil), welche Muster-Kennungen abgedeckt / nicht abgedeckt, Testergebnisse (gemessen), offene Punkte, fremde Dateien, die angepasst werden müssten (z. B. Export 40/42/45).
