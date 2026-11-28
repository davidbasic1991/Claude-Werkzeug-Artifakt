# Runde 2: Icon-Pakete (Reiter `icons`)

Stand 28.11.2026. Skripte: `material-bau/werkzeug/icons_bauen.py` (baut), `icons_pruefen.py` (prüft, schreibt Stichproben). Teilstück fürs Verzeichnis: `material-bau/verzeichnis/icons.json` (17 Einträge). Lizenztexte: `material/lizenzen/<paket>.txt` (8 Dateien, aus dem jeweiligen npm-Paket kopiert). Heruntergeladen nur von `registry.npmjs.org` (`npm pack`, entpackt mit `tar`, nichts ausgeführt) und, für Lucide-Kategorien, `codeload.github.com/lucide-icons/lucide` (Tag 1.82.0, nur `icons/*.json` entpackt).

## Ergebnis je Paket (gemessen mit `icons_pruefen.py`, alle JSON geladen)

| Eintrag (id) | Fassung | Icons | Dateien (inkl. Index) | Grösse | Lizenz | Beleg (gelesen) |
|---|---|---|---|---|---|---|
| Lucide (`lucide`) | 1.82.0 | 2124 | 1 | 0,90 MB | ISC | LICENSE in lucide-static@1.82.0 |
| Health Icons Linie (`healthicons-outline`) | 3.1.0 | 776 | 2 | 1,76 MB | CC0 1.0 | LICENSE in healthicons@3.1.0: Icons CC0, nur Website-Code MIT |
| Health Icons gefüllt (`healthicons-filled`) | 3.1.0 | 776 | 1 | 1,26 MB | CC0 1.0 | wie oben |
| Tabler Linie (`tabler-outline`) | 3.53.0 | 5509 | 3 | 2,73 MB | MIT | LICENSE in @tabler/icons@3.53.0 |
| Tabler gefüllt (`tabler-filled`) | 3.53.0 | 1054 | 1 | 0,59 MB | MIT | wie oben |
| Phosphor regular/fill/bold/light/thin/duotone (`phosphor-<gewicht>`) | 2.1.1 | je 1512 (9072) | je 1 (6) | 0,78 bis 1,04 MB je Gewicht | MIT | LICENSE in @phosphor-icons/core@2.1.1 |
| Bootstrap Icons (`bootstrap-icons`) | 1.13.2 | 2078 | 1 | 1,08 MB | MIT | LICENSE in bootstrap-icons@1.13.2 |
| Heroicons Linie / gefüllt (`heroicons-outline`, `-solid`) | 2.2.0 | je 324 | je 1 | 0,12 / 0,18 MB | MIT | LICENSE in heroicons@2.2.0 |
| Material Symbols outlined (`material-outlined`) | 0.49.0 | 7890 | 4 (3 Teile + Index) | 4,36 MB | Apache-2.0 | LICENSE und `"license"` in @material-symbols/svg-400@0.49.0 |
| Material Symbols sharp (`material-sharp`) | 0.49.0 | 7890 | 3 (2 Teile + Index) | 3,87 MB | Apache-2.0 | wie oben |
| Font Awesome Free (`fontawesome`) | 7.3.1 | 2163 (solid 2001 minus Aliase, regular, Marken 609) | 3 (2 Teile + Index) | 2,34 MB | CC BY 4.0 (Icons) | LICENSE.txt in @fortawesome/fontawesome-free@7.3.1; `nennung` = «Icon: Font Awesome Free, CC BY 4.0» |

Summe: 39 980 Icons, 27 Datendateien + 8 Lizenzdateien = 35 Dateien (Grenze 60), 24 560 616 Bytes Daten (24,6 MB, Grenze 30 MB). Grösste Einzeldatei 1,90 MB (Grenze 3 MB). Verbotene Reste (`<script`, `onload=`, `on…=`, `foreignObject`, `href="http`, `xlink:href`, `<style`, `@import`, Kommentare, inkscape/sodipodi, `javascript:`): 0 Treffer in allen Einträgen. Doppelte ids: keine. Index und Teile stimmen überein (Prüfskript vergleicht jede Zeile).

## Datenvertrag: Entscheide im Rahmen des Vertrags
- Teile und Index: Pakete über 1,5 MB gesamt sind nach Kategorie in Teile `<id>-NN.json` (Ziel höchstens 1,9 MB) geschnitten, dazu `<id>.index.json`. **Die Teilnummer im Index ist 0-basiert** (Position in `teile`). Teil-Kopf hat `k` nur, wenn der Teil genau eine Kategorie hat.
- `vb` je Icon nur, wenn es vom Paket-Standard abweicht (nur Font Awesome: 9 verschiedene viewBox, Standard `0 0 512 512`).
- `wurzel` je Eintrag: Lucide/Tabler Linie `fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`; Heroicons Linie `fill="none" stroke-width="1.5" stroke="currentColor"` (Linienenden stehen je Pfad); alle gefüllten Sätze `fill="currentColor"`. Health Icons waren `fill="none"` mit `fill="currentColor"` an jedem Pfad; ich habe das in die Wurzel gehoben (776 + 776 Icons, vorher geprüft: jedes Element trug es). Bei Font Awesome und Material liegt `fill="currentColor"` ebenfalls in der Wurzel, nicht mehr je Pfad.
- `art`: Phosphor, Bootstrap, Material, Font Awesome und Health Icons zeichnen gefüllte Flächen, auch die «Linien»-Gewichte (Regular, Light …): Eintrag deshalb `flaeche`, nicht `linie`. Nur Lucide, Tabler Linie, Heroicons Linie sind echte Striche (`linie`).
- Suchwörter englisch (`sprache: "en"`). Quellen: Lucide tags.json plus Tags und Alias-Namen aus dem GitHub-Tarball; Tabler `icons.json`; Phosphor `dist/icons.d.ts` (Tags, Kategorien); Health Icons `meta-data.json` (Tags, `n` = Titel); Font Awesome `metadata/icons.yml` (Suchbegriffe, Alias-Namen) und `categories.yml` (Themenkategorien stehen in den Suchwörtern); Bootstrap, Heroicons, Material: nur der Name, in Wörter zerlegt (**diese Pakete enthalten keine Tags**).
- Kategorien (deutsch, übersetzt): Lucide (41, aus GitHub-Tarball, `$extends:` aufgelöst), Tabler (41), Phosphor (18, erste Kategorie), Health Icons (21). Bootstrap, Material: nur «Linie»/«Gefüllt» (aus Namensende `-fill`; Paket hat keine Kategorien). Heroicons: eine Kategorie «Alle» (keine Kategorien im Paket). Font Awesome: «Solid», «Regular», «Marken» (wie verlangt).

## Gesäubert
Entfernt: Kommentare (Font Awesome: 2883 Attributionskommentare), Tabler-Platzhalter `<path stroke="none" d="M0 0h24v24H0z"/>` (6563), Leerraum, `class`, `width`, `height`, `xmlns`, `data-slot`, `aria-hidden`. Zahlen mit 3 und mehr Nachkommastellen in allen Paketen auf 2 gerundet; wie viele Zahlen das je Paket waren, habe ich nicht gezählt (ungemessen). Feste Schwarztöne (`#000`, `black`) ersetzt: 0 Treffer (kein Paket hatte welche; alle nutzten schon `currentColor`). Prüfskript sucht trotzdem nach Farbwerten: keine gefunden. `fill="none"` der Wurzel ist erhalten (Lucide, Tabler Linie, Heroicons Linie; in den Stichproben als Striche sichtbar).

## Nicht eingebaut oder weggelassen (mit Begründung)

1. **Material Symbols «rounded»** (7890 Icons). Messwert: Alle drei Stile zusammen mit den übrigen Paketen ergaben 31 512 567 Bytes (30,05 MiB) gegen die Grenze von 30 MB. Nach dem Sparen (Namen aus den Suchwörtern, Leerraum, Wurzel statt je Pfad) lag rounded allein bei 6 432 840 Bytes, outlined 4 364 741, sharp 3 874 166; die Rundungsform hat viele Kurven mit zwei Nachkommastellen, deshalb grösser. Weggelassen wurde der grösste Stil. Die Rohdaten liegen in `material-bau/roh/material-symbols-svg-400/pkg/package/rounded/`; in `icons_bauen.py` steht die Zeile mit der Stilliste (`material()`), ergänzen genügt, falls David Grösse freigibt (dann müssten andere Sätze entfallen).
2. **Health Icons 24px-Reihe** (288 Icons): Laut `meta-data.json` (`formats: ["24px","48px"]`) sind es dieselben 288 Icons, die es auch als 48px gibt, nur auf kleinerem Raster. Als Dubletten nicht eingebaut.
3. **Heroicons 16 und 20** (mini/micro): Auftrag nannte «24 outline und 24 solid». Nicht eingebaut; liegen im entpackten Paket.
4. **Alias-Dateien**: Lucide enthält 313, Font Awesome 720 Alias-Dateien mit identischem Inhalt (Prüfskript vergleicht den gesäuberten Inhalt; 0 Abweichungen). Sie sind nicht als eigene Kacheln eingebaut; ihre Namen stehen in den Suchwörtern des Originals. Darum zählt Lucide 2124 statt 2437 Dateien, Font Awesome 2163 statt 2883.
5. **Simple Icons**: nicht eingebaut, nicht heruntergeladen. Grund: Auftrag (Davids Liste 🟡) und Markenrecht, da das Paket nur Markenlogos enthält. Den Lizenztext habe ich nicht gelesen.
6. **Font Awesome Pro, Duotone, Sharp**: nicht im Free-Paket enthalten. `svgs-full` (Raster 640) nicht verwendet; die Free-SVG aus `svgs/` entsprechen dem Auftrag.

## Markenlogos (eigene Kategorie «Marken»)
Tabler brand-*: 378 (outline), 35 (filled, nach Kategorie «Brand»). Font Awesome brands: 609. Zusätzlich, obwohl nicht verlangt, gleich behandelt: Phosphor Kategorie `brands` (78 je Gewicht) und Bootstrap (83 von Hand aus der Namensliste gewählt, Liste in `material-bau/roh/icons_bericht_stat.json`; kann Lücken haben). Lucide 1.82.0 enthält keine Markenlogos mehr. Klausel Font Awesome (LICENSE.txt, Abschnitt «Brand Icons»): «All brand icons are trademarks of their respective owners.» sowie die Bitte, Logos nur für die jeweilige Firma zu nutzen. Das gilt auch für die Marken-Kategorien der anderen Pakete. Das Werkzeug sollte beim Einfügen aus «Marken» einen Hinweis zeigen (liegt beim Kern).

## Hinweise für den Kern
- **Menge**: 39 980 Einträge über alle Pakete, die Annahme A2 (rund 25 000) ist überschritten. Pakete laden einzeln; mit «Alle Quellen» würde man alles laden. Vorschlag: «Alle Quellen» im Reiter `icons` nur über die `index.json` suchen und das Paket erst beim Anzeigen laden. Phosphor hat sechs Gewichte als eigene Einträge, dasselbe Icon erscheint dann sechsmal; besser als Voreinstellung nur Regular und Fill einschalten.
- Font Awesome: `nennung` setzen, sobald ein FA-Icon eingefügt wird (CC BY 4.0 verlangt Namensnennung). Die Lizenz bittet darum, die Attributionskommentare in den Dateien nicht zu entfernen; ich habe sie entfernt (Regeln verlangen es) und die Nennung über `nennung`, Verzeichnis und Lizenzdatei gesichert.
- Healthicons-Icons haben viewBox 48, Material `0 -960 960 960`, Phosphor 256, Bootstrap 16, Font Awesome je Icon verschieden: Grösse im Kern immer aus `vb` ableiten.

## Ungeprüft
- Stichproben: je Paket 10 zufällige Icons als volle SVG unter `material-bau/roh/<npm-ordner>/stichprobe/` (Seed 20261128); davon pro Paket 5 bis 6 als gerendertes Bild (qlmanage) angesehen: alle sichtbar und richtig, auch Duotone (Deckkraft) und Linien-Sätze (Striche, nicht gefüllt). Die übrigen 4 bis 5 je Paket nur durch das Prüfskript (keine verbotenen Reste), nicht als Bild.
- Nicht im Werkzeug selbst getestet (Laden, Einfügen als PNG, Färben).
- Bootstrap-Marken-Liste und die Übersetzung der Kategorien sind von Hand gemacht.
- Die erste Phosphor-Kategorie gilt als Hauptkategorie; weitere Kategorien stehen in den Suchwörtern.
- Lucide-Kategorien stammen nicht aus dem npm-Paket (dort fehlen sie), sondern aus dem GitHub-Tarball der gleichen Fassung 1.82.0.
- Lizenzen: nur die Texte in den Paketen gelesen, nicht die Webseiten. Rechtliche Wirkung (z. B. Apache NOTICE bei Material, CC-BY-Nennung in der Praxis) nicht geprüft.
- Andere Dateien in `material/` (eigene-*, farben, openpeeps usw.) stammen von anderen Paketen und sind nicht mitgezählt.
