# Runde 4: Iconzahl Reiter vs. Fenster

Stand: gebaut, ungeprüft (nicht gebaut im Sinne bauen.py; nur node --check ok).

Ursache (gemessen, python3 -I):
- Verzeichnis stimmt: je Paket anzahl == Einträge in den material-Dateien (alle 40 Pakete, keine Abweichung). Icons-Reiter: 39 980 (icons.json) + 50 (eigene-icons 49, eigene-logo 1) = 40 030.
- Reiterzahl = anzahlVon (98b-material.js) summiert ALLE Pakete des Reiters.
- Das Fenster lädt in «Alle Sammlungen» nur das bevorzugte Gewicht je Familie (R.familien, Z. 244; Filter Z. 1079-1081). Ausgeblendet: tabler-filled 1054, phosphor thin/light/bold/fill/duotone 5x1512=7560, healthicons-filled 776, heroicons-solid 324, material-sharp 7890 = 17 604.
- 40 030 - 17 604 = 22 426 (Simulation der Familienlogik ergibt exakt 22 426 in 10 Paketen). Kein Ladefehler, keine falsche Verzeichniszahl.

Änderung: src/js/98b-material.js Z. 991-996, anzahlVon zählt Pakete, die R.familien ausblendet, nicht mit. Verzeichnis/CSS unverändert, kein Material entfernt.

Browser-Prüfung: Reiter «Icons» zeigt 22 426, Fenster «22 426 Einträge in 97 Abschnitten». Über Wahl «Sammlung» sind die Nebengewichte weiter einzeln erreichbar (dort zeigt das Fenster die Zahl des gewählten Pakets). Andere Reiter unverändert.
