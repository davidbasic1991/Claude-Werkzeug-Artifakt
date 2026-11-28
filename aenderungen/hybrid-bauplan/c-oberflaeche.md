# Teil O: Oberfläche wie Word und PowerPoint (Bauplan, Stand 28.11.2026)

Auftrag: Welle O (O-01 bis O-11) nach Davids 14 Bildschirmfotos (Ordner `Bedienoberflächen`, alle 14 angesehen). Das Design bleibt das eigene (Braun-Glas, Inter, Tokens in `src/css/00-werte.css`). Übernommen werden Aufbau, Anordnung, Knopfgrössen, Gruppen, Verhalten.
P = `/Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung`. Nichts gebaut, nichts im Browser geprüft (BRIEF: nur lesen).

Marken: [gelesen Datei:Zeile] = im Code oder in einer Datei gesehen. [Foto] = auf Davids Foto gesehen. [abgeschätzt] = aus dem Foto in Punkt umgerechnet, nicht gemessen (Fehler etwa 10 %). [vermutet] = Schluss ohne Beleg. [gemessen X] = Aussage aus Bericht X, von mir nicht nachgeprüft.
Kürzel Knopfgrösse: **g** = gross (Symbol oben, Wort darunter, 1 bis 2 Zeilen), **k** = klein (Symbol links, Wort rechts, im Stapel von 2 oder 3 Zeilen), **s** = nur Symbol (in einer Reihe oder Zeile), **▾** = Menüpfeil, **⌄** = Aufklapppfeil eines Katalogs.

## 0. Leitgedanken und offene Entscheide

Bauweise (damit Welle O der Sitzung «Hybrid-Vorschläge» nicht in die Quere kommt):
1. **Parallelbetrieb statt Umbau.** Das neue Band entsteht in NEUEN Dateien (`14c-band-daten.js`, `14d-band-zeichner.js`, `14e-band-kontext.js`, `31b-band-office.css`). `14-band.js` und `31-band.css` bleiben unberührt. Das neue Band legt eigene Behälter in `#lw-band` an und blendet die alten (`#lw-band-reiter`, `#lw-band-inhalt`) per Klasse `lw-band--office` aus. Das alte `ordne()` bricht dann von selbst ab, weil `ziel.clientWidth` 0 ist [gelesen 14-band.js:578].
2. **Alle heutigen Teile werden wiederverwendet, nicht abgeschrieben.** `LW.BAND` (öffentlich, vollständige alte Liste inkl. Material und Export, zugewiesen vor dem Filtern) [gelesen 14-band.js:282, 288-293] liefert die alten Teile mit ihren Menü-Funktionen (`menu`, `oeffne`). Die neuen Daten verweisen nur per Befehls- oder Funktions-ID und setzen Grösse und Platz. So kann nichts verloren gehen; ein Prüfer `LW.bandAbdeckung()` zeigt jede alte ID, die in den neuen Reitern fehlt (Schritt O-01).
3. **Das Rückweg-Prinzip:** Schalter in `LW.ablage` (`band-gestalt` = `alt` | `office`). Bis zur Abnahme ist `alt` der Standard. Erst NO-01 baut das alte Band zurück (wartet auf Freigabe und Merge des Zweigs).
4. **Gerüst unverändert:** neue Behälter (`#lw-schnell`, `#lw-status-zoom`, Bereiche) werden per JS eingefügt; `src/rest/20-geruest.html` wird nicht angefasst. Das vermeidet Konflikte zwischen O-03, O-07, O-09, O-10.

Neue Schritte (Präfix N-, weil sie in keinen Schritt des Katalogs passen):
- **NO-01** Altes Band zurückbauen (`14-band.js`, `31-band.css`), `LW.BAND` auf die neue Struktur umstellen. Wartet auf Freigabe der Sitzung «Hybrid-Vorschläge» und Merge von `hybrid-bau`.
- **NO-02** Kontextreiter «Lernpfad» (`lp.*`-Befehle stehen heute in keinem Band [gelesen 59-lp-einfuegen.js:284-287, 446-450, 534]).
- **NO-03** Tastenhinweise (Alt-Buchstaben über den Knöpfen, wie Word «Keytips»). Nur Wunsch; Konzept aus Fluent `Keytip` [gelesen 05-ui-fluent-spectrum.md:25].
- **NO-04** Fehlende Zeichen- und Absatzbefehle der Word-Gruppen Schrift/Absatz: durchgestrichen, hoch, tief, Gross-/Kleinschreibung, Blocksatz (`text.aus-block`), Absatzschattierung, Absatzrahmen, Sortieren. Heute gibt es nur drei Ausrichtungen [gelesen 12-text.js:154-159, Liste links/mitte/rechts].

Entscheide, die David treffen muss (ich habe nichts davon allein entschieden; die Tabelle in Teil 3 benutzt jeweils den Vorschlag):
| Nr | Frage | Vorschlag | Wirkung |
|---|---|---|---|
| E-O1 | Bilder, Formen, Piktogramme, SmartArt, Diagramm wieder im Reiter Einfügen zeigen (wie Word/PowerPoint)? M21 hat sie am 28.11. entfernt, weil sie links in der Werkzeugleiste stehen [gelesen 14-band.js:283-292]. | Ja, im Einfügen (öffnen dasselbe Material-Fenster). Die 11 Material-Knöpfe der Werkzeugleiste (58-werkzeugleiste.js:110-115) wandern dorthin; links bleiben nur Werkzeuge. | Kehrt M21 teilweise um. Sonst steht jede Sache zweimal (gegen «jede Sache an einem Ort»). |
| E-O2 | Drehregler Schriftgrösse (Beschreibung 7.3) bleibt oder wird durch Word-Grössenfeld mit A▲/A▼ ersetzt? | Grössenfeld + A▲/A▼ im Band. Der Drehregler bleibt als zweite Darstellung im Rechtsklick-/Panel (nicht gestrichen). | Sonst passt die Schrift-Gruppe nicht in zwei Zeilen wie im Foto. |
| E-O3 | Reiter «Sendungen» (nur Seriendruck) und «Zeichnen» (nur Stift, Aufnahme) anzeigen, auch wenn sie wenig enthalten? | Ja, weil Word sie so zeigt; sie wachsen später. | Sonst fehlen zwei von neun Reitern. |
| E-O4 | Wohin «Ausfüllfelder» (W29), «Lehr- und Lernendenfassung» (W28)? Der Reiter «Felder» entfällt. | W29 in Einfügen (Gruppe «Felder»), W28 in Überprüfen (neben Schützen). | Reiter «Felder» wird aufgelöst. |
| E-O5 | Schnellzugriffsleiste: in der Kopfleiste links (wie Word-Titelleiste) oder in der Reiterzeile (heute Rückgängig/Wiederholen dort)? | Kopfleiste, zwischen Logo und Pfad. | Der Pfad wird bei schmalem Fenster zuerst gekürzt [gelesen 11-kopf.css:5-8]. |
| E-O6 | Knopfform: heute rund (50 %) und Pille. Grosse Knöpfe als Karte mit Radius `--r-karte`? | Rund bleibt für Symbolknöpfe, grosse Knöpfe Karte (eigenes Design, nicht Word-Eckig). | Optik. |
| E-O7 | Tabellen-Kontext wie PowerPoint in zwei Reiter teilen («Tabellenentwurf», «Tabellenlayout»)? Der Zweig hat einen Reiter «Tabelle» [gelesen hybrid-bau 14-band.js, KONTEXT `k-tabelle`]. | Teilen, benennen wie Word: «Formformat», «Bildformat», «Tabellenentwurf», «Tabellenlayout». | Namensabsprache mit der Sitzung «Hybrid-Vorschläge». |
| E-O8 | «Änderungen nachverfolgen» (W13) bleibt «nicht gebaut» (Entscheid David 26.11.) [gelesen 14-band.js:28]. | Bleibt weg; steht in der Liste «nicht drin». | Word zeigt den Knopf gross im Reiter Überprüfen. |
| E-O9 | Welche Reiter bei Lernpfad-Dokumenten (`art` = lernpfad)? | Wie Dokument plus NO-02. | Heute nicht entschieden. |

---

## 1. Befund je Foto

Allgemein aus allen 14 Fotos [Foto]: Reiterzeile oben (aktiver Reiter unterstrichen/hell), darunter das Band als dunkle, leicht abgesetzte Platte mit abgerundeten Ecken. Gruppen sind **nur durch dünne senkrechte Linien** getrennt, die Gruppennamen stehen NICHT unter den Knöpfen (einzige Ausnahme: Word-Layout, dort stehen die Titel «Einzug» und «Abstand» über den Zahlenfeldern). Drei Knopfgrössen. Ein kleines Dreieck (▾) am Knopf = Menü. Nicht mögliche Befehle sind **grau und bleiben stehen**. Kataloge zeigen echte Vorschaubilder. Die Bandhöhe ist bei Word und PowerPoint etwa gleich [abgeschätzt: Werkzeugzeile etwa 76 pt, Reiterzeile etwa 27 pt; ein grosser Knopf etwa 56 pt hoch mit 24 pt Symbol; ein kleiner Knopf etwa 22 pt hoch; die Kachel des Formatvorlagen-Katalogs etwa 70 × 36 pt].

### Word

**W1 Start (Word.08)** [Foto]
Gruppen von links nach rechts:
1. Zwischenablage: Einfügen **g▾** (Klemmbrett); rechts davon ein 3er-Stapel **s**: Ausschneiden (grau), Kopieren (grau, mit ▾), Format übertragen (Pinsel).
2. Schrift, zwei Zeilen **s**: Zeile 1: Schriftart-Feld (Beispiel «Century Go…», mit ▾), Grössenfeld «12» (▾), A▲ A▼ (grösser/kleiner), Aa▾ (Gross/Klein), «Formatierung löschen». Zeile 2: F, K, U▾, durchgestrichen, tiefgestellt, hochgestellt, Texteffekte A▾, Textmarker▾ (gelb), Schriftfarbe▾ (rot).
3. Absatz, zwei Zeilen **s**: Zeile 1: Aufzählung▾, Nummerierung▾, Mehrstufige Liste▾, Einzug kleiner, Einzug grösser, Sortieren, ¶ Formatierungszeichen (als eingeschaltet hervorgehoben). Zeile 2: vier Ausrichtungen (links eingeschaltet), Zeilenabstand▾, Schattierung▾, Rahmen▾.
4. **Formatvorlagen-Katalog**: 7 Kacheln sichtbar (Standard [gewählt, mit Rahmen], Kein Leerraum, Überschrift 1, Überschrift 2, Titel, Untertitel, Schwache Hervorhebung), jede mit «AaBbCcDc» im Format der Vorlage und dem Namen darunter; rechts Aufklapppfeil ⌄. Daneben «Bereich Formatvorlagen» **g**.
5. Rechts je **g**: Diktieren, Vertraulichkeit (grau, ▾), Add-Ins, Editor, ein Drittanbieter-Add-in (bei David «Claude»).
Darunter: **Lineal** direkt unter dem Band, Zentimeter, Satzspiegel hell, Ränder grau; links drei Einzugsmarken übereinander (Dreieck nach unten, Dreieck nach oben, Kästchen), rechts eine Marke bei etwa 16 cm; ganz links der Eckknopf für die Tab-Art.

**W2 Einfügen (Word.13)** [Foto] alles **g**, Gruppen:
Deckblatt▾, Leere Seite, Seitenumbruch | Tabelle▾ | Bilder▾, Formen▾, Piktogramme, 3D-Modelle▾, SmartArt▾, Diagramm▾, Screenshot▾ | Medien▾ | Link, Textmarke, Querverweis | Kommentar | Kopfzeile▾, Fusszeile▾, Seitenzahl▾ | Textfeld▾, WordArt▾, Initial▾ (grau) und daneben ein **k**-Stapel von 3 (Symbol + Wort): Feld, Datum und Uhrzeit, Objekt▾ | Formel▾, Erweitertes Symbol.

**W3 Entwurf (Word.21)** [Foto]: Designs▾ **g** | Katalog mit 13 Seitenvorschaubildern (erstes gewählt) und ⌄ | Farben▾ **g** (Farbfeld-Symbol), Schriftarten▾ **g** («Aa») | **k**-Stapel von 2: Absatzabstand▾, «Als Standard festlegen» | Wasserzeichen **g**, Seitenfarbe▾ **g**, Seitenränder **g**.

**W4 Layout (Word.26)** [Foto]: **g▾**: Seitenränder, Ausrichtung, Grösse, Spalten, Umbrüche | **k**-Stapel von 2: Zeilennummern▾, Silbentrennung▾ | **Zwei beschriftete Gruppen**: «Einzug» mit Zahlenfeldern «Links: 0 cm ⇅», «Rechts: 0 cm ⇅»; «Abstand» mit «Davor: 0 Pt. ⇅», «Danach: 7.92 Pt. ⇅» (Zahlenfeld mit Auf/Ab-Pfeilen, Einheit im Feld) | **g**: Position▾, Zeilenumbruch▾, Ebene nach vorne▾, Ebene nach hinten▾ (alle grau ohne Objekt), Auswahlbereich (aktiv, mit Mauszeiger), Ausrichten▾, Gruppe▾, Drehen▾ (grau).

**W5 Referenzen (Word.33)** [Foto]: Inhaltsverzeichnis▾ **g** | **k**-Stapel: Text hinzufügen▾, Tabelle aktualisieren | **g**: Fussnote einfügen, Endnote einfügen | **k**-Stapel: Nächste Fussnote▾, Notizen anzeigen (grau) | **g**: Zitat einfügen▾, Zitate | **k**-Stapel: Stilwahl-Feld «APA» (Auswahlfeld), Literaturverzeichnis▾; daneben **g**: «Anbieter ändern» | **g**: Beschriftung einfügen, Abbildungsverzeichnis einfügen | **k**-Stapel: Tabelle aktualisieren (grau), Querverweis | **g**: Eintrag markieren | **k**-Stapel: Index einfügen, Index aktualisieren (grau).

**W6 Überprüfen (Word.41)** [Foto]: Editor **g** + **s**-Stapel von 3 (Rechtschreibung▾, Thesaurus, Wörter zählen) | Laut vorlesen **g** | Barrierefreiheit überprüfen **g▾** | Übersetzen▾ **g**, Sprache▾ **g** | Neuer Kommentar **g** + **k**-Stapel von 3 (Löschen▾, Beheben, Zurück; grau) und «Weiter» (grau); dazu «Kommentare anzeigen▾» **k** (hervorgehoben) | Änderungen nachverfolgen▾ **g** + **k**-Stapel: Feld «Markup: alle» (Auswahlfeld), Markupoptionen▾, Prüfbereich | «Prüfen» **g** | Annehmen▾, Ablehnen▾ **g** + 2 **s** (vorherige/nächste Änderung) | Vergleichen▾ **g** | Autoren blockieren▾ (grau), Dokument schützen, Immer schreibgeschützt öffnen, Berechtigung einschränken▾ (grau) alle **g** | Freihand ausblenden▾ **g**.

**W7 Ansicht (Word.46)** [Foto]: Drucklayout **g** (eingeschaltet), Weblayout **g** + **k**-Stapel: Gliederung, Entwurf | Fokus **g**, Plastischer Reader **g** (eingeschaltet, Namensschild sichtbar) | Modi wechseln **g** | **Kontrollkästchen-Stapel von 3**: ☑ Lineal, ☐ Gitternetzlinien, ☐ Navigationsbereich | Zoom **g**, Zoom auf 100 % **g** + **k**-Stapel: Eine Seite, Mehrere Seiten, Seitenbreite | Neues Fenster, Alle anordnen, Teilen **g** | Fenster wechseln▾ **g** | Makros▾ **g**.

### PowerPoint

**P1 Start (Powerpoint.49)** [Foto] (ohne Auswahl sind Schrift und Absatz grau, Gruppen bleiben stehen):
Einfügen **g▾** + **s**-Stapel (Ausschneiden, Kopieren▾, Format übertragen) | Neue Folie **g▾** + **k**-Stapel: Layout▾, Zurücksetzen, Abschnitt▾ | Schrift (zwei Zeilen **s**): Feld «Aptos (Textkörper)», Grösse «18», A▲ A▼, Löschen / F K U S, hoch, tief, Zeichenabstand AV▾, Aa▾, Textmarker▾, Schriftfarbe▾ | Absatz (zwei Zeilen **s**): Aufzählung▾, Nummerierung▾, Einzug −/+, Zeilenabstand▾, Spalten▾ / 4 Ausrichtungen, Textrichtung▾, Text ausrichten▾, In SmartArt umwandeln▾ | Zeichnen: Bild **g▾**; **k**-Stapel: Formen▾, Textfeld; Anordnen▾ **g**, Schnellformatvorlagen▾ **g**; **s**-Stapel: Formfüllung▾, Formkontur▾ | Vertraulichkeit (grau), Add-Ins, Designer, Claude je **g**.

**P2 Einfügen (Powerpoint.54)** [Foto] alles **g**: Neue Folie▾ | Tabelle▾ | Bilder▾, Screenshot▾ | Cameo | Formen▾, Piktogramme, 3D-Modelle▾, SmartArt▾, Diagramm▾ | Zoom▾, Link (grau), Aktion (grau) | Kommentar | Textfeld, Kopf- und Fusszeile, WordArt▾, Datum und Uhrzeit, Foliennummer, Objekt | Formel▾, Sonderzeichen (grau) | Video▾, Audio▾.

**P3 Entwurf (Powerpoint.03)** [Foto]: Design-Katalog mit 10 Kacheln (erste «Aa» mit Farbstreifen, die übrigen laden noch: Ladekreisel) und ⌄ | **g▾**: Varianten, Farben, Schriftarten, Hintergrundformate | **g▾**: Layout, Foliengrösse | Entwurfsvorschläge **g** (Blitz).

**P4 Übergänge (Powerpoint.07)** [Foto]: Vorschau **g** | Katalog: Ohne (gewählt), Morphen, Verblassen, Schieben, Wischen, Teilen, Anzeigen, Schnitt, Zufällige Balken, Form, mit ⌄ | Effektoptionen▾ **g** (grau) | **Zahlenfelder mit Beschriftung links**: «Dauer: 02.00 ⇅», «Sound: [Ohne Sound] ⇅» (Auswahlfeld) | **Kästchen**: ☑ Bei Mausklick, ☐ Nach: «00.00 ⇅» | Auf alle anwenden **g**.

**P5 Bildschirmpräsentation (Powerpoint.14)** [Foto]: **g**: Vom Anfang wiedergeben, Ab der aktuellen Folie wiedergeben, Referentenansicht | Zielgruppenorient. Präsentation▾ **g** | **g**: Bildschirmpräsentation einrichten, Folie ausblenden | **g**: Neue Anzeigedauern testen, Aufzeichnen▾; daneben **Kästchen 2 × 2**: ☐ Folien aktualisiert halten (grau), ☑ Anzeigedauern verwenden, ☑ Kommentare wiedergeben, ☑ Mediensteuerelemente anzeigen | ☐ Immer Untertitel verwenden + «Untertiteleinstellungen▾» (**k**).

**P6 Überprüfen (Powerpoint.20)** [Foto]: Rechtschreibung **g**, Thesaurus **g** (grau) | Barrierefreiheit überprüfen **g▾** | Übersetzen▾, Sprache▾ **g** | Alle als «Gelesen» markieren (grau), Änderungen anzeigen (grau) **g** | Neuer Kommentar **g**; Löschen▾, Zurück, Weiter (grau) **g** | Kommentare anzeigen▾ **g** | Immer schreibgeschützt öffnen **g**, Berechtigung einschränken▾ **g** | Freihand ausblenden▾ **g** (grau).

**P7 Ansicht (Powerpoint.25)** [Foto]: **g**: Normal (eingeschaltet), Gliederungsansicht, Foliensortierung, Notizenseite, Leseansicht | **g**: Folienmaster, Handzettelmaster, Notizenmaster | **Kästchen-Stapel von 3**: ☑ Lineal, ☐ Gitternetzlinien, ☐ Führungslinien; daneben Notizen **g** (eingeschaltet) | Zoom **g**, An Fenster anpassen **g** | Makros **g**.
Lineal in PowerPoint [Foto]: waagrecht, Null in der Mitte, Zahlen 16 … 0 … 16 nach beiden Seiten; links daneben die Foliennummer «1» und die Miniatur der Folie mit orangem Rahmen.

Folgerungen für den Bau (aus den Fotos): (a) Band = Gruppen aus drei Knopfarten, plus vier Sonderarten: Katalog, Zahlenfeld (mit Beschriftung), Auswahlfeld, Kästchen. (b) Reihenfolge der Gruppen folgt der Häufigkeit: Bearbeiten links, Dokumentweites rechts. (c) Wo etwas nicht geht: grau, aber da. (d) Das Band zeigt keine Gruppennamen; wo sie nötig sind (Einzug, Abstand), steht der Titel über den Feldern.

---

## 2. Wireframes Soll

Der Abstand der Zeilen ist schematisch. «WL» = Werkzeugleiste links (schwebt wie heute in der Arbeitsfläche, `#lw-werkzeugleiste` [gelesen 58-werkzeugleiste.css:3]). Alles was heute nicht existiert, ist mit Schritt-ID bezeichnet.

### 2a Normale Dokumente (Word-Aufbau)

```
+=====================================================================================================================+
| KOPFLEISTE  [Logo][Speichern][Rückg.▾][Wdh.][Drucken][▾]  Bibliothek › Arbeitsblatt Hygiene ▾ › Seite 2   (Bearbeiten|Vorschau) |
|             O-03 Schnellzugriff                                                [Befehle suchen ⌘K][Claude][?] [Exportieren] |
+---------------------------------------------------------------------------------------------------------------------+
| REITER  Start  Einfügen  Zeichnen  Entwurf  Layout  Referenzen  Sendungen  Überprüfen  Ansicht   (•Formformat) [^]   O-02 |
+---------------------------------------------------------------------------------------------------------------------+
| BAND  ≈ 84 px   O-01  (Linien trennen die Gruppen, keine Gruppennamen; grau bleibt stehen)                          |
| [Einfügen▾ ]|[Schriftart-Feld ▾][12 ▾][A▲][A▼][Aa▾][⌫]|[•≡▾][1≡▾][⋮≡▾][⇤][⇥][AZ↓][¶]| Formatvorlagen-Katalog (7 Kacheln) ⌄ |[Bereich |
| [ g       ] [✂][⎘][🖌 ]|[F][K][U▾][S][x₂][x²][A▾][🖍▾][A▾] |[≡][≡][≡][≡][↕▾][▧▾][□▾]| AaBbCc AaBbCc AaBbCc ...            |Format-  |
|                                                                                                       |vorl.] [Suchen]    |
+---------------------------------------------------------------------------------------------------------------------+
| LINEAL  ┌0───────1───────2─────…───────16┐  Einzugsmarken ▽ △ □ links, Marke rechts, Tabs, grau = Seitenrand      O-05 |
+----------+--+--------------------------------------------------------------------------+--+-----------------------------+
| NAVIGATION|WL|                          ARBEITSFLÄCHE                                  |  | BEREICHE RECHTS             |
| [Seiten]  |▸ |                                                                         |R | [Eigensch.][Hinweise][Claude]|
| [Überschr]|T |              +--------------------------------+                         |A | [Formatvorlagen][Auswahl]…  |
| [Suchen]  |▭ |              |  Seite 2                       |                         |N | (andockbar, einklappbar,    |
|           |◯ |              |                                |                         |D | Blatt rückt nach links)     |
| Miniatur  |✎ |              |                                |                         |  |                             |
| Miniatur  |🔍|              +--------------------------------+                         |  | O-07, O-04, O-08            |
| O-09      |✋|              Notizen (unter der Seite, wie heute, 70-notizen.js)        |  |                             |
+-----------+--+--------------------------------------------------------------------------+--+-----------------------------+
| STATUS  Seite 2 von 5 · 312 Wörter · Sprache · Barrierefreiheit ✓        [Seite|Mehrere|Lesen] [−]──●──[+] 100 % [⤢] [Stimmung]   O-10 |
+=====================================================================================================================+
Kontextreiter (O-02): bei Auswahl erscheinen rechts neben «Ansicht» abgesetzt «Formformat» (Textfeld, Form), «Bildformat», «Tabellenentwurf» + «Tabellenlayout»,
bei Doppelklick in den Seitenrand «Kopf- und Fusszeile» (Haupttext blass).
```

### 2b Präsentation (PowerPoint-Aufbau)

```
+=====================================================================================================================+
| KOPFLEISTE  [Logo][Speichern][Rückg.▾][Wdh.][Drucken][▾]  Bibliothek › Lernplakat ▾ › Folie 3     (Bearbeiten|Vorschau) ...  [Exportieren] |
+---------------------------------------------------------------------------------------------------------------------+
| REITER  Start Einfügen Zeichnen Entwurf Übergänge Animationen Bildschirmpräsentation Aufzeichnen Überprüfen Ansicht (•Formformat) |
+---------------------------------------------------------------------------------------------------------------------+
| BAND    [Einfügen▾][✂⎘🖌]|[Neue Folie▾][Layout▾ Zurücksetzen]|Schrift (2 Zeilen)|Absatz (2 Zeilen)|[Form▾ Textfeld][Anordnen▾]|[Suchen] |
+---------------------------------------------------------------------------------------------------------------------+
| LINEAL (Null in der Folienmitte, 16…0…16, O-05)  – bei Folien nur Anzeige und Rand der Rahmen, Einzüge im Textrahmen             |
+-----------+--+--------------------------------------------------------------------------+--+-----------------------------+
| FOLIEN-   |WL|                          ARBEITSFLÄCHE                                  |  | BEREICHE RECHTS             |
| MINIATUREN|  |              +--------------------------------+                         |  | [Eig.][Hinw.][Claude]       |
| 1 [Folie] |  |              |  Folie 3 (16:9, Platzhalter    |                         |  | [Formatvorl.][Auswahl][Ebenen]|
| 2 [Folie] |  |              |  gestrichelt)                  |                         |  |                             |
| 3 [Folie] |  |              +--------------------------------+                         |  |                             |
| (O-09)    |  |              Notizen (einklappbar)                                      |  |                             |
+-----------+--+--------------------------------------------------------------------------+--+-----------------------------+
| STATUS  Folie 3 von 8 · Sprache · Barrierefreiheit ✓ · Notizen        [Normal|Sortierung|Lesen|▶] [−]──●──[+] 114 % [⤢] [Stimmung]  |
+=====================================================================================================================+
Masteransicht: eigener Reiter «Folienmaster» ersetzt Entwurf/Übergänge/Animationen/Bildschirmpräsentation/Aufzeichnen (wie PowerPoint [gelesen programm-powerpoint.md:94-95]); Schliessen-Knopf rechts. Der Master selbst gehört zu K-09, der Reiter zu O-02.
```

---

## 3. Zuordnung aller heutigen Band-Befehle

Quelle der Liste: `src/js/14-band.js:192-281` (REITER, Stand main f7fef59), die zwei per M21 verborgenen Reiter (Material, Export) und die Einträge, die M21 verbirgt [gelesen 14-band.js:288-303]. Kürzel: **Dok** = A4-Dokument (`art` dokument), **Präs** = Präsentation. «Fkt» = Funktions-ID, danach der echte Befehl aus `LW.funktionEcht` [gelesen, Auszug aus allen `*.js`: W17→`vorlagen.verwalten`, W18→`format.uebertragen`, W19→`liste.punkt`, W20→`tabelle.werkzeug`, W21→`text.marker`, W22→`kopffuss.zeigen`, W23→`verzeichnis.zeigen`, W24→`navigation.zeigen`, W25→`fussnote.band`, W26→`verweise.zeigen`, W27→`bild.beschriftung`, W28→`fassung.zeigen`, W29→`felder.zeigen`, W30→`bausteine.zeigen`, W31→`serie.zeigen`, W32→`schaubild.einfuegen`, W33→`diagramm.einfuegen`, W34→`formel.einfuegen`, W35→`barrierefrei.pruefen`, W36→`import.docx`, W37→`export.docx`, W38→`export.pdf-dialog`, P1→`folien.format`, P2→`master.zeigen`, P3→`folien.layout`, P4→`design.zeigen`, P5→`folien.nummern`, P6→`seiten.sortieren`, P7→`form.einfuegen`, P8→`ausrichten.zeigen`, P12→`bild.werkzeug`, P13→`symbole.zeigen`, P14→`medium.einfuegen`, P15→`spruenge.zeigen`, P17→`schau.zeigen`, P18→`referent.zeigen`, P19→`notizen.zeigen`, P20→`uebergang.zeigen`, P21→`animation.zeigen`, P22→`zeichnen.zeigen`, P23→`aufnahme.zeigen`, P24→`handzettel.zeigen`, P26→`import.pptx`, P27→`export.pptx`, W1→`sprache.pruefen`, W2→`sprache.pruefsprache`, W3→`hilfe.grammatik`, W4→`sprache.autokorrektur`, W5→`sprache.silbentrennung`, W6→`hilfe.synonyme`, W7→`zaehlen.zeigen`, W8→`sprache.lesbarkeit`, W9→`vorlesen.zeigen`, W10→`hilfe.uebersetzen`, W11→`suchen.oeffnen`, W12→`kommentar.band`, W14→`vergleich.zeigen`, W15→`fassungen.zeigen`, W16→`schutz.zeigen`]. P9 (`schaubild.einfuegen`) ist mit W32 verschmolzen.

Neue Reiter **Dok**: Start · Einfügen · Zeichnen · Entwurf · Layout · Referenzen · Sendungen · Überprüfen · Ansicht. Neue Reiter **Präs**: Start · Einfügen · Zeichnen · Entwurf · Übergänge · Animationen · Bildschirmpräsentation · Aufzeichnen · Überprüfen · Ansicht (+ «Folienmaster» in der Masteransicht).

### 3a Tabelle (alt → neu)

**Alter Reiter «Start»**
| ID (Befehl/Fkt) | Heutiger Name | Neu: Reiter / Gruppe | Grösse | Bemerkung |
|---|---|---|---|---|
| `bearbeiten.einfuegen` | Einfügen | Start / Zwischenablage | g▾ | Menü: «Ohne Formatierung» = `objekt.einfuegen-original` [gelesen Befehlsliste] [vermutet passend] |
| `bearbeiten.ausschneiden` | Ausschneiden | Start / Zwischenablage | s (3er-Stapel) | wie Foto W1 |
| `bearbeiten.kopieren` | Kopieren | Start / Zwischenablage | s | |
| W18 `format.uebertragen` | Format übertragen | Start / Zwischenablage | s | gleicher Zustand wie Werkzeugleiste (`LW.pinselAktiv`) |
| Feld `text.schrift` / `vorlage.schrift` | Schriftart | Start / Schrift Zeile 1 | Auswahlfeld | `LW.direkt.befehl('schrift')`, `LW.SCHRIFTEN` |
| Drehregler `text.groesse` / `vorlage.groesse` | Schriftgrösse (Regler) | Start / Schrift Zeile 1 | Zahlenfeld + A▲ A▼ (s) | **E-O2**; Drehregler bleibt als Zweitdarstellung im Panel |
| `text.fett`, `text.kursiv`, `text.unterstrichen` | F K U | Start / Schrift Zeile 2 | s | U▾ in Word: hier noch ohne Menü |
| `vorlage.farbe` (Menü `menuFarbe`) | Schriftfarbe | Start / Schrift Zeile 2 | s▾ | Farbstrich bleibt |
| W21 `text.marker` (Menü) | Textmarker | Start / Schrift Zeile 2 | s▾ | |
| `text.format-weg` | Formatierung löschen | Start / Schrift Zeile 1 | s | |
| `liste.punkt` | Aufzählung | Start / Absatz Zeile 1 | s▾ | |
| `liste.nummer` | Nummerierung | Start / Absatz Zeile 1 | s▾ | |
| W19 (Menü Einrücken/Ausrücken) | Listen | Start / Absatz Zeile 1 | s▾ «Mehrstufige Liste» | Einrücken `liste.einruecken`, Ausrücken `liste.ausruecken` zusätzlich als 2 s |
| `text.ausrichtung` (Menü `menuAusrichtung`) | Ausrichtung | Start / Absatz Zeile 2 | 3 s (links, Mitte, rechts) + Blocksatz | Befehle `text.aus-links/-mitte/-rechts` existieren [gelesen 12-text.js:154-159]; Blocksatz fehlt → NO-04 |
| `vorlage.zeilenhoehe` (Menü `menuZeilen`) | Zeilenabstand | Start / Absatz Zeile 2 | s▾ | |
| `tabelle.werkzeug` / W20 | Tabelle | **Einfügen** / Tabelle | g▾ | steht heute doppelt (Start und Einfügen); ein Ort (Word: nur Einfügen). Befehl bleibt |
| `ansicht.absatzmarken` | Absatzmarken | Start / Absatz Zeile 1 | s (Schalter ¶) | wie Foto |
| Feld `vorlage.setzen` (Auswahlfeld) | Formatvorlage des Absatzes | Start / Formatvorlagen | Katalog ⌄ (O-04) | Auswahlfeld entfällt, Katalog führt denselben Befehl aus |
| W17 `vorlagen.verwalten` | Formatvorlagen (Dialog) | Start / Formatvorlagen | g «Bereich Formatvorlagen» | öffnet Bereich rechts (O-04); der Dialog bleibt im Bereich unter «Verwalten» |
| W11 `suchen.oeffnen` | Suchen und Ersetzen | Start / Bearbeiten (rechts) | g | [vermutet] Word-Windows hat «Suchen» dort; auf dem Foto W1 nicht sichtbar. Öffnet zugleich den Navigationsbereich «Suchen» (O-09) |

**Alter Reiter «Einfügen»**
| ID | Heutiger Name | Neu | Grösse | Bemerkung |
|---|---|---|---|---|
| `seite.neu` | Neue Seite / Neue Folie | Dok: Einfügen / Seiten · Präs: Start / Folien und Einfügen | g▾ | Namenswechsel Seite/Folie bleibt (`seitenWort`) |
| `seitenvorlage.zeigen` | Aus Vorlage (Gestaltung) | Dok: Einfügen / Seiten | g | entspricht «Deckblatt▾» |
| W20 `tabelle.werkzeug` | Tabelle | Einfügen / Tabelle | g▾ | |
| `tabelle.stil` | Tabellenstil | Kontextreiter Tabellenentwurf | k/g▾ | aus Einfügen verschoben (Word hat ihn nicht dort) |
| P12 `bild.werkzeug` (M21 verborgen) | Bilder | Einfügen / Grafiken | g▾ | **E-O1**; Menü = Material «Fotos, Illustrationen, Figuren, Muster, Im Web suchen» |
| P7 `form.einfuegen` (M21 verborgen) | Formen | Einfügen / Grafiken | g▾ | **E-O1**; Menü = Material «Formen» |
| W32/P9 `schaubild.einfuegen` (M21 verborgen) | SmartArt | Einfügen / Grafiken | g▾ | **E-O1**; Material «Schaubilder» |
| W33 `diagramm.einfuegen` (M21 verborgen) | Diagramme | Einfügen / Grafiken | g▾ | **E-O1**; Material «Diagramme» |
| P13 `symbole.zeigen` (M21 verborgen) | Symbole | Einfügen / Grafiken | g | **E-O1**; entspricht «Piktogramme»; Menü: Icons, Piktogramme, Emojis |
| W34 `formel.einfuegen` | Formeln | Einfügen / Symbole | g▾ | wie Word «Formel» |
| `sonderzeichen.zeigen` | Sonderzeichen | Einfügen / Symbole | g | = «Erweitertes Symbol» |
| W30 `bausteine.zeigen` | Bausteine | Einfügen / Text | g | |
| `kasten.einfuegen` | Baustein (Kasten) | Einfügen / Text | k (3er-Stapel) | |
| `autotext.einfuegen` | Textbaustein einfügen | Einfügen / Text | k | |
| `autotext.zeigen` | Textbausteine verwalten | Einfügen / Text | k | |
| `vault.suche` | Im Vault suchen | Einfügen / Bibliothek | g | |
| P14 `medium.einfuegen` | Video und Audio | Einfügen / Medien | g▾ | |
| P15 `spruenge.zeigen` | Links | Einfügen / Verknüpfungen | g | zusätzlich `link.einfuegen` (Link), `sprungknopf.einfuegen` (Sprungknopf) als Menü [gelesen 55-verweise.js:510, 61-spruenge.js:314] |
| W27 `bild.beschriftung` | Bildbeschriftung | **Referenzen** / Beschriftungen | g | wie Word «Beschriftung einfügen» |

**Alter Reiter «Material»** (M21: verborgen; Befehl `material.zeigen` mit Reiter-Argument)
| Material-Art | Neu | Grösse | Bemerkung |
|---|---|---|---|
| fotos | Einfügen / Grafiken / Bilder▾ | Menüpunkt | **E-O1** |
| illustrationen, figuren, muster | Einfügen / Grafiken / Bilder▾ | Menüpunkt | |
| icons, piktogramme, emojis | Einfügen / Grafiken / Piktogramme▾ | Menüpunkte | |
| formen | Einfügen / Grafiken / Formen▾ | | |
| schaubilder | Einfügen / Grafiken / SmartArt▾ | | |
| diagramme | Einfügen / Grafiken / Diagramm▾ | | |
| farben | Entwurf / Farben▾ | g▾ | Farbkarte des Dokuments, wie Word «Farben» |
| web («Im Web suchen») | Einfügen / Grafiken / Bilder▾ | Menüpunkt | |

**Alter Reiter «Gestaltung»**
| ID | Heutiger Name | Neu | Grösse | Bemerkung |
|---|---|---|---|---|
| `vorlagenpaket.zeigen` | Vorlagen und Designsysteme | Entwurf / Designs | g▾ | = «Designs» |
| P1 `folien.format` | Folienformat | Präs: Entwurf / Anpassen | g▾ «Foliengrösse» | |
| P2 `master.zeigen` | Folienmaster | Präs: Ansicht / Mastersichten | g | startet Reiter «Folienmaster» |
| P3 `folien.layout` | Folienlayouts | Präs: Start / Folien | k▾ «Layout» | `folien.layout-zuruecksetzen` als «Zurücksetzen» k [gelesen Befehlsliste] |
| P4 `design.zeigen` | Designs | Präs: Entwurf / Designs | Katalog ⌄ (O-04) | Dok: im Knopf «Designs» |
| P5 `folien.nummern` | Foliennummern | Präs: Einfügen / Text | g | |
| P8 `ausrichten.zeigen` | Ausrichten | Dok: Layout / Anordnen · Präs: Start / Zeichnen «Anordnen▾» | g▾ | auch im Kontextreiter |
| `seite.quer` | Quer / Hoch | Dok: Layout / Seite einrichten | g▾ «Ausrichtung» | |
| W22 `kopffuss.zeigen` | Kopf- und Fusszeile | Dok: Einfügen / Kopf- und Fusszeile | g▾ | öffnet auch den Kontextreiter «Kopf- und Fusszeile» (O-02) |
| W5 `sprache.silbentrennung` | Silbentrennung | Dok: Layout / Seite einrichten | k▾ | wie Word |
| P20 `uebergang.zeigen` | Übergänge | Präs: Reiter Übergänge | Katalog ⌄ (O-04) | |
| P21 `animation.zeigen` | Animationen | Präs: Reiter Animationen | g▾ | |

**Alter Reiter «Verweise»** (heute: Dok)
| ID | Name | Neu | Grösse |
|---|---|---|---|
| W23 `verzeichnis.zeigen` | Inhaltsverzeichnis | Referenzen / Inhaltsverzeichnis | g▾ |
| W24 `navigation.zeigen` | Navigation | Ansicht / Anzeigen | Kästchen «Navigationsbereich» (gedrückt-Zustand vorhanden [gelesen 54-navigation.js:79-81]) |
| W25 `fussnote.band` | Fussnoten | Referenzen / Fussnoten | g «Fussnote einfügen»; `fussnote.einfuegen`, `fussnoten.zeigen` als Menü/k |
| W26 `verweise.zeigen` | Verweise und Links | Einfügen / Verknüpfungen | g «Querverweis» (`verweis.einfuegen`), «Textmarke»; Dialog für alles |

**Alter Reiter «Felder»**
| ID | Name | Neu | Grösse |
|---|---|---|---|
| W29 `felder.zeigen` | Ausfüllfelder | Einfügen / Felder | g **E-O4** (`felder.einfuegen` als Menü) |
| W31 `serie.zeigen` | Seriendruck | Sendungen / Seriendruck | g (**E-O3**) |
| W28 `fassung.zeigen` | Lehr- und Lernendenfassung | Überprüfen / Schützen | g **E-O4** |

**Alter Reiter «Prüfen»**
| ID | Name | Neu | Grösse |
|---|---|---|---|
| W7 `zaehlen.zeigen` | Wörter zählen | Überprüfen / Dokumentprüfung | s (3er-Stapel) |
| W1 `sprache.pruefen` | Rechtschreibung | Überprüfen / Dokumentprüfung | g (wie Editor) |
| `sprache.wellen` | Wellenlinien | Überprüfen / Sprache | Kästchen |
| W2 `sprache.pruefsprache` | Prüfsprache | Überprüfen / Sprache | g▾ «Sprache» |
| W3 `hilfe.grammatik` | Grammatik | Überprüfen / Dokumentprüfung | k |
| W4 `sprache.autokorrektur` | Autokorrektur | Überprüfen / Sprache | k |
| W6 `hilfe.synonyme` | Thesaurus | Überprüfen / Dokumentprüfung | s |
| `stilsuche.zeigen` | Stilsuche | Überprüfen / Dokumentprüfung | g |
| `pruefregeln.zeigen` | Prüfregeln | Überprüfen / Lernwerkzeug | g |
| `pruefregeln.zeit` | Zeitbilanz | Überprüfen / Lernwerkzeug | k |
| `pruefregeln.lernziele` | Lernziele prüfen | Überprüfen / Lernwerkzeug | k |
| W8 `sprache.lesbarkeit` | Lesbarkeit | Überprüfen / Dokumentprüfung | k |
| W9 `vorlesen.zeigen` | Vorlesen | Überprüfen / Sprache | g «Laut vorlesen» |
| W10 `hilfe.uebersetzen` | Übersetzen | Überprüfen / Sprache | g▾ |
| W12 `kommentar.band` | Kommentare | Überprüfen / Kommentare | g «Neuer Kommentar» (`kommentar.neu`) + k: `kommentar.vorheriger`, `kommentar.naechster`, `kommentar.zeigen` |
| W14 `vergleich.zeigen` | Vergleichen | Überprüfen / Vergleichen | g▾ |
| W16 `schutz.zeigen` | Schutz | Überprüfen / Schützen | g |
| W35 `barrierefrei.pruefen` | Barrierefreiheit | Überprüfen / Barrierefreiheit | g▾ |

**Alter Reiter «Ansicht»**
| ID | Name | Neu | Grösse |
|---|---|---|---|
| P6 `seiten.sortieren` | Seiten sortieren | Ansicht / Ansichten | g «Seitensortierung» (Foliensortierung) |
| `lineal.zeigen` | Lineal | Ansicht / Anzeigen | Kästchen |
| `pdfwerkstatt.zeigen` | PDF-Werkstatt | Ansicht / Fenster | g |
| P17 `schau.zeigen` | Präsentation | Präs: Bildschirmpräsentation / Starten | g «Vom Anfang» (`schau.start`) + g «Ab der aktuellen Folie» (`schau.start-aktuell`) | Dok: Ansicht / Ansichten g |
| P18 `referent.zeigen` | Referentenansicht | Präs: Bildschirmpräsentation | g |
| P19 `notizen.zeigen` | Notizen | Ansicht / Anzeigen | g (Schalter, wie Foto P7) |
| P22 `zeichnen.zeigen` | Zeichnen | Reiter Zeichnen | g (**E-O3**) |
| P23 `aufnahme.zeigen` | Aufzeichnen | Präs: Reiter Aufzeichnen · Dok: Zeichnen / Aufnahme | g▾ |

**Alter Reiter «Export»** (M21: verborgen; bleibt nach M21 aus dem Band; nichts geht verloren)
| ID | Name | Bleibt in |
|---|---|---|
| W38 `export.pdf-dialog` (+ `export.pdf`, `export.broschuere`, `export.pdf-formular`, `app.drucken`) | PDF | Kopf «Exportieren» → Ansicht Export; Drucken zusätzlich in der Schnellzugriffsleiste (O-03) |
| W37 `export.docx`, P27 `export.pptx`, P24 `handzettel.zeigen`, `projekt.speichern` | Word, PowerPoint, Handzettel, Projektdatei | Ansicht Export (wie heute); Projektdatei auch im Menü «…» der Schnellzugriffsleiste |
| W36 `import.docx`, P26 `import.pptx`, `import.html`, `projekt.laden` | Übernehmen | Bibliothek «Datei übernehmen» (wie heute) |
| W15 `fassungen.zeigen` | Sichern und Fassungen | Menü am Dokumenttitel (wie heute [gelesen 16-rahmen.js:141]) und Schnellzugriff-Menü «…» |

**Ausserhalb der Reiter**
| Teil | Heute | Neu |
|---|---|---|
| `bearbeiten.rueckgaengig`, `bearbeiten.wiederholen` (Knöpfe `data-verlauf` in `#lw-band-verlauf`) [gelesen 14-band.js:725-735] | links der Reiter | Schnellzugriffsleiste (O-03), gleiche Knöpfe, nur umgesetzt |
| Klappe «Werkzeugzeile ein-/ausklappen» (`#lw-band-klappe`) | rechts der Reiter | bleibt (Word hat denselben Pfeil rechts) |
| Knopf «Mehr» (`ordne()`) | Zeilenende | ersetzt durch Gruppen-Überlauf (O-11) |

### 3b Kontextreiter des Zweigs `hybrid-bau` (Stand f884178, nur gelesen) → neue Gestaltung

Alle diese Befehle sind **nicht** in `LW.BAND`, sondern in `KONTEXT` [gelesen hybrid-bau 14-band.js]. Die Befehlsliste, die Hybrid belegt, bleibt gültig; hier steht nur die Einordnung in Gruppen und Grössen nach dem Foto «Formformat» [Foto, programm-powerpoint.md:20] und «Tabellenentwurf/-layout» [programm-powerpoint.md:108].

| Neuer Reiter | Gruppe | Befehle (Zweig) | Grösse |
|---|---|---|---|
| **Formformat** (Textrahmen, Form, mehrere Objekte) | Einfügen | `form.eigenschaften` («Form bearbeiten», nur bei Form) | g |
| | Formenstile | `rahmen.gestalten`, `rahmen.stil-kopieren`, `rahmen.stil-einfuegen`, `rahmen.stil-entfernen` | g + s-Stapel |
| | Anordnen | `objekt.vorn`, `objekt.vor`, `objekt.zurueck`, `objekt.hinten` (g, ohne Objekt grau), `ausrichten.zeigen`, `objekt.gruppieren`, `objekt.gruppe-aufheben`, `objekt.sperren`, `objekt.entsperren` | g |
| | Drehen | `ausrichten.drehen90`, `ausrichten.drehung-null` | g▾ |
| | Grösse | `objekt.lage` («Lage und Grösse», Dialog) | Zahlenfelder Höhe/Breite/X/Y (neu, über `O.setze`), Dialog bleibt |
| | Weiteres | `objekt.link`, `objekt.fassung-alle` (Menü), `objekt.duplizieren`, `objekt.loeschen` | g/k |
| **Bildformat** | Bild | `bild.ersetzen`, `bild.zuschneiden`, `bild.zuschneiden-prozent`, `bild.drehen` (links/rechts), `bild.verhaeltnis` | g/s |
| | Beschreiben | `bild.alttext`, `bild.beschriftung` | g |
| | Platzierung | `bild.loesen`, `bild.einsetzen` | g |
| | Anordnen | `objekt.vorn`, `objekt.hinten`, `ausrichten.zeigen`, `objekt.lage`, `rahmen.gestalten`, `objekt.link`, `objekt.duplizieren`, `objekt.loeschen` (nur freies Bild), `bild.werkzeug` («Alle Bildwerkzeuge») | g/k |
| **Tabellenentwurf** (E-O7) | Stil | `tabelle.stil` (Menü), `tabelle.ampel` (Menü) | g▾ / Katalog (O-04, später) |
| | Optionen | `tabelle.kopfzeile` (Schalter, `gedrueckt`) | Kästchen (löst Mangel 3: sichtbarer Zustand) |
| **Tabellenlayout** (E-O7) | Zeilen und Spalten | `tabelle.zeile-oben`, `tabelle.zeile-unten`, `tabelle.spalte-links`, `tabelle.spalte-rechts`, `tabelle.zeile-loeschen`, `tabelle.spalte-loeschen`, `tabelle.loeschen` | k (3er-Stapel) |
| | Zellgrösse | `tabelle.breiten`, `tabelle.teilen` | g |
| | Daten | `tabelle.sortieren-auf`, `tabelle.sortieren-ab` | s |
| **Kopf- und Fusszeile** (neu) | Einfügen / Navigation / Optionen / Schliessen (Word: Foto-Bericht [gelesen programm-word.md:117-119]) | Befehle `kopffuss.zeigen` + Optionen aus `51-kopffuss.js`; Schliessen = Rückkehr | g |
| **Folienmaster** (neu, nur Präs) | Master / Layout / Bearbeiten | `master.zeigen`, `folien.layout`, `folien.layout-zuruecksetzen`; Master selbst K-09 | g |
| **Lernpfad** (NO-02) | Baustein / Seite | `lp.baustein.einfuegen`, `.duplizieren`, `.hoch`, `.runter`, `.loeschen`, `lp.seite.neu`, `lp.seite.eigenschaften`, `lp.zonen` | g/k |

### 3c Was es bei Word/PowerPoint gibt und im Werkzeug heute fehlt

| Word / PowerPoint | Im Werkzeug | Bauschritt |
|---|---|---|
| Katalog Formatvorlagen mit Vorschau, Bereich Formatvorlagen | Auswahlfeld und Dialog (`vorlagen.verwalten`) | **O-04** |
| Schnellzugriffsleiste | nur Rückgängig/Wiederholen im Band | **O-03** |
| Lineal mit Einzügen und Tabs | nur Anzeige (cm, Ränder, Spalten) [gelesen 79-lineal.js:1-9] | **O-05** (Tabs: wartet auf K-05) |
| Auswahlbereich | fehlt | **O-08** (Augen/Namen: wartet auf K-08) |
| Navigationsbereich mit Miniaturen, Überschriften, Suchen | Reiter Seiten/Gliederung/Ziele; Suche als schwebende Leiste [gelesen 11-seiten.js:355-356, 32-suchen.js:301] | **O-09** |
| Statusleiste mit Zoomregler, Ansichtsknöpfen, Prüfstatus | Zoom als schwebende Pille [gelesen 19-zoomleiste.js] | **O-10** |
| Gruppen-Überlauf bei schmalem Fenster | «Mehr»-Knopf; bei 720 px überlappen Gruppen [gemessen gegenpruefung.md Mangel 10, browser-ist.md Fehler 2] | **O-11** |
| Kontextreiter Formformat/Bildformat/Tabelle/Kopf- und Fusszeile | Zweig `hybrid-bau` hat Objekt, Bild, Tabelle | **O-02** (nach Merge) |
| Zahlenfelder im Band (Einzug, Abstand, Höhe, Breite, Dauer) | nicht vorhanden | **O-01** (Feldart) + K-05/K-13 für Wirkung |
| Blocksatz | fehlt (nur 3 Ausrichtungen) | **NO-04** |
| durchgestrichen, hoch, tief, Gross/Klein, Zeichenabstand, Texteffekte | fehlt | **NO-04** (Texteffekte: **nicht drin**) |
| Mehrstufige Liste, Sortieren, Absatzschattierung, Absatzrahmen | fehlt (Vorlage kennt `ebene`, `flaeche`, `linie*` [gelesen 06-modell.js:411-417]) | **NO-04** (Liste: K-05) |
| Seitenränder, Grösse, Spalten, Umbrüche, Zeilennummern, Seitenumbruch | fehlt (Ränder nur fest `doc.raender` [gelesen 06-modell.js:236]) | **K-13** (Umbruch: K-04) |
| Position, Zeilenumbruch (Umfluss) | fehlt | **K-07** |
| Spiegeln | fehlt | **K-11** |
| Ebenen-Bereich | fehlt | **K-08** + O-08 |
| Absatzabstand (Entwurf), Als Standard festlegen | fehlt als Band-Knopf | **K-05** |
| Seitenfarbe, Wasserzeichen | fehlt für Dokumente (PDF-Werkstatt hat Wasserzeichen nur im PDF [vermutet]) | **nicht drin** (Vorschlag NO-05 nur auf Wunsch) |
| Screenshot, 3D-Modelle, WordArt, Initial, Objekt, Cameo | nicht vorhanden | **nicht drin** (Browser-Grenze bzw. nicht gewünscht) |
| Diktieren | «auf Wunsch nicht gebaut» [gelesen 14-band.js:20, einschr W9] | **nicht drin** |
| Änderungen nachverfolgen, Markup, Annehmen/Ablehnen | Entscheid David 26.11. nicht gebaut [gelesen 14-band.js:28] | **nicht drin** (E-O8) |
| Endnote, Nächste Fussnote, Notizen anzeigen, Text hinzufügen (Verzeichnis) | fehlt (Fussnote vorhanden) | **nicht drin** (Vorschlag: bei X-01 mit Fussnoten prüfen) |
| Zitate, Literaturverzeichnis, Stilwahl | Module `00b-zitat-einfuegen.js`, `10b-zitat-anbindung.js` existieren, Befehl nicht gefunden [gelesen Dateiliste, Befehlsliste] | **offen**: Modulinhalt nicht gelesen |
| Index einfügen/aktualisieren, Eintrag markieren | Befehle `stichwort.setzen`, `stichworte.zeigen` vorhanden, nicht im Band | **O-02** (Referenzen / Index) |
| Abbildungsverzeichnis | `verzeichnis.einfuegen` (Argument Art) [gelesen 53-verzeichnis.js:173] | **O-02** (Menüpunkt) |
| Datum und Uhrzeit, Feld | `felder.einfuegen` (Ausfüllfeld-Arten) [gelesen 36-felder.js:232]; Datumsfeld [nicht geprüft] | **O-02** prüft |
| Textfeld (Einfügen) | Befehl `textrahmen.neu` existiert, nur in der Werkzeugleiste [gelesen 13-objekte.js:1035] | **O-02** (Einfügen / Text) + O-06 |
| Zeichnen-Reiter (Stifte), Radierer | `zeichnen.zeigen` (P22) | **O-02** (Reiter); Stiftleiste selbst nicht prüfbar [nicht geprüft 75-zeichnen.js] |
| Alt-Tastenhinweise | fehlt | **NO-03** |
| Lernpfad-Befehle im Band | fehlen | **NO-02** |
| Webansicht, Plastischer Reader, Fokus, Modi, Neues Fenster, Fenster wechseln, Makros, Teilen | nicht vorhanden | **nicht drin** (Fokus/Lesemodus: Wunsch an David) |
| Entwurfsvorschläge (Designer), Add-Ins, Vertraulichkeit | nicht vorhanden | **nicht drin** |

---

## 4. Bauschritte

Gemeinsamer Aufbau der neuen Dateien (alle Schritte beziehen sich darauf). Reihenfolge in `src/REIHENFOLGE.json`: JS direkt nach `js/14-band.js`; CSS direkt nach `css/31-band.css` [gelesen REIHENFOLGE.json: Liste]. Jeder Schritt trägt seine Zeilen selbst ein; Zusammenführungs-Konflikte in der Liste sind nur Zeilenkonflikte.

### O-01 Band-Gestaltung: drei Knopfgrössen, Gruppen durch Linien, Menüpfeil, Grauzustand, Tipps
- Quelle: Befunde W1 bis P7 (Grössen, Gruppen, Katalog/Zahlenfeld/Kästchen); gegenpruefung.md Mangel 3 (Zustand eines Schalters sichtbar machen) und 8 (gesperrte Knöpfe ausblenden statt grau, wo Word sie ausblendet); Wunsch aus NOTIZ/GRUNDLAGEN «drei Knopfgrössen, Gruppen nur durch Linien, Pfeilchen = Menü, Grau bleibt stehen».
- Dateien: **Neu** `src/js/14c-band-daten.js` (Hilfen, Auflösung, Prüfer `LW.bandAbdeckung`), `src/js/14d-band-zeichner.js` (Zeichner), `src/css/31b-band-office.css`; Eintrag in `src/REIHENFOLGE.json`. **Ändern: nichts.** Optional **wartet auf Freigabe**: ein Block am Ende von `src/js/14-band.js` (vor Zeile 746 `})();`) `LW.bandHilfen = { mitFokus: mitFokus, menuAn: menuAn, wahlMenu: wahlMenu, grundVon: grundVon, tippVon: tippVon, befehlVon: befehlVon, marke: marke, nameVon: nameVon, kurzVon: kurzVon, aktivVon: aktivVon };` (reine Ausgabe, kein Eingriff). Ohne Freigabe baut `14d` eine eigene Kopie dieser sechs Funktionen (rund 60 Zeilen); beim Zusammenführen wird sie durch die Ausgabe ersetzt.
- Hängt ab von: nichts. Konflikt-Dateien mit: keine, ausser der optionalen Ausgabe in `14-band.js` (Sitzung «Hybrid-Vorschläge», **wartet auf Freigabe**) und der Liste `REIHENFOLGE.json`.
- Schnittstellen: nutzt `LW.BAND` (alte Teile), `LW.befehle`, `LW.befehlAktiv`, `LW.fuehreAus`, `LW.echt`, `LW.funktion`, `LW.auskunft`, `LW.direkt` (`befehl`, `wert`, `ziel`), `LW.ui.el/sym/menu`, `LW.an(...)`, Ereignisse `auswahl`, `doc-geaendert`, `doc-geladen`, `modus`, `befehl-neu`, `ansicht` (gleiche Liste wie [gelesen 14-band.js:744-745]). Liefert `LW.bandO = { reiter(id), zeige(id), teilTyp(name, fn), neuZeichnen() }`, `LW.bandAbdeckung()` → `[]` bei Vollständigkeit, `LW.BAND_O` (neue Daten), Schalter `LW.ablage.merke('band-gestalt', 'office'|'alt')`.
- Datenformat (Skizze, ES5, wie im echten Band: Teile als Objekte, `|`-Trenner ersetzt durch Gruppen):
```js
/* 14c-band-daten.js */
(function () { 'use strict';
  var LW = window.LW, ALT = LW.BAND;                       // vollständige alte Liste, gelesen 14-band.js:282
  function alt(t) {                                         // alten Teil finden: per Funktion f oder Befehl b (+ arg)
    var hit = null;
    ALT.forEach(function (r) { r.teile.forEach(function (x) {
      if (x && ((t.f && x.f === t.f) || (t.b && x.b === t.b && JSON.stringify(x.arg || null) === JSON.stringify(t.arg || null)))) hit = hit || x; }); });
    return hit;
  }
  function T(t) { var a = alt(t) || {}, n = {}; Object.keys(a).forEach(function (k) { n[k] = a[k]; }); Object.keys(t).forEach(function (k) { n[k] = t[k]; }); return n; }
  /* gr: 'g' | 'k' | 's';  geteilt: true = Knopf plus Pfeil;  stapel: Teile übereinander */
  var G = function (id, teile, o) { o = o || {}; return { id: id, name: o.name || null, prio: o.prio || 5, fest: !!o.fest, teile: teile }; };
  LW.BAND_O = { dokument: [ { id: 'start', name: 'Start', gruppen: [
    G('zwischenablage', [ T({ b: 'bearbeiten.einfuegen', gr: 'g', geteilt: true }),
      { stapel: [ T({ b: 'bearbeiten.ausschneiden', gr: 's' }), T({ b: 'bearbeiten.kopieren', gr: 's' }), T({ f: 'W18', gr: 's' }) ] } ], { prio: 1, fest: true }),
    G('schrift', [ { zeilen: [ [ { feld: 'schrift' }, { feld: 'groesse' }, T({ b: 'text.groesse-plus', gr: 's' /* neu, ruft text.groesse auf */ }), T({ b: 'text.format-weg', gr: 's' }) ],
                               [ T({ b: 'text.fett', gr: 's' }), T({ b: 'text.kursiv', gr: 's' }), T({ b: 'text.unterstrichen', gr: 's' }), T({ f: 'W21', gr: 's', geteilt: true }), T({ b: 'vorlage.farbe', gr: 's', geteilt: true }) ] ] } ], { prio: 2 }),
    /* … Absatz, Formatvorlagen (Katalog), Bearbeiten */ ] } /* , … Einfügen … */ ], praesentation: [ /* … */ ], kontext: [ /* … */ ] };
  LW.bandAbdeckung = function () {     // jede alte ID (b oder f) muss in LW.BAND_O vorkommen oder in AUSNAHMEN stehen
    var da = {}; /* alle b/f aus LW.BAND_O sammeln, inkl. stapel/zeilen */ var AUSNAHMEN = { 'export.pdf-dialog': 'Kopf Exportieren', /* … Export, Material per M21 */ };
    var fehlt = []; ALT.forEach(function (r) { r.teile.forEach(function (t) { var id = t && (t.f || t.b); if (id && !da[id] && !AUSNAHMEN[id]) fehlt.push(id); }); }); return fehlt;
  };
})();
```
  Zeichner (Kern, `14d`): je Reiter ein Behälter `#lw-band-o-inhalt` mit Gruppen `div.lw-bo-gruppe` (Rolle `group`), zwischen den Gruppen `i.lw-strich` (die Klasse gibt es schon [gelesen 14-band.js:538, 31-band.css:25]):
```js
function knopf(t, anker) {                                   // t = aufgelöster Teil
  var gr = t.gr || 'g', b = el('button', { type: 'button', class: 'lw-bo-knopf lw-bo-knopf--' + gr, 'aria-label': H.nameVon(t) },
    [bild(t), el('span', { class: gr === 's' ? 'lw-nur-leser' : 'lw-bo-wort', text: wort(t) })]);
  if (t.geteilt) { /* Pfeil als zweiter Knopf rechts/unten: öffnet t.menu() oder t.oeffne(pfeil) */ }
  else if (t.menu || t.oeffne) b.setAttribute('aria-haspopup', 'menu');
  b.addEventListener('mousedown', function (e) { e.preventDefault(); });   // Auswahl im Text behalten, wie 14-band.js:369
  b.addEventListener('click', function () { ausloesen(t, b); });
  return b;
}
/* Sonderarten über Register: LW.bandO.teilTyp('katalog', function (t) {…}) (O-04), 'zahl', 'haken', 'feld' */
```
  CSS (`31b`, Tokens aus 00-werte.css; Mindestschrift 12 px wie im Bestand [gelesen 31-band.css:49]):
```css
#lw-band.lw-band--office #lw-band-reiter, #lw-band.lw-band--office #lw-band-inhalt { display: none; }
#lw-band-o-inhalt { display: flex; align-items: stretch; gap: 0; min-height: 84px; padding: 6px 10px; overflow: hidden; }
.lw-bo-gruppe { display: flex; align-items: flex-start; gap: 2px; padding: 0 8px; }
.lw-bo-knopf--g { display: flex; flex-direction: column; align-items: center; width: auto; min-width: 52px; max-width: 78px; height: 64px; padding: 4px; border-radius: var(--r-karte); }
.lw-bo-knopf--g .lw-sym { width: 26px; height: 26px; }
.lw-bo-knopf--k { display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 8px 0 6px; border-radius: var(--r-pille); }
.lw-bo-knopf--s { display: grid; place-items: center; width: 26px; height: 24px; border-radius: 8px; }
.lw-bo-knopf[aria-disabled="true"] { opacity: var(--aus, .5); }            /* grau, bleibt stehen */
.lw-bo-knopf[aria-pressed="true"] { background-color: var(--sand-aktiv); color: var(--auf-sand); box-shadow: var(--ring); }
.lw-bo-stapel { display: flex; flex-direction: column; justify-content: space-between; height: 66px; }
```
- Schritte:
  - [ ] Prüffall zuerst (heute): im Browser `document.querySelectorAll('#lw-band-inhalt .lw-band-knopf').length` zählen und per Rechnung zeigen, dass alle Knöpfe 32 px rund und gleich gross sind (nur Symbole, ausser «wort»-Knöpfe) [vermutet aus 31-band.css:36-45]; `typeof LW.bandAbdeckung` = `'undefined'`.
  - [ ] `14c-band-daten.js` anlegen (Hilfen `T`, `G`, Auflösung, `LW.BAND_O` zunächst nur Reiter «Start» für Dok), `LW.bandAbdeckung()` schreiben.
  - [ ] `14d-band-zeichner.js`: Behälter `#lw-band-o-reiter`/`#lw-band-o-inhalt` in `#lw-band` anlegen, Klasse `lw-band--office` je nach Schalter; Reiterzeile zeichnen (Muster [gelesen 14-band.js:633-657] Knöpfe `role="tab"`, Pfeiltasten, Home/End); `LW.bandReiter` überschreiben, damit Aufrufer den neuen Reiter erreichen (es gibt ausserhalb von `14-band.js` keinen Aufrufer [gelesen: Suche `bandReiter` in `src/js`]).
  - [ ] Knopfarten g/k/s, Stapel, Zeilen, Pfeil (`geteilt`), Grauzustand (`aria-disabled`, Tipp nennt den Grund wie `tippVon` [gelesen 14-band.js:395-402]), Schalter (`aria-pressed` aus `def.gedrueckt()`), Aktualisierung bei den Ereignissen der Liste oben.
  - [ ] Sonderarten-Register `LW.bandO.teilTyp(name, fn)` mit den vier Typen (Umsetzung O-04/O-01b): `zahl` (`<input>` mit Auf/Ab-Pfeilen, Einheit, `min/max/schritt`, Pfeil hoch/runter, Umschalt = ×10 [Konzept: Spectrum NumberField `stepModifier`, gelesen 05-ui-fluent-spectrum.md:37]), `haken` (Kontrollkästchen, `role="checkbox"`), `feld` (Auswahlfeld), `katalog`.
  - [ ] Browser: Schalter auf `office` (`LW.ablage.merke('band-gestalt','office'); location.reload()`): Reiter «Start» zeigt Gruppe Zwischenablage mit grossem «Einfügen▾» und drei Symbolen gestapelt; Klick «Einfügen» fügt aus der Zwischenablage ein; «Kopieren» grau ohne Markierung; Tipp nennt den Grund. `LW.bandAbdeckung()` listet noch die IDs der noch nicht eingeordneten Reiter (Arbeitsliste), am Ende `[]`.
  - [ ] Bau `sh pruefen.sh` (Syntax JS, Klammern CSS).
  - [ ] Commit: «Band (Office-Anordnung, Schalter aus): Zeichner, Daten, drei Knopfgrössen».
- Rückweg: Schalter `band-gestalt` auf `alt` (Standard); die drei Dateien und drei Zeilen der Liste löschen. `14-band.js` ist nie verändert.
- Grösse: XL; Modell: Opus (Zeichner, Zustand, Fokus) für `14d`, Sonnet für Daten.
- Offen/Entscheid nötig: E-O2, E-O6; Freigabe `LW.bandHilfen`; ob nach dem Schalter das Band im Standard sofort `office` sein soll (nach Abnahme durch David).

### O-02 Reiter neu ordnen nach Word/PowerPoint plus Kontextreiter
- Quelle: Befunde W1 bis P7; Teil 3a/3b; GRUNDLAGEN «9 Reiter … Kontextreiter bei Auswahl»; Mängel 1 bis 10 der Gegenprüfung (die Sitzung «Hybrid-Vorschläge» behebt sie in `14-band.js`; hier nur Übernahme ihrer Logik, M-09 = Abnahme).
- Dateien: **Neu** `14c-band-daten.js` (Reiter vollständig füllen: Dok 9, Präs 10), `14e-band-kontext.js` (Kontext-Lesen und Kontextreiter-Daten), CSS in `31b-band-office.css`; Eintrag `REIHENFOLGE.json`. **Ändern: nichts** in `14-band.js`.
- Hängt ab von: O-01 (Zeichner); der Teil «Kontextreiter» zusätzlich vom Zusammenführen von `hybrid-bau` in main (wartet auf Freigabe/Merge, weil `liesKontext`, `kontextStand`, die Symbole `k-*` und die Kontext-Befehlsliste dort entstehen). Konflikt-Dateien mit: M-09 (Sitzung «Hybrid-Vorschläge», Dateien `14-band.js`, `31-band.css`, `13-objekte.js`, `60-bilder.js`): **wartet auf Freigabe**.
- Schnittstellen: nutzt `LW.BAND_O`, `LW.bandO.zeige`, im Zweig `liesKontext()` (privat in `14-band.js`) → Vorschlag: `14e` übernimmt die Logik als `LW.bandKontext.lies()` (Quelle: [gelesen hybrid-bau 14-band.js, `liesKontext`: Rahmen gewählt → Bild frei / Objekt; fest gewählter Block → Bild im Text; Schreibmarke in Tabelle → Tabelle; Fokus im Band/Menü hält den Stand]); liefert Ereignis `kontext` ({ id }) für O-11 und O-07; Regeln: Erscheinen wechselt nie den aktiven Reiter, Wegfall bringt den vorher gewählten zurück [gelesen hybrid-bau 14-band.js, `pruefeKontext`].
- Schritte:
  - [ ] Prüffall: heute gibt es 7 sichtbare Reiter (Start, Einfügen, Gestaltung, Verweise, Felder, Prüfen, Ansicht) [gelesen 14-band.js:222-257 nach M21-Filter 288-293] und keinen Reiter «Zeichnen», «Entwurf», «Layout», «Referenzen», «Sendungen», «Überprüfen» (`LW.BAND.map(r => r.name)` im Browser).
  - [ ] Reiterdaten nach Teil 3a eintragen, Gruppe für Gruppe. Beispiel Layout (Dok), mit den beschrifteten Zahlenfeldern wie im Foto W4:
```js
{ id: 'layout', name: 'Layout', gruppen: [
  G('seite', [ T({ b: 'seite.quer', gr: 'g', name: 'Ausrichtung', geteilt: true }),
    { stapel: [ T({ f: 'W5', gr: 'k', geteilt: true }) ] } /* Ränder/Grösse/Spalten: K-13, bis dahin Platzhalter grau mit Grund «kommt mit K-13» */ ]),
  G('absatz', [ { titel: 'Einzug',  zahlen: [ { zahl: 'einzug-links',  label: 'Links:',  einheit: 'cm' }, { zahl: 'einzug-rechts', label: 'Rechts:', einheit: 'cm' } ] },
                { titel: 'Abstand', zahlen: [ { zahl: 'abstand-davor', label: 'Davor:', einheit: 'Pt.' }, { zahl: 'abstand-danach', label: 'Danach:', einheit: 'Pt.' } ] } ], { name: 'Absatz' }),
  G('anordnen', [ T({ b: 'objekt.vorn', gr: 'g' }), T({ b: 'objekt.zurueck', gr: 'g' }), T({ b: 'ausrichten.zeigen', gr: 'g', geteilt: true }), T({ b: 'objekt.gruppieren', gr: 'g' }), T({ b: 'ausrichten.drehen90', gr: 'g' }) ]) ] }
```
  Zahlenfelder Einzug/Abstand wirken erst mit K-05 (Absatz-Direktfelder); bis dahin schreiben sie in die Formatvorlage (`einzugLinks` usw. in mm [gelesen 06-modell.js:418]) und zeigen im Tipp «Formatvorlage «X»» (gleiches Muster wie Schriftgrösse [gelesen 14-band.js:461-468]).
  - [ ] Präsentation: Reiter Übergänge, Animationen, Bildschirmpräsentation, Aufzeichnen aus den Befehlen P20, P21, P17/`schau.start`/`schau.start-aktuell`, P18, P23 (Teil 3a); fehlende Kästchen (z. B. «Anzeigedauern verwenden») nicht anlegen, bevor es dafür Befehle gibt (**nicht drin**, nicht stillschweigend: steht in 3c).
  - [ ] Neue, bisher unverknüpfte Befehle einordnen: `textrahmen.neu` (Einfügen/Text), `stichwort.setzen` und `stichworte.zeigen` (Referenzen/Index), `verzeichnis.einfuegen` (Menü Inhaltsverzeichnis), `link.einfuegen`, `sprungknopf.einfuegen`, `verweis.einfuegen` (Einfügen/Verknüpfungen), `fussnote.einfuegen`, `fussnoten.zeigen`, `felder.einfuegen`, `kommentar.neu/-.vorheriger/-.naechster/-.zeigen`, `schau.start`, `schau.start-aktuell`, `folien.layout-zuruecksetzen`, `objekt.einrasten` (Kästchen «Führungslinien/Einrasten»).
  - [ ] Kontextreiter nach Teil 3b in `14e-band-kontext.js`; Textrahmen/Form → «Formformat», Bild → «Bildformat», Tabelle → «Tabellenentwurf» + «Tabellenlayout» (E-O7); «Kopf- und Fusszeile» bei Doppelklick in den Seitenrand (Auslöser: Ereignis aus `51-kopffuss.js`, [vermutet: heute nur Dialog `kopffuss.zeigen`, gelesen 51-kopffuss.js:138]; braucht eine Rand-Doppelklick-Erkennung, die es im Editor noch nicht gibt [vermutet]), «Folienmaster» (K-09 zuerst).
  - [ ] `LW.BAND` bei Aktivierung durch die aufgelösten neuen Reiter ersetzen (Befehlsfeld liest `r.name` und `t.f` [gelesen 18-befehlsfeld.js:10-16]); die M21-verborgenen Reiter «Material» und «Export» als `verborgen`-Reiter anhängen, damit die Befehlssuche sie weiter findet. Sonst nennt «Befehle suchen» alte Reiternamen.
  - [ ] Browser: Dok zeigt 9 Reiter in der Reihenfolge von Word; Präsentation 10; bei Auswahl eines Textrahmens erscheint «Formformat» abgesetzt rechts, ändert den aktiven Reiter nicht; Auswahl aufheben bringt den vorherigen zurück; `LW.bandAbdeckung()` ergibt `[]`; «Befehle suchen» findet «Bilder» («unter: Reiter Einfügen»).
  - [ ] Bau `sh pruefen.sh`. Commit: «Band: Reiter nach Word/PowerPoint, Kontextreiter».
- Rückweg: Schalter `band-gestalt` = `alt`; `14e` und die Reiterdaten entfernen.
- Grösse: L (Daten, Sonnet), M (Kontext, Opus); Modell: Sonnet für Daten, Opus für Kontext.
- Offen/Entscheid nötig: E-O1, E-O3, E-O4, E-O7, E-O9; wo der Doppelklick-Auslöser für «Kopf- und Fusszeile» herkommt; Zahlenfelder Einzug/Abstand hängen an K-05.

### O-03 Schnellzugriffsleiste
- Quelle: Word- und PowerPoint-Titelleiste [programm-word.md:22, programm-powerpoint.md:9]; Word-Liste «Quick Access Toolbar» (14 Einträge, eigene Zuordnung, kein Reiter) [gelesen 04-cmdids.md:120].
- Dateien: **Neu** `src/js/16b-schnellzugriff.js`, `src/css/11b-schnellzugriff.css`; Eintrag `REIHENFOLGE.json`. **Ändern: nichts** (Behälter `#lw-schnell` wird per JS vor `#lw-pfad` in `.lw-kopf-links` eingefügt [gelesen 20-geruest.html:62-65]). Die zwei Verlaufs-Knöpfe, die `14-band.js` beim Start in `#lw-band-verlauf` legt [gelesen 14-band.js:729-736], werden **verschoben** (`appendChild` bewegt das Element samt Ereignissen); `14-band.js` findet sie weiter über `[data-verlauf]` [gelesen 14-band.js:717-719].
- Hängt ab von: nichts. Konflikt-Dateien mit: keine (16-rahmen.js nur gelesen; M-03 bearbeitet 16-rahmen.js, daher dort nichts ändern).
- Schnittstellen: nutzt `LW.fuehreAus`, `LW.jetztSpeichern` [gelesen 16-rahmen.js:541], `LW.ablage.gemerkt/merke`, Befehle `app.drucken`, `projekt.speichern`, `fassungen.zeigen`; neuer Befehl `dokument.speichern` (ruft `LW.jetztSpeichern(true)`, Kürzel ⌘S gibt es schon in `16-rahmen.js:615`, daher ohne Kürzel anmelden). Liefert `LW.schnellzugriff = { liste(), setze(ids) }` (Liste der Befehls-IDs, gemerkt unter `schnell`).
- Schritte:
  - [ ] Prüffall: im Browser steht links der Reiter nur Rückgängig/Wiederholen (`#lw-band-verlauf` hat 2 Kinder); in der Kopfleiste steht nichts dazwischen.
  - [ ] Modul bauen: Standardliste Speichern, Rückgängig▾ (Menü mit letzter Aktion: `LW.verlaufStand().letzter`), Wiederholen, Drucken (nur wenn `LW.befehlAktiv('app.drucken') === true`, sonst grau mit dem Grund aus der Hilfe [gelesen 14-band.js:270-271]), «▾ Anpassen» (Menü mit Haken je Befehl, Liste = `LW.befehle`, die ein Symbol haben).
```js
LW.befehl('dokument.speichern', { titel: 'Speichern', aktiv: function () { return LW.zustand.doc ? true : 'Öffne zuerst ein Dokument.'; },
  ausfuehren: function () { LW.jetztSpeichern(true).then(function (ok) { if (ok) LW.ui.toast('Gespeichert.', 'ok'); }); return true; } });
LW.an('start', function () {
  var links = document.querySelector('.lw-kopf-links'), pfad = document.getElementById('lw-pfad'); if (!links || !pfad) return;
  var kapsel = LW.ui.el('div', { id: 'lw-schnell', role: 'toolbar', 'aria-label': 'Schnellzugriff' }); links.insertBefore(kapsel, pfad);
  zeichne(kapsel);                                                  // Knöpfe aus der gemerkten Liste
  ['rueck', 'vor'].forEach(function (n) { var b = document.querySelector('[data-verlauf="' + n + '"]'); if (b) kapsel.appendChild(b); });   // nach 14-band.js 'start'
});
```
  Wichtig: `LW.an('start')`-Handler laufen in der Reihenfolge der Dateien; `16b` kommt nach `14-band.js` [gelesen REIHENFOLGE.json], also sind die Verlaufsknöpfe schon da.
  - [ ] CSS: Kapsel 32 px hoch, Knöpfe 28 px rund (wie `.lw-band-rund`), Pfad kürzt zuerst (Regel [gelesen 11-kopf.css:5-8, 25-27]). Mobil/schmal: ab 1240 px nur Speichern, Rückgängig, Wiederholen.
  - [ ] Browser: Eintippen, ⌘Z/⌘⇧Z auf den Knöpfen wirken wie bisher; «Speichern» zeigt «Gespeichert.»; nach Neuladen bleibt die Auswahl der Leiste; ohne Dokument stehen die Knöpfe grau.
  - [ ] Bau `sh pruefen.sh`; Commit: «Schnellzugriffsleiste in der Kopfleiste».
- Rückweg: Datei und Zeile löschen; ohne `16b` werden die Verlaufsknöpfe nie verschoben, `14-band.js` legt sie wie bisher in `#lw-band-verlauf` (nach Neuladen).
- Grösse: S bis M; Modell: Sonnet.
- Offen/Entscheid nötig: E-O5 (Ort); welche Befehle Standard sind (Vorschlag Speichern, Rückgängig, Wiederholen, Drucken).

### O-04 Formatvorlagen-Katalog mit Vorschau im Band und Formatvorlagen-Bereich rechts
- Quelle: Befund W1 (Katalog, 7 Kacheln, «Bereich Formatvorlagen»), Word-Verhalten: Klick auf Kachel formatiert den ganzen Absatz, Bereich öffnet rechts und das Blatt rückt, Abweichung zeigt «Standard + Fett» [gelesen programm-word.md:107-109]; Katalog auch bei Entwurf (W3), Designs (P3) und Übergänge (P4).
- Dateien: **Neu** `src/js/14f-band-katalog.js` (Katalog-Typ für den Zeichner, nach `14d`), `src/js/17c-bereich-formatvorlagen.js` (Bereich, registriert sich bei O-07), `src/css/31c-katalog.css`; Eintrag `REIHENFOLGE.json`. **Ändern: nichts** in `12-text.js`/`17-panel.js` (der Bereich nutzt die öffentlichen `LW.vorlagenListe`, `LW.aktuelleVorlage`, `LW.fuehreAus('vorlage.setzen', id)`, `LW.fuehreAus('vorlagen.verwalten')` [gelesen 12-text.js:161-175, 336]).
- Hängt ab von: O-01 (Katalogtyp im Zeichner) und für den Bereich O-07 (Registrierung). Konflikt-Dateien mit: K-05 (Formatvorlagen-Kaskade: ändert `12-text.js`, Vorlagenfelder `basedOn`, Zeichenvorlagen); die Anzeige liest nur Felder `name`, `schrift`, `groesse`, `fett`, `kursiv`, `farbe`, `zeilenhoehe`, `ausrichtung` [gelesen 06-modell.js:193 und 12-text.js:152]; K-05 darf diese Felder nicht umbenennen.
- Schnittstellen: Katalogtyp `{ katalog: 'formatvorlagen' }`: liefert Kacheln aus `LW.vorlagenListe()`, die aktuelle Kachel aus `LW.aktuelleVorlage()`, Auslösen `LW.fuehreAus('vorlage.setzen', v.id)` (Mitfokus wie im Band). Bereich: `LW.bereiche.registriere({ id: 'formatvorlagen', name: 'Formatvorlagen', symbol: 'vorlagen', zeichne: fn })` (O-07).
- Schritte:
  - [ ] Prüffall: heute gibt es im Band nur `select#lw-band-vorlage` (Name ohne Vorschau) [gelesen 14-band.js:403-419]; kein Bereich Formatvorlagen (`REITER_P` hat 4 Einträge, keiner dafür [gelesen 17-panel.js:163]).
  - [ ] Kachel zeichnen: Papierfläche (Welt «Papier»: `.lw-hell`-Werte [gelesen 00-werte.css Kopf]), Text «AaBbCc» mit der Vorlagenschrift, Grösse auf 11 bis 20 px begrenzt (`Math.min(20, Math.max(11, v.groesse))`), `fett`, `kursiv`, `farbe`; Name darunter, einzeilig, gekürzt. Gewählte Kachel Sandrahmen; Pfeiltasten wandern, Enter wählt; sichtbare Kacheln nach Platz (7 bei Breite von etwa 570 px), «⌄» öffnet eine Galerie (Menü mit allen Vorlagen als Raster), unten «Formatvorlagen verwalten …».
```js
LW.bandO.teilTyp('katalog', function (t) {
  var halter = el('div', { class: 'lw-katalog', role: 'listbox', 'aria-label': 'Formatvorlagen' });
  function zeichne() {
    var akt = LW.aktuelleVorlage(); halter.textContent = '';
    LW.vorlagenListe().forEach(function (v) {
      var k = el('button', { type: 'button', role: 'option', class: 'lw-katalog-kachel', 'aria-selected': v.id === akt ? 'true' : 'false', 'data-vorlage': v.id },
        [el('span', { class: 'lw-katalog-vorschau', style: { fontFamily: v.schrift, fontWeight: v.fett ? '700' : '400', fontStyle: v.kursiv ? 'italic' : 'normal', color: v.farbe, fontSize: Math.min(20, Math.max(11, v.groesse)) + 'px' }, text: 'AaBbCc' }),
         el('span', { class: 'lw-katalog-name', text: v.name })]);
      k.addEventListener('mousedown', function (e) { e.preventDefault(); });
      k.addEventListener('click', function () { LW.fuehreAus('vorlage.setzen', v.id); });
      halter.appendChild(k);
    });
  }
  ['auswahl', 'doc-geaendert', 'doc-geladen'].forEach(function (n) { LW.an(n, zeichne); }); zeichne(); return halter;
});
```
  - [ ] Auswahl auf mehrere Absätze mit verschiedenen Vorlagen: keine Kachel gewählt. Ohne Auswahl grau mit Grund «Setze zuerst die Schreibmarke in einen Text» [gelesen 12-text.js:223].
  - [ ] Abweichung «+» (Standard + Fett): erst mit K-05 (Abweichungsmerkmal). Bis dahin zeigt der Bereich nur den Namen (im Browser nicht prüfen, **nicht drin bis K-05**).
  - [ ] Bereich Formatvorlagen: `17c` registriert sich bei O-07: Kopf «Aktuelle Formatvorlage» mit Namen, «Neue Formatvorlage …» (öffnet `vorlagen.verwalten`), Liste der Vorlagen in ihrer eigenen Darstellung, Auswahl «Liste: Empfohlen / Alle», Häkchen «Führungslinien für Formatvorlagen» (nur mit K-05).
  - [ ] Auch Katalog für Entwurf (Designs aus `LW.vorlagenpaket…`, nicht gelesen: Name der Liste [nicht geprüft] 68-designs.js) und Übergänge (P20 [nicht geprüft] 72-uebergaenge.js): Typ `katalog` ist allgemein, Daten kommen per Funktion `t.daten()`.
  - [ ] Browser: Kachel «Überschrift 1» anklicken formatiert den Absatz; Band und Bereich zeigen dieselbe gewählte Vorlage; mit Pfeiltasten ohne Maus bedienbar; Katalogbreite schrumpft bei 1100 px auf 4 Kacheln, bei 900 px nur noch «⌄» (O-11).
  - [ ] Bau `sh pruefen.sh`; Commit: «Formatvorlagen-Katalog und -Bereich».
- Rückweg: Katalogteil aus den Reiterdaten durch das alte Auswahlfeld ersetzen (`{ vorlagenFeld: true }`), Dateien löschen.
- Grösse: L; Modell: Opus (Fokus, Tastatur, Layout).
- Offen/Entscheid nötig: Welche Vorlagen im Katalog stehen (alle oder «Empfohlen»: K-05); Abweichungs-«+» wartet auf K-05.

### O-05 Lineal mit Einzügen und Tabs
- Quelle: Befund W1/W4 (Marken ▽ △ □, rechte Marke, Tab-Eckknopf), Verhalten [gemessen programm-word.md:128: Erstzeileneinzug ziehen, nur erste Zeile rückt ein, Absatz bricht neu um; Felder im Reiter Layout bleiben 0 cm]; Ist: Lineal nur Anzeige, ohne Einzüge und Tabs [gelesen 79-lineal.js:3-6, browser-ist.md «Lineal»]; GRUNDLAGEN «Lineal mit Einzügen/Tabs fehlt».
- Dateien: **Ändern** `src/js/79-lineal.js` (`zeichne` ab Zeile 62, Marken in der Schleife nach Zeile 77), `src/css/*` neu `src/css/79b-lineal-marken.css` (kein Eintrag in einer belegten Datei). Neu keine weitere JS-Datei nötig. Das Modell: Einzüge existieren **nur an der Formatvorlage** (`einzugLinks`, `einzugRechts`, `einzugErste`, in mm) [gelesen 06-modell.js:418-421, 12-text.js:374-376]; Tabstopps existieren nirgends [gelesen 79-lineal.js:3-5].
- Hängt ab von: O-05a/b nichts; O-05c (Tabs) hängt an K-05 (Absatz- und Vorlagenmodell erhält `tabs: [{ pos, art, fuell }]`) und X-01 (Export). Konflikt-Dateien mit: **K-10** (Hilfslinien aus dem Lineal ziehen, ändert ebenfalls `79-lineal.js`), K-05 (`12-text.js`), K-13 (Ränder je Abschnitt ändern die Randmarken).
- Schnittstellen: nutzt `LW.lineal.messung()` (liefert `seiteMm`, `randLinksMm`, `randRechtsMm`, `spaltenMm`, `pxProMm`) [gelesen 79-lineal.js:21-45], `LW.zielVorlage()`, `LW.zustand.doc.vorlagen[id]`, `LW.fuehreAus('vorlage.einzug', { wert, zusammen })` (**neuer** Befehl in `79-lineal.js`, schreibt in die Formatvorlage über `LW.aendern`, ein Rückgängig-Schritt je Zug, wie `zusammen` beim Drehregler [gelesen 14-band.js:464-469]); liefert `LW.lineal.marken()` für Tests.
- Schritte:
  - [ ] Prüffall: Browser, Lineal einschalten (Ansicht/Lineal), Absatz wählen: `document.querySelectorAll('#lw-lineal [data-lineal^="einzug"]').length === 0`; Ziehen am Lineal ändert nichts («nur ansehen» [gemessen browser-ist.md]).
  - [ ] **O-05a Marken anzeigen**: drei Marken am linken Rand des Textbereichs (Erstzeile ▽ oben, hängender Einzug △ unten, linker Einzug □ unten) und eine rechts (△). Lage: `randLinks + einzugLinks` (□, △ hängend = `einzugLinks`, ▽ = `einzugLinks + einzugErste`). Aus der Vorlage des Absatzes unter der Schreibmarke; im Tipp «Formatvorlage «X»» (heutiges Verhalten des Bandes, [gelesen 14-band.js:144-157]).
```js
function einzugMarken(m, a) {                       // a = Auswahl; liefert null ohne Absatz
  var f = a.blockIds[0] && LW.block(a.blockIds[0]); if (!f || f.block.typ !== 'absatz') return null;
  var v = LW.zustand.doc.vorlagen[f.block.vorlage] || {}, l = +v.einzugLinks || 0, e = +v.einzugErste || 0, r = +v.einzugRechts || 0;
  return { links: m.randLinksMm + l, erste: m.randLinksMm + l + e, rechts: m.seiteMm - m.randRechtsMm - r, vorlage: v };
}
stelle('lw-lineal-marke lw-lineal-marke--erste', e.erste, 'einzug-erste');      // ▽ oben
stelle('lw-lineal-marke lw-lineal-marke--haengend', e.links, 'einzug-haengend'); // △ unten
stelle('lw-lineal-marke lw-lineal-marke--links', e.links, 'einzug-links');       // □ unten (zieht beide)
```
  - [ ] **O-05b Ziehen**: Zeigerereignisse (`pointerdown/move/up`, Capture) auf den Marken; Umrechnung `mm = (clientX - seitenLinks) / pxProMm`, Einrasten auf 1 mm (Alt = fein, [vermutet: Alt kommt beim Browser-Werkzeug nicht an, gemessen browser-ist.md:5]), Grenzen `-50..150` mm wie im Modell [gelesen 06-modell.js:418]. □ zieht Erstzeile und hängend zusammen (wie Word). Während des Ziehens Hilfslinie senkrecht über die Seite und Wert in cm im Tipp; Esc bricht ab.
  - [ ] **O-05c Tabs** (wartet auf K-05): Eckknopf links oben im Lineal wechselt die Tab-Art (links, Mitte, rechts, Dezimal, Leiste [gelesen programm-word.md:49]); Klick in die Skala setzt einen Tab; Ziehen verschiebt, nach unten weg entfernt; Doppelklick öffnet «Tabulator»-Dialog (Füllzeichen); Taste Tab im Text springt zum nächsten Tab. Zeigt Marken nur, wenn `vorlage.tabs` bzw. Absatzfeld vorhanden ist. Bis dahin: Eckknopf ausgeblendet (**wartet auf K-05**, nicht stillschweigend weggelassen: steht in Teil 3c).
  - [ ] **O-05d** Lineal über die ganze Breite unter dem Band und senkrechtes Lineal (Word Drucklayout, PowerPoint beidseitig mit Null in der Mitte): für Dokumente senkrechtes Lineal links (Länge = Seitenhöhe, Nullpunkt oben am Rand). Für Folien Null in der Mitte (Foto P7). [vermutet] Aufwand M.
  - [ ] Browser: Lineal an, Absatz «Standard»: ▽ ziehen um 10 mm: nur erste Zeile rückt ein, Seite bricht um, Feld «Einzug» im Panel/Band bleibt der Vorlagenwert; ⌘Z nimmt den Zug mit einem Schritt zurück; in der Präsentation erscheinen die Marken nur im Textrahmen.
  - [ ] Bau `sh pruefen.sh`; Commit: «Lineal: Einzugsmarken ziehen».
- Rückweg: Marken-Zeilen und CSS entfernen; Befehl `vorlage.einzug` löschen. Gespeicherte Vorlagenwerte bleiben gültig (`einzugLinks` gab es schon).
- Grösse: M (a, b) + M (c nach K-05) + M (d); Modell: Sonnet.
- Offen/Entscheid nötig: Einzug am Absatz (Word) oder an der Vorlage (heute)? Vorschlag: bis K-05 an der Vorlage mit klarem Tipp; mit K-05 am Absatz. Hilfslinien-Ziehen aus dem Lineal gehört K-10; Abstimmung, wer `79-lineal.js` zuerst ändert.

### O-06 Werkzeugleiste links (Auswahl, Textrahmen, Form, Stift, Zoom, Lang-Klick)
- Quelle: GRUNDLAGEN «links Werkzeugleiste (Auswahl, Textrahmen, Form, Stift, Zoom)»; heutige Leiste: Auswahl V, Text T, Lücke U, Textfeld, Bild, Leere Seite, Format übertragen, Hand H, Lupe Z, dazu 11 Material-Knöpfe [gelesen 58-werkzeugleiste.js:93-115]; «Werkzeugleiste ohne Lang-Klick» [gelesen GRUNDLAGEN.md Zeile 91]; browser-ist: Textfeld einfügen = Klick setzt 120 × 30 mm; PowerPoint: Form wählen, dann Ziehen auf der Folie erzeugt sie in der gezogenen Grösse [gemessen programm-powerpoint.md:34].
- Dateien: **Ändern** `src/js/58-werkzeugleiste.js` (`MODI` Zeile 17; `EINTRAEGE` 93-107; `MATERIAL` 110-115 nur bei E-O1; `baue` 141-176), `src/css/58-werkzeugleiste.css`. **Neu** `src/js/58c-zeichenwerkzeuge.js` (Ziehen von Textrahmen und Formen, Flyout), `src/css/58c-flyout.css`; Eintrag `REIHENFOLGE.json`. Kein Eingriff in `13-objekte.js`: Objekte entstehen über die öffentliche `O.einfuegen(rahmen, opt)` [gelesen 13-objekte.js:334] und `LW.fuehreAus('textrahmen.neu')`, `LW.fuehreAus('form.einfuegen', name)` [gelesen 62-formen.js:864].
- Hängt ab von: nichts; die Entfernung der Material-Knöpfe hängt an E-O1 und O-02 (sie müssen vorher im Einfügen-Reiter stehen). Konflikt-Dateien mit: O-01/O-02 nicht (andere Dateien); K-12 AutoFit nicht; Sitzung «Hybrid-Vorschläge» belegt `13-objekte.js`, `60-bilder.js` (hier nur gelesen).
- Schnittstellen: nutzt `LW.werkzeug.setze(art)` [gelesen 58-werkzeugleiste.js:529], `LW.fuehreAus`, `LW.glas.symbol`; liefert Arten `textrahmen`, `form` (Ziehwerkzeuge) und `LW.werkzeug.flyout(id)`.
- Schritte:
  - [ ] Prüffall: Werkzeug «Textfeld einfügen» setzt sofort ein festes Feld (120 × 30 mm) [gemessen browser-ist.md:22]; kein Ziehen; kein Lang-Klick (Press-and-hold auf «Auswahl» ohne Wirkung).
  - [ ] Gruppen wie InDesign/PowerPoint: **Auswahl** (V), **Text** (T: Text bearbeiten; Lang-Klick: Textrahmen zeichnen, Lücke U), **Form** (zeigt zuletzt benutzte Form; Lang-Klick: Rechteck, Rundes Rechteck, Dreieck, Oval, Linie, Pfeil aus `F.FORMEN` [gelesen 62-formen.js:15, 65]), **Stift** (`zeichnen.zeigen`, P22), **Zoom/Hand** (Z, H; Lang-Klick auf Lupe: Hand), Rest (Bild, Leere Seite, Format übertragen) unverändert. Kleines Eckdreieck am Symbol zeigt «hat Untermenü» (wie InDesign [Foto nicht vorhanden, Quelle GRUNDLAGEN]).
  - [ ] Lang-Klick: `pointerdown` startet Uhr 400 ms (`TIPP_MS = 300` gibt es schon als Konstante für anderes [gelesen 58-werkzeugleiste.js:20]), danach Flyout rechts neben dem Knopf (Menü mit Symbol + Name + Taste); Auswahl setzt die Gruppe auf diese Art und merkt sie (`LW.ablage.merke('werkzeug-gruppe-<id>')`); Tastatur: Pfeil rechts öffnet das Flyout (wie bei Material [gelesen 58-werkzeugleiste.js:131-135]).
```js
function langKlick(knopf, def) {
  var uhr = null;
  knopf.addEventListener('pointerdown', function (e) { if (e.button) return; uhr = setTimeout(function () { uhr = null; zeigeFlyout(knopf, def); knopf.setAttribute('data-lang', '1'); }, 400); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { knopf.addEventListener(n, function () { clearTimeout(uhr); }); });
  knopf.addEventListener('click', function (e) { if (knopf.getAttribute('data-lang')) { knopf.removeAttribute('data-lang'); e.stopImmediatePropagation(); e.preventDefault(); } }, true);   // der lange Druck löst keinen Klick aus
}
```
  - [ ] Zieh-Werkzeuge `textrahmen` und `form`: auf der Seite Rechteck ziehen (Capture auf `#lw-arbeitsflaeche`), live gestricheltes Rechteck, loslassen erzeugt das Objekt über `O.einfuegen` in der gezogenen Grösse; einfacher Klick ohne Ziehen erzeugt die Standardgrösse (wie heute); danach springt die Art auf Auswahl zurück und das Objekt ist gewählt. Einrasten wie beim Verschieben [gelesen GRUNDLAGEN Zeile 90: Einrasten 6 px]. Umschalt/Alt kommen im Browser-Testwerkzeug nicht an [gemessen browser-ist.md:5]: nur mit Mausereignissen aus Skript testen.
  - [ ] `MODI` (Zeile 17) um `'textrahmen'`, `'form'` erweitern; `waehleArt` behandelt sie (Zeiger `crosshair`, CSS-Zeile nach [gelesen 58-werkzeugleiste.css:25-27]).
  - [ ] Nach E-O1/O-02: `MATERIAL`-Knöpfe aus `baue` entfernen und Gruppe «Material» streichen (Einträge stehen dann im Einfügen-Reiter; die Schwebe-Auswahl `LW.material.schwebe` bleibt für die Einfügen-Knöpfe nutzbar [gelesen 14-band.js:374-394: `materialSchwebe`]).
  - [ ] Browser: V/T/H/Z wie bisher; Form wählen, auf der Seite ziehen: Form in gezogener Grösse; Lang-Klick auf «Form» zeigt 6 Formen; Esc bricht Ziehen ab; ⌘Z nimmt das Objekt zurück; Leertaste = Hand wie heute.
  - [ ] Bau `sh pruefen.sh`; Commit: «Werkzeugleiste: Textrahmen und Form ziehen, Lang-Klick».
- Rückweg: Zeilen in `58-werkzeugleiste.js` zurücknehmen (Git), `58c` und `58c-flyout.css` löschen.
- Grösse: L; Modell: Sonnet.
- Offen/Entscheid nötig: E-O1 (Material-Knöpfe); ob «Stift» das Zeichnen-Panel öffnet (P22 `zeichnen.zeigen` [nicht geprüft Inhalt]); Formen im Flyout sind die 6 häufigsten oder alle (Galerie bleibt Material «Formen»).

### O-07 Andockbare, einklappbare Bereiche rechts (Border-Modell)
- Quelle: Bericht 06-docking.md (Empfehlung: nicht einbetten, schmal selbst bauen nach FlexLayout-Border: Liste der Bedienfeld-Ids, gewählter Index oder -1 = zu, Breite, sichtbar; einfacher Drop-Test mit Quadranten nach dockview-Konzept; Zustand als kleines JSON; Pop-out und Floating weglassen [gelesen 06-docking.md:62]); GRUNDLAGEN «rechts einklappbare, andockbare Panels»; Ist: Fixieren, Zuklappen, Breite, Randzone [gelesen 03-glas.js:247-344] und vier feste Reiter (Eigenschaften, Hinweise, Claude-Hilfen, Vaults) [gelesen 17-panel.js:163].
- Dateien: **Neu** `src/js/17b-bereiche.js` (Register, Ablage, Streifen), `src/css/34b-bereiche.css`; Eintrag `REIHENFOLGE.json`. **Ändern** `src/js/17-panel.js` (`zeichnePanel` Zeilen 155-222: `REITER_P` Zeile 163 wird aus dem Register gelesen; `LW.zeigePanel` Zeile 254 nimmt auch neue Ids an), `src/css/34-panel.css` (Streifen). `03-glas.js:247-344` bleibt: Fixieren/Zuklappen/Breite funktionieren weiter über `LW.glas.seitenbereich`.
- Hängt ab von: nichts. Konflikt-Dateien mit: **M-10** (ändert `17-panel.js:74,80`), O-04 und O-08 (registrieren Bereiche), K-08 (Ebenen-Bereich); die Änderung in `17-panel.js` ist ein einziger kleiner Eingriff, danach registrieren alle anderen Schritte nur noch über `LW.bereiche`.
- Schnittstellen: **Liefert** `LW.bereiche = { registriere(def), liste(), zeige(id), zuklappen(), seite: 'rechts' | 'links', onChange }` mit `def = { id, name, symbol, zeichne(ziel), ort: 'rechts', prio, sichtbarWenn(): bool }`; Zustand `{ rechts: { sichtbar: [ids], gewaehlt: id | null, breite }, links: {…} }` unter `LW.ablage` Schlüssel `bereiche2` (der Schlüssel `bereiche` mit `fix/b` bleibt von `03-glas.js` belegt [gelesen 03-glas.js:378-411]). Nutzt `LW.glas.bereiche.rechts` (`oeffne`, `istOffen`, `klappeZu`).
```js
/* 17b-bereiche.js */
var REG = {}, ORDNUNG = [];
LW.bereiche = {
  registriere: function (d) { if (!REG[d.id]) ORDNUNG.push(d.id); REG[d.id] = d; LW.melde('bereiche-neu', { id: d.id }); },
  liste: function () { return ORDNUNG.map(function (i) { return REG[i]; }).filter(function (d) { return !d.sichtbarWenn || d.sichtbarWenn(); }); },
  zeige: function (id) { LW.zeigePanel(id); }          // 17-panel.js: öffnet den rechten Bereich und wählt den Reiter
};
['eigenschaften', 'hinweise', 'claude', 'vaults'].forEach(function (id, i) { /* die vier heutigen als Standard-Bereiche anmelden */ });
```
  `17-panel.js` Zeile 163 wird zu `var REITER_P = LW.bereiche.liste().map(function (d) { return [d.id, d.name, d.symbol]; });`; der Inhalt-Zweig (Zeilen 205-209) ruft `d.zeichne(blatt)` für Bereiche, die sich selbst zeichnen.
- Schritte:
  - [ ] Prüffall: heute `document.querySelectorAll('#lw-panel-reiter [data-panel]').length === 4` [gelesen 17-panel.js:164], und es gibt keinen Weg, einen fünften Bereich anzumelden.
  - [ ] Register und Standardbereiche; `17-panel.js` anpassen (nur Zeilen 163, 205-209, 254); Ereignis `bereiche-neu` zeichnet die Reiterleiste neu.
  - [ ] **Symbolstreifen rechts** (Border): im zugeklappten Zustand zeigt die Randzone `#lw-zone-rechts` [gelesen 20-geruest.html:153] senkrecht die Symbole aller Bereiche; Klick öffnet den Bereich bei dieser Art. Bei offenem Bereich bleibt der Streifen als Reiterleiste.
  - [ ] **Mehrere Bereiche gleichzeitig (gestapelt)**: Doppelklick auf Reiter teilt den Bereich in zwei gestapelte Abschnitte (oben/unten), jeder mit eigenem Reiter (Drop-Quadrant oben/unten/Tab, nach dockview-Konzept [gelesen 06-docking.md:46]). **Entscheid nötig**: Version 1 nur mit einem sichtbaren Bereich zur Zeit (wie Word «Aufgabenbereich» und heutiges Panel); Stapeln als Version 2.
  - [ ] **Andocken links/rechts per Ziehen**: Reiter auf die linke Seitenleiste ziehen (Quadrant am Rand), der Bereich zieht um (Seitenleiste erhält denselben Mechanismus, `LW.glas.bereiche.seiten`). Version 2, optional, M bis L.
  - [ ] Blatt rückt: heute nimmt ein fixierter Bereich Platz weg, sodass die Mitte schmaler wird (Flex-Layout [gelesen 03-glas.js:278-292: Nachbar gleitet über den Aussenabstand]); bei schwebendem Bereich überlagert er die Seite (wie Word «Aufgabenbereich» auf kleinen Fenstern). Beides bleibt.
  - [ ] Zustand speichern: JSON in `LW.ablage.merke('bereiche2', …)` mit `version: 1` (Rückwärts-Kompatibilität; Konzept FlexLayout `toJson` [gelesen 06-docking.md:24]).
  - [ ] Browser: vier bisherige Reiter zeigen wie vorher; `LW.bereiche.registriere({ id: 'test', name: 'Test', symbol: 'stern', zeichne: function (z) { z.textContent = 'hallo'; } })` in der Konsole erzeugt einen fünften Reiter; Neuladen merkt Breite und Reiter; Esc, Fokus, Zuklappen wie bisher.
  - [ ] Bau `sh pruefen.sh`; Commit: «Bereiche rechts als Register mit Symbolstreifen».
- Rückweg: `17-panel.js` Zeile 163 zurück auf die feste Liste (Git), `17b-bereiche.js` und CSS löschen.
- Grösse: L (Version 1), XL (mit Stapeln und Ziehen); Modell: Opus.
- Offen/Entscheid nötig: Version 1 oder 2; dockview-core (565 KB, ES2015, Lizenztext nicht gefunden [gelesen 06-docking.md:6]) wird **nicht** eingebettet (Empfehlung des Berichts, Kosten/Nutzen).

### O-08 Auswahlbereich / Ebenen-Bereich
- Quelle: Word-Layout und PowerPoint: «Auswahlbereich» öffnet rechts einen Bereich mit Liste der Objekte, Auge (alle ausblenden), «Nach vorne»/«Nach hinten» unten, ohne Objekte leere Liste [gemessen programm-word.md:131-132]; GRUNDLAGEN «Auswahlbereich/Ebenen-Bereich fehlt».
- Dateien: **Neu** `src/js/17d-bereich-auswahl.js`, `src/css/34c-auswahlbereich.css`; Eintrag `REIHENFOLGE.json`. **Ändern: nichts.** (Liest `LW.objekte` und `LW.zustand`; bei Wirkung auf Objekte nur öffentliche `O.*`-Aufrufe, `13-objekte.js` bleibt unberührt [belegt von «Hybrid-Vorschläge»].)
- Hängt ab von: O-07 (Register). Für Namen ändern und Augen (Ausblenden): K-08 (Ebenen; Feld `verborgen`/`name` am Rahmen, Renderer und Exporte müssen es beachten) und X-02. Konflikt-Dateien mit: K-08 (Ebenen), K-09.
- Schnittstellen: nutzt `LW.zustand.doc.seiten[i].rahmen[]` (Reihenfolge = Stapelreihenfolge; Felder `id`, `typ`, `rolle`, `x`, `y`, `b`, `h`, `gruppe`, `gesperrt` [gelesen 13-objekte.js:84-87]), `LW.objekte.waehle(ids, opt)`, `O.gewaehlt()`, `O.reihenfolge(art)` [gelesen 13-objekte.js:370], `O.sperren(an)`, `O.gruppieren()`; Befehle `objekt.vorn`, `objekt.vor`, `objekt.zurueck`, `objekt.hinten`, `objekt.sperren`, `objekt.entsperren`. Liefert den Bereich `auswahl` (Id), Befehl `auswahlbereich.zeigen` (Layout/Anordnen, Kontextreiter, Befehlsfeld).
- Schritte:
  - [ ] Prüffall: heute gibt es keinen Bereich und keinen Befehl dafür (`LW.befehle['auswahlbereich.zeigen']` ist `undefined`).
  - [ ] Liste der Rahmen der aktuellen Seite, oberster zuerst (`rahmen.slice().reverse()`), Eintrag: Symbol der Art (`LW.rahmentypen[typ]`), Name (heute: Art plus laufende Nummer, später Feld `name`), Sperrsymbol (`gesperrt`), Gruppe eingerückt. Klick wählt (Umschalt/⌘ addiert, `LW.objekte.waehle`), Doppelklick benennt um (nur mit K-08). Unten die Knöpfe «Nach vorne», «Nach hinten», «Sperren». Der Rahmen mit `rolle: 'haupt'` (Dokument) steht als nicht beweglich [gelesen 13-objekte.js:75].
  - [ ] Auge «ausblenden»: nur mit K-08 (Feld `verborgen`); bis dahin Knopf grau mit Grund (**wartet auf K-08**, in Teil 3c vermerkt).
  - [ ] Aktualisierung bei `auswahl`, `doc-geaendert` und `seiten-wahl` (Muster [gelesen 17-panel.js:418-424]), Liste je Signatur neu zeichnen (nicht bei jeder Taste: Signatur aus Ids und Namen).
  - [ ] Browser: Seite mit 3 Formen: Bereich «Auswahl» zeigt 3 Einträge; Klick wählt die Form auf der Seite (und umgekehrt); «Nach vorne» ändert die Reihenfolge, ⌘Z nimmt zurück; Mehrfachauswahl per Umschalt-Klick (Skript-Mausereignis, Umschalt-Ziehen nicht prüfbar [gemessen browser-ist.md:5]).
  - [ ] Bau `sh pruefen.sh`; Commit: «Auswahlbereich».
- Rückweg: `LW.bereiche`-Eintrag und Datei löschen.
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: Ob der Bereich auch Seiten/Folien auflistet (PowerPoint: nur Objekte der Folie); ob Auge und Namen auf K-08 warten oder vorgezogen werden.

### O-09 Navigationsbereich links (Miniaturen, Gliederung, Suchen)
- Quelle: Word-Verhalten: Navigationsbereich mit 4 Umschaltern: Miniaturen, Dokumentstruktur (nur Überschriften), Überarbeitungsbereich, Suchen und Ersetzen [gemessen programm-word.md:114]; PowerPoint: Folienminiaturen links, nummeriert, aktive orange [gemessen programm-powerpoint.md:10]; Ist: Reiter Seiten/Gliederung/Ziele [gelesen 11-seiten.js:355-357], Suche als schwebende Leiste oben rechts in der Arbeitsfläche [gelesen 72-suchen.css:9-12, 32-suchen.js:296-301].
- Dateien: **Ändern** `src/js/11-seiten.js` (Array `REITER`, Zeilen 355-357: vierten Eintrag `suchen` ergänzen), `src/js/32-suchen.js` (`oeffne`-Befehl Zeile 301-320: Ergebnisliste zusätzlich in den Reiter schreiben; nur öffentliche Zeile, Rest unberührt). **Neu** `src/js/54b-navigation-suchen.js` (Reiterinhalt «Suchen»: Feld, Trefferliste, Ersetzen), `src/css/32b-navigation-suchen.css`; Eintrag `REIHENFOLGE.json`. Das Element `#lw-suchen` (Behälter) wird per JS in `#lw-sl-rolle` angelegt, **nicht** im Gerüst.
- Hängt ab von: nichts. Konflikt-Dateien mit: O-07 nicht (andere Seite); K-02/K-03 (Seitenliste mit Textfluss) berühren `11-seiten.js` später; **M-05** (Überlaufwarnung Seiten) berührt `11-seiten.js:131` (`lw-sl-warn`).
- Schnittstellen: nutzt `LW.seitenReiter.zeige(name)` [gelesen 11-seiten.js:405-410: `zeigeReiter`], Ereignis `sl-reiter`, `LW.suchen` (Zustand `S`: `S.feld`, `S.treffer` [nicht geprüft: genaue Namen in 32-suchen.js; vor dem Bau lesen]), `LW.navigation.springe(blockId)`. Liefert Reiter «Suchen» mit Trefferliste (Seite, Textausschnitt) und Sprung bei Klick.
- Schritte:
  - [ ] Prüffall: `document.querySelectorAll('#lw-sl-reiter [role=tab]').length === 3` [gelesen 11-seiten.js:355-357]; Befehl `suchen.oeffnen` öffnet die schwebende Leiste, nicht einen Reiter.
  - [ ] Namen angleichen (Word): Reiter «Seiten» (Miniaturen), «Gliederung» → Beschriftung «Überschriften» (nur Überschriften; gelesen: heute Gliederung mit Abbildungen filterbar [gelesen 54-navigation.js:28]), «Suchen» neu, «Ziele» bleibt (Lernwerkzeug-eigen). Eine Beschriftung zu ändern ist **Entscheid David**; Vorschlag: «Gliederung» bleibt, weil das Wort im ganzen Werkzeug steht (`navigation.zeigen` «Navigation» [gelesen 54-navigation.js:79-80]).
  - [ ] Reiter «Suchen»: Suchfeld, Trefferliste mit Seite und 60 Zeichen Kontext, Klick springt (Kontext markiert), Knöpfe «Weiter/Zurück», «Ersetzen», «Alle ersetzen»; verwendet die Suchlogik von `32-suchen.js`, keine zweite Suche.
  - [ ] `suchen.oeffnen` (⌘F): öffnet den Bereich links und fokussiert das Feld; die schwebende Leiste entfällt (**Entscheid**: oder sie bleibt als Kurzform). Zugeklappte Seitenleiste wird aufgeklappt (wie `navigation.zeigen` [gelesen 54-navigation.js:85-86]).
  - [ ] Präsentation: Miniaturen gross und nummeriert, aktive Folie mit Rahmen (heute: `lw-sl-mini` [gelesen 11-seiten.js:14]).
  - [ ] Browser: ⌘F öffnet den Reiter «Suchen»; Eingabe «Abc» listet Treffer; Klick springt; Ersetzen mit ⌘Z zurück; Reiter wechseln mit Pfeiltasten wie bisher [gelesen 11-seiten.js:369-380].
  - [ ] Bau `sh pruefen.sh`; Commit: «Navigationsbereich: Reiter Suchen».
- Rückweg: Zeile in `REITER` entfernen (Git), Datei löschen, `32-suchen.js` zurück.
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: Reihenfolge und Namen der Reiter; ob die schwebende Suchleiste bleibt; «Überarbeitungsbereich» (Word) gibt es nicht (Änderungen nachverfolgen **nicht drin**, E-O8).

### O-10 Statusleiste mit Zoom und Seitenzahl
- Quelle: Word/PowerPoint-Statusleiste: Seite/Folie x von y, Wortzahl, Prüfsymbol, Sprache, Barrierefreiheit, Fokus, 4 Ansichtsknöpfe, Zoomregler, Prozent, Einpassen-Symbol [gemessen programm-word.md:24, programm-powerpoint.md:10]; Ist: Seite x/y, Zoom, Einpassen und Stimmung in einer schwebenden Pille in der Arbeitsfläche [gelesen 19-zoomleiste.js:1-4, 20-geruest.html:115-121]; Statuszeile links Speicherstand, Auswahl; Mitte Wörter; rechts Speicherort [gelesen 20-geruest.html:139-151].
- Dateien: **Neu** `src/js/19b-statusleiste.js`, `src/css/11c-statusleiste.css`; Eintrag `REIHENFOLGE.json`. **Ändern: nichts** (`#lw-status-zoom` und `#lw-status-ansicht` werden per JS in `.lw-status-rechts` eingefügt; die schwebende Pille `#lw-zoomleiste` wird per CSS ausgeblendet: `body.lw-status-neu #lw-zoomleiste { display: none }`; `19-zoomleiste.js` läuft weiter und hält nur den Zustand aktuell, harmlos).
- Hängt ab von: nichts. Konflikt-Dateien mit: M-03 (`16-rahmen.js`), keine eigene Änderung dort; K-03 (Seitenzahlen bei Textfluss).
- Schnittstellen: nutzt `LW.editor.zoomGleiten(z)`, `zoomZiel()`, `zoomEinpassen()`, `E.ZOOM` (min 0.4, max 2 [gelesen 10-editor.js:723, 803]), `LW.zustand.zoom`, `LW.seitenNr`, Ereignisse `zoom`, `ansicht`, `auswahl`, `doc-geladen`, `doc-geaendert`, `LW.glas.naechsteStimmung()`; Befehle `seiten.sortieren`, `navigation.zeigen`, `schau.zeigen`; Wortzahl liefert `33-zaehlen.js` (`#lw-status-zaehler`) [gelesen 33-zaehlen.js:103]; Prüfstatus aus `LW.befehle['barrierefrei.pruefen']` (Ergebnis nur nach Prüfung: [nicht geprüft]).
- Schritte:
  - [ ] Prüffall: Seitenzahl und Zoom stehen nicht in `#lw-status` (`#lw-status .lw-zl-knopf` ist leer), nur in `#lw-zoomleiste` [gelesen 20-geruest.html:115-121].
  - [ ] Rechts in der Statusleiste: Ansichtsknöpfe (Dok: Seitenansicht, Mehrere Seiten, Gliederung; Präs: Normal, Foliensortierung, Lesen/Präsentation), Zoomregler `−` `<input type=range min=40 max=200 step=5>` `+`, Prozentwert (Knopf: Klick = 100 %), «Einpassen» (⤢), «Stimmung». Links: «Seite 2 von 5» (statt «Seite 2 · Keine Auswahl»-Text bleibt als Zusatz).
```js
var r = document.createElement('input'); r.type = 'range'; r.min = String(Math.round(E.ZOOM.min * 100)); r.max = String(Math.round(E.ZOOM.max * 100)); r.step = '5';
r.setAttribute('aria-label', 'Zoom'); r.addEventListener('input', function () { E.zoomGleiten(r.value / 100); });
LW.an('zoom', function () { var p = Math.round((E.zoomZiel ? E.zoomZiel() : LW.zustand.zoom) * 100); if (+r.value !== p) r.value = String(p); wert.textContent = p + ' %'; });
```
  - [ ] Prüfsymbol «Sprache de-CH» (`sprache.pruefsprache`) und «Barrierefreiheit» (`barrierefrei.pruefen`) als kleine Knöpfe: öffnen die Dialoge; Ergebnisanzeige («Keine Probleme») nur, wenn die Prüfung schon gelaufen ist (heute [nicht geprüft]).
  - [ ] Pille ausblenden (CSS), Tastenkürzel für Zoom (falls vorhanden) bleiben [nicht geprüft: Kürzel in 10-editor.js].
  - [ ] Browser: Regler ändert den Zoom flüssig; Prozentwert und Seitenzahl folgen beim Blättern; Einpassen funktioniert; im Modus «Lernende» bleibt die Leiste sichtbar wie bisher [vermutet], Ansichtsknöpfe dort grau; Statusleiste bei 760 px: Regler fällt weg, Prozent und Einpassen bleiben.
  - [ ] Bau `sh pruefen.sh`; Commit: «Statusleiste mit Zoom und Ansichtsknöpfen».
- Rückweg: `body.lw-status-neu` entfernen (Pille erscheint wieder), Datei löschen.
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: Pille ganz entfernen (Code in `19-zoomleiste.js` löschen) erst nach Abnahme; «Stimmung» verschieben oder lassen.

### O-11 Schmale Fenster: Band-Überlauf mit Priorität
- Quelle: Gegenprüfung Mangel 10 (bei 720 px überlappen Gruppen Schrift, Absatz, Formatvorlagen) [gelesen gegenpruefung.md:19], browser-ist Fehler 2 (760 px: Knöpfe überlappen um 20 bis 32 px) [gemessen browser-ist.md:12]; Konzept Fluent priority-overflow (Priorität, «angeheftet», ResizeObserver, Einblenden/Ausblenden gegen Containerbreite minus Polster) [gelesen 05-ui-fluent-spectrum.md:19-23, 59]; Spectrum-Tabs: Reiter klappen zu einem Auswahlmenü zusammen [gelesen 05-ui-fluent-spectrum.md:44].
- Dateien: **Neu** `src/js/14g-band-ueberlauf.js` (eigener Algorithmus, eigener Code nach dem Prinzip, nichts kopiert), CSS in `src/css/31b-band-office.css`; Eintrag `REIHENFOLGE.json`. **Ändern: nichts** in `14-band.js` (dessen `ordne()` ist bei `lw-band--office` inaktiv [gelesen 14-band.js:578]). Wer das alte Band zusätzlich retten will (Mangel 10), ändert `14-band.js`/`31-band.css`: **wartet auf Freigabe**, nicht Teil dieses Schritts.
- Hängt ab von: O-01, O-02. Konflikt-Dateien mit: die Sitzung «Hybrid-Vorschläge» nur bei einer Fehlerbehebung im alten Band.
- Schnittstellen: nutzt die Gruppen des Zeichners (`data-prio`, `data-fest` aus den Daten `G(id, teile, { prio, fest })`), `ResizeObserver` (Muster [gelesen 14-band.js:741]); liefert `LW.bandO.ueberlauf = { pruefe(), stufe() }`.
- Algorithmus (Skizze): Stufen je Gruppe: 0 = voll (g/k/s mit Wort), 1 = kompakt (g ohne Wort, 24 px Symbol, Name im Tipp), 2 = Menüknopf (die Gruppe zeigt ein Symbol mit ▾; Klick öffnet ein Fenster mit der Gruppe in Stufe 0). Gruppen mit `fest: true` (Zwischenablage, Schrift) werden nie Menüknopf; Priorität: hohe Zahl zuerst.
```js
function pruefe() {
  var gruppen = alle().sort(function (a, b) { return b.prio - a.prio; }), i = 0;
  gruppen.forEach(function (g) { g.stufe = 0; });
  while (!passt() && i < gruppen.length * 2) {                  // je Gruppe erst Stufe 1, dann Stufe 2
    var g = gruppen[i % gruppen.length]; if (!g.fest && g.stufe < 2) setzeStufe(g, g.stufe + 1);
    i += 1;
  }
}
function passt() { return behaelter.scrollWidth <= behaelter.clientWidth; }        // gemessen mit lw-band--mess wie 14-band.js:586-592
```
- Schritte:
  - [ ] Prüffall: Browser 760 px und 720 px: Überlappung messen (`getBoundingClientRect` benachbarter Knöpfe, Überlappung > 0) [gemessen browser-ist.md:12, gegenpruefung.md:19]; nach Schritt erwartet 0.
  - [ ] Stufen und Algorithmus; `ResizeObserver` auf `#lw-band-o-inhalt` und `resize`; Messen in einem Durchgang pro Frame (Muster `planeOrdnen` [gelesen 14-band.js:629-630]).
  - [ ] Menüknopf der Gruppe: öffnet ein Menüfenster, das die Gruppe in Stufe 0 enthält (Katalog, Felder und Kästchen funktionieren darin; Fokus wie `menuAn`).
  - [ ] Reiterzeile: bei Platzmangel schrumpft der Rand der Reiter, dann der Rest der Reiter in «⋯» (Auswahlmenü); der aktive Reiter und Kontextreiter bleiben sichtbar (Konzept Spectrum Tabs).
  - [ ] Browser: 1440, 1100, 900, 760, 720 px: keine Überlappung, jede Funktion erreichbar (Gruppen-Menü oder Reiter-Menü), Tastatur: Pfeile im Band, Tab zum Menüknopf, Enter öffnet; `LW.bandAbdeckung()` bleibt `[]`.
  - [ ] Bau `sh pruefen.sh`; Commit: «Band: Überlauf nach Priorität».
- Rückweg: Datei und CSS-Abschnitt löschen; ohne Überlauf läuft die Zeile über (Scroll).
- Grösse: L; Modell: Opus.
- Offen/Entscheid nötig: Prioritätsreihenfolge der Gruppen (Vorschlag: Ansicht-/Dokumentgruppen zuerst, Zwischenablage und Schrift zuletzt); Mindestbreite des Fensters (heute 720 px [gelesen gegenpruefung.md:19]).

### NO-01 Altes Band zurückbauen (neuer Schritt, wartet auf Freigabe)
- Quelle: Nach der Abnahme von O-01/O-02/O-11 steht das alte Band doppelt im Code (zwei Zeichner, zwei Datenlisten).
- Dateien: Ändern `src/js/14-band.js` (Zeilen 192-303 und 362-571, 633-678 entfernen; Knopf-Aktualisierung hinüber), `src/css/31-band.css`, `src/js/14c-band-daten.js` (`LW.BAND = LW.BAND_O`-Abgleich), `src/js/18-befehlsfeld.js` (nur falls Feldnamen sich ändern).
- Hängt ab von: O-01, O-02, O-11, **Freigabe der Sitzung «Hybrid-Vorschläge»** und Zusammenführen von `hybrid-bau`. Konflikt-Dateien mit: alle von «Hybrid-Vorschläge» belegten Dateien.
- Schritte: [ ] Prüffall: `LW.bandAbdeckung()` = `[]` und Browser-Durchlauf aller Reiter im neuen Band; [ ] alten Zeichner entfernen; [ ] `LW.BAND` auf die neue Struktur; [ ] Browser-Gesamtdurchlauf; [ ] Bau; [ ] Commit «Altes Band entfernt».
- Rückweg: Git; Schalter `alt` ist nach diesem Schritt weg.
- Grösse: M; Modell: Opus.
- Offen/Entscheid nötig: Zeitpunkt nach Davids Abnahme.

### NO-02 Kontextreiter «Lernpfad»
- Quelle: `lp.*`-Befehle (Baustein einfügen, duplizieren, hoch, runter, löschen, Seite neu aus Vorlage, Seiteneigenschaften, Teile und Zonen) stehen in keinem Band [gelesen 59-lp-einfuegen.js:284-287, 446-450, 534]; `lpAktiv` bindet sie an das Lernpfad-Dossier.
- Dateien: Neu Daten in `14c-band-daten.js` (Reiter `k-lernpfad`), Zeile in `14e-band-kontext.js` (Auslöser `LW.zustand.doc.art === 'lernpfad'` [vermutet: Art-Name wie in browser-ist.md:43]).
- Hängt ab von: O-02. Konflikt-Dateien mit: M-04 bis M-08 (Lernpfad-Mängel in `59-lernpfad.js`), keine direkte.
- Schritte: [ ] Prüffall: im Lernpfad-Dossier hat das Band keinen Knopf für Bausteine; [ ] Reiter mit Gruppen Baustein (einfügen▾, duplizieren, hoch, runter, löschen) und Seite (neu aus Vorlage, Eigenschaften, Zonen); [ ] Browser: Lernpfad-Dossier öffnen (Import «Bearbeitbar»), Reiter erscheint, Knöpfe wirken; [ ] Bau; [ ] Commit.
- Rückweg: Reiterdaten entfernen. Grösse: S; Modell: Sonnet. Offen: E-O9.

### NO-03 Tastenhinweise (Alt-Buchstaben)
- Quelle: Office «Keytips»; Fluent `Keytip` (`keySequences`, `content`) [gelesen 05-ui-fluent-spectrum.md:25]. Reiner Wunsch.
- Dateien: Neu `src/js/14h-band-tastenhinweise.js`, CSS-Abschnitt. Hängt ab von: O-01, O-02. Konflikt: keine.
- Schritte: [ ] Prüffall: Alt allein zeigt heute nichts; [ ] Alt zeigt Buchstaben über Reitern, Buchstabe wählt den Reiter, zweiter Buchstabe den Knopf (je Teil Feld `taste`); [ ] Browser: Alt-Taste kommt im Browser-Testwerkzeug beim Ziehen nicht an [gemessen browser-ist.md:5], bei Tasten wahrscheinlich ja [nicht geprüft]; [ ] Bau; [ ] Commit.
- Rückweg: Datei löschen. Grösse: M; Modell: Sonnet. Offen: Ob David das will; Alt-Kürzel kollidieren auf dem Mac mit Sonderzeichen [vermutet].

### NO-04 Fehlende Zeichen- und Absatzbefehle (Word Start)
- Quelle: Teil 3c: durchgestrichen, hoch, tief, Gross-/Kleinschreibung, Blocksatz, Absatzschattierung, Absatzrahmen, Sortieren.
- Dateien: Ändern `src/js/12-text.js` (Ausrichtungs-Liste Zeilen 154-159 um `['block','Blocksatz']` ergänzen), `src/js/47-direktformat.js` (Direktformat-Felder; Modul [nicht geprüft: Aufbau]); Renderer `06-modell.js` (`text-align: justify`, `text-transform` für `versal` gibt es für Vorlagen [gelesen 06-modell.js:422]); Exporte `42-export-pptx.js`, `45-export-word.js`. Konflikt: **K-05** (Vorlagen/Zeichenformate), X-01, X-02.
- Hängt ab von: K-05 (gemeinsame Zeichenformat-Schicht). Schritte: [ ] Prüffall je Befehl: im Editor nicht auslösbar; [ ] Befehle anmelden; [ ] Export prüfen; [ ] Band-Teile eintragen (O-02); [ ] Browser; [ ] Bau; [ ] Commit.
- Rückweg: Git. Grösse: L; Modell: Opus. Offen: Was davon David überhaupt braucht (Lernmaterial); Texteffekte, Zeichenabstand: **nicht drin**.

---

## 5. Welche O-Schritte laufen parallel

Gemeinsame Datei ausser `src/REIHENFOLGE.json` hat keiner der Schritte in einer Runde (die Liste ist nur eine Zeilenmenge; wer zuerst fertig ist, trägt ein, die anderen holen `git pull` vor dem Eintrag).

**Runde 1 (sieben gleichzeitig, keine gemeinsame Datei):**
| Schritt | Dateien (nur diese) |
|---|---|
| O-01 | neu 14c, 14d, 31b (optional `14-band.js` nur ausgeben: wartet auf Freigabe) |
| O-03 | neu 16b, 11b |
| O-05 (a, b, d) | `79-lineal.js`, neu 79b |
| O-06 | `58-werkzeugleiste.js/.css`, neu 58c |
| O-07 | `17-panel.js` (eine Stelle), `34-panel.css`, neu 17b, 34b |
| O-09 | `11-seiten.js`, `32-suchen.js`, neu 54b, 32b |
| O-10 | neu 19b, 11c |

Prüfung gegenseitig: O-03 verschiebt Knöpfe, die `14-band.js` baut, braucht aber keine Änderung dort; O-10 und O-03 fassen beide die Kopf/Statusleiste, aber nur per JS-Einfügung in verschiedene Behälter.

**Runde 2 (nach Runde 1, untereinander parallel):**
| Schritt | Wartet auf | Dateien |
|---|---|---|
| O-02 | O-01; Kontext: Merge `hybrid-bau` | neu 14e, `14c` füllen |
| O-04 | O-01 (Katalogtyp), O-07 (Bereich) | neu 14f, 17c, 31c |
| O-08 | O-07 | neu 17d, 34c |
| O-11 | O-01, O-02 | neu 14g |

O-02 und O-04 schreiben beide in `14c-band-daten.js` (O-04 nur Teilreihe «Formatvorlagen»): vermeiden durch getrennte Dateien `14c1-band-daten-start.js` (O-04) und `14c-…` (O-02) oder durch zeitliches Nacheinander. **Entscheid der Leitung.**

**Nicht parallel (gleiche Datei oder Abhängigkeit):**
- O-05c (Tabs) nach K-05; O-05 und K-10 ändern beide `79-lineal.js`.
- O-04 und K-05 (Formatvorlagen), O-08 und K-08 (Ebenen).
- NO-01 nur nach Freigabe und Merge.
- O-06 (Material-Knöpfe entfernen) nach O-02 und E-O1.
- M-10 (Panel-Hinweise `17-panel.js:74,80`) und O-07 nicht zeitgleich; M-10 zuerst (zwei Zeilen), dann O-07.

**Freigaben/Entscheide vor dem Start:** E-O1, E-O2 (vor O-01), E-O5 (vor O-03), E-O7 (vor O-02), Freigabe `LW.bandHilfen` (optional), Merge-Termin `hybrid-bau`.

**Subagenten-Regeln** [gelesen CLAUDE.md]: Browser nur im eingebauten Browser, eigener Tab, eigener Testserver-Port je Subagent, Playwright nur für einen zugleich; keine zwei Subagenten an derselben Datei; die Leitung prüft jedes Ergebnis selbst im Browser, bevor «fertig» gemeldet wird.

---

## Zusammenfassung (10 Zeilen)
1. Alle 14 Fotos angesehen; Befund je Reiter mit Gruppen, drei Knopfgrössen (gross, klein gestapelt, nur Symbol), Katalogen, Zahlenfeldern und Kästchen (Teil 1).
2. Zwei Wireframes: Dokument (Word, 9 Reiter) und Präsentation (PowerPoint, 10 Reiter plus Folienmaster) mit Schnellzugriff, Lineal, WL, Navigation, Bereichen, Statusleiste (Teil 2).
3. Zuordnung aller heutigen Band-Befehle (7 sichtbare plus 2 per M21 verborgene Reiter) in neue Reiter, Gruppen und Grössen; Kontextreiter des Zweigs eingeordnet; Liste dessen, was Word/PowerPoint haben und fehlt, mit Bauschritt oder «nicht drin» (Teil 3).
4. Bauweise: Parallelbetrieb in neuen Dateien (14c, 14d, 14e, 31b), Schalter `band-gestalt`, Prüfer `LW.bandAbdeckung()`; `14-band.js` und `31-band.css` werden in Welle O nicht angefasst.
5. «Wartet auf Freigabe»: die optionale Ausgabe `LW.bandHilfen` in `14-band.js`, der Kontext-Teil von O-02 (Merge `hybrid-bau`), NO-01 (Rückbau).
6. Neue Schritte: NO-01 Rückbau, NO-02 Kontextreiter Lernpfad, NO-03 Tastenhinweise, NO-04 fehlende Zeichen-/Absatzbefehle.
7. Neun Entscheide für David (E-O1 bis E-O9); wichtigste: Material/Bilder/Formen wieder in Einfügen (kehrt M21 um), Drehregler gegen Word-Grössenfeld, Ort der Schnellzugriffsleiste.
8. Lineal-Einzüge hängen heute an der Formatvorlage (kein Absatz-Einzug, keine Tabs); Tabs warten auf K-05; Ebenen-Auge und Namen auf K-08.
9. Parallel in Runde 1: O-01, O-03, O-05, O-06, O-07, O-09, O-10; Runde 2: O-02, O-04, O-08, O-11.
10. Nicht im Browser geprüft (nur Lesen); Knopfmasse aus den Fotos sind abgeschätzt; der Zweig `hybrid-bau` wurde nur gelesen.
