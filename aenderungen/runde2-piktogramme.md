# Runde 2: Piktogramme und Emojis (Pakete Mulberry, OpenMoji, Fluent Emoji, Twemoji)

Stand 28.11.2026. Alles Heruntergeladene waren Daten (SVG, JSON, CSV, Lizenztexte) von offiziellen Quellen. Es wurde kein Code aus den Paketen ausgeführt; verarbeitet wurde nur mit eigenen Python-Skripten (`python3 -I`, nur Standardbibliothek; für die Übersichtsblätter der Stichprobe zusätzlich Pillow, nur zum Zusammenkleben von PNG).

## Ergebnis je Paket

| Paket (Reiter, Art) | Fassung | Anzahl | Dateien (Teile + Suchdatei) | Grösse | Lizenz | Beleg (gelesen am 28.11.2026) |
|---|---|---|---|---|---|---|
| Mulberry Symbols (`piktogramme`, `farbe`) | 3.6.1, Repo mulberrysymbols/mulberry-symbols, Zweig master | 3436 von 3436 | `mulberry-01…08.json` + `mulberry.index.json` | 19,06 MB (Index 0,39) | CC BY-SA 4.0 | `LICENSE.txt` im Repo; Abschnitt «Licence» auf mulberrysymbols.org (BY-SA 4.0) |
| OpenMoji (`emojis`, `farbe`) | openmoji 17.0.0 (npm) | 4495 von 4495 (mit Hauttönen) | `openmoji-01…05.json` + Index | 11,95 MB (Index 0,82) | CC BY-SA 4.0 | `LICENSE.txt` und `package.json` («license») im npm-Paket |
| Fluent Emoji, Stil Flat (`emojis`, `farbe`) | Repo microsoft/fluentui-emoji, Zweig main | 1595 von 3145 (ohne Hautton-Varianten) | `fluent-01…02.json` + Index | 3,78 MB (Index 0,31) | MIT | `LICENSE` im Repo («Copyright (c) Microsoft Corporation») |
| Twemoji (`emojis`, `farbe`) | Repo jdecked/twemoji, Zweig main | 1954 von 4009 (ohne Hautton-Varianten) | `twemoji-01…02.json` + Index | 3,78 MB (Index 0,32) | CC BY 4.0 (Grafiken) | `LICENSE-GRAPHICS` im Repo; README, Abschnitt «Attribution Requirements» |
| **Summe** | | 11 480 Einträge | 21 Dateien unter `material/` (+ 4 Lizenzdateien unter `material/lizenzen/`) | **38,57 MB** (36,79 MiB), grösster Teil 2,90 MB | | |

Grenzen: höchstens 40 MB (38,57 MB), höchstens 3 MB je Datei (grösste 2 899 600 Byte), höchstens 60 Dateien (21 + 4). Gemessen mit `pikto_pruefen.py`.

Verzeichnis-Teilstück: `material-bau/verzeichnis/piktogramme.json` (vier Einträge im Datenvertrag). Eigene Festlegungen:
- `wurzel` ist bei allen leer. Wurzelattribute der Quelle (nur Fluent: `fill="none"`) sind in einer `<g>` im Innenleben `s` des Eintrags selbst, damit jeder Eintrag für sich stimmt.
- `vb` im Verzeichnis ist die häufigste Fassung (Mulberry `0 0 850.394 850.394`, OpenMoji `0 0 72 72`, Fluent `0 0 32 32`, Twemoji `0 0 36 36`). Abweichende Einträge tragen ihr eigenes `vb`: Mulberry 768 von 3436 (viele Zeichner-Masse zwischen 847 und 868, drei Karten bis 6037), Fluent 2, Twemoji 1, OpenMoji 0.
- Suchdatei: `eintraege` = `[id, n, w, k, teilNummer]`; **`teilNummer` ist die 0-basierte Position in `teile`** (steht auch als Hinweis in der Datei). Das war im Vertrag nicht eindeutig.
- `nennung`: Mulberry «Symbol: Mulberry Symbols von Steve Lee, CC BY-SA 4.0, mulberrysymbols.org»; OpenMoji «Emoji: OpenMoji (openmoji.org), CC BY-SA 4.0»; Twemoji «Emoji: Twemoji (Twitter, Inc. und Mitwirkende), CC BY 4.0»; Fluent `null` (MIT verlangt den Lizenztext beim Weitergeben, der liegt in `material/lizenzen/fluent.txt`, keine Quellenzeile je Bild).
- Lizenzdateien: `material/lizenzen/mulberry.txt`, `openmoji.txt`, `fluent.txt`, `twemoji.txt`. Bei den Emojis steht darin auch die Lizenz der Texte (emojibase-data, MIT; Unicode License v3).

## Wichtige Abweichungen und Befunde

1. **Mulberry ist CC BY-SA 4.0, nicht «2.0 UK»** wie in Davids Liste. Gelesen in `LICENSE.txt` (Repo, Version 3.6.1) und auf mulberrysymbols.org («published under the Creative Commons BY-SA 4.0 licence»). Der Volltext der Lizenz in `mulberry.txt` stammt aus dem OpenMoji-Paket (gleiche Lizenz, gleicher Text), nicht von creativecommons.org.
2. **Mulberry liefert keine deutschen Namen.** Beleg: `scripts/data/` enthält nur `symbol-info.csv` (Spalten `symbol-en`, `category-en`, `symbol-fr`, `category-fr`), `symbol-info-en.csv`, `symbol-info-fr.csv`, `FinnishSymbolNames.csv`, `mulberry-pl.ods`. Darum `sprache: "en"`, `n` und Suchwörter englisch. Die 117 Unterkategorien aus der Datei habe ich selbst ins Deutsche übersetzt und zu 21 deutschen Oberkategorien (`k`) zusammengefasst, damit die Kategorie-Chips überschaubar bleiben. Die deutsche und die englische Unterkategorie, die Wortart und die Oberkategorie stehen in `w` und sind durchsuchbar.
3. **Emoji-Texte**: Namen (`n`), Suchwörter und Gruppen (`k`) deutsch aus emojibase-data 18.0.0 (`de/data.json`, `de/messages.json`), Zuordnung über den Hexcode (ohne FE0F, führende Nullen weg). In `w` stehen zusätzlich die englischen Wörter aus `en/data.json` und das Emoji-Zeichen selbst (Suche per Einfügen). Verzeichnis: `sprache: "de"`. Ohne deutsche Daten (Name bleibt englisch oder der Hexcode): OpenMoji 516 von 4495 (die Zusatzgruppen «OpenMoji-Extras» und «Unicode-Zusatz», Namen aus `openmoji.json`), Twemoji 30 von 4009 (davon 5 im gelieferten Basissatz), Fluent 0.
4. **Hauttöne**: Fluent und Twemoji enthalten nur die Grundfassung, keine Hautton-Varianten (Fluent 1550, Twemoji 2055 weggelassen). OpenMoji enthält alle (2030 Hautton-Einträge). Grund ist die Gesamtgrenze, siehe unten.
5. Gesäubert und verkleinert (eigene Skripte): Kommentare, Metadaten, Editor-Reste (sodipodi, Illustrator-`i:`-Erweiterungen mit Base64-Blöcken), `class`/`style` in Attribute umgewandelt, nicht verwendete `id` entfernt, verwendete `id` je Eintrag eindeutig umbenannt (Präfix je Paket und Eintrag, im ganzen Paket keine doppelte `id`), `xlink:href` zu `href="#…"`, leere Gruppen aufgelöst, Farben auf Kurzform, Pfade in die kürzere von absoluter oder relativer Schreibweise umgeschrieben. Rundung: Mulberry auf ganze Einheiten (Raster 850, grösste Abweichung 0,5 Einheiten = 0,06 %), OpenMoji 1 Nachkommastelle, Fluent und Twemoji 2. Messwert für Mulberry: bei 1 Nachkommastelle wäre es 79 % der Rohgrösse (hochgerechnet rund 27 MB), bei ganzen Einheiten 53 % (19,06 MB mit Suchdatei).
   - Verworfen, weil ohne Wirkung auf das Bild: Mulberry 3473 unsichtbare Rahmenpfade (`fill="none"`, ohne Strich); OpenMoji 119 unsichtbare Formen und 37 Elemente mit `display="none"`, 5 `marker-end`-Angaben.
   - Mulberry: 10 Symbole (z. B. `half`, `fifty_percent`) trugen die Schrift «Myriad-Roman» als Base64-Schriftdatei im `<style>`. Die Schriftdatei ist entfernt (die Regeln verbieten `url(` im Style), der Text steht in `Arial,Helvetica,sans-serif`. Die Zahlen sehen leicht anders aus als im Original. Betrifft alle 28 Mulberry-Symbole mit `<text>`.
6. Verbotene Reste (`<script`, `on…=`, `foreignObject`, `href="http`, `@import`, `url(http`, ausserdem `<style`, `<image`, `javascript:`): in allen 11 480 Einträgen **keine**. Alle Verweise (`url(#…)`, `href="#…"`) zeigen auf eine `id` im selben Eintrag.

## Warum Noto Emoji nicht eingebaut ist (Messwerte)

Lizenz ist kein Hindernis: README.md, Abschnitt License: «Tools and most image resources are under the Apache license, version 2.0»; `2D/svg/LICENSE` ist Apache 2.0. Das Hindernis ist die Gesamtgrenze:
- Roh: 3750 SVG, 41,7 MB. Gesäubert: 21,5 MB reines SVG, davon 15,1 MB in 2040 Hautton-Varianten.
- Probeweise gebaut (Teile + Suchdatei): nur Grundfassung 1710 Einträge = 6,97 MB + 0,28 MB Index = **7,25 MB**; mit Hauttönen rund 22,5 MB.
- Die vier eingebauten Pakete belegen 38,57 MB von 40 MB; es bleiben 1,43 MB. Es fehlen also mindestens 5,8 MB.
- Alternative, die ich nicht gewählt habe (David entscheidet): OpenMoji ohne Hautton-Varianten (spart 5,2 MB SVG plus Anteil Index) und dafür Noto in der Grundfassung. Die Skripte schaffen das mit einem Parameter (`pikto_bauen.py noto`; OpenMoji-Hauttöne über `KONF['openmoji']['skin']`).
- Die probeweise gebauten Noto-Dateien sind wieder gelöscht; das 1,2-GB-Archiv ist gelöscht. Der entpackte Ordner `roh/noto/x/` und die Zwischendatei `roh/noto/zwischen.json` bleiben.

Ebenfalls nicht eingebaut: andere Fluent-Stile (Color, 3D, High Contrast): Auftrag nannte nur «Flat».

## Nicht eingebaut wegen Lizenz (Punkt 4 des Auftrags)

| Paket | Befund | Fundstelle |
|---|---|---|
| ARASAAC | CC BY-NC-SA. Nutzung zu kommerziellen Zwecken ausgeschlossen; Ableitungen nur unter gleicher Lizenz. Zitat: «zu kommerziellen Zwecken ausgeschlossen». | arasaac.org/terms-of-use (Seite «Nutzungsbedingungen», Absatz 3). Gleiche Angabe auf globalsymbols.com/about |
| Sclera | Creative Commons 2.0 mit Bedingung «Non commercial usage»; für kommerzielle Projekte «you will need our explicit consent», also Anfrage nötig. Ausserdem Pflicht, `www.sclera.be` als Quelle zu nennen. | sclera.be/en/picto/copyright |
| METACOM | Kostenpflichtig: Verkauf als Lizenz («Persönliche Lizenz» oder «Pro-Lizenz») der Software METACOM 9 Desktop. Weitergabe der Symbole regeln die Nutzungsbedingungen im Handbuch, die ich nicht lesen konnte (siehe Ungeprüftes). | metacom-symbole.de/bestellung/lizenzvarianten.html, nutzungsbedingungen.html |
| Global Symbols | Keine eigene Symbolsammlung, sondern ein Verzeichnis vieler Sets mit verschiedenen Lizenzen. Zitat: «some other symbol sets come with slightly different licences». Die freien Sets daraus, die Davids Liste nennt (Mulberry, OpenMoji), sind schon von der Originalquelle eingebaut. | globalsymbols.com/about; globalsymbols.com/about/terms-and-conditions (Hinweis zu Set-Lizenzen) |

## Ungeprüftes

- **Anzeige im echten Werkzeug nicht getestet.** Geprüft nur mit macOS QuickLook (`qlmanage`) und Parsern. Offen: ob der Kern `vb` je Eintrag, die 0-basierte `teilNummer` und die Länge von `w` (bei Emojis bis 340 Zeichen) wie gedacht liest.
- **Sicht-Stichprobe**: 10 zufällige Einträge je Paket (Seed fest) plus 14 gezielte Sonderfälle (Verlauf, Filter, Schriftersatz, Mehrfach-Ebenen) als Bild angesehen; alle stimmen. Die übrigen Einträge wurden nur maschinell geprüft (Parsen, Verweise, Rundungsfehler der Pfade höchstens 0,5 Rasterschritte gegen das Original an je 150 Dateien). Mulberry mit ganzen Zahlen: bei 900 Pixeln nicht vom Original zu unterscheiden (verglichen am Symbol `arrest, to`); bei grossem PNG-Export (1024 Pixel und mehr) können dünne Linien minimal rauer sein. Nur ein Symbol direkt verglichen.
- **Share-Alike (Mulberry, OpenMoji, CC BY-SA 4.0)**: Ob ein Dokument oder eine Folie von David, in die ein Symbol eingefügt wird, selbst unter CC BY-SA fällt, habe ich nicht rechtlich bewertet. Die Quellenzeile (`nennung`) ist gesetzt, aber ob sie genügt, ist Davids Entscheid.
- **emojibase-data und CLDR**: Das Paket nennt CLDR in seiner `LICENSE` nicht. Die Unicode License v3 (von unicode.org/license.txt) liegt nur vorsorglich bei, weil der Auftrag die Daten als CLDR-Herkunft beschreibt.
- **METACOM-Nutzungsbedingungen** (im Handbuch der Software) nicht gelesen: nur die Preis- und Lizenzseite. Das Ergebnis «kostenpflichtig» steht fest, der genaue Wortlaut der Weitergabe nicht.
- **Global Symbols**: `globalsymbols.com` lieferte per Skript eine Schutzseite («Just a moment…», HTTP 403). Ich habe die Seiten im Browserfenster normal geladen und gelesen, nichts umgangen. Lizenzen der einzelnen Sets ausser ARASAAC, Mulberry und OpenMoji habe ich nicht geprüft.
- Nicht geprüft: ob die neueren Emojis von Unicode 17/18 (emojibase 18 gegen OpenMoji 17) in allen Paketen vorkommen. Fehlende Zuordnungen stehen als «ohne deutsche Daten» oben.

## Dateien

- Ergebnis: `P/material/{mulberry-01…08,openmoji-01…05,fluent-01…02,twemoji-01…02}.json`, `P/material/{mulberry,openmoji,fluent,twemoji}.index.json`, `P/material/lizenzen/{mulberry,openmoji,fluent,twemoji}.txt`
- Teilstück: `P/material-bau/verzeichnis/piktogramme.json`
- Skripte (`P/material-bau/werkzeug/`): `pikto_lib.py` (Säubern, Pfade), `pikto_saeubern.py` (Stufe 1, schreibt `roh/<paket>/zwischen.json`), `pikto_bauen.py` (Stufe 2: Teile, Index, Verzeichnis), `pikto_pruefen.py` (Pflichtprüfung, schreibt die Stichprobe), `pikto_blatt.py`, `pikto_erkunden.py`, `pikto_test.py`, `pikto_pfadtest.py`
- Stichproben: `P/material-bau/roh/<paket>/stichprobe/` (10 SVG, Sonderfälle `sonder_*`, `_uebersicht.png`)
- Downloads: `P/material-bau/roh/{mulberry,openmoji,emojibase,fluent,twemoji,noto}/`, Lizenzseiten der Punkt-4-Pakete in `roh/lizenzpruefung/`
- Neu bauen: `python3 -I pikto_saeubern.py <paket>` dann `python3 -I pikto_bauen.py mulberry openmoji fluent twemoji`, dann `python3 -I pikto_pruefen.py`.
