# Bedienung: Vorschläge D5–D9 (Opus A)

Stand 29.11.2026, Zweig `ma-bedienung-a` (ab `ma-vorschau` f0d9f81). Wunsch David. Aufteilung: D1–D4 macht Opus B (rechte Leiste, Verlauf, Werkzeugleiste links), D5–D9 Opus A.
**Nur Vorschläge, noch nichts gebaut.** Die Bilder «nachher» sind Attrappen: Das echte Programm wurde im Testbrowser für das Bild umgestellt (Skript `anhang/mock.js`). Farben noch vor der schwarzen Einfärbung durch Opus B.

Gesamtbild: `bilder/D-vorher-ganz.png` · `bilder/D-nachher-ganz.png`

## D7 · Kopf und Band in einer Zeile
- **Heute (gemessen):** zwei Zeilen. Kopf (Speichern, Rückgängig, Pfad, Bearbeiten/Vorschau, Suche, Claude, ?, Exportieren) und darunter die Reiterzeile Start … Ansicht. Band unten bei 186 px.
- **Vorschlag:** eine Zeile: Logo · Schnellzugriff · Reiter Start … Ansicht · Bearbeiten/Vorschau Lernende · Exportieren · Verlauf · Suche (nur Lupe, Strg+K bleibt) · Claude · ?. Der Pfad «Bibliothek › Dokument › Seite» wandert in die Statusleiste unten links.
- **Gewinn (gemessen in der Attrappe):** Band endet bei 148 px statt 186 px, also 38 px mehr Platz für das Dokument.
- **Risiko:** mittel. Bei schmalen Fenstern muss die Zeile umbrechen oder Reiter in «Mehr ▾» falten (wird beim Bau gemessen). Verlauf-Knopf liefert Opus B (D3, `LW.verlaufKnopf()`).
- Bilder: `D7-vorher.png` · `D7-nachher.png`

## D5 · Schriftgrösse: ein Drehknopf statt vier Wege
- **Heute (gemessen):** Feld mit Liste ▾, ein kleiner Drehregler-Knopf (öffnet ein Fenster), A▲ und A▼. Im Test war der Drehregler-Knopf gesperrt, obwohl vorher ein Wort per Doppelklick gewählt worden war. Ob das Programm oder der Test schuld ist, ist ungeklärt.
- **Vorschlag:** ein gut sichtbarer runder Drehknopf direkt im Band mit der Zahl in der Mitte, 1 bis 96 pt. Drehen mit Maus oder Mausrad, Klick öffnet die Liste der Word-Grössen, Zahl direkt eintippen geht weiter. A▲/A▼ und der versteckte Knopf fallen weg. Tastenkürzel (Strg+Umschalt+> und <) bleiben.
- **Risiko:** klein.
- Bilder: `D5-vorher.png` · `D5-nachher.png`

## D6 · Rahmenlinien im Start-Band
- **Heute (gelesen):** Es gibt keine Rahmenlinien für Absätze. In `14i-band-befehle.js` steht: Absatzrahmen wartet auf den Kern (K-05).
- **Vorschlag:** ein Knopf wie in Word in der Gruppe Absatz, mit Menü: untere, obere, linke, rechte Linie, kein Rahmen, alle, aussen, horizontale Linie, «Rahmen und Schattierung…» (Linienart, Farbe, Stärke).
- **Aufwand:** gross. Neue Funktion im Modell, im Editor und in den Exporten (Word, PDF; PowerPoint wo möglich). Darum zuerst Stufe 1: untere/obere Linie und «kein Rahmen».
- Bilder: `D6-vorher.png` · `D6-nachher.png`

## D8 · Gliederung in «Seiten»
- **Heute (gemessen):** Links vier Reiter: Seiten, Gliederung, Suchen, Ziele.
- **Vorschlag:** drei Reiter (Seiten, Suchen, Ziele). Oben in «Seiten» ein Schalter «Miniaturen | Gliederung». Die Gliederung bleibt gleich, nur der Weg dahin ändert sich.
- **Risiko:** klein.
- Bilder: `D8-vorher.png` · `D8-nachher.png`

## D9 · Claude-Chat mit Modell und Effort
- **Heute (gelesen):** Bereich «Claude-Hilfen» rechts mit festen Aufträgen (Grammatik, Synonyme, Übersetzen). Kein freier Chat, keine Modellwahl. In der Vorschau-Kopie fehlt die Freigabe «Claude fragen», darum dort «nicht verfügbar» (gemessen).
- **Vorschlag:** oben im Bereich ein Chat wie in Word: Modell wählen (z. B. Opus, Sonnet, Haiku), Effort (niedrig, mittel, hoch), Claude sieht das Dokument und die Markierung, Vorschläge mit «Übernehmen» (ein Rückgängig-Schritt). Die festen Aufträge bleiben darunter.
- **Grenzen (ehrlich):** Der Chat in der App spricht mit Claude, aber nicht mit dieser Arbeitssitzung (Opus A/B). Er weiss nur, was die App mitschickt. Modell- und Effort-Wahl hängen davon ab, was die Laufzeit für dein Konto erlaubt; nicht wählbare Modelle zeigt die App grau.
- Bilder: `D9-vorher.png` · `D9-nachher.png`

## Reihenfolge, wenn David alles wählt
D8 und D5 (klein) → D7 (mittel, zusammen mit D3 von Opus B) → D9 → D6 Stufe 1. Je Nummer ein Commit, Bilder vorher/nachher, Tests, Browser.
