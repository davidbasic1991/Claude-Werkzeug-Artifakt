# Runde 2, Paket «beigaben»: Farben, Web-Plattformen, Wörterbuch

Stand 28.11.2026. Dateien: `material/farben.json` (67 KB), `material/web.json` (10 KB), `material/woerter-de-en.json` (125 KB), `material/lizenzen/farben-*.txt` (8 Texte). Skripte: `material-bau/werkzeug/beigaben_farben.py`, `beigaben_web.py`, `beigaben_web_pruefen.sh`, `beigaben_web_urls.txt`, `beigaben_woerter.py` und `woerter/*.txt` (Quelltext des Wörterbuchs). Downloads: `material-bau/roh/beigaben/`.

## 1. Farben (farben.json)
Gemessen: 8 Paletten, 1573 Farben, alle Hexwerte `#RRGGBB` (mit `python3 -I` geprüft), keine doppelten Namen je Gruppe.

| Palette | Quelle und Fassung (gelesen) | Lizenz | Anzahl |
|---|---|---|---|
| FaBe Basix | Davids Töne, eigenes Material | eigen | 8 |
| Open Color | npm open-color 1.9.1, open-color.json | MIT (LICENSE im Paket) | 132 (13 Familien à 10 + Schwarz/Weiss) |
| Radix Colors hell | npm @radix-ui/colors 3.0.0, sRGB-Block der `*.css` | MIT | 372 (31 Skalen à 12) |
| Radix Colors dunkel | dieselbe Fassung, `*-dark.css`; Datei 67 KB gesamt, unter 400 KB | MIT | 372 |
| Tailwind Colors | npm tailwindcss 4.3.5, theme.css (oklch) | MIT | 288 (26 Familien à 11 + Schwarz/Weiss) |
| ColorBrewer | GitHub axismaps/colorbrewer, Commit 7d135fc (03.05.2021), colorbrewer_schemes.js | Apache-2.0 | 335 (35 Schemata, je grösste Stufenzahl) |
| Paul Tol | PyPI tol-colors 2.2.0, sdist, colors.json | BSD-3-Clause | 58 (bright, high-contrast, vibrant, muted, medium-contrast, light; zusätzlich pale und dark) |
| Okabe-Ito | jfly.uni-koeln.de/color | keine ausdrückliche Lizenz | 8 |

Ergänzungen gegenüber dem Auftrag, bewusst und sichtbar: Paul Tol enthält zusätzlich die Sätze pale und dark; Radix enthält 31 Skalen (inkl. Metall- und Grautöne); «Schwarz und Weiss» als eigene Gruppe bei Open Color und Tailwind.

**Tailwind-Umrechnung:** oklch nach linearem sRGB über die Matrizen von Björn Ottosson, danach sRGB-Gamma. Werte ausserhalb von sRGB werden je Kanal auf 0..255 begrenzt. Gegenprobe an 5 Werten (stimmen alle): red-500 `#FB2C36`, blue-500 `#2B7FFF`, slate-900 `#0F172B`, gray-500 `#6A7282`, emerald-500 `#00BC7D`. **Einschränkung:** Die Vergleichswerte kenne ich aus der Tailwind-Dokumentation aus dem Gedächtnis; ich habe sie nicht maschinell von dort abgerufen. Ein erster Versuch mit Chroma-Kappung statt Begrenzung wich bei blue-500 und emerald-500 ab und wurde verworfen.

**Okabe-Ito:** Die Seite nennt die Hexwerte nicht als Text. Die RGB-Werte (0-255) stehen in der Abbildung `image/pallete.jpg` der offiziellen Seite; ich habe sie dort abgelesen (gelesen, nicht gemessen am Pixel) und umgerechnet: schwarz 0,0,0; orange 230,159,0; himmelblau 86,180,233; bläulich grün 0,158,115; gelb 240,228,66; blau 0,114,178; zinnober 213,94,0; rötlich purpur 204,121,167. **Befund Lizenz:** keine ausdrückliche Lizenz. Auf der Seite steht «Please feel free to use these items for your classes and seminars», verbunden mit der Bitte, Masataka Okabe und Kei Ito zu nennen. Eingebaut mit Quellenangabe (`nennung`). Das ist keine Rechtsberatung.

**ColorBrewer:** Pflicht aus `export/LICENSE.txt` Ziffer 2 als `nennung` gesetzt, Wortlaut «This product includes color specifications and designs developed by Cynthia Brewer (http://colorbrewer.org/).» Ziffer 4/5: Der Name «ColorBrewer» darf nicht für Werbung oder im Namen eines abgeleiteten Produkts stehen. Die Palette heisst deshalb «ColorBrewer-Schemata» und der Name ist nur Quellenangabe. Das Repo gibt zwei Lizenztexte an (LICENCE.txt, Apache-2.0 Volltext; export/LICENSE.txt, Apache-Style mit Dankesformel); beide liegen in `farben-colorbrewer.txt`.

**Paul Tol:** Das PyPI-Paket packt Tols Arbeit (Autoren der Lizenzzeile: Paul Tol, Clément Haëck). Die BSD-Klausel verlangt den Lizenztext bei Weitergabe; der liegt bei.

**Nicht eingebaut (Lizenzlage selbst nachgelesen, 28.11.2026):**
- Coolors: Nutzungsbedingungen `https://coolors.co/terms-of-service`. Palettenverwendung für eigene Produkte erlaubt, aber «You may not … parse, stockpile, download beyond reasonable» und «not include our palettes on stock image websites, in design templates, or in design template creators or applications». Ein Mitliefern als Datenbestand im Werkzeug fällt darunter. Nicht eingebaut.
- Color Hunt: Terms of Service `https://colorhunt.co/terms` enthalten keine Lizenz oder Erlaubnis für Palettenwerte (nur Haftung, Kündigung, Änderungen). Ohne Erlaubnis nicht eingebaut.
- Colormind: `http://colormind.io/api-access/`: «The API is free for personal and non-commercial use». Ausserdem ist es eine Live-Schnittstelle, die das Artifact nicht abfragen darf. Nicht eingebaut.
- The Color API: `https://www.thecolorapi.com/docs` nennt keine Lizenz; Live-Schnittstelle, vom Artifact aus gesperrt. Nicht eingebaut.

## 2. Web-Plattformen (web.json)
30 Plattformen: alle 18 Foto- und Bildplattformen, 7 für Grafik/Diagramme (Servier Medical Art, Bioicons, Our World in Data, Bundesamt für Statistik, Openclipart, FreeSVG, SVG Repo), 3 Karten (swisstopo, OpenStreetMap, Natural Earth), 2 Ton (Incompetech, Freesound). Feld `hinweisKinder` oben gesetzt. `stufe`: frei 11, pruefen 19.

**Wichtig zu `lizenz` und `hinweis`:** Diese Sätze sind kurz und aus allgemein bekannten Bedingungen der Seiten formuliert; ich habe die Nutzungsbedingungen **nicht** von jeder Seite gelesen (viele sperren Skripte). Gelesen habe ich nur EDUimages (`https://images.all4ed.org/license/`: CC BY-NC 4.0, nur nicht kommerziell, Bildnachweis, Model Release vorhanden). Wo ich unsicher war (Kaboompics, Gratisography), steht `pruefen`. Davids Liste habe ich nicht gesehen, nur seine Beispiele; die Einstufung ist vorsichtig (frei nur bei CC0/Gemeinfrei und den bekannten Foto-Lizenzen).

**Befunde zu Adressen:**
- EDUimages: Die Domain `eduimages.ch` existiert nicht (Host nicht auflösbar). Gemeint ist EDUimages by All4Ed (USA, Schulfotos); Suche `https://images.all4ed.org/?s={q}` (aus dem Suchformular der Seite gelesen).
- Bundesamt für Statistik: `www.bfs.admin.ch/bfs/de/home/suche.html` liefert 404; die Seite ist nach `statistik.admin.ch` umgezogen, Suche `https://statistik.admin.ch/de/search?keys={q}` (Feldname `keys` aus dem Formular gelesen).
- ETH E-Pics, Staatsarchiv Basel-Stadt (Digitaler Lesesaal dls.staatsarchiv.bs.ch, 403) und National Gallery of Art (403) haben keine mir bekannte oder prüfbare Such-Adresse. Bei ihnen ist `suche` gleich `start` (ohne `{q}`); das Werkzeug soll dort nur den Link öffnen und sagen: Suchwort dort eingeben. Dasselbe bei Incompetech (keine Suche per Adresse). Das sind die 4 Einträge ohne `{q}`.
- Rijksmuseum: Die deutsche Form `/de/suche` und `/de/search` gaben 404; `https://www.rijksmuseum.nl/en/search?q={q}` gibt 200.

**Statuscodes** (curl -sL, Mac-Safari-Kennung, Suche mit «haus» / Startseite):

| id | Suche | Start | Befund |
|---|---|---|---|
| pexels | 403 | 403 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| pixabay | 403 | 403 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| unsplash | 401 | 401 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| commons | 200 | 200 | geprüft |
| openverse | 403 | 403 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| epics | 200 | 200 | geprüft |
| staatsarchiv-bs | 403 | 403 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| rijksmuseum | 200 | 200 | geprüft |
| met | 429 | 429 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| loc | 403 | 200 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| europeana | 200 | 200 | geprüft |
| eduimages | 200 | 200 | geprüft |
| stocksnap | 403 | 403 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| kaboompics | 403 | 403 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| smithsonian | 403 | 403 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| aic | 403 | 200 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| nga | 403 | 403 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| gratisography | 200 | 200 | geprüft |
| servier | 200 | 200 | geprüft |
| bioicons | 200 | 200 | geprüft |
| owid | 200 | 200 | geprüft |
| bfs | 200 | 200 | geprüft |
| openclipart | 200 | 200 | geprüft |
| freesvg | 200 | 200 | geprüft |
| svgrepo | 429 | 200 | nicht maschinell prüfbar (Skriptsperre oder Begrenzung), Adresse nach öffentlich dokumentierter Form gebildet |
| swisstopo | 200 | 200 | geprüft |
| osm | 200 | 200 | geprüft |
| naturalearth | 200 | 200 | geprüft |
| incompetech | 200 | 200 | geprüft |
| freesound | 200 | 200 | geprüft |

Bei 200 ist nur die Erreichbarkeit der Seite belegt; ob die Suche das Wort dort tatsächlich auswertet, lässt sich ohne Browser nicht sicher sagen.

## 3. Wörterbuch (woerter-de-en.json)
Gemessen: **3265 Schlüssel**, davon 2907 verschiedene deutsche Wörter (der Rest sind ae/oe/ue-Schreibungen der Umlautwörter), 125 KB, keine leeren Werte, keine doppelten Schlüssel. 2347 Quellzeilen in `woerter/*.txt`, geordnet nach den 40 Feldern des Auftrags (Alltag bis Bedienoberfläche), mit Mehrzahlen und häufigen Verben. Ergänzungen laufen über `04-ergaenzungen.txt`.

**Trefferquote gegen echte Daten:** `npm pack lucide-static` ergab Version 1.82.0 (2124 Icons in tags.json, 5542 verschiedene Wörter aus Namen und Tags; nichts ausgeführt).
- Vor Nachbesserung: 3075 von 3184 Schlüsseln = **96,6 %** haben mindestens ein englisches Wort als Icon-Name oder Tag.
- Nach Nachbesserung (Ergänzungen mit Wörtern, die in Lucide vorkommen): 3240 von 3265 = **99,2 %**. Diese Zahl ist teilweise «nachgebessert»; die ehrliche Zahl ist die erste.
- Umgekehrt: 2118 von 2124 Lucide-Icons sind über mindestens ein englisches Wort des Wörterbuchs erreichbar.
- Beobachtung: Lucide 1.82.0 enthält keine Gesichts- und Tier-Icons wie smile, frown, monkey, hair (in tags.json fehlen sie). Gefühle und Tiere finden deshalb in Lucide wenig; sie sind für Emoji-, Piktogramm- und Figurenpakete gedacht. Gegen diese Pakete wurde nicht gemessen.

**Einschränkung:** Das Wörterbuch ist von mir geschrieben, nicht aus einer Quelle übernommen. Es ist nicht gegen Tabler, Phosphor, Material usw. gemessen. Die Leitung kann mit denselben Skripten gegen weitere Pakete messen (`beigaben_woerter.py`, Pfad zu einer anderen tags.json).

## Offen
Nichts weggelassen. Nicht maschinell prüfbar sind die Such-Adressen mit Statuscode 401/403/429 (Tabelle oben) und die Vergleichswerte der Tailwind-Gegenprobe (aus dem Gedächtnis).
