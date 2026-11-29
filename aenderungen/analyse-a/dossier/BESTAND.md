# Bestand: Was das Lernwerkzeug heute an Gestaltungsbausteinen hat

Opus A, 29.11.2026. Gegenstück zum Katalog von Opus B (`aenderungen/analyse-b/dossier/KATALOG.md`). Zweck: Katalog gegen Bestand legen, daraus die Lückenliste und den Plan machen.

**Belegart:** Die Teile 1–6 haben sechs Sonnet-Subagenten im Code gelesen (Datei:Zeile), einzelne Anzahlen per Befehl ausgezählt. Nichts im Browser geprüft. Opus A hat Stichproben selbst nachgelesen (gelesen, stimmen): 13 Diagrammarten und 8 Farben (84-diagramme.js:13-47), 16 Seitenvorlagen, 5 Seitenfarben (21b-seitengestalt.js:77), 5 Tabellenstile (30-tabellen.js:418), Feldmenü (14c-band-daten.js:145), 6 Formgruppen (62-formen.js:66), 6 Sonderzeichengruppen (94-sonderzeichen.js:14), 9 Absatzvorlagen (06-modell.js:217-225), 24 Kastenarten (59-kasten-daten.js:9-56). **Korrektur zu Teil 6:** Das Feldmenü zeigt nur Arten, für die es einen Befehl gibt (14c-band-daten.js:155); Schreiblinie, Zahl- und Datumsfeld fehlen also, sind aber kein Menüfehler.

## Überblick: vorhanden und auffällige Lücken

| Bereich | Heute vorhanden | Auffällige Lücken (für den Abgleich) |
|---|---|---|
| Kästen | 24 Arten, 5 Farbgruppen, 4 Sonderbausteine; neue Art = ein Dateneintrag | Kasteninhalt nur b/i/u; Varianten (gefüllt/umrandet/nur Balken, eckig/rund) nicht wählbar |
| Lernpfad | 31 Zeichner-Arten (28 wählbar), 16 Seitenvorlagen | Variantenfarben nur aus importiertem Dossier-CSS; Word/PPTX verlieren Symbole und Farben |
| Bausteine (57) | 5 mitgelieferte + eigene Sammlung | wenige Vorlagen |
| Formatvorlagen | 9 Absatz-, 2 Zeichenvorlagen; Pakete bringen 75 Ids | nur Inter als Grundschrift; Überschriften nur Ebene 1–3; Zeichenvorlagen ohne Oberfläche; «basiert auf» nicht editierbar |
| Designs/Pakete | 7 Designs (6 Farbrollen), 60 Vorlagenpakete | keine einheitliche Dokumentpalette; keine Stilfamilien A/B/C |
| Schrift | 9 Schriften; Century Gothic ab 29.11. als Datei (Regular, Bold) | kein Kursivschnitt Century Gothic |
| Kopf/Fuss, Seitenzahl | 3 Felder je Zeile, erste/gerade Seite anders, je Abschnitt | Seitenzahl nur arabisch, keine Startnummer, kein Dialog für Zahl im Kasten/Farbe |
| Verzeichnisse | Inhalt (1–3 Ebenen, automatisch), Stichwort, Abbildungen | kein Tabellenverzeichnis; Füllzeichen fest; keine Rand-Reiter/Daumenregister |
| Titel-/Seitenvorlagen | 16, davon 1 Titelseite | kaum Titelseiten; keine Textspalten |
| Formen | 96 in 6 Gruppen | eine Farbe für Fläche und Kontur; kein Verlauf, Schatten, Strichart |
| Icons | 146 Linienicons + Material (~40 000 Icons, 3 436 Piktogramme, 131 Figuren) | im Dokument immer PNG |
| Objektformate | Schema vorhanden | keine mitgelieferten Schnellformate |
| Diagramme | 13 Arten, 8 feste Farben | keine Palettenwahl, keine Stilfamilien |
| Schaubilder | 12 Layouts, 2 Farbweisen | keine Icons in Kästen, keine Einzelfarben; Export nur PNG |
| Mermaid, Formeln | 17 Vorlagen; MathJax | Formeln nur schwarz |
| Tabellen | 5 Stile, Ampel | keine Tabellenvorschläge; kein Zellen verbinden |
| Felder | Text, mehrzeilig, Ankreuz, Auswahlkreis; PDF-Formular | keine Schreiblinien, keine echte Auswahlliste, kein Lückentext, kein Zahl-/Datumsfeld |

## Teile im Einzelnen

---

### Bestand 01: Kästen, Kasteneinsätze, Lernpfad-Bausteine, Sonderbausteine, Bausteine (57)

Stand: Worktree `/tmp/claude-0/-home-user-lernwerkzeug/74c18dec-35a4-5bf2-8824-b291d4dd57ff/scratchpad/wt-vorschau`, nur gelesen (kein Browser, kein Bau, nichts gemessen). Alle Pfade relativ zu `src/`. Zeilennummern = Zeilen in der jeweiligen Datei.
Kennzeichnung: **gelesen** = im Code gesehen; **unklar** = nicht belegbar.
Hinweis: Die in den Kommentaren genannten Spezifikationen (`docs/KASTEN-SPEZ.md`, `docs/kasten-arten.md`, `docs/LERNPFAD-SPEZ.md`) liegen im Worktree nicht vor (kein Ordner `docs/`), nicht geprüft.

Es gibt vier getrennte Systeme:
- A. **Kasten** (Blocktyp `kasten`, 24 Arten, Tabelle in `js/59-kasten-daten.js`), darin 4 Arten mit **Sonderdarstellung** (`js/59-sonderbausteine.js`).
- B. **Lernpfad-Bausteine** (Blocktyp `lp`, 31 Zeichner-Arten, nur in Lernpfad-Dokumenten; `js/59-lp-zeichner.js`, `js/59-lp-einfuegen.js`).
- C. **Gespeicherte/mitgelieferte Bausteine** (`js/57-bausteine.js`, 5 mitgelieferte + eigene Sammlung).
- D. Seitenvorlagen des Lernpfads (16, gehören zu B, der Vollständigkeit halber).

---

## 1. Alle Arten und Varianten

### 1A. Kastenarten (24), `js/59-kasten-daten.js` Zeile 9 bis 56

Spalten: id | Name im Menü | Standard-Beschriftung (Herkunft studio/vorschlag) | Symbol (Sprite-Name) | Farbgruppe | Liste (`teile.liste`) | Text | Lösung | Startinhalt | Zeile.
`teile.text:true` = Textfeld vorhanden, `loesung:true` = Lösungsfeld (nur Lehrfassung).

| id | Name | Beschriftung | Symbol | Gruppe | Liste | Text | Lösung | Startinhalt | Z. |
|---|---|---|---|---|---|---|---|---|---|
| merken | Merken | Merken (studio) | marke | hinweis | keine | ja | nein | leer | 9 |
| kq | Kernfrage | Kernfrage (studio) | hilfe | akzent | keine | ja | ja | leer | 11 |
| goto | Hinweis weiter | Weiter (vorschlag) | chevron-rechts | auswahl | keine | ja | nein | leer | 13 |
| keyline | Kernsatz | Kernsatz (vorschlag) | marker | akzent | keine | ja | nein | leer | 15 |
| src | Quelle | Quelle | kopie | ok | keine | ja | nein | leer | 17 |
| kopf | Kopfzeile | Kopfzeile | seite | ok | keine | ja | nein | leer | 19 |
| notes | Notizen | Notizen | editor | ok | keine | ja | ja | leer | 21 |
| agenda | Agenda | Agenda | uhr | auswahl | `agenda` | ja | nein | 1 leerer Eintrag | 23 |
| scale | Skala | Skala | zaehler | fokus | `skala` | ja | nein | 1 leerer Eintrag | 25 |
| steps | Schritte | Schritte | liste-nummer | akzent | `schritte` | ja | ja | 1 leerer Eintrag | 27 |
| tiles | Kacheln | Kacheln | bibliothek | fokus | `kacheln` | ja | nein | 1 leerer Eintrag | 29 |
| kette | Kette | Kette | pfeil-rechts | auswahl | `kette` | ja | nein | 1 leerer Eintrag | 31 |
| list | Liste | Liste | liste-punkt | ok | `punkte` | ja | ja | 1 leerer Eintrag | 33 |
| refl | Reflexion | Reflexion | pinsel | hinweis | `eingabe` | ja | ja | 1 leerer Eintrag | 35 |
| end | Fertig, wenn | Fertig, wenn | haken | ok | `ankreuz` | nein | nein | 1 leerer Eintrag | 37 |
| meta | Auftragskopf | Auftrag | uhr | auswahl | `felder` | nein | nein | 6 Felder: Zeit, Sozialform, Hilfsmittel, Phase, Lernziel, Nutzt; `sonder:'zeitkopf'` | 39 |
| band | Band | Auftrag | pinsel | akzent | `felder` | nein | nein | 2 Felder: Titel, Seite; `sonder:'band'` | 41 |
| lzbar | Lernzielleiste | Lernziel | ziel | fokus | `felder` | nein | nein | 3 Felder: Nummer, K-Stufe, Text; `sonder:'lzbar'` | 43 |
| thfoot | Weiter-Leiste | Weiter | pfeil-rechts | auswahl | `felder` | nein | nein | 2 Felder: Mehr dazu, Weiter; `sonder:'weiterleiste'` | 45 |
| schneller | Schneller fertig | «Schneller fertig?» (studio) | funken | fokus | keine | ja | ja | leer | 47 |
| hilfe | Hilfe | «Hilfe:» (studio) | hilfe | hinweis | keine | ja | nein | leer | 49 |
| teil | Teil | Teil | gliederung | akzent | `felder` | ja | nein | 4 Felder: Minuten, Lernziele, Lerncheck, Fall | 51 |
| ankerfall | Ankerfall | Ankerfall | pin | auswahl | `punkte` | ja | nein | 1 leerer Eintrag | 53 |
| ticktable | Ankreuztabelle | Ankreuztabelle | funktionen | hinweis | `ankreuz` | ja | ja | 1 leerer Eintrag | 55 |

Weitere Fakten (gelesen):
- Die Spalte «Beschriftung» ist nur der Standard. Pro Block kann `block.titel` die Beschriftung ersetzen (`js/59-kasten.js` Z. 57 bis 63: `typeof block.titel === 'string' && nurText(...)`; Eingabefeld im Dialog Z. 260, `maxlength 120`).
- Fest eingebauter Ersatz bei unbekannter Art: `ERSATZ` id `hinweis`, Name «Hinweis», Symbol `warnung`, Gruppe `hinweis`, mit Lösung (`js/59-kasten.js` Z. 16 bis 17). `hinweis` steht NICHT in der Datentabelle, kann aber per `kasten.einfuegen` mit Argument `hinweis` eingefügt werden (Z. 171). Im Menü ohne Argument erscheint «Hinweis» nicht (Menü listet nur `K.arten()`, Z. 202 bis 208).
- «Listenart» steuert Darstellung und Export (Zeichen vor dem Eintrag), siehe 59-kasten.css Z. 18 bis 24 (punkte `•`, schritte `n.`, ankreuz `☐`, eingabe `–`, kacheln/kette/skala/agenda nur Nummer, felder keine Nummer). `nummern` hat CSS (Z. 19) und Export (Word), kommt aber in keiner Art der Datentabelle vor (gelesen, per grep nicht in `59-kasten-daten.js`).
- Nur bei den Listen `kacheln`, `agenda`, `skala`, `felder` hat ein Eintrag eine eigene Überschrift (`TITEL_LISTEN`, `js/59-kasten.js` Z. 19); bei den anderen wird `titel` beim Speichern verworfen (Z. 314).
- Kasten-Inhalt: nur `<b> <i> <u> <br>` (Funktion `rein`, Z. 25 bis 36). Kein Bild, keine Tabelle im Kasten.

### 1B. Sonderdarstellung (4 der 24 Kastenarten), `js/59-sonderbausteine.js`

Wirkt nur zusätzlich im Editor-DOM (und damit im PDF, das das DOM misst), Z. 1 bis 5; Word/PPTX zeigen sie als normalen Kasten mit Feldzeilen.

| Kastenart | `sonder` | Was die Sonderdarstellung macht | Symbole | Z. |
|---|---|---|---|---|
| meta (Auftragskopf) | zeitkopf | Symbol vor Feld «Zeit» (`uhr`), «Sozialform» (nach Text: `einzel`/`tandem`/`gruppe`/`plenum`, sonst `gruppe`), «Hilfsmittel» (`werkzeug`). Felder Phase, Lernziel, Nutzt: kein Symbol. Drei gleich breite Spalten (CSS) | uhr, einzel, tandem, gruppe, plenum, werkzeug | 55 bis 60 |
| band | band | Vor Zahl im Feld «Seite» wird «S. » gesetzt (nur wenn nur Ziffern). Streifen, Beschriftung in Grossbuchstaben, Feldnamen ausgeblendet | keine | 62 bis 64 |
| lzbar | lzbar | Vor Zahl im Feld «Nummer» «LZ »; Feld «K-Stufe» wird zur Marke «K1» bis «K5» (Pille), ungültig: Marke mit `data-fehler` und Titel «Die K-Stufe geht von K1 bis K5.» | keine | 65 bis 76 |
| thfoot | weiterleiste | Symbol `seite` vor «Mehr dazu», `pfeil-rechts` nach «Weiter» | seite, pfeil-rechts | 77 bis 82 |

Muster der Sozialform: `einzel|ea`, `tandem|partner|pa`, `grupp|ga`, `plenum` (Z. 34). Die fünf neuen Symbole (einzel, tandem, gruppe, plenum, werkzeug) werden als 16er-Strichsymbole in den Sprite eingehängt (Z. 13 bis 27). Gültige K-Stufe: 1 bis 5 (Z. 41).

### 1C. Lernpfad-Bausteine (Blocktyp `lp`), Zeichner `js/59-lp-zeichner.js`

31 Zeichner-Arten (`const B`, Z. 456; `Z.ARTEN = Object.keys(B)`, Z. 928). Davon 28 über «Baustein einfügen» im Fenster wählbar (`ARTEN`, `js/59-lp-einfuegen.js` Z. 123 bis 134); `story`, `wegbild`, `html_legacy` gibt es nur aus dem Import (Kommentar `59-lp-einfuegen.js` Z. 121 bis 122). Unbekannte Art zeichnet «Baustein unbekannt (art)» als `.lp-defekt` (Z. 1043 bis 1052).

Spalten: Art | Name im Fenster (Gruppe) | HTML-Klasse im Zeichner | Varianten (gelesen im Code) | Zeichner-Z.

| Art | Name (Fenstergruppe) | Klasse(n) | Varianten / Besonderheiten | Z. |
|---|---|---|---|---|
| heading | Überschrift (Text) | `h1..h3`; Varianten `ww-top`, `nachhead`, `story-h` | `ebene` 1 bis 3; ww-top mit Überzeile (`ueber`, `over`) und Datum; nachhead mit `ueber`+`zusatz`; story-h | 514 bis 526 |
| paragraph | Absatz (Text) | `p` / `div` | `variante` = Klassenliste; bekannt: `intro` (mit `lead`), `more`, `example`, `finish`, `open` (als div), `small` (in Seitenvorlagen benutzt), beliebige weitere Klassen. `titel` fett vorangestellt | 692 bis 705 |
| kopf | Kopfzeile (Text) | `div.kopf` | Zeile «BKU1 / LS …» oben auf der Seite | 706 |
| list | Liste (Text) | `ol.six`, `div.chips` (nur `chips` oder `chips four-c`), `div.legend`, `div.lit` | six = Nummernliste; chips; legend mit Köpfen und Ton `w`/`wi`/`a`/`lo` (Symbol+Titel je Eintrag); lit = Literatur in Spalten (`spalten` muss Summe der Einträge ergeben, sonst Fehler) | 731 bis 769 |
| steps | Schritte (Text) | `ol.steps` | `schrittabstand_mm` | 527 bis 534 |
| merken | Merken (Text) | `div.merken` | Beschriftung `beschriftungen.merken` | 712 bis 715 |
| keyline | Merksatz (Text) | `div.keyline` (mit Symbol), `div.key` (mit `quelle` als `.ks`), `div.minikey` (mit `quelle` als `small`) | `variante`: keyline / key / minikey | 716 bis 725 |
| kq | Kernfrage (Text) | `div.kq` mit `span.kq-l` + `b` | Beschriftung `kernfrage`, Symbol (Vorgabe `dossier/target`) | 726 bis 731 |
| src | Quelle (Text) | `div.src` oder `div.thsrc` | `variante` 'src' / 'thsrc' | 707 bis 711 |
| goto | Verweis (Text) | `div.goto`, `div.goto > span` (einzeln), `div.back` (zurueck) | `variante`: keine / `einzeln` / `zurueck`; `ton:'m'` setzt Farbe `var(--m)` (Z. 633) | 624 bis 636 |
| textbox | Textfeld (Text) | `div.bs-textbox` | feste Inline-Gestaltung: Rand `1px solid #e3d3c4`, Radius `2mm`, Hintergrund `#fff`, `breite`/`hoehe`/`innen` in mm | 916 bis 924 |
| band | Kopfband (Seitenaufbau) | `div.band` + `variante` (`a`, `wi`, `lo`) | Felder `tag` (z. B. «AUFTRAG »+Nummer), `titel`, `ref` (Text oder `{seite}` → «S. n»), Symbol (Vorgabe `dossier/pencil`). Varianten in Vorlagen: a = Auftrag, wi = Wissen, lo = Lösung/Lerncheck | 464 bis 469 |
| lzbar | Lernziel (Seitenaufbau) | `div.lzbar` (`muted` wenn `gedaempft`) | «LZ n», «Kn», Text, `innen_mm`; Symbol Vorgabe `dossier/target` | 470 bis 481 |
| meta | Zeit und Sozialform (Seitenaufbau) | `div.meta` | genau 3 Felder: zeit, sozialform, hilfsmittel (je mit Symbol, Sozialform-Symbol aus Text, Muster wie 1B); `hilfsmittel` darf `null` sein (zeigt «ergänzen») | 494 bis 510 |
| agenda | Agenda (Seitenaufbau) | `div.agenda > div.ag [done/now/next]` | Punkte mit Titel, Text, `unterpunkte` (`i.on` wenn aktiv), Zustand `erledigt`/`jetzt`/`naechstes` mit Beschriftung aus `beschriftungen` (Pflicht) | 805 bis 821 |
| inhaltsverzeichnis | Inhaltsverzeichnis (Seitenaufbau) | `div.toc` mit `div.tr l1..` | `ebenen` (Vorgabe 3; Startinhalt 2); automatisch aus Seiten-`toc`; nicht editierbar | 646 bis 654 |
| thfoot | Fuss einer Wissensseite (Seitenaufbau) | `div.thfoot` mit `a.more-z`, `a.next-a` | `mehr` (Symbol+Text+Ziel-Seite), `weiter` (Text+Ziel); beide darf `null` sein | 792 bis 804 |
| end | Fertig, wenn (Aufgaben) | `div.end` mit `div.fw`, `div.sf`, `div.help` | Kästchen-Liste `fertig`, `schneller`, `hilfe`; feste Beschriftungen «Fertig, wenn» / «Schneller fertig?» / «Hilfe:» im Startinhalt; `innen_mm`, `schriftgroesse_pt`, `eintragabstand_mm` | 596 bis 617 |
| notes | Notizfeld (Aufgaben) | `div.notes` + `textarea.tf` | `hoehe_mm` (Start 30), `beschriftung` | 618 bis 623 |
| refl | Reflexion (Aufgaben) | `div.refl` | Einträge `{beschriftung, feld}` mit Schreibfeld | 867 bis 871 |
| ticktable | Ankreuztabelle (Aufgaben) | `table.tick` + `variante` (in Vorlage `lc` = Lerncheck) | Kopf + Zeilen mit Kästchen oder Auswahlknöpfen (Radio, wenn Feld `typ:'auswahl'`) | 586 bis 595 |
| textfield | Antwortfeld (Aufgaben) | `div.bs-textfield > div.notes` | nur Felder `typ:'text'`; Höhe fest 24 mm; ohne Textfeld Fehler | 905 bis 915 |
| scale | Skala (Aufgaben) | `div.scale` | Stufen `{titel, text}`; Vorlage Lerncheck: SICHER / MEISTENS / UNSICHER / NOCH NICHT (`59-lp-einfuegen.js` Z. 474) | 872 bis 873 |
| table | Tabelle (Aufgaben) | `table.tw` / `gl` / `up` / `fill` / `ampel` / `wc-t` | `stil` Pflicht: standard=`tw`, gl, up, fill, ampel, wc=`wc-t` (`STIL_KLASSE`, Z. 547); `variante` Klassenliste; `kopfzeilen`; Zelle mit Text ODER Feld (Textfeld `td.tfc` / Auswahl `td.cbc`); `spalten[].breite` mm, `zeilenhoehe_mm`, `zellinnen_mm`; `unterzeile`, `schriftgewicht`; Startinhalt 2 Spalten × 3 Zeilen | 548 bis 585 |
| karten | Karten (Gestaltung) | `div.<variante…>` | Zusatzart (nicht im Studio-Menü). `variante[0]`: `cards` (Start), `qa`, `ev` (Titel als `p`); Karte: kopf, frage, titel, text, hinweis, `marke{ton,text}`, `feld` | 885 bis 904 |
| tiles | Kacheln (Gestaltung) | `div.<variante…>` | `variante` = Klassenliste (Start leer; `rb` in Auftakt: «RÜCKBLICK»/«AUSBLICK»); Kachel: `variante`, `symbol`, titel, text, `liste` (`ul.mini`) | 770 bis 791 |
| kette | Kette (Gestaltung) | `div.flowh` / `flow4` / `introflow` | `variante` Pflicht, nur diese 3 (sonst Fehler); `glieder` mit `marke`, `titel`, `text`, `hervorgehoben` (`hi`); Pfeil aus `beschriftungen.pfeil`; `introflow`: Marke mit Klasse `tn` | 850 bis 866 |
| image | Bild (Gestaltung) | `img` + `variante`-Klassen | braucht Datei (Dateidialog); Bild liegt in `LW.medien`, im Dokument nur der Name `sha256-…` unter `doc.lernpfad.medien` (`59-lp-einfuegen.js` Z. 210 bis 240); `legende` wirft Fehler | 637 bis 645 |
| story | nur Import | `div.story` + `variante` | Bild + Text, `absaetze_in_div` | 874 bis 884 |
| wegbild | nur Import | `div.wwimg` | Bild (als `img` oder Hintergrund `bimg`) + «Weg» mit Stationen der Zone (`wh`, `wl`); Zone braucht `teil.stationen`, sonst Fehler | 822 bis 850 |
| html_legacy | nur Import | beliebig (gesäubert) | rohes HTML, durch `bereinige` gesäubert, nicht editierbar (`NICHT_EDITIERBAR`); Seitenverweise und Seitenzahlen werden live umgesetzt | 655 bis 691 |

Heading-Varianten: `ww-top`, `nachhead`, `story-h` (Z. 514 bis 518; andere werfen «Überschrift-Variante unbekannt»).

### 1D. Seitenvorlagen des Lernpfads (16) `js/59-lp-einfuegen.js` Z. 430 bis 437 (Aufbau Z. 456 bis 485), Zeichner-Klassen `js/59-lp-zeichner.js` Z. 1015 bis 1019

titelseite (Seite ohne Rahmen, Klasse `page cover`), landkarte, inhaltsverzeichnis, kapitel, auftakt, praxissituation, wegweiser, auftrag («Einstieg/Auftrag»), wissen («Wissen (Folienstil)»), zusammenfassung, ergebnissicherung, lerncheck, loesung, nachschlagen, glossar, literatur. Zählung `auftrag`/`wissen`/`loesung` (Z. 438). Zusätzlich im Zeichner: Vorlage `frei` (`SEITENVORLAGEN`, Z. 1016 bis 1018), nicht im Vorlagenfenster (`frei` fehlt in `VORLAGEN`).
Seitenrahmen (Fussleiste, Daumenregister) im Zeichner: `.thumbs`, `.faden2` mit `.tabs`, `.track2`, `.sn` (Stationen done/now/next, Beschriftungen «Sie sind hier», «Wissen dazu», «Überblick», «als Nächstes»: Z. 931 bis 1010).

### 1E. Bausteine aus `js/57-bausteine.js` (Sammlung «Bausteine», Funktion W30)

Keine Kästen, sondern wiederverwendbare Blockfolgen. 5 mitgelieferte (`EINGEBAUT`, Z. 140 bis 152), fest im Code, nicht löschbar:

| id | Name | Inhalt | Z. |
|---|---|---|---|
| mg-auftrag | Auftrag | Überschrift 3 «Auftrag» + 3 nummerierte Absätze | 141 |
| mg-lernziele | Lernziele | Überschrift 2 «Lernziele» + 3 Aufzählungspunkte «Ich kann …» | 144 |
| mg-merksatz | Merksatz | Absatz in Vorlage `hinweis`: «Merke: …» | 147 |
| mg-antwort | Antwortzeilen | mehrzeiliges Ausfüllfeld «Antwort», 4 Zeilen (nur wenn `LW.neuesFeld` da) | 148 |
| mg-loesung | Lösung (nur Lehrperson) | Absatz «Lösung: …» mit `fassung:'lehr'` | 151 |

Dazu eigene Bausteine: «Auswahl als Baustein sichern» (`baustein.speichern`, Z. 347), gespeichert in `LW.ablage` Sammlung `bausteine` `{v:1, liste:[{id,name,erstellt,bloecke,fussnoten,medien}]}` (Z. 1 bis 4, 125), Grenzen 40 Blöcke je Baustein und 200 Bausteine (Z. 9).

---

## 2. Farben und Paletten

### 2a. Kasten (Farbgruppen)
Jede Art hat eine Farbgruppe (`farbe`), erlaubt: `akzent`, `hinweis`, `ok`, `auswahl`, `fokus` (`js/59-kasten.js` Z. 18; andere fallen auf `hinweis`, Z. 72). Das CSS setzt je Gruppe zwei Variablen `--k-rand` und `--k-grund` (`css/59-kasten.css` Z. 3 bis 8), Kopffarbe `--k-kopf:var(--text)` (Z. 3), Rahmen 1.5px, Radius `var(--r-m,6px)`.

Werte aus `css/00-werte.css` (gelesen): zwei Welten.

| Gruppe | Rand-Variable | Grund-Variable | Papier (Blatt, `.lw-seite,.lw-hell`, Z. 129 bis 136): Rand / Grund | Oberfläche (Glas, Z. 45 bis 57): Rand / Grund |
|---|---|---|---|---|
| akzent | `--akzent-rahmen` | `--auswahl` | `#BA7F62` / `#EEE0D9` | `#E6D3B5` / `rgba(sand,.16)` |
| hinweis | `--hinweis` | `--hinweis-f` | `#764A21` / `#F0E7E0` | `#F3DDB0` / `rgba(255,255,255,.07)` |
| ok | `--ok` | `--ok-f` | `#4C3826` / `#EEE6DB` | `#E6D3B5` / `rgba(255,255,255,.07)` |
| auswahl | `--auswahl-strich` | `--auswahl` | `#A3542D` / `#EEE0D9` | `#E6D3B5` / `rgba(sand,.16)` |
| fokus | `--fokus-rahmen` | `--grund` | `#BD9C6F` / `#F8F5F1` | `#E6D3B5` / `#4A2F24` |

Textfarben Papier: `--text #2C100E`, `--text-2 #623D2E`, `--text-3 #68411D`; Oberfläche: `#E6D3B5`. Mahagoni (`--sperre`, Papier `#431816`/`#F2E8E6`) wird für Kästen nie benutzt (Kommentar `css/59-kasten.css` Z. 2; Word Z. 1021).

Art → Gruppe (aus 1A): hinweis = merken, refl, hilfe, ticktable; akzent = kq, keyline, steps, band, teil; auswahl = goto, agenda, kette, meta, thfoot, ankerfall; ok = src, kopf, notes, list, end; fokus = scale, tiles, lzbar, schneller.

Export-Ersatzwerte (festes Hex, falls keine Seite da): `js/45-export-word.js` Z. 1022 bis 1028 und `js/42-export-pptx.js` Z. 583 bis 584: akzent `BA7F62`/`EEE0D9`, hinweis `764A21`/`F0E7E0`, ok `4C3826`/`EEE6DB`, auswahl `A3542D`/`EEE0D9`, fokus `BD9C6F`/`F8F5F1`, Text `2C100E`. Sie stimmen mit der Papier-Spalte überein.

Eigene Farben pro Kastenart je Dokument: `doc.stil.kaesten[art]` oder `'*'` mit `rand`, `flaeche`, `titel`, `text`, `randBreite` (0 bis 8), `randStil` (`voll`/`gestrichelt`/`links`/`keiner`) (`js/06-modell.js` Z. 592 bis 606). Wird in Editor-CSS, Word (`45-export-word.js` Z. 1035 bis 1041, 1048 bis 1058) und PowerPoint (`42-export-pptx.js` Z. 620 bis 626) angewendet. Im PDF wirkt es über das DOM-CSS (gelesen: PDF misst das DOM, `40-export-pdf.js` Z. 416 bis 419). Ob ein UI zum Setzen existiert: unklar (nicht gesucht, Zuständigkeit anderer Bereich).

### 2b. Sonderbausteine
Nur Variablen (`var(--k-rand)`, `var(--k-kopf)`, `var(--text-2)`, `var(--hinweis)` für die Fehlermarke) (`css/59-sonderbausteine.css` Z. 8 bis 23). Keine eigenen Hex.

### 2c. Lernpfad-Bausteine
- Die Farben der Bausteine (Band `a`/`wi`/`lo`, Kästen, Legende-Töne `w/wi/a/lo`, Variable `--m` usw.) kommen aus dem **importierten Dossier-CSS** (`doc.lernpfad.css` / `designCss`, `Z.css` Z. 1273 bis 1283, mit Vorsatz `.lw-lp.lw-lp.lw-lp`). Dieses CSS ist **nicht im Repository** (z. B. `werkzeuge/gold/dokumente/gold-lernpfad-probe.lernwerk.json` hat `lernpfad.css` leer): konkrete Hex der Bausteine daher **unklar**.
- Fest in `css/59-lp-zeichner.css` (Z. 12 bis 71): Seitengrund `#fff` (Z. 8); Defekt-Baustein `#A69585` / `#F2F2F2` / `#5A4D40` (Z. 12); Eingabefelder der Lernenden-Ansicht `#eef4fb` (Z. 70); Textmarke `caret-color:#2C100E` (`59-lernpfad.css` Z. 4).
- Fest in `css/59-lp-zeichner.css`: Absatzvorlagen (Studio-Vorlagen) mit Schrift Questrial. Hex je Vorlage (Auszug, Z. 35 bis 66): Fliesstext `#241812` 11pt; Überschrift 1 `#5B3A29` 20pt mit Linie `#b98a5e`; Überschrift 2 `#6F4833` 14pt; Überschrift 3 `#5B3A29` 12pt; Titel `#C49A6C` 45pt; Untertitel/Buchtitel/Glossar/Lernzielk-Stufe/Arbeitsauftragsleiste/Unterrichtsplanung `#FFFFFF` (auf farbigem Grund des Dossier-CSS); Zitat `#704A38`; intensives Zitat `#A27341` mit Linien `#b98a5e`; Inhaltsverzeichnis-Überschrift `#A27341`; Praxissituation/Titelhilfe `#976B3F` (Praxissituation unterstrichen, Laufweite 1.7pt); «Sie können» `#442B1E`; Zeichenvorlagen: schwache Hervorhebung `#704A38`, intensive `#A27341`, schwacher Verweis `#8F5F47` (Kapitälchen), intensiver Verweis `#A27341`. Vollständige Vorlagenliste: 59-lp-zeichner.css Z. 35 bis 66 (Namen z. B. `standard`, `ueberschrift1..3`, `keinleerraum`, `titel`, `untertitel`, `listenabsatz`, `zitat`, `intensiveszitat`, `inhaltsverzeichnisueberschrift`, `ueberschriftkalenderwochen`, `lernziele`, `arbeitsauftragsleiste`, `praxissituation`, `unterrichtsplanung`, `glossartext`, `glossar`, `lernzieltext`, `lernzielkstufe`, `siekoennen`, `vorwissenfragen`, `vorwissentext`, `titelhilfe`, `hilfetext`, `kwwochentitel`, `kwlerncheck`, `aufzaehlung`, `schoeneueberschrift`).
- Textbox: Rand `#e3d3c4`, Grund `#fff` (`js/59-lp-zeichner.js` Z. 920).
- Schriften: Questrial (Fliesstext), Mulish; «Century Gothic» wird entfernt bzw. durch Questrial ersetzt (Z. 25 bis 27 der CSS-Kommentare; `59-lp-zeichner.js` Z. 659 bis 660, 1277).
- Seitenformat Lernpfad-Seite 210 × 297 mm, Ränder 0 (`js/59-lernpfad.js` Z. 92, `d.format = { b: 210, h: 297 }`).

### 2d. Oberflächenfarben des Einfügefensters / Ziehgriffs
Nur Variablen (`--kachel`, `--schatten-karte`, `--text`, `--text-2`, `--text-3`, `--fokus`) (`css/59-lp-einfuegen.css`).

---

## 3. Datenformat: neue Art/Variante eintragen

### 3a. Neue Kastenart (reine Daten)
Datei `js/59-kasten-daten.js`, Array `LW.kastenDaten.arten` (Z. 8 bis 57), ein Objekt anhängen. Feldkatalog laut Kopfkommentar (Z. 3 bis 5) und Code:
- `id` (String, eindeutig), `name` (Menütext), `beschriftung` (Standardtitel), `beschriftungHerkunft` (`'studio'`/`'vorschlag'`), `symbol` (Sprite-Name aus `src/rest/20-geruest.html`, wird mit `LW.ui.sym` geholt), `farbe` (eine von `akzent|hinweis|ok|auswahl|fokus`), `teile {text:bool, liste:null|'agenda'|'skala'|'schritte'|'kacheln'|'kette'|'punkte'|'eingabe'|'ankreuz'|'felder'|'nummern', loesung:bool}`, `start {text, eintraege:[{titel,text}]}`, `studio` (Name im Basic Skills Studio), optional `sonder` (Schlüssel in `LW.kastenSonder`).
Beispiel aus dem Code (Z. 37 bis 38):
```js
{ id: 'end', name: 'Fertig, wenn', beschriftung: 'Fertig, wenn', beschriftungHerkunft: 'vorschlag', symbol: 'haken', farbe: 'ok',
  teile: { text: false, liste: 'ankreuz', loesung: false }, start: { text: '', eintraege: [{ titel: '', text: '' }] }, studio: 'end' }
```
Es ist «hier kein Code je Art» (`59-kasten.js` Z. 2): Menüeintrag, Dialog, Export folgen aus der Tabelle. Neue **Listenart** (Zeichen/Layout) braucht dagegen Code an vier Stellen: CSS `59-kasten.css` Z. 18 bis 24, PDF `40-export-pdf.js` Z. 428 bis 441 (`ZEICHEN_LISTE`, `kastenErgaenzen`), Word `45-export-word.js` Z. 1078 bis 1090, PowerPoint `42-export-pptx.js` Z. 590 und 655 bis 668. Neue **Farbgruppe**: `FARBEN` (`59-kasten.js` Z. 18), CSS Z. 4 bis 8, Word-/PPTX-Tabellen (siehe 2a).
Block-Form (`59-kasten.js` Z. 3): `{ id, typ:'kasten', art, titel?, text, eintraege?:[{titel,text}], loesung?, fassung? }`, leere optionale Felder werden nie gespeichert. Erzeugt von `K.neu(artId)` (Z. 50 bis 55).
Neu-Sonderdarstellung: Funktion `S.<name>(d, p)` in `js/59-sonderbausteine.js`, `.art` setzen (Z. 83), Art mit `sonder:'<name>'` verknüpfen, CSS `.lw-kasten[data-sonder="<name>"]` in `59-sonderbausteine.css`. Aufruf in `59-kasten.js` Z. 122.

### 3b. Neue Lernpfad-Art
Drei Stellen (gelesen):
1. Zeichner `B.<art> = (b, k) => …` in `js/59-lp-zeichner.js` (vor `Z.ARTEN`, Z. 928). Baustein-Form `{ id, typ:'lp', art, props, felder? }`, Texte `{absaetze:[{laeufe:[{text, marken?}]}]}`.
2. Startinhalt `ANFANG.<art>` (`js/59-lp-einfuegen.js` Z. 88 bis 121) und Eintrag in `ARTEN` (Z. 123 bis 134, `[id, Name, Gruppe, Hinweis]`). Beispiel (Z. 108): `merken: function () { return { props: { text: leer(), beschriftungen: { merken: txt('Merken') } } }; }`.
3. Export: `ARTEN.<art>` in `js/59-lp-export.js` Z. 192 (sonst `ersatz`, jeder Text wird ein Absatz, Z. 330 bis 333).
Neue Variante einer vorhandenen Art: `variante` im Block setzen; im Zeichner stehen feste Listen (z. B. `HEADING_VARIANTEN` Z. 514, `KEYLINE` Z. 716, `LISTE` Z. 758, `MARKE_KLASSE` Z. 850, `STIL_KLASSE` Z. 547), unbekannte werfen Fehler → Anzeige «Baustein nicht darstellbar (art)» (Z. 1043 bis 1052). Das Aussehen der Variante liefert das Dossier-CSS (`doc.lernpfad.css`).
Neue Seitenvorlage: `VORLAGEN` (Z. 430), `AUFBAU` (Z. 456), im Zeichner `SEITENVORLAGEN` (Z. 1015 bis 1018).

### 3c. Neuer mitgelieferter Baustein (57)
Eintrag in `EINGEBAUT` (`js/57-bausteine.js` Z. 140 bis 152), Form `{ id:'mg-…', name, info, bauen:function(){return [Blöcke]}, da?:function }`; Blöcke über `LW.neuerBlock(vorlage, html)` und Zusatzfelder (`ab(...)`, Z. 139). Beispiel (Z. 147): `{ id: 'mg-merksatz', name: 'Merksatz', info: 'Absatz in der Vorlage «Hinweis»', bauen: function () { return [ab('hinweis', 'Merke: …')]; } }`.

---

## 4. Wo erscheint es in der Oberfläche

### Kasten
- Befehl `kasten.einfuegen` (`js/59-kasten.js` Z. 210 bis 214): Argument = Art-Id → direkt einfügen; ohne Argument ein Menü (`ui.menu`) mit den Namen aller `K.arten()` in Tabellenreihenfolge (Z. 202 bis 208). Menütext «Hinweis weiter» für `goto`, «Fertig, wenn» für `end` usw. (Spalte Name in 1A).
- Band, Reiter «Einfügen» (id `einfuegen`, `js/14c-band-daten.js` Z. 361), Gruppe «Text», Schaltfläche «Kasten» (`kasten.einfuegen`, Kurzwahl `K`) (Z. 401; ebenso Präsentationsband `js/14f-band-praesentation.js` Z. 512). Nebenbei «Bausteine» (Funktion W30) und «Textbaustein»/«Verwalten».
- Älteres/anderes Band `js/14-band.js` Z. 208: Schaltfläche «Baustein (Kasten)» in Teil «Einfügen» (Z. 202); ob dieses Band noch aktiv ist: unklar.
- Weitere Befehle: `kasten.bearbeiten` (Z. 405), `kasten.kopieren`, `kasten.ausschneiden`, `kasten.einfuegen-kopie` (Z. 366 bis 368). Bedienung: Doppelklick oder Enter auf den gewählten Baustein öffnet den Dialog (Z. 413 bis 420), Rechtsklickmenü «Baustein bearbeiten …/kopieren/ausschneiden/Kopierten Baustein einfügen/löschen» (Z. 421 bis 430). Tastenkürzel Strg/Cmd+C, X, V auf gewähltem Baustein (Kopfkommentar Z. 8 bis 9).
- Kasten gehört zum Textrahmen: eingefügt nach dem gewählten Block, sonst an der Schreibmarke, im Rahmen mit Rolle `haupt`/`inhalt` oder dem ersten Textrahmen (Z. 169 bis 200). Hinter dem Kasten wird bei Bedarf ein leerer Absatz eingefügt (Z. 197).
- Die Kastenarten erscheinen auch in Seitenvorlagen (`js/69-seitenvorlagen-daten.js` Z. 7 und 18, `typ:'kasten'`; ohne Kasten-Baustein wird ein Absatz «Hinweis» daraus, Z. 7).
- Gelesen: keine eigene Galerie/Katalogansicht für Kästen (nur Menü).

### Sonderbausteine
Keine eigene Oberfläche: sie sind die Kastenarten `meta` (Menüname «Auftragskopf»), `band` («Band»), `lzbar` («Lernzielleiste»), `thfoot` («Weiter-Leiste») im selben Menü.

### Lernpfad
- Nur in Lernpfad-Dokumenten (`doc.lernpfad` gesetzt): zusätzlicher Band-Reiter «Lernpfad» (`id:'k-lernpfad'`, Taste `LP`, `js/14e-band-kontext.js` Z. 292 bis 306; Reiter nur wenn `istLernpfad()`, Z. 43), Gruppe «Baustein»: `lp.baustein.einfuegen` («Baustein einfügen», Taste `BE`), `lp.baustein.duplizieren` (`BD`), `lp.baustein.hoch` (`BH`), `lp.baustein.runter` (`BR`), `lp.baustein.loeschen` (`BL`).
- `lp.baustein.einfuegen` (`59-lp-einfuegen.js` Z. 542): Argument Art-Id, sonst Fenster «Baustein einfügen» (Breite 720, Gruppen **Text**, **Seitenaufbau**, **Aufgaben**, **Gestaltung**, je Karte Name + Hinweis; Z. 414 bis 426).
- In einem Lernpfad-Dokument übernimmt der bestehende Befehl `kasten.einfuegen` (Band «Einfügen», Schaltfläche «Kasten») die Lernpfad-Fassung (öffnet dasselbe Fenster), ebenso `seitenvorlage.zeigen` und `seite.neu` (Z. 679 bis 690). Normale Dokumente: unverändert.
- Seiten: `lp.seite.neu` («Neue Seite aus Vorlage (Lernpfad)», Fenster mit den 16 Vorlagen, Z. 528 bis 543), `lp.seite.eigenschaften` (Z. 546), `lp.zonen` («Teile und Zonen bearbeiten», Z. 630).
- Tasten (nur Lernpfad, Modus «Bearbeiten»): Alt+Umschalt+↑/↓ verschiebt, ⇧⌘D dupliziert, ⇧⌘⌫ löscht (Z. 284 bis 287 und Hörer Z. 304 bis 320); Bausteine per Ziehgriff «⠿» am Rand umordnen, nur innerhalb des Rahmens einer Seite (Z. 340 bis 412).
- Texte der Bausteine sind im Modus «Bearbeiten» direkt auf der Seite beschreibbar (`59-lernpfad.js` Kopfkommentar Z. 6 bis 7), nicht im Dialog.

### Bausteine (57)
- Befehl `bausteine.zeigen` (Funktion `W30`, Titel «Bausteine»), Band: Reiter «Einfügen», Gruppe «Text», Schaltfläche «Bausteine» (Taste `B`) (`14c-band-daten.js` Z. 400; `14f` Z. 511; `14-band.js` Z. 208). Dialog «Bausteine» (Breite 640, `57-bausteine.js` Z. 332) mit Suche. `baustein.speichern` («Auswahl als Baustein sichern», Z. 347). Nur im Modus «Bearbeiten», nicht schreibgeschützt (`grund()`, Z. 12 bis 17).

---

## 5. Exporte (nur aus dem Code gelesen, nichts erzeugt)

### Kasten
- **PDF** (`js/40-export-pdf.js` Z. 416 bis 541): Der Kasten wird als DOM gemessen und gezeichnet (Rand, Fläche, Titel, Text, Einträge). Zusätze: Kästchen für `ankreuz`, Schreiblinie für `eingabe`, Listenzeichen als echter Text, kein Symbol im Kopf (Z. 421 bis 427), Platzhalter nie (Z. 422). Seitenumbruch an Eintragsgrenze (`paginiereKaesten`, Z. 447 bis 480: passt der Kasten auf eine leere Seite, rückt er ganz auf die nächste; Lösung nur Lehrfassung, Z. 451). Sonderbausteine: Symbole werden im PDF ausgeblendet (`css/59-sonderbausteine.css` Z. 27: `.lw-pdf-mess .lw-sb-sym{display:none}`), «LZ n», «K n», «S. n» als Text bleiben.
- **Word** (`js/45-export-word.js` Z. 1018 bis 1125, Aufruf Z. 1164): einspaltige Tabelle, Rand/Fläche aus der Farbgruppe (oder `doc.stil.kaesten`), Kopfzeile = Beschriftung (kein Symbol), Text, Einträge je nach Liste (`•`, `n.`, `☐`, `▶/→` bei kette, Schreiblinie bei eingabe, Titel+«:» bei felder), «Lösung:» abgesetzt nur Lehrfassung; Alternativtext der Tabelle (`tblCaption`/`tblDescription`). Sonderbausteine erscheinen als normaler Kasten mit Feldzeilen (`59-sonderbausteine.js` Z. 4 bis 5). Hinweis: 'nummern' wird im Code behandelt (Z. 1083), kommt in den Daten nicht vor.
- **PowerPoint** (`js/42-export-pptx.js` Z. 579 bis 706, Aufruf Z. 1087 und 1112): Rechteck mit Rand/Fläche, Kopf, Text mit Inline-Formatierung, Einträge (Kacheln `kacheln` als Raster mit weissen Kacheln, `FFFFFF`, Z. 702; Marken `☐`, `–`, `→`, Nummern bei schritte/kette/skala/agenda), Lösung nur Lehrfassung (Z. 618); Schrift wird verkleinert (11, 10, 9, 8, 7 pt), wenn der Kasten nicht in den Rahmen passt. Höhe geschätzt (Zeichenbreite 0,55 × Schrift).
- Fassungen: Lösung wird in Lernenden-Ausgaben entfernt (`59-kasten.js` Z. 130 bis 160, Umhüllung von `LW.fassung.filtere`/`fuerExport`).
- Klartext: `K.klartext` (Z. 76) für Suche und Zwischenablage.
- Prüfregeln kennen einige Kastenarten (`js/80-pruefregeln.js` Z. 103 bis 228: `meta`, `end`, `steps`, `teil`, `ankerfall`, `lzbar`, `schneller`, `hilfe`).

### Lernpfad-Bausteine
- **PDF**: eigener Weg `js/59-lp-pdf.js`: je Seite eine «Unterlage» (Hintergründe, Verläufe, runde Ecken, SVG-Symbole als Bild), Text bleibt echter Text, Schrift Questrial eingebettet (Kopfkommentar Z. 1 bis 10).
- **Word und PowerPoint**: `LW.lpExport.flach(doc)` wandelt jeden `lp`-Block in gewöhnliche Blöcke (`45-export-word.js` Z. 2304, `42-export-pptx.js` Z. 1999; Tabelle `ARTEN` in `js/59-lp-export.js` Z. 192 bis 321). Folge (gelesen): Es gibt kein Band/Symbol/Farbdesign des Dossiers in Word/PPTX, nur Kasten, Tabelle, Absatz, Bild:
  - heading, paragraph, textbox, story, wegbild, html_legacy → Absätze (heading: `u1..u3`), table/ticktable → Tabelle (ticktable mit `☐`), image/story/wegbild → Bild, inhaltsverzeichnis → Verzeichnis.
  - merken, kq, goto, keyline (+Quelle), src, kopf, notes (nur Beschriftung, ohne Schreibfeld), agenda, scale, steps, tiles, meta, band, lzbar, thfoot, end (zerlegt in 3 Kästen: end, schneller, hilfe), kette, list, refl → Kasten der gleichnamigen Kastenart; karten → Kasten `tiles` oder (bei `variante[0]==='qa'`) `refl`.
  - `textfield` (Antwortfeld): kein Eintrag in `ARTEN`; Fallback `ersatz` überträgt jeden Text; ein Feld hat keinen Text, deshalb **fehlt es im Export** (gelesen: `grep textfield` in `59-lp-export.js` ohne Treffer; Verhalten im Betrieb ungeprüft).
  - Einschränkungen im Export: Symbole, Farben, Varianten (`chips`, `legend`, Bandvarianten a/wi/lo, Kachelvarianten) gehen verloren, soweit sie nur im Dossier-CSS liegen (gelesen: `flach` kennt keine Varianten ausser `karten qa`).
- Textsuche/Ersetzen/Zählen/Sprache: `LW.lpExport.htmlStellen` (Kopfkommentar Z. 5).
- Rundreise Studio ↔ Werkzeug: `LW.lernpfad.zuStudio` / `ausStudio` (`59-lernpfad.js` Z. 69 bis 119).

### Bausteine (57)
Sind nur Vorlagen zum Einfügen; was eingefügt ist, sind gewöhnliche Blöcke (Absatz, Feld) und wird wie diese exportiert. Der `fassung:'lehr'`-Absatz (mg-loesung) wird wie jeder Lehr-Absatz nach Fassung gefiltert (Mechanik ausserhalb dieser Dateien, unklar im Detail).

---

## 6. Auffälligkeiten und Grenzen

1. **Zwei getrennte Systeme.** Kasten (typ `kasten`, 24 Arten) und Lernpfad (typ `lp`, 31 Arten) sind unabhängig. Viele Namen doppeln sich (merken, kq, goto, keyline, src, kopf, notes, agenda, scale, steps, tiles, kette, list, refl, end, meta, band, lzbar, thfoot, ticktable). Im Lernpfad-Dokument ersetzt das Kasten-Menü das Lernpfad-Fenster (3. Spiegelstrich in Abschnitt 4); die Kastenarten selbst lassen sich im Lernpfad-Dokument so nicht einfügen (gelesen: Umhüllung ruft bei `lpDoc()` immer das Lernpfad-Fenster, `59-lp-einfuegen.js` Z. 680). Ob Kasten-Blöcke in einem Lernpfad-Dokument zeichenbar sind: unklar.
2. **Nur 3 bis 4 Symbole pro Sonderbaustein**, feste Feldnamen: Die Sonderdarstellung erkennt Felder über den **Titel** (`ein()` Kleinschrift ohne Sonderzeichen, `59-sonderbausteine.js` Z. 49): Wer «Zeit» umbenennt, verliert das Symbol. Zeitkopf-Raster fest 3 Spalten (`59-sonderbausteine.css` Z. 11), die 6 Startfelder laufen in zwei Reihen; nur Zeit, Sozialform, Hilfsmittel haben Symbole.
3. **Kasten: Inhalt nur `b i u br`**, keine Listen, Bilder, Tabellen, Links im Kasten (`rein`, `59-kasten.js` Z. 25). Text im Dialog (`contenteditable`), nicht direkt auf der Seite («Abweichung von Word/Studio», Kopfkommentar Z. 9 bis 10).
4. **Kasten ohne Seitenvorlagen-Reihenfolge-Zwang**, aber `break-inside:avoid` (`59-kasten.css` Z. 3); im PDF bricht ein zu hoher Kasten an Eintragsgrenzen (`40-export-pdf.js` Z. 445 ff.).
5. **Keine feste Eintragsobergrenze** im Kasten-Dialog (kein `max` gefunden, nur `maxlength 120` für Titelfelder, Z. 260, 271). Unveränderliche Feldnamen der `felder`-Listen existieren nicht: die Einträge sind frei benennbar und löschbar (Dialog «Eintrag hinzufügen/löschen», Z. 285 bis 295).
6. **Lösung** nur bei Arten mit `teile.loesung:true` (kq, notes, steps, list, refl, schneller, ticktable und der Ersatz `hinweis`), nie in Lernenden-Ausgaben (`59-kasten.js` Z. 130 bis 160).
7. **Lernpfad nur im Lernpfad-Modus**: Reiter «Lernpfad», Befehle `lp.*`, Fenster und Tasten gelten nur bei `doc.lernpfad` (`lpAktiv`, Meldung «Das gibt es nur im Lernpfad-Dossier.», Z. 28). Bausteine wandern nur innerhalb des Rahmens einer Seite per Maus, nicht zwischen Seiten (Z. 340 ff.).
8. **Nicht neu einfügbar im Lernpfad**: `story`, `wegbild`, `html_legacy` (nur Import); `image` verlangt Dateiauswahl (Z. 210 bis 224). Symbole eines neuen Bausteins werden nur aus einem gleichartigen Baustein im Dokument übernommen, sonst fehlt das Symbol (Kopfkommentar `59-lp-einfuegen.js` Z. 6 bis 9; `SYMBOLE`, Z. 86: nur band, lzbar, meta, kq).
9. **Lernpfad-Varianten sind feste Listen**: Unbekannte Variante bei heading, keyline, list, kette, goto, src, table-Stil → Fehler, Baustein erscheint als «nicht darstellbar» (Z. 1043 bis 1052). `list` erlaubt nur `six`, `chips` (oder genau `chips four-c`), `legend`, `lit` (Z. 758 bis 769).
10. **`meta` im Lernpfad: genau 3 Felder** (zeit, sozialform, hilfsmittel); im Kasten `meta` 6 Felder (u. a. «Phase», «Lernziel», «Nutzt»); beim Export Lernpfad→Kasten werden nur 3 Felder (Titel «Material» für Hilfsmittel) übertragen (`59-lp-export.js` Z. 244 bis 250).
11. **Farben der Lernpfad-Bausteine sind nicht im Code, sondern im importierten Dossier-CSS**; ein neues Dossier ohne CSS zeigt die Bausteine ohne Design (`Z.css` liefert leeren Text, Z. 1275). Für den Vergleich mit einem Katalog: Variantenfarben nicht aus dem Repository ableitbar.
12. **«Hinweis»-Kasten** (Ersatz) ist nicht als Art in der Tabelle, aber Rückfallart für unbekannte Ids und in Seitenvorlagen-Daten. Eine neuere Version darf eine Art kennen, die eine ältere nicht: «Diese Art von Baustein kennt diese Version nicht. Sie bleibt unverändert» (`59-kasten.js` Z. 258).
13. **Bausteinsammlung (57)**: mitgelieferte Bausteine sind nur Text/Liste/Feld, ohne Kästen (gelesen: kein `kasten`-Block in `EINGEBAUT`); «Merksatz» ist ein Absatz mit Vorlage `hinweis`, kein Kasten `merken`.
14. Namensabweichungen für den Abgleich: Menütext «Hinweis weiter» = id `goto`; Lernpfad-Fenster «Merksatz» = Art `keyline`, «Verweis» = `goto`, «Kopfband» = `band`, «Zeit und Sozialform» = `meta`, «Fuss einer Wissensseite» = `thfoot`, «Antwortfeld» = `textfield`, «Notizfeld» = `notes`.
15. Das Studio-Vorbild (`web/zeichnen/bausteine/<studio>.js`) und die Spezifikationen liegen nicht im Worktree; die Spalte «Studio» der Daten ist nur eine Namenszuordnung.

---

### Bestand 02: Formatvorlagen, Designs, Vorlagenpakete, Schriften, Farbpaletten

Stand: Worktree `wt-vorschau`, Commit 63c41fd. Nur gelesen; Zahlen aus den Paketdaten per Node-Skript ausgewertet (68c in eine Fake-`window` geladen, `LW.vorlagenpakete.daten` ausgelesen: **gemessen**). Nichts im Browser geprüft: Alles zur Darstellung ist **gelesen**. Pfade relativ zu `src/js/` bzw. `src/css/`.

## 0. Überblick (gelesen)

Das Werkzeug hat vier getrennte Ebenen für «Aussehen»:
1. **Formatvorlagen** `doc.vorlagen[id]`: Absatzvorlagen (art 'absatz') und Zeichenvorlagen (art 'zeichen'), mit «basiert auf» (`basis`) und Folgevorlage (`folge`). 9 eingebaute Absatzvorlagen, 2 eingebaute Zeichenvorlagen.
2. **Designs** (nur 6 Farbrollen): `doc.farben`, `doc.design`; 7 Stück in `58-vorrat.js:9`. Dazu «Eigene Farben».
3. **Vorlagenpakete** («Vorlagen und Designsysteme»): Farben + Schrift + Formatvorlagen + `doc.stil` (Tabellen, Listen, Kopf/Fuss, Kästen, Folien) + Ränder + Master (Präsentation). 55 Datenpakete + 5 Schulpakete = 60.
4. **Oberflächenfarbe** (`03b-farben.js`): 10 Farbstimmungen der Bedienoberfläche, **nicht** Teil des Dokuments (nur zur Abgrenzung).

Es gibt **kein** Theme/Schriftsatz-Objekt im Dokument (keine «Designschrift Überschrift/Text» als eigene Einstellung). Schrift steckt in den Formatvorlagen; ein Paket setzt sie dort (`68b-vorlagenpakete.js:243-256, 278-285`). (gelesen)

---

## 1. Eingebaute Formatvorlagen

Quelle: `06-modell.js:210-227` (`vorlage()` Hilfsfunktion + `LW.standardVorlagen`). Vorgabewerte jeder Vorlage (Z. 211): art 'absatz', schrift **Inter**, fett/kursiv false, farbe **#2C100E**, zeilenhoehe **1.4**, davor **0**, danach **6**, ebene **0**, fest true. «basiert auf» ist bei allen eingebauten **leer** (Feld `basis` fehlt; 06c-kaskade.js).

| id | Name | Schrift | pt | Stil | Farbe | Zeilenh. | davor/danach pt | Ebene | basiert auf | weitere | Z. |
|---|---|---|---|---|---|---|---|---|---|---|---|
| titel | Titel | Inter | 26 | fett | #2C100E | 1.15 | 0/12 | 0 | – | folge 'standard'; umbruch keepNext+keepLines | 06-modell:217 |
| u1 | Überschrift 1 | Inter | 18 | fett | #2C100E | 1.2 | 12/6 | 1 | – | folge 'standard'; keepNext+keepLines | 218 |
| u2 | Überschrift 2 | Inter | 14 | fett | #2C100E | 1.25 | 10/4 | 2 | – | folge 'standard'; keepNext+keepLines | 219 |
| u3 | Überschrift 3 | Inter | 12 | fett | #2C100E | 1.3 | 8/3 | 3 | – | folge 'standard'; keepNext+keepLines | 220 |
| standard | Standard | Inter | 11 | – | #2C100E | 1.4 | 0/6 | 0 | – | (bei «Ohne Vorlage» 12 pt, Z. 260) | 221 |
| hinweis | Hinweis | Inter | 10 | – | #764A21 | 1.4 | 0/6 | 0 | – | | 222 |
| zitat | Zitat | Inter | 11 | kursiv | #2C100E | 1.4 | 0/6 | 0 | – | | 223 |
| folientitel | Folientitel | Inter | 32 | fett | #2C100E | 1.1 | 0/0 | 1 | – | nur für Präsentation sinnvoll | 224 |
| folientext | Folientext | Inter | 20 | – | #2C100E | 1.3 | 0/8 | 0 | – | nur für Präsentation sinnvoll | 225 |

Eingebaute **Zeichenvorlagen** (`06c-kaskade.js:71-74`): `z-betont` «Betont» (fett), `z-hervorgehoben` «Hervorgehoben» (kursiv). Sie stehen nicht im Dokument, gelten aber überall, bis das Dokument eine gleiche Id selbst hält (06c:9-10, 76-81).

Weitere Fakten:
- Fehlende Standardvorlagen werden in alte Dokumente nachgetragen (`06-modell.js:433-435`).
- Neuer Absatz: `LW.neuerBlock(vorlageId)`, Vorgabe 'standard' (06-modell:232-233). Nach Enter am Ende gilt `folge` (06c `LW.folgeVorlage`; Listener 12-text.js:217-244).
- Überschriften-Ebenen: nur **0 bis 3** (Dialog `12-text.js:554` «Kein Titel / Stufe 1-3»; Paket: `Math.min(3, …)` 68b:255).
- Alle Felder, die das CSS kennt: schrift, groesse, fett, kursiv, farbe, zeilenhoehe, davor, danach, ausrichtung, satzqualitaet, linieUnten/Oben/Links, flaeche, innen, einzugLinks/Rechts/Erste, versal, laufweite, unterstrichen, nummer, anGrundlinie, umbruch (`06-modell.js:533-562, 639-660`; 12-text.js Dialog).
- Rendering: `LW.vorlagenCss(doc, wurzel)` (06-modell.js:639-662) erzeugt `[data-vorlage="id"]{…}` je Vorlage, löst «basiert auf» auf (`LW.vorlageWerte`, 06c). Tabellen, Kästen, Kopf-/Fusszeile übernehmen die Schrift der Vorlage `standard` (06-modell:653-657).

### 1b. Zusätzliche Formatvorlagen, die erst ein Paket ins Dokument legt (gemessen)

Beim Anwenden eines Pakets entstehen weitere Formatvorlagen (`fest:false`, 68b:243). Insgesamt kommen in den 55 Datenpaketen **75 verschiedene Vorlagen-Ids** vor (gemessen). Die drei Originale decken fast alle ab. Die Werte hängen vom Paket ab; hier die drei Original-Pakete vollständig (Z. = Zeile in 68c, ein Paket pro Zeile).

**Basix Pro** (`basix-pro`, 68c:13, Schrift TeX Gyre Adventor; 49 Formate):

| id | Name | Art | Schrift | pt | Stil | Farbe | Zeilenh. | davor/danach pt | basiert auf | Ebene | weitere Felder |
|---|---|---|---|---|---|---|---|---|---|---|---|
| standard | Standard | absatz | TeX Gyre Adventor | 10 |  | #241812 | 1.5 | 0/6 |  | 0 | ausrichtung="block" |
| titel | Titel | absatz | TeX Gyre Adventor | 34 |  | #241812 | 1.08 | 0/0 |  | 0 | ausrichtung="links" |
| u1 | Überschrift 1 | absatz | TeX Gyre Adventor | 22 |  | #241812 | 1.05 | 36/0 |  | 1 | ausrichtung="links" |
| u2 | Überschrift 2 | absatz | TeX Gyre Adventor | 13 | fett | #5B3A29 | 1.25 | 16/4 |  | 2 | ausrichtung="links" |
| u3 | Überschrift 3 | absatz | TeX Gyre Adventor | 11 | fett | #241812 | 1.25 | 12/3 |  | 3 | ausrichtung="links" |
| hinweis | Hinweis | absatz | TeX Gyre Adventor | 9 |  | #5B3A29 | 1.35 | 0/6 |  | 0 | ausrichtung="links" |
| zitat | Zitat | absatz | TeX Gyre Adventor | 12 |  kursiv | #F4EEE7 | 1.5 | 18/18 |  | 0 | ausrichtung="block" flaeche="#241812" innen=0 einzugLinks=8.47 einzugRechts=8.47 |
| folientitel | Folientitel | absatz | TeX Gyre Adventor | 32 |  | #241812 | 1.05 | 0/0 |  | 1 | ausrichtung="links" |
| folientext | Folientext | absatz | TeX Gyre Adventor | 20 |  | #241812 | 1.3 | 0/8 |  | 0 | ausrichtung="links" |
| untertitel | Untertitel | absatz | TeX Gyre Adventor | 14 |  | #5B3A29 | 1.3 | 8/0 |  | 0 | ausrichtung="links" |
| kicker | Kicker | absatz | TeX Gyre Adventor | 11 |  | #976B3F | 1.3 | 0/8 |  | 0 | ausrichtung="links" |
| titelangaben | Titelangaben | absatz | TeX Gyre Adventor | 8 |  | #5B3A29 | 1.35 | 24/0 |  | 0 | ausrichtung="links" |
| kontakt | Kontakt | absatz | TeX Gyre Adventor | 8 |  | #F4EEE7 | 1.1 | 0/0 |  | 0 | ausrichtung="rechts" |
| akzentstrich | Akzentstrich | absatz | TeX Gyre Adventor | 2 |  | #241812 | 2 | 5/24 |  | 0 | ausrichtung="links" linieUnten={"breite":3,"farbe":"#C49A6C","abstand":0} einzugRechts=176.14 |
| tabellentext | Tabellentext | absatz | TeX Gyre Adventor | 9 |  | #241812 | 1.35 | 0/0 |  | 0 | ausrichtung="links" |
| beschriftung | Beschriftung | absatz | TeX Gyre Adventor | 8 |  | #5B3A29 | 1.08 | 12/5 |  | 0 | ausrichtung="links" |
| kopfzeile | Kopfzeile | absatz | TeX Gyre Adventor | 8 |  | #5B3A29 | 1.08 | 0/0 |  | 0 | ausrichtung="rechts" |
| fusszeile | Fusszeile | absatz | TeX Gyre Adventor | 8 |  | #5B3A29 | 1.08 | 0/0 |  | 0 | ausrichtung="links" |
| verzeichnis1 | Verzeichnis 1 | absatz | TeX Gyre Adventor | 10 | fett | #241812 | 1.25 | 8/3 |  | 0 | ausrichtung="links" linieUnten={"breite":0.5,"farbe":"#DCDAD9","abstand":3} |
| verzeichnis2 | Verzeichnis 2 | absatz | TeX Gyre Adventor | 10 |  | #5B3A29 | 1.25 | 3/3 |  | 0 | ausrichtung="links" einzugLinks=6.35 linieUnten={"breite":0.5,"farbe":"#DCDAD9","abstand":3} |
| verzeichnis3 | Verzeichnis 3 | absatz | Century Gothic | 10 |  kursiv | #241812 | 1 | 0/0 |  | 0 | ausrichtung="block" einzugLinks=7.76 |
| abbildungsverzeichnis | Abbildungsverzeichnis | absatz | TeX Gyre Adventor | 10 |  | #241812 | 1.25 | 3/3 |  | 0 | ausrichtung="links" linieUnten={"breite":0.5,"farbe":"#DCDAD9","abstand":3} |
| listenabsatz | Listenabsatz | absatz | TeX Gyre Adventor | 10 |  | #241812 | 1.35 | 0/4 |  | 0 | ausrichtung="block" |
| aufzaehlung | Aufzählung | absatz | TeX Gyre Adventor | 10 |  | #241812 | 1.35 | 0/4 |  | 0 | ausrichtung="block" |
| nummerierung | Nummerierung | absatz | TeX Gyre Adventor | 10 |  | #241812 | 1.35 | 0/4 |  | 0 | ausrichtung="block" |
| u4 | Überschrift 4 | absatz | Century Gothic | 10 |  kursiv | #A27341 | 1.5 | 4/6 |  | 0 | ausrichtung="block" |
| zitat-intensiv | Intensives Zitat | absatz | TeX Gyre Adventor | 10 |  kursiv | #A27341 | 1.5 | 18/18 |  | 0 | ausrichtung="mitte" linieOben={"breite":0.5,"farbe":"#A27341","abstand":10} linieUnten={"breite":0.5,"farbe":"#A27341","abstand":10} einzugLinks=15.24 einzugRechts=15.24 |
| verzeichnis-titel | Inhaltsverzeichnisüberschrift | absatz | Century Gothic | 14 |  | #A27341 | 1.15 | 24/0 |  | 0 | ausrichtung="links" |
| kein-leerraum | Kein Leerraum | absatz | Century Gothic | 11 |  | #241812 | 1 | 0/0 |  | 0 |  |
| kalenderwochen | Überschrift Kalenderwochen | absatz | TeX Gyre Adventor | 30 | fett | #5B3A29 | 1 | 0/6 |  | 0 | ausrichtung="block" linieUnten={"breite":3,"farbe":"#C49A6C","abstand":1} |
| lernziele | Lernziele | absatz | TeX Gyre Adventor | 14 | fett | #5B3A29 | 1 | 0/6 |  | 0 | ausrichtung="block" linieUnten={"breite":1.5,"farbe":"#C49A6C","abstand":1} |
| schoene-ueberschrift | Schöne Überschrift | absatz | TeX Gyre Adventor | 14 | fett | #5B3A29 | 1 | 3/3 |  | 0 | ausrichtung="block" linieUnten={"breite":1.5,"farbe":"#C49A6C","abstand":1} |
| arbeitsauftragsleiste | Arbeitsauftragsleiste | absatz | TeX Gyre Adventor | 9 | fett | #FFFFFF | 1 | 0/6 |  | 0 | ausrichtung="block" |
| praxissituation | Praxissituation | absatz | TeX Gyre Adventor | 12 | fett | #976B3F | 1 | 0/8 |  | 0 | ausrichtung="block" laufweite=1.7 unterstrichen=true |
| unterrichtsplanung | Unterrichtsplanung | absatz | TeX Gyre Adventor | 10 | fett | #FFFFFF | 1 | 0/6 |  | 0 | ausrichtung="block" |
| glossartext | Glossartext | absatz | TeX Gyre Adventor | 10 | fett | #241812 | 1 | 0/6 |  | 0 | ausrichtung="block" |
| glossar | Glossar | absatz | TeX Gyre Adventor | 12 | fett | #FFFFFF | 1 | 0/0 |  | 0 | ausrichtung="block" laufweite=1.4 |
| lernzieltext | Lernzieltext | absatz | TeX Gyre Adventor | 10 |  | #241812 | 1.3 | 0/0 |  | 0 | ausrichtung="block" einzugLinks=-0.6 |
| lernziel-kstufe | Lernziel K-Stufe | absatz | TeX Gyre Adventor | 12 | fett | #FFFFFF | 1 | 0/0 |  | 0 | ausrichtung="mitte" |
| sie-koennen | Sie können … | absatz | TeX Gyre Adventor | 12 | fett | #442B1E | 1 | 0/6 |  | 0 | ausrichtung="block" |
| vorwissenfragen | Vorwissenfragen | absatz | TeX Gyre Adventor | 15 | fett | #FFFFFF | 1 | 0/0 |  | 0 | ausrichtung="mitte" |
| vorwissen-text | Vorwissen-Text | absatz | TeX Gyre Adventor | 10 |  | #241812 | 1.3 | 0/0 |  | 0 | ausrichtung="block" |
| hilfe-titel | Titel Hilfe | absatz | TeX Gyre Adventor | 12 | fett | #976B3F | 1.15 | 0/0 |  | 0 | ausrichtung="block" laufweite=1.5 |
| hilfetext | Hilfetext | absatz | TeX Gyre Adventor | 10 |  | #241812 | 1.15 | 0/0 |  | 0 | ausrichtung="block" |
| kw-wochentitel | KW Wochentitel | absatz | TeX Gyre Adventor | 22 | fett | #5B3A29 | 1 | 0/6 |  | 0 | ausrichtung="block" |
| kw-lerncheck | KW Lerncheck | absatz | TeX Gyre Adventor | 20 | fett | #976B3F | 1.15 | 4/4 |  | 0 | ausrichtung="links" linieUnten={"breite":3,"farbe":"#C49A6C","abstand":1} |
| gehirnvorwissen | Gehirnvorwissen | absatz | Century Gothic | 11 |  | #241812 | 1.08 | 0/2 |  | 0 |  |
| titelseite | Titelseite | absatz | Century Gothic | 11 |  | #241812 | 1.08 | 0/2 |  | 0 |  |
| titelseite-alles | Titelseite Alles | absatz | Century Gothic | 11 |  | #241812 | 1.08 | 0/2 |  | 0 |  |

**FaBe Arbeitsdossier** (`fabe-arbeitsdossier`, 68c:14, Century Gothic; 41 Formate; Unterschiede zu Basix: andere Werte, u1/u2 nummeriert mit hängendem Einzug):

| id | Name | Schrift | pt | Stil | Farbe | Zeilenh. | davor/danach | Ebene | weitere Felder |
|---|---|---|---|---|---|---|---|---|---|
| standard | Standard | Century Gothic | 11 |  | #241812 | 1.08 | 0/2 | 0 |  |
| titel | Titel | Century Gothic | 45 | fett | #C49A6C | 1 | 0/0 | 0 | laufweite=-0.5 |
| u1 | Überschrift 1 | Century Gothic | 20 | fett | #5B3A29 | 1 | 0/2 | 1 | nummer="1" linieUnten={"breite":3,"farbe":"#976B3F","abstand":1} einzugLinks=7.62 einzugErste=-7.62 |
| u2 | Überschrift 2 | Century Gothic | 14 | fett | #6F4833 | 1 | 0/2 | 2 | nummer="1.1" linieUnten={"breite":1.5,"farbe":"#C49A6C","abstand":1} einzugLinks=12.51 einzugErste=-12.51 |
| u3 | Überschrift 3 | Century Gothic | 12 | fett | #5B3A29 | 1.15 | 3/4 | 3 | linieUnten={"breite":1,"farbe":"#C49A6C","abstand":1} |
| hinweis | Hinweis | Century Gothic | 10 |  | #5B3A29 | 1.15 | 0/2 | 0 |  |
| zitat | Zitat | Century Gothic | 11 |  kursiv | #704A38 | 1.08 | 8/8 | 0 | ausrichtung="mitte" |
| folientitel | Folientitel | Century Gothic | 32 | fett | #5B3A29 | 1 | 0/0 | 1 |  |
| folientext | Folientext | Century Gothic | 20 |  | #241812 | 1.3 | 0/8 | 0 |  |
| untertitel | Untertitel | Century Gothic | 20 |  | #FFFFFF | 1 | 0/3 | 0 | laufweite=0.75 |
| beschriftung | Beschriftung | Century Gothic | 9 |  kursiv | #5B3A29 | 1 | 0/10 | 0 |  |
| kopfzeile | Kopfzeile | Century Gothic | 10 |  | #5B3A29 | 1 | 0/0 | 0 |  |
| fusszeile | Fusszeile | Century Gothic | 10 | fett | #5B3A29 | 1 | 0/0 | 0 | ausrichtung="mitte" |
| verzeichnis1 | Verzeichnis 1 | Century Gothic | 10 | fett | #241812 | 1.08 | 6/6 | 0 | versal="gross" |
| verzeichnis2 | Verzeichnis 2 | Century Gothic | 10 |  | #241812 | 1.08 | 0/0 | 0 | einzugLinks=3.88 versal="kapitaelchen" |
| verzeichnis3 | Verzeichnis 3 | Century Gothic | 10 |  kursiv | #241812 | 1 | 0/0 | 0 | einzugLinks=7.76 |
| listenabsatz | Listenabsatz | Century Gothic | 11 |  | #241812 | 1 | 0/2 | 0 | einzugLinks=12.7 einzugErste=-6.35 |
| u4 | Überschrift 4 | Century Gothic | 11 |  kursiv | #A27341 | 1.08 | 4/2 | 0 |  |
| zitat-intensiv | Intensives Zitat | Century Gothic | 11 |  kursiv | #A27341 | 1.08 | 18/18 | 0 | ausrichtung="mitte" linieOben={"breite":0.5,"farbe":"#A27341","abstand":10} linieUnten={"breite":0.5,"farbe":"#A27341","abstand":10} einzugLinks=15.24 einzugRechts=15.24 |
| verzeichnis-titel | Inhaltsverzeichnisüberschrift | Century Gothic | 14 | fett | #A27341 | 1.15 | 24/0 | 0 |  |
| kein-leerraum | Kein Leerraum | Century Gothic | 11 |  | #241812 | 1 | 0/0 | 0 |  |
| kalenderwochen | Überschrift Kalenderwochen | Century Gothic | 30 | fett | #5B3A29 | 1 | 0/2 | 0 | ausrichtung="block" linieUnten={"breite":3,"farbe":"#C49A6C","abstand":1} |
| lernziele | Lernziele | Century Gothic | 14 | fett | #5B3A29 | 1 | 0/2 | 0 | linieUnten={"breite":1.5,"farbe":"#C49A6C","abstand":1} |
| schoene-ueberschrift | Schöne Überschrift | Century Gothic | 14 | fett | #5B3A29 | 1 | 3/3 | 0 | linieUnten={"breite":1.5,"farbe":"#C49A6C","abstand":1} |
| arbeitsauftragsleiste | Arbeitsauftragsleiste | Century Gothic | 9 | fett | #FFFFFF | 1 | 0/2 | 0 |  |
| praxissituation | Praxissituation | Century Gothic | 12 | fett | #976B3F | 1 | 0/8 | 0 | laufweite=1.7 unterstrichen=true |
| unterrichtsplanung | Unterrichtsplanung | Century Gothic | 11 | fett | #FFFFFF | 1 | 0/2 | 0 |  |
| glossartext | Glossartext | Century Gothic | 11 | fett | #241812 | 1 | 0/2 | 0 |  |
| glossar | Glossar | Century Gothic | 12 | fett | #FFFFFF | 1 | 0/0 | 0 | laufweite=1.4 |
| lernzieltext | Lernzieltext | Century Gothic | 10 |  | #241812 | 1.3 | 0/0 | 0 | einzugLinks=-0.6 |
| lernziel-kstufe | Lernziel K-Stufe | Century Gothic | 12 | fett | #FFFFFF | 1 | 0/0 | 0 | ausrichtung="mitte" |
| sie-koennen | Sie können … | Century Gothic | 12 | fett | #442B1E | 1 | 0/2 | 0 |  |
| vorwissenfragen | Vorwissenfragen | Century Gothic | 15 | fett | #FFFFFF | 1 | 0/0 | 0 | ausrichtung="mitte" |
| vorwissen-text | Vorwissen-Text | Century Gothic | 11 |  | #241812 | 1.3 | 0/0 | 0 |  |
| hilfe-titel | Titel Hilfe | Century Gothic | 12 | fett | #976B3F | 1.15 | 0/0 | 0 | laufweite=1.5 |
| hilfetext | Hilfetext | Century Gothic | 11 |  | #241812 | 1.15 | 0/0 | 0 |  |
| kw-wochentitel | KW Wochentitel | Century Gothic | 22 | fett | #5B3A29 | 1 | 0/2 | 0 | ausrichtung="block" |
| kw-lerncheck | KW Lerncheck | Century Gothic | 20 | fett | #976B3F | 1.15 | 4/4 | 0 | ausrichtung="links" linieUnten={"breite":3,"farbe":"#C49A6C","abstand":1} |
| gehirnvorwissen | Gehirnvorwissen | Century Gothic | 11 |  | #241812 | 1.08 | 0/2 | 0 |  |
| titelseite | Titelseite | Century Gothic | 11 |  | #241812 | 1.08 | 0/2 | 0 |  |
| titelseite-alles | Titelseite Alles | Century Gothic | 11 |  | #241812 | 1.08 | 0/2 | 0 |  |

**Präsentation LS 1.01** (`ls101-praesentation`, 68c:15, Century Gothic; 21 Formate):

| id | Name | Schrift | pt | Stil | Farbe | Zeilenh. | davor/danach | Ebene | weitere Felder |
|---|---|---|---|---|---|---|---|---|---|
| folientitel | Folientitel | Century Gothic | 40 | fett | #5B3A29 | 1.05 | 0/0 | 1 | versal="gross" |
| folientext | Folientext | Century Gothic | 18 |  | #241812 | 1.4 | 0/8 | 0 |  |
| titel | Titel | Century Gothic | 48 | fett | #5B3A29 | 1.05 | 0/0 | 1 |  |
| u1 | Überschrift 1 | Century Gothic | 32 | fett | #241812 | 1.05 | 0/0 | 1 |  |
| u2 | Überschrift 2 | Century Gothic | 20 | fett | #241812 | 1.4 | 0/8 | 2 |  |
| u3 | Überschrift 3 | Century Gothic | 18 | fett | #5B3A29 | 1.4 | 0/8 | 3 |  |
| standard | Standard | Century Gothic | 15 |  | #241812 | 1.4 | 0/8 | 0 |  |
| hinweis | Hinweis | Century Gothic | 12 |  | #5B3A29 | 1.4 | 0/0 | 0 |  |
| zitat | Zitat | Century Gothic | 15 |  kursiv | #5B3A29 | 1.4 | 0/8 | 0 |  |
| folien-kicker | Folien-Kicker | Century Gothic | 10 |  | #5B3A29 | 1.4 | 0/0 | 0 | versal="gross" laufweite=2.8 |
| folien-untertitel | Folien-Untertitel | Century Gothic | 14 |  | #5B3A29 | 1.4 | 0/0 | 0 |  |
| abschnitt-kicker | Abschnitt-Kicker | Century Gothic | 25 |  | #C49A6C | 1.4 | 0/0 | 0 | versal="gross" laufweite=2.8 |
| abschnitt-titel | Abschnittstitel | Century Gothic | 60 | fett | #F4EEE7 | 1.05 | 0/0 | 1 | versal="gross" |
| abschnitt-text | Abschnitt-Text | Century Gothic | 30 |  | #C7B8A8 | 1.4 | 0/0 | 0 |  |
| kartentitel | Kartentitel | Century Gothic | 18 | fett | #5B3A29 | 1.4 | 0/0 | 0 |  |
| kartentext | Kartentext | Century Gothic | 15 |  | #241812 | 1.4 | 0/0 | 0 |  |
| k-stufe | K-Stufe | Century Gothic | 15 | fett | #FFFFFF | 1.4 | 0/0 | 0 | ausrichtung="mitte" |
| lernziel | Lernziel | Century Gothic | 15 |  | #241812 | 1.4 | 0/0 | 0 |  |
| ablauf-zeit | Ablauf-Zeit | Century Gothic | 15 | fett | #976B3F | 1.4 | 0/0 | 0 |  |
| spaltentitel | Spaltentitel | Century Gothic | 20 | fett | #241812 | 1.4 | 0/0 | 0 |  |
| folien-fusszeile | Folien-Fusszeile | Century Gothic | 12 |  | #5B3A29 | 1.4 | 0/0 | 0 | ausrichtung="rechts" |

**Nur in anderen Paketen** (Id, erstes Paket, Werte dort; «17x» = in allen 17 Präsentationspaketen):

| id | Name | in Paket(en) | Schrift | pt | Farbe | Zeilenh. | davor/danach | basiert auf | weitere |
|---|---|---|---|---|---|---|---|---|---|
| folien-kicker | Folien-Kicker | 17x, erstes: ls101-praesentation | Century Gothic | 10 | #5B3A29 | 1.4 | 0/0 |  | versal,laufweite |
| folien-untertitel | Folien-Untertitel | 17x, erstes: ls101-praesentation | Century Gothic | 14 | #5B3A29 | 1.4 | 0/0 |  |  |
| abschnitt-kicker | Abschnitt-Kicker | 17x, erstes: ls101-praesentation | Century Gothic | 25 | #C49A6C | 1.4 | 0/0 |  | versal,laufweite |
| abschnitt-titel | Abschnittstitel | 17x, erstes: ls101-praesentation | Century Gothic | 60 | #F4EEE7 | 1.05 | 0/0 |  | versal |
| abschnitt-text | Abschnitt-Text | 17x, erstes: ls101-praesentation | Century Gothic | 30 | #C7B8A8 | 1.4 | 0/0 |  |  |
| kartentitel | Kartentitel | 17x, erstes: ls101-praesentation | Century Gothic | 18 | #5B3A29 | 1.4 | 0/0 |  |  |
| kartentext | Kartentext | 17x, erstes: ls101-praesentation | Century Gothic | 15 | #241812 | 1.4 | 0/0 |  |  |
| k-stufe | K-Stufe | 17x, erstes: ls101-praesentation | Century Gothic | 15 | #FFFFFF | 1.4 | 0/0 |  | ausrichtung |
| lernziel | Lernziel | 17x, erstes: ls101-praesentation | Century Gothic | 15 | #241812 | 1.4 | 0/0 |  |  |
| ablauf-zeit | Ablauf-Zeit | 17x, erstes: ls101-praesentation | Century Gothic | 15 | #976B3F | 1.4 | 0/0 |  |  |
| spaltentitel | Spaltentitel | 17x, erstes: ls101-praesentation | Century Gothic | 20 | #241812 | 1.4 | 0/0 |  |  |
| folien-fusszeile | Folien-Fusszeile | 17x, erstes: ls101-praesentation | Century Gothic | 12 | #5B3A29 | 1.4 | 0/0 |  | ausrichtung |
| code | Code | 1x, erstes: basix-technisch | IBM Plex Mono | 9.5 | #1F2328 | 1.4 | 4/4 |  | flaeche,innen |
| fussnote | Fussnote | 1x, erstes: dossier-akademisch | Source Serif 4 | 8.5 | #4D4A45 | 1.3 | 0/2 |  | ausrichtung,einzugLinks,einzugErste |
| betreff | Betreff | 1x, erstes: frei-brief | Source Serif 4 | 11 | #222222 | 1.4 | 12/12 |  |  |
| absender | Absenderzeile | 1x, erstes: frei-brief | Source Serif 4 | 7.5 | #555050 | 1.2 | 0/4 |  | unterstrichen |
| zeit | Zeitangabe | 1x, erstes: frei-protokoll | IBM Plex Mono | 9 | #4E5559 | 1.3 | 0/2 |  |  |
| beschluss | Beschluss | 1x, erstes: frei-protokoll | Atkinson Hyperlegible | 10 | #1F1F1F | 1.4 | 4/4 |  | flaeche,innen |
| aufgabe | Aufgabe | 1x, erstes: frei-arbeitsblatt | Atkinson Hyperlegible | 12 | #0B5563 | 1.4 | 10/4 |  |  |
| antwortzeile | Antwortzeile | 1x, erstes: frei-arbeitsblatt | Atkinson Hyperlegible | 12 | #1B1B1B | 2 | 0/0 |  | linieUnten |
| aufgabe-tipp | Aufgabe mit Tipp | 1x, erstes: frei-arbeitsblatt |  |  |  |  | 2/ | aufgabe |  |
| z-betont | Betont | 1x, erstes: frei-arbeitsblatt |  |  | #0B5563 |  | / |  |  |
| z-merke | Merke | 1x, erstes: frei-arbeitsblatt |  |  | #8A4B00 |  | / | z-betont |  |
| name-gross | Name | 1x, erstes: frei-urkunde | Source Serif 4 | 28 | #3D2E14 | 1.2 | 12/12 |  | ausrichtung |
| unterschrift | Unterschriftszeile | 1x, erstes: frei-urkunde | Source Serif 4 | 9 | #5C5243 | 1.3 | 30/0 |  | ausrichtung,linieOben |
| meilenstein | Meilenstein | 1x, erstes: frei-projektplan | IBM Plex Mono | 9.5 | #1E40AF | 1.3 | 4/2 |  |  |

Abgeleitete Formate («basiert auf») nutzt nur `frei-arbeitsblatt` (`aufgabe-tipp` auf `aufgabe`; Zeichenvorlagen `z-betont`, `z-merke` auf `z-betont`); sonst alle ohne Basis (gemessen: Feld `basis` in 2 Formaten, `art` in 2; Paketfeld `vertrag: 2` nur dort).

Felder in den Paketformaten (Häufigkeit über alle Pakete, gemessen): ausrichtung 382, linieUnten 129, versal 113, laufweite 105, einzugLinks 104, einzugRechts 30, nummer 31, einzugErste 26, innen 20, flaeche 19, unterstrichen 15, linieLinks 15, linieOben 24.

---

## 2. Designs und Vorlagenpakete

### 2a. Designs (nur Farben), 7 Stück

Quelle `58-vorrat.js:9` (`LW.vorrat.designs`, «erzeugt, nicht von Hand ändern», Kopf Z. 1-4). Angewendet von `68-designs.js` (`anwendenFarben` Z. 63-75). Jedes Design = 6 Rollen. Setzt `doc.farben`, `doc.design = Name`, färbt Vorlagen um (Überschriften/Titel/Ebene>=1 in Rolle ueberschrift, alle anderen in Rolle text; `plan` Z. 36-49), nur wenn deren Farbe noch Kernwert oder letzter Designwert ist, von Hand geänderte bleiben (Z. 40-46). Schrift, Grösse, Abstände bleiben unberührt.

| Name | Hintergrund | Text | Überschrift | Akzent | Fläche | Linie | Beschreibung (Daten) |
|---|---|---|---|---|---|---|---|
| Kupfer hell | #F8F5F1 | #2C100E | #2C100E | #8F3E2E | #EBE1D4 | #8C6542 | Standard der Oberfläche: helle Fläche, Kupfer als Akzent |
| Sand | #F0E9DF | #2C100E | #38291C | #8F3E2E | #E1D2BE | #8C6542 | Warmer Sandton wie die Bühne, Überschrift in Rahmenbraun |
| Weiss klassisch | #FFFFFF | #2C100E | #38291C | #8F3E2E | #F8F5F1 | #8C6542 | Weisser Grund wie die A4-Seite, ruhig und druckfreundlich |
| Lehmbraun | #F0E7E0 | #2C100E | #764A21 | #764A21 | #EBE1D4 | #8C6542 | Lehmfarbene Fläche, Akzent in Lehmbraun dunkel |
| Walnuss | #EEE6DB | #2C100E | #4C3826 | #8F3E2E | #EBE1D4 | #8C6542 | Walnussfarbene Fläche, Überschrift in Walnuss, Akzent in Kupfer |
| Rahmen dunkel | #38291C | #F2EBE2 | #F2EBE2 | #BD9C6F | #463423 | #BA7F62 | Dunkler Grund wie Kopf und Schiene, helle Schrift, für Folien im Dunkeln |
| Nacht | #2C100E | #F8F5F1 | #DBC9B0 | #BD9C6F | #38291C | #BA7F62 | Noch dunkler (Textfarbe als Grund), Akzent in hellem Sandbraun |

Vorgabe ohne Design (`06-modell.js:166`, `LW.FARBEN_VORGABE`): hintergrund #FFFFFF, text #2C100E, ueberschrift #2C100E, akzent #9A4A22, flaeche #F3E9E1, linie #8A6F63.
«Eigene Farben …» (`68-designs.js:164-219`): 6 Felder mit Hex, zeigt Kontrast (Soll >= 4,5:1; Z. 172-181). Das dunkle Weinrot nahe #6E1423 ist gesperrt (Z. 12, 23, 192, 210). `design.entfernen` (Z. 87-98). Dunkle Designs setzen `data-lw-design="dunkel"` und CSS-Variablen `--lw-d-*` für Tabellen, Links, Fussnoten (Z. 223-232).
Diagramme werden vom Design bewusst nicht umgefärbt (Kopf 68-designs.js:5-6).

### 2b. Vorlagenpakete: 60 Stück

55 aus `68c-vorlagenpakete-daten.js:13-67` (eine Zeile je Paket; Z. = Zeile). Davon 38 Dokument, 17 Präsentation; Herkunft: 3 original, 12 ähnlich, 40 kontrast; Stamm: je 13 basix-pro, fabe-arbeitsdossier, ls101, 16 frei (gemessen). Dazu 5 Schulpakete in `68b-vorlagenpakete.js:38-94` (2b-2).

#### 2b-1. Datenpakete (Farben als Hex, Schrift, Formate)

| Z | id | Name | Stamm | Herkunft | Zusatz | für | Hintergr. | Text | Überschr. | Akzent | Fläche | Linie | Schrift | Titelschrift | Ränder o/r/u/l mm | Formate (n) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 68c:13 | basix-pro | Basix Pro | basix-pro | original | – | Dok | #FFFFFF | #241812 | #5B3A29 | #C49A6C | #F4EEE7 | #DCDAD9 | TeX Gyre Adventor | – | 12.7/12.7/12.7/12.7 | 49 |
| 68c:14 | fabe-arbeitsdossier | FaBe Arbeitsdossier | fabe-arbeitsdossier | original | – | Dok | #FFFFFF | #241812 | #5B3A29 | #C49A6C | #F4EEE7 | #E3D8CA | Century Gothic | – | 12.7/12.7/12.7/12.7 | 41 |
| 68c:15 | ls101-praesentation | Präsentation LS 1.01 | ls101 | original | – | Präs | #F4EEE7 | #241812 | #5B3A29 | #C49A6C | #FFFFFF | #DCD0C2 | Century Gothic | – | – | 21 |
| 68c:16 | basix-pro-kraeftig | Basix Pro kräftig | basix-pro | aehnlich | – | Dok | #FFFFFF | #241812 | #5B3A29 | #C49A6C | #F4EEE7 | #DCDAD9 | TeX Gyre Adventor | – | 12.7/12.7/12.7/12.7 | 22 |
| 68c:17 | basix-pro-linie | Basix Pro durchgezogen | basix-pro | aehnlich | – | Dok | #FFFFFF | #241812 | #5B3A29 | #C49A6C | #F4EEE7 | #DCDAD9 | TeX Gyre Adventor | – | 12.7/12.7/12.7/12.7 | 22 |
| 68c:18 | basix-pro-luftig | Basix Pro luftig | basix-pro | aehnlich | – | Dok | #FFFFFF | #241812 | #5B3A29 | #C49A6C | #F4EEE7 | #DCDAD9 | TeX Gyre Adventor | – | 22/22/22/22 | 22 |
| 68c:19 | basix-pro-mokka | Basix Pro Mokka | basix-pro | aehnlich | – | Dok | #FFFFFF | #241812 | #6A3E24 | #C98B52 | #F4EEE7 | #DCDAD9 | TeX Gyre Adventor | – | 12.7/12.7/12.7/12.7 | 22 |
| 68c:20 | basix-tanne | Tanne und Antiqua | basix-pro | kontrast | – | Dok | #FFFFFF | #1C2B24 | #1F4D3A | #7FA36B | #EEF3EC | #D3DDD3 | Source Serif 4 | – | 12.7/12.7/12.7/12.7 | 22 |
| 68c:21 | basix-nachtblau | Nachtblau schmal | basix-pro | kontrast | – | Dok | #FFFFFF | #1A2233 | #1B2A4A | #5B7DB1 | #EDF1F7 | #D5DCE6 | Atkinson Hyperlegible | Barlow Condensed | 12.7/12.7/12.7/12.7 | 22 |
| 68c:22 | basix-schiefer | Schiefer und Koralle | basix-pro | kontrast | – | Dok | #FFFFFF | #262B30 | #37414B | #D9654B | #F1F3F5 | #D7DCE1 | Poppins | – | 12.7/12.7/12.7/12.7 | 22 |
| 68c:23 | basix-graphit | Graphit dunkel | basix-pro | kontrast | – | Dok | #1E2124 | #E6E2DA | #F2EEE6 | #C9A45C | #2B2F33 | #3C4146 | Atkinson Hyperlegible | – | 12.7/12.7/12.7/12.7 | 22 |
| 68c:24 | basix-zeitung | Zeitung | basix-pro | kontrast | anderes Design | Dok | #FFFFFF | #1A1A1A | #111111 | #9B1C1C | #F3F1EC | #BDB8AE | Source Serif 4 | Zilla Slab | 15/15/15/15 | 12 |
| 68c:25 | basix-technisch | Technisch | basix-pro | kontrast | anderes Design | Dok | #FFFFFF | #1F2328 | #0B3D91 | #E07A10 | #EEF2F7 | #C6CED8 | Atkinson Hyperlegible | IBM Plex Mono | 20/20/20/25 | 13 |
| 68c:26 | basix-minimal | Minimal Weissraum | basix-pro | kontrast | anderes Design | Dok | #FFFFFF | #2B2B2B | #2B2B2B | #8A8A8A | #FFFFFF | #E2E2E2 | Inter | – | 30/30/30/30 | 12 |
| 68c:27 | basix-plakativ | Plakativ | basix-pro | kontrast | anderes Design | Dok | #FFFFFF | #141414 | #141414 | #F2C230 | #FFF6D6 | #141414 | Poppins | Barlow Condensed | 15/15/15/15 | 12 |
| 68c:28 | dossier-linie-oben | Dossier Linie oben | fabe-arbeitsdossier | aehnlich | – | Dok | #FFFFFF | #241812 | #5B3A29 | #C49A6C | #F4EEE7 | #E3D8CA | Century Gothic | – | 12.7/12.7/12.7/12.7 | 41 |
| 68c:29 | dossier-leicht | Dossier leicht | fabe-arbeitsdossier | aehnlich | – | Dok | #FFFFFF | #241812 | #5B3A29 | #C49A6C | #F4EEE7 | #E3D8CA | Century Gothic | – | 12.7/12.7/12.7/12.7 | 41 |
| 68c:30 | dossier-kompakt | Dossier kompakt | fabe-arbeitsdossier | aehnlich | – | Dok | #FFFFFF | #241812 | #5B3A29 | #C49A6C | #F4EEE7 | #E3D8CA | Century Gothic | – | 10/10/10/10 | 41 |
| 68c:31 | dossier-haselnuss | Dossier Haselnuss | fabe-arbeitsdossier | aehnlich | – | Dok | #FFFFFF | #241812 | #4A3B33 | #A89580 | #F4EEE7 | #E3D8CA | Century Gothic | – | 12.7/12.7/12.7/12.7 | 41 |
| 68c:32 | dossier-petrol | Dossier Petrol | fabe-arbeitsdossier | kontrast | – | Dok | #FFFFFF | #15282C | #0F4C5C | #5FA8A0 | #EAF4F2 | #D3E4E1 | Atkinson Hyperlegible | – | 12.7/12.7/12.7/12.7 | 41 |
| 68c:33 | dossier-aubergine | Dossier Aubergine | fabe-arbeitsdossier | kontrast | – | Dok | #FFFFFF | #24161F | #4A2545 | #B07AA1 | #F6EEF4 | #E7DAE3 | Source Serif 4 | – | 12.7/12.7/12.7/12.7 | 41 |
| 68c:34 | dossier-anthrazit | Dossier Anthrazit und Senf | fabe-arbeitsdossier | kontrast | – | Dok | #FFFFFF | #1E2226 | #2E3338 | #C99A2E | #F4F1EA | #DCDDDE | Poppins | Barlow Condensed | 12.7/12.7/12.7/12.7 | 41 |
| 68c:35 | dossier-ziegel | Dossier Ziegel | fabe-arbeitsdossier | kontrast | – | Dok | #FFFFFF | #2A1612 | #8E3B2E | #D98A6C | #FBEFEA | #EED9D0 | Zilla Slab | – | 12.7/12.7/12.7/12.7 | 41 |
| 68c:36 | dossier-akademisch | Akademisch | fabe-arbeitsdossier | kontrast | anderes Design | Dok | #FFFFFF | #1E1E1E | #1E1E1E | #6B2737 | #F5F3EF | #CFCAC0 | Source Serif 4 | – | 25/25/25/30 | 23 |
| 68c:37 | dossier-verspielt | Verspielt | fabe-arbeitsdossier | kontrast | anderes Design | Dok | #FFFFFF | #23213A | #3D2C8D | #FF7A59 | #FFF1EC | #E4E1F2 | Poppins | – | 20/20/20/25 | 22 |
| 68c:38 | dossier-werkstatt | Werkstatt | fabe-arbeitsdossier | kontrast | anderes Design | Dok | #FFFFFF | #202124 | #202124 | #2E7D32 | #F1F3F4 | #BDC1C6 | Atkinson Hyperlegible | IBM Plex Mono | 20/20/20/25 | 22 |
| 68c:39 | dossier-magazin | Magazin | fabe-arbeitsdossier | kontrast | anderes Design | Dok | #FFFFFF | #1C1B1A | #1C1B1A | #C2410C | #FAF5EF | #E7DED3 | Inter | Zilla Slab | 20/20/20/25 | 22 |
| 68c:40 | ls101-weiss | LS Folien weiss | ls101 | aehnlich | – | Präs | #FFFFFF | #241812 | #5B3A29 | #C49A6C | #F4EEE7 | #DCD0C2 | Century Gothic | – | – | 21 |
| 68c:41 | ls101-seitenbalken | LS Folien Seitenbalken | ls101 | aehnlich | – | Präs | #F4EEE7 | #241812 | #5B3A29 | #C49A6C | #FFFFFF | #DCD0C2 | Century Gothic | – | – | 21 |
| 68c:42 | ls101-espresso | LS Folien Espresso | ls101 | aehnlich | – | Präs | #5B3A29 | #F4EEE7 | #FFFFFF | #C49A6C | #6E4A37 | #8A6650 | Century Gothic | – | – | 21 |
| 68c:43 | ls101-nacht | LS Folien Nacht | ls101 | aehnlich | – | Präs | #241812 | #F4EEE7 | #F4EEE7 | #C49A6C | #33241B | #4A3829 | Century Gothic | – | – | 21 |
| 68c:44 | folie-tanne | Tanne hell | ls101 | kontrast | – | Präs | #F5F8F4 | #1C2B24 | #1F4D3A | #7FA36B | #FFFFFF | #D3DDD3 | Atkinson Hyperlegible | Source Serif 4 | – | 21 |
| 68c:45 | folie-nachtblau | Nachtblau dunkel | ls101 | kontrast | – | Präs | #14213D | #E8EEF8 | #FFFFFF | #F2B544 | #1D2D52 | #2C3D63 | Inter | Barlow Condensed | – | 21 |
| 68c:46 | folie-koralle | Schiefer mit Koralle | ls101 | kontrast | – | Präs | #F7F8FA | #262B30 | #37414B | #D9654B | #FFFFFF | #D7DCE1 | Poppins | – | – | 21 |
| 68c:47 | folie-petrol | Petrol dunkel | ls101 | kontrast | – | Präs | #0E2F36 | #E6F2F1 | #FFFFFF | #3FB8AF | #16404A | #1F5560 | Atkinson Hyperlegible | – | – | 21 |
| 68c:48 | folie-plakativ | Folie Plakativ | ls101 | kontrast | anderes Design | Präs | #111111 | #F5F5F5 | #FFFFFF | #FFD400 | #222222 | #3A3A3A | Inter | Barlow Condensed | – | 21 |
| 68c:49 | folie-minimal | Folie Minimal | ls101 | kontrast | anderes Design | Präs | #FFFFFF | #202124 | #202124 | #5F6368 | #F8F9FA | #DADCE0 | Inter | – | – | 21 |
| 68c:50 | folie-technisch | Folie Technisch | ls101 | kontrast | anderes Design | Präs | #0B1220 | #DCE6F2 | #FFFFFF | #4FC3F7 | #13203A | #1B2A3F | Atkinson Hyperlegible | IBM Plex Mono | – | 21 |
| 68c:51 | folie-verspielt | Folie Verspielt | ls101 | kontrast | anderes Design | Präs | #FFFBF5 | #2B2340 | #5A3D8A | #FF7A59 | #FFFFFF | #EDE6F5 | Poppins | – | – | 21 |
| 68c:52 | frei-bericht | Bericht Fjord | frei | kontrast | eigenes Design | Dok | #FFFFFF | #1D2733 | #123A63 | #2F80C1 | #EEF4FA | #D4DEE9 | Inter | – | 20/20/20/25 | 12 |
| 68c:53 | frei-brief | Brief Elegant | frei | kontrast | eigenes Design | Dok | #FFFFFF | #222222 | #5A1E2B | #8C3B4A | #F7F2F0 | #DDD3D0 | Source Serif 4 | – | 25/20/25/25 | 14 |
| 68c:54 | frei-protokoll | Protokoll Sachlich | frei | kontrast | eigenes Design | Dok | #FFFFFF | #1F1F1F | #1F1F1F | #5C6B73 | #F2F4F5 | #C9CFD3 | Atkinson Hyperlegible | – | 20/20/20/25 | 14 |
| 68c:55 | frei-einladung | Einladung Festlich | frei | kontrast | eigenes Design | Dok | #FFFDF8 | #2A2420 | #3B2A1E | #B08D3C | #F7F0E1 | #E5D9BF | Inter | Source Serif 4 | 30/30/30/30 | 12 |
| 68c:56 | frei-flyer | Flyer Kräftig | frei | kontrast | eigenes Design | Dok | #FFFFFF | #1A1A2E | #1A1A2E | #F25C05 | #FFF0E6 | #FFD2B3 | Poppins | Barlow Condensed | 12/12/12/12 | 12 |
| 68c:57 | frei-newsletter | Newsletter Frisch | frei | kontrast | eigenes Design | Dok | #FFFFFF | #1E2A24 | #14532D | #22A06B | #ECF8F1 | #CDE9DA | Inter | Zilla Slab | 20/20/20/25 | 12 |
| 68c:58 | frei-handout | Handout Kompakt | frei | kontrast | eigenes Design | Dok | #FFFFFF | #202020 | #3A2E5C | #7C5CC4 | #F3F0FA | #DDD6EE | Atkinson Hyperlegible | – | 12/12/12/15 | 12 |
| 68c:59 | frei-arbeitsblatt | Arbeitsblatt Klar | frei | kontrast | eigenes Design | Dok | #FFFFFF | #1B1B1B | #0B5563 | #F2A541 | #EAF5F6 | #C7DFE2 | Atkinson Hyperlegible | – | 15/15/15/18 | 17 |
| 68c:60 | frei-lebenslauf | Lebenslauf Modern | frei | kontrast | eigenes Design | Dok | #FFFFFF | #222831 | #222831 | #00897B | #F0F7F6 | #DDE3E2 | Inter | Poppins | 18/18/18/18 | 12 |
| 68c:61 | frei-urkunde | Urkunde Klassisch | frei | kontrast | eigenes Design | Dok | #FFFDF7 | #2B2620 | #3D2E14 | #A8812F | #F6EFDD | #D9C79E | Source Serif 4 | – | 25/25/25/25 | 14 |
| 68c:62 | frei-projektplan | Projektplan Raster | frei | kontrast | eigenes Design | Dok | #FFFFFF | #1E2329 | #1E2329 | #2563EB | #EFF4FF | #CBD5E1 | Inter | IBM Plex Mono | 15/15/15/15 | 13 |
| 68c:63 | frei-konzept | Konzept Ruhig | frei | kontrast | eigenes Design | Dok | #FFFFFF | #2A2A28 | #3F4A3C | #8FA37E | #F2F4EF | #DADFD4 | Inter | Source Serif 4 | 22/22/22/25 | 12 |
| 68c:64 | frei-folie-vortrag | Vortrag Hell | frei | kontrast | eigenes Design | Präs | #FFFFFF | #1E293B | #0F172A | #2563EB | #F1F5F9 | #E2E8F0 | Inter | – | – | 21 |
| 68c:65 | frei-folie-workshop | Workshop Farbig | frei | kontrast | eigenes Design | Präs | #FFFAF5 | #2B1D14 | #7A3B12 | #F97316 | #FFFFFF | #F3DCC8 | Poppins | – | – | 21 |
| 68c:66 | frei-folie-keynote | Keynote Dunkel | frei | kontrast | eigenes Design | Präs | #18181B | #E4E4E7 | #FAFAFA | #A78BFA | #27272A | #3F3F46 | Inter | Poppins | – | 21 |
| 68c:67 | frei-folie-seminar | Seminar Salbei | frei | kontrast | eigenes Design | Präs | #FAF7F0 | #22281F | #2F4A2A | #7BA05B | #FFFFFF | #E3DCCB | Atkinson Hyperlegible | Zilla Slab | – | 21 |

Jedes Paket setzt ausserdem (alle 55 haben `stil` mit toene, tabelle, liste, kaesten; kopfFuss 38x; folie 17x; gemessen): Tabellenkopf/-band/-linie, Listenzeichen, Kopf-/Fusszeilenstil, Kastenfarben je Kastenart, bei Präsentationen Hintergrund, Master-Elemente (Balken, Ringe, Kreise …) und Layouts (`titel-inhalt`, `nur-titel`, `zwei-inhalte`, `titel`, `abschnitt`).

Kastenarten, für die `stil.kaesten` Farben setzt (Zahl der Pakete): keyline 25, hilfe 19, schneller 11, ankerfall 12, meta 24, lzbar 11, end 11, scale 9, refl 9, kq 12, notes 9, band 9, tiles 14, merken 17, agenda 1, `*` (alle) 36 (gemessen).

Benannte Töne (`stil.toene`) der drei Originale (Hex):
- basix-pro: dunkel #241812, espresso #5B3A29, tan #C49A6C, hyperlink #976B3F, band #F4EEE7, tabellenlinie #DCDAD9, graubraun #8C7B6B, akzent-tief #A27341
- fabe-arbeitsdossier: espresso #5B3A29, tan #C49A6C, hyperlink #976B3F, akzent-tief #A27341, fliesstext #241812, massstab #442B1E, glossar-begriff #704A38, kastenweiss #FBF8F3, zusatzauftrag #DCC3AB, praxissituation #F4EEE7, beige-hell #F3EAE1, lernzieltext #E5D7C7, lernkontrolle #0A3217, haarlinie #E3D8CA, glossar-rahmen #B87F62, analyse-hell #E7D4CA, analyse-dunkel #D0AA96, ueberschrift2 #6F4833
- ls101-praesentation: dunkel #241812, espresso #5B3A29, tan #C49A6C, hyperlink #976B3F, spur #DCD0C2, abschnitt-text #C7B8A8, graubraun #8C7B6B, kachel #E8E0D8, ring #473526, sand #F4EEE7

Listenzeichen/Tabelle/Kopf-Fuss Beispiel fabe-arbeitsdossier (gemessen): tabelle kopf ~espresso, kopfText #FFFFFF, band null, linie ~haarlinie 0.5 pt, nurWaagrecht false, glossar {begriff, begriffText, definition, rand}; liste zeichen ▪ ◦ ▪ •, farbe ~espresso, nummerFett false; kopfFuss groesse 10, farbe ~espresso, seitenzahl text ~espresso fett.

#### Was die Pakete setzen (Beschreibung und Abweichung, Daten)

| id | Beschreibung (Daten) | Abweichung zum Vorbild (Daten) |
|---|---|---|
| basix-pro | Davids Basix-Pro-Vorlage: ruhige Grotesk, leichte grosse Überschriften mit kurzem Akzentstrich, Blocksatz und dunkler Zitatkasten. | – |
| fabe-arbeitsdossier | Das Designsystem der BKU1-Arbeitsdossiers: nummerierte fette Überschriften mit Linie, Arbeitsleiste in Espresso und alle Dossier-Kästen. | – |
| ls101-praesentation | Davids Folienvorlage aus LS 1.01: Sandgrund, Topbar in Tan, versale Titel mit Akzentlinie und dunkle Abschnittsfolien mit Ringen. | – |
| basix-pro-kraeftig | Basix Pro mit fetten Titeln und Hauptüberschriften und einem breiteren Akzentstrich. | Titel und Überschrift 1 fett; Akzentstrich 4,5 statt 3 pt; Überschrift 2 dunkel, Überschrift 3 braun |
| basix-pro-linie | Basix Pro, bei dem eine feine Linie über die ganze Breite unter Überschrift 1 den kurzen Akzentstrich ersetzt. | Linie 1 pt unter Überschrift 1 über die ganze Breite; kein kurzer Akzentstrich; Haarlinie unter Überschrift 2 |
| basix-pro-luftig | Basix Pro mit mehr Weissraum: breitere Ränder, linksbündiger Text und grosszügige Abstände. | Ränder 22 mm statt 12,7 mm; linksbündig statt Blocksatz; Zeilenabstand 1,6; mehr Abstand vor Überschriften |
| basix-pro-mokka | Basix Pro in wärmerem, rötlichem Braun mit hellem Tabellenkopf und Zitat an einer Linie statt auf dunkler Fläche. | wärmeres Braun (6A3E24, C98B52); Tabellenkopf hell mit dunkler Schrift; Zitat mit Linie links statt dunkler Fläche |
| basix-tanne | Der Aufbau von Basix Pro in Tannengrün mit einer ruhigen Antiqua für Text und Titel. | Tannengrün statt Braun; Antiqua Source Serif 4; Akzent Moosgrün |
| basix-nachtblau | Basix-Aufbau in Nachtblau und Eisgrau mit schmaler Titelschrift und gut lesbarer Grotesk im Text. | Nachtblau und Eisgrau; schmale Titelschrift Barlow Condensed; Text in Atkinson Hyperlegible |
| basix-schiefer | Basix-Aufbau in kühlem Schiefergrau mit Korallenrot als sparsamem Akzent und geometrischer Schrift. | Schiefergrau mit Koralle; geometrische Schrift Poppins; Tabellenkopf in Schiefer |
| basix-graphit | Basix-Aufbau auf dunklem Graphitgrund mit heller Schrift, Messingakzent und gut lesbarer Grotesk. | dunkler Grund Graphit; helle Schrift; Messing als Akzent; Schrift Atkinson Hyperlegible |
| basix-zeitung | Zeitungsbild mit Antiqua im Blocksatz, Slab-Titeln zwischen Linien, Kapitälchen und einem roten Tupfer. | Antiqua und Slab statt Grotesk; Titel zentriert zwischen zwei Linien; Überschrift 2 in Kapitälchen; Schwarz mit Rot statt Braun |
| basix-technisch | Technischer Aufbau mit Mono-Überschriften, nummerierten Kapiteln, Raster-Tabellen und Signalorange. | Mono-Schrift IBM Plex Mono für Überschriften; nummerierte Überschriften 1 / 1.1 / 1.1.1; Tabellen mit vollem Raster; Blau und Signalorange |
| basix-minimal | Reduziert auf Schrift und Weissraum: keine Flächen, keine Farbe, leichte Überschriften und weite Ränder. | keine Flächen und keine Akzentfarbe; leichte Überschriften; Ränder 30 mm; Zeilenabstand 1,65 |
| basix-plakativ | Laute Gestaltung mit riesigen schmalen Versaltiteln, gelben Balken hinter den Kapiteln und kräftigen Kästen. | riesige schmale Titel in Versalien; Überschrift 1 auf gelbem Balken; Schwarz und Signalgelb; kräftige Kastenflächen |
| dossier-linie-oben | Das FaBe-Arbeitsdossier, bei dem die Linien über statt unter den Überschriften stehen. | Linie über statt unter Überschriften; mehr Abstand vor Überschrift 1 und 2; Titel und Kastentitel lesbar dunkler |
| dossier-leicht | Das Arbeitsdossier mit leichten, nicht fetten und nicht nummerierten Überschriften, sonst wie das Original. | Überschriften 1 und 2 nicht fett; keine Nummern vor den Überschriften; Titel nicht fett; Titel und Kastentitel lesbar dunkler |
| dossier-kompakt | Das Arbeitsdossier so, wie die Muster es setzen: Text 10 pt mit Zeilenabstand 1,15, engere Abstände und heller Tabellenkopf. | Text 10 pt, Zeile 1,15, nach 3 pt; kleinere Überschriften; Tabellenkopf hell statt Espresso; Ränder 10 mm; Titel und Kastentitel lesbar dunkler |
| dossier-haselnuss | Das Arbeitsdossier in kühlerem, grauerem Braun; Kästen mit durchgezogenem statt gestricheltem Rand. | kühleres Graubraun (4A3B33, A89580); Kastenränder durchgezogen statt gestrichelt; Titel und Kastentitel lesbar dunkler |
| dossier-petrol | Alle Dossier-Bausteine in Petrol und Seegrün mit der gut lesbaren Atkinson Hyperlegible. | Petrol und Seegrün statt Braun; Schrift Atkinson Hyperlegible; Titel lesbar in Petrol |
| dossier-aubergine | Die Dossier-Ausstattung in Aubergine und Malve, gesetzt in der Antiqua Source Serif 4. | Aubergine und Malve; Antiqua Source Serif 4; Titel lesbar in Aubergine |
| dossier-anthrazit | Die Dossier-Bausteine in Anthrazit mit Senfgelb als Linienfarbe und schmalen Titeln in Barlow Condensed. | Anthrazit und Senfgelb; schmale Titel Barlow Condensed; Text in Poppins |
| dossier-ziegel | Die Dossier-Ausstattung in Ziegelrot und Terrakotta mit der Slab-Schrift Zilla Slab. | Ziegelrot und Terrakotta; Slab-Schrift Zilla Slab; Titel lesbar in Ziegelrot |
| dossier-akademisch | Wissenschaftlicher Satz: Antiqua im Blocksatz, dreistufig nummerierte Überschriften, Fussnotenstil und ruhige Linien-Tabellen. | Antiqua Source Serif 4 im Blocksatz; Überschriften 1 bis 3 nummeriert; Vorlage Fussnote; Tabellen nur mit schwarzen Linien |
| dossier-verspielt | Fröhliche Lernunterlage mit kräftigen Pastellflächen statt Rändern, Kreispunkten und Lila mit Koralle. | Kästen als farbige Flächen ohne Rand; Überschrift 1 auf Lila-Fläche; Kreispunkte in Koralle; geometrische Schrift Poppins |
| dossier-werkstatt | Arbeitsblatt-Look wie aus der Werkstatt: Mono-Titel, nummerierte Abschnitte, Raster-Tabellen und Ankreuzkästchen als Aufzählung. | Mono-Schrift IBM Plex Mono für Titel; Raster-Tabellen mit schwarzem Kopf; Aufzählung mit Kästchen; Grün nur für «Fertig, wenn» |
| dossier-magazin | Magazin-Aufmachung mit grossen Slab-Titeln, kräftigem Orangestrich über den Kapiteln und grossen Zitaten. | Slab-Titel Zilla Slab, Text Inter; dicker Strich über Überschrift 1; grosse Zitate ohne Kursiv; Orange als einziger Akzent |
| ls101-weiss | Die LS-1.01-Folien auf weissem Grund mit kräftigerer Topbar; Akzentlinie und Abschnittsfolie wie im Original. | weisser statt sandfarbener Grund; Topbar 4 mm statt 1,8 mm; Fortschrittsspur in Sand |
| ls101-seitenbalken | Die LS-1.01-Folien mit senkrechtem Balken links vom Titel statt der Linie darunter und Titeln in normaler Schreibung. | senkrechter Balken links statt Linie unter dem Titel; Titel nicht in Versalien, 36 pt; keine Topbar |
| ls101-espresso | Die LS-1.01-Folien umgekehrt: Espresso-Grund mit Sandschrift, Topbar und Akzentlinie in Tan. | dunkler Espresso-Grund (5B3A29); Schrift in Sand und Weiss; Abschnittsfolie noch dunkler |
| ls101-nacht | Die LS-1.01-Folien auf fast schwarzem Grund wie die Abschnittsfolie, mit Ringen auf jeder Folie; Abschnitte hell. | dunkler Grund 241812 auf allen Folien; Ringe auf allen Folien statt nur im Abschnitt; Abschnittsfolie umgekehrt hell |
| folie-tanne | Helle Folien in Tannengrün mit Antiqua-Titeln, grüner Topbar und dunkelgrünen Abschnittsfolien. | Tannengrün statt Braun; Titel in Source Serif 4; Text in Atkinson Hyperlegible |
| folie-nachtblau | Dunkle Folien in Nachtblau mit schmalen Versaltiteln in Barlow Condensed und goldenem Akzent; Abschnitte hell. | dunkler Grund Nachtblau; schmale Titel Barlow Condensed; Gold als Akzent; Abschnittsfolie hell |
| folie-koralle | Helle Folien in Schiefergrau mit Korallenpunkt, geometrischer Schrift und Abschnittsfolien in Koralle. | Schiefer und Koralle statt Braun; geometrische Schrift Poppins; Abschnittsfolie in Koralle |
| folie-petrol | Dunkle Petrol-Folien mit Türkis-Akzent, Ringen in jeder Ecke und der gut lesbaren Atkinson Hyperlegible. | dunkler Grund Petrol; Türkis als Akzent; Ringe auf allen Folien; Schrift Atkinson Hyperlegible |
| folie-plakativ | Plakative Folien auf Schwarz: riesige schmale Versaltitel, ein breiter gelber Balken und Abschnitte ganz in Gelb. | riesige Titel 54 pt in Barlow Condensed; breiter gelber Balken statt feiner Linie; Schwarz und Gelb; Abschnittsfolie gelb |
| folie-minimal | Stille weisse Folien: kein Balken, keine Fläche, nur eine Haarlinie unten und leichte grosse Titel. | keine Topbar, keine Akzentlinie; leichte Titel ohne Versalien; nur Grautöne; Abschnitt hell mit Haarlinie |
| folie-technisch | Technische Folien auf dunklem Blauschwarz mit Mono-Titeln, Rasterlinien und cyanfarbenen Markierungen. | Mono-Titel IBM Plex Mono; Rasterlinien im Master; dunkler Grund mit Cyan; Abschnittsfolie hell |
| folie-verspielt | Fröhliche helle Folien mit bunten Kreisen in den Ecken, runden Kacheln und Lila-Koralle-Abschnitten. | bunte Kreise im Master; abgerundete Akzentform statt Linie; Lila, Koralle, Mint; geometrische Schrift Poppins |
| frei-bericht | Sachlicher Bericht mit nummerierten Kapiteln, blauer Kapitellinie und gut lesbaren Tabellen. | – |
| frei-brief | Ruhiger Geschäftsbrief in Antiqua mit feinem Weinrot, viel Rand und dezenter Kopfzeile. | – |
| frei-protokoll | Nüchternes Protokoll mit Mono-Zeitangaben, Traktanden als nummerierte Überschriften und Rastertabelle für Beschlüsse. | – |
| frei-einladung | Festliche Einladung mit zentriertem grossem Antiqua-Titel, Goldlinien und viel Luft. | – |
| frei-flyer | Werbeflyer mit grossem schmalem Versaltitel, orangefarbenem Balken und kräftigen Infokästen. | – |
| frei-newsletter | Frischer Newsletter mit Slab-Titeln, grünen Rubrikmarken in Kapitälchen und hellen Infoflächen. | – |
| frei-handout | Dichtes Handout für Vorträge: kleine Schrift, klare fette Überschriften mit Balken links und schmale Ränder. | – |
| frei-arbeitsblatt | Gut lesbares Arbeitsblatt für Lernende: grosse Schrift, nummerierte Aufgaben, Hilfe-Kästen gestrichelt. | – |
| frei-lebenslauf | Moderner Lebenslauf mit grossem Namen in Poppins, kleinen Versal-Rubriken und feinen Trennlinien. | – |
| frei-urkunde | Urkunde oder Zertifikat mit zentrierter Antiqua, Versal-Titel mit weiter Laufweite und doppelten Goldlinien. | – |
| frei-projektplan | Projektplan mit Mono-Kennzahlen, nummerierten Arbeitspaketen, Rastertabellen und Ampelfarben als Akzent. | – |
| frei-konzept | Ruhiges Konzeptpapier in warmem Grau mit Salbeigrün, leichten Überschriften und Kernsätzen auf heller Fläche. | – |
| frei-folie-vortrag | Klare helle Vortragsfolien mit blauer Kante links, Inter für alles und blauen Abschnittsfolien. | – |
| frei-folie-workshop | Lebendige Workshop-Folien auf warmem Weiss mit orangem Kopfband, grünen Markierungen und Poppins. | – |
| frei-folie-keynote | Dunkle Bühnenfolien in Anthrazit mit violettem Akzent, grossen leichten Titeln und viel Ruhe. | – |
| frei-folie-seminar | Ruhige Seminarfolien auf hellem Sand mit Salbeigrün, Slab-Titeln und gut lesbarem Text. | – |

#### 2b-2. Schulpakete, im Code gebaut (`68b-vorlagenpakete.js:36-94`)

Herkunft original, Stamm frei, fuer dokument, Schrift Inter, Titelschrift Poppins (Plakate) bzw. keine (Lernkontrolle). Farben bei allen: hintergrund #FFFFFF, text #2C100E, ueberschrift #2C100E, akzent #9A4A22, flaeche #F3E9E1, linie #8A6F63 (68b:42-43, 75-76). Je 4 Formate: standard, titel, untertitel, u1 (Plakate) bzw. dieselben (Lernkontrolle).

| id | Name | Papier | Ränder mm | Titel pt | Text pt | Besonderes | Z. |
|---|---|---|---|---|---|---|---|
| lernkontrolle | Lernkontrolle | A4 hoch | 20 | 28 | 11 | baut Kopfzeile Name/Klasse/Datum, Aufgabentabelle (Nr., Aufgabe, Punkte), Fusszeile «Gesamtpunkte / Note / Seite» | 68b:73-93 |
| plakat-a3-quer | Plakat A3 quer | A3 | 18 | 88 | 28 | grosser Titel, Untertitel, Bildplatz, zwei Textfelder | 68b:39-48, 55-71 |
| plakat-a3-hoch | Plakat A3 hoch | A3 | 18 | 72 | 26 | wie oben | gleiche |
| plakat-a2-quer | Plakat A2 quer | A2 | 18 | 120 | 40 | wie oben | gleiche |
| plakat-a2-hoch | Plakat A2 hoch | A2 | 18 | 100 | 40 | wie oben | gleiche |

Plakate erscheinen nur, wenn `LW.papierSetzen` existiert (68b:94). Das Paketlayout wird nur in ein **leeres** neues Dokument gebaut (`istLeer`, 68b:96-101; Aufruf 68b:293 «B12»).

#### Anwenden (`VP.aufDoc`, 68b:221-309; ein Rückgängig-Schritt)
- Setzt `doc.farben`, `doc.design = Paketname`, `doc.stil` (ersetzt vollständig; ohne `stil` im Paket wird `doc.stil` gelöscht, Z. 229), Vorlagen des Pakets (überschreiben oder neu anlegen), übrige Vorlagen bekommen Paketschrift und Designfarbe (Z. 278-285), Ränder nur mit Schalter «Seitenränder der Vorlage übernehmen» (68b:702, Z. 286-293), bei Präsentation `doc.master` und Layouts, am Ende `doc.vorlagenpaket = {id,name,herkunft,stamm}` (Z. 306).
- Direktformatierungen im Text bleiben (Kopf 68b:2-4).
- Anwenden ist gesperrt, solange die Musteransicht offen ist (68b:6-7).
- «fuer» muss zum Dokument passen (68b:371 `passt`).

---

## 3. Farbpaletten und Farbwähler

Es gibt **keine einheitliche Dokument-Palette**. Die Farbwahl ist je Stelle verschieden (gelesen):

| Stelle | Inhalt | Datei:Zeile |
|---|---|---|
| Schriftfarbe im Band (`vorlage.farbe` / `text.farbe`), Menü | Die 6 Rollen des aktuellen Designs, in dieser Reihenfolge: Akzent, Fläche, Linie, Text, Überschrift, Hintergrund (gleiche Hex werden zu einem Eintrag zusammengefasst, Name «A / B»), «Jetzige Farbe», «Andere Farbe …» (nativer `<input type=color>`, kein eigener Wähler), «Automatisch (Farbe der Formatvorlage)». Ohne Design die Vorgabe-Hex (Abschnitt 2a). | `14-band.js:148-172`; Rollen `06-modell.js:167`; Befehle `47-direktformat.js:134-139` (nur `#RRGGBB`, `auto`) |
| Farbe in Formatvorlage (Dialog) | Natives Farbfeld `<input type=color>` (nur `#RRGGBB`) | `12-text.js:~533` |
| Linie/Fläche der Formatvorlage (Dialog) | Auswahlliste: 6 Rollen «(aus dem Design)», Töne «Ton «x» der Vorlage» aus `doc.stil.toene`, «Eigene Farbe» (nativ) | `12-text.js:415-427` |
| Textmarker (W21) | 5 Marker: gelb #FFE066, grün #A9E5A0, blau #A6D3F7, rosa #F8B3D1, orange #FFC078, plus «entfernen» | `00-kern.js:127`; `12-text.js:99-103`; Hex `00-werte.css:62`; Menü `14-band.js:187-189` |
| Seitenfarbe (Hintergrund aller Seiten) | Keine, Creme #FFF8E1, Hellblau #E3F2FD, Hellgrün #E8F5E9, Rosa #FCE4EC, Hellgrau #F5F5F5, plus eigene (nativ); im Code als «ENTWURF» markiert | `21b-seitengestalt.js:77, 87-95` |
| Formen, Rahmen (Füllung, Linie, Text) | Rollen des Designs (6) + 12 feste: #FFFFFF #E4E2DF #A8A39E #6B6761 #3A3733 #000000 #1F5F8B #3E7CB1 #2E7D6B #6B8E23 #5B4B8A #8A5A9A; «keine» | `62-formen.js:742-765`; Fallback `13c-rahmenstil.js:71` |
| Freihand-Zeichnen (Stift) | Schwarz #1A1A1A, Rot #D62828, Blau #1D4ED8, Grün #15803D, Gelb #F5C400, Weiss #FFFFFF | `75-zeichnen.js:18` |
| Farben in Formatvorlagen/Stil | Wert-Syntax `#RRGGBB`, `@rolle`, `~tonname`; Auflösung `LW.farbe`/`LW.stilFarbe` | `06-modell.js:168-181` |
| Designs (Galerie, Reiter «Entwurf») | Siehe 2a | `14f-band-katalog.js:199-254`; `14c-band-daten.js:427-430` |

Nicht zum Dokument gehörend: Oberflächenfarbe, 10 Stimmungen (Espresso #140D07/#22160D/#6A4423, Graphit und Kupfer, Papier hell, Sandstein, Tannengrün, Nachtblau, Bordeaux, Rosé, Senf, Aubergine; Namen + Muster-Hex in `03b-farben.js:19-30`). Der Dialog «Eigene Farben» im Design-Dialog ist die einzige freie 6-Rollen-Eingabe.

Auffällig: Der Band-Schriftfarbmenü zeigt **keine** festen Farben (kein Rot/Blau/…), nur Designrollen und «Andere Farbe …». Die Töne (`~toene`) der Pakete sind im Schriftfarbmenü nicht wählbar, nur im Linien-/Flächen-Dialog (gelesen; im Browser nicht geprüft).

---

## 4. Schriften

Zwei Listen im Code:
- `LW.SCHRIFTEN` (für Formatvorlagen-Dialog und Paketprüfung): Inter, Century Gothic, TeX Gyre Adventor, Source Serif 4, Zilla Slab, Atkinson Hyperlegible, Poppins, Barlow Condensed, IBM Plex Mono (`12-text.js:273`; Prüfung `68b-vorlagenpakete.js:121`).
- `LW.SCHRIFTEN_DIREKT` (Band-Schriftwahl bei markiertem Text): Inter, Arial, Georgia, Times New Roman, Courier New, Verdana, Century Gothic + die 7 mitgelieferten (`47-direktformat.js:15-17`; Band `14d-band-zeichner.js:224`). Ohne Markierung zeigt das Feld `LW.SCHRIFTEN` (und ändert die Formatvorlage; `14d:224`).

| Schrift | Eingebettet / Datei | Schnitte | @font-face | Im Repo (git ls-files) |
|---|---|---|---|---|
| Inter | als Bytes im Bauergebnis (`01-lib-eingebettet.js:74-86`, FontFace aus `schriften/InterVariable*.woff2`); PDF eingebettet (`47-direktformat.js:13`) | variabel 100-900, normal + kursiv | `00-werte.css:7-8` | `original/schriften/InterVariable.woff2`, `-Italic.woff2` |
| TeX Gyre Adventor | Nebendatei `schriften/texgyreadventor/*.otf` | normal, fett, kursiv | `rest/00-kopf.html:13-15` | `schriften-neu/texgyreadventor/` (3 Dateien) |
| Source Serif 4 | Nebendatei `.ttf` | normal, fett, kursiv | `00-kopf.html:16-18` | `schriften-neu/sourceserif4/` |
| Zilla Slab | Nebendatei `.ttf` | normal, fett, kursiv | `00-kopf.html:19-21` | `schriften-neu/zillaslab/` |
| Atkinson Hyperlegible | Nebendatei `.ttf` | normal, fett, kursiv | `00-kopf.html:22-24` | `schriften-neu/atkinsonhyperlegible/` |
| Poppins | Nebendatei `.ttf` | normal, fett, kursiv | `00-kopf.html:25-27` | `schriften-neu/poppins/` |
| Barlow Condensed | Nebendatei `.ttf` | normal, fett (kein Kursiv: künstlich geneigt) | `00-kopf.html:28-29` | `schriften-neu/barlowcondensed/` |
| IBM Plex Mono | Nebendatei `.ttf` | normal, fett (kein Kursiv) | `00-kopf.html:30-31` | `schriften-neu/ibmplexmono/` |
| Century Gothic | **Datei fehlt im Repo**; `@font-face` verweist auf `schriften/centurygothic.ttf` und `centurygothic_bold.ttf` | normal, fett | `00-kopf.html:11-12` | keine Datei (find und `git ls-files` ohne Treffer; gemessen) |
| Arial, Georgia, Times New Roman, Courier New, Verdana | nur Name; Systemschrift. Ersatz: sans-serif bzw. serif/monospace (`00-kern.js:131`) | – | – | – |
| Questrial | nur Lernpfad-Dossiers (`01-lib-eingebettet.js:88-95`, `59-lp-zeichner.css`) | normal | – | `original/schriften/questrial/Questrial-Regular.ttf` |

Dateizuordnung: `LW.SCHRIFT_DATEIEN` (`12-text.js:277-287`, mit Pfaden, format ttf/otf, kursiv/fettKursiv null = künstliche Neigung). Kopiert beim Bau durch `bauen.py:11-19` (`original/schriften` + `schriften-neu` nach `schriften/`). Alle Schriften laden erst, wenn ein Text sie braucht (`font-display: swap`).

**Century Gothic: Vorkommen des Namens** (gelesen, kein Dateifund): `rest/00-kopf.html:11-12` (@font-face); `12-text.js:273, 278, 289-295` (Liste, Dateipfad, Ersatzschrift-Entfernung); `47-direktformat.js:15`; `00-kern.js:131`; `01-lib-eingebettet.js:75-83` (Inter wird nur dann unter dem Namen «Century Gothic» angemeldet, wenn `SCHRIFT_DATEIEN['Century Gothic']` fehlt; es ist eingetragen, also **nicht**); `40-export-pdf.js:291, 301, 1581`; `69-seitenvorlagen.js:1-13` (Kopfkommentar), `69-seitenvorlagen.css:2-3`; `49-lp-frei.js:4, 22, 340-441`; `59-lp-pdf.js`, `59-lp-zeichner.js/.css`; `14d-band-zeichner.js`; Paketdaten `68c` (Schrift von 10 Paketen: fabe-arbeitsdossier, ls101-praesentation, dossier-linie-oben, dossier-leicht, dossier-kompakt, dossier-haselnuss, ls101-weiss, ls101-seitenbalken, ls101-espresso, ls101-nacht; ausserdem einzelne Basix-Pro-Formate: verzeichnis3, u4, verzeichnis-titel, kein-leerraum, gehirnvorwissen, titelseite, titelseite-alles). Test erwartet ein 404 auf `centurygothic` (`werkzeuge/test-b4b.js:22-23`).
Folge: Auf Rechnern ohne installierte Century Gothic fällt die Anzeige auf `sans-serif` zurück (`schriftCss` `00-kern.js:~160`; vermutet, nicht im Browser geprüft).

Schriftverwendung in den Paketen (Anzahl Pakete, die die Schrift irgendwo nennen; gemessen): Inter 13, Atkinson Hyperlegible 12, Century Gothic 11, Poppins 10, Source Serif 4 9, Barlow Condensed 6, TeX Gyre Adventor 5, Zilla Slab 5, IBM Plex Mono 5.
Ersatzschriften für Fehlen am Gerät: `LW.SCHRIFT_ERSATZ` (`06-modell.js:530`): Source Serif 4 und Zilla Slab auf Georgia/serif, IBM Plex Mono auf Courier New.
Schriftgrösse: 1 bis 96 pt, Schritt 0.5 (`47-direktformat.js:19`, 12-text.js Dialog `zahlFeld` 1-96).

---

## 5. Datenformat: neue Vorlage, neues Design, neues Paket eintragen

### 5a. Neue Formatvorlage (nur im Dokument)
- Per Oberfläche: Dialog «Formatvorlagen» (`vorlagen.verwalten`, `12-text.js:428-586`), Knopf «Neue Formatvorlage» (Z. 576-584) kopiert die gewählte Vorlage als `{ …, id: LW.neueId('v'), name: '<Name> (Kopie)', fest:false }` in `doc.vorlagen`. Löschen nur bei `fest:false` (Z. 564).
- Editierbar im Dialog: Name, Schriftart, Grösse (1-96), fett, kursiv, Farbe (nativ), Zeilenhöhe (1-2.5), davor/danach (0-72 pt), Rolle (Ebene 0-3), plus aufklappbare Gruppen Ausrichtung/Schreibweise (Ausrichtung, versal, laufweite, unterstrichen, nummer, Satzqualität), Linien (oben/unten/links), Fläche + Innenabstand, Einzüge, Grundlinienraster (`12-text.js:428-527`).
- Im Dialog **nicht** editierbar (gelesen, grep «Basiert auf», «folge», «umbruch» in 12-text.js ohne Treffer): `basis` («basiert auf»), `folge`, `umbruch` (keepNext/keepLines). «Basiert auf» zeigt nur der Bereich rechts (`17c-bereich-formatvorlagen.js:63`, nur Anzeige). Zeichenvorlagen: nur zuweisen (Band `14c-band-daten.js:192-195, 351`, Befehl `zeichenvorlage.setzen` `12-text.js:193-205`); es gibt keine Oberfläche zum Anlegen oder Bearbeiten (gelesen: `art: 'zeichen'` entsteht nur in 06c:72-73, 68b:313 und beim Word-Import `44-import-word.js:156-179`).
- Als eingebaute Standardvorlage dauerhaft hinzufügen: `06-modell.js:217-225` eine Zeile `vorlage('id', 'Name', pt, { feld: wert })` ergänzen; `06-modell.js:433-435` zieht sie in alte Dokumente nach.
- Beispiel (JSON im Dokument):
  `doc.vorlagen['kicker'] = { id:'kicker', name:'Kicker', art:'absatz', schrift:'Inter', groesse:11, fett:false, kursiv:false, farbe:'#976B3F', zeilenhoehe:1.3, davor:0, danach:8, ebene:0, fest:false, basis:null, folge:'kicker' }` (Formen: `06-modell.js:211`, 68b:243).
- Neue Zeichenvorlage im Dokument: `{ id:'z-merke', name:'Merke', art:'zeichen', farbe:'#8A4B00', basis:'z-betont', fest:false }`; erlaubte Felder: name, schrift, groesse, fett, kursiv, farbe, basis (`VORLAGEN-REGELN.md:83-97`; Prüfung 68b:120-146).

### 5b. Neues Design (nur Farben)
Eintrag in `LW.vorrat.designs` in `58-vorrat.js:9` ergänzen (Datei «erzeugt, nicht von Hand ändern», Kopf Z. 1; **Quelle der Erzeugung: unklar**, `/etappe4-vorrat` ausserhalb des Worktrees):
`{"name":"Sand","beschreibung":"Warmer Sandton …","farben":{"hintergrund":"#F0E9DF","text":"#2C100E","ueberschrift":"#38291C","akzent":"#8F3E2E","flaeche":"#E1D2BE","linie":"#8C6542"}}`
Name ist zugleich der Schlüssel (`finde`, 68-designs.js:76-80, Gross/klein egal). Katalog und Dialog lesen die Liste dynamisch (`14f-band-katalog.js:219-228`, `68-designs.js:136`). Hex nahe #6E1423 sollten vermieden werden (nur im Eingabefeld geprüft, nicht in der Liste).

### 5c. Neues Vorlagenpaket
Datei `68c-vorlagenpakete-daten.js`, Array `ROH` (Z. 13-67, **eine Zeile je Paket**). Header Z. 1-8: «Erzeugt von `material-bau/werkzeug/vorlagen_bauen.py` (nicht von Hand ändern; dort ändern und neu erzeugen)». Dieses Skript liegt im Worktree **nicht** unter `material-bau/werkzeug/` (nur `beigaben_*`, `eigenes_*`, `export_test.js`, … gelistet; `vorlagen_bauen.py` nicht gesehen: **unklar**, ob es im Hauptordner liegt).
Zwei Formen (`ausbauen()`, 68c:79-94):
1. Volles Paket (nur die ersten drei: basix-pro Z. 13, fabe Z. 14 mit basis-Eintrag, ls101 Z. 15): `{"id":"…","name":"…","stamm":"…","herkunft":"original|aehnlich|kontrast","zusatz":null|"anderes Design"|"eigenes Design","fuer":"dokument|praesentation","beschreibung":"…","quelle":"…","farben":{6 Rollen},"schrift":"…","schriftTitel":null,"raender":{"o","r","u","l"},"vorlagen":{id:{name,schrift,groesse,fett,kursiv,farbe,zeilenhoehe,davor,danach,ebene,…}},"stil":{toene,tabelle,liste,kopfFuss,kaesten,folie},"master":{hintergrund,elemente:[…]},"layouts":{…},"abweichung":["…"]}`.
2. Ableitung (fast alle): `{"basis":"<id eines früheren Pakets>","setze":{… nur Abweichungen, tief gemischt …},"weg":["vorlagen.u4","quelle", …]}`; `setze` mischt tief (`setze()` 68c:72-78), `weg` löscht Pfade mit Punktnotation (Z. 85-89). Reihenfolge: Basis muss **früher** in `ROH` stehen (`fertig[e.basis]`, Z. 84).
Beispiel (Z. 17, gekürzt): `{"basis":"basix-pro-kraeftig","setze":{"id":"basix-pro-linie","name":"Basix Pro durchgezogen","beschreibung":"…","vorlagen":{"u1":{"fett":false,"davor":30,"danach":10,"linieUnten":{"breite":1,"farbe":"#C49A6C","abstand":4}}},"abweichung":["…"]},"weg":["vorlagen.akzentstrich.linieUnten"]}`.
Pflicht: `id`, `name`, `fuer` (68b:104 `gueltig`). Schriften müssen in `LW.SCHRIFTEN` stehen, sonst meldet `VP.pruefe` (68b:121). Formatvorlagen-Ids nur `[a-z0-9-]` (Z. 124). Ordnung in der Auswahl: Stamm (Reihenfolge `STAEMME` 68b:25), dann Herkunft, dann Zusatz, dann Datenreihenfolge (68b:108-114). Neuer **Stamm** braucht zusätzlich einen Eintrag in `STAEMME` (68b:25).
Vertrag: `VORLAGEN-REGELN.md:63-97` (Vertrag 3 + Fassung 2); Felder, die ein Paket pro Format setzen kann (`NEUFELDER`, 68b:28): ausrichtung, linieUnten/Oben/Links, flaeche, innen, einzugLinks/Rechts/Erste, versal, laufweite, unterstrichen, nummer, plus Kernfelder name, schrift, groesse, fett, kursiv, farbe, zeilenhoehe, davor, danach, ebene (68b:27). **Nicht setzbar** per Paket: satzqualitaet, anGrundlinie, umbruch, folge (existieren im Modell, fehlen in der Feldliste; gelesen).
Anwenden überschreibt die Neufelder einer vorhandenen Vorlage: nennt das Paket ein Neufeld nicht, wird es gelöscht (68b:254).

### 5d. Schulpaket im Code
Funktion `plakatPaket`/`lernkontrollePaket` in `68b-vorlagenpakete.js:39-93`, Liste `SCHUL` (Z. 90), Seitenaufbau in `SCHULBAU[id]` (Z. 36, 91-92).

---

## 6. Menü, Band, Befehle; Export

### Befehls-ids (gelesen)
| Befehl | Was | Datei:Zeile |
|---|---|---|
| `vorlagen.verwalten` (Funktion W17, Titel «Formatvorlagen») | Dialog «Formatvorlagen» (nur Modus «Bearbeiten») | `12-text.js:428-429, 589` |
| `formatvorlagen.bereich` | versteckt, ruft `vorlagen.verwalten`; der rechte Bereich «Formatvorlagen» ist **kein Reiter mehr** (`sichtbarWenn` false, Entscheid D1) | `17c-bereich-formatvorlagen.js:196-217` |
| `vorlage.setzen` (id) | Absatzvorlage zuweisen | `12-text.js:206-212` |
| `zeichenvorlage.setzen` (id oder 'keine') | Zeichenvorlage auf Markierung | `12-text.js:193-205` |
| `vorlage.abweichungen-loeschen`, `vorlage.neu-definieren` | Abweichung vom Absatz zurücksetzen / in Vorlage übernehmen | `12-text.js:246-258` |
| `vorlage.schrift/.groesse/.farbe/.zeilenhoehe` | ändern die Vorlage des Absatzes (ohne Markierung); mit Markierung `text.schrift/.groesse/.farbe` (direkt) | `47-direktformat.js:44, 59-61, 122-139`; `14i-band-befehle.js:192` |
| `vorlage.abstand`, `vorlage.einzug` | Absatzabstand/Einzug der Vorlage | `14i-band-befehle.js:206`; `79-lineal.js:42` |
| `text.format-weg` | direkte Formatierung entfernen | `47-direktformat.js:146-163` |
| `design.zeigen` (P4), `design.anwenden` (Name), `design.entfernen` | Designs-Dialog, Design setzen/entfernen | `68-designs.js:242-246` |
| `vorlagenpaket.zeigen`, `vorlagenpaket.anwenden` (id, versteckt) | Dialog «Vorlagen und Designsysteme» | `68b-vorlagenpakete.js:721-722` |
| `text.marker`, `seite.farbe` | Textmarker, Seitenfarbe | `12-text.js:102`; `21b-seitengestalt.js:87` |

### Band
- Reiter «Start», Gruppe «Formatvorlagen» (`14c-band-daten.js:348-352`): Katalog der Vorlagen (`{katalog:'formatvorlagen'}`, Kacheln «AaBbCc», Galerie ⌄ mit «Formatvorlagen verwalten …», `14f-band-katalog.js:30-170`), Knopf W17, Knopf «Zeichenvorlage» mit Menü (`menuZeichenvorlagen` 14c:192-195).
- Reiter «Start», Gruppe «Schriftart» (14c:297-320): Schriftwahl, Grösse, `vorlage.farbe`, Textmarker (W21), `text.format-weg`.
- Reiter «Entwurf» (14c:426-436): Gruppe «Designs»: Knopf `vorlagenpaket.zeigen` («Vorlagen», Taste TH) + Katalog `{katalog:'designs'}` (Aufklappgalerie, «Alle Designs & eigene Farben …» ruft `design.zeigen`, 14f-band-katalog:247-249). Gruppe «Farben und Schriften»: Farben und Design (P4), Formatvorlagen und Schriften verwalten (W17, TF).
- Präsentation: Gruppe «Varianten» mit W17 «Schriftarten» (`14f-band-praesentation.js:544-546`).
- Dialog «Neues Dokument» hat Zeile «Vorlage» (Paketwahl; `16-rahmen.js:303-306`, `ohneVorlage` wenn kein Paket: Standard 12 pt, Ränder 20/35/20/35, `06-modell.js:249-260`).
- Das Paketfenster hat Filter Dokument/Präsentation, Stamm, Herkunft, Karten mit echter Miniatur (`VP.miniatur` 68b:513), Schalter «Seitenränder der Vorlage übernehmen» (68b:702).

### Export
| Ziel | Nimmt Vorlagen mit? | Beleg |
|---|---|---|
| Word (.docx) | **Ja.** Jede Absatzvorlage wird ein Word-Stil (`w:style`), `titel` wird «Title», `u1-u3` «Heading 1-3» (FEST-Tabelle), andere Id `LW<id>`; «basiert auf» wird `basedOn` (nur die Abweichung zur Basis), Folgevorlage `next`; Zeichenvorlagen werden Zeichenstile; keepNext/keepLines, Outline-Level aus `ebene`; Überschriften-Nummerierung aus `nummer`; Tabellenformate als Tabellenstile. Farben/Schrift der Vorlage stehen im Stil; kein Word-Theme (grep `theme|clrScheme` im Exportmodul ohne Treffer). | `45-export-word.js:383-391, 426-431, 473-555, 788-841` |
| Word (.docx) Design | Tabellenfarben aus `doc.farben` (Text/Linie/Fläche) | `45-export-word.js:31-33` |
| PDF | Vorlagen nur als **Darstellung** (kein Stilkonzept im PDF); Schriften werden eingebettet (Inter, Century Gothic wenn die Datei da ist, freie Schriften); Lesezeichen aus Überschriften (`ebene`). | `40-export-pdf.js:291-301, 1359-1384` |
| PowerPoint | Absatzformate aus der Vorlage je Absatz übersetzt; `pptx.theme = {headFontFace, bodyFontFace}` nur wenn Schriften verschieden von Standard; Master-Elemente im echten Folienmaster. Kein Farb-Theme (grep). | `42-export-pptx.js:160, 263, 2036, 1317-1326` |
| Word-Import | Liest `styles.xml`: nur benutzte Absatz- und Zeichenvorlagen samt basiert auf und Folgevorlage werden Vorlagen; andere werden «Standard» | `44-import-word.js:35-179, 1229, 1298` |
Ob die erzeugten Word/PDF-Dateien die Vorlagen in der Praxis richtig tragen: **ungeprüft** (nur gelesen).

---

## 7. Grenzen und Auffälligkeiten (gelesen, wo nicht anders vermerkt)

1. **Century Gothic fehlt als Datei** (Lizenz). 10 der 55 Datenpakete (u. a. die drei Originale fabe und ls101) setzen sie als Paketschrift; `@font-face` zeigt auf nicht vorhandene `schriften/centurygothic*.ttf`. Auf Geräten ohne die Schrift: Systemersatz (vermutet), nicht Inter, weil die Ersatzanmeldung bewusst entfernt wird (12-text.js:289-295).
2. **Kein Dokument-Theme**: Design = 6 Farbrollen. Es gibt keine eigenen Schriftrollen (Überschrift/Text) im Design; die Schrift lebt nur in den Formatvorlagen. Ein Designwechsel ändert Schrift nie (`68-designs.js`), nur ein Paket tut es.
3. **Designs und Pakete sind getrennt**: 7 Designs (nur Farben) vs. 60 Pakete (alles). Paket-Anwenden setzt `doc.design` auf den Paketnamen (68b:227), ohne dass ein gleichnamiges Eintrag in `V.designs` existiert; die Designs-Galerie markiert dann nichts als aktuell (vermutet: Vergleich nach Name `68-designs.js:137`).
4. **Ebene nur 0-3**: keine Überschrift 4+ als Gliederungsebene; `u4` existiert nur als Paketformat mit Ebene 0 (Basix/FaBe). Keine Ebene für Verzeichnisse (verzeichnis1-3 haben Ebene 0).
5. **Zeichenvorlagen ohne Bedienung zum Anlegen/Ändern** in der Oberfläche; nur zuweisen. Nur 2 eingebaute + was Paket/Word-Import liefert.
6. **«Basiert auf» und Folgevorlage nicht im Dialog editierbar**; die Pakete nutzen es fast nie (nur `frei-arbeitsblatt`). Felder `satzqualitaet`, `anGrundlinie`, `umbruch`, `folge` sind im Modell, aber nicht im Paketvertrag (`NEUFELDER`).
7. **Schriftfarbmenü ohne feste Farben**: nur Designrollen + «Andere Farbe …» (nativer Browserwähler); keine Farbpalette «zuletzt benutzt», keine Töne der Pakete im Schriftfarbmenü.
8. **Mehrere unabhängige Paletten** (Marker 5, Seitenfarbe 5, Formen 12 fest, Zeichnen 6); keine gemeinsame «Dokumentpalette», keine benannten Dokumentfarben ausser `doc.stil.toene` (nur über Pakete gefüllt, nicht vom Benutzer pflegbar; gelesen: keine UI zum Anlegen von Tönen).
9. **Daten von Hand schwer pflegbar**: `68c` ist generiert («nicht von Hand ändern»), Generator `vorlagen_bauen.py` im Worktree nicht gefunden; `58-vorrat.js` ebenfalls «erzeugt» aus ausserhalb liegender Quelle (unklar).
10. **Paket ersetzt `doc.stil` vollständig** (löscht ihn ohne `stil`, 68b:229) und überschreibt Neufelder der Vorlagen gleicher Id; eigene Anpassungen daran gehen verloren (Direktformat im Text bleibt).
11. **Paketschrift**: «übrige» Vorlagen (nicht im Paket) bekommen die Paketschrift, Überschriften die Titelschrift (68b:282); Zeichenvorlagen nie.
12. Design-Umfärben lässt von Hand geänderte Vorlagenfarben aus (68-designs.js:40-46), meldet die Namen im Toast und im Dialog.
13. Eingebaute Standardfarbe #764A21 für «Hinweis» wird von Designs als Kernwert erkannt und umgefärbt (68-designs.js:33, 45).
14. Standard-Zeilenhöhe 1.4 bei Standard 11 pt; im Paket Basix 1.5 bei 10 pt, FaBe 1.08 bei 11 pt (Daten).
15. Ränder: Paketränder nur mit Schalter; neues Dokument mit Paket übernimmt sie immer (`16-rahmen.js:306`).
16. Lernpfad-Dossiers haben eigene Schrift/Farblogik (`59-lp-zeichner.css`, Questrial) und sind hier nicht erfasst (**unklar**, nicht gelesen).

---

### Bestand 03: Seitenaufbau (Kopf/Fuss, Seitenzahl, Verzeichnisse, Seitenvorlagen, Seitengestaltung)

Stand: Worktree `wt-vorschau`, nur **gelesen** (Code und Dateien gesehen); nichts im Browser gemessen, nichts geändert. Pfade relativ zu `src/js/`. «unklar» = aus dem Code nicht eindeutig oder nicht gesucht.

Kurzbefund: Es gibt genau eine Kopf-/Fusszeile (je drei Felder links/Mitte/rechts), Seitenzahl nur als Platzhalter `{seite}` in arabischen Ziffern. Es gibt keine Formate wie römisch oder Buchstaben, keine Startnummer und keine Textspalten (nichts gefunden). Es gibt keine Rand-Reiter (Daumenregister) als Baustein ausser im Lernpfad-Import.

## 1. Kopf-/Fuss-Varianten und Seitenzahl

### 1.1 Aufbau und Varianten

| Variante | Was | Beleg |
|---|---|---|
| Kopfzeile, Fusszeile | je eine Zeile mit drei Feldern `links` / `mitte` / `rechts`, je max. 120 Zeichen, einzeilig | 51-kopffuss.js:37, :73, :20; 07-dossier.js:173-181 |
| Erste Seite anders | Schalter `ersteAnders`; Text in `erste{links,mitte,rechts}`; ohne Text bleibt die erste Seite leer | 51-kopffuss.js:29-33; 07-dossier.js:186-190 |
| Gerade/ungerade anders | Schalter `geradeAnders`, Text in `gerade{…}` (Seitenzahl je Abschnitt gerade); fehlt der Text, steht dort nichts | 51-kopffuss.js:32; 07-dossier.js:186-190 |
| Mit Doppelseiten (Druckbogen) | «gerade» wird zu «linke Seiten»; Dialog beschriftet um | 51-kopffuss.js:67, :85, :100; 11b-bogen.js:17-18 |
| Je Abschnitt | Auswahl «Abschnitt n» im Dialog; «Wie vorheriger Abschnitt» (erbt, ausser «erste Seite anders») | 51-kopffuss.js:45-60, :93-96; 07-dossier.js:200-212 |
| Nur Abschnitte mit Marke im Text änderbar | Abschnitte aus Seriendruck (`seite.abschnitt`) nicht im Dialog | 51-kopffuss.js:47; 07b-abschnitte.js:33-38 |
| Keine Zeile | leere Zeile = Feld im Modell entfernt; leere eigene Abschnittszeile = «hier keine Zeile» | 51-kopffuss.js:237, :246; 07-dossier.js:184 |
| Nur Dokumente | Präsentationen: «noch keine Foliennummern» im Kopf-/Fuss-Dialog, aber eigener Foliennummern-Dialog (1.4) | 51-kopffuss.js:15; 66-folien.js:318-376 |

### 1.2 Platzhalter (einsetzbar per Knopf im Dialog)

| Platzhalter | Bedeutung | Beleg |
|---|---|---|
| `{seite}` | Seitenzahl (im Abschnitt, ab 1) | 07-dossier.js:181, :224-226 |
| `{seiten}` | Anzahl Seiten des Abschnitts | 07-dossier.js:181, :224-226 |
| `{titel}` | Titel des Dokuments | 07-dossier.js:181, :225 |
| `{kapitel}` | aktuelle Überschrift 1 | 07-dossier.js:181, :225, Index :98-112 |
| `{datum}` | Datum von heute, Format `T.M.JJJJ` ohne führende Nullen | 07-dossier.js:182, :181 |

Knopf «Seitenzahl unten in der Mitte» setzt Fuss-Mitte auf `Seite {seite} von {seiten}` (51-kopffuss.js:160-166).

### 1.3 Seitenzahl: Formate und Positionen

| Aspekt | Bestand | Beleg |
|---|---|---|
| Zahlenformat | nur arabisch (`String(nr)`); kein römisch, kein a/b/c, keine Präfixe wie «A-1» ausser per Freitext im Feld | 07-dossier.js:224-226 |
| Startnummer | keine Option; Zählung je Abschnitt ab 1 (neuer Abschnitt = neu zählen); Word-Export `pageNumbers.start = 1` je Abschnitt | 07-dossier.js:90, :97-98; 45-export-word.js:2179 |
| Textformen | frei: z. B. `{seite}`, `Seite {seite} von {seiten}` (Beispiel im Knopf); Präfix/Suffix frei tippbar | 51-kopffuss.js:162 |
| Positionen | links, Mitte, rechts in Kopf oder Fuss (6 Plätze); kein Seitenrand-Platz, keine Seitenzahl im Rand/Daumenloch, kein Textrahmen-Platzhalter | 51-kopffuss.js:37, :73 |
| Abstand Kopf | oben `max(3, Rand oben − 5 − 4)` mm; Zeilenhöhe 5 mm (9 pt) | 07-dossier.js:449-450 |
| Abstand Fuss | `min(Seitenhöhe − 5 − 3, Seitenhöhe − Rand unten + 4)` mm | 07-dossier.js:451 |
| Mindestrand | Hinweis, wenn Rand oben/unten kleiner als 12 mm | 51-kopffuss.js:9, :277-282 |
| Zu lange Texte | Hinweis «wird abgeschnitten» je Seite | 51-kopffuss.js:283-288 |
| Seitenzahl im Kasten (Gestaltung) | `doc.stil.kopfFuss.seitenzahl { kasten, text, fett }`: Zahl als eigener Span mit Hintergrund (Kästchen) | 06-modell.js:587-589; 07-dossier.js:234-244, :436-445 |
| Weitere Kopf-/Fuss-Stile | `doc.stil.kopfFuss`: `groesse` 5-14 pt, `farbe`, `linie { wo: 'unten'(Kopf) \| 'oben'(Fuss), breite 0-6 pt, farbe }` | 06-modell.js:579-586 |
| Wo gesetzt wird `doc.stil.kopfFuss` | unklar (kein Dialog dafür in den gelesenen Dateien; kommt aus Design/Vorlagenpaket vermutet) | 06-modell.js:182 |
| Foliennummer (Präsentation) | Orte `ur` unten rechts / `um` Mitte / `ul` links; Formen `3`, `3 / 12`, `Folie 3`; Schalter «auf erster Folie auslassen» | 66-folien.js:319-321, :336-358 |

### 1.4 Wiedergabe in Exporten (nur gelesen)

- Word: echte Kopf-/Fusszeile je Abschnitt, `{seite}` = PAGE, `{seiten}` = NUMPAGES (bei mehreren Abschnitten SECTIONPAGES), `{kapitel}` = STYLEREF Überschrift 1, `{titel}`/`{datum}` als Text; erste/gerade Seite werden übernommen, Seitenzahl-Stil (Farbe, fett, Kasten) ebenfalls (45-export-word.js:1849-1912, :1917-1948).
- PowerPoint: Kopf-/Fusszeile als Textfelder pro Folie, keine echte Kopfzeile (42-export-pptx.js:1946, :1980).
- PDF: Kopf-/Fusszeile werden vom DOM der Seite gezeichnet (Elemente `.lw-kopfzeile`/`.lw-fusszeile`); eigene Stelle im PDF-Code nicht einzeln gesucht (40-export-pdf.js:402 nimmt sie aus der Textsuche aus; sonst unklar).

## 2. Verzeichnisse

Block `verzeichnis` im Text (07-dossier.js:259-273; 53-verzeichnis.js:1-3).

| Eigenschaft | Bestand | Beleg |
|---|---|---|
| Arten | `inhalt` (Inhaltsverzeichnis), `stichwort` (Stichwortverzeichnis), `abbildungen` (Abbildungsverzeichnis) | 07-dossier.js:262; 53-verzeichnis.js:7 |
| Nicht vorhanden | Tabellenverzeichnis, Literaturverzeichnis (nur Seitenvorlage «Literatur» als Liste, 3.), Glossar-Automatik, Autorenverzeichnis | gesucht in 53-verzeichnis.js und 07-dossier.js; nichts gefunden |
| Ebenen (nur Inhalt) | 1 «Nur Überschrift 1», 2 «Überschrift 1 und 2», 3 «Überschrift 1 bis 3» (Vorgabe 3) | 53-verzeichnis.js:8, :61-63; 07-dossier.js:263-270 |
| Quelle Inhalt | Absätze, deren Formatvorlage `ebene > 0` hat (Überschriften) | 07-dossier.js:98-106 |
| Quelle Abbildungen | Bilder mit nichtleerer `beschriftung`; Eintrag «Abbildung n: Text» | 07-dossier.js:107-109, :266 |
| Quelle Stichwort | Marken `span[data-lw-ix]`; sortiert alphabetisch (de-CH), mehrere Seiten pro Begriff; Eintrag Ebene 1 | 07-dossier.js:122-133, :135; 55-verweise.js:512-513 |
| Aktualisierung | automatisch: wird bei jeder Änderung neu gerechnet (Index) und auf allen Seiten nachgeführt; kein «Aktualisieren»-Knopf nötig | 07-dossier.js:142-150, :274-283 (Zeichnung); 10-editor.js:615-625 |
| Abschnitte | Verzeichnis zeigt nur Einträge des eigenen Abschnitts | 07-dossier.js:262-270 |
| Titel | frei, Vorgabe = Name der Art; leer = ohne Titel (Klasse `lw-vz-titel`, 14 pt fett) | 53-verzeichnis.js:59-60, :96; 60-kern.css:79 |
| Seitenzahlen | rechts, Zahlen kommagetrennt bei Stichwort mit mehreren Seiten; tabellarische Ziffern | 53-verzeichnis.js:80; 07-dossier.js:289 (Zeichner); 60-kern.css:87 |
| Füllpunkte | ja: gepunktete Linie `0.2mm dotted #6B5548` zwischen Text und Seitenzahl; fest, nicht einstellbar (Füllzeichen wählen gibt es nicht) | 60-kern.css:86; 94-master.css:79 (im Design wie Kopffarbe) |
| Einrückung | Ebene 1 fett (600), Ebene 2 6 mm eingerückt, Ebene 3 12 mm und 10 pt; Stichwort/Abbildung nicht fett | 60-kern.css:80-84 |
| Links | Klick auf Eintrag springt zum Ziel (`data-ziel`); im PDF anklickbar; im Word-TOC Hyperlink | 10-editor.js:1141-1142; 40-export-pdf.js:765-767; 45-export-word.js:947-953 |
| Leer | Anzeige «Noch keine Überschriften im Dokument.» und Hinweis im Prüfbericht | 07-dossier.js:278-284; 53-verzeichnis.js:190-201 |
| Einfügen | «An der Schreibmarke» oder «Auf neuer Seite am Anfang» (fügt Seite 1 vorn ein) | 53-verzeichnis.js:9, :129-164 |
| Ändern/Entfernen | Doppelklick auf Block, Kontextmenü «Verzeichnis ändern …» / «Verzeichnis entfernen» | 53-verzeichnis.js:177-188 |
| Nur Dokumente | nicht in Präsentationen, nicht in Tabellenzellen | 53-verzeichnis.js:3, :20 |
| Seitenvorlage | Vorlage «Inhaltsverzeichnis» (Überschrift + Block `inhalt`) | 69-seitenvorlagen-daten.js:220-221 |
| Export Word | Inhalt: echtes Word-Feld TOC (Ebenen `1-n`, Hyperlinks, vorbelegte Einträge); Stichwort/Abbildungen: feste Absätze mit Rechts-Tabstopp mit Punktfüllung | 45-export-word.js:933-968 |
| Export PowerPoint | Text mit Seitenzahl, ohne Füllpunkte, wird nicht nachgeführt | 42-export-pptx.js:528, :1944 |
| Import Word | Word-TOC wird als Verzeichnisblock übernommen und neu berechnet | 44-import-word.js:1258-1259 |

Weiteres in diesem Umfeld (nicht Verzeichnis): Stichwort setzen (`stichwort.setzen`), Liste der Stichworte (`stichworte.zeigen`), Bildbeschriftung (`bild.beschriftung`) (55-verweise.js:512-513, :590). Fussnoten, Querverweise: andere Bestandsdatei.

## 3. Seitenvorlagen und Titelseiten

16 Vorlagen, Daten in 69-seitenvorlagen-daten.js. Farben: **keine Hex-Werte** in den Vorlagen und in 69-seitenvorlagen.css (nur Variablen aus 00-werte.css), die Farbe kommt aus Design, Formatvorlagen und Kästen. Titel und Untertitel nutzen die Absatzvorlagen `titel` und `hinweis`.

| Nr | id | Name | Inhalt (Aufbau) | Zeile |
|---|---|---|---|---|
| 1 | `titelseite` | Titel | Absatz «Titel des Dokuments» (Vorlage `titel`), Untertitel (`hinweis`), unten freier Rahmen 30 mm hoch mit «Name: / Klasse: / Datum:» | :214-216 |
| 2 | `landkarte` | Landkarte | Überschrift 1, Einleitungssatz, Tabelle Teil/Inhalt/Seite (3 Zeilen, Spalten 2:5:1) | :217-219 |
| 3 | `inhaltsverzeichnis` | Inhaltsverzeichnis | Überschrift 1, Verzeichnisblock `inhalt` | :220-221 |
| 4 | `kapitel` | Kapitel | Überschrift 1, Einleitung, Überschrift 2, leerer Absatz | :222-223 |
| 5 | `auftakt` | Auftakt | Überschrift 1, Kasten `kq` (Kernfrage), Überschrift 2, Feld mehrzeilig «Mein Vorwissen» (5 Zeilen) | :224-226 |
| 6 | `praxissituation` | Praxissituation | Überschrift 1, Beschreibung, Kasten `kq`, Feld «Meine Überlegungen» (6) | :227-229 |
| 7 | `wegweiser` | Wegweiser | Überschrift 1, Kasten `steps` (3 Schritte), Kasten `goto` | :230-232 |
| 8 | `auftrag` | Einstieg/Auftrag | Überschrift 1, Kasten `meta` (Zeit, Sozialform, Hilfsmittel, Phase, Lernziel, Nutzt), `steps`, Feld «Meine Antwort», `end`, `schneller`, `hilfe` | :233-238 |
| 9 | `wissen` | Wissen (Folienstil) | Überschrift 1+2, drei Aufzählungspunkte, Kasten `merken` | :239-241 |
| 10 | `zusammenfassung` | Zusammenfassung | Überschrift 1, Kasten `list` (3), Kasten `keyline` | :242-244 |
| 11 | `ergebnissicherung` | Ergebnissicherung | Überschrift 1, Kasten `kq`, Kasten `refl` (2), Feld «Mein Ergebnis» | :245-247 |
| 12 | `lerncheck` | Lerncheck | Überschrift 1, Satz, Kasten `ticktable` (3 «Ich kann …») | :248-250 |
| 13 | `loesung` | Lösung | `fassung: 'lehr'` (nur Lehrperson); Überschrift 1, Hinweis, Tabelle Auftrag/Lösung | :251-253 |
| 14 | `nachschlagen` | Nachschlagen | Überschrift 1, Tabelle Stichwort/Kurz erklärt/Seite (3 Zeilen) | :254-255 |
| 15 | `glossar` | Glossar | Überschrift 1, Tabelle Begriff/Erklärung (4 Zeilen) | :256-257 |
| 16 | `literatur` | Literatur | Überschrift 1, nummerierte Liste, Kasten `src` «Quelle: » | :258-259 |

- Titelseite: nur diese eine Vorlage `titelseite` (ohne Bild, ohne Farbfläche, ohne Logo); eine Variante mit Hintergrundfarbe oder Deckblatt-Grafik gibt es nicht (gesucht in 69-seitenvorlagen-daten.js).
- Anwenden: «Neue Seite» (nach der aktuellen) oder «Seite n zurücksetzen» (ersetzt Inhalt; Notizen bleiben); je ein Rückgängig-Schritt (69-seitenvorlagen.js:81-101, :117-121).
- Vorlagen erzeugen Seiten im Format des Dokuments mit seinen Rändern (69-seitenvorlagen.js:58-78); nur Dokumente (:26).
- Davon getrennt: Muster (Master-Seiten, mehrere, mit Basis) in 67b-muster.js:1-12 (Hintergrund und Objekte pro Seite); ob dort Seitenzahl-Objekte sind: unklar (nicht gelesen über Zeile 25 hinaus).
- Rand-Reiter/Registermarken als Bausteine: **nicht vorhanden**. «Daumenregister», «Fussreiter» gibt es nur beim Lernpfad-Import (49-lp-frei.js:10, :203, :268-269, :1056); als freie Rahmen mit Namen und Gruppe (10-editor.js:168). Die «Reiter» im Code sonst (11-seiten.js:484-493, 14c-band-daten.js) sind Oberflächenreiter, keine Seitengestaltung.

## 4. Seitengestaltung: Optionen

| Option | Bestand | Beleg |
|---|---|---|
| Seitenfarbe | 6 Vorgaben: Keine, Creme `#FFF8E1`, Hellblau `#E3F2FD`, Hellgrün `#E8F5E9`, Rosa `#FCE4EC`, Hellgrau `#F5F5F5`; plus eigene Farbe (Farbwähler, `#RRGGBB`); gilt für alle Seiten; Seiten mit Muster-/Layout-Hintergrund behalten ihn | 21b-seitengestalt.js:77, :87-99, :36 |
| Farbwert-Formen | `#RRGGBB`, `@rolle`, `~ton` (Designfarben) | 06-modell.js:343-344, :409 |
| Wasserzeichen | Text (max. 120 Zeichen; Vorschläge ENTWURF, KOPIE, VERTRAULICH, MUSTER), Grösse 8-400 pt (Vorgabe 72), Lage Diagonal -45° oder Waagrecht 0° (Modell erlaubt -90..90), Deckkraft 5-60 % im Dialog (Vorgabe 15 %; Modell 2-100 %), Farbe (Vorgabe `#9E9E9E`) | 21b-seitengestalt.js:122-145; 06-modell.js:389-393 |
| Wasserzeichen als Bild | kein Bild-Wasserzeichen, nur Text | 21b-seitengestalt.js:44-55 (Canvas-Text) |
| Seitenränder | je 4 Felder o/u/l/r, 5-80 mm im Panel, je Abschnitt eigene möglich («Wie vorheriger Abschnitt») | 17-panel.js:137-170; 07b-abschnitte.js:46-70 |
| Seitenformat | Papier A4/A3/A2 (kurz×lang, `LW.PAPIERE`); Hoch/Quer (Band «Ausrichtung», `seite.quer`); je Abschnitt hoch/quer | 06-modell.js:149; 07b-abschnitte.js:72-107; 69-seitenvorlagen.js:156-189; 17-panel.js:173-205 |
| Doppelseiten (Druckbogen) | an/aus, erste Seite links/rechts, Bundsteg 0-50 mm, «Ränder spiegeln» (innen/aussen) | 11b-bogen.js:1-18, :139-142; 06-modell.js:382-387 |
| Abschnitte | «Abschnittsumbruch davor» (Absatz beginnt neuen Abschnitt; wirkt wie Seitenumbruch); je Abschnitt: Zählung der Seiten, Kopf/Fuss, Ränder, Ausrichtung; nur im Textfluss, nur Haupttext | 07b-abschnitte.js:1-8, :164-188 |
| Seitenumbruch davor | `absatz.seitenumbruch` | 10d-fluss.js:593 |
| Spalten (Textspalten) | **nicht vorhanden** (nur Tabellenspalten; gesucht nach «spalten», «column») | grep src/js |
| Rahmen/Zierlinien um die Seite, Seitenrand-Linie | unklar (nicht gefunden in den gelesenen Dateien) | - |
| Foliennummer, Foliendesign | nur Präsentationen: 66-folien.js, Muster 67b-muster.js | 66-folien.js:318-376 |

## 5. Datenformat für neue Varianten

**Seitenvorlage** (neue Vorlage) = Eintrag in `LW.seitenvorlagenDaten.vorlagen` (69-seitenvorlagen-daten.js:213). Datei-Kopf erklärt das Format (:195-202).

```js
{ id: 'titelseite', name: 'Titel', beschreibung: '...', fassung?: 'lehr', aufbau: [
    p('Titel des Dokuments', 'titel'), p('Untertitel oder Lernsituation', 'hinweis'),
    { typ: 'rahmen', unten: true, hoehe: 30, bloecke: [p('Name:'), p('Klasse:'), p('Datum:')] }] }   // :214-216
```

Teile im `aufbau`: `absatz` (`vorlage`, `html`, `liste`), `kasten` (`art`, `text`, `titel`, `eintraege`), `tabelle` (`kopf`, `spalten`, `zeilen`), `feld` (`art`, `beschriftung`, `zeilen`), `verzeichnis` (`art`), `rahmen` (`unten`, `hoehe`, `bloecke`; nur unten am Satzspiegel) (69-seitenvorlagen-daten.js:195-201; Auswertung 69-seitenvorlagen.js:34-78). Nicht abbildbar: Bilder, Hintergrund, freie Positionen, Seitenzahl, Kopf/Fuss pro Vorlage, Abschnittswechsel. Neue Datei muss nur nicht eingetragen werden (Datei existiert); sonst `src/REIHENFOLGE.json` (CLAUDE.md).

**Kopf/Fuss**: Modell `doc.kopfzeile` / `doc.fusszeile` (07-dossier.js:173-181); je Abschnitt `block.abschnitt.kopf|fuss|kopfErste|fussErste` (07-dossier.js:178-181, :200-212; 07b-abschnitte.js:7).

```js
doc.fusszeile = { links:'', mitte:'Seite {seite} von {seiten}', rechts:'', ersteAnders:true,
                  erste:{ links:'', mitte:'', rechts:'' }, geradeAnders:true, gerade:{ links:'', mitte:'', rechts:'' } }
```

Neue Platzhalter: `D.PLATZHALTER` (07-dossier.js:181, Knopfliste) und `ersetze()` (:224-226), `kfAbsatz()` im Word-Export (45-export-word.js:1859-1860); alle drei müssen geändert werden.

**Kopf/Fuss-Stil**: `doc.stil.kopfFuss = { groesse, farbe, linie:{ wo, breite, farbe, stil?, abstand? }, seitenzahl:{ kasten, text, fett } }` (06-modell.js:579-589; Word: 45-export-word.js:1925-1942).

**Verzeichnis**: `{ id, typ:'verzeichnis', art:'inhalt'|'stichwort'|'abbildungen', titel, ebenen:1..3 }` (07-dossier.js:259-273). Neue Art: `D.VERZEICHNISSE` (:262), Zweig in `D.verzeichnis` (:263-270), Texte `LEER` und `ARTEN` in 53-verzeichnis.js:7, :10-14, `ersteller` im Word-Export 45-export-word.js:935-968. Füllpunkte/Abstände nur per CSS 60-kern.css:78-88.

**Seitenfarbe/Wasserzeichen**: `doc.seitenfarbe = '#RRGGBB'`; `doc.wasserzeichen = { text, farbe, groesse, winkel, deckkraft }` (06-modell.js:342-343; Normalisierung :389-393). Farbliste: `FARBEN` in 21b-seitengestalt.js:77.

**Abschnitt**: `block.abschnitt = { kopf?, fuss?, kopfErste?, fussErste?, raender?{o,r,u,l}, ausrichtung?'hoch'|'quer' }` oder `{}` (07b-abschnitte.js:3-7).

**Foliennummer**: `doc.foliennummer = { an, ersteAuslassen, ort:'ur'|'um'|'ul', form:'n'|'n/N'|'Folie n' }` (66-folien.js:336-358).

## 6. Wo im Menü/Band; Export

| Funktion | Befehls-id (Funktions-id) | Band (Reiter > Gruppe > Knopf) | Beleg |
|---|---|---|---|
| Kopf- und Fusszeile | `kopffuss.zeigen` (W22) | Einfügen > Kopf- und Fusszeile; Doppelklick auf Kopf/Fuss-Bereich (Ereignis `kopffuss-doppelklick`); alter Band `14-band.js:220` | 51-kopffuss.js:261-266; 14c-band-daten.js:392-394 |
| Inhaltsverzeichnis | `verzeichnis.zeigen` (W23) | Referenzen > Inhaltsverzeichnis (geteilter Knopf, Menü: «Inhaltsverzeichnis öffnen …», «Inhaltsverzeichnis einfügen», «Abbildungsverzeichnis einfügen») | 53-verzeichnis.js:174; 14c-band-daten.js:163-171, :531-534 |
| Verzeichnis einfügen (Art als Argument) | `verzeichnis.einfuegen` (`'inhalt'`/`'stichwort'`/`'abbildungen'`) | im Menü nur Inhalt und Abbildungen; Stichwortverzeichnis über Dialog «Art» und aus «Verweise und Links» (55-verweise.js:500) | 53-verzeichnis.js:175; 14c-band-daten.js:166-169 |
| Stichwort markieren / Liste | `stichwort.setzen`, `stichworte.zeigen` | Referenzen > Eintrag markieren / Stichworte | 55-verweise.js:512-513; 14c-band-daten.js:557-558 |
| Bildbeschriftung | `bild.beschriftung` (W27) | Referenzen > Beschriftungen | 55-verweise.js:590; 14c-band-daten.js:546-547 |
| Seitenvorlage | `seitenvorlage.zeigen` | Einfügen > Seiten > Aus Vorlage; Seitenleiste-Fuss «Aus Vorlage»; Werkzeugleiste Seite mit Umschalt | 69-seitenvorlagen.js:104; 14c-band-daten.js:363; 11-seiten.js:696-698; 58-werkzeugleiste.js:131 |
| Seite drehen | `seite.quer` | Layout > Seite einrichten > Ausrichtung | 69-seitenvorlagen.js:156; 14c-band-daten.js:448 |
| Doppelseiten | `seite.doppelseiten` | Layout > Seite einrichten > Doppelseiten | 11b-bogen.js:139; 14c-band-daten.js:450-451 |
| Seitenränder, Papier, Seitenformat je Abschnitt | (Panel, keine Befehls-id gefunden) | rechtes Panel, Kachel «Dokument» | 17-panel.js:137-205; 06-modell.js:149 |
| Seitenfarbe | `seite.farbe` | Entwurf > Seitenhintergrund > Seitenfarbe | 21b-seitengestalt.js:87; 14c-band-daten.js:439 |
| Wasserzeichen | `seite.wasserzeichen` | Entwurf > Seitenhintergrund > Wasserzeichen | 21b-seitengestalt.js:123; 14c-band-daten.js:440 |
| Abschnitt davor | `absatz.abschnitt` | Layout > Umbrüche > Abschnitt davor; Kontextmenü | 07b-abschnitte.js:180-193; 14c-band-daten.js:497 |
| Seitenumbruch davor | `absatz.seitenumbruch` | Layout > Umbrüche | 10d-fluss.js:593; 14c-band-daten.js:496 |
| Foliennummern | `folien.nummern` (P5) | nur Präsentation | 66-folien.js:370, :376 |
| Befehlsfeld-Suchwörter | `seite.farbe`, `seite.wasserzeichen`, `absatz.abschnitt` | Befehlsfeld | 18-befehlsfeld.js:74, :98, :101 |

Export (nur gelesen):
- **Word**: Kopf/Fuss echt (Felder PAGE, NUMPAGES/SECTIONPAGES, STYLEREF), erste/gerade Seite, Abschnitte mit Seitenzählung neu, Ränder/Ausrichtung je Abschnitt; Inhaltsverzeichnis als TOC-Feld; Seitenfarbe als Seitenhintergrund (wo kein eigener); Wasserzeichen als Bild hinter dem Text in jeder Kopfzeile (45-export-word.js:1849-1948, :2179-2223, :933-968).
- **PDF**: Wasserzeichen als Bild hinter allen Rahmen (40-export-pdf.js:1248-1276, :1693-1699); Verzeichniseinträge werden anklickbar (:765-767); Lesezeichen aus allen Überschriften (:1359-1384); Doppelseiten als Paare (40-export-pdf.js:2084 Heftdruck). Seitenfarbe/Kopf/Fuss: werden aus dem Seiten-DOM gemessen (:551-552) - Details unklar.
- **PowerPoint**: Seitenfarbe als Folienhintergrund, Wasserzeichen als Bild auf jeder Folie (42-export-pptx.js:2020-2022, :999); Kopf/Fuss als Textfelder; Verzeichnisse als Text ohne Füllpunkte (:1944-1946).
- Meldungen zu Verlusten werden dem Export mitgegeben (z. B. 42-export-pptx.js:1944-1946).

## 7. Grenzen

| Grenze | Beleg |
|---|---|
| Kopf/Fuss, Verzeichnisse, Seitenvorlagen, Seitenfarbe, Wasserzeichen, Ausrichtung: **nur Dokumente**, nicht Präsentationen (Präsentation: Folien haben Layouts, Foliennummern) | 51-kopffuss.js:15; 53-verzeichnis.js:20; 69-seitenvorlagen.js:26; 21b-seitengestalt.js:72 |
| Alles nur im Modus «Bearbeiten», nicht bei `nurLesen` | 51-kopffuss.js:16-17; 53-verzeichnis.js:21-22; 21b-seitengestalt.js:74; 69-seitenvorlagen.js:25 mit 00-kern.js:303-310 |
| **Lernpfad-Dossier**: Seitenfarbe und Wasserzeichen gesperrt («das Design bestimmt die Seite») | 21b-seitengestalt.js:73 |
| Lernpfad: Doppelseiten gesperrt | 11b-bogen.js:24, :86 |
| Lernpfad: Kopf/Fuss-Dialog und Verzeichnis-Dialog haben keine eigene Lernpfad-Sperre im Code (nur `art === 'dokument'`); ob ein Lernpfad-Doc `art 'dokument'` hat und die Zeile dort gezeichnet wird: unklar (Lernpfad zeichnet eigene Kopf/Fussleiste, 59-lernpfad.js:171, 49-lp-frei.js:10, :203) | 51-kopffuss.js:15; 53-verzeichnis.js:20 |
| Dokumentschutz (`d.schutz`) wird nur über `LW.gesperrt()` geprüft: Seitenvorlage, Quer, Abschnitt; Kopf/Fuss und Verzeichnis prüfen nur `nurLesen` und Modus | 00-kern.js:303-310; 51-kopffuss.js:12-19; 53-verzeichnis.js:17-24 |
| Musteransicht offen: Doppelseiten aus | 11b-bogen.js:5, :18-19 |
| Abschnitte nur im Textfluss (`doc.fluss === 'an'`) und nur im Haupttext; Abschnitte aus Seriendruck nicht im Kopf/Fuss-Dialog änderbar | 07b-abschnitte.js:174-177; 51-kopffuss.js:47 |
| Querformat «gilt für das ganze Dokument», ausser bei mehreren Abschnitten (dann Abschnitt der aktuellen Seite) | 69-seitenvorlagen.js:9, :164-175 |
| Seitenränder im Panel 5-80 mm; unter 12 mm warnt die Kopf-/Fusszeile | 17-panel.js:142-143; 51-kopffuss.js:9 |
| Kein Verzeichnis in Tabellenzellen; im Word-Export steht ein Textrahmen mit Verzeichnis am Seitenende | 53-verzeichnis.js:3; 45-export-word.js:1232-1235, :1348 |
| Wasserzeichen/Seitenfarbe nur ein Wert für das ganze Dokument (nicht je Abschnitt/Seite) | 06-modell.js:342-343 |
| Kopf-/Fusszeile in Word-Export: «Erste Seite anders» gilt dort für Kopf und Fuss zusammen (Word-Eigenheit) | 45-export-word.js:1943-1946 |
| Foliennummer-Dialog ist ein eigener Weg, nicht der Kopf/Fuss-Dialog | 51-kopffuss.js:4, :15 |

---

### Bestand 04: Formen, Icons/Piktogramme, Figuren, Objektformate, Sonderzeichen

Stand: Worktree `wt-vorschau`, Commit 63c41fd (Datum laut git log: 29.11.2026). Alle Pfade relativ zu `wt-vorschau/`.
Kennzeichnung: **gelesen** = im Code gesehen; **gemessen** = per Befehl (node/python) gezählt, ohne Browser; **vermutet**; **unklar**.
Nichts im Browser geprüft. Alle Zählungen sind per node/python aus den Quelldateien gemacht (gemessen), nicht aus der laufenden Oberfläche.

## 0. Wichtigste Unterscheidung: vier getrennte Symbolbestände

| Bestand | Zweck | Datei | Anzahl | Einfügbar ins Dokument? |
|---|---|---|---|---|
| A. Formen (Vektor, Rahmentyp `form`) | Formen im Dokument | `src/js/62-formen.js:15-64` | 96 Formen + 5 Verweise = 101 Galerieeinträge | ja |
| B. Symbol-Vorrat (Lucide, «Symbole und Bausteine») | Symbole als PNG-Bild | `src/js/58-vorrat.js:8` (Daten), `64-symbole.js` (Dialog) | 146 | ja |
| C. Material-Pakete (Reiter Icons, Piktogramme, Emojis, Figuren, Illustrationen, Muster) | Bild aus Paketen, geladen aus `material/*.json` | `src/js/98b-material.js:34-45`, Daten `material/` | siehe 2.3 | ja |
| D. Oberflächen-Icons (Menüband, Dialoge) | nur Programmoberfläche | `src/js/05-symbole.js` (70 Stück), `src/rest/20-geruest.html` (55 Stück), weitere `LW.glas.symbol(...)`-Aufrufe | 70 + 55 + Streu | nein |

D ist nicht einfügbar (gelesen: `05-symbole.js:1-2`, `:85-87` legt nur `s-NAME` im Symbolvorrat der Oberfläche an; `20-geruest.html:2-3` ist ein `<symbol>`-Sprite im versteckten `<svg width="0" height="0">`).

---

## 1. Formen (Bestand A)

Quelle: `src/js/62-formen.js:15-64` (Liste `FORMEN`: `[id, Name, Gruppe, Breite mm, Höhe mm]`), Gruppen `:66`, Verweise `:68-74`.
Gemessen (node, Liste aus Zeilen 15-64 ausgewertet): **96 Formen in 6 Gruppen**, dazu 5 Verweise (Gruppe «Ablauf»), die auf eine bestehende Form zeigen. Galerie/Suche zeigt 101 Einträge (`eintraege()`, `:648-656`).
Die ersten 21 Formen (Runde 1) haben die Geometrie in einem `switch` (`:450-500`), die 75 neuen (Runde 2) sind als `reg(id, fn)` registriert (`:92`, Aufruf in `pfad()` `:501-507`).

Gruppen und Anzahl (gemessen):

| Gruppe | Anzahl | Datei:Zeile der Einträge |
|---|---|---|
| Grundformen | 28 | 16-19, 28-36 |
| Pfeile | 19 | 20-22, 37-43 |
| Sprechblasen | 8 | 23, 44-47 |
| Sterne und Zeichen | 19 | 23-25, 48-54 |
| Ablauf | 8 (+5 Verweise = 13 Einträge) | 55-57; Verweise 69-73 |
| Klammern und Linien | 14 | 26, 58-63 |
| **Summe** | **96** (+5 Verweise) | |

### 1.1 Grundformen (28)
rechteck=Rechteck; rund-rechteck=Abgerundetes Rechteck; ellipse=Ellipse; dreieck=Dreieck; raute=Raute; fuenfeck=Fünfeck; sechseck=Sechseck; trapez=Trapez; parallelogramm=Parallelogramm; quadrat=Quadrat; kreis=Kreis; dreieck-rechtwinklig=Rechtwinkliges Dreieck; achteck=Achteck; halbkreis=Halbkreis; viertelkreis=Viertelkreis; ring=Ring; rahmen=Rahmen; zylinder=Zylinder; wuerfel=Würfel; tropfen=Tropfen; mond=Mond; blitz=Blitz; schild=Schild; banner=Banner; band=Band; fahne=Fahne; notizzettel=Notizzettel (Ecke gefaltet); ecke-abgeschnitten=Abgeschnittene Ecke

### 1.2 Pfeile (19)
pfeil-rechts, pfeil-links, pfeil-oben, pfeil-unten (je «Pfeil nach …»); doppelpfeil=Doppelpfeil; pfeil-oben-rechts, pfeil-oben-links, pfeil-unten-rechts, pfeil-unten-links (diagonal); pfeil-knick-rechts-oben, pfeil-knick-rechts-unten (Pfeil mit Knick); wendepfeil=Wendepfeil (U); kreispfeil=Kreispfeil; chevron=Chevron (Winkel); fuenfeck-pfeil=Fünfeck-Pfeil (Prozessschritt); pfeil-gestreift=Pfeil nach rechts, gestreift; pfeil-kerbe=Pfeil nach rechts mit Kerbe; vierfachpfeil=Vierfachpfeil; doppelpfeil-senkrecht=Doppelpfeil senkrecht

### 1.3 Sprechblasen (8)
sprechblase=Sprechblase; sprechblase-rund; sprechblase-eckig; denkblase=Denkblase; sprechblase-links (Spitze links); sprechblase-rechts (Spitze rechts); sprechblase-mitte (Spitze unten Mitte); ausruf=Ausruf (Zackenblase)

### 1.4 Sterne und Zeichen (19)
stern=Stern; herz=Herz; wolke=Wolke; kreuz=Kreuz; stern-4, stern-6, stern-8, stern-12 (Stern mit n Zacken); siegel-16, siegel-24 (Zackenstern/Siegel); plus=Plus; minus=Minus; mal=Mal (Kreuz diagonal); haken=Haken; fragezeichen=Fragezeichen; sonne=Sonne; blume=Blume; zahnrad=Zahnrad; puzzle=Puzzle-Teil

### 1.5 Ablauf (8 Formen + 5 Verweise)
Formen: start-ende=Start/Ende (Stadion); dokument=Dokument; datenbank=Datenbank; handeingabe=Handeingabe; verzoegerung=Verzögerung; speicher=Speicher; unterprogramm=Unterprogramm; manuelle-operation=Manuelle Operation.
Verweise (`62-formen.js:69-73`, kein eigener Formname, im Dokument steht das Ziel): ablauf-vorgang -> rechteck; ablauf-entscheidung -> raute; ablauf-ein-ausgabe -> parallelogramm; ablauf-vorbereitung -> sechseck; ablauf-verbinder -> kreis (14x14 mm).

### 1.6 Klammern und Linien (14)
linie=Linie; pfeil-linie=Linie mit Pfeil; klammer-geschweift-links/-rechts/-oben/-unten; klammer-eckig-links/-rechts; klammer-rund-links/-rechts; linie-zwei-pfeile=Linie mit zwei Pfeilen; bogen=Bogen; winkel-linie=Winkel-Linie (Ellbogen); stufen-linie=Stufen-Linie.
Als «offen» (ohne Füllung und ohne Text, wie Linie) behandelt: `62-formen.js:80-83` (14 Ids).

### 1.7 Eigenschaften einer Form im Dokument (Rahmentyp `form`)
- Felder: `{ form, fuellung, linie, linienbreite (pt), text, textfarbe, textgroesse (pt), fett }` (gelesen `62-formen.js:2`, Einfügen `:665-673`). Dazu am Rahmen allgemein: `spiegelH/spiegelV` (gelesen `40-export-pdf.js:604`).
- Einfüge-Vorgabe: Füllung `@akzent`, Linie `@akzent`, Linienbreite 1 pt (Linien 2.5 pt), Textfarbe `#FFFFFF`, 14 pt (Folien ×1.6: Grösse mm und 20 pt) (`:665-673`).
- Farbe einstellbar: ja, Füllung, Linie, Textfarbe (Dialog «Form bearbeiten», `:772-856`). Farbwahl: 6 Neutrale `#FFFFFF #E4E2DF #A8A39E #6B6761 #3A3733 #000000` + 6 Akzente `#1F5F8B #3E7CB1 #2E7D6B #6B8E23 #5B4B8A #8A5A9A` (`:743-745`) plus 6 Designrollen `@akzent @flaeche @linie @text @ueberschrift @hintergrund` (`06-modell.js:167`), Kontrastprüfung WCAG (`:608-612`).
- Stil: Fläche + Kontur (Linienformen nur Kontur). Pfeilspitzen sind in Linienfarbe gefüllt (`art: 'spitze'`, `:89`).
- Nicht vorhanden (gelesen `62-formen.js:4`): Punkte der Form ziehen, Verlauf, Schatten, Text neben der Mitte. Kein Linienstil (gestrichelt) bei Formen: Feld `konturArt` gilt «nicht bei Formen» (`06c-kaskade.js:253`); `werte()` kennt nur Breite und Farbe (`62-formen.js:515-523`). Gestrichelt für Formen: **unklar**, aber im Code nicht gefunden.

---

## 2. Einfügbare Icons und Piktogramme

### 2.1 Symbol-Vorrat «Symbole und Bausteine» (Bestand B): 146
Datei: `src/js/58-vorrat.js:8` (eine Zeile JSON), Kopfkommentar `:2`. Quelle Lucide (gelesen `:2`). Gemessen (node): **146 Symbole in 18 Kategorien**.
- Stil: **Linie** (Strich, `fill="none" stroke=... stroke-width="2" stroke-linecap="round"`, `58-vorrat.js:14`).
- Farbe einstellbar: ja, 5 Neutrale (Schwarz `#000000`, Anthrazit `#2B2F36`, Grau `#6B7280`, Hellgrau `#A8AEB7`, Weiss `#FFFFFF`; `64-symbole.js:13`) + 6 Designfarben (Rollen). Rolle wird gemerkt, bei Designwechsel neu gezeichnet (`symbol.farbenNachfuehren`, `64-symbole.js:260`, `:302`).
- Im Dokument: **PNG** (mindestens 512 px, transparent), nicht Vektor (`64-symbole.js:3-5`, `:47-65`). Zusatzfeld `symbol = { v:1, name, farbe, rolle }`.

| Kategorie | Anzahl | Ids (Kurzname in Klammern = erstes Suchwort) |
|---|---|---|
| Daten | 9 | diagramm-balken, diagramm-linie, diagramm-kreis, organigramm, ablauf, prozent, liste-haken, liste-aufgaben, raster |
| Gefühle | 4 | gesicht-froh, gesicht-traurig, gesicht-neutral, gesicht-aerger |
| Gesundheit | 10 | herz, herzschlag, stethoskop, pille, spritze, thermometer, verband, schild, schild-haken, spital |
| Hände | 5 | hand, hand-herz, hand-hilfe, haendedruck, herz-haende |
| Kommunikation | 7 | sprechblase, sprechblasen, sprechblase-eckig, brief, telefon, handy, megafon |
| Lernen und Büro | 28 | buch, buch-offen, buecher, lesezeichen, stift, stift-linie, notizbuch, klemmbrett, klemmbrett-haken, datei, datei-text, ordner, idee, ziel, flagge, stern, pokal, medaille, abschluss, rucksack, klammer, verbindung, drucker, bild, kamera, mikrofon, lautsprecher, video |
| Natur | 7 | sonne, mond, wolke, regen, baum, blume, blatt |
| Orte und Verkehr | 5 | ort, karte, kompass, auto, velo |
| Personen | 10 | person, personen, person-rund, gruppe, kind, person-plus, person-haken, kontakt, zugang, fussspuren |
| Pfeile | 10 | pfeil-hoch, pfeil-runter, pfeil-austausch, pfeil-auf-ab, pfeil-kreis, pfeil-kurve, chevron-links, chevron-hoch, chevron-runter, sortieren |
| Rückmeldung | 2 | daumen-hoch, daumen-runter |
| Sicherheit | 3 | schloss, schloss-offen, schluessel |
| Spiel und Kreatives | 5 | puzzle, bausteine, palette, malpinsel, musik |
| Status | 10 | haken-doppelt, haken-kreis, kreuz-kreis, warndreieck, ausrufezeichen, frage-kreis, info, verbot, kreuz, minus |
| Wahrnehmung | 4 | auge, auge-zu, ohr, gehirn |
| Werkzeuge | 4 | einstellungen, regler, filter, teilen |
| Wohnen und Alltag | 16 | haus, haus-herz, schule, gebaeude, gebaeude-gross, bett, bad, dusche, kleidung, sofa, tuer, kochtopf, besteck, apfel, kuchen, tropfen |
| Zeit | 7 | kalender, kalender-tage, kalender-haken, sanduhr, wecker, glocke, verlauf |
| **Summe** | **146** | |


Zusätzlich im selben Vorrat: `LW.vorrat.designs` mit 7 Designs (Kupfer hell, Sand, Weiss klassisch, Lehmbraun, Walnuss, Rahmen dunkel, Nacht) (`58-vorrat.js:9`, gemessen), keine Symbole.

### 2.2 Oberflächen-Icons (Bestand D): nicht einfügbar
- `src/js/05-symbole.js`: 35 Lucide-Namen (`:11-47`, z. B. klemmbrett, bild, organigramm, diagramm-balken, stern, bausteine, ordner, video, verbindung, raster, palette, kompass, lesezeichen, brief, abschluss, stift-linie, haken-doppelt, buch-offen, auge, sanduhr, buch, lautsprecher, pfeil-austausch, sprechblase, verlauf, zugang, sortieren, notizbuch, stift, mikrofon, person-plus, flagge, drucker, schloss) + 35 eigene (`:48-84`, z. B. schere, einzug, aus-links, tabelle-stil, formen, formel, kasten, omega, textbaustein, beschriftung, master, folie-nummer, ausrichten, seite-quer, kopffuss, trennung, uebergang, animation, fussnote, feld, abc-haken, welle, globus, vergleich, lineal, abspielen, referent, folie-runter/-hoch, seite-runter/-hoch) = 70 (gemessen per grep-Zählung der Zeilen). Alle 24er-Kasten, Linie (`LW.glas.symbol(n, pfad, 24)`, `:85-86`). Liste exportiert als `LW.SYMBOLE_BAND` (`:87`).
- `src/rest/20-geruest.html:3-…`: 55 `<symbol id="s-…" viewBox="0 0 16 16">` (gemessen per `grep -c`), Linie, `currentColor`. Beispiele: s-bibliothek, s-editor, s-export, s-plus, s-papierkorb, s-pfeil-rechts, s-suche, s-schliessen.
- Weitere Oberflächen-Symbole werden per `LW.glas.symbol(...)` in anderen Dateien angelegt (z. B. `mat-figur` in `98b-material.js:53`); Gesamtzahl **unklar** (nicht gezählt).
- Die Namen aus 05-symbole.js überschneiden sich teils mit dem einfügbaren Vorrat (z. B. klemmbrett, stern), aber es sind getrennte Datensätze.

### 2.3 Material-Pakete (Bestand C): Icons, Piktogramme, Emojis, Figuren, Illustrationen, Muster
Reiter-Definition: `src/js/98b-material.js:34-45` (12 Reiter: fotos, illustrationen, icons, piktogramme, emojis, figuren, formen, schaubilder, diagramme, muster, farben, web). Der Reiter «formen» ist ein Anbieter, der den Bestand A zeigt (`62-formen.js:881-891`).
Verzeichnis wird von `bauen.py:25-26` aus `material-bau/verzeichnis/*.json` zu `material/verzeichnis.json` zusammengesetzt. **Im Worktree liegt `material/verzeichnis.json` nicht** (nicht eingecheckt, `git ls-files` leer); gelesen wurde `neu/material/verzeichnis.json` (Baustand, nicht eingecheckt, 39 Pakete). Pakete = Einträge dieser Datei, gemessen (python3 -I):

| Reiter | Paket (id) | art | Anzahl | viewBox | Lizenz |
|---|---|---|---|---|---|
| icons | eigene-icons | linie | 49 | 0 0 24 24 | eigenes Material |
| icons | eigene-logo | farbe | 1 | 0 0 100 100 | eigenes Material |
| icons | lucide | linie | 2124 | 0 0 24 24 | ISC |
| icons | healthicons-outline / -filled | flaeche | 776 / 776 | 0 0 48 48 | CC0 |
| icons | tabler-outline / tabler-filled | linie / flaeche | 5509 / 1054 | 0 0 24 24 | MIT |
| icons | phosphor-regular/-fill/-bold/-light/-thin/-duotone | flaeche | je 1512 | 0 0 256 256 | MIT |
| icons | bootstrap-icons | flaeche | 2078 | 0 0 16 16 | MIT |
| icons | heroicons-outline / -solid | linie / flaeche | 324 / 324 | 0 0 24 24 | MIT |
| icons | material-outlined / material-sharp | flaeche | 7890 / 7890 | 0 -960 960 960 | Apache-2.0 |
| icons | fontawesome | flaeche | 2163 | 0 0 512 512 | CC BY 4.0 (Icons) |
| piktogramme | mulberry | farbe | 3436 | 0 0 850.394 850.394 | CC BY-SA 4.0 |
| emojis | openmoji / fluent / twemoji | farbe | 4495 / 1595 / 1954 | 72 / 32 / 36 | CC BY-SA 4.0 / MIT / CC BY 4.0 |
| figuren | openpeeps | farbe | 93 | 0 0 240 324 | CC0 |
| figuren | opendoodles | farbe | 33 | 0 0 1024 768 | CC0 |
| figuren | humaaans | farbe | 5 | 0 0 1024 768 | CC0 |
| illustrationen | openclipart / kenney-brettspiel-symbole / -angaben / kenney-ui / kenney-emotes / kenney-formfiguren / naturalearth / bioicons / eigene-illustrationen | farbe/flaeche/bild | 623 / 255 / 96 / 82 / 48 / 1 / 249 / 1468 / 19 | verschieden | CC0, CC-BY (bioicons je Eintrag), Public Domain |
| muster | heropatterns / patternmonster / kenney-pattern-pack | kachel | 86 / 330 / 83 | 100 / 100 / 64 | CC-BY-4.0 / MIT / CC0 |
| fotos | eigene-fotos | bild | 159 | – | eigenes Material |

Summen je Reiter (gemessen, aus `anzahl`): icons 40030, piktogramme 3436, emojis 8044, figuren 131, illustrationen 2841, muster 499, fotos 159.
Die Zahlen sind `anzahl` aus dem Verzeichnis (nicht Eintrag für Eintrag nachgezählt); ob `neu/material/verzeichnis.json` dem veröffentlichten Stand entspricht: **unklar**. Die Dateien der Pakete liegen eingecheckt unter `material/*.json` (99 Einträge im Ordner, `ls`), z. B. `lucide.json`, `mulberry-01..10.json`, `openpeeps-01.json`.

Stil und Farbe (gelesen `98b-material.js:430-431`): `art` `linie`/`flaeche`/`kachel` = einfarbig, **Farbe einstellbar** (`farbbar`); `farbe` (mehrfarbig) und `bild` = **nicht färbbar**. Material-Icons werden beim Einfügen als **PNG** über die Leinwand gerastert (`98b-material.js:470-478`, Kante 1024, Figuren/Illustrationen 2048 `:34-38`); Bild trägt `obj.material = { v:1, paket, id, farbe }` (`:497`). Standardgrösse mm: Icons 20, Piktogramme 30, Emojis 20, Figuren 60, Illustrationen 80, Fotos 120 (`:34-45`).

**Figuren**: nur die 3 Pakete oben (131 Stück: openpeeps 93, opendoodles 33, humaaans 5), alle mehrfarbig, nicht färbbar. Reiter-Werkzeug für Figuren ist das Bild-Werkzeug (`:38`). Kenney-Formfiguren (1) liegen im Reiter Illustrationen (`neu/material/verzeichnis.json`, gemessen).

---

## 3. Objektformate / Schnellformate

**Es gibt keine mitgelieferten Objektformate und keine Schnellformate/Rahmenstil-Vorlagen mit festen Hex-Werten.** Gelesen:
- Objektformate sind vom Dokument angelegte Vorlagen: `doc.objektformate = { <id>: { id, name, art:'objekt'|'tabelle'|'zelle', basis, werte } }` (`06-modell.js:335`, Normierung `:365-374`, Anlegen `06c-kaskade.js:539-545`). Standard ist leer (`06c-kaskade.js:539`: `if (!doc.objektformate…) doc.objektformate = {}`).
- «Schnellformat» (ohne Beachtung der Gross-/Kleinschreibung) kommt in `src/js/14f-band-praesentation.js` nicht vor (gemessen per grep); ein früherer Treffer des Wortes «SCHNELL» in dieser Datei ist ein anderes Wort, Bedeutung **unklar**, nicht weiter verfolgt. Ein Schnellformat-Katalog ist **nicht gefunden**.
- Rahmenstil (`13c-rahmenstil.js`): Dialog «Rahmen gestalten» (Füllung, Kontur, Ecken, Deckkraft, Innenabstand, senkrecht, Bildlage) nur für Text- und Bildrahmen, **nicht für Formen** (`:6-7`, `brauchbar` `:17`); Konturart voll/gestrichelt/gepunktet (`:179`). Befehle `rahmen.gestalten`, `rahmen.stil-kopieren`, `rahmen.stil-einfuegen`, `rahmen.stil-entfernen` (`:311-314`). Keine Stil-Galerie.

Felder, die ein Objektformat setzen kann (`06c-kaskade.js:248-286`, `OF_FELDER`):
- **objekt** (9): fuellung (Farbe), konturFarbe (Farbe, bei Formen = Linie), konturBreite (0-30 pt), konturArt (voll/gestrichelt/gepunktet, nicht bei Formen), radius (0-100 mm, Text/Bild), deckkraft (0-1), innen (0-100 mm, nur Textrahmen), vertikal (oben/mitte/unten), einpassen (strecken/einpassen/fuellen).
- **tabelle** (11): stil (standard, gl=Begriffsspalte, up=Nummer und Ergebnis, fill=Ausfülltabelle, ampel=Ampeltabelle), kopf, kopfText, band, fuellung, linie, linienbreite (0-6 pt), nurWaagrecht, ausrichtung, senkrecht, innenV, innenH.
- **zelle** (9): fuellung, farbe, fett, ausrichtung, senkrecht, linie, linienbreite, innenV, innenH.
Farbwerte: `#RRGGBB`, `@rolle` oder `~ton` (`06-modell.js:~358 farbWert`, Prüfung `06c-kaskade.js:290`).
Befehle: `objektformat.neu/anwenden/bearbeiten/loesen/abweichungenLoeschen` (`13i-objektformate.js:94, 138, 245, 153, 170`). Anwendbar auf Text-, Bild- und Formrahmen (`:42`).
Hex-Werte von Schnellformaten: **entfällt** (keine vorhanden).

---

## 4. Sonderzeichen

`src/js/94-sonderzeichen.js:14-21` (Liste `DATEN`, Codepunkt + englischer Unicode-Name). Gemessen (node): **56 Zeichen in 6 Gruppen**.

| Gruppe | Anzahl | Zeichen |
|---|---|---|
| Anführungszeichen | 10 | « » ‹ › „ “ ” ‚ ‘ ’ |
| Pfeile | 10 | → ← ↑ ↓ ↔ ⇒ ⇐ ⇔ ↗ ↘ |
| Mathematik | 15 | × ÷ ± ≠ ≈ ≤ ≥ − · ° ∞ √ ∑ % ‰ |
| Brüche | 7 | ½ ⅓ ⅔ ¼ ¾ ⅕ ⅛ |
| Striche | 5 | – — ‑ (geschützter Bindestrich) (weicher Trennstrich) ‒ |
| Leerzeichen | 9 | geschützt, schmal geschützt, En/Em, Viertel, Zifferbreit, dünn, haar, Nullbreite |

Befehl `sonderzeichen.zeigen` (`:63`), Dialog mit Suche (Zeichen, Codepunkt, Unicode-Name englisch, Gruppe) und «Zuletzt benutzt» (max. 16, `:12`, `:41-51`). Einfügen als Text an der Schreibmarke (`execCommand insertText`, `:58`). Kein Emoji-/Symbolzeichen-Satz (z. B. ✓ ★ ☎) im Katalog (gelesen, nicht vorhanden).
Hinweis: «%» in Mathematik gezählt (Datenzeile 17, letzte Einträge `∑ % ‰`).

---

## 5. Datenformat: neue Form / neues Icon eintragen

### 5.1 Neue Form (Bestand A), alles in `src/js/62-formen.js`
1. **Eintrag in `FORMEN`** (`:15-64`), Format `['id', 'Name', 'Gruppe', Breite_mm, Höhe_mm]`, Beispiel `:28`: `['quadrat', 'Quadrat', 'Grundformen', 36, 36]`. Gruppe muss in `F.GRUPPEN` stehen (`:66`: Grundformen, Pfeile, Sprechblasen, Sterne und Zeichen, Ablauf, Klammern und Linien); eine neue Gruppe heisst auch dort eintragen.
2. **Geometrie registrieren** mit `reg('id', function (c) { return { d: <Pfad>, t: [u0, v0, u1, v1] | null }; })` (`:92`) oder mit mehreren Teilen `{ teile: [{ d, art: 'form'|'linie'|'spitze'|'detail', regel: 'evenodd' }], t }` (`:87-90`). Beispiel `:137`: `reg('dreieck-rechtwinklig', function (c) { return { d: c.pts([[0,0],[0,1],[1,1]]), t: [0.03, 0.5, 0.48, 0.97] }; });`.
   - **Koordinaten**: relativ, `u,v` 0..1 der Fläche (innerhalb halber Linienbreite). Hilfsfunktionen im Zeichenkasten `c`: `pts`, `M`, `L`, `A`, `AM`, `C`, `ell`, `pu(k)`, `pv(k)` (`:97-110`). Ausgabe in **mm** als SVG-Pfaddaten.
   - **viewBox**: `0 0 b h` in mm (`svgPfade`, `:530-533`, `preserveAspectRatio="none"`, `vector-effect: non-scaling-stroke`). Das Dokument skaliert also frei, Seitenverhältnis wird gestreckt.
   - `t` = Textfeld als Anteil oder `null` (kein Text).
3. **Offene Form (Linie/Klammer)**: Id in `OFFEN` (`:80-82`) eintragen.
4. **Suchwörter** in `WOERTER` (`:~620-641`, Format `'id': 'wort1 wort2'`, klein, ohne Umlaute), sonst nur Name/Gruppe/Id durchsuchbar (`suchtext` `:657`).
5. **PowerPoint**: nur Formen in `FORMEN`-Map von `42-export-pptx.js:720-723` (21 Ids) werden native PowerPoint-Formen; alle anderen gehen als PNG (`:947`). Eine neue Form ist ohne Eintrag dort immer ein Bild.
6. Verweis-Einträge (Bild bleibt altes Ziel): `VERWEISE` (`:68-74`).
Zusatz: Das Fenster «Material» zieht die Liste automatisch (`62-formen.js:884-890`, `haeufig` `:882`). Häufig-Liste (10): rechteck, rund-rechteck, ellipse, pfeil-rechts, linie, pfeil-linie, sprechblase, stern, dreieck, raute. Werkzeugleiste «Form zeichnen» hat nur 6 feste Optionen: rechteck, rund-rechteck, dreieck, ellipse, linie, pfeil-linie (`58-werkzeugleiste.js:110-117`).
Neue Quelldatei: in `src/REIHENFOLGE.json` eintragen (CLAUDE.md); für `62-formen.js` ist das schon der Fall (`src/REIHENFOLGE.json:207`, css `:72`).

### 5.2 Neues Symbol im Vorrat (Bestand B)
`src/js/58-vorrat.js:8`: Eintrag `{"name":"…","kategorie":"…","woerter":["Hauptwort","…"],"pfad":"<path d=\"…\" />…"}` in `V.symbole`. `pfad` = Innenleben eines `<svg viewBox="0 0 24 24">`, Linienstil (Strich, `currentColor` wird beim Zeichnen durch Hex ersetzt, `symbolSvg` `:11-15`: `fill="none" stroke=<farbe> stroke-width=2 stroke-linecap=round stroke-linejoin=round`). Die Datei ist laut Kopf «erzeugt aus /etappe4-vorrat, nicht von Hand ändern» (`:1`); die Generatordatei ist **unklar** (nicht im Worktree gefunden, nicht gesucht). Beispiel: `{"name":"person","kategorie":"Personen","woerter":["Person","Mensch","Profil"],"pfad":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /><circle cx=\"12\" cy=\"7\" r=\"4\" />"}`. Kategorien ergeben sich aus den Einträgen (`64-symbole.js:40-44`), nur linienbasierte 24er-Symbole passen (mehrfarbig geht nicht).

### 5.3 Neues Material-Icon/Piktogramm/Figur (Bestand C)
Vertrag in `MATERIAL-REGELN.md` (Abschnitt «Datenvertrag der Pakete»), gelesen:
- Verzeichnisstück `material-bau/verzeichnis/<name>.json` mit `{ id, name, reiter, art: linie|flaeche|farbe|bild|kachel, anzahl, vb, wurzel, teile:[{datei, anzahl}], index, sprache, lizenz, lizenzDatei, quelle, urheber, fassung, nennung, geprueft, beleg }`; `bauen.py:25-26` fügt sie zu `material/verzeichnis.json` zusammen.
- Teil-Datei `material/<paket>[-NN].json`: `{ "v":1, "paket":"…", "k":"Kategorie", "eintraege":[ { "id", "n", "w": "suchwörter", "k", "s": "<path …/>" } ] }`; `s` = Innenleben des SVG, `vb` nur bei Abweichung; Raster: `d`, `t`, `b`, `h`, `alt`. Pakete über 1,5 MB werden geteilt (je höchstens 3 MB) mit `material/<paket>.index.json`.
- SVG bereinigen (kein `<script>`, `foreignObject`, `on…`, fremde `href`). Lizenztext nach `material/lizenzen/<paket>.txt`.
- Einfügen immer als PNG (`98b-material.js:470-478`).

### 5.4 Neues Sonderzeichen
`94-sonderzeichen.js:14-21`: in der passenden Gruppe `[0xCODEPUNKT, 'UNICODE NAME']` anhängen; neue Gruppe = neue Zeile `['Name', [[…]]]`. Unsichtbare Gruppen/Zeichen in `UNSICHTBAR` (`:22`).

### 5.5 Neues Oberflächen-Icon (nur Oberfläche)
`05-symbole.js` Tabelle `LUCIDE` (`:11`) oder `EIGEN` (`:48`): `'name': '<path d="…"/>'`, viewBox 24 (Aufruf `LW.glas.symbol(n, pfad, 24)` `:85-86`); 16er-Symbole als `<symbol id="s-…" viewBox="0 0 16 16">` in `20-geruest.html`. Nicht ins Dokument einfügbar.

---

## 6. Wo im Menü/Band, Export

### Befehle (`LW.befehl(id, …)`)
| Funktion | Befehl-id | Datei:Zeile |
|---|---|---|
| Form einfügen (Galerie oder arg = Formname) | `form.einfuegen` (Funktions-Taste `P7`) | `62-formen.js:864-867`, `:877` |
| Form bearbeiten (Dialog Text/Farben/Linie) | `form.eigenschaften`, Doppelklick, Kontextmenü «Form bearbeiten …» | `62-formen.js:868-876`; Band `14e-band-kontext.js:81` (Kürzel `FB`) |
| Symbol einfügen/ändern | `symbol.einfuegen`, `symbol.aendern` (versteckt), `symbol.farbenNachfuehren` | `64-symbole.js:254-260` |
| Symbole und Bausteine zeigen | `symbole.zeigen` (Funktion `P13`) | `64-symbole.js:261`, `:303` |
| Sonderzeichen | `sonderzeichen.zeigen` (Kürzel `U`) | `94-sonderzeichen.js:63`; Band `14-band.js:208`, `14c-band-daten.js:420`, `14f-band-praesentation.js:523` |
| Rahmen gestalten und Stil kopieren | `rahmen.gestalten` (`RG`/`RS`), `rahmen.stil-kopieren`, `-einfuegen`, `-entfernen` | `13c-rahmenstil.js:311-314`; Band `14e-band-kontext.js:82, 209`, `14f-band-praesentation.js:474`; Kontextmenü `13-objekte.js:1098-1099` |
| Objekt-/Tabellen-/Zellenformat | `objektformat.neu/anwenden/bearbeiten/loesen/abweichungenLoeschen` | `13i-objektformate.js`; Band `14c-band-daten.js:206, 523-525` |

### Band und Fenster «Material»
- Band «Einfügen» (`14-band.js:~202-207`): `F('P7','Formen','formen', …, {material:'formen'})` (`:205`), `F('P13','Symbole','stern', …, {material:'icons'})` (`:207`), `F('P12','Bilder','bild',…{material:'fotos'})` (`:205`), `B('sonderzeichen.zeigen','Sonderzeichen','omega')` (`:208`). Eine «Funktion» (F) mit `material:` öffnet das Fenster «Material» auf dem Reiter (`98b-material.js:34-45`, Reiterliste); Reiter: Fotos, Illustrationen, Icons, Piktogramme, Emojis, Figuren, Formen, Schaubilder, Diagramme, Muster, Farben, Im Web suchen. Genaue Anzeige im Browser: **ungeprüft**.
- Werkzeugleiste links: Gruppe «Form zeichnen» mit 6 Optionen und Eintrag «Alle Formen …» (`58-werkzeugleiste.js:110-117, 140, 290-310`).
- Befehlsfeld (Suche): `18-befehlsfeld.js:105, 146-150`: alle Formen einzeln über `form.einfuegen`.
- Darüberfahren über einen Material-Knopf zeigt 10 häufige Einträge (MATERIAL-REGELN.md, gelesen).

### Export (nur gelesen, nicht erprobt)
- **PDF** (`40-export-pdf.js`): Formen, freie Bilder und Symbole kommen als **Bild** (PNG) über `LW.objekte.alsPng` (`:7`, `:1518`; ppmm 12). Formen werden über `male()` (Path2D) gezeichnet (`62-formen.js:582-597`). Vektor im PDF: **nein** (nach Kommentar `:7`); Ausnahme unklar.
- **Word** (`45-export-word.js`): Form wird ebenfalls über `alsPng` als Bild eingesetzt (`:1303`), Spiegeln über `transformation.flip` (`:1330`). Keine Word-Formen.
- **PowerPoint** (`42-export-pptx.js`): nur 21 Ids sind **echte PowerPoint-Formen** (rect, roundRect, ellipse, triangle, diamond, pentagon, hexagon, star5, Pfeile, wedgeRoundRectCallout, plus, heart, cloud, trapezoid, parallelogram, line; `:720-723`, `:794-…`, `:947`). Die übrigen 75 neuen Formen gehen als **PNG-Bild** (`:947`, Kommentar «neue Formen ohne PowerPoint-Gegenstück gehen als Bild»). `kreuz` wird auf PowerPoint `plus` abgebildet (`:722`), `pfeil-linie` auf `line` (**ob mit Pfeilspitze: unklar**).
- Symbole (B) und Material (C): PNG-Bild mit Zusatzfeld; im Export gewöhnliches Bild (`64-symbole.js:2-3`). Farbfolge nach Export weg (nicht mehr färbbar in Word/PowerPoint).
- Sonderzeichen: reiner Text, folgt dem normalen Textexport.

---

## 7. Grenzen (gelesen oder gemessen)

1. **Formen**: nur Fläche/Kontur in einer Farbe; kein Verlauf, kein Schatten, keine Punkte-Bearbeitung, Text nur in der Mitte (`62-formen.js:4`). Kein Linienstil (gestrichelt) für Formen (`06c-kaskade.js:253`); Pfeilspitzen bei Linien feste Form (`linie-zwei-pfeile`, `pfeil-linie`), keine Wahl von Anfang/Ende (nicht gefunden, **vermutet**).
2. **Seitenverhältnis frei**: Formen werden gestreckt (`preserveAspectRatio="none"`), Kreise und Quadrate nur über eigene Formen (`kreis`, `quadrat`) mit fester Geometrie; Formen sind über 4 Grenzen dehnbar.
3. **Formen-Katalog hat keine Figuren/Piktogramme**: Formen sind rein geometrisch. Figuren (131) kommen nur aus Material-Paketen und sind mehrfarbig, nicht umfärbbar.
4. **Symbole (B)**: nur 146, nur Linie, 24er-Raster, im Dokument PNG (nicht Vektor, nicht per Hand editierbar, nur Farbe/Grösse). Strichstärke nicht wählbar (feste 2, `symbolSvg` Parameter `strich` nur intern 2: `64-symbole.js:50`).
5. **Material-Icons (C)**: werden immer gerastert (PNG); mehrfarbige (farbe/bild) nicht umfärbbar; Paket-Dateien sind eingecheckt, das Verzeichnis `material/verzeichnis.json` entsteht beim Bauen (`bauen.py`). Im Worktree fehlt `material/verzeichnis.json` (nur `neu/` hat sie).
6. **Objektformate**: keine mitgelieferten Formate/Schnellformate; nichts für Formen mit Linienart; Rahmenstil-Dialog gilt nur für Text- und Bildrahmen.
7. **Sonderzeichen**: nur 56 Zeichen in 6 Gruppen, kein Emoji-/Symbolbereich (✓ ★ ☎ …), keine Währungszeichen, kein Griechisch (nur «∑»), kein ©/®/™ (im Katalog nicht gefunden, gemessen über die Liste).
8. **PowerPoint**: 75 von 96 Formen werden als Bild exportiert und sind dort nicht mehr als Form bearbeitbar; PDF/Word: Bild.
9. Nicht geprüft: Aussehen im Browser, Reihenfolge im Band, ob alle Gruppen in der Galerie sichtbar sind, tatsächliche Exportergebnisse. Alles obige ist Lesen und Zählen, kein Browsertest.
10. «Oberflächen-Icons» und «einfügbare Icons» getrennt führen: die 146 Vorrats-Symbole und die 70+55 Oberflächen-Symbole sind verschiedene Listen.

## Korrekturen und Unsicherheiten
- Abschnitt 2.1: im Kopf von 58-vorrat.js steht «146 Symbole»; gemessen sind es 146 in **18** Kategorien (nicht 16).
- Quelle der Anzahl `kenney-formfiguren` (1) und aller Materialzahlen: `anzahl` im Verzeichnis, nicht nachgezählt.
- Zeilennummern für `WOERTER` (`:~620-641`), Bandzeilen (`~202-207`) und `farbWert` (`06-modell.js ~358`) sind ungefähr; die Zeilen mit «:~» wurden nicht einzeln nachgeprüft.
- `src/REIHENFOLGE.json`: Zeilen 72 (91-formen.css), 108 (05-symbole.js), 130 (13i-objektformate.js), 192 (58-vorrat.js), 207 (62-formen.js), 209 (64-symbole.js), 248 (94-sonderzeichen.js) (gelesen per grep).

---

### Bestand 05: Diagramme, Schaubilder, Mermaid, Formeln

Stand: Worktree `wt-vorschau` (HEAD 63c41fd). Alle Angaben **gelesen** (Code), nichts im Browser geprüft. Pfade relativ zu `src/`. «unklar» = aus dem Code nicht eindeutig.

## 0. Gemeinsames Grundprinzip (gelesen)
- Diagramm, Schaubild, Mermaid und Formel sind im Dokument ein **Bildblock** (`typ 'bild'`, `medienId` = fertiges PNG) mit einem Zusatzfeld (`diagramm`, `schaubild`, `mermaid`, `formel`), das die Quelldaten trägt: js/83-grafik.js:1-5, js/84-diagramme.js:3, js/65-schaubild.js:2, js/84b-mermaid.js:4, js/85-formeln.js:3.
- Zum Bearbeiten wird aus den Daten neu gezeichnet (js/83-grafik.js:5). Doppelklick öffnet den Dialog (js/83-grafik.js:143-151), Rechtsklick bietet «… bearbeiten» und «… löschen» (js/83-grafik.js:152-162).
- Alle vier sind **Rastergrafiken (PNG)**, keine Vektoren, keine Einzelformen im Dokument.

## 1. Diagrammtypen aus Zahlen (js/84-diagramme.js, Chart.js 4.6.2)
Bibliothek `lib/chart.umd.min.js`, erst beim ersten Diagramm geladen (js/84-diagramme.js:2, :165-171). Liste ARTEN: js/84-diagramme.js:13-40. 13 Arten:

| id | Name | Z. | Besonderheit (gelesen) |
|---|---|---|---|
| saeulen | Säulen | 14 | |
| stapelsaeulen | Säulen gestapelt | 16 | gestapelt (Z. 52) |
| balken | Balken (liegend) | 18 | `indexAxis y` (Z. 53, 268) |
| stapelbalken | Balken gestapelt | 20 | |
| linien | Linien | 22 | Chart-Typ line (Z. 178) |
| flaeche | Fläche | 24 | line mit fill origin (Z. 193) |
| kombi | Säulen und Linie | 26 | letzte Zahlenspalte = Linie, übrige Säulen; min. 2 Spalten (Z. 104, 190) |
| kreis | Kreis | 28 | nur erste Zahlenspalte, keine negativen Werte (Z. 98-102) |
| ring | Ring | 30 | wie Kreis (doughnut) |
| polar | Polarfläche | 32 | wie Kreis (polarArea) |
| netz | Netz (Radar) | 34 | min. 3 Zeilen (Z. 103) |
| punkte | Punkte (Streuung) | 36 | linke Spalte = Zahl (x) (Z. 105-110) |
| blasen | Blasen | 38 | 3 Zahlenspalten: x, y, Grösse (Z. 111-120) |

**Optionen** (Datenfeld `diagramm` = `{ v:1, art, titel, kategorien[], reihen[{name, werte[], farbe?}], legende, werte, achseX, achseY, altAuto }`, js/84-diagramme.js:3, :86-90):
- Titel (max. 160 Zeichen), Legende ein/aus (Standard ein), «Zahlen ins Diagramm schreiben» (`werte`), Achsenbeschriftung unten/links (nicht bei rund/netz: Z. 55, 456), Breite in mm (min. 30), Alternativtext (Auto aus Daten oder von Hand): Dialog Z. 374-382, 495-510.
- Farbe je Reihe: Auswahl «automatisch / Akzent / Fläche / Linie / Text / Überschrift» (FARBWAHL Z. 42, Feld Z. 401-407). Bei Kreis, Ring, Polar, Blasen verborgen (Z. 410, 414).
- Grenzen: max. 20 Zeilen, max. 6 Zahlenspalten (Z. 44). Name je Reihe/Zeile max. 80 Zeichen (Z. 76, 81).
- Zahlen aus Excel einfügbar (paste-Handler Z. 468-481); Start aus Tabelle an der Schreibmarke (Z. 363-368, `ausTabelle` Z. 310).
- Seitenverhältnis fest: Höhe/Breite V = 0.6 (Z. 44). Zeichnung immer auf weissem Grund (Z. 213; js/68-designs.js:5).
- Schrift Inter, Zahlenformat de-CH (Z. 70, 267).

**Farbpalette (Hex)** FARBEN, js/84-diagramme.js:45-47 (Okabe-Ito plus Kupferbraun): `#0072B2 #E69F00 #009E73 #8F3E2E #CC79A7 #56B4E9 #4C3826 #F0E442`. Text `#2C100E`, Gitterlinie `#D9CDBD` (Z. 48). Flächen: Reihenfarbe + Alpha `59` (Z. 191), Netz `33` (Z. 196), Blasen `B3` (Z. 210). Bei Kreis/Ring/Polar/Blasen bekommt jedes Stück die Farbe k mod 8 (Z. 189, 210). Reihenfarbe aus Designrolle (`@akzent` usw.) wird über `LW.farbe` aufgelöst (Z. 174-177). Standardwerte der Rollen: Akzent `#9A4A22`, Fläche `#F3E9E1`, Linie `#8A6F63`, Text/Überschrift `#2C100E`, Hintergrund `#FFFFFF` (js/06-modell.js:166). Designs ersetzen die Palette bewusst nicht (js/68-designs.js:5).

**Bewusst nicht drin** (Dateikopf js/84-diagramme.js:8): zweite Achse, im Export bearbeitbare (echte) Diagramme.
Weitere gelesene Lücken: keine Trendlinie, keine Fehlerbalken, kein Wasserfall/Trichter/Gauge/Histogramm/Boxplot/Heatmap/Gantt in diesem Modul (nicht in ARTEN). Kein 3D. Keine frei einstellbare Achsenskala (Min/Max), keine Zahlenformate, keine Datenbeschriftung ausser Wert (`werte`): im Dialog nicht vorhanden (Z. 374-382) — **gelesen: nicht vorhanden**.

## 2. Schaubild-Layouts (js/65-schaubild.js, selbst gezeichnet auf Canvas, ohne Bibliothek)
ARTEN: js/65-schaubild.js:15-43. **12 Layouts**, max. **12 Elemente** (MAX Z. 14; Meldung Z. 115). Eingabe als Text, eine Zeile je Element, Einrückung mit 2 Leerzeichen (Z. 48-51).

| id | Name | Z. | Elemente / Eingabe | Regel (gelesen) |
|---|---|---|---|---|
| liste | Liste | 16 | 1-12 Zeilen | Anordnung untereinander oder nebeneinander (`richtung`, Z. 55, 264) |
| ablauf | Ablauf | 18 | min. 2 | Pfeile, bricht in Zeilen um (Z. 274-278) |
| kreislauf | Kreislauf | 20 | min. 3 | Ellipse mit Pfeilen (Z. 279-308) |
| pyramide | Pyramide | 22 | min. 2 | erste Zeile = Spitze (Z. 310) |
| aufbau | Aufbau (Hierarchie/Organigramm) | 24 | Baum, bis 3 Ebenen | Einrückung (Z. 59-74); Fehler bei 4. Ebene |
| gegenueberstellung | Gegenüberstellung | 26 | genau 2 Titel + Punkte | Z. 86-90 |
| zeitstrahl | Zeitstrahl | 28 | min. 2, «Zeit \| Text» | Z. 108-110 |
| matrix | Matrix 2 × 2 | 30 | genau 4 Titel + Punkte | Z. 91-95 |
| trichter | Trichter | 33 | min. 2 | wie Pyramide umgekehrt (Z. 502) |
| stufen | Stufen | 35 | min. 2 | Treppe aufsteigend (Z. 393) |
| venn | Venn (Mengen) | 37 | 2 oder 3 Kreise + 1 Mitte-Zeile | Z. 97-107 |
| strahlen | Mittelpunkt mit Strahlen | 40 | min. 3 (Mitte + 2) | Z. 126 |

**Stile/Farben** (`farben()` Z. 178-184): nur **zwei Farbweisen**, Feld `farbweise`: `gefuellt` («Akzentfarbe gefüllt») oder `hell` («Hell mit Linie»), Dialog Z. 596. Farben stammen aus dem Design des Dokuments: Akzent (Vorgabe `#9A4A22`), Fläche (`#F3E9E1`), Text (`#2C100E`) (Z. 179). Schriftfarbe automatisch nach Kontrast (≥ 4,5), sonst `#FFFFFF` oder `#1A1A1A` (Z. 169-172). Weitere feste Werte: Weiss `#FFFFFF` im hellen Stil als Körperfläche (Z. 181), Zeitstrahlpunkte mit weissem Rand (Z. 486). Venn mischt Fläche/Akzent mit Weiss (Alpha 0,75 hell / 0,35 gefüllt, Z. 408-409). **Keine Mehrfarbigkeit pro Element, keine Farbwahl je Kasten.**
Weitere Eigenschaften: Schrift Inter 500/600 (Z. 188), Schriftgrösse passt sich an (Folie: Basis 5,6 mm, sonst 4,2 mm; Z. 491-492), Breite 40-300 mm (Z. 14), Farben werden nach Designwechsel automatisch nachgeführt (Z. 716-739, Befehl `schaubild.farbenNachfuehren` Z. 757, Ereignis `design-geaendert` Z. 758).
Nicht vorhanden (gelesen, Liste ARTEN): Zyklus mit Pfeilen als Ringsegmente, Chevron-/Pfeil-Prozess, Hierarchie mit Bildern, Beziehungs-/Netz-Diagramm, Fischgräte (nur über Mermaid), SWOT-Vorlage (nur über Matrix 2×2), Zielscheibe/konzentrische Kreise, Puzzle, Balancedarstellung. Icons oder Bilder in Elementen: nein.

## 3. Mermaid (js/84b-mermaid.js, Mermaid 11.17.2)
- Bibliothek `lib/mermaid.min.js` «lädt nichts nach» (Z. 2), `securityLevel 'strict'`, keine HTML-Beschriftungen, keine Klicks/Links (Z. 6-8, 161). Init-Einstellungen aus dem Text dürfen Sicherheit/Farben/Schrift nicht ändern (Liste `secure`, Z. 164).
- **17 Vorlagen** (VORLAGEN Z. 33-101): fluss (flowchart), entscheidung (flowchart), mindmap, zeitstrahl (timeline), sequenz (sequenceDiagram), zustaende (stateDiagram-v2), gantt, baum (Organigramm via flowchart), kreis (pie), quadranten (quadrantChart), reise (journey), venn (venn-beta), ursachen (ishikawa), aufgaben (kanban), saeulen (xychart-beta), netz (radar-beta), flaechen (treemap-beta).
- Zusätzlich: **freier Text** erlaubt, Art `eigen` (Z. 119, 356). Die Einstellung kennt weitere Arten (config Z. 169-172: class, er, sankey, block, requirement, architecture, packet, gitGraph, c4); ob sie in der gebündelten Datei laufen: **unklar** (nicht im Browser geprüft). Vorlage fehlt für sie.
- Farben aus Design (`@akzent`, `@flaeche`, `@text`, `@linie` via `farbenVon` Z. 212-214). Stückfarben STUECKE Z. 29: `#0072B2 #C17A00 #00896A #8F3E2E #A8578C #3E8FC4 #4C3826 #6B7A1E #7A5AA6 #B0472F #2F6F6F`; erste Stückfarbe = Akzent (Z. 149). Abschnittsfarben: Abstufungen von Akzent/Fläche/Linie (Z. 152).
- **Offline?** Gelesen: Die Datei wird über `LW.ladeSkript` geholt (Z. 298; js/00-kern.js:708). Dort gilt: zuerst eingebettet (js/01-lib-eingebettet.js), sonst `<script src="lib/mermaid.min.js">` (js/00-kern.js:716-722), also eine **Nebendatei**, kein fremder Server. Im gebauten `neu/index.html` sind nur fontkit, jszip, pdf-lib, pptxgen eingebettet (**gemessen per grep** auf `data-url`), Chart.js, Mermaid und MathJax liegen als `neu/lib/*.js` daneben. Folge: offline lauffähig, solange der Ordner `lib/` neben der HTML-Datei liegt. Als Einzeldatei (z. B. Artifact) **unklar**/vermutlich nicht verfügbar.
- Fehlermeldungen auf Deutsch (Z. 177-190). Alternativtext aus Text (Z. 196 ff.). Nach Designwechsel **keine** Nachführung der Farben (Z. 10, anders als Schaubild).

## 4. Formeln (js/85-formeln.js, MathJax 4.1.3)
- Eingabe in LaTeX, Vorschau, Schriftgrösse 9-48 pt (GROESSEN Z. 9, `pt` 6-96 Z. 120), max. 2000 Zeichen (Z. 76). Ausgabe als PNG mit weissem Rand (Z. 93-116). Formel ist ein **Block** (eigene Zeile), **nicht** mitten im Satz (Z. 5).
- 22 Bausteinknöpfe (BAUSTEINE Z. 14-20): Bruch, Hochzahl, Index, Wurzel, 3. Wurzel, Mal-Punkt, Mal-Kreuz, Geteilt, Plus-Minus, ≠, ≤, ≥, ≈, π, %, °, →, Klammern, Summe, Durchschnitt, Wort, Abstand.
- Eingebaute MathJax-Zusätze (Z. 12-13): Schriften latin, double-struck, calligraphic, script, fraktur, sans-serif, monospace, symbols, arrows, shapes, accents u. a.; TeX-Pakete enclose, cancel, color, boldsymbol, gensymb, units, textcomp, bbox, upgreek, **mhchem (chemische Formeln)**. Anderes wird abgelehnt (Z. 47).
- Nichts aus dem Netz (Z. 4). Nicht drin: Formel in der Zeile, echte Word-Formel im Export, Formelnummern (Z. 5). Ein Zeichen ausserhalb der eingebauten Schrift erzeugt Fehlermeldung (Z. 88).
- Farbe immer Schwarz `#000000` (Z. 101-102).

## 5. Datenformat: neuen Typ / Layout / Palette eintragen
- **Neuer Diagrammtyp (Zahlen):** Objekt in `ARTEN` ergänzen, js/84-diagramme.js:13-40, z. B. `{ id:'x', name:'…', wort:'…', woerter:'…', icon:'<path …/>' }` (icon viewBox 0 0 40 28). Danach Chart.js-Typ in `TYP` (Z. 178) und ggf. Sonderzweige in `zeichne` (Z. 180 ff.) und `mangel` (Z. 93). Taucht automatisch im Dialog (Z. 374) und im Material-Fenster (Z. 578) auf. Neue Datei: in `REIHENFOLGE.json` eintragen (CLAUDE.md).
- **Neues Schaubild-Layout:** Objekt in `ARTEN` js/65-schaubild.js:15-43 (`id, name, wort, woerter, tipp, beispiel, icon`), dazu `planXxx(d, st, B, c)` (liefert `{ shapes, H, hinw }`), Zweig in `plane()` js/65-schaubild.js:494-506, ggf. Regel in `mangel()` Z. 112 und Satz in `altText()` Z. 135. Formtypen im Zeichner: `box`, `poly`, `text`, `kreis`, `linie`, `pfeil` (Z. 523-557).
- **Neue Palette:** Diagramm: `FARBEN` js/84-diagramme.js:47 ändern oder zur Laufzeit `LW.diagramme.setzeFarben(['#RRGGBB', …])` (Z. 597; wird von Designs absichtlich nicht aufgerufen). Schaubild: keine Palette, nur Rollen des Dokument-Designs (js/65-schaubild.js:178-184; Rollen js/06-modell.js:166-168). Mermaid: `STUECKE` js/84b-mermaid.js:29 und `einstellung()` Z. 124-174.
- **Neue Mermaid-Vorlage:** Objekt in `VORLAGEN` js/84b-mermaid.js:33-101 (`id, name, typ, wort, woerter, tipp, text, icon`); `typ` = erstes Wort des Mermaid-Textes (Z. 106-113).
- **Neue Formel-Bausteine:** `BAUSTEINE` js/85-formeln.js:14-20, Form `{ t:'Knopftext', s:'\\frac{a}{b}', n:'Name' }`.
- Material-Fenster: Reiter anmelden mit `LW.material.anbieter(id, {name, symbol, liste, vorschau, einfuegen, haeufig})` (js/84-diagramme.js:575-591, js/65-schaubild.js:762-773); Vertrag in `MATERIAL-REGELN.md`. «Häufig»-Listen: Diagramm js/84-diagramme.js:589, Schaubild js/65-schaubild.js:772.
- Gespeicherte Form: Diagramm `{v:1, art, titel, kategorien, reihen[{name,werte,farbe?}], legende, werte, achseX, achseY, altAuto}`; Schaubild `{v:1, art, zeilen[], farbweise, richtung, farbstand, altAuto}` (js/65-schaubild.js:55); Mermaid `{v:1, art, text, altAuto}` (js/84b-mermaid.js:356); Formel `{v:1, latex, pt, altAuto}` (js/85-formeln.js:121). `ordne()` prüft jeweils beim Laden (nie ungeprüft übernehmen: js/84-diagramme.js:73).

## 6. Menü, Befehle, Bearbeitbarkeit, Export
**Befehls-ids** (gelesen):
- `diagramm.einfuegen` (Funktion W33; js/84-diagramme.js:551), `diagramm.bearbeiten` (versteckt, Z. 557)
- `schaubild.einfuegen` (W32 und P9; js/65-schaubild.js:746, 759-760), `schaubild.bearbeiten` (Z. 752), `schaubild.farbenNachfuehren` (Z. 757)
- `mermaid.einfuegen`, `mermaid.bearbeiten` (js/84b-mermaid.js:504, 513), keine eigene Funktions-id, Zugang über den Reiter «Diagramme»
- `formel.einfuegen` (W34; js/85-formeln.js:219), `formel.bearbeiten` (Z. 224)

**Menü/Band:**
- Reiter «Einfügen»: Knöpfe «SmartArt» (W32, öffnet Material «schaubilder»), «Diagramme» (W33, Material «diagramme»), «Formeln» (W34): js/14-band.js:206-207. Weitere Zeile in der Dokumentansicht: Gruppe «Symbole» mit Knopf «Formel» (Taste E): js/14c-band-daten.js:419; Präsentation: js/14f-band-praesentation.js:522.
- Material-Fenster: Reiter «Schaubilder» und «Diagramme» (js/14-band.js:214, js/98b-material.js:40-41, js/58-werkzeugleiste.js:156). Reiter «Diagramme» enthält 13 «Aus Zahlen» plus 17 «Aus Text» (js/84-diagramme.js:577-580).
- Werkzeugleiste links (M21/E11) für W32/W33: js/14c-band-daten.js:783-784.

**Bearbeitbar nach dem Einfügen:** ja, für alle vier. Doppelklick oder Rechtsklick «… bearbeiten …» öffnet den Dialog mit den gespeicherten Daten (js/83-grafik.js:143-162); «Übernehmen» zeichnet neu und ersetzt das Bild (js/84-diagramme.js:533, js/65-schaubild.js:701). Nicht inline im Bild editierbar; keine einzelnen Formen anklick-/verschiebbar.

**Export** (nur Gelesenes):
- Kopf-Kommentare: «PDF, Word und PowerPoint gehen ohne Änderung: Sie sehen ein Bild mit Alternativtext» (js/84b-mermaid.js:5, js/83-grafik.js:3-4). In den Export-Dateien js/40-export-pdf.js, 42-export-pptx.js, 45-export-word.js gibt es **keine** Sonderbehandlung (grep nach schaubild/diagramm/mermaid/formel: keine Treffer). Also PNG-Bild in allen drei.
- Hinweistexte in der Bandzuordnung: W32 «im Export als Formen», W33 «in Word als Bild», W34 «im Export als Bild» (js/14-band.js:21-22). **Widerspruch:** W32 «als Formen» passt nicht zum Code (Schaubild = PNG, js/65-schaubild.js:2). Massgeblich vermutlich der Code; nicht im Export geprüft.
- Bearbeitbare Diagramme/Formeln in Word/PowerPoint: ausdrücklich nicht (js/84-diagramme.js:8, js/85-formeln.js:5).
- Import: Word-Diagramme, SmartArt (`<c:chart>`, `<dgm:relIds>`) und Formeln (`<m:oMath>`) werden beim Import nicht übernommen, es erscheint ein Hinweis «fehlen» (js/44-import-word.js:607-608, 1284-1285). PPTX-Import: kein Treffer in js/46-import-pptx.js (unklar).
- Alternativtext wird automatisch gebildet (alle vier Module), max. ca. 250 Zeichen.

## 7. Grenzen (zusammengefasst)
- Alles Raster (PNG): kein Vektor, nicht in Word/PowerPoint als Diagramm/SmartArt/Formel bearbeitbar.
- Diagramme: 13 Arten; max. 20 Zeilen × 6 Zahlenspalten; feste Proportion 0,6; immer weisser Hintergrund; feste Palette (8 Farben), nicht ans Design gebunden ausser Reihenfarbe über Rollen; keine zweite Achse, keine Skalen-/Zahlenformat-Einstellung; keine Daten-Verknüpfung (Zahlen kopiert, nicht live) — Letzteres **gelesen**: Tabellenzahlen werden nur beim Öffnen übernommen (Z. 363-368).
- Schaubilder: 12 Layouts, max. 12 Elemente, reiner Text je Element (keine Bilder/Icons, keine Einzelfarben), 2 Farbweisen; Aufbau max. 3 Ebenen; Matrix genau 4, Gegenüberstellung genau 2, Venn 2-3 Kreise.
- Mermaid: Vorlagen sprachlich auf Kita/Betreuung zugeschnitten (Beispieltexte), keine Klick-Links, keine eigenen Farben über `init`, keine Nachführung bei Designwechsel; Bibliothek liegt als Nebendatei `lib/mermaid.min.js`.
- Formeln: nur eigene Zeile, nur Schwarz, Zeichen ausserhalb der eingebauten Schrift abgelehnt, keine Nummerierung.
- Bibliotheken (Chart.js, Mermaid, MathJax) sind im Build nicht in die HTML eingebettet (neu/index.html: nur 4 Libs, gemessen), nur Nebendateien in `neu/lib/`: Verhalten als einzelne Datei unklar.

---

### Bestand: Tabellen, Ausfüllfelder, Material/Bilder

Stand: Worktree `/tmp/claude-0/-home-user-lernwerkzeug/74c18dec-35a4-5bf2-8824-b291d4dd57ff/scratchpad/wt-vorschau`, Stand Commit 63c41fd.
Kennzeichnung: **gelesen** = im Code/in der Datei gesehen; **gemessen** = per Befehl ausgezählt (kein Browser-Test); **unklar** = nicht festgestellt.
Pfade relativ zum Worktree. Nichts davon im Browser geprüft.

---

## 1. Tabellen

### 1.1 Tabellenstile (fest eingebaut, 5 Stück) – gelesen
Liste: `src/js/30-tabellen.js:418-421` (`STILE`). Wahl pro Tabelle über Befehl `tabelle.stil` (`30-tabellen.js:556-567`, Menü mit Namen, Argument = id). Modell: `block.stil` ('gl'|'up'|'fill'|'ampel'; «standard» = Schlüssel fehlt) (`30-tabellen.js:416-417`, `stilVon` 431-435).

| id | Name | Aussehen (gelesen aus `zellStilBasis` 30-tabellen.js:444-461 und CSS 40-seite.css:62-77) |
|---|---|---|
| standard | Standardtabelle | Rand 0.5pt `#8C6542`, Text `#2C100E`, 10pt, Zellabstand 1.5×2 mm, Kopfzelle (th) fett auf `#EFE6D8` (40-seite.css:62-64) |
| gl | Begriffsspalte | erste Spalte (nicht Kopfzeile) fett + Fläche `--flaeche-erhoeht` (Ersatz `EBE1D4`, 30-tabellen.js:448-449; Papierwert `#EBE1D4` laut 00-werte.css:129) |
| up | Nummer und Ergebnis | erste und letzte Spalte zentriert, ausser Kopf fett; erste Spalte mit Fläche `EBE1D4` (30-tabellen.js:450-454) |
| fill | Ausfülltabelle | Zeilen unter Kopf mindestens 10 mm hoch (`FILL_MIN_MM`, 429, 455); erste Spalte Fläche `EBE1D4`, übrige Zellen gestrichelter Rand (40-seite.css:70-71) |
| ampel | Ampeltabelle | erste Zelle je Zeile mit Ampelfarbe + Marke (Formzeichen + Text) |

Ampelfarben (`AMPEL`, 30-tabellen.js:422-427; Werte der CSS-Variablen 00-werte.css:62; Ersatz-Hex im Code):

| Code | Marke | Text | Variable | Hex |
|---|---|---|---|---|
| gr | ● | Erreicht | --mk-gruen | `A9E5A0` |
| ge | ▲ | Fast erreicht | --mk-gelb | `FFE066` |
| or | ◆ | Noch offen | --mk-orange | `FFC078` |
| ro | ■ | Nicht erreicht | --mk-rosa | `F8B3D1` |

Setzen: Befehl `tabelle.ampel` (`30-tabellen.js:589-600`), speichert `zeilen[r][0].ampel`; nur bei Stil «ampel» und unter der Kopfzeile (568-588). Marke ist im Editor CSS-`::before` (40-seite.css:76), sonst echter Span (30-tabellen.js:527).

### 1.2 Tabellenformate / Zellenformate (selbst anlegbar, keine eingebauten) – gelesen
- Modell: `doc.objektformate[id] = { id, name, art: 'objekt'|'tabelle'|'zelle', basis, werte }` (`src/js/06-modell.js:335`, `06c-kaskade.js:233`). Anwendung: `block.format` (Tabelle), `zelle.format`, eigene Abweichungen `block.abw` / `zelle.abw`.
- Mitgelieferte Tabellenformate: **keine** (Leertext «Noch kein Tabellenformat …», `13i-objektformate.js:280`). «Tabellenformatvorlage» als Wort kommt im Quellcode nicht vor (grep «tabellenvorlage» über `src`: 0 Treffer).
- Felder eines Tabellenformats (`06c-kaskade.js:248-286`, `OF_FELDER.tabelle`, Zeilen 265-277): stil (5 Stile), kopf (Füllung), kopfText, band (Streifen jede 2. Zeile), fuellung, linie, linienbreite (0-6 pt), nurWaagrecht, ausrichtung (links/mitte/rechts), senkrecht (oben/mitte/unten), innenV, innenH (0-20 mm). Farbwert: `#RRGGBB`, `@rolle` oder `~tonname` (`06c-kaskade.js:279`).
- Felder eines Zellenformats (`06c-kaskade.js:279-...`, `OF_FELDER.zelle`): fuellung, farbe, fett, ausrichtung, senkrecht, linie, linienbreite, innenV, innenH.
- Befehle: `objektformat.neu` (arg `{art:'tabelle'}`), `.anwenden`, `.bearbeiten`, `.loesen`, `.abweichungenLoeschen` (`13i-objektformate.js:94, 138, 245, 153, 170`). Anzeige im Bereich «Formatvorlagen» als «Tabellenformate» / «Zellenformate» (`13i-objektformate.js:264-302`, eingehängt `17c-bereich-formatvorlagen.js:193`).
- Dokumentweite Tabellenfarben aus dem Design: `doc.stil.tabelle` = {kopf, kopfText, band, linie, linienbreite, nurWaagrecht, glossar{…}} (gelesen: Export liest es, `45-export-word.js:849`, `42-export-pptx.js:285`; Beispielwerte in `68c-vorlagenpakete-daten.js`, z. B. kopf `#0B3D91`, kopfText `#FFFFFF`, band `#EEF2F7`, linie `#C6CED8`; andere Pakete kopf `#123A63`, `#14532D`, `#1A1A2E`, `#141414` mit kopfText `#F2C230`/band `#FFF6D6`). Die vollständige Liste aller Pakete mit Hex wurde hier nicht ausgezählt (unklar, ob UI zum direkten Bearbeiten von `doc.stil.tabelle` ausser den Vorlagenpaketen besteht).

### 1.3 Einfügen / Vorschläge – gelesen
- `tabelle.einfuegen` (`30-tabellen.js:134-145`): Dialog «Tabelle einfügen» mit Zeilen (Vorgabe 3), Spalten (Vorgabe 3), Schalter «Erste Zeile ist Kopfzeile» (an) (101-133). Grenzen 1-100 Zeilen, 1-12 Spalten (`MAX_ZEILEN`, `MAX_SPALTEN`, 7). Argument ohne Dialog: `{zeilen, spalten, kopf}` (141).
- **Keine** Raster-Vorschläge (z. B. Mausraster), keine Grössen-Voreinstellungen, keine Tabellen-Schnellvorlagen im Einfügen-Dialog: gelesen, nichts dergleichen im Dialog. Neue Tabelle hat gleich breite Spalten (`spalten` je 1, 92) und leere Zellen `{html:'',cs:1,rs:1}` (47).
- Fertige Tabellen kommen nur über Seitenvorlagen: `src/js/69-seitenvorlagen-daten.js` (14 Seitenvorlagen: titelseite, landkarte, inhaltsverzeichnis, kapitel, auftakt, praxissituation, wegweiser, auftrag, wissen, zusammenfassung, ergebnissicherung, lerncheck, loesung, nachschlagen, glossar, literatur; Zeilen 24-68; Baustein `t(spalten, kopf, zeilen)` Zeile 19) und den Baustein «Kasten» «Ankreuztabelle» (`59-kasten-daten.js:55-56`, id `ticktable`, `liste:'ankreuz'`, `loesung:true`).

### 1.4 Funktionen – gelesen
| Funktion | Befehl | Beleg |
|---|---|---|
| Zeile darüber / darunter | tabelle.zeile-oben / -unten | 30-tabellen.js:148-166 |
| Spalte links / rechts | tabelle.spalte-links / -rechts | 288-305 |
| Zeile / Spalte / Tabelle löschen | tabelle.zeile-loeschen, .spalte-loeschen, .loeschen | 168-239 |
| Kopfzeile ein/aus (nur 1 Kopfzeile: `kopfzeilen` 0/1) | tabelle.kopfzeile | 201-211 |
| Spaltenbreiten gleichmässig | tabelle.breiten | 212-223 |
| Sortieren auf/ab (Zahlen und Text, de-CH, leere ans Ende) | tabelle.sortieren-auf / -ab | 241-285 |
| Tabelle auf neue Seite teilen, Kopfzeile wird wiederholt | tabelle.teilen (nicht in Folien, nicht in verketteten Rahmen) | 308-350; Kopf folgt dem Original über `kopfVon` (336, 355-410) |
| Tab-Taste: nächste Zelle, in letzter Zelle neue Zeile | Taste | 669-685 |
| Tabellenstil / Ampel | tabelle.stil / tabelle.ampel | 556, 589 |
| Sammelmenü | tabelle.werkzeug (W20) | 621-634, MENUE 603-611 |

- **Zellen verbinden/teilen: kein Befehl.** Das Modell kennt `cs` (Spaltenspanne), `rs` (Zeilenspanne), `weg` (30-tabellen.js:40, 47), Editor und Exporte stellen sie dar (`10-editor.js:82`, `45-export-word.js:749-750`, `42-export-pptx.js:384`), erzeugt werden sie nur durch Import (`44-import-word.js:958`, `48-import-html.js:153`). Bei verbundenen Zellen sperren Zeilen-/Spalten-/Sortierbefehle (GRUND_VERB, 6, 150, 173 …). Gelesen; ein Befehl «verbinden» fand sich per grep nicht (nur `fluss.verbinden` für Seiten, 14c-band-daten.js:504).
- Kein Befehl für: Spaltenbreite per Zahl, Zellfarbe direkt (nur via Zellenformat), Zeilenhöhe, Tabellenüberschrift, mehrere Kopfzeilen, Rechenfunktionen: nicht gefunden (grep).

---

## 2. Felder (Ausfüllfelder)

### 2.1 Feldarten – gelesen
Block `{ id, typ:'feld', art, name, beschriftung, zeilen, pflicht, … }` (`src/js/09-feld.js:1-9`). Vier Arten (`09-feld.js:13`, `36-felder.js:7-8`):

| art | Name im Dialog | Optionen | Aussehen (60-kern.css:55-62, 09-feld.js:42-61) |
|---|---|---|---|
| text | Textfeld | beschriftung, name, pflicht | Beschriftung links, Fläche 7 mm hoch, min. 20 mm breit, Rand 0.3 mm `#6B5548`, Füllung `#FFFFFF`, Radius 0.6 mm |
| mehrzeilig | Textfeld mit mehreren Zeilen | zeilen 2-12 (Vorgabe 3) | Beschriftung oben, Fläche 7 mm je Zeile, volle Breite |
| ankreuz | Ankreuzfeld | wie text | Quadrat 4.5 mm vor dem Text |
| auswahl | Auswahlfeld (Radio) | gruppe (a-z0-9_), wert (A-Za-z0-9_-, in Gruppe einmalig, Vorgabe w1, w2 …), gewaehlt (vorausgewählt) | Kreis 4.5 mm, vorausgewählt: Punkt `#6B5548` mit weissem Ring |

- Dialog «Ausfüllfeld einrichten/bearbeiten»: `36-felder.js:70-161` (Beschriftung, Art, Zeilen, Gruppe/Wert/Vorausgewählt, Pflichtfeld, Feldname). Feldname: nur a-z, 0-9, _, pro Dokument einmalig, 40 Zeichen (135-137).
- Felder stehen **nur als Block im Textrahmen** (einfuegen 49-51), nicht frei auf der Seite. Im Kopfkommentar ausdrücklich nicht drin: «Lücken mitten im Satz, Felder in Tabellenzellen, Auswahllisten» (`36-felder.js:3`).
- Hinweise im Prüfbereich: Feld ohne Beschriftung, doppelter Feldname (`36-felder.js:241-259`).
- **Auswahlliste (Dropdown): gibt es nicht.** «Auswahl» heisst im Code Radio-Knopf. Siehe 2.4 (Menü zeigt «Auswahlliste»).
- **Schreiblinie:** keine eigene Feldart und kein eigener Block. Im Word-Export wird ein Textfeld/mehrzeilig ohne Formularmodus als Linie mit Unterstrich-Tabulator gezeichnet (`45-export-word.js:1005-1015`; mehrzeilig = n Linien). Im Editor/PDF ist es eine Kastenfläche. Das Wort «Schreiblinie» kommt im Code nur im Menütext `14c-band-daten.js:150` vor, der Befehl dazu fehlt (2.4).
- **Lückentext:** kein Baustein. Nächstes Gegenstück: Lehr/Lern-Fassung. Text «nur Lehrperson» wird in der Lernendenfassung zur Linie aus Unterstrichen gleicher Länge (min. 8 Zeichen, Länge ×1.3) (`07-dossier.js:354, 380-385`; CSS `60-kern.css:77`). Gelesen.

### 2.2 Ausfüllbar im Lernenden-Modus / PDF? – gelesen
- Im Werkzeug: Schutz «nur Ausfüllfelder» (`doc.schutz.art === 'felder'`, `97-schutz.js:2-3`): alles gesperrt, Felder ausfüllbar; Wert in `block.wert` (Text; `true` bei Ankreuz; bei auswahl `angekreuzt:true` höchstens einer je Gruppe) (97-schutz.js:5, 09-feld.js:7). Befehl `schutz.zeigen` (W16, 97-schutz.js:215). Darstellung der Werte: `88-schutz.css:28-35`.
- Ausfüllbares PDF: Befehl `export.pdf-formular` (`40-export-pdf.js:2046-2049`): echte AcroForm-Felder aus den gemessenen Flächen (`40-export-pdf.js:1388-1445`): Textfeld, mehrzeilig (Multiline), Checkbox, Radiogruppe, feste Schrift 11 pt; Feldbeschreibung (TU) aus Beschriftung; Pflichtfeld, Vorgabe (`block.vorgabe`) berücksichtigt (1398-1400). Erreichbar auch über Dialog «Ausfüllfelder» (`36-felder.js:208-216`).
- Word: Ankreuzfeld = echtes Word-Kontrollkästchen (`45-export-word.js:988-993`); Text/mehrzeilig nur bei Schutz «Felder» (ctx.formular) = FORMTEXT-Formularfeld (995-1004), sonst Schreiblinie (1005-1015); `auswahl` hat keinen eigenen Zweig und wird wie ein Textfeld behandelt (gelesen, 985-1015: nicht ausdrücklich geprüft, wie das Radio-Feld dort erscheint → **unklar**).
- PowerPoint: Beschriftung + leerer Kasten, «PowerPoint kennt keine ausfüllbaren Felder» (`42-export-pptx.js:550-580`); Arten text/mehrzeilig/ankreuz, `auswahl` fällt auf Textkasten (art-Zeile 554).
- Kasten «Ankreuztabelle» (`59-kasten-daten.js:55`) wird im Word als Zeichen im Text exportiert, nicht als Formularfeld (`45-export-word.js:1019-1021`, gelesen).

### 2.3 Weitere Befehle/Menü (Felder)
- `felder.zeigen` (W29, Übersichtsdialog mit Liste und Einfüge-Knöpfen), `felder.einfuegen` (arg art), `felder.einfuegen.text|mehrzeilig|ankreuz|auswahl` (`36-felder.js:233-237`).
- Rechtsklick und Doppelklick auf ein Feld: Bearbeiten/Löschen (169-180).
- Band: Reiter «Einfügen», Gruppe «Felder»: W29 «Ausfüllfelder» (geteilte Taste mit Menü `menuFelder`) und W31 «Seriendruck» (`14c-band-daten.js:408-412`, `menuFelder` 145-160).

### 2.4 Auffälligkeit (Lücke Menü ↔ Befehle) – gelesen
`menuFelder` (`14c-band-daten.js:145-160`) bietet 7 Arten an: linie «Schreiblinie», kasten «Textfeld (mehrzeilig)», check «Kontrollkästchen», radio «Auswahlkreis», auswahl «Auswahlliste», zahl «Zahlenfeld», datum «Datumsfeld», filtert aber auf vorhandene Befehle `felder.einfuegen.<id>` (155). Registriert sind nur text, mehrzeilig, ankreuz, auswahl (`36-felder.js:235-237`). Folge (gelesen, nicht im Browser gesehen): Im Menü erscheint nur der Eintrag «Auswahlliste einfügen» (id `auswahl`, fügt aber ein **Radio-Feld** ein); Schreiblinie, Textfeld, Kontrollkästchen, Auswahlkreis, Zahlen-, Datumsfeld fehlen. Ob das beabsichtigt ist: unklar.

---

## 3. Material / Bilder

### 3.1 Aufbau – gelesen
- Fenster «Material» (`src/js/98b-material.js`, Befehl `material.zeigen`, Zeile 1559; Werkzeugleiste links, 780). 12 Reiter (`REITER`, 31-44): Fotos, Illustrationen, Icons, Piktogramme, Emojis, Figuren (Pakete); Formen, Schaubilder, Diagramme (Anbieter: eigene Module, `M.anbieter` 585); Muster (Paket); Farben; «Im Web suchen» (Plattformenliste in `material/web.json`: Links zu Pexels u. a., kein Direktabruf; gelesen: Teilinhalt).
- Eigene Datei/Bild: Befehl `bild.einfuegen` (`08-medien.js:109`), Bildwerkzeuge `bild.werkzeug` und Folgebefehle ersetzen, zuschneiden, drehen, Verhältnis, Alttext, lösen/einsetzen (`60-bilder.js:621-660`). Bildblock `{medienId, alt, dekorativ, b, v, ausrichtung, beschriftung, fassung, material, quelle}` (`60-bilder.js:11`); Bilder werden auf längste Seite 2400 px verkleinert (`08-medien.js:5`).
- Einfügen von Material: einfarbige SVG als PNG in gewählter Farbe (≥1024 px, durchsichtig), Fotos als Originaldatei (98b-material.js:15-17).

### 3.2 Bestand – gemessen (Auszählung von `neu/material/verzeichnis.json`, gebaut am 28.11.2026; 39 Pakete)
| Reiter | Einträge | Pakete (Auswahl) |
|---|---|---|
| Fotos | 159 | Eigene Fotos und Bilder (159) |
| Illustrationen | 2841 | Bioicons 1468, Openclipart 623, Kenney Brettspiel-Symbole 255 / -Angaben 96, Kenney UI 82 («Knöpfe, Pfeile, Auswahlfelder»), Natural Earth Karten 249, Kenney Emotes 48, Eigene 19 |
| Icons | 40030 | Material Symbols (Outlined/Sharp je 7890), Tabler (5509 Linie, 1054 gefüllt), Lucide 2124, Bootstrap 2078, Font Awesome 2163, Phosphor (6 Gewichte je 1512), Health Icons 776×2, Heroicons 324×2, Eigene Icons 49, Eigenes Logo 1 |
| Piktogramme | 3436 | Mulberry Symbols |
| Emojis | 8044 | OpenMoji 4495, Twemoji 1954, Fluent Flat 1595 |
| Figuren | 131 | Open Peeps 93, Open Doodles 33, Humaaans 5 |
| Muster | 499 | Hero Patterns 86, Pattern Monster 330, Kenney Pattern Pack 83 |
| Farben | 9 Paletten (Einträge pro Palette hier nicht ausgezählt) | FaBe Basix, Open Color, Radix hell/dunkel, Tailwind, ColorBrewer, Paul Tol, Okabe-Ito (`material/farben.json`) |

Summe Paketeinträge ohne Farben: 55140 (gemessen). Kategorien: je Eintrag Feld `k` (deutsch wenn möglich); Kategorienliste pro Paket nicht ausgezählt (unklar). Ab 8 Kategorien Auswahlliste statt Chips (`MAX_CHIPS` 98b-material.js:22). Suche mit Wörterbuch Deutsch-Englisch (`material/woerter-de-en.json`, 98b-material.js:55-76).
Eigene Bilder: Ordner `material/eigene/` (u. a. Illustrationen `ill-*.jpg`) (gelesen per ls). Vorlagenspezifische Illustrationen/Fotos aus Dossiers: nicht geprüft.
Anmerkung: `material/verzeichnis.json` wird beim Bauen aus `material-bau/verzeichnis/*.json` zusammengesetzt (`bauen.py:22-26`, 4 Teilstücke, 39 Pakete); im Git ist es nicht eingecheckt (git ls-files: nicht enthalten).

### 3.3 Wie kommt Neues dazu – gelesen (MATERIAL-REGELN.md:29-65)
1. Paket-Daten `material/<paket>[-NN].json` mit `{v:1, paket, k, eintraege:[{id, n, w, k, s}]}` (SVG-Innenleben `s`); Rasterbild statt `s`: `d` (Datei `material/…`), `t` (Vorschau data-URL), `b`, `h`, `alt`. Grosse Pakete in Teile ≤3 MB plus Suchdatei `<paket>.index.json`.
2. Verzeichnis-Eintrag in `material-bau/verzeichnis/<name>.json` mit id, name, reiter, art (linie|flaeche|farbe|bild|kachel), anzahl, vb, wurzel, teile, index, sprache, lizenz …
3. Lizenztext nach `material/lizenzen/<paket>.txt`; SVG säubern (Pflicht, Regeln dort). Keine Lizenz-/Quellenanzeige in der Oberfläche (98b-material.js:2-5, CLAUDE.md).
4. `sh pruefen.sh` baut `neu/` (bauen.py kopiert `material/`).
Eigene Reiter mit eigenem Inhalt: `LW.material.anbieter(reiter, def)` (MATERIAL-REGELN.md:185-195, 98b-material.js:585).

---

## 4. Datenformat: Neuer Tabellenstil / neue Feldart eintragen

### 4.1 Neuer fester Tabellenstil (Code-Änderung nötig) – gelesen
Fünf Stellen müssen übereinstimmen:
1. `src/js/30-tabellen.js:418-421` `STILE` (`{ id: 'neu', name: '…' }`) und in `stilVon` die Positivliste (434: `s === 'gl' || s === 'up' || s === 'fill' || s === 'ampel'`).
2. `zellStilBasis` (444-461): Zweig `if (st === 'neu') { … o.fett / o.fuellung / o.ausrichtung / o.minHoeheMm / o.gestrichelt }`. Alle Exporte lesen diese Funktion über `LW.tabellen.zellStil`.
3. `src/js/06c-kaskade.js:265` `OF_FELDER.tabelle` Eintrag `stil`, Optionen `[['neu','Name'], …]` (sonst wird er im Tabellenformat nicht akzeptiert).
4. CSS in `src/css/40-seite.css:66-77` für neue Merkmale (Zellmerkmale laufen über `data-zs`: fett, mitte, flaeche, hoch, gestrichelt; `dekoriere` 504-533 setzt sie). Neues Merkmal = neuer `m.push(...)` in 517-523 plus CSS.
5. Word/PPTX lesen `zellStil` automatisch (`45-export-word.js:722`, `42-export-pptx.js:341`); gestrichelt, minHoeheMm, fuellung, fett, ausrichtung werden dort ausgewertet.
Ohne Code: Tabellenformat per Dialog anlegen (`objektformat.neu`, arg `{art:'tabelle', name}`); Werte siehe 1.2. Daten im Dokument: `doc.objektformate[id].werte.{kopf,kopfText,band,linie,linienbreite,nurWaagrecht,fuellung,ausrichtung,senkrecht,innenV,innenH,stil}`.

### 4.2 Neue Feldart (Code-Änderung nötig) – gelesen
Stellen: `09-feld.js:13` (`LW.FELDARTEN`), `09-feld.js:23-29` (`neuesFeld`: Standardwerte), `09-feld.js:40-61` (Darstellung; DOM `div.lw-feld[data-art]` + `.lw-feld-text` + `.lw-feld-flaeche`), `60-kern.css:55-62` (Aussehen), `36-felder.js:7-8` (`ARTEN`, `KURZ`) + Dialog (97-109) + Befehl wird automatisch über `ARTEN.forEach` (235-237) registriert, `14c-band-daten.js:145-153` (Menüeintrag; id muss `felder.einfuegen.<id>` entsprechen), `40-export-pdf.js:1417` (Positivliste der PDF-Arten, sonst Textfeld), `45-export-word.js:985-1015`, `42-export-pptx.js:554`, `97-schutz.js` (Ausfüllwert), `88-schutz.css:28-35`.
Beispiel Block im Seitenvorlagen-Format: `{ typ:'feld', art:'mehrzeilig'|'text'|'ankreuz', beschriftung:'…', zeilen:4 }` (`69-seitenvorlagen-daten.js:9, 20`, Hilfsfunktion `f(art, text, zeilen)`).

---

## 5. Wo im Menü / Band; Export

### Band (Reiter «Einfügen») – gelesen
- Gruppe «Tabelle»: W20 (`tabelle.werkzeug`) «Tabelle» (`14c-band-daten.js:367-369`); ohne Tabelle unter der Schreibmarke öffnet es den Einfügen-Dialog, mit Tabelle das Menü (`30-tabellen.js:621-634`).
- Gruppe «Felder»: W29 «Ausfüllfelder» (+ Menü), W31 «Seriendruck» (`14c-band-daten.js:409-412`).
- Kontext-Reiter «Tabelle» (erscheint in Tabelle, `14e-band-kontext.js:232-283`): Überschriftenzeile (`tabelle.kopfzeile`, Haken), Tabellenstil (`tabelle.stil`), Ampel (`tabelle.ampel`), Zeilen/Spalten einfügen (252-259), Löschen (267-269), «Spalten gleich» (`tabelle.breiten`), «Tabelle teilen» (`tabelle.teilen`), Sortieren (282-283). Tabellenformat: `14c-band-daten.js:524` (`objektformat.neu`, arg tabelle, mit Menü 209).
- Rechtsklick in Tabelle: gleiches Menü wie `tabelle.werkzeug` (`30-tabellen.js:635-638`).
- Material: Befehl `material.zeigen`, Werkzeugleiste links (`98b-material.js:780`); Bilder: `bild.einfuegen`, `bild.werkzeug` (`14e-band-kontext.js:219` Kontext-Reiter).
- Schutz: W16 `schutz.zeigen`.

### Export – gelesen
- PDF: Tabelle über Messung der Seite (gerenderter Text/Flächen, `40-export-pdf.js:625…`); Felder als Kasten oder echte Formularfelder (`40-export-pdf.js:4-5, 682-720, 1388-1445`); Befehle `export.pdf` (W38), `export.pdf-formular`, `export.pdf-doppelseiten`, `export.pdf-dialog` (2029-2050). Menü im Band `14-band.js:242`, Panel `17-panel.js:513`.
- Word: Tabelle mit Rand, Kopfzeile (`tableHeader`), Füllung, Ampel (Marke als Text), gestrichelter Rand, Mindesthöhe, verbundene Zellen (`45-export-word.js:705-766`); Tabellenformate werden Word-Tabellenformatvorlagen (788-797). Felder siehe 2.2.
- PPTX: Tabelle mit Stilen/Formaten (`42-export-pptx.js:285-345`, colspan 384); Felder nur Kasten (550-580).

---

## 6. Grenzen (alle gelesen, Browser-Test fehlt)
1. Keine Auswahlliste (Dropdown) im Modell; «auswahl» = Radio (`09-feld.js:4`); Menütext «Auswahlliste» irreführend (14c-band-daten.js:151).
2. Keine Felder in Tabellenzellen, keine Lücken mitten im Satz (`36-felder.js:3`); Felder nur als Block im Textrahmen.
3. Keine eigene Schreiblinie, kein Zahlen-/Datumsfeld, obwohl im Menü vorgesehen (`14c-band-daten.js:149-153`, Befehle fehlen).
4. Kein Befehl zum Verbinden/Teilen von Zellen (nur Import erzeugt sie); mit verbundenen Zellen sperren viele Tabellenbefehle.
5. Nur eine Kopfzeile (`kopfzeilen` wird 0/1 gesetzt, 30-tabellen.js:207); Grenzen 100 Zeilen × 12 Spalten.
6. Keine mitgelieferten Tabellenformate; nur 5 feste Tabellenstile; Tabellen-Teilen nicht in Folien und nicht in verketteten Rahmen (315, 317).
7. PowerPoint: Felder nicht ausfüllbar (550). Word: Formularfelder nur bei Schutz «Felder» (995); Ankreuz im Kasten «Ankreuztabelle» nur als Zeichen (45-export-word.js:1019).
8. Material: Fotos nur 159 eigene; Web-Reiter verweist nur (web.json); Lizenz-/Quellenangaben bewusst nicht in der Oberfläche (98b-material.js:2-5).
9. Offen/unklar: Auszählung der Kategorien je Paket; Inhalte der Farbpaletten; ob die Menülücke 2.4 beabsichtigt ist; Word-Darstellung von `auswahl`.
