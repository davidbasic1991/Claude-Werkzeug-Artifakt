# Auftrag Vorschau-Fassung (gemeinsam für Opus A und Opus B)

Gilt für Mitarbeiter 1 (Opus A) und Mitarbeiter 2 (Opus B). Er ersetzt in `PROMPT-OPUS-A.md` und `PROMPT-OPUS-B.md` das Warten bei Halt 1 und Abschnitt 6. Alles andere in euren Aufträgen gilt weiter (Regeln, Marken, Verbote, Subagenten-Regeln).

## 0. Worum es geht
David will alle Vorschläge aus der gemeinsamen Liste **im echten Werkzeug sehen und ausprobieren**, bevor er entscheidet. Danach streicht er, was ihm nicht gefällt.

- Ihr baut **alle** Vorschläge aus `aenderungen/analyse-gemeinsam/VORSCHLAEGE.md` wirklich ein, aber **nur auf euren Zweigen**.
- `main` und das Artifact bleiben unverändert. Das Original ist geschützt.
- Jeder Vorschlag ist **ein eigener, rücknehmbarer Schritt**. Streicht David einen Punkt, wird genau dieser Schritt zurückgenommen, der Rest bleibt.
- Dazu kommt eine **Änderungsliste zum Ankreuzen**: Ja, Streichen oder Ändern, je Punkt.

## 1. Wann ihr startet
Sobald die gemeinsame Liste von Opus B freigegeben ist (`FREIGABE-B.md`). Ihr wartet dort **nicht** auf David, sondern macht hier weiter. Strittige Punkte baut ihr nach der gemeinsamen Empfehlung und markiert sie in der Änderungsliste als `STRITTIG` mit beiden Positionen.

Ein Vorschlag ist zu gross, um ihn ganz zu bauen (mehr als etwa einen Arbeitstag, oder er würde andere Vorschläge blockieren)? Dann baut ihr eine lauffähige erste Stufe und schreibt in die Liste «Stufe 1 von N» und was fehlt. **Nichts still weglassen.** Kann ein Vorschlag gar nicht gebaut werden, kommt er mit Grund und Beleg in die Liste («nicht gebaut, weil …»).

## 2. Zweige, Ports, Dateien
| | Opus A (Mitarbeiter 1) | Opus B (Mitarbeiter 2) |
|---|---|---|
| Bauzweig | `ma-analyse-a` | `ma-analyse-b` |
| Ports für Subagenten | 8861–8869 | 8871–8879 |
| Zuständig | Datenmodell, Textfluss, Seiten, Objekte, Rahmen, Abschnitte, Befehle, Speichern, Export und Import | Menüband, Kontextreiter, Seitenleiste, Bereiche, Zoom- und Statusleiste, Farben, Glas, Kontrast, Tastatur, Fokus, Befehlstitel |
| Zusätzlich | Zweig `ma-vorschau` (Zusammenführung), Vorschau-Server Port **8880**, Beispiel-Dokumente, Änderungsliste | Liefert seine Listeneinträge und Bilder an A |

- **Dateiaufteilung:** Es gilt die Dateiaufteilung aus `VORSCHLAEGE.md`. Jede Datei hat genau einen Besitzer. Nie ändern beide dieselbe Datei.
- **Braucht ihr etwas in einer Datei des anderen:** Eintrag in `aenderungen/analyse-a/BITTEN-AN-B.md` bzw. `aenderungen/analyse-b/BITTEN-AN-A.md` (was, wo, wozu, für welchen Vorschlag). Pushen. Der Besitzer baut es als eigenen Schritt mit Nummer.
- **`STAND.md` nicht ändern**, solange die Vorschau läuft. Sonst entstehen beim Zusammenführen Konflikte. Euer Fortschritt steht in `aenderungen/analyse-a/FORTSCHRITT.md` bzw. `aenderungen/analyse-b/FORTSCHRITT.md`. Die Leitung trägt am Ende in `STAND.md` ein.
- `git fetch` mindestens alle 20 Minuten und die Datei des anderen lesen (`git show origin/ma-analyse-b:aenderungen/analyse-b/FORTSCHRITT.md`).

## 3. Ein Vorschlag = ein Schritt (Pflicht)
Für jeden Vorschlag aus der Liste:

1. **Plan** in `FORTSCHRITT.md`: Nummer, drin / nicht drin, Dateien, hängt ab von.
2. **Vorher-Bild** aufnehmen (Bildschirmfoto der Stelle, an der David es sieht).
3. **Test zuerst**, wo es geht: Test schreiben, der heute scheitert.
4. **Bauen**: nur die Dateien dieses Vorschlags.
5. **Prüfen**: `sh pruefen.sh`, `sh werkzeuge/q01/alle-tests.sh` GRÜN, Konsole leer, Grundwert in `werkzeuge/q01/bloecke-grundwert.txt` nicht überschritten, im Browser mit echten Klicks nachgeprüft. Bei Opus B zusätzlich Kontrast nachgemessen (`getComputedStyle`, inklusive Glas, FaBe-Sperren).
6. **Nachher-Bild** aufnehmen.
7. **Commit** nur mit diesem Vorschlag. Die Nachricht beginnt mit der Nummer: `[A3] Witwen und Waisen auch in Tabellen`. Ein Vorschlag darf mehrere Commits haben, alle mit derselben Nummer, aber **nie zwei Vorschläge in einem Commit**.
8. **Streichprobe**: Auf einem Wegwerfzweig wird nur dieser Vorschlag zurückgenommen (`git revert --no-commit` aller Commits mit dieser Nummer). Dann `sh pruefen.sh` und `alle-tests` ausführen. Scheitert es, hängt etwas an diesem Vorschlag. Das kommt als «hängt ab» in die Liste, mit den betroffenen Nummern. Danach den Wegwerfzweig löschen.
9. **Listeneintrag** schreiben (Abschnitt 5), pushen, in `FORTSCHRITT.md` als «fertig» eintragen.

## 4. Subagenten: so viele wie nötig, rasch und zielorientiert
**Davids Wunsch:** Rasch umsetzen, beide gleichzeitig, jeder mit so vielen Subagenten wie nötig. Ihr arbeitet zielorientiert: Das Ziel ist die vollständige, geprüfte Vorschau. Kein Leerlauf, kein Warten auf den anderen, wenn es eigene Arbeit gibt.

**Welches Modell wofür**
- **Opus:** schwierige oder grosse Vorschläge (Datenmodell, Textfluss, Architektur, Umbau über mehrere Dateien), schwierige Konflikte beim Zusammenführen, die zweite Prüfung bei Risiko «gross».
- **Sonnet:** normale Bauschritte, Fehlersuche, Browser-Prüfung mit echten Klicks, Bilder.
- **Haiku:** Auflisten, Abgleichen, Kontrast messen, Texte prüfen, Streichproben, Listeneinträge vorbereiten.

**So geht ihr schnell vor**
- **Wellen:** Teilt die Vorschläge nach der Dateiaufteilung in Gruppen ein, deren Dateien sich nicht überschneiden. Jede Gruppe bekommt einen eigenen Bau-Subagenten. Alle Gruppen einer Welle laufen gleichzeitig. Vorschläge, die von anderen abhängen, kommen in eine spätere Welle.
- **Fliessband:** Während die Bauer der nächsten Welle arbeiten, prüfen Probe-, Bild-, Kontrast- und Streichprobe-Subagenten die fertigen Vorschläge der letzten Welle.
- **Sofort weiter:** Ist ein Subagent fertig und abgenommen, startet sofort der nächste Vorschlag. Hängt etwas am anderen Mitarbeiter, arbeitet ihr am nächsten unabhängigen Vorschlag weiter und tragt die Bitte ein.
- **Kleine Aufträge an Subagenten:** ein Vorschlag pro Subagent, genaue Dateien, genaues Ziel, genaue Prüfung. Keine offenen Aufträge.

**Feste Regeln, auch wenn es schnell gehen soll**
- Eigener Port je Subagent, eigener Tab mit tabId, nie `tabs_select`, Tab am Ende schliessen.
- Playwright nur für einen Subagenten gleichzeitig. Die anderen nutzen den eingebauten Browser.
- Subagenten ändern nur die Dateien, die ihr ihnen nennt. Zwei Subagenten ändern nie dieselbe Datei.
- Committen tut nur Opus A bzw. Opus B selbst, nach eigener Abnahme (Diff lesen, Test selbst ausführen).
- Ports: Opus A 8861–8869, weitere 8881–8889. Opus B 8871–8879, weitere 8891–8899. Port 8880 gehört der Vorschau, 8847 gehört Craft Word.

**Mindestbesetzung** (mehr ist erlaubt und erwünscht, wenn es schneller geht):

**Opus A**
- **Sonnet-A-Bau1, Sonnet-A-Bau2, Sonnet-A-Bau3:** bauen je einen Vorschlag nach eurem Plan (Schritte 3 bis 5). Ports 8861–8863.
- **Sonnet-A-Probe:** prüft jeden fertigen Vorschlag im Browser mit echten Klicks und Tasten, an Dokument, Präsentation und Lernpfad-Dossier. Er macht die Vorher- und Nachher-Bilder. Port 8864.
- **Sonnet-A-Zusammenführung:** führt `ma-analyse-a` und `ma-analyse-b` auf `ma-vorschau` zusammen und lässt dort alle Tests laufen (Abschnitt 6). Port 8865.
- **Haiku-A-Liste:** gleicht Commits und Änderungsliste ab. Jede Nummer in den Commits braucht einen Eintrag, jeder Eintrag braucht Commits. Er prüft auch, dass jedes Feld ausgefüllt ist.
- **Haiku-A-Streichprobe:** macht die Streichprobe (Schritt 8) für jeden Vorschlag von A. Port 8866.
- **Opus-A-Gross** (bei Bedarf, auch mehrere): baut Vorschläge mit Risiko «gross» oder über mehrere Dateien und prüft schwierige Konflikte. Ports ab 8881.

**Opus B**
- **Sonnet-B-Bau1, Sonnet-B-Bau2:** bauen je einen Vorschlag (CSS, Band, Bereiche). Ports 8871–8872.
- **Sonnet-B-Bild:** macht Vorher- und Nachher-Bilder bei 1440 px, unter 900 px und unter 800 px Breite und prüft Fokus und Tastatur mit echten Tasten. Port 8873.
- **Haiku-B-Kontrast:** misst nach jedem Schritt alle geänderten Farbpaare aus `getComputedStyle` (WCAG, FaBe-Sperren). Port 8874.
- **Haiku-B-Texte:** prüft neue und geänderte Befehlstitel, Tipps und Meldungen gegen `aenderungen/wortliste.html` (Schweizer Schreibweise, keine Gedankenstriche als Stilmittel).
- **Haiku-B-Streichprobe:** macht die Streichprobe für jeden Vorschlag von B. Port 8875.
- **Opus-B-Gross** (bei Bedarf, auch mehrere): baut grosse Umbauten an Menüband oder Bereichen und prüft sie als Zweiter. Ports ab 8891.

## 5. Die Änderungsliste
Opus B schreibt seine Einträge in `aenderungen/analyse-b/AENDERUNGEN-B.md`, Opus A in `aenderungen/analyse-a/AENDERUNGEN-A.md`. Opus A erzeugt daraus mit einem kleinen Skript (`python3 -I`) die gemeinsame Liste in zwei Formen:

- `aenderungen/analyse-gemeinsam/AENDERUNGSLISTE.md`
- `aenderungen/analyse-gemeinsam/aenderungsliste.html`, zum Ankreuzen im Browser

**Jeder Eintrag hat genau diese Felder (einfache Sprache, kurz):**
```
### A3 · GEÄNDERT · Witwen und Waisen auch in Tabellen
Was du merkst: Eine einzelne Tabellenzeile bleibt nicht mehr allein unten auf der Seite.
Wo ansehen: Lernpfad-Dossier «Vorschau Lernpfad», Seite 4, Tabelle «Lernziele». Oder: Layout > Umbrüche.
Vorher / nachher: bilder/A3-vorher.png · bilder/A3-nachher.png
Herkunft: A (Etappe 2, Befund …), Nutzerwunsch Nr. … falls zutreffend
Hängt ab von: – (oder Nummern aus der Streichprobe)
Risiko: klein / mittel / gross, mit einem Satz
Stand: gebaut, Tests grün, im Browser geprüft (gemessen)
Dateien: src/js/10d-fluss.js
Commits: 1a2b3c4
STRITTIG: nein (oder beide Positionen in je einem Satz)
```
Art ist genau eins von: `NEU`, `GEÄNDERT`, `ENTFERNT`, `BEHOBEN`, `STUFE 1 VON N`, `NICHT GEBAUT`.

**Die HTML-Liste** (eine Datei, ohne Internet, Design FaBe Basix, Inter):
- Oben: Anzahl Punkte je Art und je Herkunft, ein Link «Vorschau öffnen».
- Je Punkt: Titel, die Felder, beide Bilder nebeneinander, drei Knöpfe **Ja / Streichen / Ändern**. Bei «Ändern» öffnet sich ein Notizfeld.
- Wählt David «Streichen» bei einem Punkt, von dem andere abhängen, erscheint ein Hinweis mit diesen Nummern.
- Unten der Knopf **«Auswahl kopieren»**. Er erzeugt einen Text, den David beiden einfügt, zum Beispiel:
  `Auswahl David: Ja A1 A2 A4 B1 B3 · Streichen A3 B2 · Ändern B5: «Knopf grösser»`
- Die Auswahl bleibt beim Neuladen erhalten (`localStorage`).
- Die Liste wird nach `werkzeuge/site/aenderungsliste.html` kopiert, mit dem Ordner `bilder/`, damit sie über den Vorschau-Server läuft.

## 6. Zusammenführen und Vorschau-Server (Opus A)
- Zweig `ma-vorschau` aus `main` anlegen. Nach jeder fertigen Gruppe von Vorschlägen beide Zweige hineinführen: `git -c merge.autostash=false merge origin/ma-analyse-b`, dann `ma-analyse-a`.
- Vor jedem Commit nach Konflikten suchen: `git diff --name-only --diff-filter=U`. Bei einem Konflikt in Programmdateien **nicht raten**: anhalten, in `BITTEN-AN-B.md` eintragen, gemeinsam lösen.
- Auf `ma-vorschau` danach: `sh pruefen.sh`, `alle-tests` GRÜN, Sonnet-A-Probe prüft im Browser.
- **Beispiel-Dokumente** (Davids Wunsch: auf Basis des Lernpfades):
  - **Hauptbeispiel: ein Lernpfad-Dossier «Vorschau Lernpfad».** Es wird im Werkzeug angelegt (Neues Dokument → Lernpfad-Dossier), mit Inhalt nach `../LS 1.05 Lernpfad-Dossier.html`. Diese Datei wird nur gelesen. Texte per Skript übernehmen, nie abtippen.
  - Vorschläge, die im Lernpfad-Dossier nicht sichtbar sind (zum Beispiel Textfluss im A4-Dokument oder Folien), bekommen zusätzlich ein Dokument «Vorschau Dokument» und eine Präsentation «Vorschau Präsentation». Das steht in der Liste bei «Wo ansehen».
  - Alles als `werkzeuge/site/lw-dump.json` ablegen, damit `werkzeuge/einspielen.html` die Beispiele lädt.
- **Vorschau-Server:** `sh werkzeuge/testserver.sh 8880` im Hintergrund auf `ma-vorschau`. Er läuft, bis David fertig ist. Prüfen, dass er erreichbar ist:
  - Einspielen: `http://127.0.0.1:8880/einspielen.html` (zeigt «fertig …»)
  - Vorschau: `http://127.0.0.1:8880/neu/index.html`
  - Liste: `http://127.0.0.1:8880/aenderungsliste.html`

## 7. HALT V (Vorschau bereit)
Wenn alle Vorschläge gebaut sind (oder als Stufe oder «nicht gebaut» begründet), `ma-vorschau` grün ist und die Liste vollständig ist (Haiku-A-Liste ohne Befund):

- In `aenderungen/analyse-gemeinsam/MELDUNG.md`: «Vorschau bereit», die drei Links, Anzahl Punkte, was nicht gebaut wurde und warum, welche Prüfungen gelaufen sind (gemessen) und was ungeprüft ist.
- Beide pushen ihre Zweige, Opus A auch `ma-vorschau`.
- David die Meldung **in einfacher Sprache** geben: die drei Links in der Reihenfolge «zuerst einspielen, dann Vorschau, dann Liste».
- **Dann warten.** Nichts weiterbauen.

## 8. Nach Davids Auswahl
David fügt beiden denselben Text «Auswahl David: …» ein.

1. Beide schreiben ihn wörtlich nach `aenderungen/analyse-gemeinsam/AUSWAHL-DAVID.md` (nur Opus A, Opus B liest).
2. **Streichen:** Jeder nimmt seine gestrichenen Vorschläge auf seinem eigenen Zweig zurück (`git revert` aller Commits mit der Nummer, Commit-Nachricht `[A3] gestrichen (Auswahl David)`). Hängt ein Ja-Punkt an einem gestrichenen Punkt: nicht still lösen, sondern David fragen.
3. **Ändern:** Die Änderung als neuen Commit mit derselben Nummer bauen, Schritte 3 bis 9. Danach zeigen und erneut fragen.
4. Opus A führt neu auf `ma-vorschau` zusammen. Dann `pruefen.sh`, `alle-tests` GRÜN, Browser-Prüfung, Liste nachführen (gestrichene Punkte als «gestrichen» markiert, nicht gelöscht).
5. Meldung «Vorschau bereinigt, bereit zur Übernahme» in `MELDUNG.md` und an David.
6. **Die Leitung** prüft `ma-vorschau` selbst (Stichproben, Tests, Browser) und übernimmt nach `main`. Ihr pusht nie auf `main`.

## 9. Verboten (zusätzlich zu Abschnitt 7 eurer Aufträge)
- Kein Push auf `main`, kein Hochladen ins Artifact, kein neues Artifact.
- Keine Änderung an `STAND.md` während der Vorschau.
- Nie zwei Vorschläge in einem Commit.
- Keine Datei des anderen ändern.
- Nichts aus der Liste still weglassen.
