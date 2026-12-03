# HTML-Original bearbeiten (wie Dreamweaver) – Bauplan fürs Lernwerkzeug

> **Für die ausführenden Agenten:** Pflicht-Skill `superpowers:subagent-driven-development` (empfohlen) oder `superpowers:executing-plans`. Schritte mit Kästchen (`- [ ]`). Leitung = die Sitzung, die diesen Plan ausführt; sie prüft jedes Subagenten-Ergebnis selbst (CLAUDE.md des Repos).

**Ziel:** Jede HTML-Datei von David öffnet sich im Lernwerkzeug genau wie im Browser (mit ihrem eigenen Skript), lässt sich direkt bearbeiten, wird byte-genau gespeichert (nur die geänderte Stelle ändert sich) und ergibt in der Mac-App ein pixelgenaues PDF mit ausfüllbaren Feldern.

**Architektur:** Die Datei bleibt das Original (Zeichenkette `quelle`). Für die Ansicht bekommt eine Kopie unsichtbare Kennungen `data-lw-q` und läuft in einem abgeschotteten Rahmen `sandbox="allow-scripts"` (ohne `allow-same-origin`), der über `postMessage` meldet, was angeklickt und getippt wurde. Änderungen werden mit parse5-Positionen direkt in `quelle` eingesetzt. PDF: Die Mac-App startet Chrome im Hintergrund und setzt danach mit pdf-lib die Felder nach den Regeln des Studios.

**Technik:** Lernwerkzeug-Module (`src/js/*.js`, globales `LW`), parse5 8.1.1 (MIT) als Nebendatei `lib-neu/parse5.js`, pdf-lib 1.17.1 (schon vorhanden), Desktop-Schnittstelle `claude.use('desktop')` (fs, childProcess, shell), Google Chrome headless.

## Grundlage: was gemessen ist (02.12.2026)

| Baustein | Beleg |
|---|---|
| Datei läuft mit eigenem Skript im Artefakt-Rahmen, Kennungen überleben `cloneNode`, Klick findet Stelle, Text zurück, neu rechnen | Probe-Artifact af41421b (gemessen) |
| Dreamweaver 2021 macht dasselbe und schreibt in `#src` zurück | gemessen |
| Byte-genaues Einsetzen mit parse5-Positionen: 0 Bytes ausserhalb geändert (Modelllektion, LS 2.06 1,3 MB, 20 Zufallsänderungen) | Messung 2, Leitung nachgeprüft |
| Eigener Umbruch für Lernpfad-Seiten hält das Design; Paged.js nicht | Messung 3 (LS 2.08), Bilder angesehen |
| Mac-App: Dateien am Ort lesen/schreiben byte-gleich, Chrome headless → 27 Seiten A4 in 0,8 s, pdf-lib-Feld gefunden | Messung 1, Davids Mac, Leitung nachgeprüft |
| Feldregeln des Studios (Typen, Namen, Lage, 0,75 pt/px, Einzug 3/2 pt, 10 pt, Helv, NeedAppearances, `/Tabs /R`) | gelesen: `BFS/H Werkzeuge/Dossier-Bau/pdf-felder/schreiben.py`, `studio/dienst/export/kette.py`, `auswahl.py` |
| Integrationsstellen im Lernwerkzeug | gelesen in `origin/main` 90ad087 (siehe Global Constraints) |

## Erwogene Alternativen und warum nicht

| Frage | Verworfen | Gewählt |
|---|---|---|
| Wo wird bearbeitet? | `designMode` im Rahmen ohne Skript (heutiges «Original 1:1»): Skript-Seiten fehlen. `allow-scripts` **plus** `allow-same-origin`: das Skript der Datei könnte die Sandbox verlassen und an die Ablage. | `allow-scripts` allein + Botschaften (Probe gemessen) |
| Wie speichern? | DOM neu ausgeben: ändert Bytes überall (Probe gemessen) | parse5-Positionen, nur die Stelle ersetzen (Messung 2) |
| Wie fein? | ganzes Element neu: Entitäten (`&amp;`, `&nbsp;`) im Rest des Elements ändern sich | nur geänderte Textknoten; ganzes Innere nur, wenn sich der Aufbau geändert hat |
| Umbruch | Paged.js: zerstört Design (Messung 3) | eigener Umbruch für Lernpfad-Bauart; andere Bauarten: Überlauf anzeigen |
| PDF | `window.print` (Dialog, keine Felder, im Browser gesperrt); Bild-Unterlage (unscharf) | Chrome headless in der Mac-App (Messung 1) |
| Felder | Prototyp `pdf_felder.py` (PyMuPDF, andere Namen) | Regeln des Studios (`schreiben.py`, `kette.py`, `auswahl.py`) |
| Dokumentart | `htmldossier` umbauen (bestehende Dokumente gefährdet) | neue Art `htmloriginal` daneben |

## Bauarten von Davids Dateien (Inventar, grep über `~/Desktop/BFS`, 1734 Dateien > 20 KB)

| Bauart | Merkmal | Anzahl | Umbruch nach Änderung |
|---|---|---|---|
| A Lernpfad | `section.page` + `.band` + `.faden2` | 138 | eigener Umbruch (Etappe 5) |
| B Skript-Seiten | `div.page`, Skript baut Seiten (Modelllektion) | 2 | macht die Datei selbst (neu rechnen) |
| C feste Seiten anders | `div.page` ohne Skript (Lernzielketten, quer) | 22 | nur Überlauf anzeigen |
| D/E/F ohne Seiten | lange Seiten, `@page`, teils Skript | ~1570 | keiner nötig |

Grösste Datei: `_test/G/ls105-built.html` 5,3 MB, 149 Seiten. Kein BOM in den Stichproben (gemessen). Externe Dateien (Bilder, CSS) fast nur in `lernende-app` (Inventar).

## Global Constraints

- Arbeiten nur in einem eigenen Arbeitsbaum ab `origin/main` (Stand bei Start neu holen), Zweig `html-original`, Ordner `Lernwerkzeug-Ueberarbeitung/.worktrees/html-original`. **Nie** im Hauptordner (dort ist `ma-vorschau` eines Mitarbeiters ausgecheckt), nie auf `main` schreiben.
- Repo-Regeln gelten (CLAUDE.md, MITARBEITEN.md): Belegt-Eintrag in `STAND.md`; `sh pruefen.sh`; `sh werkzeuge/q01/alle-tests.sh` GRÜN; kein `npx`, nichts installieren ohne Davids OK; Python nur `python3 -I`; Haiku für Auflisten/Abschreiben, Sonnet für Code; zwei Agenten nie an derselben Datei; Subagenten ohne Browser, Browser prüft die Leitung (ein Testserver-Port je Prüfer).
- Neue Module in `src/REIHENFOLGE.json` eintragen und in `werkzeuge/q01/browser-rundgang.js` (Liste), sonst wird `liste-pruefen.js` rot.
- Keine Dossiers mit eigenen Inhalten ins Repo (MITARBEITEN.md). Tests im Repo nutzen kleine Musterdateien `material-bau/werkzeug/ho-proben/*.html`. Echte Dateien prüft nur die Leitung lokal, aus Kopien im Scratchpad.
- Davids Originaldateien werden nur in der Mac-App und nur nach Bestätigung überschrieben; vorher Sicherung nach `~/Bau/Lernwerkzeug-Artefakt/Sicherung/`.
- Keine Lizenz- oder Quellenangaben in der Oberfläche. Schweizer Schreibweise (ss).
- Stand jeder Meldung: «im Browser geprüft», «nur gelesen» oder «ungeprüft».
- Integrationsstellen (gelesen in 90ad087): `16-rahmen.js:292` (Weiche je Art in `LW.oeffne`), `48-import-html.js:718-745` (Dialog; heute still «bausteine» für Nicht-Lernpfad), `35-htmldossier.js` (Muster der Hülle), `04-ablage.js:5` (190 000 Bytes je Teil, grosse Dokumente werden geteilt), `00-kern.js:713` (`LW.ladeSkript`), `20-app.js` (`App.da()`, `LW.app.ordner`, `App.speichereDatei`), `41-bibliothek-plus.js:162-169` (Beschriftung je Art), `17b-bereiche.js:32` (`LW.bereiche.registriere`).

## Entscheide, die David vor dem Bau trifft

| Nr | Frage | Empfehlung |
|---|---|---|
| D1 | parse5 muss zu **einer** Datei gebündelt werden (die Netzfassung lädt zwei Teile von `entities` nach). Dafür einmalig `esbuild` im Scratchpad installieren (nicht im Projekt)? | Ja. Alternative ohne Installation: Bündeln von Hand mit Python-Skript, fehleranfälliger. |
| D2 | Beim Öffnen einer HTML-Datei immer fragen, auch wenn sie kein Lernpfad ist (heute still «In Bausteine umwandeln»), und «Original bearbeiten» als empfohlene Wahl? | Ja |
| D3 | «Original 1:1» (alt) aus dem Dialog nehmen? Bestehende Dokumente dieser Art öffnen weiter wie bisher. | Ja, aus dem Dialog nehmen |
| D4 | In der Mac-App «Speichern» = Originaldatei ersetzen (je Datei einmal bestätigen, Sicherung vorher)? | Ja |
| D5 | Umbruch nach einer Änderung automatisch (mit Meldung, ⌘Z macht ihn rückgängig) oder nur auf Knopfdruck? | Automatisch |
| D6 | Belegt-Eintrag und Zwischenstände: Zweig `html-original` nach jeder Etappe hochladen (push), Pull Request am Schluss? | Ja; `main` nur über Pull Request nach Davids Abnahme |

## Drin / nicht drin

**Drin:** Öffnen (Bibliothek, Import-Dialog, in der App direkt vom Mac), Live-Ansicht mit eigenem Skript, Text direkt ändern, Eigenschaften (Klassen, Attribute, Stil), Code des gewählten Elements, Herkunft von Skript-Text finden, Element löschen/duplizieren/verschieben, Bild ersetzen, eigenes Rückgängig, byte-genaues Speichern (Bibliothek; in der App auch Originaldatei), Sicherung, Umbruch für Lernpfad-Bauart A mit Seitenzahlen und Verweisen, Überlauf-Anzeige für andere Seiten-Bauarten, PDF über Chrome mit Feldern (Text, Kästchen, Auswahl) in der App, HTML herunterladen im Browser.

**Nicht drin:** PDF im Browser ohne App (nur Hinweis + HTML herunterladen); Lesezeichen im PDF aus `data-lz`; Teilen grosser Tabellen beim Umbruch; Umbruch für Bauart C; Word/PowerPoint/InDesign-Export dieser Art; Prüfregeln, Formatvorlagen; Dokument-Tab für diese Art (wie heute bei `htmldossier`); Bildbearbeitung (Zuschneiden); Safari/Windows; gleichzeitiges Arbeiten mehrerer Personen an derselben Datei; Umbau des alten «Original 1:1».

---

## Etappe 0: Vorab-Proben (offene Punkte messen, bevor gebaut wird)

### Task 0.1: parse5 als eine Datei (Sonnet, nach D1)

**Files:** Create `lib-neu/parse5.js`, `lib-neu/parse5.LIZENZ.txt` (nur im Repo, nicht in der Oberfläche), `werkzeuge/parse5-buendeln.md` (wie erzeugt, sha256).

- [ ] Step 1: Im Scratchpad `npm init -y && npm i parse5@8.1.1 esbuild` (nur nach D1).
- [ ] Step 2: Einstieg `e.js`: `import * as p from 'parse5'; window.parse5 = p;` und bündeln: `npx`-frei mit `node_modules/.bin/esbuild e.js --bundle --format=iife --minify --outfile=parse5.js`.
- [ ] Step 3: Prüfen in Node mit `vm` (Kontext mit `window = ctx`): `window.parse5.parse('<p>a</p>', {sourceCodeLocationInfo:true})` liefert `sourceCodeLocation.startTag.endOffset === 3`.
- [ ] Step 4: Gegenprobe: für Modelllektion und LS 2.06 (Kopien) liefern gebündelte und npm-Fassung dieselben Positionen aller Elemente (JSON-Vergleich, erwartet gleich).
- [ ] Step 5: Datei nach `lib-neu/`, sha256 in `parse5-buendeln.md`, Commit `parse5 8.1.1 als eine Datei (IIFE, window.parse5)`.

### Task 0.2: Rahmen mit Skript im Lernwerkzeug selbst (Leitung, Browser)

- [ ] Testseite im Testserver (`sh werkzeuge/testserver.sh 8931`) mit einem `iframe sandbox="allow-scripts"`, `srcdoc` = Modelllektion-Kopie + Botschaftsskript aus Task 2.1: kommt `bereit` mit 27 Seiten an? Konsole leer? Erwartet: ja (Probe-Artifact war ein anderes Artefakt; hier im echten Lernwerkzeug messen).

### Task 0.3: Mac-App-Probe erweitern (Sonnet baut, David führt aus)

**Files:** Probe-Artifact 8cf47c89 (`scratchpad/macapp-probe/index.html`), drei neue Zeilen.

- [ ] Zeile 8: `osascript -e 'POSIX path of (choose file of type {"public.html"} with prompt "HTML-Datei wählen")'` über `childProcess.exec` → liefert Pfad? (nativer Mac-Dialog statt eigener Dateiliste).
- [ ] Zeile 9: 5,3-MB-Datei `ls105-built.html` lesen und als Kopie schreiben → byte-gleich? (`EFBIG`-Grenze unbekannt).
- [ ] Zeile 10: Chrome-PDF dieser Datei: Seitenzahl 149? Dauer?
- [ ] Leitung prüft die Dateien auf der Platte nach (wie bei Messung 1).
- **Wenn Zeile 8 scheitert:** Dateiwahl über eigene Liste mit `fs.readdir` (Task 3.1 Variante B). **Wenn Zeile 9 scheitert:** Grenze dokumentieren, grosse Dateien nur über Bibliothek.

### Task 0.4: Zeichensatz-Inventar (Haiku)

- [ ] Für alle Dateien der Bauarten A–C: BOM ja/nein, `charset` ≠ utf-8, Zeilenenden CRLF ja/nein. Erwartet: alles UTF-8 ohne BOM. Ergebnis als Tabelle an die Leitung.

**Gate 0:** Leitung meldet David die vier Ergebnisse. Weiter nur mit OK.

---

## Etappe 1: Quelle (reine Logik, ohne Oberfläche)

### Task 1.1: Modul `35b-ho-quelle.js` (Sonnet)

**Files:**
- Create: `src/js/35b-ho-quelle.js`
- Create: `material-bau/werkzeug/test-ho-quelle.js`
- Create: `material-bau/werkzeug/ho-proben/a-lernpfad.html`, `b-skriptseiten.html`, `c-feste-seiten.html`, `e-fliess.html`, `rand.html` (kleine Musterdateien ohne Inhalte von David: Umlaute, `&amp;`, `&nbsp;`, Emoji, `<p>` ohne `</p>`, Tabelle ohne `<tbody>`, `<template>`, SVG, verstecktes `#src`)
- Modify: `src/REIHENFOLGE.json` (nach `35-htmldossier.js`), `werkzeuge/q01/browser-rundgang.js` (Liste)

**Interfaces – Produces:**
```
LW.hoQuelle.analysiere(src: string) -> Analyse { src, el: Element[] }   // el[q-1] = Element mit Kennung q, nach Startposition sortiert
LW.hoQuelle.stempel(a: Analyse) -> string                                 // Ansichtskopie mit data-lw-q="q"; ohne script/style
LW.hoQuelle.ohneStempel(html: string) -> string                           // entfernt / data-lw-q="\d+"/
LW.hoQuelle.ersetzeTexte(a, q, { texte: string[], aufbau: string }) -> string | null   // null = Aufbau anders → ersetzeInnen
LW.hoQuelle.aufbau(a, q) -> string                                        // "p,b,i" Tag-Folge unterhalb q
LW.hoQuelle.ersetzeInnen(a, q, html: string) -> string
LW.hoQuelle.ersetzeAussen(a, q, html: string) -> string
LW.hoQuelle.setzeAttribut(a, q, name: string, wert: string | null) -> string   // null = entfernen
LW.hoQuelle.fuegeEin(a, q, html: string, wo: 'vor' | 'nach' | 'anfang' | 'ende') -> string
LW.hoQuelle.entferne(a, q) -> string
LW.hoQuelle.sucheText(a, text: string) -> Treffer[] { q, art: 'text' | 'attribut', name? }
LW.hoQuelle.ausserhalb(alt: string, neu: string) -> { vorne: number, hinten: number }   // gleiche Bytes vorne/hinten (UTF-8), für Tests und Prüfungen
```

- [ ] **Step 1: Test schreiben** (`test-ho-quelle.js`, Muster wie `test-dokumenttabs.js`: `vm`, `pruefe`, `gleich`; lädt zuerst `lib-neu/parse5.js`, dann `src/js/35b-ho-quelle.js` in denselben Kontext):

```js
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path');
var P = path.resolve(__dirname, '..', '..'), fehler = 0, ok = 0;
function pruefe(n, b) { if (b) ok++; else { fehler++; console.log('FEHLER: ' + n); } }
function gleich(n, a, b) { var x = JSON.stringify(a), y = JSON.stringify(b); pruefe(n + (x === y ? '' : '\n ist:  ' + x + '\n soll: ' + y), x === y); }
var ctx = { console: console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(P, 'lib-neu', 'parse5.js'), 'utf8'), ctx);
ctx.LW = {}; vm.runInContext(fs.readFileSync(path.join(P, 'src', 'js', '35b-ho-quelle.js'), 'utf8'), ctx);
var Q = ctx.LW.hoQuelle;
function probe(n) { return fs.readFileSync(path.join(__dirname, 'ho-proben', n), 'utf8'); }

// 1 Stempel sind umkehrbar: ohne Stempel = Original, für jede Probe
['a-lernpfad.html', 'b-skriptseiten.html', 'c-feste-seiten.html', 'e-fliess.html', 'rand.html'].forEach(function (n) {
  var s = probe(n), a = Q.analysiere(s);
  gleich(n + ': ohneStempel(stempel) = Original', Q.ohneStempel(Q.stempel(a)), s);
  pruefe(n + ': Kennungen vergeben', a.el.length > 3);
});
// 2 Text ändern: nur dieser Textknoten, Entität im Nachbarknoten bleibt
var s = '<p>Alt &amp; gut <b>fett</b> ä</p>', a = Q.analysiere(s), q = 1 + a.el.findIndex(function (e) { return e.tagName === 'p'; });
// texte kommen DEKODIERT aus dem Rahmen ("Neu & gut ")
var neu = Q.ersetzeTexte(a, q, { texte: ['Neu & gut ', 'fett', ' ä'], aufbau: Q.aufbau(a, q) });
gleich('Entität bleibt, nur erstes Wort neu', neu, '<p>Neu &amp; gut <b>fett</b> ä</p>');
// 3 Aufbau geändert -> null
gleich('Aufbau anders', Q.ersetzeTexte(a, q, { texte: ['x'], aufbau: 'b,br' }), null);
// 4 Attribute
var t = '<div class="a" data-x=\'1\' hidden>t</div>', b = Q.analysiere(t), d = 1 + b.el.findIndex(function (e) { return e.tagName === 'div'; });
gleich('Attribut ändern', Q.setzeAttribut(b, d, 'class', 'a b'), '<div class="a b" data-x=\'1\' hidden>t</div>');
gleich('Attribut neu', Q.setzeAttribut(b, d, 'title', 'Ä"x'), '<div class="a" data-x=\'1\' hidden title="Ä&quot;x">t</div>');
gleich('Attribut weg', Q.setzeAttribut(b, d, 'data-x', null), '<div class="a" hidden>t</div>');
// 5 p ohne Ende: Zeilenumbruch bleibt
var u = '<div><p>eins\n<p>zwei\n</div>', c = Q.analysiere(u), p1 = 1 + c.el.findIndex(function (e) { return e.tagName === 'p'; });
gleich('implizites Ende', Q.ersetzeInnen(c, p1, 'EINS'), '<div><p>EINS\n<p>zwei\n</div>');
// 6 Emoji vor der Stelle verschiebt nichts
var v = '<p>😀</p><p>x</p>', e = Q.analysiere(v);
gleich('Emoji', Q.ersetzeInnen(e, 2, 'y'), '<p>😀</p><p>y</p>');   // html/head/body ohne Ort zählen nicht: p = 1, p = 2
// 7 Byte-Bilanz auf der Lernpfad-Probe (Probe enthält genau ein <h2>)
var L = probe('a-lernpfad.html'), la = Q.analysiere(L), h2 = 1 + la.el.findIndex(function (x) { return x.tagName === 'h2'; });
var L2 = Q.ersetzeInnen(la, h2, 'Neuer Titel äöü'), aus = Q.ausserhalb(L, L2);
var i0 = L.indexOf('>', L.indexOf('<h2')) + 1, i1 = L.indexOf('</h2>');
pruefe('vorne unverändert bis zum Titel', aus.vorne >= Buffer.byteLength(L.slice(0, i0)));
pruefe('hinten unverändert ab </h2>', aus.hinten >= Buffer.byteLength(L.slice(i1)));
// 8 Herkunft: Text aus Attribut
var w = '<section data-title="Kapitel Eins"><p>x</p></section>', f = Q.analysiere(w);
gleich('Herkunft Attribut', Q.sucheText(f, 'Kapitel Eins').map(function (h) { return h.art + ':' + (h.name || ''); }), ['attribut:data-title']);
// 9 Element entfernen, duplizieren
gleich('entfernen', Q.entferne(e, 2), '<p>😀</p>');
gleich('einfügen nach', Q.fuegeEin(e, 1, '<hr>', 'nach'), '<p>😀</p><hr><p>x</p>');
console.log(fehler ? 'ROT: ' + fehler + ' Fehler, ' + ok + ' bestanden' : 'GRÜN: ' + ok + ' bestanden');
process.exit(fehler ? 1 : 0);
```
- [ ] **Step 2:** `node material-bau/werkzeug/test-ho-quelle.js` → erwartet ROT (Modul fehlt).
- [ ] **Step 3: Modul schreiben:**

```js
/* == 35b-ho-quelle.js: HTML-Original als Zeichenkette. Kennungen für die Ansicht, Änderungen nur an der Stelle (parse5-Positionen).
   Positionen sind UTF-16-Einheiten der JS-Zeichenkette (Messung 2). Nichts hier fasst das DOM an. */
(function () {
  'use strict';
  var LW = window.LW = window.LW || {};
  var Q = LW.hoQuelle = {};
  function p5() { if (!window.parse5) throw new Error('parse5 fehlt (lib/parse5.js)'); return window.parse5; }
  function kinder(n) { return (n.content && n.content.childNodes) || n.childNodes || []; }
  function ort(n) { return n && n.sourceCodeLocation; }

  Q.analysiere = function (src) {
    src = String(src);
    var doc = p5().parse(src, { sourceCodeLocationInfo: true }), el = [];
    (function lauf(n) { kinder(n).forEach(function (k) { if (k.tagName) { if (ort(k) && ort(k).startTag) el.push(k); lauf(k); } }); })(doc);
    el.sort(function (x, y) { return ort(x).startOffset - ort(y).startOffset; });   // Parser verschiebt manches (Tabellen): Reihenfolge = Quelltext
    return { src: src, doc: doc, el: el };
  };
  function knoten(a, q) { var n = a.el[q - 1]; if (!n) throw new Error('Stelle ' + q + ' gibt es nicht'); return n; }
  function setze(src, s, e, neu) { return src.slice(0, s) + neu + src.slice(e); }

  Q.stempel = function (a) {
    var src = a.src, teile = [], pos = 0;
    a.el.forEach(function (n, i) {
      if (n.tagName === 'script' || n.tagName === 'style') return;
      var st = ort(n).startTag.startOffset + 1, m = /^[^\s\/>]+/.exec(src.slice(st, st + 80)), at = st + (m ? m[0].length : 0);
      teile.push(src.slice(pos, at), ' data-lw-q="' + (i + 1) + '"'); pos = at;
    });
    teile.push(src.slice(pos));
    return teile.join('');
  };
  Q.ohneStempel = function (h) { return String(h).replace(/ data-lw-q="\d+"/g, ''); };

  function innen(n) { var L = ort(n); return { s: L.startTag.endOffset, e: L.endTag ? L.endTag.startOffset : L.endOffset, offen: !L.endTag }; }
  function texte(n, aus) { kinder(n).forEach(function (k) { if (k.nodeName === '#text') aus.push(k); else if (k.tagName && k.tagName !== 'script' && k.tagName !== 'style') texte(k, aus); }); return aus; }
  Q.aufbau = function (a, q) { var t = []; (function l(x) { kinder(x).forEach(function (k) { if (k.tagName) { t.push(k.tagName); l(k); } }); })(knoten(a, q)); return t.join(','); };
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ /g, '&nbsp;'); }
  function escAttr(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;'); }

  Q.ersetzeTexte = function (a, q, neu) {
    var n = knoten(a, q), alt = texte(n, []);
    if (neu.aufbau !== Q.aufbau(a, q) || alt.length !== neu.texte.length) return null;
    var src = a.src;
    for (var i = alt.length - 1; i >= 0; i--) {
      if (alt[i].value === neu.texte[i] || !ort(alt[i])) continue;
      src = setze(src, ort(alt[i]).startOffset, ort(alt[i]).endOffset, esc(neu.texte[i]));
    }
    return src;
  };
  Q.ersetzeInnen = function (a, q, html) {
    var r = innen(knoten(a, q)), rest = r.offen ? (/\s*$/.exec(a.src.slice(r.s, r.e)) || [''])[0] : '';
    return setze(a.src, r.s, r.e, html + rest);
  };
  Q.ersetzeAussen = function (a, q, html) { var L = ort(knoten(a, q)); return setze(a.src, L.startOffset, L.endOffset, html); };
  Q.entferne = function (a, q) { return Q.ersetzeAussen(a, q, ''); };
  Q.fuegeEin = function (a, q, html, wo) {
    var n = knoten(a, q), L = ort(n), r = innen(n);
    var at = wo === 'vor' ? L.startOffset : wo === 'nach' ? L.endOffset : wo === 'anfang' ? r.s : r.e;
    return setze(a.src, at, at, html);
  };
  Q.setzeAttribut = function (a, q, name, wert) {
    var n = knoten(a, q), st = ort(n).startTag, ao = st.attrs && st.attrs[name.toLowerCase()], src = a.src;
    if (ao) {
      if (wert === null) { var s = ao.startOffset; while (s > 0 && /\s/.test(src.charAt(s - 1))) s--; return setze(src, s, ao.endOffset, ''); }
      return setze(src, ao.startOffset, ao.endOffset, name + '="' + escAttr(wert) + '"');
    }
    if (wert === null) return src;
    var e = st.endOffset - 1; if (src.charAt(e - 1) === '/') e--;
    while (e > st.startOffset && /\s/.test(src.charAt(e - 1))) e--;
    return setze(src, e, e, ' ' + name + '="' + escAttr(wert) + '"');
  };
  Q.sucheText = function (a, text) {
    var t = String(text).trim(), hits = [];
    if (!t) return hits;
    a.el.forEach(function (n, i) {
      (n.attrs || []).forEach(function (at) { if (at.value.trim() === t || at.value.indexOf(t) >= 0 && t.length > 3) hits.push({ q: i + 1, art: 'attribut', name: at.name }); });
      kinder(n).forEach(function (k) { if (k.nodeName === '#text' && k.value.indexOf(t) >= 0) hits.push({ q: i + 1, art: 'text' }); });
    });
    return hits;
  };
  Q.ausserhalb = function (alt, neu) {
    var enc = new TextEncoder(), x = enc.encode(alt), y = enc.encode(neu), v = 0, h = 0, m = Math.min(x.length, y.length);
    while (v < m && x[v] === y[v]) v++;
    while (h < m - v && x[x.length - 1 - h] === y[y.length - 1 - h]) h++;
    return { vorne: v, hinten: h };
  };
})();
```

- [ ] **Step 4:** `node material-bau/werkzeug/test-ho-quelle.js` → erwartet `GRÜN`. Dann `sh werkzeuge/q01/alle-tests.sh` → GRÜN (neue Reihe wird automatisch mitgezählt).
- [ ] **Step 5 (Leitung, lokal, nicht im Repo):** Skript im Scratchpad wendet `analysiere → stempel → ohneStempel` und je 20 Zufallsänderungen auf Kopien von Modelllektion, LS 2.06, LS 2.08, `ls105-built.html` an; erwartet: Original exakt zurück; Bytes ausserhalb der Stelle 0; Analyse von 5,3 MB unter 300 ms.
- [ ] **Step 6:** Commit `35b-ho-quelle: Quelle mit Kennungen und Änderungen an der Stelle`.

---

## Etappe 2: Ansicht und Text bearbeiten (im Browser lauffähig)

### Task 2.1: Botschaftsskript im Rahmen `35c-ho-bruecke.js` (Sonnet)

**Files:** Create `src/js/35c-ho-bruecke.js` (liefert nur den Quelltext des Rahmenskripts als Zeichenkette `LW.hoBruecke.skript` und `LW.hoBruecke.einsetzen(html)`), Test `material-bau/werkzeug/test-ho-bruecke.js` (prüft: Einsetzen vor `</body>`, bei fehlendem `</body>` am Ende; Skript ist syntaktisch gültig über `new vm.Script`).

**Botschaften (fest, beide Richtungen, immer `{ lw: 'ho', art, … }`):**

| Richtung | art | Felder |
|---|---|---|
| Rahmen → Werkzeug | `bereit` | `seiten: [{ i, b, h, quer }]`, `seitenSel`, `ueber: [i]` |
| Rahmen → Werkzeug | `wahl` | `q` (Zahl oder null), `kette: [q]` (Vorfahren mit Kennung), `tag`, `text` (≤120 Zeichen), `rechteck` |
| Rahmen → Werkzeug | `texte` | `q`, `texte: string[]`, `aufbau`, `html` (ohne Kennungen/contenteditable) |
| Rahmen → Werkzeug | `fertig` | `q` (Bearbeiten beendet: Esc, Klick daneben) |
| Rahmen → Werkzeug | `taste` | `k: 'z' / 'Z' / 's' / 'p'` (⌘Z, ⇧⌘Z, ⌘S, ⌘P aus dem Rahmen) |
| Rahmen → Werkzeug | `messung` | `seiten: [{ i, x, y, b, h }]`, `felder: [{ seite, name, typ, gruppe, wert, x, y, b, h }]` |
| Werkzeug → Rahmen | `bearbeite` | `q` (macht Element `contenteditable`) |
| Werkzeug → Rahmen | `markiere` | `q`, `zeige: bool` |
| Werkzeug → Rahmen | `messe` | `seitenSel` |

**Regeln:** Das Werkzeug nimmt nur Botschaften mit `e.source === rahmen.contentWindow` und `lw === 'ho'` an, prüft Typen (Zahlen, Zeichenketten), wertet nie Code aus. Textliste: `TreeWalker` SHOW_TEXT unter dem Element ohne `script`/`style`; `aufbau` = `localName`-Folge wie `LW.hoQuelle.aufbau`. Doppelklick auf ein Element ohne Kennung: `wahl` mit `q: null` (Herkunft suchen). `input`-Ereignisse werden 400 ms gebündelt.

### Task 2.2: Ansicht und Dokumentart `35d-ho-ansicht.js` + `src/css/35d-ho.css` (Sonnet; Einbindung in fremde Dateien macht die Leitung)

**Interfaces – Produces:**
```
LW.hoOriginal.ausText(text: string, dateiname: string, pfad?: string) -> Promise<{ doc }>
LW.hoOriginal.zeige(doc) -> doc
LW.hoOriginal.speichern() -> Promise<boolean>
LW.hoOriginal.sichern() / ungespeichert() / offen() / schliessen(nichtFragen) / wegnehmen()   // gleiche Bedeutung wie LW.htmlDossier
LW.hoOriginal.quelle() -> string
LW.hoOriginal.aendere(titel: string, neueQuelle: string, opt?: { neuRechnen?: bool }) -> void   // einziger Weg, die Quelle zu ändern; legt Rückgängig-Schritt an
LW.hoOriginal.rueckgaengig() / wiederholen()
Ereignisse: 'ho-wahl' { q, kette, tag }, 'ho-stand' (bool ungespeichert), 'ho-bereit' { seiten, ueber }
Dokument: { v: 2, id, art: 'htmloriginal', titel, erstellt, geaendert, quelle, seiten: [], seitenZahl, bauart: 'A'|'B'|'C'|'F', pfad?, dateiSha? }
```
**Verhalten:** Hülle wie `35-htmldossier.js` (Kopf: Titel · «Original» · Seitenzahl · Stand · Rückgängig/Wiederholen · Speichern · PDF · HTML herunterladen · Schliessen). Rahmen `sandbox="allow-scripts"`, `srcdoc = LW.hoBruecke.einsetzen(LW.hoQuelle.stempel(analyse))`. Text: `texte` → `ersetzeTexte`, sonst `ersetzeInnen(ohneStempel(html))`. Bei Bauart B nach `fertig` neu rechnen (srcdoc neu, Rollposition über `markiere q` wiederherstellen). Rückgängig: Liste von Quell-Zeichenketten (bis 200 Schritte, Tipp-Schritte innerhalb 1 s zusammengefasst). Bauart-Erkennung: A = `section.page` mit `.band` und `.faden2`; B = Rahmen meldet andere Seitenzahl als im Quelltext oder `body[data-pages]`; C = sonstige `.page`; F = keine Seiten.

**Tests:** `test-ho-ansicht.js` (Logik mit Attrappen wie `test-dokumenttabs.js`): `aendere` → Rückgängig → Wiederholen ergibt exakt die Zeichenketten; Tipp-Bündelung; `speichern` ruft `LW.ablage.speichern` mit `art: 'htmloriginal'`, `quelle` unverändert, wenn nichts geändert; Bauart-Erkennung auf den Musterdateien.

### Task 2.3: Einbinden (Leitung)

**Files:** `src/js/16-rahmen.js` (Weiche neben Zeile 292: `art === 'htmloriginal'` → `LW.hoOriginal.zeige`; `sichern`/`ungespeichert` wie `htmldossier` an Zeile 252/786), `src/js/41-bibliothek-plus.js` (Beschriftung «HTML-Original · N Seiten»), `src/js/16-rahmen.js:450` (alte Karte), `src/REIHENFOLGE.json`, `werkzeuge/q01/browser-rundgang.js`.

- [ ] Browser (Leitung, Port 8920): Modelllektion-Probe `b-skriptseiten.html` und Kopie der echten Modelllektion öffnen → 27 Seiten, Klick wählt, Doppelklick tippt, Speichern in Bibliothek, Neuladen → Änderung da; Datei «HTML herunterladen» → nur die Stelle anders (`cmp`); Konsole leer. alle-tests GRÜN.

**Gate 2 (David):** Prüfliste im Browser-Artifact (privates Test-Artifact aus `neu/`, nicht fa05d02c): Modelllektion, LS 2.06 öffnen, Text ändern, speichern, herunterladen.

---

## Etappe 3: Mac-App – Datei am Ort

### Task 3.1: `35e-ho-datei.js` (Sonnet)

**Interfaces:**
```
LW.hoDatei.waehle() -> Promise<string | null>          // Pfad; Variante A osascript (Task 0.3), Variante B eigene Liste mit fs.readdir
LW.hoDatei.lese(pfad) -> Promise<{ text, sha, bom: bool }>   // Bytes lesen, TextDecoder('utf-8', { ignoreBOM: true }) – BOM bleibt erhalten
LW.hoDatei.schreibe(doc, text) -> Promise<{ pfad, sha }>     // prüft sha auf der Platte = doc.dateiSha (sonst Frage «Datei wurde ausserhalb geändert»), Sicherung beim ersten Ersetzen je Sitzung nach LW.app.ordner.sicherung, dann writeFile
```
- [ ] Tests mit Attrappe von `desktop.fs` (`test-ho-datei.js`): sha-Konflikt erkannt; Sicherung genau einmal; BOM bleibt; Bytes identisch, wenn unverändert gespeichert.
- [ ] Befehl `ho.datei.oeffnen` «HTML-Datei bearbeiten …» (nur in der App aktiv, sonst Grundtext), Speichern in der App = in die Datei (nach D4 einmal bestätigen, Knopf in der Seite).

**Gate 3 (David, Mac-App mit Test-Artifact):** echte Modelllektion öffnen, ein Wort ändern, speichern → Leitung prüft mit `cmp`/`diff` auf der Platte: nur das Wort; Sicherung vorhanden.

---

## Etappe 4: Eigenschaften, Code, Herkunft, Elemente

### Task 4.1: Bereich `35f-ho-panel.js` (Sonnet)

- Registrierung über `LW.bereiche.registriere({ id: 'ho-element', sichtbarWenn: Art htmloriginal offen, zeichne })`.
- Inhalt: Pfad der Vorfahren (`kette`, anklickbar), Tag, `id`, Klassen (Feld), alle Attribute (ändern, neu, entfernen), `style`-Text, Knöpfe: Löschen, Duplizieren (`fuegeEin … 'nach'` mit `ohneStempel(outerHTML aus Quelle)`), Nach oben/unten (unter Geschwistern mit Kennung), Bild ersetzen (bei `img`: Datei wählen → `data:`-Adresse; Hinweis auf Dateigrösse), Code: Textfeld mit dem Quelltext genau dieses Elements → `ersetzeAussen`.
- Herkunft (Element ohne Kennung): `LW.hoQuelle.sucheText` mit dem angeklickten Text → Trefferliste «steht im Attribut data-title von <section>», Klick öffnet dieses Attribut zum Ändern.
- Tests: `test-ho-panel.js` mit Attrappen (Aktionen erzeugen die richtigen Quelle-Aufrufe).
- [ ] Browser (Leitung): Modelllektion: Kapitelband anklicken → Herkunft `data-title` → ändern → neu gerechnet, Band zeigt neuen Titel; Klasse ändern; Element duplizieren; ⌘Z je Schritt.

---

## Etappe 5: Umbruch für Lernpfad-Seiten (Bauart A)

### Task 5.1: `35g-ho-umbruch.js` (Sonnet; Grundlage `scratchpad/m3-umbruch/umbruch.js` lesen, nicht kopieren ohne Prüfung)

**Interfaces:**
```
LW.hoUmbruch.plane(messung: { seiten: [{ i, id, familie, ueber: px, bloecke: [{ q, h, rolle: 'fluss'|'schluss'|'fest' }] }] }) -> Schritt[]
   // Schritt = { art: 'verschiebe', q, nachSeite } | { art: 'neueSeite', nachSeite, vorlage: q } | { art: 'nummern' }
LW.hoUmbruch.wende(analyse, schritte) -> string       // neue Quelle, nur über LW.hoQuelle
LW.hoUmbruch.nummern(analyse, seitenNachId) -> string  // .pnr2, a.pl[href^="#"], Fusschips «S. n»
```
- Messung im Rahmen (Bruecke, `messe` mit Bauart A): Überlauf = Unterkante letzter Fluss-Block > Oberkante `.faden2` (Messung 3: nicht `scrollHeight`). Rollen: `.thumbs .band .faden2` fest; `.thsrc .thfoot .goto` Schluss; Rest Fluss. Überschrift bleibt beim folgenden Block.
- Ein Block höher als eine ganze Seite: kein Verschieben, Meldung «passt auf keine Seite» (nicht drin: Tabellen teilen).
- Tests `test-ho-umbruch.js`: Planung aus erfundenen Messungen (1 Block wandert, neue Seite nötig, Schluss-Blöcke bleiben unten, Überschrift wandert mit); Quelle nach `wende` enthält neue Seite mit `id` Familie+nächster Buchstabe und «Fortsetzung»; Nummern korrekt.
- [ ] Browser (Leitung): Kopie LS 2.08: Absatz auf Seite 13 dreimal so lang → wie Messung 3 (38 Seiten, 0 Überlauf, Verweise nachgeführt); ⌘Z stellt Quelle exakt wieder her (`cmp`).
- Bauart C: Rahmen meldet `ueber`, die Seite bekommt im Werkzeug eine rote Markierung und Liste «Seite n läuft über».

---

## Etappe 6: PDF mit Feldern (Mac-App)

### Task 6.1: Felder schreiben `35h-ho-felder.js` (Sonnet)

**Interfaces:**
```
LW.hoFelder.messeImRahmen   // Teil der Bruecke: liefert 'messung' (Seiten relativ zur Seite, px)
LW.hoFelder.setze(pdfBytes: Uint8Array, messung) -> Promise<Uint8Array>
```
**Regeln (wie Studio, gelesen):** Felder = `[data-feld]`; fehlt `data-feld` (z. B. `ls105-built.html`: 74 `textarea`, 0 `data-feld`), dann alle `textarea`, `input[type=checkbox|radio]` innerhalb der Seiten mit Namen `<seiten-id oder pN>-fNN`. `textarea` → Textfeld mehrzeilig, Rechteck eingerückt 3 pt links/rechts, 2 pt oben/unten, Schrift Helvetica 10 pt schwarz, ohne Rahmen und Hintergrund; `checkbox` → Kästchen (Aussehen Ein: zwei Linien 0,2–0,8, 1,3 pt; Aus leer); `radio` → Gruppe `gruppe_<data-gruppe|name>`, Optionsname ASCII-bereinigt, keine Vorauswahl. px × 0,75 = pt; `y_pdf = Seitenhöhe − (y + h)`; Seite n = n-tes Seitenelement. `NeedAppearances true`, `/Tabs /R`, Reihenfolge je Seite: Zeilen (Mitten näher als halbe Feldhöhe), dann links nach rechts. Stimmt die PDF-Seitenzahl nicht mit der Zahl der Seitenelemente überein: keine Felder setzen, Meldung.

- Tests `test-ho-felder.js` in Node mit `lib/pdf-lib.min.js` (aus `original/lib`) und einem kleinen PDF aus pdf-lib selbst: Feldanzahl, Namen, Rechtecke (auf 0,01 pt), Typen, `NeedAppearances`, `/Tabs /R`, Reihenfolge.

### Task 6.2: Chrome-Druck `35i-ho-pdf.js` (Sonnet)

```
LW.hoPdf.chromePfad() -> Promise<string | null>     // /Applications/Google Chrome.app, ~/Applications/…, Chromium, Microsoft Edge
LW.hoPdf.erzeuge(doc) -> Promise<{ pfad }>           // Quelle ohne Kennungen in Arbeitsdatei (Ausgabe/.arbeit/<id>.html, mit <base href> auf den Ordner des Originals, falls pfad bekannt),
                                                     // Chrome --headless=new --no-pdf-header-footer --virtual-time-budget=10000 --user-data-dir=<arbeit>/profil --print-to-pdf,
                                                     // Felder (6.1), Speichern über App.speichereDatei(titel + '.pdf') (fragt vor dem Ersetzen)
```
- Ohne App: Knopf zeigt «PDF mit Feldern gibt es in der installierten App» + «HTML herunterladen».
- Tests mit Attrappe `childProcess.exec`: richtiger Befehl, Pfad mit Leerzeichen sicher in Anführungszeichen, Timeout-Meldung.

**Gate 6 (David, Mac-App):** Modelllektion und LS 2.08 → PDF: Seitenzahl wie Chrome-Original (Leitung prüft `pdfinfo`), Felder in Vorschau/Acrobat ausfüllbar (David), Tab-Reihenfolge (David), Bildvergleich Seite 1–3 mit dem Chrome-PDF des Originals (Leitung, Abweichung 0 erwartet ausser Feldern).

---

## Etappe 7: Import-Dialog, Abschluss, Abnahme

### Task 7.1: Dialog (Leitung, nach D2/D3)

**Files:** `src/js/48-import-html.js:718-745`.
- Immer Dialog bei HTML. Knöpfe: «Original bearbeiten» (haupt, neu → `LW.hoOriginal.ausText`), bei Lernpfad zusätzlich «Bearbeitbar übernehmen», «Frei gestalten»; immer «In Bausteine umwandeln», «Abbrechen». «Original 1:1» nach D3 weg.
- Test-Erweiterung für den Dialog in einem bestehenden Browsertest oder neu `werkzeuge/q01/browser-ho.js` (Leitung, Playwright nur ein Prüfer).

### Task 7.2: Gesamtprüfung (Leitung + Sonnet-Gegenlesung)

- [ ] `sh werkzeuge/q01/alle-tests.sh` GRÜN.
- [ ] Sonnet liest alle neuen Module gegen (Sicherheit der Botschaften, keine Quelle-Änderung ausser über `LW.hoQuelle`, Fehlerfälle), Leitung prüft jeden Befund.
- [ ] Echte Dateien lokal (Kopien): Modelllektion, LS 2.06, LS 2.08, `ls105-built.html`, eine Lernzielkette (C), eine Zusammenfassung (E), eine F-Datei: öffnen, unverändert speichern = byte-gleich; eine Änderung = nur diese Bytes; Ansicht vs. Chrome pixelgleich (Seiten 1–3).
- [ ] `STAND.md`-Eintrag, Belegt aufheben, Commit, Push Zweig (nach D6), Pull Request.
- [ ] **Abnahme David** (Prüfliste `aenderungen/html-original/PRUEFLISTE-DAVID.md`), danach Hochladen ins Artifact fa05d02c nur auf Davids Ja (neue Version fragt in der Mac-App einmal neu nach dem vollen Zugriff).

## Subagenten-Einsatz

| Wer | Was |
|---|---|
| Haiku | 0.4 Zeichensatz-Inventar; Listen (Seiten-Ids, Verweise) für Prüfungen; Musterdateien nach Vorgabe abschreiben |
| Sonnet | 0.1, 0.3, 1.1, 2.1, 2.2, 3.1, 4.1, 5.1, 6.1, 6.2 (je ein Agent, je eigene Dateien); Gegenlesung 7.2 |
| Leitung | Einbinden in gemeinsame Dateien (16-rahmen, 41, 48, REIHENFOLGE), alle Browserprüfungen, echte Dateien, Nachprüfen jedes Agenten-Ergebnisses, Gates mit David |
| David | Entscheide D1–D6, Proben in der Mac-App (0.3, Gate 3, Gate 6), Abnahme |

Gleichzeitig möglich nach Etappe 1: 2.1 ∥ 6.1 ∥ 5.1 (Planungslogik) – getrennte Dateien. 2.2 braucht 2.1. 3.1 braucht 2.2. 4.1 braucht 2.2. 6.2 braucht 6.1 und 3.1.

## Risiken (vermutet, mit Gegenmassnahme)

| Risiko | Gegenmassnahme |
|---|---|
| Skript einer Datei verändert Text (z. B. Silbentrennung) → Textliste passt nicht | Fallback `ersetzeInnen`; Test mit Probe, die Text per Skript ändert |
| Browser fügt beim Tippen `<br>`/`<div>` ein | Aufbau anders → `ersetzeInnen` nur dieses Elements; Bytes ausserhalb bleiben gleich |
| Grosse Dateien (5,3 MB) langsam beim Neu-Rechnen | Neu rechnen nur bei Bauart B und nur bei «fertig»; Messung in 1.1 Step 5 |
| Messung (Bildschirm) und Druck (Chrome) weichen ab | wie Studio: Seite = 210×297 mm; Seitenzahl-Prüfung vor dem Setzen der Felder |
| Chrome fehlt oder anderer Pfad | `chromePfad` sucht 4 Orte, sonst klare Meldung |
| Mitarbeiter ändern gleichzeitig `16-rahmen.js` oder `48-import-html.js` | Belegt-Eintrag vor dem Ändern; Einbinden erst kurz vor Gate, nach `git pull` |

---

## Für die unabhängige Kontrolle (Stand 02.12.2026, ehrlich gekennzeichnet)

**Belege liegen daneben:** Ordner `Bauplan-HTML-Original-2026-12-02-Belege/`
- `probe-dreamweaver-prinzip/vorlage.html` – erste Probe (Artifact af41421b); `__B64__` wurde beim Veröffentlichen durch die Modelllektion ersetzt.
- `m1-macapp-probe/index.html` – Mac-App-Probe (Artifact 8cf47c89); Ergebnisse von David am 02.12. gemeldet, Dateien in `~/Mac-App-Probe-Claude` von der Leitung nachgeprüft.
- `m2-bytegenau/` – Skripte von Messung 2 (Sonnet) und `gegenprobe-leitung.mjs` (Leitung). Die Kopien von Davids Dossiers sind nicht dabei; Originalpfade unten.
- `m3-umbruch/` – Skripte, Ergebnis-JSON und Bilder von Messung 3 (Sonnet). Ordner `old*` wurden nicht übernommen (verworfene Läufe).
- `kern-probe/` – der Kern-Code aus Task 1.1 und sein Test, so wie im Plan, von der Leitung ausgeführt: 22/22 grün; `echt.js` auf drei echten Dossiers (Ergebnis unten).
- `uebersicht-wege/index.html` – Übersicht «HTML bearbeitbar machen» (Artifact eba58d91).

**Was gemessen ist (selbst gesehen oder ausgeführt):**
- Probe-Artifact: Skript läuft, 27 Seiten, Klick/Text/Neu rechnen (David sah es selbst).
- Dreamweaver 2021: Modelllektion 1:1, Text auf Skript-Seite geändert, gespeichert; `diff` gegen Original: nur Wort + ein Zeilenumbruch.
- Acrobat: HTML-Umwandlung lokal scheitert («Ungültige Serverantwort»).
- Messung 2 Gegenprobe (Leitung): 13 Bytes ersetzt durch 9, Rest gleich.
- Messung 1 (Davids Mac): alle 7 Zeilen ja; Leitung: Kopie = Original (`cmp`), PDF 27 Seiten A4 mit AcroForm (`pdfinfo`), Seite 2 als Bild angesehen.
- Kern-Code Task 1.1: 22/22; Modelllektion (92 041 B, 1651 Elemente, 14 ms), LS 2.08 (1 553 210 B, 2917, 31 ms), `ls105-built.html` (5 401 662 B, 17 933, 84 ms): Stempel umkehrbar = true, eine Änderung = nur deren Bytes.

**Was nur gelesen ist (Code/Dateien, nicht ausgeführt):**
- Integrationsstellen im Lernwerkzeug (`origin/main` 90ad087): Bericht eines Sonnet-Helfers; von der Leitung nachgelesen: `16-rahmen.js:292`, `48-import-html.js:718-745`, `04-ablage.js:5`, `35-htmldossier.js` ganz, `00-kern.js:713-740`, `pruefen.sh`, `bauen.py` (lib-neu).
- Feldregeln des Studios: Bericht eines Sonnet-Helfers; von der Leitung nachgelesen: `schreiben.py:35-36,71-74`, `kette.py:44-46,221-235,329`. Nicht nachgelesen: `auswahl.py` (Radio-Aussehen), `pruefungen.py` (Tab-Reihenfolge).
- Desktop-Schnittstelle (fs, childProcess, shell, kein Dateidialog): Dokumentation `describe_capabilities desktop`.
- Craft Anything: Werkzeuggruppen `build`, `application` (Beschreibungen), Projekt `adobe-dreamweaver-2021/craft.json`.

**Was vermutet ist (nicht geprüft):**
- Rahmen mit Skript läuft im echten Lernwerkzeug wie im Probe-Artifact (Task 0.2 prüft es).
- `osascript choose file` funktioniert aus der Mac-App; Mac-App liest 5,3 MB am Stück (Task 0.3).
- parse5 lässt sich mit esbuild zu einer Datei bündeln, die im Artefakt lädt (Task 0.1).
- Inventar der Bauarten: grep-Zählung eines Haiku-Helfers; Zahlen nicht einzeln nachgezählt. BOM/charset nur an 2 Dateien selbst geprüft.
- Zeitschätzung 12–20 Stunden und Agentenzahl: Schätzung, nicht gemessen.
- Umbruch: nur für Lernpfad-Bauart und nur Textblöcke gemessen (LS 2.08); Felder beim Verschieben, Tabellen, mehrspaltige Bausteine ungeprüft.

**Bekannte Lücken dieses Plans:**
1. **Craft Anything fehlt in der Verteilung oben.** Es baut nachweislich (Dreamweaver-Nachbau, Werkzeuggruppe «Building»). Vorschlag nach Davids Korrektur vom 02.12.: Craft Anything für Etappe 2/4 (Live-Ansicht und Eigenschaften nach dem Vorbild Dreamweaver). Ungeprüft: ob es direkt im Lernwerkzeug-Repo (Modulstil `src/js`, Repo-Regeln) arbeiten kann oder nur in einem eigenen `app/`-Projekt. Ein Probelauf ist vorgeschlagen, nicht gemacht.
2. **Opus A und B:** im Plan vorgeschlagen für Etappe 6 (A) und Etappe 5 (B). Ob sie verfügbar sind, ist nicht geprüft (auf diesem Mac keine Sitzung mit diesem Namen).
3. Für die Etappen 2–7 sind Schnittstellen, Botschaften und Tests festgelegt, der Code ist nicht ausgeschrieben (nur Etappe 1 vollständig und getestet).
4. PDF-Lesezeichen (`data-lz`), Tabellen teilen, Umbruch für Bauart C, PDF ohne Mac-App: bewusst «nicht drin»; David hat das noch nicht bestätigt.
5. Entscheide D1–D6 sind offen.

**Originaldateien für Nachmessungen (nur lesen):**
- `~/Desktop/BFS/C Material nach LS/Lernpfad Dossier/Modelllektion Merkmal 9/Modelllektion_Merkmal9_Planung.html`
- `~/Desktop/BFS/C Material nach LS/Lernpfad Dossier/LS 2.08/lernpfad-ls208-dossier.html`
- `~/Desktop/BFS/C Material nach LS/Lernpfad Dossier/_test/G/ls105-built.html`
- Lernwerkzeug: Repo `davidbasic91-coder/lernwerkzeug`, Stand `origin/main` 90ad087.
