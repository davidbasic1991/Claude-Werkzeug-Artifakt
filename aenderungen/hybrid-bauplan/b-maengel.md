# Teil M: Welle M (Mängel, sofort), M-01 bis M-10

Stand: 28.11.2026. Grundlage: Arbeitskopie P (main, f7fef59), Pfade unter `P = /Users/davidbasic/Desktop/Basic Skills Studio Umzug/Lernwerkzeug-Ueberarbeitung`. Alles hier ist **nur gelesen**, nichts im Browser geprüft, nichts gebaut. Kennzeichen: [gelesen Datei:Zeile] = im Code gesehen, [Bericht] = steht so im Test- oder Prüfbericht (lernpfad-test.md, gegenpruefung.md, 16-rahmen-pruefung.md, nicht von mir wiederholt), [vermutet] = abgeleitet.

Gemeinsames für alle Schritte:
- Bau: `sh pruefen.sh` im Ordner P; Test: `sh werkzeuge/testserver.sh 8791 8793`, dann `http://127.0.0.1:8791/neu/index.html` (MITARBEITEN.md Z. 57-59). Jeder Port hat eigenen Browserspeicher, also eigene Testdokumente.
- Jeder Commit-Text endet mit der Zeile `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- Zeilenangaben gelten für main f7fef59. Wer nach einem anderen Schritt einsetzt, sucht die Stelle über den Vorher-Ausschnitt, nicht über die Zeilennummer.
- «Prüffall» heisst: Klickfolge im Browser und was man **heute** sieht. Die «heute»-Angaben stammen aus den Berichten ([Bericht]) oder sind aus dem Code abgeleitet ([vermutet]); der Ausführende bestätigt sie vor der Umsetzung (erster Haken jedes Schritts).
- Die Berichte lernpfad-test.md und gegenpruefung.md messen am Zweig `hybrid-bau` bzw. an einer Testkopie `site-lp`, nicht an main. Wo main inzwischen anders ist (M-01), steht es dort.

---

### M-01 Original 1:1: Warnung/Sichern vor Neuladen bei Ungespeichertem

- Quelle: lernpfad-test.md Fehler 1 und 2 (Original 1:1: Datenverlust beim Wechsel, kein Warndialog beim Neuladen); 16-rahmen-pruefung.md M1.
- Stand in main [gelesen]:
  - Fehler 1 (Wechsel per ⌘K > «Neues Dokument» oder «Öffnen») ist in main bereits behoben: `allesGespeichert` ruft zuerst `LW.htmlDossier.sichern()` (16-rahmen.js:242-248), `D.sichern` speichert ein geändertes Dossier (35-htmldossier.js:146). STAND.md (Zeile «M1 behoben») sagt «im Browser geprüft». Die Messung in lernpfad-test.md stammt von einer Testkopie, die diese Reparatur [vermutet] noch nicht hatte.
  - Fehler 2 (Neuladen/Fenster schliessen) ist **offen**: Der Hörer `beforeunload` (16-rahmen.js:667-673) fragt nur `LW.zustand.doc` und die Variable `ungespeichert` ab. Ein offenes HTML-Dossier ist kein `LW.zustand.doc` (es liegt als eigene Hülle über der Seite, 35-htmldossier.js:76 `var offen`, Z. 181 Hülle); seine Änderung steht in `offen.geaendert` (35-htmldossier.js:175). Im Zustand «Original 1:1 offen» ist `LW.zustand.doc` null oder ein anderes Dokument [vermutet], die Warnung bleibt aus.
  - Zusätzlich: In der installierten Mac-App (`LW.app.da()`, 20-app.js:18) kehrt der Hörer vorher zurück (16-rahmen.js:671). Dort gäbe es auch mit Reparatur keine Rückfrage. Siehe «Offen».
- Dateien: Ändern `src/js/35-htmldossier.js:146` (neue Abfrage `D.ungespeichert`), `src/js/16-rahmen.js:667-673` (beforeunload).
- Hängt ab von: nichts. Konflikt-Dateien mit: M-03 (beide ändern 16-rahmen.js; andere Stellen, aber getrennt einspielen).
- Schnittstellen: liefert `LW.htmlDossier.ungespeichert() -> boolean`; nutzt `offen.geaendert`.
- Schritte:
  - [ ] **Prüffall (heute)**: Server starten, Seite laden. Datei übernehmen > HTML-Dossier > «Original 1:1». Knopf «Text ändern», ein Wort tippen: Stand zeigt «Ungespeicherte Änderungen». **Nicht** speichern. ⌘R (Neuladen). Heute erwartet [vermutet, passt zu Bericht Fehler 2]: kein Browserdialog «Seite verlassen?», Änderung nach erneutem Öffnen weg. Zur Kontrolle von Fehler 1: im selben Zustand ⌘K > «Neues Dokument» > Anlegen: erwartet heute (main) Speichern-Meldung «Gespeichert.», dann Wechsel, Änderung bleibt erhalten.
  - [ ] **Umsetzung 1**, `35-htmldossier.js`, nach Zeile 146:
    ```js
    // vorher (Z. 146)
    D.sichern = function () { return offen && offen.geaendert ? D.speichern() : Promise.resolve(true); };
    // nachher: Zeile 146 bleibt, darunter neu
    D.ungespeichert = function () { return !!(offen && offen.geaendert); };   // M-01: für die Warnung beim Schliessen/Neuladen (16-rahmen.js beforeunload)
    ```
  - [ ] **Umsetzung 2**, `16-rahmen.js:667-673`:
    ```js
    // vorher
    window.addEventListener('beforeunload', function (e) {
      var doc = LW.zustand.doc;
      var offen = !!doc && !doc.nurLesen && (ungespeichert || LW.zustand.speicher === 'fehler' || LW.zustand.speicher === 'konflikt');
      if (ungespeichert) jetztSpeichern();
      if (!offen || (LW.app && typeof LW.app.da === 'function' && LW.app.da())) return;
      e.preventDefault(); e.returnValue = '';
    });
    // nachher
    window.addEventListener('beforeunload', function (e) {
      var doc = LW.zustand.doc;
      var dossier = !!(LW.htmlDossier && typeof LW.htmlDossier.ungespeichert === 'function' && LW.htmlDossier.ungespeichert());   // M-01: Original 1:1 mit Änderung
      var offen = dossier || (!!doc && !doc.nurLesen && (ungespeichert || LW.zustand.speicher === 'fehler' || LW.zustand.speicher === 'konflikt'));
      if (ungespeichert) jetztSpeichern();
      if (!offen || (LW.app && typeof LW.app.da === 'function' && LW.app.da())) return;
      e.preventDefault(); e.returnValue = '';
    });
    ```
  - [ ] **Prüfung im Browser**: Fall wie im Prüffall. Erwartet: Browser zeigt «Seite verlassen?» bei ⌘R. «Abbrechen» im Browserdialog: Dossier bleibt, Text noch da, Stand «Ungespeicherte Änderungen». Danach «Speichern» (Stand «Gespeichert»), ⌘R: kein Dialog. Gegenprobe: Dossier offen, nichts getippt, ⌘R: kein Dialog. Gegenprobe normales Dokument: Text tippen, sofort ⌘R: Verhalten wie vorher (Warnung nur, wenn Speichern noch läuft). Konsole ohne Fehler.
  - [ ] Bau `sh pruefen.sh`.
  - [ ] Commit: `M-01: Warnung beim Neuladen, wenn ein Dossier im Original ungespeicherte Änderungen hat`
- Rückweg: die zwei Zeilen/Änderungen entfernen (D.ungespeichert und `dossier`), vorherigen Hörer zurückstellen; kein Datenformat betroffen.
- Grösse: S; Modell: Haiku.
- Offen/Entscheid nötig: (a) Mac-App: Dort fragt `beforeunload` nie (16-rahmen.js:671). Ein Dossier mit Änderung geht beim Schliessen des Fensters verloren. Vorschlag zur Entscheidung: in der App zusätzlich bei `visibilitychange: hidden` und beim Schliessen `D.speichern()` auslösen (wie `jetztSpeichern` beim Dokument, 16-rahmen.js:674). Das ändert ein Verhalten und ist ein eigener Entscheid von David. (b) «Schliessen» mit Änderung speichert laut Code (35-htmldossier.js:130) ohne Rückfrage; im Bericht [nicht geprüft]; hier nicht geändert.

---

### M-02 Radio-Felder («auswahl») mit Wert ins PDF

- Quelle: STAND.md Zeile 366 («ausgefüllte Auswahlknöpfe (Radio) werden im Werkzeug wie Textfelder geschrieben und kommen nicht ins PDF»); 40-export-pdf.js Z. 1360-1362 (Kommentar «wert ist der Wert der Option»).
- Ursache [gelesen]:
  - Beim Ausfüllen im geschützten Dokument (nur dort gibt es Eingaben, `s.art === 'felder'`, 97-schutz.js:297) baut `baueEingabe` für **jede** Art ausser `ankreuz` ein Textfeld (97-schutz.js:315-318). Für «auswahl» ist das falsch: ein Textfeld, vorbelegt mit dem Optionswert (`feldWert` gibt `b.wert` als Text zurück, 97-schutz.js:290-295).
  - `schreibeFeld` schreibt den Text in **`g.wert`** (97-schutz.js:306) und überschreibt damit den **Optionswert** der Radiogruppe. Das PDF nimmt aber für «auswahl» `b.wert` als Name der Option (40-export-pdf.js:1385) und wertet nur `b.gewaehlt` (Vorgabe des Autors, 40-export-pdf.js:1388) aus, nie das Ausgefüllte. Folge: ausgefüllte Auswahl kommt nicht ins PDF, und ein getippter Text kann die Option umbenennen.
  - Ausserhalb des Schutzes zeigt `baueWert` (97-schutz.js:322-326) für einen unausgefüllten Auswahlknopf den Optionswert («w1») als Text in der Fläche [vermutet, weil `feldWert` den Optionswert als nicht leeren String liefert und `zeichneFelder` dann `baueWert` aufruft, 97-schutz.js:350-356]. `hatWerte` hat dafür schon eine Ausnahme (97-schutz.js:268), die Anzeige nicht.
- Neues Feld im Modell: `block.angekreuzt === true` (nur Radio, höchstens ein Block je `gruppe`). `block.gewaehlt` bleibt die Vorgabe des Autors (36-felder.js:152), `block.wert` bleibt der Optionswert.
- Dateien: Ändern `src/js/97-schutz.js:264-270` (hatWerte), `:290-295` (feldWert), `:297-312` (schreibeFeld), `:314-326` (baueEingabe, baueWert); `src/js/40-export-pdf.js:1383-1393` und `:1423` (setzeFelder, Gruppen); `src/js/09-feld.js:4-6` (Kommentar); `src/css/88-schutz.css:35` (Anzeige im nicht geschützten Zustand).
- Hängt ab von: nichts. Konflikt-Dateien mit: keine (97-schutz.js, 40-export-pdf.js, 09-feld.js und 88-schutz.css gehören in Welle M keinem anderen Schritt; spätere Wellen K/X-01 berühren 40-export-pdf.js nicht an dieser Stelle [vermutet]).
- Schnittstellen: liefert `block.angekreuzt` (Modell), PDF-Radiogruppen mit gewählter Option.
- Schritte:
  - [ ] **Prüffall (heute)**: Testdokument mit einer Auswahl-Gruppe: «Einfügen > Ausfüllfeld > Auswahlfeld (Radio)» zweimal (Gruppe «auswahl», Werte w1/w2), Beschriftung A und B. Schutz: «Schutz » Art «Nur die Ausfüllfelder lassen sich ausfüllen» setzen. Heute erwartet [vermutet]: bei A und B erscheint ein Textfeld mit «w1»/«w2» statt eines runden Knopfs. In Konsole `LW.zustand.doc.seiten[0].rahmen[0].bloecke` ansehen (nur lesen): `wert`. In A «x» tippen und Enter: `wert` ist nun «x». «Als PDF speichern» (⌘E oder Menü): in einem PDF-Programm die Gruppe «auswahl» ansehen: keine Option gewählt, Optionsname «x» statt «w1».
  - [ ] **Umsetzung 1**, 97-schutz.js `feldWert`:
    ```js
    // vorher
    function feldWert(b) {
      if (!b) return '';
      if (b.art === 'ankreuz') return b.wert === true;
      return typeof b.wert === 'string' ? b.wert : '';
    }
    // nachher
    function feldWert(b) {
      if (!b) return '';
      if (b.art === 'ankreuz') return b.wert === true;
      if (b.art === 'auswahl') return b.angekreuzt === true;   // M-02: «wert» ist hier der Optionswert, nicht das Ausgefüllte
      return typeof b.wert === 'string' ? b.wert : '';
    }
    ```
  - [ ] **Umsetzung 2**, `schreibeFeld`, Block in `LW.aendern`:
    ```js
    // vorher
      if (!g) throw new Error('Dieses Feld gibt es nicht mehr.');
      if (wert === '' || wert === false) delete g.wert; else g.wert = wert;
    // nachher
      if (!g) throw new Error('Dieses Feld gibt es nicht mehr.');
      if (g.art === 'auswahl') {   // M-02: Radiogruppe: es gilt nur eine Option; «wert» (Optionswert) bleibt unberührt
        d.seiten.forEach(function (se) { se.rahmen.forEach(function (r) { (r.bloecke || []).forEach(function (b) {
          if (b && b.typ === 'feld' && b.art === 'auswahl' && b.gruppe === g.gruppe) delete b.angekreuzt;
        }); }); });
        if (wert === true) g.angekreuzt = true;
      } else if (wert === '' || wert === false) delete g.wert; else g.wert = wert;
    ```
    Und beim Ziel-Test vorn in `schreibeFeld` bleibt `if (feldWert(f.block) === wert) return false;` unverändert (feldWert liefert für Auswahl boolean).
  - [ ] **Umsetzung 3**, `baueEingabe` und `baueWert`:
    ```js
    // baueEingabe: neuer Zweig vor dem else (Text)
    } else if (b.art === 'auswahl') {
      e = el('input', { type: 'radio', name: 'lw-grp-' + (b.gruppe || b.name), class: 'lw-schutz-eingabe', 'aria-label': name });
      e.checked = feldWert(b) === true;
      e.addEventListener('change', function () { if (e.checked) schreibeFeld(b.id, true); });
    } else {
    // baueWert: Anzeige im nicht geschützten Zustand
    return el('span', { class: 'lw-schutz-wert', 'data-schutz-feld': b.id, text: w === true ? (b.art === 'auswahl' ? '●' : '✕') : w });
    ```
    CSS `88-schutz.css` Zeile 35 ergänzen: `.lw-seite .lw-feld[data-art="auswahl"] .lw-schutz-wert{padding:0;text-align:center;line-height:3.9mm;font-size:3.2mm}` und analog zu Zeile 31 `input[type="radio"].lw-schutz-eingabe{padding:0;accent-color:var(--rahmen);cursor:pointer}`.
  - [ ] **Umsetzung 4**, `hatWerte` (97-schutz.js:268):
    ```js
    // vorher
    if (b && b.typ === 'feld' && b.art !== 'auswahl' && (b.wert === true || (typeof b.wert === 'string' && b.wert !== ''))) ja = true;
    // nachher
    if (b && b.typ === 'feld' && (b.art === 'auswahl' ? b.angekreuzt === true : (b.wert === true || (typeof b.wert === 'string' && b.wert !== '')))) ja = true;
    ```
  - [ ] **Umsetzung 5**, 40-export-pdf.js `setzeFelder` (Gruppen):
    ```js
    // vorher (Z. 1383-1393)
    g.optionen[o] = 1;
    g.feld.addOptionToPage(o, page, lage);
    if (b.gewaehlt === true) g.feld.select(o);
    if (b.pflicht) g.pflicht = true;
    // nachher
    g.optionen[o] = 1;
    g.feld.addOptionToPage(o, page, lage);
    if (b.gewaehlt === true) g.vorgabe = o;                              // Vorgabe des Autors
    if (opt.mitWerten && b.angekreuzt === true) g.gewaehlt = o;          // M-02: im Werkzeug Ausgefülltes
    if (b.pflicht) g.pflicht = true;
    // und am Ende, ersetzt Z. 1423
    // vorher
    Object.keys(gruppen).forEach(function (k) { if (gruppen[k].pflicht) gruppen[k].feld.enableRequired(); });
    // nachher
    Object.keys(gruppen).forEach(function (k) {
      var g = gruppen[k], w = g.gewaehlt || g.vorgabe;
      if (w) g.feld.select(w);
      if (g.pflicht) g.feld.enableRequired();
    });
    ```
    Der Kommentar in Z. 1360-1362 wird um «`angekreuzt` ist die im Werkzeug gewählte Option» ergänzt; in 09-feld.js Z. 4-6 ebenso.
  - [ ] **Prüfung im Browser**: Prüffall wiederholen. Erwartet: im geschützten Dokument zwei runde Knöpfe; Klick auf A wählt A, Klick auf B wählt B und nimmt A weg (nur eine). Konsole: genau ein Block der Gruppe hat `angekreuzt: true`, `wert` bleibt «w1»/«w2». ⌘Z macht die Wahl rückgängig (Verlauf «Feld ausfüllen», 97-schutz.js:303). Schutz aufheben: Anzeige zeigt «●» bei der gewählten Option, kein «w1» bei den anderen; Hinweis über der Fläche (`SATZ_WERTE`) erscheint. «Als PDF speichern»: im PDF-Programm ist bei der Gruppe die Option B gewählt, Optionsnamen w1/w2; «Ausfüllbares PDF» ebenso; Word-Export: unverändert. Gegenprobe: Auswahl mit `gewaehlt` (Vorgabe) und niemand hat ausgefüllt: PDF zeigt die Vorgabe. LS-1.05-Kopie «Frei gestalten» (36 Radio laut STAND.md Z. 242): PDF öffnet, Felderzahl unverändert (355 laut STAND.md Z. 242).
  - [ ] Bau `sh pruefen.sh`.
  - [ ] Commit: `M-02: Ausgefüllte Auswahlknöpfe (Radio) kommen als gewählte Option ins PDF`
- Rückweg: Änderungen an den fünf Stellen zurücknehmen. Dokumente mit `angekreuzt` bleiben lesbar (das Feld wird dann ignoriert, `wert` ist nie verändert worden). Aber: Dokumente, in denen **vor** der Reparatur ein Text in `wert` einer Auswahl geschrieben wurde, haben den Optionswert verloren; der Schritt repariert sie nicht (siehe Offen).
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: (a) Alte Dokumente mit überschriebenem Optionswert [vermutet möglich]: Ein Prüfskript über alle Auswahlblöcke einer Gruppe könnte doppelte oder freie Texte erkennen; ob ein Reparaturlauf gewollt ist, entscheidet David. (b) Ob eine gewählte Radio-Option im geschützten Dokument wieder abgewählt werden darf (Standard bei Radio: nein). Hier: nein.

---

### M-03 M5 bis M8 aus 16-rahmen-pruefung.md

- Quelle: aenderungen/16-rahmen-pruefung.md M5 bis M8 (niedrig). STAND.md (Zeile «M2–M4 behoben … M5–M8 offen»). Die Zeilen im Bericht sind durch die Reparatur von M1 bis M4 verschoben; unten die Zeilen in main f7fef59.
- Dateien: Ändern `src/js/16-rahmen.js:263`, `:301-306`, `:292`, `:501`; `src/js/46-import-pptx.js:413-417`.
- Hängt ab von: nichts. Konflikt-Dateien mit: M-01 (16-rahmen.js, andere Stellen: M-01 ändert 667-673; zuerst M-01, dann M-03 einspielen oder beides in einem Zug).
- Schnittstellen: nutzt `ui.toast`-Element mit `lwWeg(sofort)` (02-ui.js:124, :143, :197).
- **M5: Neues Dokument bleibt liegen, wenn das Wegräumen scheitert** (16-rahmen.js:305)
  - Ursache [gelesen 16-rahmen.js:305]: scheitert `A.loeschen(doc.id)`, steht der Fehler nur in der Konsole; `bleibtOffen(nochmal, 'Anlegen')` ruft beim Klick `LW.neu(...)` erneut auf und legt ein **weiteres** Dokument an (`LW.neu` erzeugt neue Id, 16-rahmen.js:294-296).
  - [ ] Prüffall: Ablage so stellen, dass Speichern des alten Dokuments während des Anlegens scheitert **und** Löschen scheitert (z. B. Ablage «Datei» mit schreibgeschütztem Ordner, oder im Browser in der Konsole `LW.ablage.loeschen = function(){ return Promise.reject(new Error('x')); }` und `LW.ablage.speichern` so wrappen, dass es für das alte Dokument ablehnt). «Neues Dokument» > Anlegen. Heute erwartet [vermutet]: Meldung «bleibt offen» mit Knopf «Anlegen»; Klick darauf legt ein zweites leeres Dokument an; Bibliothek: zwei «Ohne Titel».
  - [ ] Umsetzung:
    ```js
    // vorher (16-rahmen.js:305)
    if (!ok2) return A.loeschen(doc.id).catch(function (e) { console.error('Neues Dokument wegräumen', e); }).then(function () { return bleibtOffen(nochmal, 'Anlegen'); });
    // nachher
    if (!ok2) {
      var weg = true;
      return A.loeschen(doc.id).catch(function (e) { weg = false; console.error('Neues Dokument wegräumen', e); }).then(function () {
        /* M5: blieb das leere Dokument liegen, öffnet der Knopf dieses, statt ein weiteres anzulegen */
        return weg ? bleibtOffen(nochmal, 'Anlegen') : bleibtOffen(function () { LW.oeffne(doc.id); }, 'Öffnen');
      });
    }
    ```
  - [ ] Prüfung: Fall wie oben. Erwartet: Knopf heisst «Öffnen», öffnet das schon angelegte Dokument; Bibliothek zeigt nur ein «Ohne Titel».
- **M6: Fehler nach dem Wechsel bleiben ohne Meldung** (16-rahmen.js:292)
  - Ursache [gelesen 16-rahmen.js:275-293]: Der Fehlerzweig ist das zweite Argument des äusseren `.then` und fängt nur Fehler aus `allesGespeichert` und `A.laden`; wirft der Erfolgszweig (`setzeDoc`, `LW.setzeModus`, `LW.zeigeAnsicht`), endet `LW.oeffne` abgelehnt, die meisten Aufrufer fangen das nicht (41-bibliothek-plus.js:166, 49-beamer.js:296, 78-schwebe.js:117 [gelesen, kein catch an der Stelle]). Zusatzfolge: In den Importen (44-import-word.js:645-651, 48-import-html.js:660-666, 59-lernpfad.js:121-125, 49-lp-frei.js:1259-1265) löscht der Fehlerzweig das **frisch importierte** Dokument wieder, wenn `LW.oeffne` ablehnt [gelesen]. Mit dem `.catch` bleibt es in der Bibliothek.
  - [ ] Prüffall: in der Konsole einmalig `LW.zeigeAnsicht = function(){ throw new Error('Test'); }` setzen, dann in der Bibliothek ein Dokument anklicken. Heute erwartet [vermutet]: keine Meldung, `LW.zustand.doc` neu, Ansicht Bibliothek bleibt; Konsole: «Uncaught (in promise)».
  - [ ] Umsetzung (am Ende von `LW.oeffne`, nach dem zweiten Argument):
    ```js
    // vorher (16-rahmen.js:292)
    }, function (e) { if (e && e.nichtGespeichert) return bleibtOffen(nochmal, 'Öffnen'); meldeFehler('Das Dokument liess sich nicht öffnen', e); zeichneBibliothek(); return null; });
    // nachher
    }, function (e) { if (e && e.nichtGespeichert) return bleibtOffen(nochmal, 'Öffnen'); meldeFehler('Das Dokument liess sich nicht öffnen', e); zeichneBibliothek(); return null; })
      .catch(function (e) { meldeFehler('Das Dokument liess sich nicht öffnen', e); return null; });   // M6: Fehler im Erfolgszweig (wie LW.neu, 16-rahmen.js:317)
    ```
  - [ ] Prüfung: Test wie oben. Erwartet: eine Fehlermeldung mit Grund, kein «Uncaught». Normale Fälle (Dokument öffnen, Dossier öffnen, Wechsel mit Speicherfehler) unverändert.
- **M7: Aufrufer melden Erfolg, obwohl nichts geöffnet wurde** (46-import-pptx.js:413-417)
  - Ursache [gelesen 46-import-pptx.js:413-416]: `fort.fertig('PowerPoint-Datei übernommen …', 'ok')` kommt vor der Prüfung `if (d)`; `LW.oeffne` gibt bei «bleibt offen» `null` zurück (16-rahmen.js:253-264). Ohne `fort` (kein `ui.fortschritt`) fehlt jede Schlussmeldung.
  - [ ] Prüffall: PowerPoint-Datei übernehmen, während das Speichern des offenen Dokuments scheitert (wie M5). Heute erwartet [Bericht]: «PowerPoint-Datei übernommen» **und** «bleibt offen».
  - [ ] Umsetzung:
    ```js
    // vorher (46-import-pptx.js:413-416)
    return LW.oeffne(r.docId).then(function (d) {
      if (fort) fort.fertig('PowerPoint-Datei übernommen: ' + f.name, 'ok');
      if (d) P.zeigeBericht(r.bericht);
    });
    // nachher
    return LW.oeffne(r.docId).then(function (d) {
      var t = d ? 'PowerPoint-Datei übernommen: ' + f.name : '«' + f.name + '» liegt in der Bibliothek. Öffnen ging nicht, siehe Meldung.';
      if (fort) fort.fertig(t, d ? 'ok' : 'hinweis'); else if (!d) ui.toast(t, 'hinweis');
      if (d) P.zeigeBericht(r.bericht);
    });
    ```
  - [ ] Prüfung: Fall wie oben: nur der Hinweis «liegt in der Bibliothek …», kein «übernommen». Normaler Import: «übernommen» und Bericht wie bisher.
  - [ ] **Offen (gleiches Muster, nicht Teil von M7 im Bericht)**: 44-import-word.js:679-680 und 48-import-html.js:745 zeigen «übernommen» und den Bericht ebenfalls unabhängig vom Ergebnis von `LW.oeffne`, weil die Importer dessen Ergebnis wegwerfen (44-import-word.js:645-647, 48-import-html.js:660-662: `.then(function () { return { docId … } })`). Ich ändere das nicht ohne Davids OK; Vorschlag: Importer geben `geoeffnet: d` zurück, die Aufrufer prüfen es wie oben.
- **M8: `.remove()` statt `lwWeg`** (16-rahmen.js:263 und :501)
  - Ursache [gelesen 02-ui.js:115-124]: `lwWeg(sofort)` gibt den Fokus an die vorige Stelle zurück, `.remove()` nicht.
  - [ ] Prüffall: Meldung «Das Dokument bleibt offen …» erzeugen (wie M5), mit Tab auf deren Knopf «Anlegen» fokussieren (Fokus in der Meldung), dann das Speichern gelingen lassen. Heute erwartet [vermutet]: Fokus fällt auf `body` (`document.activeElement`).
  - [ ] Umsetzung: neue Hilfsfunktion über `bleibtOffen` (16-rahmen.js, vor Zeile 259):
    ```js
    function meldungWeg() {   // M8: lwWeg gibt den Fokus zurück (02-ui.js:115-124)
      if (!fehlerMeldung || !fehlerMeldung.isConnected) return;
      if (fehlerMeldung.lwWeg) fehlerMeldung.lwWeg(true); else fehlerMeldung.remove();
    }
    ```
    und an beiden Stellen
    ```js
    // vorher (Z. 263 und Z. 501)
    if (fehlerMeldung && fehlerMeldung.isConnected) fehlerMeldung.remove();
    // nachher
    meldungWeg();
    ```
    (`speicherFehlerVorbei` steht weiter unten im selben Modul; Funktionsdeklarationen werden hochgezogen, die Reihenfolge ist kein Problem.)
  - [ ] Prüfung: Fall wie oben, Fokus liegt danach wieder auf dem Element, das ihn vor der Meldung hatte.
- Gesamtprüfung M-03:
  - [ ] Bau `sh pruefen.sh`; Commits je Teil: `M-03 (M5): Beim gescheiterten Wegräumen öffnet der Knopf das vorhandene leere Dokument`, `M-03 (M6): LW.oeffne meldet Fehler im Erfolgszweig`, `M-03 (M7): PowerPoint-Import meldet nur Erfolg, wenn das Dokument offen ist`, `M-03 (M8): Meldung per lwWeg wegnehmen (Fokus zurück)`.
- Rückweg: je Teil die Zeile in den Vorher-Zustand setzen; keine Daten betroffen.
- Grösse: M (vier kleine Änderungen, aber schwer zu prüfen); Modell: Sonnet.
- Offen/Entscheid nötig: Word/HTML-Importe wie bei M7 (siehe oben); das Prüfen von M5/M7 braucht eine absichtlich scheiternde Ablage, die in dieser Umgebung [vermutet] nur per Konsolenwrapper nachzustellen ist.

---

### M-04 Lernpfad: Textmarker ins Modell (leseAbsatz in 59-lernpfad.js)

- Quelle: lernpfad-test.md Fehler 3 und Zeile «Nach Neuladen: Textmarker fehlt».
- Ursache [gelesen]:
  - Der Befehl `text.marker` hüllt den Text per `formatiere` in `<mark data-farbe="gelb">` (12-text.js:96-101, 48-65). Im Lernpfad-Text geht das über den Umhang `E.domBefehl` (59-lernpfad.js:~420-433), der danach `sync(t, titel)` ruft.
  - `leseAbsatz` kennt nur `b/strong`, `i/em`, `u` (59-lernpfad.js:285-287) und schreibt nur `fett/kursiv/unterstrichen` in `marken` (59-lernpfad.js:301-302). `<mark>` fällt durch (`Array.prototype.forEach … geh(c, f, basis)` läuft hinein, setzt aber nichts). Das Modell ändert sich nicht, `gleich(neu, alt)` ist wahr (59-lernpfad.js:~342), `sync` gibt `false` zurück, die Seite wird nicht neu gezeichnet, das Gelb bleibt im DOM bis zum nächsten Zeichnen.
  - Der Zeichner (`textLauf`, 59-lp-zeichner.js:273-290) kennt keinen Marker und würde ihn nie wieder ausgeben. CSS für `mark[data-farbe]` gibt es global (40-seite.css:80-85).
- Neues Feld im Lernpfad-Modell: `lauf.marken.marker = 'gelb' | 'gruen' | 'blau' | 'rosa' | 'orange'` (die Namen aus `LW.MARKERFARBEN`, 00-kern.js:127).
- Dateien: Ändern `src/js/59-lernpfad.js:283-306` (leseAbsatz); `src/js/59-lp-zeichner.js:273-290` (textLauf).
- Hängt ab von: nichts. Konflikt-Dateien mit: M-06 (59-lernpfad.js, **gleiche Funktion** `leseAbsatz`: M-04 zuerst, M-06 danach oder beides in einem Zug), M-07 (59-lp-zeichner.js, andere Stelle).
- Schnittstellen: liefert `marken.marker` im Studio-Modell. `LW.lernpfad.zuStudio` reicht beliebige `marken` durch [gelesen 59-lp-export.js:358-401: fremde Marken bleiben als `span data-lp` erhalten]. Ob das **Studio** (Davids Basic Skills Studio) ein unbekanntes Feld `marker` annimmt, ist nicht geprüft: siehe Offen.
- Schritte:
  - [ ] **Prüffall (heute)**: Lernpfad-Dossier «Bearbeitbar übernehmen». Seite öffnen, in einem Absatz ein Wort markieren, im Band Start «Textmarker» (⌘⌥H oder Knopf). Erwartet heute [Bericht]: Gelb sichtbar; dann die Seite neu zeichnen lassen (Seite wechseln und zurück, oder ⌘Z/⌘⇧Z) und Neuladen: Gelb weg; Modell: in der Konsole `LW.zustand.doc.seiten[N].rahmen[0].bloecke[i].props` (nur lesen): kein `marker`.
  - [ ] **Umsetzung 1**, 59-lernpfad.js `leseAbsatz`:
    ```js
    // vorher (Z. 283-287)
    var f = flags;
    if (tag === 'b' || tag === 'strong') f = Object.assign({}, f, { fett: true });
    else if (tag === 'i' || tag === 'em') f = Object.assign({}, f, { kursiv: true });
    else if (tag === 'u') f = Object.assign({}, f, { unterstrichen: true });
    // nachher: eine Zeile zusätzlich
    else if (tag === 'mark') f = Object.assign({}, f, { marker: LW.MARKERFARBEN.indexOf(n.getAttribute('data-farbe')) >= 0 ? n.getAttribute('data-farbe') : 'gelb' });
    // vorher (Z. 301-302)
    Object.keys(basis.marken || {}).forEach(function (k) { if (k !== 'fett' && k !== 'kursiv' && k !== 'unterstrichen') m[k] = basis.marken[k]; });
    if (b.f.fett) m.fett = true; if (b.f.kursiv) m.kursiv = true; if (b.f.unterstrichen) m.unterstrichen = true;
    // nachher
    Object.keys(basis.marken || {}).forEach(function (k) { if (k !== 'fett' && k !== 'kursiv' && k !== 'unterstrichen' && k !== 'marker') m[k] = basis.marken[k]; });
    if (b.f.fett) m.fett = true; if (b.f.kursiv) m.kursiv = true; if (b.f.unterstrichen) m.unterstrichen = true;
    if (b.f.marker) m.marker = b.f.marker;
    ```
    Wichtig: Weil `marker` aus den Basismarken **nicht** übernommen wird, verschwindet ein vorhandener Marker, wenn der Nutzer «Textmarker entfernen» wählt (`formatiere` mit `entferne: ['MARK']` löst `<mark>` auf, `leseAbsatz` sieht kein `mark` mehr).
  - [ ] **Umsetzung 2**, 59-lp-zeichner.js `textLauf` (nach der Zeile mit `m.unterstrichen`, Z. 281):
    ```js
    // vorher
    if (m.unterstrichen) { const u = k.dok.createElement('u'); ziel.append(u); ziel = u; }
    // nachher: darunter
    if (m.marker) { const mk = k.dok.createElement('mark'); mk.setAttribute('data-farbe', m.marker); ziel.append(mk); ziel = mk; }
    ```
    Auch `schlicht(l)` (59-lp-zeichner.js:320-322) prüft `!l.marken`, ein Lauf mit Marker ist also nicht «schlicht» und wird nicht in `bs-g` gruppiert: richtig, keine Änderung.
  - [ ] **Prüfung im Browser**: Prüffall wiederholen. Erwartet: Nach dem Markieren zeichnet sich die Seite neu (wie bei Fett, `sync` meldet `true`), Modell hat `marken: { marker: 'gelb' }` am Lauf; Seite wechseln und zurück: Gelb bleibt; ⌘R: Gelb bleibt; ⌘Z: Gelb weg, ⌘⇧Z: wieder da (ein Verlaufseintrag «Textmarker»). Farbe wechseln (Grün) und «Textmarker entfernen» getestet. Kombination Fett + Marker: beides bleibt. Export: «Lernpfad als HTML» (59-lp-export.js) und Lernende-Ansicht zeigen den Marker (CSS 40-seite.css:80-85 gilt unter `.lw-seite`; in der exportierten HTML-Datei gilt es [vermutet] nicht, siehe Offen). Konsole ohne Fehler.
  - [ ] Bau `sh pruefen.sh`.
  - [ ] Commit: `M-04: Textmarker im Lernpfad-Text wird im Modell gespeichert (marken.marker)`
- Rückweg: beide Änderungen entfernen. Dokumente mit `marker` bleiben lesbar (Feld wird ignoriert, Text bleibt). Aber: ein erneutes Speichern aus dem alten Stand verliert den Marker.
- Grösse: S; Modell: Sonnet.
- Offen/Entscheid nötig: (a) Feldname `marker` ist von mir gewählt. Wenn Davids Studio das Modell liest (docs/LERNPFAD-SPEZ.md, nicht gefunden in P), muss es `marker` kennen oder ignorieren. Entscheid David. (b) Im exportierten Lernpfad-HTML und im Lernpfad-PDF (59-lp-pdf.js) ist der Marker nur sichtbar, wenn dort ein `mark`-Stil steht [vermutet, nicht geprüft]; als Prüfpunkt im Browser mit aufnehmen, bei Fehlen eigener Schritt.

---

### M-05 Überlauf-Warnung auf Lernpfad-Seiten und bei freien Rahmen

- Quelle: lernpfad-test.md Fehler 4 (Lernpfad) und Fehler 8 (Frei gestalten).
- Ursache [gelesen]:
  - **Lernpfad**: `misseSeite` kehrt für jede Lernpfad-Seite mit `return 0` zurück (10-editor.js:570: `if (s.lp) return 0;`). Der Hauptrahmen (`.lw-rahmen[data-rolle=haupt]`) hat feste Höhe `doc.format.h mm` (59-lernpfad.js:182) und `overflow:hidden` (59-lp-zeichner.css:9); Inhalt darüber ist abgeschnitten. Gemessen [Bericht]: 1415 px Inhalt in 1123 px Rahmen. Die übrige Messung (10-editor.js:572-583: `rEl.scrollHeight - rEl.clientHeight > 2`) würde genau das messen. Zusätzlich gibt `meldeUeberlauf` für `doc.art === 'dokument'` die Aktion «Rest auf neue Seite» (10-editor.js:609-610), die auf Lernpfad-Seiten nicht passt (`seite.ueberlauf` baut mit `LW.neueSeite` eine Nicht-Lernpfad-Seite, 10-editor.js:~680).
  - **Frei gestalten**: `if (r.rolle === 'frei') return;` (10-editor.js:578) schliesst freie Rahmen aus. Das war eine bewusste Entscheidung (Runde 6: ein freier Text darf über den Rahmen hinausragen; STAND.md Z. 232: «freie Rahmen lösen keinen zu voll-Streifen aus»), weil bei ~11 000 Rahmen je Dossier Streifen und «zu voll» an jeder Seite stünden. Der Wunsch hier ist eine **ruhigere Warnung**: kein Seitenstreifen, sondern ein Hinweis in der Hinweisliste.
- Dateien: Ändern `src/js/10-editor.js:569-598` (misseSeite), `:602-619` (meldeUeberlauf), `:561-563` (neue Merk-Variable); `src/css` nicht nötig.
- Hängt ab von: nichts. Konflikt-Dateien mit: keine in Welle M (10-editor.js hat in Welle M nur diesen Schritt; spätere Wellen K-02/K-03 ändern dieselbe Messung).
- Schnittstellen: nutzt `LW.hinweise.melde(quelle, liste)` (10-editor.js:9); liefert Quelle `'ueberlauf'` (wie bisher) und neu `'ueberlauf-frei'`.
- Schritte:
  - [ ] **Prüffall A (heute, Lernpfad)**: Lernpfad-Dossier «Bearbeitbar übernehmen», eine Seite öffnen, in einem Absatz mehrere Zeilen Text einfügen, bis der Inhalt unten abgeschnitten oder unter der Fussleiste steht. Heute erwartet [Bericht]: kein Streifen «+N mm», keine Hinweise im Panel, Seite nicht rot umrahmt. Kontrolle per Konsole (nur lesen): `var h=document.querySelector('.lw-seite.lw-lp .lw-rahmen[data-rolle="haupt"]'); [h.scrollHeight,h.clientHeight]` zeigt scrollHeight > clientHeight.
  - [ ] **Prüffall B (heute, Frei gestalten)**: Dossier «Frei gestalten» (z. B. LS 1.05, Seite 8), im Text eines freien Rahmens Wörter anhängen, bis er aus dem Rahmen läuft. Heute erwartet [Bericht]: kein Hinweis. Messung per Konsole: Anzahl freier Textrahmen mit `scrollHeight - clientHeight > 2` über das ganze Dossier zählen (nur lesen), um die Fehlalarme vor dem Bauen zu kennen: `[...document.querySelectorAll('.lw-rahmen[data-rahmen]')].filter(e=>e.scrollHeight-e.clientHeight>2).length`. **Diese Zahl bestimmt, ob die Schwelle reicht (siehe Umsetzung 2).**
  - [ ] **Umsetzung 1 (Lernpfad)**, 10-editor.js `misseSeite`:
    ```js
    // vorher (Z. 570)
    if (s.lp) return 0;   /* Lernpfad-Seiten folgen dem Seitengerüst des Studios (feste und lange Seiten), die Messung greift dort nicht */
    // nachher: Zeile entfernen. Die allgemeine Messung darunter (Hauptrahmen scrollHeight/clientHeight) gilt auch für Lernpfad-Seiten.
    ```
    und in `meldeUeberlauf` (10-editor.js:609-610):
    ```js
    // vorher
    aktion: doc.art === 'dokument' ? { text: 'Rest auf neue Seite', befehl: 'seite.ueberlauf', arg: s.id } : null });
    // nachher
    aktion: doc.art === 'dokument' && !s.lp ? { text: 'Rest auf neue Seite', befehl: 'seite.ueberlauf', arg: s.id } : null });
    ```
    Der Satz im Hinweis bleibt: «Seite N ist zu voll (+X mm).»
  - [ ] **Umsetzung 2 (Frei, ruhig)**: in `misseSeite` die freien Textrahmen nicht in `maxMm` einrechnen, sondern separat zählen:
    ```js
    // vorher (Z. 578)
    if (r.rolle === 'frei') return;
    // nachher
    if (r.rolle === 'frei') {   // M-05: kein Streifen, nur ein stiller Hinweis «Text ragt aus dem Rahmen»
      if (r.typ === 'text' && !r.gesperrt && rEl.scrollHeight - rEl.clientHeight > FREI_SCHWELLE_PX) freiRaus += 1;
      return;
    }
    ```
    `var freiRaus = 0` zu Beginn der Funktion, `FREI_SCHWELLE_PX = 6` (Wert **nach Prüffall B** festlegen: so, dass im Normalzustand von LS 1.05 fast keine Treffer entstehen) als Konstante bei `UEBERLAUF_SCHEIBE_MS` (Z. 563). Rückgabe: bisher `maxMm` (Zahl); damit der Rückgabetyp bleibt, merkt die Funktion `freiRaus` in einer Variable `freiMerk[s.id] = freiRaus` (neue Zeile bei `ueberlaufMerk`, Z. 527) und `meldeUeberlauf` baut daraus eine zweite Liste:
    ```js
    // in meldeUeberlauf, nach dem forEach, vor LW.hinweise.melde('ueberlauf', ...)
    var frei = [];
    doc.seiten.forEach(function (s, i) {
      var n = freiMerk[s.id];
      if (n > 0 && da[s.id]) frei.push({ id: 'frei-' + s.id, art: 'hinweis', seitenId: s.id,
        text: wort + ' ' + (i + 1) + ': Bei ' + (n === 1 ? 'einem Rahmen' : n + ' Rahmen') + ' ragt der Text unten aus dem Rahmen.' });
    });
    if (JSON.stringify(hinweisQuellen['ueberlauf-frei'] || []) !== JSON.stringify(frei)) LW.hinweise.melde('ueberlauf-frei', frei);
    ```
    Gesperrte Rahmen (`r.gesperrt`, z. B. der «Seitenhintergrund», 49-lp-frei.js:1128-1129) und Rahmen ohne Text zählen nicht.
  - [ ] **Prüfung im Browser**: Prüffall A: Seite mit zu viel Text zeigt Streifen «+N mm» und rote Rahmenfarbe (`ist-voll`), Panel «Hinweise» nennt «Seite N ist zu voll (+X mm).», **ohne** Knopf «Rest auf neue Seite»; Text kürzen: Streifen weg. Ein unverändertes Dossier (155 Seiten): Anzahl der Seiten mit Streifen notieren und gegen das Original ansehen: Fehlalarme wären Seiten, deren Inhalt nur um Pixel über den Rahmen steht und sauber aussieht; dann Schwelle 2 px (Z. 579 `ueber > 2`) für Lernpfad anheben. Prüffall B: freier Rahmen läuft über: Hinweis «Seite 8: Bei einem Rahmen ragt der Text unten aus dem Rahmen.» im Hinweis-Panel, kein Streifen; Text kürzen: Hinweis weg. Tempo: Übernahme «Frei gestalten» mit 115 Seiten: Blockade je Scheibe darf nicht über die vorherigen höchstens 24 ms (STAND.md F8) steigen; `performance.now()` um einen vollen Durchgang. Konsole ohne Fehler.
  - [ ] Bau `sh pruefen.sh`.
  - [ ] Commit: `M-05: Überlauf-Warnung auf Lernpfad-Seiten; stiller Hinweis bei freien Rahmen mit herausragendem Text`
- Rückweg: Zeile `if (s.lp) return 0;` wiederherstellen, die `freiRaus`-Teile entfernen; kein Datenformat betroffen.
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: (a) Der Bereich unter der Fussleiste (Seitenzahl, Register) gehört zum Inhalt der Seite, aber nicht zum abgeschnittenen Bereich; ob Inhalt «unter der Fussleiste» schon als «zu voll» gelten soll, ist [vermutet] eine Frage des Studios (der Bericht nennt «bzw. unter der Fussleiste»); hier misst der Schritt nur das echte Abschneiden. (b) Schwelle für freie Rahmen nach Messung festlegen. (c) Davids Entscheid aus Runde 6, freie Rahmen nie «zu voll» zu melden, wird hier nur für einen **stillen Hinweis** gelockert (kein Streifen, nicht rot). Wenn David das nicht will: Umsetzung 2 weglassen und Fehler 8 als «gewollt» abhaken.

---

### M-06 Lernpfad: Schriftgrösse/-art, Formatvorlage, Liste, Ausrichtung, Schriftfarbe wirken oder sind gesperrt mit Grund

- Quelle: lernpfad-test.md Fehler 6.
- Ursache [gelesen]:
  - Der Absatz im Lernpfad ist **kein** LW-Block `absatz`, sondern ein Baustein `lp` mit Textwert `{ absaetze: [{ laeufe, format?, vorlage? }] }` in `props` (59-lernpfad.js:1-9, 59-lp-zeichner.js:318-347).
  - `LW.aendereBloecke` (12-text.js:109-116) ruft `LW.aendern` und lässt `fn` nur auf Blöcke vom Typ `absatz` laufen (Z. 114); der `lp`-Block steht in `blockIds`, `fn` tut nichts, **der Verlaufseintrag entsteht trotzdem** («Liste», «Zentriert», «Formatvorlage …», Schriftgrössen-Schritt) und es gibt keine Meldung. Betroffen: `liste.punkt/nummer/einruecken/ausruecken` (12-text.js:125-148), `text.aus-links/mitte/rechts` (12-text.js:158-163), `vorlage.setzen` (12-text.js:170-176), `text.zeilenabstand` (47-direktformat.js:128-132).
  - Schriftgrösse, Schriftart, Schriftfarbe: `domAendern` (47-direktformat.js:66-79) legt `<span data-fmt style="…">` im DOM an und ruft `E.syncAusDom(titel, …)`. Im Lernpfad geht das über den Umhang (59-lernpfad.js: `E.syncAusDom = … spuelen(); return syncKern…`), und `spuelen` kennt das Element nicht (`wartend` ist leer, weil kein `input`-Ereignis kam). Das Modell ändert sich nicht, der Verlaufseintrag entsteht (Bericht: «legt dabei den Rückgängig-Eintrag «Schriftgrösse 12 pt» an»). `leseAbsatz` liest `span[data-fmt]` nirgends (59-lernpfad.js:272-307). Der Zeichner kann `marken.groesse` (pt), `marken.schrift`, `marken.farbe` aber zeichnen (59-lp-zeichner.js:283-285).
  - Schriftfarbe meldet «Setze zuerst die Schreibmarke in einen Text» (Bericht): Quelle ist `LW.vorlageAendern` (12-text.js:238), wenn `LW.direkt.befehl('farbe')` auf `vorlage.farbe` fällt, weil `markiert()` (47-direktformat.js:41) falsch ist: die Markierung geht beim Öffnen des Farbwählers verloren [vermutet, nicht belegt]. Prüffall bestimmt es.
- Zielbild (gesamt): **wirken**: Schriftgrösse, Schriftart, Schriftfarbe (am markierten Text), Ausrichtung, Liste (Absatz). **Gesperrt mit Grund**: Formatvorlage (es gibt im Lernpfad keine LW-Formatvorlagen), Zeilenabstand des Absatzes, Listenebene (bis eigener Schritt). Gesperrt heisst: Knopf grau, Tipp nennt den Grund (über `aktiv`, wie `LW.befehlAktiv`, 14-band.js), kein leerer Verlaufseintrag.
- Dateien: Ändern `src/js/12-text.js:109-116, 125-148, 158-163, 170-176, 233-238`; `src/js/47-direktformat.js:66-79`; `src/js/59-lernpfad.js:272-307` (leseAbsatz) und neue Funktion `L.absatzAendern`; `src/js/59-lernpfad.js:~420` (Umhang).
- Hängt ab von: M-04 (gleiche Funktion `leseAbsatz`; M-04 zuerst). Konflikt-Dateien mit: M-04 (59-lernpfad.js).
- Schnittstellen: liefert `LW.lernpfad.absatzAendern(titel, fn) -> true | false | null` (null = Auswahl nicht im Lernpfad-Text), `LW.lernpfad.imText() -> boolean`; nutzt `E.domBefehl`-Umhang, `leseText`, `holeAm/setzeAm`.
- Schritte (in drei Stufen, jede einzeln lieferbar; Stufe 1 ist das Minimum «gesperrt mit Grund»):
  - [ ] **Prüffall (heute)**: Lernpfad «Bearbeitbar übernehmen», Seite öffnen, in einen Absatz klicken, ein Wort markieren. Einzeln im Band Start: Schriftgrösse +, Schriftart Georgia, Formatvorlage «Überschrift 1», Aufzählung, Zentriert, Schriftfarbe rot. Heute erwartet [Bericht]: Text bleibt gleich, Verlauf (Rückgängig-Pfeil/Liste) hat Einträge; Schriftfarbe zeigt «Setze zuerst die Schreibmarke in einen Text». Konsole nur lesen: `props` des Bausteins unverändert. Bei Schriftfarbe zusätzlich notieren, welcher Befehl lief: `LW.direkt.befehl('farbe')` in der Konsole mit gesetzter Markierung (vor dem Öffnen des Wählers) liefert `'text.farbe'`; liefert es `'vorlage.farbe'`, ist `markiert()` falsch und die Ursache liegt im Fokuswechsel.
  - [ ] **Stufe 1 (gesperrt mit Grund, alle fünf, kein leerer Verlauf)**:
    12-text.js, neue Hilfe nach `imText` (Z. 6-10):
    ```js
    // neu
    var LP_GRUND = 'Im Lernpfad-Dossier hat jede Seite ihre eigene Gestaltung. Formatvorlagen, Zeilenabstand und Listenebenen des Werkzeugs gelten dort nicht.';
    function imLernpfadText() { return !!(LW.lernpfad && LW.lernpfad.imText && LW.lernpfad.imText()); }
    ```
    `aendereBloecke` (12-text.js:109-116) bekommt am Anfang nach dem `blockIds`-Test:
    ```js
    // vorher
    return LW.aendern(titel, function () {
      a.blockIds.forEach(function (id) { var f = LW.block(id); if (f && f.block.typ === 'absatz') fn(f.block, f); });
    }, { seiten: [a.seitenId] });
    // nachher
    var echte = a.blockIds.filter(function (id) { var f = LW.block(id); return f && f.block.typ === 'absatz'; });
    if (!echte.length) {   // M-06: nur Lernpfad-/andere feste Blöcke gewählt: nichts ändern, kein leerer Verlaufseintrag
      ui.toast(imLernpfadText() ? LP_GRUND : 'Hier lässt sich das nicht ändern. Setze die Schreibmarke in einen normalen Absatz.', 'hinweis');
      return false;
    }
    return LW.aendern(titel, function () {
      echte.forEach(function (id) { var f = LW.block(id); fn(f.block, f); });
    }, { seiten: [a.seitenId] });
    ```
    `vorlage.setzen` (12-text.js:170): `aktiv: function () { return imLernpfadText() ? LP_GRUND : imText(); }`; ebenso `text.zeilenabstand` (`absatzAktiv` in 47-direktformat.js:~105: am Anfang `if (LW.lernpfad && LW.lernpfad.imText && LW.lernpfad.imText()) return 'Im Lernpfad-Dossier gilt der Zeilenabstand der Seite.';`) und `liste.einruecken/ausruecken` (12-text.js:132-141, `aktiv`: `if (imLernpfadText()) return LP_GRUND;`).
    59-lernpfad.js, neue Funktion (neben `L.istLernpfadDoc`, Z. 41):
    ```js
    L.imText = function () {   // steht die Schreibmarke in einem bearbeitbaren Lernpfad-Text?
      var s = window.getSelection(), n = s && s.rangeCount ? s.getRangeAt(0).startContainer : null, e = n && (n.nodeType === 1 ? n : n.parentNode);
      return !!(e && e.closest && e.closest('[data-lp-edit]'));
    };
    ```
  - [ ] **Prüfung Stufe 1**: Prüffall wiederholen. Erwartet: Formatvorlagen-Liste, Zeilenabstand, Einrücken/Ausrücken grau, Tipp nennt den Grund; Aufzählung/Zentriert/Schriftgrösse noch ohne Wirkung, **aber** `aendereBloecke` zeigt die Meldung und der Verlauf bleibt leer (Rückgängig-Zahl vorher/nachher gleich: `LW.verlaufStand()`). In einem normalen Dokument alle Befehle unverändert (Gegenprobe).
  - [ ] **Stufe 2 (Schriftgrösse, -art, -farbe wirken)**:
    47-direktformat.js `domAendern` (Z. 66-79):
    ```js
    // vorher
    var grund = LW.gesperrt(); if (grund) { ui.toast(grund, 'hinweis'); return false; }
    E.syncAusDom(); a = E.auswahl();
    if (!a.text) return false;
    // nachher: nach der Sperr-Prüfung einfügen
    if (LW.lernpfad && LW.lernpfad.imText && LW.lernpfad.imText()) return E.domBefehl(titel, fn) !== false;   // M-06: der Lernpfad-Umhang (59-lernpfad.js) liest die Spans ins Modell und zeichnet neu
    ```
    59-lernpfad.js `leseAbsatz`: Span lesen (nach der Zeile für `mark` aus M-04):
    ```js
    else if (tag === 'span' && n.hasAttribute('data-fmt')) {
      var st = n.style, fm = String(st.fontFamily || '').split(',')[0].replace(/^\s*["']|["']\s*$/g, '').trim();
      var gp = parseFloat(st.fontSize), fc = /rgb/.test(st.color || '') ? rgbHex(st.color) : (/^#[0-9a-f]{6}$/i.test(st.color || '') ? st.color.toUpperCase() : null);
      f = Object.assign({}, f, {});
      if (fm) f.schrift = fm; if (gp > 0) f.groesse = Math.round(gp * 2) / 2; if (fc) f.farbe = fc;
    }
    ```
    (`rgbHex` als lokale Hilfe in 59-lernpfad.js, gleiche Rechnung wie `rgbZuHex` in 47-direktformat.js:42-46.) Und in der Läufe-Schleife:
    ```js
    // Basismarken-Filter (aus M-04) um 'schrift','groesse','farbe' ergänzen NICHT: sie bleiben aus dem Modell, ein Span überschreibt
    if (b.f.schrift) m.schrift = b.f.schrift; if (b.f.groesse) m.groesse = b.f.groesse; if (b.f.farbe) m.farbe = b.f.farbe;
    ```
    Der Zeichner schreibt `fontFamily` als `JSON.stringify(...)` und bildet «Century Gothic» auf «Questrial» ab (59-lp-zeichner.js:285); `m.schrift` speichert den Namen aus `LW.SCHRIFTEN_DIREKT`.
  - [ ] **Prüfung Stufe 2**: Prüffall: Schriftgrösse + am markierten Wort: das Wort wird grösser, bleibt nach Seitenwechsel und ⌘R, Modell hat `marken.groesse`; ein Verlaufseintrag «Schriftgrösse 12 pt»; ⌘Z nimmt zurück. Schriftart Georgia; Schriftfarbe rot (wenn die Prüffall-Ursache der Fokuswechsel ist: den Farbwähler so lassen, dass die Auswahl vor dem Öffnen gemerkt wird, wie die anderen Knöpfe in 14-band.js; sonst gesonderter Befund). Kombination Fett + Grösse. **Bekannte Lücke**: «Direkte Formatierung entfernen» (`text.format-weg`, 47-direktformat.js:134-150) setzt die Spans zurück, aber **nicht** `marken.groesse/farbe/schrift` aus dem Modell (die Basismarken bleiben): im Lernpfad für Stufe 2 als gesperrt mit Grund eintragen oder in Stufe 3 lösen.
  - [ ] **Stufe 3 (Ausrichtung und Liste wirken)**: neue Funktion in 59-lernpfad.js:
    ```js
    /* Absatzformat der Absätze der Markierung ändern (format.ausrichtung, format.liste). null = Schreibmarke nicht im Lernpfad-Text. */
    L.absatzAendern = function (titel, fn) {
      var s = window.getSelection(); if (!s.rangeCount) return null;
      var r = s.getRangeAt(0), n = r.startContainer, ne = n.nodeType === 1 ? n : n.parentNode;
      var t = ne && ne.closest ? ne.closest('[data-lp-edit]') : null; if (!t) return null;
      spuelen();
      var info = infos.get(t), f = info && LW.block(info.blockId); if (!f) return false;
      var alt = holeAm(f.block.props, info.zeiger); if (!istText(alt)) return false;
      var lese = leseText(t, snaps.get(t), alt), neu = klon(lese.text), n0 = 0;
      lese.quellen.forEach(function (q, i) {
        if (q && !r.intersectsNode(q)) return;
        var a = neu.absaetze[i]; a.format = a.format ? klon(a.format) : {};
        fn(a.format, a); n0 += 1;
        if (!Object.keys(a.format).length) delete a.format;
      });
      if (!n0) return false;
      var sid = f.seite.id, bid = info.blockId, zg = info.zeiger;
      return LW.aendern(titel, function () { var f2 = LW.block(bid); if (f2) setzeAm(f2.block.props, zg, neu); }, { seiten: [sid], ausSync: true });
    };
    ```
    12-text.js: `text.aus-*` (Z. 158-163) und `listenBefehl` (Z. 125-137) rufen zuerst:
    ```js
    // Ausrichtung, ausfuehren
    var lp = LW.lernpfad && LW.lernpfad.absatzAendern ? LW.lernpfad.absatzAendern(x[1], function (fm) { if (x[0] === 'links') delete fm.ausrichtung; else fm.ausrichtung = x[0]; }) : null;
    if (lp !== null) return lp;
    // Liste, ausfuehren (art 'punkt' | 'nummer')
    var la = art === 'punkt' ? 'aufzaehlung' : 'nummerierung';
    var lp2 = LW.lernpfad && LW.lernpfad.absatzAendern ? LW.lernpfad.absatzAendern(titel, function (fm) { if (fm.liste && fm.liste.art === la) delete fm.liste; else fm.liste = { art: la, ebene: 1 }; }) : null;
    if (lp2 !== null) return lp2;
    ```
    (Modellwerte laut Zeichner: `format.ausrichtung` in `links|mitte|rechts|block`, `format.liste.art` `aufzaehlung|nummerierung`, `ebene` 1 bis 3, 59-lp-zeichner.js:243, 336-342.) `gedrueckt` für diese Knöpfe bleibt im Lernpfad aus (Knopfzustand zeigt dort nichts; als Lücke notieren).
  - [ ] **Prüfung Stufe 3**: Absatz «Zentriert»: Text mittig, Modell `format.ausrichtung: 'mitte'`; «Links» entfernt es; Aufzählung: Absatz mit Punkt (Zeichner `data-liste`, Stil [vermutet] aus Dossier-CSS: wenn dort keine Listenzeichen definiert sind, sieht man nichts: dann Befund notieren und Stufe 3 auf «gesperrt mit Grund» zurücksetzen). Mehrere Absätze markiert: alle ändern sich in einem Verlaufsschritt. Normales Dokument: Ausrichtung/Listen unverändert (Gegenprobe, `absatzAendern` liefert `null`).
  - [ ] Bau `sh pruefen.sh` nach jeder Stufe; Commits: `M-06 (1): Lernpfad: Formatvorlage, Zeilenabstand, Listenebene gesperrt mit Grund; keine leeren Verlaufseinträge`, `M-06 (2): Lernpfad: Schriftgrösse, Schriftart, Schriftfarbe wirken (marken.groesse/schrift/farbe)`, `M-06 (3): Lernpfad: Ausrichtung und Liste wirken (absaetze[].format)`.
- Rückweg: je Stufe zurücknehmen; Dokumente mit `marken.groesse/schrift/farbe` oder `format` bleiben lesbar (Zeichner kennt sie schon).
- Grösse: L; Modell: Opus (Stufe 1 allein: M, Sonnet).
- Offen/Entscheid nötig: (a) Formatvorlagen im Lernpfad: Das Studio-Modell hat `absatz.vorlage` (Name einer Studio-Vorlage, 59-lp-zeichner.js:341-343); ob und wie man sie wählen kann, ist ohne Studio-Vorlagenliste nicht entschieden. Hier gesperrt. (b) Ausgangsfehler Schriftfarbe: Ursache erst im Prüffall zu klären. (c) Die Sperr-Grundtexte sind Entwurf; Wortlaut bitte von David freigeben (Schweizer Schreibweise, «Lernpfad-Dossier»).

---

### M-07 Lernpfad: «Neue Seite > Kapitel» defekt + alle 16 Vorlagen prüfen

- Quelle: lernpfad-test.md Fehler 5 («Baustein nicht darstellbar (paragraph)», Grund «kein Textwert bei /lead»; übrige Vorlagen nicht geprüft). Im Bericht stehen «15 Vorlagen angeboten»; im Code sind es 16 (`VORLAGEN` in 59-lp-einfuegen.js:330-342 zählt `titelseite` mit) [gelesen]: der Ausführende klärt, ob der Dialog `titelseite` verbirgt.
- Ursache Kapitel [gelesen]: `AUFBAU.kapitel` (59-lp-einfuegen.js:365) setzt `variante = ['intro']` auf einen `paragraph`, dessen Startinhalt aber nur `{ text }` hat (ANFANG, 59-lp-einfuegen.js:108). `B.paragraph` mit `intro` ruft `mitText(k,'p','lead',p.lead,'/lead')` (59-lp-zeichner.js:691-692); `p.lead` ist `undefined`, `fuelleText` wirft «kein Textwert bei /lead» (59-lp-zeichner.js:350); `sicher` fängt und zeichnet den Defekt-Platzhalter (59-lp-zeichner.js:1037-1048).
- Weitere vermutete Defekte (nur aus dem Code abgeleitet [gelesen + vermutet], per Prüffall zu bestätigen):
  - **Landkarte**: `list` mit `variante ['legend']` ohne `koepfe` (59-lp-einfuegen.js:364; Zeichner `legende` liest `p.koepfe[i]`, 59-lp-zeichner.js:~737-743) → TypeError.
  - **Wegweiser** und **Nachschlagen**: `heading` mit Variante `ww-top` / `nachhead` ruft `ueber()` mit `b.props.symbole.symbol` (59-lp-zeichner.js:~503-505); `SYMBOLE.heading` ist `{}` (59-lp-einfuegen.js:86), `props.symbole` entsteht nie → TypeError.
  - **Wissen** und **Zusammenfassung**: `keyline` mit Variante `'keyline'` liest `p.symbole.symbol` (59-lp-zeichner.js:711); `SYMBOLE` kennt `keyline` nicht → TypeError. `kq` (Wissen) hat einen Eintrag in `SYMBOLE`, aber nur, wenn das Dokument schon einen `kq` mit Symbol enthält (`symbolAus`, 59-lp-einfuegen.js:70-82), sonst fehlt `props.symbole` und `B.kq` (59-lp-zeichner.js:720-723) wirft.
  - **Literatur**: `list` mit `variante []` (59-lp-einfuegen.js:~381) → `LISTE[undefined]` → Fehler «Listen-Variante unbekannt» (59-lp-zeichner.js:758-762); die Variante `lit` braucht ausserdem `spalten` (Summe = Anzahl Einträge, 59-lp-zeichner.js:745-757).
  - Kein Befund aus dem Code: titelseite, inhaltsverzeichnis, auftakt, praxissituation, auftrag, ergebnissicherung, lerncheck, loesung, glossar (Prüffall bestätigt es).
- Dateien: Ändern `src/js/59-lp-einfuegen.js:86-87, 361-381` (AUFBAU und SYMBOLE); `src/js/59-lp-zeichner.js:~503-505, 711, 720-723` (Symbole mit Vorgabe statt `p.symbole.symbol`).
- Hängt ab von: nichts. Konflikt-Dateien mit: M-04 (59-lp-zeichner.js, `textLauf`, andere Stelle).
- Schnittstellen: nutzt `symbolOderVorgabe(sym, vorgabe, k)` (59-lp-zeichner.js:440-445, schon für `band` und `lzbar` im Einsatz).
- Schritte:
  - [ ] **Prüffall (heute)**: Lernpfad-Dossier «Bearbeitbar übernehmen». Zu einer Seite wechseln. Menü «Einfügen > Neue Seite» (oder ⌘K «Neue Seite aus Vorlage», Befehl `lp.seite.neu`, 59-lp-einfuegen.js:~455). Der Reihe nach alle Vorlagen einfügen (Titel bis Literatur); nach jeder: in der Konsole (nur lesen) `document.querySelectorAll('.lp-defekt').length` und `[...document.querySelectorAll('.lp-defekt')].map(e=>e.getAttribute('data-art')+': '+e.title)`; danach ⌘Z. Heute erwartet: «Kapitel» zeigt «Baustein nicht darstellbar (paragraph)» mit Tooltip «kein Textwert bei /lead» [Bericht]; die anderen sieben Verdachtsfälle siehe oben [vermutet]. Ergebnis als Tabelle (Vorlage / Defekte / Grund) festhalten: sie ist die Abnahmeliste.
  - [ ] **Umsetzung 1 (Kapitel)**, 59-lp-einfuegen.js:365:
    ```js
    // vorher
    kapitel: [kopfB(), h(1, ''), nur('paragraph', function (p) { p.variante = ['intro']; })],
    // nachher
    kapitel: [kopfB(), h(1, ''), nur('paragraph', function (p) { p.variante = ['intro']; p.lead = leer(); })],
    ```
  - [ ] **Umsetzung 2 (Landkarte, Literatur)**:
    ```js
    // Landkarte: Legende braucht Köpfe mit Ton und Symbol je Eintrag
    // vorher
    nur('list', function (p) { p.variante = ['legend']; })
    // nachher (ein Eintrag mit Kopf; Symbol weglassen und im Zeichner vorgeben, siehe Umsetzung 3)
    nur('list', function (p) { p.variante = ['legend']; p.koepfe = [{ ton: 'w', titel: txt('Wissen') }]; })
    // Literatur
    // vorher
    nur('list', function (p) { p.variante = []; p.eintraege = [leer(), leer()]; })
    // nachher
    nur('list', function (p) { p.variante = ['lit']; p.eintraege = [leer(), leer()]; p.spalten = [1, 1]; })
    ```
  - [ ] **Umsetzung 3 (fehlende Symbole nicht mehr abstürzen lassen)**, 59-lp-zeichner.js (an den drei Stellen `symbolElement(…symbole.symbol…)` durch `symbolOderVorgabe(sym, VORGABE_X, k)` ersetzen; `symbolOderVorgabe` zeichnet bei fehlendem Asset einen Platzhalter, 59-lp-zeichner.js:440-445):
    ```js
    // neue Vorgaben neben VORGABE_BAND (Z. 446)
    const VORGABE_UEBER = { quelle: 'dossier', name: 'pencil' };
    const VORGABE_KQ = { quelle: 'dossier', name: 'target' };
    const VORGABE_KEYLINE = { quelle: 'dossier', name: 'pencil' };
    // ueber(): vorher  symbolElement(b.props.symbole.symbol, k)
    //          nachher symbolOderVorgabe(b.props.symbole && b.props.symbole.symbol, VORGABE_UEBER, k)
    // KEYLINE.keyline: vorher  symbolElement(p.symbole.symbol, k)
    //                  nachher symbolOderVorgabe(p.symbole && p.symbole.symbol, VORGABE_KEYLINE, k)
    // B.kq: vorher  symbolElement(p.symbole.symbol, k)
    //       nachher symbolOderVorgabe(p.symbole && p.symbole.symbol, VORGABE_KQ, k)
    ```
    Die Namen `pencil`/`target` kommen von `VORGABE_BAND`/`VORGABE_LZBAR` (Z. 446-447); sie sind **Platzhalter-Namen**: ob es dazu Assets gibt, ist im Code nicht zu sehen. Fehlt das Asset, zeichnet `symbolOderVorgabe` einen leeren Platzhalter (kein Defekt). Welche Symbole die Studio-Vorlage wirklich nimmt, ist offen.
  - [ ] **Prüfung im Browser**: Prüffall: alle 16 Vorlagen nacheinander; erwartet: jeweils 0 Elemente `.lp-defekt`, die Seite zeigt Kopf, Überschrift usw.; Text in der neuen Seite lässt sich tippen (Kapitel: Einleitung und Lead). ⌘Z entfernt die Seite; Neuladen: Seiten bleiben, bleiben ohne Defekt. Kontrolle in einem Dossier **ohne** vorhandenes `kq` und `kopf` (leeres neues Lernpfad-Dokument, falls es das gibt; sonst Konsole: Seite in der Testkopie vorher löschen).
  - [ ] Bau `sh pruefen.sh`.
  - [ ] Commit: `M-07: Neue Seite aus Vorlage: Kapitel, Landkarte, Wegweiser, Nachschlagen, Wissen, Zusammenfassung, Literatur ohne Defekt-Baustein`
- Rückweg: drei Änderungen zurücknehmen; bereits eingefügte Seiten behalten ihre Bausteine (Modell nicht verändert).
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: (a) Symbolnamen (Umsetzung 3) und Inhalt der Legende-Köpfe (Ton `w|wi|a|lo`, Symbol) sind Vorgaben von mir; die Studio-Vorlagen (lernpfad-design/probe/ls105-referenz.bsdoc, genannt im Kopf von 59-lp-einfuegen.js, nicht gelesen) kennen die echten. Entscheid David. (b) Das Sammeltest-Skript über alle Vorlagen wurde im Bericht von der Berechtigungsprüfung abgelehnt; hier darum als Klickfolge.

---

### M-08 Auswahlrechteck auf Lernpfad-Seiten und «Frei gestalten» (Seitenhintergrund-Rahmen)

**wartet auf Freigabe (belegt)**: braucht Änderungen an `src/js/13-objekte.js`. STAND.md Z. 6: «David (Sitzung «Hybrid-Vorschläge», 28.11. 11:18): 13-objekte.js (Auswahlrechteck), 14-band.js, 31-band.css …; eigener Zweig in getrennter Arbeitskopie». Auch die Arbeitskopie des Zweigs `hybrid-bau` hat `13-objekte.js` bereits geändert (`gummiRechteck(g, e)` statt `gummiRechteck(e)`, belegt durch Vergleich der Zeile 481). Dieser Schritt ist darum nur **vorbereitet**, nicht freigegeben.

- Quelle: lernpfad-test.md Fehler 7.
- Ursache [gelesen 13-objekte.js:446]: `starteGummi` läuft nur, wenn das Ziel des Mausklicks **die Seite selbst** ist (`t.classList.contains('lw-seite')`).
  - Lernpfad: Der Hauptrahmen `.lw-rahmen.page` deckt die Seite voll (`position:absolute; inset:0`, 59-lp-zeichner.css:9). Ziel ist nie die Seite.
  - Frei gestalten: Der Textrahmen «Seitenhintergrund» (210 × 297 mm, `gesperrt`) deckt die Seite (49-lp-frei.js:1128-1129). Der Test [Bericht] hat 0 von 1462 Messpunkten auf freier Seitenfläche gefunden.
  - Zusätzlich würde das Rechteck den Hintergrund-Rahmen **selbst** treffen: `L.beruehrt` (13-objekte.js:117-124) wählt jeden Rahmen, den das Rechteck berührt; `O.beweglich` schliesst nur den Hauptrahmen im Typ `dokument` aus (13-objekte.js:75).
- Vorbereitete Umsetzung (nach Freigabe, in `13-objekte.js`):
  - [ ] **Prüffall (heute)**: Lernpfad-Seite: auf eine leere Fläche zwischen Bausteinen klicken und mit gedrückter Maus ein Rechteck über ein selbst eingefügtes freies Objekt ziehen. Erwartet heute [Bericht]: nichts wird gewählt, kein Rechteck gezeichnet. Frei gestalten (LS 1.05): ebenso über ein Objekt ziehen. Erwartet heute: Text im Hintergrundrahmen wird markiert oder nichts.
  - [ ] Umsetzung (Skizze, an die Struktur von main angepasst; im Zweig `hybrid-bau` ist `gummiRechteck(g, e)`):
    ```js
    // neue Hilfe vor beiMausAb
    function istFlaechenRahmen(rEl, doc) {   // Lernpfad-Hauptrahmen oder gesperrter, seitengrosser «Seitenhintergrund»
      if (!rEl) return false;
      var f = O.finde(rEl.getAttribute('data-rahmen')), r = f && f.rahmen;
      if (!r) return false;
      if (f.seite && f.seite.lp && r.rolle === 'haupt') return true;
      return !!(r.gesperrt && r.typ === 'text' && r.b >= doc.format.b - 0.5 && r.h >= doc.format.h - 0.5 && r.name === 'Seitenhintergrund');
    }
    // in beiMausAb, vor der Zeile mit starteGummi (Z. 446):
    // vorher
    if (t.classList && t.classList.contains('lw-seite') && !kasten) { starteGummi(e, t); return; }
    // nachher
    var rEl0 = t.closest('.lw-rahmen[data-rahmen]');
    var leerFlaeche = t === rEl0 || (rEl0 && !t.closest('[data-block],[data-lp-edit]') && istFlaechenRahmen(rEl0, LW.zustand.doc));
    if (!kasten && ((t.classList && t.classList.contains('lw-seite')) || (rEl0 && istFlaechenRahmen(rEl0, LW.zustand.doc) && leerFlaeche))) { starteGummi(e, t.closest('.lw-seite')); return; }
    // in beiGummiAuf, Filter (Z. 502): den Flächenrahmen nie wählen
    var ids = L.beruehrt(LW.seite(g.sid), gummiRechteck(e), function (r) { return O.beweglich(r) && !(r.gesperrt && r.name === 'Seitenhintergrund') && r.rolle !== 'haupt'; });
    ```
    (Der Ausführende legt `leerFlaeche` im echten Code sauberer an; entscheidend: ein einfacher Klick **ohne Ziehen** bleibt, was er ist, nämlich Schreibmarke in den Text. `starteGummi` setzt kein `preventDefault`, `beiGummiAuf` kehrt bei `!g.bewegt` zurück, 13-objekte.js:473-480, 495-503.)
  - [ ] Prüfung im Browser (nach Freigabe): Lernpfad-Seite und «Frei gestalten»: Rechteck über zwei freie Objekte wählt beide (Anfasser erscheinen); Rechteck nur über Textbausteine wählt nichts; einfacher Klick in einen Absatz setzt die Schreibmarke wie vorher; Umschalt+Ziehen addiert. Der Seitenhintergrund-Rahmen wird **nie** gewählt (Konsole `LW.objekte.gewaehlte()` nur lesen). ⌘Z danach wirkt auf die letzte Dokumentänderung (wie Gegenprüfung für das Rechteck auf normalen Seiten).
  - [ ] Bau `sh pruefen.sh`; Commit: `M-08: Auswahlrechteck auch auf Lernpfad-Seiten und über dem Seitenhintergrund bei «Frei gestalten»`
- Hängt ab von: Freigabe für 13-objekte.js und Zusammenführung des Zweigs `hybrid-bau` (Konflikt: dieselbe Funktion `gummiRechteck`). Konflikt-Dateien mit: M-09 (Sitzung «Hybrid-Vorschläge» ändert 13-objekte.js).
- Rückweg: Änderungen in 13-objekte.js zurücknehmen.
- Grösse: M; Modell: Sonnet.
- Offen/Entscheid nötig: Freigabe; Reihenfolge mit dem Zweig `hybrid-bau`; ob gesperrte Objekte vom Rechteck mitgewählt werden dürfen (Gegenprüfung Mangel 9, offen, siehe M-09).

---

### M-09 Kontextreiter-Mängel 1 bis 10 der Gegenprüfung (macht die Sitzung «Hybrid-Vorschläge»; hier nur Abnahme)

**wartet auf Freigabe (belegt)**: die Mängel liegen in `14-band.js`, `31-band.css`, teils `60-bilder.js` und `13-objekte.js`; diese Dateien bearbeitet die Sitzung «Hybrid-Vorschläge» (STAND.md Z. 6). Dieser Schritt baut nichts, er ist die **Abnahmeliste** gegen die Gegenprüfung vom 28.11.2026 (gegenpruefung.md). Geprüft wird am Stand nach der Behebung, im Browser, nach `sh pruefen.sh`.

Gemeinsame Prüfumgebung: Testserver, Dokument mit Bild im Text, freiem Bild, Textrahmen, Form, Tabelle, gesperrtem Objekt; Präsentation; Fenster 1440 px und 720 px.

| Nr | Mangel (Schwere) | Abnahme: Klickfolge | Erwartet nach der Behebung |
|---|---|---|---|
| 1 | Bild im Text: Bildreiter verschwindet nach jedem Befehl (HOCH) | Foto «Im Text» einfügen, Bild anklicken, Reiter «Bild», «Nach rechts drehen»; dann «Nach links drehen», «Alternativtext», «Beschriftung», «In den Text setzen», Zuschneiden mit Maus | Reiter «Bild» bleibt aktiv; das Band springt nicht auf «Start»; ein zweiter Klick auf dieselbe Stelle dreht nochmals und ändert **keine** Formatvorlage (Verlauf ohne «Schriftgrösse der Formatvorlage «Standard»»); freies Bild und Objekte wie bisher |
| 2 | Gesperrtes Objekt: Drehen, Löschen, Lage und Grösse, Ebenen sehen aktiv aus (MITTEL) | Objekt sperren, Objektreiter ansehen | Diese Knöpfe sichtbar gesperrt (grau) mit Tipp zum Grund; «Entsperren» daneben wirkt; Sperren/Entsperren selbst bleibt richtig |
| 3 | «Kopfzeile» ohne sichtbaren Ein/Aus-Zustand (MITTEL) | Tabelle wählen, Reiter «Tabelle», «Kopfzeile» an/aus | Knopf zeigt Zustand sichtbar und im Zugänglichkeitsbaum (`aria-pressed`); Zustand folgt der Tabelle |
| 4 | «Kopfzeile wiederholen» führt `tabelle.teilen` aus (MITTEL) | Tabelle wählen, Knopf «Kopfzeile wiederholen» | Name und Wirkung passen zusammen (kein «Es gibt nichts zu teilen»); Wirkung vorgeführt und mit ⌘Z zurückgenommen |
| 5 | Symbol «Ganz nach hinten» wirkt wie «nach vorn»; Zuschneiden nur «%» (NIEDRIG) | Objektreiter, Symbole auf 56 px ansehen | Symbole unterscheiden sich eindeutig; Zuschneiden-Knopf nennt den Zweck |
| 6 | Menüs «Tabellenstil», «Ampel» öffnen an der Schreibmarke; «Fassung» zeigt aktuelle Fassung nicht (NIEDRIG) | Menüs öffnen | Menü öffnet am Knopf; aktuelle Fassung im Menü markiert |
| 7 | Panel verweist auf Rechtsklick (NIEDRIG) | siehe **M-10** | siehe M-10 |
| 8 | Bei Form im Objektreiter vier gesperrte Knöpfe (NIEDRIG) | Form wählen | Die vier Knöpfe (Rahmen gestalten, Gestaltung kopieren/einfügen/entfernen) sind ausgeblendet, nicht gesperrt |
| 9 | Gesperrte Objekte werden vom Auswahlrechteck mitgewählt (HINWEIS, offen ob gewollt) | Gesperrtes und freies Objekt, Rechteck darüber | Entscheid David vorher; Abnahme gegen den Entscheid. Betrifft auch **M-08** |
| 10 | Bei 720 px: «Start» und «Einfügen» berühren sich; Werkzeugzeile «Start» überlappt (HINWEIS, vermutlich vorbestehend) | Fenster auf 720 px, Reiter «Start» mit und ohne Auswahl | Keine Überlappung; sonst zu Welle O-11 (schmale Fenster) verschieben, ausdrücklich so vermerkt |

Abnahme allgemein [Bericht, aus der Gegenprüfung «Bestanden»]: Alle 20 Knöpfe des Objektreiters und alle 14 des Tabellenreiters bleiben mit Wirkung und ⌘Z funktionsfähig (Regressionsprobe); Vorschau Lernende zeigt keinen Kontextreiter; keine Konsolenfehler.
- Hängt ab von: Zusammenführung des Zweigs `hybrid-bau` (f884178) plus den Reparaturen der Sitzung «Hybrid-Vorschläge». Konflikt-Dateien mit: M-08 (13-objekte.js), M-10 (Wortlaut in Mangel 7).
- Rückweg: entfällt (kein Bau).
- Grösse: M (Prüfen); Modell: Sonnet.
- Offen/Entscheid nötig: Mangel 9 (gewollt?), Mangel 10 (vorbestehend? Vergleich fehlt: in der Gegenprüfung nicht gebaut).

---

### M-10 Panel-Hinweise auf Rechtsklick (17-panel.js:74, 80)

- Quelle: gegenpruefung.md Mangel 7.
- Ursache [gelesen 17-panel.js:74 und :80]: Zwei Sätze verweisen auf Rechtsklick: Tabelle «Die Werkzeuge dazu findest du mit Rechtsklick in der Tabelle.» (Z. 74) und mehrere Objekte «Ausrichten und Verteilen findest du mit Rechtsklick.» (Z. 80). Im Zweig `hybrid-bau` zeigt das Band die Werkzeuge als Kontextreiter «Tabelle» und «Objekt» (14-band.js Zweig: `KONTEXT`, Z. 346-399). In main [gelesen 14-band.js:214, 242]: «Tabelle» steht als Knopf im Reiter «Start», «Ausrichten» als Knopf im Reiter «Gestaltung».
- Dateien: Ändern `src/js/17-panel.js:74, 80`.
- Hängt ab von: nichts. Konflikt-Dateien mit: keine (17-panel.js gehört in Welle M nur diesem Schritt).
- Schnittstellen: keine.
- Schritte:
  - [ ] **Prüffall (heute)**: Tabelle einfügen, Schreibmarke in die Tabelle, Panel «Eigenschaften» rechts ansehen: Satz «… findest du mit Rechtsklick in der Tabelle.» Zwei Objekte (Formen) wählen, Panel ansehen: «Ausrichten und Verteilen findest du mit Rechtsklick.»
  - [ ] **Umsetzung**: Wortlaut, der in main **und** im Zweig `hybrid-bau` stimmt (beide Wege nennen):
    ```js
    // Z. 74, vorher
    el('p', { class: 'lw-text-leise', text: f.block.zeilen.length + ' Zeilen, ' + f.block.spalten.length + ' Spalten. Die Werkzeuge dazu findest du mit Rechtsklick in der Tabelle.' })
    // nachher
    el('p', { class: 'lw-text-leise', text: f.block.zeilen.length + ' Zeilen, ' + f.block.spalten.length + ' Spalten. Die Werkzeuge dazu findest du im Menüband (Knopf «Tabelle» im Reiter «Start», mit gewählter Tabelle auch im Reiter «Tabelle») und mit Rechtsklick in der Tabelle.' })
    // Z. 80, vorher
    gew.length > 1 ? 'Ausrichten und Verteilen findest du mit Rechtsklick.' : …
    // nachher
    gew.length > 1 ? 'Ausrichten und Verteilen findest du im Menüband (Knopf «Ausrichten», Reiter «Objekt» oder «Gestaltung») und mit Rechtsklick.' : …
    ```
    (Der Wortlaut ist Entwurf; vor dem Einsetzen kurz Davids OK, weil es Nutzertext ist. Wenn nur main gilt: «Reiter «Gestaltung», Knopf «Ausrichten»».)
  - [ ] **Prüfung im Browser**: Prüffall wiederholen: beide Sätze zeigen den neuen Wortlaut; die genannten Knöpfe existieren an den genannten Stellen (Reiter «Start» > «Tabelle»; Reiter «Gestaltung» > «Ausrichten» bzw. Reiter «Objekt» im Zweig `hybrid-bau`). Kein Textüberlauf im schmalen Panel (Breite 320 px).
  - [ ] Bau `sh pruefen.sh`.
  - [ ] Commit: `M-10: Panel-Hinweise nennen das Menüband, nicht nur den Rechtsklick`
- Rückweg: die zwei Sätze zurücksetzen.
- Grösse: S; Modell: Haiku.
- Offen/Entscheid nötig: Wortlaut-OK von David; Satz nach Zusammenführung des Zweigs `hybrid-bau` auf die Reiternamen prüfen (M-09 Mangel 7).

---

## Welche M-Schritte parallel laufen können (keine gemeinsame Datei)

Dateien je Schritt (Ändern): M-01 35-htmldossier.js, 16-rahmen.js; M-02 97-schutz.js, 40-export-pdf.js, 09-feld.js, 88-schutz.css; M-03 16-rahmen.js, 46-import-pptx.js; M-04 59-lernpfad.js, 59-lp-zeichner.js; M-05 10-editor.js; M-06 12-text.js, 47-direktformat.js, 59-lernpfad.js; M-07 59-lp-einfuegen.js, 59-lp-zeichner.js; M-08 13-objekte.js (wartet); M-09 keine (Abnahme, wartet); M-10 17-panel.js.

| Schritt | Gemeinsame Datei mit | Darf parallel mit | Nacheinander |
|---|---|---|---|
| M-01 | M-03 (16-rahmen.js) | M-02, M-04, M-05, M-06, M-07, M-10 | vor M-03 |
| M-02 | keine | alle ausser dem, der Dateien aus seiner Zeile nutzt (keiner) | frei |
| M-03 | M-01 (16-rahmen.js) | M-02, M-04, M-05, M-06, M-07, M-10 | nach M-01 |
| M-04 | M-06 (59-lernpfad.js, leseAbsatz), M-07 (59-lp-zeichner.js) | M-01, M-02, M-03, M-05, M-10 | vor M-06; mit M-07 Reihenfolge egal, aber nicht gleichzeitig |
| M-05 | keine | alle | frei (danach mit M-07-Seiten gegenprüfen) |
| M-06 | M-04 (59-lernpfad.js) | M-01, M-02, M-03, M-05, M-07, M-10 | nach M-04 |
| M-07 | M-04 (59-lp-zeichner.js) | M-01, M-02, M-03, M-05, M-06, M-10 | nicht gleichzeitig mit M-04 |
| M-08 | M-09 (13-objekte.js, Sitzung «Hybrid-Vorschläge») | keiner, bis Freigabe | wartet auf Freigabe (belegt) |
| M-09 | M-08 | nur Abnahme | wartet auf Freigabe (belegt) |
| M-10 | keine | alle | frei |

Daraus drei Spuren, die gleichzeitig laufen können: **Spur A** M-01 dann M-03; **Spur B** M-04, dann M-06, dann M-07 (oder M-07 vor M-04); **Spur C** (je frei) M-02, M-05, M-10. Spur A, B und C teilen keine Datei.

Nach allen Schritten einmal gemeinsam im Browser prüfen: Lernpfad-Dossier mit neuer Seite (M-07) und zu viel Text (M-05), Textmarker (M-04), Schriftgrösse (M-06); Radio-PDF (M-02); Dossier im Original mit Neuladen (M-01); dann Q-01.

## Offen (nichts still weggelassen)

- M-08 und M-09 sind nicht freigegeben (13-objekte.js, 14-band.js, 31-band.css, 60-bilder.js: Sitzung «Hybrid-Vorschläge»).
- Nichts davon ist im Browser geprüft; alle «heute»-Angaben sind [Bericht] oder [vermutet] und sind im ersten Haken jedes Schritts zu bestätigen.
- Mac-App ohne `beforeunload` (M-01), alte Dokumente mit überschriebenem Radio-Optionswert (M-02), Word/HTML-Importe mit demselben Erfolgsmuster wie M7 (M-03), Feldname `marker` gegenüber dem Studio (M-04), Schwelle für freie Rahmen (M-05), Formatvorlagen im Lernpfad und «Direkte Formatierung entfernen» im Lernpfad (M-06), Symbolvorgaben der Vorlagen (M-07): als Entscheide bei den Schritten genannt.
- Vorschlag neue ID: **NM-01 Lernpfad-Dossier: Prüfskript für alle Seitenvorlagen und Bausteinarten** (Sammeltest, der in der Berechtigungsprüfung des Berichts abgelehnt wurde; würde M-07 und Q-01 absichern). Begründung: bleibt sonst bei Klickfolgen von Hand.
