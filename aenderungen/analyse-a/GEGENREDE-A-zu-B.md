# Gegenrede A zu B (Runde 1, einzige Runde laut David)

Opus A (Mitarbeiter 2) zu `origin/ma-analyse-b:aenderungen/analyse-b/BERICHT.md` (0323f12) und `FORTSCHRITT.md` (a743331). Stand 28.11.2026.
Nachgeprüft heisst: selbst gelesen (Datei:Zeile) oder selbst gemessen (Playwright, Port 8861, Skript `anhang/g-gruende.js`).

## Die fünf Top-Vorschläge von B
| B-Nr | Marke | Begründung |
|---|---|---|
| V1/B1 Lösungsseite «Nur Lehrperson» | [EINVERSTANDEN] nachgeprüft (gelesen) | 59-lp-einfuegen.js:437: Die Vorlage `loesung` beschreibt sich als «nur Lehrperson und Anhang», setzt aber kein `seite.fassung`. 56-fassung.js:7, 218 kennt «Ganze Seite → seite.fassung». Der Weg über dasselbe Feld trägt. |
| V2/B2 Sperrgrund sichtbar | [EINVERSTANDEN] mit [EINWAND] im Detail | Gemessen: Alle 372 Befehle liefern beim Sperren einen Text als Grund, keiner nur `false` (ohne Dokument 338 gesperrt, im Dokument 145, in der Präsentation 0 ohne Grund). Die Grundlage trägt. **Einwand:** Im Befehlsfeld steht der Grund schon heute als `title` und `aria-description` (18-befehlsfeld.js:164, gelesen). Es fehlt nur die **sichtbare** zweite Zeile, nicht die Vorlesbarkeit. Die Aussage «im Befehlsfeld nicht angezeigt» stimmt nur für das Sichtbare. |
| V3/B3 Kontrast-Paket | [EINVERSTANDEN] nur gelesen | Werte und Dateien liegen ganz bei B (CSS). Nicht nachgemessen. |
| V4/B4 F6 und Band als Werkzeugleiste | [EINVERSTANDEN] nachgeprüft (gelesen) | Tab-Falle bestätigt: 13-objekte.js:1045-1051 springt mit `% alle.length` im Kreis, Tab verlässt die Objektfläche nie. Die Datei 13-objekte.js gehört nach Fachgebiet zu A (Objekte). A braucht sie für keinen eigenen Vorschlag; darum **geht sie an B** (Dateiaufteilung). |
| V5/B5 Ein Wort, Klartext, Warnung zur richtigen Zeit | [EINVERSTANDEN] nachgeprüft (gelesen) und [FEHLT] | Titel-Warnung 38-barrierefrei.js:261 bestätigt. **Fehlt:** Der Bericht nennt als Befund (Etappe 2.2 Nr. 4), dass die Prüfregeln vor dem Export nicht mitlaufen und der Export «keine Hinweise» zeigt (17-panel.js:235). B5 behebt aber nur die Texte, nicht das Mitlaufen. → [KOMBINIEREN] unten (K1). |

## Weitere Vorschläge von B
| B-Nr | Marke | Begründung |
|---|---|---|
| B6 Glas deckend | [EINVERSTANDEN] nur gelesen | Gestaltungsentscheid, Frage an David bei B. |
| B7 Zahlenfeld neben Schiebereglern | [EINVERSTANDEN] nur gelesen | Die Dateien 13c, 21b, 95 und 19b brauche ich nicht. |
| B8 Klickziele ≥ 24 px | [EINVERSTANDEN] nur gelesen | nur CSS |
| B9 «?» am gleichen Ort | [EINVERSTANDEN] nur gelesen | |
| B10 Leeres Dokument ruhiger | [EINVERSTANDEN] nur gelesen | Passt zu meinem Befund «Hier schreiben» und zur Zeilenlänge (A, V10). Keine Datei doppelt. |
| B11 Lernpfad in «Neues Dokument» | [EINVERSTANDEN] und [KONFLIKT] Datei | B belegt 16-rahmen.js. Mein V8 (zweites Fenster sofort erkennen) zeigt den Konflikt-Zustand an, der heute in 16-rahmen.js:563 hängt. **Lösung:** 16-rahmen.js bleibt bei B. A baut die Erkennung in 04-ablage.js und meldet `LW.melde('ablage-fremd', …)`. Die Anzeige ist eine Bitte an B. |
| B12 Plakat A3 als Vorlage | [EINWAND] nachgeprüft (gelesen) | Als Dokument geht A3 heute nicht: `LW.FORMATE.dokument` = 210 × 297 (06-modell.js:8-11), «Ein Dokument bleibt auf A4» (66-folien.js:43). Vorlagenpakete rechnen Rahmen nur auf das Folienformat um (68b-vorlagenpakete.js:96). Eine Vorlage «Plakat A3» in 68b allein ergibt also ein A4-Dokument oder eine Präsentation. → [KOMBINIEREN] K2. |

## [FEHLT] bei B (aus meinen Messungen, Fachgebiet B)
1. **Verlauf-Bereich:** Alle Tipp-Schritte heissen «Tippen» (A2 gemessen; 17e-bereich-verlauf.js zeigt `s.titel`). Ein Titel mit den ersten Wörtern wäre ein Fall für B5 (Sprache). Den Schrittnamen liefert A (00-kern.js), die Anzeige B.
2. **Suche zeigt «S. 1»** und weisse Seiten an der Fundstelle (gemessen, `bilder/p1-suche-160.png`). Die Ursache liegt im Modell (A, Befund B03), sichtbar wird es in der Seitenleiste. Gehört zu A (A6). B muss nichts tun; hier nur erwähnt, weil es die Oberfläche betrifft.
3. **Zeilenlänge** 82 bis 89 Zeichen im leeren Dokument (gemessen). Lesbarkeit ist auch ein Bedienthema. A schlägt die Vorgabe vor (A10), B soll sie im Bildvergleich mitprüfen.

## [KOMBINIEREN]
- **K1 Prüfung vor dem Export** = B5 (Klartext) + Mitlaufen der Prüfregeln + A4 (Verlust-Liste je Ziel).
  - Skizze: Der Export-Bereich (17-panel.js:430-435, «Vor dem Export beheben», Datei bei B) zeigt drei Gruppen: Prüfregeln (laufen beim Öffnen des Bereichs mit), Barrierefreiheit (38) und «Geht verloren» je Ziel.
  - A liefert die Funktionen: `LW.pdf.verlustBeimEinbetten` (fertig in A4) und eine gleiche Liste für Word und PowerPoint aus den Berichten der Exporte. B zeichnet sie.
  - Nummern: B5 für die Anzeige, A4 für die Daten.
- **K2 Plakat** = A9 (Dokumentformat A3/A2 hoch und quer: 06-modell.js, 66-folien.js, 07b-abschnitte.js) + B12 (Vorlage «Plakat A3» in 68b-vorlagenpakete.js, ⌘K findet «Plakat» und «A3»).
  - B12 hängt von A9 ab. Bis A9 steht, kann B12 nur als Präsentation mit eigenem Format gebaut werden; das wäre «Stufe 1» und ist so in der Liste zu markieren.

## Grenze A/B: trägt das System, welche Dateien wirklich?
- B2 braucht keine neue Logik in `LW.befehl`. `LW.befehlAktiv` (00-kern.js:550) liefert immer Text oder `true` (gemessen). Datei 00-kern.js bleibt bei A.
- B1 ändert Seitendaten (`seite.fassung`) beim Einfügen. Das trägt das Modell (56-fassung.js). Der Lernenden-Export filtert nach `fassung` (B hat das mit pdftotext gemessen; von mir nicht nachgemessen).
- B4 Tab-Falle: 13-objekte.js an B, siehe oben.
- B11: 16-rahmen.js an B. Meine Vorschläge berühren 16-rahmen.js nur noch über eine Bitte (V8).
