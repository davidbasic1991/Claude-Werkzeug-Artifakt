# Farbvarianten als Attrappe (nur CSS, nur fürs Foto)

Programm: Lernwerkzeug, Quelle /tmp/claude-0/-home-user-lernwerkzeug/74c18dec-35a4-5bf2-8824-b291d4dd57ff/scratchpad/wt-vorschau (NUR LESEN, nichts ändern, nichts committen).
Heutige Stimmung: body[data-stimmung="Warmgrau"], Werte in src/css/96a-warmgrau-flaechen.css (Flächen, Glas-Farbton, Schrift, Raum hinter dem Glas --raum-grund/--m1..m4, Deckkraft --deck-*, Tiefe --dicke/--tiefe-*),
src/css/96b-warmgrau-knoepfe.css (Knöpfe, Auswahl, Band, --wg-braun #321E06), src/css/05-glas.css (Glas: .lw-glas, Lichtkanten, Unschärfe, #lw-app::after), src/css/00-werte.css (Grundwerte).
Wichtige Teile: Kopf #lw-kopf, Band #lw-band (Inhalt #lw-band-o-inhalt), Seitenleisten #lw-seitenleiste und rechts (aside mit #lw-panel-reiter), Werkzeugleiste #lw-werkzeugleiste, Bühne hinter der Seite (#lw-buehne / .lw-arbeitsflaeche), Statuszeile #lw-status, Formatvorlagen-Kacheln .lw-katalog-kachel. Die Dokumentseite selbst (.lw-seite) bleibt weiss.

Deine Aufgabe: Für jede dir zugeteilte Variante EINE CSS-Datei schreiben: /tmp/claude-0/-home-user-lernwerkzeug/74c18dec-35a4-5bf2-8824-b291d4dd57ff/scratchpad/varianten/V<n>.css
- Sie wird am Ende des <head> eingefügt und muss die heutige Stimmung vollständig überschreiben (Selektor body[data-stimmung="Warmgrau"] plus nötige Element-Selektoren; !important wo nötig).
- Lies zuerst 96a, 96b und 05-glas.css, damit du jede Farbschraube triffst (auch Band, Hauptknopf «Exportieren», gewählte Reiter, Kacheln, Felder, Lichtkanten/Ränder des Glases, Raum hinter dem Glas, Statuszeile).
- Ein Material, eine Akzentfarbe, ruhig und zusammenhängend. Schrift gut lesbar (Kontrast Text/Fläche mind. 4.5:1, rechne es nach und schreibe den Wert als Kommentar). Fokusring sichtbar.
- Kopfkommentar: Name der Variante, 2 Sätze Idee, die 4–6 Hauptfarben als Hex.
- Kein Browser, kein Playwright, nichts installieren. Nur die CSS-Dateien schreiben.
Melde zurück: Dateien, je Variante 2 Sätze, die Kontrastwerte, und was du unsicher findest (z.B. Selektoren, die du nicht sicher triffst).
