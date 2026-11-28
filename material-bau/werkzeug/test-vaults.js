/* test-vaults.js: prüft die Logik von src/js/31-vault-suche.js (drei Vaults) gegen einen Nachbau von desktop.fs auf Testordnern.
   Aufruf: node material-bau/werkzeug/test-vaults.js [Testordner]
   Standard-Testordner: das Scratchpad der Sitzung (…/scratchpad/vault-test). Der Nachbau lässt Schreiben nur in «Daten/» zu und merkt sich jeden Schreibversuch.
   Zum Schluss werden die ECHTEN Vaults nur gelesen (ohne Speichern), falls es sie gibt. Der Oberflächenteil läuft gegen ein kleines DOM aus Attrappen, nicht im Browser. */
'use strict';
var fsr = require('fs'), path = require('path'), vm = require('vm'), os = require('os'), crypto = require('crypto');
var QUELLE = path.join(__dirname, '..', '..', 'src', 'js', '31-vault-suche.js');
var ROOT = process.argv[2] || '/private/tmp/claude-501/-Users-davidbasic-Desktop-Basic-Skills-Studio-Umzug/634c49d0-f7bd-4d97-9808-ee6f45ead3a2/scratchpad/vault-test';
var HOME = path.join(ROOT, 'home'), DATEN = path.join(ROOT, 'daten-app');
var ok = 0, schlecht = 0;
function pruefe(was, bed, extra) { if (bed) { ok++; console.log('  ok   ' + was); } else { schlecht++; console.log('  FEHL ' + was + (extra !== undefined ? '  -> ' + JSON.stringify(extra) : '')); } }
function warte(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

/* ---------- Testvaults bauen ---------- */
function schreibe(rel, text) { var p = path.join(HOME, rel); fsr.mkdirSync(path.dirname(p), { recursive: true }); fsr.writeFileSync(p, text); }
function baue() {
  fsr.rmSync(ROOT, { recursive: true, force: true });
  fsr.mkdirSync(DATEN, { recursive: true });
  var B = 'Desktop/BFS/';
  ['BFS', 'Didaktik', 'BKU1'].forEach(function (v) { schreibe(B + v + '/.obsidian/app.json', '{}'); });
  schreibe(B + 'BFS/Lernsituationen/LS 1.05 Gedächtnis.md', '---\ntags: [lernen, gedaechtnis]\nfach: Psychologie\n---\n# LS 1.05 Gedächtnis\n\nEinleitung zum **Gedächtnis** der Kinder.\n\n## Arbeitsgedächtnis\n\nDas Arbeitsgedächtnis hält Inhalte kurz fest:\n\n- erstens **Sprache**\n- zweitens [[Aufmerksamkeit]]\n  - verschachtelt\n1. eins\n2. zwei\n\n> [!note] Merke\n> Wiederholen hilft.\n\n| Typ | Dauer |\n|---|---|\n| Kurz | Sekunden |\n\nEin <script>alert(1)</script> Tag & mehr.\n\n## Langzeitgedächtnis\n\nHier steht Lernen über Jahre.\n');
  schreibe(B + 'BFS/Lernsituationen/Bindung.md', '# Bindung\n\nBindung ist wichtig. Gedächtnis kommt hier nicht vor.\n');
  schreibe(B + 'BFS/.trash/Alt.md', '# Alt\n\nGedächtnis versteckt\n');
  schreibe(B + 'BFS/Bild.png', 'x');
  schreibe(B + 'Didaktik/Methoden/Gruppenpuzzle.md', '---\ntags:\n  - methode\n---\n# Gruppenpuzzle\n\nEine Methode für kooperatives Lernen. Das Gedächtnis profitiert.\n\n## Ablauf\n\nErst Expertengruppen, dann Stammgruppen.\n');
  schreibe(B + 'Didaktik/Haupt.md', 'Nur Text ohne Überschrift zur Didaktik.\n');
  schreibe(B + 'BKU1/Aufgaben/Aufgabe Gedächtnis.md', '# Aufgabe Gedächtnis\n\nBeschreibe das Gedächtnis in drei Sätzen.\n');
  fsr.mkdirSync(path.join(ROOT, 'ausserhalb'), { recursive: true });
  fsr.writeFileSync(path.join(ROOT, 'ausserhalb', 'geheim.md'), '# Geheim\n\nGedächtnis ausserhalb\n');
  fsr.symlinkSync(path.join(ROOT, 'ausserhalb', 'geheim.md'), path.join(HOME, B + 'BFS/Link.md'));
  fsr.symlinkSync(path.join(ROOT, 'ausserhalb'), path.join(HOME, B + 'BFS/LinkOrdner'));
}
function schnappschuss(dir) {   // Pfad -> Hash aller Dateien unter dir (ohne Verknüpfungen zu folgen)
  var aus = {};
  (function geh(d) { fsr.readdirSync(d, { withFileTypes: true }).forEach(function (e) {
    var p = path.join(d, e.name);
    if (e.isSymbolicLink()) aus[p] = 'link:' + fsr.readlinkSync(p);
    else if (e.isDirectory()) { aus[p] = 'dir'; geh(p); } else aus[p] = crypto.createHash('md5').update(fsr.readFileSync(p)).digest('hex');
  }); })(dir);
  return aus;
}

/* ---------- Nachbau von desktop.fs ---------- */
function nachbauFs(home, schreibErlaubt, protokoll) {
  function echt(p) { if (p.slice(0, 2) === '~/') return path.join(home, p.slice(2)); return p; }
  function st(s) { return { isFile: s.isFile(), isDirectory: s.isDirectory(), isSymbolicLink: s.isSymbolicLink(), size: s.size, mtimeMs: s.mtimeMs }; }
  function kopf(p) { var e = echt(p); return e; }
  function darf(p) { var e = echt(p); return schreibErlaubt.some(function (d) { return e.indexOf(d + path.sep) === 0 || e === d; }); }
  function sperre(name, p) { protokoll.push({ wie: name, pfad: echt(p) }); if (!darf(p)) { var e = new Error('EPERM: Schreiben nicht erlaubt: ' + p); e.code = 'EPERM'; throw e; } }
  return {
    stat: async function (p) { return st(fsr.statSync(kopf(p))); },
    lstat: async function (p) { return st(fsr.lstatSync(kopf(p))); },
    readdir: async function (p) { return fsr.readdirSync(kopf(p), { withFileTypes: true }).map(function (e) { return { name: e.name, isDirectory: e.isDirectory(), isFile: e.isFile(), isSymbolicLink: e.isSymbolicLink() }; }); },
    readFile: async function (p, enc) { return fsr.readFileSync(kopf(p), enc || undefined); },
    realpath: async function (p) { return fsr.realpathSync(kopf(p)); },
    mkdir: async function (p, o) { sperre('mkdir', p); fsr.mkdirSync(echt(p), o); },
    writeFile: async function (p, t, enc) { sperre('writeFile', p); fsr.writeFileSync(echt(p), t, enc); },
    rename: async function (a, b) { sperre('rename', a); sperre('rename', b); fsr.renameSync(echt(a), echt(b)); },
    unlink: async function (p) { sperre('unlink', p); }, rm: async function (p) { sperre('rm', p); }
  };
}

/* ---------- Attrappe eines kleinen DOM ---------- */
function baueDom() {
  var wurzel = null, aktiv = null;
  function Textknoten(t) { this.nodeType = 3; this.textContent = t; this.parent = null; }
  function Knoten(tag) { this.nodeType = 1; this.tagName = tag.toUpperCase(); this.kinder = []; this.attrs = {}; this.hoerer = {}; this.style = {}; this.hidden = false; this.disabled = false; this.parent = null; this.className = ''; this.value = ''; var self = this; this.classList = { add: function () { Array.prototype.forEach.call(arguments, function (c) { if (self.className.split(' ').indexOf(c) < 0) self.className = (self.className + ' ' + c).trim(); }); } }; }
  Knoten.prototype = {
    get children() { return this.kinder.filter(function (k) { return k.nodeType === 1; }); },
    get lastChild() { return this.kinder[this.kinder.length - 1] || null; },
    get isConnected() { var n = this; while (n) { if (n === wurzel) return true; n = n.parent; } return false; },
    get textContent() { return this.kinder.map(function (k) { return k.textContent; }).join(''); },
    set textContent(t) { this.kinder.forEach(function (k) { k.parent = null; }); this.kinder = t ? [new Textknoten(String(t))] : []; if (this.kinder[0]) this.kinder[0].parent = this; },
    appendChild: function (c) { c.parent = this; this.kinder.push(c); return c; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'value') this.value = String(v); },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    removeAttribute: function (k) { delete this.attrs[k]; },
    addEventListener: function (n, f) { (this.hoerer[n] = this.hoerer[n] || []).push(f); },
    focus: function () { aktiv = this; }, scrollIntoView: function () {}, remove: function () {}
  };
  var doc = { createElement: function (t) { return new Knoten(t); }, createTextNode: function (t) { return new Textknoten(String(t)); },
    createElementNS: function (n, t) { return new Knoten(t); }, getElementById: function (id) { var f = null; (function geh(n) { if (n.attrs && n.attrs.id === id) f = n; (n.kinder || []).forEach(geh); })(wurzel || { kinder: [] }); return f; },
    body: new Knoten('body'), head: new Knoten('head'), get activeElement() { return aktiv; } };
  function alle(n, f, aus) { aus = aus || []; if (n.nodeType === 1 && f(n)) aus.push(n); (n.kinder || []).forEach(function (k) { alle(k, f, aus); }); return aus; }
  function klick(n) { (n.hoerer.click || []).forEach(function (f) { f({ preventDefault: function () {} }); }); }
  function tippe(n, text) { n.value = text; (n.hoerer.input || []).forEach(function (f) { f({}); }); }
  return { document: doc, setzeWurzel: function (n) { wurzel = n; }, alle: alle, klick: klick, tippe: tippe, Knoten: Knoten };
}

/* ---------- Modul in frischem Kontext laden ---------- */
function lade(opt) {
  var dom = baueDom(), merk = opt.merk || {}, aufrufe = { toast: [], einfuegen: [], panel: [], ansicht: [], panelNeu: 0 }, befehle = {};
  var protokoll = opt.protokoll || [];
  var fs = opt.ohneZugang ? null : nachbauFs(opt.home || HOME, opt.schreiben || [DATEN], protokoll);
  var win = { document: dom.document, navigator: {}, console: console, setTimeout: setTimeout, clearTimeout: clearTimeout, Promise: Promise };
  win.window = win; win.document = dom.document; win.navigator = { clipboard: { writeText: function (t) { aufrufe.zwischen = t; return Promise.resolve(); } } };
  function el(tag, a, kinder) {
    var e = dom.document.createElement(tag); a = a || {};
    Object.keys(a).forEach(function (k) { var v = a[k]; if (v == null || v === false) return;
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k === 'on') Object.keys(v).forEach(function (n) { e.addEventListener(n, v[n]); });
      else if (k === 'data') Object.keys(v).forEach(function (n) { e.setAttribute('data-' + n, v[n]); }); else if (k === 'style') { } else if (v === true) e.setAttribute(k, ''); else e.setAttribute(k, v); });
    (Array.isArray(kinder) ? kinder : kinder == null ? [] : [kinder]).forEach(function (c) { if (c == null || c === false) return; e.appendChild(typeof c === 'string' ? dom.document.createTextNode(c) : c); });
    return e;
  }
  var LW = win.LW = {
    ui: { el: el, sym: function (n) { return el('svg', { 'data-sym': n }); }, toast: function (t, art) { aufrufe.toast.push([art, t]); },
      knopf: function (text, art, aktion) { return el('button', { type: 'button', class: 'lw-knopf lw-knopf--' + art, on: { click: aktion } }, [text]); },
      leer: function (o) { return el('div', { class: 'lw-leer', text: o.text }); }, eingabe: function () { return Promise.resolve(opt.eingabe || null); }, fehler: function (was, e) { aufrufe.toast.push(['fehler', was + ': ' + e.message]); } },
    faehigkeit: function () { return Promise.resolve(opt.ohneZugang ? null : { fs: fs }); },
    ablage: { gemerkt: function (k, std) { return k in merk ? merk[k] : std; }, merke: function (k, v) { merk[k] = v; } },
    app: { ordner: { basis: DATEN }, recht: function () { return Promise.resolve(opt.recht !== false); } },
    esc: function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); },
    zustand: { doc: opt.doc === false ? null : { titel: 'T' }, ansicht: 'editor' }, gesperrt: function () { return ''; },
    befehl: function (id, d) { befehle[id] = d; }, zeigePanel: function (n) { aufrufe.panel.push(n); }, zeigeAnsicht: function (a) { aufrufe.ansicht.push(a); }, panelNeu: function () { aufrufe.panelNeu++; }
  };
  if (!opt.ohneEinfuegen) LW.einfuegenHtml = function (html, o) { aufrufe.einfuegen.push({ html: html, opt: o }); return true; };
  vm.createContext(win);
  vm.runInContext(fsr.readFileSync(QUELLE, 'utf8'), win, { filename: '31-vault-suche.js' });
  return { LW: LW, V: LW.vault, dom: dom, aufrufe: aufrufe, befehle: befehle, merk: merk, protokoll: protokoll };
}

async function haupt() {
  baue();
  var vorher = schnappschuss(HOME);

  console.log('A. Ohne Dateizugriff (Browser)');
  var a = lade({ ohneZugang: true });
  await a.V.bereit();
  pruefe('bereit() ist false', (await a.V.bereit()) === false);
  pruefe('grund() ist ein Satz', /installierten App/.test(a.V.grund()), a.V.grund());
  pruefe('suche() wirft nicht und ist leer', a.V.suche('gedächtnis').length === 0);
  var ziel = a.dom.document.createElement('div'); a.dom.setzeWurzel(ziel);
  a.LW.vaultPanel(ziel);
  pruefe('Reiter zeigt den Grund und sonst nichts', ziel.textContent === a.V.grund() && a.dom.alle(ziel, function (n) { return n.tagName === 'INPUT'; }).length === 0, ziel.textContent);
  pruefe('kein Toast, kein Fehler', a.aufrufe.toast.length === 0);
  await a.V.indexieren().then(function () { pruefe('indexieren ohne Zugang lehnt ab', false); }, function (e) { pruefe('indexieren ohne Zugang lehnt mit Satz ab', e.code === 'KEIN_ZUGANG' && /installierten App/.test(e.message), e.message); });
  a.befehle['vault.suche'].ausfuehren();
  pruefe('Befehl vault.suche öffnet den Reiter «vaults»', a.aufrufe.panel[0] === 'vaults', a.aufrufe.panel);
  pruefe('Befehl vault.suche ist immer aktiv (kein aktiv-Sperrsatz)', !a.befehle['vault.suche'].aktiv);

  console.log('B. Drei Vaults');
  var protokoll = [], b = lade({ protokoll: protokoll }), V = b.V;
  pruefe('bereit() ist true', (await V.bereit()) === true && V.grund() === '');
  var l = V.vaults();
  pruefe('drei Vaults mit Name und Pfad', l.length === 3 && l.map(function (x) { return x.name; }).join() === 'BFS,Didaktik,Aufgaben', l.map(function (x) { return x.name; }));
  pruefe('Standardpfade', l[0].ordner === '~/Desktop/BFS/BFS' && l[1].ordner === '~/Desktop/BFS/Didaktik' && l[2].ordner === '~/Desktop/BFS/BKU1', l.map(function (x) { return x.ordner; }));
  pruefe('Pfad änderbar und gemerkt (BFS behält Schlüssel vault-ordner)', V.setzeOrdner('~/Desktop/BFS/BFS/', 'bfs') === '~/Desktop/BFS/BFS' && b.merk['vault-ordner'] === '~/Desktop/BFS/BFS', b.merk);
  V.setzeOrdner('Desktop/BFS/Didaktik', 'didaktik');
  pruefe('Didaktik gemerkt unter eigenem Schlüssel', b.merk['vault-ordner-didaktik'] === '~/Desktop/BFS/Didaktik' && V.ordner('didaktik') === '~/Desktop/BFS/Didaktik');
  var w1 = false; try { V.setzeOrdner('~/a/../b', 'aufgaben'); } catch (e) { w1 = /\.\./.test(e.message); }
  var w2 = false; try { V.setzeOrdner('~/', 'aufgaben'); } catch (e) { w2 = true; }
  var w3 = false; try { V.setzeOrdner('~/x', 'gibtsnicht'); } catch (e) { w3 = /Vault/.test(e.message); }
  pruefe('«..», ganzer Home-Ordner und unbekannter Vault werden abgelehnt', w1 && w2 && w3);

  var fort = [];
  var r = await V.indexieren(function (f) { fort.push(f.vault + ':' + f.phase); }, { speichern: true });
  var s = V.stand(false);
  pruefe('alle drei gelesen: BFS 2, Didaktik 2, Aufgaben 1 Seiten', V.stand(false, 'bfs').dateien === 2 && V.stand(false, 'didaktik').dateien === 2 && V.stand(false, 'aufgaben').dateien === 1 && s.dateien === 5, [V.stand(false, 'bfs').dateien, V.stand(false, 'didaktik').dateien, V.stand(false, 'aufgaben').dateien]);
  pruefe('Ergebnis: neu 5, keine Fehler, je Vault ein Ergebnis', r.neu === 5 && r.fehler.length === 0 && Object.keys(r.vaults).length === 3 && r.fehlerVaults.length === 0, r);
  pruefe('versteckt (.trash), Verknüpfungen (Datei und Ordner) und Nicht-md übersprungen', V.suche('versteckt').length === 0 && V.suche('ausserhalb').length === 0 && r.uebersprungen.verknuepfung >= 2 && r.uebersprungen.andere >= 1, r.uebersprungen);
  pruefe('Fortschritt meldet jeden Vault', ['bfs:fertig', 'didaktik:fertig', 'aufgaben:fertig'].every(function (x) { return fort.indexOf(x) >= 0; }), fort);
  pruefe('Index je Vault in eigener Datei (vault-index.json, -didaktik, -aufgaben)', ['vault-index.json', 'vault-index-didaktik.json', 'vault-index-aufgaben.json'].every(function (f) { return fsr.existsSync(path.join(DATEN, 'Daten', f)); }), fsr.existsSync(path.join(DATEN, 'Daten')) && fsr.readdirSync(path.join(DATEN, 'Daten')));

  var alle = V.suche('gedaechtnis'), nurDid = V.suche('gedächtnis', { vault: 'didaktik' }), nurBfs = V.suche('Gedächtnis', { vault: 'bfs' });
  pruefe('Suche in allen: Treffer aus allen drei Vaults, Umlaut egal', ['bfs', 'didaktik', 'aufgaben'].every(function (id) { return alle.some(function (t) { return t.vault === id; }); }), alle.map(function (t) { return t.vault + '/' + t.titel; }));
  pruefe('Suche in einem: nur dieser Vault', nurDid.length > 0 && nurDid.every(function (t) { return t.vault === 'didaktik' && t.vaultName === 'Didaktik'; }) && nurBfs.every(function (t) { return t.vault === 'bfs'; }));
  pruefe('Treffer tragen Ordner, Ausschnitt, Fundstelle', nurBfs[0].ordner === 'Lernsituationen' && nurBfs[0].ausschnitt.length > 0 && !!nurBfs[0].fundort, nurBfs[0]);
  pruefe('Titeltreffer zuerst', alle[0].titel.indexOf('Gedächtnis') >= 0);
  pruefe('UND-Suche und Phrase', V.suche('gedächtnis bindung').length === 1 && V.suche('"kooperatives lernen"').length === 1 && V.suche('"lernen kooperatives"').length === 0);
  pruefe('Suche in unbekanntem Vault gibt nichts (wirft nicht)', V.suche('gedächtnis', { vault: 'x' }).length === 0);

  protokoll.length = 0;
  var r2 = await V.indexieren(null, { speichern: true });
  pruefe('zweiter Lauf: alles unverändert, nichts geschrieben', r2.unveraendert === 5 && r2.neu === 0 && r2.geaendert === 0 && protokoll.length === 0, [r2.unveraendert, r2.neu, protokoll]);
  schreibe('Desktop/BFS/Didaktik/Neu.md', '# Neu\n\nFrisch\n');
  var r3 = await V.indexieren(null, { speichern: true, vault: 'didaktik' });
  pruefe('Einzel-Lauf: nur Didaktik, 1 neu, nur Didaktik-Index geschrieben', r3.neu === 1 && V.stand(false, 'didaktik').dateien === 3 && protokoll.length > 0 && protokoll.every(function (p) { return p.wie === 'mkdir' || /vault-index-didaktik\.json/.test(p.pfad); }), protokoll);
  fsr.unlinkSync(path.join(HOME, 'Desktop/BFS/Didaktik/Neu.md'));
  var r4 = await V.indexieren(null, { vault: 'alle', speichern: true });
  pruefe('gelöschte Datei fällt aus dem Index', r4.entfernt === 1 && V.stand(false, 'didaktik').dateien === 2, r4.entfernt);

  var c = lade({ merk: b.merk });
  await c.V.bereit();
  var geladen = await c.V.ladeIndex();
  pruefe('Index aus den Dateien geladen, ohne Vault zu lesen', geladen === true && c.V.stand(false).dateien === 5 && c.V.suche('gruppenpuzzle').length === 1);
  var d = lade({ merk: { 'vault-ordner': '~/Desktop/BFS/Andere' } });
  await d.V.bereit();
  pruefe('Index mit anderem Ordner wird nicht geladen', (await d.V.ladeIndex('bfs')) === false);

  console.log('C. Lesen nur in den Vault-Ordnern');
  var f = await V.lese('~/Desktop/BFS/BFS/Lernsituationen/Bindung.md');
  pruefe('lese() im Vault geht, trägt Vault-Id', f.vault === 'bfs' && /Bindung ist wichtig/.test(f.text) && f.rel === 'Lernsituationen/Bindung.md', f);
  var g = await V.lese('~/Desktop/BFS/BKU1/Aufgaben/Aufgabe Gedächtnis.md');
  pruefe('lese() im dritten Vault geht', g.vault === 'aufgaben');
  async function abgelehnt(p) { try { await V.lese(p); return false; } catch (e) { return true; } }
  pruefe('abgelehnt: «..», fremder Ordner, versteckt, keine .md, Verknüpfung', (await abgelehnt('~/Desktop/BFS/BFS/../Didaktik/Haupt.md')) && (await abgelehnt(ROOT + '/ausserhalb/geheim.md')) && (await abgelehnt('~/Desktop/BFS/BFS/.trash/Alt.md')) && (await abgelehnt('~/Desktop/BFS/BFS/Bild.png')) && (await abgelehnt('~/Desktop/BFS/BFS/Link.md')));

  console.log('D. Markdown zu einfachem Text');
  var m = V.mdZuHtml('# Titel\n\nText mit **fett** und *kursiv* und [[Seite|Name]].\n\n- eins\n  - unter\n- [ ] offen\n- [x] fertig\n1. a\n2. b\n\n> [!note] Merke\n> Zitat\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n<script>x</script> & Co\n```\ncode zeile\n```\n---\nEnde');
  console.log('       ' + m.html.replace(/<\/p>/g, '</p>\n       ').trim());
  pruefe('Überschrift wird fetter Absatz', m.html.indexOf('<p><strong>Titel</strong></p>') === 0);
  pruefe('fett, kursiv, Wikilink-Alias', m.html.indexOf('<strong>fett</strong>') > 0 && m.html.indexOf('<em>kursiv</em>') > 0 && m.html.indexOf('und Name.') > 0);
  pruefe('Aufzählung mit • , – , ☐ , ☑ ; Nummern', ['<p>• eins</p>', '<p>– unter</p>', '<p>☐ offen</p>', '<p>☑ fertig</p>', '<p>1. a</p>', '<p>2. b</p>'].every(function (x) { return m.html.indexOf(x) >= 0; }));
  pruefe('Callout ohne Marker, Tabelle mit « · », ohne Trennzeile', m.html.indexOf('<p>Merke Zitat</p>') >= 0 || m.html.indexOf('<p>Zitat</p>') >= 0, m.html);
  pruefe('Tabelle', m.html.indexOf('<p>A · B</p>') >= 0 && m.html.indexOf('<p>1 · 2</p>') >= 0 && m.html.indexOf('---') < 0);
  pruefe('HTML wird maskiert', m.html.indexOf('<script>') < 0 && m.html.indexOf('&lt;script&gt;') >= 0 && m.html.indexOf('&amp; Co') >= 0);
  pruefe('nur erlaubte Tags (p, strong, em)', (m.html.match(/<\/?([a-z]+)/g) || []).every(function (t) { return /^<\/?(p|strong|em)$/.test(t); }));
  pruefe('Klartext ohne unsere Tags, Eingegebenes bleibt Text', m.text.indexOf('<strong>') < 0 && m.text.indexOf('<p>') < 0 && m.text.indexOf('fett') > 0 && m.text.indexOf('<script>x</script> & Co') >= 0, m.text);
  pruefe('leere Eingabe gibt leeres HTML', V.mdZuHtml('').html === '' && V.mdZuHtml('   \n\n').html === '');

  console.log('E. Einfügen');
  var t = V.suche('arbeitsgedächtnis', { vault: 'bfs' })[0];
  pruefe('Treffer im Abschnitt «Arbeitsgedächtnis»', !!t && t.abschnitt === 'Arbeitsgedächtnis', t && t.abschnitt);
  var inh = await V.inhalt(t, 'abschnitt');
  pruefe('inhalt() liest die Datei (fett bleibt)', inh.ausDatei === true && /\*\*Sprache\*\*/.test(inh.md) && /^## Arbeitsgedächtnis/.test(inh.md), inh.md.slice(0, 80));
  var ganz = await V.inhalt(t, 'notiz');
  pruefe('ganze Notiz enthält alle Abschnitte', /Langzeitgedächtnis/.test(ganz.md) && /Einleitung/.test(ganz.md) && ganz.md.indexOf('# LS 1.05 Gedächtnis') === 0);
  var res = await V.einfuegen(t, 'abschnitt');
  var e1 = b.aufrufe.einfuegen[b.aufrufe.einfuegen.length - 1];
  pruefe('einfuegen() ruft LW.einfuegenHtml mit Absätzen, vorlage standard', res === 'eingefuegt' && e1.opt.vorlage === 'standard' && /<p><strong>Arbeitsgedächtnis<\/strong><\/p>/.test(e1.html) && /<p>• erstens <strong>Sprache<\/strong><\/p>/.test(e1.html) && e1.html.indexOf('blockquote') < 0, e1);
  var res2 = await V.zitatEinfuegen(t);
  var e2 = b.aufrufe.einfuegen[b.aufrufe.einfuegen.length - 1];
  pruefe('Zitat bleibt wie bisher (blockquote, vorlage zitat, Quelle mit Vault-Name)', res2 === 'eingefuegt' && e2.opt.vorlage === 'zitat' && /<blockquote>/.test(e2.html) && /BFS: Lernsituationen/.test(e2.opt.quelle), e2.opt);
  var ohne = lade({ merk: b.merk, ohneEinfuegen: true }); await ohne.V.bereit(); await ohne.V.indexieren(null, {});
  var t2 = ohne.V.suche('arbeitsgedächtnis')[0], rk = await ohne.V.einfuegen(t2, 'abschnitt');
  pruefe('ohne Einfüge-Schnittstelle: Zwischenablage', rk === 'kopiert' && /Sprache/.test(ohne.aufrufe.zwischen || ''));
  fsr.renameSync(path.join(HOME, 'Desktop/BFS/BFS/Lernsituationen/Bindung.md'), path.join(HOME, 'Desktop/BFS/BFS/Lernsituationen/Bindung.weg'));
  var tb = V.suche('bindung', { vault: 'bfs' })[0], ib = await V.inhalt(tb, 'abschnitt');
  pruefe('Datei weg: inhalt() fällt auf den Index zurück', ib && ib.ausDatei === false && /Bindung ist wichtig/.test(ib.md));
  fsr.renameSync(path.join(HOME, 'Desktop/BFS/BFS/Lernsituationen/Bindung.weg'), path.join(HOME, 'Desktop/BFS/BFS/Lernsituationen/Bindung.md'));

  console.log('F. Reiter «Vaults» (Attrappen-DOM)');
  var p = lade({ merk: {} }); await p.V.bereit();
  var zl = p.dom.document.createElement('div'); p.dom.setzeWurzel(zl);
  p.LW.vaultPanel(zl);
  await warte(400);
  function finde(klasse) { return p.dom.alle(zl, function (n) { return (' ' + n.className + ' ').indexOf(' ' + klasse + ' ') >= 0; }); }
  var pillen = finde('lw-vp-pille').filter(function (n) { return n.getAttribute('data-vault'); });
  pruefe('vier Pillen BFS, Didaktik, Aufgaben, Alle; «Alle» gewählt', pillen.map(function (n) { return n.textContent; }).join() === 'BFS,Didaktik,Aufgaben,Alle' && pillen[3].getAttribute('aria-pressed') === 'true');
  pruefe('Status: Seiten im Index', /5 Seiten/.test(finde('lw-vp-stand')[0].textContent), finde('lw-vp-stand')[0].textContent);
  var feld = zl.kinder[0].kinder[1];
  p.dom.tippe(feld, 'gedächtnis'); await warte(250);
  var eintraege = finde('lw-vp-eintrag');
  pruefe('Treffer erscheinen (Titel, Vault · Ordner, Fundstelle)', eintraege.length >= 4 && /BFS · Lernsituationen/.test(eintraege[0].textContent + eintraege[1].textContent + eintraege[2].textContent) && /Fundstelle/.test(eintraege[0].textContent), eintraege.length);
  pruefe('erster Treffer ist gewählt, Vorschau gefüllt', eintraege[0].getAttribute('aria-selected') === 'true' && finde('lw-vp-text').length === 1 && finde('lw-vp-titel').length === 1);
  p.dom.klick(pillen[1]);
  eintraege = finde('lw-vp-eintrag');
  pruefe('Pille «Didaktik»: nur Didaktik-Treffer, gemerkt', eintraege.length === 1 && /Gruppenpuzzle/.test(eintraege[0].textContent) && p.merk['vault-wahl'] === 'didaktik' && pillen[1].getAttribute('aria-pressed') === 'true' && pillen[3].getAttribute('aria-pressed') === 'false', p.merk);
  var knE = finde('lw-vp-knopf').filter(function (n) { return /Schreibmarke/.test(n.textContent); })[0], knZ = finde('lw-vp-knopf').filter(function (n) { return /Zitat/.test(n.textContent); })[0];
  p.dom.klick(knE); await warte(100);
  pruefe('«An der Schreibmarke einfügen» fügt Text ein', p.aufrufe.einfuegen.length === 1 && p.aufrufe.einfuegen[0].opt.vorlage === 'standard' && /Gruppenpuzzle/.test(p.aufrufe.einfuegen[0].html));
  p.dom.klick(knZ); await warte(50);
  pruefe('«Als Zitat einfügen» fügt Zitat ein', p.aufrufe.einfuegen.length === 2 && p.aufrufe.einfuegen[1].opt.vorlage === 'zitat');
  var um = finde('lw-vp-pille').filter(function (n) { return n.getAttribute('data-umfang') === 'notiz'; })[0];
  p.dom.klick(um);
  pruefe('«Ganze Notiz» zeigt alle Abschnitte in der Vorschau', /Expertengruppen/.test(finde('lw-vp-text')[0].textContent) && /# Ablauf|Ablauf/.test(finde('lw-vp-text')[0].textContent));
  p.dom.klick(finde('lw-vp-pille').filter(function (n) { return n.getAttribute('data-umfang') === 'abschnitt'; })[0]);
  p.dom.tippe(feld, 'zzzqqq'); await warte(250);
  pruefe('keine Treffer: Satz «Nichts gefunden», Knöpfe gesperrt, kein Fehler', /Nichts gefunden/.test(finde('lw-vp-liste')[0].textContent) && knE.getAttribute('aria-disabled') === 'true');
  p.dom.klick(knE);
  pruefe('Klick ohne Treffer: Hinweis statt Fehler', p.aufrufe.toast.some(function (x) { return x[0] === 'hinweis' && /Wähle zuerst/.test(x[1]); }));
  p.dom.klick(pillen[3]); p.dom.tippe(feld, 'gedächtnis'); await warte(250);
  var fr = p.dom.alle(zl, function (n) { return /lw-vp-knopf/.test(n.className) && /Ordner/.test(n.textContent); })[0];
  pruefe('«Ordner ändern» nur bei einem einzelnen Vault', fr.hidden === true);
  p.dom.klick(pillen[0]);
  pruefe('«Ordner ändern» sichtbar bei BFS', fr.hidden === false);

  console.log('G. Fehlender Ordner');
  var h = lade({ merk: { 'vault-ordner-aufgaben': '~/Desktop/BFS/Gibtsnicht' } }); await h.V.bereit();
  var rh = await h.V.indexieren(null, {});
  pruefe('«Alle»: fehlender Ordner → fehlerVaults, die anderen werden gelesen', rh.fehlerVaults.length === 1 && rh.fehlerVaults[0].id === 'aufgaben' && /gibt es nicht/.test(rh.fehlerVaults[0].text) && h.V.stand(false).dateien === 4, rh.fehlerVaults);
  var wirft = null; try { await h.V.indexieren(null, { vault: 'aufgaben' }); } catch (e) { wirft = e; }
  pruefe('einzeln: Fehler mit Satz (ENOENT)', wirft && wirft.code === 'ENOENT' && /Aufgaben/.test(wirft.message), wirft && wirft.message);
  var wirft2 = null; try { await h.V.indexieren(null, { vault: 'nix' }); } catch (e) { wirft2 = e; }
  pruefe('unbekannter Vault: Fehler mit Satz', wirft2 && /gibt es nicht/.test(wirft2.message));

  console.log('H. Schreibschutz');
  var nachher = schnappschuss(HOME);
  pruefe('Vault-Ordner unverändert (Dateien, Inhalte, Verknüpfungen)', JSON.stringify(nachher) === JSON.stringify(vorher), Object.keys(nachher).filter(function (k) { return nachher[k] !== vorher[k]; }));
  var alleSchreib = protokoll.concat(a.protokoll || [], h.protokoll, p.protokoll, c.protokoll);
  pruefe('jeder Schreibversuch ging nur in Daten/ (mkdir, vault-index*.json)', alleSchreib.every(function (x) { return x.pfad.indexOf(path.join(DATEN, 'Daten')) === 0 && (x.wie === 'mkdir' || /vault-index(-didaktik|-aufgaben)?\.json(\.tmp)?$/.test(x.pfad)); }), alleSchreib.filter(function (x) { return x.pfad.indexOf(DATEN) !== 0; }));
  var quelleText = fsr.readFileSync(QUELLE, 'utf8');
  pruefe('im Quelltext schreibt nur speichereIndex (writeFile/rename/mkdir je einmal)', (quelleText.match(/\.writeFile\(/g) || []).length === 1 && (quelleText.match(/\.rename\(/g) || []).length === 1 && (quelleText.match(/fs\('mkdir'/g) || []).length === 1);

  console.log('I. Echte Vaults, nur lesen');
  var echtHome = os.homedir(), echt = ['BFS/BFS', 'BFS/Didaktik', 'BFS/BKU1'].map(function (x) { return path.join(echtHome, 'Desktop', x); });
  if (echt.every(function (x) { return fsr.existsSync(x); })) {
    var zaehleEintraege = function (d) { var n = 0; (function geh(x) { fsr.readdirSync(x, { withFileTypes: true }).forEach(function (e) { n++; if (e.isDirectory() && !e.isSymbolicLink()) geh(path.join(x, e.name)); }); })(d); return n; };
    var vorEcht = zaehleEintraege(path.join(echtHome, 'Desktop', 'BFS'));
    var protokollEcht = [], z = lade({ home: echtHome, schreiben: [], protokoll: protokollEcht }); await z.V.bereit();
    var t0 = Date.now(), rz = await z.V.indexieren(null, { speichern: false });
    var info = ['bfs', 'didaktik', 'aufgaben'].map(function (id) { return z.V.name(id) + ' ' + z.V.stand(false, id).dateien; }).join(', ');
    console.log('       ' + info + ' Seiten, ' + (Date.now() - t0) + ' ms, nicht lesbar: ' + (rz.fehler.length + rz.fehlerOrdner.length) + ', Verknüpfungen: ' + rz.uebersprungen.verknuepfung);
    pruefe('echte Vaults gelesen, alle drei nicht leer', ['bfs', 'didaktik', 'aufgaben'].every(function (id) { return z.V.stand(false, id).dateien > 0; }) && rz.fehlerVaults.length === 0);
    var th = z.V.suche('Lernsituation', { max: 3 });
    console.log('       Beispielsuche «Lernsituation»: ' + th.gesamt + ' Treffer; erste: ' + th.map(function (x) { return x.vaultName + '/' + x.rel; }).join(' | '));
    pruefe('keine Schreibversuche auf die echten Vaults', protokollEcht.length === 0);
    pruefe('Zahl der Dateien in den echten Vaults unverändert', zaehleEintraege(path.join(echtHome, 'Desktop', 'BFS')) === vorEcht);
  } else console.log('       (echte Vaults nicht gefunden, übersprungen)');

  console.log('\nErgebnis: ' + ok + ' bestanden, ' + schlecht + ' fehlgeschlagen');
  process.exit(schlecht ? 1 : 0);
}
haupt().catch(function (e) { console.error('Testlauf abgebrochen:', e && e.stack || e); process.exit(2); });
