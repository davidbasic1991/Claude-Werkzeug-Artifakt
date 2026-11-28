# Analyse B: Bedienung, Farbe, Kontrast, Barrierefreiheit, Didaktik

Stand 28.11.2026, Zweig `ma-analyse-b` (Basis main a2c32af), Auftrag `aenderungen/PROMPT-OPUS-B.md`. Nur gelesen und gemessen, am Programm nichts geändert.
Kennzeichnung: **gemessen** (Browser, gerechnet aus Pixeln oder Werten), **gelesen** (Code), **vermutet**. Befundmarken nach Auftrag: [TRÄGT], [NUR MOCKUP], [LÜCKE], [WIDERSPRUCH], [SYSTEMBRUCH], [GIBT ES NICHT].
Belege im Ordner: `fotos/` (21 Bildschirmfotos), `anhang/` (vollständige Ergebnisse der Subagenten mit Tabellen, Skriptnamen und Rohzahlen).

---

## Kurzfassung für David

1. **Am schwersten wiegt:** Im Lernpfad-Dossier landet die Seite «Lösung» bei den Lernenden, in der Vorschau und im PDF. Die Vorlage verspricht «nur Lehrperson», stellt das aber nicht ein. Kleine Korrektur, grosse Wirkung.
2. Farbe und Glas tragen im Grossen. 92 Stellen gemessen, 89 erfüllen den Kontrast. Drei kippen: ein Statusknopf ist fast unsichtbar (Sand auf Sand), Menüs über dem weissen Blatt sind knapp zu blass.
3. Gesperrte Knöpfe sagen nicht, **warum** sie gesperrt sind: Der Erklärtext wird im Menüband abgeschnitten und im Befehlsfeld nicht angezeigt. Für eine müde Lehrperson heisst das: «Es geht nicht, und ich weiss nicht weshalb.»
4. Mit der Tastatur kommt man überall hin, aber mühsam: 72 Tab-Drücke bis zum Blatt, kein Sprung zwischen den Bereichen (F6).
5. Gleiche Dinge heissen verschieden («Seiten verbinden» / «Hauptrahmen zu einem Textstrom verbinden», vier Bedeutungen von «Vorlage»). Das kostet am Abend Kraft.
6. Ein leeres Dokument warnt sofort «Gib dem Dokument einen Titel». Die Warnung kommt zur falschen Zeit.
7. Lernkontrolle, Plakat (A3), Punkte und Bewertung gibt es nicht. Lernziele, K-Stufen (K1–K5) und Zeitbedarf gibt es teilweise.
8. Die Prüfregeln vor dem Export laufen standardmässig nicht mit und melden in Kürzeln («O Teil 1, A1, Schritt 2»).
9. Fünf Vorschläge stehen in Etappe 4, die ersten drei sind klein bis mittel und messbar.
10. Wichtig zur Einordnung: In `STAND.md` (Zeile 6) ist Analyse B **Mitarbeiter 2** zugeteilt; ich bin Mitarbeiter 1 und habe B auf deinen ausdrücklichen Auftrag gemacht. Bitte klären, ob B doppelt läuft.

---

## 0. Durchführung und Abweichungen

- **Subagenten wirklich gestartet** (alle parallel): Sonnet-B1 Farbe/Glas/Kontrast, Sonnet-B2 Tastatur/Fokus/Klickziele, Sonnet-B3 Didaktik/Sichten/Texte, Haiku-B1 Scanner (Kontrast, Schriftgrössen, ARIA im Code), Haiku-B2 Befehlstitel und Band-Texte, dazu ein Sonnet-Subagent für die Recherche der Nutzerwünsche. Ergebnisse vollständig in `anhang/`.
- **Von mir nachgeprüft** (je Stichprobe selbst gelesen oder gemessen): B1 Befund 1 (CSS-Kaskade gelesen, Foto angesehen, Kontraste der Markenfarben selbst nachgerechnet: Gold/Weiss 2,57, Mittelbraun/Hell 4,06), B2 Befund 1 (`overflow:hidden` in `31b-band-office.css:29` gelesen, Foto ohne Tooltip angesehen, `data-tipp` in `14d-band-zeichner.js:420` gelesen), B3 Befund 1 und 2 (Lösungstext in den exportierten PDFs selbst mit `pdftotext` gezählt; `59-lp-einfuegen.js:437` gelesen), Haiku-B1 (undefinierte Variable `--flaeche` in `13f-ebenen.css:16`, Mittelbraun-Schrift `59-lp-zeichner.css:44/53`, Schieberegler ohne Zahlenfeld), Haiku-B2 (Namenspaare «Seiten verbinden», «&» statt «und»). Alles andere ist Befund der Subagenten, im Anhang mit ihren Belegen.
- **Eigener Rundgang** (gemessen, echte Klicks und Tasten): Start, «Neues Dokument», leeres Dokument, ⌘K «Plakat»/«A3», Tippen und Rückgängig, 860/760 px, Dokument mit 60 Seiten, Export.
- **Abweichung Browser:** Diese Sitzung läuft in der Cloud. Den eingebauten Browser gibt es hier nicht; geprüft wurde mit Chromium ohne Fenster (Playwright), mit Sperre, sodass immer nur ein Lauf gleichzeitig arbeitet. `werkzeuge/testserver.sh` braucht rsync, das fehlt; die Ports 8871–8875 liefen über `python3 -I -m http.server`.
- **Abweichung Ruhe-Modus (gelesen, B1):** `03-glas.js:27` setzt bei automatisierten Browsern `html.lw-ruhig`. Alle Messungen zeigen deshalb den ruhigen Modus; volle Bewegung nur mit `?glas=voll`. Kontraste der Glasflächen sind dadurch eher günstig gemessen.
- **Abweichung Recherche:** Die Foren von Microsoft und Adobe sind im Netz dieser Sitzung gesperrt. Alle Nutzerwünsche stammen aus Suchtreffern (Titel und Kurzauszug), keine Seite wurde geöffnet.
- **Lernpfad mit Design-CSS** liegt nicht im Repository (bekannt seit Runde 2); Lernpfad-Messungen zeigen Inhalt und Logik, nicht das endgültige Aussehen.
- **Abgleich mit Opus A:** Zum Zeitpunkt des Berichts lag kein Bericht von Opus A vor (kein Zweig `ma-analyse-a`, kein Ordner `aenderungen/analyse-a/`). Die Dateien meiner Vorschläge stehen in der Vorschlagsliste, damit beim Bauen keine Datei doppelt belegt wird.

---

## Etappe 1: Bedienung, Farbe, Kontrast, Barrierefreiheit (WCAG 2.2)

### 1.1 Visuelles System

- **Farbsystem [WIDERSPRUCH] (gelesen):** Die Oberfläche nutzt eigene Werte, nicht die FaBe-Basix-Referenz aus dem Auftrag: Sand `--sand-farbe:#E6D3B5` (`00-werte.css:28`) statt #DCD0C2, Nebentext `--text-3:#D6C2A3` (`00-werte.css:50`). Die Referenzfarben stehen nur im Lernpfad-Design (`59-lp-zeichner.css`) und in den Vorlagenpaketen. Kein Fehler an sich, aber zwei Paletten nebeneinander; wer weiterbaut, muss wissen, welche gilt.
- **Markenfarben-Sperren:** In der Oberfläche kein Verstoss (gelesen, Haiku-B1: 0 Stellen Graubraun als Schrift, 0 Stellen Weiss auf Gold). **Im Lernpfad-Design und in den Vorlagenpaketen [WIDERSPRUCH]:** Gold #C49A6C als Titel (`59-lp-zeichner.css:35`) 2,57:1 auf Weiss (selbst gerechnet), Mittelbraun #976B3F als 12-pt-Überschrift «Praxissituation» und «Titelhilfe» (`59-lp-zeichner.css:44, 53`) 4,06:1 auf Hell #F4EEE7, 4,68:1 auf Weiss (selbst gerechnet). Das ist Davids Design (fest); nur mit seinem Ja ändern.
- **Glas [SYSTEMBRUCH] (gemessen, B1):** In Ruhe 6 dauerhafte Weichzeichner-Flächen (Kopf, Band, Seitenleiste, Werkzeugleiste, Bereiche, Status), zusammen 43,8 % der Fläche, an keinem Punkt übereinander. Menü über Band oder Kopf und Befehlsfeld über Band stapeln aber **2 Ebenen** (14 px + 28 px Weichzeichner). Ziel «höchstens eine schwebende Glasebene» damit verfehlt. 22 `backdrop-filter`-Deklarationen im CSS (Haiku-B1).
- **Schrift [LÜCKE] (gelesen, Haiku-B1):** 8 feste Schriftgrössen unter 12 px (`13g-hilfslinien.css:27`, `31b-band-office.css:127`, `31c-katalog.css:29, 31`, `34-panel.css:84`, `60-kern.css:72`, `74-schreibhilfen.css:17`, `93-folien.css:17`), dazu Segmentschrift im Panel 11,5 px (gemessen, B1).
- **Raster und Abstände [TRÄGT] mit Ausnahme (gemessen):** Band, Seitenleiste und Bereiche halten gleiche Abstände (Fotos `fotos/r03-leeres-dokument.png`). Bei 760 px kürzt der Kopf den Pfad auf «Bi», bei 720×450 (200 %) verschwindet er; Kopf und Band belegen dann 41 % der Höhe (B1, `fotos/b1-f30-breite-720x450.png`).

### 1.2 Kontrasttabelle (gemessen, Auszug; vollständig 92 Zeilen in `anhang/B1-farbe-glas-kontrast.md`, Abschnitt 2)

Effektiver Hintergrund aus den Bildpunkten des Bildschirmfotos (Glas mitgerechnet), Median und schlechteste 5 %.

| Element | Selektor | Vordergrund | Hintergrund | Verhältnis | Soll | Urteil |
|---|---|---|---|---|---|---|
| Statuszeile, aktiver Ansicht-Knopf | `#lw-status .lw-st-btn[aria-pressed=true]` | #E6D3B5 | #D9C5A8 | **1,15** | 3 (Symbol) | nicht ok |
| Menü über Papier, Hover | `.lw-menu .lw-menu-eintrag` | #E6D3B5 | #6E5A51 | **4,42** | 4,5 | nicht ok |
| Menü über Papier, Tastaturfokus | `.lw-menu .lw-menu-eintrag` | #E6D3B5 | #6F5A51 | **4,41** | 4,5 | nicht ok |
| Menü über Papier, gesperrter Eintrag | `.lw-menu-eintrag[aria-disabled]` | `--t-aus` | Glas über Papier | 3,78 | 4,5 | nicht ok (gesperrte Bedienelemente sind nach WCAG ausgenommen; für Müdigkeit trotzdem zu blass) |
| Band, gesperrter Knopf (Symbol / Text) | `.lw-band-knopf[aria-disabled]` | Opazität `--aus:.5` | Glas | 2,86 / 2,92 | 4,5 | ausgenommen, aber [SYSTEMBRUCH] zu Menü/Knöpfen (dort 4,95 mit `--t-aus`) |
| Ghost-Knopf, Rand | `.lw-knopf--ghost` | `--linie` .46 | Glas | 2,92 | 3 | nicht ok |
| Nebentext auf hellster Glasstelle | `--text-3` | #D6C2A3 | Seitenleiste/Kopf | 3,91–4,14 | 4,5 | knapp nicht ok |
| Haupttext Oberfläche | `--text` | #E6D3B5 | Glas | ≥ 4,63 | 4,5 | ok |
| Fokusring (22 Fälle) | `:focus-visible` | #E6D3B5 bzw. dunkelrot auf hell | | 3,7–9,5 | 3 | ok |
| Markentitel Gold (Lernpfad/Vorlagen) | `59-lp-zeichner.css:35` | #C49A6C | #FFFFFF | 2,57 | 3 (gross) | nicht ok |

**Fokus (gemessen, B1/B2):** Ring 2 px, nirgends von Toasts, Kopf oder Band verdeckt (2.4.11 [TRÄGT]). Aber [LÜCKE] im Band-Reiter und in der Statuszeile: nur 41–44 % der Ringpunkte sichtbar, weil `overflow:hidden` (`31b-band-office.css:12`, `11c-statusleiste.css:8`) den Ring oben und unten abschneidet (`fotos/b1-f50-fokus-bandreiter.png`). Fokus am Folienrahmen nur 1,44 px gestrichelt (B2).

**Weitere Prüfungen (gemessen, B1):** Erzwungene Farben [TRÄGT] (alles bedienbar, Fokus 2 px, `fotos/b1-f20-forced-colors.png`). Bewegung reduzieren und Schalter «Deckende Flächen» im ?-Menü [TRÄGT] (6 → 0 Weichzeichner). `prefers-reduced-transparency` steht im CSS (`05-glas.css:216`, `33-flaeche.css:47`), liess sich im Testbrowser nicht auslösen. 1.4.1 Bedeutung nur über Farbe [TRÄGT] (aktiv, Fehler, Übersatz-Plus, Kontextreiter haben Form oder Text). Hell-Modus [GIBT ES NICHT] (nur dunkle Stimmungen). Variable `--flaeche` [LÜCKE]: wird in `13f-ebenen.css:16` benutzt, ist nirgends definiert (selbst gelesen).

### 1.3 Tastatur, Fokus, Klickziele, Rückmeldungen (gemessen, B2)

- **Zielgrössen 2.5.8 [LÜCKE]:** Editor 127 Ziele, 5 unter 24 px, 117 unter 44 px. Unter 24 px: Pfeil-Zusatzknöpfe `lw-sz-pfeil`, `lw-bo-teil-pfeil--g/--s`, `lw-bo-groesse-pfeil`, Kettenport (12 px), Anfasser (16,6 px). 21 Werkzeugknöpfe 22×22 px (B1). Grössen-Griff mit Trefferfläche ±3 px.
- **Ziehen 2.5.7 [TRÄGT] mit Lücken:** Pfeiltasten verschieben, Alt+Pfeil ändert die Grösse, «Lage und Grösse» dreht per Zahl, Seiten und Lernpfad-Bausteine per Tastatur umordenbar. [LÜCKE]: bestehende Hilfslinien sind `aria-hidden` und nicht fokussierbar (`13g-hilfslinien.js:146`); der Griff «Baustein ziehen» nennt das Tastenkürzel nur im `title`. Schieberegler: 5 im Werkzeug, **keiner** mit Zahlenfeld daneben (Wasserzeichen-Deckkraft `21b-seitengestalt.js:109`, Vorlesetempo `95-vorlesen.js:418`, Rahmenstil `13c-rahmenstil.js:205`, Status `19b-statusleiste.js:116`; selbst gelesen für zwei).
- **Menüband per Tastatur [LÜCKE]:** 43 Tab-Stopps im Band ohne Pfeiltasten-Führung; 72 Tab-Drücke bis zum Blatt; kein F6-Sprung zwischen Kopf, Band, Seiten, Blatt, Bereichen. Reiter, Bereichs-Reiter und Seitenleisten-Reiter sind korrekt mit Pfeilen bedienbar.
- **Tab-Falle [LÜCKE]:** Ist ein Objekt gewählt, wandert Tab nur zwischen Objekten (`13-objekte.js:1043–1055`); Bereiche und Status nur über Esc oder Umschalt+Tab.
- **Esc und Rückkehr [TRÄGT]:** Dialoge, Menüs, Befehlsfeld schliessen mit Esc, der Fokus kehrt zurück; Rechtsklick-Menü auch mit Umschalt+F10.
- **Live-Meldungen [TRÄGT]:** Toasts mit `role=status`/`alert` und `aria-live=polite`. Mögliche Doppelansage, weil auch der Behälter `#lw-toasts` `aria-live` trägt (vermutet, ohne Bildschirmleser).
- **Struktur [TRÄGT]:** Landmarks, Überschriften, Reiter-Verbindungen korrekt; 0 Elemente ohne zugänglichen Namen; Sprunglink funktioniert. Export-`aside` ohne `aria-label`.
- **Hilfe am gleichen Ort 3.2.6 [WIDERSPRUCH]:** «?» steht in Bibliothek, Editor, Vorschau und Export an verschiedenen Stellen (511 / 129 / 222 / 18 px vom rechten Rand), in der Bildschirmpräsentation fehlt er.
- **Sperrgründe [SYSTEMBRUCH]:** `LW.befehl` liefert über `aktiv` einen Grund. Er kommt je nach Ort anders an:
  - Band: nur `data-tipp` (`14d-band-zeichner.js:420`), der Tooltip wird vom Band-Behälter abgeschnitten (`31b-band-office.css:29` `overflow:hidden`; im Start-Reiter beginnen 24 von 44 Tooltips unterhalb der Bandkante). Im Bildschirmleser: Name und «gesperrt», Beschreibung leer. Foto `fotos/b2-f-tipp-doppel.png`: Mauszeiger auf «Doppelseiten», kein Tooltip.
  - Befehlsfeld: `title` und `aria-description` (`18-befehlsfeld.js:164`), aber kein sichtbarer Text; die gesperrte Zeile sieht aus wie eine aktive (`fotos/b2-f-befehlsfeld-lp.png`). Erst Enter zeigt den Grund als Toast.
  - Rechtsklick-Menü: nur `title`.

---

## Etappe 2: Didaktik und erster Eindruck

### 2.1 Was es didaktisch gibt (gelesen und gemessen, B3; Altzahlen am Code geprüft)

| Angabe aus älteren Aufträgen | Befund | Beleg |
|---|---|---|
| «34 Bausteine» | [GIBT ES NICHT] als Zahl. Es gibt zwei Systeme: Kasten (normales Dokument) 24 Arten, davon 7 mit Feld «Lösung»; Lernpfad-Baustein 28 Arten plus 16 Seitenvorlagen | `59-kasten-daten.js`, `59-lp-einfuegen.js` (gezählt im Browser) |
| «9 Werkzeuge» | [GIBT ES NICHT]; 7 Bereiche rechts | gemessen |
| Schichten «Erstellen / Lernende / Lösung» | [GIBT ES NICHT]; zwei Modi (Bearbeiten, Vorschau Lernende) und Fassungen lehr / lern / alle | `07-dossier.js`, `56-fassung.js` |
| K1–K6 | [GIBT ES NICHT] als Stufen: nur K1–K5; «K6» ist ein Regelbuchstabe der Prüfregeln | `80-pruefregeln*.js` |
| Zeitbilanz, Lernziele, Fassungen | [TRÄGT] (Zeitbilanz-Dialog «12 Min. verplant in 1 Auftrag», Lernziel-Abdeckung) | gemessen |
| Vault-Einbindung | [NUR MOCKUP] im Browser, nur Mac-App | `31-vault-suche.js` |
| Lernkontrolle, Plakat, Punkte, Bewertung, Schwierigkeit | [GIBT ES NICHT]; «Neues Dokument» kennt nur A4 und 16:9; ⌘K «Plakat» und «A3»: «Nichts gefunden» (selbst gemessen) | `fotos/r04-suche-plakat.png` |

### 2.2 Befunde Didaktik

1. **[LÜCKE, schwer] Lösung geht an die Lernenden (Lernpfad).** Seite aus Vorlage «Lösung» ist in «Vorschau Lernende» sichtbar und steht im PDF für Lernende (B3 gemessen; selbst nachgezählt: PDF ohne gesetzte Fassung 1 Treffer des Lösungstexts, mit Fassung «Lernende» 0). Ursache (selbst gelesen): `59-lp-einfuegen.js:437` beschreibt die Vorlage als «Lösung zu einem Auftrag, nur Lehrperson und Anhang», setzt aber nie `seite.fassung = 'lehr'`. Wen trifft es: jede Lehrperson, die einen Lernpfad mit Lösungen weitergibt. Gegenprobe (B3): von Hand «Nur Lehrperson» gesetzt, ist die Lösung in Vorschau und PDF weg.
2. **[WIDERSPRUCH] Fassung «Alles».** Im Kasten-Dokument enthält «Alles» keine Lösungen (PDF «Alles» 0 Treffer «Lösung», «Lehrperson» 4; selbst nachgezählt). Der Text im Export erklärt das («Die Lösungen der Bausteine kommen nur mit ‹Lehrperson› in eine Datei», selbst gesehen, `fotos/b3-f05-export-fenster.png`), das Wort «Alles» verspricht aber das Gegenteil. Im Lernpfad enthält «Alles» die Lösung: zwei Bedeutungen.
3. **[LÜCKE] Platzhalter erreichen die Lernenden.** Kasten-Vorschau zeigt «Text im Dialog eingeben (Enter oder Doppelklick)»; Lernpfad-PDF enthält «Hilfsmittel ergänzen» als echten Text sowie leere Beschriftungen «Schneller fertig?», «Hilfe:» (B3 gemessen).
4. **[LÜCKE] Prüfung vor dem Export.** Die Prüfregeln laufen standardmässig nicht mit; der Export zeigt «keine Hinweise», obwohl der Prüfdialog 7 Befunde hat. «Vor dem Export beheben» füllt keine Prüfregel. Meldungen in Kürzeln («O Teil 1, A1, Schritt 2», «K6 … ab pruefregeln 3», «Reihenfolge ['Erarbeitung']»). Falschalarm: «Nenne drei Regeln» gilt als «kein Operator», weil die Liste nur Infinitive kennt (53 Verben) (B3 gemessen).
5. **[LÜCKE] K-Stufen.** «K6» im Lernziel-Baustein zeigt nur ein gestricheltes Abzeichen mit Tooltip; im Dialog «Lernziele» wird «K6» still Teil des Texts. Die Tabelle Verb → Stufe (54 Einträge) sieht die Lehrperson nirgends (B3).
6. **[SYSTEMBRUCH] Zwei Baustein-Systeme mit verschiedenen Namen für dasselbe:** Kernsatz/Merksatz, Hinweis weiter/Verweis, Lernzielleiste/Lernziel, Weiter-Leiste/Fuss einer Wissensseite (B3).
7. **[LÜCKE] Lernpfad-Dossier nur über «Datei übernehmen > HTML-Dossier»** anzulegen, nicht über «Neues Dokument» (B3 gemessen; Dialog «Neues Dokument» selbst gemessen: nur «Dokument (A4)», «Präsentation (16:9)» und 55 Designvorlagen in einer Liste).

### 2.3 Rundgang einer müden Lehrperson (selbst gemessen, echte Klicks)

| Schritt | Beobachtung | Foto |
|---|---|---|
| Start | Zwei Knöpfe «Neues Dokument» gleichzeitig sichtbar | `fotos/r01-start.png` |
| Neues Dokument | 2 Klicks bis zum leeren Blatt. Der Dialog listet 55 Designs untereinander («Basix Pro kräftig (Ähnlich)», «Tanne und Antiqua (Kontrastierend)»): für «schnell ein Arbeitsblatt» zu viel | `fotos/r02-neu-dialog.png` |
| Leeres Dokument | «Hier schreiben» ist gut. Aber: sofort ein Warnzeichen auf der Seitenkarte und «1» am Reiter Hinweise; die Meldung lautet «Das Dokument heisst noch ‹Ohne Titel›. Gib dem Dokument einen Titel …» (gemessen). Rechts stehen Absatz, Dokument und Ränder gleichzeitig offen. Unten links steht dauernd «Seite verschieben: ziehen, Wahltaste + Pfeil oder Knopf ‹⋯›». Statuszeile: «Gespeichert 21:49» und «Nur in diesem Browser gespeichert» nebeneinander | `fotos/r03-leeres-dokument.png` |
| Plakat suchen | ⌘K «Plakat» und «A3»: «Nichts gefunden. Versuch ein anderes Wort.» | `fotos/r04-suche-plakat.png` |
| Tippen, Fehler, ⌘Z | Zwei Zeilen, 2× ⌘Z nimmt Enter und Zeile sauber zurück [TRÄGT] | – |
| Schmales Fenster | 860 px: rechts klappt zu. 760 px: Pfad «Bi», Schriftname «Inter (Sta…»; Band fasst Gruppen sinnvoll zusammen [TRÄGT] | `fotos/r05-schmal-860.png`, `fotos/r05-schmal-760.png` |
| Grosses Dokument | 60 Seiten öffnen in etwa 1,3 s; ohne Konsolenfehler | `fotos/r06-grosses-dokument.png` |
| Export | Drei klare Hinweise mit «Zeigen» und «Rest auf neue Seite» [TRÄGT]; Fassung «Alles» siehe 2.2 Nr. 2 | `fotos/r07-export.png` |

---

## Etappe 3: Eigene Kriterien und Weiterdenken

Fünf eigene Prüfregeln, angewendet und belegt.

1. **Müdigkeit am Abend: keine Warnung zur falschen Zeit.** Eine Warnung erscheint erst, wenn die Lehrperson etwas tun kann und will (z. B. beim Export), nicht beim ersten leeren Blatt. Verstoss: Titel-Hinweis im leeren Dokument (gemessen), Ruf-Abzeichen «1» an der Seitenkarte. Gleiches Muster vermutet bei weiteren Barrierefreiheits-Hinweisen, die beim Anlegen sofort feuern.
2. **Ein Wort für eine Sache.** Gleiches heisst gleich, über Band, Befehlsfeld, Menü und Hinweise. Verstösse (Haiku-B2, gelesen; zwei selbst geprüft): «Seiten verbinden» (`14c-band-daten.js:498`) gegen «Hauptrahmen zu einem Textstrom verbinden» (`06b-story.js:331`); «Einzug vergrössern» gegen «Liste einrücken»; «Stil kopieren» gegen «Gestaltung kopieren (Pipette)»; «Ebene vor» gegen «Eine Ebene nach vorn»; «Textumbruch» gegen «Umfluss»; «Schriftgrad» gegen «Schriftgrösse»; «Vorlage» in vier Bedeutungen; «&» statt «und» in fünf Gruppennamen (`14c-band-daten.js:387`, `14e-band-kontext.js:144` selbst gesehen); Reiter «Entwurf» gegen Status «ENTWURF».
3. **Warum geht das nicht? Jeder gesperrte Befehl nennt seinen Grund dort, wo man ihn sucht.** Ergebnis: im Band abgeschnitten, im Befehlsfeld unsichtbar, im Menü nur `title` (Etappe 1.3).
4. **Visuelles Rauschen in den Bereichen.** Höchstens zwei offene Gruppen im Eigenschaften-Bereich ohne Auswahl. Verstoss: leeres Dokument zeigt drei Gruppen plus dauernde Anleitung und doppelte Speicheranzeige (Foto `r03`). Band: 7 Gruppen mit mehr als 8 Bedienelementen (Schriftart 14, Absatz 11), 3 Reiter mit mehr als 7 Gruppen (Einfügen Dokument 10, Einfügen Präsentation 11, Objekt 8) (Haiku-B2, gezählt).
5. **Übergang Lernpfad → Lernkontrolle → Plakat.** Material soll ohne Neutippen weiterwandern. Ergebnis: Lernkontrolle und Plakat [GIBT ES NICHT]; der Weg ist nur Kopieren und Einfügen (B3). Für eine Lehrperson, die aus einem Lernpfad am Abend eine Lernkontrolle machen will, gibt es keinen Startpunkt.

**Versteckte Fallen beim Weiterbauen**
- **Noch eine Glasebene:** Jede neue schwebende Fläche mit `backdrop-filter` stapelt über Menü oder Befehlsfeld (heute schon 2). Regel vorschlagen: schwebende Flächen deckend (`rgb(var(--innen))`).
- **Noch mehr Knöpfe im Band:** Gruppen über 8 Knöpfen und Reiter über 7 Gruppen sind heute schon da; jeder neue Knopf verschärft das und verlängert die Tab-Kette (heute 43 Stopps).
- **Neue gesperrte Befehle:** Solange der Sperrgrund im Band abgeschnitten wird, bringt jeder neue Grund dort nichts.
- **Opazität für «gesperrt»:** `--aus:.5` per opacity wirkt auf Symbol und Text und landet unter 3:1; wer neue Bedienelemente mit `opacity:var(--aus)` baut, erbt das.
- **Undefinierte Variablen:** `--flaeche` zeigt, dass falsch geschriebene Variablen still durchfallen. Eine Prüfung in `pruefen.sh` auf benutzte, aber nirgends definierte Variablen würde das abfangen.
- **Playwright im Ruhe-Modus:** Alle automatischen Prüfungen messen das ruhige Glas; ein Kontrasttest sollte zusätzlich mit `?glas=voll` laufen.

---

## Etappe 4: Die fünf wichtigsten Verbesserungen

Reihenfolge nach Hebelwirkung (Nutzen für viele Lehrpersonen je Aufwand). Abgleich mit Opus A: kein Bericht vorhanden; die Dateien stehen je Vorschlag, damit Opus A und die Leitung Überschneidungen sehen. Hinweis: Einige Dateien stehen in `STAND.md` unter «Belegt (Leitung)» (`14-band.js`, `16-rahmen.js`, `47-direktformat.js`, `10-editor.js`); die Vorschläge vermeiden sie oder nennen es.

### V1 Lösungsseite im Lernpfad automatisch «Nur Lehrperson», Export warnt (Didaktik, hoch, klein)
- **Dateien:** `src/js/59-lp-einfuegen.js` (Vorlage «loesung»), Hinweis im Export über die bestehende Prüfregel-Schnittstelle (`80-pruefregeln-lp.js`).
- **Muster:** Beim Einfügen der Vorlage `loesung` im selben `LW.aendern` `seite.fassung = 'lehr'` setzen (dasselbe Feld, das «Für die ganze Seite > Nur Lehrperson» in `56-fassung.js` schreibt). Bestehende Dossiers: Prüfregel «Lösungsseite ohne Fassung».
- **Oberflächentexte (ENTWURF):** Hinweis: «Seite N ist eine Lösung, steht aber für alle. Nur für die Lehrperson freigeben?» Knopf: «Nur Lehrperson». Fassungsknopf im Export: «Alles» umbenennen in «Lehrperson und Lernende», Text darunter: «Lösungen nur mit ‹Lehrperson›.»
- **Test:** `werkzeuge/lp-vorlagen-pruefen.js` erweitern: nach `lp.seite.neu('loesung')` im Modus «Lernende» ist die Seite nicht gezeichnet; PDF «Lernende» enthält den Lösungstext 0-mal (wie B3: `pdftotext` zählen).
- **Risiko:** gering; ändert nur neue Lösungsseiten. Bestehende über den Hinweis.

### V2 Sperrgrund überall sichtbar und vorlesbar (Bedienung, hoch, mittel)
- **Dateien:** `src/js/14d-band-zeichner.js` (Band-Knopf), `src/css/31b-band-office.css` (Tooltip), `src/js/18-befehlsfeld.js:164` (Zeile), Rechtsklick-Menü über `ui.menu` (`src/js/02-ui.js`).
- **ARIA- und HTML-Muster:**
  - Band: neben `data-tipp` auch `aria-description` mit dem Grund (`setzeAttr(b, 'aria-description', grund || null)` in `14d-band-zeichner.js` bei Zeile 420). Für ältere Bildschirmleser zusätzlich ein verstecktes Element und `aria-describedby`.
  - Tooltip: ein einziges Tooltip-Element ausserhalb des Bands (`<div id="lw-tipp" role="tooltip" hidden>` direkt im `body`, `position:fixed`), positioniert per `getBoundingClientRect` des Knopfs, Esc schliesst. So schneidet `overflow:hidden` in `#lw-band-o-inhalt` nichts mehr ab.
  - Befehlsfeld: unter dem Titel eine zweite Zeile `<small class="lw-bf-grund">` mit dem Grund, Zeile mit `aria-disabled="true"` und Klasse für blasses Aussehen.
  - Menü: `aria-description` wie im Befehlsfeld.
- **Oberflächentext:** Grund mit vorgesetztem «Geht hier nicht: », z. B. «Geht hier nicht: Im Lernpfad-Dossier bleiben die Seiten einzeln.»
- **Test/Messung:** Playwright: Maus auf gesperrten Knopf «Doppelseiten» im Lernpfad → `elementFromPoint` am Tooltip trifft `#lw-tipp`, Text enthält den Grund; Accessibility-Snapshot: Beschreibung = Grund; ⌘K «Doppelseiten» → sichtbarer Text enthält den Grund.
- **Risiko:** mittel (Band-Zeichner ist zentral); `14-band.js` selbst ist von der Leitung belegt, `14d` nicht.

### V3 Kontrast-Paket in den Werten (Farbe, mittel, klein)
- **Dateien:** `src/css/00-werte.css`, `src/css/11c-statusleiste.css`, `src/css/31b-band-office.css`.
- **Einsetzbare Werte (aus den Messungen von B1 gerechnet):**
  ```css
  /* 00-werte.css */
  --deck-vorn-innen:.94;          /* vorher .84: Menüs über Papier 4,42 -> 5,44 (Hover), 4,41 -> 4,49 (Fokus); mit .96 auch gesperrt 4,64 */
  --aus:.62;                      /* vorher .5: gesperrte Band-Knöpfe 2,86 -> über 3 (oder Band auf --t-aus umstellen wie Menü und Knöpfe: 4,95) */
  --linie:rgba(230,211,181,.60);  /* vorher .46: Ghost-Rand 2,92 -> über 3 */
  --text-3:var(--text);           /* Nebentext auf hellstem Glas 3,91 -> mindestens 4,63 */

  /* 11c-statusleiste.css: aktiver Ansicht-Knopf, schlägt #lw-status button (11-kopf.css:97) */
  #lw-status .lw-st-btn[aria-pressed="true"]{color:var(--auf-sand)}

  /* 31b-band-office.css und 11c-statusleiste.css: Fokusring innerhalb von overflow:hidden */
  #lw-band-o-inhalt :focus-visible, #lw-status :focus-visible{outline-offset:-2px}
  ```
  Dazu `--flaeche` definieren oder in `13f-ebenen.css:16` durch `--flaeche-erhoeht` ersetzen.
- **Test/Messung:** Die Kontrastmessung von B1 (`anhang/B1-farbe-glas-kontrast.md`, Methode Abschnitt 0, Skripte `messen*.js`) als `werkzeuge/q01/kontrast.js` übernehmen; Soll: alle 92 Zeilen ok, zusätzlich Lauf mit `?glas=voll`. Prüfung in `pruefen.sh`: benutzte, aber nie definierte CSS-Variablen.
- **Risiko:** gering bis mittel: das Glas wird an Menüs etwas deckender (gewollt), gesperrte Knöpfe etwas kräftiger; Bildvergleich vorher/nachher nötig.

### V4 Tastatur: Bereichssprung F6 und Band als Werkzeugleiste (Barrierefreiheit, mittel, mittel bis gross)
- **Dateien:** Sprung F6 in einem eigenen kleinen Modul (z. B. neu `src/js/19c-bereichssprung.js`, weil `16-rahmen.js` von der Leitung belegt ist), Band-Gruppen als `role="toolbar"` mit wanderndem `tabindex` in `14d-band-zeichner.js`; Tab-Falle in `13-objekte.js:1043–1055` (Tab am letzten Objekt verlässt die Fläche).
- **Muster:** F6 / Umschalt+F6 springen Kopf → Band → Seiten → Blatt → Bereiche → Status (wie Word). Im Band: ein Tab-Stopp je Gruppe, Pfeiltasten innerhalb, Pos1/Ende.
- **Test:** Playwright: Tab-Drücke vom Start bis zum Blatt (heute 72, Ziel ≤ 10); F6 erreicht jeden Bereich.
- **Risiko:** mittel bis hoch für die Toolbar (Gewohnheit, viele Knöpfe); F6 allein klein.

### V5 Ein Wort für eine Sache, Klartext in Hinweisen, Warnung zur richtigen Zeit (Sprache, mittel, mittel)
- **Dateien:** Band-Texte `src/js/14c-band-daten.js`, `14e-band-kontext.js`; Prüfregel-Meldungen `src/js/80-pruefregeln*.js`; Titel-Hinweis in `src/js/38-barrierefrei.js` (Meldung «heisst noch ‹Ohne Titel›»); `aenderungen/wortliste.html` ergänzen.
- **Inhalt:** Namenspaare angleichen (Liste in Etappe 3, Regel 2; vollständig in `anhang/H2-texte.md`), «&» → «und», Prüfregel-Meldungen ohne Kürzel («Auftrag 1, Schritt 2: Das Verb ‹nennen› fehlt» statt «O Teil 1, A1, Schritt 2»), Operatoren-Liste auch in Befehlsform («Nenne», «Beschreibe»), Titel-Hinweis erst beim Export.
- **Test:** Wortliste als Prüfung: jeder Befehlstitel und jede Band-Beschriftung nur mit Wörtern aus der Liste der erlaubten Namen; Hinweisliste im leeren Dokument leer.
- **Risiko:** gering; Absprache mit der Leitung wegen der Band-Daten.

---

## Nutzerwünsche an Word, PowerPoint und InDesign (Recherche, nur Suchtreffer)

Vollständige Liste mit Links: `anhang/nutzerwuensche.md` (25 Einträge). **Alle Angaben aus Suchtreffern, keine Seite geöffnet** (Foren im Netz dieser Sitzung gesperrt); Stimmen nur bei drei Einträgen sichtbar. Die zehn wichtigsten und was das Lernwerkzeug daraus macht:

| Nr | Wunsch (Programm, frühester Beleg) | Passt ins Lernwerkzeug? |
|---|---|---|
| 17/18/16 | Vollständiger Dunkelmodus, auch Dialoge und Menüs (InDesign, ab etwa 2019) | Ja, schon erfüllt (alles dunkel); offen: Hell-Modus für helle Räume fehlt |
| 6/7 | Schwebeleiste bei Auswahl anpassbar und abschaltbar (Word) | Ja: falls eine Schwebeleiste kommt, Schalter von Anfang an |
| 2 | Formatvorlagen-Bereich springt nicht bei jedem Klick (Word, 2019–2023) | Ja: Bereich Formatvorlagen ruhig halten (prüfen, ob er springt) |
| 3/4 | Formatvorlagen-Galerie mehrspaltig, mehr Stile sichtbar (Word, ab 2021) | Ja, klein: Galerie im Band zeigt 4 Kacheln |
| 13/14/15 | Eigenschaften-Bedienfeld anpassbar (InDesign, 2018–2024) | Ja: Bereich «Eigenschaften» mit einklappbaren, merkbaren Gruppen (passt zu Regel 4) |
| 12 | Dunkle Oberfläche färbt die Folie nicht dunkel (PowerPoint, seit 2017) | Erfüllt: Blatt bleibt weiss |
| 8 | Menüband springt nach Kontextreiter nicht auf «Start» zurück (Word) | Prüfen, wie das Lernwerkzeug es macht |
| 22/23 | Tastenkürzel nicht abgeschnitten und Anpassungen bleiben erhalten (InDesign, 2025) | Ja: Kürzel-Liste (`14h-band-tastenhinweise.js`) vollständig zeigen |
| 1 | Dunkelmodus ohne weisse Reste bei Kommentaren (Word) | Prüfen bei Kommentaren |
| 20/19 | Autovervollständigung im Absatzformate-Bedienfeld; Dialoggrösse veränderbar (InDesign) | Ja: Suche in Formatvorlagen, ähnlich ⌘K |

Abgleich mit Opus A: dessen Liste (Layout, Fluss, Export) lag nicht vor.

---

## Vorschlagsliste

| Nr | Vorschlag | Wirkung | Aufwand | Dateien | Risiko |
|---|---|---|---|---|---|
| V1 | Lösungsseite im Lernpfad automatisch «Nur Lehrperson», Export-Hinweis, «Alles» umbenennen | hoch | klein (2–3 h) | `59-lp-einfuegen.js`, `80-pruefregeln-lp.js`, Export-Text (Ort klären) | gering |
| V2 | Sperrgrund sichtbar: fester Tooltip, `aria-description`, zweite Zeile im Befehlsfeld | hoch | mittel (1 Tag) | `14d-band-zeichner.js`, `31b-band-office.css`, `18-befehlsfeld.js`, `02-ui.js` | mittel |
| V3 | Kontrast-Paket in den Werten, Fokusring im Band und in der Statuszeile, Kontrasttest | mittel | klein (2–4 h) | `00-werte.css`, `11c-statusleiste.css`, `31b-band-office.css`, `13f-ebenen.css`, neu `werkzeuge/q01/kontrast.js` | gering bis mittel |
| V4 | F6-Bereichssprung, Band als Werkzeugleiste, Tab-Falle bei Objekten | mittel | mittel bis gross | neu `19c-bereichssprung.js`, `14d-band-zeichner.js`, `13-objekte.js` | mittel bis hoch |
| V5 | Ein Wort für eine Sache, Klartext in Prüfregeln, Titel-Warnung erst beim Export | mittel | mittel | `14c-band-daten.js`, `14e-band-kontext.js`, `80-pruefregeln*.js`, `aenderungen/wortliste.html` | gering |
| V6 | Schwebende Flächen deckend (Menü, Befehlsfeld): höchstens eine Glasebene | klein bis mittel | klein | `05-glas.css` | Gestaltungsentscheid |
| V7 | Zahlenfeld neben jedem Schieberegler | klein | klein | `13c-rahmenstil.js`, `21b-seitengestalt.js`, `95-vorlesen.js`, `19b-statusleiste.js` | gering |
| V8 | Ziele unter 24 px vergrössern (Pfeilknöpfe, Kettenport, Anfasser, Werkzeugknöpfe 22 px) | klein | klein | CSS der jeweiligen Teile (`31b-band-office.css`, `58-werkzeugleiste.css`, Kettenport `13d-ketten.css`, Anfasser vermutlich `13d-objekte-plus.css`) | gering |
| V9 | «?» immer am gleichen Ort, auch in der Präsentation | klein | klein | Kopf-CSS (`11-kopf.css`), Schau | gering |
| V10 | Leeres Dokument ruhiger: Anleitung nur beim Überfahren, eine Speicheranzeige | klein | klein | `32-seitenleiste.css`, `11c-statusleiste.css` | gering |
| V11 | Lernpfad-Dossier über «Neues Dokument» anlegen; Designliste gruppiert | mittel | mittel | Dialog «Neues Dokument» (Ort klären), `59-lernpfad.js` | gering |
| V12 | Lernkontrolle und Plakat (A3) als Dokumentart oder Vorlage | hoch für Didaktik | gross | neu; Entscheid David | mittel |

---

## Fragen an David

1. **Rolle:** Laut `STAND.md` macht Mitarbeiter 2 Analyse B. Ich (Mitarbeiter 1) habe sie auf deinen Auftrag gemacht. Soll Mitarbeiter 2 B weglassen oder A übernehmen? *Empfehlung:* Mitarbeiter 2 übernimmt A, damit nichts doppelt läuft.
2. **Lösungen im Lernpfad (V1):** Lösungsseiten künftig automatisch «Nur Lehrperson»? *Empfehlung:* ja, mit Hinweis für bestehende Dossiers.
3. **Markenfarben im Lernpfad-Design:** Gold-Titel 2,57:1 und Mittelbraun 4,06:1 widersprechen den Sperren. Design so lassen (es ist Davids festes Design) oder Gold-Titel dunkler / grösser? *Empfehlung:* Gold nur für sehr grosse Titel ab 24 pt fett, Mittelbraun-Überschriften auf Braun #5B3A29.
4. **Glas (V6):** Menüs und Befehlsfeld deckend statt zweiter Glasebene? *Empfehlung:* ja.
5. **Lernkontrolle und Plakat (V12):** gewünscht? Wenn ja: als eigene Dokumentart oder als Vorlage in «Dokument»? *Empfehlung:* zuerst als Vorlagen (A3 hoch/quer, Lernkontrolle mit Punktespalte), keine neue Art.
6. **Recherche:** Sollen die Foren von Microsoft und Adobe für diese Umgebung freigegeben werden, damit die Nutzerwünsche mit Stimmen und Jahren belegt werden können? *Empfehlung:* nur wenn die Liste für Entscheide gebraucht wird.
7. **Hell-Modus:** Für helle Schulzimmer am Beamer eine helle Stimmung? *Empfehlung:* später, nach V3.
