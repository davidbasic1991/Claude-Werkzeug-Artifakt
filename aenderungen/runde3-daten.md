# Runde 3, Paket «daten»: Vorlagenpakete als Datenmodul

Stand 28.11.2026. Kennzeichnung: **[gelesen]** = im XML der Originale gesehen, **[gemessen]** = gezählt oder berechnet, **[abgeleitet]** = kein Gegenstück im Original, aus anderen Werten des Originals gebildet.

## Was gebaut ist

| Datei | Inhalt |
|---|---|
| `src/js/68c-vorlagenpakete-daten.js` (neu, 155 866 Bytes) | `LW.vorlagenpakete.daten`: 55 Pakete. ES5, nur Daten plus eine kleine Ableitungsfunktion am Dateiende. Kein `</script`. |
| `material-bau/werkzeug/vorlagen_bauen.py` (neu) | Erzeuger. Alle Werte der Originale stehen dort als Zahlen mit Beleg (Element im XML). Varianten = Basis plus Änderungen. Aufruf: `python3 -I material-bau/werkzeug/vorlagen_bauen.py`. Prüft vor dem Schreiben selbst die Kontraste der Varianten und dass jede Ableitung genau das vollständige Paket ergibt. |
| `material-bau/werkzeug/vorlagen_pruefen.js` (neu) | Prüfer in Node (Regeln E als Code, siehe unten). Aufruf: `node material-bau/werkzeug/vorlagen_pruefen.js`. |
| `aenderungen/runde3-daten.md` | dieser Bericht |

Für die Leitung: `src/js/68c-vorlagenpakete-daten.js` muss in `src/REIHENFOLGE.json` nach `68b-vorlagenpakete.js` eingetragen werden (Regel: neue Dateien melden).

**Ableitung (Grösse):** Vollständig ausgeschrieben wären die 55 Pakete 364 KB [gemessen]. Darum steht in der Datei eine Liste `ROH`: ein Eintrag ist entweder ein ganzes Paket oder `{ basis: '<frühere id>', setze: {…}, weg: ['pfad', …] }`. `LW.vorlagenpakete.daten` ist ein Getter, der beim **ersten Zugriff** alles ausbaut (JSON-Kopie der Basis, `setze` tief darüber, `weg` löscht Pfade) und danach dieselbe Liste zurückgibt; Zuweisen auf `daten` ersetzt den Getter durch ein normales Feld. Beim Laden der Seite wird nichts ausgebaut (Tempo-Regel). Geprüft: der Ausbau in Node ergibt Feld für Feld dieselben Pakete wie im Erzeuger (Vergleich mit sortierten Schlüsseln: gleich).

**Schriften:** Laut `VORLAGEN-VERTRAG-ERGAENZUNG.md` §5 hat «editor» TeX Gyre Adventor beschafft (OTF, `schriften/texgyreadventor/`). Darum zeichnet **Basix Pro mit «TeX Gyre Adventor»**, wie D1 es in `styles.xml` fest setzt (`docDefaults/rPrDefault/rFonts ascii="TeX Gyre Adventor"`). Die Vorlagen, die in D1 die Themenschrift oder fest Century Gothic haben (Überschrift 4, Inhaltsverzeichnisüberschrift, Verzeichnis 3, Kein Leerraum, Gehirnvorwissen, Titelseite, Titelseite Alles), tragen «Century Gothic». Hinweis von «editor»: falls der PDF-Export die OTF nicht einbetten kann, weicht der Export auf Century Gothic aus (Sache von «exporte»). Alle 9 Schriften des Werkzeugs sind benutzt (Prüfer: Atkinson Hyperlegible 12, Inter 13, Century Gothic 10, Poppins 10, Source Serif 4 9, Barlow Condensed 6, TeX Gyre Adventor 5, Zilla Slab 5, IBM Plex Mono 4 Pakete als Text- oder Titelschrift).

## Liste aller Pakete

Kennzeichnung im Dialog: `original` = Original, `aehnlich` = Ähnlich, `kontrast` = Kontrastierend (mit Zusatz «anderes Design» bzw. «eigenes Design»).

| Id | Name | Stamm | Kennzeichnung | Zusatz | für | Schrift (Titel) |
|---|---|---|---|---|---|---|
| `basix-pro` | Basix Pro | basix-pro | Original | – | Dokument | TeX Gyre Adventor |
| `fabe-arbeitsdossier` | FaBe Arbeitsdossier | fabe-arbeitsdossier | Original | – | Dokument | Century Gothic |
| `ls101-praesentation` | Präsentation LS 1.01 | ls101 | Original | – | Präsentation | Century Gothic |
| `basix-pro-kraeftig` | Basix Pro kräftig | basix-pro | Ähnlich | – | Dokument | TeX Gyre Adventor |
| `basix-pro-linie` | Basix Pro durchgezogen | basix-pro | Ähnlich | – | Dokument | TeX Gyre Adventor |
| `basix-pro-luftig` | Basix Pro luftig | basix-pro | Ähnlich | – | Dokument | TeX Gyre Adventor |
| `basix-pro-mokka` | Basix Pro Mokka | basix-pro | Ähnlich | – | Dokument | TeX Gyre Adventor |
| `basix-tanne` | Tanne und Antiqua | basix-pro | Kontrastierend | – | Dokument | Source Serif 4 |
| `basix-nachtblau` | Nachtblau schmal | basix-pro | Kontrastierend | – | Dokument | Atkinson Hyperlegible (Barlow Condensed) |
| `basix-schiefer` | Schiefer und Koralle | basix-pro | Kontrastierend | – | Dokument | Poppins |
| `basix-graphit` | Graphit dunkel | basix-pro | Kontrastierend | – | Dokument | Atkinson Hyperlegible |
| `basix-zeitung` | Zeitung | basix-pro | Kontrastierend | anderes Design | Dokument | Source Serif 4 (Zilla Slab) |
| `basix-technisch` | Technisch | basix-pro | Kontrastierend | anderes Design | Dokument | Atkinson Hyperlegible (IBM Plex Mono) |
| `basix-minimal` | Minimal Weissraum | basix-pro | Kontrastierend | anderes Design | Dokument | Inter |
| `basix-plakativ` | Plakativ | basix-pro | Kontrastierend | anderes Design | Dokument | Poppins (Barlow Condensed) |
| `dossier-linie-oben` | Dossier Linie oben | fabe-arbeitsdossier | Ähnlich | – | Dokument | Century Gothic |
| `dossier-leicht` | Dossier leicht | fabe-arbeitsdossier | Ähnlich | – | Dokument | Century Gothic |
| `dossier-kompakt` | Dossier kompakt | fabe-arbeitsdossier | Ähnlich | – | Dokument | Century Gothic |
| `dossier-haselnuss` | Dossier Haselnuss | fabe-arbeitsdossier | Ähnlich | – | Dokument | Century Gothic |
| `dossier-petrol` | Dossier Petrol | fabe-arbeitsdossier | Kontrastierend | – | Dokument | Atkinson Hyperlegible |
| `dossier-aubergine` | Dossier Aubergine | fabe-arbeitsdossier | Kontrastierend | – | Dokument | Source Serif 4 |
| `dossier-anthrazit` | Dossier Anthrazit und Senf | fabe-arbeitsdossier | Kontrastierend | – | Dokument | Poppins (Barlow Condensed) |
| `dossier-ziegel` | Dossier Ziegel | fabe-arbeitsdossier | Kontrastierend | – | Dokument | Zilla Slab |
| `dossier-akademisch` | Akademisch | fabe-arbeitsdossier | Kontrastierend | anderes Design | Dokument | Source Serif 4 |
| `dossier-verspielt` | Verspielt | fabe-arbeitsdossier | Kontrastierend | anderes Design | Dokument | Poppins |
| `dossier-werkstatt` | Werkstatt | fabe-arbeitsdossier | Kontrastierend | anderes Design | Dokument | Atkinson Hyperlegible (IBM Plex Mono) |
| `dossier-magazin` | Magazin | fabe-arbeitsdossier | Kontrastierend | anderes Design | Dokument | Inter (Zilla Slab) |
| `ls101-weiss` | LS Folien weiss | ls101 | Ähnlich | – | Präsentation | Century Gothic |
| `ls101-seitenbalken` | LS Folien Seitenbalken | ls101 | Ähnlich | – | Präsentation | Century Gothic |
| `ls101-espresso` | LS Folien Espresso | ls101 | Ähnlich | – | Präsentation | Century Gothic |
| `ls101-nacht` | LS Folien Nacht | ls101 | Ähnlich | – | Präsentation | Century Gothic |
| `folie-tanne` | Tanne hell | ls101 | Kontrastierend | – | Präsentation | Atkinson Hyperlegible (Source Serif 4) |
| `folie-nachtblau` | Nachtblau dunkel | ls101 | Kontrastierend | – | Präsentation | Inter (Barlow Condensed) |
| `folie-koralle` | Schiefer mit Koralle | ls101 | Kontrastierend | – | Präsentation | Poppins |
| `folie-petrol` | Petrol dunkel | ls101 | Kontrastierend | – | Präsentation | Atkinson Hyperlegible |
| `folie-plakativ` | Folie Plakativ | ls101 | Kontrastierend | anderes Design | Präsentation | Inter (Barlow Condensed) |
| `folie-minimal` | Folie Minimal | ls101 | Kontrastierend | anderes Design | Präsentation | Inter |
| `folie-technisch` | Folie Technisch | ls101 | Kontrastierend | anderes Design | Präsentation | Atkinson Hyperlegible (IBM Plex Mono) |
| `folie-verspielt` | Folie Verspielt | ls101 | Kontrastierend | anderes Design | Präsentation | Poppins |
| `frei-bericht` | Bericht Fjord | frei | Kontrastierend | eigenes Design | Dokument | Inter |
| `frei-brief` | Brief Elegant | frei | Kontrastierend | eigenes Design | Dokument | Source Serif 4 |
| `frei-protokoll` | Protokoll Sachlich | frei | Kontrastierend | eigenes Design | Dokument | Atkinson Hyperlegible |
| `frei-einladung` | Einladung Festlich | frei | Kontrastierend | eigenes Design | Dokument | Inter (Source Serif 4) |
| `frei-flyer` | Flyer Kräftig | frei | Kontrastierend | eigenes Design | Dokument | Poppins (Barlow Condensed) |
| `frei-newsletter` | Newsletter Frisch | frei | Kontrastierend | eigenes Design | Dokument | Inter (Zilla Slab) |
| `frei-handout` | Handout Kompakt | frei | Kontrastierend | eigenes Design | Dokument | Atkinson Hyperlegible |
| `frei-arbeitsblatt` | Arbeitsblatt Klar | frei | Kontrastierend | eigenes Design | Dokument | Atkinson Hyperlegible |
| `frei-lebenslauf` | Lebenslauf Modern | frei | Kontrastierend | eigenes Design | Dokument | Inter (Poppins) |
| `frei-urkunde` | Urkunde Klassisch | frei | Kontrastierend | eigenes Design | Dokument | Source Serif 4 |
| `frei-projektplan` | Projektplan Raster | frei | Kontrastierend | eigenes Design | Dokument | Inter (IBM Plex Mono) |
| `frei-konzept` | Konzept Ruhig | frei | Kontrastierend | eigenes Design | Dokument | Inter (Source Serif 4) |
| `frei-folie-vortrag` | Vortrag Hell | frei | Kontrastierend | eigenes Design | Präsentation | Inter |
| `frei-folie-workshop` | Workshop Farbig | frei | Kontrastierend | eigenes Design | Präsentation | Poppins |
| `frei-folie-keynote` | Keynote Dunkel | frei | Kontrastierend | eigenes Design | Präsentation | Inter (Poppins) |
| `frei-folie-seminar` | Seminar Salbei | frei | Kontrastierend | eigenes Design | Präsentation | Atkinson Hyperlegible (Zilla Slab) |

## Abweichungen der Varianten (wie im Dialog angezeigt)

| Id | Abweichung | Beschreibung |
|---|---|---|
| `basix-pro-kraeftig` | Titel und Überschrift 1 fett; Akzentstrich 4,5 statt 3 pt; Überschrift 2 dunkel, Überschrift 3 braun | Basix Pro mit fetten Titeln und Hauptüberschriften und einem breiteren Akzentstrich. |
| `basix-pro-linie` | Linie 1 pt unter Überschrift 1 über die ganze Breite; kein kurzer Akzentstrich; Haarlinie unter Überschrift 2 | Basix Pro, bei dem eine feine Linie über die ganze Breite unter Überschrift 1 den kurzen Akzentstrich ersetzt. |
| `basix-pro-luftig` | Ränder 22 mm statt 12,7 mm; linksbündig statt Blocksatz; Zeilenabstand 1,6; mehr Abstand vor Überschriften | Basix Pro mit mehr Weissraum: breitere Ränder, linksbündiger Text und grosszügige Abstände. |
| `basix-pro-mokka` | wärmeres Braun (6A3E24, C98B52); Tabellenkopf hell mit dunkler Schrift; Zitat mit Linie links statt dunkler Fläche | Basix Pro in wärmerem, rötlichem Braun mit hellem Tabellenkopf und Zitat an einer Linie statt auf dunkler Fläche. |
| `basix-tanne` | Tannengrün statt Braun; Antiqua Source Serif 4; Akzent Moosgrün | Der Aufbau von Basix Pro in Tannengrün mit einer ruhigen Antiqua für Text und Titel. |
| `basix-nachtblau` | Nachtblau und Eisgrau; schmale Titelschrift Barlow Condensed; Text in Atkinson Hyperlegible | Basix-Aufbau in Nachtblau und Eisgrau mit schmaler Titelschrift und gut lesbarer Grotesk im Text. |
| `basix-schiefer` | Schiefergrau mit Koralle; geometrische Schrift Poppins; Tabellenkopf in Schiefer | Basix-Aufbau in kühlem Schiefergrau mit Korallenrot als sparsamem Akzent und geometrischer Schrift. |
| `basix-graphit` | dunkler Grund Graphit; helle Schrift; Messing als Akzent; Schrift Atkinson Hyperlegible | Basix-Aufbau auf dunklem Graphitgrund mit heller Schrift, Messingakzent und gut lesbarer Grotesk. |
| `basix-zeitung` | Antiqua und Slab statt Grotesk; Titel zentriert zwischen zwei Linien; Überschrift 2 in Kapitälchen; Schwarz mit Rot statt Braun | Zeitungsbild mit Antiqua im Blocksatz, Slab-Titeln zwischen Linien, Kapitälchen und einem roten Tupfer. |
| `basix-technisch` | Mono-Schrift IBM Plex Mono für Überschriften; nummerierte Überschriften 1 / 1.1 / 1.1.1; Tabellen mit vollem Raster; Blau und Signalorange | Technischer Aufbau mit Mono-Überschriften, nummerierten Kapiteln, Raster-Tabellen und Signalorange. |
| `basix-minimal` | keine Flächen und keine Akzentfarbe; leichte Überschriften; Ränder 30 mm; Zeilenabstand 1,65 | Reduziert auf Schrift und Weissraum: keine Flächen, keine Farbe, leichte Überschriften und weite Ränder. |
| `basix-plakativ` | riesige schmale Titel in Versalien; Überschrift 1 auf gelbem Balken; Schwarz und Signalgelb; kräftige Kastenflächen | Laute Gestaltung mit riesigen schmalen Versaltiteln, gelben Balken hinter den Kapiteln und kräftigen Kästen. |
| `dossier-linie-oben` | Linie über statt unter Überschriften; mehr Abstand vor Überschrift 1 und 2; Titel und Kastentitel lesbar dunkler | Das FaBe-Arbeitsdossier, bei dem die Linien über statt unter den Überschriften stehen. |
| `dossier-leicht` | Überschriften 1 und 2 nicht fett; keine Nummern vor den Überschriften; Titel nicht fett; Titel und Kastentitel lesbar dunkler | Das Arbeitsdossier mit leichten, nicht fetten und nicht nummerierten Überschriften, sonst wie das Original. |
| `dossier-kompakt` | Text 10 pt, Zeile 1,15, nach 3 pt; kleinere Überschriften; Tabellenkopf hell statt Espresso; Ränder 10 mm; Titel und Kastentitel lesbar dunkler | Das Arbeitsdossier so, wie die Muster es setzen: Text 10 pt mit Zeilenabstand 1,15, engere Abstände und heller Tabellenkopf. |
| `dossier-haselnuss` | kühleres Graubraun (4A3B33, A89580); Kastenränder durchgezogen statt gestrichelt; Titel und Kastentitel lesbar dunkler | Das Arbeitsdossier in kühlerem, grauerem Braun; Kästen mit durchgezogenem statt gestricheltem Rand. |
| `dossier-petrol` | Petrol und Seegrün statt Braun; Schrift Atkinson Hyperlegible; Titel lesbar in Petrol | Alle Dossier-Bausteine in Petrol und Seegrün mit der gut lesbaren Atkinson Hyperlegible. |
| `dossier-aubergine` | Aubergine und Malve; Antiqua Source Serif 4; Titel lesbar in Aubergine | Die Dossier-Ausstattung in Aubergine und Malve, gesetzt in der Antiqua Source Serif 4. |
| `dossier-anthrazit` | Anthrazit und Senfgelb; schmale Titel Barlow Condensed; Text in Poppins | Die Dossier-Bausteine in Anthrazit mit Senfgelb als Linienfarbe und schmalen Titeln in Barlow Condensed. |
| `dossier-ziegel` | Ziegelrot und Terrakotta; Slab-Schrift Zilla Slab; Titel lesbar in Ziegelrot | Die Dossier-Ausstattung in Ziegelrot und Terrakotta mit der Slab-Schrift Zilla Slab. |
| `dossier-akademisch` | Antiqua Source Serif 4 im Blocksatz; Überschriften 1 bis 3 nummeriert; Vorlage Fussnote; Tabellen nur mit schwarzen Linien | Wissenschaftlicher Satz: Antiqua im Blocksatz, dreistufig nummerierte Überschriften, Fussnotenstil und ruhige Linien-Tabellen. |
| `dossier-verspielt` | Kästen als farbige Flächen ohne Rand; Überschrift 1 auf Lila-Fläche; Kreispunkte in Koralle; geometrische Schrift Poppins | Fröhliche Lernunterlage mit kräftigen Pastellflächen statt Rändern, Kreispunkten und Lila mit Koralle. |
| `dossier-werkstatt` | Mono-Schrift IBM Plex Mono für Titel; Raster-Tabellen mit schwarzem Kopf; Aufzählung mit Kästchen; Grün nur für «Fertig, wenn» | Arbeitsblatt-Look wie aus der Werkstatt: Mono-Titel, nummerierte Abschnitte, Raster-Tabellen und Ankreuzkästchen als Aufzählung. |
| `dossier-magazin` | Slab-Titel Zilla Slab, Text Inter; dicker Strich über Überschrift 1; grosse Zitate ohne Kursiv; Orange als einziger Akzent | Magazin-Aufmachung mit grossen Slab-Titeln, kräftigem Orangestrich über den Kapiteln und grossen Zitaten. |
| `ls101-weiss` | weisser statt sandfarbener Grund; Topbar 4 mm statt 1,8 mm; Fortschrittsspur in Sand | Die LS-1.01-Folien auf weissem Grund mit kräftigerer Topbar; Akzentlinie und Abschnittsfolie wie im Original. |
| `ls101-seitenbalken` | senkrechter Balken links statt Linie unter dem Titel; Titel nicht in Versalien, 36 pt; keine Topbar | Die LS-1.01-Folien mit senkrechtem Balken links vom Titel statt der Linie darunter und Titeln in normaler Schreibung. |
| `ls101-espresso` | dunkler Espresso-Grund (5B3A29); Schrift in Sand und Weiss; Abschnittsfolie noch dunkler | Die LS-1.01-Folien umgekehrt: Espresso-Grund mit Sandschrift, Topbar und Akzentlinie in Tan. |
| `ls101-nacht` | dunkler Grund 241812 auf allen Folien; Ringe auf allen Folien statt nur im Abschnitt; Abschnittsfolie umgekehrt hell | Die LS-1.01-Folien auf fast schwarzem Grund wie die Abschnittsfolie, mit Ringen auf jeder Folie; Abschnitte hell. |
| `folie-tanne` | Tannengrün statt Braun; Titel in Source Serif 4; Text in Atkinson Hyperlegible | Helle Folien in Tannengrün mit Antiqua-Titeln, grüner Topbar und dunkelgrünen Abschnittsfolien. |
| `folie-nachtblau` | dunkler Grund Nachtblau; schmale Titel Barlow Condensed; Gold als Akzent; Abschnittsfolie hell | Dunkle Folien in Nachtblau mit schmalen Versaltiteln in Barlow Condensed und goldenem Akzent; Abschnitte hell. |
| `folie-koralle` | Schiefer und Koralle statt Braun; geometrische Schrift Poppins; Abschnittsfolie in Koralle | Helle Folien in Schiefergrau mit Korallenpunkt, geometrischer Schrift und Abschnittsfolien in Koralle. |
| `folie-petrol` | dunkler Grund Petrol; Türkis als Akzent; Ringe auf allen Folien; Schrift Atkinson Hyperlegible | Dunkle Petrol-Folien mit Türkis-Akzent, Ringen in jeder Ecke und der gut lesbaren Atkinson Hyperlegible. |
| `folie-plakativ` | riesige Titel 54 pt in Barlow Condensed; breiter gelber Balken statt feiner Linie; Schwarz und Gelb; Abschnittsfolie gelb | Plakative Folien auf Schwarz: riesige schmale Versaltitel, ein breiter gelber Balken und Abschnitte ganz in Gelb. |
| `folie-minimal` | keine Topbar, keine Akzentlinie; leichte Titel ohne Versalien; nur Grautöne; Abschnitt hell mit Haarlinie | Stille weisse Folien: kein Balken, keine Fläche, nur eine Haarlinie unten und leichte grosse Titel. |
| `folie-technisch` | Mono-Titel IBM Plex Mono; Rasterlinien im Master; dunkler Grund mit Cyan; Abschnittsfolie hell | Technische Folien auf dunklem Blauschwarz mit Mono-Titeln, Rasterlinien und cyanfarbenen Markierungen. |
| `folie-verspielt` | bunte Kreise im Master; abgerundete Akzentform statt Linie; Lila, Koralle, Mint; geometrische Schrift Poppins | Fröhliche helle Folien mit bunten Kreisen in den Ecken, runden Kacheln und Lila-Koralle-Abschnitten. |
| `frei-bericht` | – (freies Design) | Sachlicher Bericht mit nummerierten Kapiteln, blauer Kapitellinie und gut lesbaren Tabellen. |
| `frei-brief` | – (freies Design) | Ruhiger Geschäftsbrief in Antiqua mit feinem Weinrot, viel Rand und dezenter Kopfzeile. |
| `frei-protokoll` | – (freies Design) | Nüchternes Protokoll mit Mono-Zeitangaben, Traktanden als nummerierte Überschriften und Rastertabelle für Beschlüsse. |
| `frei-einladung` | – (freies Design) | Festliche Einladung mit zentriertem grossem Antiqua-Titel, Goldlinien und viel Luft. |
| `frei-flyer` | – (freies Design) | Werbeflyer mit grossem schmalem Versaltitel, orangefarbenem Balken und kräftigen Infokästen. |
| `frei-newsletter` | – (freies Design) | Frischer Newsletter mit Slab-Titeln, grünen Rubrikmarken in Kapitälchen und hellen Infoflächen. |
| `frei-handout` | – (freies Design) | Dichtes Handout für Vorträge: kleine Schrift, klare fette Überschriften mit Balken links und schmale Ränder. |
| `frei-arbeitsblatt` | – (freies Design) | Gut lesbares Arbeitsblatt für Lernende: grosse Schrift, nummerierte Aufgaben, Hilfe-Kästen gestrichelt. |
| `frei-lebenslauf` | – (freies Design) | Moderner Lebenslauf mit grossem Namen in Poppins, kleinen Versal-Rubriken und feinen Trennlinien. |
| `frei-urkunde` | – (freies Design) | Urkunde oder Zertifikat mit zentrierter Antiqua, Versal-Titel mit weiter Laufweite und doppelten Goldlinien. |
| `frei-projektplan` | – (freies Design) | Projektplan mit Mono-Kennzahlen, nummerierten Arbeitspaketen, Rastertabellen und Ampelfarben als Akzent. |
| `frei-konzept` | – (freies Design) | Ruhiges Konzeptpapier in warmem Grau mit Salbeigrün, leichten Überschriften und Kernsätzen auf heller Fläche. |
| `frei-folie-vortrag` | – (freies Design) | Klare helle Vortragsfolien mit blauer Kante links, Inter für alles und blauen Abschnittsfolien. |
| `frei-folie-workshop` | – (freies Design) | Lebendige Workshop-Folien auf warmem Weiss mit orangem Kopfband, grünen Markierungen und Poppins. |
| `frei-folie-keynote` | – (freies Design) | Dunkle Bühnenfolien in Anthrazit mit violettem Akzent, grossen leichten Titeln und viel Ruhe. |
| `frei-folie-seminar` | – (freies Design) | Ruhige Seminarfolien auf hellem Sand mit Salbeigrün, Slab-Titeln und gut lesbarem Text. |

## Original 1: Basix Pro (`basix-pro`, D1)

**Farbrollen** (Vorschlag, wie Analyse B(b)): hintergrund FFFFFF, text 241812, ueberschrift 5B3A29, akzent C49A6C, flaeche F4EEE7, linie DCDAD9 (Tabellen- und Verzeichnislinie in D1). Töne: dunkel 241812, espresso 5B3A29, tan C49A6C, hyperlink 976B3F, band F4EEE7, tabellenlinie DCDAD9, graubraun 8C7B6B, akzent-tief A27341.
**Ränder** 12,7 mm rundum (`sectPr/pgMar` 720 Twips) [gelesen].

| Teil | Original [gelesen] | Paket |
|---|---|---|
| Tabelle | Mustertabelle `document.xml`: Kopf 5B3A29 weiss fett, jede zweite Zeile F4EEE7, nur waagrechte Linien DCDAD9 sz4 | `kopf ~espresso`, `kopfText #FFFFFF`, `band ~band`, `linie ~tabellenlinie`, 0,5 pt, `nurWaagrecht: true` (1:1; «fett» ist kein Vertragsfeld) |
| Liste | `numbering.xml` numId 29: ▪ (Wingdings F0A7) 5B3A29, Einzug 0,5 cm; numId 30: «1.» fett 5B3A29 | `zeichen ['▪','–','◦','▪']`, `farbe ~espresso`, `nummerFett: true`. D1 definiert nur Ebene 1; Ebenen 2 bis 4 sind die Werkzeug-Vorgabe |
| Kopf-/Fusszeile | Formatvorlagen 8 pt 5B3A29; `footer2.xml`: Linie oben sz4 C49A6C; Seitenzahl-Textfeld Füllung 976B3F, weiss fett 8 pt | `groesse 8`, `farbe ~espresso`, `linie { wo: 'oben', breite 0,5, farbe ~tan }` (gemeint: Linie über der Fusszeile), `seitenzahl { kasten ~hyperlink, text #FFFFFF, fett }` |
| Kästen | nur Zitatkasten: 1-Zellen-Tabelle Füllung 241812, Zellrand 24 pt, Schrift F4EEE7 | `keyline` (Kernsatz): Fläche ~dunkel, `randStil 'keiner'`, Titel/Text ~band |

### Formatvorlagen D1: Wert im Original → Wert im Paket
Spalte 2 ist automatisch aus `word/styles.xml` gelesen (Kette `basedOn` bis `docDefaults` aufgelöst; Grössen pt, Abstände pt, Einzüge mm, Linien «Breite Farbe Abstand»). Spalte 3 vergleicht Feld für Feld mit dem Paket; «gleich» = alle Felder gleich (Zeilenabstand auf 0,06 genau). Zusätzlich gemeldet: Merkmale, die der Vertrag nicht kennt.

| Formatvorlage (styleId → Id) | Original, aufgelöst mit basedOn und docDefaults | Abgleich (Original → Paket) |
|---|---|---|
| Standard → `standard` | schrift TeX Gyre Adventor; groesse 10; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,5; danach 6; ausrichtung block | gleich |
| Titel → `titel` | schrift TeX Gyre Adventor; groesse 34; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,079; ausrichtung links | gleich |
| berschrift1 → `u1` | schrift TeX Gyre Adventor; groesse 22; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,05; davor 36; ausrichtung links | gleich · im Original zusätzlich: nicht vom nächsten trennen |
| berschrift2 → `u2` | schrift TeX Gyre Adventor; groesse 13; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1,25; davor 16; danach 4; ausrichtung links | gleich · im Original zusätzlich: nicht vom nächsten trennen |
| berschrift3 → `u3` | schrift TeX Gyre Adventor; groesse 11; fett ja; kursiv nein; farbe #241812; zeilenhoehe 1,25; davor 12; danach 3; ausrichtung links | gleich · im Original zusätzlich: nicht vom nächsten trennen |
| berschrift4 → `u4` | schrift Century Gothic; groesse 10; fett nein; kursiv ja; farbe #A27341; zeilenhoehe 1,5; davor 4; danach 6; ausrichtung block | gleich · im Original zusätzlich: nicht vom nächsten trennen, Nummerierung numId 7 |
| Zitat → `zitat` | schrift TeX Gyre Adventor; groesse 12; fett nein; kursiv ja; farbe #F4EEE7; zeilenhoehe 1,5; davor 18; danach 18; ausrichtung block; flaeche #241812; einzugLinks 8,47; einzugRechts 8,47 | gleich |
| Untertitel → `untertitel` | schrift TeX Gyre Adventor; groesse 14; fett nein; kursiv nein; farbe #5B3A29; zeilenhoehe 1,3; davor 8; ausrichtung links | gleich |
| Kicker → `kicker` | schrift TeX Gyre Adventor; groesse 11; fett nein; kursiv nein; farbe #976B3F; zeilenhoehe 1,3; danach 8; ausrichtung links | gleich |
| Titelangaben → `titelangaben` | schrift TeX Gyre Adventor; groesse 8; fett nein; kursiv nein; farbe #5B3A29; zeilenhoehe 1,35; davor 24; ausrichtung links | gleich |
| Kontakt → `kontakt` | schrift TeX Gyre Adventor; groesse 8; fett nein; kursiv nein; farbe #F4EEE7; zeilenhoehe 1,1; ausrichtung rechts | gleich |
| Akzentstrich → `akzentstrich` | schrift TeX Gyre Adventor; groesse 2; fett nein; kursiv nein; farbe #241812; zeilenhoehe 4.0 pt exakt; davor 5; danach 24; ausrichtung links; linieUnten 3.0 pt #C49A6C Abst. 0; einzugRechts 176,14 | zeilenhoehe: 4.0 pt exakt → 2 · im Original zusätzlich: nicht vom nächsten trennen |
| Tabellentext → `tabellentext` | schrift TeX Gyre Adventor; groesse 9; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,35; ausrichtung links | gleich |
| Beschriftung → `beschriftung` | schrift TeX Gyre Adventor; groesse 8; fett nein; kursiv nein; farbe #5B3A29; zeilenhoehe 1,079; davor 12; danach 5; ausrichtung links | gleich · im Original zusätzlich: nicht vom nächsten trennen |
| Kopfzeile → `kopfzeile` | schrift TeX Gyre Adventor; groesse 8; fett nein; kursiv nein; farbe #5B3A29; zeilenhoehe 1,079; ausrichtung rechts | gleich |
| Fuzeile → `fusszeile` | schrift TeX Gyre Adventor; groesse 8; fett nein; kursiv nein; farbe #5B3A29; zeilenhoehe 1,079; ausrichtung links | gleich |
| Verzeichnis1 → `verzeichnis1` | schrift TeX Gyre Adventor; groesse 10; fett ja; kursiv nein; farbe #241812; zeilenhoehe 1,25; davor 8; danach 3; ausrichtung links; linieUnten 0.5 pt #DCDAD9 Abst. 3 | gleich |
| Verzeichnis2 → `verzeichnis2` | schrift TeX Gyre Adventor; groesse 10; fett nein; kursiv nein; farbe #5B3A29; zeilenhoehe 1,25; davor 3; danach 3; ausrichtung links; linieUnten 0.5 pt #DCDAD9 Abst. 3; einzugLinks 6,35 | gleich |
| Verzeichnis3 → `verzeichnis3` | schrift Century Gothic; groesse 10; fett nein; kursiv ja; farbe #241812; zeilenhoehe 1; ausrichtung block; einzugLinks 7,76 | gleich |
| Abbildungsverzeichnis → `abbildungsverzeichnis` | schrift TeX Gyre Adventor; groesse 10; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,25; davor 3; danach 3; ausrichtung links; linieUnten 0.5 pt #DCDAD9 Abst. 3 | gleich |
| Listenabsatz → `listenabsatz` | schrift TeX Gyre Adventor; groesse 10; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,35; danach 4; ausrichtung block | gleich |
| Aufzaehlung → `aufzaehlung` | schrift TeX Gyre Adventor; groesse 10; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,35; danach 4; ausrichtung block | gleich · im Original zusätzlich: Nummerierung numId 29 |
| Nummerierung → `nummerierung` | schrift TeX Gyre Adventor; groesse 10; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,35; danach 4; ausrichtung block | gleich · im Original zusätzlich: Nummerierung numId 30 |
| IntensivesZitat → `zitat-intensiv` | schrift TeX Gyre Adventor; groesse 10; fett nein; kursiv ja; farbe #A27341; zeilenhoehe 1,5; davor 18; danach 18; ausrichtung mitte; linieUnten 0.5 pt #A27341 Abst. 10; linieOben 0.5 pt #A27341 Abst. 10; einzugLinks 15,24; einzugRechts 15,24 | gleich |
| Inhaltsverzeichnisberschrift → `verzeichnis-titel` | schrift Century Gothic; groesse 14; fett nein; kursiv nein; farbe #A27341; zeilenhoehe 1,15; davor 24; ausrichtung links | gleich · im Original zusätzlich: nicht vom nächsten trennen, Nummerierung numId 0 |
| KeinLeerraum → `kein-leerraum` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1; ausrichtung links | gleich |
| berschriftKalenderwochen → `kalenderwochen` | schrift TeX Gyre Adventor; groesse 30; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1; danach 6; ausrichtung block; linieUnten 3.0 pt #C49A6C Abst. 1 | gleich |
| Lernziele → `lernziele` | schrift TeX Gyre Adventor; groesse 14; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1; danach 6; ausrichtung block; linieUnten 1.5 pt #C49A6C Abst. 1 | gleich |
| Schneberschrift → `schoene-ueberschrift` | schrift TeX Gyre Adventor; groesse 14; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1; davor 3; danach 3; ausrichtung block; linieUnten 1.5 pt #C49A6C Abst. 1 | gleich |
| Arbeitsauftragsleiste → `arbeitsauftragsleiste` | schrift TeX Gyre Adventor; groesse 9; fett ja; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; danach 6; ausrichtung block | gleich |
| Praxissituation → `praxissituation` | schrift TeX Gyre Adventor; groesse 12; fett ja; kursiv nein; farbe #976B3F; zeilenhoehe 1; danach 8; ausrichtung block; laufweite 1,7; unterstrichen ja | gleich |
| Unterrichtsplanung → `unterrichtsplanung` | schrift TeX Gyre Adventor; groesse 10; fett ja; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; danach 6; ausrichtung block | gleich |
| Glossartext → `glossartext` | schrift TeX Gyre Adventor; groesse 10; fett ja; kursiv nein; farbe #241812; zeilenhoehe 1; danach 6; ausrichtung block | gleich |
| Glossar → `glossar` | schrift TeX Gyre Adventor; groesse 12; fett ja; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; ausrichtung block; laufweite 1,4 | gleich |
| Lernzieltext → `lernzieltext` | schrift TeX Gyre Adventor; groesse 10; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,3; ausrichtung block; einzugLinks -0,6 | gleich · im Original zusätzlich: Rahmen (framePr) |
| LernzielK-Stufe → `lernziel-kstufe` | schrift TeX Gyre Adventor; groesse 12; fett ja; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; ausrichtung mitte | gleich · im Original zusätzlich: Rahmen (framePr) |
| Sieknnen → `sie-koennen` | schrift TeX Gyre Adventor; groesse 12; fett ja; kursiv nein; farbe #442B1E; zeilenhoehe 1; danach 6; ausrichtung block | gleich |
| Vorwissenfragen → `vorwissenfragen` | schrift TeX Gyre Adventor; groesse 15; fett ja; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; ausrichtung mitte | gleich |
| Vorwissen-Text → `vorwissen-text` | schrift TeX Gyre Adventor; groesse 10; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,3; ausrichtung block | gleich |
| TitelHilfe → `hilfe-titel` | schrift TeX Gyre Adventor; groesse 12; fett ja; kursiv nein; farbe #976B3F; zeilenhoehe 1,15; ausrichtung block; laufweite 1,5 | gleich |
| Hilfetext → `hilfetext` | schrift TeX Gyre Adventor; groesse 10; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,15; ausrichtung block | gleich |
| KWWochentitel → `kw-wochentitel` | schrift TeX Gyre Adventor; groesse 22; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1; danach 6; ausrichtung block | gleich |
| KWLerncheck → `kw-lerncheck` | schrift TeX Gyre Adventor; groesse 20; fett ja; kursiv nein; farbe #976B3F; zeilenhoehe 1,15; davor 4; danach 4; ausrichtung links; linieUnten 3.0 pt #C49A6C Abst. 1 | gleich |
| Gehirnvorwissen → `gehirnvorwissen` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,079; danach 2; ausrichtung links | gleich |
| Titelseite → `titelseite` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,079; danach 2; ausrichtung links | gleich |
| TitelseiteAlles → `titelseite-alles` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,079; danach 2; ausrichtung links | gleich |

Paket-Vorlagen **ohne** eigene Formatvorlage in D1 [abgeleitet]: `hinweis` (9 pt 5B3A29, 1,35: Grösse von Tabellentext, Farbe von Beschriftung), `folientitel` (32 pt 241812 nicht fett 1,05: wie Überschrift 1), `folientext` (20 pt 241812 1,3). Sie stehen nur drin, weil jedes Paket die 9 Standard-Vorlagen tragen muss.

## Original 2: FaBe Arbeitsdossier (`fabe-arbeitsdossier`, D2)

**Farbrollen:** hintergrund FFFFFF, text 241812, ueberschrift 5B3A29, akzent C49A6C, flaeche F4EEE7, linie E3D8CA (haarlinie). **Töne** (`stil.toene`, aus D2-Tabelle «FARBE» und Füllungen [gelesen]): fliesstext 241812, espresso 5B3A29, tan C49A6C, hyperlink 976B3F, massstab 442B1E, glossar-begriff 704A38, kastenweiss FBF8F3, zusatzauftrag DCC3AB, praxissituation F4EEE7, beige-hell F3EAE1, lernzieltext E5D7C7, lernkontrolle 0A3217, haarlinie E3D8CA, glossar-rahmen B87F62, analyse-hell E7D4CA, analyse-dunkel D0AA96, ueberschrift2 6F4833, akzent-tief A27341. **Ränder** 12,7 mm.

| Teil | Original [gelesen] | Paket |
|---|---|---|
| Tabelle | Tabellenköpfe 5B3A29 weiss; Zellrahmen Haarlinie sz4 E3D8CA (33 bis 48×) | `kopf ~espresso`, `kopfText #FFFFFF`, `band null`, `linie ~haarlinie` 0,5 pt, `nurWaagrecht: false`; als Hinweis (kein Vertragsfeld) `glossar { begriff ~glossar-begriff, begriffText #FFFFFF, definition ~beige-hell, rand ~glossar-rahmen }` |
| Liste | numId 8: ▪ / o (Courier) / ▪ / • (Symbol), Ebene 1 in 5B3A29 | `zeichen ['▪','◦','▪','•']`, `farbe ~espresso` («o» in Courier als ◦) |
| Kopf-/Fusszeile | `header2.xml` 2 Zeilen 10 pt 5B3A29 (Zeile 1 fett); `footer2.xml` nur Seitenzahl, zentriert, fett 10 pt 5B3A29 | `groesse 10`, `farbe ~espresso`, `linie null`, `seitenzahl { kasten null, text ~espresso, fett true }`; Zentrierung über Vorlage `fusszeile` (`ausrichtung 'mitte'`) |

**Kästen: Zuordnung Baustein → Kastenart** (Tabellennummer = Reihenfolge der 32 Tabellen in `document.xml`, Füllung/Rand/Schrift dort gelesen):

| Baustein D2 | Tabelle | Original | Kastenart | Begründung |
|---|---|---|---|---|
| HILFE | 15 | FBF8F3, gestrichelt sz6 C49A6C, Titel 976B3F | `hilfe` | gleiche Rolle («Hilfe:») |
| Zusatzauftrag für Schnellere | 16 | DCC3AB, gestrichelt sz6 C49A6C, Schrift 5B3A29 | `schneller` | «Schneller fertig?» ist der Zusatzauftrag |
| Praxissituation (Ankerfall) | 9 | F4EEE7, Linie links sz24 C49A6C, Titel 976B3F | `ankerfall` | gleiche Rolle |
| Arbeitsleiste ZEIT / SOZIALFORM / HILFSMITTEL | 18 bis 27 | 5B3A29, Haarlinie E3D8CA, weiss | `meta` (Auftragskopf) | Felder Zeit, Sozialform, Hilfsmittel |
| Lernziel mit K-Badge | 5, 8, 10 | Badge 5B3A29 weiss, Text E5D7C7, Rand sz12 C49A6C | `lzbar` | Lernzielleiste mit Nummer, K-Stufe, Text; Badge-Farbe als Titel ~espresso [angenähert: zwei Zellfarben, der Vertrag hat eine Fläche] |
| Massstab | 17 | 442B1E, weiss, ohne Rand | `end` («Fertig, wenn») | Massstab = Erfolgskriterium |
| Lerncheck | 28, 29 | Skala 442B1E / 5B3A29 / 976B3F / C49A6C, Zeilen F3EAE1 | `scale` | vierstufige Skala; Fläche ~beige-hell. Die vier Stufenfarben haben kein Vertragsfeld |
| Erkenntnisbox | 30 | F3EAE1, Haarlinie, Titel 5B3A29 | `refl` | «Wichtigste Erkenntnisse / Offene Fragen» = Reflexion |
| Vorwissensfragen | 2 bis 4 | Nummernkasten 5B3A29, Rand sz12 C49A6C | `kq` (Kernfrage) | Einstiegsfragen; Nummernfläche hat kein Feld |
| Ihre Notizen | 11, 12 | Kopf 5B3A29, Zellen weiss/F3EAE1 | `notes` | gleiche Rolle |
| Praxis- und Vorbereitungsauftrag | 31 | F4EEE7, Linie links sz24 976B3F | `band` | Auftrag mit Titel; nächstliegende Art mit Titel und Linie |

Ohne Kastenart: Schreibgerüst (Tabelle 14: FBF8F3, gestrichelt, Schrift 976B3F; keine passende Art), Glossar (Tabelle 6, ist eine Tabelle, siehe `tabelle.glossar`), Unterrichtsplanung (Tabelle 7, Zeile Lernkontrolle 0A3217, Ton `lernkontrolle` liegt bei), Analysetabelle (Tabelle 13, Töne `analyse-hell/-dunkel` liegen bei), Antwortfelder.

### Formatvorlagen D2: Wert im Original → Wert im Paket

| Formatvorlage (styleId → Id) | Original, aufgelöst mit basedOn und docDefaults | Abgleich (Original → Paket) |
|---|---|---|
| Standard → `standard` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,079; danach 2; ausrichtung links | gleich |
| Titel → `titel` | schrift Century Gothic; groesse 45; fett ja; kursiv nein; farbe #C49A6C; zeilenhoehe 1; ausrichtung links; laufweite -0,5 | gleich |
| berschrift1 → `u1` | schrift Century Gothic; groesse 20; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1; danach 2; ausrichtung links; linieUnten 3.0 pt #976B3F Abst. 1 | einzugLinks: – → 7,62, einzugErste: – → -7,62 · im Original zusätzlich: Nummerierung numId 7 |
| berschrift2 → `u2` | schrift Century Gothic; groesse 14; fett ja; kursiv nein; farbe #6F4833; zeilenhoehe 1; danach 2; ausrichtung links; linieUnten 1.5 pt #C49A6C Abst. 1; einzugLinks 12,51; einzugErste -12,51 | gleich · im Original zusätzlich: Nummerierung numId 7 |
| berschrift3 → `u3` | schrift Century Gothic; groesse 12; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1,15; davor 3; danach 4; ausrichtung links; linieUnten 1.0 pt #C49A6C Abst. 1 | gleich |
| berschrift4 → `u4` | schrift Century Gothic; groesse 11; fett nein; kursiv ja; farbe #A27341; zeilenhoehe 1,079; davor 4; danach 2; ausrichtung links | gleich · im Original zusätzlich: nicht vom nächsten trennen, Nummerierung numId 7 |
| Zitat → `zitat` | schrift Century Gothic; groesse 11; fett nein; kursiv ja; farbe #704A38; zeilenhoehe 1,079; davor 8; danach 8; ausrichtung mitte | gleich |
| Untertitel → `untertitel` | schrift Century Gothic; groesse 20; fett nein; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; danach 3; ausrichtung links; laufweite 0,75 | gleich |
| Beschriftung → `beschriftung` | schrift Century Gothic; groesse 9; fett nein; kursiv ja; farbe #5B3A29; zeilenhoehe 1; danach 10; ausrichtung links | gleich |
| Kopfzeile → `kopfzeile` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1; ausrichtung links | groesse: 11 → 10, farbe: #241812 → #5B3A29 |
| Fuzeile → `fusszeile` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1; ausrichtung links | groesse: 11 → 10, fett: nein → ja, farbe: #241812 → #5B3A29, ausrichtung: links → mitte |
| Verzeichnis1 → `verzeichnis1` | schrift Century Gothic; groesse 10; fett ja; kursiv nein; farbe #241812; zeilenhoehe 1,079; davor 6; danach 6; ausrichtung links; versal gross | gleich |
| Verzeichnis2 → `verzeichnis2` | schrift Century Gothic; groesse 10; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,079; ausrichtung links; einzugLinks 3,88; versal kapitaelchen | gleich |
| Verzeichnis3 → `verzeichnis3` | schrift Century Gothic; groesse 10; fett nein; kursiv ja; farbe #241812; zeilenhoehe 1; ausrichtung links; einzugLinks 7,76 | gleich |
| Listenabsatz → `listenabsatz` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1; danach 2; ausrichtung links | einzugLinks: – → 12,7, einzugErste: – → -6,35 · im Original zusätzlich: Nummerierung numId 8 |
| IntensivesZitat → `zitat-intensiv` | schrift Century Gothic; groesse 11; fett nein; kursiv ja; farbe #A27341; zeilenhoehe 1,079; davor 18; danach 18; ausrichtung mitte; linieUnten 0.5 pt #A27341 Abst. 10; linieOben 0.5 pt #A27341 Abst. 10; einzugLinks 15,24; einzugRechts 15,24 | gleich |
| Inhaltsverzeichnisberschrift → `verzeichnis-titel` | schrift Century Gothic; groesse 14; fett ja; kursiv nein; farbe #A27341; zeilenhoehe 1,15; davor 24; ausrichtung links | gleich · im Original zusätzlich: nicht vom nächsten trennen, Nummerierung numId 0 |
| KeinLeerraum → `kein-leerraum` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1; ausrichtung links | gleich |
| berschriftKalenderwochen → `kalenderwochen` | schrift Century Gothic; groesse 30; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1; danach 2; ausrichtung block; linieUnten 3.0 pt #C49A6C Abst. 1 | gleich |
| Lernziele → `lernziele` | schrift Century Gothic; groesse 14; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1; danach 2; ausrichtung links; linieUnten 1.5 pt #C49A6C Abst. 1 | gleich |
| Schneberschrift → `schoene-ueberschrift` | schrift Century Gothic; groesse 14; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1; davor 3; danach 3; ausrichtung links; linieUnten 1.5 pt #C49A6C Abst. 1 | gleich |
| Arbeitsauftragsleiste → `arbeitsauftragsleiste` | schrift Century Gothic; groesse 9; fett ja; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; danach 2; ausrichtung links | gleich |
| Praxissituation → `praxissituation` | schrift Century Gothic; groesse 12; fett ja; kursiv nein; farbe #976B3F; zeilenhoehe 1; danach 8; ausrichtung links; laufweite 1,7; unterstrichen ja | gleich |
| Unterrichtsplanung → `unterrichtsplanung` | schrift Century Gothic; groesse 11; fett ja; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; danach 2; ausrichtung links | gleich |
| Glossartext → `glossartext` | schrift Century Gothic; groesse 11; fett ja; kursiv nein; farbe #241812; zeilenhoehe 1; danach 2; ausrichtung links | gleich |
| Glossar → `glossar` | schrift Century Gothic; groesse 12; fett ja; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; ausrichtung links; laufweite 1,4 | gleich |
| Lernzieltext → `lernzieltext` | schrift Century Gothic; groesse 10; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,3; ausrichtung links; einzugLinks -0,6 | gleich · im Original zusätzlich: Rahmen (framePr) |
| LernzielK-Stufe → `lernziel-kstufe` | schrift Century Gothic; groesse 12; fett ja; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; ausrichtung mitte | gleich · im Original zusätzlich: Rahmen (framePr) |
| Sieknnen → `sie-koennen` | schrift Century Gothic; groesse 12; fett ja; kursiv nein; farbe #442B1E; zeilenhoehe 1; danach 2; ausrichtung links | gleich |
| Vorwissenfragen → `vorwissenfragen` | schrift Century Gothic; groesse 15; fett ja; kursiv nein; farbe #FFFFFF; zeilenhoehe 1; ausrichtung mitte | gleich |
| Vorwissen-Text → `vorwissen-text` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,3; ausrichtung links | gleich |
| TitelHilfe → `hilfe-titel` | schrift Century Gothic; groesse 12; fett ja; kursiv nein; farbe #976B3F; zeilenhoehe 1,15; ausrichtung links; laufweite 1,5 | gleich |
| Hilfetext → `hilfetext` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,15; ausrichtung links | gleich |
| KWWochentitel → `kw-wochentitel` | schrift Century Gothic; groesse 22; fett ja; kursiv nein; farbe #5B3A29; zeilenhoehe 1; danach 2; ausrichtung block | gleich |
| KWLerncheck → `kw-lerncheck` | schrift Century Gothic; groesse 20; fett ja; kursiv nein; farbe #976B3F; zeilenhoehe 1,15; davor 4; danach 4; ausrichtung links; linieUnten 3.0 pt #C49A6C Abst. 1 | gleich |
| Gehirnvorwissen → `gehirnvorwissen` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,079; danach 2; ausrichtung links | gleich |
| Titelseite → `titelseite` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,079; danach 2; ausrichtung links | gleich |
| TitelseiteAlles → `titelseite-alles` | schrift Century Gothic; groesse 11; fett nein; kursiv nein; farbe #241812; zeilenhoehe 1,079; danach 2; ausrichtung links | gleich |

Hinweise zur Tabelle: Kopf- und Fusszeile haben in D2 als Formatvorlage nur Tabulatoren; die Werte im Paket (10 pt 5B3A29, Fusszeile fett zentriert) stammen aus der direkten Formatierung in `header2.xml`/`footer2.xml` [gelesen]. Die Einzüge von Überschrift 1 (7,62 mm hängend) und Listenabsatz (12,7 / 6,35 mm) kommen aus `numbering.xml` (numId 7 Ebene 1: 432/432 Twips; numId 8: 720/360) [gelesen], nicht aus `styles.xml`. `nummer: '1'` / `'1.1'` bei Überschrift 1/2 bildet numId 7 («%1», «%1.%2») ab. Ohne eigene Vorlage in D2 [abgeleitet]: `hinweis` (10 pt 5B3A29, 1,15 wie Hilfetext), `folientitel` (32 pt fett 5B3A29), `folientext` (20 pt).

## Original 3: Präsentation LS 1.01 (`ls101-praesentation`, D3)

Folie 338,67 × 190,5 mm (16:9, `presentation.xml sldSz`). **Farbrollen:** hintergrund F4EEE7, text 241812, ueberschrift 5B3A29, akzent C49A6C, flaeche FFFFFF (Karten), linie DCD0C2. Töne: dunkel, espresso, tan, hyperlink, spur DCD0C2, abschnitt-text C7B8A8, graubraun 8C7B6B, kachel E8E0D8, sand F4EEE7, ring (siehe unten).

**Master** (`slideMaster1.xml`): Hintergrund F4EEE7; `BASIC_Topbar` 0/0, 338,67 × 1,76 mm (63 500 EMU) C49A6C; `BASIC_ProgressTrack` 0/189,09, 338,67 × 1,41 mm DCD0C2; Fusszeile «BKU1 | BaD» als freier Textrahmen 229,3/178,5, 98,8 × 8,5 mm, Vorlage `folien-fusszeile` (12 pt 5B3A29 rechts) [gelesen, 1:1].
**Layout-Elemente** (`stil.folie.layouts`): `titel-inhalt` und `zwei-inhalte`: BASIC_TitelAkzent 10,58/40,22, 319,62 × 2,0 mm C49A6C; `nur-titel`: derselbe mit 317,5 mm (Layout 13); `abschnitt`: Hintergrund 241812, drei Ringe (Ellipse ohne Füllung, Linie 1 pt; 259,72/−34,72 Ø 108,33; 276,39/−18,06 Ø 75,0; 291,67/−2,78 Ø 44,44 mm), Trennlinie 12,7/139,7, 142,52 mm, 3 pt C49A6C; `titel`: Hintergrund F4EEE7. Platzhalter wie D3 in `layouts` (Format von `doc.layouts`: Titel 10,58/19,76 317,5 × 18,34; Inhalt 10,58/46,57 317,5 × 127,0; Vergleich zwei Spalten 153,5 mm bei 10,58 und 174,6; Titelfolie Titel 10,58/64,2 317,5 × 46,6, Untertitel 10,58/118,5; Abschnitt-Titel 10,58/62,8 255,1 × 70,6).

**Ringe angenähert:** Die Ringlinie ist C49A6C mit 22 % Deckkraft (`a:alpha 22000`); Formen haben keine Deckkraft. Das Paket rechnet die Farbe auf dem Grund 241812 vor: Ton `ring` = #473526 [gemessen].

### Textstile D3: Wert im Original → Wert im Paket
(alle [gelesen] in `slideMaster1.xml` bzw. `slideLayoutN.xml`; Schrift überall Themenschrift Century Gothic)

| Ort im Original | Original | Paket-Vorlage | Abgleich |
|---|---|---|---|
| Layouts 2, 3, 4, 6, 8 bis 13, `title` lstStyle | 40 pt, `cap="all"`, tx2 = 5B3A29; fett und Zeile 105 % aus Master | `folientitel` 40 pt fett versal gross 5B3A29 1,05 | gleich |
| Master `titleStyle` | 32 pt fett tx1 241812, Zeile 105 %, vor 0 | `u1` 32 pt fett 241812 1,05 | gleich (siehe «Abweichung vom Auftragstext») |
| Layout 2 bis 4, 6, 8 `body` lstStyle Ebene 1 | 18 pt; Master: Zeile 140 %, nach 8 pt, Farbe tx1 | `folientext` 18 pt 241812 1,4 nach 8 | gleich |
| Master `bodyStyle` Ebene 1 | 15 pt, ▪ (Arial, 70 %) accent1, Einzug 7,6 mm hängend | `standard` 15 pt 1,4 nach 8; Liste `▪ – › ▪` Farbe ~tan | Zeichengrösse 70 % und Ebene-2-Farbe 976B3F (accent2) nicht abgebildet; Ebene 2 bis 4: 14 pt nicht abgebildet (Werkzeug hat eine Folientext-Grösse) |
| Layout 1 `ctrTitle` | 48 pt fett tx2, Zeile 105 % | `titel` 48 pt fett 5B3A29 1,05 | gleich |
| Layout 1 `kicker` | 10 pt, `cap="all"`, tx2 | `folien-kicker` 10 pt versal 5B3A29 | gleich |
| Layout 1 `subTitle` | 14 pt tx2 | `folien-untertitel` 14 pt 5B3A29 | gleich |
| Layout 5 `kicker` | 25 pt, cap all, `spc="280"`, C49A6C | `abschnitt-kicker` 25 pt versal Laufweite 2,8 C49A6C | gleich |
| Layout 5 `title` | 60 pt fett, cap all, F4EEE7, Zeile 105 % | `abschnitt-titel` 60 pt fett versal F4EEE7 1,05; zusätzlich `layouts.abschnitt.titelFarbe #F4EEE7` | gleich (Anzeige im Layout braucht «editor», siehe offene Punkte) |
| Layout 5 `text` | 30 pt C7B8A8 | `abschnitt-text` 30 pt C7B8A8; `textFarbe #C7B8A8` | gleich |
| Layout 6 `leftTitle` | 20 pt fett 241812 | `spaltentitel` und `u2` 20 pt fett 241812 | gleich |
| Layout 9/10 `cardTitle`, `cardText` | 18 pt fett 5B3A29 / 15 pt 241812 | `kartentitel`, `u3` / `kartentext` | gleich |
| Layout 11 `k1` bis `k5`, `goal1` bis `goal5` | 15 pt fett FFFFFF zentriert / 15 pt 241812 | `k-stufe` / `lernziel` | gleich |
| Layout 12 `time1` bis `time6` | 15 pt fett 976B3F | `ablauf-zeit` | gleich |
| `dt`, `ftr` | 12 pt tx2 | `hinweis`, `folien-fusszeile` (rechts) | gleich |
| (kein Gegenstück) | | `zitat` 15 pt kursiv 5B3A29 | [abgeleitet] |

**Tabelle, Liste, Kästen D3:** Tabellen in den Folien: 8 einzeilige Bänder 60422F und eine Tabelle (Folie 62) mit Kopf 5B3A29 [gelesen]; Paket `kopf ~espresso`, `kopfText #FFFFFF`, Linie ~spur 1 pt (häufigste Linie: 1 pt DCD0C2, 41×) [abgeleitet]. Kästen: `tiles` und `merken` = Karte (Layout 9/10: weisses `roundRect` mit Linie DCD0C2 und CardBar 2,8 mm 976B3F → Fläche FFFFFF, Balken links 8 pt ~hyperlink); `lzbar` = Lernziele (Badge 976B3F, Trenner DCD0C2); `agenda` = Ablauf (Zeit 976B3F, Trenner DCD0C2).

### Zuordnung der 13 PowerPoint-Layouts
Grundlage: Ergänzung §2 (keine neuen Layouts).

| D3-Layout | Werkzeug | Was mitkommt | Was kein Gegenstück hat |
|---|---|---|---|
| 1 Titelfolie | `titel` | Hintergrund, Platzhalter, Titelstil als Vorlage `titel` | Logo-Grafik, Foliennummer (Medium/Feld fehlt) |
| 2 Titel und Inhalt | `titel-inhalt` | TitelAkzent, Platzhalter | Logo |
| 3/4 Arbeitsauftrag Einzel/Plenum | `titel-inhalt` | wie 2 | Bild oben rechts (Grafik 9, 43,5 mm), Titelbreite 275,2 mm statt 317,5 (ein Layout im Werkzeug) |
| 5 Abschnittsüberschrift | `abschnitt` | Grund 241812, Ringe, Trennlinie, Titel-/Textfarbe als Zusatzfeld | Kicker- und Textplatzhalter (Layout hat nur Titel), grosses Logo |
| 6 Vergleich | `zwei-inhalte` | TitelAkzent, Spaltenlage | Spaltentitel-Platzhalter (Vorlage `spaltentitel` von Hand) |
| 7 Leer | `leer` | Master | Logo |
| 8 Inhalt mit Überschrift | `titel-inhalt` (Ergänzung) | | linke Beschreibung + rechter Inhalt; nächstes wäre `zwei-inhalte` |
| 9/10 Karten 2er/3er | `titel-inhalt` | Kastenart `tiles` im Kartenstil | Kartenformen, Bild-, Titel-, Textplatzhalter je Karte |
| 11 Lernziele | `titel-inhalt` | Kastenart `lzbar`, Vorlagen `k-stufe`, `lernziel` | 5 Badges und Trenner als Layout |
| 12 Ablauf | `titel-inhalt` | Kastenart `agenda`, Vorlage `ablauf-zeit` | 6 Zeit-/Schritt-Platzhalter, Trenner |
| 13 Nur Titel | `nur-titel` | TitelAkzent 317,5 mm | Logo |

## Abweichung vom Auftragstext (mit Beleg)
Der Auftrag nennt «Folientitel 32 pt fett 241812» und «Folientext Ebene 1 15 pt». Das sind die Werte des Masters. Alle Layouts mit Titel (2, 3, 4, 6, 8 bis 13) überschreiben den Titel mit `sz="4000" cap="all"` und `schemeClr tx2` (= 5B3A29), die Inhaltslayouts (2, 3, 4, 6, 8) den Text Ebene 1 mit `sz="1800"` [gelesen, `slideLayout2.xml` lstStyle]. 75 der 77 Folien benutzen diese Layouts [Analyse A4]. Sichtbar ist also 40 pt versal 5B3A29 und 18 pt. Darum: `folientitel` = 40 pt, `folientext` = 18 pt; die Master-Werte stehen unverändert in `u1` (32 pt fett 241812) und `standard` (15 pt). Wenn David die Master-Werte als Folientitel will: in `vorlagen_bauen.py` die zwei Zeilen `D3_V['folientitel']`/`['folientext']` tauschen und neu erzeugen.

## Was aus den Originalen nicht in die Verträge passt (nicht abgebildet)

| Merkmal | Beleg | Grund |
|---|---|---|
| Akzentstrich «Zeile exakt 4 pt» | D1 `Akzentstrich` `spacing line=80 lineRule=exact` | Vertrag kennt nur Faktor: 2,0 × 2 pt Schrift = 4 pt [angenähert] |
| «nicht vom nächsten trennen» (keepNext), «Zeilen nicht trennen» | D1 Ü1 bis Ü4, Beschriftung, Akzentstrich | kein Vertragsfeld |
| Rahmen-Absatz (framePr) Lernzieltext, Lernziel K-Stufe | D1/D2 `framePr` | kein Vertragsfeld; Werte sonst übernommen |
| Rechter Tabstopp 10466 Twips in Verzeichnis 1/2, Abbildungsverzeichnis; Punkt-Füllzeichen Verzeichnis 3 | D1/D2 `w:tabs` | kein Vertragsfeld |
| Laufweite «kern» und Ligaturen aus | D1/D2 Normal `kern 0`, `ligatures none` | kein Vertragsfeld |
| Zitat ohne Innenabstand vs. Zitatkasten mit 24 pt Zellrand | D1 `Zitat` (Schattierung, keine Polsterung); `document.xml` Zitatkasten | Vorlage `zitat` hat `innen: 0` wie die Formatvorlage; der Kasten-Look steht in Kastenart `keyline` |
| Formatvorlage «Zitatquelle» | im Muster benutzt, in D1 `styles.xml` nicht definiert | gibt es nicht (Fehler in D1, Analyse A1) |
| Alte «Aufzählung» (`Aufzhlung`, numId 0) | D1/D2 | gleich wie Listenabsatz ohne Nummer; nicht doppelt aufgenommen |
| Überschrift 5 bis 9, Textkörper 1 bis 3, Liste 1 bis 3, Listennummer, Listenfortsetzung, Makrotext, Verzeichnis 4 bis 9 | `styles.xml` | Word-eigene Vorgaben, nicht Teil des Designs |
| Überschrift 4 als Gliederungsebene 4 | D1/D2 `outlineLvl 3`, numId 7 Ebene 4 | Werkzeug: `ebene` 0 bis 3; `u4` hat `ebene 0` |
| 104 Tabellen-Formatvorlagen, «Gitternetztabelle 4 Akzent 3», «Gitternetztabelle 5 dunkel Akzent 1» | D1/D2 `styles.xml` | ein Tabellenstil je Dokument; Glossarfarben als Hinweis `tabelle.glossar` |
| Fusszeile D1: Trennzeichen «|» in 8C7B6B, Seitenzahl als «00» an fester Stelle 199,4/288,5 mm | `footer2.xml` | Ton `graubraun` liegt bei; Format «00» und Lage haben kein Feld |
| Kopfzeile D2 zweizeilig, erste Seite ohne Kopf/Fuss (`titlePg`) | `header2.xml`, `sectPr` | Text ist Inhalt, nicht Design; «erste Seite anders» gibt es im Werkzeug (`ersteAnders`), aber nicht im Paket |
| Titelseiten-Grafik: Welle (D1 `image4.png`), 7 Ringe und Vollflächen-Rechteck (D2) | `document.xml` | Pakete enthalten keine Medien und keine Seiteninhalte (Ergänzung §4) |
| Lerncheck-Stufenfarben 442B1E/5B3A29/976B3F/C49A6C | D2 Tabelle 28/29 | Kasten hat eine Fläche; Töne liegen in `stil.toene` |
| Emoji (Apple Color Emoji), Ankreuzkästchen (MS Gothic) | D2 Designsystem-Text | keine Schrift im Werkzeug |
| D3: Logo-Grafiken, Bild in Layout 3/4, Bildplatzhalter, Datum, Foliennummer | `slideLayoutN.xml` | keine Medien, keine Felder in Paketen |
| D3: Deckkraft 22 % der Ringe | Layout 5 `a:alpha 22000` | vorgerechnete Farbe #473526 |
| D3: Aufzählungszeichen 70 %, Ebene-2-Zeichen in 976B3F, Ebenen 2 bis 4 in 14 pt, Einzüge 7,6/15,2 mm | Master `bodyStyle` | eine Listenfarbe, eine Folientext-Grösse |
| D3: 13 Layouts | | 6 Layouts im Werkzeug (Tabelle oben) |

## Befunde: Kontrast in den Originalen (unverändert übernommen, nicht korrigiert)
Vom Prüfer gefunden (Regeln E):
- D2 Titel C49A6C auf Weiss 2,57:1 (D2 sagt selbst: im Muster nicht benutzt).
- D2 Kasten HILFE: Titel 976B3F auf FBF8F3 4,41:1 (von D2 selbst genannt).
- D2 Kasten Praxissituation: Titel 976B3F auf F4EEE7 4,06:1 (von D2 selbst genannt).
- D3 Lernziele und Ablauf: 976B3F auf F4EEE7 4,06:1 (Badge-Farbe als Kastentitel, Zeitangaben).

Nicht vom Prüfer erfasst (Vorlagen für dunkle Flächen oder Bilder, Regel E prüft Standard- und Überschriftsvorlagen):
- D1 `kontakt` F4EEE7 auf Weiss (steht in D1 auf dem Wellenbild).
- D2 `untertitel` FFFFFF (für die dunkle Titelseite gedacht); `arbeitsauftragsleiste`, `glossar`, `vorwissenfragen`, `lernziel-kstufe`, `unterrichtsplanung` weiss (für dunkle Zellen).
- D2 nennt zwei weitere Befunde: Weiss auf tan 2,57:1 (Lerncheck-Stufe C49A6C) und Weiss auf glossar-rahmen 3,36:1. Beide sind im Paket nur als Töne enthalten, nicht als Kastenpaar.

In den Varianten von D2 ist das behoben (Titel 976B3F bzw. dunkler Ton, Hilfe- und Ankerfall-Titel ~espresso); das steht in ihrer `abweichung`.

## Offene Punkte für andere Pakete (nicht in meinen Dateien lösbar)
1. **«editor»: Titel- und Textfarbe je Layout.** Die Abschnittsfolie von D3 hat Grund 241812 und Titel F4EEE7. Der Vertrag färbt Platzhalter nur über `folientitel` (5B3A29): ohne Zusatz 1,71:1, unlesbar. Ich schreibe deshalb freiwillig `stil.folie.layouts.abschnitt.titelFarbe` und `.textFarbe` (in allen 16 Präsentationen, Prüfer meldet sie als Hinweis). Bitte im Editor auswerten (Feldnamen neu, keine bestehenden geändert). Bis dahin ist der Abschnittstitel in allen Präsentationen schlecht lesbar.
2. **«editor»: Feld `layouts`** im Paket (Format von `doc.layouts`, Platzhalterlage von D3). Bitte beim Anwenden nach `doc.layouts` übernehmen; sonst stehen die Platzhalter auf den Werkzeug-Lagen (x 20 statt 10,58 mm) und der TitelAkzent bei 40,22 mm passt nicht genau unter den Titel.
3. **«editor»: `stil.tabelle.glossar`** ist ein freiwilliger Hinweis (Glossarfarben D2); darf ignoriert werden.
4. **Leitung:** `src/js/68c-vorlagenpakete-daten.js` in `src/REIHENFOLGE.json` nach `68b-vorlagenpakete.js` eintragen.

## Prüfergebnis
`node --check src/js/68c-vorlagenpakete-daten.js`: fehlerfrei.
`node material-bau/werkzeug/vorlagen_pruefen.js` prüft: Grösse unter 250 KB, kein `</script`, keine ES6-Syntax; Ids und Namen eindeutig; Pflichtfelder (Vertrag 3), 9 Standard-Vorlagen mit allen Feldern; Vorlagen-Ids `[a-z0-9-]`; Werte von `ausrichtung`, `versal`, `nummer`, `ebene`, Linien, `randStil`; jede Farbe `#RRGGBB`, `@rolle` oder `~ton` mit vorhandenem Ton (in Vorlagen nur `#`/`@`); Schriften gegen `LW.SCHRIFTEN` (12-text.js) und Ergänzung §5; Kastenarten, Layout-Ids, Formnamen (62-formen.js); Kontrast ≥ 4,5:1 (WCAG) für Standard, Hinweis, Zitat, Titel, Ü1 bis Ü3 (Präsentation: Folientitel, Folientext auf Master-Grund) auf ihrer Fläche bzw. dem Grund, Tabellenkopf, Kastentext und Kastentitel, Seitenzahl im Kasten, Layout-Titel und -Text auf Layout-Grund; Zahlen je Original (1 Original, ≥ 4 ähnlich, ≥ 4 kontrastierend ohne Zusatz, ≥ 4 anderes Design), ≥ 12 freie Dokument- und ≥ 4 freie Folien-Designs, D3: je Kennzeichnung ≥ 2 mit dunklem Grund; Sprache (kein ß, kein Gedankenstrich in Name/Beschreibung/Abweichung); Schriften breit genutzt.

Ausgabe (gekürzt um die 16 gleichlautenden Hinweise «Layout abschnitt braucht titelFarbe», siehe offener Punkt 1):
```
Vorlagenpakete prüfen: src/js/68c-vorlagenpakete-daten.js (155866 Bytes, 55 Pakete)
Schriften im Werkzeug: Inter, Century Gothic, TeX Gyre Adventor, Source Serif 4, Zilla Slab, Atkinson Hyperlegible, Poppins, Barlow Condensed, IBM Plex Mono
Schriftnutzung (schrift/schriftTitel): Atkinson Hyperlegible 12, Barlow Condensed 6, Century Gothic 10, IBM Plex Mono 4, Inter 13, Poppins 10, Source Serif 4 9, TeX Gyre Adventor 5, Zilla Slab 5
  basix-pro: Original 1, ähnlich 4, kontrastierend 4, anderes Design 4, eigenes Design 0 (Dokument 13, Präsentation 0)
  fabe-arbeitsdossier: Original 1, ähnlich 4, kontrastierend 4, anderes Design 4, eigenes Design 0 (Dokument 13, Präsentation 0)
  ls101: Original 1, ähnlich 4, kontrastierend 4, anderes Design 4, eigenes Design 0 (Dokument 0, Präsentation 13)
  frei: Original 0, ähnlich 0, kontrastierend 0, anderes Design 0, eigenes Design 16 (Dokument 12, Präsentation 4)

Befunde in Originalen (erlaubt, nicht korrigiert):
  - fabe-arbeitsdossier: Vorlage titel #C49A6C auf #FFFFFF = 2.57:1 (Original, unverändert übernommen)
  - fabe-arbeitsdossier: Kasten hilfe Titel #976B3F auf #FBF8F3 = 4.41:1 (Original, unverändert übernommen)
  - fabe-arbeitsdossier: Kasten ankerfall Titel #976B3F auf #F4EEE7 = 4.06:1 (Original, unverändert übernommen)
  - ls101-praesentation: Kasten lzbar Titel #976B3F auf #F4EEE7 = 4.06:1 (Original, unverändert übernommen)
  - ls101-praesentation: Kasten agenda Titel #976B3F auf #F4EEE7 = 4.06:1 (Original, unverändert übernommen)

Hinweise:

Alle Regeln erfüllt.
```

## Geprüft / ungeprüft
Geprüft: alles oben; Ableitung JS gleich Erzeuger; Kontraste aller Varianten im Erzeuger und im Prüfer; Originalwerte D1/D2 automatisch gegen `styles.xml` verglichen (Tabellen oben); D3-Werte von Hand aus den XML gelesen.
Ungeprüft: wie die Pakete im Werkzeug aussehen (Dialog und Anwenden baut «editor», die Datei ist dort noch nicht eingebunden); Wirkung in Word-, PowerPoint- und PDF-Export; ob die Schriftgrössen in Barlow Condensed, Poppins und IBM Plex Mono so ausgewogen wirken wie gerechnet (nicht gesehen, nur nach Erfahrungswerten gesetzt: Poppins 9,5 bis 10 pt, schmale Titel grösser).
