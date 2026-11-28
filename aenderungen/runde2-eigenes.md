# Runde 2, Paket «eigenes»: Fotos, Illustrationen, Icons aus BFS/lernende-app/inhalte

Stand 28.11.2026. Quelle nur gelesen, nichts im Ordner BFS verändert. Gemessen mit `eigenes_pruefen.py` (Ausgabe unten).

## Zahlen (gemessen)
| | Anzahl |
|---|---|
| Bilddateien in den vier Bildordnern (jpg, webp, png) | 439 (bilder 137, bilder-gemini 263, grafiken 19 + 2 png, lernweg-2.05 20; die SVG kommen dazu: 50) |
| Verschiedene Inhalte (Hash) | 177 |
| Mehrfach vorkommende Dateien (gleicher Inhalt) | 262 |
| Einträge `eigene-fotos` | 158 |
| Einträge `eigene-illustrationen` | 19 (14 Illustrationen, 3 verworfene, 2 Muster-Vorschauen) |
| Einträge `eigene-icons` | 49 |
| Einträge `eigene-logo` | 1 (viertes Paket, siehe unten) |
| Bilddateien in `material/eigene/` | 177 Dateien, 19,0 MB (Grenzen 200 Dateien / 25 MB: eingehalten) |

Doppelte: `bilder-gemini/` (130 im Hauptordner, 53 in gemini-benannt, 75 in gemini-eingang) ist bis auf 2 verworfene Bilder in gemini-eingang/verworfen inhaltsgleich mit `bilder/`. Die 3 Dateien in gemini-vorlagen sind inhaltsgleich mit LS 1.04 Titel, LS 1.02 Thema 2 und LS 2.11 Thema 1. `bilder/muster/ls104_titel_v2.jpg` ist inhaltsgleich mit LS 1.04 Titel. Diese vier Fälle liegen **einmal** im Paket (in der LS-Kategorie) und tragen im Namen den Zusatz «zugleich Gemini-Vorlage N» bzw. «auch als Muster abgelegt» und die Suchwörter `vorlage` bzw. `muster`. Eine eigene Kategorie «Vorlagen» gibt es deshalb nicht: Sie wäre leer, weil es dort kein inhaltlich eigenes Bild gibt.

## Pakete und Kategorien
**eigene-fotos** (Reiter fotos, art bild), 158 Einträge, 6 Teile (417 KB, 1114 KB, 274 KB, 169 KB, 65 KB, 118 KB; je höchstens 3 MB) und Suchdatei `material/eigene-fotos.index.json`. In der Suchdatei ist die Teilnummer die **Position in der Liste `teile`, bei 0 beginnend** (nicht die Zahl im Dateinamen).
- Titelbilder 26 (flach; LS 1.01 bis 2.18)
- Themenbilder 78 (Thema 1 bis 3 je Lernsituation, 26 mal 3; nach Dateiname gezählt, die Angabe `art` in bilder.json unterscheidet nur thema1/thema2/thema3/thema)
- Kachelbilder 26
- Lernweg 2.05: Vorschau 14 (Bilder der Lernweg-Vorschau: Illustrationen, 3 Seiten eines Meldeformulars, 3 Videostandbilder, Titelblatt als Hochformat; gesehen)
- Lernweg 2.05: Pilot 6 (Bilder der Folien Teil 1 und 2; gesehen)
- Entwürfe und Verworfenes 8 (5 aus bilder/muster, 1 aus bilder/verworfen, 2 aus gemini-eingang/verworfen; gesehen)

Der Ordner `bilder/fortschritt` enthält nur 8 jsonl-Protokolle, keine Bilder. Er kommt nicht ins Paket (siehe Text-Ordner unten).

**eigene-illustrationen** (Reiter illustrationen, art bild), 19 Einträge, eine Datei 243 KB. Kategorien: Kopfbilder 6, Leere Zustände und Abschluss 6, Anmeldung und Heute 2, Entwürfe und Verworfenes 5 (3 verworfene Fassungen, 2 Muster-Vorschauen, PNG 199 Pixel breit, unverändert). `sips` liest webp (gemessen). Die 17 webp (14 + 3 verworfene) sind als JPG (Qualität 90) umgewandelt, Masse unverändert (1200 mal 897 bzw. 675, geprüft). Grund für JPG statt PNG: webp hat keinen Alphakanal (gemessen mit `sips -g hasAlpha`: no), PNG wäre rund 12 Mal grösser (anmeldung: 636 KB PNG gegen 51 KB webp).

**eigene-icons** (Reiter icons, art linie), 49 Einträge. Kategorien: Aktionen 14, Lernen und Unterricht 20, Rückmeldung und Hinweise 6, Ansicht und Einstellungen 9. `vb` = `0 0 24 24`, `wurzel` = `fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"` (bei allen 49 identisch, geprüft; stimmt mit EINBAU.md überein). `s` ist das Innenleben, unverändert (Quellen enthalten kein script, style, on-Attribut oder href; Prüfung bestanden). Die Quelle hat 50 SVG; **`logo.svg` ist 100 mal 100, mehrfarbig mit Verlauf** und passt nicht zu art `linie`. Es steht deshalb als eigenes viertes Paket **eigene-logo** (reiter icons, art farbe, vb `0 0 100 100`). Dort habe ich die Klassen `lg-ring-a` usw. entfernt (waren Animationsanker der App). Das ist eine Abweichung von den «drei Einträgen» im Auftrag; sonst hätte ein Icon gefehlt.

## Verzeichnis und Lizenz
`material-bau/verzeichnis/eigenes.json` (4 Einträge), `material/lizenzen/eigenes.txt`. urheber «David Basic (eigenes Material)», lizenz «eigenes Material», nennung null, quelle «Ordner BFS/lernende-app/inhalte». `beleg` wörtlich aus bilder.json (Feld stand): «Nutzungsrechte Canva und Gemini offen»; aus grafiken.json: «Canva KI (generate-image)» (Illustrationen) und «selbst gezeichnet (SVG, currentColor)» (Icons); aus EINBAU.md der Absatz zu den Canva-KI-Nutzungsrechten. Die Lizenzdatei nennt zusätzlich, was **nicht belegt** ist: zehn Icons ohne Eintrag in grafiken.json (auge, foto, logo, mikrofon, quiz, schliessen, spiel, stand, tabelle, weg), keine Herkunft für Lernweg- und Muster-Bilder, und dass die Meldeformular-Seiten (Kopfzeile: Kindes- und Erwachsenenschutzbehörde Basel-Stadt) in den Dateien ohne Rechtehinweis sind.

## Text-Ordner (nicht eingebaut)
- **karten/** (63 Dateien, 1,5 MB): `karten/` 53 JSON (je LS und Fachrichtung, z. B. `1.01_Kind.json`), insgesamt 1039 Karteikarten mit `vorne`, `hinten`, `lz`. Beispiel: vorne «Eine Bekannte fragt Sie, warum Ihr Beruf für die Gesellschaft wichtig ist. Welche Beiträge nennen Sie?», hinten «Die Fachperson Betreuung unterstützt eine ganzheitliche Entwicklung…». Dazu `befunde/` (3 JSON), `quizlet/` (4 txt im Quizlet-Format), `karten_einspielen.sql`, 2 Python-Skripte. Geeignet als Text-Baustein «Karteikarten».
- **material/** (57 Dateien, 2,2 MB): `material/` 26 JSON (je LS, z. B. `1.04.json`) mit `selbsttest` (10 Fragen je Fachrichtung, Typen auswahl, wahrfalsch, luecke, zuordnen, reihenfolge, freitext), `quiz`, `faelle`, `begriffe`, `lernweg`; `quellen/` 26 txt. Beispiel Begriff: «Partizipation: Oberbegriff für Formen des Einbezogenseins in eine Lebenssituation…». **Achtung:** `quellen/*.txt` sind laut ANLEITUNG.md der Text der Careum-Zusammenfassungen, also Fremdtext, nicht für Weitergabe geprüft.
- **denkraum-material/** (182 Dateien, 7,8 MB): 136 JSON, 40 md, 5 py, 1 png. Unterordner Karteikarten, Selbsttests, Lernbegleiter, Begriffe, Einfache Fassungen, Lernweg-Vorschläge; `Freigegeben für App/` enthält 99 Karteikarten-Übungen, 82 Selbsttest-Übungen (offene Fragen, Repetitionssets), 212 Lernbegleiter-Übungen. Beispiel Karteikarte: vorne «Bei wem dürfen Daten über eine betreute Person beschafft werden?», hinten «Bei der betroffenen Person selbst, bei ihrer gesetzlich…». Dazu viele Arbeitsstands-md (kein Lernstoff).
- **lernbegleiter/** (18 Dateien, 1,8 MB): 6 Ordner (LS 1.04 MmB, 1.05 MmB, 1.06 Kind/MmB, 1.07 MmB, 2.04 Kind), je `inhalt.json`, ein md und `Prüfunterlagen.zip` (6 zip mit Änderungsprotokollen). Beispiel: Gruppen «Planung und Aktivität», «In sechs Schritten planen» mit Lernzielen L1 bis L6.
- **pruefungstrainer/** (2 Dateien, 84 KB): ein HTML (Prüfungstrainer LS 1.02 und 1.03) und seine md-Fassung mit Aufbau, Wortlauten, Lösungen, Rückmeldungen.
Entscheid für David: Karteikarten und Begriffe wären die naheliegenden Text-Bausteine.

## Ungeprüft
- Darstellung im echten Werkzeug (Kern liest die Pakete noch nicht), Farbwirkung der Icons, Rendern von 10 Icons als PNG (Quelltext gelesen, nicht gerendert).
- Namen der Bilder: «sprechende» Namen stammen aus gemini-benannt (53 Stück); die übrigen aus dem alt-Text gekürzt. Kleinschreibung und Umlaute der Namen von mir gesetzt, nicht alle gegen das Bild geprüft.
- Alt-Texte der 8 Entwürfe, 20 Lernweg-Bilder und 5 Muster/verworfenen Illustrationen habe ich nach Ansehen selbst geschrieben (nicht von David).
- Die 50 SVG: Stichprobe 3 Dateien gelesen, übrige nur maschinell geprüft.
- Suchwörter automatisch aus alt-Text; Umlaute zusätzlich in ASCII-Form.

## Ausgabe der Prüfung (`python3 -I material-bau/werkzeug/eigenes_pruefen.py`)
```
Verzeichniseinträge: ['eigene-fotos', 'eigene-illustrationen', 'eigene-icons', 'eigene-logo']
eigene-fotos            158 Einträge, 6 Teil(e), 2.16 MB Daten, Index: material/eigene-fotos.index.json
   Kategorien: {'Titelbilder': 26, 'Themenbilder': 78, 'Kachelbilder': 26, 'Lernweg 2.05: Vorschau': 14, 'Lernweg 2.05: Pilot': 6, 'Entwürfe und Verworfenes': 8}
eigene-illustrationen    19 Einträge, 1 Teil(e), 0.24 MB Daten, Index: None
   Kategorien: {'Anmeldung und Heute': 2, 'Leere Zustände und Abschluss': 6, 'Kopfbilder': 6, 'Entwürfe und Verworfenes': 5}
eigene-icons             49 Einträge, 1 Teil(e), 0.01 MB Daten, Index: None
   Kategorien: {'Aktionen': 14, 'Lernen und Unterricht': 20, 'Rückmeldung und Hinweise': 6, 'Ansicht und Einstellungen': 9}
eigene-logo               1 Einträge, 1 Teil(e), 0.00 MB Daten, Index: None
   Kategorien: {'Logo': 1}
Bilddateien im Paket: 177 (19.0 MB); Grenze 200 Dateien / 25 MB
Quelldateien (Bild): 439, davon verschiedene Inhalte: 177, Doppelte (Mehrfachvorkommen): 262
Quelldateien ohne Gegenstück im Paket: 0
SVG-Quellen: 50, im Paket: 50
Icons: vb=0 0 24 24 wurzel=fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
Ergebnis: ALLES IN ORDNUNG
```

## Dateien
- Skripte: `material-bau/werkzeug/eigenes_bauen.py`, `eigenes_pruefen.py`, Zwischenstände `eigenes_inventar.json` (alle 439 Dateien mit Hash), `eigenes_zahlen.json`.
- Ergebnis: `material/eigene-fotos-01…06.json`, `eigene-fotos.index.json`, `eigene-illustrationen.json`, `eigene-icons.json`, `eigene-logo.json`, `material/eigene/` (177 Bilder), `material/lizenzen/eigenes.txt`, `material-bau/verzeichnis/eigenes.json`.
