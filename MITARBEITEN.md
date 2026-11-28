# Am Lernwerkzeug mitarbeiten

So arbeitest du mit deinem eigenen Claude genau wie David: gleiche Dateien, gleiche Regeln, gleicher Ablauf.

## 0. Ohne Claude Desktop: Claude Code im Browser (claude.ai/code)

1. Die Einladung ins GitHub-Repository `davidbasic91-coder/lernwerkzeug` annehmen.
2. **claude.ai/code** öffnen, GitHub verbinden und das Repository `davidbasic91-coder/lernwerkzeug` wählen.
3. Claude arbeitet dort in einer Cloud-Umgebung. Es liest `CLAUDE.md` und die Regeln aus `.claude/settings.json` automatisch.
4. Am Anfang jeder Sitzung schreiben: «Lies CLAUDE.md und STAND.md. Ich übernehme <Aufgabe>.» Claude trägt dann unter «Belegt» in `STAND.md` ein, welche Dateien du übernimmst.
5. Am Ende lässt du Claude bauen (`sh pruefen.sh`), die Änderungen auf einem eigenen Zweig hochladen und einen **Pull Request** öffnen. Nie direkt auf `main` schreiben.
6. David prüft den Pull Request im Browser am gebauten Werkzeug und übernimmt ihn. In der Cloud gibt es keinen Browser zum Anklicken des Werkzeugs: Melde deshalb immer «gebaut, im Browser ungeprüft».
7. Artifact hochladen macht David.

Die Abschnitte 1 bis 4 unten gelten für die Arbeit am eigenen Mac mit Claude Desktop.

## 1. Einmal einrichten (Mac mit Claude Desktop)

**Programme (Mac):**
- Claude Desktop mit eigenem Konto, darin der Code-Tab (Claude Code).
- Git (kommt mit den Xcode-Befehlszeilenwerkzeugen: im Terminal `xcode-select --install`).
- Node.js (für die Syntaxprüfung in `pruefen.sh`), von nodejs.org.
- Python 3 ist auf dem Mac schon vorhanden (`/usr/bin/python3`).

**Projekt holen** (Adresse des Repositorys bekommst du von David):
```bash
git clone <Adresse> Lernwerkzeug-Ueberarbeitung
```
Den Ordner dann im Code-Tab von Claude Desktop öffnen.

**Regeln:** kommen automatisch mit. `CLAUDE.md` liest Claude bei jedem Start, und `.claude/settings.json` blendet die vier Arbeitsregeln bei jeder Nachricht ein. Beim ersten Öffnen fragt Claude evtl., ob es den Projekt-Einstellungen vertrauen soll: ja.

**Plugins wie bei David** (im Code-Tab eingeben, je eine Zeile):
```
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
/plugin marketplace add severity1/severity1-marketplace
/plugin install prompt-improver@severity1-marketplace
/plugin marketplace add alexgreensh/token-optimizer
/plugin install token-optimizer@alexgreensh-token-optimizer
```
Weitere Skills, die David nutzt (Superpowers, Frontend Design, FaBe HTML), kommen bei ihm aus dem Plugin-Katalog von claude.ai. Ob sie in deinem Konto verfügbar sind, siehst du in Claude unter Einstellungen → Plugins/Skills. Für die Arbeit am Code sind sie nicht zwingend.

**Nicht im Repository (absichtlich):**
- `neu/`: entsteht beim Bauen.
- `material-bau/roh/` (2,8 GB Rohdaten): nur nötig, um die Materialsammlung neu zu erzeugen. Bei Bedarf bei David holen.
- Century Gothic (`schriften-neu/centurygothic*.ttf`): Die Lizenz erlaubt keine Weitergabe. Ohne die Dateien zeigt das Werkzeug eine Ersatzschrift.
- Sicherungen, alte Zwischenstände, Test-Dossiers mit eigenen Inhalten.

## 2. Bauen und testen
```bash
sh pruefen.sh
```
prüft die Syntax und baut `neu/index.html`.

```bash
sh werkzeuge/testserver.sh 8791 8793
```
baut, legt die Testkopie nach `werkzeuge/site/` und startet Testserver. Im Browser öffnen: `http://127.0.0.1:8791/neu/index.html`. Port 8793 erlaubt Messungen mit dem Profiler. Jeder Port hat im Browser einen eigenen Speicher, also eigene Test-Dokumente.

Messhilfen in `werkzeuge/`: `profil.js` (lange Aufgaben und Profil beim Tippen), `pruefe-speichern.js` (Speichern prüfen, nur auf Test-Dokumenten), `messe-has-regeln.js`, `pdf-seiten.swift` (Seiten eines exportierten PDFs zählen: `swift werkzeuge/pdf-seiten.swift datei.pdf`).

## 3. Jedes Mal, bevor du anfängst
1. `git pull`
2. In `STAND.md` lesen, was offen ist und wer gerade an welchen Dateien arbeitet.
3. Oben in `STAND.md` unter «Belegt» eintragen, welche Dateien du übernimmst, dann `git commit` und `git push`. So arbeitet nie jemand gleichzeitig an derselben Datei.

## 4. Wenn du fertig bist
1. Bauen und im Browser prüfen (Regel «Fertig heisst geprüft»).
2. In `STAND.md` eintragen, was gemacht und was geprüft ist, deine «Belegt»-Zeile entfernen.
3. `git add -A`, `git commit -m "…"`, `git push`.
4. Gibt es beim Push einen Konflikt: nichts erzwingen, Claude den Konflikt zeigen lassen und mit David klären.

## 5. Artifact (die veröffentlichte Fassung)
Das Artifact «Lernwerkzeug (Überarbeitung)» gehört David. Hochladen kann nur, wer es besitzt oder in derselben Organisation Bearbeitungsrecht hat. Sonst gilt: Du arbeitest im Repository, David lädt den geprüften Stand hoch. Du kannst zum Ausprobieren ein eigenes privates Artifact aus `neu/` veröffentlichen. Das hat aber eine eigene, leere Ablage, nicht Davids Dokumente.
