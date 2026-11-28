# Übergabe Hybrid-Editor (von Sitzung «Hybrid-Vorschläge», 28.11.2026)

## Davids Wunsch jetzt
Wortlaut: «kann opus in dieser zeit, als opus im hauptgespräch das nicht bereits weitermachen?» und «nein sende es einfach opus, dem hauptgespräch».

## In der Sender-Sitzung von David freigegeben
- Plan «gleichzeitig prüfen und bauen» («ja starte mal, und verarsch mich blos nicht wieder»): Spuren Prüfen, Programme, Browser, Bauen (zuerst Auswahlrechteck, dann Kontextreiter); danach je Bereich Bauplan -> Davids OK -> bauen -> Gegenprüfung durch Opus (weder geplant noch gebaut) -> David testet.
- Regeländerungen: Bauplan und OK pro Bereich; Auswahlrechteck reparieren; in STAND.md nur Belegt/Erledigt eintragen; Commit je Schritt auf eigenem Zweig, Push nur wenn David es sagt.
- Draussen: Dekompilieren, Code/Symbole/Texte übernehmen, Schutz umgehen, Programme ändern; Bibliotheken nur einzeln mit OK; Artifact erst nach Test und OK; altes Artifact tabu.
- Kopie von «LS 1.05 Lernpfad-Dossier.html» für lokalen Lernpfad-Test («ja»). InDesign am Programm: Option C («da du es nicht schaffst»).
- Alles nummeriert, nichts still weglassen; Aussagen als gemessen/gelesen/vermutet; Antworten kurz, ADHS-freundlich.

## Stand
- Sicherung: Lernwerkzeug-Ueberarbeitung/sicherung-20261128-1117-hybrid (verglichen; material-bau/.../piktogramme.json abweichend, eine pyc fehlt).
- Zweig hybrid-bau (git-Worktree im temporären Scratchpad der Sender-Sitzung: .../83f6eb55-ae10-4df1-bc97-c55b3b90f8d5/scratchpad/bau; Commits liegen im Repo): 30d19ed Auswahlrechteck (Sender selbst im Browser geprüft), f884178 Kontextreiter (Sender: nur Stichtest «Objekt» am Textrahmen; Rest laut Bauer-Subagent). Basis d7a3c6f. Nicht gepusht, nicht in main. STAND.md in main: eine Belegt-Zeile (13-objekte.js, 14-band.js).
- LÄUFT NOCH in der Sender-Sitzung (nicht doppelt starten): Gegenprüfung Opus (gegenpruefung.md), Lernpfad-Test (lernpfad-test.md). Ergebnisse folgen in diesen Ordner.
- Bauplan/Vergleich: NOCH OFFEN. Ein eben gestarteter Opus-Subagent dafür wurde gestoppt, damit du es übernimmst.

## Dateien hier
gesamttabelle.md (529 Punkte gegen Code; Subagenten, nur gelesen, NICHT nachgeprüft; «nicht anwendbar» ca. 256 braucht Stichprobe; Lernpfad 159 ungeprüft), funktionsliste.md (Haiku + F529 nachgetragen; Vollständigkeit nur zeilenweise geprüft), browser-ist.md, programm-word.md, programm-powerpoint.md, programm-indesign.md, recherche.md, *.sdef.xml.

## Auffällig
- Word teilt Absätze beim Seitenumbruch zeilenweise (Beobachtung Subagent) – widerspricht der Empfehlung «zuerst nur ganze Absätze».
- Frühere Vorschläge: Textfluss misst Lernpfad-Seiten nicht (10-editor.js pruefeUeberlauf, if (s.lp) return).
- Hintergrundsteuerung: Abbrüche «user interrupt» traten bei app_batch auf; mit Einzelaufrufen keine (Ursache vermutet).
- David muss noch: Word «Dokument1» und InDesign «Unbenannt-2» ohne Speichern schliessen.
