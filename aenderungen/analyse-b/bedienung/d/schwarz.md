# Schwarz-Vorschlag (nur im Browser getestet, im Projekt nichts geändert)

Alle Werte **gemessen** (Playwright, 1440x900, `?glas=voll`, Messskript `kontrast-x.js` = werkzeuge/q01/kontrast.js plus CSS-Einspeisung und Liste aller Knöpfe in Band/Kopf/Statusleiste). Testseite: eigener statischer Server auf Kopie von `neu/index.html` (Port 8893), weil der Server auf 8879 nicht erreichbar war (Verbindung verweigert). Konsole/pageerror: leer in allen Läufen.

Bilder: `vorher.png`, `s1.png`, `s2.png`, `s1-k.png`/`s2-k.png` (⌘K-Feld), `s1-menue2.png`/`s2-menue2.png` (Schriftart-Auswahl offen), `*-menue.png` (Aufzählungs-Pfeil: nur Hover sichtbar, Menü ging nicht auf), `fokus.png`/`fokus2.png` (Fokus-Ring).

## Welche Variablen färben was (gelesen)
`--aussen`/`--innen` (RGB, Glasfarbton, mit `--deck-*`), `--raum-grund` + `--m1..m4` (Raum hinter dem Glas), `--grund`, `--kachel`, `--tief`, `--feld*`, `--linie`, `--rahmen*`, `--tiefe-*`. Braun: `--wg-k*`, `--wg-h*`, `--wg-a*` in 96b (alle #8C5832).

## Befund in Kürze
- Band: Reiterzeile liegt auf Schwarz, nur die Knopfzeile (`#lw-band-o-inhalt`) ist der braune Balken. Reiter gewählt = Band-Farbe + heller Ring. Das geht rein per CSS, Opus A muss `31-band.css` nicht ändern (Annahme: er ändert die Struktur `.lw-band-kopf` / `#lw-band-o-inhalt` nicht).
- Braun auf braun: gewählte/gedrückte Knöpfe im Band = **helle Fläche #F6EBDD mit Schrift/Symbol #3A2410** (Kontrast ca. 12:1, Fläche gegen Balken 5,0 (S1) / 8,1 (S2)). Hover im Band: S1 dunkler Schleier rgba(0,0,0,.30), S2 heller Schleier rgba(255,255,255,.14). Fokusring im Band weiss (#FFF); bei gedrückten Knöpfen Doppelring (Balkenfarbe 2px + weiss 2px), sonst verschwindet weiss auf hell.
- Gesperrte Band-Knöpfe: Deckkraft S1 .80 (3,85:1), S2 .62 (4,18:1); beide über der Grenze 3:1 (Wunsch David). Die alten Werte (.5) wären auf Braun unter 3:1 gefallen (nicht gemessen, gerechnet/vermutet).
- Hauptknopf #8C5832 gegen #1A1A1A: gerechnet 2,95:1, knapp unter 3. Darum Rand #D39A68 am Hauptknopf (gemessen 7,08:1 «Exportieren»). Ohne den Rand: vermutet grenzwertig.
- Gesperrte Texte ausserhalb des Bands (Menüs, Statusleiste) sind auf Schwarz besser als heute (4,1 → 6,0).
- Hell-auf-Braun ist beim Haupttext 5,02:1 (S1) bzw. 8,08:1 (S2), also S1 nur knapp über 4,5.

## Zahlen vorher / S1 / S2 (Median/5-%-schlechtester, gemessen)
Zeile | vorher | S1 | S2 | Soll
---|---|---|---|---
Kopf: Pfad «Bibliothek» | 9.45/9.31 | 13.33/13.19 | 13.33/13.19 | 4.5
Kopf: Dokumenttitel | 9.73/9.61 | 13.84/13.59 | 13.84/13.59 | 4.5
Kopf: «Seite 1» | 10.31/10.15 | 14.42/14.2 | 14.42/14.2 | 4.5
Kopf: Modus aktiv «Bearbeiten» | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 4.5
Kopf: Modus inaktiv «Vorschau Lernende» | 8.76/8.76 | 12.06/12.06 | 12.06/12.06 | 4.5
Kopf: Modus inaktiv (hover) | 6.16/6.16 | 6/6 | 6/6 | 4.5
Kopf: «Befehle suchen» | 11.22/11.12 | 14.73/14.63 | 14.73/14.63 | 4.5
Kopf: Kürzel «Strg+K» | 8.76/8.66 | 10.15/10 | 10.15/10 | 4.5
Kopf: «Exportieren» | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 4.5
Kopf: «Exportieren» (hover) | 5.71/5.4 | 5.71/5.4 | 5.71/5.4 | 4.5
Kopf: Hilfe «?» (Symbol) | 8.93/8.66 | 12.92/12.64 | 12.92/12.64 | 3
Kopf: Speichern (Symbol) | 10.78/10.78 | 14.53/14.53 | 14.53/14.53 | 3
Kopf: Rückgängig gesperrt | 5.13/5.13 | 6.05/6.05 | 6.05/6.05 | 3
Band: Reiter aktiv «Start» | 5.19/5.09 | 5.27/5.12 | 8.37/8.2 | 4.5
Band: Reiter inaktiv «Einfügen» | 8.58/8.45 | 10.58/10.44 | 10.58/10.44 | 4.5
Band: Reiter inaktiv (hover) | 6.93/6.83 | 8.75/8.49 | 8.75/8.49 | 4.5
Band: Reiter «Überprüfen» | 8.75/8.62 | 14.31/13.33 | 14.31/13.33 | 4.5
Band: Knopf gross «Einfügen» | 8.32/8.32 | 5.02/5.02 | 8.08/8.08 | 4.5
Band: Knopf gross «Suchen» | 8.36/8.36 | 5.02/5.02 | 8.08/8.08 | 4.5
Band: «Fett» normal | 8.32/8.32 | 5.02/5.02 | 8.08/8.08 | 3
Band: «Fett» hover | 5.02/5.02 | 8.12/8.12 | 5.48/5.48 | 3
Band: «Fett» Fokus | 8.32/8.32 | 5.02/5.02 | 8.08/8.08 | 3
Band: «Ausschneiden» gesperrt | 4.29/4.29 | 3.85/3.85 | 4.18/4.18 | 3
Band: «Zeichen▾» gesperrt | 4.31/4.31 | 3.85/3.85 | 4.18/4.18 | 4.5
Band: Schriftart-Feld | 10.28/10.28 | 8.12/8.12 | 11.21/11.21 | 4.5
Band: Formatvorlagen-Kachel «Titel» | 17.68/17.68 | 17.68/17.68 | 17.68/17.68 | 4.5
Band: Einklapp-Pfeil | 8.49/8.23 | 11.17/11.17 | 11.17/11.17 | 3
SL: Reiter aktiv «Seiten» | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 3
SL: Reiter inaktiv «Gliederung» | 10.32/10.32 | 14.73/14.73 | 14.73/14.73 | 3
SL: Seitenkarte Titel | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 4.5
SL: Seitenkarte Untertitel | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 4.5
SL: Seitennummer | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 4.5
SL: Hinweis «Seite verschieben…» | 1/1 | 1/1 | 1/1 | 4.5
SL: «Neue Seite» | 8.33/8.33 | 13.33/13.19 | 13.33/13.19 | 4.5
SL: «Sortieren» | 8.45/8.36 | 13.33/13.33 | 13.33/13.33 | 4.5
SL: «Aus Vorlage» (hover) | 5.61/5.61 | 5.61/5.61 | 5.61/5.61 | 4.5
SL: Fixieren (Symbol) | 5.29/5.12 | 5.02/5.02 | 5.02/5.02 | 3
WL: Werkzeug aktiv (Symbol) | 5.12/5.02 | 5.02/5.02 | 5.02/5.02 | 3
WL: Werkzeug «Text» (Symbol) | 9.14/9.14 | 13.33/13.33 | 13.33/13.33 | 3
Panel: Reiter aktiv «Eigenschaften» | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 3
Panel: Reiter inaktiv «Hinweise» | 7.47/7.47 | 11.62/11.62 | 11.62/11.62 | 3
Panel: Titel «Eigenschaften» | 8.46/8.46 | 13.46/13.46 | 13.46/13.46 | 4.5
Panel: Abschnitt «Absatz» | 7.62/7.62 | 11.91/11.91 | 11.91/11.91 | 4.5
Panel: Beschriftung «Formatvorlage» | 7.7/7.7 | 11.91/11.91 | 11.91/11.91 | 4.5
Panel: Auswahlfeld | 9.88/9.88 | 14.2/14.2 | 14.2/14.2 | 4.5
Panel: Eingabefeld | 9.7/9.7 | 14.08/14.08 | 14.08/14.08 | 4.5
Panel: Segment aktiv «Keine» | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 4.5
Panel: Segment inaktiv «Mitte» | 6.79/6.79 | 10/10 | 10/10 | 4.5
Panel: Hilfetext «Dokument A4…» | 7.58/5.16 | 11.77/7.74 | 11.77/7.74 | 4.5
Status: «Gespeichert» | 9.34/9.09 | 13.19/13.06 | 13.19/13.06 | 4.5
Status: «Seite 1 von 1» | 9.33/9.03 | 13.19/12.78 | 13.19/12.78 | 4.5
Status: «0 Wörter» | 9.86/9.3 | 14.08/13.33 | 14.08/13.46 | 4.5
Status: «Deutsch (CH)» | 9.86/9.3 | 14.08/13.46 | 14.08/13.46 | 4.5
Status: «Barrierefreiheit» | 9.86/9.3 | 14.08/13.46 | 14.08/13.46 | 4.5
Status: Zoomwert | 10.93/10.68 | 14.53/14.31 | 14.53/14.31 | 4.5
Status: «Nur in diesem Browser gespeichert» | 8.94/8.63 | 12.78/12.64 | 12.78/12.64 | 4.5
Status: Ansicht «Seiten sortieren» gesperrt | 4.74/4.55 | 5.94/5.8 | 5.94/5.8 | 3
Status: Ansicht «Seitenansicht» aktiv | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 3
Status: Zoom Verkleinern (Symbol) | 9.45/8.9 | 13.59/12.92 | 13.59/12.92 | 3
Rand: Panel-Eingabefeld | 3.51/3.51 | 4.65/4.65 | 4.65/4.65 | 3
Rand: Panel-Auswahlfeld | 3.6/3.6 | 4.83/4.83 | 4.83/4.83 | 3
Rand: Schriftart-Auswahl im Band | 3.85/3.85 | 3.04/3.04 | 4.58/4.58 | 3
Rand: «Befehle suchen» | 3.96/3.96 | 4.71/4.71 | 4.98/4.98 | 3
Rand: «Neue Seite» | 4.11/4.11 | 5.47/5.47 | 5.47/5.47 | 3
Rand: Statuszeile Zoom-Regler | 8.39/8.39 | 11.93/11.93 | 11.93/11.93 | 3
Fokus: Band «Fett» | 4.28/5.17 | 4.91/5.9 | 7.44/9.51 | 3
Fokus: Band-Reiter «Einfügen» | 3.56/5.19 | 4.22/6.41 | 4.22/6.41 | 3
Fokus: Kopf «Exportieren» | 4.73/6.41 | 6.94/8.74 | 6.94/8.74 | 3
Fokus: «Neue Seite» | 1.42/7.93 | 1.41/11.73 | 1.42/12.56 | 3
Fokus: Panel-Eingabefeld | 4.64/4.66 | 7.21/7.3 | 7.21/7.3 | 3
Fokus: Statuszeile «0 Wörter» | 4.26/6.3 | 5.89/8.81 | 5.89/8.88 | 3
Fokus: Statuszeile Ansicht aktiv | 3.48/6.21 | 4.91/8.74 | 4.91/8.74 | 3
Befehlsfeld: Platzhalter | 11.67/11.07 | 14.98/14.71 | 15.06/14.74 | 4.5
Befehlsfeld: Eingabefeld | 11.67/11.07 | 14.98/14.71 | 15.06/14.74 | 4.5
Befehlsfeld: Eintrag normal | 8.89/8.89 | 12.92/12.92 | 12.92/12.92 | 4.5
Befehlsfeld: Eintrag gewählt | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 4.5
Befehlsfeld: Kürzel im Eintrag | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 4.5
Dialog: Titel | 8.89/8.89 | 12.92/12.92 | 12.92/12.92 | 4.5
Dialog: Text | 8.89/8.89 | 12.92/12.92 | 12.92/12.92 | 4.5
Dialog: Knopf «Behalten» | 5.02/5.02 | 5.02/5.02 | 5.02/5.02 | 4.5
Dialog: Knopf «Abbrechen» | 8.89/8.89 | 12.92/12.92 | 12.92/12.92 | 4.5
Dialog: Knopf «Abbrechen» hover | 5.61/5.61 | 5.61/5.61 | 5.61/5.61 | 4.5
Dialog: Knopf «Löschen» | 7.83/7.83 | 9.43/9.43 | 9.43/9.43 | 4.5
Dialog: Schliessen (Symbol) | 8.89/8.89 | 12.92/12.92 | 12.92/12.92 | 3
Menü über Papier: Eintrag «Ausschneiden» | 7.2/7.2 | 11.91/11.91 | 11.91/11.91 | 4.5
Menü über Papier: Kürzel «Strg+X» | 7.2/7.2 | 11.91/11.91 | 11.91/11.91 | 4.5
Menü über Papier: hover «Kopieren» | 5.36/5.36 | 8.75/8.75 | 8.75/8.75 | 4.5
Menü über Papier: gesperrt «Einfügen» | 4.1/4.1 | 5.99/5.99 | 5.99/5.99 | 4.5
Menü über Papier: Fokus «Absatz…» | 5.36/5.36 | 8.75/8.75 | 8.75/8.75 | 4.5
Menü über Seitenleiste: Eintrag | 8.05/7.84 | 12.95/12.7 | 12.95/12.7 | 4.5
Menü über Seitenleiste: gesperrt | 4.61/4.61 | 6.51/6.51 | 6.51/6.51 | 4.5
Band: Katalog-Kachel «Überschrift 1» | 17.68/17.68 | 17.68/17.68 | 17.68/17.68 | 4.5
Rand: «Einfügen» (Band, gross) | 1.13/1.13 | 1/1 | 1/1 | 3
Rand: Band-Balken gegen Schwarz | 4.02/4.02 | 4.71/4.71 | 4.71/4.71 | 3
Rand: Reiter aktiv gegen Schwarz | 5.85/5.85 | 8.1/8.1 | 7.43/7.43 | 3
Rand: «Exportieren» Hauptknopf | 4.45/4.45 | 7.08/7.08 | 7.08/7.08 | 3
Rand: Panel Segment «Links» (gewählt) | 7.1/7.1 | 10.11/10.11 | 10.11/10.11 | 3
Rand: Statuszeile Ansicht aktiv | 7.89/7.89 | 11.17/11.17 | 11.07/11.07 | 3
Rand: «Bearbeiten» aktiv | 8.47/8.47 | 11.7/11.7 | 11.7/11.7 | 3
Rand: «Aus Vorlage» | 4.18/4.18 | 5.51/5.51 | 5.51/5.51 | 3
Rand: Seitenkarte gewählt | 6.77/6.77 | 10.77/10.77 | 10.77/10.77 | 3
Fokus: Band «Einfügen» gross | 5.11/5.17 | 5.9/5.9 | 9.51/9.51 | 3
Fokus: Band Schriftart-Feld | 1.73/6.41 | 2.25/9.55 | 2.4/13.19 | 3
Fokus: Band «Ausrichtung Links» gewählt | 1.37/2.79 | 4.74/5.9 | 7.17/9.51 | 3

## Alles unter der Grenze (einzeln, nach Lauf)

### S1
- Band: «Zeichen▾» gesperrt: 3.85/3.85 (Soll 4.5, NICHT OK, gesperrt)
- SL: Hinweis «Seite verschieben…»: 1/1 (Soll 4.5, NICHT OK)
- Fokus: «Neue Seite»: 1.41/11.73 (Soll 3, NICHT OK)
- ALLE Band: A Schriftfarbe ▾ [Schriftfarbe]: 5.02/2.29 (Soll 4.5, grenzwertig)
- Rand: «Einfügen» (Band, gross): 1/1 (Soll 3, NICHT OK)
- Fokus: Band Schriftart-Feld: 2.25/9.55 (Soll 3, NICHT OK)
- Band: Schriftgrösse-Feld: Selektor im Messskript nicht gefunden (nicht gemessen; im Bild lesbar)

### S2
- Band: «Zeichen▾» gesperrt: 4.18/4.18 (Soll 4.5, NICHT OK, gesperrt)
- SL: Hinweis «Seite verschieben…»: 1/1 (Soll 4.5, NICHT OK)
- Fokus: «Neue Seite»: 1.42/12.56 (Soll 3, NICHT OK)
- ALLE Band: A Schriftfarbe ▾ [Schriftfarbe]: 8.08/2.82 (Soll 4.5, grenzwertig)
- Rand: «Einfügen» (Band, gross): 1/1 (Soll 3, NICHT OK)
- Fokus: Band Schriftart-Feld: 2.4/13.19 (Soll 3, NICHT OK)
- Band: Schriftgrösse-Feld: Selektor im Messskript nicht gefunden (nicht gemessen; im Bild lesbar)

Einordnung (gelesen/gemessen, nicht ändernd):
- «SL: Hinweis Seite verschieben»: Element transparent (Alpha 0) = Messartefakt, auch vorher 1:1 (unverändert).
- «Fokus: Neue Seite» Median 1,4 (max 12): auch vorher 1,42, Messartefakt/schwacher Ring auf dem Rand, unverändert gegenüber vorher. Vermutet: Ring teils im Knopfrand.
- «Rand: Einfügen (Band, gross)»: Knopf hat bewusst keinen Rand (vorher 1,13). Text- und Symbolkontrast ist ok.
- «Fokus: Schriftart-Feld im Band»: Median 2,25 (S1) / 2,4 (S2), max 9,5/13,2: der weisse Ring ist sichtbar (Bild fokus.png), der Median wird durch Pixel im Feld verdünnt. Vorher 1,73.
- «Schriftfarbe ▾»: Symbol mit Farbstreifen, 5% schlechtester Pixel ist der Streifen (Messartefakt).
- «Zeichen▾ gesperrt» Soll 4,5 des Originalskripts; für Band-gesperrt gilt Davids Grenze 3:1 → ok.
- Rand Schriftart-Feld im Band S1: 3,04 (knapp über 3). Wunsch: --feld-rand im Band auf .70 erhöhen, falls Opus B mehr Reserve will (nicht getestet).

## Alle Knöpfe Band / Kopf / Statusleiste (97 Zeilen je Variante, Text 4,5 / Symbol 3 / gesperrt 3)
Niedrigster Wert S1: 3,85 (gesperrte Band-Knöpfe), S2: 4,18. Alle ausser dem Messartefakt «Schriftfarbe ▾» über Soll. Volle Liste: `s1.txt`, `s2.txt`, `s1.json`, `s2.json` (Zeilen mit «ALLE …»).

## CSS-Blöcke (fertig, Selektoren unter body[data-stimmung="Warmgrau"])
Für 96a: der erste Block (Variablen). Für 96b: Hauptknopf-Rand, Band, Fokusring. Gemeinsam in beiden Varianten bis auf die vier Band-Werte (Balkenfarbe, Hover, --aus, Reiter-Fläche).

### S1 Band #8C5832 (Datei s1.css)
```css
body[data-stimmung="Warmgrau"]{
  --aussen:18,18,18; --innen:24,24,24;
  --kachel:rgba(255,255,255,.06);
  --tief:rgba(0,0,0,.45);
  --trennstrich:linear-gradient(transparent,rgba(255,255,255,.22),transparent);
  --trennstrich-quer:linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent);
  --rahmen:#000; --rahmen-2:rgba(255,255,255,.14);
  --grund:#1A1A1A;
  --buehne:rgba(var(--innen),.38);
  --feld:rgba(0,0,0,.45); --feld-rand:rgba(255,255,255,.40); --feld-linie:rgba(232,223,210,.60);
  --raum-grund:#050505; --m1:#2e2e2e; --m2:#292929; --m3:#303030; --m4:#202020;
  --tiefe-1:var(--dicke),0 8px 18px -12px rgba(0,0,0,.8);
  --tiefe-2:var(--dicke),0 2px 4px rgba(0,0,0,.3),0 18px 34px -18px rgba(0,0,0,.9);
  --tiefe-3:var(--dicke),0 6px 12px rgba(0,0,0,.4),0 34px 64px -20px rgba(0,0,0,.95);
  --schatten-menue:var(--tiefe-3); --schatten-dialog:var(--tiefe-3); --schatten-toast:var(--tiefe-3);
}
html{background:#050505}
/* Hauptknopf: heller Rand, damit er auf Schwarz mind. 3:1 hat (#8C5832 allein gegen #1A1A1A: 2,95) */
body[data-stimmung="Warmgrau"] :is(.lw-knopf--haupt,#lw-kopf #lw-kopf-aktion .lw-knopf--haupt):not([aria-disabled="true"],:disabled){border-color:#D39A68}

/* Band: Reiterzeile auf Schwarz, Knopfzeile als durchgehender Balken */
body[data-stimmung="Warmgrau"] #lw-band{background-color:transparent;background-image:none;box-shadow:none;border-color:transparent;-webkit-backdrop-filter:none;backdrop-filter:none}
body[data-stimmung="Warmgrau"] #lw-band-o-inhalt{background-color:#8C5832;border-radius:18px;padding:4px 8px;margin:0 2px 2px;
  --text:#F6EBDD; --text-2:#F6EBDD; --text-3:#F6EBDD; --auf-sand:#F6EBDD;
  --linie:rgba(246,235,221,.70); --fokus:#FFFFFF; --fokus-rahmen:#FFFFFF;
  --feld:rgba(0,0,0,.30); --feld-rand:rgba(246,235,221,.55); --feld-linie:rgba(246,235,221,.70); --kachel:rgba(0,0,0,.18);
  --trennstrich:linear-gradient(transparent,rgba(246,235,221,.45),transparent);
  --wg-k:rgba(0,0,0,.30); --wg-k-hover:rgba(0,0,0,.30); --wg-k-text:#F6EBDD;
  --wg-a:#F6EBDD; --wg-a-hover:#E8DFD2; --wg-a-text:#3A2410; --wg-a-ring:none;   /* gewählt/gedrückt: helle Fläche, braune Schrift */
  --aus:.80}
body[data-stimmung="Warmgrau"] #lw-band-o-reiter>.lw-bo-tab[aria-selected="true"]{background-color:#8C5832}
body[data-stimmung="Warmgrau"] #lw-band-o-reiter>.lw-bo-tab[aria-selected="true"]::after{background:transparent}
body[data-stimmung="Warmgrau"] #lw-band-o-inhalt :is(.lw-bo-knopf,.lw-knopf,.lw-segment button)[aria-pressed="true"]:focus-visible{outline:none;box-shadow:0 0 0 2px #8C5832,0 0 0 4px #FFFFFF}
```
### S2 Band #623E02 (Datei s2.css)
```css
body[data-stimmung="Warmgrau"]{
  --aussen:18,18,18; --innen:24,24,24;
  --kachel:rgba(255,255,255,.06);
  --tief:rgba(0,0,0,.45);
  --trennstrich:linear-gradient(transparent,rgba(255,255,255,.22),transparent);
  --trennstrich-quer:linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent);
  --rahmen:#000; --rahmen-2:rgba(255,255,255,.14);
  --grund:#1A1A1A;
  --buehne:rgba(var(--innen),.38);
  --feld:rgba(0,0,0,.45); --feld-rand:rgba(255,255,255,.40); --feld-linie:rgba(232,223,210,.60);
  --raum-grund:#050505; --m1:#2e2e2e; --m2:#292929; --m3:#303030; --m4:#202020;
  --tiefe-1:var(--dicke),0 8px 18px -12px rgba(0,0,0,.8);
  --tiefe-2:var(--dicke),0 2px 4px rgba(0,0,0,.3),0 18px 34px -18px rgba(0,0,0,.9);
  --tiefe-3:var(--dicke),0 6px 12px rgba(0,0,0,.4),0 34px 64px -20px rgba(0,0,0,.95);
  --schatten-menue:var(--tiefe-3); --schatten-dialog:var(--tiefe-3); --schatten-toast:var(--tiefe-3);
}
html{background:#050505}
/* Hauptknopf: heller Rand, damit er auf Schwarz mind. 3:1 hat (#8C5832 allein gegen #1A1A1A: 2,95) */
body[data-stimmung="Warmgrau"] :is(.lw-knopf--haupt,#lw-kopf #lw-kopf-aktion .lw-knopf--haupt):not([aria-disabled="true"],:disabled){border-color:#D39A68}

/* Band: Reiterzeile auf Schwarz, Knopfzeile als durchgehender Balken */
body[data-stimmung="Warmgrau"] #lw-band{background-color:transparent;background-image:none;box-shadow:none;border-color:transparent;-webkit-backdrop-filter:none;backdrop-filter:none}
body[data-stimmung="Warmgrau"] #lw-band-o-inhalt{background-color:#623E02;border-radius:18px;padding:4px 8px;margin:0 2px 2px;
  --text:#F6EBDD; --text-2:#F6EBDD; --text-3:#F6EBDD; --auf-sand:#F6EBDD;
  --linie:rgba(246,235,221,.70); --fokus:#FFFFFF; --fokus-rahmen:#FFFFFF;
  --feld:rgba(0,0,0,.30); --feld-rand:rgba(246,235,221,.55); --feld-linie:rgba(246,235,221,.70); --kachel:rgba(0,0,0,.18);
  --trennstrich:linear-gradient(transparent,rgba(246,235,221,.45),transparent);
  --wg-k:rgba(255,255,255,.14); --wg-k-hover:rgba(255,255,255,.14); --wg-k-text:#F6EBDD;
  --wg-a:#F6EBDD; --wg-a-hover:#E8DFD2; --wg-a-text:#3A2410; --wg-a-ring:none;   /* gewählt/gedrückt: helle Fläche, braune Schrift */
  --aus:.62}
body[data-stimmung="Warmgrau"] #lw-band-o-reiter>.lw-bo-tab[aria-selected="true"]{background-color:#623E02}
body[data-stimmung="Warmgrau"] #lw-band-o-reiter>.lw-bo-tab[aria-selected="true"]::after{background:transparent}
body[data-stimmung="Warmgrau"] #lw-band-o-inhalt :is(.lw-bo-knopf,.lw-knopf,.lw-segment button)[aria-pressed="true"]:focus-visible{outline:none;box-shadow:0 0 0 2px #623E02,0 0 0 4px #FFFFFF}
```
