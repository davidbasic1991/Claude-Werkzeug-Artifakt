# Auftrag Opus B (Mitarbeiter 2): Etappe 5 «Umbruch für Lernpfad-Seiten», Logik (03.12.2026)

Von der Leitung, auf Davids Ja (Gate 0 freigegeben, Entscheid D12: Opus B = Mitarbeiter 2). Aufteilung: Opus A = Etappe 1 Quelle (`AUFTRAG-OPUS-A.md`), Opus B = dieser Auftrag, Leitung = Messung im Rahmen, Einbinden, Browserprüfungen.

## Zuerst lesen
- `aenderungen/html-original/BAUPLAN.md` – **Task 5.1** (Ablauf, Messung, Rollen, Ids, neue Seite, Zurückziehen, Nummern, Tests), Entscheide **D5** (Umbruch beim Fertigstellen) und **D9** (nur Werkzeug-Seiten mit `data-lw-auto="1"` zurückbauen, Davids eigene Seiten nie).
- `aenderungen/html-original/PRUEFBERICHT.md` – Befunde **M7–M12**.
- `aenderungen/html-original/ls208-geruest.json` – Gerüst von LS 2.08 (37 Seiten: Ids, Klassen, direkte Kinder; kein Text). Für Id-Tests und Rollen.
- `aenderungen/html-original/belege/0.4-inventar.md` Abschnitt 7 – Id-Muster und Kollisionen in allen Lernpfad-Dateien (`cover`, `karte`, `toc`, `nach`, `glossar`/`glossarb`, `t1s`/`t1sb`, `lit`, `t2w4w`).
- Prototyp (Messung 3, nur lesen): steht nicht im Repo; die Regeln daraus sind im BAUPLAN Task 5.1 übernommen.

## Zweig und Dateien
- Zweig **`ho-umbruch` ab `origin/html-original`** (022a4c3 oder neuer).
- Belegt (steht schon in STAND.md): `src/js/35g-ho-umbruch.js`, `material-bau/werkzeug/test-ho-umbruch.js`, dazu eigene Musterdateien `material-bau/werkzeug/ho-proben/umbruch-*.html` (nur diese Namen; `ho-proben/` gehört sonst Opus A).
- **Nicht ändern:** `src/js/35b-ho-quelle.js` (Opus A), `REIHENFOLGE.json`, `browser-rundgang.js`, alle anderen `src/`-Dateien.

## Was gebaut wird
`LW.hoUmbruch` als **reine Logik** (kein DOM):
- `plane(messung) -> Schritt[]` mit der erweiterten Messung aus Task 5.1 (je Seite `platz`, je Block `h` inkl. `margin-bottom`, Rolle; Überlauf inkl. Schluss-Blöcke).
- Rollen wie im BAUPLAN (fest / Kopf / Schluss / Fluss), Beschriftung `p.ww-cap` bleibt bei der Tabelle unmittelbar **davor** (LS 2.08, Seite `w1`: Tabelle → Beschriftung; korrigiert 03.12.), Überschrift beim folgenden Block.
- Id-Regel aus Task 5.1 (korrigiert 03.12.): Fortsetzung = Grundname der Kette + ein Buchstabe b–z; neue Id = Grundname + nächster freier Buchstabe (`k1` → `k1e`). **Entscheid David 03.12.: `t2w4w` ist eine Fortsetzung von `t2w4`.**
- Zurückziehen nach D9; leere Werkzeug-Seiten entfernen.
- Nummern: ein Durchgang; nur Zahl nach «S. »/«Seite » und rein numerische `a.pl`; Familienzähler getrennt.
- Seiten ohne `.faden2` (Titelseite, Lösungsdateien): nur Überlauf melden.
- `wende(analyse, schritte) -> string` über `LW.hoQuelle` (`ausschnitt`, `fuegeEin`, `entferne`, `setzeAttribut`). Opus A baut `LW.hoQuelle` gleichzeitig: bis dahin gegen die Schnittstelle in BAUPLAN Task 1.1 mit einer kleinen Attrappe testen; die Leitung verbindet beides danach.

## Prüfen
- `test-ho-umbruch.js`: erst ROT, dann GRÜN. Fälle aus Task 5.1: Block wandert, neue Seite, Schluss bleibt unten, Überschrift/Beschriftung wandert mit, Zurückziehen, leere Werkzeug-Seite weg, Davids Seite bleibt, Ids mit allen 37 Ids aus `ls208-geruest.json` und den Kollisionen aus dem Inventar, **Nullprobe** (keine Schritte bei unverändertem Stand), **Wiederholung** (zweiter Lauf keine Schritte), Seite ohne `.faden2`.
- `sh pruefen.sh` und `sh werkzeuge/q01/alle-tests.sh` GRÜN (nur `rundgang-liste` darf rot sein).
- Kein Browser nötig; die Messung im Rahmen und den Test an LS 2.08 macht die Leitung.
- Jede Aussage gemessen / gelesen / vermutet.

## Abgabe
- STAND.md-Eintrag unter «Belegt», Commit auf `ho-umbruch`, Push. Kein Pull Request, kein Merge.
- Frage oder Abweichung: als «Frage an die Leitung» in STAND.md und anhalten.
